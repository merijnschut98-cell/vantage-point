import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeStates, syncable, stripUnsafeKeys } from '../src/core/sync.js';
import { defaultState } from '../src/core/storage.js';
import { startProgramme } from '../src/core/programme.js';
import { chooseFocus, weekFocus, weekOptions } from '../src/core/weekly.js';
import { questsForDay, currentQuests, applyQuests } from '../src/core/quests.js';
import { programmeWeek } from '../src/core/programme.js';
import { todayPick } from '../src/core/today.js';
import { isoWeekKey } from '../src/core/boss.js';
import { pickableModules, addEvent, reflect, setShare, cleanEvents } from '../src/core/realweek.js';
import { seededRng } from '../src/core/lesson.js';
import nl from '../src/content/prompts.nl.js';

const h = (ts, drill = 'minute') => ({ ts, drill, promptId: `topic:t${ts}`, metrics: { words: 50, fillerRate: 2 } });
const base = () => defaultState();

test('syncable never carries settings (API key) or device ui', () => {
  const s = { ...base(), settings: { ...base().settings, apiKey: 'sk-secret' }, ui: { subject: 'eng' } };
  const out = syncable(s);
  assert.equal('settings' in out, false);
  assert.equal('ui' in out, false);
  assert.ok(!JSON.stringify(out).includes('sk-secret'));
});

test('merge keeps settings and ui from the local device', () => {
  const local = { ...base(), settings: { ...base().settings, apiKey: 'k', lang: 'en' }, ui: { subject: 'pm' } };
  const remote = { ...syncable(base()), xp: 50 };
  const m = mergeStates(local, remote);
  assert.equal(m.settings.apiKey, 'k');
  assert.equal(m.settings.lang, 'en');
  assert.equal(m.ui.subject, 'pm');
});

test('history is a union by timestamp, newest first, without duplicates', () => {
  const local = { ...base(), history: [h(5), h(3), h(1)] };
  const remote = { ...base(), history: [h(4), h(3), h(2)] };
  assert.deepEqual(mergeStates(local, remote).history.map((e) => e.ts), [5, 4, 3, 2, 1]);
});

test('course lessons merge per lesson: earliest passed, latest situation and say-it; sessions union', () => {
  const local = { ...base(), courses: { eng: { lessons: { 'eng.flow.takt': { read: 10, passed: 10, situation: { pts: 1, ts: 11 } } }, sessions: [{ ts: 10, day: 'a', kind: 'lesson' }] }, pm: { lessons: {}, sessions: [] } } };
  const remote = { ...base(), courses: { eng: { lessons: { 'eng.flow.takt': { read: 5, passed: 6, sayIt: 20 }, 'eng.flow.oee': { read: 7, passed: 8 } }, sessions: [{ ts: 6, day: 'b', kind: 'lesson' }] }, pm: { lessons: { 'pm.intake.ask': { read: 1 } }, sessions: [] } } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.courses.eng.lessons['eng.flow.takt'], { read: 5, passed: 6, situation: { pts: 1, ts: 11 }, sayIt: 20 });
  assert.ok(m.courses.eng.lessons['eng.flow.oee'].passed);
  assert.ok(m.courses.pm.lessons['pm.intake.ask']);
  assert.deepEqual(m.courses.eng.sessions.map((x) => x.ts), [10, 6]);
});

test('reviews keep the entry with the later due date, per key', () => {
  const local = { ...base(), courseReviews: { 'nl|a#r0': { box: 3, due: '2026-11-10' }, 'nl|b#r0': { box: 1, due: '2026-11-03' } }, reviews: { 'nl|topic:t1': { box: 1, due: '2026-11-03' } } };
  const remote = { ...base(), courseReviews: { 'nl|a#r0': { box: 2, due: '2026-11-05' }, 'nl|c#r0': { box: 2, due: '2026-11-06' } }, reviews: { 'nl|topic:t1': { box: 2, due: '2026-11-06' } } };
  const m = mergeStates(local, remote);
  assert.equal(m.courseReviews['nl|a#r0'].box, 3);
  assert.ok(m.courseReviews['nl|b#r0'] && m.courseReviews['nl|c#r0']);
  assert.equal(m.reviews['nl|topic:t1'].box, 2);
});

test('days take the per-day maximum; xp the maximum; streak the longer run with the later day', () => {
  const local = { ...base(), days: { '2026-11-01': 2, '2026-11-02': 1 }, xp: 300, streak: { count: 4, lastDay: '2026-11-02' } };
  const remote = { ...base(), days: { '2026-11-02': 3, '2026-10-30': 1 }, xp: 280, streak: { count: 2, lastDay: '2026-11-01' } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.days, { '2026-10-30': 1, '2026-11-01': 2, '2026-11-02': 3 });
  assert.equal(m.xp, 300);
  assert.deepEqual(m.streak, { count: 4, lastDay: '2026-11-02' });
});

test('events merge by id and a reflected event wins; bests keep the better value', () => {
  const ev = (id, reflection = null) => ({ id, type: 'client', date: '2026-11-01', text: 'x', reflection });
  const local = { ...base(), events: [ev('a'), ev('b', { rating: 4 })], bests: { words: { value: 120, ts: 1 }, fillerRate: { value: 2.1, ts: 1 }, byDrill: {} } };
  const remote = { ...base(), events: [ev('a', { rating: 3 }), ev('c')], bests: { words: { value: 90, ts: 2 }, fillerRate: { value: 1.4, ts: 2 }, byDrill: {} } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.events.map((e) => e.id).sort(), ['a', 'b', 'c']);
  assert.equal(m.events.find((e) => e.id === 'a').reflection.rating, 3);
  assert.equal(m.bests.words.value, 120);
  assert.equal(m.bests.fillerRate.value, 1.4, 'fewer fillers is better');
});

test('merge is idempotent and the unions do not depend on order', () => {
  const a = { ...base(), history: [h(3), h(1)], xp: 40, days: { d1: 1 } };
  const b = { ...base(), history: [h(2)], xp: 60, days: { d2: 2 } };
  const ab = mergeStates(a, b);
  assert.deepEqual(mergeStates(ab, syncable(ab)).history, ab.history);
  assert.deepEqual(mergeStates(b, syncable(a)).history.map((e) => e.ts), ab.history.map((e) => e.ts));
  assert.deepEqual(mergeStates(b, syncable(a)).days, ab.days);
});

test('a missing or broken remote changes nothing', () => {
  const local = { ...base(), xp: 10, history: [h(1)] };
  assert.deepEqual(mergeStates(local, null), local);
  assert.deepEqual(mergeStates(local, 'garbage'), local);
});

test('a broken remote never poisons local numbers or history', () => {
  const local = { ...base(), xp: 120, freezes: 1, days: { d1: 2 }, streak: { count: 3, lastDay: '2026-11-02' }, history: [h(5)] };
  const remote = { xp: 'lots', freezes: null, days: { d1: 'x', d2: 3 }, streak: { count: 'NaN', lastDay: '2026-11-03' }, history: [{ drill: 'x' }, { ts: 9 }, h(6)] };
  const m = mergeStates(local, remote);
  assert.equal(m.xp, 120);
  assert.equal(m.freezes, 1);
  assert.deepEqual(m.days, { d1: 2, d2: 3 });
  assert.ok(Number.isFinite(m.streak.count));
  assert.deepEqual(m.history.map((e) => e.ts), [6, 5], 'entries without ts or metrics are dropped');
});

test('a reset device starts with sync off, so a wipe is never pushed to the cloud', () => {
  assert.ok(!base().settings.syncOn);
});

test('the reminder plan (cue and hour) is device-specific: it never leaves the device', () => {
  const s = { ...base(), plan: { cue: 'after coffee', hour: 8 } };
  const out = syncable(s);
  assert.equal('plan' in out, false);
  assert.ok(!JSON.stringify(out).includes('after coffee'));
  const remote = { ...syncable(base()), plan: { cue: 'other phone', hour: 21 } };
  assert.deepEqual(mergeStates(s, remote).plan, { cue: 'after coffee', hour: 8 });
  const bare = { ...base() };
  delete bare.plan;
  assert.equal('plan' in mergeStates(bare, remote), false, 'a remote plan is never adopted');
});

test('prepped events merge as a union, in either order', () => {
  const withPrep = (list) => ({ ...base(), courses: { ...base().courses, eng: { lessons: {}, sessions: [], plans: [], prepped: list } } });
  const m = mergeStates(withPrep(['a', 'b']), withPrep(['b', 'c']));
  assert.deepEqual([...m.courses.eng.prepped].sort(), ['a', 'b', 'c']);
  assert.deepEqual([...mergeStates(withPrep(['b', 'c']), withPrep(['a', 'b'])).courses.eng.prepped].sort(), ['a', 'b', 'c']);
  assert.deepEqual(mergeStates(m, m).courses.eng.prepped, m.courses.eng.prepped);
});

test('a v9 box-6 entry and a v8 box-4 entry: the later due wins, in either order', () => {
  const k = 'nl|eng.flow.takt#r0';
  const v9 = { ...base(), courseReviews: { [k]: { box: 6, due: '2027-06-05', lesson: 'eng.flow.takt', subject: 'eng', lastSure: true } } };
  const v8 = { ...base(), courseReviews: { [k]: { box: 4, due: '2026-12-03', lesson: 'eng.flow.takt', subject: 'eng' } } };
  assert.equal(mergeStates(v9, v8).courseReviews[k].box, 6);
  assert.equal(mergeStates(v8, v9).courseReviews[k].box, 6);
  const lapsedLocal = { ...base(), courseReviews: { [k]: { box: 1, due: '2027-07-01', lesson: 'eng.flow.takt', subject: 'eng' } } };
  assert.equal(mergeStates(v9, lapsedLocal).courseReviews[k].box, 1, 'a later miss on another device still wins');
});

test('his work context stays on this device: syncable strips it, and a merge keeps the local one', () => {
  const local = { ...base(), settings: { ...base().settings, context: 'I plan MV work at Enexis' } };
  const out = syncable(local);
  assert.equal(out.settings, undefined);
  assert.ok(!JSON.stringify(out).includes('Enexis'));
  const remote = { ...syncable(base()), settings: { context: 'remote context' } };
  assert.equal(mergeStates(local, remote).settings.context, 'I plan MV work at Enexis');
});

test('prepped merge: same result in either order, newest 50 kept', () => {
  const ids = (from, n) => Array.from({ length: n }, (_, i) => `e${(from + i).toString(36).padStart(8, '0')}`);
  const withPrep = (list) => ({ ...base(), courses: { ...base().courses, eng: { lessons: {}, sessions: [], plans: [], prepped: list } } });
  const a = withPrep(ids(1000, 40));
  const b = withPrep(ids(1030, 40));
  const ab = mergeStates(a, b).courses.eng.prepped;
  const ba = mergeStates(b, a).courses.eng.prepped;
  assert.deepEqual(ab, ba);
  assert.equal(ab.length, 50);
  assert.ok(ab.includes(ids(1069, 1)[0]), 'the newest is kept');
  assert.ok(!ab.includes(ids(1000, 1)[0]), 'the oldest is dropped');
});

test('a remote review box outside 1–6 is clamped on merge, not only at the next load', () => {
  const k = 'nl|eng.flow.takt#r0';
  const remote = { ...syncable(base()), courseReviews: { [k]: { box: 9, due: '2099-01-01', lesson: 'eng.flow.takt', subject: 'eng' }, 'nl|x#r0': { box: 'x', due: '2099-01-01' } } };
  const m = mergeStates(base(), remote);
  assert.equal(m.courseReviews[k].box, 6);
  assert.equal(m.courseReviews['nl|x#r0'].box, 1);
});

test('plans: a real answer on one device beats an auto-expiry on the other, even if the expiry is later', () => {
  const p = { id: 'p1', lessonId: 'eng.flow.takt', text: 'Als x, dan y', day: '2026-11-01', due: '2026-11-03' };
  const withPlans = (plans) => ({ ...base(), courses: { ...base().courses, eng: { lessons: {}, sessions: [], plans, prepped: [] } } });
  const answered = withPlans([{ ...p, asked: 0, outcome: { used: 'yes', note: 'gedaan', ts: 100 } }]);
  const expired = withPlans([{ ...p, asked: 2, outcome: { used: 'no', note: '', ts: 200, expired: true } }]);
  for (const m of [mergeStates(answered, expired), mergeStates(expired, answered)]) {
    assert.equal(m.courses.eng.plans[0].outcome.used, 'yes');
  }
});

test('plans: two devices with an open plan for the same lesson keep only the newest open one', () => {
  const mk = (id, day) => ({ id, lessonId: 'eng.flow.takt', text: `plan ${id}`, day, due: '2026-11-05', asked: 0, outcome: null });
  const withPlans = (plans) => ({ ...base(), courses: { ...base().courses, eng: { lessons: {}, sessions: [], plans, prepped: [] } } });
  for (const m of [mergeStates(withPlans([mk('a', '2026-11-01')]), withPlans([mk('b', '2026-11-02')])), mergeStates(withPlans([mk('b', '2026-11-02')]), withPlans([mk('a', '2026-11-01')]))]) {
    const open = m.courses.eng.plans.filter((x) => !x.outcome);
    assert.deepEqual(open.map((x) => x.id), ['b']);
  }
});

test('v10: v9 machining progress round-trips through mergeStates unchanged (topics add no state)', () => {
  const lessons = { 'eng.machining.cutting': { read: 100, passed: 100 }, 'eng.machining.cnc': { read: 50, passed: 50 } };
  const courseReviews = Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|eng.machining.cutting#r${i}`, { box: 4, due: '2026-12-30', lesson: 'eng.machining.cutting', subject: 'eng', lastSure: true }]));
  const b = mergeStates(base(), base()); // the merge normalises unrelated defaults (bests)
  const s = { ...b, courses: { ...b.courses, eng: { lessons, sessions: [], plans: [], prepped: [], medals: {}, checks: {}, tests: {}, seenIntros: [], seenLevels: [] } }, courseReviews }; // v16: loaded states carry medals and checks
  assert.deepEqual(mergeStates(s, s), s);
});

test('course lessons merge: the latest opened wins (v16 resume)', () => {
  const local = { ...base(), courses: { eng: { lessons: { 'eng.flow.takt': { opened: 30 } }, sessions: [] }, pm: { lessons: {}, sessions: [] } } };
  const remote = { ...base(), courses: { eng: { lessons: { 'eng.flow.takt': { opened: 40, read: 5, passed: 6 } }, sessions: [] }, pm: { lessons: {}, sessions: [] } } };
  assert.deepEqual(mergeStates(local, remote).courses.eng.lessons['eng.flow.takt'], { opened: 40, read: 5, passed: 6 });
  assert.equal(mergeStates(remote, local).courses.eng.lessons['eng.flow.takt'].opened, 40);
});

// ---- v16 flair merges ----
const withEng = (eng) => ({ ...base(), courses: { ...base().courses, eng: { ...base().courses.eng, ...eng } } });

test('xpDays take the per-day maximum', () => {
  const m = mergeStates({ ...base(), xpDays: { '2026-11-01': 20, '2026-11-02': 10 } }, { ...syncable(base()), xpDays: { '2026-11-02': 30, '2026-11-03': 5 } });
  assert.deepEqual(m.xpDays, { '2026-11-01': 20, '2026-11-02': 30, '2026-11-03': 5 });
});

test('dailyGoal: the later ts wins', () => {
  const local = { ...base(), dailyGoal: { xp: 20, ts: 5 } };
  assert.deepEqual(mergeStates(local, { ...syncable(base()), dailyGoal: { xp: 50, ts: 9 } }).dailyGoal, { xp: 50, ts: 9 });
  assert.deepEqual(mergeStates(local, { ...syncable(base()), dailyGoal: { xp: 50, ts: 1 } }).dailyGoal, { xp: 20, ts: 5 });
  assert.deepEqual(mergeStates(local, { ...syncable(base()), dailyGoal: { xp: 45, ts: 99 } }).dailyGoal, { xp: 20, ts: 5 }, 'a broken goal is ignored');
});

test('lesson perfect: the earliest defined ts wins', () => {
  const a = withEng({ lessons: { x: { passed: 1, perfect: 9 } } });
  const b = withEng({ lessons: { x: { passed: 1, perfect: 4 } } });
  assert.equal(mergeStates(a, syncable(b)).courses.eng.lessons.x.perfect, 4);
  const c = withEng({ lessons: { x: { passed: 1 } } });
  assert.equal(mergeStates(c, syncable(a)).courses.eng.lessons.x.perfect, 9);
  assert.equal(mergeStates(a, syncable(c)).courses.eng.lessons.x.perfect, 9);
});

test('checks: best max, perfect earliest, last latest', () => {
  const a = withEng({ checks: { 'eng.flow': { last: '2026-11-01', best: 8, total: 10, perfect: 50 } } });
  const b = withEng({ checks: { 'eng.flow': { last: '2026-11-03', best: 10, total: 10, perfect: 30 }, 'eng.quality': { last: '2026-11-02', best: 4, total: 10, perfect: null } } });
  const m = mergeStates(a, syncable(b)).courses.eng.checks;
  assert.deepEqual(m['eng.flow'], { last: '2026-11-03', best: 10, total: 10, perfect: 30 });
  assert.deepEqual(m['eng.quality'], { last: '2026-11-02', best: 4, total: 10, perfect: null });
  const n = mergeStates(withEng({ checks: { 'eng.flow': { last: '2026-11-05', best: 3, total: 10, perfect: null } } }), syncable(a)).courses.eng.checks['eng.flow'];
  assert.deepEqual(n, { last: '2026-11-05', best: 8, total: 10, perfect: 50 });
});

test('medals: the higher tier wins; equal tier keeps the earlier ts', () => {
  const a = withEng({ medals: { m1: { tier: 'bronze', ts: 1 }, m2: { tier: 'silver', ts: 9 } } });
  const b = withEng({ medals: { m1: { tier: 'gold', ts: 5 }, m2: { tier: 'silver', ts: 3 }, m3: { tier: 'bronze', ts: 2 } } });
  const m = mergeStates(a, syncable(b)).courses.eng.medals;
  assert.deepEqual(m, { m1: { tier: 'gold', ts: 5 }, m2: { tier: 'silver', ts: 3 }, m3: { tier: 'bronze', ts: 2 } });
  const sm = mergeStates({ ...base(), speakMedals: { basics: { tier: 'silver', ts: 4 } } }, { ...syncable(base()), speakMedals: { basics: { tier: 'bronze', ts: 1 } } }).speakMedals;
  assert.deepEqual(sm, { basics: { tier: 'silver', ts: 4 } });
});

test('titles: the higher rank wins; equal rank keeps the earlier ts', () => {
  const a = { ...base(), titles: { eng: { rank: 2, ts: 10 }, pm: { rank: 3, ts: 5 } } };
  const b = { ...syncable(base()), titles: { eng: { rank: 2, ts: 4 }, pm: { rank: 1, ts: 1 }, speak: { rank: 1, ts: 7 } } };
  assert.deepEqual(mergeStates(a, b).titles, { eng: { rank: 2, ts: 4 }, pm: { rank: 3, ts: 5 }, speak: { rank: 1, ts: 7 } });
});

test('a remote with a broken medal or title entry never poisons local flair', () => {
  const local = withEng({ medals: { m1: { tier: 'silver', ts: 2 } }, checks: { 'eng.flow': { last: '2026-11-01', best: 8, total: 10, perfect: null } } });
  local.titles = { eng: { rank: 2, ts: 3 } };
  local.xpDays = { '2026-11-01': 20 };
  const remote = { ...syncable(base()), titles: { eng: { rank: 9, ts: 1 }, pm: 'x' }, xpDays: { '2026-11-01': 'lots', '2026-11-02': 5 }, dailyGoal: 'x', speakMedals: { basics: { tier: 'diamond', ts: 1 } },
    courses: { eng: { lessons: {}, sessions: [], medals: { m1: { tier: 'platinum', ts: 0 }, m2: null }, checks: { 'eng.flow': { last: 'x', best: 'y' } } } } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.titles, { eng: { rank: 2, ts: 3 } });
  assert.deepEqual(m.courses.eng.medals, { m1: { tier: 'silver', ts: 2 } });
  assert.deepEqual(m.courses.eng.checks, local.courses.eng.checks);
  assert.deepEqual(m.xpDays, { '2026-11-01': 20, '2026-11-02': 5 });
  assert.deepEqual(m.dailyGoal, local.dailyGoal);
  assert.deepEqual(m.speakMedals, {});
});

test('flair merges are idempotent and do not depend on order', () => {
  const a = { ...withEng({ medals: { m1: { tier: 'bronze', ts: 1 } }, checks: { c: { last: '2026-11-01', best: 5, total: 10, perfect: null } }, lessons: { x: { passed: 1, perfect: 7 } } }), titles: { eng: { rank: 1, ts: 2 } }, xpDays: { d: 1 }, dailyGoal: { xp: 20, ts: 3 } };
  const b = { ...withEng({ medals: { m1: { tier: 'silver', ts: 4 } }, checks: { c: { last: '2026-11-02', best: 7, total: 10, perfect: 9 } }, lessons: { x: { passed: 2, perfect: 3 } } }), titles: { eng: { rank: 2, ts: 5 } }, xpDays: { d: 4 }, dailyGoal: { xp: 50, ts: 1 } };
  const ab = mergeStates(a, syncable(b));
  const ba = mergeStates(b, syncable(a));
  for (const k of ['titles', 'xpDays', 'dailyGoal']) assert.deepEqual(ab[k], ba[k], k);
  for (const k of ['medals', 'checks', 'lessons']) assert.deepEqual(ab.courses.eng[k], ba.courses.eng[k], k);
  const again = mergeStates(ab, syncable(ab));
  for (const k of ['titles', 'xpDays', 'dailyGoal']) assert.deepEqual(again[k], ab[k], k);
  assert.deepEqual(again.courses.eng.medals, ab.courses.eng.medals);
});

test('settings.guide never leaves the device', () => {
  const s = { ...base(), settings: { ...base().settings, guide: false, cheer: true } };
  assert.equal('settings' in syncable(s), false);
  const m = mergeStates({ ...base(), settings: { ...base().settings, guide: true } }, { ...syncable(s), settings: { guide: false } });
  assert.equal(m.settings.guide, true);
});

test('seenIntros of two devices merge as a union, in either order; a state without them still merges', () => {
  const withSeen = (list) => ({ ...base(), courses: { ...base().courses, pm: { lessons: {}, sessions: [], plans: [], prepped: [], seenIntros: list } } });
  const m = mergeStates(withSeen(['pm.plan', 'pm.run']), withSeen(['pm.intake', 'pm.run']));
  assert.deepEqual([...m.courses.pm.seenIntros].sort(), ['pm.intake', 'pm.plan', 'pm.run']);
  assert.deepEqual([...mergeStates(withSeen(['pm.intake', 'pm.run']), withSeen(['pm.plan', 'pm.run'])).courses.pm.seenIntros].sort(), ['pm.intake', 'pm.plan', 'pm.run']);
  assert.deepEqual(mergeStates(m, m).courses.pm.seenIntros, m.courses.pm.seenIntros);
  const old = { ...base(), courses: { ...base().courses, pm: { lessons: {}, sessions: [], plans: [], prepped: [] } } };
  assert.deepEqual(mergeStates(old, withSeen(['pm.plan'])).courses.pm.seenIntros, ['pm.plan']);
  assert.deepEqual(mergeStates(old, old).courses.pm.seenIntros, []);
});

test('seenIntros merge is capped at 200', () => {
  const ids = (a, b) => Array.from({ length: b - a }, (_, i) => `pm.m${a + i}`);
  const withSeen = (list) => ({ ...base(), courses: { ...base().courses, pm: { lessons: {}, sessions: [], plans: [], prepped: [], seenIntros: list } } });
  assert.equal(mergeStates(withSeen(ids(0, 150)), withSeen(ids(100, 250))).courses.pm.seenIntros.length, 200);
});

test('badges merge per id keeping the smaller ts, in either order; filmsSeen is a sorted union', () => {
  const a = { ...base(), badges: { earlyWolf: 5 }, filmsSeen: ['b', 'a'] };
  const b = { ...base(), badges: { earlyWolf: 3, summit: 9 }, filmsSeen: ['a', 'c'] };
  const m = mergeStates(a, b);
  assert.deepEqual(m.badges, { earlyWolf: 3, summit: 9 });
  assert.deepEqual(m.filmsSeen, ['a', 'b', 'c']);
  const m2 = mergeStates(b, a);
  assert.deepEqual(m2.badges, m.badges);
  assert.deepEqual(m2.filmsSeen, m.filmsSeen);
  assert.deepEqual(mergeStates(m, m).badges, m.badges);
});

test('a malformed badges or filmsSeen field from another device is dropped without throwing or unlocking anything', () => {
  const local = { ...base(), badges: { summit: 4 }, filmsSeen: ['a'] };
  for (const bad of ['x', null, 7, [], { nope: 1, summit: 'soon', ken: -1, fullMoon: NaN, earlyWolf: Infinity }]) {
    const m = mergeStates(local, { ...base(), badges: bad, filmsSeen: bad });
    assert.deepEqual(m.badges, { summit: 4 });
    assert.deepEqual(m.filmsSeen, ['a']);
  }
  assert.deepEqual(mergeStates(local, { ...base(), badges: ['summit'] }).badges, { summit: 4 });
  const m = mergeStates({ ...base(), badges: 'x', filmsSeen: 'x' }, { ...base(), filmsSeen: [1, null, 'z'] });
  assert.deepEqual(m.badges, {});
  assert.deepEqual(m.filmsSeen, ['z']);
});

test('filmsSeen merge is capped at 500', () => {
  const ids = (a, b) => Array.from({ length: b - a }, (_, i) => `f${String(a + i).padStart(4, '0')}`);
  assert.equal(mergeStates({ ...base(), filmsSeen: ids(0, 400) }, { ...base(), filmsSeen: ids(300, 700) }).filmsSeen.length, 500);
});

// Task 7 (F9): a row from another device is untrusted input.
const hostile = JSON.parse(`{
  "xp": 5, "__proto__": { "polluted": 1 },
  "days": { "__proto__": { "x": 1 }, "toString": 7, "2026-12-01": 2 },
  "reviews": { "constructor": { "due": "2999-01-01" } },
  "bests": { "__proto__": { "value": 1 } },
  "events": [
    { "id": "e1", "type": "client", "date": "2026-12-24", "text": "<img src=x onerror=alert(1)>", "future": "kept",
      "reflection": { "rating": 99, "next": "${'x'.repeat(5000)}", "skills": ["frame", "evil"] } },
    { "id": { "a": 1 }, "type": "client", "date": "2026-12-24", "text": "t" },
    { "id": "e3", "type": "heist", "date": "2026-12-24", "text": "t" }, "str", null ],
  "friendRatings": { "abc12345": { "clear": 9, "structured": 2, "confident": 3, "line": "hi", "ts": 1 },
                     "good1234": { "clear": 4, "structured": 5, "confident": 3, "line": "${'y'.repeat(999)}", "ts": 2 } },
  "friendAsks": { "BAD KEY": { "promptId": "p", "drill": "minute", "ts": 1 } },
  "seen": { "p1": "many", "p2": 3 }, "drillLevels": { "minute": 1e400, "story": 2 },
  "programme": "soon", "quests": [1, 2], "someNewField": { "a": 1 }
}`);

test('mergeStates survives a hostile row', () => {
  const m = mergeStates(defaultState(), hostile);
  assert.equal({}.polluted, undefined);
  assert.equal(Object.getPrototypeOf(m), Object.prototype);
  assert.equal(Object.getPrototypeOf(m.days), Object.prototype);
  assert.equal(Object.getPrototypeOf(m.bests), Object.prototype);
  assert.equal(Object.hasOwn(m.reviews, 'constructor'), false);
  assert.deepEqual(m.days, { toString: 7, '2026-12-01': 2 });
  assert.equal(m.events.length, 1);
  assert.equal(m.events[0].text, '<img src=x onerror=alert(1)>'); // text stays text; h() renders it as a text node
  assert.equal(m.events[0].future, 'kept');
  assert.deepEqual(m.events[0].reflection, { rating: 5, next: 'x'.repeat(160), skills: ['frame'] });
  assert.deepEqual(Object.keys(m.friendRatings), ['good1234']);
  assert.equal(m.friendRatings.good1234.line.length, 140);
  assert.deepEqual(m.friendAsks, {});
  assert.deepEqual(m.seen, { p2: 3 });
  assert.equal(m.drillLevels.story, 2);
  assert.equal(m.drillLevels.minute, 1); // the default; the remote Infinity is dropped
  assert.ok(Object.values(m.drillLevels).every(Number.isFinite));
  assert.notEqual(typeof m.programme, 'string');
  assert.equal(Array.isArray(m.quests), false);
  assert.deepEqual(m.someNewField, { a: 1 });
  assert.doesNotThrow(() => JSON.stringify(m));
  assert.doesNotThrow(() => mergeStates(m, hostile)); // a second pull of the same row
});

test('stripUnsafeKeys removes the three names at any depth and stops at 40 levels', () => {
  const v = JSON.parse('{"a":[{"__proto__":{"p":1},"constructor":2,"prototype":3,"keep":{"toString":4}}],"n":null,"s":"x","b":false,"z":0}');
  const out = stripUnsafeKeys(v);
  assert.deepEqual(out, { a: [{ keep: { toString: 4 } }], n: null, s: 'x', b: false, z: 0 });
  assert.equal(Object.hasOwn(out.a[0], '__proto__'), false);
  assert.equal(Object.getPrototypeOf(out.a[0]), Object.prototype);
  assert.notEqual(out.a, v.a, 'a copy');
  let chain = 'end';
  for (let i = 0; i < 60; i++) chain = { c: chain };
  let at = stripUnsafeKeys(chain);
  let depth = 0;
  while (at !== null && typeof at === 'object') { at = at.c; depth += 1; }
  assert.equal(at, null);
  assert.equal(depth, 40);
});

test('perKey and bests never take an inherited name for a stored one', () => {
  const m = mergeStates(
    { ...base(), seen: { valueOf: 1 }, bests: { toString: 5 } },
    { seen: { toString: 2 }, days: { toString: 3 }, bests: { valueOf: { value: 1, ts: 1 }, byDrill: {} } },
  );
  assert.deepEqual(m.seen, { valueOf: 1, toString: 2 });
  assert.equal(m.days.toString, 3);
  assert.equal(m.bests.toString, undefined); // 5 is no record, and the inherited function never stands in for it
  assert.deepEqual(m.bests.valueOf, { value: 1, ts: 1 });
});

// The test that stops a cleaner from dropping real data, which would empty the cloud copy.
function honestRow() {
  const topic = pickableModules('eng')[0].id;
  let events = addEvent([], { type: 'client', date: '2026-12-24', text: 'Kick-off with the client', topics: [topic] }, 'e1abc');
  events = setShare(reflect(events, 'e1abc', { rating: 4, next: 'n', skills: ['pause', 'frame'] }), 'e1abc', true);
  events = addEvent(events, { type: 'presentation', date: '2026-12-28', text: 'Board update' }, 'e2abc');
  const d = defaultState();
  return JSON.parse(JSON.stringify({
    ...syncable(d),
    events,
    friendAsks: { abcd1234: { promptId: 'topic:t01', drill: 'minute', ts: 1700000000000 } },
    friendRatings: { abcd1234: { clear: 4, structured: 5, confident: 3, line: 'Clear and calm', ts: 1700000000001 } },
    seen: { 'topic:t01': 3, 'topic:t02': 1 },
    drillLevels: { ...d.drillLevels, story: 3 },
    freezeLog: ['2026-12-02'],
    milestones: ['tableTopics'],
    programme: startProgramme(d, '2026-12-01', nl, 'nl', seededRng(1)).programme,
    weekly: chooseFocus(d, new Date(2026, 11, 15), 'frame').weekly,
    quests: { day: '2026-12-15', items: questsForDay('2026-12-15', false) },
    courseReviews: { 'nl|eng.flow.takt#r0': { box: 3, due: '2026-12-30', lesson: 'eng.flow.takt', subject: 'eng', lastSure: true } },
    courses: { ...d.courses, perf: { ...d.courses.perf, folded: { 'nl|eng.a.b#r0>nl|perf.a.b#r0': '2026-12-01|2' }, title: { rank: 2, ts: 5 } } },
  }));
}

test('a row from an honest device comes through whole', () => {
  const remote = honestRow();
  const m = mergeStates(defaultState(), remote);
  for (const k of ['events', 'friendAsks', 'friendRatings', 'seen', 'drillLevels', 'programme', 'weekly', 'quests', 'freezeLog', 'milestones', 'courseReviews']) assert.deepEqual(m[k], remote[k], k);
  assert.deepEqual(m.courses.perf.folded, remote.courses.perf.folded);
  assert.deepEqual(m.courses.perf.title, remote.courses.perf.title);
});

test('a review entry from another device that is no object is dropped, so no reader meets a null', () => {
  const m = mergeStates(defaultState(), { reviews: { 'nl|a': null, 'nl|b': 'x', 'nl|c': { box: 1, due: { toString: 1, valueOf: 1 } }, 'nl|d': { box: 1, due: '2026-12-01' } } });
  assert.deepEqual(m.reviews, { 'nl|c': { box: 1, due: null }, 'nl|d': { box: 1, due: '2026-12-01' } });
});

// The home screen's readers, on a merged state.
const TODAY = '2026-12-22';
const NOW = new Date(2026, 11, 22, 12);
function readHome(m) {
  const items = currentQuests(m, TODAY);
  assert.ok(Array.isArray(items) && items.every((q) => typeof q.id === 'string'));
  applyQuests(m, { metrics: { words: 30, fillerRate: 1, fillerCount: 0 }, prompt: { drill: 'minute', extra: {} }, lang: 'nl', transcript: 't', ts: NOW.getTime() }, TODAY);
  const week = programmeWeek(m, TODAY);
  assert.ok(week === null || [1, 2, 3, 4].includes(week), `programme week ${week}`);
  todayPick(m, TODAY, nl, 'nl', NOW.getTime());
  weekFocus(m, NOW);
  weekOptions(m, NOW);
}
const thisWeek = isoWeekKey(NOW);
const baseline = { drill: 'minute', promptId: 'topic:t01', lang: 'nl' };

for (const [name, row] of [
  ['quests without items', { quests: { day: TODAY } }],
  ['quests with a null item', { quests: { day: TODAY, items: [null] } }],
  ['quests with items that are no list', { quests: { day: TODAY, items: 'abc' } }],
  ['quests with an item without an id', { quests: { day: TODAY, items: [{ done: true }] } }],
  ['quests with a day that is no date', { quests: { day: 'zzz', items: [] } }],
  ['a programme that starts on a number', { programme: { start: 5, baseline } }],
  ['a programme that starts on a list', { programme: { start: ['2026-12-01'], baseline } }],
  ['a programme that starts on no date', { programme: { start: 'zzz', baseline } }],
  ['a programme without a baseline', { programme: { start: TODAY } }],
  ['an unknown week focus', { weekly: { week: thisWeek, focus: 'bogus' } }],
  ['a week focus that is a number', { weekly: { week: thisWeek, focus: 5 } }],
  ['a week focus that is an object', { weekly: { week: thisWeek, focus: {} } }],
  ['a week that is a number', { weekly: { week: 9999, focus: 'frame' } }],
]) {
  test(`the home screen still reads after a row with ${name}`, () => {
    readHome(mergeStates(defaultState(), JSON.parse(JSON.stringify(row))));
  });
}

test('a bad programme, quests or week never replaces a good one on this device', () => {
  const mine = mergeStates(defaultState(), honestRow());
  const m = mergeStates(mine, { programme: { start: 'zzz', baseline }, quests: { day: 'zzz', items: [] }, weekly: { week: 9999, focus: 'frame' } });
  for (const k of ['programme', 'quests', 'weekly']) assert.deepEqual(m[k], mine[k], k);
});

test('an unknown week focus keeps the week, so he is not asked again', () => {
  const m = mergeStates(defaultState(), { weekly: { week: thisWeek, focus: 'a-newer-drill' } });
  assert.deepEqual(m.weekly, { week: thisWeek, focus: null });
  for (const focus of ['adaptive', 'frame', null]) assert.deepEqual(mergeStates(defaultState(), { weekly: { week: thisWeek, focus } }).weekly, { week: thisWeek, focus });
});

// Every place in a full row is replaced in turn by a value of the wrong type. {"toString":1,"valueOf":1} is
// plain JSON that throws on any coercion to a string or a number.
test('no single bad value anywhere in a row makes the merge throw or empties the rest', () => {
  const full = honestRow();
  full.history = [h(5)];
  full.days = { '2026-12-01': 1 };
  full.streak = { count: 1, lastDay: '2026-12-01' };
  full.bests = { words: { value: 90, ts: 1 }, fillerRate: { value: 1.4, ts: 1 }, byDrill: { minute: { words: { value: 90, ts: 1 }, fillerRate: { value: 1, ts: 1 } } } };
  full.reviews = { 'nl|topic:t1': { box: 1, due: '2026-12-03', drill: 'minute', lang: 'nl' } };
  full.dailyGoal = { xp: 30, ts: 1 };
  full.courses.eng = { ...full.courses.eng, lessons: { 'eng.flow.takt': { read: 1, passed: 2, situation: { pts: 1, ts: 1 } } }, sessions: [{ ts: 1, kind: 'lesson', day: 'a' }], dueSkip: '2026-12-01', lastMaintenance: '2026-12-01' };
  const paths = [];
  const walk = (v, path) => {
    if (path.length) paths.push(path);
    if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], [...path, k]);
  };
  walk(full, []);
  const local = mergeStates(defaultState(), full);
  const bads = [{ toString: 1, valueOf: 1 }, [{ toString: 1, valueOf: 1 }], null, 'x'];
  for (const path of paths) {
    for (const bad of bads) {
      const row = JSON.parse(JSON.stringify(full));
      let at = row;
      for (const k of path.slice(0, -1)) at = at[k];
      at[path.at(-1)] = bad;
      const where = `${path.join('.')} = ${JSON.stringify(bad)}`;
      for (const mine of [local, defaultState()]) {
        let m;
        assert.doesNotThrow(() => { m = mergeStates(mine, row); }, where);
        assert.doesNotThrow(() => mergeStates(m, row), where);
        assert.doesNotThrow(() => readHome(m), where);
      }
      if (path[0] !== 'xp') assert.equal(mergeStates(defaultState(), row).xp, full.xp, where);
    }
  }
});

test('a look back put right later wins over its first tap, on both devices and in either order', () => {
  const base = { ...defaultState(), events: [{ id: 'a', type: 'client', date: '2026-11-01', text: 'x', reflection: null }] };
  const at = (v, ts) => ({ ...base, events: reflect(base.events, 'a', v, ts) });
  const first = at({ rating: 1, next: '', skills: [] }, 1000);
  const then = at({ rating: 4, next: 'eerst vragen', skills: ['pause'] }, 2000);
  for (const m of [mergeStates(first, then), mergeStates(then, first)]) assert.deepEqual(m.events, then.events);
  // from an app that stores no moment yet: the one with a moment is the later one
  const old = at({ rating: 2, next: 'oud', skills: [] });
  assert.ok(!('ts' in old.events[0].reflection));
  for (const m of [mergeStates(old, then), mergeStates(then, old)]) assert.deepEqual(m.events, then.events);
  for (const bad of ['x', -1, 1e300]) assert.ok(!('ts' in cleanEvents([{ ...then.events[0], reflection: { ...then.events[0].reflection, ts: bad } }])[0].reflection));
});
