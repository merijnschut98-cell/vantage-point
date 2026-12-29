// Perf id migration, release 0, Task 7: the fold after every load, merge and import; the ledger merges per pair.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load, save, parseBackup, defaultState, FOLDED_KEY, FOLDED_VALUE } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { foldAliases } from '../src/core/idalias.js';
import { MODULES } from '../src/content/courses/index.js';
import { ENTRY } from './fixtures/pm-perform-at.js';
import { sigMax } from '../src/core/joins.js';
import { lessonAlias, slotTargets } from '../src/content/courses/aliases.js';
import { scheduleCourseReview } from '../src/core/coursereview.js';
import { load as oldLoad, save as oldSave } from './fixtures/perf-w0-client/storage.js';
import { syncable as oldSyncable } from './fixtures/perf-w0-client/sync.js';
import { BEFORE, SEEDS, mem, addDays, variant, withNewWork } from './fixtures/perf-gen.js';
import { wavesAt, modulesAt, RELEASES } from './fixtures/perf-waves-synthetic.js';

const read = (name) => fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const L = (k) => (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); };
const M = (k) => (l, r) => mergeStates(l, r, wavesAt(k));
const memWith = (s) => { const b = mem(); oldSave(b, s); return b; };
const copy = (o) => JSON.parse(JSON.stringify(o));

// The module list as it was before wave 1.
const FROZEN = MODULES.map((m) => (m.id === 'pm.perform' ? ENTRY : m));
test('perf wiring: with an empty table and the module list from before wave 1, the new load is the w0 load plus empty perf and world records (Focus 5)', () => {
  for (const raw of [JSON.stringify(BEFORE.state), read('v18-state-before-micro.json'), JSON.stringify(JSON.parse(read('v19-state-before-speak-modules.json')).state)]) {
    const now = load({ getItem: () => raw, setItem() {} }, FROZEN, []);
    const was = oldLoad({ getItem: () => raw, setItem() {} }, FROZEN);
    assert.deepEqual(now, { ...was, courses: { ...was.courses, perf: defaultState().courses.perf, world: defaultState().courses.world } });
  }
});

test('perf wiring: tests 2 and 3, load is stable, import equals load, the merge is symmetric and idempotent', () => {
  for (let k = 0; k <= RELEASES; k++) for (const seed of SEEDS) {
    const a = L(k)(variant(seed)), b = L(k)(withNewWork(variant(seed + 100), seed, k));
    assert.deepEqual(L(k)(a), a, `test 2, k=${k} seed=${seed}`);
    assert.deepEqual(parseBackup(JSON.stringify(variant(seed)), modulesAt(k), wavesAt(k)).state, a);
    const ab = M(k)(a, syncable(b)), ba = M(k)(b, syncable(a));
    for (const key of ['courseReviews', 'titles']) assert.deepEqual(ab[key], ba[key], `test 3: ${key}`);
    for (const sub of ['pm', 'perf']) for (const key of ['lessons', 'plans', 'prepped', 'folded', 'title']) assert.deepEqual(ab.courses[sub][key], ba.courses[sub][key], `test 3: ${sub}.${key}`);
    assert.deepEqual(M(k)(ab, syncable(ab)).courseReviews, ab.courseReviews);
  }
});

test('perf wiring: test 5, a miss on a moved question survives load, load again and a merge with the old row', () => {
  const a0 = L(8)(BEFORE.state);
  for (const K of ['nl|pm.perform.kpicard#r0', 'nl|pm.perform.board#r1']) {
    assert.ok(BEFORE.state.courseReviews[K].box >= 3 && BEFORE.state.courseReviews[K].due > addDays(BEFORE.today, 3));
    const T = `nl|${slotTargets(wavesAt(8), K.slice(3))[0].id}`; const qid = T.slice(3);
    const missed = { ...a0, courseReviews: scheduleCourseReview(a0.courseReviews, { questionId: qid, lessonId: qid.split('#')[0], subject: 'perf', lang: 'nl' }, BEFORE.today, false) };
    assert.equal(missed.courseReviews[T].box, 1);
    assert.deepEqual(L(8)(missed).courseReviews[T], missed.courseReviews[T]);
    assert.deepEqual(L(8)(L(8)(missed)).courseReviews[T], missed.courseReviews[T]);
    assert.deepEqual(M(8)(missed, syncable(BEFORE.state)).courseReviews[T], missed.courseReviews[T]);   // the cloud row from before the wave
    // the same for applyExtra's "due today" (testgen.js:512)
    const early = { ...a0, courseReviews: { ...a0.courseReviews, [T]: { ...a0.courseReviews[T], due: BEFORE.today } } };
    assert.deepEqual(M(8)(L(8)(early), syncable(BEFORE.state)).courseReviews[T], early.courseReviews[T]);
  }
  // a first sync with an empty remote row also folds (sync.js, no remote)
  assert.ok(mergeStates(BEFORE.state, null, wavesAt(1)).courses.perf.lessons['perf.kpis.tree']);
});

test('perf wiring: test 16, writers and cleaners keep what they cannot show (Focus 2)', () => {
  const full = copy(L(8)(BEFORE.state));
  full.courseReviews['nl|perf.future.x#r0'] = { box: 3, due: '2027-02-02', lesson: 'perf.future.x', subject: 'perf', lastSure: true };
  full.courseReviews['nl|pm.gone.y#r9'] = { box: 2, due: '2027-02-03', lesson: 'pm.gone.y', subject: 'pm', lastSure: false };
  full.courses.perf.lessons['perf.future.x'] = { passed: 5 };
  full.courses.perf.plans.push({ id: 'pf1', lessonId: 'perf.future.x', text: 'Try the future lesson', day: '2027-01-05', due: '2027-01-12', asked: 0, outcome: null });
  full.courses.perf.folded['nl|pm.perform.zz#r0>nl|perf.future.zz#r0'] = '2027-03-01|3';
  const fresh = () => L(1)(defaultState());
  const ops = { load: (s) => L(1)(s), fold: (s) => foldAliases(s, wavesAt(1)), mergeSelf: (s) => M(1)(s, syncable(s)),
    asRemote: (s) => M(1)(fresh(), syncable(s)), asLocal: (s) => M(1)(s, syncable(fresh())) };
  for (const [name, op] of Object.entries(ops)) {
    const out = op(full); const same = (x, y, what) => assert.equal(JSON.stringify(x), JSON.stringify(y), `${name}: ${what}`);
    for (const key of Object.keys(full.courseReviews)) same(out.courseReviews[key], full.courseReviews[key], key);
    for (const key of Object.keys(full.courses.perf.folded)) same(out.courses.perf.folded[key], full.courses.perf.folded[key], key);
    for (const id of Object.keys(full.courses.perf.lessons)) same(out.courses.perf.lessons[id], full.courses.perf.lessons[id], id);
    for (const id of Object.keys(full.courses.pm.lessons)) same(out.courses.pm.lessons[id], full.courses.pm.lessons[id], id);
    for (const p of full.courses.perf.plans) assert.ok(out.courses.perf.plans.some((q) => q.id === p.id), `${name}: plan ${p.id}`);
  }
});

test('perf wiring: test 17, an export from before wave 1 imported after the waves', () => {
  const cloudDev = L(8)(BEFORE.state); const up = Object.keys(cloudDev.courseReviews).filter((key) => key.includes('|perf.')).slice(0, 6);
  assert.equal(up.length, 6);
  let c = cloudDev;
  for (const key of up) c = { ...c, courseReviews: scheduleCourseReview(c.courseReviews, { questionId: key.slice(3), lessonId: key.slice(3).split('#')[0], subject: 'perf', lang: key.slice(0, 2) }, '2027-03-01', true) };
  const imported = parseBackup(JSON.stringify(BEFORE.state), modulesAt(8), wavesAt(8)).state;
  const merged = M(8)(imported, syncable(c));
  for (const key of up) assert.deepEqual(merged.courseReviews[key], c.courseReviews[key]);
  for (const [P, sig] of Object.entries(c.courses.perf.folded)) assert.equal(sigMax(merged.courses.perf.folded[P], sig), merged.courses.perf.folded[P]);
  let passed = 0;
  for (const [o, n] of Object.entries(lessonAlias(wavesAt(8)))) if ((BEFORE.state.courses.pm.lessons[o] || {}).passed) { assert.ok(merged.courses.perf.lessons[n].passed); passed++; }
  assert.ok(passed > 0);
});

test('perf wiring: a hostile cloud row and a hostile import; nothing new leaves the device (Focus 6)', () => {
  const a0 = L(8)(BEFORE.state);
  const junkLedger = JSON.parse('{"__proto__":"2027-01-20|3","nl|a.b.c#r0>nl|d.e.f#r0":"<svg onload=alert(1)>","nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2":"2027-01-20|3"}');
  const rows = [{ courses: { perf: { folded: junkLedger, title: { rank: '<script>', ts: 1 }, lessons: 'x', plans: { a: 1 } } } },
    { courses: { perf: 'x' } }, { courses: { perf: { folded: 'x', title: 7 } }, courseReviews: JSON.parse('{"nl|pm.perform.tree#r0":"<b>","__proto__":{"box":9}}') }, { courses: null }];
  for (const row of rows) {
    const out = mergeStates(a0, { ...syncable(a0), ...row }, wavesAt(8));
    for (const [P, sig] of Object.entries(out.courses.perf.folded)) { assert.match(P, FOLDED_KEY); assert.match(sig, FOLDED_VALUE); }
    assert.ok(out.courses.perf.title === undefined || Number.isInteger(out.courses.perf.title.rank));
    assert.equal(Object.getPrototypeOf(out.courseReviews), Object.prototype);
    assert.equal(Object.getPrototypeOf(out.courses.perf.folded), Object.prototype);
    assert.doesNotThrow(() => parseBackup(JSON.stringify({ ...BEFORE.state, ...row }), modulesAt(8), wavesAt(8)));
  }
  assert.equal(({}).polluted, undefined);
  assert.deepEqual(Object.keys(syncable(a0)).sort(), Object.keys(oldSyncable(oldLoad(memWith(BEFORE.state), modulesAt(0)))).sort());
});

test('perf wiring: the ledger and the course title merge per pair and by rank', () => {
  const P1 = 'nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2', P2 = 'nl|pm.perform.tree#r0>nl|perf.kpis.tree#r0';
  const base = L(0)(defaultState());
  const with_ = (folded, title) => ({ ...base, courses: { ...base.courses, perf: { ...base.courses.perf, ...(folded ? { folded } : {}), ...(title ? { title } : {}) } } });
  const l = with_({ [P1]: '2027-01-20|3', [P2]: '|2' }, { rank: 2, ts: 9 });
  const r = with_({ [P1]: '2027-01-20|4', 'bad key': '|1' }, { rank: 3, ts: 12 });
  const m = mergeStates(l, syncable(r), []);
  assert.deepEqual(m.courses.perf.folded, { [P1]: '2027-01-20|4', [P2]: '|2' });
  assert.deepEqual(m.courses.perf.title, { rank: 3, ts: 12 });
  const none = mergeStates(base, syncable(base), []);
  assert.equal('folded' in none.courses.perf, false);
  assert.equal('title' in none.courses.perf, false);
  const badTitle = mergeStates(base, syncable(with_(null, { rank: 9, ts: 1 })), []);
  assert.equal('title' in badTitle.courses.perf, false);
  // drill reviews and course reviews take the true maximum: a full tie on due gives the higher box either way
  const x = { box: 2, due: '2027-01-20', lesson: 'a', subject: 'pm' }, y = { box: 3, due: '2027-01-20', lesson: 'a', subject: 'pm' };
  const s1 = { ...base, reviews: { d: x }, courseReviews: { 'nl|a#r0': x } }, s2 = { ...base, reviews: { d: y }, courseReviews: { 'nl|a#r0': y } };
  assert.deepEqual(mergeStates(s1, syncable(s2), []).courseReviews['nl|a#r0'], y);
  assert.deepEqual(mergeStates(s2, syncable(s1), []).reviews.d, y);
});

test('perf wiring: storage and sync call the fold, and storage imports without a cycle', async () => {
  assert.match(src('src/core/storage.js'), /settleParts\(foldPlanDraft\(foldAliases\(merged, waves\), waves\), modules\)/);
  assert.match(src('src/core/sync.js'), /return foldAliases\(local, waves\)/);
  assert.match(src('src/core/sync.js'), /return foldAliases\(m, waves\)/);
  assert.doesNotMatch(src('src/core/sync.js'), /laterDue/);
  await import('../src/core/storage.js');
});
