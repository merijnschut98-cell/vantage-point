// The stored record of the hard cases: cleaned by shape on load and on sync, merged without loss in either order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanRecord, cleanCases, mergeCases, recordOf } from '../src/core/caserecord.js';
import { load, save, defaultState, parseBackup } from '../src/core/storage.js';
import { mergeStates, syncable, restoreState } from '../src/core/sync.js';
import { mem } from './fixtures/perf-gen.js';

const PUMP = 'eng.case.pomphuis';
const run = (n, p, more) => ({ s: 1, v: 1, n, p, ...more });
const FULL = 'a.ab.a.a.a.a';
const rec = (more) => ({ plays: 1, first: 60, firstDay: '2026-12-23', done: run(1, FULL), ...more });
const reload = (s) => { const b = mem(); save(b, s); return load(b); };
const withCases = (s, cases, subject = 'eng') => ({ ...s, courses: { ...s.courses, [subject]: { ...s.courses[subject], cases } } });

test('a record keeps only well-formed parts', () => {
  assert.deepEqual(cleanRecord(rec()), rec());
  assert.deepEqual(cleanRecord(rec({ extra: '<img onerror=1>', done: { ...run(1, FULL), x: 1 } })), rec());
  for (const bad of [null, 5, 'x', [], {}, { plays: 0 }, { plays: -1 }, { plays: '1' }, { plays: 1e9 }, Object.create(rec())]) assert.equal(cleanRecord(bad), null, JSON.stringify(bad));
  assert.deepEqual(cleanRecord({ plays: 1, first: 101, firstDay: '2026-12-23' }), { plays: 1 });
  assert.deepEqual(cleanRecord({ plays: 1, first: 60, firstDay: 'today' }), { plays: 1 });
  assert.deepEqual(cleanRecord({ plays: 1, done: run(2, FULL), progress: run(1, 'a') }), { plays: 1 }, 'a run that does not fit the count is dropped');
  assert.deepEqual(cleanRecord({ progress: run(1, 'a') }), { plays: 0, progress: run(1, 'a') });
  assert.deepEqual(cleanRecord({ plays: 1, progress: run(2, 'a', { v: 9 }) }), { plays: 1, progress: run(2, 'a', { v: 9 }) }, 'a newer case version is kept');
});

test('the map of records: only own keys, known cases and well-shaped ids of later ones', () => {
  const dirty = JSON.parse(`{"${PUMP}":{"plays":1},"__proto__":{"plays":1},"constructor":{"plays":1},"<b>":{"plays":1},"eng.case.later":{"plays":2,"x":"<i>"},"eng.other":{"plays":1}}`);
  assert.deepEqual(cleanCases(dirty), { [PUMP]: { plays: 1 }, 'eng.case.later': { plays: 2 } });
  assert.equal({}.plays, undefined);
  const many = Object.fromEntries(Array.from({ length: 500 }, (_, i) => [`eng.case.x${i}`, { plays: 1 }]));
  assert.equal(Object.keys(cleanCases(many)).length, 40);
  for (const bad of [null, 'x', [], 5]) assert.deepEqual(cleanCases(bad), {});
  assert.deepEqual(recordOf({ courses: { eng: { cases: { toString: 1 } } } }, { id: PUMP, subject: 'eng' }), { plays: 0 });
});

test('merge: the same in any order and grouping, and nothing done is lost', () => {
  const all = [null, { progress: run(1, 'a') }, { progress: run(1, 'a.ab', { s: 5 }) }, rec(), rec({ first: 80, firstDay: '2026-12-24' }),
    rec({ plays: 2, done: run(2, FULL, { s: 7 }) }), rec({ plays: 2, done: run(2, FULL, { s: 8 }), progress: run(3, 'b') }),
    rec({ progress: run(2, 'a') }), { plays: 1 }].map((r) => (r ? { [PUMP]: r } : {}));
  for (const a of all) {
    assert.deepEqual(mergeCases(a, a), cleanCases(a));
    for (const b of all) {
      const ab = mergeCases(a, b);
      assert.deepEqual(ab, mergeCases(b, a));
      assert.equal(ab[PUMP]?.plays || 0, Math.max(a[PUMP]?.plays || 0, b[PUMP]?.plays || 0));
      for (const c of all) assert.deepEqual(mergeCases(ab, c), mergeCases(a, mergeCases(b, c)));
    }
  }
  // finished on the phone, half way on the tablet: the finished play stays and the half run is gone
  assert.deepEqual(mergeCases({ [PUMP]: { progress: run(1, 'a.ab') } }, { [PUMP]: rec() })[PUMP], rec());
  // the first play is the earlier one
  assert.equal(mergeCases({ [PUMP]: rec({ first: 90, firstDay: '2026-12-25' }) }, { [PUMP]: rec() })[PUMP].first, 60);
});

test('load keeps the records, cleans them, and adds nothing to a state without them', () => {
  assert.equal('cases' in reload(defaultState()).courses.eng, false);
  const s = withCases(defaultState(), { [PUMP]: rec({ extra: 1 }), junk: { plays: 1 } });
  assert.deepEqual(reload(s).courses.eng.cases, { [PUMP]: rec() });
  assert.deepEqual(parseBackup(JSON.stringify(s)).state.courses.eng.cases, { [PUMP]: rec() });
});

test('sync carries the records both ways, cleans a remote row and merges a restore', () => {
  const local = withCases(defaultState(), { [PUMP]: { progress: run(1, 'a') } });
  const remote = JSON.parse(JSON.stringify(syncable(withCases(defaultState(), { [PUMP]: rec(), '__x': 1 }))));
  const m = mergeStates(local, remote);
  assert.deepEqual(m.courses.eng.cases, { [PUMP]: rec() });
  assert.deepEqual(syncable(m).courses.eng.cases, m.courses.eng.cases);
  assert.deepEqual(mergeStates(defaultState(), remote).courses.eng.cases, { [PUMP]: rec() });
  assert.deepEqual(mergeStates(local, {}).courses.eng.cases, local.courses.eng.cases);
  assert.equal('cases' in mergeStates(defaultState(), defaultState()).courses.eng, false);
  assert.deepEqual(restoreState(defaultState(), withCases(defaultState(), { [PUMP]: rec({ junk: 1 }) })).courses.eng.cases, { [PUMP]: rec() });
});

test('size: one record is under 250 bytes, so eleven cases are a few kB against the 8 MiB sync limit', () => {
  const big = { plays: 9999, first: 100, firstDay: '2026-12-23', done: run(9999, 'abcde.abcde.abcde.abcde.abcde.abcde', { s: 4294967295, v: 9999 }), progress: run(10000, 'abcde.abcde.abcde.abcde.abcde.abcde') };
  assert.ok(JSON.stringify({ 'eng.case.pomphuis': big }).length < 250, String(JSON.stringify(big).length));
});
