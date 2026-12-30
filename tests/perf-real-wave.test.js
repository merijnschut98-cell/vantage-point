// Perf wiring, W1 (plan 6.1 step 7): section 9 of the id migration design with the real alias table and the real
// module list, on the rows of the shipped waves in perf-before.json. The synthetic tests keep the cases the real
// table does not have (a fix block, a withdrawn block, a carry to another slot).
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
import { ENTRY } from './fixtures/pm-perform-at.js';

const copy = (o) => JSON.parse(JSON.stringify(o));
const F = (s) => foldAliases(s, ALIAS_WAVES);
const moved = lessonAlias();
const block = ALIAS_WAVES.find((b) => b.wave === 1);
const OLD_KEY = /^(nl|en)\|(.+#r\d+)$/;
const isMoved = (key) => { const m = OLD_KEY.exec(key); return !!m && Object.hasOwn(moved, m[2].split('#')[0]); };
const loadNow = (s) => { const b = mem(); save(b, s); return load(b); };

// The release before this one (perf.data live, no alias block) and the client from before release 0.
const R1 = MODULES.map((m) => (m.id === 'pm.perform' ? ENTRY
  : m.id === 'perf.kpis' ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m));
const W0 = MODULES.filter((m) => m.subject !== 'perf').map((m) => (m.id === 'pm.perform' ? ENTRY : m));
const CLIENTS = {
  now: { load: loadNow, merge: (l, r) => mergeStates(l, r), row: syncable },
  r1: { load: (s) => { const b = mem(); save(b, s); return load(b, R1, []); }, merge: (l, r) => mergeStates(l, r, []), row: syncable },
  w0: { load: (s) => { const b = mem(); oldSave(b, s); return oldLoad(b, W0); }, merge: oldMerge, row: oldSyncable },
};
const sync = (dev, world) => {
  const c = CLIENTS[dev.kind];
  const merged = c.merge(dev.state, copy(world.cloud));
  world.cloud = copy(c.row(merged));
  dev.state = merged;
};
const device = (kind, state = BEFORE.state) => ({ kind, state: CLIENTS[kind].load(copy(state)) });

test('wave 1: the fixture has a row for every moved lesson', () => {
  assert.equal(block.module, 'perf.kpis');
  for (const o of Object.keys(block.lessons)) {
    assert.ok(BEFORE.state.courses.pm.lessons[o], `${o}: no lesson record`);
    assert.ok(Object.keys(BEFORE.state.courseReviews).some((k) => k.includes(`|${o}#`)), `${o}: no box`);
  }
});

test('wave 1: lesson records and boxes arrive, the old ones stay, nothing else moves (tests 1, 4, 6, 8, 9)', () => {
  let carried = 0, seeded = 0, unseeded = 0;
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
      for (const t of slotTargets(ALIAS_WAVES, slot)) {
        const T = `${lang}|${t.id}`, lesson = t.id.split('#')[0];
        targets.add(T);
        assert.equal(f.courses.perf.folded[`${key}>${T}`], sigOf(old));
        if (t.carry) {
          assert.deepEqual(f.courseReviews[T], pickReview(undefined, { ...old, lesson, subject: 'perf' }), T);
          assert.equal(f.courseReviews[T].box, old.box); assert.equal(f.courseReviews[T].due, old.due);
          carried++;
        } else {
          assert.deepEqual(f.courseReviews[T], { box: 1, due: block.seedDue, lesson, subject: 'perf', lastSure: false }, T);
          seeded++;
        }
      }
    }
    assert.deepEqual(Object.keys(f.courseReviews).filter((k) => !(k in s.courseReviews)).sort(), [...targets].sort());
    // a seed only where the old slot had an entry
    for (const [o, slots] of Object.entries(block.slots)) for (const [r, spec] of Object.entries(slots)) {
      for (const lang of ['nl', 'en']) if (!s.courseReviews[`${lang}|${o}#${r}`]) { assert.equal(f.courseReviews[`${lang}|${block.lessons[o]}#${spec.seed}`], undefined); unseeded++; }
    }
  }
  assert.ok(carried > 50 && seeded > 5 && unseeded > 0, `${carried} carried, ${seeded} seeded, ${unseeded} without`);
});

test('wave 1: a seed never overwrites a box already earned on the new id (test 9)', () => {
  const T = 'nl|perf.kpis.tree#r0';
  const earned = { box: 5, due: '2027-03-01', lesson: 'perf.kpis.tree', subject: 'perf', lastSure: true };
  const s = { ...copy(BEFORE.state), courseReviews: { ...copy(BEFORE.state.courseReviews), [T]: earned } };
  assert.deepEqual(F(s).courseReviews[T], earned);
});

test('wave 1: load, save, backup and both merge orders agree; a demotion survives (tests 2, 3, 5)', () => {
  const a = loadNow(copy(BEFORE.state));
  assert.deepEqual(loadNow(a), a);
  assert.deepEqual(parseBackup(JSON.stringify(BEFORE.state)).state, a);
  const T = 'nl|perf.kpis.kpicard#r0';
  const missed = { ...a, courseReviews: scheduleCourseReview(a.courseReviews, { questionId: T.slice(3), lessonId: 'perf.kpis.kpicard', subject: 'perf', lang: 'nl' }, BEFORE.today, false) };
  assert.equal(missed.courseReviews[T].box, 1);
  assert.deepEqual(loadNow(missed).courseReviews[T], missed.courseReviews[T]);
  for (const m of [mergeStates(missed, syncable(BEFORE.state)), mergeStates(loadNow(copy(BEFORE.state)), syncable(missed))]) {
    assert.ok(m.courses.perf.lessons['perf.kpis.kpicard'].passed);
  }
  assert.deepEqual(mergeStates(missed, syncable(BEFORE.state)).courseReviews[T], missed.courseReviews[T]);
  for (const seed of SEEDS) {
    const x = loadNow(variant(seed)), y = loadNow(variant(seed + 100));
    const xy = mergeStates(x, syncable(y)), yx = mergeStates(y, syncable(x));
    for (const [o, n] of Object.entries(moved)) assert.deepEqual(xy.courses.perf.lessons[n], yx.courses.perf.lessons[n], o);
    assert.deepEqual(xy.courseReviews, yx.courseReviews);
    assert.deepEqual(xy.courses.perf.folded, yx.courses.perf.folded);
  }
});

test('wave 1: what a phone on the release before, or from before release 0, does later arrives (tests 11 to 13)', () => {
  for (const kind of ['r1', 'w0']) {
    const world = { cloud: copy(syncable(BEFORE.state)) };
    const old = device(kind), now = device('now');
    sync(now, world);
    // the old phone, not yet updated, answers two moved questions and passes a moved lesson again
    for (const [id, correct] of [['pm.perform.kpicard#r0', true], ['pm.perform.tree#r2', true]]) {
      old.state = { ...old.state, courseReviews: scheduleCourseReview(old.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, '2027-03-01', correct) };
    }
    sync(old, world); sync(now, world); sync(old, world); sync(now, world);
    for (const id of ['pm.perform.kpicard#r0', 'pm.perform.tree#r2']) {
      const [t] = slotTargets(ALIAS_WAVES, id);
      assert.equal(now.state.courseReviews[`nl|${t.id}`].due, old.state.courseReviews[`nl|${id}`].due, `${kind}: ${id}`);
    }
    for (const [o, n] of Object.entries(moved)) if (BEFORE.state.courses.pm.lessons[o].passed) assert.ok(now.state.courses.perf.lessons[n].passed, `${kind}: ${n}`);
    const fresh = device('now', world.cloud);
    for (const n of Object.values(moved)) assert.deepEqual(fresh.state.courses.perf.lessons[n], now.state.courses.perf.lessons[n], `${kind}: fresh ${n}`);
  }
});

test('wave 1: going back to the release before and shipping again loses nothing (test 14)', () => {
  const world = { cloud: copy(syncable(BEFORE.state)) };
  const dev = device('now');
  sync(dev, world);
  const T = 'nl|perf.kpis.steer#r0';
  dev.state = { ...dev.state, courseReviews: scheduleCourseReview(dev.state.courseReviews, { questionId: T.slice(3), lessonId: 'perf.kpis.steer', subject: 'perf', lang: 'nl' }, '2027-03-01', true) };
  sync(dev, world);
  const held = dev.state.courseReviews[T];
  // withdrawn: the same phone runs the previous release
  const back = { kind: 'r1', state: CLIENTS.r1.load(copy(dev.state)) };
  assert.deepEqual(back.state.courseReviews[T], held, 'kept while hidden');
  assert.equal(dueCourseQuestions(back.state.courseReviews, '2027-06-01', 'perf', 'nl', R1).some((q) => q.lessonId.startsWith('perf.kpis.')), false);
  sync(back, world);
  back.state = { ...back.state, courseReviews: scheduleCourseReview(back.state.courseReviews, { questionId: 'pm.perform.kpicard#r1', lessonId: 'pm.perform.kpicard', subject: 'pm', lang: 'nl' }, '2027-04-01', true) };
  sync(back, world);
  const again = device('now', back.state);
  sync(again, world);
  assert.deepEqual(again.state.courseReviews[T], held);
  assert.equal(again.state.courseReviews['nl|perf.kpis.kpicard#r1'].due, back.state.courseReviews['nl|pm.perform.kpicard#r1'].due);
});

test('wave 1: a moved lesson is due, planned, counted and titled once, in Prestaties (tests 15, 21, 22)', () => {
  const s = loadNow(copy(BEFORE.state));
  const day = '2027-06-01';
  for (const lang of ['nl', 'en']) {
    const pm = dueCourseQuestions(s.courseReviews, day, 'pm', lang), perf = dueCourseQuestions(s.courseReviews, day, 'perf', lang);
    assert.equal(pm.some((q) => Object.hasOwn(moved, q.lessonId)), false, `${lang}: a moved question still in pm`);
    const had = Object.keys(BEFORE.state.courseReviews).filter((k) => k.startsWith(`${lang}|`) && isMoved(k)).length;
    assert.equal(perf.filter((q) => moduleOf(q.lessonId) === 'perf.kpis').length, had, `${lang}: every box of a moved lesson, once`);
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
  assert.ok(shown.some((id) => id.startsWith('perf.kpis.')), shown.join());
  assert.equal(shown.some((id) => Object.hasOwn(moved, id)), false);
  // the old medal is kept and not copied; no rank is lost
  assert.deepEqual(s.courses.pm.medals['pm.perform'], BEFORE.state.courses.pm.medals['pm.perform']);
  assert.equal(s.courses.perf.medals['perf.kpis'], undefined);
  assert.equal(newMedals(s, 'perf').some(([id]) => id === 'perf.kpis'), false);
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
