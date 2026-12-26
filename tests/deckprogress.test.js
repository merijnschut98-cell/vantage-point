// Progress is sacred (deck on for every module): histories made by the step-by-step flow are read by the deck.
// The old flow records a micro lesson with applyPart (no `cards`), a whole lesson with applyLesson; the deck reads
// those records on its trail and opens at the same micro lesson. Checked for every split lesson of every module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';
import { applyPart, applyLesson, nextPart } from '../src/core/course.js';
import { reelOn, reelCards, firstCardOf } from '../src/core/reel.js';
import { filmIsMain } from '../src/core/course.js';

installFakeDom();
const { trailModel } = await import('../src/ui/lessontrail.js');
const { noteLevelUp, pendingLevelUp } = await import('../src/ui/levelup.js');

const NOW = new Date(2026, 11, 23, 9).getTime();
const TODAY = '2026-12-23';
const split = MODULES.filter((m) => m.parts);
const allRight = { };
const oldPart = (state, meta, lessonId, i) => applyPart(state, { subject: meta.subject, lessonId, partId: meta.parts[lessonId][i], partIds: meta.parts[lessonId], firstTry: allRight, lang: 'nl' }, TODAY, NOW + i).state;
const recOf = (s, meta, id) => ((((s.courses || {})[meta.subject]) || {}).lessons || {})[id];

test('halfway in the old flow: the deck goes on at the same micro lesson, in every split lesson, in nl and en', async () => {
  let lessons = 0;
  for (const meta of split) {
    assert.equal(reelOn(meta.id), true, meta.id);
    for (const lang of ['nl', 'en']) {
      const mod = await loadModule(meta.subject, meta.id, lang);
      for (const lesson of mod.lessons.filter((l) => l.parts)) {
        const ids = meta.parts[lesson.id];
        assert.deepEqual(lesson.parts.map((p) => p.id), ids, lesson.id);
        const filmMain = filmIsMain(lesson);
        const cards = reelCards(lesson, { filmMain });
        let state = defaultState();
        for (let k = 0; k < ids.length; k++) {
          const model = trailModel(state, meta, lesson, { filmMain });
          const old = nextPart((state.courses[meta.subject] || {}).lessons, lesson.id, ids); // where the old flow opened
          assert.equal(old, k, `${lesson.id} ${k}`);
          assert.equal(model.nowIndex, old, `${lesson.id} ${k} ${lang}`);
          assert.equal(model.start, k ? firstCardOf(cards, k) : 0, `${lesson.id} ${k} ${lang}: opens at that micro lesson`);
          assert.equal(cards[model.start].part, k, `${lesson.id} ${k} ${lang}`);
          assert.equal(model.stops.filter((s) => s.state === 'done').length, k);
          state = oldPart(state, meta, lesson.id, k);
        }
        const done = trailModel(state, meta, lesson, { filmMain });
        assert.equal(done.nowIndex, -1, `${lesson.id}: passed`);
        assert.equal(done.start, 0, 'a passed lesson starts at the top, with no repeat series from the old flow');
        lessons += 1;
      }
    }
  }
  assert.ok(lessons >= 1500, `only ${lessons} lessons checked`);
});

test('lessons passed before they were split, or only read, keep their state on the deck', async () => {
  const meta = MODULES.find((m) => m.id === 'eng.flow');
  const mod = await loadModule('eng', meta.id, 'nl');
  const [a, b] = mod.lessons;
  const base = defaultState();
  // passed as one whole lesson (before the split), and a lesson read without the quiz
  const whole = applyLesson(base, { subject: 'eng', lessonId: a.id, firstTry: {}, lang: 'nl' }, TODAY, NOW).state;
  const state = { ...whole, courses: { ...whole.courses, eng: { ...whole.courses.eng, lessons: { ...whole.courses.eng.lessons, [b.id]: { opened: 1, read: 2 } } } } };
  assert.equal(trailModel(state, meta, a).nowIndex, -1);
  assert.equal(trailModel(state, meta, b).nowIndex, 0);
  const copy = structuredClone(state);
  trailModel(state, meta, a);
  trailModel(state, meta, b);
  assert.deepEqual(state, copy, 'looking at a lesson changes nothing: XP, reviews and records stay');
});

test('a module finished before the deck was on gets no level-up moment afterwards', () => {
  const meta = MODULES.find((m) => m.id === 'eng.flow');
  let state = defaultState();
  for (const id of meta.lessons) for (let i = 0; i < meta.parts[id].length; i++) state = oldPart(state, meta, id, i);
  assert.equal(pendingLevelUp(state), null);
  assert.equal(noteLevelUp(state, state, { meta, moduleId: meta.id, lessonId: meta.lessons.at(-1) }), state);
});

test('the deck writes only fields an older version on another device already knows', () => {
  const meta = MODULES.find((m) => m.id === 'eng.flow');
  const id = meta.lessons[0];
  const ids = meta.parts[id];
  let state = oldPart(defaultState(), meta, id, 0);
  for (let i = 1; i < ids.length; i++) {
    state = applyPart(state, { subject: 'eng', lessonId: id, partId: ids[i], partIds: ids, firstTry: {}, lang: 'nl', cards: [{ id: `${id}#r${i}`, xp: 1 }] }, TODAY, NOW + i).state;
  }
  const rec = recOf(state, meta, id);
  assert.ok(rec.passed);
  for (const key of Object.keys(rec)) assert.ok(['opened', 'read', 'passed', 'perfect', 'parts', 'again'].includes(key), key);
  for (const p of Object.values(rec.parts)) assert.deepEqual(Object.keys(p).sort(), ['ok', 'ts']);
});
