import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authFetch, createCloud, sameAccount, cleanCode } from '../src/core/cloud.js';

// A tiny stand-in for the Supabase client: one user, one row.
function fakeSupabase({ user = { id: 'u1', email: 'm@example.com' }, row = null, fail = false, verifyResult = { data: { session: null }, error: null } } = {}) {
  const calls = [];
  const db = { row };
  return {
    calls,
    db,
    options: null,
    auth: {
      verifyOtp: async (args) => { calls.push(['verify', args]); return verifyResult; },
      getSession: async () => ({ data: { session: user ? { user } : null } }),
      signInWithOtp: async (args) => { calls.push(['otp', args]); return fail ? { error: { message: 'rate limit' } } : { error: null }; },
      signOut: async (opts) => { calls.push(['signOut', opts]); return { error: null }; },
    },
    from: (table) => ({
      select: (cols) => { calls.push(['select', table, cols]); return { eq: (_c, id) => ({ maybeSingle: async () => (fail ? { data: null, error: { message: 'down' } } : { data: db.row && db.row.user_id === id ? db.row : null, error: null }) }) }; },
      insert: (rowIn) => ({ select: async () => { calls.push(['insert', table, rowIn]); if (fail) return { data: null, error: { message: 'down' } }; if (db.row) return { data: null, error: { code: '23505', message: 'duplicate key' } }; db.row = { ...rowIn, updated_at: 't1' }; return { data: [{ updated_at: 't1' }], error: null }; } }),
      update: (patch) => {
        const where = [];
        const q = {
          eq: (col, v) => { where.push([col, v]); return q; },
          select: async (cols) => {
            calls.push(['update', table, patch, where, cols]);
            if (fail) return { data: null, error: { message: 'down' } };
            if (!db.row || !where.every(([col, v]) => db.row[col] === v)) return { data: [], error: null };
            db.row = { ...db.row, ...patch, updated_at: 't2' };
            return { data: [{ updated_at: 't2' }], error: null };
          },
        };
        return q;
      },
    }),
  };
}

const cloudWith = (fake) => createCloud({ load: async () => ({ createClient: (_u, _k, opts) => { fake.options = opts; return fake; } }), url: 'https://x.supabase.co', key: 'pk' });

test('sign-in asks for a code and names no link target', async () => {
  const fake = fakeSupabase({ user: null });
  assert.equal((await cloudWith(fake).signIn('  M@Example.com ')).ok, true);
  assert.deepEqual(fake.calls[0], ['otp', { email: 'm@example.com', options: { shouldCreateUser: true } }]);
});

test('the client never reads a session from the URL', async () => {
  const fake = fakeSupabase();
  await cloudWith(fake).who();
  assert.equal(fake.options.auth.detectSessionInUrl, false);
  assert.equal(fake.options.auth.persistSession, true);
});

test('cleanCode takes six to ten digits, with or without spaces, and nothing else', () => {
  assert.equal(cleanCode('123456'), '123456');
  assert.equal(cleanCode(' 123 456 '), '123456');
  assert.equal(cleanCode('12345678'), '12345678', 'the project may send eight');
  assert.equal(cleanCode('1234 5678'), '12345678');
  for (const bad of ['12345', '12345678901', '1234567a', '', null, undefined, '１２３４５６']) assert.equal(cleanCode(bad), null);
});

test('verify sends the address, the code and the email type, and gives the session address back', async () => {
  const fake = fakeSupabase({ user: null, verifyResult: { data: { session: { user: { id: 'u1', email: 'm@example.com' } } }, error: null } });
  assert.deepEqual(await cloudWith(fake).verify(' M@Example.com', '123 456'), { ok: true, email: 'm@example.com' });
  assert.deepEqual(fake.calls[0], ['verify', { email: 'm@example.com', token: '123456', type: 'email' }]);
});

test('a code that is not six digits never reaches the server', async () => {
  const fake = fakeSupabase({ user: null });
  assert.deepEqual(await cloudWith(fake).verify('m@example.com', '12345'), { ok: false, error: 'code' });
  assert.equal(fake.calls.length, 0);
});

test('a wrong or expired code and too many tries are told apart', async () => {
  const wrong = fakeSupabase({ user: null, verifyResult: { data: { session: null }, error: { status: 403, code: 'otp_expired', message: 'Token has expired or is invalid' } } });
  assert.equal((await cloudWith(wrong).verify('m@example.com', '000000')).error, 'code');
  const many = fakeSupabase({ user: null, verifyResult: { data: { session: null }, error: { status: 429, code: 'over_request_rate_limit', message: 'rate limit' } } });
  assert.equal((await cloudWith(many).verify('m@example.com', '000000')).error, 'rate');
});

test('sameAccount ignores case and spaces and never matches an empty address', () => {
  assert.equal(sameAccount(' Me@Example.com ', 'me@example.com'), true);
  assert.equal(sameAccount('me@example.com', 'other@example.com'), false);
  assert.equal(sameAccount('', ''), false);
  assert.equal(sameAccount(null, undefined), false);
});

test('push with a session for another account writes nothing', async () => {
  const fake = fakeSupabase({ user: { id: 'u2', email: 'other@example.com' } });
  const cloud = createCloud({ load: async () => ({ createClient: () => fake }), expect: () => 'me@example.com' });
  assert.deepEqual(await cloud.push({ xp: 1 }), { ok: false, error: 'account', email: 'other@example.com' });
  assert.equal(fake.calls.filter((c) => c[0] === 'insert' || c[0] === 'update').length, 0);
});

test('pull with a session for another account reads nothing', async () => {
  const fake = fakeSupabase({ user: { id: 'u2', email: 'other@example.com' }, row: { user_id: 'u2', state: { xp: 9 } } });
  const cloud = createCloud({ load: async () => ({ createClient: () => fake }), expect: () => 'me@example.com' });
  const res = await cloud.pull();
  assert.equal(res.error, 'account');
  assert.equal('state' in res, false);
  assert.equal(fake.calls.filter((c) => c[0] === 'select').length, 0);
});

test('an empty expected address blocks sync; a matching one lets it through', async () => {
  const fake = fakeSupabase();
  const load = async () => ({ createClient: () => fake });
  assert.equal((await createCloud({ load, expect: () => '' }).push({})).error, 'account');
  assert.equal((await createCloud({ load, expect: () => ' M@Example.com' }).push({})).ok, true);
});

test('push stores only the syncable part of the state, under the signed-in user', async () => {
  const fake = fakeSupabase();
  const res = await cloudWith(fake).push({ xp: 5, settings: { apiKey: 'sk-secret' }, ui: { a: 1 } });
  assert.equal(res.ok, true);
  const [, table, row] = fake.calls.find((c) => c[0] === 'insert');
  assert.equal(table, 'progress');
  assert.equal(row.user_id, 'u1');
  assert.deepEqual(row.state, { xp: 5 });
  assert.ok(!JSON.stringify(row).includes('sk-secret'));
});

test('pull returns the stored state, or null when there is none yet', async () => {
  assert.deepEqual((await cloudWith(fakeSupabase({ row: { user_id: 'u1', state: { xp: 9 } } })).pull()).state, { xp: 9 });
  assert.equal((await cloudWith(fakeSupabase()).pull()).state, null);
});

test('without a session nothing is sent; errors come back as ok:false, never throw', async () => {
  const signedOut = cloudWith(fakeSupabase({ user: null }));
  assert.equal((await signedOut.push({ xp: 1 })).ok, false);
  assert.equal((await signedOut.pull()).ok, false);
  const down = cloudWith(fakeSupabase({ fail: true }));
  assert.equal((await down.push({ xp: 1 })).ok, false);
  assert.equal((await down.pull()).ok, false);
  assert.equal((await down.signIn('a@b.nl')).ok, false);
  const broken = createCloud({ load: async () => { throw new Error('offline'); }, url: 'u', key: 'k' });
  assert.equal((await broken.pull()).ok, false);
});

// A refresh that failed for lack of network leaves no session in the answer,
// but the device is still signed in: 'auth' would turn sync off.
test('a session that could not be refreshed is a network error, a refused one is auth', async () => {
  for (const [name, expected] of [['AuthRetryableFetchError', 'network'], ['AuthApiError', 'auth']]) {
    const fake = fakeSupabase();
    fake.auth.getSession = async () => ({ data: { session: null }, error: { name, message: 'x' } });
    const cloud = cloudWith(fake);
    assert.equal((await cloud.pull()).error, expected, name);
    assert.equal((await cloud.push({ settings: {} })).error, expected, name);
    assert.equal(fake.calls.length, 0);
  }
});

test('an invalid email is refused before any request', async () => {
  const fake = fakeSupabase({ user: null });
  assert.equal((await cloudWith(fake).signIn('not-an-email')).ok, false);
  assert.equal(fake.calls.length, 0);
});

test('after a failed SDK load the next call asks for a fresh copy (browsers cache failed imports)', async () => {
  const attempts = [];
  let fail = true;
  const fake = fakeSupabase();
  const c = createCloud({ load: async (attempt) => { attempts.push(attempt); if (fail) throw new Error('offline'); return { createClient: () => fake }; }, url: 'u', key: 'k' });
  assert.equal((await c.pull()).ok, false);
  fail = false;
  assert.equal((await c.pull()).ok, true);
  assert.deepEqual(attempts, [0, 1]);
});

test('turning sync off signs out this device only', async () => {
  const fake = fakeSupabase();
  await cloudWith(fake).signOut();
  assert.deepEqual(fake.calls.find((x) => x[0] === 'signOut')[1], { scope: 'local' });
});

test('too many login emails is its own error, so the app can say when to try again', async () => {
  const fake = fakeSupabase({ user: null });
  fake.auth.signInWithOtp = async () => ({ error: { message: 'email rate limit exceeded', status: 429, code: 'over_email_send_rate_limit' } });
  const res = await cloudWith(fake).signIn('a@b.nl');
  assert.equal(res.ok, false);
  assert.equal(res.error, 'rate');
});

test('without a row, push is a plain insert and gives back its updated_at', async () => {
  const fake = fakeSupabase();
  assert.deepEqual(await cloudWith(fake).push({ xp: 1 }), { ok: true, written: true, rev: 't1' });
  assert.deepEqual(fake.calls, [['insert', 'progress', { user_id: 'u1', state: { xp: 1 } }]]);
});

test('an insert onto a row that exists writes nothing and is not an error', async () => {
  const fake = fakeSupabase({ row: { user_id: 'u1', state: { xp: 9 }, updated_at: 't0' } });
  for (const rev of [undefined, null, '']) assert.deepEqual(await cloudWith(fake).push({ xp: 1 }, rev), { ok: true, written: false, rev: null });
  assert.deepEqual(fake.db.row.state, { xp: 9 });
  assert.equal(fake.calls.filter((c) => c[0] === 'update').length, 0);
});

test('with an updated_at, push compares in the write itself: one request, filtered on the user and the updated_at', async () => {
  const fake = fakeSupabase({ row: { user_id: 'u1', state: { xp: 1 }, updated_at: 't1' } });
  const res = await cloudWith(fake).push({ xp: 5, settings: { apiKey: 'sk-ant-test' }, ui: { a: 1 } }, 't1');
  assert.deepEqual(res, { ok: true, written: true, rev: 't2' });
  assert.deepEqual(fake.calls, [['update', 'progress', { state: { xp: 5 } }, [['user_id', 'u1'], ['updated_at', 't1']], 'updated_at']]);
});

test('push onto a row another device has written since changes nothing', async () => {
  const fake = fakeSupabase({ row: { user_id: 'u1', state: { xp: 9 }, updated_at: 'later' } });
  assert.deepEqual(await cloudWith(fake).push({ xp: 5 }, 't1'), { ok: true, written: false, rev: null });
  assert.deepEqual(fake.db.row.state, { xp: 9 });
});

test('a refused or failed write is told apart from a changed row', async () => {
  const fake = fakeSupabase({ row: { user_id: 'u1', state: {}, updated_at: 't1' } });
  const other = createCloud({ load: async () => ({ createClient: () => fake }), expect: () => 'x@example.com' });
  assert.equal((await other.push({ xp: 1 }, 't1')).error, 'account');
  assert.equal(fake.calls.length, 0);
  for (const rev of [null, 't1']) {
    const res = await cloudWith(fakeSupabase({ fail: true })).push({ xp: 1 }, rev);
    assert.deepEqual([res.ok, res.error, 'written' in res], [false, 'push', false]);
  }
});

test('pull gives the row its updated_at as the string it is, or null without a row', async () => {
  const rev = '2026-12-22T10:00:00.123456+00:00';
  assert.equal((await cloudWith(fakeSupabase({ row: { user_id: 'u1', state: {}, updated_at: rev } })).pull()).rev, rev);
  assert.equal((await cloudWith(fakeSupabase()).pull()).rev, null);
});

test('an answer without a row never counts as written, for an insert as for an update', async () => {
  for (const data of [null, '', [], [{}]]) {
    for (const rev of [null, 't1']) {
      const answer = { select: async () => ({ data, error: null }) };
      const filtered = { eq: () => filtered, ...answer };
      const fake = fakeSupabase();
      fake.from = () => ({ insert: () => answer, update: () => filtered });
      assert.deepEqual(await cloudWith(fake).push({ xp: 1 }, rev), { ok: true, written: false, rev: null }, `${JSON.stringify(data)} ${rev}`);
    }
  }
});

test('the account is the one of the moment of the call: a device that changes hands in between sends nothing', async () => {
  for (const call of [(c) => c.push({ xp: 900 }), (c) => c.push({ xp: 900 }, 't1'), (c) => c.pull()]) {
    let owner = 'a@example.com';
    const fake = fakeSupabase({ user: { id: 'u2', email: 'b@example.com' } });
    const cloud = createCloud({ load: async () => ({ createClient: () => fake }), url: 'https://x.supabase.co', key: 'pk', expect: () => owner });
    const res = call(cloud);
    owner = 'b@example.com';
    assert.equal((await res).error, 'account');
    assert.equal(fake.calls.length, 0);
  }
});

test('signing out says so when the session is still there', async () => {
  const kept = fakeSupabase();
  assert.deepEqual(await cloudWith(kept).signOut(), { ok: false, error: 'signout' });
  assert.equal((await cloudWith(fakeSupabase({ user: null })).signOut()).ok, true);
});

// The real SDK drops the stored session on any other answer to a refresh, and then sync is off until a new code.
test('a refresh that meets a broken server is a 503 for the SDK; a refused refresh token passes', async (t) => {
  const url = 'https://x.supabase.co/auth/v1/token?grant_type=refresh_token';
  const answer = (status, type) => { t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status, headers: { 'content-type': type } })); };
  for (const [status, type, expected] of [[500, 'application/json', 503], [522, 'text/html', 503], [429, 'application/json', 503], [403, 'text/html', 503], [400, 'application/json', 400], [403, 'application/json', 403], [200, 'application/json', 200]]) {
    answer(status, type);
    assert.equal((await authFetch(url, {})).status, expected, `${status} ${type}`);
  }
  answer(500, 'application/json');
  assert.equal((await authFetch('https://x.supabase.co/rest/v1/progress', {})).status, 500, 'only a refresh');
});
