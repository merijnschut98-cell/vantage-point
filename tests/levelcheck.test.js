// "Dit ken ik al": the check of one level, what it marks, what it never touches, its undo and how it syncs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, topicsOf, loadModule } from '../src/content/courses/index.js';
import {
  checkOpen, triedToday, eligible, eligibleCount, composeCheck, checkPassed, applyCheck, canUndo, undoCheck, standsAlone, CHECK_SIZE, CHECK_MIN, STORY_QUESTIONS,
} from '../src/core/levelcheck.js';
import { isKnown, isDone, showsKnown, cleanLevelChecks, mergeLevelChecks } from '../src/core/known.js';
import { applyLesson, applyPart, nextLesson, levelsDone, topicRows, resumeLesson, markOpened, recallQuestions, levelState } from '../src/core/course.js';
import { levelTests, levelTestId } from '../src/core/testrules.js';
import { newLookBacks } from '../src/core/lookback.js';
import { medalFor, awardFlair } from '../src/core/flair.js';
import { defaultState, load, save } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { mergeLesson } from '../src/core/joins.js';
import { recommendedModule, nextCourseLesson } from '../src/core/course.js';
import { standing } from '../src/ui/standing.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/v18-client/sync.js';
import { load as oldLoad, save as oldSave } from './fixtures/v18-client/storage.js';

const TODAY = '2026-12-23';
const NOW = new Date(2026, 11, 23, 9).getTime();
const TOMORROW = '2026-12-24';
const meta = MODULES.find((m) => m.id === 'eng.flow');
const mod = await loadModule('eng', 'eng.flow', 'nl');
const ids = (level) => topicsOf(meta).map((t) => t.levels[level - 1]);
const recOf = (s, id) => s.courses.eng.lessons[id] || {};
const answers = (qs, wrong = 0) => Object.fromEntries(qs.map((q, i) => [q.id, i >= wrong]));
const run = (s, level = 1, wrong = 0, today = TODAY, now = NOW) => {
  const questions = composeCheck(s, meta, level, mod);
  return { ...applyCheck(s, { subject: 'eng', meta, level, questions, results: answers(questions, wrong), lang: 'nl' }, today, now), questions };
};
const withLessons = (s, lessons) => ({ ...s, courses: { ...s.courses, eng: { ...s.courses.eng, lessons: { ...s.courses.eng.lessons, ...lessons } } } });

test('eight questions, two per topic, only recall questions of this level', () => {
  const s = defaultState();
  const qs = composeCheck(s, meta, 1, mod);
  assert.equal(qs.length, CHECK_SIZE);
  const per = {};
  for (const q of qs) { per[q.topic] = (per[q.topic] || 0) + 1; assert.match(q.id, /#r\d+$/); assert.ok(ids(1).includes(q.lessonId)); }
  assert.deepEqual(Object.values(per), [2, 2, 2, 2]);
  assert.equal(new Set(qs.map((q) => q.id)).size, 8);
  assert.deepEqual(composeCheck(s, meta, 1, mod).map((q) => q.id), qs.map((q) => q.id), 'the same attempt, the same set');
});

test('lessons he passed are left out; a topic with nothing left gives its turns to the others', () => {
  const s = withLessons(defaultState(), { [ids(1)[0]]: { passed: 5 } });
  const qs = composeCheck(s, meta, 1, mod);
  assert.ok(qs.every((q) => q.lessonId !== ids(1)[0]));
  const per = Object.values(qs.reduce((a, q) => ({ ...a, [q.topic]: (a[q.topic] || 0) + 1 }), {}));
  assert.equal(per.length, 3);
  assert.ok(Math.max(...per) - Math.min(...per) <= 1);
});

test('a new attempt asks other questions where it can', () => {
  const first = run(defaultState(), 1, 8);
  const second = composeCheck(first.state, meta, 1, mod);
  const before = new Set(first.questions.map((q) => q.id));
  assert.equal(second.filter((q) => before.has(q.id)).length, 0, 'eng.flow has enough questions');
});

test('questions that need the lesson are not asked', () => {
  const q = (text, id = 'x#r0') => ({ id, q: text });
  for (const bad of ['Put the bakery example in order.', 'What does this lesson name?', 'According to the lesson, what is best?', 'In the order the lesson uses them.',
    'Match what you see with what it means in the practice text.', 'Koppel elk project uit het voorbeeld aan een route.', 'Welke dingen doet hij in het stoplog-voorbeeld?', 'Wat hoort volgens de les bij X?', 'Zet de stappen in de volgorde waarin de les ze gebruikt.']) assert.equal(standsAlone(q(bad)), false, bad);
  for (const good of ['What is the lesson for your own cyber policy?', 'What is the lesson of Hershey’s go-live?', 'Why do you film the changeover?', 'Match each term to its example.', 'Koppel elke term aan een voorbeeld.', 'Which figure says how much it grew?']) assert.equal(standsAlone(q(good)), true, good);
  for (const id of STORY_QUESTIONS) assert.equal(standsAlone(q('Wat doet Lotte?', id)), false);
});

test('pass at seven of eight, fail at six; with five at most one wrong; fewer than five never passes', () => {
  assert.equal(checkPassed(8, 8), true);
  assert.equal(checkPassed(7, 8), true);
  assert.equal(checkPassed(6, 8), false);
  assert.equal(checkPassed(4, 5), true);
  assert.equal(checkPassed(3, 5), false);
  assert.equal(checkPassed(4, 4), false);
  assert.ok(CHECK_MIN === 5);
  assert.equal(run(defaultState(), 1, 1).passed, true);
  assert.equal(run(defaultState(), 1, 2).passed, false);
});

test('pass: the lessons are marked, not passed; no XP, no perfect, no medal, no title; one round for the streak', () => {
  const s = defaultState();
  const res = run(s, 1, 0);
  for (const id of ids(1)) {
    const rec = recOf(res.state, id);
    assert.equal(rec.known, NOW);
    assert.equal('passed' in rec, false);
    assert.equal('perfect' in rec, false);
    assert.equal(isDone(rec), true);
  }
  assert.equal(res.state.xp, s.xp);
  assert.deepEqual(res.state.xpDays, s.xpDays);
  assert.equal(res.state.days[TODAY], 1);
  assert.equal(res.state.streak.lastDay, TODAY);
  assert.equal(medalFor(res.state, meta), null);
  assert.deepEqual(awardFlair(res.state, NOW).titles, []);
  assert.equal(res.state.courses.eng.sessions.filter((x) => x.kind === 'lesson').length, 0);
});

test('records of lessons he did himself are not touched', () => {
  const own = { read: 3, passed: 4, perfect: 4, parts: { a: { ts: 4, ok: true } } };
  const s = withLessons(defaultState(), { [ids(1)[0]]: own });
  const res = run(s, 1, 0);
  assert.deepEqual(recOf(res.state, ids(1)[0]), own);
});

test('the next level opens: Werkkennis check, the next lesson, the topic rows, the level test', () => {
  const before = defaultState();
  assert.equal(checkOpen(before, meta, 2), false);
  const res = run(before, 1, 0);
  assert.equal(checkOpen(res.state, meta, 1), false);
  assert.equal(checkOpen(res.state, meta, 2), true);
  assert.equal(nextLesson(res.state, meta), ids(2)[0]);
  assert.equal(levelsDone(res.state, meta).done, 4);
  for (const row of topicRows(res.state, meta, 'nl')) {
    assert.equal(row.levels.length, 2);
    assert.equal(row.levels[0].state, 'passed');
    assert.equal(row.levels[0].known, true);
  }
  assert.equal(levelTests(res.state, meta)[0].open, true);
  assert.equal(levelTests(res.state, meta)[1].open, false);
  assert.deepEqual(newLookBacks(res.state).filter((x) => x.moduleId === meta.id), [], 'no look back over work he did not do');
});

test('Werkkennis needs Basis in every topic; a module still to come or retiring has no check', () => {
  const three = Object.fromEntries(ids(1).slice(0, 3).map((id) => [id, { passed: 1 }]));
  assert.equal(checkOpen(withLessons(defaultState(), three), meta, 2), false);
  assert.equal(checkOpen(defaultState(), meta, 3), false);
  for (const m of MODULES.filter((x) => x.coming || x.retiring)) assert.equal(checkOpen(defaultState(), m, 1), false, m.id);
});

test('the answered questions go into spaced review, and nothing else does', () => {
  const res = run(defaultState(), 1, 1);
  assert.deepEqual(Object.keys(res.state.courseReviews).sort(), res.questions.map((q) => `nl|${q.id}`).sort());
  assert.equal(res.state.courseReviews[`nl|${res.questions[0].id}`].box, 1);
});

test('not passed: nothing changes but the attempt; a new one tomorrow', () => {
  const s = defaultState();
  const res = run(s, 1, 2);
  assert.deepEqual(res.state.courses.eng.lessons, s.courses.eng.lessons);
  assert.equal(res.missed.length > 0, true);
  assert.equal(triedToday(res.state, meta, 1, TODAY), true);
  assert.equal(triedToday(res.state, meta, 1, TOMORROW), false);
  assert.equal(applyCheck(res.state, { subject: 'eng', meta, level: 1, questions: res.questions, results: answers(res.questions), lang: 'nl' }, TODAY, NOW), null);
  assert.equal(run(res.state, 1, 0, TOMORROW, NOW + 86400000).passed, true);
});

test('doing a known lesson later gives its XP once and takes the label away', () => {
  const known = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  assert.equal(showsKnown(recOf(known, id)), true);
  const done = applyLesson(known, { subject: 'eng', lessonId: id, firstTry: { [`${id}#r0`]: true }, lang: 'nl' }, TOMORROW, NOW + 86400000);
  assert.equal(done.xp, 20);
  assert.equal(showsKnown(recOf(done.state, id)), false);
  assert.equal(recOf(done.state, id).passed, NOW + 86400000);
  const again = applyLesson(done.state, { subject: 'eng', lessonId: id, firstTry: {}, lang: 'nl' }, TOMORROW, NOW + 90000000);
  assert.equal(again.xp, 0);
});

test('a known split lesson done part by part earns its XP and bonus', () => {
  const id = ids(1)[0];
  const known = run(defaultState(), 1, 0).state;
  let s = known;
  let xp = 0;
  for (const partId of ['a', 'b', 'c']) {
    const r = applyPart(s, { subject: 'eng', lessonId: id, partId, partIds: ['a', 'b', 'c'], firstTry: {}, lang: 'nl' }, TOMORROW, NOW + 86400000);
    s = r.state; xp += r.xp;
  }
  assert.equal(xp, 20);
  assert.ok(recOf(s, id).passed);
});

test('resume: a lesson started before it was marked does not drag him back; one opened after does', () => {
  const id = ids(1)[0];
  const opened = markOpened(defaultState(), 'eng', id, NOW - 5);
  assert.equal(resumeLesson(opened, 'eng').lessonId, id);
  const res = run(opened, 1, 0);
  assert.equal(resumeLesson(res.state, 'eng'), null);
  assert.equal(nextLesson(res.state, meta), ids(2)[0]);
  assert.equal(resumeLesson(markOpened(res.state, 'eng', id, NOW + 10), 'eng').lessonId, id);
});

test('undo: while nothing is built on it, and then the lessons are open again', () => {
  const res = run(defaultState(), 1, 0);
  assert.equal(canUndo(res.state, meta, 1), true);
  const u = undoCheck(res.state, meta, 1, NOW + 1000);
  for (const id of ids(1)) assert.equal(isDone(recOf(u, id)), false);
  assert.equal(checkOpen(u, meta, 1), true);
  assert.equal(checkOpen(u, meta, 2), false);
  assert.deepEqual(u.courseReviews, res.state.courseReviews, 'his answers stay in review');
  // and it can be passed again another day
  const again = run(u, 1, 0, TOMORROW, NOW + 86400000);
  assert.equal(isKnown(recOf(again.state, ids(1)[0])), true);
});

test('undo is gone once something is built on the level', () => {
  const base = run(defaultState(), 1, 0).state;
  assert.equal(canUndo(withLessons(base, { [ids(2)[0]]: { passed: 9 } }), meta, 1), false);
  assert.equal(canUndo(withLessons(base, { [ids(2)[0]]: { parts: { a: { ts: 9, ok: true } } } }), meta, 1), false);
  assert.equal(canUndo(withLessons(base, { [ids(2)[0]]: { opened: 9 } }), meta, 1), true, 'only opened: nothing built');
  assert.equal(canUndo(run(base, 2, 0, TOMORROW, NOW + 86400000).state, meta, 1), false);
  const tested = { ...base, courses: { ...base.courses, eng: { ...base.courses.eng, tests: { [levelTestId(meta.id, 1)]: { best: 50, last: 50, attempts: 1, lastDay: TODAY, byTopic: {}, items: [] } } } } };
  assert.equal(canUndo(tested, meta, 1), false);
  assert.equal(undoCheck(tested, meta, 1, NOW + 5), tested);
  assert.equal(canUndo(defaultState(), meta, 1), false);
  const own = withLessons(base, Object.fromEntries(ids(1).map((id) => [id, { ...recOf(base, id), passed: 99 }])));
  assert.equal(canUndo(own, meta, 1), false, 'all done himself: nothing to undo');
});

// ---- Sync ----
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
const reload = (s) => { const b = mem(); save(b, s); return load(b); };
const oldReload = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
const lessonsOf = (s) => s.courses.eng.lessons;

test('merge in both orders: the mark arrives, the undo wins over it, own work wins over both', () => {
  const a = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  const b = defaultState();
  for (const m of [mergeStates(a, syncable(b)), mergeStates(b, syncable(a))]) assert.equal(isKnown(lessonsOf(m)[id]), true);
  const u = undoCheck(a, meta, 1, NOW + 1000);
  for (const m of [mergeStates(u, syncable(a)), mergeStates(a, syncable(u))]) {
    assert.equal(isDone(lessonsOf(m)[id]), false, 'a removed mark does not come back');
    assert.deepEqual(mergeStates(m, syncable(a)).courses.eng.lessons, m.courses.eng.lessons);
  }
  // marked again after the undo: the newest mark wins in either order
  const r = run(u, 1, 0, TOMORROW, NOW + 86400000).state;
  for (const m of [mergeStates(u, syncable(r)), mergeStates(r, syncable(a))]) assert.equal(isKnown(lessonsOf(m)[id]), true);
  // the laptop did the lesson itself while the phone marked and undid it: its record stays whole
  const own = applyLesson(defaultState(), { subject: 'eng', lessonId: id, firstTry: { [`${id}#r0`]: true }, lang: 'nl' }, TODAY, NOW - 100).state;
  for (const x of [a, u]) {
    for (const m of [mergeStates(x, syncable(own)), mergeStates(own, syncable(x))]) {
      assert.equal(lessonsOf(m)[id].passed, NOW - 100);
      assert.equal(lessonsOf(m)[id].perfect, NOW - 100);
      assert.equal(showsKnown(lessonsOf(m)[id]), false);
    }
  }
});

test('the attempt of today travels: no second try on the other device, in either order', () => {
  const a = run(defaultState(), 1, 2).state;
  for (const m of [mergeStates(a, syncable(defaultState())), mergeStates(defaultState(), syncable(a)), reload(a)]) assert.equal(triedToday(m, meta, 1, TODAY), true);
});

test('an older app version keeps the fields, and never brings an undone mark back', () => {
  const a = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  const old = oldReload(oldMerge(defaultState(), oldSyncable(a)));
  assert.equal(lessonsOf(old)[id].known, NOW);
  assert.equal(lessonsOf(old)[id].passed, undefined, 'the old app shows it as not done: nothing claimed');
  assert.ok(old.courses.eng.levelChecks);
  // phone (new) undoes; the old laptop still holds the mark, pulls the cloud, pushes back
  const u = undoCheck(a, meta, 1, NOW + 1000);
  const laptop = oldReload(oldMerge(old, syncable(u)));
  for (const m of [mergeStates(u, oldSyncable(laptop)), mergeStates(reload(laptop), syncable(u))]) assert.equal(isDone(lessonsOf(m)[id]), false);
  // and an old stale push without the undo cannot bring it back either
  for (const m of [mergeStates(u, oldSyncable(old)), mergeStates(old, syncable(u))]) assert.equal(isDone(lessonsOf(m)[id]), false);
});

test('damaged records and attempts are dropped on load and on merge', () => {
  const id = ids(1)[0];
  const bad = withLessons(defaultState(), { [id]: { known: '<b>', unknown: {}, opened: 1 }, [ids(1)[1]]: { known: -4 }, [ids(1)[2]]: { known: Infinity } });
  bad.courses.eng.levelChecks = { 'eng.flow/1': { day: 'soon', n: 1 }, '<img>/1': { day: TODAY, n: 1 }, 'eng.flow/2': { day: TODAY, n: 2, items: ['<x>', `${id}#r1`, 4] } };
  for (const s of [reload(bad), mergeStates(defaultState(), bad)]) {
    assert.equal('known' in (lessonsOf(s)[id] || {}), false);
    assert.equal(isDone(lessonsOf(s)[ids(1)[1]]), false);
    assert.deepEqual(cleanLevelChecks(s.courses.eng.levelChecks), { 'eng.flow/2': { day: TODAY, n: 2, items: [`${id}#r1`] } });
  }
  assert.deepEqual(mergeLevelChecks('x', null), {});
  const x = { 'eng.flow/1': { day: TODAY, n: 1, items: [`${id}#r0`] } };
  const y = { 'eng.flow/1': { day: TOMORROW, n: 1, items: [`${id}#r1`] } };
  assert.deepEqual(mergeLevelChecks(x, y), mergeLevelChecks(y, x));
});

test('every open topic module keeps at least twelve eligible questions at Basis and Werkkennis, from every topic', async () => {
  const seen = new Set();
  for (const m of MODULES.filter((x) => topicsOf(x) && !x.coming && !x.retiring)) {
    for (const lang of ['nl', 'en']) {
      const content = await loadModule(m.subject, m.id, lang);
      for (const level of [1, 2]) {
        assert.ok(eligibleCount(defaultState(), m, level, content) >= 12, `${m.id} ${lang} ${level}`);
        const topics = eligible(defaultState(), m, level, content);
        assert.equal(topics.length, topicsOf(m).filter((t) => t.levels[level - 1]).length, `${m.id} ${lang} ${level}: a topic without a question`);
        const drawn = composeCheck(defaultState(), m, level, content);
        assert.equal(new Set(drawn.map((q) => q.topic)).size, Math.min(CHECK_SIZE, topics.length), `${m.id} ${lang} ${level}: a topic is left out of the draw`);
        assert.ok(drawn.every((q) => !STORY_QUESTIONS.has(q.id)));
        const at = new Set(topicsOf(m).map((t) => t.levels[level - 1]));
        for (const l of content.lessons.filter((x) => at.has(x.id))) for (const q of recallQuestions(l)) seen.add(q.id);
      }
    }
  }
  for (const id of STORY_QUESTIONS) assert.ok(seen.has(id), `${id}: on the list, but no such question`);
  assert.ok(eligible(defaultState(), meta, 1, mod).length === 4);
});

test('the list of questions that lean on a lesson: its own story, exercise, app reading or question set', () => {
  for (const id of ['pm.scaled.piplanning#r5', 'pm.scaled.stagegate#r3', 'pm.consult.independence#r5', 'pm.outside.phasequestions#r0', 'speak.voice.finish#r4', 'eng.lines.pokayoke#r4']) {
    assert.equal(standsAlone({ id, q: 'Any text' }), false, id);
  }
  // a story told in full in the question itself is fine
  for (const id of ['pm.land.resistance#r0', 'pm.scaled.why#r4', 'pm.scaled.options#r3']) assert.equal(standsAlone({ id, q: 'Any text' }), true, id);
});

test('a known lesson never shows as owned, however well its questions sit in review', () => {
  const s = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  const n = meta.questions[id];
  const courseReviews = Object.fromEntries(Array.from({ length: n }, (_, i) => [`nl|${id}#r${i}`, { box: 9, due: TOMORROW, lesson: id }]));
  assert.equal(levelState({ ...s, courseReviews }, 'eng', id, n, 'nl'), 'passed');
  assert.equal(levelState({ ...withLessons(s, { [id]: { ...recOf(s, id), passed: 9 } }), courseReviews }, 'eng', id, n, 'nl'), 'owned');
});

test('a stamp far in the future is no stamp: it cannot lock a lesson as known or as undone', () => {
  const id = ids(1)[0];
  for (const huge of [1e308, Number.MAX_SAFE_INTEGER, 9e15]) {
    for (const k of ['known', 'unknown']) {
      const bad = withLessons(defaultState(), { [id]: { [k]: huge } });
      for (const s of [reload(bad), mergeStates(defaultState(), syncable(bad)), mergeStates(bad, syncable(defaultState()))]) {
        assert.equal(isDone(lessonsOf(s)[id]), false, `${k} ${huge}`);
        const res = run(s, 1, 0);
        assert.equal(isKnown(recOf(res.state, id)), true);
        assert.equal(isKnown(recOf(undoCheck(res.state, meta, 1, NOW + 5), id)), false);
      }
    }
  }
});

test('the undo wins with a clock that stands behind, and a new mark wins over an undo from the future', () => {
  const id = ids(1)[0];
  assert.equal(isKnown({ known: 5, unknown: 5 }), false, 'the same moment: not known');
  const s = run(defaultState(), 1, 0).state;
  const u = undoCheck(s, meta, 1, NOW - 86400000);
  assert.equal(isDone(recOf(u, id)), false);
  const ahead = withLessons(defaultState(), Object.fromEntries(ids(1).map((x) => [x, { known: NOW, unknown: NOW + 5 * 86400000 }])));
  assert.equal(isKnown(recOf(run(ahead, 1, 0).state, id)), true);
});

test('undo leaves the record of a lesson he did himself as it is', () => {
  const [mine, both] = ids(1);
  const s = withLessons(run(withLessons(defaultState(), { [mine]: { passed: 4 } }), 1, 0).state, { [both]: { known: NOW, passed: NOW + 5 } });
  const u = undoCheck(s, meta, 1, NOW + 1000);
  assert.deepEqual(recOf(u, mine), { passed: 4 });
  assert.deepEqual(recOf(u, both), { known: NOW, passed: NOW + 5 });
  assert.equal(isDone(recOf(u, ids(1)[2])), false);
});

test('undo on the phone while the laptop went on at Werkkennis: no work is lost, Basis is open again', () => {
  const base = run(defaultState(), 1, 0).state;
  const phone = undoCheck(base, meta, 1, NOW + 1000);
  const did = applyLesson(base, { subject: 'eng', lessonId: ids(2)[0], firstTry: { [`${ids(2)[0]}#r0`]: true }, lang: 'nl' }, TODAY, NOW + 500).state;
  for (const m of [mergeStates(phone, syncable(did)), mergeStates(did, syncable(phone))]) {
    assert.equal(recOf(m, ids(2)[0]).passed, NOW + 500);
    assert.ok(ids(1).every((id) => !isDone(recOf(m, id))));
    assert.ok(topicRows(m, meta, 'nl')[0].levels.some((l) => l.lessonId === ids(2)[0]), 'the Werkkennis lesson he did stays in sight');
    assert.equal(checkOpen(m, meta, 1), true);
    assert.equal(nextLesson(m, meta), ids(1)[0]);
  }
});

test('attempts merge to the later day and the higher count, alike in either order; damaged ones are dropped', () => {
  const at = (day, n, r) => ({ 'eng.flow/1': { day, n, items: [`${ids(1)[0]}#r${r}`] } });
  for (const [a, b] of [[at(TOMORROW, 1, 0), at(TODAY, 4, 1)], [at(TODAY, 2, 0), at(TODAY, 3, 1)]]) {
    const want = a['eng.flow/1'].day === TOMORROW ? at(TOMORROW, 4, 0) : at(TODAY, 3, 1);
    assert.deepEqual(mergeLevelChecks(a, b), want);
    assert.deepEqual(mergeLevelChecks(b, a), want);
  }
  const s = defaultState();
  s.courses.eng.levelChecks = JSON.parse('{"__proto__":{"day":"2026-12-23","n":1},"eng.flow/1":{"day":"x","n":1},"eng.flow/2":{"day":"2026-12-23","n":1e9}}');
  for (const m of [mergeStates(defaultState(), s), mergeStates(s, defaultState()), reload(s)]) assert.deepEqual(m.courses.eng.levelChecks, {});
  assert.deepEqual(mergeLesson({ known: '<img>', opened: 1 }, { unknown: 1e300 }), { opened: 1 });
});

test('the recommended module, the next lesson of the subject and the head of the course home count a known lesson as done', () => {
  const all = MODULES.filter((m) => m.id === 'eng.flow');
  const before = standing(defaultState(), 'eng', all);
  const s = run(defaultState(), 1, 0).state;
  assert.equal(standing(s, 'eng', all).lessonsDone, 4);
  assert.equal(standing(s, 'eng', all).level, before.level + 1);
  const every = withLessons(defaultState(), Object.fromEntries(meta.lessons.map((id) => [id, { known: NOW }])));
  assert.equal(recommendedModule(every, 'eng', all), null);
  assert.equal(nextCourseLesson(every, 'eng', all), null);
});
