// Two people, one phone (I3): the real cloud layer, syncer, merge and storage over a stand-in server with a row per
// account. "Reload" builds everything again from what is in the storage, as a closed app does.
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { keepRound, recoverRound } from '../src/core/round.js';
import { dayKey } from '../src/core/progress.js';
import { createCloud } from '../src/core/cloud.js';
import { createSyncer, createAccounts, ownerOf, printOf, handsOf, hasProgress, isStored, listKept, UNKNOWN } from '../src/core/syncer.js';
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
  const w = { store, server, recordings, adapter, asked: [], confirmed: [], said: [], restarts: 0, now: 5000, answer: 'fresh', yes: true, crash: null };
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
      store, getState: () => app.state, write, cloud, syncer: w.syncer, sync: () => w.syncer.syncNow(), recordings, settle: (s) => recoverRound(s),
      askWhose: async (q) => { w.asked.push(q); return typeof w.answer === 'function' ? w.answer(q) : w.answer; },
      confirmAccount: async (e) => { w.confirmed.push(e); return w.yes; },
      say: (k) => w.said.push(k), restart: () => { w.restarts += 1; }, now: () => w.now, wait: () => new Promise(() => {}),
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

test('a round of A that still waits on the cards after the take: counted for A, and never seen by B', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  await w.signIn(A);
  const prompt = { id: 'work:w01', drill: 'real', body: 'x', seenIds: [] };
  w.app.setState(keepRound(w.app.state, { ts: Date.now(), day: dayKey(), prompt, transcript: 'waiting words of A', durationS: 30, targetS: 60, metrics: { words: 15, fillerCount: 0, fillerRate: 0, wpm: 30, fillers: {} }, lang: 'nl', mode: 'type', rating: null, coach: null }));
  assert.equal(await w.signIn(B), 'fresh');
  assert.equal(w.everything().split('waiting words of A').length, 2, 'only in the copy set aside for A');
  assert.equal(w.app.state.ui.pendingRound, undefined);
  assert.equal(JSON.stringify(w.row(B)).includes('of A'), false);
  await w.accounts.turnOff();
  await w.signIn(A);
  assert.deepEqual(texts(w.row(A)), ['secret of A', 'waiting words of A']);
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
  await w.recordings.save({ id: 3, ts: 3, drill: 'minute' }, 'audio');
  w.answer = 'add';
  assert.equal(await w.signIn(B), 'add');
  assert.deepEqual(texts(w.row(B)), ['secret of A', 'words of B']);
  assert.equal((await w.recordings.list()).length, 1);
  assert.equal(w.app.state.settings.context, 'work of A');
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
  assert.equal(w.app.state.settings.syncOn, false, 'B is signed out');
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  w.store.full = false;
  await w.reload();
  assert.equal(w.asked.length, 1, 'no question again without a new sign-in');
  await w.signIn(B);
  assert.equal(w.asked.length, 2);
});

test('no room to store an "add": the device stays with A, in memory too', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  w.answer = 'add';
  const { setItem } = w.store;
  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
  assert.equal(await w.signIn(B), 'failed');
  assert.equal(ownerOf(w.app.state), A);
  assert.equal(w.app.state.settings.syncOn, false, 'B is signed out');
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  await w.syncer.syncNow();
  assert.deepEqual(w.server.writes, []);
});

test('no room to give the copy back: the copy stays until it could be stored', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
  w.store.setItem(`${KEY}:kept:${A}`, JSON.stringify({ history: [round(7, 'set aside')] }));
  const { setItem } = w.store;
  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
  w.start();
  assert.equal(listKept(w.store).length, 1);
  w.store.setItem = setItem;
  w.start();
  assert.deepEqual(texts(load(w.store)), ['secret of A', 'set aside']);
  assert.deepEqual(listKept(w.store), []);
});

test('no room to add a copy without a name: nothing has changed, in memory too', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOn: true, syncOwner: B, syncEmail: B } }, rows: { [B]: rowB() }, session: B });
  w.store.setItem(`${KEY}:kept:?1`, JSON.stringify({ history: [round(7, 'set aside')] }));
  const { setItem } = w.store;
  w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); };
  assert.equal(w.accounts.takeBack(`${KEY}:kept:?1`), false);
  assert.deepEqual(texts(w.app.state), ['words of B']);
  await w.syncer.syncNow();
  assert.deepEqual(texts(w.row(B)), ['words of B']);
  assert.equal(listKept(w.store).length, 1);
});

test('A never signed in, and B says the progress is not theirs: B gets nothing of it, and A can take it back', async () => {
  const w = world({ state: stateA(), rows: { [B]: rowB() } });
  assert.equal(w.accounts.unclaimed(), true);
  w.accounts.notMine();
  assert.equal(await w.signIn(B), 'fresh');
  assert.deepEqual(w.asked, [{ email: B, owner: '', stored: false }]);
  assert.deepEqual(texts(w.row(B)), ['words of B']);
  assert.deepEqual(w.accounts.kept().map((k) => [k.owner, texts(k.state)]), [['', ['secret of A']]]);
});

test('every change of hands shows in handsOf, and practising does not', () => {
  const s = defaultState();
  const of = (settings) => handsOf({ ...s, settings: { ...s.settings, ...settings } });
  assert.equal(new Set([of({}), of({ syncOwner: A }), of({ syncOwner: B }), of({ syncOwner: B, handed: 5 }), of({ syncOwner: '', handed: 9 })]).size, 5);
  assert.equal(of({ syncOwner: A, syncPrint: 'x', syncOn: true }), of({ syncOwner: A }));
});

test('an erase that could not be stored: the push that its writes cancelled is asked for again', async () => {
  const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }), rows: { [A]: stateA() }, session: A });
  let asked = 0;
  w.syncer.changed = () => { asked += 1; };
  w.store.full = true;
  await w.accounts.erase();
  assert.deepEqual([w.said.at(-1), asked, w.accounts.closing], ['whoseFailed', 1, false]);
  assert.equal(w.app.state.xp, 900);
});

test('sync off names the owner whose progress stays; erase knows when something is in no account', async () => {
  const w = world({ state: stateA() });
  assert.equal(w.accounts.staying(), '');
  assert.equal(w.accounts.unsaved(), true);
  await w.signIn(A);
  assert.equal(w.accounts.staying(), '');
  await w.accounts.turnOff();
  assert.equal(w.accounts.staying(), A);
  assert.equal(w.accounts.unsaved(), false);
  assert.equal(world({ state: stateA({ syncOwner: UNKNOWN }) }).accounts.staying(), '', 'an unknown owner has no name to show');
  assert.equal(world({ state: { ...defaultState(), settings: { ...defaultState().settings, syncOwner: A } } }).accounts.staying(), '', 'nothing of A is here');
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
  assert.equal(load(w.store).settings.handed, 5000, 'other tabs can see that it changed hands');
  assert.equal(w.app.state.settings.leftovers, undefined);
  assert.equal((await w.recordings.list()).length, 0);
  assert.equal(w.row(A).xp, 900);
});

test('a recording made while the clock was ahead goes with the rest when the phone changes hands', async () => {
  const w = world({ state: stateA({ syncOwner: A }) });
  await w.recordings.save({ id: 9e12, ts: 9e12, drill: 'minute' }, 'audio of A');
  await w.accounts.erase();
  assert.equal((await w.recordings.list()).length, 0);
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

test('a page that fell asleep during the change of hands does not remove what B recorded in another tab since', async () => {
  const w = world({ state: stateA({ syncOwner: A }) });
  await w.recordings.save({ id: 3, ts: 3 }, 'audio of A');
  const read = w.adapter.allMeta;
  let wake;
  w.adapter.allMeta = async () => { await new Promise((r) => { wake = r; }); return read(); };
  const going = w.accounts.erase();
  while (!wake) await new Promise((r) => setTimeout(r, 0));
  w.now += 3600000;
  await w.adapter.putMeta({ id: w.now - 1000, ts: w.now - 1000 });
  w.adapter.allMeta = read;
  save(w.store, { ...w.app.state, xp: 40 }); // what B did in the other tab
  wake(); await going;
  assert.equal(load(w.store).xp, 40);
  w.start(); await w.booted;
  assert.deepEqual((await w.recordings.list()).map((r) => r.id), [w.now - 1000]);
});

test('at a start, a list of recordings that cannot be read is no empty list: nothing goes, and the next start cleans', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOwner: B, syncEmail: B, leftovers: { at: 5000 } } } });
  await w.booted;
  save(w.store, { ...w.app.state, settings: { ...w.app.state.settings, leftovers: { at: 5000 } } });
  await w.recordings.save({ id: 3, ts: 3 }, 'old'); await w.recordings.save({ id: 6000, ts: 6000 }, 'new');
  const read = w.adapter.allMeta;
  w.adapter.allMeta = async () => { throw new Error('not now'); };
  w.start(); await w.booted;
  w.adapter.allMeta = read;
  assert.deepEqual((await w.recordings.list()).map((r) => r.id), [6000, 3]);
  assert.deepEqual(w.app.state.settings.leftovers, { at: 5000 });
  w.start(); await w.booted;
  assert.deepEqual((await w.recordings.list()).map((r) => r.id), [6000]);
  assert.equal(w.app.state.settings.leftovers, undefined);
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

test('every change of hands is later than the one before, also with the clock set back', async () => {
  const w = world({ state: stateA({ handed: 9000 }), rows: { [B]: rowB() } });
  let last = 9000;
  const later = (what) => { const at = load(w.store).settings.handed; assert.ok(at > last, `${what}: ${at} > ${last}`); last = at; };
  w.accounts.notMine(); later('not mine');
  await w.signIn(B); later('switch');
  w.accounts.takeBack(w.accounts.kept()[0].key); later('taken back');
  await w.accounts.turnOff();
  await w.signIn(B);
  assert.equal(load(w.store).settings.handed, last, 'the same person again is no change of hands');
  w.answer = 'add';
  await w.accounts.turnOff();
  await w.signIn(A); later('add');
});

// app.js cannot be loaded here: its wiring is read as text.
test('app.js wires the guards of a shared device', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /createCloud\(\{ expect: owner \}\)/);
  assert.match(app, /\n\s+account: owner,\n/);
  assert.equal(app.split('if (this.accounts.closing || this.stale) return;').length, 3);
  assert.match(app, /onAccount: \(email\) => \{\s+if \(!this\.state\.settings\.syncOn\) return;/);
  assert.match(app, /if \(res\.ok && first && !this\.state\.settings\.syncOn\)/);
  assert.match(app, /this\.write\(recoverRound\(load\(storage\), this\.today\(\)\)\);[^\n]*\s+this\.accounts\.boot\(\);/);
  assert.match(app, /settle: \(s\) => recoverRound\(s, this\.today\(\)\),/);
  assert.match(app, /write\(next\) \{\s+if \(this\.stale\) return false;/);
  assert.match(app, /if \(at < mine\) \{ if \(storedHanded\(\) < mine\) app\.write\(app\.state\); return false; \}/);
  assert.match(app, /app\.stale = true;[^\n]*\n\s+location\.reload\(\);/);
  assert.match(app, /importBackup\(storage, text, \(backup\) => restoreState\(before, backup\), Math\.max\(Date\.now\(\), handedOf\(before\) \+ 1\)\)/);
});

test('a copy taken back shows in another tab: it cannot save the state without the copy', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOwner: B, syncEmail: B, handed: 7 } } });
  w.store.setItem(`${KEY}:kept:?1`, JSON.stringify({ history: [round(7, 'set aside')] }));
  const other = load(w.store); // what a second tab holds
  assert.equal(w.accounts.takeBack(`${KEY}:kept:?1`), true);
  assert.notEqual(handsOf(load(w.store)), handsOf(other));
});

const failKey = (w) => { const { setItem } = w.store; w.store.setItem = (k, v) => { if (k === KEY) throw new Error('QuotaExceededError'); setItem(k, v); }; return () => { w.store.setItem = setItem; }; };

test('no room to store a first sign-in: nothing is sent, and it is said', async () => {
  const w = world({ state: stateA() });
  const undo = failKey(w);
  assert.equal(await w.signIn(A), 'failed');
  undo();
  assert.deepEqual([w.said, w.server.writes, ownerOf(w.app.state)], [['whoseFailed'], [], '']);
  assert.equal(w.app.state.settings.syncOn, false);
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
});

test('a session without an address never erases anything', async () => {
  const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }) });
  w.store.setItem(`${KEY}:kept:${B}`, JSON.stringify(rowB()));
  assert.equal(await w.accounts.ask(undefined), 'no');
  assert.equal(await w.accounts.signedIn(''), 'no');
  assert.deepEqual([w.asked, w.restarts, texts(load(w.store)), listKept(w.store).length], [[], 0, ['secret of A'], 1]);
});

test('a right code whose session has no address: signed out, and the progress still belongs to nobody', async () => {
  const w = world({ state: stateA() });
  w.store.setItem('sb-x-auth-token', B);
  assert.equal(await w.accounts.signedIn(''), 'no');
  assert.deepEqual([w.said, w.asked, w.server.writes, w.restarts], [['syncSignedOut'], [], [], 0]);
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  assert.deepEqual([ownerOf(w.app.state), w.app.state.settings.syncOn, texts(load(w.store))], ['', false, ['secret of A']]);
});

test('an account that never practised is not progress, also after a sync: the next person gets no question', async () => {
  const w = world({ state: { ...defaultState(), onboarded: true }, rows: { [A]: stateA() } });
  assert.equal(await w.signIn(B), 'same');
  await w.syncer.syncNow(); await w.reload();
  assert.ok(w.app.state.badges && w.app.state.bests.byDrill, 'the sync added its empty parts');
  assert.equal(hasProgress(w.app.state), false);
  await w.accounts.turnOff();
  await w.signIn(A);
  assert.deepEqual(w.asked, []);
  assert.deepEqual(texts(w.app.state), ['secret of A']);
  assert.equal(JSON.stringify(w.row(B)).includes('secret of A'), false);
  // One small thing is progress.
  for (const patch of [{ xp: 1 }, { filmsSeen: ['x'] }, { badges: { ken: 1 } }, { events: [SALARY] }, { seen: { a: 1 } }]) assert.equal(hasProgress({ ...w.app.state, ...patch }), true);
});

test('signing out that hangs: the login is gone from the device all the same', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
  w.store.setItem('sb-x-auth-token', B);
  const acc = createAccounts({ store: w.store, getState: () => w.app.state, write: (s) => { w.app.state = s; return save(w.store, s); }, cloud: { signOut: () => new Promise(() => {}) }, askWhose: async () => 'no', wait: async () => {} });
  assert.equal(await acc.ask(B), 'no');
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
});

test('a backup of A restored on the device of B, then "only my progress": what B had not synced is still there', async () => {
  const w = world({ state: { ...rowB(), settings: { ...defaultState().settings, syncOn: true, syncOwner: B, syncEmail: B } }, rows: { [B]: rowB() }, session: B });
  await w.syncer.syncNow();
  w.server.offline = true; w.play(99, 'offline words of B'); w.server.offline = false;
  assert.equal(importBackup(w.store, JSON.stringify(stateA({ syncOn: true, syncEmail: A }))).ok, true);
  w.accounts.setAside(); // as importJson does, with the old state still in memory
  await w.reload(); await w.reload();
  assert.equal(ownerOf(w.app.state), B);
  assert.deepEqual(texts(w.row(B)), ['offline words of B', 'words of B']);
});

test('setting aside before a backup says when the device could not store it', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
  assert.equal(w.accounts.setAside(), true);
  assert.equal(listKept(w.store).length, 1);
  w.store.full = ':kept:';
  w.play(2, 'more of A');
  assert.equal(w.accounts.setAside(), false);
});

test('app.js sets the old progress aside before a backup of somebody else, and keeps it when that fails', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /if \(!sameOwner\(before, read\.state\) && !this\.accounts\.setAside\(\)\) return \{ ok: false, error: 'save' \};[\s\S]{0,200}importBackup\(/);
});

test('no room to store the switch: the device stays with A, in memory too, and goes on saving', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  const undo = failKey(w);
  assert.equal(await w.signIn(B), 'failed');
  undo();
  assert.equal(ownerOf(w.app.state), A);
  assert.equal(w.accounts.closing, false);
  w.play(2, 'after the failure');
  assert.deepEqual(texts(load(w.store)), ['after the failure', 'secret of A']);
});

test('a second copy for the same person keeps what was in the first; a copy with a name cannot be claimed', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  w.store.setItem(`${KEY}:kept:${A}`, JSON.stringify({ history: [round(7, 'first copy')] }));
  assert.deepEqual(w.accounts.kept(), [], 'the own copy is not shown as someone else\'s');
  await w.signIn(B);
  assert.deepEqual(w.accounts.kept().map((k) => texts(k.state)), [['first copy', 'secret of A']]);
  assert.equal(w.accounts.takeBack(`${KEY}:kept:${A}`), false);
  assert.deepEqual(texts(w.app.state), ['words of B']);
});

test('a copy the storage took but cannot give back does not count: no switch', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  const { setItem } = w.store;
  w.store.setItem = (k, v) => { if (!k.includes(':kept:')) setItem(k, v); };
  assert.equal(await w.signIn(B), 'failed');
  assert.deepEqual(texts(w.app.state), ['secret of A']);
});

test('the same progress without a name is set aside once', async () => {
  const w = world({ state: stateA({ syncOwner: UNKNOWN }) });
  let at = 5000;
  const acc = createAccounts({ store: w.store, getState: () => w.app.state, now: () => (at += 1) });
  assert.equal(acc.setAside(), true);
  assert.equal(acc.setAside(), true);
  assert.equal(listKept(w.store).length, 1);
});

test('erase everything signs out, and not only removes the stored login', async () => {
  const w = world({ state: stateA({ syncOn: true, syncOwner: A, syncEmail: A }) });
  let out = 0;
  const acc = createAccounts({ store: w.store, getState: () => w.app.state, write: (s) => { w.app.state = s; return true; }, cloud: { signOut: async () => { out += 1; } }, recordings: { available: false }, wait: () => new Promise(() => {}) });
  await acc.erase();
  assert.equal(out, 1);
});

test('what was practised while the question was open goes into the copy', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }), rows: { [B]: rowB() } });
  w.answer = () => { w.play(2, 'during the question'); return 'fresh'; };
  await w.signIn(B);
  assert.deepEqual(w.accounts.kept().map((k) => texts(k.state)), [['during the question', 'secret of A']]);
});

test('a copy for the person who signs in comes back at once, not only at the next start', async () => {
  const w = world({ state: { ...defaultState() } });
  w.store.setItem(`${KEY}:kept:${A}`, JSON.stringify({ history: [round(7, 'set aside')] }));
  assert.equal(await w.signIn(A), 'same');
  assert.deepEqual(texts(w.app.state), ['set aside']);
  assert.deepEqual(listKept(w.store), []);
});

test('signing out waits at most 3 seconds', async () => {
  const w = world({ state: stateA({ syncOwner: A, syncEmail: A }) });
  const waits = [];
  const acc = createAccounts({ store: w.store, getState: () => w.app.state, write: (s) => { w.app.state = s; return true; }, cloud: { signOut: () => new Promise(() => {}) }, askWhose: async () => 'no', wait: async (ms) => { waits.push(ms); } });
  const done = await Promise.race([acc.ask(B), new Promise((r) => { setTimeout(r, 500, 'still waiting'); })]);
  assert.deepEqual([done, waits], ['no', [3000]]);
});

test('an owner that is not an address is nobody we know', () => {
  const own = (settings) => ownerOf({ settings });
  assert.equal(own({ syncOwner: 'abc' }), UNKNOWN);
  assert.equal(own({ syncOwner: 'a b@example.com' }), UNKNOWN);
  assert.equal(own({ syncOwner: '' }), '');
  assert.equal(own({ syncOwner: UNKNOWN }), UNKNOWN);
  assert.equal(own({ syncOwner: ' A@Example.com ' }), A);
  assert.equal(own({ syncOn: true, syncEmail: 'abc' }), UNKNOWN);
});

// The app is closed, or a new version loads the page again, while the sign-out is still running.
test('a sign-out that was cut off is finished at the next start', async () => {
  const w = world({ state: stateA({ syncOn: true, syncEmail: A }), session: A });
  await w.reload();
  w.server.hold = new Promise(() => {}); // the last sync gets no answer
  w.accounts.turnOff();
  await new Promise((r) => { setTimeout(r, 5); }); // the sync waits for the server now, for good
  assert.equal(w.store.getItem('sb-x-auth-token'), A);
  await w.reload();
  assert.equal(w.store.getItem('sb-x-auth-token'), null);
  assert.equal(load(w.store).settings.syncOn, false);
  assert.equal('leaving' in load(w.store).settings, false);
  assert.equal(load(w.store).xp, 900);
  w.server.hold = null;
  await w.signIn(A);
  await w.reload();
  assert.equal(w.store.getItem('sb-x-auth-token'), A, 'a new sign-in stays');
});
