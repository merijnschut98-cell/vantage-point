// Perf id migration, release 0, Task 6: the fold (design 4.1). Pure; copies each old version once.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foldAliases, foldPlanDraft } from '../src/core/idalias.js';
import { lessonAlias, slotTargets } from '../src/content/courses/aliases.js';
import { mergeLesson, pickReview, sigOf } from '../src/core/joins.js';
import { FOLDED_KEY } from '../src/core/storage.js';
import { BEFORE, SEEDS, variant, withNewWork } from './fixtures/perf-gen.js';
import { wavesAt, RELEASES, withdrawnEra } from './fixtures/perf-waves-synthetic.js';

const deepFreeze = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const W = wavesAt;
const F = foldAliases;
const states = (k) => SEEDS.flatMap((s) => [variant(s), withNewWork(variant(s), s, k)]);
const OLD = /^(nl|en)\|(pm\.perform\.[a-z0-9]+#r\d+)$/;

test('tests 1, 4, 6, 7 and 8: the fold over every release and seeded state', () => {
  let checked = 0;
  for (let k = 0; k <= RELEASES; k++) for (const s of states(k)) {
    const f = F(s, W(k));
    assert.deepEqual(F(f, W(k)), f);                                                        // test 1
    assert.deepEqual(f.courses.pm, s.courses.pm); assert.deepEqual(f.events, s.events);     // test 4
    for (const key of Object.keys(s.courseReviews)) if (OLD.test(key)) assert.deepEqual(f.courseReviews[key], s.courseReviews[key]);
    for (const key of ['xp', 'xpDays', 'days', 'streak', 'badges', 'history', 'titles']) assert.deepEqual(f[key], s[key], key);   // test 8 (no perf title here)
    for (const [o, n] of Object.entries(lessonAlias(W(k)))) {                               // lessons: the join, nothing else
      const want = s.courses.pm.lessons[o] ? mergeLesson((s.courses.perf || { lessons: {} }).lessons[n], s.courses.pm.lessons[o]) : (s.courses.perf || { lessons: {} }).lessons[n];
      assert.deepEqual((f.courses.perf || { lessons: {} }).lessons[n], want);
    }
    for (const [key, old] of Object.entries(s.courseReviews)) {                             // test 6, the exact oracle
      const m = OLD.exec(key); if (!m) continue;
      for (const t of slotTargets(W(k), m[2])) {
        const T = `${m[1]}|${t.id}`, P = `${key}>${T}`, sig = sigOf(old), n = t.id.split('#')[0];
        const before = s.courseReviews[T], was = ((s.courses.perf || {}).folded || {})[P];
        const want = was === sig ? before : t.carry ? pickReview(before, { ...old, lesson: n, subject: 'perf' })
          : (before || { box: 1, due: t.seed, lesson: n, subject: 'perf', lastSure: false });
        assert.deepEqual(f.courseReviews[T], want); assert.equal(f.courses.perf.folded[P], sig);
        checked++;
      }
    }
    if (k < RELEASES) assert.deepEqual(F(F(s, W(k)), W(k + 1)), F(s, W(k + 1)));            // test 7, also over the fix block (k = 7)
  }
  assert.ok(checked > 1000, `the oracle ran ${checked} times`);
});

test('test 6: a demoted new-id box is left alone; an old-phone write is applied once', () => {
  const f8 = F(BEFORE.state, W(8));
  const T = 'nl|perf.kpis.kpicard#r0'; const low = { ...f8, courseReviews: { ...f8.courseReviews, [T]: { ...f8.courseReviews[T], box: 1, due: '2027-01-11' } } };
  assert.deepEqual(F(low, W(8)).courseReviews[T], low.courseReviews[T]);
  const K = 'nl|pm.perform.kpicard#r0'; const wrote = { ...low, courseReviews: { ...low.courseReviews, [K]: { ...low.courseReviews[K], box: 6, due: '2027-06-01' } } };
  assert.equal(F(wrote, W(8)).courseReviews[T].due, '2027-06-01'); assert.equal(F(wrote, W(8)).courses.perf.folded[`${K}>${T}`], '2027-06-01|6');
  // and once only: a second fold of the result changes nothing
  assert.deepEqual(F(F(wrote, W(8)), W(8)), F(wrote, W(8)));
});

test('test 9: seeding, and a carry to another slot index', () => {
  const f8 = F(BEFORE.state, W(8));
  const S0 = 'nl|perf.kpis.strategymap#r0', S4 = 'nl|perf.kpis.strategymap#r4', KS = 'nl|pm.perform.strategymap#r0';
  assert.deepEqual(F(BEFORE.state, W(1)).courseReviews[S0], { box: 1, due: '2027-01-15', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: false });
  assert.deepEqual(f8.courseReviews[S4], { box: 1, due: '2027-05-15', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: false });   // the fix block, after r0 was folded
  const own = { box: 4, due: '2027-02-02', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: true };
  assert.deepEqual(F({ ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, [S0]: own } }, W(1)).courseReviews[S0], own);
  const { [KS]: _gone, ...noOld } = BEFORE.state.courseReviews; assert.equal(F({ ...BEFORE.state, courseReviews: noOld }, W(1)).courseReviews[S0], undefined);
  assert.equal(f8.courseReviews['en|perf.kpis.strategymap#r0'] !== undefined, BEFORE.state.courseReviews['en|pm.perform.strategymap#r0'] !== undefined);
  assert.equal(f8.courseReviews['nl|perf.kpis.tree#r3'].box, BEFORE.state.courseReviews['nl|pm.perform.tree#r1'].box);
});

test('test 10: folded, withdrawn, re-shipped with another target', () => {
  const era = F(BEFORE.state, withdrawnEra.waves); const again = F(F(era, W(2)), W(3));
  const sig = Object.keys(BEFORE.state.courseReviews).filter((x) => x.includes('pm.perform.signals#')); assert.ok(sig.length >= 4);
  for (const key of sig) {
    const to = key.replace('pm.perform.signals', 'perf.variation.signals');
    assert.deepEqual(again.courseReviews[to], { ...BEFORE.state.courseReviews[key], lesson: 'perf.variation.signals', subject: 'perf' });
    assert.deepEqual(again.courseReviews[key.replace('pm.perform.signals', 'perf.variation.noise')], era.courseReviews[key.replace('pm.perform.signals', 'perf.variation.noise')]);
    assert.ok(era.courseReviews[key.replace('pm.perform.signals', 'perf.variation.noise')]);
  }
});

test('the fold: plans, prepped events and the plan draft', () => {
  const f8 = F(BEFORE.state, W(8));
  assert.equal(F(BEFORE.state, W(1)).courses.perf.plans.find((p) => p.id === 'p1').lessonId, 'perf.kpis.tree');
  assert.equal(F(BEFORE.state, W(1)).courses.perf.plans.some((p) => p.id === 'p2'), false); assert.equal(f8.courses.perf.plans.find((p) => p.id === 'p2').lessonId, 'perf.goals.smart');
  assert.equal(f8.courses.perf.plans.some((p) => p.id === 'p3'), false);
  assert.deepEqual(F(BEFORE.state, W(1)).courses.perf.prepped, ['e1']);                     // e1 is about pm.perform; e2 is not
  assert.deepEqual(foldPlanDraft(BEFORE.state, W(2)).ui.planDraft, { subject: 'perf', lessonId: 'perf.goals.hoshin', text: 'Try the X-matrix' });
  assert.equal(foldPlanDraft(BEFORE.state, W(1)), BEFORE.state);
  for (const ui of [null, 'x', [], { planDraft: null }, { planDraft: { lessonId: 5 } }]) assert.doesNotThrow(() => foldPlanDraft({ ...BEFORE.state, ui }, W(2)));
});

test('release 0: an empty table leaves the state alone, but the title is copied both ways', () => {
  assert.equal(F(BEFORE.state, []), BEFORE.state);
  assert.equal(F(BEFORE.state), BEFORE.state);
  const t = { rank: 1, ts: 111 }; const withPerf = { ...BEFORE.state, courses: { ...BEFORE.state.courses, perf: { lessons: {}, sessions: [], plans: [], prepped: [] } } };
  assert.deepEqual(F({ ...withPerf, titles: { ...withPerf.titles, perf: t } }, []).courses.perf.title, t);                          // titles -> copy
  assert.deepEqual(F({ ...withPerf, courses: { ...withPerf.courses, perf: { ...withPerf.courses.perf, title: t } } }, []).titles.perf, t);   // copy -> titles (a w0 phone stripped it)
  const both = { ...withPerf, titles: { ...withPerf.titles, perf: t }, courses: { ...withPerf.courses, perf: { ...withPerf.courses.perf, title: t } } };
  assert.equal(F(both, []), both);
  const hi = { rank: 3, ts: 5 };
  const split = F({ ...withPerf, titles: { ...withPerf.titles, perf: t }, courses: { ...withPerf.courses, perf: { ...withPerf.courses.perf, title: hi } } }, []);
  assert.deepEqual([split.titles.perf, split.courses.perf.title], [hi, hi]);
  // the fold creates courses.perf for a title only (a merged row from a w0 phone has none)
  const { perf: _p, ...noPerf } = BEFORE.state.courses;
  assert.deepEqual(F({ ...BEFORE.state, courses: noPerf, titles: { ...BEFORE.state.titles, perf: t } }, []).courses.perf.title, t);
  assert.equal(F({ ...BEFORE.state, courses: noPerf }, []).courses.perf, undefined);
});

test('gap 8: malformed old entries are skipped, and no ledger key is written for them', () => {
  const odd = { ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, 'nl|pm.perform.kpis#r0': null, 'nl|pm.perform.kpis#r2': { box: 'x', due: 5 } } };
  assert.equal(F(odd, W(1)).courseReviews['nl|perf.kpis.steer#r0'], undefined); assert.equal(F(odd, W(1)).courseReviews['nl|perf.kpis.steer#r2'], undefined);
  const folded = F(odd, W(1)).courses.perf.folded;
  assert.equal(Object.keys(folded).some((P) => P.startsWith('nl|pm.perform.kpis#r0>') || P.startsWith('nl|pm.perform.kpis#r2>')), false);
  for (const bad of [{ box: 0, due: '2027-01-20' }, { box: 7 }, { box: 2.5 }, { box: 3, due: '2027-1-2' }, [3], 'x']) {
    const s = { ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, 'nl|pm.perform.kpis#r1': bad } };
    assert.equal(F(s, W(1)).courseReviews['nl|perf.kpis.steer#r1'], undefined);
  }
  // a missing due is a valid entry, signed with the empty string
  const nodue = F({ ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, 'nl|pm.perform.kpis#r1': { box: 2 } } }, W(1));
  assert.equal(nodue.courses.perf.folded['nl|pm.perform.kpis#r1>nl|perf.kpis.steer#r1'], '|2');
});

test('purity: the fold never mutates its argument', () => {
  const frozen = deepFreeze(structuredClone(BEFORE.state));
  const copy = structuredClone(frozen);
  F(frozen, W(8)); foldPlanDraft(frozen, W(8));
  assert.deepEqual(frozen, copy);
  for (const k of [1, 3, 8]) { const s = deepFreeze(withNewWork(variant(7), 7, k)); assert.doesNotThrow(() => F(s, W(k))); }
});

test('focus 6: hostile entries are carried as data, odd keys ignored, nothing throws or pollutes', () => {
  const evil = { ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews,
    'nl|pm.perform.kpis#r0': { box: 3, due: '2027-01-20', lesson: '<img src=x onerror=alert(1)>', subject: '__proto__' },
    'nl|pm.perform.kpis#r999': { box: 3, due: '2027-01-20' }, 'xx|pm.perform.kpis#r1': { box: 3, due: '2027-01-20' }, ...JSON.parse('{"__proto__":{"box":3,"due":"2027-01-20"}}') } };
  assert.ok(Object.hasOwn(evil.courseReviews, '__proto__'));
  const fe = F(evil, W(1));
  assert.deepEqual([fe.courseReviews['nl|perf.kpis.steer#r0'].lesson, fe.courseReviews['nl|perf.kpis.steer#r0'].subject], ['perf.kpis.steer', 'perf']);
  assert.equal(fe.courseReviews['nl|perf.kpis.steer#r999'], undefined); assert.equal(fe.courseReviews['xx|perf.kpis.steer#r1'], undefined);
  assert.ok(Object.hasOwn(fe.courseReviews, '__proto__'));                                 // still an own key, carried as is
  assert.equal(Object.getPrototypeOf(fe.courseReviews), Object.prototype);
  for (const P of Object.keys(fe.courses.perf.folded)) assert.match(P, FOLDED_KEY);       // every key the fold writes passes the cleaner
  for (const junk of [null, 'x', [], { '<b>': 1 }]) assert.doesNotThrow(() => F({ ...BEFORE.state, courseReviews: junk }, W(8)));
  assert.equal(({}).polluted, undefined);
});

test('focus 6: hostile shapes anywhere in the state do not throw or touch a prototype', () => {
  const proto = (json) => JSON.parse(json);
  const junks = [null, 'x', 5, [], proto('{"__proto__":{"polluted":1}}')];
  for (const j of junks) {
    for (const s of [
      { ...BEFORE.state, courses: j },
      { ...BEFORE.state, courses: { ...BEFORE.state.courses, pm: j } },
      { ...BEFORE.state, courses: { ...BEFORE.state.courses, pm: { ...BEFORE.state.courses.pm, lessons: j, plans: j, prepped: j } } },
      { ...BEFORE.state, courses: { ...BEFORE.state.courses, perf: j } },
      { ...BEFORE.state, courses: { ...BEFORE.state.courses, perf: { lessons: j, plans: j, prepped: j, folded: j, title: j } } },
      { ...BEFORE.state, events: j }, { ...BEFORE.state, titles: j }, { ...BEFORE.state, ui: j },
      { ...BEFORE.state, events: [j, { id: 'e1', topics: j }] },
    ]) {
      assert.doesNotThrow(() => F(s, W(8)));
      assert.doesNotThrow(() => F(s, []));
      assert.doesNotThrow(() => foldPlanDraft(s, W(8)));
    }
  }
  // a hostile old lesson record or plan does not reach a prototype either
  const s = { ...BEFORE.state, courses: { ...BEFORE.state.courses, pm: { ...BEFORE.state.courses.pm,
    lessons: { ...BEFORE.state.courses.pm.lessons, 'pm.perform.kpis': proto('{"__proto__":{"polluted":1},"passed":7}') },
    plans: [...BEFORE.state.courses.pm.plans, proto('{"__proto__":{"polluted":1},"id":"p9","lessonId":"pm.perform.kpis"}')] } } };
  const f = F(s, W(1));
  assert.equal(f.courses.perf.lessons['perf.kpis.steer'].passed, 7);
  assert.equal(({}).polluted, undefined);
  assert.equal(Object.getPrototypeOf(f.courses.perf.lessons['perf.kpis.steer']), Object.prototype);
});

test('the fold writes only its two keys inside courses.perf, and none at the top level', () => {
  const f = F(BEFORE.state, W(8));
  assert.deepEqual(Object.keys(f).sort(), Object.keys(BEFORE.state).sort());
  const allowed = new Set(['lessons', 'sessions', 'plans', 'prepped', 'medals', 'checks', 'tests', 'seenIntros', 'seenLevels', 'folded', 'title']);
  for (const k of Object.keys(f.courses.perf)) assert.ok(allowed.has(k), k);
});
