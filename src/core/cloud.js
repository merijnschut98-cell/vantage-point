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

// A typed sign-in code (spaces allowed), or null. Its length is a setting of the project (Supabase: 6 to 10 digits).
export function cleanCode(v) {
  if (typeof v !== 'string') return null;
  const d = v.replace(/\s+/g, '');
  return /^\d{6,10}$/.test(d) ? d : null;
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
  const json = /json/i.test(res.headers.get('content-type') || '');
  if (!(isRefresh(input) && !res.ok && (res.status >= 500 || res.status === 429 || !json))) return res;
  const wait = retryAfter(res);
  return new Response(null, { status: 503, headers: wait ? { 'retry-after': String(wait) } : {} });
}

// What passes without the user doing anything: no answer at all, a timeout, a
// rate limit, a server that is broken. Also 401: on a device whose clock is
// behind, the token has run out before the client knows, and is renewed later.
// It never ends the session. Any other answer is a refusal.
const passes = (status) => !status || status === 401 || status === 408 || status === 425 || status === 429 || status >= 500;

// Seconds from a Retry-After header (a number or a date), or null. A rate limit
// without one is a minute.
function retryAfter(res) {
  const v = String(res.headers.get('retry-after') || '').trim();
  const secs = /^\d+$/.test(v) ? Number(v) : Math.ceil((Date.parse(v) - Date.now()) / 1000);
  if (Number.isFinite(secs) && secs > 0) return Math.min(secs, 86400);
  return res.status === 429 ? 60 : null;
}

const isRefresh = (input) => String((input && input.url) || input).includes('/auth/v1/token?grant_type=refresh_token');

// expect: optional () => the address this device confirmed for sync. When it
// is given, pull and push refuse a session for any other account.
export function createCloud({ load = (attempt) => import(`${SDK_URL}${attempt ? `?retry=${attempt}` : ''}`), url = SUPABASE_URL, key = SUPABASE_KEY, expect } = {}) {
  let client = null;
  let attempt = 0;
  // Until when the server asked to be left alone. The client retries a failed
  // token refresh by itself within the attempt: during a wait those tries get
  // their answer here and never leave the device.
  const NONE = { from: 0, until: 0 };
  let quiet = NONE;
  let refreshQuiet = NONE;
  // Seconds left; none when the clock was set back to before it was asked.
  const left = (q) => (Date.now() >= q.from && Date.now() < q.until ? Math.ceil((q.until - Date.now()) / 1000) : 0);
  const politeFetch = async (input, init) => {
    if (isRefresh(input) && left(refreshQuiet)) return new Response(null, { status: 503 });
    const res = await authFetch(input, init);
    const wait = res.ok ? null : retryAfter(res);
    if (wait) {
      const asked = { from: Date.now(), until: Date.now() + wait * 1000 };
      if (wait > left(quiet)) quiet = asked;
      if (isRefresh(input)) refreshQuiet = asked;
    }
    return res;
  };
  const waited = () => (left(quiet) ? { wait: left(quiet) } : {});
  // A failed table call, with whether trying again by itself makes sense.
  const refusal = (name, error, status) => ({ ok: false, error: name, detail: error.message, passing: passes(status), ...waited() });
  const get = async () => {
    // A browser remembers a failed import; a retry asks for a fresh URL.
    if (!client) {
      let mod;
      try { mod = await load(attempt); } catch (e) { attempt += 1; throw e; }
      // db.retry off: the client would retry a read by itself, waiting inside the
      // attempt for as long as a server says. The syncer decides when to try again.
      client = mod.createClient(url, key, { auth: { persistSession: true, detectSessionInUrl: false, flowType: 'implicit' }, db: { retry: false }, global: { fetch: politeFetch } });
    }
    return client;
  };
  const user = async (c) => ((await c.auth.getSession()).data.session || {}).user || null;
  // The sign-out that is still running. With a token that has run out and no answer the client goes on for 25 seconds,
  // longer than the app waits, and at the end it removes whatever session is stored then.
  let signingOut = null;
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
    if (!u && error && error.name === 'AuthRetryableFetchError') return { refused: { ok: false, error: 'network', ...waited() } };
    if (!u) return { refused: { ok: false, error: 'auth' } };
    if (expect && !sameAccount(u.email, want)) return { refused: { ok: false, error: 'account', email: u.email } };
    return { u };
  };

  return {
    signIn: (email) => safely(async () => {
      const addr = String(email || '').trim().toLowerCase();
      if (!EMAIL_RE.test(addr)) return { ok: false, error: 'email' };
      const c = await get();
      // The mail carries a code of digits; no link target is named.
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
      // Or it would remove the session that this code gives. Never longer than 30 seconds: a request can hang.
      if (signingOut) await Promise.race([signingOut, new Promise((r) => { setTimeout(r, 30000); })]);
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
      const { data, error, status } = await c.from('progress').select('state, updated_at').eq('user_id', u.id).maybeSingle();
      if (error) return refusal('pull', error, status);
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
      const { data, error, status } = await write.select('updated_at');
      // 23505: the row exists already, another device made it first.
      if (error && error.code !== '23505') return refusal('push', error, status);
      // The row that was written comes back; no row back means nothing was written.
      const next = error ? null : revOf(data);
      return { ok: true, written: next !== null, rev: next };
    }),
    signOut: () => safely(async () => {
      const c = await get();
      const leaving = c.auth.signOut({ scope: 'local' }); // other devices stay signed in
      const over = () => { signingOut = null; };
      signingOut = Promise.resolve(leaving).then(over, over);
      await leaving;
      // The client reports a failed request but may have dropped the session all the same: look, do not guess.
      return (await user(c)) ? { ok: false, error: 'signout' } : { ok: true };
    }),
  };
}
