import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSyncer, resendWait, pendingCode } from '../src/core/syncer.js';
import { defaultState } from '../src/core/storage.js';

function rig({ remote = null, pullOk = true, pushOk = true, pull, push, onAccount, onAuthLost } = {}) {
  let state = { ...defaultState(), xp: 10, history: [{ ts: 1, drill: 'minute', metrics: { words: 9, fillerRate: 1 } }] };
  const pushed = [];
  const timers = [];
  const cloud = {
    pull: async () => (pull || (pullOk ? { ok: true, state: remote } : { ok: false, error: 'network' })),
    push: async (s) => { if (push) return push; if (!pushOk) return { ok: false, error: 'network' }; pushed.push(s); return { ok: true }; },
  };
  const syncer = createSyncer({
    cloud,
    getState: () => state,
    setState: (s) => { state = s; },
    now: () => 1000,
    schedule: (fn, ms) => { timers.push({ fn, ms }); return timers.length; },
    cancel: (id) => { if (timers[id - 1]) timers[id - 1].fn = null; },
    ...(onAccount ? { onAccount } : {}),
    ...(onAuthLost ? { onAuthLost } : {}),
  });
  return { syncer, get state() { return state; }, pushed, timers };
}

test('syncNow pulls, merges into local without losing anything, then pushes the merged state', async () => {
  const remote = { ...defaultState(), xp: 50, history: [{ ts: 2, drill: 'prep', metrics: { words: 9, fillerRate: 1 } }] };
  const r = rig({ remote });
  const res = await r.syncer.syncNow();
  assert.equal(res.ok, true);
  assert.equal(r.state.xp, 50);
  assert.deepEqual(r.state.history.map((e) => e.ts), [2, 1]);
  assert.equal(r.pushed.length, 1);
  assert.deepEqual(r.pushed[0].history.map((e) => e.ts), [2, 1]);
  assert.equal(r.syncer.status().lastSync, 1000);
});

test('first sync with an empty cloud just uploads the local progress', async () => {
  const r = rig({ remote: null });
  await r.syncer.syncNow();
  assert.equal(r.pushed.length, 1);
  assert.equal(r.state.xp, 10);
});

test('a failed pull changes nothing locally and reports the error', async () => {
  const r = rig({ pullOk: false });
  const before = r.state;
  const res = await r.syncer.syncNow();
  assert.equal(res.ok, false);
  assert.equal(r.state, before);
  assert.equal(r.pushed.length, 0);
  assert.equal(r.syncer.status().error, 'network');
});

test('changes are pushed once, 3 s after the last change (debounced)', async () => {
  const r = rig();
  r.syncer.changed();
  r.syncer.changed();
  const live = r.timers.filter((x) => x.fn);
  assert.equal(live.length, 1);
  assert.equal(live[0].ms, 3000);
  await live[0].fn();
  assert.equal(r.pushed.length, 1);
});

test('two syncs at once never run in parallel', async () => {
  const r = rig({ remote: { ...defaultState(), xp: 5 } });
  await Promise.all([r.syncer.syncNow(), r.syncer.syncNow()]);
  assert.equal(r.pushed.length, 1);
});

test('a change pulls and merges before it pushes, so a stale device never rolls the cloud back', async () => {
  const remote = { ...defaultState(), xp: 900, history: [{ ts: 7, drill: 'prep', metrics: { words: 9, fillerRate: 1 } }] };
  const r = rig({ remote });
  r.syncer.changed();
  await r.timers.filter((x) => x.fn)[0].fn();
  assert.equal(r.pushed.length, 1);
  assert.ok(r.pushed[0].history.some((e) => e.ts === 7), 'the other device’s round is kept');
  assert.equal(r.pushed[0].xp, 900);
});

test('a lost session is reported once through onAuthLost', async () => {
  let lost = 0;
  const syncer = createSyncer({ cloud: { pull: async () => ({ ok: false, error: 'auth' }), push: async () => ({ ok: false, error: 'auth' }) }, getState: () => defaultState(), setState: () => {}, onAuthLost: () => { lost += 1; } });
  await syncer.syncNow();
  assert.equal(lost, 1);
});

test('syncNow reports whether the merge changed anything here, so home redraws only then', async () => {
  const changed = rig({ remote: { ...defaultState(), xp: 500 } });
  assert.equal((await changed.syncer.syncNow()).changed, true);
  const same = rig({ remote: null });
  assert.equal((await same.syncer.syncNow()).changed, false);
});

test('a new code can be asked for after a minute', () => {
  assert.equal(resendWait(1000, 1000), 60);
  assert.equal(resendWait(1000, 1000 + 59001), 1);
  assert.equal(resendWait(1000, 1000 + 60000), 0);
  assert.equal(resendWait(1000, 999999999), 0);
  assert.equal(resendWait(undefined, 1000), 0);
});

test('a code that was asked for is remembered for an hour, on this device only', () => {
  const p = { email: 'me@example.com', sentAt: 1000 };
  assert.deepEqual(pendingCode({ syncPending: p }, 1000 + 3600000), p);
  assert.equal(pendingCode({ syncPending: p }, 1000 + 3600001), null);
  assert.equal(pendingCode({ syncPending: p }, 999), null);                    // a clock set back
  assert.equal(pendingCode({ syncPending: { email: 5, sentAt: 1000 } }, 2000), null);
  assert.equal(pendingCode({ syncPending: { email: 'x'.repeat(255), sentAt: 1000 } }, 2000), null);
  assert.equal(pendingCode({}, 2000), null);
  assert.equal(pendingCode(undefined, 2000), null);
});

test('a pull refused for the wrong account tells the app once and changes nothing', async () => {
  const seen = { account: [], authLost: 0 };
  const r = rig({ pull: { ok: false, error: 'account', email: 'other@example.com' }, onAccount: (e) => seen.account.push(e), onAuthLost: () => { seen.authLost += 1; } });
  const before = JSON.stringify(r.state);
  const res = await r.syncer.syncNow();
  assert.equal(res.error, 'account');
  assert.deepEqual(seen.account, ['other@example.com']);
  assert.equal(seen.authLost, 0);
  assert.equal(JSON.stringify(r.state), before);
  assert.equal(r.pushed.length, 0);
  assert.equal(r.syncer.status().error, 'account');
});

test('a push refused for the wrong account tells the app once too', async () => {
  const seen = { account: [], authLost: 0 };
  const r = rig({ push: { ok: false, error: 'account', email: 'other@example.com' }, onAccount: (e) => seen.account.push(e), onAuthLost: () => { seen.authLost += 1; } });
  const res = await r.syncer.syncNow();
  assert.equal(res.ok, false);
  assert.equal(res.error, 'account');
  assert.deepEqual(seen.account, ['other@example.com']);
  assert.equal(seen.authLost, 0);
  assert.equal(r.syncer.status().error, 'account');
  assert.equal(r.syncer.status().lastSync, null);
});

// Restoring a backup: an older state may only reach the cloud through a merge.
const round = (ts) => ({ ts, drill: 'minute', metrics: { words: 9, fillerRate: 1 } });
function service() {
  const s = { row: null, fail: false, gate: null, state: { ...defaultState(), xp: 130, history: [round(2), round(1)] } };
  const older = () => { s.state = { ...defaultState(), xp: 120, history: [round(1)] }; };
  const cloud = {
    pull: async () => { if (s.gate) await s.gate; return s.fail ? { ok: false, error: 'network' } : { ok: true, state: s.row }; },
    push: async (state) => { s.row = state; return { ok: true }; },
  };
  const syncer = createSyncer({ cloud, getState: () => s.state, setState: (x) => { s.state = x; }, schedule: () => 1, cancel: () => {} });
  return { s, syncer, older, rounds: () => s.row.history.map((e) => e.ts) };
}

test('leaving the app pushes only after a pull, merge and push have worked', async () => {
  const { s, syncer } = service();
  await syncer.leaving();
  assert.equal(s.row, null, 'not before the first sync');
  await syncer.syncNow();
  s.state = { ...s.state, xp: 140 };
  await syncer.leaving();
  assert.equal(s.row.xp, 140);
  s.fail = true;
  await syncer.syncNow();
  s.state = { ...s.state, xp: 150 };
  await syncer.leaving();
  assert.equal(s.row.xp, 140, 'not after a failed sync');
});

test('after a restore nothing is pushed on leaving until the merge has worked, and then both rounds are there', async () => {
  const { s, syncer, older, rounds } = service();
  await syncer.syncNow();
  older();
  s.fail = true;
  const res = await syncer.restored();
  assert.equal(res.ok, false);
  await syncer.leaving();
  assert.deepEqual(rounds(), [2, 1]);
  s.fail = false;
  await syncer.syncNow();
  assert.deepEqual(rounds(), [2, 1]);
  assert.deepEqual(s.state.history.map((e) => e.ts), [2, 1]);
  assert.equal(s.state.xp, 130);
});

test('a restore while a sync is running: that sync does not count, and another one follows', async () => {
  const { s, syncer, older, rounds } = service();
  await syncer.syncNow();
  // A push that hangs: the running sync merged before the restore and ends after it.
  let release;
  s.gate = new Promise((r) => { release = r; });
  const running = syncer.syncNow();
  older();
  const after = syncer.restored();
  await syncer.leaving();
  assert.deepEqual(rounds(), [2, 1]);
  release();
  await running;
  const res = await after;
  assert.equal(res.ok, true);
  assert.deepEqual(rounds(), [2, 1]);
  assert.deepEqual(s.state.history.map((e) => e.ts), [2, 1]);
});

test('a sync that started before a restore does not allow a push on leaving', async () => {
  const state = { now: { ...defaultState(), xp: 130 }, row: null, pulls: 0 };
  let release;
  const cloud = {
    pull: async () => { state.pulls += 1; return state.pulls > 1 ? { ok: false, error: 'network' } : { ok: true, state: null }; },
    push: (x) => new Promise((r) => { release = () => { state.row = x; r({ ok: true }); }; }),
  };
  const syncer = createSyncer({ cloud, getState: () => state.now, setState: (x) => { state.now = x; }, schedule: () => 1, cancel: () => {} });
  const running = syncer.syncNow();
  while (!release) await new Promise((r) => setImmediate(r));
  state.now = { ...defaultState(), xp: 120 };
  const after = syncer.restored();
  release();
  await running;
  await after; // its pull fails
  await syncer.leaving();
  assert.equal(state.row.xp, 130);
});

// Another device may have written a newer row: without new work here, leaving must not push.
test('leaving the app pushes nothing when nothing that syncs has changed', async () => {
  const { s, syncer } = service();
  await syncer.syncNow();
  s.row = { marker: 'another device' };
  await syncer.leaving();
  assert.deepEqual(s.row, { marker: 'another device' }, 'nothing changed');
  s.state = { ...s.state, ui: { syncPending: null }, settings: { ...s.state.settings, syncOn: true }, plan: { cue: 'x', hour: 1 } };
  await syncer.leaving();
  assert.deepEqual(s.row, { marker: 'another device' }, 'only what stays on this device changed');
  s.state = { ...s.state, xp: 140 };
  await syncer.leaving();
  assert.equal(s.row.xp, 140);
});

test('a restore during a sync that brought something in still reports a change', async () => {
  const { s, syncer } = service();
  s.row = { ...defaultState(), xp: 500 };
  const running = syncer.syncNow();
  const after = syncer.restored();
  assert.equal((await running).changed, true);
  assert.equal((await after).changed, true);
});

test('what the merge earned on this device goes to the row in the same sync', async () => {
  const s = { state: { ...defaultState(), xp: 10 }, row: { ...defaultState(), xp: 50 } };
  const syncer = createSyncer({
    cloud: { pull: async () => ({ ok: true, state: s.row }), push: async (x) => { s.row = x; return { ok: true }; } },
    getState: () => s.state,
    setState: (x) => { s.state = { ...x, badges: { packRunner: 5 } }; }, // as app.js does through afterSync
  });
  await syncer.syncNow();
  assert.deepEqual(s.row.badges, { packRunner: 5 });
});

test('a change during a slow sync is synced by its own timer', async () => {
  const s = { state: { ...defaultState(), xp: 10 }, row: null };
  let release;
  let fire;
  const cloud = {
    pull: async () => ({ ok: true, state: s.row }),
    push: async (x) => { if (!release) await new Promise((r) => { release = r; }); s.row = x; return { ok: true }; },
  };
  const syncer = createSyncer({ cloud, getState: () => s.state, setState: (x) => { s.state = x; }, schedule: (fn) => { fire = fn; return 1; }, cancel: () => {} });
  const running = syncer.syncNow();
  while (!release) await new Promise((r) => setImmediate(r));
  s.state = { ...s.state, xp: 99 };
  syncer.changed();
  const timer = fire();
  release();
  await running;
  await timer;
  assert.equal(s.row.xp, 99);
});
