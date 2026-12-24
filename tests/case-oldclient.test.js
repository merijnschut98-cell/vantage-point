// Hard cases: a phone still on the release without their screens (frozen in tests/fixtures/pre-case-client) shares
// one cloud row with a phone that has them. The old client does not know courses.<subject>.cases. It keeps the field
// on load and takes it over from the cloud, but cannot merge it: a stale copy of its own goes over the cloud's for
// one round. The new phone merges its own records back at its next sync, so nothing is ever lost.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeStates, syncable } from '../src/core/sync.js';
import { load, save, defaultState } from '../src/core/storage.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/pre-case-client/sync.js';
import { load as oldLoad, save as oldSave } from './fixtures/pre-case-client/storage.js';
import { mem } from './fixtures/perf-gen.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
const reloadNew = (s) => { const b = mem(); save(b, s); return load(b); };
const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
const syncNew = (local, cloud) => { const m = mergeStates(local, copy(cloud)); return { local: m, cloud: copy(syncable(m)) }; };
const syncOld = (local, cloud) => { const m = oldMerge(local, copy(cloud)); return { local: m, cloud: copy(oldSyncable(m)) }; };

const PUMP = 'eng.case.pomphuis';
const FIRST = { plays: 1, first: 77, firstDay: '2026-12-23', done: { s: 5, v: 1, n: 1, p: 'a.ab.a.a.a.a' } };
const withCase = (s, rec) => ({
  ...s, xp: 30, badges: { caseFirst: 9 },
  courses: { ...s.courses, eng: { ...s.courses.eng, cases: { [PUMP]: copy(rec) }, sessions: [{ day: '2026-12-23', kind: 'case', caseId: PUMP, ts: 9 }] } },
});

test('without a case the new client loads and merges exactly as the old one', () => {
  const s = { ...defaultState(), xp: 12 };
  assert.deepEqual(copy(reloadNew(s)), copy(reloadOld(s)));
  assert.deepEqual(copy(syncable(mergeStates(s, copy(syncable(s))))), copy(oldSyncable(oldMerge(s, copy(oldSyncable(s))))));
});

test('the old client keeps the records on load, keeps the rest, and does not break', () => {
  const s = withCase(reloadNew(defaultState()), FIRST);
  const back = reloadOld(copy(s));
  assert.deepEqual(back.courses.eng.cases, { [PUMP]: FIRST });
  assert.equal(back.xp, 30);
  assert.equal(back.courses.eng.sessions.length, 1);
});

test('an old phone that never had a case leaves the cloud record alone, over and over', () => {
  let { cloud } = syncNew(withCase(reloadNew(defaultState()), FIRST), syncable(defaultState()));
  let b = reloadOld(defaultState());
  for (let i = 0; i < 3; i++) {
    ({ local: b, cloud } = syncOld(b, cloud));
    b = reloadOld(b);
    assert.deepEqual(cloud.courses.eng.cases, { [PUMP]: FIRST }, `sync ${i}`);
  }
  assert.deepEqual(syncNew(reloadNew(defaultState()), cloud).local.courses.eng.cases, { [PUMP]: FIRST });
});

test('an old phone with a stale copy goes over the cloud, and the new phone puts everything back', () => {
  let a = withCase(reloadNew(defaultState()), FIRST);
  let cloud = copy(syncable(a));
  let b = syncOld(reloadOld(defaultState()), cloud).local; // holds the first record
  const later = { plays: 2, first: 77, firstDay: '2026-12-23', done: { s: 6, v: 1, n: 2, p: 'b.ab.a.a.a.a' }, progress: { s: 7, v: 1, n: 3, p: 'a' } };
  a.courses.eng.cases[PUMP] = later;
  ({ local: a, cloud } = syncNew(a, cloud));
  cloud = syncOld(b, cloud).cloud;
  assert.equal(cloud.courses.eng.cases[PUMP].plays, 1, 'the old phone wrote its stale copy');
  ({ local: a, cloud } = syncNew(a, cloud));
  assert.deepEqual(cloud.courses.eng.cases[PUMP], later);
  assert.deepEqual(a.courses.eng.cases[PUMP], later);
  assert.equal(a.xp, 30, 'no XP twice');
});

test('the old phone drops the new badges from its own push, and the new phone puts them back', () => {
  let a = withCase(reloadNew(defaultState()), FIRST);
  let cloud = copy(syncable(a));
  cloud = syncOld(reloadOld(defaultState()), cloud).cloud;
  ({ cloud } = syncNew(a, cloud));
  assert.equal(cloud.badges.caseFirst, 9);
});
