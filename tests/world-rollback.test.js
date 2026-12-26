// This pins what happens to the progress of World knowledge on a release that knows the subject but does not show it:
// v792 (the first such one) and v812 (live when the subject opened), both frozen in tests/fixtures. That is a second
// device that has not updated, and the same device after going back: nothing of the subject is lost, on the device or
// in the cloud. Below v792 see tests/world-oldclient.test.js (the cloud keeps it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as nowSync from '../src/core/sync.js';
import * as nowStore from '../src/core/storage.js';
import * as oldSync from './fixtures/v792-client/sync.js';
import * as oldStore from './fixtures/v792-client/storage.js';
import * as liveSync from './fixtures/v812-client/sync.js';
import * as liveStore from './fixtures/v812-client/storage.js';
import { addPlan, answerPlan, savePlanDraft, skipDueToday } from '../src/core/course.js';
import { applyTest, keepTest, readKept, dropKept } from '../src/core/practicetest.js';
import { MODULES } from '../src/content/courses/index.js';
import { mem } from './fixtures/perf-gen.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
// The module list of v792 to v796 (v797 has Money's lessons, off the bar): Money still a place on the map, without lessons.
const OLD_MODULES = MODULES.map((m) => (m.id === 'world.money' ? { ...m, coming: true, topics: [], lessons: [], questions: {}, parts: undefined, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
const saveLoad = (store, s, modules) => { const b = mem(); store.save(b, s); return store.load(b, modules); };
const LESSON = MODULES.find((m) => m.id === 'world.money').lessons[0];
// v812 has Money's lessons in its list, only not on the bar.
const CLIENTS = [['v792', oldStore, oldSync, OLD_MODULES], ['v812', liveStore, liveSync, MODULES]];

// What a learner of this release can have of World knowledge.
function used() {
  const s = nowStore.load(mem());
  s.courses.eng.lessons['eng.flow.takt'] = { read: 1, passed: 2 };
  s.courses.world = {
    ...s.courses.world, lessons: { [LESSON]: { opened: 3, read: 10, passed: 11, parts: { use: { ts: 9, ok: true } } } },
    sessions: [{ ts: 12, day: '2026-12-23', kind: 'lesson', lessonId: LESSON }], medals: { 'world.money': { tier: 'bronze', ts: 13 } },
    seenIntros: ['world.money'], seenLevels: ['world.money/inflation#2'], title: { rank: 1, ts: 15 },
  };
  s.titles = { world: { rank: 1, ts: 15 } };
  s.courseReviews = { [`nl|${LESSON}#r0`]: { box: 2, due: '2026-12-25', lesson: LESSON, subject: 'world', lang: 'nl' } };
  s.ui = { ...s.ui, subject: 'world' };
  // v797: his own rating of the final recording, and an item of "Wereld nu" he read.
  s.courses.speak.spoken = { 'speak.words': { ts: 16, rating: 4 } };
  s.courses.world.lessons['world.now.d20261228'] = { parts: { i1: { ts: 17, ok: true } } };
  s.streak = { count: 4, lastDay: '2026-12-23' };
  return saveLoad(nowStore, s);
}
const kept = (x) => ({ world: x.courses.world, eng: x.courses.eng, title: x.titles.world, box: x.courseReviews[`nl|${LESSON}#r0`], streak: x.streak, xp: x.xp, spoken: x.courses.speak.spoken });

test('going back to a release that hides the subject keeps everything of it on the device, and forward again shows it', () => {
  const now = used();
  assert.ok(now.courses.world.lessons[LESSON].passed);
  const back = saveLoad(oldStore, copy(now), OLD_MODULES);
  assert.deepEqual(copy(kept(back)), copy(kept(now)));
  assert.equal(back.ui.subject, 'world', 'remembered; that release shows the start screen for a subject off its bar');
  const again = saveLoad(oldStore, copy(back), OLD_MODULES);
  assert.deepEqual(copy(kept(saveLoad(nowStore, copy(again)))), copy(kept(now)));
});

test('a device on such a release shares the row: it keeps the subject there, in both directions, and settles', () => {
  const now = used();
  let row = copy(nowSync.syncable(now));
  const start = copy(row.courses.world);
  let other = saveLoad(oldStore, oldStore.load(mem()), OLD_MODULES);
  other.courses.eng.lessons['eng.flow.balance'] = { read: 20, passed: 21 };
  for (let i = 0; i < 3; i++) {
    other = oldSync.mergeStates(other, copy(row));
    row = copy(oldSync.syncable(other));
    assert.deepEqual(row.courses.world, start, `old sync ${i}`);
    assert.ok(row.courseReviews[`nl|${LESSON}#r0`]);
    assert.deepEqual(row.titles.world, { rank: 1, ts: 15 });
    assert.deepEqual(row.courses.speak.spoken, now.courses.speak.spoken);
    other = saveLoad(oldStore, other, OLD_MODULES);
  }
  const merged = nowSync.mergeStates(now, copy(row));
  assert.deepEqual(copy(merged.courses.world), copy(now.courses.world));
  assert.ok(merged.courses.eng.lessons['eng.flow.balance'].passed);
  assert.deepEqual(copy(nowSync.syncable(nowSync.mergeStates(merged, copy(nowSync.syncable(merged))))), copy(nowSync.syncable(merged)));
});

test('a rating the older release still holds never lowers the one given since, once this release syncs again', () => {
  const now = used();
  const other = oldSync.mergeStates(saveLoad(oldStore, oldStore.load(mem()), OLD_MODULES), copy(nowSync.syncable(now)));
  now.courses.speak.spoken = { 'speak.words': { ts: 30, rating: 5 } };
  const row = copy(oldSync.syncable(oldSync.mergeStates(other, copy(nowSync.syncable(now)))));
  assert.deepEqual(copy(nowSync.syncable(nowSync.mergeStates(now, row))).courses.speak.spoken, { 'speak.words': { ts: 30, rating: 5 } });
});

// ---- What was added since v797: "Did you use it?", the practice tests, "I know this already", reviews skipped ----
const TEST = 'world.money/topic/inflation';
const QUESTIONS = [1, 2].map((n) => ({ id: `world.money.test.q${n}`, topic: 'inflation', level: n, q: `Question ${n}`, options: ['a', 'b'], answer: 'a' }));
const DAY = '2026-12-24';
const NOW = Date.parse('2026-12-24T10:00:00Z');
// Written by the app's own functions, so a changed shape is seen here.
function usedSince() {
  let s = used();
  const [, second, third] = MODULES.find((m) => m.id === 'world.money').lessons;
  s = addPlan(s, { subject: 'world', lessonId: LESSON, text: 'Explain inflation to a colleague' }, '2026-12-20', 'p1');
  s = answerPlan(s, { subject: 'world', id: 'p1', used: 'partly', note: 'It worked at lunch' }, NOW);
  s = addPlan(s, { subject: 'world', lessonId: second, text: 'Read the index clause' }, DAY, 'p2');
  s = savePlanDraft(s, { subject: 'world', lessonId: third, text: 'Half a line' });
  s = applyTest(s, { subject: 'world', testId: TEST, questions: QUESTIONS, results: { [QUESTIONS[0].id]: true }, lang: 'nl' }, DAY, NOW).state;
  s = skipDueToday(s, 'world', DAY);
  const c = s.courses.world;
  s.courses = { ...s.courses, world: { ...c, levelChecks: { 'world.money/1': { day: DAY, n: 1, items: [`${third}#r0`] } }, lessons: { ...c.lessons, [third]: { known: NOW } } } };
  return saveLoad(nowStore, s);
}

test('everything a learner of this release can have is in the state these tests play with', () => {
  const s = usedSince();
  const w = s.courses.world;
  assert.deepEqual([w.plans.length, w.plans.find((p) => p.id === 'p1').outcome.note, w.tests[TEST].best, w.levelChecks['world.money/1'].n, w.dueSkip, s.ui.planDraft.subject],
    [2, 'It worked at lunch', 50, 1, DAY, 'world']);
  assert.ok(Object.values(w.lessons).some((l) => l.known === NOW));
});

for (const [name, store, sync, modules] of CLIENTS) {
  test(`${name}: plans, tests, level checks and a line half typed survive going back and forward again`, () => {
    const now = usedSince();
    const back = saveLoad(store, copy(now), modules);
    assert.deepEqual(copy({ ...kept(back), draft: back.ui.planDraft }), copy({ ...kept(now), draft: now.ui.planDraft }));
    const again = saveLoad(nowStore, copy(saveLoad(store, copy(back), modules)));
    assert.deepEqual(copy({ ...kept(again), draft: again.ui.planDraft }), copy({ ...kept(now), draft: now.ui.planDraft }));
  });

  test(`${name}: as a second device it hands all of it on, and what it holds from before never wins`, () => {
    const now = usedSince();
    let row = copy(nowSync.syncable(now));
    const start = copy(row.courses.world);
    let other = saveLoad(store, store.load(mem()), modules);
    for (let i = 0; i < 3; i++) {
      other = saveLoad(store, sync.mergeStates(other, copy(row)), modules);
      row = copy(sync.syncable(other));
      assert.deepEqual(row.courses.world, start, `sync ${i}`);
    }
    // He goes on here: a plan answered, a better test, a second level check. The other device still holds the old ones.
    let later = answerPlan(now, { subject: 'world', id: 'p2', used: 'yes', note: 'Found it' }, NOW + 1000);
    later = applyTest(later, { subject: 'world', testId: TEST, questions: QUESTIONS, results: Object.fromEntries(QUESTIONS.map((q) => [q.id, true])), lang: 'nl' }, '2026-12-25', NOW + 2000).state;
    const w = later.courses.world;
    later = { ...later, courses: { ...later.courses, world: { ...w, levelChecks: { 'world.money/1': { day: '2026-12-25', n: 2, items: [] } } } } };
    const merged = nowSync.mergeStates(later, copy(sync.syncable(sync.mergeStates(other, copy(nowSync.syncable(later))))));
    for (const k of ['lessons', 'plans', 'tests', 'levelChecks', 'sessions', 'medals', 'title']) assert.deepEqual(copy(merged.courses.world[k]), copy(later.courses.world[k]), k);
    assert.equal(merged.courses.world.tests[TEST].best, 100);
  });

  test(`${name}: a backup file with World progress is read back whole`, () => {
    const now = usedSince();
    const got = store.parseBackup(nowStore.exportText(now, JSON.stringify(now)), modules);
    assert.deepEqual(copy(kept(got.state || got)), copy(kept(now)));
  });
}

// Kept beside the state, on this phone only: it is not in the synced row, and a release without the subject on its bar
// leaves it alone until another test is finished.
test('a finished test of World not handed in stays on the phone, out of the row, and is there after going back and forward', () => {
  const box = new Map();
  const phone = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => { box.set(k, String(v)); }, removeItem: (k) => { box.delete(k); } };
  const now = usedSince();
  nowStore.save(phone, now);
  keepTest(phone, TEST, QUESTIONS, ['a', 'b']);
  const other = liveStore.load(phone, MODULES);
  liveStore.save(phone, other);
  assert.deepEqual(readKept(phone, TEST, QUESTIONS), ['a', 'b']);
  assert.equal(readKept(phone, 'eng.flow/topic/oee', QUESTIONS), null);
  assert.doesNotMatch(JSON.stringify(nowSync.syncable(nowStore.load(phone))), /test:kept/);
  dropKept(phone);
  assert.equal(readKept(phone, TEST, QUESTIONS), null);
});
