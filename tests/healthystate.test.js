// The cleaning of stored state (storage.js, sync.js) is there for damage. A healthy state goes through a load, a
// restore and a merge without losing or changing anything. The learners practise with the app's own rules
// (fixtures/learner.js): around midnight, on the nights the clock changes, on two devices with other clocks and zones.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { learner } from './fixtures/learner.js';
import { load, defaultState, importBackup, parseBackup, KEY } from '../src/core/storage.js';
import { mergeStates, restoreState, syncable } from '../src/core/sync.js';

const HOUR = 3600000;
const DAY = 24 * HOUR;
const zone = process.env.TZ;
after(() => { if (zone === undefined) delete process.env.TZ; else process.env.TZ = zone; });

const plain = (v) => JSON.parse(JSON.stringify(v));
const from = (state) => load({ getItem: () => JSON.stringify(state), setItem() {} });
// The same content, whatever the order of keys and lists.
const canon = (v) => (Array.isArray(v) ? v.map(canon).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1))
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
const content = (s) => canon(plain(syncable(s)));

// The night of 24 to 25 October 2026 and of 27 to 28 March 2027 (the clock changes in the Netherlands), New Year.
const NIGHTS = [Date.UTC(2026, 9, 24, 21, 55), Date.UTC(2027, 2, 27, 22, 55), Date.UTC(2026, 11, 31, 22, 55)];
const cases = NIGHTS.map((night, i) => {
  process.env.TZ = 'Europe/Amsterdam';
  const l = learner({ seed: i + 1 });
  for (let d = 30; d > 0; d -= 1) l.day(night - d * DAY);
  l.finishModule(night - 2 * HOUR);
  for (const min of [0, 4, 6, 65, 125, 185, 245]) l.do(min % 2 ? 'round' : 'lesson', night + min * 60000);
  const start = plain(l.state);
  const phone = learner({ seed: 100 + i, from: plain(start) });
  for (let d = 1; d < 6; d += 1) phone.day(night + d * DAY);
  process.env.TZ = ['America/New_York', 'Pacific/Kiritimati', 'Pacific/Pago_Pago'][i];
  const laptop = learner({ seed: 200 + i, from: plain(start) });
  for (let d = 1; d < 6; d += 1) laptop.day(night + d * DAY + [2 * HOUR, -DAY, 13][i] + 7);
  process.env.TZ = 'Europe/Amsterdam';
  return { start, phone: plain(phone.state), laptop: plain(laptop.state) };
});

test('a load gives back what was stored, also the second time', () => {
  for (const c of cases) for (const [who, s] of Object.entries(c)) {
    const got = plain(from(s));
    assert.deepEqual(got, s, who);
    assert.deepEqual(plain(from(got)), s, who);
  }
});

test('the learners did all of it: a guard on the test itself', () => {
  const all = JSON.stringify(cases);
  for (const word of ['"known":', '"unknown":', '"parts":', '"again":', '"plays":', '"levelChecks":', '"tests":{"', '"voiceLog":[{', '"spoken":', '"unclear":{"', '"outcome":', '"reflection":{', '"badges":{"', '"tier":', '"coach":{', '"friendRatings":{"']) assert.ok(all.includes(word), word);
  assert.ok(cases.every((c) => c.start.streak.count >= 30 && c.start.history.length >= 10));
});

test('a restored backup is the state it was made of', () => {
  for (const c of cases) for (const s of Object.values(c)) {
    const store = new Map();
    const backend = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
    const res = importBackup(backend, JSON.stringify(s), (backup) => restoreState(defaultState(), backup));
    assert.equal(res.ok, true);
    assert.equal(res.summary.rounds, s.history.length);
    assert.deepEqual(content(load(backend)), content({ ...s, badges: s.badges || {}, filmsSeen: s.filmsSeen || [] }));
    assert.equal(parseBackup(store.get(KEY)).ok, true);
  }
});

test('two devices: the same in either order and when repeated, and nothing done on either is lost', () => {
  for (const { start, phone, laptop } of cases) {
    const one = from(mergeStates(from(phone), syncable(laptop)));
    const other = from(mergeStates(from(laptop), syncable(phone)));
    // Of the same day or week the own quests and the own focus stay: the one difference there may be.
    const { quests: q1, weekly: w1, ...a } = content(one);
    const { quests: q2, weekly: w2, ...b } = content(other);
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) assert.deepEqual(a[k], b[k], k);
    assert.deepEqual(content(mergeStates(one, syncable(plain(laptop)))), content(one));
    assert.deepEqual(content(mergeStates(one, syncable(plain(one)))), content(one));
    for (const s of [start, phone, laptop]) {
      const has = (list, of) => { const ids = new Set(list.map(of)); return (x) => ids.has(of(x)); };
      assert.ok(s.history.every(has(one.history, (e) => e.ts)), 'rounds');
      assert.ok(s.voiceLog.every(has(one.voiceLog, (e) => `${e.ts}|${e.partId}`)), 'takes');
      assert.ok(s.events.every(has(one.events, (e) => e.id)), 'events');
      assert.ok(one.xp >= s.xp && one.streak.lastDay >= s.streak.lastDay && one.freezes >= s.freezes, 'numbers');
      for (const [d, n] of Object.entries(s.days)) assert.ok(one.days[d] >= n, d);
      for (const k of ['badges', 'speakMedals', 'titles', 'unclear', 'friendRatings', 'reviews', 'courseReviews']) for (const id of Object.keys(s[k] || {})) assert.ok(id in one[k], `${k} ${id}`);
      for (const [subject, c] of Object.entries(s.courses)) {
        const m = one.courses[subject];
        for (const [id, rec] of Object.entries(c.lessons)) {
          for (const k of Object.keys(rec)) assert.ok(k in m.lessons[id], `${id} ${k}`);
          for (const k of ['known', 'unknown', 'opened']) if (rec[k]) assert.ok(m.lessons[id][k] >= rec[k], `${id} ${k}`);
          for (const p of Object.keys(rec.parts || {})) assert.ok(p in m.lessons[id].parts, `${id} ${p}`);
        }
        for (const k of ['medals', 'tests', 'levelChecks', 'cases', 'spoken']) for (const id of Object.keys(c[k] || {})) assert.ok(id in m[k], `${subject} ${k} ${id}`);
        assert.ok(c.sessions.every(has(m.sessions, (x) => `${x.ts}|${x.kind}`)), `${subject} sessions`);
        assert.ok(c.plans.filter((p) => p.outcome).every(has(m.plans, (p) => p.id)), `${subject} plans`);
      }
    }
  }
});
