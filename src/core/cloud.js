// Sync store: one row per user in Supabase (row-level security: only your own
// row). The client library loads on demand, only when sync is used. Every call
// returns { ok, ... } and never throws, so the app keeps working offline.
import { syncable } from './sync.js';

export const SUPABASE_URL = 'https://ysybqtdzcutmyabfwijl.supabase.co';
// Publishable key: safe in the page; row-level security guards the data.
export const SUPABASE_KEY = 'sb_publishable_lODBviZTqHwCMv1SMTVwXQ_kOJ3koNj';
const SDK_URL = '../vendor/supabase.js';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Two addresses name the same account: both set, equal apart from case and
// surrounding spaces. An empty address never matches.
export function sameAccount(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x = a.trim().toLowerCase();
  return x !== '' && x === b.trim().toLowerCase();
}

// The six digits of a typed sign-in code (spaces allowed), or null.
export function cleanCode(v) {
  if (typeof v !== 'string') return null;
  const d = v.replace(/\s+/g, '');
  return /^\d{6}$/.test(d) ? d : null;
}

// The updated_at of the row a write returned, or null.
const revOf = (data) => (Array.isArray(data) && data[0] && typeof data[0].updated_at === 'string' ? data[0].updated_at : null);

const rateLimited = (error) => error.status === 429 || /rate limit/i.test(error.message || '') || /rate_limit/.test(error.code || '');

// The vendored SDK (2.119.2) keeps the stored session on a refresh that failed for no network, on 500 to 504 and
// 520 to 530, and on an ok page that is not JSON. On every other answer it throws the session away. A rate limit
// (429), 544, another 5xx or a proxy's own 4xx page says nothing about the session, so those become a 503: the
// session stays and a later sync tries again. A refused refresh token is a 4xx in JSON and passes.
// tests/vendor.test.js shows this on the real SDK.
export async function authFetch(input, init) {
  const res = await fetch(input, init);
  const refresh = String((input && input.url) || input).includes('/auth/v1/token?grant_type=refresh_token');
  const json = /json/i.test(res.headers.get('content-type') || '');
  return refresh && !res.ok && (res.status >= 500 || res.status === 429 || !json) ? new Response(null, { status: 503 }) : res;
}

// expect: optional () => the address this device confirmed for sync. When it
// is given, pull and push refuse a session for any other account.
export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ? `?retry=${attempt}` : ''}`), url = SUPABASE_URL, key = SUPABASE_KEY, expect } = {}) {
  let client = null;
  let attempt = 0;
  const get = async () => {
    // A browser remembers a failed import; a retry asks for a fresh URL.
    if (!client) {
      let mod;
      try { mod = await load(attempt); } catch (e) { attempt += 1; throw e; }
      client = mod.createClient(url, key, { auth: { persistSession: true, detectSessionInUrl: false, flowType: 'implicit' }, global: { fetch: authFetch } });
    }
    return client;
  };
  const user = async (c) => ((await c.auth.getSession()).data.session || {}).user || null;
  const safely = async (fn) => {
    try { return await fn(); } catch (e) { return { ok: false, error: 'network', detail: String(e && e.message) }; }
  };
  // The session's user, or a refusal before any table call: no session, or a
  // session for another account than the confirmed one.
  // want: the address `expect` named when the call was made, not when the session is read: a device that changes
  // hands in between must not send the old state under the new address.
  const account = async (c, want) => {
    const { data, error } = await c.auth.getSession();
    const u = (data.session || {}).user || null;
    // A refresh that failed for lack of network keeps the stored session, so
    // it is not a sign-out. The client repeats that answer for a minute.
    if (!u && error && error.name === 'AuthRetryableFetchError') return { refused: { ok: false, error: 'network' } };
    if (!u) return { refused: { ok: false, error: 'auth' } };
    if (expect && !sameAccount(u.email, want)) return { refused: { ok: false, error: 'account', email: u.email } };
    return { u };
  };

  return {
    signIn: (email) => safely(async () => {
      const addr = String(email || '').trim().toLowerCase();
      if (!EMAIL_RE.test(addr)) return { ok: false, error: 'email' };
      const c = await get();
      // The mail carries a 6-digit code; no link target is named.
      const { error } = await c.auth.signInWithOtp({ email: addr, options: { shouldCreateUser: true } });
      if (!error) return { ok: true };
      // The mail service allows only a few login emails per hour.
      return { ok: false, error: rateLimited(error) ? 'rate' : 'send', detail: error.message };
    }),
    // Turn a typed code into a session. A wrong and an expired code get the
    // same answer from Supabase, so both are 'code'.
    verify: (email, code) => safely(async () => {
      const addr = String(email || '').trim().toLowerCase();
      if (!EMAIL_RE.test(addr)) return { ok: false, error: 'email' };
      const token = cleanCode(code);
      if (!token) return { ok: false, error: 'code' };
      const c = await get();
      const { data, error } = await c.auth.verifyOtp({ email: addr, token, type: 'email' });
      if (error) return { ok: false, error: rateLimited(error) ? 'rate' : 'code', detail: error.message };
      const s = data && data.session;
      if (!s || !s.user) return { ok: false, error: 'code' };
      return { ok: true, email: s.user.email };
    }),
    // The signed-in email, or null.
    who: () => safely(async () => {
      const u = await user(await get());
      return { ok: true, email: u ? u.email : null };
    }),
    pull: (want = expect && expect()) => safely(async () => {
      const c = await get();
      const { u, refused } = await account(c, want);
      if (refused) return refused;
      const { data, error } = await c.from('progress').select('state, updated_at').eq('user_id', u.id).maybeSingle();
      if (error) return { ok: false, error: 'pull', detail: error.message };
      // rev: the row's updated_at, the exact string, for the write that follows.
      return { ok: true, state: data ? data.state : null, rev: revOf([data]) };
    }),
    // The only write, and never over a row this device has not seen. With
    // `rev` (the row's updated_at) it changes the row only while that still
    // holds; the database compares inside the update, so no other write can
    // slip in between. Without it, a plain insert: it cannot replace a row.
    // written: false means no row came back (another row than the one expected,
    // or an answer without one); ok: false means the write was refused or failed.
    push: (state, rev, want = expect && expect()) => safely(async () => {
      const c = await get();
      const { u, refused } = await account(c, want);
      if (refused) return refused;
      const table = c.from('progress');
      const row = syncable(state);
      const write = typeof rev === 'string' && rev !== ''
        ? table.update({ state: row }).eq('user_id', u.id).eq('updated_at', rev)
        : table.insert({ user_id: u.id, state: row });
      const { data, error } = await write.select('updated_at');
      // 23505: the row exists already, another device made it first.
      if (error && error.code !== '23505') return { ok: false, error: 'push', detail: error.message };
      // The row that was written comes back; no row back means nothing was written.
      const next = error ? null : revOf(data);
      return { ok: true, written: next !== null, rev: next };
    }),
    signOut: () => safely(async () => {
      const c = await get();
      await c.auth.signOut({ scope: 'local' }); // other devices stay signed in
      // The client reports a failed request but may have dropped the session all the same: look, do not guess.
      return (await user(c)) ? { ok: false, error: 'signout' } : { ok: true };
    }),
  };
}
