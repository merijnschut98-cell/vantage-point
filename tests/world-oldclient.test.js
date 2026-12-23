// World knowledge, design step 1: a phone still on the release without it (frozen in tests/fixtures/pre-world-client)
// shares one cloud row with a phone that has it. The old client may drop courses.world on its own reload (the next
// sync brings it back); the cloud must never lose it, and nothing else may be lost.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mergeStates, syncable } from '../src/core/sync.js';
import { load, save, defaultState } from '../src/core/storage.js';
import { afterSync } from '../src/core/flair.js';
import { dueCount } from '../src/core/coursereview.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/pre-world-client/sync.js';
import { load as oldLoad, save as oldSave } from './fixtures/pre-world-client/storage.js';
import { BEFORE, mem } from './fixtures/perf-gen.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
const reloadNew = (s) => { const b = mem(); save(b, s); return load(b); };
const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
const syncNew = (local, cloud) => { const m = mergeStates(local, copy(cloud)); return { local: m, cloud: copy(syncable(m)) }; };
const syncOld = (local, cloud) => { const m = oldMerge(local, copy(cloud)); return { local: m, cloud: copy(oldSyncable(m)) }; };

const speakFx = JSON.parse(fs.readFileSync(new URL('./fixtures/v19-state-before-speak-modules.json', import.meta.url), 'utf8')).state;
const FIXTURES = [['perf-before', BEFORE.state], ['speak-before', speakFx], ['empty', defaultState()]];
const OLD_SUBJECTS = ['eng', 'pm', 'speak', 'perf'];

// What a newer phone can put under the world subject.
const WORLD = {
  lessons: { 'world.money.inflation': { read: 10, passed: 11 } }, sessions: [{ ts: 12, day: '2026-12-23', kind: 'lesson', lessonId: 'world.money.inflation' }],
  plans: [], prepped: [], medals: { 'world.money': { tier: 'bronze', ts: 13 } }, checks: {}, tests: {}, seenIntros: ['world.money'], seenLevels: ['world.money/inflation#2'],
  title: { rank: 2, ts: 14 },
};
const BOX = { box: 2, due: '2026-12-01', lesson: 'world.money.inflation', subject: 'world', lang: 'nl' };
const withWorld = (s) => ({
  ...s, titles: { ...s.titles, world: { rank: 2, ts: 14 } }, courses: { ...s.courses, world: copy(WORLD) },
  courseReviews: { ...s.courseReviews, 'nl|world.money.inflation#r0': { ...BOX } }, ui: { ...s.ui, subject: 'world' },
});
const noWorld = (s) => { const c = copy(s); delete c.courses.world; return c; };

test('for the four subjects the new client loads and merges as the old one did', () => {
  for (const [name, st] of FIXTURES) {
    assert.deepEqual(noWorld(reloadNew(copy(st))), copy(reloadOld(copy(st))), `${name}: load`);
    const other = { ...copy(st), xp: (st.xp || 0) + 5 };
    assert.deepEqual(noWorld(syncable(mergeStates(reloadNew(copy(st)), syncable(other)))), noWorld(copy(oldSyncable(oldMerge(reloadOld(copy(st)), syncable(other))))), `${name}: merge`);
  }
});

test('the old client drops courses.world on its own reload, keeps the rest and does not break', () => {
  const s = withWorld(reloadNew(copy(speakFx)));
  const back = reloadOld(copy(s));
  assert.equal(back.courses.world, undefined);
  assert.equal('subject' in back.ui, false, 'an unknown remembered subject falls back to the start screen');
  for (const k of ['history', 'xp', 'streak', 'days', 'drillLevels', 'reviews', 'speakMedals']) assert.deepEqual(back[k], s[k], k);
  for (const sub of OLD_SUBJECTS) assert.deepEqual(back.courses[sub].lessons, s.courses[sub].lessons, sub);
  assert.ok(back.courseReviews['nl|world.money.inflation#r0'], 'the box stays in the queue');
  assert.equal(dueCount(back.courseReviews, '2026-12-23', 'eng', 'nl'), dueCount(s.courseReviews, '2026-12-23', 'eng', 'nl'));
});

test('an old client syncing in between never loses courses.world in the cloud, in any order', () => {
  for (const [name, st] of FIXTURES) {
    let a = withWorld(reloadNew(copy(st)));
    let cloud;
    ({ local: a, cloud } = syncNew(a, syncable(reloadNew(copy(st)))));
    const world = copy(cloud.courses.world);
    let b = reloadOld(copy(st));
    for (let i = 0; i < 3; i++) {
      ({ local: b, cloud } = syncOld(b, cloud));
      assert.deepEqual(cloud.courses.world, world, `${name}: old sync ${i}`);
      assert.ok(cloud.courseReviews['nl|world.money.inflation#r0'], `${name}: box ${i}`);
      b = reloadOld(b); // drops courses.world locally; the next merge takes the cloud's again
    }
    // a new phone that pulls everything gets the record and the title back
    const c = syncNew(reloadNew(defaultState()), cloud).local;
    assert.deepEqual(c.courses.world.lessons, WORLD.lessons, name);
    assert.deepEqual(c.courses.world.medals, WORLD.medals, name);
    assert.deepEqual(c.titles.world, { rank: 2, ts: 14 }, `${name}: the old client drops titles.world, the course copy restores it`);
    assert.equal(afterSync(c, BEFORE.now).titles.world.rank, 2, name);
  }
});

test('a stale world record in an old tab never lowers what a newer phone added', () => {
  let a = withWorld(reloadNew(copy(speakFx)));
  let cloud = copy(syncable(a));
  const b = syncOld(reloadOld(copy(speakFx)), cloud).local; // holds the first world record in memory
  a.courses.world.lessons['world.money.debt'] = { read: 20, passed: 21 };
  ({ local: a, cloud } = syncNew(a, cloud));
  cloud = syncOld(b, cloud).cloud;
  assert.deepEqual(Object.keys(cloud.courses.world.lessons).sort(), ['world.money.debt', 'world.money.inflation']);
});
