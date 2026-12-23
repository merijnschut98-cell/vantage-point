// Sync recovers by itself: after a failure that passes without the user (no network, a server error, a rate
// limit) it tries again, with growing pauses, only while sync is on and the app is visible.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSyncer, RETRY_SECONDS } from '../src/core/syncer.js';
import { createCloud } from '../src/core/cloud.js';
import { defaultState } from '../src/core/storage.js';

const settle = async () => { for (let i = 0; i < 20; i += 1) await new Promise((r) => { setImmediate(r); }); };
const ok = { ok: true, state: null, rev: null };
const net = { ok: false, error: 'network' };

// A clock and its timers. `answer` is what the next pulls get, `written` what the next pushes get.
function rig({ answer = ok, written = { ok: true, written: true, rev: 'r1' } } = {}) {
  const env = { answer, written, on: true, visible: true, account: 'me@example.com', clock: 1000, pulls: 0, pushes: 0, gate: null };
  let timers = [];
  let id = 0;
  let state = defaultState();
  const cloud = {
    pull: async () => { env.pulls += 1; if (env.gate) await env.gate; return env.answer; },
    push: async () => { env.pushes += 1; return env.written; },
  };
  const syncer = createSyncer({
    cloud,
    getState: () => state,
    setState: (s) => { state = s; },
    now: () => env.clock,
    schedule: (fn, ms) => { id += 1; timers.push({ id, fn, due: env.clock + ms }); return id; },
    cancel: (n) => { timers = timers.filter((t) => t.id !== n); },
    on: () => env.on,
    visible: () => env.visible,
    account: () => env.account,
  });
  const pass = async (ms) => {
    const end = env.clock + ms;
    for (;;) {
      const next = timers.filter((t) => t.due <= end).sort((a, b) => a.due - b.due)[0];
      if (!next) break;
      timers = timers.filter((t) => t !== next);
      env.clock = Math.max(env.clock, next.due);
      next.fn();
      await settle();
    }
    env.clock = end;
  };
  // Seconds until each pending timer.
  const pending = () => timers.map((t) => Math.round((t.due - env.clock) / 1000));
  return { env, syncer, pass, pending };
}

test('after a passing failure: again after 8 s, then 1, 2, 4, 8 and 15 minutes, and no longer', async () => {
  assert.deepEqual(RETRY_SECONDS, [8, 60, 120, 240, 480, 900]);
  const r = rig({ answer: net });
  await r.syncer.syncNow();
  const seen = [];
  for (let i = 0; i < 8; i += 1) {
    const [wait] = r.pending();
    assert.equal(r.pending().length, 1);
    seen.push(wait);
    await r.pass(wait * 1000 - 1);
    assert.equal(r.env.pulls, i + 1, 'not early');
    await r.pass(1);
    assert.equal(r.env.pulls, i + 2);
  }
  assert.deepEqual(seen, [8, 60, 120, 240, 480, 900, 900, 900]);
});

test('every passing reason is retried: network, a passing pull or push, a row that kept changing', async () => {
  for (const env of [{ answer: net }, { answer: { ok: false, error: 'pull', passing: true } }, { written: { ok: false, error: 'push', passing: true } }, { written: { ok: true, written: false, rev: null } }]) {
    const r = rig(env);
    assert.equal((await r.syncer.syncNow()).ok, false);
    assert.deepEqual(r.pending(), [8], JSON.stringify(env));
  }
});

test('a success ends it and the next failure starts at 8 s again', async () => {
  const r = rig({ answer: net });
  await r.syncer.syncNow();
  await r.pass(8000);
  assert.deepEqual(r.pending(), [60]);
  r.env.answer = ok;
  await r.pass(60000);
  assert.deepEqual(r.pending(), []);
  r.env.answer = net;
  await r.syncer.syncNow({ by: 'auto' });
  assert.deepEqual(r.pending(), [8]);
});

test('what only the user can solve is never retried', async () => {
  for (const env of [{ answer: { ok: false, error: 'auth' } }, { answer: { ok: false, error: 'account', email: 'o@example.com' } }, { answer: { ok: false, error: 'pull', passing: false } }, { written: { ok: false, error: 'push', passing: false } }]) {
    const r = rig(env);
    await r.syncer.syncNow();
    assert.deepEqual(r.pending(), [], JSON.stringify(env));
  }
  // and it ends a retry that an earlier, passing failure had planned
  const r = rig({ answer: net });
  await r.syncer.syncNow();
  r.env.answer = { ok: false, error: 'pull', passing: false };
  await r.pass(60000);
  assert.deepEqual(r.pending(), []);
});

test('the user, or coming back, starts the count again; a change on the device does not', async () => {
  for (const [by, wait] of [['user', 8], ['return', 8], ['auto', 120]]) {
    const r = rig({ answer: net });
    await r.syncer.syncNow();
    await r.pass(8000);
    await r.pass(60000);
    assert.deepEqual(r.pending(), [120]);
    await r.syncer.syncNow({ by });
    assert.deepEqual(r.pending(), [wait], by);
  }
});

test('never two attempts at once: a call during the retry joins it, and no timer runs beside it', async () => {
  const r = rig({ answer: net });
  await r.syncer.syncNow();
  let release;
  r.env.gate = new Promise((res) => { release = res; });
  await r.pass(8000);
  assert.equal(r.env.pulls, 2);
  const joined = r.syncer.syncNow({ by: 'auto' });
  assert.deepEqual(r.pending(), []);
  await r.pass(3600000);
  assert.equal(r.env.pulls, 2);
  release();
  await joined;
  await settle();
  assert.deepEqual(r.pending(), [60]);
});

test('signing out, sync off or another account: no timer is left', async () => {
  for (const patch of [{ on: false }, { account: 'other@example.com' }, { account: '' }]) {
    const r = rig({ answer: net });
    await r.syncer.syncNow();
    r.syncer.changed();
    Object.assign(r.env, patch);
    r.syncer.check();
    assert.deepEqual(r.pending(), [], JSON.stringify(patch));
    await r.pass(3600000);
    assert.equal(r.env.pulls, 1);
  }
});

test('a failure while sync is off plans nothing, and a change of state does not push a planned retry back', async () => {
  const r = rig({ answer: net });
  r.env.on = false;
  await r.syncer.syncNow();
  assert.deepEqual(r.pending(), []);
  // The first sync after the code failed, and then sync is switched on.
  r.env.on = true;
  r.syncer.check();
  assert.deepEqual(r.pending(), [8]);
  await r.pass(5000);
  r.syncer.check();
  assert.deepEqual(r.pending(), [3]);
});

test('a hidden app makes no retry; visible again it is planned again', async () => {
  const r = rig({ answer: net });
  await r.syncer.syncNow();
  r.env.visible = false;
  r.syncer.check();
  assert.deepEqual(r.pending(), []);
  await r.pass(3600000);
  assert.equal(r.env.pulls, 1);
  // A failure that comes in while hidden plans nothing either.
  await r.syncer.syncNow({ by: 'auto' });
  assert.deepEqual(r.pending(), []);
  r.env.visible = true;
  r.syncer.check();
  assert.deepEqual(r.pending(), [8]);
});

test('a timer that fires in a hidden or switched-off app sends nothing, even when nobody said so', async () => {
  for (const patch of [{ visible: false }, { on: false }, { account: 'other@example.com' }]) {
    const r = rig({ answer: net });
    await r.syncer.syncNow();
    Object.assign(r.env, patch);
    await r.pass(3600000);
    assert.equal(r.env.pulls, 1, JSON.stringify(patch));
  }
});

test('a server that asks to wait is obeyed: by the retry, by coming back and by a change; the user may still try', async () => {
  const r = rig({ answer: { ok: false, error: 'pull', passing: true, wait: 600 } });
  await r.syncer.syncNow();
  assert.deepEqual(r.pending(), [600]);
  for (const by of ['return', 'auto']) {
    const res = await r.syncer.syncNow({ by, fresh: true });
    assert.deepEqual([res.ok, res.error, res.changed], [false, 'pull', false]);
    assert.equal(r.env.pulls, 1, by);
    assert.deepEqual(r.pending(), [600]);
  }
  r.syncer.changed();
  await r.pass(3000);
  assert.equal(r.env.pulls, 1, 'the push after a change waits too');
  await r.pass(596999);
  assert.equal(r.env.pulls, 1);
  await r.pass(1);
  assert.equal(r.env.pulls, 2);
  r.env.answer = ok;
  await r.syncer.syncNow();
  assert.equal(r.env.pulls, 3, 'Sync now is the user asking');
});

test('a very long or a short wait: at most a day, never sooner than the pause', async () => {
  for (const [wait, expected] of [[1e9, 86400], [5, 8]]) {
    const r = rig({ answer: { ok: false, error: 'pull', passing: true, wait } });
    await r.syncer.syncNow();
    assert.deepEqual(r.pending(), [expected]);
  }
});

test('a follow-up asked for during an attempt keeps who asked: coming back does not break a wait', async () => {
  const r = rig({ answer: { ok: false, error: 'pull', passing: true, wait: 300 } });
  let release;
  r.env.gate = new Promise((res) => { release = res; });
  const first = r.syncer.syncNow();
  const after = r.syncer.syncNow({ fresh: true, by: 'return' });
  release();
  await first;
  await after;
  await settle();
  assert.equal(r.env.pulls, 1);
  assert.deepEqual(r.pending(), [300]);
});

test('a clock that is set back ends a wait instead of making it hours longer', async () => {
  const r = rig({ answer: { ok: false, error: 'pull', passing: true, wait: 90 } });
  r.env.clock = 1e12;
  await r.syncer.syncNow();
  r.env.clock -= 5 * 3600000;
  await r.syncer.syncNow({ by: 'return' });
  assert.equal(r.env.pulls, 2);
});

test('a clock that is set back does not come back as a wait of hours after the next failure', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1.8e12 });
  let headers = { 'retry-after': '90' };
  const { cloud } = await realCloud(t, () => json(503, {}, headers), { expiresIn: 1e6 });
  assert.equal((await cloud.pull()).wait, 90);
  headers = {};
  t.mock.timers.setTime(1.8e12 - 5 * 3600000);
  assert.equal((await cloud.pull()).wait, undefined);
});

// app.js cannot be loaded here (it starts the app), so its wiring is read as text.
test('app.js gives the syncer what a retry depends on, and looks again after every write and when hidden', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8').replace(/^\s*\/\/.*$|\s\/\/ .*$/gm, '').replace(/\s+/g, ' ');
  assert.ok(app.includes('const saved = save(storage, next); this.syncer?.check?.(); return saved;'), 'after a write');
  assert.ok(app.includes("on: () => this.state.settings.syncOn && !this.stale && !this.accounts?.closing, visible: () => document.visibilityState !== 'hidden',"), 'on and visible');
  assert.ok(app.includes('retry: () => { if (takenOver(storage.getItem(KEY))) return; this.startSync({ by: \'auto\' })'), 'a retry looks at the other tab first');
  assert.ok(app.includes('app.syncer.check?.(); if (app.state.settings.syncOn && app.cloud) {'), 'hidden or visible');
});

// ---- What the cloud layer says about a failure ----
const stub = (answer) => {
  const q = { eq: () => q, maybeSingle: async () => answer, select: async () => answer };
  return { auth: { getSession: async () => ({ data: { session: { user: { id: 'u1', email: 'me@example.com' } } } }) }, from: () => ({ select: () => q, insert: () => q, update: () => q }) };
};
const cloudOn = (client) => createCloud({ load: async () => ({ createClient: () => client }) });

test('pull and push say whether the reason passes: by the status of the answer', async () => {
  for (const [status, passing] of [[0, true], [408, true], [425, true], [429, true], [500, true], [503, true], [504, true], [522, true], [400, false], [401, true], [403, false], [404, false], [409, false], [413, false]]) {
    const c = cloudOn(stub({ data: null, error: { code: 'x', message: 'x' }, status }));
    for (const res of [await c.pull(), await c.push({}), await c.push({}, 'r')]) assert.equal(res.passing, passing, `status ${status}`);
  }
});

// The real client, so that what it does with a server's answer is what runs on the phone.
const KEY = 'sb-ysybqtdzcutmyabfwijl-auth-token';
async function realCloud(t, respond, { expiresIn = 3600 } = {}) {
  const { createClient } = await import('../src/vendor/supabase.js');
  const m = new Map([[KEY, JSON.stringify({ access_token: 'x.y.z', refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + expiresIn, user: { id: 'u1', email: 'me@example.com' } })]]);
  const storage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
  const seen = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => { seen.push([init.method, String(url)]); return respond(String(url)); });
  const cloud = createCloud({ load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }) });
  return { cloud, seen, m };
}
const json = (status, body, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });

test('one attempt is one request: the client does not retry a read on its own, and the wait it was told comes back', async (t) => {
  for (const [header, status, wait] of [['90', 503, 90], [null, 429, 60], [null, 503, undefined], ['soon', 503, undefined]]) {
    const { cloud, seen } = await realCloud(t, () => json(status, { message: 'later' }, header ? { 'retry-after': header } : {}));
    const res = await cloud.pull();
    assert.equal(seen.length, 1, `${status} ${header}`);
    assert.equal(res.passing, true);
    assert.equal(res.wait, wait, `${status} ${header}`);
    t.mock.restoreAll();
  }
});

test('Retry-After as a date is read as the seconds until then', async (t) => {
  const { cloud } = await realCloud(t, () => json(503, {}, { 'retry-after': new Date(Date.now() + 200000).toUTCString() }));
  const { wait } = await cloud.pull();
  assert.ok(wait > 190 && wait <= 200, String(wait));
});

test('a rate-limited token refresh: the server is asked once, the session stays, and the wait comes back', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  const quiet = [console.error, console.warn];
  console.error = () => {}; console.warn = () => {};
  t.after(() => { [console.error, console.warn] = quiet; });
  const { cloud, seen, m } = await realCloud(t, () => json(429, {}, { 'retry-after': '300' }), { expiresIn: -10 });
  let done = false;
  const answer = cloud.pull().finally(() => { done = true; });
  for (let i = 0; !done && i < 300; i += 1) {
    await new Promise((r) => { setImmediate(r); });
    t.mock.timers.tick(1000);
  }
  const res = await answer;
  assert.equal(res.error, 'network');
  assert.ok(res.wait > 200 && res.wait <= 300, String(res.wait));
  assert.equal(seen.length, 1, 'the client tries again by itself; those tries stay on the device');
  assert.ok(m.has(KEY), 'the session is kept');
});

// "Turn off sync" waits 3 seconds for the sign-out. With a token that has run out and a server that does not renew it,
// the client goes on for 25 seconds, and then signs out whatever session it finds.
test('a sign-in while an old sign-out still tries keeps its session', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  const quiet = [console.error, console.warn];
  console.error = () => {}; console.warn = () => {};
  t.after(() => { [console.error, console.warn] = quiet; });
  const { cloud, m } = await realCloud(t, (url) => {
    if (url.includes('refresh_token')) return json(429, {});
    if (url.includes('/logout')) return new Response(null, { status: 204 });
    return json(200, { access_token: 'x.y.new', refresh_token: 'new', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: 'u1', email: 'me@example.com' } });
  }, { expiresIn: -10 });
  const pass = async (s) => { for (let i = 0; i < s; i += 1) { await settle(); t.mock.timers.tick(1000); } };
  cloud.signOut();
  await pass(3);
  m.delete(KEY); // what the app does after the 3 seconds
  await pass(5);
  const signedIn = cloud.verify('me@example.com', '123456');
  await pass(40);
  assert.equal((await signedIn).ok, true);
  assert.equal(JSON.parse(m.get(KEY) || '{}').refresh_token, 'new');
});

// The `online` event during an attempt that is failing. The network is not usable yet, so the client's own tries all
// fail, and it then answers the follow-up from memory for a minute, without a request. Something must still follow.
test('online during an attempt that fails: the follow-up gets the remembered failure, and a later try gets through', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  const quiet = [console.error, console.warn];
  console.error = () => {}; console.warn = () => {};
  t.after(() => { [console.error, console.warn] = quiet; });
  let usable = false;
  const token = () => json(200, { access_token: 'x.y.z2', refresh_token: 'r2', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: 'u1', email: 'me@example.com' } });
  const { cloud, seen } = await realCloud(t, (url) => {
    if (!usable) throw new TypeError('fetch failed');
    if (url.includes('/auth/')) return token();
    return url.includes('select=state') ? json(200, []) : json(201, [{ updated_at: 't1' }]);
  }, { expiresIn: -10 });
  let state = defaultState();
  const syncer = createSyncer({ cloud, getState: () => state, setState: (x) => { state = x; } });
  const pass = async (ms) => {
    for (let i = 0; i < ms / 1000; i += 1) {
      await new Promise((r) => { setImmediate(r); });
      t.mock.timers.tick(1000);
    }
  };
  let failedAt = 0;
  const attempt = syncer.syncNow().then((res) => { failedAt = seen.length; usable = true; return res; });
  await pass(2000);
  // The event, while the attempt is still trying.
  const followUp = syncer.syncNow({ fresh: true, by: 'return' });
  await pass(60000);
  assert.equal((await attempt).ok, false);
  assert.equal((await followUp).ok, false);
  await pass(70000);
  assert.ok(seen.length > failedAt, 'a request follows once the network is usable');
  assert.equal(syncer.status().error, null);
  assert.ok(syncer.status().lastSync);
});

test('app.js: online starts the pauses again and obeys a wait, and a hidden app asks nothing', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8').replace(/^\s*\/\/.*$|\s\/\/ .*$/gm, '').replace(/\s+/g, ' ');
  assert.ok(app.includes("window.addEventListener('online', () => { if (takenOver(storage.getItem(KEY))) return; if (document.visibilityState === 'hidden') return; if (app.state.settings.syncOn && app.cloud) app.startSync({ fresh: true, by: 'return' })"));
});
