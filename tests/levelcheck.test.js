// "Dit ken ik al": the check of one level, what it marks, what it never touches, its undo and how it syncs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, topicsOf, loadModule } from '../src/content/courses/index.js';
import {
  checkOpen, triedToday, eligible, eligibleCount, composeCheck, checkPassed, applyCheck, canUndo, undoCheck, standsAlone, CHECK_SIZE, CHECK_MIN, CHECK_XP, STORY_QUESTIONS, runOf, resumeCheck, keepAnswer, xpGiven,
} from '../src/core/levelcheck.js';
import { isKnown, isDone, byCheck, cleanLevelChecks, mergeLevelChecks, cleanRuns } from '../src/core/known.js';
import { applyLesson, applyPart, nextLesson, levelsDone, topicRows, resumeLesson, markOpened, recallQuestions, levelState } from '../src/core/course.js';
import { levelTests, levelTestId, topicTestId } from '../src/core/testrules.js';
import { newLookBacks } from '../src/core/lookback.js';
import { homeNotices } from '../src/core/today.js';
import { isStreakAlive, dayKey } from '../src/core/progress.js';
import { courseTodayPick, courseSummary, lastWorkedIn, moduleMastery, prepQuestions } from '../src/core/course.js';
import { noteLevelReached, levelUpPending } from '../src/ui/levelup.js';
import { medalFor, awardFlair, backfillFlair, storedMedal, storedTitle } from '../src/core/flair.js';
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

test('pass: the lessons are finished, his own records stay empty; 30 XP reach the daily goal; one round for the streak', () => {
  const s = defaultState();
  const res = run(s, 1, 0);
  for (const id of ids(1)) {
    const rec = recOf(res.state, id);
    assert.equal(rec.known, NOW);
    assert.equal('passed' in rec, false);
    assert.equal('perfect' in rec, false);
    assert.equal(isDone(rec), true);
  }
  assert.equal(CHECK_XP, 30);
  assert.equal(res.xp, 30);
  assert.equal(res.goalReached, true);
  assert.equal(res.state.xp, s.xp + 30);
  assert.deepEqual(res.state.xpDays, { [TODAY]: 30 });
  assert.equal(res.state.days[TODAY], 1);
  assert.equal(res.state.streak.lastDay, TODAY);
  assert.equal(medalFor(res.state, meta), null);
  assert.deepEqual(res.titles, [{ subject: 'eng', rank: 1 }], 'the first title of the subject, as after a first lesson');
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
    assert.equal('known' in row.levels[0], false, 'no other look');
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
  assert.equal(res.xp, 0);
  assert.equal(res.state.xp, 0);
  assert.equal(res.missed.length > 0, true);
  assert.equal(triedToday(res.state, meta, 1, TODAY), true);
  assert.equal(triedToday(res.state, meta, 1, TOMORROW), false);
  assert.equal(applyCheck(res.state, { subject: 'eng', meta, level: 1, questions: res.questions, results: answers(res.questions), lang: 'nl' }, TODAY, NOW), null);
  assert.equal(run(res.state, 1, 0, TOMORROW, NOW + 86400000).passed, true);
});

test('doing a lesson later that the check finished gives its XP once and makes it his own', () => {
  const known = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  assert.equal(byCheck(recOf(known, id)), true);
  const done = applyLesson(known, { subject: 'eng', lessonId: id, firstTry: { [`${id}#r0`]: true }, lang: 'nl' }, TOMORROW, NOW + 86400000);
  assert.equal(done.xp, 20);
  assert.equal(byCheck(recOf(done.state, id)), false);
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

test('a lesson the check finished never drags him back, opened before or after it, like one he did', () => {
  const id = ids(1)[0];
  const opened = markOpened(defaultState(), 'eng', id, NOW - 5);
  assert.equal(resumeLesson(opened, 'eng').lessonId, id);
  const res = run(opened, 1, 0);
  assert.equal(resumeLesson(res.state, 'eng'), null);
  assert.equal(nextLesson(res.state, meta), ids(2)[0]);
  const after = markOpened(res.state, 'eng', id, NOW + 10);
  assert.equal(resumeLesson(after, 'eng'), null);
  assert.equal(nextLesson(after, meta), ids(2)[0]);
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
      assert.equal(byCheck(lessonsOf(m)[id]), false);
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

test('every open topic module keeps at least twelve eligible questions at every level, from every topic', async () => {
  const seen = new Set();
  for (const m of MODULES.filter((x) => topicsOf(x) && !x.coming && !x.retiring)) {
    for (const lang of ['nl', 'en']) {
      const content = await loadModule(m.subject, m.id, lang);
      for (const level of [1, 2, 3, 4]) {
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

test('a lesson the check finished is owned when its questions are, like any other', () => {
  const s = run(defaultState(), 1, 0).state;
  const id = ids(1)[0];
  const n = meta.questions[id];
  const courseReviews = Object.fromEntries(Array.from({ length: n }, (_, i) => [`nl|${id}#r${i}`, { box: 9, due: TOMORROW, lesson: id }]));
  assert.equal(levelState({ ...s, courseReviews }, 'eng', id, n, 'nl'), 'owned');
  assert.equal(levelState(s, 'eng', id, n, 'nl'), 'passed');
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

// ---- 24 December: XP once, all four levels, left halfway, finished is finished ----
const DAY3 = '2026-12-25';
const day = 86400000;
const allDone = (upTo, how = { known: NOW }) => withLessons(defaultState(), Object.fromEntries([1, 2, 3, 4].filter((l) => l <= upTo).flatMap((l) => ids(l)).map((id) => [id, { ...how }])));

test('the 30 XP come once per level: undone and passed again gives none, on either device and after an older version', () => {
  const first = run(defaultState(), 1, 0);
  const u = undoCheck(first.state, meta, 1, NOW + 1000);
  assert.equal(xpGiven(u, meta, 1), true);
  assert.equal(xpGiven(u, meta, 2), false);
  const again = run(u, 1, 0, TOMORROW, NOW + day);
  assert.equal(again.passed, true);
  assert.equal(again.xp, 0);
  assert.equal(again.state.xp, 30);
  // the laptop still has the level open and merges in either order
  const laptop = defaultState();
  for (const m of [mergeStates(laptop, syncable(u)), mergeStates(u, syncable(laptop))]) {
    assert.equal(m.xp, 30);
    assert.equal(run(m, 1, 0, TOMORROW, NOW + day).xp, 0);
  }
  // through the older app, which knows neither the mark nor levels 3 and 4
  const old = oldReload(oldMerge(oldReload(defaultState()), oldSyncable(u)));
  for (const m of [mergeStates(defaultState(), oldSyncable(old)), reload(old), mergeStates(reload(old), syncable(defaultState()))]) assert.equal(run(m, 1, 0, TOMORROW, NOW + day).xp, 0);
  // passed on both devices before they met: the total is not doubled, and the marks agree
  const other = run(defaultState(), 1, 1, TODAY, NOW + 5).state;
  const a = mergeStates(first.state, syncable(other));
  const b = mergeStates(other, syncable(first.state));
  assert.equal(a.xp, 30);
  assert.equal(b.xp, 30);
  assert.equal(a.xpDays[TODAY], 30);
  assert.deepEqual(a.courses.eng.lessons, b.courses.eng.lessons);
  // Werkkennis is its own 30
  assert.equal(run(first.state, 2, 0).xp, 30);
});

test('a damaged XP mark is dropped on load and merge', () => {
  for (const v of ['x', -1, 1e300, null, {}]) {
    const bad = withLessons(defaultState(), { [ids(1)[0]]: { knownXp: v } });
    for (const s of [reload(bad), mergeStates(defaultState(), bad)]) assert.equal(run(s, 1, 0).xp, 30, String(v));
  }
});

test('all four levels, each once the one below is finished in every topic, done or by the check', () => {
  let s = defaultState();
  for (const level of [1, 2, 3, 4]) {
    for (const other of [1, 2, 3, 4]) assert.equal(checkOpen(s, meta, other), other === level, `${level}: ${other}`);
    const res = run(s, level, 0, TODAY, NOW + level);
    assert.equal(res.passed, true);
    assert.equal(res.questions.length, CHECK_SIZE);
    assert.ok(res.questions.every((q) => ids(level).includes(q.lessonId)));
    s = reload(res.state);
    assert.equal(triedToday(s, meta, level, TODAY), true, 'the attempt is kept');
    assert.deepEqual([1, 2, 3, 4].map((l) => canUndo(s, meta, l)), [1, 2, 3, 4].map((l) => l === level), 'only the highest can be taken back');
  }
  assert.equal(s.xp, 120);
  assert.equal(nextLesson(s, meta), null);
  assert.equal(levelsDone(s, meta).done, meta.lessons.length);
  assert.equal(moduleMastery(s, meta, 'nl'), 'practise');
  assert.equal(checkOpen(allDone(2, { passed: 5 }), meta, 3), true);
  // a topic test stands on all four levels
  const tested = { ...s, courses: { ...s.courses, eng: { ...s.courses.eng, tests: { [topicTestId(meta.id, topicsOf(meta)[0].id)]: { best: 50, last: 50, attempts: 1, lastDay: TODAY, byTopic: {}, items: [] } } } } };
  assert.equal(canUndo(tested, meta, 4), false);
});

test('the attempts of levels 3 and 4 pass the cleaning, another number does not', () => {
  const at = { day: TODAY, n: 1, items: [] };
  assert.deepEqual(Object.keys(cleanLevelChecks({ 'eng.flow/3': at, 'eng.flow/4': at, 'eng.flow/5': at, 'eng.flow/0': at, 'eng.flow/33': at })), ['eng.flow/3', 'eng.flow/4']);
});

test('the module finished by the check: bronze and its title at that moment, silver and gold still ask his own work', () => {
  const res = run(allDone(3), 4, 0);
  assert.deepEqual(res.medals.map((m) => [m.moduleId, m.tier]), [['eng.flow', 'bronze']]);
  const best = { best: 100, last: 100, attempts: 1, lastDay: TODAY, byTopic: {}, items: [] };
  const tested = { ...res.state, courses: { ...res.state.courses, eng: { ...res.state.courses.eng, tests: { [levelTestId(meta.id, 4)]: best } } } };
  assert.equal(medalFor(tested, meta), 'bronze');
  assert.equal(medalFor(withLessons(tested, Object.fromEntries(ids(1).concat(ids(2), ids(3)).map((id) => [id, { passed: 5, perfect: 5 }]))), meta), 'gold');
  // the level-up moment waits, once
  const up = noteLevelReached(allDone(3), res.state, meta);
  assert.equal(levelUpPending(up, meta.id), true);
  assert.equal(noteLevelReached(defaultState(), run(defaultState(), 1, 0).state, meta).ui.levelUpPending, undefined);
  // taken back: the medal and the title stay (nothing earned is taken away) and are not given a second time
  const u = undoCheck(res.state, meta, 4, NOW + 5);
  assert.equal(storedMedal(u, 'eng', meta.id), 'bronze');
  assert.equal(storedTitle(u, 'eng'), storedTitle(res.state, 'eng'));
  const again = run(u, 4, 0, TOMORROW, NOW + day);
  assert.deepEqual([again.medals, again.titles, again.xp], [[], [], 0]);
});

test('lessons he marked before today: what they give now is stored at the next start and told once, in one line', () => {
  const s = { ...allDone(4), ui: { flairBackfilled: true } };
  const r = backfillFlair(s, NOW + day);
  assert.equal(storedMedal(r.state, 'eng', meta.id), 'bronze');
  assert.equal(r.state.ui.flairNote.medals, 1);
  assert.equal(r.state.xp, s.xp);
  assert.deepEqual(r.state.courses.eng.lessons, s.courses.eng.lessons);
  const next = backfillFlair(r.state, NOW + 2 * day);
  assert.equal(next.state, r.state);
  // only a title: the line still comes, without "0 medals"
  const basis = backfillFlair({ ...allDone(1), ui: { flairBackfilled: true } }, NOW).state;
  assert.deepEqual(basis.ui.flairNote, { medals: 0, subject: 'eng', rank: 1, known: true });
  assert.equal(homeNotices(basis, TODAY, { onStart: true }).note.rank, 1);
  // nobody else is touched
  const plain = { ...defaultState(), ui: { flairBackfilled: true } };
  assert.equal(backfillFlair(plain, NOW).state, plain);
});

test('left halfway: the first answer is the attempt of the day, and it goes on where it was, also after a reload', () => {
  const realDay = dayKey(new Date()); // load() drops the runs of another day
  const s = defaultState();
  const questions = composeCheck(s, meta, 1, mod);
  let now = keepAnswer(s, { meta, level: 1, questions, results: { [questions[0].id]: true } }, realDay);
  now = keepAnswer(now, { meta, level: 1, questions, results: { [questions[0].id]: true, [questions[1].id]: false } }, realDay);
  assert.equal(now.courses.eng.levelChecks['eng.flow/1'].n, 1);
  assert.equal(now.xp, 0);
  assert.deepEqual(now.days, {});
  for (const x of [now, reload(now)]) {
    const r = runOf(x, meta, 1, realDay);
    assert.deepEqual(r.given, { [questions[0].id]: true, [questions[1].id]: false });
    assert.deepEqual(resumeCheck(r, meta, 1, mod), questions, 'the same questions, their options in the same order');
    assert.equal(triedToday(x, meta, 1, realDay), true);
    assert.ok(eligible(x, meta, 1, mod).length);
  }
  // finished: scored on all eight, the run is gone, still one attempt
  const res = applyCheck(now, { subject: 'eng', meta, level: 1, questions, results: answers(questions, 1), lang: 'nl', day: realDay }, realDay, NOW);
  assert.equal(res.passed, true);
  assert.equal('knownRuns' in res.state.ui, false);
  assert.equal(res.state.courses.eng.levelChecks['eng.flow/1'].n, 1);
  assert.equal(applyCheck(res.state, { subject: 'eng', meta, level: 2, questions, results: {}, lang: 'nl' }, realDay, NOW).passed, false);
  // the run never leaves the device, the attempt does
  assert.equal('ui' in syncable(now), false);
  const laptop = mergeStates(defaultState(), syncable(now));
  assert.equal(runOf(laptop, meta, 1, realDay), null);
  assert.equal(triedToday(laptop, meta, 1, realDay), true);
});

test('an unfinished check of yesterday is over: it was that day\'s attempt, and today asks other questions', () => {
  const s = defaultState();
  const questions = composeCheck(s, meta, 1, mod);
  const left = keepAnswer(s, { meta, level: 1, questions, results: { [questions[0].id]: true } }, TODAY);
  assert.equal(runOf(left, meta, 1, TOMORROW), null);
  assert.equal(triedToday(left, meta, 1, TOMORROW), false);
  const asked = new Set(questions.map((q) => q.id));
  const fresh = composeCheck(left, meta, 1, mod);
  assert.ok(fresh.every((q) => !asked.has(q.id)));
  const next = keepAnswer(left, { meta, level: 1, questions: fresh, results: { [fresh[0].id]: true } }, TOMORROW);
  assert.equal(next.courses.eng.levelChecks['eng.flow/1'].n, 2);
  assert.equal('knownRuns' in reload(left).ui, false, 'cleared on load');
  // begun before midnight and still on screen after it: he may finish it
  const res = applyCheck(left, { subject: 'eng', meta, level: 1, questions, results: answers(questions), lang: 'nl', day: TODAY }, TOMORROW, NOW + day);
  assert.equal(res.passed, true);
  assert.equal(res.state.days[TOMORROW], 1);
});

test('a stored run is untrusted: only ids of our shape, booleans, and never a full or an empty one', () => {
  const id = `${ids(1)[0]}#r0`;
  const id2 = `${ids(1)[0]}#r1`;
  const good = { day: TODAY, n: 0, items: [id, id2], given: { [id]: true } };
  assert.deepEqual(cleanRuns({ 'eng.flow/1': { ...good, extra: '<b>' } }), { 'eng.flow/1': good });
  const bad = [null, 'x', { ...good, day: 'soon' }, { ...good, n: 1e9 }, { ...good, items: ['<img>', id] }, { ...good, items: [id, id] }, { ...good, items: 'abc' },
    { ...good, given: {} }, { ...good, given: { [id]: 'yes' } }, { ...good, given: { [id]: true, [id2]: false } }, { ...good, items: Array.from({ length: 9 }, (_, i) => `a#r${i}`) }];
  for (const r of bad) assert.deepEqual(cleanRuns({ 'eng.flow/1': r }), {}, JSON.stringify(r));
  assert.deepEqual(cleanRuns(JSON.parse(`{"__proto__":${JSON.stringify(good)},"<x>/1":${JSON.stringify(good)}}`)), {});
  assert.deepEqual(cleanRuns([good]), {});
});

test('a finished check alone keeps the streak and marks the day, passed or not, everywhere and after a sync', () => {
  for (const wrong of [0, 4]) {
    const before = { ...defaultState(), streak: { count: 5, lastDay: '2026-12-22' }, days: { '2026-12-22': 1 } };
    const s = run(before, 1, wrong).state;
    const other = { ...defaultState(), streak: { count: 5, lastDay: '2026-12-22' }, days: { '2026-12-22': 1 } };
    for (const x of [s, reload(s), mergeStates(other, syncable(s)), mergeStates(s, syncable(other))]) {
      assert.deepEqual([x.streak.count, x.streak.lastDay], [6, TODAY]);
      assert.equal(isStreakAlive(x.streak, TOMORROW), true);
      assert.equal(x.days[TODAY], 1);
      assert.equal(lastWorkedIn(x, 'eng'), NOW);
      assert.equal(courseSummary(x, 'eng', 'nl', TODAY).strip.at(-1), 1, 'the bar of today on the progress screen');
    }
  }
});

test('what counts lessons counts these: today\'s step, the refresh before an event', () => {
  const only = [meta];
  const done = allDone(4);
  assert.equal(courseTodayPick(done, 'eng', 'nl', TODAY, only, []).reason, 'test');
  const tested = { ...done, courses: { ...done.courses, eng: { ...done.courses.eng, tests: { [levelTestId(meta.id, 1)]: { best: 50, last: 50, attempts: 1, lastDay: TODAY, byTopic: {}, items: [] } } } } };
  const pick = courseTodayPick(tested, 'eng', 'nl', TODAY, only, []);
  assert.equal(pick.reason, 'situation', 'every lesson is finished: practice is next, not nothing');
  assert.equal(moduleMastery(done, meta, 'nl'), 'practise');
  // before an event only the questions he has met: the others may lean on a text he never read
  assert.deepEqual(prepQuestions(done, { topics: [meta.id] }, 'nl', TODAY, 5, only), []);
  const s = run(defaultState(), 1, 0);
  const asked = new Set(s.questions.map((q) => q.id));
  const prep = prepQuestions(s.state, { topics: [meta.id] }, 'nl', TODAY, 5, only);
  assert.equal(prep.length, 5);
  assert.ok(prep.every((id) => asked.has(id)));
});

test('a question rewritten to stand on its own is off the list and can be asked', async () => {
  const data = MODULES.find((m) => m.id === 'perf.data');
  for (const lang of ['nl', 'en']) {
    const content = await loadModule(data.subject, data.id, lang);
    const q = recallQuestions(content.lessons.find((l) => l.id === 'perf.data.blindspot')).find((x) => x.id === 'perf.data.blindspot#r4');
    assert.ok(standsAlone(q), lang);
  }
});
