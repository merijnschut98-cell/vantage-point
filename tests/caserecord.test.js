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

test('strange ids never push out a real play, on any way in', () => {
  const junk = (n, r) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`eng.case.a${i}`, r]));
  const real = { 'pm.case.zeker': rec(), [PUMP]: rec() };
  // half runs, broken records and bare counts; the real ones come last in the row and in the alphabet
  for (const r of [{ progress: run(1, 'a') }, { plays: 'x' }, { plays: 3 }]) {
    const out = cleanCases({ ...junk(500, r), ...real });
    assert.deepEqual([out['pm.case.zeker'], out[PUMP]], [rec(), rec()]);
    assert.ok(Object.keys(out).length <= 41);
    assert.deepEqual(mergeCases(real, junk(500, r)), mergeCases(junk(500, r), real));
    assert.deepEqual(mergeCases(real, junk(500, r))['pm.case.zeker'], rec());
    const phone = withCases(defaultState(), real);
    assert.deepEqual(mergeStates(phone, withCases(defaultState(), junk(500, r))).courses.eng.cases['pm.case.zeker'], rec());
    assert.deepEqual(reload(withCases(defaultState(), { ...junk(500, r), ...real })).courses.eng.cases['pm.case.zeker'], rec());
  }
  // even 500 perfect fakes leave a case this app knows alone, and the cap holds after a merge too
  const full = mergeCases({ ...junk(500, rec()), [PUMP]: rec() }, Object.fromEntries(Array.from({ length: 500 }, (_, i) => [`pm.case.b${i}`, rec()])));
  assert.deepEqual(full[PUMP], rec());
  assert.equal(Object.keys(full).length, 41);
});

test('at the highest count the case still plays, and never counts as a first play again', () => {
  const s = withCases(defaultState(), { [PUMP]: rec({ plays: 9999 }) });
  const now = recordOf(s, { id: PUMP, subject: 'eng' });
  assert.ok(now.plays > 0);
  assert.ok(cleanRecord({ plays: now.plays, progress: run(now.plays + 1, 'a') }).progress);
  assert.ok(cleanRecord({ plays: now.plays + 1 }).plays > 0);
});

test('three devices, an old app writing over the cloud, and a wrong clock: every order ends the same', () => {
  const phone = { [PUMP]: rec({ plays: 2, done: run(2, FULL, { s: 3 }), progress: run(3, 'a.ab') }) };
  const tablet = { [PUMP]: rec({ first: 90, firstDay: '2031-01-01', done: run(1, FULL, { s: 9 }) }) }; // a clock five years ahead
  const laptop = { [PUMP]: { plays: 0, progress: run(1, 'a.ab.a.a.a', { v: 2 }) } }; // half a first play of a newer version
  const orders = [[phone, tablet, laptop], [laptop, tablet, phone], [tablet, laptop, phone], [phone, laptop, tablet, laptop]];
  for (const o of orders) assert.deepEqual(o.reduce((m, x) => mergeCases(m, x), {}), phone);
});
