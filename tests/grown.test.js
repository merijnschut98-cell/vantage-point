// A passed lesson that holds a question the learner never did says so, once, in one quiet line (ruling 23 Dec:
// "a lesson that grew"). Read at display time from what is stored already; nothing new is stored. A false line is
// worse than none, so every way a box can be missing for another reason is a test here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { defaultState, load, save, parseBackup, KEY } from '../src/core/storage.js';
import { mergeStates, restoreState } from '../src/core/sync.js';
import { applyLesson, applyPart, newQuestions, lessonQuiz, partQuiz, quizSize } from '../src/core/course.js';
import { MODULES, loadModule, placeOf } from '../src/content/courses/index.js';

const ID = 'eng.sample.grid';
const q = (n, extra = {}) => Array.from({ length: n }, (_, i) => ({ q: `q${i}`, ...extra }));
const part = (id, ...ask) => ({ id, ask });
// The old form: four questions, no parts. The new form: eight questions in six parts (as perf.variation.signals).
const oldLesson = { id: ID, recall: q(4) };
const newLesson = {
  id: ID, recall: q(8), practice: q(2),
  parts: [part('two', 'r4'), part('limits', 'r0', 'r2', 'r3'), part('redday', 'r5'), part('redweek', 'r6', 'c0', 'c1'), part('target', 'r1'), part('redraw', 'r7')],
};
const PARTS = newLesson.parts.map((p) => p.id);
const TODAY = '2026-12-23';
const count = (state, lesson = newLesson) => newQuestions(state, 'eng', lesson);
const recOf = (state, id = ID) => state.courses.eng.lessons[id];
const rights = (ids) => Object.fromEntries(ids.map((i) => [i, true]));
const passOld = (state = defaultState(), lang = 'nl') => applyLesson(state, { subject: 'eng', lessonId: ID, firstTry: rights([0, 1, 2, 3].map((i) => `${ID}#r${i}`)), lang }, TODAY, 1000).state;
const takePart = (state, i, { lesson = newLesson, lang = 'nl', now = 2000 } = {}) => applyPart(state, {
  subject: 'eng', lessonId: ID, partId: lesson.parts[i].id, partIds: lesson.parts.map((p) => p.id), lang,
  firstTry: rights(partQuiz(lesson, i).map((x) => x.id)),
}, TODAY, now + i).state;
const passNew = (state = defaultState(), lesson = newLesson, opts = {}) => lesson.parts.reduce((s, _, i) => takePart(s, i, { ...opts, lesson }), state);
const backend = (value) => { const m = new Map(value === undefined ? [] : [[KEY, typeof value === 'string' ? value : JSON.stringify(value)]]); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };

test('grown: passed in the old form, the appended questions are counted', () => {
  assert.equal(count(passOld()), 4);
});

test('grown: passed in the old split form, the new parts are counted by their questions', () => {
  const was = { id: ID, recall: q(4), parts: [part('a', 'r0', 'r1'), part('b', 'r2', 'r3')] };
  assert.equal(count(passNew(defaultState(), was)), 4);
});

test('grown: a learner who passed the present form sees nothing, part by part or as a whole lesson', () => {
  assert.equal(count(passNew()), 0);
  assert.equal(count(passOld(), oldLesson), 0);
});

test('grown: a lesson not passed, never opened or half done says nothing', () => {
  assert.equal(count(defaultState()), 0);
  assert.equal(count(takePart(defaultState(), 1)), 0);
});

test('grown: showing it reads only; passed, perfect, XP, boxes, streak and dates stay as they were', () => {
  const state = passOld();
  const before = structuredClone(state);
  count(state);
  assert.deepEqual(state, before);
});

test('grown: old data without any box says nothing', () => {
  const state = passOld();
  assert.equal(count({ ...state, courseReviews: {} }), 0);
  assert.equal(count({ ...state, courseReviews: undefined }), 0);
});

test('grown: a box in the other language counts as done', () => {
  assert.equal(count(passNew(defaultState(), newLesson, { lang: 'en' })), 0);
  assert.equal(count(passOld(defaultState(), 'en')), 4);
});

test('grown: it goes when he has finished the lesson in its new form; a part of the way lowers the number', () => {
  let state = passOld();
  state = takePart(state, 0);
  assert.equal(count(state), 3);
  state = passNew(state);
  assert.equal(count(state), 0);
});

test('grown: a lesson taken again is still passed when it was, with its first date', () => {
  const was = passOld();
  const now = passNew(was);
  assert.equal(recOf(now).passed, recOf(was).passed);
});

test('grown: an unsplit lesson that grew, taken again, is quiet afterwards', () => {
  const state = passOld();
  const grown = { id: ID, recall: q(5) };
  assert.equal(count(state, grown), 1);
  const after = applyLesson(state, { subject: 'eng', lessonId: ID, lang: 'nl', firstTry: rights(lessonQuiz(grown).map((x) => x.id)) }, TODAY, 3000).state;
  assert.equal(count(after, grown), 0);
});

test('grown: merely split into micro lessons with the same questions says nothing, also after one part is redone', () => {
  const split = { id: ID, recall: q(4), practice: q(2), parts: [part('a', 'r0', 'r1'), part('b', 'r2', 'c0'), part('c', 'r3'), part('d', 'c1')] };
  assert.equal(count(passOld(), split), 0);
  assert.equal(count(takePart(passOld(), 0, { lesson: split }), split), 0);
});

test('grown: a question no part asks (retired from the lesson, or for another screen) is never new', () => {
  const retired = { ...newLesson, parts: newLesson.parts.filter((p) => p.id !== 'redraw') };
  assert.equal(count(passNew(defaultState(), retired), retired), 0);
  assert.equal(count(passOld(), retired), 3);
});

test('grown: boxes of slots the lesson no longer has are ignored, and on their own they prove nothing', () => {
  const state = passOld();
  const ghost = { ...state, courseReviews: { [`nl|${ID}#r9`]: { box: 3, due: TODAY } } };
  assert.equal(count(ghost), 0);
});

test('grown: a question the quiz may not ask gets no line: a chart, or past the quiz size, in an unsplit lesson', () => {
  const charted = { id: ID, recall: [...q(4), { q: 'x', chart: 'c' }] };
  assert.equal(count(passOld(), charted), 0);
  const long = { id: ID, recall: q(quizSize(null) + 2) };
  assert.equal(lessonQuiz(long).length, quizSize(null));
  const state = applyLesson(defaultState(), { subject: 'eng', lessonId: ID, lang: 'nl', firstTry: rights(lessonQuiz(long).map((x) => x.id)) }, TODAY, 1).state;
  assert.equal(count(state, long), 0);
});

test('grown: a recorded part covers its questions, also when a chart did not load and left no box', () => {
  const state = passNew();
  const reviews = Object.fromEntries(Object.entries(state.courseReviews).filter(([k]) => !k.endsWith('#r5')));
  assert.equal(count({ ...state, courseReviews: reviews }), 0);
});

test('grown: a backup of a pass in the old form shows the line after a restore; one of the present form does not', () => {
  for (const [state, n] of [[passOld(), 4], [passNew(), 0]]) {
    const backup = parseBackup(JSON.stringify(state)).state;
    assert.equal(count(restoreState(defaultState(), backup)), n);
    const b = backend();
    save(b, state);
    assert.equal(count(load(b)), n);
  }
});

test('grown: a sync with an older version that dropped the parts keeps it quiet; the boxes are the proof', () => {
  const mine = passNew();
  const older = structuredClone(mine);
  delete older.courses.eng.lessons[ID].parts;
  for (const merged of [mergeStates(mine, older), mergeStates(older, mine), mergeStates(defaultState(), older)]) assert.equal(count(merged), 0);
});

test('grown: a pass of the old form on an older version still shows the line after a sync', () => {
  assert.equal(count(mergeStates(defaultState(), passOld())), 4);
  // and once he has done the new form here, the older version's row changes nothing
  assert.equal(count(mergeStates(passNew(passOld()), passOld())), 0);
});

test('grown: stored data is untrusted and never breaks or invents a line', () => {
  const bad = [null, 1, 'x', [], {}];
  for (const v of bad) {
    assert.equal(newQuestions({ courses: v, courseReviews: v }, 'eng', newLesson), 0);
    assert.equal(newQuestions({ courses: { eng: { lessons: { [ID]: v } } }, courseReviews: v }, 'eng', newLesson), 0);
    const old = passOld();
    assert.equal(newQuestions({ ...old, courseReviews: { ...old.courseReviews, [`nl|${ID}#r0`]: v } }, 'eng', newLesson), v && typeof v === 'object' && !Array.isArray(v) ? 4 : 5);
  }
  const state = passOld();
  for (const passed of ['yes', 0, null, true]) {
    const rec = { ...recOf(state), passed };
    assert.equal(count({ ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [ID]: rec } } } }), 0);
  }
  const junk = { ...recOf(state), parts: { two: { ts: 'x', ok: 1 }, redday: null } };
  assert.equal(count({ ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [ID]: junk } } } }), 4);
  assert.equal(newQuestions(state, 'eng', null), 0);
  assert.equal(newQuestions(state, '__proto__', { id: 'constructor', recall: q(2) }), 0);
});

// Every live lesson, passed now through the same functions the screens call: never a line.
test('grown: every live lesson passed in its present form stays quiet, in both languages', async () => {
  let lessons = 0;
  for (const meta of MODULES.filter((m) => !m.coming)) {
    for (const lang of ['nl', 'en']) {
      const mod = await loadModule(meta.subject, meta.id, lang);
      let state = defaultState();
      for (const l of mod.lessons) {
        const place = placeOf(l.id);
        if (l.parts) {
          l.parts.forEach((p, i) => {
            state = applyPart(state, { subject: meta.subject, lessonId: l.id, partId: p.id, partIds: l.parts.map((x) => x.id), lang, firstTry: rights(partQuiz(l, i).map((x) => x.id)) }, TODAY, 10 + i).state;
          });
        } else {
          state = applyLesson(state, { subject: meta.subject, lessonId: l.id, lang, firstTry: rights(lessonQuiz(l, { level: place ? place.level : null }).map((x) => x.id)) }, TODAY, 10).state;
        }
        assert.equal(newQuestions(state, meta.subject, l), 0, `${l.id} ${lang}`);
        // and from boxes alone, as after a sync that lost the parts
        const rec = state.courses[meta.subject].lessons[l.id];
        const bare = { ...state, courses: { ...state.courses, [meta.subject]: { ...state.courses[meta.subject], lessons: { [l.id]: { passed: rec.passed } } } } };
        assert.equal(newQuestions(bare, meta.subject, l), 0, `${l.id} ${lang} without parts`);
        lessons += 1;
      }
    }
  }
  assert.ok(lessons > 1000);
});
