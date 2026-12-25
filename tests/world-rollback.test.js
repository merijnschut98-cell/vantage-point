// World knowledge is on the screen from the release after v797. This pins what happens to its progress on a release
// that knows the subject but does not show it: v792 (frozen in tests/fixtures/v792-client, the first such one) up to
// v797, whose stored fields (the rating for speaking gold, a news item read) v792 does not know. That is a second device that has not updated, and the same device after going back a version: nothing of the
// subject is lost, on the device or in the cloud. Below v792 see tests/world-oldclient.test.js (the cloud keeps it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as nowSync from '../src/core/sync.js';
import * as nowStore from '../src/core/storage.js';
import * as oldSync from './fixtures/v792-client/sync.js';
import * as oldStore from './fixtures/v792-client/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import { mem } from './fixtures/perf-gen.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
// The module list of v792 to v796 (v797 has Money's lessons, off the bar): Money still a place on the map, without lessons.
const OLD_MODULES = MODULES.map((m) => (m.id === 'world.money' ? { ...m, coming: true, topics: [], lessons: [], questions: {}, parts: undefined, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
const saveLoad = (store, s, modules) => { const b = mem(); store.save(b, s); return store.load(b, modules); };
const LESSON = MODULES.find((m) => m.id === 'world.money').lessons[0];

// What a learner of this release can have of World knowledge.
function used() {
  const s = nowStore.load(mem());
  s.courses.eng.lessons['eng.flow.takt'] = { read: 1, passed: 2 };
  s.courses.world = {
    ...s.courses.world, lessons: { [LESSON]: { opened: 3, read: 10, passed: 11, parts: { use: { ts: 9, ok: true } } } },
    sessions: [{ ts: 12, day: '2026-12-23', kind: 'lesson', lessonId: LESSON }], medals: { 'world.money': { tier: 'bronze', ts: 13 } },
    tests: { 'world.money': { best: 80, ts: 14 } }, seenIntros: ['world.money'], seenLevels: ['world.money/inflation#2'], title: { rank: 1, ts: 15 },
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
