import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSyncer, resendWait, pendingCode } from '../src/core/syncer.js';
import { createCloud } from '../src/core/cloud.js';
import { defaultState } from '../src/core/storage.js';

// A failed sync plans a retry: these timers must not keep the test process alive.
const later = (fn, ms) => { const t = setTimeout(fn, ms); t.unref(); return t; };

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
  const syncer = createSyncer({ cloud: { pull: async () => ({ ok: false, error: 'auth' }), push: async () => ({ ok: false, error: 'auth' }) }, getState: () => defaultState(), setState: () => {}, onAuthLost: () => { lost += 1; }, schedule: later });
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

// The app going to the background pushes with no pull. These use the real cloud
// layer over a stand-in Supabase client, so the row is what would be stored.
// mode: 'online'; 'expired' (offline, the access token has run out: the client
// cannot refresh it); 'down' (signed in, the table cannot be reached).
// The row's updated_at is renewed on every write, as the live trigger does, and
// a write with `.eq('updated_at', x)` changes the row only when it still is x.
const STAMP = (n) => `2026-12-22T10:00:00.${String(100000 + n)}+00:00`;
function device({ row, mode = 'online', xp = 100 }) {
  // afterPull: runs once a pull has been answered, before the sync goes on.
  // holdWrite: the answer to an update waits for it. writeError: every write fails.
  const server = { holdAnswer: null, row: row && { ...row, updated_at: STAMP(0) }, mode, gate: null, writes: 0, updates: 0, inserts: 0, pulls: 0, n: 0, lose: false, stamps: true, afterPull: null, holdWrite: null, writeError: null };
  const session = { user: { id: 'u1', email: 'me@example.com' } };
  const offline = { message: 'fetch failed' };
  const write = (r) => {
    server.n += 1;
    server.writes += 1;
    server.row = { ...server.row, ...r, updated_at: STAMP(server.n) };
    // `lose`: the write lands and its answer never arrives.
    if (server.lose) return { data: null, error: offline };
    return { data: server.stamps ? [{ updated_at: server.row.updated_at }] : [], error: null };
  };
  const client = {
    auth: {
      getSession: async () => (server.mode === 'expired'
        ? { data: { session: null }, error: { name: 'AuthRetryableFetchError' } }
        : { data: { session }, error: null }),
    },
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => {
        if (server.gate) await server.gate;
        server.pulls += 1;
        if (server.mode === 'down') return { data: null, error: offline };
        const data = server.row;
        if (server.afterPull) await server.afterPull();
        return { data, error: null };
      } }) }),
      insert: (r) => ({ select: async () => {
        server.inserts += 1;
        if (server.mode === 'down' || server.writeError) return { data: null, error: server.writeError || offline };
        return server.row ? { data: null, error: { code: '23505', message: 'duplicate key' } } : write(r);
      } }),
      update: (patch) => {
        const where = {};
        const q = {
          eq: (col, v) => { where[col] = v; return q; },
          select: async () => {
            server.updates += 1;
            if (server.mode === 'down' || server.writeError) return { data: null, error: server.writeError || offline };
            if (server.holdWrite) await server.holdWrite;
            const hit = server.row && Object.entries(where).every(([col, v]) => server.row[col] === v);
            const answer = hit ? write(patch) : { data: [], error: null };
            const held = server.holdAnswer;
            if (held) await held;
            return answer;
          },
        };
        return q;
      },
    }),
  };
  let state = { ...defaultState(), xp, history: [{ ts: 1, drill: 'minute', metrics: { words: 9, fillerRate: 1 } }] };
  const syncer = createSyncer({
    cloud: createCloud({ load: async () => ({ createClient: () => client }), expect: () => 'me@example.com' }),
    getState: () => state,
    setState: (s) => { state = s; },
    schedule: later,
  });
  // A round done on this device; what another device stores.
  const play = (ts) => { state = { ...state, history: [{ ts, drill: 'minute', metrics: { words: 9, fillerRate: 1 } }, ...state.history] }; };
  const other = (r) => { server.n += 1; server.row = { ...r, updated_at: STAMP(server.n) }; };
  return { server, syncer, play, other, get state() { return state; } };
}
// What another device stored in the meantime.
const newer = () => ({ user_id: 'u1', state: { ...defaultState(), xp: 500, history: [{ ts: 2, drill: 'prep', metrics: { words: 9, fillerRate: 1 } }] } });
const rounds = (s) => s.history.map((e) => e.ts).sort();

test('offline with an expired token, then to the background: the newer row in the cloud survives', async () => {
  const d = device({ row: newer(), mode: 'expired' });
  assert.equal((await d.syncer.syncNow()).error, 'network');
  d.server.mode = 'online';
  await d.syncer.leaving();
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [2]);
});

test('what was done offline reaches the cloud at the next successful sync', async () => {
  const d = device({ row: newer(), mode: 'expired' });
  await d.syncer.syncNow();
  d.server.mode = 'online';
  await d.syncer.leaving();
  assert.equal((await d.syncer.syncNow()).ok, true);
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [1, 2]);
  assert.deepEqual(rounds(d.state), [1, 2]);
});

test('a pull that failed with a valid token does not push on the way out either', async () => {
  const d = device({ row: newer(), mode: 'down' });
  assert.equal((await d.syncer.syncNow()).error, 'pull');
  d.server.mode = 'online';
  await d.syncer.leaving();
  assert.equal(d.server.row.state.xp, 500);
});

test('leaving before any sync writes nothing', async () => {
  const d = device({ row: newer() });
  await d.syncer.leaving();
  assert.equal(d.server.writes, 0);
});

test('leaving while the first pull is still running writes nothing of its own', async () => {
  const d = device({ row: newer() });
  let release;
  d.server.gate = new Promise((r) => { release = r; });
  const running = d.syncer.syncNow();
  await d.syncer.leaving();
  assert.equal(d.server.writes, 0);
  release();
  await running;
  assert.equal(d.server.row.state.xp, 500);
});

test('a sync that fails after a good one stops the push again', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.server.mode = 'expired';
  await d.syncer.syncNow();
  d.server.mode = 'online';
  d.server.row = newer();
  const tried = d.server.updates;
  await d.syncer.leaving();
  assert.equal(d.server.updates, tried, 'no write is tried after a failed sync');
  assert.equal(d.server.row.state.xp, 500);
});

test('after a successful sync, leaving still pushes', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  await d.syncer.leaving();
  assert.equal(d.server.writes, 2);
});

// After a good sync another device may store newer progress while this one
// stays open. Leaving then must not replace it.
test('another device pushed in between: leaving keeps the newer row, and the next sync adds this device', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.play(3);
  d.other(newer());
  await d.syncer.leaving();
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [2]);
  assert.equal((await d.syncer.syncNow()).ok, true);
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [1, 2, 3]);
});

test('nobody pushed in between: leaving writes, as before', async () => {
  const d = device({ row: newer() });
  await d.syncer.syncNow();
  d.play(3);
  assert.equal((await d.syncer.leaving()).written, true);
  assert.deepEqual(rounds(d.server.row.state), [1, 2, 3]);
});

test('a first sync into an empty cloud learns the updated_at, so leaving writes', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.play(3);
  await d.syncer.leaving();
  assert.deepEqual(rounds(d.server.row.state), [1, 3]);
});

test('a write that gives no row back is not called a sync, and leaving then writes nothing', async () => {
  const d = device({ row: null });
  d.server.stamps = false;
  assert.deepEqual(await d.syncer.syncNow(), { ok: false, error: 'push', changed: true });
  assert.equal(d.syncer.status().lastSync, null);
  const tried = d.server.updates;
  await d.syncer.leaving();
  assert.equal(d.server.updates, tried);
  assert.deepEqual([d.server.inserts, tried], [1, 2], 'one try and two retries');
});

test('two quick leaves in a row: the second compares with what the first stored', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.play(3);
  await d.syncer.leaving();
  d.play(4);
  await d.syncer.leaving();
  assert.deepEqual(rounds(d.server.row.state), [1, 3, 4]);
});

test('two leaves before the first is answered: one write, and a later leave still works', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.play(3);
  const [a, b] = await Promise.all([d.syncer.leaving(), d.syncer.leaving()]);
  assert.deepEqual([a.written, b.written], [true, false]);
  assert.equal(d.server.writes, 2);
  d.play(4);
  await d.syncer.leaving();
  assert.deepEqual(rounds(d.server.row.state), [1, 3, 4]);
});

test('two quick leaves after another device pushed: neither overwrites it', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.other(newer());
  await d.syncer.leaving();
  await d.syncer.leaving();
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [2]);
});

test('a leave whose answer is lost makes the next one skip, not overwrite', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.server.lose = true;
  assert.equal((await d.syncer.leaving()).ok, false);
  d.server.lose = false;
  d.play(3);
  await d.syncer.leaving();
  assert.equal(d.server.writes, 2);
  await d.syncer.syncNow();
  assert.deepEqual(rounds(d.server.row.state), [1, 3]);
});

// The same gap inside a sync: another device writes after the pull was answered
// and before the write is sent (on a phone the page can be frozen right there).
const once = (fn) => { let done = false; return () => { if (!done) { done = true; fn(); } }; };

test('another device writes between the pull and the write: the sync pulls again and keeps both', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.server.afterPull = once(() => d.other(newer()));
  const running = d.syncer.syncNow();
  const joined = d.syncer.syncNow();
  assert.equal((await running).ok, true);
  await joined;
  assert.equal(d.server.row.state.xp, 500);
  assert.deepEqual(rounds(d.server.row.state), [1, 2]);
  assert.deepEqual(rounds(d.state), [1, 2]);
});

test('another device creates the row first: the insert conflicts and the sync merges', async () => {
  const d = device({ row: null });
  d.server.afterPull = once(() => d.other(newer()));
  const res = await d.syncer.syncNow();
  assert.deepEqual([res.ok, res.changed], [true, true]);
  assert.deepEqual(rounds(d.server.row.state), [1, 2]);
  assert.equal(d.server.row.state.xp, 500);
});

test('one device: each sync is one pull and one write', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  assert.deepEqual([d.server.pulls, d.server.inserts, d.server.updates], [1, 1, 0]);
  d.play(3);
  await d.syncer.syncNow();
  assert.deepEqual([d.server.pulls, d.server.inserts, d.server.updates, d.server.writes], [2, 1, 1, 2]);
});

test('a row that changes under two writes is merged on the third', async () => {
  const d = device({ row: newer() });
  let n = 0;
  d.server.afterPull = () => { n += 1; if (n <= 2) d.other(newer()); };
  assert.equal((await d.syncer.syncNow()).ok, true);
  assert.deepEqual([d.server.pulls, d.server.updates, d.server.writes], [3, 3, 1]);
  assert.deepEqual(rounds(d.server.row.state), [1, 2]);
});

test('a row that keeps changing: three tries, then an error, and nothing overwritten', async () => {
  const d = device({ row: newer() });
  d.server.afterPull = () => d.other(newer());
  assert.deepEqual(await d.syncer.syncNow(), { ok: false, error: 'push', changed: true });
  assert.equal(d.syncer.status().error, 'push');
  assert.equal(d.syncer.status().lastSync, null);
  assert.deepEqual([d.server.pulls, d.server.updates, d.server.writes], [3, 3, 0]);
  await d.syncer.leaving();
  assert.equal(d.server.updates, 3);
  // once it is quiet, the next sync delivers
  d.server.afterPull = null;
  assert.equal((await d.syncer.syncNow()).ok, true);
  assert.deepEqual(rounds(d.server.row.state), [1, 2]);
});

test('a write that fails is an error, not a changed row: no second try', async () => {
  for (const row of [null, newer()]) {
    const d = device({ row });
    d.server.writeError = { code: '42501', message: 'new row violates row-level security policy' };
    assert.equal((await d.syncer.syncNow()).error, 'push');
    assert.deepEqual([d.server.pulls, d.server.inserts + d.server.updates, d.server.writes], [1, 1, 0]);
  }
});

test('back in the app while a sync is running: another pull follows it', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  let release;
  d.server.holdWrite = new Promise((r) => { release = r; });
  const running = d.syncer.syncNow();
  const back = d.syncer.syncNow({ fresh: true });
  const again = d.syncer.syncNow({ fresh: true });
  d.server.holdWrite = null;
  release();
  await running;
  d.other(newer());
  const res = await back;
  await again;
  assert.deepEqual([res.ok, res.changed], [true, true]);
  assert.equal(d.server.pulls, 3, 'one more pull, however often it was asked');
  assert.deepEqual(rounds(d.state), [1, 2]);
});

test('back in the app with nothing running: one pull, one write', async () => {
  const d = device({ row: newer() });
  await d.syncer.syncNow({ fresh: true });
  assert.deepEqual([d.server.pulls, d.server.writes], [1, 1]);
});

// M1: every good sync renews what leaving compares with.
test('after another device and a second sync, leaving writes again', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  d.other(newer());
  await d.syncer.syncNow();
  d.play(3);
  assert.equal((await d.syncer.leaving()).written, true);
  assert.deepEqual(rounds(d.server.row.state), [1, 2, 3]);
});

// M2: a late answer to a leave must not replace what a later sync learnt.
test('a leave answered after a later sync does not set the updated_at back', async () => {
  const d = device({ row: null });
  await d.syncer.syncNow();
  let release;
  // the leave lands at once; only its answer is held
  d.server.holdAnswer = new Promise((r) => { release = r; });
  const late = d.syncer.leaving();
  await new Promise((r) => { setImmediate(r); });
  d.server.holdAnswer = null;
  await d.syncer.syncNow();
  release();
  await late;
  d.play(3);
  assert.equal((await d.syncer.leaving()).written, true);
  assert.deepEqual(rounds(d.server.row.state), [1, 3]);
});


test('a change while a sync is writing gets a sync of its own', async () => {
  let state = { ...defaultState() };
  let due; let release; const sent = [];
  const cloud = {
    pull: async () => ({ ok: true, state: null, rev: 'r' }),
    push: async (s) => { sent.push(s.xp); if (sent.length === 1) await new Promise((r) => { release = r; }); return { ok: true, written: true, rev: 'r' }; },
  };
  const syncer = createSyncer({ cloud, getState: () => state, setState: (s) => { state = s; }, schedule: (f) => { due = f; return 1; }, cancel: () => {} });
  const first = syncer.syncNow();
  await new Promise((r) => { setImmediate(r); });
  state = { ...state, xp: 7 };
  syncer.changed();
  const second = due();
  release();
  await first;
  await second;
  assert.deepEqual(sent, [0, 7]);
});

test('back in the app: what the running sync brought in still counts as changed', async () => {
  let state = { ...defaultState() };
  let release; let pulls = 0;
  const cloud = {
    pull: async () => { pulls += 1; return { ok: true, state: pulls === 1 ? { ...defaultState(), xp: 500 } : null, rev: 'r' }; },
    push: async () => { if (pulls === 1) await new Promise((r) => { release = r; }); return { ok: true, written: true, rev: 'r' }; },
  };
  const syncer = createSyncer({ cloud, getState: () => state, setState: (s) => { state = s; }, schedule: later });
  syncer.syncNow();
  const back = syncer.syncNow({ fresh: true });
  await new Promise((r) => { setImmediate(r); });
  release();
  assert.equal((await back).changed, true);
  assert.equal(pulls, 2);
});

// Timers and answers by hand: `due` holds the planned syncs, `answer` lets a write finish.
function slow({ fail = 0 } = {}) {
  let state = { ...defaultState() };
  const due = []; const sent = []; const waiting = [];
  const cloud = {
    pull: async () => ({ ok: true, state: null, rev: 'r' }),
    push: async (s) => {
      sent.push(s.xp);
      const n = sent.length;
      await new Promise((r) => { waiting.push(r); });
      return n <= fail ? { ok: false, error: 'network' } : { ok: true, written: true, rev: 'r' };
    },
  };
  const syncer = createSyncer({ cloud, getState: () => state, setState: (s) => { state = s; }, schedule: (f) => due.push(f), cancel: () => {} });
  const settle = () => new Promise((r) => { setImmediate(r); });
  return {
    syncer, due, sent,
    earn: (xp) => { state = { ...state, xp }; syncer.changed(); due.shift()(); },
    answer: async () => { await settle(); waiting.shift()(); await settle(); },
  };
}

test('changes that keep coming while syncs are writing: each reaches the cloud, and then it stops', async () => {
  const d = slow();
  d.syncer.syncNow();
  await new Promise((r) => { setImmediate(r); });
  d.earn(1);
  await d.answer();
  d.earn(2);
  d.earn(3);
  await d.answer();
  await d.answer();
  assert.deepEqual(d.sent, [0, 1, 3]);
  assert.equal(d.due.length, 0, 'a finished sync plans another one');
});

test('a change while a sync is failing still gets its own sync', async () => {
  const d = slow({ fail: 1 });
  d.syncer.syncNow();
  await new Promise((r) => { setImmediate(r); });
  d.earn(7);
  await d.answer();
  await d.answer();
  assert.deepEqual(d.sent, [0, 7]);
});

test('a follow-up that fails still reports what the first sync brought in', async () => {
  let state = { ...defaultState() };
  let pulls = 0;
  const cloud = {
    pull: async () => { pulls += 1; return pulls === 1 ? { ok: true, state: { ...defaultState(), xp: 500 }, rev: 'r' } : { ok: false, error: 'network' }; },
    push: async () => ({ ok: true, written: true, rev: 'r' }),
  };
  const syncer = createSyncer({ cloud, getState: () => state, setState: (s) => { state = s; }, schedule: later });
  syncer.syncNow();
  assert.deepEqual(await syncer.syncNow({ fresh: true }), { ok: false, error: 'network', changed: true });
});

// app.js cannot be loaded here (it starts the app), so its wiring is read as text.
test('app.js asks for a fresh sync on return, and startSync passes that on', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8').replace(/^\s*\/\/.*$|\s\/\/ .*$/gm, '').replace(/\s+/g, ' ');
  assert.ok(app.includes("document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && takenOver(storage.getItem(KEY))) return; app.syncer.check?.(); if (app.state.settings.syncOn && app.cloud) { if (document.visibilityState === 'hidden') app.syncer.leaving(); else { app.startSync({ fresh: true, by: 'return' }).then((res) => { if (res.changed && root.dataset.screen === 'home') app.go('home'); }); } }"), 'return to the app');
  assert.ok(app.includes('async startSync(opts) { const first = !this.state.settings.syncOn; const res = await this.syncer.syncNow(opts);'), 'startSync');
});

// Shared devices: the owner of the progress changes while a write is on its way. What that write stored belongs to
// the old owner, so it must not count as stored for the new one.
test('the owner changes during a write: it does not count as stored, in a sync and on leaving', async () => {
  let owner = 'a';
  let hold = null;
  let writes = 0;
  const stored = [];
  const s = createSyncer({
    cloud: { pull: async () => ({ ok: true, state: null, rev: 't0' }), push: async () => { writes += 1; if (hold) await hold; return { ok: true, written: true, rev: `t${writes}` }; } },
    getState: () => defaultState(), setState: () => {}, account: () => owner, onStored: () => stored.push(owner),
  });
  await s.syncNow();
  assert.deepEqual(stored, ['a']);
  let go;
  hold = new Promise((r) => { go = r; });
  const leave = s.leaving();
  owner = 'b';
  go();
  await leave;
  assert.deepEqual(stored, ['a']);
  assert.equal(await s.leaving(), null, 'the updated_at of the old owner is not used for the new one');
  owner = 'a';
  hold = new Promise((r) => { go = r; });
  const sync = s.syncNow();
  await new Promise((r) => setTimeout(r, 0));
  owner = 'b';
  go();
  assert.deepEqual(await sync, { ok: false, error: 'moved' });
  assert.deepEqual(stored, ['a']);
});

// Restoring a backup: an older state may only reach the cloud through a merge.
const round = (ts) => ({ ts, drill: 'minute', metrics: { words: 9, fillerRate: 1 } });
function service() {
  const s = { row: null, rev: null, n: 0, fail: false, gate: null, state: { ...defaultState(), xp: 130, history: [round(2), round(1)] } };
  const older = () => { s.state = { ...defaultState(), xp: 120, history: [round(1)] }; };
  const cloud = {
    pull: async () => { if (s.gate) await s.gate; return s.fail ? { ok: false, error: 'network' } : { ok: true, state: s.row, rev: s.rev }; },
    push: async (state, rev) => {
      if ((rev ?? null) !== s.rev) return { ok: true, written: false, rev: null };
      s.row = state; s.rev = `r${(s.n += 1)}`;
      return { ok: true, written: true, rev: s.rev };
    },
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
  const res = await syncer.syncNow({ fresh: true });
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
  const after = syncer.syncNow({ fresh: true });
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
    push: (x) => new Promise((r) => { release = () => { state.row = x; r({ ok: true, written: true, rev: 'r' }); }; }),
  };
  const syncer = createSyncer({ cloud, getState: () => state.now, setState: (x) => { state.now = x; }, schedule: () => 1, cancel: () => {} });
  const running = syncer.syncNow();
  while (!release) await new Promise((r) => setImmediate(r));
  state.now = { ...defaultState(), xp: 120 };
  const after = syncer.syncNow({ fresh: true });
  release();
  await running;
  await after; // its pull fails
  await syncer.leaving();
  assert.equal(state.row.xp, 130);
});

// Another device may have written a newer row: leaving must not put this device's older state over it. The write
// compares with the updated_at this device last saw.
test('leaving the app never replaces a row another device has written, changed here or not', async () => {
  const { s, syncer } = service();
  await syncer.syncNow();
  s.row = { marker: 'another device' };
  s.rev = 'theirs';
  await syncer.leaving();
  assert.deepEqual(s.row, { marker: 'another device' }, 'nothing changed here');
  s.state = { ...s.state, xp: 140 };
  await syncer.leaving();
  assert.deepEqual(s.row, { marker: 'another device' }, 'something changed here');
});

test('a restore during a sync that brought something in still reports a change', async () => {
  const { s, syncer } = service();
  s.row = { ...defaultState(), xp: 500 };
  s.rev = 'r0';
  const running = syncer.syncNow();
  const after = syncer.syncNow({ fresh: true });
  assert.equal((await running).changed, true);
  assert.equal((await after).changed, true);
});

test('what the merge earned on this device goes to the row in the same sync', async () => {
  const s = { state: { ...defaultState(), xp: 10 }, row: { ...defaultState(), xp: 50 } };
  const stored = [];
  const syncer = createSyncer({
    cloud: { pull: async () => ({ ok: true, state: s.row, rev: 'r' }), push: async (x) => { s.row = x; return { ok: true, written: true, rev: 'r' }; } },
    getState: () => s.state,
    setState: (x) => { s.state = { ...x, badges: { packRunner: 5 } }; }, // as app.js does through afterSync
    onStored: (x) => stored.push(x),
  });
  await syncer.syncNow();
  assert.deepEqual(s.row.badges, { packRunner: 5 });
  assert.deepEqual(stored[0].badges, { packRunner: 5 }, 'what counts as stored is what was written');
});

// A page that another tab has taken over takes no setState: the row may not lose what was pulled from it.
test('a setState that is not taken does not push the old state over the row', async () => {
  const s = { state: { ...defaultState(), xp: 10 }, row: { ...defaultState(), xp: 50 } };
  const syncer = createSyncer({
    cloud: { pull: async () => ({ ok: true, state: s.row, rev: 'r' }), push: async (x) => { s.row = x; return { ok: true, written: true, rev: 'r' }; } },
    getState: () => s.state,
    setState: () => {},
  });
  await syncer.syncNow();
  assert.equal(s.row.xp, 50);
});

test('a change during a slow sync is synced by its own timer', async () => {
  const s = { state: { ...defaultState(), xp: 10 }, row: null };
  let release;
  let fire;
  const cloud = {
    pull: async () => ({ ok: true, state: s.row, rev: 'r' }),
    push: async (x) => { if (!release) await new Promise((r) => { release = r; }); s.row = x; return { ok: true, written: true, rev: 'r' }; },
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
