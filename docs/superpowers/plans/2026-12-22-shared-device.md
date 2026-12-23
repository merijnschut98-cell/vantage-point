# Shared Device Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** When a second person signs in on a shared phone, nothing of the first person reaches the second person's account, and the first person loses nothing.

**Architecture:** The device remembers the owner of its progress (`settings.syncOwner`). The cloud layer and the syncer refuse everything unless the session's address is that owner. `createAccounts` in `src/core/syncer.js` handles sign-in, the question, the switch, sign-out and erase; `src/app.js` only wires it up. A switch is one write of the whole state, with a mark that lets the next start finish the clean-up.

**Tech Stack:** Vanilla JS ES modules, `node --test`, `tests/fixtures/fakedom.js`, Playwright for `e2e/account.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-22-shared-device-design.md`. Read it first; part 1 (the rule) and part 5 (the order) are what the reviewers check.

**About the code here.** It comes from a working version on `security-leave` at `edd1169`; `npm test` passed after each of the five tasks (2374, 2399, 2401, 2403, 2414 tests passed, 0 failures) and `e2e/account.mjs` after Task 4 and after Task 5. The diffs are the exact changes. If a later fix of Task 13 moved the lines, make the same change by hand and keep that fix. Still work test first: put in the tests, see them fail for the stated reason, then the code.

## Global Constraints

- Base: `security-leave`, after Task 13 is reviewed. Work in an own worktree. Tasks run one after the other: 1, 2, 3, 4, 5.
- The Global Constraints of `docs/superpowers/plans/2026-12-21-security-hardening.md` apply. In short: implementers never push, never bump `CACHE`, never contact Supabase, and use only `sk-ant-test`-style fake secrets.
- No database change and no new file under `src/`.
- Stored and synced text reaches the page as text nodes only. This includes addresses read from storage keys.
- Copy in `src/i18n.js` in both tables, with the same keys, exactly as given here.
- All five tasks go out in one push. Tasks 1 to 3 change nothing a learner sees. It is a push of its own, after Push D has been checked on a phone. Until then this work stays on its own branch: a push of the development branch puts everything on it live.
- Commit with the attribution lines of the session; no model names in the message body.

## Review Focus

1. **A sync under way while the owner changes.** Pull answered late, write answered late, `leaving()` answered late. Task 1, and `a sync of A that is under way when B takes over brings nothing over` in Task 2.
2. **Closed at any moment.** `the app closes at every step of the switch` in Task 2 closes at every write.
3. **An address that proves nothing.** Until 21 Dec `syncEmail` was stored when a mail was asked for. `before this fix B only asked for a mail on the phone of A` in Task 2.
4. **"Stored" when it is not.** `isStored` decides whether a copy may go. It must be true only after a write to the row of the present owner.
5. **Screens that write after the switch.** `closing` blocks `setState` and `go` until the page loads again. Task 4.
6. **Another tab with an older state.** It must load again before it saves anything, also when it was frozen and heard nothing. Task 5 replaces the `storage` listener of Task 4, which only saw a switch or an erase, and gives `resetConfirm` the list of owners instead of a number.

---

### Task 1: Pull and push follow the owner of the moment [sonnet build, opus review]

**Files:**
- Modify: `src/core/cloud.js`, `src/core/syncer.js`
- Test: `tests/cloud.test.js`, `tests/syncer.test.js`, `tests/vendor.test.js`

**Interfaces:**
- `createCloud({ expect })`: `expect()` is read when `pull` or `push` is called, not when the session comes back.
- `cloud.signOut()`: `{ ok: false, error: 'signout' }` while a session is still there, else `{ ok: true }`.
- `createSyncer({ ..., account = () => '', onStored = () => {} })`: `account()` names the owner; `onStored(state)` runs after each write that landed in the row of that owner, also from `leaving()`. A sync whose owner changed gives `{ ok: false, error: 'moved' }` and touches nothing.

- [ ] **Step 1: Write the failing tests.** Append:

```diff
diff --git a/tests/cloud.test.js b/tests/cloud.test.js
--- a/tests/cloud.test.js
+++ b/tests/cloud.test.js
@@ -221,3 +221,21 @@ test('pull gives the row its updated_at as the string it is, or null without a r
   assert.equal((await cloudWith(fakeSupabase({ row: { user_id: 'u1', state: {}, updated_at: rev } })).pull()).rev, rev);
   assert.equal((await cloudWith(fakeSupabase()).pull()).rev, null);
 });
+
+test('the account is the one of the moment of the call: a device that changes hands in between sends nothing', async () => {
+  for (const call of [(c) => c.push({ xp: 900 }), (c) => c.push({ xp: 900 }, 't1'), (c) => c.pull()]) {
+    let owner = 'a@example.com';
+    const fake = fakeSupabase({ user: { id: 'u2', email: 'b@example.com' } });
+    const cloud = createCloud({ load: async () => ({ createClient: () => fake }), url: 'https://x.supabase.co', key: 'pk', expect: () => owner });
+    const res = call(cloud);
+    owner = 'b@example.com';
+    assert.equal((await res).error, 'account');
+    assert.equal(fake.calls.length, 0);
+  }
+});
+
+test('signing out says so when the session is still there', async () => {
+  const kept = fakeSupabase();
+  assert.deepEqual(await cloudWith(kept).signOut(), { ok: false, error: 'signout' });
+  assert.equal((await cloudWith(fakeSupabase({ user: null })).signOut()).ok, true);
+});
diff --git a/tests/syncer.test.js b/tests/syncer.test.js
--- a/tests/syncer.test.js
+++ b/tests/syncer.test.js
@@ -489,3 +489,34 @@ test('a leave answered after a later sync does not set the updated_at back', asy
   assert.deepEqual(rounds(d.server.row.state), [1, 3]);
 });
 
+
+// Shared devices: the owner of the progress changes while a write is on its way. What that write stored belongs to
+// the old owner, so it must not count as stored for the new one.
+test('the owner changes during a write: it does not count as stored, in a sync and on leaving', async () => {
+  let owner = 'a';
+  let hold = null;
+  let writes = 0;
+  const stored = [];
+  const s = createSyncer({
+    cloud: { pull: async () => ({ ok: true, state: null, rev: 't0' }), push: async () => { writes += 1; if (hold) await hold; return { ok: true, written: true, rev: `t${writes}` }; } },
+    getState: () => defaultState(), setState: () => {}, account: () => owner, onStored: () => stored.push(owner),
+  });
+  await s.syncNow();
+  assert.deepEqual(stored, ['a']);
+  let go;
+  hold = new Promise((r) => { go = r; });
+  const leave = s.leaving();
+  owner = 'b';
+  go();
+  await leave;
+  assert.deepEqual(stored, ['a']);
+  assert.equal(await s.leaving(), null, 'the updated_at of the old owner is not used for the new one');
+  owner = 'a';
+  hold = new Promise((r) => { go = r; });
+  const sync = s.syncNow();
+  await new Promise((r) => setTimeout(r, 0));
+  owner = 'b';
+  go();
+  assert.deepEqual(await sync, { ok: false, error: 'moved' });
+  assert.deepEqual(stored, ['a']);
+});
diff --git a/tests/vendor.test.js b/tests/vendor.test.js
--- a/tests/vendor.test.js
+++ b/tests/vendor.test.js
@@ -253,3 +253,13 @@ test('LICENSES.md names both SDKs and how to rebuild them', () => {
   const text = read('LICENSES.md');
   for (const s of ['@supabase/supabase-js', '2.119.2', '@anthropic-ai/sdk', '0.133.0', 'bash scripts/vendor/build.sh']) assert.ok(text.includes(s), s);
 });
+
+test('signing out without a network removes the login from the device', async () => {
+  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(3600)) });
+  const { createClient } = await import('../src/vendor/supabase.js');
+  await withFetch(async () => { throw new TypeError('fetch failed'); }, async () => {
+    const cloud = createCloud({ load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }) });
+    assert.equal((await cloud.signOut()).ok, true);
+  });
+  assert.equal(storage.getItem(STORAGE_KEY), null);
+});
```

- [ ] **Step 2: Run** `node --test tests/cloud.test.js tests/syncer.test.js tests/vendor.test.js`. Expected: the two new cloud tests and the new syncer test fail. The vendor test passes at once: it records that the new client already removes the login without a network (M1).
- [ ] **Step 3: Implement.**

```diff
diff --git a/src/core/cloud.js b/src/core/cloud.js
--- a/src/core/cloud.js
+++ b/src/core/cloud.js
@@ -49,14 +49,16 @@ export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ?
   };
   // The session's user, or a refusal before any table call: no session, or a
   // session for another account than the confirmed one.
-  const account = async (c) => {
+  // want: the address `expect` named when the call was made, not when the session is read: a device that changes
+  // hands in between must not send the old state under the new address.
+  const account = async (c, want) => {
     const { data, error } = await c.auth.getSession();
     const u = (data.session || {}).user || null;
     // A refresh that failed for lack of network keeps the stored session, so
     // it is not a sign-out. The client repeats that answer for a minute.
     if (!u && error && error.name === 'AuthRetryableFetchError') return { refused: { ok: false, error: 'network' } };
     if (!u) return { refused: { ok: false, error: 'auth' } };
-    if (expect && !sameAccount(u.email, expect())) return { refused: { ok: false, error: 'account', email: u.email } };
+    if (expect && !sameAccount(u.email, want)) return { refused: { ok: false, error: 'account', email: u.email } };
     return { u };
   };
 
@@ -90,9 +92,9 @@ export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ?
       const u = await user(await get());
       return { ok: true, email: u ? u.email : null };
     }),
-    pull: () => safely(async () => {
+    pull: (want = expect && expect()) => safely(async () => {
       const c = await get();
-      const { u, refused } = await account(c);
+      const { u, refused } = await account(c, want);
       if (refused) return refused;
       const { data, error } = await c.from('progress').select('state, updated_at').eq('user_id', u.id).maybeSingle();
       if (error) return { ok: false, error: 'pull', detail: error.message };
@@ -105,9 +107,9 @@ export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ?
     // slip in between. Without it, a plain insert: it cannot replace a row.
     // written: false means the row is not the one expected and nothing was
     // changed; ok: false means the write was refused or failed.
-    push: (state, rev) => safely(async () => {
+    push: (state, rev, want = expect && expect()) => safely(async () => {
       const c = await get();
-      const { u, refused } = await account(c);
+      const { u, refused } = await account(c, want);
       if (refused) return refused;
       const table = c.from('progress');
       const row = syncable(state);
@@ -125,7 +127,8 @@ export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ?
     signOut: () => safely(async () => {
       const c = await get();
       await c.auth.signOut({ scope: 'local' }); // other devices stay signed in
-      return { ok: true };
+      // The client reports a failed request but may have dropped the session all the same: look, do not guess.
+      return (await user(c)) ? { ok: false, error: 'signout' } : { ok: true };
     }),
   };
 }
diff --git a/src/core/syncer.js b/src/core/syncer.js
--- a/src/core/syncer.js
+++ b/src/core/syncer.js
@@ -9,7 +9,9 @@ export const CODE_WINDOW_MS = 3600000;
 
 // onAccount(email): the cloud refused a session for another account than the
 // confirmed one; nothing was read or written.
-export function createSyncer({ cloud, getState, setState, now = Date.now, schedule = setTimeout, cancel = clearTimeout, onAuthLost = () => {}, onAccount = () => {} }) {
+// account(): whose progress is on the device. A sync that was under way when it changed stops there.
+// onStored(state): the row of that account now holds this state.
+export function createSyncer({ cloud, getState, setState, now = Date.now, schedule = setTimeout, cancel = clearTimeout, onAuthLost = () => {}, onAccount = () => {}, account = () => '', onStored = () => {} }) {
   let running = null;
   let timer = null;
   // True only while the last sync succeeded and no new one has started: only
@@ -26,13 +28,19 @@ export function createSyncer({ cloud, getState, setState, now = Date.now, schedu
     return res;
   };
 
+  // The account `rev` belongs to.
+  let revOf = '';
+  const moved = () => ({ ok: false, error: 'moved' });
+
   async function run() {
+    const who = account();
     inStep = false;
     let changed = false;
     // The write holds only if the row is still the one that was pulled. If it
     // is not, another device wrote: pull and merge again, at most twice more.
     for (let tries = 0; tries < WRITE_TRIES; tries += 1) {
       const pulled = await cloud.pull();
+      if (account() !== who) return moved();
       if (!pulled.ok) {
         if (pulled.error === 'auth') onAuthLost();
         return failed(pulled);
@@ -43,10 +51,13 @@ export function createSyncer({ cloud, getState, setState, now = Date.now, schedu
         changed = true;
       }
       const pushed = await cloud.push(merged, pulled.rev);
+      if (account() !== who) return moved();
       if (!pushed.ok) return failed(pushed);
       if (pushed.written === false) continue;
       inStep = true;
       rev = pushed.rev || null;
+      revOf = who;
+      onStored(merged);
       st.lastSync = now();
       st.error = null;
       return { ok: true, changed };
@@ -91,9 +102,13 @@ export function createSyncer({ cloud, getState, setState, now = Date.now, schedu
     // device wrote since, nothing changes. A skipped push loses nothing: the
     // state is saved on the device and the next sync merges it.
     leaving() {
-      if (!inStep || !rev) return Promise.resolve(null);
+      if (!inStep || !rev || account() !== revOf) return Promise.resolve(null);
       const seen = rev;
-      return cloud.push(getState(), seen).then((res) => {
+      const who = revOf;
+      const sent = getState();
+      return cloud.push(sent, seen).then((res) => {
+        if (account() !== who) return res;
+        if (res.ok && res.written) onStored(sent);
         // A sync that ran meanwhile knows a newer one.
         if (res.ok && res.written && rev === seen) rev = res.rev;
         return res;
```

- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/core/cloud.js src/core/syncer.js tests/cloud.test.js tests/syncer.test.js tests/vendor.test.js && git commit -m "A sync stops when the progress on the device changes hands"`.

---

### Task 2: Whose progress is on this device [sonnet build, opus review]

**Files:**
- Modify: `src/core/syncer.js`
- Create: `tests/shareddevice.test.js`, `tests/storedkeys.test.js`

**Interfaces** (all exported from `src/core/syncer.js`):
- `UNKNOWN` (`'?'`); `ownerOf(state)`: an address, `UNKNOWN` or `''`.
- `printOf(state)`, `isStored(state)`, `hasProgress(state)`, `freshState(state, email, at)`.
- `listKept(store)`: `[{ key, owner, state }]`, `owner` `''` when unknown; `keepAside(store, state, at)`: true once the copy is read back equal; `removeLeftovers(store, all)`.
- `createAccounts(deps)`: `{ closing, ask(email, verified), signedIn(email), turnOff(), erase(), stored(state), boot(), kept(), takeBack(key) }`. `signedIn` resolves `'same'` when the caller goes on with the first sync, else `'fresh'`, `'add'`, `'no'` or `'failed'`. `askWhose({ email, owner, stored })` resolves `'fresh'`, `'add'` or `'no'`.
- New settings, never synced: `syncOwner`, `syncPrint`, `leftovers: { at, all? }`. Do not add them to `defaultState()` or `load()`: the tests with frozen older clients compare those.
- New storage key: `spraakwater:v1:kept:<address>`, or `spraakwater:v1:kept:?<time>` for an unknown owner.

- [ ] **Step 1: Write the failing tests.** Create `tests/shareddevice.test.js`. The first two tests are the reproduction of I3, in both directions.

```js
// Two people, one phone (I3): the real cloud layer, syncer, merge and storage over a stand-in server with a row per
// account. "Reload" builds everything again from what is in the storage, as a closed app does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCloud } from '../src/core/cloud.js';
import { createSyncer, createAccounts, ownerOf, printOf, hasProgress, isStored, listKept, UNKNOWN } from '../src/core/syncer.js';
import { load, save, defaultState, importBackup, KEY } from '../src/core/storage.js';
import { createRecordings, memoryAdapter } from '../src/core/recordings.js';

const A = 'a@example.com';
const B = 'b@example.com';
const round = (ts, transcript) => ({ ts, drill: 'minute', transcript, metrics: { words: 9, fillerRate: 1 } });
const SALARY = { id: 'e1', date: '2026-12-24', type: 'other', text: 'Salary talk with my boss', reflection: null };
const stateA = (settings = {}) => ({ ...defaultState(), onboarded: true, xp: 900, history: [round(1, 'secret of A')], events: [SALARY], settings: { ...defaultState().settings, lang: 'en', apiKey: 'sk-ant-test', context: 'work of A', remind: true, ...settings } });

function memory(seed = {}) {
  const m = new Map(Object.entries(seed));
  const s = {
    full: false,
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { if (s.full && (s.full === true || k.includes(s.full))) throw new Error('QuotaExceededError'); m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
  };
  return s;
}

function world({ state, rows = {}, session = null }) {
  const store = memory(state ? { [KEY]: JSON.stringify(state) } : {});
  if (session) store.setItem('sb-x-auth-token', session);
  const server = { rows: Object.fromEntries(Object.entries(rows).map(([k, v], i) => [k, { state: v, updated_at: `t${i}` }])), n: 100, offline: false, hold: null, writes: [] };
  const adapter = memoryAdapter();
  const recordings = createRecordings(adapter);
  const w = { store, server, recordings, adapter, asked: [], confirmed: [], said: [], restarts: 0, answer: 'fresh', yes: true, crash: null };
  const down = { data: null, error: { message: 'fetch failed' } };
  const client = {
    auth: {
      getSession: async () => { const e = store.getItem('sb-x-auth-token'); return { data: { session: e ? { user: { id: e, email: e } } : null }, error: null }; },
      signOut: async () => { store.removeItem('sb-x-auth-token'); return { error: server.offline ? { message: 'fetch failed' } : null }; },
    },
    from: () => ({
      select: () => ({ eq: (_c, id) => ({ maybeSingle: async () => {
        const row = server.rows[id];
        if (server.hold) await server.hold;
        return server.offline ? down : { data: row ? structuredClone(row) : null, error: null };
      } }) }),
      insert: (r) => ({ select: async () => {
        if (server.offline) return down;
        if (server.rows[r.user_id]) return { data: null, error: { code: '23505' } };
        server.n += 1; server.writes.push(r.user_id);
        server.rows[r.user_id] = { state: structuredClone(r.state), updated_at: `t${server.n}` };
        return { data: [{ updated_at: `t${server.n}` }], error: null };
      } }),
      update: (patch) => {
        const where = {};
        const q = { eq: (c, v) => { where[c] = v; return q; }, select: async () => {
          if (server.offline) return down;
          const row = server.rows[where.user_id];
          if (!row || row.updated_at !== where.updated_at) return { data: [], error: null };
          server.n += 1; server.writes.push(where.user_id);
          server.rows[where.user_id] = { state: structuredClone(patch.state), updated_at: `t${server.n}` };
          return { data: [{ updated_at: `t${server.n}` }], error: null };
        } };
        return q;
      },
    }),
  };
  // As app.js wires it.
  w.start = () => {
    const app = { state: load(store) };
    w.app = app;
    const write = (s) => { app.state = s; return save(store, s); };
    app.setState = (s, fromSync) => { if (w.accounts.closing) return; write(s); if (!fromSync) w.dirty = true; };
    const cloud = createCloud({ load: async () => ({ createClient: () => client }), expect: () => ownerOf(app.state) });
    w.syncer = createSyncer({
      cloud, getState: () => app.state, setState: (s) => app.setState(s, true), account: () => ownerOf(app.state),
      onStored: (s) => w.accounts.stored(s), onAccount: (e) => { if (app.state.settings.syncOn) w.last = w.accounts.ask(e); },
      schedule: () => 0, cancel: () => {},
    });
    w.accounts = createAccounts({
      store, getState: () => app.state, write, cloud, syncer: w.syncer, sync: () => w.syncer.syncNow(), recordings,
      askWhose: async (q) => { w.asked.push(q); return typeof w.answer === 'function' ? w.answer(q) : w.answer; },
      confirmAccount: async (e) => { w.confirmed.push(e); return w.yes; },
      say: (k) => w.said.push(k), restart: () => { w.restarts += 1; }, now: () => 5000, wait: () => new Promise(() => {}),
    });
    w.booted = w.accounts.boot();
    return w;
  };
  // Close and open the app: a sync that is on starts, as in app.js.
  w.reload = async () => { w.start(); await w.booted; if (w.app.state.settings.syncOn) { await w.syncer.syncNow(); await w.last; } };
  // A right code: the client stores the session first, then the app hears of it.
  w.signIn = async (email) => {
    store.setItem('sb-x-auth-token', email);
    const r = await w.accounts.signedIn(email);
    if (r === 'same') { const s = await w.syncer.syncNow(); if (s.ok) app(w).setState(on(w), true); }
    if (w.restarts) { w.restarts = 0; await w.reload(); }
    return r;
  };
  const app = (x) => x.app;
  const on = (x) => ({ ...x.app.state, settings: { ...x.app.state.settings, syncOn: true } });
  w.play = (ts, text) => w.app.setState({ ...w.app.state, xp: w.app.state.xp + 10, history: [round(ts, text), ...w.app.state.history] });
  w.row = (e) => (server.rows[e] ? server.rows[e].state : null);
  w.everything = () => JSON.stringify(Array.from({ length: store.length }, (_, i) => [store.key(i), store.getItem(store.key(i))]));
  return w.start();
}
const rowB = () => ({ ...defaultState(), onboarded: true, xp: 10, history: [round(50, 'words of B')] });
const texts = (s) => s.history.map((e) => e.transcript).sort();

test('I3: A turns sync off, B signs in: nothing of A reaches B, and all of A is in the row of A', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  assert.equal(await w.signIn(A), 'same');
  w.play(2, 'last words of A');
  await w.accounts.turnOff();
  assert.deepEqual(texts(w.row(A)), ['last words of A', 'secret of A']);
  assert.equal(await w.signIn(B), 'fresh');
  assert.deepEqual(w.asked, [{ email: B, owner: A, stored: true }]);
  assert.deepEqual(texts(w.row(B)), ['words of B']);
  assert.equal(w.row(B).xp, 10);
  assert.deepEqual(w.row(B).events, []);
  assert.deepEqual(texts(w.app.state), ['words of B']);
  assert.deepEqual(listKept(w.store), []);
  for (const s of ['secret of A', 'Salary', 'sk-ant-test', 'work of A']) assert.equal(w.everything().includes(s), false, s);
});

test('I3 the other way: A comes back and gets only A, and B keeps B', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  await w.signIn(A); await w.accounts.turnOff(); await w.signIn(B);
  w.play(60, 'more of B');
  await w.accounts.turnOff();
  assert.equal(await w.signIn(A), 'fresh');
  assert.deepEqual(texts(w.app.state), ['secret of A']);
  assert.equal(w.app.state.xp, 900);
  assert.deepEqual(texts(w.row(A)), ['secret of A']);
  assert.deepEqual(texts(w.row(B)), ['more of B', 'words of B']);
});

test('what A did without a network is set aside, and comes back only with A', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  await w.signIn(A);
  w.server.offline = true;
  w.play(2, 'offline words of A');
  await w.accounts.turnOff();
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  w.server.offline = false;
  await w.signIn(B);
  assert.equal(w.asked[0].stored, false);
  assert.deepEqual(w.accounts.kept().map((k) => k.owner), [A]);
  const copy = w.accounts.kept()[0].state;
  for (const k of ['settings', 'ui', 'plan']) assert.equal(k in copy, false);
  assert.equal(JSON.stringify(w.row(B)).includes('of A'), false);
  await w.reload();
  assert.equal(JSON.stringify(w.row(B)).includes('of A'), false);
  await w.accounts.turnOff();
  await w.signIn(A);
  assert.deepEqual(texts(w.row(A)), ['offline words of A', 'secret of A']);
  assert.deepEqual(w.row(A).events, [SALARY]);
  assert.deepEqual(listKept(w.store), []);
});

test('closed, reloaded or offline with the question open: nothing moves, and it is asked again', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [A]: stateA(), [B]: rowB() } });
  w.answer = () => new Promise(() => {}); // never answered
  w.store.setItem('sb-x-auth-token', B);
  w.accounts.signedIn(B);
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(w.asked.length, 1);
  await w.syncer.syncNow();
  assert.equal(await w.syncer.leaving(), null);
  const again = async () => { w.last = null; w.start(); await w.syncer.syncNow(); await new Promise((r) => setTimeout(r, 0)); };
  await again();
  w.server.offline = true;
  await again();
  assert.equal(w.asked.length, 3);
  assert.deepEqual(w.server.writes, []);
  assert.deepEqual(texts(w.app.state), ['secret of A']);
  assert.equal(ownerOf(w.app.state), A);
});

test('cancel: B is signed out, the progress stays with A, and B is asked again next time', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
  w.answer = 'no';
  assert.equal(await w.signIn(B), 'no');
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  assert.equal(w.app.state.settings.syncOn, false);
  assert.equal(ownerOf(w.app.state), A);
  assert.deepEqual(w.server.writes, []);
  await w.signIn(B);
  assert.equal(w.asked.length, 2);
});

test('add: both are in the account of B, and what A had not stored stays set aside for A', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  w.answer = 'add';
  assert.equal(await w.signIn(B), 'add');
  assert.deepEqual(texts(w.row(B)), ['secret of A', 'words of B']);
  assert.equal(ownerOf(w.app.state), B);
  assert.equal(w.app.state.settings.apiKey, 'sk-ant-test');
  assert.equal(w.row(A), null);
  assert.deepEqual(w.accounts.kept().map((k) => k.owner), [A]);
});

test('a first sign-in ever, and the same person again: no question', async () => {
  const w = world({ state: stateA() });
  assert.equal(await w.signIn(A), 'same');
  assert.equal(ownerOf(w.app.state), A);
  await w.accounts.turnOff();
  w.play(2, 'without sync');
  assert.equal(await w.signIn(' A@Example.com '.trim()), 'same');
  assert.deepEqual(w.asked, []);
  assert.deepEqual(w.confirmed, []);
});

test('no progress on the device: no question, and the key of A is gone', async () => {
  const w = world({ state: { ...defaultState(), settings: { ...defaultState().settings, apiKey: 'sk-ant-test', syncOwner: A, syncEmail: A } } });
  assert.equal(await w.signIn(B), 'fresh');
  assert.deepEqual(w.asked, []);
  assert.equal(w.everything().includes('sk-ant-test'), false);
});

test('a device from before this fix: sync on knows its owner, sync off does not', () => {
  const own = (settings) => ownerOf({ settings });
  assert.equal(own({ syncOn: true, syncEmail: ' A@Example.com ' }), A);
  assert.equal(own({ syncOn: false, syncEmail: A }), UNKNOWN);
  assert.equal(own({ syncOn: true, syncEmail: '' }), UNKNOWN);
  assert.equal(own({ syncOn: false, syncEmail: '' }), '');
  assert.equal(own({}), '');
  assert.equal(own({ syncOn: true, syncEmail: B, syncOwner: A }), A);
});

test('before this fix B only asked for a mail on the phone of A: B is still asked, and A can take it back', async () => {
  const w = world({ state: stateA({ syncOn: false, syncEmail: B }), rows: { [B]: rowB(), [A]: null } });
  delete w.server.rows[A];
  assert.equal(await w.signIn(B), 'fresh');
  assert.deepEqual(w.asked, [{ email: B, owner: '', stored: false }]);
  assert.deepEqual(texts(w.row(B)), ['words of B']);
  await w.reload();
  assert.deepEqual(texts(w.row(B)), ['words of B']);
  const [k] = w.accounts.kept();
  assert.equal(k.owner, '');
  await w.accounts.turnOff();
  await w.signIn(A);
  assert.equal(w.accounts.takeBack(w.accounts.kept()[0].key), true);
  await w.syncer.syncNow();
  assert.deepEqual(texts(w.row(A)), ['secret of A']);
  assert.deepEqual(w.accounts.kept(), []);
});

test('an unknown owner stays unknown over a reload with the question open', async () => {
  const w = world({ state: stateA({ syncOn: false, syncEmail: B }), rows: { [B]: rowB() } });
  w.answer = () => new Promise(() => {});
  w.store.setItem('sb-x-auth-token', B);
  w.accounts.signedIn(B);
  await new Promise((r) => setTimeout(r, 0));
  w.start();
  await w.syncer.syncNow();
  assert.equal(ownerOf(w.app.state), UNKNOWN);
  assert.equal(w.asked.length, 2);
  assert.deepEqual(w.server.writes, []);
});

test('an old session of another account: the same question', async () => {
  const w = world({ state: stateA({ syncOn: true, syncEmail: A }), rows: { [B]: rowB() }, session: B });
  await w.reload();
  assert.deepEqual(w.asked, [{ email: B, owner: A, stored: false }]);
  assert.equal(w.restarts, 1);
  await w.reload();
  assert.deepEqual(texts(w.row(B)), ['words of B']);
});

test('the app closes at every step of the switch: never a mix, never a loss', async () => {
  // Every write to the storage is a moment to close the app: replay the switch up to the nth write.
  let total = Infinity;
  for (let n = 0; n <= total; n += 1) {
    const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
    await w.recordings.save({ id: 3, ts: 3, drill: 'minute' }, 'audio of A');
    w.store.setItem(`${KEY}:backup`, 'old state of A');
    w.store.setItem('sb-x-auth-token', B);
    let writes = 0;
    const { setItem, removeItem } = w.store;
    const cut = (fn) => (...a) => { if (writes >= n) throw new Error('closed'); writes += 1; fn(...a); };
    w.store.setItem = cut(setItem); w.store.removeItem = cut(removeItem);
    const { clear } = w.adapter;
    w.adapter.clear = async () => { if (writes >= n) throw new Error('closed'); writes += 1; await clear(); };
    await w.accounts.signedIn(B).catch(() => {});
    if (writes < n) total = n;
    w.store.setItem = setItem; w.store.removeItem = removeItem; w.adapter.clear = clear;
    // Open again, twice: the question comes back if it was not finished, and is answered the same way.
    await w.reload(); await w.reload(); await w.reload();
    // Closed before anything was stored: the phone is as it was, and B signs in again.
    if (ownerOf(w.app.state) !== B) { assert.equal(w.asked.length, 1); assert.deepEqual(texts(w.app.state), ['secret of A']); await w.signIn(B); }
    assert.deepEqual(texts(w.row(B)), ['words of B'], `row of B, closed at write ${n}`);
    assert.deepEqual(texts(w.app.state), ['words of B'], `device, closed at write ${n}`);
    assert.deepEqual(w.accounts.kept().map((k) => texts(k.state)), [['secret of A']], `copy, closed at write ${n}`);
    assert.equal(w.store.getItem(`${KEY}:backup`), null);
    assert.equal((await w.recordings.list()).length, 0);
    assert.equal(w.adapter.audioCount(), 0);
  }
  assert.ok(total > 3 && total < 30, `${total} moments`);
});

test('a sync of A that is under way when B takes over brings nothing over', async () => {
  const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }), rows: { [A]: stateA(), [B]: rowB() }, session: A });
  let go;
  w.server.hold = new Promise((r) => { go = r; });
  const old = w.syncer.syncNow();
  await new Promise((r) => setTimeout(r, 0));
  w.store.setItem('sb-x-auth-token', B);
  await w.accounts.signedIn(B);
  go();
  assert.deepEqual(await old, { ok: false, error: 'moved' });
  assert.deepEqual(w.app.state.history, []);
  w.server.hold = null;
  await w.reload();
  assert.deepEqual(texts(w.row(B)), ['words of B']);
});

test('no room for the copy: the switch does not happen and nothing is lost', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  w.store.full = ':kept:';
  assert.equal(await w.signIn(B), 'failed');
  assert.deepEqual(w.said, ['whoseFailed']);
  assert.deepEqual(texts(w.app.state), ['secret of A']);
  assert.deepEqual(texts(load(w.store)), ['secret of A']);
  assert.deepEqual(w.server.writes, []);
  w.store.full = false;
  await w.reload();
  assert.equal(w.asked.length, 2);
});

test('erase everything: progress, copies, recordings and the login go; the row stays; a sync under way brings nothing back', async () => {
  const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }), rows: { [A]: stateA() }, session: A });
  await w.recordings.save({ id: 3, ts: 3, drill: 'minute' }, 'audio');
  w.store.setItem(`${KEY}:kept:${B}`, JSON.stringify(rowB()));
  w.store.setItem('spraakwater:corrupt:1', 'x'); w.store.setItem('vp:testgen:flags:v1', '[]'); w.store.setItem('vp:filmMuted', '1');
  let go;
  w.server.hold = new Promise((r) => { go = r; });
  const old = w.syncer.syncNow();
  await new Promise((r) => setTimeout(r, 0));
  await w.accounts.erase();
  go(); await old;
  assert.equal(w.restarts, 1);
  assert.deepEqual(Array.from({ length: w.store.length }, (_, i) => w.store.key(i)).sort(), [KEY, 'vp:filmMuted']);
  assert.equal(hasProgress(load(w.store)), false);
  assert.equal(ownerOf(load(w.store)), '');
  assert.equal(w.app.state.settings.leftovers, undefined);
  assert.equal((await w.recordings.list()).length, 0);
  assert.equal(w.row(A).xp, 900);
});

test('a recording B makes before the cleaning is done survives it', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOwner: B, syncEmail: B, leftovers: { at: 5000 } } } });
  await w.booted;
  assert.equal(w.app.state.settings.leftovers, undefined);
  w.app.state = { ...w.app.state, settings: { ...w.app.state.settings, leftovers: { at: 5000 } } };
  save(w.store, w.app.state);
  await w.recordings.save({ id: 3, ts: 3 }, 'old'); await w.recordings.save({ id: 6000, ts: 6000 }, 'new');
  w.start(); await w.booted;
  assert.deepEqual((await w.recordings.list()).map((r) => r.id), [6000]);
});

test('the fingerprint: same after a save and a load, another key order and a new day; other after a round', () => {
  const s = load(memory({ [KEY]: JSON.stringify(stateA()) }));
  const p = printOf(s);
  const m = memory(); save(m, s);
  assert.equal(printOf(load(m)), p);
  assert.equal(printOf(Object.fromEntries(Object.entries(s).reverse())), p);
  assert.equal(printOf({ ...s, quests: { day: '2026-12-23', items: [] }, freezes: 1, streak: { count: 0, lastDay: null } }), p);
  assert.notEqual(printOf({ ...s, history: [round(9, 'x'), ...s.history] }), p);
  assert.equal(isStored(s), false);
  assert.equal(hasProgress(load(memory())), false);
  assert.equal(hasProgress(load(memory({ [KEY]: '{}' }))), false);
  assert.equal(hasProgress(s), true);
  assert.equal(hasProgress({ ...defaultState(), events: [SALARY] }), true);
});

test('a restored backup brings its own owner', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOn: true, syncOwner: B, syncEmail: B } }, rows: { [B]: rowB() }, session: B });
  assert.equal(importBackup(w.store, JSON.stringify(stateA({ syncOn: true, syncEmail: A }))).ok, true);
  w.answer = 'no';
  await w.reload();
  assert.deepEqual(w.asked, [{ email: B, owner: A, stored: false }]);
  assert.deepEqual(texts(w.row(B)), ['words of B']);
});

test('a backup restored while a sync is under way: the row of the old owner does not come in', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOn: true, syncOwner: B, syncEmail: B } }, rows: { [B]: { ...rowB(), history: [round(51, 'only in the row of B')] } }, session: B });
  let go;
  w.server.hold = new Promise((r) => { go = r; });
  const old = w.syncer.syncNow();
  await new Promise((r) => setTimeout(r, 0));
  w.app.setState(stateA({ syncOwner: A, syncEmail: A }), true); // what importJson does
  go();
  assert.equal((await old).error, 'moved');
  assert.deepEqual(texts(w.app.state), ['secret of A']);
});

test('leaving the app stores too, so a switch right after it sets nothing aside', async () => {
  const w = world({ state: stateA() });
  await w.signIn(A);
  w.play(2, 'just before leaving');
  assert.equal(isStored(w.app.state), false);
  await w.syncer.leaving();
  assert.equal(isStored(w.app.state), true);
});

test('add without a network: what the row of A holds does not count as stored for B', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  await w.signIn(A);
  await w.accounts.turnOff();
  assert.equal(isStored(w.app.state), true);
  w.answer = 'add';
  w.server.offline = true;
  await w.signIn(B);
  assert.equal(ownerOf(w.app.state), B);
  assert.equal(isStored(w.app.state), false);
});

test('recordings that could not be cleared: tried again at the next start, and the login made since then stays', async () => {
  const w = world({ state: stateA() });
  await w.recordings.save({ id: 3, ts: 3 }, 'audio of A');
  const { clear } = w.adapter;
  w.adapter.clear = async () => { throw new Error('blocked'); };
  await w.accounts.erase();
  assert.deepEqual(w.app.state.settings.leftovers, { at: 5000 });
  w.start(); await w.booted;
  await w.signIn(B);
  w.adapter.clear = clear;
  await w.reload();
  assert.equal(w.store.getItem('sb-x-auth-token'), B);
  assert.equal(w.app.state.settings.leftovers, undefined);
  assert.equal((await w.recordings.list()).length, 0);
});
```

Create `tests/storedkeys.test.js`:

```js
// Everything the app stores on a device has a rule for when the phone changes hands (design 2026-12-22, part 3).
// A new key fails here until someone decides: a person's (removeLeftovers clears it) or the device's (it stays).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { removeLeftovers } from '../src/core/syncer.js';

const PERSON = ['spraakwater:v1:backup', 'spraakwater:corrupt:1', 'vp:testgen:v1', 'vp:testgen:flags:v1', 'vp-flame-grew'];
const ONLY_ERASE = ['spraakwater:v1:kept:a@example.com', 'sb-x-auth-token'];
const DEVICE = ['vp:filmMuted', 'vp:filmSpeed', 'spraakwater:micTrack'];
const STATE = ['spraakwater:v1']; // replaced as a whole
const OTHER = ['spraakwater-meta', 'vantage-recordings', 'vantage-films', 'vp-figure', 'vp-film']; // caches, IndexedDB, frame messages

test('no stored key without a rule', () => {
  const src = new URL('../src/', import.meta.url);
  const files = ['app.js', ...['core', 'ui'].flatMap((d) => readdirSync(new URL(`${d}/`, src)).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`))];
  const known = new Set([...PERSON, ...DEVICE, ...STATE, ...OTHER, 'spraakwater:corrupt:', 'vp:testgen:']);
  const found = new Set();
  for (const f of files) for (const m of readFileSync(new URL(f, src), 'utf8').matchAll(/['`]((?:vp[:-]|spraakwater[:-]|vantage-(?!point))[A-Za-z0-9:-]*)/g)) found.add(m[1]);
  assert.deepEqual([...found].filter((k) => !known.has(k)), []);
});

test('a switch clears what is a person\'s, erase everything also the copies and the login, neither the device\'s', () => {
  for (const all of [false, true]) {
    const m = new Map([...PERSON, ...ONLY_ERASE, ...DEVICE, ...STATE].map((k) => [k, 'x']));
    removeLeftovers({ get length() { return m.size; }, key: (i) => [...m.keys()][i], removeItem: (k) => { m.delete(k); } }, all);
    assert.deepEqual([...m.keys()], [...(all ? [] : ONLY_ERASE), ...DEVICE, ...STATE]);
  }
});
```

- [ ] **Step 2: Run** `node --test tests/shareddevice.test.js tests/storedkeys.test.js`. Expected: FAIL, `createAccounts` and `removeLeftovers` are not exported.
- [ ] **Step 3: Implement.** Replace the import line at the top of `src/core/syncer.js`:

```js
import { mergeStates, syncable } from './sync.js';
import { KEY, defaultState } from './storage.js';
```

Append to the end of the file:

```js
// ---- Whose progress is on this device (shared phones) ----
// One rule keeps two people apart: a pull or a push happens only when the session's address is the owner of the
// progress on the device. Only a sign-in, or an answer to the question, changes the owner.
// It lives in this file, not in a new one: a new module is missing on a phone whose update was cut short.

// Progress is there, but whose is not certain. Never equal to an address.
export const UNKNOWN = '?';
const address = (v) => (typeof v === 'string' ? v.trim().toLowerCase() : '');

// An address, UNKNOWN, or '' (nobody signed in here yet). A state from before syncOwner: a device that syncs belongs
// to that address; with sync off the address proves nothing, older versions stored it when the mail was asked for.
export function ownerOf(state) {
  const s = state.settings || {};
  if (typeof s.syncOwner === 'string') return address(s.syncOwner);
  const email = address(s.syncEmail);
  if (s.syncOn) return email || UNKNOWN;
  return email ? UNKNOWN : '';
}

// The same value gives the same text, whatever the order of its keys (the database reorders them).
const canon = (v) => (Array.isArray(v) ? v.map(canon)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
// These change with the calendar, without anyone practising.
const BY_DATE = ['quests', 'freezes', 'freezeLog', 'streak'];
const NOT_WORK = [...BY_DATE, 'version', 'onboarded', 'weekly', 'dailyGoal'];
const textOf = (state, without) => {
  const s = syncable(state);
  for (const k of without) delete s[k];
  return JSON.stringify(canon(JSON.parse(JSON.stringify(s))));
};

// A short fingerprint of the progress (cyrb53 and the length).
export function printOf(state) {
  const text = textOf(state, BY_DATE);
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return `${text.length}.${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`;
}

export const hasProgress = (state) => textOf(state, NOT_WORK) !== textOf(defaultState(), NOT_WORK);
// True only when the owner's cloud row took exactly this progress.
export const isStored = (state) => !!state.settings.syncPrint && state.settings.syncPrint === printOf(state);

// A clean start for `email` ('' after "erase everything"). Language and theme belong to the screen, not the person.
export function freshState(state, email, at) {
  const base = defaultState();
  const { lang, theme } = state.settings;
  return { ...base, settings: { ...base.settings, lang, theme, syncEmail: email, syncOwner: email, syncOn: email !== '', leftovers: { at, all: email === '' } } };
}

// Progress set aside for someone else, until it is back with its owner.
const KEPT = `${KEY}:kept:`;
const keysOf = (store) => {
  const out = [];
  try { for (let i = 0; i < store.length; i += 1) out.push(store.key(i)); } catch { /* blocked */ }
  return out.filter((k) => typeof k === 'string');
};
const drop = (store, key) => { try { store.removeItem(key); } catch { /* blocked */ } };

// [{ key, owner, state }], owner '' when it is unknown. An unreadable copy is left alone and not listed.
export function listKept(store) {
  return keysOf(store).filter((k) => k.startsWith(KEPT)).flatMap((key) => {
    try {
      const state = JSON.parse(store.getItem(key));
      if (!state || typeof state !== 'object' || Array.isArray(state)) return [];
      const name = key.slice(KEPT.length);
      return [{ key, owner: /^\?\d+$/.test(name) ? '' : name, state }];
    } catch { return []; }
  });
}

// True once the copy is certainly on the device.
export function keepAside(store, state, at) {
  const owner = ownerOf(state);
  const old = listKept(store).find((k) => k.owner === owner);
  const all = syncable(owner !== UNKNOWN && old ? mergeStates(state, old.state) : state);
  const text = JSON.stringify(all);
  const key = KEPT + (owner === UNKNOWN ? UNKNOWN + at : owner);
  if (owner === UNKNOWN && listKept(store).some((k) => !k.owner && JSON.stringify(k.state) === text)) return true;
  try { store.setItem(key, text); return store.getItem(key) === text; } catch { return false; }
}

// What else of a person is in localStorage. `all` (erase everything): also copies set aside and the login.
export function removeLeftovers(store, all) {
  const mine = (k) => k === `${KEY}:backup` || k === 'vp-flame-grew' || k.startsWith('spraakwater:corrupt:') || k.startsWith('vp:testgen:')
    || (all && (k.startsWith(KEPT) || k.startsWith('sb-')));
  for (const k of keysOf(store).filter(mine)) drop(store, k);
}

// What happens when an account signs in, out, or meets someone else's progress.
// write(state): keep it in memory and on the device, without queueing a sync; false when it could not be stored.
// askWhose and confirmAccount: the two sheets. sync(): start a sync. say(key): a toast. restart(): load the page again.
// Between the write in startOver and the restart `closing` is true: the screens still hold the previous person's data.
export function createAccounts({ store, getState, write, cloud, syncer, sync, recordings, askWhose, confirmAccount, say = () => {}, restart = () => {}, now = Date.now, wait = (ms) => new Promise((r) => { setTimeout(r, ms); }) }) {
  let closing = false;
  let asking = null;
  const set = (patch) => { const s = getState(); return write({ ...s, settings: { ...s.settings, ...patch } }); };

  // Progress set aside for the present owner comes back. Written first, removed after.
  function adopt() {
    const owner = ownerOf(getState());
    if (owner === '' || owner === UNKNOWN) return;
    for (const k of listKept(store)) if (k.owner === owner) takeBack(k);
  }
  function takeBack(k) {
    if (!write(mergeStates(getState(), k.state))) return false;
    drop(store, k.key);
    return true;
  }

  function claim(email, on) {
    const s = getState();
    const { syncPending, ...ui } = s.ui || {};
    const print = ownerOf(s) === email ? s.settings.syncPrint : '';
    if (!write({ ...s, ui, settings: { ...s.settings, syncEmail: email, syncOwner: email, syncPrint: print || '', syncOn: on } })) return false;
    adopt();
    return true;
  }

  // After the write in startOver, and at the next start when the app closed before it was done.
  async function tidy() {
    const mark = getState().settings.leftovers;
    if (!mark || !Number.isFinite(mark.at)) return;
    removeLeftovers(store, mark.all === true);
    if (mark.all) set({ leftovers: { at: mark.at } });
    if (recordings.available) {
      const list = await recordings.list();
      const old = list.filter((r) => r.ts < mark.at);
      let done = true;
      if (old.length === list.length) done = await recordings.clear();
      else for (const r of old) done = (await recordings.remove(r.id)) && done;
      if (!done) return; // tried again at the next start
    }
    set({ leftovers: undefined });
  }

  async function startOver(email) {
    const s = getState();
    const login = !!(s.settings.syncOn || s.settings.syncEmail);
    closing = true;
    if (!write(freshState(s, email, now()))) { write(s); closing = false; return false; }
    if (email === '' && login) await Promise.race([cloud.signOut(), wait(3000)]);
    await Promise.race([tidy(), wait(3000)]);
    restart();
    return true;
  }

  async function off() {
    set({ syncOn: false }); // first: nothing may ask or sync while the sign-out runs
    // Without a network and with a token that has run out, the client tries for 25 seconds.
    await Promise.race([cloud.signOut(), wait(3000)]);
  }

  async function decide(email, verified) {
    const from = ownerOf(getState());
    let answer = verified ? 'yes' : null;
    if (from !== '' && hasProgress(getState())) {
      answer = await askWhose({ email, owner: from === UNKNOWN ? '' : from, stored: isStored(getState()) });
    } else if (!verified) answer = (await confirmAccount(email)) ? 'yes' : 'no';
    if (answer === 'yes') answer = from === '' || from === UNKNOWN ? 'add' : 'fresh';
    if (answer !== 'add' && answer !== 'fresh') {
      await off();
      say('syncSignedOut');
      return 'no';
    }
    // Read again: the state may have moved while the question was open.
    const s = getState();
    const known = from !== '' && from !== UNKNOWN;
    if (hasProgress(s) && !isStored(s) && (answer === 'fresh' || known) && !keepAside(store, s, now())) { say('whoseFailed'); return 'failed'; }
    const ok = answer === 'fresh' ? await startOver(email) : claim(email, true);
    if (!ok) { say('whoseFailed'); return 'failed'; }
    if (answer === 'add') await sync();
    return answer;
  }

  const ask = (email, verified = false) => {
    if (!asking) asking = decide(address(email), verified).finally(() => { asking = null; });
    return asking;
  };

  return {
    get closing() { return closing; },
    ask,
    // A code was right. 'same': go on with the first sync; anything else: the question was asked and answered.
    signedIn(email) {
      const to = address(email);
      const from = ownerOf(getState());
      if (from === '' || from === to) { claim(to, !!getState().settings.syncOn); return Promise.resolve('same'); }
      // On before the question, with the old owner still there: every pull and push is refused, and after a restart the
      // first sync is refused too and asks again.
      const s = getState();
      const { syncPending, ...ui } = s.ui || {};
      write({ ...s, ui, settings: { ...s.settings, syncOn: true } });
      return ask(to, true);
    },
    // One last sync while the login is still there, so that nothing has to be set aside later.
    async turnOff() {
      set({ syncOn: false });
      await Promise.race([syncer.syncNow({ fresh: true }), wait(5000)]);
      await off();
    },
    async erase() { if (!(await startOver(''))) say('whoseFailed'); },
    // The row of the owner now holds this state.
    stored(state) {
      const print = printOf(state);
      if (getState().settings.syncPrint !== print) set({ syncPrint: print });
    },
    // At every start and after a restored backup, before the first sync.
    boot() {
      if (typeof getState().settings.syncOwner !== 'string') {
        const owner = ownerOf(getState());
        if (owner) set({ syncOwner: owner });
      }
      adopt();
      return tidy();
    },
    // Copies of others, or of an unknown person, for the line in Settings.
    kept: () => listKept(store).filter((k) => k.owner !== ownerOf(getState())),
    takeBack(key) {
      const k = listKept(store).find((x) => x.key === key && !x.owner);
      return !!k && takeBack(k);
    },
  };
}
```

- [ ] **Step 4: Run** `node --test tests/shareddevice.test.js tests/storedkeys.test.js`, then `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Check three guards by hand**, one at a time, and put each back: remove `if (account() !== who) return moved();` after the pull; let `ownerOf` return `email` instead of `UNKNOWN` when sync is off; remove `if (!done) return;` in `tidy`. Each must make at least one test fail. Say so in the report.
- [ ] **Step 6: Commit** `git add src/core/syncer.js tests/shareddevice.test.js tests/storedkeys.test.js && git commit -m "The device knows whose progress it holds, and keeps two people apart"`.

---

### Task 3: The question on the screen [sonnet build, sonnet review]

**Files:**
- Modify: `src/ui/accountconfirm.js`, `src/i18n.js`, `styles.css`
- Test: `tests/accountconfirm.test.js`

**Interfaces:**
- `askWhose(app, { email, owner, stored })`: resolves `'fresh'`, `'add'` or `'no'` (also on Escape). `confirmAccount(app, email)` behaves as before; both use one helper, `sheetOf`.
- Buttons carry `data-answer`: `fresh`, `add`, `no`. The sheet opens at its title, with the focus on Cancel (`preventScroll`).

- [ ] **Step 1: Write the failing tests:**

```diff
diff --git a/tests/accountconfirm.test.js b/tests/accountconfirm.test.js
--- a/tests/accountconfirm.test.js
+++ b/tests/accountconfirm.test.js
@@ -8,7 +8,7 @@ import { STRINGS } from '../src/i18n.js';
 // fakedom has no document.body and no tag[attr] selector: make the body, select by attribute alone.
 const { FakeElement } = installFakeDom();
 document.body = new FakeElement('body');
-const { confirmAccount } = await import('../src/ui/accountconfirm.js');
+const { confirmAccount, askWhose } = await import('../src/ui/accountconfirm.js');
 const en = STRINGS.en;
 const app = { t: (k, ...a) => (typeof en[k] === 'function' ? en[k](...a) : en[k]) };
 const sheetNow = () => document.body.querySelectorAll('[role="dialog"]');
@@ -72,3 +72,35 @@ test('focus starts on "no", and Tab and Shift+Tab stay on the two buttons', asyn
     document.activeElement = null;
   }
 });
+
+const A = 'a@example.com';
+const B = 'b@example.com';
+test('whose progress: what happens to whom, per choice, and the answers', async () => {
+  for (const [q, title, fresh, add] of [
+    [{ email: B, owner: A, stored: true }, en.whoseTitle(A), en.whoseFreshStored(A), en.whoseAddNote(A, B)],
+    [{ email: B, owner: A, stored: false }, en.whoseTitle(A), en.whoseFreshKept(A), en.whoseAddNote(A, B)],
+    [{ email: B, owner: '', stored: false }, en.whoseTitleUnknown, en.whoseFreshUnknown, en.whoseAddUnknown(B)],
+  ]) {
+    for (const answer of ['fresh', 'add', 'no']) {
+      const p = askWhose(app, q);
+      const sheet = sheetNow().item(0);
+      assert.equal(sheet.querySelectorAll('h2').item(0).textContent, title);
+      for (const line of [en.whoseBody(B), fresh, en.whoseGone, add]) assert.ok(sheet.textContent.includes(line), line);
+      assert.equal(sheet.querySelectorAll('button').length, 3);
+      assert.equal(sheet.querySelectorAll('[data-answer="fresh"]').item(0).classList.contains('btn-primary'), q.owner !== '');
+      assert.equal(sheet.querySelectorAll('[data-answer="add"]').item(0).classList.contains('btn-primary'), false);
+      sheet.querySelectorAll(`[data-answer="${answer}"]`).item(0).click();
+      assert.equal(await p, answer);
+      assert.equal(sheetNow().length, 0);
+    }
+  }
+});
+
+test('whose progress: Escape is "no", and both addresses are text, never markup', async () => {
+  const p = askWhose(app, { email: EVIL, owner: EVIL, stored: false });
+  const sheet = sheetNow().item(0);
+  assert.equal(sheet.querySelectorAll('img').length, 0);
+  assert.ok(sheet.textContent.includes(EVIL));
+  sheet.dispatch('keydown', { key: 'Escape', preventDefault() {} });
+  assert.equal(await p, 'no');
+});
```

- [ ] **Step 2: Run** `node --test tests/accountconfirm.test.js`. Expected: FAIL, `askWhose` is not a function. The four existing tests must stay as they are and pass again after step 3.
- [ ] **Step 3: Implement.**

```diff
diff --git a/src/i18n.js b/src/i18n.js
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -258,6 +258,18 @@ const STRINGS = {
     syncCodeWrong: 'That code is not right or no longer valid. Check it, or ask for a new one.', syncCodeResend: 'Send a new code', syncCodeResendIn: (s) => `Send a new code (in ${s} s)`,
     syncCodeSentAgain: 'A new code is on its way. The old one no longer works.', syncCodeOther: 'Use another email address', syncUseCode: 'Login links no longer work. Ask for a code in Settings.',
     accountTitle: 'Sync with this account?', accountBody: (e) => `This device is signed in as ${e}. Your progress on this device will be merged into that account. Only go on if this is your own email address.`, accountYes: 'Yes, this is me', accountNo: 'No, sign out',
+    whoseTitle: (a) => `This device has progress from ${a}`, whoseTitleUnknown: 'Whose progress is on this device?',
+    whoseBody: (b) => `You are signed in as ${b}. Nothing is sent until you choose. Is that not your address? Then cancel.`,
+    whoseFresh: 'Start with only my progress', whoseFreshStored: (a) => `The progress of ${a} is already in their own account. It is removed from this device.`,
+    whoseFreshKept: (a) => `The progress of ${a} does not go into your account. A copy stays on this device until ${a} signs in here again, because not all of it may be in their account yet.`,
+    whoseFreshUnknown: 'This progress does not go into your account. A copy stays on this device. You can find it in Settings, under Sync.',
+    whoseGone: 'Recordings, settings and the API key on this device are deleted.',
+    whoseAdd: 'Add this progress to my account', whoseAddNote: (a, b) => `Only if ${a} is also you. Everything goes into the account of ${b}. You cannot undo this.`,
+    whoseAddUnknown: (b) => `Only if this progress is yours. Everything goes into the account of ${b}. You cannot undo this.`,
+    whoseCancel: 'Cancel and sign out', whoseFailed: 'That did not work: this device could not store it. Nothing has changed.',
+    keptFor: (a) => `This device also holds progress from ${a} that may not be in their account yet. ${a} gets it back by signing in here.`,
+    keptUnknown: 'This device also holds progress, and we do not know whose it is.', keptTake: 'This is mine: add it',
+    keptTakeConfirm: 'Add this progress to yours? Only do this if you did it yourself. You cannot undo this.',
     figureTitle: 'Interactive figure', figureLoading: 'Loading the figure…', figureHint: 'Try it: tap, drag or use the arrow keys.', figureClose: 'Close full screen',
     moduleIntro: 'Start here: the big picture', filmWatch: 'Watch the film', filmAlso: 'Watch the film too', filmSpeed: 'Playback speed', filmClose: 'Close the film', filmTitle: 'Explainer film with narration',
     filmReadAlong: 'Read along', filmKeep: 'Keep offline', filmKept: 'Kept offline', filmKeepFailed: 'Could not keep it; try again', filmCaptions: 'English captions', filmVideo: 'Explainer film', filmFallback: 'The video is not available right now; here is the animated version.', filmTextFallback: 'The film is not available right now; here is the text.',
@@ -941,6 +953,18 @@ const STRINGS = {
     syncCodeWrong: 'Die code klopt niet of is niet meer geldig. Kijk hem na of vraag een nieuwe aan.', syncCodeResend: 'Stuur een nieuwe code', syncCodeResendIn: (s) => `Stuur een nieuwe code (over ${s} s)`,
     syncCodeSentAgain: 'Er is een nieuwe code onderweg. De oude werkt niet meer.', syncCodeOther: 'Ander e-mailadres gebruiken', syncUseCode: 'Inloglinks werken niet meer. Vraag een code aan in Instellingen.',
     accountTitle: 'Synchroniseren met dit account?', accountBody: (e) => `Dit apparaat is aangemeld als ${e}. Je voortgang op dit apparaat wordt samengevoegd met dat account. Ga alleen door als dit je eigen e-mailadres is.`, accountYes: 'Ja, dat ben ik', accountNo: 'Nee, uitloggen',
+    whoseTitle: (a) => `Op dit apparaat staat voortgang van ${a}`, whoseTitleUnknown: 'Van wie is de voortgang op dit apparaat?',
+    whoseBody: (b) => `Je bent ingelogd als ${b}. Er wordt niets verstuurd tot je kiest. Is dat niet jouw adres? Annuleer dan.`,
+    whoseFresh: 'Begin met alleen mijn voortgang', whoseFreshStored: (a) => `De voortgang van ${a} staat al in het eigen account van ${a}. Van dit apparaat wordt die verwijderd.`,
+    whoseFreshKept: (a) => `De voortgang van ${a} komt niet in jouw account. Een kopie blijft op dit apparaat tot ${a} hier weer inlogt, want misschien staat nog niet alles in dat account.`,
+    whoseFreshUnknown: 'Deze voortgang komt niet in jouw account. Een kopie blijft op dit apparaat. Je vindt die in Instellingen, bij Synchroniseren.',
+    whoseGone: 'Opnames, instellingen en de API-sleutel op dit apparaat worden gewist.',
+    whoseAdd: 'Voeg deze voortgang toe aan mijn account', whoseAddNote: (a, b) => `Alleen als ${a} ook van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
+    whoseAddUnknown: (b) => `Alleen als deze voortgang van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
+    whoseCancel: 'Annuleren en uitloggen', whoseFailed: 'Dat lukte niet: dit apparaat kon het niet opslaan. Er is niets veranderd.',
+    keptFor: (a) => `Op dit apparaat staat ook voortgang van ${a} die misschien nog niet in dat account staat. ${a} krijgt die terug door hier in te loggen.`,
+    keptUnknown: 'Op dit apparaat staat ook voortgang waarvan we niet weten van wie die is.', keptTake: 'Dit is van mij: voeg toe',
+    keptTakeConfirm: 'Deze voortgang bij die van jou voegen? Doe dit alleen als je die zelf hebt gemaakt. Je kunt dit niet terugdraaien.',
     figureTitle: 'Interactieve figuur', figureLoading: 'Figuur laden…', figureHint: 'Probeer het: tik, sleep of gebruik de pijltjestoetsen.', figureClose: 'Volledig scherm sluiten',
     moduleIntro: 'Begin hier: het grote plaatje', filmWatch: 'Bekijk de film', filmAlso: 'Bekijk ook de film', filmSpeed: 'Afspeelsnelheid', filmClose: 'Film sluiten', filmTitle: 'Uitlegfilm met gesproken uitleg',
     filmReadAlong: 'Lees mee', filmKeep: 'Bewaar offline', filmKept: 'Offline bewaard', filmKeepFailed: 'Bewaren lukte niet; probeer opnieuw', filmCaptions: 'Nederlandse ondertiteling', filmVideo: 'Uitlegfilm', filmFallback: 'De video is nu niet beschikbaar; hier is de geanimeerde versie.', filmTextFallback: 'De film is nu niet beschikbaar; hier is de tekst.',
diff --git a/src/ui/accountconfirm.js b/src/ui/accountconfirm.js
--- a/src/ui/accountconfirm.js
+++ b/src/ui/accountconfirm.js
@@ -1,42 +1,69 @@
-// The one question for a device that holds a session for another address than
+// The questions about whose progress goes to which account. Nothing is read or written until the learner answers.
+// confirmAccount: a device that holds a session for another address than
 // the one it confirmed for sync (an old login link, or the attack before
-// sign-in by code). Nothing is read or written until the learner answers.
+// sign-in by code). askWhose: a shared device.
 // The address comes from the session: it goes in as text, never as markup.
 import { h } from './dom.js';
 
 let seq = 0;
 
-// Resolves true on "yes", false on "no" and on Escape. Focus starts on "no".
-export function confirmAccount(app, email) {
-  const t = app.t;
+// One sheet over the page. Focus starts on the last button; Escape is `cancel`. Tab stays on the buttons.
+function sheetOf(title, body, choices, cancel) {
   const before = document.activeElement;
   const titleId = `account-sheet-${++seq}`;
   return new Promise((resolve) => {
     let overlay = null;
-    const answer = (ok) => {
+    const answer = (v) => {
       if (!overlay) return;
       overlay.remove();
       overlay = null;
       if (before && typeof before.focus === 'function' && before.isConnected) before.focus();
-      resolve(ok);
+      resolve(v);
     };
-    const yes = h('button', { type: 'button', class: 'btn btn-primary', 'data-answer': 'yes', onclick: () => answer(true) }, t('accountYes'));
-    const no = h('button', { type: 'button', class: 'btn btn-ghost', 'data-answer': 'no', onclick: () => answer(false) }, t('accountNo'));
+    const buttons = [];
+    const actions = choices.map(({ value, data, label, kind, notes = [] }) => {
+      const noteId = `${titleId}-${data}`;
+      const b = h('button', { type: 'button', class: `btn ${kind}`, 'data-answer': data, ...(notes.length ? { 'aria-describedby': noteId } : {}), onclick: () => answer(value) }, label);
+      buttons.push(b);
+      return notes.length ? h('div', { class: 'account-choice' }, b, h('p', { class: 'muted small', id: noteId }, notes.join(' '))) : b;
+    });
     const sheet = h('div', {
       class: 'badge-sheet account-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId,
       onkeydown: (e) => {
-        if (e.key === 'Escape') { e.preventDefault(); answer(false); } else if (e.key === 'Tab') {
-          // Two stops, both ways: the focus stays in the sheet.
+        if (e.key === 'Escape') { e.preventDefault(); answer(cancel); } else if (e.key === 'Tab') {
           e.preventDefault();
-          (document.activeElement === no ? yes : no).focus();
+          const at = buttons.indexOf(document.activeElement);
+          buttons[(at + (e.shiftKey ? buttons.length - 1 : 1)) % buttons.length].focus();
         }
       },
     },
-    h('h2', { class: 'badge-sheet-name', id: titleId }, t('accountTitle')),
-    h('p', { class: 'account-sheet-body' }, t('accountBody', String(email == null ? '' : email))),
-    h('div', { class: 'account-sheet-actions' }, yes, no));
+    h('h2', { class: 'badge-sheet-name', id: titleId }, title),
+    h('p', { class: 'account-sheet-body' }, body),
+    h('div', { class: 'account-sheet-actions' }, actions));
     overlay = h('div', { class: 'badge-sheet-overlay account-sheet-overlay' }, sheet);
     document.body.append(overlay);
-    no.focus();
+    // The sheet may be taller than the screen: it opens at its title.
+    buttons[buttons.length - 1].focus({ preventScroll: true });
   });
 }
+
+// Resolves true on "yes", false on "no" and on Escape.
+export function confirmAccount(app, email) {
+  const t = app.t;
+  return sheetOf(t('accountTitle'), t('accountBody', String(email == null ? '' : email)), [
+    { value: true, data: 'yes', label: t('accountYes'), kind: 'btn-primary' },
+    { value: false, data: 'no', label: t('accountNo'), kind: 'btn-ghost' },
+  ], false);
+}
+
+// There is progress on the device and another account signs in. owner '' means nobody knows whose it is; stored: the
+// owner's account has all of it. Resolves 'fresh', 'add' or 'no' (also on Escape).
+export function askWhose(app, { email, owner, stored }) {
+  const t = app.t;
+  const fresh = !owner ? t('whoseFreshUnknown') : stored ? t('whoseFreshStored', owner) : t('whoseFreshKept', owner);
+  return sheetOf(owner ? t('whoseTitle', owner) : t('whoseTitleUnknown'), t('whoseBody', email), [
+    { value: 'fresh', data: 'fresh', label: t('whoseFresh'), kind: owner ? 'btn-primary' : 'btn-ghost', notes: [fresh, t('whoseGone')] },
+    { value: 'add', data: 'add', label: t('whoseAdd'), kind: 'btn-ghost', notes: [owner ? t('whoseAddNote', owner, email) : t('whoseAddUnknown', email)] },
+    { value: 'no', data: 'no', label: t('whoseCancel'), kind: 'btn-ghost' },
+  ], 'no');
+}
diff --git a/styles.css b/styles.css
--- a/styles.css
+++ b/styles.css
@@ -1930,3 +1930,5 @@ button.order-slot.locked { cursor: default; opacity: 0.75; }
 .more-body .btn { width: 100%; justify-content: center; }
 .more-body .card { margin: 0; }
 .view-quiet .quiet-line, .view-quiet .xp-line { justify-content: flex-start; text-align: left; }
+.account-choice { display: flex; flex-direction: column; align-items: center; gap: 4px; margin-bottom: 8px; }
+.account-choice .btn { white-space: normal; }
```

- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/ui/accountconfirm.js src/i18n.js styles.css tests/accountconfirm.test.js && git commit -m "One question when another account signs in on a device with progress"`.

---

### Task 4: Wire it into the app [sonnet build, opus review]

**Files:**
- Modify: `src/app.js`, `src/ui/sync.js`, `src/ui/settings.js`, `src/i18n.js`, `e2e/account.mjs`
- Test: `tests/syncsection.test.js`, `tests/flairui.test.js`, `tests/perf-subject.test.js`

**Interfaces:**
- `app.accounts`, set by `app.connect()` before anything is drawn. `app.write(state)` stores without queueing a sync and says whether it worked.
- Gone: `app.askAccount`, `app.accountAsk`, `app.reset` (now `app.accounts.erase()`). `app.ensureCloud()` stays.
- `resetConfirm` becomes a function of the number of copies kept for others.
- Erase now keeps the language and the theme. Before, it also reset those.

- [ ] **Step 1: Write the failing tests.** The two other test files only get a stub for `app.accounts`.

```diff
diff --git a/tests/flairui.test.js b/tests/flairui.test.js
--- a/tests/flairui.test.js
+++ b/tests/flairui.test.js
@@ -253,7 +253,7 @@ test('the done screen heads the unlocked milestones with the badges title', asyn
 test('settings: picking the other language unlocks bilingual and toasts; picking the same one does not', async () => {
   const { renderSettings } = await import('../src/ui/settings.js');
   const toasts = [];
-  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, go() {}, toast: (x) => toasts.push(x), setState(s) { this.state = s; }, updateSettings(p) { this.state = { ...this.state, settings: { ...this.state.settings, ...p } }; this.lang = this.state.settings.lang; } };
+  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [] }, go() {}, toast: (x) => toasts.push(x), setState(s) { this.state = s; }, updateSettings(p) { this.state = { ...this.state, settings: { ...this.state.settings, ...p } }; this.lang = this.state.settings.lang; } };
   const root = document.createElement('div');
   renderSettings(app, {}, root);
   const pick = (label) => [...root.querySelectorAll('.segmented button')].find((x) => x.textContent === label).click();
diff --git a/tests/perf-subject.test.js b/tests/perf-subject.test.js
--- a/tests/perf-subject.test.js
+++ b/tests/perf-subject.test.js
@@ -77,7 +77,7 @@ test('Task 14: realweek and the guide treat perf as a course subject', () => {
 test('Task 14: the version line holds its place before and after the async fill', async () => {
   const { renderSettings } = await import('../src/ui/settings.js');
   const t = translator('nl');
-  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, go() {}, toast() {}, setState(s) { this.state = s; }, updateSettings() {} };
+  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [] }, go() {}, toast() {}, setState(s) { this.state = s; }, updateSettings() {} };
   const had = Object.getOwnPropertyDescriptor(globalThis, 'caches');
   const draw = async (keys) => {
     globalThis.caches = { keys: async () => keys };
diff --git a/tests/syncsection.test.js b/tests/syncsection.test.js
--- a/tests/syncsection.test.js
+++ b/tests/syncsection.test.js
@@ -14,9 +14,9 @@ const tick = () => 0;
 const one = (card, role) => card.querySelectorAll(`[data-role="${role}"]`).item(0);
 const flush = () => new Promise((r) => setTimeout(r, 0));
 
-function mkApp({ ui = {}, settings = {}, verify = { ok: true, email: 'me@example.com' }, signIn = { ok: true }, sync = { ok: true } } = {}) {
+function mkApp({ ui = {}, settings = {}, signedIn = 'same', kept = [], verify = { ok: true, email: 'me@example.com' }, signIn = { ok: true }, sync = { ok: true } } = {}) {
   const base = defaultState();
-  const rec = { verifyCalls: [], signInCalls: [], goCalls: [], startSyncCalls: 0, answers: { verify, signIn, sync } };
+  const rec = { verifyCalls: [], signInCalls: [], goCalls: [], startSyncCalls: 0, signedInCalls: [], turnOffCalls: 0, takeBackCalls: [], answers: { verify, signIn, sync } };
   const cloud = {
     signIn: async (email) => { rec.signInCalls.push(email); return rec.answers.signIn; },
     verify: async (email, code) => { rec.verifyCalls.push([email, code]); return rec.answers.verify; },
@@ -31,6 +31,19 @@ function mkApp({ ui = {}, settings = {}, verify = { ok: true, email: 'me@example
     go(screen) { rec.goCalls.push(screen); },
     startSync: async () => { rec.startSyncCalls += 1; return rec.answers.sync; },
     ensureCloud: () => cloud,
+    toast() {},
+    // What core/syncer.js does: 'same' makes the address the owner and forgets the code that was asked for.
+    accounts: {
+      signedIn: async (email) => {
+        rec.signedInCalls.push(email);
+        const { syncPending, ...rest } = app.state.ui;
+        if (signedIn === 'same') app.state = { ...app.state, ui: rest, settings: { ...app.state.settings, syncEmail: email.trim().toLowerCase(), syncOwner: email.trim().toLowerCase() } };
+        return signedIn;
+      },
+      turnOff: async () => { rec.turnOffCalls += 1; app.updateSettings({ syncOn: false }); },
+      kept: () => kept,
+      takeBack: (key) => { rec.takeBackCalls.push(key); return true; },
+    },
   };
   return { app, rec };
 }
@@ -260,3 +273,35 @@ test('turning sync off forgets a code asked for earlier, so the email form shows
   assert.deepEqual(rec.goCalls, ['settings']);
   assert.equal(syncSection(app, () => NOW, tick).querySelectorAll('[type="email"]').length, 1);
 });
+
+test("someone else's progress on the device: the card starts no sync of its own", async () => {
+  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, signedIn: 'no' });
+  const card = syncSection(app, () => NOW, tick);
+  const code = one(card, 'code');
+  code.value = '123456';
+  code.dispatch('input');
+  one(card, 'verify').click();
+  await flush(); await flush();
+  assert.deepEqual(rec.signedInCalls, ['me@example.com']);
+  assert.equal(rec.startSyncCalls, 0);
+  assert.equal(app.state.settings.syncOn, false);
+  assert.deepEqual(rec.goCalls, ['settings']);
+});
+
+test('progress that is set aside shows in the card; only a copy without a name can be claimed, after a yes', async () => {
+  const kept = [{ key: 'k1', owner: '<b>a@example.com' }, { key: 'k2', owner: '' }];
+  for (const settings of [{}, { syncOn: true, syncEmail: 'me@example.com' }]) {
+    const { app, rec } = mkApp({ settings, kept });
+    const card = syncSection(app, () => NOW, tick);
+    assert.ok(card.textContent.includes(en.keptFor('<b>a@example.com')));
+    assert.ok(card.textContent.includes(en.keptUnknown));
+    assert.equal(card.querySelectorAll('[data-role="take"]').length, 1);
+    globalThis.window.confirm = () => false;
+    one(card, 'take').click(); await flush();
+    assert.deepEqual(rec.takeBackCalls, []);
+    globalThis.window.confirm = () => true;
+    one(card, 'take').click(); await flush();
+    assert.deepEqual(rec.takeBackCalls, ['k2']);
+    assert.equal(rec.startSyncCalls, settings.syncOn ? 1 : 0);
+  }
+});
```

- [ ] **Step 2: Extend `e2e/account.mjs`.** The fake server gets a row per account and keeps its session over a reload. The section `legacy mismatch` now expects the new question, because that device has progress. Two new sections: `shared phone` and `erase everything`.

```diff
diff --git a/e2e/account.mjs b/e2e/account.mjs
--- a/e2e/account.mjs
+++ b/e2e/account.mjs
@@ -24,7 +24,12 @@ const rec = (name, x) => { (window[name] = window[name] || []).push(x); try { se
 export function createClient(url, key, options) {
   window.__opts = options;
   window.__loads = (window.__loads || 0) + 1;
-  let session = cfg().session ? { user: { id: 'u1', email: cfg().session } } : null;
+  const as = (email) => ({ user: { id: email.toLowerCase(), email } });
+  let session = cfg().session ? as(cfg().session) : null;
+  // Kept across a reload, as the real client does; a row per account in '__rows'.
+  const keep = (email) => { session = email ? as(email) : null; localStorage.setItem('__fakeCfg', JSON.stringify({ ...cfg(), session: email })); };
+  const rows = () => JSON.parse(localStorage.getItem('__rows') || '{}');
+  const put = (id, state) => { const r = rows(); r[id] = { state, updated_at: 't' + Date.now() + Math.random() }; localStorage.setItem('__rows', JSON.stringify(r)); return r[id].updated_at; };
   return {
     auth: {
       getSession: async () => (cfg().offline ? { data: { session: null }, error: { name: 'AuthRetryableFetchError' } } : { data: { session }, error: null }),
@@ -33,19 +38,24 @@ export function createClient(url, key, options) {
         rec('__auth', ['verify', args]);
         const a = cfg().verify || {};
         if (a.error) return { data: { session: null, user: null }, error: a.error };
-        session = { user: { id: 'u1', email: a.email || args.email } };
+        keep(a.email || args.email);
         return { data: { session, user: session.user }, error: null };
       },
-      signOut: async () => { rec('__auth', ['signOut']); session = null; return { error: null }; },
+      signOut: async () => { rec('__auth', ['signOut']); keep(null); return { error: null }; },
     },
     from: (table) => ({
       select: () => {
         rec('__calls', ['select', table]);
-        return { eq: () => ({ maybeSingle: async () => (cfg().selectFail ? { data: null, error: { message: 'boom' } } : { data: null, error: null }) }) };
+        return { eq: (_c, id) => ({ maybeSingle: async () => (cfg().selectFail ? { data: null, error: { message: 'boom' } } : { data: rows()[id] || null, error: null }) }) };
       },
-      insert: (row) => ({ select: async () => { rec('__calls', ['insert', table, row]); return { data: [{ updated_at: 't1' }], error: null }; } }),
+      insert: (row) => ({ select: async () => { rec('__calls', ['insert', table, row]); return { data: [{ updated_at: put(row.user_id, row.state) }], error: null }; } }),
       update: (row) => {
-        const q = { eq: () => q, select: async () => { rec('__calls', ['update', table, row]); return { data: [{ updated_at: 't2' }], error: null }; } };
+        const at = {};
+        const q = { eq: (c, v) => { at[c] = v; return q; }, select: async () => {
+          rec('__calls', ['update', table, row]);
+          const now = rows()[at.user_id];
+          return { data: now && now.updated_at === at.updated_at ? [{ updated_at: put(at.user_id, row.state) }] : [], error: null };
+        } };
         return q;
       },
     }),
@@ -56,13 +66,13 @@ const fulfillFake = (route) => route.fulfill({ status: 200, contentType: 'text/j
 async function open(browser, server, errors, { state, cfg = {}, hash = '', clock = false }) {
   const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' });
   await ctx.route('**/src/vendor/supabase.js*', fulfillFake);
-  // Seed once per tab: a later page.goto('/') keeps what the app stored.
+  // Seed once: a later page.goto('/') and a second tab keep what the app stored.
   await ctx.addInitScript(([k, s, c]) => {
     try {
-      if (!sessionStorage.getItem('__seeded')) {
+      if (!localStorage.getItem('__seeded')) {
         localStorage.setItem(k, JSON.stringify(s));
         localStorage.setItem('__fakeCfg', JSON.stringify(c));
-        sessionStorage.setItem('__seeded', '1');
+        localStorage.setItem('__seeded', '1');
       }
       // What the fake recorded before a reload stays visible after it.
       for (const n of ['__auth', '__calls']) { const v = sessionStorage.getItem(n); if (v) window[n] = JSON.parse(v); }
@@ -300,12 +310,89 @@ export const accountSections = [
 
     const page2 = await go(start);
     await page2.locator('[role="dialog"]').waitFor();
-    await page2.locator('[data-answer="yes"]').click();
+    check((await page2.locator('[role="dialog"]').innerText()).includes(en.whoseTitleUnknown), 'the sheet does not ask whose progress it is');
+    await page2.locator('[data-answer="add"]').click();
     check(same(await firstTwo(page2), ['select', 'insert']), 'yes did not start sync');
     const st2 = await stored(page2);
     check(st2.settings.syncEmail === 'other@example.com', `syncEmail is ${st2.settings.syncEmail}`);
     check(st2.settings.syncOn === true, 'syncOn is not true');
   }),
+
+  section('shared phone: B signs in where A practised; nothing of A reaches B, and A gets it back', async ({ go, check, base }) => {
+    const A = 'a@example.com';
+    const B = 'b@example.com';
+    const settingsA = { syncOn: false, syncEmail: A, syncOwner: A, apiKey: 'sk-ant-test', context: 'work of A' };
+    const page = await go({ state: { ...stateOf(settingsA), events: [{ id: 'e1', date: '2026-12-24', type: 'other', text: 'Salary talk', reflection: null }] } });
+    await page.evaluate(async (b) => {
+      localStorage.setItem('__rows', JSON.stringify({ [b]: { state: { onboarded: true, xp: 10, history: [], events: [] }, updated_at: 't0' } }));
+      const { recordings } = await import('./src/core/recordings.js');
+      await recordings().save({ id: 5, ts: 5, drill: 'minute', body: '', transcript: 'x' }, new Blob(['a']));
+    }, B);
+    const rows = () => page.evaluate(() => JSON.parse(localStorage.getItem('__rows')));
+    const signIn = async (email) => {
+      await settings(page);
+      await page.locator('.sync-card input[type=email]').fill(email);
+      await page.locator('.sync-card [data-role="send"]').click();
+      await page.locator('.sync-card [data-role="code"]').fill('123456');
+      await page.locator('.sync-card [data-role="verify"]').click();
+    };
+    const sheet = page.locator('[role="dialog"]');
+    await signIn(B);
+    await sheet.waitFor();
+    const text = await sheet.innerText();
+    for (const line of [en.whoseTitle(A), en.whoseBody(B), en.whoseFreshKept(A), en.whoseAddNote(A, B)]) check(text.includes(line), `the sheet lacks: ${line}`);
+    await tall(page, '[role="dialog"] button', 'sheet', check);
+    await noOverflow(page, 'sheet', check);
+    check(((await win(page, '__calls')) || []).length === 0, 'a table was called before an answer');
+    // The page is thrown away with the question open.
+    await page.goto(base);
+    await page.waitForFunction(() => window.__app);
+    await sheet.waitFor();
+    check(((await win(page, '__calls')) || []).length === 0, 'a table was called after a reload');
+    // A second tab still shows A. It must load again by itself, or its next save would bring A back.
+    const tab = await page.context().newPage();
+    await tab.goto(base);
+    await tab.waitForFunction(() => window.__app && window.__app.state.xp === 120);
+    await Promise.all([tab.waitForEvent('load'), page.waitForEvent('load'), page.locator('[data-answer="fresh"]').click()]);
+    await tab.waitForFunction(() => window.__app && window.__app.state.settings.syncOwner === 'b@example.com');
+    await tab.close();
+    await page.waitForFunction(() => window.__app && window.__app.state.xp === 10);
+    await page.waitForFunction(() => window.__app.state.settings.syncPrint);
+    const mixed = JSON.stringify((await rows())[B]);
+    check(!mixed.includes('Salary') && (await rows())[B].state.history.length === 0, 'the row of B holds progress of A');
+    const st = await stored(page);
+    check(st.settings.apiKey === '' && st.settings.context === '' && !st.settings.leftovers, 'the key, the work context or the clean-up mark is still there');
+    check(await page.evaluate(async () => (await (await import('./src/core/recordings.js')).recordings().list()).length) === 0, 'a recording of A is still there');
+    check((await page.evaluate(() => document.getElementById('app').dataset.screen)) !== 'welcome', 'B sees the welcome again');
+    await settings(page);
+    check((await page.locator('.sync-card').innerText()).includes(en.keptFor(A)), 'the card does not name the copy of A');
+    await page.locator('.sync-card [data-role="off"]').click();
+    await page.locator('.sync-card input[type=email]').waitFor();
+    // The other way round.
+    await signIn(A);
+    await sheet.waitFor();
+    check((await sheet.innerText()).includes(en.whoseFreshStored(B)), 'the sheet does not say that B is stored');
+    await Promise.all([page.waitForEvent('load'), page.locator('[data-answer="fresh"]').click()]);
+    await page.waitForFunction((a) => (JSON.parse(localStorage.getItem('__rows'))[a] || {}).state, A);
+    const all = await rows();
+    check(all[A].state.xp === 120 && JSON.stringify(all[A]).includes('Salary'), 'A did not get the copy back');
+    check(all[B].state.xp === 10 && !JSON.stringify(all[B]).includes('Salary'), 'the row of B changed');
+    check(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes(':kept:')).length) === 0, 'a copy stayed behind');
+  }),
+
+  section('erase everything: signs out, and leaves nothing of a person on the device', async ({ go, check }) => {
+    const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com', apiKey: 'sk-ant-test' }), cfg: { session: 'me@example.com' } });
+    await firstTwo(page);
+    await settings(page);
+    page.once('dialog', (d) => d.accept());
+    await Promise.all([page.waitForEvent('load'), page.locator('[data-section="data"] .btn-danger').click()]);
+    await page.waitForFunction(() => window.__app && document.getElementById('app').dataset.screen === 'welcome');
+    const st = await stored(page);
+    check(!st.settings.syncOn && !st.settings.syncOwner && st.settings.apiKey === '' && st.history.length === 0, 'something is left in the state');
+    check(((await win(page, '__auth')) || []).some((a) => a[0] === 'signOut'), 'signOut was not called');
+    const row = await page.evaluate(() => JSON.parse(localStorage.getItem('__rows'))['me@example.com']);
+    check(row && row.state.xp === 120, 'the row in the cloud changed');
+  }),
 ];
 
 // Run on its own: node e2e/account.mjs [outDir]
```

- [ ] **Step 3: Run** `node --test tests/syncsection.test.js` and `node e2e/account.mjs`. Expected: the two new card tests fail; in the browser `legacy mismatch`, `shared phone` and `erase everything` fail.
- [ ] **Step 4: Implement.**

```diff
diff --git a/src/app.js b/src/app.js
--- a/src/app.js
+++ b/src/app.js
@@ -1,7 +1,7 @@
 // App shell: state, persistence, navigation.
 import './core/frameguard.js';
 import { legacyRoute } from './core/moduleexit.js';
-import { load, save, defaultState, KEY, needsWelcome, importBackup } from './core/storage.js';
+import { load, save, KEY, needsWelcome, importBackup } from './core/storage.js';
 import { dayKey, reconcileStreak } from './core/progress.js';
 import { buildLesson, makePrompt } from './core/lesson.js';
 import { translator } from './i18n.js';
@@ -33,8 +33,9 @@ import { loadModule } from './content/courses/index.js';
 import { commitPlanDraft, newPlanId, withEnglish } from './core/course.js';
 import { backfillFlair, afterSync } from './core/flair.js';
 import { createCloud } from './core/cloud.js';
-import { createSyncer, authReturn } from './core/syncer.js';
-import { confirmAccount } from './ui/accountconfirm.js';
+import { createSyncer, createAccounts, ownerOf, authReturn } from './core/syncer.js';
+import { recordings } from './core/recordings.js';
+import { confirmAccount, askWhose } from './ui/accountconfirm.js';
 import { homeSubject } from './core/today.js';
 import { renderLesson } from './ui/lesson.js';
 import { renderDue } from './ui/due.js';
@@ -78,7 +79,7 @@ const storage = (() => {
     return localStorage;
   } catch {
     const mem = {};
-    return { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); } };
+    return { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; }, key: (i) => Object.keys(mem)[i] ?? null, get length() { return Object.keys(mem).length; } };
   }
 })();
 
@@ -147,65 +148,67 @@ export const app = {
   },
   today() { return dayKey(new Date()); },
 
-  setState(next, fromSync = false) {
+  // Keeps the state here and on the device; false when the device could not store it.
+  write(next) {
     this.state = next;
-    save(storage, next);
     writeMeta(next);
+    return save(storage, next);
+  },
+  setState(next, fromSync = false) {
+    // Another person has taken over and the page is about to load again: this screen still holds the previous one.
+    if (this.accounts.closing) return;
+    this.write(next);
     // Signed-in devices push their changes a few seconds later.
     if (!fromSync && this.syncer && next.settings.syncOn) this.syncer.changed();
   },
   cloud: null,
   syncer: null,
-  ensureCloud() {
-    if (!this.cloud) {
-      // expect is read on every call: pull and push refuse a session for any
-      // other address than the one this device confirmed.
-      this.cloud = createCloud({ expect: () => this.state.settings.syncEmail });
-      this.syncer = createSyncer({
-        cloud: this.cloud,
-        getState: () => this.state,
-        // What another device earned is stored here too, quietly (v16 flair).
-        setState: (s) => this.setState(afterSync(s, Date.now()), true),
-        // Signed out elsewhere or the session expired: say so, and show the sign-in form again.
-        onAuthLost: () => {
-          if (!this.state.settings.syncOn) return;
-          this.updateSettings({ syncOn: false });
-          this.toast(this.t('syncSignedOut'));
-        },
-        // A session for another address than the confirmed one: ask once.
-        onAccount: (email) => { this.askAccount(email); },
-      });
-    }
-    return this.cloud;
-  },
-  // A device whose session is for another address than its syncEmail (an old
-  // login link, or the attack before sign-in by code): show the address once.
-  // Yes confirms it and syncs; no ends that session. One sheet at a time.
-  accountAsk: null,
-  askAccount(email) {
-    if (this.accountAsk) return this.accountAsk;
-    this.accountAsk = (async () => {
-      const yes = await confirmAccount(this, String(email == null ? '' : email));
-      if (yes) {
-        this.updateSettings({ syncEmail: String(email || '').trim().toLowerCase() });
-        this.accountAsk = null;
-        this.startSync().then((res) => { if (res.ok && root.dataset.screen === 'home') this.go('home'); });
-      } else {
-        await this.ensureCloud().signOut();
+  accounts: null, // whose progress is on this device (core/syncer.js); set right below this object
+  connect() {
+    // Read on every call: pull and push refuse a session for any other address than the owner of the progress here.
+    const owner = () => ownerOf(this.state);
+    this.cloud = createCloud({ expect: owner });
+    this.syncer = createSyncer({
+      cloud: this.cloud,
+      getState: () => this.state,
+      // What another device earned is stored here too, quietly (v16 flair).
+      setState: (s) => this.setState(afterSync(s, Date.now()), true),
+      account: owner,
+      onStored: (s) => this.accounts.stored(s),
+      // Signed out elsewhere or the session expired: say so, and show the sign-in form again.
+      onAuthLost: () => {
+        if (!this.state.settings.syncOn) return;
         this.updateSettings({ syncOn: false });
         this.toast(this.t('syncSignedOut'));
-        this.accountAsk = null;
-        if (root.dataset.screen === 'settings') this.go('settings');
-      }
-      return yes;
-    })();
-    return this.accountAsk;
+      },
+      // A session for another address than the owner (an old login link, a switch that was not finished): ask, one
+      // sheet at a time. With sync off there is nothing to ask.
+      onAccount: (email) => {
+        if (!this.state.settings.syncOn) return;
+        this.accounts.ask(email).then(() => { if (!this.accounts.closing && ['home', 'settings'].includes(root.dataset.screen)) this.go(root.dataset.screen); });
+      },
+    });
+    this.accounts = createAccounts({
+      store: storage,
+      getState: () => this.state,
+      write: (s) => this.write(s),
+      cloud: this.cloud,
+      syncer: this.syncer,
+      sync: () => this.startSync(),
+      recordings: recordings(),
+      askWhose: (q) => askWhose(this, q),
+      confirmAccount: (email) => confirmAccount(this, email),
+      say: (key) => this.toast(this.t(key)),
+      restart: () => location.reload(),
+    });
   },
+  ensureCloud() { return this.cloud; },
   // Pull, merge and push; on the first success after a verified code, sync is on.
   async startSync(opts) {
-    this.ensureCloud();
+    // Only a sync that was started with sync off turns it on, not one that was still running when it was turned off.
+    const first = !this.state.settings.syncOn;
     const res = await this.syncer.syncNow(opts);
-    if (res.ok && !this.state.settings.syncOn) {
+    if (res.ok && first && !this.state.settings.syncOn) {
       // fromSync: the sync just pushed, so turning it on must not queue another push.
       this.setState({ ...this.state, settings: { ...this.state.settings, syncOn: true } }, true);
       this.toast(this.t('syncStarted'));
@@ -229,9 +232,6 @@ export const app = {
       m.content = dark ? '#0B291B' : '#E8DFCA';
     }
   },
-  reset() {
-    this.setState(defaultState());
-  },
   exportJson() {
     return storage.getItem(KEY) || JSON.stringify(this.state);
   },
@@ -239,8 +239,10 @@ export const app = {
   importJson(text) {
     const res = importBackup(storage, text);
     if (res.ok) {
-      this.state = load(storage);
-      writeMeta(this.state);
+      const next = load(storage);
+      const { leftovers, ...settings } = next.settings; // a backup never starts a clean-up here
+      this.write({ ...next, settings });
+      this.accounts.boot();
       document.documentElement.lang = this.lang;
       this.applyTheme();
     }
@@ -334,6 +336,7 @@ export const app = {
   },
 
   go(screen, params = {}) {
+    if (this.accounts.closing) return;
     [screen, params] = legacyRoute(screen, params); // an old 'check' link lands on the module screen
     if (this.updateReady && screen === 'home') {
       // Let the screen being left save first (a lesson's plan), then load the new version.
@@ -383,6 +386,16 @@ export const app = {
   },
 };
 
+app.connect();
+// Before anything is drawn or synced: finish a switch that was cut short, and give the owner back what was set aside.
+app.accounts.boot();
+writeMeta(app.state);
+// Another tab changed hands or erased everything: this one still holds the old progress and would write it back.
+window.addEventListener('storage', (e) => {
+  if (e.key !== KEY || !e.newValue || app.accounts.closing) return;
+  try { if (JSON.parse(e.newValue).settings.leftovers) location.reload(); } catch { /* not ours */ }
+});
+
 // The page language follows the UI (screen readers, hyphenation, and date
 // inputs in browsers that use it).
 document.documentElement.lang = app.lang;
@@ -433,7 +446,8 @@ if (authReturn(location.hash)) {
 }
 if (app.state.settings.syncOn) {
   app.startSync().then((res) => {
-    if (res.ok && root.dataset.screen === 'home') app.go('home');
+    // The welcome too: after a switch the new account may turn out to have been welcomed long ago.
+    if (res.ok && (root.dataset.screen === 'home' || (root.dataset.screen === 'welcome' && !needsWelcome(app.state)))) app.go('home');
   });
 }
 document.addEventListener('visibilitychange', () => {
```

```diff
diff --git a/src/i18n.js b/src/i18n.js
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -249,7 +249,7 @@ const STRINGS = {
     loadError: 'This lesson couldn’t load. Check your connection and try again.', retry: 'Try again',
     lessonTitle: 'Lesson', sitTitle: 'Situation', comingSoon: 'Coming soon.',
     startBegin: 'Begin today', startOr: 'Or pick a subject',
-    syncTitle: 'Sync between devices', syncHelp: 'Use the same progress on your phone and laptop. Enter your email; you get a 6-digit code by email. Type it here. Your API key and settings stay on each device.',
+    syncTitle: 'Sync between devices', syncHelp: 'Use the same progress on your phone and laptop. Enter your email; you get a 6-digit code by email. Type it here. The progress on this device then goes into your account. Your API key and settings stay on each device.',
     syncEmailPh: 'Your email address', syncSend: 'Send me a code', syncSending: 'One moment…', syncBadEmail: 'That doesn’t look like an email address.',
     syncRateLimit: 'Too many login emails in a short time. Try again in an hour and use the newest code.', syncFailed: 'Sync isn’t working right now. Your progress is safe on this device; it tries again later.',
     syncOnAs: (e) => `Sync is on for ${e}.`, syncOnNote: 'Syncs when you open the app and after every change.', syncLast: (d) => `Last synced ${d}`,
@@ -613,7 +613,7 @@ const STRINGS = {
     remindDenied: 'Notifications are blocked. Allow them in your browser settings to use reminders.',
     exportData: 'Export my data',
     resetData: 'Reset all progress',
-    resetConfirm: 'Delete all progress? This cannot be undone.',
+    resetConfirm: (others) => `Delete everything on this device? Your progress, recordings, settings and API key go, and you are signed out. This cannot be undone.${others ? ' Progress of someone else that is kept on this device goes too.' : ''} What is in your account stays there.`,
     saved: 'Saved',
     install: 'Install on your phone: Chrome menu ⋮ → "Add to Home screen".',
     installBtn: 'Install app',
@@ -944,7 +944,7 @@ const STRINGS = {
     loadError: 'Deze les kon niet laden. Controleer je verbinding en probeer het opnieuw.', retry: 'Opnieuw',
     lessonTitle: 'Les', sitTitle: 'Situatie', comingSoon: 'Komt eraan.',
     startBegin: 'Begin vandaag', startOr: 'Of kies een vak',
-    syncTitle: 'Synchroniseren tussen apparaten', syncHelp: 'Gebruik dezelfde voortgang op je telefoon en laptop. Vul je e-mail in; je krijgt per mail een code van 6 cijfers. Typ hem hier. Je API-sleutel en instellingen blijven op elk apparaat apart.',
+    syncTitle: 'Synchroniseren tussen apparaten', syncHelp: 'Gebruik dezelfde voortgang op je telefoon en laptop. Vul je e-mail in; je krijgt per mail een code van 6 cijfers. Typ hem hier. De voortgang op dit apparaat gaat dan naar jouw account. Je API-sleutel en instellingen blijven op elk apparaat apart.',
     syncEmailPh: 'Je e-mailadres', syncSend: 'Stuur me een code', syncSending: 'Even geduld…', syncBadEmail: 'Dat lijkt geen e-mailadres.',
     syncRateLimit: 'Te veel inlogmails kort na elkaar. Probeer het over een uur opnieuw en gebruik de nieuwste code.', syncFailed: 'Synchroniseren lukt nu niet. Je voortgang staat veilig op dit apparaat; het wordt later opnieuw geprobeerd.',
     syncOnAs: (e) => `Synchroniseren staat aan voor ${e}.`, syncOnNote: 'Synchroniseert als je de app opent en na elke wijziging.', syncLast: (d) => `Laatst gesynchroniseerd ${d}`,
@@ -1308,7 +1308,7 @@ const STRINGS = {
     remindDenied: 'Meldingen zijn geblokkeerd. Sta ze toe in je browserinstellingen om herinneringen te gebruiken.',
     exportData: 'Exporteer mijn data',
     resetData: 'Alle voortgang wissen',
-    resetConfirm: 'Alle voortgang wissen? Dit kan niet ongedaan worden.',
+    resetConfirm: (others) => `Alles op dit apparaat wissen? Je voortgang, opnames, instellingen en API-sleutel verdwijnen en je wordt uitgelogd. Dit kan niet ongedaan worden.${others ? ' Ook de bewaarde voortgang van iemand anders op dit apparaat verdwijnt.' : ''} Wat in je account staat, blijft daar.`,
     saved: 'Opgeslagen',
     install: 'Installeren op je telefoon: Chrome-menu ⋮ → "Toevoegen aan startscherm".',
     installBtn: 'App installeren',
diff --git a/src/ui/settings.js b/src/ui/settings.js
--- a/src/ui/settings.js
+++ b/src/ui/settings.js
@@ -255,7 +255,7 @@ export function renderSettings(app, _params, root) {
           h('label', { class: 'btn btn-ghost small file-btn' }, importInput, t('importData')),
           h('button', {
             class: 'btn btn-danger small',
-            onclick: () => { if (window.confirm(t('resetConfirm'))) { app.reset(); app.go('home'); } },
+            onclick: () => { if (window.confirm(t('resetConfirm', app.accounts.kept().length))) app.accounts.erase(); },
           }, t('resetData'))),
         importArea)),
     versionLine,
diff --git a/src/ui/sync.js b/src/ui/sync.js
--- a/src/ui/sync.js
+++ b/src/ui/sync.js
@@ -44,8 +44,8 @@ function codeState(app, card, note, pending, now, tick) {
     const res = await app.ensureCloud().verify(email, code.value);
     busy = false;
     if (res.ok) {
-      app.updateSettings({ syncEmail: String(res.email || '').trim().toLowerCase() });
-      setPending(app, null);
+      // Someone else's progress on this device: the app has asked, and done what was chosen.
+      if (await app.accounts.signedIn(res.email) !== 'same') { app.go('settings'); return; }
       const r = await app.startSync();
       // A blip right after the code was used up: stay signed in, and let the
       // signed-in card say sync failed (with Sync now), not the email form.
@@ -99,6 +99,19 @@ function codeState(app, card, note, pending, now, tick) {
   return card;
 }
 
+// Progress set aside for someone else. Only a copy nobody's name is on can be claimed here.
+const keptLines = (app) => app.accounts.kept().map(({ key, owner }) => h('div', { class: 'kept-line' },
+  h('p', { class: 'muted small' }, owner ? app.t('keptFor', owner) : app.t('keptUnknown')),
+  owner ? null : h('button', {
+    type: 'button', class: 'btn btn-quiet small', 'data-role': 'take',
+    onclick: async () => {
+      if (!window.confirm(app.t('keptTakeConfirm'))) return;
+      if (!app.accounts.takeBack(key)) app.toast(app.t('whoseFailed'));
+      else if (app.state.settings.syncOn) await app.startSync();
+      app.go('settings');
+    },
+  }, app.t('keptTake'))));
+
 export function syncSection(app, now = Date.now, tick = setInterval) {
   const t = app.t;
   const s = app.state.settings;
@@ -126,7 +139,7 @@ export function syncSection(app, now = Date.now, tick = setInterval) {
         } else note.textContent = sendError(t, res);
       },
     }, t('syncSend'));
-    card.append(h('p', { class: 'muted small' }, t('syncHelp')), email, send, note);
+    card.append(h('p', { class: 'muted small' }, t('syncHelp')), email, send, note, ...keptLines(app));
     return card;
   }
 
@@ -148,13 +161,15 @@ export function syncSection(app, now = Date.now, tick = setInterval) {
       h('button', {
         class: 'btn btn-ghost small',
         'data-role': 'off',
-        onclick: async () => {
-          await app.ensureCloud().signOut();
+        onclick: async (e) => {
+          e.currentTarget.disabled = true;
+          note.textContent = t('syncSending');
+          await app.accounts.turnOff();
           // Off means the email form, not an old code field.
           setPending(app, null);
-          app.updateSettings({ syncOn: false });
           app.go('settings');
         },
-      }, t('syncOff'))));
+      }, t('syncOff'))),
+    ...keptLines(app));
   return card;
 }
```

- [ ] **Step 5: Run** `npm test`, `node src/content/courses/validate.js`, `node e2e/account.mjs`, `node e2e/look.mjs`, `node e2e/micro.mjs`. Expected: `# fail 0`, and no line that starts with `FAIL`.
- [ ] **Step 6: Look at the sheet** at 320 x 640 in Dutch and English, light and dark: the title is on screen when it opens, all three buttons can be reached, nothing scrolls sideways. Put the four screenshots with the report.
- [ ] **Step 7: Commit** `git add src/app.js src/ui/sync.js src/ui/settings.js src/i18n.js e2e/account.mjs tests/syncsection.test.js tests/flairui.test.js tests/perf-subject.test.js && git commit -m "Another account on the same phone: ask first, and keep the two apart"`.

---

### Task 5: Two tabs, and telling people what stays behind [sonnet build, opus review]

**Files:**
- Modify: `src/core/syncer.js`, `src/app.js`, `src/ui/sync.js`, `src/ui/settings.js`, `src/i18n.js`
- Test: `tests/shareddevice.test.js`, `tests/syncsection.test.js`, `tests/flairui.test.js`, `tests/perf-subject.test.js`, `e2e/account.mjs`

**Interfaces:**
- `handsOf(state)`, from `src/core/syncer.js`: a text that changes when the progress changes hands, not when someone practises. New setting `handed`, written by `freshState`, never cleared, never synced. Do not add it to `defaultState()` or `load()`.
- `createAccounts` also gives `unclaimed()`, `notMine()`, `staying()` (an address or `''`) and `unsaved()`.
- `resetConfirm(others, unsaved)`: `others` is now the list of owners, `''` for an unknown one.
- `syncHelp(along)`: a function now. The sentence that the progress on this device goes into your account shows only when `unclaimed()` is true. With an owner, or an unknown one, the question comes first.
- `keptTakeConfirm(to)`: a function now. `to` is the owner of the progress on the device, `''` when there is none or it is unknown.

- [ ] **Step 1: Put in the test parts** of the two diffs below, in this order (everything under `tests/` and `e2e/`).
- [ ] **Step 2: Run** `node --test tests/shareddevice.test.js tests/syncsection.test.js`. Expected: `shareddevice` fails because `handsOf` is not exported, and the four new card tests and `progress that is set aside` fail. Run `node e2e/account.mjs`. Expected: only `shared phone` fails, because `syncStays` does not exist yet, and `two tabs`, twice, with "the owner is gone".
- [ ] **Step 3: Put in the rest** of both diffs.
- [ ] **Step 4: Run** `npm test`, `node src/content/courses/validate.js`, `node e2e/account.mjs`, `node e2e/look.mjs`, `node e2e/micro.mjs`. Expected: `# fail 0`, and no line that starts with `FAIL`.
- [ ] **Step 5: Look at the code card** with the "not mine" line, and at the sync card after turning sync off, at 320 x 640 in Dutch and English, light and dark. Nothing scrolls sideways and every button is at least 44 px high. Put the screenshots with the report.
- [ ] **Step 6: Commit** `git add src/core/syncer.js src/app.js src/ui/sync.js src/ui/settings.js src/i18n.js tests/shareddevice.test.js tests/syncsection.test.js tests/flairui.test.js tests/perf-subject.test.js e2e/account.mjs && git commit -m "Shared phone: other tabs follow, and the owner hears what stays behind"`.

```diff
diff --git a/e2e/account.mjs b/e2e/account.mjs
index e3435c7..ea68712 100644
--- a/e2e/account.mjs
+++ b/e2e/account.mjs
@@ -337,6 +337,10 @@ export const accountSections = [
       await page.locator('.sync-card [data-role="verify"]').click();
     };
     const sheet = page.locator('[role="dialog"]');
+    await settings(page);
+    const card = await page.locator('.sync-card').innerText();
+    check(card.includes(en.syncStays(A)) && card.includes(en.syncHelp(false)), 'the card does not say what of A stays, or says that it goes along');
+    await noOverflow(page, 'the line for A', check);
     await signIn(B);
     await sheet.waitFor();
     const text = await sheet.innerText();
@@ -380,6 +384,30 @@ export const accountSections = [
     check(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes(':kept:')).length) === 0, 'a copy stayed behind');
   }),
 
+  section('two tabs: a tab that still shows the old state never takes the owner away', async ({ go, check, base }) => {
+    const A = 'a@example.com';
+    for (const deaf of [false, true]) {
+      const page = await go({ state: stateOf({ syncOn: false }), cfg: { verify: { email: A } } });
+      const tab = await page.context().newPage();
+      // deaf: a tab the phone had frozen hears nothing of what the other tab stores
+      if (deaf) await tab.addInitScript(() => addEventListener('storage', (e) => e.stopImmediatePropagation(), true));
+      await tab.goto(base);
+      await tab.waitForFunction(() => window.__app);
+      await settings(page);
+      await page.locator('.sync-card input[type=email]').fill(A);
+      await page.locator('.sync-card [data-role="send"]').click();
+      await page.locator('.sync-card [data-role="code"]').fill('123456');
+      await page.locator('.sync-card [data-role="verify"]').click();
+      await page.waitForFunction(() => window.__app.state.settings.syncPrint);
+      await tab.waitForTimeout(700);
+      await tab.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))).catch(() => {});
+      await tab.waitForTimeout(700);
+      await tab.waitForFunction(() => window.__app);
+      await tab.evaluate(() => window.__app.updateSettings({ reviewCap: 40 }));
+      check((await stored(tab)).settings.syncOwner === A, `the owner is gone after a save in the other tab (deaf: ${deaf})`);
+    }
+  }),
+
   section('erase everything: signs out, and leaves nothing of a person on the device', async ({ go, check }) => {
     const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com', apiKey: 'sk-ant-test' }), cfg: { session: 'me@example.com' } });
     await firstTwo(page);
diff --git a/src/app.js b/src/app.js
index 645e8ed..be3aeb3 100644
--- a/src/app.js
+++ b/src/app.js
@@ -33,7 +33,7 @@ import { loadModule } from './content/courses/index.js';
 import { commitPlanDraft, newPlanId, withEnglish } from './core/course.js';
 import { backfillFlair, afterSync } from './core/flair.js';
 import { createCloud } from './core/cloud.js';
-import { createSyncer, createAccounts, ownerOf, authReturn } from './core/syncer.js';
+import { createSyncer, createAccounts, ownerOf, handsOf, authReturn } from './core/syncer.js';
 import { recordings } from './core/recordings.js';
 import { confirmAccount, askWhose } from './ui/accountconfirm.js';
 import { homeSubject } from './core/today.js';
@@ -390,11 +390,15 @@ app.connect();
 // Before anything is drawn or synced: finish a switch that was cut short, and give the owner back what was set aside.
 app.accounts.boot();
 writeMeta(app.state);
-// Another tab changed hands or erased everything: this one still holds the old progress and would write it back.
-window.addEventListener('storage', (e) => {
-  if (e.key !== KEY || !e.newValue || app.accounts.closing) return;
-  try { if (JSON.parse(e.newValue).settings.leftovers) location.reload(); } catch { /* not ours */ }
-});
+// Another tab signed in, changed hands or erased everything: this one still holds the old state, and its next save
+// would bring that back, without the owner. Then it loads again. True when it does.
+function takenOver(text) {
+  if (!text || app.accounts.closing) return false;
+  try { if (handsOf(JSON.parse(text)) === handsOf(app.state)) return false; } catch { return false; }
+  location.reload();
+  return true;
+}
+window.addEventListener('storage', (e) => { if (e.key === KEY) takenOver(e.newValue); });
 
 // The page language follows the UI (screen readers, hyphenation, and date
 // inputs in browsers that use it).
@@ -451,6 +455,8 @@ if (app.state.settings.syncOn) {
   });
 }
 document.addEventListener('visibilitychange', () => {
+  // A tab that was frozen heard nothing: look before anything is saved or synced.
+  if (document.visibilityState === 'visible' && takenOver(storage.getItem(KEY))) return;
   if (app.state.settings.syncOn && app.cloud) {
     if (document.visibilityState === 'hidden') app.syncer.leaving();
     else {
diff --git a/src/core/syncer.js b/src/core/syncer.js
index 8da1f9f..feb88cd 100644
--- a/src/core/syncer.js
+++ b/src/core/syncer.js
@@ -201,9 +201,12 @@ export const isStored = (state) => !!state.settings.syncPrint && state.settings.
 export function freshState(state, email, at) {
   const base = defaultState();
   const { lang, theme } = state.settings;
-  return { ...base, settings: { ...base.settings, lang, theme, syncEmail: email, syncOwner: email, syncOn: email !== '', leftovers: { at, all: email === '' } } };
+  return { ...base, settings: { ...base.settings, lang, theme, syncEmail: email, syncOwner: email, syncOn: email !== '', handed: at, leftovers: { at, all: email === '' } } };
 }
 
+// Changes whenever the progress on the device changes hands: by a first sign-in, a switch, an "add" or an erase.
+export const handsOf = (state) => `${ownerOf(state)}|${(state.settings || {}).handed || 0}`;
+
 // Progress set aside for someone else, until it is back with its owner.
 const KEPT = `${KEY}:kept:`;
 const keysOf = (store) => {
@@ -323,7 +326,7 @@ export function createAccounts({ store, getState, write, cloud, syncer, sync, re
     const s = getState();
     const known = from !== '' && from !== UNKNOWN;
     if (hasProgress(s) && !isStored(s) && (answer === 'fresh' || known) && !keepAside(store, s, now())) { say('whoseFailed'); return 'failed'; }
-    const ok = answer === 'fresh' ? await startOver(email) : claim(email, true);
+    const ok = answer === 'fresh' ? await startOver(email) : claim(email, true) || (write(s), false);
     if (!ok) { say('whoseFailed'); return 'failed'; }
     if (answer === 'add') await sync();
     return answer;
@@ -370,6 +373,17 @@ export function createAccounts({ store, getState, write, cloud, syncer, sync, re
       adopt();
       return tidy();
     },
+    // Progress from before any sign-in: the next account that signs in gets it, unless someone says it is not theirs.
+    unclaimed: () => ownerOf(getState()) === '' && hasProgress(getState()),
+    notMine: () => set({ syncOwner: UNKNOWN }),
+    // Sync is off, and the progress of this address is still on the screen of whoever holds the device.
+    staying() {
+      const s = getState();
+      const owner = ownerOf(s);
+      return !s.settings.syncOn && owner !== UNKNOWN && hasProgress(s) ? owner : '';
+    },
+    // Something here may be in no account: erasing would lose it for good.
+    unsaved: () => hasProgress(getState()) && !isStored(getState()),
     // Copies of others, or of an unknown person, for the line in Settings.
     kept: () => listKept(store).filter((k) => k.owner !== ownerOf(getState())),
     takeBack(key) {
diff --git a/src/i18n.js b/src/i18n.js
index eb968ff..f881dd0 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -249,7 +249,7 @@ const STRINGS = {
     loadError: 'This lesson couldn’t load. Check your connection and try again.', retry: 'Try again',
     lessonTitle: 'Lesson', sitTitle: 'Situation', comingSoon: 'Coming soon.',
     startBegin: 'Begin today', startOr: 'Or pick a subject',
-    syncTitle: 'Sync between devices', syncHelp: 'Use the same progress on your phone and laptop. Enter your email; you get a 6-digit code by email. Type it here. The progress on this device then goes into your account. Your API key and settings stay on each device.',
+    syncTitle: 'Sync between devices', syncHelp: (along) => `Use the same progress on your phone and laptop. Enter your email; you get a 6-digit code by email. Type it here.${along ? ' The progress on this device then goes into your account.' : ''} Your API key and settings stay on each device.`,
     syncEmailPh: 'Your email address', syncSend: 'Send me a code', syncSending: 'One moment…', syncBadEmail: 'That doesn’t look like an email address.',
     syncRateLimit: 'Too many login emails in a short time. Try again in an hour and use the newest code.', syncFailed: 'Sync isn’t working right now. Your progress is safe on this device; it tries again later.',
     syncOnAs: (e) => `Sync is on for ${e}.`, syncOnNote: 'Syncs when you open the app and after every change.', syncLast: (d) => `Last synced ${d}`,
@@ -263,12 +263,14 @@ const STRINGS = {
     whoseFresh: 'Start with only my progress', whoseFreshStored: (a) => `The progress of ${a} is already in their own account. It is removed from this device.`,
     whoseFreshKept: (a) => `The progress of ${a} does not go into your account. A copy stays on this device until ${a} signs in here again, because not all of it may be in their account yet.`,
     whoseFreshUnknown: 'This progress does not go into your account. A copy stays on this device. You can find it in Settings, under Sync.',
-    whoseGone: 'Recordings, settings and the API key on this device are deleted.',
+    whoseGone: 'Recordings on this device are deleted for good. The settings and the API key go too.',
+    syncAlong: 'There is already progress on this device. When you sign in, it goes into your account.', syncNotMine: 'That progress is not mine', syncAlongAsk: 'After you sign in, we ask what to do with that progress.',
+    syncStays: (a) => `The progress of ${a} is still on this device. If someone else signs in here and starts fresh, recordings, settings and the API key are deleted for good.`,
     whoseAdd: 'Add this progress to my account', whoseAddNote: (a, b) => `Only if ${a} is also you. Everything goes into the account of ${b}. You cannot undo this.`,
     whoseAddUnknown: (b) => `Only if this progress is yours. Everything goes into the account of ${b}. You cannot undo this.`,
     whoseCancel: 'Cancel and sign out', whoseFailed: 'That did not work: this device could not store it. Nothing has changed.',
-    keptFor: (a) => `This device also holds progress from ${a} that may not be in their account yet. ${a} gets it back by signing in here.`,
-    keptUnknown: 'This device also holds progress, and we do not know whose it is.', keptTake: 'This is mine: add it',
+    keptFor: (a) => `This device also holds progress from ${a} that may not be in their account yet. The copy is not protected. ${a} gets it back by signing in here.`,
+    keptUnknown: 'This device also holds progress, and we do not know whose it is. The copy is not protected.', keptTake: 'This is mine: add it',
     keptTakeConfirm: 'Add this progress to yours? Only do this if you did it yourself. You cannot undo this.',
     figureTitle: 'Interactive figure', figureLoading: 'Loading the figure…', figureHint: 'Try it: tap, drag or use the arrow keys.', figureClose: 'Close full screen',
     moduleIntro: 'Start here: the big picture', filmWatch: 'Watch the film', filmAlso: 'Watch the film too', filmSpeed: 'Playback speed', filmClose: 'Close the film', filmTitle: 'Explainer film with narration',
@@ -612,8 +614,8 @@ const STRINGS = {
     remindUnsupported: 'Not supported here. Install the app to your home screen in Chrome and try again.',
     remindDenied: 'Notifications are blocked. Allow them in your browser settings to use reminders.',
     exportData: 'Export my data',
-    resetData: 'Reset all progress',
-    resetConfirm: (others) => `Delete everything on this device? Your progress, recordings, settings and API key go, and you are signed out. This cannot be undone.${others ? ' Progress of someone else that is kept on this device goes too.' : ''} What is in your account stays there.`,
+    resetData: 'Delete everything on this device',
+    resetConfirm: (others, unsaved) => `Delete everything on this device? Progress, recordings, settings and the API key go, and you are signed out. This cannot be undone. What is in an account stays there.${unsaved ? ' Careful: some of the progress may not be in an account yet. That will be lost.' : ''}${others.length ? ` The kept progress of ${others.map((o) => o || 'someone we do not know').join(', ')} goes too. This may be the only copy.` : ''}`,
     saved: 'Saved',
     install: 'Install on your phone: Chrome menu ⋮ → "Add to Home screen".',
     installBtn: 'Install app',
@@ -944,7 +946,7 @@ const STRINGS = {
     loadError: 'Deze les kon niet laden. Controleer je verbinding en probeer het opnieuw.', retry: 'Opnieuw',
     lessonTitle: 'Les', sitTitle: 'Situatie', comingSoon: 'Komt eraan.',
     startBegin: 'Begin vandaag', startOr: 'Of kies een vak',
-    syncTitle: 'Synchroniseren tussen apparaten', syncHelp: 'Gebruik dezelfde voortgang op je telefoon en laptop. Vul je e-mail in; je krijgt per mail een code van 6 cijfers. Typ hem hier. De voortgang op dit apparaat gaat dan naar jouw account. Je API-sleutel en instellingen blijven op elk apparaat apart.',
+    syncTitle: 'Synchroniseren tussen apparaten', syncHelp: (along) => `Gebruik dezelfde voortgang op je telefoon en laptop. Vul je e-mail in; je krijgt per mail een code van 6 cijfers. Typ hem hier.${along ? ' De voortgang op dit apparaat gaat dan naar jouw account.' : ''} Je API-sleutel en instellingen blijven op elk apparaat apart.`,
     syncEmailPh: 'Je e-mailadres', syncSend: 'Stuur me een code', syncSending: 'Even geduld…', syncBadEmail: 'Dat lijkt geen e-mailadres.',
     syncRateLimit: 'Te veel inlogmails kort na elkaar. Probeer het over een uur opnieuw en gebruik de nieuwste code.', syncFailed: 'Synchroniseren lukt nu niet. Je voortgang staat veilig op dit apparaat; het wordt later opnieuw geprobeerd.',
     syncOnAs: (e) => `Synchroniseren staat aan voor ${e}.`, syncOnNote: 'Synchroniseert als je de app opent en na elke wijziging.', syncLast: (d) => `Laatst gesynchroniseerd ${d}`,
@@ -958,12 +960,14 @@ const STRINGS = {
     whoseFresh: 'Begin met alleen mijn voortgang', whoseFreshStored: (a) => `De voortgang van ${a} staat al in het eigen account van ${a}. Van dit apparaat wordt die verwijderd.`,
     whoseFreshKept: (a) => `De voortgang van ${a} komt niet in jouw account. Een kopie blijft op dit apparaat tot ${a} hier weer inlogt, want misschien staat nog niet alles in dat account.`,
     whoseFreshUnknown: 'Deze voortgang komt niet in jouw account. Een kopie blijft op dit apparaat. Je vindt die in Instellingen, bij Synchroniseren.',
-    whoseGone: 'Opnames, instellingen en de API-sleutel op dit apparaat worden gewist.',
+    whoseGone: 'Opnames op dit apparaat worden voorgoed gewist. Ook de instellingen en de API-sleutel verdwijnen.',
+    syncAlong: 'Op dit apparaat staat al voortgang. Als je inlogt, gaat die naar jouw account.', syncNotMine: 'Die voortgang is niet van mij', syncAlongAsk: 'Na het inloggen vragen we wat er met die voortgang moet gebeuren.',
+    syncStays: (a) => `De voortgang van ${a} staat nog op dit apparaat. Logt iemand anders hier in en begint die opnieuw, dan worden opnames, instellingen en de API-sleutel voorgoed gewist.`,
     whoseAdd: 'Voeg deze voortgang toe aan mijn account', whoseAddNote: (a, b) => `Alleen als ${a} ook van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
     whoseAddUnknown: (b) => `Alleen als deze voortgang van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
     whoseCancel: 'Annuleren en uitloggen', whoseFailed: 'Dat lukte niet: dit apparaat kon het niet opslaan. Er is niets veranderd.',
-    keptFor: (a) => `Op dit apparaat staat ook voortgang van ${a} die misschien nog niet in dat account staat. ${a} krijgt die terug door hier in te loggen.`,
-    keptUnknown: 'Op dit apparaat staat ook voortgang waarvan we niet weten van wie die is.', keptTake: 'Dit is van mij: voeg toe',
+    keptFor: (a) => `Op dit apparaat staat ook voortgang van ${a} die misschien nog niet in dat account staat. De kopie is niet beveiligd. ${a} krijgt die terug door hier in te loggen.`,
+    keptUnknown: 'Op dit apparaat staat ook voortgang waarvan we niet weten van wie die is. De kopie is niet beveiligd.', keptTake: 'Dit is van mij: voeg toe',
     keptTakeConfirm: 'Deze voortgang bij die van jou voegen? Doe dit alleen als je die zelf hebt gemaakt. Je kunt dit niet terugdraaien.',
     figureTitle: 'Interactieve figuur', figureLoading: 'Figuur laden…', figureHint: 'Probeer het: tik, sleep of gebruik de pijltjestoetsen.', figureClose: 'Volledig scherm sluiten',
     moduleIntro: 'Begin hier: het grote plaatje', filmWatch: 'Bekijk de film', filmAlso: 'Bekijk ook de film', filmSpeed: 'Afspeelsnelheid', filmClose: 'Film sluiten', filmTitle: 'Uitlegfilm met gesproken uitleg',
@@ -1307,8 +1311,8 @@ const STRINGS = {
     remindUnsupported: 'Wordt hier niet ondersteund. Installeer de app via Chrome op je startscherm en probeer opnieuw.',
     remindDenied: 'Meldingen zijn geblokkeerd. Sta ze toe in je browserinstellingen om herinneringen te gebruiken.',
     exportData: 'Exporteer mijn data',
-    resetData: 'Alle voortgang wissen',
-    resetConfirm: (others) => `Alles op dit apparaat wissen? Je voortgang, opnames, instellingen en API-sleutel verdwijnen en je wordt uitgelogd. Dit kan niet ongedaan worden.${others ? ' Ook de bewaarde voortgang van iemand anders op dit apparaat verdwijnt.' : ''} Wat in je account staat, blijft daar.`,
+    resetData: 'Alles op dit apparaat wissen',
+    resetConfirm: (others, unsaved) => `Alles op dit apparaat wissen? Voortgang, opnames, instellingen en de API-sleutel verdwijnen en je wordt uitgelogd. Dit kan niet ongedaan worden. Wat in een account staat, blijft daar.${unsaved ? ' Let op: een deel van de voortgang staat misschien nog niet in een account. Dat ben je dan kwijt.' : ''}${others.length ? ` Ook de bewaarde voortgang van ${others.map((o) => o || 'een onbekende').join(', ')} verdwijnt. Dit is misschien de enige kopie.` : ''}`,
     saved: 'Opgeslagen',
     install: 'Installeren op je telefoon: Chrome-menu ⋮ → "Toevoegen aan startscherm".',
     installBtn: 'App installeren',
diff --git a/src/ui/settings.js b/src/ui/settings.js
index cf85b11..499db8d 100644
--- a/src/ui/settings.js
+++ b/src/ui/settings.js
@@ -255,7 +255,7 @@ export function renderSettings(app, _params, root) {
           h('label', { class: 'btn btn-ghost small file-btn' }, importInput, t('importData')),
           h('button', {
             class: 'btn btn-danger small',
-            onclick: () => { if (window.confirm(t('resetConfirm', app.accounts.kept().length))) app.accounts.erase(); },
+            onclick: () => { if (window.confirm(t('resetConfirm', app.accounts.kept().map((k) => k.owner), app.accounts.unsaved()))) app.accounts.erase(); },
           }, t('resetData'))),
         importArea)),
     versionLine,
diff --git a/src/ui/sync.js b/src/ui/sync.js
index 32fa4d5..09e6021 100644
--- a/src/ui/sync.js
+++ b/src/ui/sync.js
@@ -90,8 +90,18 @@ function codeState(app, card, note, pending, now, tick) {
     refresh();
   }, 1000);
 
+  // Progress from before any sign-in goes along with this one. Someone else's: then the question follows after the code.
+  const along = h('div', { class: 'kept-line' });
+  if (app.accounts.unclaimed()) {
+    along.append(h('p', { class: 'muted small' }, t('syncAlong')), h('button', {
+      type: 'button', class: 'btn btn-quiet small', 'data-role': 'not-mine',
+      onclick: () => { app.accounts.notMine(); along.replaceChildren(h('p', { class: 'muted small' }, t('syncAlongAsk'))); },
+    }, t('syncNotMine')));
+  }
+
   card.append(
     h('p', { class: 'small sync-code-sent' }, t('syncCodeSent', email)),
+    along,
     code,
     go,
     note,
@@ -139,7 +149,10 @@ export function syncSection(app, now = Date.now, tick = setInterval) {
         } else note.textContent = sendError(t, res);
       },
     }, t('syncSend'));
-    card.append(h('p', { class: 'muted small' }, t('syncHelp')), email, send, note, ...keptLines(app));
+    const staying = app.accounts.staying();
+    // Only progress that is nobody's yet goes along with a sign-in; with an owner the question comes first.
+    card.append(h('p', { class: 'muted small' }, t('syncHelp', app.accounts.unclaimed())), email, send, note,
+      ...(staying ? [h('p', { class: 'muted small', 'data-role': 'staying' }, t('syncStays', staying))] : []), ...keptLines(app));
     return card;
   }
 
diff --git a/tests/flairui.test.js b/tests/flairui.test.js
index 5e323f4..24c57b9 100644
--- a/tests/flairui.test.js
+++ b/tests/flairui.test.js
@@ -253,7 +253,7 @@ test('the done screen heads the unlocked milestones with the badges title', asyn
 test('settings: picking the other language unlocks bilingual and toasts; picking the same one does not', async () => {
   const { renderSettings } = await import('../src/ui/settings.js');
   const toasts = [];
-  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [] }, go() {}, toast: (x) => toasts.push(x), setState(s) { this.state = s; }, updateSettings(p) { this.state = { ...this.state, settings: { ...this.state.settings, ...p } }; this.lang = this.state.settings.lang; } };
+  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [], unclaimed: () => false, staying: () => '' }, go() {}, toast: (x) => toasts.push(x), setState(s) { this.state = s; }, updateSettings(p) { this.state = { ...this.state, settings: { ...this.state.settings, ...p } }; this.lang = this.state.settings.lang; } };
   const root = document.createElement('div');
   renderSettings(app, {}, root);
   const pick = (label) => [...root.querySelectorAll('.segmented button')].find((x) => x.textContent === label).click();
diff --git a/tests/perf-subject.test.js b/tests/perf-subject.test.js
index f301939..3e8dcbb 100644
--- a/tests/perf-subject.test.js
+++ b/tests/perf-subject.test.js
@@ -77,7 +77,7 @@ test('Task 14: realweek and the guide treat perf as a course subject', () => {
 test('Task 14: the version line holds its place before and after the async fill', async () => {
   const { renderSettings } = await import('../src/ui/settings.js');
   const t = translator('nl');
-  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [] }, go() {}, toast() {}, setState(s) { this.state = s; }, updateSettings() {} };
+  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [], unclaimed: () => false, staying: () => '' }, go() {}, toast() {}, setState(s) { this.state = s; }, updateSettings() {} };
   const had = Object.getOwnPropertyDescriptor(globalThis, 'caches');
   const draw = async (keys) => {
     globalThis.caches = { keys: async () => keys };
diff --git a/tests/shareddevice.test.js b/tests/shareddevice.test.js
index 7ff1216..9272073 100644
--- a/tests/shareddevice.test.js
+++ b/tests/shareddevice.test.js
@@ -3,7 +3,7 @@
 import { test } from 'node:test';
 import assert from 'node:assert/strict';
 import { createCloud } from '../src/core/cloud.js';
-import { createSyncer, createAccounts, ownerOf, printOf, hasProgress, isStored, listKept, UNKNOWN } from '../src/core/syncer.js';
+import { createSyncer, createAccounts, ownerOf, printOf, handsOf, hasProgress, isStored, listKept, UNKNOWN } from '../src/core/syncer.js';
 import { load, save, defaultState, importBackup, KEY } from '../src/core/storage.js';
 import { createRecordings, memoryAdapter } from '../src/core/recordings.js';
 
@@ -191,9 +191,12 @@ test('cancel: B is signed out, the progress stays with A, and B is asked again n
 
 test('add: both are in the account of B, and what A had not stored stays set aside for A', async () => {
   const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
+  await w.recordings.save({ id: 3, ts: 3, drill: 'minute' }, 'audio');
   w.answer = 'add';
   assert.equal(await w.signIn(B), 'add');
   assert.deepEqual(texts(w.row(B)), ['secret of A', 'words of B']);
+  assert.equal((await w.recordings.list()).length, 1);
+  assert.equal(w.app.state.settings.context, 'work of A');
   assert.equal(ownerOf(w.app.state), B);
   assert.equal(w.app.state.settings.apiKey, 'sk-ant-test');
   assert.equal(w.row(A), null);
@@ -328,6 +331,58 @@ test('no room for the copy: the switch does not happen and nothing is lost', asy
   assert.equal(w.asked.length, 2);
 });
 
+test('no room to store an "add": the device stays with A, in memory too', async () => {
+  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
+  w.answer = 'add';
+  const { setItem } = w.store;
+  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
+  assert.equal(await w.signIn(B), 'failed');
+  assert.equal(ownerOf(w.app.state), A);
+  await w.syncer.syncNow();
+  assert.deepEqual(w.server.writes, []);
+});
+
+test('no room to give the copy back: the copy stays until it could be stored', async () => {
+  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
+  w.store.setItem(`${KEY}:kept:${A}`, JSON.stringify({ history: [round(7, 'set aside')] }));
+  const { setItem } = w.store;
+  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
+  w.start();
+  assert.equal(listKept(w.store).length, 1);
+  w.store.setItem = setItem;
+  w.start();
+  assert.deepEqual(texts(load(w.store)), ['secret of A', 'set aside']);
+  assert.deepEqual(listKept(w.store), []);
+});
+
+test('A never signed in, and B says the progress is not theirs: B gets nothing of it, and A can take it back', async () => {
+  const w = world({ state: stateA(), rows: { [B]: rowB() } });
+  assert.equal(w.accounts.unclaimed(), true);
+  w.accounts.notMine();
+  assert.equal(await w.signIn(B), 'fresh');
+  assert.deepEqual(w.asked, [{ email: B, owner: '', stored: false }]);
+  assert.deepEqual(texts(w.row(B)), ['words of B']);
+  assert.deepEqual(w.accounts.kept().map((k) => [k.owner, texts(k.state)]), [['', ['secret of A']]]);
+});
+
+test('every change of hands shows in handsOf, and practising does not', () => {
+  const s = defaultState();
+  const of = (settings) => handsOf({ ...s, settings: { ...s.settings, ...settings } });
+  assert.equal(new Set([of({}), of({ syncOwner: A }), of({ syncOwner: B }), of({ syncOwner: B, handed: 5 }), of({ syncOwner: '', handed: 9 })]).size, 5);
+  assert.equal(of({ syncOwner: A, syncPrint: 'x', syncOn: true }), of({ syncOwner: A }));
+});
+
+test('sync off names the owner whose progress stays; erase knows when something is in no account', async () => {
+  const w = world({ state: stateA() });
+  assert.equal(w.accounts.staying(), '');
+  assert.equal(w.accounts.unsaved(), true);
+  await w.signIn(A);
+  assert.equal(w.accounts.staying(), '');
+  await w.accounts.turnOff();
+  assert.equal(w.accounts.staying(), A);
+  assert.equal(w.accounts.unsaved(), false);
+});
+
 test('erase everything: progress, copies, recordings and the login go; the row stays; a sync under way brings nothing back', async () => {
   const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }), rows: { [A]: stateA() }, session: A });
   await w.recordings.save({ id: 3, ts: 3, drill: 'minute' }, 'audio');
diff --git a/tests/syncsection.test.js b/tests/syncsection.test.js
index fed5744..139362c 100644
--- a/tests/syncsection.test.js
+++ b/tests/syncsection.test.js
@@ -14,9 +14,9 @@ const tick = () => 0;
 const one = (card, role) => card.querySelectorAll(`[data-role="${role}"]`).item(0);
 const flush = () => new Promise((r) => setTimeout(r, 0));
 
-function mkApp({ ui = {}, settings = {}, signedIn = 'same', kept = [], verify = { ok: true, email: 'me@example.com' }, signIn = { ok: true }, sync = { ok: true } } = {}) {
+function mkApp({ ui = {}, settings = {}, signedIn = 'same', kept = [], unclaimed = false, staying = '', verify = { ok: true, email: 'me@example.com' }, signIn = { ok: true }, sync = { ok: true } } = {}) {
   const base = defaultState();
-  const rec = { verifyCalls: [], signInCalls: [], goCalls: [], startSyncCalls: 0, signedInCalls: [], turnOffCalls: 0, takeBackCalls: [], answers: { verify, signIn, sync } };
+  const rec = { verifyCalls: [], signInCalls: [], goCalls: [], startSyncCalls: 0, signedInCalls: [], turnOffCalls: 0, takeBackCalls: [], notMineCalls: 0, answers: { verify, signIn, sync } };
   const cloud = {
     signIn: async (email) => { rec.signInCalls.push(email); return rec.answers.signIn; },
     verify: async (email, code) => { rec.verifyCalls.push([email, code]); return rec.answers.verify; },
@@ -42,6 +42,7 @@ function mkApp({ ui = {}, settings = {}, signedIn = 'same', kept = [], verify =
       },
       turnOff: async () => { rec.turnOffCalls += 1; app.updateSettings({ syncOn: false }); },
       kept: () => kept,
+      unclaimed: () => unclaimed, staying: () => staying, notMine: () => { rec.notMineCalls += 1; return true; },
       takeBack: (key) => { rec.takeBackCalls.push(key); return true; },
     },
   };
@@ -305,3 +306,41 @@ test('progress that is set aside shows in the card; only a copy without a name c
     assert.equal(rec.startSyncCalls, settings.syncOn ? 1 : 0);
   }
 });
+
+test('progress from before any sign-in: the code card says where it goes, and offers a way out', () => {
+  const ui = { syncPending: { email: 'me@example.com', sentAt: NOW } };
+  assert.equal(one(syncSection(mkApp({ ui }).app, () => NOW, tick), 'not-mine'), null);
+  const { app, rec } = mkApp({ ui, unclaimed: true });
+  const card = syncSection(app, () => NOW, tick);
+  assert.ok(card.textContent.includes(en.syncAlong));
+  one(card, 'not-mine').click();
+  assert.equal(rec.notMineCalls, 1);
+  assert.ok(card.textContent.includes(en.syncAlongAsk));
+  assert.equal(one(card, 'not-mine'), null);
+});
+
+test('the help says that progress goes along only when it is unclaimed; a copy says that it is not protected', () => {
+  for (const [lang, along] of [['en', 'The progress on this device then goes into your account.'], ['nl', 'De voortgang op dit apparaat gaat dan naar jouw account.']]) {
+    const s = STRINGS[lang];
+    for (const [opts, says] of [[{ unclaimed: true }, true], [{ staying: 'a@example.com' }, false], [{}, false]]) {
+      const { app } = mkApp(opts);
+      app.t = (k, ...a) => (typeof s[k] === 'function' ? s[k](...a) : s[k]);
+      assert.equal(syncSection(app, () => NOW, tick).textContent.includes(along), says);
+    }
+  }
+  assert.match(en.keptFor('x'), /not protected/);
+  assert.match(en.keptUnknown, /not protected/);
+  assert.match(STRINGS.nl.keptFor('x'), /niet beveiligd/);
+  assert.match(STRINGS.nl.keptUnknown, /niet beveiligd/);
+});
+
+test('what cannot come back is said to be gone for good, in the line and in the question', () => {
+  for (const text of [en.syncStays('x'), en.whoseGone]) assert.match(text, /deleted for good/);
+  for (const text of [STRINGS.nl.syncStays('x'), STRINGS.nl.whoseGone]) assert.match(text, /voorgoed gewist/);
+});
+
+test('sync off: the card says whose progress stays on the device, and what goes when someone starts fresh', () => {
+  assert.equal(one(syncSection(mkApp().app, () => NOW, tick), 'staying'), null);
+  const card = syncSection(mkApp({ staying: '<b>a@example.com' }).app, () => NOW, tick);
+  assert.equal(one(card, 'staying').textContent, en.syncStays('<b>a@example.com'));
+});
```

```diff
diff --git a/src/core/syncer.js b/src/core/syncer.js
index feb88cd..9d3b1fd 100644
--- a/src/core/syncer.js
+++ b/src/core/syncer.js
@@ -262,7 +262,8 @@ export function createAccounts({ store, getState, write, cloud, syncer, sync, re
     for (const k of listKept(store)) if (k.owner === owner) takeBack(k);
   }
   function takeBack(k) {
-    if (!write(mergeStates(getState(), k.state))) return false;
+    const s = getState();
+    if (!write(mergeStates(s, k.state))) { write(s); return false; }
     drop(store, k.key);
     return true;
   }
diff --git a/src/i18n.js b/src/i18n.js
index f881dd0..b677aa4 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -265,13 +265,13 @@ const STRINGS = {
     whoseFreshUnknown: 'This progress does not go into your account. A copy stays on this device. You can find it in Settings, under Sync.',
     whoseGone: 'Recordings on this device are deleted for good. The settings and the API key go too.',
     syncAlong: 'There is already progress on this device. When you sign in, it goes into your account.', syncNotMine: 'That progress is not mine', syncAlongAsk: 'After you sign in, we ask what to do with that progress.',
-    syncStays: (a) => `The progress of ${a} is still on this device. If someone else signs in here and starts fresh, recordings, settings and the API key are deleted for good.`,
+    syncStays: (a) => `The progress of ${a} is still on this device. If someone else signs in here and starts fresh, recordings, settings and the API key are deleted for good. You can erase everything here under Data.`,
     whoseAdd: 'Add this progress to my account', whoseAddNote: (a, b) => `Only if ${a} is also you. Everything goes into the account of ${b}. You cannot undo this.`,
     whoseAddUnknown: (b) => `Only if this progress is yours. Everything goes into the account of ${b}. You cannot undo this.`,
     whoseCancel: 'Cancel and sign out', whoseFailed: 'That did not work: this device could not store it. Nothing has changed.',
     keptFor: (a) => `This device also holds progress from ${a} that may not be in their account yet. The copy is not protected. ${a} gets it back by signing in here.`,
     keptUnknown: 'This device also holds progress, and we do not know whose it is. The copy is not protected.', keptTake: 'This is mine: add it',
-    keptTakeConfirm: 'Add this progress to yours? Only do this if you did it yourself. You cannot undo this.',
+    keptTakeConfirm: (b) => (b ? `This progress goes into the account of ${b}. Only do this if that is you and you did it yourself. You cannot undo this. Is that not you? Then sign in with your own address first.` : 'Add this progress to yours? Only do this if you did it yourself. You cannot undo this.'),
     figureTitle: 'Interactive figure', figureLoading: 'Loading the figure…', figureHint: 'Try it: tap, drag or use the arrow keys.', figureClose: 'Close full screen',
     moduleIntro: 'Start here: the big picture', filmWatch: 'Watch the film', filmAlso: 'Watch the film too', filmSpeed: 'Playback speed', filmClose: 'Close the film', filmTitle: 'Explainer film with narration',
     filmReadAlong: 'Read along', filmKeep: 'Keep offline', filmKept: 'Kept offline', filmKeepFailed: 'Could not keep it; try again', filmCaptions: 'English captions', filmVideo: 'Explainer film', filmFallback: 'The video is not available right now; here is the animated version.', filmTextFallback: 'The film is not available right now; here is the text.',
@@ -962,13 +962,13 @@ const STRINGS = {
     whoseFreshUnknown: 'Deze voortgang komt niet in jouw account. Een kopie blijft op dit apparaat. Je vindt die in Instellingen, bij Synchroniseren.',
     whoseGone: 'Opnames op dit apparaat worden voorgoed gewist. Ook de instellingen en de API-sleutel verdwijnen.',
     syncAlong: 'Op dit apparaat staat al voortgang. Als je inlogt, gaat die naar jouw account.', syncNotMine: 'Die voortgang is niet van mij', syncAlongAsk: 'Na het inloggen vragen we wat er met die voortgang moet gebeuren.',
-    syncStays: (a) => `De voortgang van ${a} staat nog op dit apparaat. Logt iemand anders hier in en begint die opnieuw, dan worden opnames, instellingen en de API-sleutel voorgoed gewist.`,
+    syncStays: (a) => `De voortgang van ${a} staat nog op dit apparaat. Logt iemand anders hier in en begint die opnieuw, dan worden opnames, instellingen en de API-sleutel voorgoed gewist. Alles hier wissen kan bij Gegevens.`,
     whoseAdd: 'Voeg deze voortgang toe aan mijn account', whoseAddNote: (a, b) => `Alleen als ${a} ook van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
     whoseAddUnknown: (b) => `Alleen als deze voortgang van jou is. Alles gaat naar het account van ${b}. Je kunt dit niet terugdraaien.`,
     whoseCancel: 'Annuleren en uitloggen', whoseFailed: 'Dat lukte niet: dit apparaat kon het niet opslaan. Er is niets veranderd.',
     keptFor: (a) => `Op dit apparaat staat ook voortgang van ${a} die misschien nog niet in dat account staat. De kopie is niet beveiligd. ${a} krijgt die terug door hier in te loggen.`,
     keptUnknown: 'Op dit apparaat staat ook voortgang waarvan we niet weten van wie die is. De kopie is niet beveiligd.', keptTake: 'Dit is van mij: voeg toe',
-    keptTakeConfirm: 'Deze voortgang bij die van jou voegen? Doe dit alleen als je die zelf hebt gemaakt. Je kunt dit niet terugdraaien.',
+    keptTakeConfirm: (b) => (b ? `Deze voortgang gaat naar het account van ${b}. Doe dit alleen als jij dat bent en je die zelf hebt gemaakt. Je kunt dit niet terugdraaien. Ben jij dat niet? Log dan eerst in met je eigen adres.` : 'Deze voortgang bij die van jou voegen? Doe dit alleen als je die zelf hebt gemaakt. Je kunt dit niet terugdraaien.'),
     figureTitle: 'Interactieve figuur', figureLoading: 'Figuur laden…', figureHint: 'Probeer het: tik, sleep of gebruik de pijltjestoetsen.', figureClose: 'Volledig scherm sluiten',
     moduleIntro: 'Begin hier: het grote plaatje', filmWatch: 'Bekijk de film', filmAlso: 'Bekijk ook de film', filmSpeed: 'Afspeelsnelheid', filmClose: 'Film sluiten', filmTitle: 'Uitlegfilm met gesproken uitleg',
     filmReadAlong: 'Lees mee', filmKeep: 'Bewaar offline', filmKept: 'Offline bewaard', filmKeepFailed: 'Bewaren lukte niet; probeer opnieuw', filmCaptions: 'Nederlandse ondertiteling', filmVideo: 'Uitlegfilm', filmFallback: 'De video is nu niet beschikbaar; hier is de geanimeerde versie.', filmTextFallback: 'De film is nu niet beschikbaar; hier is de tekst.',
diff --git a/src/ui/sync.js b/src/ui/sync.js
index 09e6021..26d56c9 100644
--- a/src/ui/sync.js
+++ b/src/ui/sync.js
@@ -3,7 +3,7 @@
 // the address (settings.syncEmail).
 import { h } from './dom.js';
 import { cleanCode } from '../core/cloud.js';
-import { pendingCode, resendWait } from '../core/syncer.js';
+import { pendingCode, resendWait, ownerOf, UNKNOWN } from '../core/syncer.js';
 
 const timeFmt = (lang, ts) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ts);
 
@@ -115,7 +115,8 @@ const keptLines = (app) => app.accounts.kept().map(({ key, owner }) => h('div',
   owner ? null : h('button', {
     type: 'button', class: 'btn btn-quiet small', 'data-role': 'take',
     onclick: async () => {
-      if (!window.confirm(app.t('keptTakeConfirm'))) return;
+      const to = ownerOf(app.state); // it goes into this account, whoever holds the device
+      if (!window.confirm(app.t('keptTakeConfirm', to === UNKNOWN ? '' : to))) return;
       if (!app.accounts.takeBack(key)) app.toast(app.t('whoseFailed'));
       else if (app.state.settings.syncOn) await app.startSync();
       app.go('settings');
diff --git a/tests/flairui.test.js b/tests/flairui.test.js
index 24c57b9..4a041e2 100644
--- a/tests/flairui.test.js
+++ b/tests/flairui.test.js
@@ -250,6 +250,24 @@ test('the done screen heads the unlocked milestones with the badges title', asyn
   assert.ok(root.textContent.includes(t('ms_firstWords')));
 });
 
+test('settings: erase names whose copies go, warns about what is in no account, and only goes on after a yes', async () => {
+  const { renderSettings } = await import('../src/ui/settings.js');
+  const had = Object.getOwnPropertyDescriptor(window, 'confirm');
+  let erased = 0;
+  let asked = '';
+  for (const [unsaved, yes] of [[true, false], [false, true]]) {
+    const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, accounts: { kept: () => [{ key: 'k1', owner: 'a@example.com' }, { key: 'k2', owner: '' }], unclaimed: () => false, staying: () => '', unsaved: () => unsaved, erase: () => { erased += 1; } }, go() {}, toast() {}, setState() {}, updateSettings() {} };
+    const root = document.createElement('div');
+    renderSettings(app, {}, root);
+    window.confirm = (text) => { asked = text; return yes; };
+    [...root.querySelectorAll('button')].find((b) => b.textContent === t('resetData')).click();
+    assert.equal(asked, t('resetConfirm', ['a@example.com', ''], unsaved));
+    assert.equal(asked.includes('misschien nog niet in een account'), unsaved);
+    assert.equal(erased, yes ? 1 : 0);
+  }
+  if (had) Object.defineProperty(window, 'confirm', had); else delete window.confirm;
+});
+
 test('settings: picking the other language unlocks bilingual and toasts; picking the same one does not', async () => {
   const { renderSettings } = await import('../src/ui/settings.js');
   const toasts = [];
diff --git a/tests/shareddevice.test.js b/tests/shareddevice.test.js
index 9272073..da24782 100644
--- a/tests/shareddevice.test.js
+++ b/tests/shareddevice.test.js
@@ -355,6 +355,18 @@ test('no room to give the copy back: the copy stays until it could be stored', a
   assert.deepEqual(listKept(w.store), []);
 });
 
+test('no room to add a copy without a name: nothing has changed, in memory too', async () => {
+  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOn: true, syncOwner: B, syncEmail: B } }, rows: { [B]: rowB() }, session: B });
+  w.store.setItem(`${KEY}:kept:?1`, JSON.stringify({ history: [round(7, 'set aside')] }));
+  const { setItem } = w.store;
+  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
+  assert.equal(w.accounts.takeBack(`${KEY}:kept:?1`), false);
+  assert.deepEqual(texts(w.app.state), ['words of B']);
+  await w.syncer.syncNow();
+  assert.deepEqual(texts(w.row(B)), ['words of B']);
+  assert.equal(listKept(w.store).length, 1);
+});
+
 test('A never signed in, and B says the progress is not theirs: B gets nothing of it, and A can take it back', async () => {
   const w = world({ state: stateA(), rows: { [B]: rowB() } });
   assert.equal(w.accounts.unclaimed(), true);
@@ -381,6 +393,8 @@ test('sync off names the owner whose progress stays; erase knows when something
   await w.accounts.turnOff();
   assert.equal(w.accounts.staying(), A);
   assert.equal(w.accounts.unsaved(), false);
+  assert.equal(world({ state: stateA({ syncOwner: UNKNOWN }) }).accounts.staying(), '', 'an unknown owner has no name to show');
+  assert.equal(world({ state: { ...defaultState(), settings: { ...defaultState().settings, syncOwner: A } } }).accounts.staying(), '', 'nothing of A is here');
 });
 
 test('erase everything: progress, copies, recordings and the login go; the row stays; a sync under way brings nothing back', async () => {
@@ -398,6 +412,7 @@ test('erase everything: progress, copies, recordings and the login go; the row s
   assert.deepEqual(Array.from({ length: w.store.length }, (_, i) => w.store.key(i)).sort(), [KEY, 'vp:filmMuted']);
   assert.equal(hasProgress(load(w.store)), false);
   assert.equal(ownerOf(load(w.store)), '');
+  assert.equal(load(w.store).settings.handed, 5000, 'other tabs can see that it changed hands');
   assert.equal(w.app.state.settings.leftovers, undefined);
   assert.equal((await w.recordings.list()).length, 0);
   assert.equal(w.row(A).xp, 900);
diff --git a/tests/syncsection.test.js b/tests/syncsection.test.js
index 139362c..216744a 100644
--- a/tests/syncsection.test.js
+++ b/tests/syncsection.test.js
@@ -297,8 +297,11 @@ test('progress that is set aside shows in the card; only a copy without a name c
     assert.ok(card.textContent.includes(en.keptFor('<b>a@example.com')));
     assert.ok(card.textContent.includes(en.keptUnknown));
     assert.equal(card.querySelectorAll('[data-role="take"]').length, 1);
-    globalThis.window.confirm = () => false;
+    let asked = '';
+    globalThis.window.confirm = (text) => { asked = text; return false; };
     one(card, 'take').click(); await flush();
+    assert.equal(asked, en.keptTakeConfirm(settings.syncEmail || ''));
+    assert.equal(asked.includes('me@example.com'), !!settings.syncOn, 'it names the account the progress goes into');
     assert.deepEqual(rec.takeBackCalls, []);
     globalThis.window.confirm = () => true;
     one(card, 'take').click(); await flush();
@@ -337,6 +340,8 @@ test('the help says that progress goes along only when it is unclaimed; a copy s
 test('what cannot come back is said to be gone for good, in the line and in the question', () => {
   for (const text of [en.syncStays('x'), en.whoseGone]) assert.match(text, /deleted for good/);
   for (const text of [STRINGS.nl.syncStays('x'), STRINGS.nl.whoseGone]) assert.match(text, /voorgoed gewist/);
+  // The way to leave nothing behind, by the name of its group in Settings.
+  for (const s of [en, STRINGS.nl]) assert.ok(s.syncStays('x').endsWith(` ${s.set_data}.`));
 });
 
 test('sync off: the card says whose progress stays on the device, and what goes when someone starts fresh', () => {
```

---

## Integrator

- After Task 5: `CACHE` bump, the push checks, `bash scripts/shellcheck.sh`. This is a push of its own, after Push D has been checked on a phone, never together with it: the new client is then known to work, and versions that write without looking are on their way out.
- `README` and `CLAUDE.md` need no change. In `docs/security-checks.md`, if it exists by then, add: "a new stored key has a rule: `tests/storedkeys.test.js`; two people on one phone: `tests/shareddevice.test.js`".
- **Rollback:** revert the five commits and bump `CACHE`. Older code ignores the new settings, so nothing breaks, but the old problem is back. Copies set aside stay on the device and come back after the next update.

## Phone check for Merijn, after the push

Use two addresses of your own. About five minutes.

1. On your phone, tap "Sync now", then "Turn off sync". Do point 5 now, before you sign in again.
2. Sign in with the second address. **You get the question, and it says that your progress is already in your account.** Choose "Start with only my progress". **You see an empty start.**
3. Do one lesson part. Turn off sync, and sign in with your own address. Choose the same. **Your own progress is back, without that lesson part.**
4. Your API key and your recordings are gone from the phone after step 2; that is meant to happen. Have the key at hand if you use the coach.
5. After turning off sync in step 1, read the line under the email field. **It says that your progress is still on this device, and that recordings, settings and the API key are deleted for good if someone else signs in here and starts fresh.** **It also says that you can erase everything under Data.**
