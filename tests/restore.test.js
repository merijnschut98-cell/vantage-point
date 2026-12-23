// A restored backup is untrusted: whatever is damaged in it, later syncs must not throw, with sync on and off.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState, load, parseBackup, importBackup, KEY } from '../src/core/storage.js';
import { mergeStates, restoreState } from '../src/core/sync.js';

const metrics = { words: 9, wpm: 90, fillerRate: 1, fillerCount: 0, fillers: {} };
const rich = () => ({
  ...defaultState(),
  xp: 120,
  onboarded: true,
  history: [{ ts: 1700000000000, drill: 'minute', promptId: 'topic:t01', metrics }],
  days: { '2026-12-01': 2 },
  xpDays: { '2026-12-01': 20 },
  streak: { count: 2, lastDay: '2026-12-01' },
  seen: { 'topic:t01': 1 },
  drillLevels: { ...defaultState().drillLevels, minute: 2 },
  quests: { day: '2026-12-01', items: [{ id: 'q1' }] },
  freezes: 1,
  freezeLog: ['2026-11-30'],
  milestones: ['m1'],
  bests: { wpm: { value: 90, ts: 1 }, byDrill: { minute: { fillerRate: { value: 1 } } } },
  reviews: { a: { box: 2, due: '2026-12-20', lesson: 'x' } },
  courseReviews: { 'nl|q1': { box: 2, due: '2026-12-20', lesson: 'l', subject: 'eng' } },
  events: [{ id: 'e1', type: 'client', date: '2026-12-02', text: 'Stand-up', reflection: null }],
  weekly: { week: '2026-W49', focus: 'adaptive' },
  programme: { start: '2026-12-01', baseline: { promptId: 'topic:t01' } },
  friendAsks: { abcd1234: { promptId: 'topic:t01', drill: 'minute', ts: 1 } },
  courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { l1: { read: 1 } }, sessions: [{ ts: 1, kind: 'lesson' }], prepped: ['e1'], lastMaintenance: '2026-12-01' } },
});

const backend = (state) => {
  const m = new Map([[KEY, JSON.stringify(state)]]);
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, String(v)); } };
};
// What app.importJson does.
const restore = (device, text) => {
  const b = backend(device);
  const res = importBackup(b, text, (restored) => restoreState(device, restored));
  return { res, state: load(b) };
};

function paths(v, at = [], out = []) {
  if (at.length) out.push(at);
  if (v && typeof v === 'object' && at.length < 6) for (const [k, x] of Object.entries(v)) paths(x, [...at, k], out);
  return out;
}
const put = (root, path, value) => {
  const out = structuredClone(root);
  path.slice(0, -1).reduce((o, k) => o[k], out)[path.at(-1)] = value;
  return out;
};
const TRAP = { toString: 1, valueOf: 1 };
const DAMAGE = [TRAP, [TRAP], { value: TRAP }, null, 'x', 7];

test('a damaged backup is refused or cleaned: no later sync throws, with sync on and off', () => {
  const failures = [];
  for (const syncOn of [true, false]) {
    const device = { ...rich(), settings: { ...rich().settings, syncOn, syncEmail: 'me@example.com' } };
    for (const path of paths(rich())) {
      if (path[0] === 'settings') continue; // device only: never merged, never sent
      for (const damage of DAMAGE) {
        const where = `syncOn ${syncOn}, ${path.join('.')} = ${JSON.stringify(damage)}`;
        try {
          const { res, state } = restore(device, JSON.stringify(put(rich(), path, damage)));
          if (!res.ok) { assert.equal(res.error, 'shape', where); continue; }
          // The next syncs: with a good row, with no row yet, and once more over the result.
          const once = mergeStates(state, JSON.parse(JSON.stringify(rich())));
          mergeStates(once, JSON.parse(JSON.stringify(once)));
          mergeStates(state, null);
          mergeStates(rich(), JSON.parse(JSON.stringify(state)));
        } catch (e) { failures.push(`${where}: ${e.message}`); }
      }
    }
  }
  assert.deepEqual(failures.slice(0, 12), [], `${failures.length} failures`);
});

test('a backup that cannot even be read is refused with the shape message, not thrown', () => {
  const text = JSON.stringify({ ...rich(), courseReviews: { a: { box: TRAP } } });
  assert.deepEqual(parseBackup(text), { ok: false, error: 'shape' });
});

test('a valid backup, also an old one, comes through unchanged', () => {
  const old = { history: [{ ts: 5, drill: 'minute', metrics }], xp: 30, streak: { count: 1, lastDay: '2026-07-01' }, reviews: { a: { box: 1, due: '2026-07-02' } }, somethingNewer: { kept: true } };
  for (const file of [old, rich()]) {
    const device = defaultState();
    const { res, state } = restore(device, JSON.stringify(file));
    assert.equal(res.ok, true);
    const plain = parseBackup(JSON.stringify(file)).state;
    for (const k of Object.keys(plain)) {
      if (k === 'settings' || k === 'courses') continue;
      assert.deepEqual(state[k], plain[k], k);
    }
    for (const [subject, c] of Object.entries(plain.courses)) assert.deepEqual(state.courses[subject], c, subject);
  }
});

test('with sync on a restore keeps what only this device had; settings, ui and plan come from the backup', () => {
  const device = { ...rich(), xp: 200, settings: { ...rich().settings, syncOn: true, syncEmail: 'me@example.com' }, history: [{ ts: 1700000100000, drill: 'minute', metrics }, ...rich().history] };
  const file = { ...rich(), settings: { ...rich().settings, lang: 'en' }, plan: { cue: 'coffee', hour: 9 } };
  const { state } = restore(device, JSON.stringify(file));
  assert.equal(state.xp, 200);
  assert.deepEqual(state.history.map((e) => e.ts), [1700000100000, 1700000000000]);
  assert.deepEqual([state.settings.lang, state.settings.syncOn, state.settings.syncEmail, state.plan.cue], ['en', true, 'me@example.com', 'coffee']);
});

test('with sync off a restore replaces what was there', () => {
  const device = { ...rich(), xp: 200 };
  assert.equal(restore(device, JSON.stringify(rich())).state.xp, 120);
});

test('a restore that cannot be saved changes nothing', () => {
  const b = backend(rich());
  const full = { getItem: b.getItem, setItem: (k, v) => { if (k === KEY) throw new Error('full'); b.setItem(k, v); } };
  assert.deepEqual(importBackup(full, JSON.stringify(defaultState())), { ok: false, error: 'save' });
  assert.equal(load(b).xp, 120);
});

test('a phone whose stored state is already damaged can still be restored, and syncs afterwards', () => {
  const device = { ...rich(), settings: { ...rich().settings, syncOn: true }, days: { '2026-12-01': TRAP }, freezes: TRAP, freezeLog: [TRAP, TRAP] };
  const { res, state } = restore(device, JSON.stringify(rich()));
  assert.equal(res.ok, true);
  mergeStates(state, JSON.parse(JSON.stringify(rich())));
  assert.equal(state.days['2026-12-01'], 2);
});

test('a restore keeps every event, also more than the 200 a row from another device may bring', () => {
  const events = Array.from({ length: 230 }, (_, i) => ({ id: `e${i}`, type: 'client', date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), text: 'x', reflection: null }));
  assert.equal(restore(defaultState(), JSON.stringify({ ...rich(), events })).state.events.length, 230, 'sync off');
  const device = { ...rich(), events, settings: { ...rich().settings, syncOn: true } };
  assert.ok(events.every((e) => restoredIds(restore(device, JSON.stringify(rich())).state).has(e.id)), 'sync on');
});
const restoredIds = (state) => new Set(state.events.map((e) => e.id));
