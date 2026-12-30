// Perf wiring, W1 and later (plan 6.1 step 7): section 9 of the id migration design with the real alias table and the
// real module list, on the rows of the shipped waves in perf-before.json. The cases of a wave run for every shipped
// wave, against a phone on the release before it. The synthetic tests keep the cases the real
// table does not have (a fix block, a withdrawn block, a carry to another slot). A new wave needs no edit here:
// everything per wave is read from the alias table, the plan and the frozen pm.perform entry.
import fs from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, save, parseBackup, defaultState } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { foldAliases, isLive } from '../src/core/idalias.js';
import { ALIAS_WAVES, lessonAlias, slotTargets } from '../src/content/courses/aliases.js';
import { mergeLesson, pickReview, sigOf } from '../src/core/joins.js';
import { MODULES, moduleOf } from '../src/content/courses/index.js';
import { scheduleCourseReview, dueCount, dueCourseQuestions } from '../src/core/coursereview.js';
import { livePlansOf, courseSummary, applyLesson } from '../src/core/course.js';
import { applyCheck, undoCheck, checkOpen, xpGiven } from '../src/core/levelcheck.js';
import { isDone, isKnown } from '../src/core/known.js';
import { titleFor, newMedals } from '../src/core/flair.js';
import { load as oldLoad, save as oldSave } from './fixtures/perf-w0-client/storage.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/perf-w0-client/sync.js';
import { BEFORE, SEEDS, mem, variant } from './fixtures/perf-gen.js';
import { ENTRY, pmPerformAt } from './fixtures/pm-perform-at.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
const F = (s) => foldAliases(s, ALIAS_WAVES);
const moved = lessonAlias();
const WAVES = ALIAS_WAVES.filter((b) => typeof b.wave === 'number');
const PLAN = JSON.parse(fs.readFileSync(new URL('./fixtures/perf-alias-plan.json', import.meta.url), 'utf8')).rows;
// The old slots of a wave whose box is carried, in lesson order.
const carriedSlots = (b) => Object.keys(b.lessons).flatMap((o) => Array.from({ length: ENTRY.questions[o] }, (_, i) => `${o}#r${i}`)).filter((id) => slotTargets(ALIAS_WAVES, id)[0].carry);
const OLD_KEY = /^(nl|en)\|(.+#r\d+)$/;
const isMoved = (key) => { const m = OLD_KEY.exec(key); return !!m && Object.hasOwn(moved, m[2].split('#')[0]); };
const loadNow = (s) => { const b = mem(); save(b, s); return load(b); };

// The release before wave n: pm.perform as it was then, the modules of wave n and later still to come, and the
// table without their blocks. Before wave 1 that is R1 (live as v780). W0 is the client from before release 0.
// pm.perform is put in, not looked up: after wave 7 it is no longer in MODULES, and an old phone still has it.
const REST = MODULES.filter((m) => m.id !== 'pm.perform');
const releaseBefore = (n) => {
  const later = WAVES.filter((b) => b.wave >= n).map((b) => b.module);
  const perform = pmPerformAt(new Set(WAVES.filter((b) => b.wave < n).map((b) => b.wave)));
  assert.ok(perform, `pm.perform is there before wave ${n}`);
  return [perform, ...REST.map((m) => (later.includes(m.id) ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m))];
};
const tableBefore = (n) => ALIAS_WAVES.filter((b) => b.wave < n);
const W0 = [ENTRY, ...REST.filter((m) => m.subject !== 'perf')];
const releaseClient = (n) => ({
  load: (s) => { const b = mem(); save(b, s); return load(b, releaseBefore(n), tableBefore(n)); },
  merge: (l, r) => mergeStates(l, r, tableBefore(n)), row: syncable,
});
const CLIENTS = {
  now: { load: loadNow, merge: (l, r) => mergeStates(l, r), row: syncable },
  w0: { load: (s) => { const b = mem(); oldSave(b, s); return oldLoad(b, W0); }, merge: oldMerge, row: oldSyncable },
  ...Object.fromEntries(WAVES.map((b) => [`before${b.wave}`, releaseClient(b.wave)])),
};
const sync = (dev, world) => {
  const c = CLIENTS[dev.kind];
  const merged = c.merge(dev.state, copy(world.cloud));
  world.cloud = copy(c.row(merged));
  dev.state = merged;
};
const device = (kind, state = BEFORE.state) => ({ kind, state: CLIENTS[kind].load(copy(state)) });

test('the shipped waves: the fixture has a record for every moved lesson, and boxes for each wave', () => {
  const old = BEFORE.state.courses.pm.lessons, boxed = (o) => Object.keys(BEFORE.state.courseReviews).some((k) => k.includes(`|${o}#`));
  for (const b of WAVES) {
    assert.deepEqual(Object.entries(b.lessons), PLAN.filter((r) => r.wave === b.wave).map((r) => [r.old, r.new]), `wave ${b.wave}: the lessons of the plan`);
    assert.ok(Object.keys(b.lessons).some((o) => old[o]), `${b.module}: no lesson record`);
    for (const o of Object.keys(b.lessons)) assert.equal(boxed(o), !!old[o]?.passed, `${o}: a passed lesson has a box`);
  }
});

test('the shipped waves: lesson records and boxes arrive, the old ones stay, nothing else moves (tests 1, 4, 6, 8, 9)', () => {
  let carried = 0, seeded = 0, unseeded = 0;
  const perWave = Object.fromEntries(WAVES.map((b) => [b.module, { carried: 0, seeded: 0 }]));
  for (const s of [BEFORE.state, ...SEEDS.map(variant)]) {
    const f = F(s);
    assert.equal(F(f), f, 'a second fold changes nothing');
    assert.deepEqual(f.courses.pm, s.courses.pm, 'pm course: lessons, medals, tests, plans stay');
    for (const [key, v] of Object.entries(s.courseReviews)) assert.deepEqual(f.courseReviews[key], v, key);
    for (const key of ['xp', 'xpDays', 'days', 'streak', 'badges', 'history', 'events', 'speakMedals']) assert.deepEqual(f[key], s[key], key);
    for (const [o, n] of Object.entries(moved)) {
      const old = s.courses.pm.lessons[o];
      if (!old) continue;
      assert.deepEqual(f.courses.perf.lessons[n], mergeLesson(undefined, old), n);
      for (const field of ['passed', 'perfect', 'read', 'opened', 'parts']) assert.deepEqual(f.courses.perf.lessons[n][field], old[field], `${n}.${field}`);
    }
    // nothing new in the row but the targets of the table
    const targets = new Set();
    for (const [key, old] of Object.entries(s.courseReviews)) {
      if (!isMoved(key)) continue;
      const [, lang, slot] = OLD_KEY.exec(key);
      const wave = WAVES.find((b) => Object.hasOwn(b.lessons, slot.split('#')[0]));
      for (const t of slotTargets(ALIAS_WAVES, slot)) {
        const T = `${lang}|${t.id}`, lesson = t.id.split('#')[0];
        targets.add(T);
        assert.equal(f.courses.perf.folded[`${key}>${T}`], sigOf(old));
        if (t.carry) {
          assert.deepEqual(f.courseReviews[T], pickReview(undefined, { ...old, lesson, subject: 'perf' }), T);
          assert.equal(f.courseReviews[T].box, old.box); assert.equal(f.courseReviews[T].due, old.due);
          carried++; perWave[wave.module].carried++;
        } else {
          assert.deepEqual(f.courseReviews[T], { box: 1, due: wave.seedDue, lesson, subject: 'perf', lastSure: false }, T);
          seeded++; perWave[wave.module].seeded++;
        }
      }
    }
    assert.deepEqual(Object.keys(f.courseReviews).filter((k) => !(k in s.courseReviews)).sort(), [...targets].sort());
    // a seed only where the old slot had an entry
    for (const b of WAVES) for (const [o, slots] of Object.entries(b.slots || {})) for (const [r, spec] of Object.entries(slots)) {
      for (const lang of ['nl', 'en']) if (!s.courseReviews[`${lang}|${o}#${r}`]) { assert.equal(f.courseReviews[`${lang}|${b.lessons[o]}#${spec.seed}`], undefined); unseeded++; }
    }
  }
  assert.ok(carried > 50 && seeded > 5 && unseeded > 0, `${carried} carried, ${seeded} seeded, ${unseeded} without`);
  // every slot the block does not name is carried, at its own index
  for (const b of WAVES) {
    const boxes = Object.keys(BEFORE.state.courseReviews).some((k) => Object.keys(b.lessons).some((o) => k.includes(`|${o}#`)));
    assert.equal(perWave[b.module].carried > 0, boxes, b.module);
    if (!b.slots) assert.equal(perWave[b.module].seeded, 0, b.module);
    for (const [o, n] of Object.entries(b.lessons)) for (let r = 0; r < ENTRY.questions[o]; r++) {
      if (!b.slots?.[o]?.[`r${r}`]) assert.deepEqual(slotTargets(ALIAS_WAVES, `${o}#r${r}`), [{ id: `${n}#r${r}`, carry: true }]);
    }
  }
});

test('wave 1: a seed never overwrites a box already earned on the new id (test 9)', () => {
  const T = 'nl|perf.kpis.tree#r0';
  const earned = { box: 5, due: '2027-03-01', lesson: 'perf.kpis.tree', subject: 'perf', lastSure: true };
  const s = { ...copy(BEFORE.state), courseReviews: { ...copy(BEFORE.state.courseReviews), [T]: earned } };
  assert.deepEqual(F(s).courseReviews[T], earned);
});

test('the shipped waves: load, save, backup and both merge orders agree; a demotion survives (tests 2, 3, 5)', () => {
  const a = loadNow(copy(BEFORE.state));
  assert.deepEqual(loadNow(a), a);
  assert.deepEqual(parseBackup(JSON.stringify(BEFORE.state)).state, a);
  for (const T of ['nl|perf.kpis.kpicard#r0', 'nl|perf.goals.hoshin#r0']) {
  const lesson = T.slice(3).split('#')[0];
  const missed = { ...a, courseReviews: scheduleCourseReview(a.courseReviews, { questionId: T.slice(3), lessonId: lesson, subject: 'perf', lang: 'nl' }, BEFORE.today, false) };
  assert.equal(missed.courseReviews[T].box, 1);
  assert.deepEqual(loadNow(missed).courseReviews[T], missed.courseReviews[T]);
  for (const m of [mergeStates(missed, syncable(BEFORE.state)), mergeStates(loadNow(copy(BEFORE.state)), syncable(missed))]) {
    assert.ok(m.courses.perf.lessons[lesson].passed);
  }
  assert.deepEqual(mergeStates(missed, syncable(BEFORE.state)).courseReviews[T], missed.courseReviews[T]);
  }
  for (const seed of SEEDS) {
    const x = loadNow(variant(seed)), y = loadNow(variant(seed + 100));
    const xy = mergeStates(x, syncable(y)), yx = mergeStates(y, syncable(x));
    for (const [o, n] of Object.entries(moved)) assert.deepEqual(xy.courses.perf.lessons[n], yx.courses.perf.lessons[n], o);
    assert.deepEqual(xy.courseReviews, yx.courseReviews);
    assert.deepEqual(xy.courses.perf.folded, yx.courses.perf.folded);
  }
});

for (const wave of WAVES) {
  const n = wave.wave, slots = carriedSlots(wave);
  // Two moved questions a phone that is not yet updated answers; the one the same phone answers while it is back on
  // the release before; and a box of another slot, earned under the new id.
  const oldWork = [slots[1], slots.at(-1)], backWork = slots[0], own = `nl|${slotTargets(ALIAS_WAVES, slots[2])[0].id}`;
  test(`wave ${n}: what a phone on the release before, or from before release 0 or wave 1, does later arrives (tests 11 to 13)`, () => {
    for (const kind of ['w0', ...WAVES.filter((b) => b.wave <= n).map((b) => `before${b.wave}`)]) {
      const world = { cloud: copy(syncable(BEFORE.state)) };
      const old = device(kind), now = device('now');
      sync(now, world);
      // the old phone, not yet updated, answers two moved questions
      for (const id of oldWork) {
        old.state = { ...old.state, courseReviews: scheduleCourseReview(old.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, '2027-03-01', true) };
      }
      sync(old, world); sync(now, world); sync(old, world); sync(now, world);
      for (const id of oldWork) {
        const [t] = slotTargets(ALIAS_WAVES, id);
        assert.equal(now.state.courseReviews[`nl|${t.id}`].due, old.state.courseReviews[`nl|${id}`].due, `${kind}: ${id}`);
      }
      for (const [o, to] of Object.entries(wave.lessons)) if (BEFORE.state.courses.pm.lessons[o]?.passed) assert.ok(now.state.courses.perf.lessons[to].passed, `${kind}: ${to}`);
      const fresh = device('now', world.cloud);
      for (const to of Object.values(wave.lessons)) assert.deepEqual(fresh.state.courses.perf.lessons[to], now.state.courses.perf.lessons[to], `${kind}: fresh ${to}`);
    }
  });

  test(`wave ${n}: going back to the release before and shipping again loses nothing (test 14)`, () => {
    const world = { cloud: copy(syncable(BEFORE.state)) };
    const dev = device('now');
    sync(dev, world);
    const T = own;
    dev.state = { ...dev.state, courseReviews: scheduleCourseReview(dev.state.courseReviews, { questionId: T.slice(3), lessonId: T.slice(3).split('#')[0], subject: 'perf', lang: 'nl' }, '2027-03-01', true) };
    sync(dev, world);
    const held = dev.state.courseReviews[T];
    // withdrawn: the same phone runs the previous release
    const back = { kind: `before${n}`, state: CLIENTS[`before${n}`].load(copy(dev.state)) };
    assert.deepEqual(back.state.courseReviews[T], held, 'kept while hidden');
    assert.equal(dueCourseQuestions(back.state.courseReviews, '2027-06-01', 'perf', 'nl', releaseBefore(n)).some((q) => q.lessonId.startsWith(`${wave.module}.`)), false);
    sync(back, world);
    const id = backWork;
    back.state = { ...back.state, courseReviews: scheduleCourseReview(back.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, '2027-04-01', true) };
    sync(back, world);
    const again = device('now', back.state);
    sync(again, world);
    assert.deepEqual(again.state.courseReviews[T], held);
    const [t] = slotTargets(ALIAS_WAVES, id);
    assert.equal(again.state.courseReviews[`nl|${t.id}`].due, back.state.courseReviews[`nl|${id}`].due);
  });
}

test('the shipped waves: a moved lesson is due, planned, counted and titled once, in Prestaties (tests 15, 21, 22)', () => {
  const s = loadNow(copy(BEFORE.state));
  const day = '2027-06-01';
  // one fixture row has no due day, so it is never asked, before the move or after
  const NO_DUE = 'nl|pm.perform.smart#r2';
  assert.deepEqual(Object.keys(BEFORE.state.courseReviews).filter((k) => isMoved(k) && !BEFORE.state.courseReviews[k].due), Object.hasOwn(moved, 'pm.perform.smart') ? [NO_DUE] : []);
  for (const lang of ['nl', 'en']) {
    const pm = dueCourseQuestions(s.courseReviews, day, 'pm', lang), perf = dueCourseQuestions(s.courseReviews, day, 'perf', lang);
    assert.equal(pm.some((q) => Object.hasOwn(moved, q.lessonId)), false, `${lang}: a moved question still in pm`);
    for (const b of WAVES) {
      const had = Object.keys(BEFORE.state.courseReviews).filter((k) => k.startsWith(`${lang}|`) && isMoved(k) && Object.hasOwn(b.lessons, OLD_KEY.exec(k)[2].split('#')[0])
        && k !== NO_DUE).length;
      assert.equal(perf.filter((q) => moduleOf(q.lessonId) === b.module).length, had, `${lang}: every box of a lesson moved to ${b.module}, once`);
    }
    assert.equal(dueCount(s.courseReviews, day, 'perf', lang), perf.filter((q) => !q.lapsed).length + Math.min(3, perf.filter((q) => q.lapsed).length));
  }
  assert.equal(livePlansOf(s, 'pm').some((p) => Object.hasOwn(moved, p.lessonId)), false);
  for (const p of BEFORE.state.courses.pm.plans) if (Object.hasOwn(moved, p.lessonId)) assert.ok(livePlansOf(s, 'perf').some((q) => q.id === p.id && q.lessonId === moved[p.lessonId]), p.id);
  for (const [o, n] of Object.entries(moved)) {
    assert.equal(isLive({ lessonId: o }, 'pm'), false, o);
    assert.equal(isLive({ lessonId: n }, 'perf'), true, n);
  }
  // a situation logged under an old id stays in the pm sessions and shows under the new id (Progress names the module)
  const shown = courseSummary(s, 'pm', 'nl', BEFORE.today).situations.map((x) => x.lessonId);
  for (const b of WAVES) assert.ok(shown.some((id) => id.startsWith(`${b.module}.`)) || !s.courses.pm.sessions.some((x) => Object.hasOwn(b.lessons, x.lessonId)), `${b.module}: ${shown.join()}`);
  assert.ok(shown.some((id) => id.startsWith('perf.kpis.')), shown.join());
  assert.equal(shown.some((id) => Object.hasOwn(moved, id)), false);
  // the old medal is kept and not copied; no rank is lost
  assert.deepEqual(s.courses.pm.medals['pm.perform'], BEFORE.state.courses.pm.medals['pm.perform']);
  for (const b of WAVES) {
    assert.equal(s.courses.perf.medals[b.module], undefined);
    assert.equal(newMedals(s, 'perf').some((m) => m.moduleId === b.module), false);
  }
  assert.ok(titleFor(s, 'pm', BEFORE.now) >= 0 && s.titles.pm.rank === BEFORE.state.titles.pm.rank);
});

// ---- Made-up learners (final review of wave 1): the release before, then this one
const DAY_MS = 24 * 3600e3;
const START = Date.UTC(2026, 10, 1, 10);
const dayOf = (ts) => new Date(ts).toISOString().slice(0, 10);
const KEPT = ['xp', 'xpDays', 'days', 'streak', 'badges', 'history', 'titles', 'speakMedals', 'events'];
// Every lesson of the old module, one a day, all right first time; a gold medal, a module check and two tests on top.
const everything = () => {
  let s = CLIENTS.r1.load(defaultState());
  ENTRY.lessons.forEach((id, i) => {
    const now = START + i * DAY_MS;
    s = applyLesson(s, { subject: 'pm', lessonId: id, firstTry: Object.fromEntries([0, 1, 2, 3].map((n) => [`${id}#r${n}`, true])), lang: 'nl' }, dayOf(now), now).state;
  });
  const test = { best: 90, last: 90, attempts: 1, lastDay: '2026-12-20', byTopic: { indicators: { correct: 3, total: 3 } }, items: ['pm.perform.kpis#b2'] };
  const pm = { ...s.courses.pm, medals: { 'pm.perform': { tier: 'gold', ts: START } }, checks: { 'pm.perform': { last: '2026-12-20', best: 8, total: 8, perfect: START } }, tests: { 'pm.perform/level/1': test, 'pm.perform/topic/indicators': test } };
  return CLIENTS.r1.load({ ...s, courses: { ...s.courses, pm } });
};

test('wave 1, learner with nothing done: nothing appears', () => {
  const before = CLIENTS.r1.load(defaultState());
  const s = loadNow(before);
  assert.deepEqual(s, before);
  assert.equal(dueCount(s.courseReviews, '2027-06-01', 'perf', 'nl'), 0);
});

test('wave 1, learner with everything done: XP, streak, medal and tests stay, no lesson counts twice, the cards keep their days', () => {
  const before = everything();
  const s = loadNow(before);
  for (const k of KEPT) assert.deepEqual(s[k], before[k], k);
  assert.deepEqual(s.courses.pm, before.courses.pm);
  assert.deepEqual([s.courses.perf.medals, s.courses.perf.tests, s.courses.perf.checks], [{}, {}, {}], 'no medal or score is copied');
  // finished lessons in what the learner can open: 16 before, 16 after
  const finished = (state, modules) => modules.flatMap((m) => (m.lessons || []).filter((id) => isDone(state.courses[m.subject].lessons[id]))).length;
  assert.equal(finished(before, R1), 16);
  assert.equal(finished(s, MODULES), 16);
  // the same cards on the same days; only the two rewritten questions start again, on the day of the release
  const perDay = (reviews, mine) => { const out = {}; for (const [k, r] of Object.entries(reviews)) if (mine(k)) out[r.due] = (out[r.due] || 0) + 1; return out; };
  const seeds = new Set(Object.entries(block.slots).flatMap(([o, x]) => Object.keys(x).map((r) => `${o}#${r}`)));
  const want = perDay(before.courseReviews, (k) => isMoved(k) && !seeds.has(k.slice(3)));
  want[block.seedDue] = (want[block.seedDue] || 0) + seeds.size;
  assert.deepEqual(perDay(s.courseReviews, (k) => k.includes('|perf.kpis.')), want);
  assert.equal(seeds.size, 2);
  // passing a moved lesson again gives no XP a second time
  const again = applyLesson(s, { subject: 'perf', lessonId: 'perf.kpis.tree', firstTry: { 'perf.kpis.tree#r1': true }, lang: 'nl' }, '2027-01-05', Date.UTC(2027, 0, 5));
  assert.equal(again.xp, 0);
});

test('wave 1, "Dit ken ik al" used on the old module: known moves along, its XP comes once, an undo holds on both phones', () => {
  const t0 = Date.UTC(2026, 11, 28, 10);
  const questions = ENTRY.topics.flatMap((t) => [0, 1].map((n) => ({ id: `${t.levels[0]}#r${n}`, topic: t.id, lessonId: t.levels[0] })));
  const r = applyCheck(CLIENTS.r1.load(defaultState()), { subject: 'pm', meta: ENTRY, level: 1, questions, results: Object.fromEntries(questions.map((q) => [q.id, true])), lang: 'nl' }, dayOf(t0), t0);
  assert.ok(r.passed && r.xp > 0);
  const meta = MODULES.find((m) => m.id === 'perf.kpis');
  const steer = (d) => d.state.courses.perf.lessons['perf.kpis.steer'];
  for (const oldFirst of [true, false]) {
    const world = { cloud: copy(syncable(r.state)) };
    const old = device('r1', r.state), now = device('now', r.state);
    const round = () => { for (const d of oldFirst ? [old, now, old, now] : [now, old, now, old, now]) sync(d, world); };
    round();
    assert.ok(isKnown(steer(now)) && !steer(now).passed, 'known, not passed');
    assert.equal(now.state.xp, r.state.xp);
    assert.equal(xpGiven(now.state, meta, 1), true, 'the XP of the check is not given again');
    assert.equal(checkOpen(now.state, meta, 1), true, 'the three new lessons of the level are still to do');
    now.state = undoCheck(now.state, meta, 1, t0 + DAY_MS);
    round();
    assert.equal(isDone(steer(now)), false, `the undo holds (old phone ${oldFirst ? 'first' : 'second'})`);
    old.state = CLIENTS.now.load(copy(old.state)); // the old phone updates
    assert.equal(isDone(old.state.courses.perf.lessons['perf.kpis.steer']), false);
    assert.equal(old.state.xp, r.state.xp);
  }
});

test('wave 1: an old and a new phone that both worked end up the same, whichever syncs first', () => {
  for (const kind of ['r1', 'w0']) {
    const ends = [];
    for (const oldFirst of [true, false]) {
      const base = everything();
      const world = { cloud: copy(syncable(base)) };
      const old = device(kind, base), now = device('now', base);
      const ts = Date.UTC(2027, 0, 5, 9);
      old.state = { ...old.state, courseReviews: scheduleCourseReview(old.state.courseReviews, { questionId: 'pm.perform.kpis#r0', lessonId: 'pm.perform.kpis', subject: 'pm', lang: 'nl' }, '2027-01-05', false) };
      const did = applyLesson(now.state, { subject: 'perf', lessonId: 'perf.kpis.choose', firstTry: { 'perf.kpis.choose#r0': true }, lang: 'nl' }, '2027-01-05', ts);
      now.state = did.state;
      for (const d of oldFirst ? [old, now, old, now] : [now, old, now, old, now]) sync(d, world);
      assert.equal(now.state.xp, base.xp + did.xp);
      assert.ok(now.state.courses.perf.lessons['perf.kpis.choose'].passed);
      assert.equal(now.state.courseReviews['nl|perf.kpis.steer#r0'].box, 1, 'the miss on the old phone arrives');
      const late = CLIENTS.now.load(copy(old.state)); // the old phone updates: it holds the same
      assert.deepEqual(late.courseReviews, now.state.courseReviews);
      assert.deepEqual(late.courses.perf.lessons, now.state.courses.perf.lessons);
      ends.push(copy([now.state.xp, now.state.courseReviews, now.state.courses]));
    }
    assert.deepEqual(ends[0], ends[1], kind);
  }
});
