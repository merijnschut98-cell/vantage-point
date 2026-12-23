// Perf id migration, release 0, Task 12: old client against new client. A phone from before release 0 (the frozen
// w0 client), a phone one wave behind and a current phone share one cloud row, in every sync order. No user progress
// may be lost when an old and a new client sync the same row (design tests 11 to 14, plan Review Focus 3).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, save, defaultState } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { afterSync, newTitles } from '../src/core/flair.js';
import { foldAliases } from '../src/core/idalias.js';
import { pickReview, sigOf, sigMax } from '../src/core/joins.js';
import { lessonAlias, slotTargets, canonical } from '../src/content/courses/aliases.js';
import { subjectOf } from '../src/content/courses/index.js';
import { scheduleCourseReview, dueCount, dueCourseQuestions } from '../src/core/coursereview.js';
import { addPlan, answerPlan, livePlansOf } from '../src/core/course.js';
import { load as oldLoad, save as oldSave } from './fixtures/perf-w0-client/storage.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/perf-w0-client/sync.js';
import { BEFORE, SEEDS, mem, addDays, mulberry32 } from './fixtures/perf-gen.js';
import { wavesAt, modulesAt, OLD_QUESTIONS } from './fixtures/perf-waves-synthetic.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
const loadK = (k) => (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); };
const loadW0 = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b, modulesAt(0)); };
const DAY = 86400000;

// F9 (perf wiring): the release with perf.data live and no alias block. A stand-in module of two lessons with the
// real ids; D5 replaces DATA by the real MODULES.
const DATA_IDS = ['perf.data.record', 'perf.data.routine'];
const DATA = [...modulesAt(0), {
  id: 'perf.data', subject: 'perf', track: 'data', level: 1, title: { en: 'Data', nl: 'Data' }, blurb: { en: 'Data.', nl: 'Data.' },
  lessons: DATA_IDS, questions: { 'perf.data.record': 4, 'perf.data.routine': 5 }, parts: { 'perf.data.record': ['rows', 'one', 'fields'] },
}];
const loadData = (s) => { const b = mem(); save(b, s); return load(b, DATA, []); };

// The device model: a client is its own load, merge, row and after-merge step.
const client = (kind) => {
  if (kind === 'w0') return { load: loadW0, merge: oldMerge, row: oldSyncable, after: (s) => s };
  if (kind === 'data') return { load: loadData, merge: (l, r) => mergeStates(l, r, []), row: syncable, after: (s) => afterSync(s, BEFORE.now, DATA) };
  return { load: loadK(kind), merge: (l, r) => mergeStates(l, r, wavesAt(kind)), row: syncable, after: (s) => afterSync(s, BEFORE.now, modulesAt(kind)) };
};
const newDevice = (kind, state = BEFORE.state) => ({ kind, state: client(kind).load(state) });
const newWorld = () => ({ cloud: copy(syncable(BEFORE.state)) });
const ledgerOf = (s) => ((s.courses || {}).perf || {}).folded || {};

// One sync: merged = merge(local, cloud); cloud = row(merged); local = after(merged). The cloud row travels as JSON.
// The checks run after every sync.
function sync(dev, world) {
  const c = client(dev.kind);
  const held = { ...ledgerOf(dev.state) };
  const cloudHeld = { ...ledgerOf(world.cloud) };
  const hadPerf = !!(world.cloud.courses && world.cloud.courses.perf);
  const merged = c.merge(dev.state, copy(world.cloud));
  world.cloud = copy(c.row(merged));
  dev.state = c.after(merged);
  const cloud = world.cloud;
  // Security: nothing new leaves the device; the row has no key the w0 row of the same state would not have.
  const oldKeys = new Set(Object.keys(oldSyncable(merged)));
  for (const key of Object.keys(cloud)) assert.ok(oldKeys.has(key), `row key ${key}`);
  // The cloud never loses courses.perf once it has it.
  if (hadPerf) assert.ok(cloud.courses.perf && typeof cloud.courses.perf.lessons === 'object', `${dev.kind}: courses.perf lost`);
  if (dev.kind !== 'w0') {
    assert.deepEqual(cloud.courses.perf.folded, dev.state.courses.perf.folded, `${dev.kind}: the cloud ledger is what this client holds`);
    for (const [P, sig] of Object.entries(held)) assert.equal(sigMax(dev.state.courses.perf.folded[P], sig), dev.state.courses.perf.folded[P], `${dev.kind}: held ${P}`);
    // a new client never lowers the cloud ledger, not even a key of a wave it does not know (Focus 2)
    for (const [P, sig] of Object.entries(cloudHeld)) assert.equal(sigMax(cloud.courses.perf.folded[P], sig), cloud.courses.perf.folded[P], `${dev.kind}: cloud ${P}`);
  }
}

const withPerfTitle = (dev, t) => {
  const s = dev.state;
  dev.state = { ...s, titles: { ...s.titles, perf: { ...t } }, courses: { ...s.courses, perf: { ...s.courses.perf, title: { ...t } } } };
  return dev;
};
const passLesson = (s, subject, id, ts) => {
  const course = s.courses[subject] || { lessons: {} };
  return { ...s, courses: { ...s.courses, [subject]: { ...course, lessons: { ...course.lessons, [id]: { ...(course.lessons[id] || {}), read: ts, passed: ts } } } } };
};
const answer = (s, lang, questionId, subject, day, correct) =>
  ({ ...s, courseReviews: scheduleCourseReview(s.courseReviews, { questionId, lessonId: questionId.split('#')[0], subject, lang }, day, correct) });

const OLD_LESSONS = Object.keys(OLD_QUESTIONS);
const OLD_UNPASSED = OLD_LESSONS.filter((o) => !(BEFORE.state.courses.pm.lessons[o] || {}).passed);
const OLD_PASSED = OLD_LESSONS.filter((o) => (BEFORE.state.courses.pm.lessons[o] || {}).passed);
const liveFor = (k) => modulesAt(k).filter((m) => m.subject === 'perf').flatMap((m) => m.lessons.map((n) => [n, m.questions[n]]));

// Every old slot whose box carries into T, and the seed days of the targets that seed T (with the full table).
const ALL_OLD_SLOTS = OLD_LESSONS.flatMap((o) => Array.from({ length: OLD_QUESTIONS[o] }, (_, i) => `${o}#r${i}`));
const pairsInto = (T) => ALL_OLD_SLOTS.filter((q) => slotTargets(wavesAt(8), q).some((t) => t.carry && t.id === T.slice(3))).map((q) => `${T.slice(0, 2)}|${q}`);
const seedsInto = (T) => ALL_OLD_SLOTS.flatMap((q) => slotTargets(wavesAt(8), q).filter((t) => t.seed && t.id === T.slice(3)).map((t) => t.seed));

// One seeded action on a device, on the given day. Every write to a review key goes to the log.
function act(dev, rng, day, i, tag, log, passed) {
  const ts = BEFORE.now + i * DAY;
  const r = rng();
  const logged = (s, key) => { (log[key] ||= []).push(s.courseReviews[key]); return s; };
  if (dev.kind === 'w0') {
    const open = OLD_UNPASSED.filter((o) => !(dev.state.courses.pm.lessons[o] || {}).passed);
    if (r < 1 / 3 && open.length) {
      const o = open[Math.floor(rng() * open.length)];
      dev.state = passLesson(dev.state, 'pm', o, ts); passed.old.add(o);
    } else if (r < 2 / 3) {
      const o = OLD_LESSONS[Math.floor(rng() * OLD_LESSONS.length)];
      const q = `${o}#r${Math.floor(rng() * OLD_QUESTIONS[o])}`; const lang = rng() < 0.7 ? 'nl' : 'en';
      dev.state = logged(answer(dev.state, lang, q, 'pm', day, rng() < 0.5), `${lang}|${q}`);
    } else dev.state = answerPlan(dev.state, { subject: 'pm', id: 'p1', used: rng() < 0.5 ? 'yes' : 'no', note: 'Done' }, ts);
    return;
  }
  const live = liveFor(dev.kind);
  const [n, count] = live[Math.floor(rng() * live.length)];
  if (r < 1 / 3) { dev.state = passLesson(dev.state, 'perf', n, ts); passed.perf.add(n); }
  else if (r < 2 / 3) {
    const q = `${n}#r${Math.floor(rng() * count)}`;
    dev.state = logged(answer(dev.state, 'nl', q, 'perf', day, rng() < 0.5), `nl|${q}`);
  } else dev.state = addPlan(dev.state, { subject: 'perf', lessonId: n, text: `Try ${n} at work` }, day, `q${tag}${i}`);
}

const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

test('perf old client: test 11, a w0 phone, a phone at wave k and a current phone in every sync order', () => {
  for (const k of [1, 3, 5]) for (const [oi, order] of ORDERS.entries()) for (const seed of SEEDS.slice(0, 4)) {
    const at = `k=${k} order=${order.join('')} seed=${seed}`;
    const world = newWorld();
    const W = newDevice('w0'); const K = newDevice(k); const C = newDevice(8);
    const devices = [W, K, C];
    const reloadW = seed % 2 === 1;
    const syncDev = (dev) => {
      if (dev === W && reloadW) W.state = loadW0(W.state);
      sync(dev, world);
    };
    const rng = mulberry32(seed * 1000 + k * 10 + oi);
    const log = {};
    const passed = { old: new Set(OLD_PASSED), perf: new Set() };
    order.forEach((d, i) => { act(devices[d], rng, addDays(BEFORE.today, i), i, `${d}${seed}`, log, passed); try { syncDev(devices[d]); } catch (e) { e.message = `${at}: ${e.message}`; throw e; } });
    for (const dev of [W, K, C, W, K, C]) { try { syncDev(dev); } catch (e) { e.message = `${at}: ${e.message}`; throw e; } }
    const cloud = world.cloud;

    // nothing passed is lost: the old record stays, and its copy is on the current phone
    for (const o of passed.old) {
      assert.ok(C.state.courses.perf.lessons[canonical(wavesAt(8), o)].passed, `${at}: ${o}`);
      assert.ok(C.state.courses.pm.lessons[o].passed, `${at}: ${o} (old record)`);
    }
    for (const n of passed.perf) assert.ok(C.state.courses.perf.lessons[n].passed && cloud.courses.perf.lessons[n].passed, `${at}: ${n}`);
    // gap 1: the join oracle, on due and box
    const top = (list) => list.reduce(pickReview);
    for (const [T, writes] of Object.entries(log)) if (T.includes('|perf.')) {
      const got = sigOf(C.state.courseReviews[T]);
      const copied = pairsInto(T).flatMap((Ko) => (log[Ko] || []).concat(BEFORE.state.courseReviews[Ko] || []));
      const seeds = seedsInto(T).map((due) => ({ box: 1, due, lastSure: false }));
      const allowed = [...writes, ...copied, ...seeds];
      assert.equal(sigMax(got, sigOf(top(writes))), got, `${at}: ${T} at least every write`);
      assert.equal(sigMax(got, sigOf(top(allowed))), sigOf(top(allowed)), `${at}: ${T} at most the writes, the copies and the seed`);
    }
    // K and C agree on everything K can show (due and box only)
    const known = new Set(Object.values(lessonAlias(wavesAt(k))));
    const shared = Object.keys(C.state.courseReviews).filter((key) => /\|pm\./.test(key) || known.has(key.slice(3).split('#')[0]));
    for (const key of shared) assert.equal(sigOf(K.state.courseReviews[key]), sigOf(C.state.courseReviews[key]), `${at}: ${key}`);
    for (const n of known) assert.deepEqual(K.state.courses.perf.lessons[n], C.state.courses.perf.lessons[n], `${at}: ${n}`);
    assert.deepEqual(K.state.courses.pm.lessons, C.state.courses.pm.lessons, at);
  }
});

test('perf old client: test 11, titles.perf comes back from the copy with its first ts, no second title moment', () => {
  const world = newWorld();
  // rank 4 is the top: afterSync awards only a rank above the stored one, so only the ts is in question
  const c = withPerfTitle(newDevice(8), { rank: 4, ts: 111 }); sync(c, world);
  const w = newDevice('w0'); sync(w, world);
  assert.equal(world.cloud.titles.perf, undefined);                     // the w0 phone stripped it
  assert.deepEqual(world.cloud.courses.perf.title, { rank: 4, ts: 111 });  // but it kept the copy inside courses.perf
  const d = newDevice(8, defaultState()); sync(d, world);
  assert.deepEqual(d.state.titles.perf, { rank: 4, ts: 111 });
  assert.deepEqual(d.state.courses.perf.title, { rank: 4, ts: 111 });
  assert.deepEqual(newTitles(d.state, BEFORE.now, modulesAt(8)).filter((x) => x.subject === 'perf'), []);
});

test('perf old client: test 11, the accepted differences, asserted as such', () => {
  // a lastSure tie: the w0 phone keeps its local record, a new client takes lastSure true
  const key = 'nl|pm.plan.a1#r0';
  const base = BEFORE.state.courseReviews[key];
  assert.ok(base);
  const mine = { ...base, lastSure: false }; const theirs = { ...base, lastSure: true };
  const withEntry = (s, e) => ({ ...s, courseReviews: { ...s.courseReviews, [key]: e } });
  const row = copy(syncable(withEntry(BEFORE.state, theirs)));
  assert.deepEqual(oldMerge(withEntry(loadW0(BEFORE.state), mine), copy(row)).courseReviews[key], mine);
  assert.deepEqual(mergeStates(withEntry(loadK(8)(BEFORE.state), mine), copy(row), wavesAt(8)).courseReviews[key], theirs);

  // plan P1 made by the w0 phone for pm.perform.tree, P2 by a new phone for perf.kpis.tree: the perf list holds only the newer open one
  for (const w0First of [true, false]) {
    const world = newWorld();
    const W = newDevice('w0'); const C = newDevice(8);
    const [dw, dc] = w0First ? [BEFORE.today, addDays(BEFORE.today, 1)] : [addDays(BEFORE.today, 1), BEFORE.today];
    W.state = addPlan(W.state, { subject: 'pm', lessonId: 'pm.perform.tree', text: 'Old phone plan' }, dw, 'P1');
    C.state = addPlan(C.state, { subject: 'perf', lessonId: 'perf.kpis.tree', text: 'New phone plan' }, dc, 'P2');
    for (const dev of [W, C, W, C]) sync(dev, world);
    const open = livePlansOf(C.state, 'perf', modulesAt(8)).filter((p) => p.lessonId === 'perf.kpis.tree' && !p.outcome);
    assert.deepEqual(open.map((p) => p.id), [w0First ? 'P2' : 'P1'], `w0First=${w0First}`);
    assert.ok(W.state.courses.pm.plans.some((p) => p.id === 'P1'), 'the old plan stays in pm');
  }
});

test('perf old client: test 13, after wave 2 work on an old id on the w0 phone reaches the new id', () => {
  for (const k of [2, 8]) {
    const world = newWorld();
    const C = newDevice(k); const W = newDevice('w0');
    sync(C, world); sync(W, world);
    assert.ok(!(W.state.courses.pm.lessons['pm.perform.targets'] || {}).passed);
    W.state = passLesson(W.state, 'pm', 'pm.perform.targets', BEFORE.now + DAY);
    W.state = answer(W.state, 'nl', 'pm.perform.targets#r2', 'pm', addDays(BEFORE.today, 1), true);
    const s = sigOf(W.state.courseReviews['nl|pm.perform.targets#r2']);
    sync(W, world); sync(C, world);
    assert.ok(C.state.courses.perf.lessons['perf.goals.targets'].passed, `k=${k}`);
    assert.equal(C.state.courses.perf.folded['nl|pm.perform.targets#r2>nl|perf.goals.targets#r2'], s, `k=${k}`);
    assert.equal(sigOf(C.state.courseReviews['nl|perf.goals.targets#r2']), s, `k=${k}`);
  }
});

test('perf old client: test 12, the stale ledger of a w0 phone that holds courses.perf (Focus 3)', () => {
  const world = newWorld();
  const C = newDevice(8); const W = newDevice('w0');
  const Ko = 'nl|pm.perform.kpicard#r0'; const T = 'nl|perf.kpis.kpicard#r0'; const P = `${Ko}>${T}`;
  // 1. C syncs (cloud ledger L1); W syncs and is not reloaded, so it holds courses.perf with L1
  sync(C, world);
  const L1 = world.cloud.courses.perf.folded[P];
  assert.equal(L1, sigOf(BEFORE.state.courseReviews[Ko]));
  sync(W, world);
  assert.equal(W.state.courses.perf.folded[P], L1);
  // 2. W answers the old box (a new signature s2) and syncs; C folds s2 and the cloud ledger is s2
  W.state = answer(W.state, 'nl', 'pm.perform.kpicard#r0', 'pm', BEFORE.today, true);
  const s2 = sigOf(W.state.courseReviews[Ko]);
  assert.notEqual(s2, L1); assert.equal(sigMax(s2, L1), s2);
  sync(W, world); sync(C, world);
  assert.equal(world.cloud.courses.perf.folded[P], s2);
  assert.equal(sigOf(C.state.courseReviews[T]), s2);
  // 3. W syncs again: its own courses.perf wins whole, so the cloud ledger is back at L1. The known limit.
  sync(W, world);
  assert.equal(world.cloud.courses.perf.folded[P], L1);
  // 4. a fresh current device: the ledger holds s2, the fold has nothing left to do, nothing passed is lost
  const D = newDevice(8, defaultState()); sync(D, world);
  assert.equal(D.state.courses.perf.folded[P], s2);
  assert.deepEqual(foldAliases(D.state, wavesAt(8)), D.state);
  for (const o of OLD_PASSED) assert.ok(D.state.courses.perf.lessons[canonical(wavesAt(8), o)].passed && D.state.courses.pm.lessons[o].passed, o);
  // 5. W stale again, then D: the box and the ledger do not move
  sync(W, world);
  const before = sigOf(D.state.courseReviews[T]);
  sync(D, world);
  assert.equal(sigOf(D.state.courseReviews[T]), before);
  assert.equal(D.state.courses.perf.folded[P], s2);
  // 6. the next sync of any new client restores the larger ledger
  assert.equal(world.cloud.courses.perf.folded[P], s2);
});

test('perf old client: test 14, rollback from wave 3 to the wave-2 release and forward again', () => {
  const world = newWorld();
  const A = newDevice(3);
  const miss = 'perf.variation.signals#r1';
  A.state = answer(A.state, 'nl', miss, 'perf', BEFORE.today, false);
  assert.equal(A.state.courseReviews[`nl|${miss}`].box, 1);
  A.state = addPlan(A.state, { subject: 'perf', lessonId: 'perf.variation.signals', text: 'Mark the signals on the chart' }, BEFORE.today, 'pv1');
  sync(A, world);
  const variationKeys = (s) => Object.keys(s.courseReviews).filter((key) => key.includes('|perf.variation.'));
  const ledgerVar = (s) => Object.keys(ledgerOf(s)).filter((P) => P.includes('perf.variation.'));
  const held = copy(A.state);
  assert.ok(variationKeys(held).length && ledgerVar(held).length);

  // the withdrawn-3 release is the wave-2 client
  const B = { kind: 2, state: loadK(2)(A.state) };
  const far = '2099-01-01';
  const strip = (reviews) => Object.fromEntries(Object.entries(reviews).filter(([key]) => !key.includes('|perf.variation.')));
  const missDay = A.state.courseReviews[`nl|${miss}`].due;   // the miss is due then
  assert.equal(dueCount(B.state.courseReviews, missDay, 'perf', 'nl', Infinity, modulesAt(2)), dueCount(strip(B.state.courseReviews), missDay, 'perf', 'nl', Infinity, modulesAt(2)));
  assert.ok(dueCount(B.state.courseReviews, missDay, 'perf', 'nl', Infinity, modulesAt(3)) > dueCount(strip(B.state.courseReviews), missDay, 'perf', 'nl', Infinity, modulesAt(3)));
  assert.ok(!dueCourseQuestions(B.state.courseReviews, far, 'perf', 'nl', modulesAt(2)).some((q) => q.questionId.startsWith('perf.variation.')));
  assert.ok(!livePlansOf(B.state, 'perf', modulesAt(2)).some((p) => p.lessonId.startsWith('perf.variation.')));
  assert.ok(livePlansOf(B.state, 'perf', modulesAt(3)).some((p) => p.id === 'pv1'));
  const pmDue = (s, k) => dueCourseQuestions(s.courseReviews, far, 'pm', 'nl', modulesAt(k)).map((q) => q.questionId).filter((q) => q.startsWith('pm.perform.signals#'));
  assert.equal(pmDue(B.state, 2).length, 4);   // the old signals boxes are due again in pm
  assert.equal(pmDue(B.state, 3).length, 0);
  for (const key of variationKeys(held)) assert.equal(JSON.stringify(B.state.courseReviews[key]), JSON.stringify(held.courseReviews[key]), key);
  for (const P of ledgerVar(held)) assert.equal(B.state.courses.perf.folded[P], held.courses.perf.folded[P], P);
  assert.equal(JSON.stringify(B.state.courses.perf.plans.find((p) => p.id === 'pv1')), JSON.stringify(held.courses.perf.plans.find((p) => p.id === 'pv1')));

  // on the wave-2 release he answers an old signals box (a new signature), and syncs
  const Ko = 'nl|pm.perform.signals#r2'; const T = 'nl|perf.variation.signals#r2'; const P = `${Ko}>${T}`;
  B.state = answer(B.state, 'nl', 'pm.perform.signals#r2', 'pm', addDays(BEFORE.today, 1), true);
  const s = sigOf(B.state.courseReviews[Ko]);
  assert.notEqual(s, held.courses.perf.folded[P]);
  sync(B, world);
  for (const P2 of ledgerVar(held)) assert.ok(Object.hasOwn(world.cloud.courses.perf.folded, P2), P2);

  // the wave-3 client again: the answer is folded once, the earlier work is there, nothing passed is lost
  const A2 = { kind: 3, state: loadK(3)(B.state) };
  assert.equal(A2.state.courses.perf.folded[P], s);
  assert.equal(sigMax(sigOf(A2.state.courseReviews[T]), s), sigOf(A2.state.courseReviews[T]));
  assert.deepEqual(foldAliases(A2.state, wavesAt(3)), A2.state);
  assert.deepEqual(A2.state.courseReviews[`nl|${miss}`], held.courseReviews[`nl|${miss}`]);
  assert.ok(A2.state.courses.perf.plans.some((p) => p.id === 'pv1'));
  sync(A2, world);
  assert.deepEqual(A2.state.courseReviews[`nl|${miss}`], held.courseReviews[`nl|${miss}`]);
  assert.equal(A2.state.courses.perf.folded[P], s);
  for (const o of OLD_PASSED) {
    assert.ok(A2.state.courses.pm.lessons[o].passed, o);
    const n = canonical(wavesAt(3), o);
    if (n !== o) assert.ok(A2.state.courses[subjectOf(n)].lessons[n].passed, n);
  }
});

// ---- F9: a phone from before release 0 against perf.data progress ----
const PARTS = Object.fromEntries(['rows', 'one', 'fields'].map((id, i) => [id, { ts: BEFORE.now + i, ok: true }]));
const BOXES = DATA_IDS.map((id) => `nl|${id}#r0`);
const TEST_ID = 'perf.data/level/1';

// Two passed lessons (one with parts), two boxes, two plans, a medal, a test record and a course title.
function dataPhone() {
  const dev = newDevice('data');
  let s = dev.state;
  for (const id of DATA_IDS) {
    s = passLesson(s, 'perf', id, BEFORE.now);
    s = answer(s, 'nl', `${id}#r0`, 'perf', BEFORE.today, true);
    s = addPlan(s, { subject: 'perf', lessonId: id, text: `Try ${id} at work` }, BEFORE.today, `plan-${id}`);
  }
  const perf = s.courses.perf;
  dev.state = { ...s, courses: { ...s.courses, perf: { ...perf,
    lessons: { ...perf.lessons, 'perf.data.record': { ...perf.lessons['perf.data.record'], parts: PARTS } },
    medals: { 'perf.data': { tier: 'bronze', ts: BEFORE.now } },
    tests: { [TEST_ID]: { best: 80, last: 80, attempts: 1, lastDay: BEFORE.today, byTopic: {}, items: ['b1', 'b2'] } },
  } } };
  return withPerfTitle(dev, { rank: 2, ts: BEFORE.now });
}

// What must survive: the record as it is after the newest work.
const held = (s) => ({
  lessons: Object.fromEntries(DATA_IDS.map((id) => [id, s.courses.perf.lessons[id]])),
  boxes: BOXES.map((k) => s.courseReviews[k]),
  plans: [...s.courses.perf.plans].sort((a, b) => (a.id < b.id ? -1 : 1)),
  medal: s.courses.perf.medals['perf.data'],
  test: s.courses.perf.tests[TEST_ID],
  title: s.courses.perf.title,
});

// Assertions 1 and 4: everything is there, and nothing twice.
function assertHeld(s, at) {
  const perf = s.courses.perf;
  assert.ok(perf, `${at}: courses.perf`);
  assert.deepEqual(Object.keys(perf.lessons).sort(), DATA_IDS, `${at}: lessons`);
  for (const id of DATA_IDS) assert.ok(perf.lessons[id].passed, `${at}: ${id} passed`);
  assert.deepEqual(perf.lessons['perf.data.record'].parts, PARTS, `${at}: parts`);
  assert.deepEqual(Object.keys(s.courseReviews).filter((k) => k.includes('|perf.')).sort(), BOXES, `${at}: one box per slot`);
  assert.deepEqual(perf.plans.map((p) => p.id).sort(), DATA_IDS.map((id) => `plan-${id}`), `${at}: plans`);
  assert.equal(perf.medals['perf.data'].tier, 'bronze', `${at}: medal`);
  assert.ok(perf.tests[TEST_ID].best >= 80 && perf.tests[TEST_ID].attempts >= 1, `${at}: test record`);
  assert.equal(perf.title.rank, 2, `${at}: courses.perf.title`);
}

// New work on the phone that holds the progress: a later answer on a box, a better test, or a used plan.
function dataWork(dev, rng) {
  const r = rng();
  const s = dev.state;
  const day = addDays(BEFORE.today, 2);
  if (r < 1 / 3) dev.state = answer(s, 'nl', 'perf.data.routine#r0', 'perf', day, true);
  else if (r < 2 / 3) {
    dev.state = { ...s, courses: { ...s.courses, perf: { ...s.courses.perf, tests: { [TEST_ID]: { best: 90, last: 90, attempts: 2, lastDay: day, byTopic: {}, items: ['b3'] } } } } };
  } else dev.state = answerPlan(s, { subject: 'perf', id: 'plan-perf.data.record', used: 'yes', note: 'Used it' }, BEFORE.now + 2 * DAY);
}

function assertOldLoad(state, at) {
  assert.equal(loadW0(state).courses.perf, undefined, `${at}: the old client keeps no courses.perf`);
}

const permutations = (list) => (list.length < 2 ? [list] : list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest])));
// N new syncs, O old reloads and syncs, A new adds work, S old syncs from its running session, F a fresh new phone pulls.
const STEPS = permutations(['N', 'O', 'A', 'S', 'F']);

test('perf old client: F9, perf.data progress survives a phone from before release 0 in every order', () => {
  assert.equal(STEPS.length, 120);
  for (const [oi, order] of STEPS.entries()) for (const seed of SEEDS) {
    const at = `order=${order.join('')} seed=${seed}`;
    const rng = mulberry32(seed * 1000 + oi);
    const world = newWorld();
    const N = dataPhone();
    const W = newDevice('w0');
    const F = newDevice('data', defaultState());
    sync(N, world); sync(W, world); // the old phone's running session now holds what the row held
    assertOldLoad(W.state, at);
    for (const step of order) {
      if (step === 'N') sync(N, world);
      if (step === 'A') dataWork(N, rng);
      if (step === 'O') { W.state = loadW0(W.state); assertOldLoad(W.state, at); sync(W, world); }
      if (step === 'S') {
        if (rng() < 0.5) { // the old phone works on the old course in the meantime
          const o = OLD_UNPASSED[Math.floor(rng() * OLD_UNPASSED.length)];
          W.state = passLesson(W.state, 'pm', o, BEFORE.now + DAY);
        }
        sync(W, world);
      }
      if (step === 'F') { sync(F, world); assertHeld(F.state, `${at}: F mid-way`); }
      assertHeld(world.cloud, `${at}: row after ${step}`);
    }
    sync(N, world); sync(F, world);
    const want = held(N.state);
    assertHeld(world.cloud, `${at}: row`);
    assertHeld(F.state, `${at}: fresh phone`);
    assert.deepEqual(held(world.cloud), want, `${at}: the row holds the newest`);
    assert.deepEqual(held(F.state), want, `${at}: the fresh phone holds the newest`);
    assert.equal(F.state.titles.perf.rank, 2, `${at}: titles.perf`);
  }
});

test('perf old client: F9, a hostile courses.perf loads without harm', () => {
  const world = newWorld();
  const long = `perf.data.${'x'.repeat(5000)}`;
  const text = '<img src=x onerror=alert(1)>';
  const perf = `{"lessons":{"__proto__":{"passed":1,"polluted":true},"${long}":{"passed":1},"perf.data.record":{"passed":1,"parts":"rows"}},
    "sessions":[],"plans":[{"id":"h1","lessonId":"perf.data.record","text":"${text}","day":"${BEFORE.today}","due":"${BEFORE.today}","asked":0,"outcome":null}]}`;
  world.cloud = { ...world.cloud, courses: { ...world.cloud.courses, perf: JSON.parse(perf) } };
  assert.ok(Object.hasOwn(world.cloud.courses.perf.lessons, '__proto__'), 'the row really carries the key');
  const F = newDevice('data', defaultState());
  assert.doesNotThrow(() => sync(F, world));
  for (const s of [F.state, loadData(F.state), world.cloud]) {
    const lessons = s.courses.perf.lessons;
    assert.equal(Object.getPrototypeOf(lessons), Object.prototype);
    assert.equal(Object.hasOwn(lessons, '__proto__'), false);
    assert.equal(lessons.polluted, undefined);
    assert.ok(lessons['perf.data.record'].passed);
    assert.equal('parts' in lessons['perf.data.record'], false);
    assert.equal(s.courses.perf.plans.find((p) => p.id === 'h1').text, text);
  }
  assert.equal({}.polluted, undefined);
});

// app.js on visibilitychange: cloud.push(state) upserts the whole row, with no pull first.
function hidePush(dev, world) {
  world.cloud = copy(client(dev.kind).row(dev.state));
}

test('perf old client: F9, the known gap: an old phone that pushes on hide takes courses.perf from the row', () => {
  const world = newWorld();
  const N = dataPhone();
  const W = newDevice('w0');
  sync(N, world); sync(W, world);
  W.state = loadW0(W.state); // the app is restarted on the old code
  assertOldLoad(W.state, 'restart');
  hidePush(W, world);
  assert.equal(world.cloud.courses.perf, undefined, 'the row has no courses.perf');
  const lost = newDevice('data', defaultState()); sync(lost, world);
  assert.deepEqual(lost.state.courses.perf.lessons, {}, 'a fresh phone that pulls now has no perf.data lessons');
  // the phone that holds the progress puts it back
  sync(N, world);
  assertHeld(world.cloud, 'row after the holder synced');
  const F = newDevice('data', defaultState()); sync(F, world);
  assertHeld(F.state, 'fresh phone');
  assert.equal(F.state.titles.perf.rank, 2);
});
