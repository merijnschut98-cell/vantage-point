// The Performance waves, with made-up learners: the release before a wave against the release of that wave, for every
// wave that shipped. A learner with nothing done, one with everything done, one who used "Dit ken ik al", and an old
// phone that syncs with a new one. A new wave adds one row to ROWS and changes nothing else here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, save, defaultState } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { ALIAS_WAVES, slotTargets } from '../src/content/courses/aliases.js';
import { MODULES } from '../src/content/courses/index.js';
import { scheduleCourseReview } from '../src/core/coursereview.js';
import { applyLesson } from '../src/core/course.js';
import { applyCheck, undoCheck, canUndo, checkOpen, xpGiven } from '../src/core/levelcheck.js';
import { isDone, isKnown } from '../src/core/known.js';
import { load as oldLoad, save as oldSave } from './fixtures/perf-w0-client/storage.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/perf-w0-client/sync.js';
import { mem } from './fixtures/perf-gen.js';
import { ENTRY, pmPerformAt } from './fixtures/pm-perform-at.js';

// Written by hand, not read from the table, so a wrong table fails here. to: where the lessons of the wave go;
// left: how many lessons the old module keeps; seeds: the rewritten questions per language that start again.
const ROWS = {
  1: { module: 'perf.kpis', to: ['steer', 'tree', 'kpicard', 'strategymap'], left: 12, seeds: 2 },
  2: { module: 'perf.goals', to: ['smart', 'targets', 'hoshin', 'deming'], left: 8, seeds: 0 },
  3: { module: 'perf.variation', to: ['signals'], left: 7, seeds: 0 },
  4: { module: 'perf.dashboards', to: ['board'], left: 6, seeds: 0 },
  5: { module: 'perf.rhythm', to: ['cadence', 'monthly'], left: 4, seeds: 0 },
  6: { module: 'perf.behaviour', to: ['gaming', 'campbell'], left: 2, seeds: 0 },
  7: { module: 'perf.conversation', to: ['dialogue', 'coach'], left: 0, seeds: 0 },
};

const copy = (o) => JSON.parse(JSON.stringify(o));
const DAY_MS = 24 * 3600e3;
const dayOf = (ts) => new Date(ts).toISOString().slice(0, 10);
const WAVES = ALIAS_WAVES.filter((b) => typeof b.wave === 'number');
const LAST = WAVES.at(-1).wave;
const REST = MODULES.filter((m) => m.id !== 'pm.perform');

// The release before wave n: its module and the later ones still to come, pm.perform as it was, the table up to n.
const modulesBefore = (n) => {
  const later = WAVES.filter((b) => b.wave >= n).map((b) => b.module);
  const perform = pmPerformAt(new Set(WAVES.filter((b) => b.wave < n).map((b) => b.wave)));
  return [...(perform ? [perform] : []), ...REST.map((m) => (later.includes(m.id) ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m))];
};
const before = (n) => {
  const modules = modulesBefore(n), table = ALIAS_WAVES.filter((b) => b.wave < n);
  return { modules, load: (s) => { const b = mem(); save(b, copy(s)); return load(b, modules, table); }, merge: (l, r) => mergeStates(l, r, table), row: syncable };
};
// The release of wave n. For the newest wave that is the app as it is, with nothing put in.
const NOW = { modules: MODULES, load: (s) => { const b = mem(); save(b, copy(s)); return load(b); }, merge: (l, r) => mergeStates(l, r), row: syncable };
const release = (n) => (n === LAST ? NOW : before(n + 1));
// The client from before release 0, which does not know Performance at all.
const W0 = { load: (s) => { const b = mem(); oldSave(b, copy(s)); return oldLoad(b, [ENTRY, ...REST.filter((m) => m.subject !== 'perf')]); }, merge: oldMerge, row: oldSyncable };

const phone = (client, state) => ({ client, state: client.load(state) });
const sync = (p, world) => { p.state = p.client.merge(p.state, copy(world.cloud)); world.cloud = copy(p.client.row(p.state)); };
const inBothOrders = (old, now, world, oldFirst) => { for (const p of oldFirst ? [old, now, old, now] : [now, old, now, old, now]) sync(p, world); };
const lessonsOf = (state, subject = 'perf') => state.courses[subject].lessons;
const pass = (s, subject, id, now) => applyLesson(s, { subject, lessonId: id, firstTry: { [`${id}#r0`]: true, [`${id}#r1`]: true, [`${id}#r2`]: true, [`${id}#r3`]: true }, lang: 'nl' }, dayOf(now), now);

// Every lesson of the old module done, one a day, all right first time, with a gold medal, a module check and tests.
const START = Date.UTC(2026, 10, 1, 10);
const everything = () => {
  const first = before(1);
  let s = first.load(defaultState());
  ENTRY.lessons.forEach((id, i) => { s = pass(s, 'pm', id, START + i * DAY_MS).state; });
  const result = { best: 90, last: 90, attempts: 1, lastDay: '2026-12-20', byTopic: { indicators: { correct: 3, total: 3 } }, items: ['pm.perform.kpis#b2'] };
  const pm = { ...s.courses.pm, medals: { 'pm.perform': { tier: 'gold', ts: START } }, checks: { 'pm.perform': { last: '2026-12-20', best: 8, total: 8, perfect: START } }, tests: { 'pm.perform/level/1': result, 'pm.perform/topic/indicators': result } };
  return first.load({ ...s, courses: { ...s.courses, pm } });
};
// The checks of all four levels of the old module passed, and no lesson done.
const knewItAll = () => {
  let s = before(1).load(defaultState());
  for (const level of [1, 2, 3, 4]) {
    const now = Date.UTC(2026, 11, 19 + level, 10);
    const questions = ENTRY.topics.flatMap((t) => [0, 1].map((r) => ({ id: `${t.levels[level - 1]}#r${r}`, topic: t.id, lessonId: t.levels[level - 1] })));
    const r = applyCheck(s, { subject: 'pm', meta: ENTRY, level, questions, results: Object.fromEntries(questions.map((q) => [q.id, true])), lang: 'nl' }, dayOf(now), now);
    assert.ok(r.passed && r.xp > 0, `level ${level}`);
    s = r.state;
  }
  return s;
};

test('every wave that shipped has its row, and the table says the same', () => {
  assert.deepEqual(Object.keys(ROWS).map(Number), WAVES.map((b) => b.wave), 'a new wave adds its row to ROWS');
  for (const b of WAVES) {
    const row = ROWS[b.wave];
    assert.equal(b.module, row.module);
    assert.deepEqual(Object.values(b.lessons), row.to.map((x) => `${row.module}.${x}`));
    assert.equal(Object.values(b.slots || {}).flatMap((x) => Object.values(x)).filter((x) => x.seed).length, row.seeds);
    assert.equal((release(b.wave).modules.find((m) => m.id === 'pm.perform') || { lessons: [] }).lessons.length, row.left);
  }
});

for (const b of WAVES.filter((x) => ROWS[x.wave])) {
  const n = b.wave, row = ROWS[n], was = before(n), is = release(n);
  const meta = is.modules.find((m) => m.id === row.module);
  const to = row.to.map((x) => `${row.module}.${x}`);
  const fresh = meta.lessons.find((id) => !to.includes(id));
  const levelOf = (id) => 1 + Math.max(...meta.topics.map((t) => t.levels.indexOf(id)));

  test(`wave ${n}, learner with nothing done: nothing appears`, () => {
    const s = was.load(defaultState());
    assert.deepEqual(is.load(s), s);
  });

  test(`wave ${n}, learner with everything done: XP, streak, medal and tests stay, no lesson counts twice, the cards keep their days`, () => {
    const s0 = was.load(everything()), s = is.load(s0);
    for (const k of ['xp', 'xpDays', 'days', 'streak', 'badges', 'history', 'titles', 'speakMedals', 'events']) assert.deepEqual(s[k], s0[k], k);
    assert.deepEqual(s.courses.pm, s0.courses.pm);
    for (const k of ['medals', 'tests', 'checks']) assert.deepEqual(s.courses.perf[k], {}, `${k}: nothing is copied`);
    // finished lessons in what the learner can open: as many as before
    const finished = (state, modules) => modules.flatMap((m) => m.lessons.filter((id) => isDone(lessonsOf(state, m.subject)[id]))).length;
    assert.deepEqual([finished(s0, was.modules), finished(s, is.modules)], [16, 16]);
    assert.deepEqual(meta.lessons.filter((id) => isDone(lessonsOf(s)[id])).sort(), [...to].sort());
    // the same cards on the same days; only the rewritten questions start again, on the day of the release
    const perDay = (reviews, start) => { const out = {}; for (const [k, r] of Object.entries(reviews)) if (start.some((x) => k.startsWith(`nl|${x}#`))) out[r.due] = (out[r.due] || 0) + 1; return out; };
    const want = perDay(s0.courseReviews, Object.keys(b.lessons));
    for (const [o, x] of Object.entries(b.slots || {})) for (const r of Object.keys(x)) {
      const { due } = s0.courseReviews[`nl|${o}#${r}`];
      if (!--want[due]) delete want[due];
      want[b.seedDue] = (want[b.seedDue] || 0) + 1;
    }
    assert.deepEqual(perDay(s.courseReviews, to), want);
    assert.equal(Object.values(want).reduce((x, y) => x + y, 0), 4 * to.length);
    assert.equal(want[b.seedDue] || 0, row.seeds);
    // a moved lesson done again gives no XP, a new one does
    const later = Date.UTC(2027, 1, 1, 10);
    for (const id of to) assert.equal(pass(s, 'perf', id, later).xp, 0, id);
    assert.ok(pass(s, 'perf', fresh, later).xp > 0);
  });

  test(`wave ${n}, "Dit ken ik al" used on the old module: known moves along, its XP comes once, an undo holds on both phones`, () => {
    const s0 = was.load(knewItAll());
    const levels = to.map(levelOf), top = Math.max(...levels);
    for (const oldFirst of [true, false]) {
      const world = { cloud: copy(syncable(s0)) };
      const old = phone(was, s0), now = phone(is, s0);
      inBothOrders(old, now, world, oldFirst);
      for (const id of to) assert.ok(isKnown(lessonsOf(now.state)[id]) && !lessonsOf(now.state)[id].passed, `${id}: known, not passed`);
      assert.equal(now.state.xp, s0.xp);
      for (const level of new Set(levels)) assert.equal(xpGiven(now.state, meta, level), true, `level ${level}: its XP is not given again`);
      assert.equal(checkOpen(now.state, meta, 1), meta.topics.some((t) => !to.includes(t.levels[0])), 'the check stays open for the lessons that are new');
      assert.ok(canUndo(now.state, meta, top));
      now.state = undoCheck(now.state, meta, top, Date.UTC(2027, 1, 1, 10));
      inBothOrders(old, now, world, oldFirst);
      const updated = is.load(old.state); // the old phone gets the new release
      for (const s of [now.state, updated]) {
        assert.deepEqual(to.map((id) => isDone(lessonsOf(s)[id])), levels.map((l) => l !== top), `old phone ${oldFirst ? 'first' : 'second'}`);
        assert.equal(s.xp, s0.xp);
      }
    }
  });

  test(`wave ${n}: an old and a new phone that both worked end up the same, whichever syncs first`, () => {
    const s0 = was.load(everything()), day = Date.UTC(2027, 1, 1, 9);
    const missed = Object.keys(b.lessons).map((o) => `${o}#r1`);
    for (const [name, client] of [['before release 0', W0], ...WAVES.filter((x) => x.wave <= n).map((x) => [`before wave ${x.wave}`, before(x.wave)])]) {
      const ends = [true, false].map((oldFirst) => {
        const world = { cloud: copy(syncable(s0)) };
        const old = phone(client, s0), now = phone(is, s0);
        for (const id of missed) old.state = { ...old.state, courseReviews: scheduleCourseReview(old.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, dayOf(day), false) };
        const did = pass(now.state, 'perf', fresh, day);
        now.state = did.state;
        inBothOrders(old, now, world, oldFirst);
        assert.equal(now.state.xp, s0.xp + did.xp, name);
        assert.ok(lessonsOf(now.state)[fresh].passed, name);
        for (const id of missed) assert.equal(now.state.courseReviews[`nl|${slotTargets(ALIAS_WAVES, id)[0].id}`].box, 1, `${name}: the miss on ${id} arrives`);
        const updated = is.load(old.state);
        assert.deepEqual(updated.courseReviews, now.state.courseReviews, name);
        assert.deepEqual(lessonsOf(updated), lessonsOf(now.state), name);
        return copy([now.state.xp, now.state.courseReviews, now.state.courses]);
      });
      assert.deepEqual(ends[0], ends[1], name);
    }
  });
}
