// Sign-in by code and the account question in a real browser at 320 x 640 (security plan, Task 2, F1).
// No real sign-in and no real email: both SDK addresses answer a fake module that records every auth call on
// window.__auth and every table call on window.__calls (kept across a reload), and reads its answers from localStorage '__fakeCfg'.
// Sections: a login link in the address bar does nothing (signed out and signed in); the code field survives a page
// that was thrown away; a wrong code; resend after the wait; another address; a device that already syncs; a device
// whose session is for another address than its syncEmail (nothing read or written before a yes).
// Run: node e2e/account.mjs [outDir]
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { STRINGS } from '../src/i18n.js';

const KEY = 'spraakwater:v1';
const en = STRINGS.en;
const HISTORY = [{ ts: 1700000000000, drill: 'minute', promptId: 'topic:t01', lang: 'en', mode: 'type', durationS: 40, transcript: 'x', metrics: { words: 60, wpm: 90, fillerCount: 1, fillerRate: 1.5, fillers: {} }, rating: 3, xp: 20 }];
const stateOf = (settings = {}) => ({ onboarded: true, xp: 120, history: HISTORY, ui: { subject: 'speak' }, settings: { lang: 'en', syncOn: false, syncEmail: '', ...settings } });

// The fake supabase-js: createClient(url, key, options).
const FAKE = `
const cfg = () => { try { return JSON.parse(localStorage.getItem('__fakeCfg') || '{}'); } catch { return {}; } };
const rec = (name, x) => { (window[name] = window[name] || []).push(x); try { sessionStorage.setItem(name, JSON.stringify(window[name])); } catch { /* blocked */ } };
export function createClient(url, key, options) {
  window.__opts = options;
  window.__loads = (window.__loads || 0) + 1;
  const as = (email) => ({ user: { id: email.toLowerCase(), email } });
  let session = cfg().session ? as(cfg().session) : null;
  // Kept across a reload, as the real client does; a row per account in '__rows'.
  const keep = (email) => { session = email ? as(email) : null; localStorage.setItem('__fakeCfg', JSON.stringify({ ...cfg(), session: email })); };
  const rows = () => JSON.parse(localStorage.getItem('__rows') || '{}');
  const put = (id, state) => { const r = rows(); r[id] = { state, updated_at: 't' + Date.now() + Math.random() }; localStorage.setItem('__rows', JSON.stringify(r)); return r[id].updated_at; };
  return {
    auth: {
      getSession: async () => (cfg().offline ? { data: { session: null }, error: { name: 'AuthRetryableFetchError' } } : { data: { session }, error: null }),
      signInWithOtp: async (args) => { rec('__auth', ['otp', args]); return cfg().otp || { data: {}, error: null }; },
      verifyOtp: async (args) => {
        rec('__auth', ['verify', args]);
        const a = cfg().verify || {};
        if (a.error) return { data: { session: null, user: null }, error: a.error };
        keep(a.email || args.email);
        return { data: { session, user: session.user }, error: null };
      },
      signOut: async () => { rec('__auth', ['signOut']); keep(null); return { error: null }; },
    },
    from: (table) => ({
      select: () => {
        rec('__calls', ['select', table]);
        return { eq: (_c, id) => ({ maybeSingle: async () => (cfg().selectFail ? { data: null, error: { message: 'boom' } } : { data: rows()[id] || null, error: null }) }) };
      },
      insert: (row) => ({ select: async () => { rec('__calls', ['insert', table, row]); return { data: [{ updated_at: put(row.user_id, row.state) }], error: null }; } }),
      update: (row) => {
        const at = {};
        const q = { eq: (c, v) => { at[c] = v; return q; }, select: async () => {
          rec('__calls', ['update', table, row]);
          const now = rows()[at.user_id];
          return { data: now && now.updated_at === at.updated_at ? [{ updated_at: put(at.user_id, row.state) }] : [], error: null };
        } };
        return q;
      },
    }),
  };
}`;
const fulfillFake = (route) => route.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: FAKE });

async function open(browser, server, errors, { state, cfg = {}, hash = '', clock = false }) {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' });
  await ctx.route('**/src/vendor/supabase.js*', fulfillFake);
  // Seed once: a later page.goto('/') and a second tab keep what the app stored.
  await ctx.addInitScript(([k, s, c]) => {
    try {
      if (!localStorage.getItem('__seeded')) {
        localStorage.setItem(k, JSON.stringify(s));
        localStorage.setItem('__fakeCfg', JSON.stringify(c));
        localStorage.setItem('__seeded', '1');
      }
      // What the fake recorded before a reload stays visible after it.
      for (const n of ['__auth', '__calls']) { const v = sessionStorage.getItem(n); if (v) window[n] = JSON.parse(v); }
    } catch { /* storage blocked */ }
  }, [KEY, state, cfg]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  if (clock) await page.clock.install();
  await page.goto(`${server.base}${hash}`);
  await page.waitForFunction(() => window.__app);
  return { ctx, page };
}

const stored = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const win = (page, name) => page.evaluate((n) => window[n], name);
const setCfg = (page, patch) => page.evaluate((p) => localStorage.setItem('__fakeCfg', JSON.stringify({ ...JSON.parse(localStorage.getItem('__fakeCfg') || '{}'), ...p })), patch);
const settings = async (page) => { await page.evaluate(() => window.__app.go('settings')); await page.locator('.sync-card').waitFor(); };
const firstTwo = async (page) => {
  await page.waitForFunction(() => (window.__calls || []).length >= 2, null, { timeout: 5000 });
  return (await win(page, '__calls')).slice(0, 2).map((c) => c[0]);
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function noOverflow(page, where, check) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}
async function tall(page, sel, where, check) {
  const hs = await page.locator(sel).evaluateAll((els) => els.filter((e) => e.offsetParent !== null).map((e) => [e.dataset.role || e.dataset.answer || e.type || e.tagName, Math.round(e.getBoundingClientRect().height)]));
  check(hs.length > 0, `${where}: no controls found for ${sel}`);
  for (const [name, hgt] of hs) check(hgt >= 44, `${where}: ${name} is ${hgt} px high`);
}

const section = (name, fn) => ({
  name,
  run: async ({ browser, server }) => {
    const errors = [];
    const check = (ok, msg) => { if (!ok) errors.push(`[${name}] ${msg}`); };
    const opened = [];
    const go = async (opts) => { const o = await open(browser, server, errors, opts); opened.push(o.ctx); return o.page; };
    try { await fn({ go, check, base: server.base }); } catch (e) { errors.push(`[${name}] ${e.message.split('\n')[0]}`); }
    for (const c of opened) await c.close();
    return errors;
  },
});

async function linkIgnored(page, check, where) {
  check(await page.evaluate(() => location.hash) === '', `${where}: the hash is still there`);
  check(!(await page.evaluate(() => location.href)).includes('access_token'), `${where}: access_token in the address`);
  const toast = await page.locator('.toast', { hasText: en.syncUseCode }).count();
  check(toast === 1, `${where}: no toast reading syncUseCode`);
  await page.waitForTimeout(300);
  check(await win(page, '__loads') === undefined, `${where}: the SDK was loaded`);
  check(await win(page, '__calls') === undefined, `${where}: a table was called`);
  const sb = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('sb-')));
  check(sb.length === 0, `${where}: a session key was stored (${sb.join(', ')})`);
}

const TOKEN = '#access_token=x.y.z&refresh_token=r&type=magiclink';
const EXPIRED = '#error=access_denied&error_code=otp_expired';

export const accountSections = [
  section('link ignored: a token or an error in the hash does nothing on a signed-out device', async ({ go, check }) => {
    for (const hash of [TOKEN, EXPIRED]) {
      const page = await go({ state: stateOf(), hash });
      await linkIgnored(page, check, hash.slice(0, 14));
    }
  }),

  section('link ignored while signed in: the device goes on syncing as itself', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com' }), cfg: { session: 'me@example.com' }, hash: TOKEN });
    check(await page.evaluate(() => location.hash) === '', 'the hash is still there');
    check(same(await firstTwo(page), ['select', 'insert']), 'the first two calls are not a select then an insert');
    const opts = await win(page, '__opts');
    check(opts && opts.auth && opts.auth.detectSessionInUrl === false, `detectSessionInUrl is ${opts && opts.auth && opts.auth.detectSessionInUrl}`);
    check((await stored(page)).settings.syncEmail === 'me@example.com', 'syncEmail changed');
    check(await page.locator('[role="dialog"]').count() === 0, 'a sheet showed');
  }),

  section('code: send, leave for the mail app, come back, type the code', async ({ go, check, base }) => {
    const page = await go({ state: stateOf() });
    await settings(page);
    await page.locator('.sync-card input[type=email]').fill('Me@Example.com');
    await page.locator('.sync-card [data-role="send"]').click();
    const code = page.locator('.sync-card [data-role="code"]');
    await code.waitFor();
    const auth0 = (await win(page, '__auth'))[0];
    check(same(auth0, ['otp', { email: 'me@example.com', options: { shouldCreateUser: true } }]), `otp call was ${JSON.stringify(auth0)}`);
    check(await code.getAttribute('inputmode') === 'numeric', 'inputmode is not numeric');
    check(await code.getAttribute('autocomplete') === 'one-time-code', 'autocomplete is not one-time-code');
    check(await page.locator('.sync-card [data-role="resend"]').isDisabled(), 'resend is enabled right after a send');
    await noOverflow(page, 'code field', check);
    await tall(page, '.sync-card button, .sync-card input', 'code field', check);
    // The page is thrown away while the mail app is open.
    await page.goto(base);
    await page.waitForFunction(() => window.__app);
    await settings(page);
    await code.waitFor();
    check((await page.locator('.sync-card .sync-code-sent').innerText()).includes('me@example.com'), 'the line does not name the address');
    check(await page.locator('.sync-card [data-role="resend"]').isDisabled(), 'resend is enabled after the reload');
    await code.fill('123 456');
    await page.locator('.sync-card [data-role="verify"]').click();
    check(same(await firstTwo(page), ['select', 'insert']), 'the first two calls are not a select then an insert');
    const auth1 = (await win(page, '__auth'))[1];
    check(same(auth1, ['verify', { email: 'me@example.com', token: '123456', type: 'email' }]), `verify call was ${JSON.stringify(auth1)}`);
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).settings.syncOn === true, KEY);
    const st = await stored(page);
    check(st.settings.syncEmail === 'me@example.com', `syncEmail is ${st.settings.syncEmail}`);
    check(!('syncPending' in st.ui), 'ui.syncPending is still there');
    const row = (await win(page, '__calls'))[1][2];
    for (const k of ['settings', 'ui', 'plan']) check(!(k in row.state), `the written state has ${k}`);
  }),

  section('wrong code: say so, empty the field, read and write nothing; a good code still works', async ({ go, check }) => {
    const pending = { email: 'me@example.com', sentAt: Date.now() };
    const page = await go({ state: { ...stateOf(), ui: { subject: 'speak', syncPending: pending } }, cfg: { verify: { error: { status: 403, code: 'otp_expired', message: 'Token has expired or is invalid' } } } });
    await settings(page);
    const code = page.locator('.sync-card [data-role="code"]');
    await code.fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    await page.locator('.sync-card .sync-note', { hasText: en.syncCodeWrong }).waitFor();
    check(await code.inputValue() === '', 'the field was not emptied');
    check(await code.evaluate((el) => document.activeElement === el), 'the field has no focus');
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called');
    check((await stored(page)).settings.syncOn === false, 'sync turned on');
    await setCfg(page, { verify: {} });
    await code.fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    check(same(await firstTwo(page), ['select', 'insert']), 'a good code after a wrong one did not start sync');
  }),

  section('wrong code: a good code with a failing first sync shows the signed-in card', async ({ go, check }) => {
    const pending = { email: 'me@example.com', sentAt: Date.now() };
    const page = await go({ state: { ...stateOf(), ui: { subject: 'speak', syncPending: pending } }, cfg: { selectFail: true } });
    await settings(page);
    await page.locator('.sync-card [data-role="code"]').fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    await page.locator('.sync-card .sync-note', { hasText: en.syncFailed }).waitFor();
    check(await page.locator('.sync-card .btn', { hasText: en.syncNow }).count() === 1, 'no Sync now button');
    check(await page.locator('.sync-card input[type=email]').count() === 0, 'the email field shows');
    check((await stored(page)).settings.syncOn === true, 'syncOn is not true');
  }),

  section('resend: only after the wait, and the wait starts again; a rate limit says so', async ({ go, check }) => {
    const page = await go({ state: stateOf(), clock: true });
    await settings(page);
    await page.locator('.sync-card input[type=email]').fill('me@example.com');
    await page.locator('.sync-card [data-role="send"]').click();
    const resend = page.locator('.sync-card [data-role="resend"]');
    await resend.waitFor();
    check(await resend.isDisabled(), 'resend is enabled right after a send');
    const before = await resend.innerText();
    await page.clock.fastForward(5000);
    const after = await resend.innerText();
    check(before !== after && /\d+ s\)$/.test(after), `the label does not count down (${before} -> ${after})`);
    await page.clock.fastForward(61000);
    check(!(await resend.isDisabled()), 'resend is still disabled after the wait');
    check(await resend.innerText() === en.syncCodeResend, `label after the wait: ${await resend.innerText()}`);
    await resend.click();
    await page.waitForFunction(() => (window.__auth || []).filter((a) => a[0] === 'otp').length === 2);
    check(await resend.isDisabled(), 'resend is enabled right after a resend');
    await setCfg(page, { otp: { data: {}, error: { status: 429, message: 'rate limit' } } });
    await page.clock.fastForward(61000);
    await resend.click();
    await page.locator('.sync-card .sync-note', { hasText: en.syncRateLimit }).waitFor();
  }),

  section('another address: back to the email field', async ({ go, check }) => {
    const pending = { email: 'me@example.com', sentAt: Date.now() };
    const page = await go({ state: { ...stateOf(), ui: { subject: 'speak', syncPending: pending } } });
    await settings(page);
    await page.locator('.sync-card [data-role="other"]').click();
    await page.locator('.sync-card input[type=email]').waitFor();
    check(!('syncPending' in (await stored(page)).ui), 'ui.syncPending is still there');
  }),

  section('existing: a device that already syncs goes on with no question', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com' }), cfg: { session: 'Me@Example.com' } });
    check(same(await firstTwo(page), ['select', 'insert']), 'the first two calls are not a select then an insert');
    check(await page.locator('[role="dialog"]').count() === 0, 'a sheet showed');
    await settings(page);
    check(await page.locator('.sync-card [data-role="code"]').count() === 0, 'a code field showed');
    check((await stored(page)).settings.syncOn === true, 'sync turned off');
  }),

  section('background: after a failed sync nothing is pushed, after a good one it is', async ({ go, check }) => {
    const hide = (page) => page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    const writes = async (page) => ((await win(page, '__calls')) || []).filter((c) => c[0] === 'insert' || c[0] === 'update').length;
    const start = { state: stateOf({ syncOn: true, syncEmail: 'me@example.com' }), cfg: { session: 'me@example.com', offline: true } };
    const page = await go(start);
    await page.waitForFunction(() => window.__app.syncer && window.__app.syncer.status().error === 'network');
    await setCfg(page, { offline: false });
    await hide(page);
    await page.waitForTimeout(400);
    check(await writes(page) === 0, 'a row was written after a failed sync');

    const page2 = await go({ ...start, cfg: { session: 'me@example.com' } });
    await page2.waitForFunction(() => window.__app.syncer && window.__app.syncer.status().lastSync !== null);
    await hide(page2);
    // the sync's insert, then the compare-and-write on the way out
    await page2.waitForFunction(() => (window.__calls || []).some((c) => c[0] === 'update'), null, { timeout: 5000 });
    check(await writes(page2) === 2, `${await writes(page2)} writes after leaving, not 2`);
  }),

  section('legacy mismatch: one question, nothing read or written before a yes', async ({ go, check, base }) => {
    const start = { state: stateOf({ syncOn: true, syncEmail: '' }), cfg: { session: 'other@example.com' } };
    const page = await go(start);
    const sheet = page.locator('[role="dialog"]');
    await sheet.waitFor();
    check((await sheet.innerText()).includes('other@example.com'), 'the sheet does not name the address');
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called before an answer');
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.waitForTimeout(400);
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called when the app went to the background');
    await page.goto(base);
    await page.waitForFunction(() => window.__app);
    await sheet.waitFor();
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called after a reload');
    await tall(page, '[role="dialog"] button', 'sheet', check);
    await noOverflow(page, 'sheet', check);
    await page.locator('[data-answer="no"]').click();
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).settings.syncOn === false, KEY);
    check(((await win(page, '__auth')) || []).some((a) => a[0] === 'signOut'), 'signOut was not called');
    await page.waitForTimeout(300);
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called after no');
    const st = await stored(page);
    check(st.xp === 120 && same(st.history, HISTORY), 'xp or history changed');
    check(await sheet.count() === 0, 'the sheet is still there');

    const page2 = await go(start);
    await page2.locator('[role="dialog"]').waitFor();
    check((await page2.locator('[role="dialog"]').innerText()).includes(en.whoseTitleUnknown), 'the sheet does not ask whose progress it is');
    await page2.locator('[data-answer="add"]').click();
    check(same(await firstTwo(page2), ['select', 'insert']), 'yes did not start sync');
    const st2 = await stored(page2);
    check(st2.settings.syncEmail === 'other@example.com', `syncEmail is ${st2.settings.syncEmail}`);
    check(st2.settings.syncOn === true, 'syncOn is not true');
  }),

  section('shared phone: B signs in where A practised; nothing of A reaches B, and A gets it back', async ({ go, check, base }) => {
    const A = 'a@example.com';
    const B = 'b@example.com';
    const settingsA = { syncOn: false, syncEmail: A, syncOwner: A, apiKey: 'sk-ant-test', context: 'work of A' };
    const page = await go({ state: { ...stateOf(settingsA), events: [{ id: 'e1', date: '2026-12-24', type: 'other', text: 'Salary talk', reflection: null }] } });
    await page.evaluate(async (b) => {
      localStorage.setItem('__rows', JSON.stringify({ [b]: { state: { onboarded: true, xp: 10, history: [], events: [] }, updated_at: 't0' } }));
      const { recordings } = await import('./src/core/recordings.js');
      await recordings().save({ id: 5, ts: 5, drill: 'minute', body: '', transcript: 'x' }, new Blob(['a']));
    }, B);
    const rows = () => page.evaluate(() => JSON.parse(localStorage.getItem('__rows')));
    const signIn = async (email) => {
      await settings(page);
      await page.locator('.sync-card input[type=email]').fill(email);
      await page.locator('.sync-card [data-role="send"]').click();
      await page.locator('.sync-card [data-role="code"]').fill('123456');
      await page.locator('.sync-card [data-role="verify"]').click();
    };
    const sheet = page.locator('[role="dialog"]');
    await settings(page);
    const card = await page.locator('.sync-card').innerText();
    check(card.includes(en.syncStays(A)) && card.includes(en.syncHelp(false)), 'the card does not say what of A stays, or says that it goes along');
    await noOverflow(page, 'the line for A', check);
    await signIn(B);
    await sheet.waitFor();
    const text = await sheet.innerText();
    for (const line of [en.whoseTitle(A), en.whoseBody(B), en.whoseFreshKept(A), en.whoseAddNote(A, B)]) check(text.includes(line), `the sheet lacks: ${line}`);
    await tall(page, '[role="dialog"] button', 'sheet', check);
    await noOverflow(page, 'sheet', check);
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called before an answer');
    // The page is thrown away with the question open.
    await page.goto(base);
    await page.waitForFunction(() => window.__app);
    await sheet.waitFor();
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called after a reload');
    // A second tab still shows A. It must load again by itself, or its next save would bring A back.
    const tab = await page.context().newPage();
    await tab.goto(base);
    await tab.waitForFunction(() => window.__app && window.__app.state.xp === 120);
    await Promise.all([tab.waitForEvent('load'), page.waitForEvent('load'), page.locator('[data-answer="fresh"]').click()]);
    await tab.waitForFunction(() => window.__app && window.__app.state.settings.syncOwner === 'b@example.com');
    await tab.close();
    await page.waitForFunction(() => window.__app && window.__app.state.xp === 10);
    await page.waitForFunction(() => window.__app.state.settings.syncPrint);
    const mixed = JSON.stringify((await rows())[B]);
    check(!mixed.includes('Salary') && (await rows())[B].state.history.length === 0, 'the row of B holds progress of A');
    const st = await stored(page);
    check(st.settings.apiKey === '' && st.settings.context === '' && !st.settings.leftovers, 'the key, the work context or the clean-up mark is still there');
    check(await page.evaluate(async () => (await (await import('./src/core/recordings.js')).recordings().list()).length) === 0, 'a recording of A is still there');
    check((await page.evaluate(() => document.getElementById('app').dataset.screen)) !== 'welcome', 'B sees the welcome again');
    await settings(page);
    check((await page.locator('.sync-card').innerText()).includes(en.keptFor(A)), 'the card does not name the copy of A');
    await page.locator('.sync-card [data-role="off"]').click();
    await page.locator('.sync-card input[type=email]').waitFor();
    // The other way round.
    await signIn(A);
    await sheet.waitFor();
    check((await sheet.innerText()).includes(en.whoseFreshStored(B)), 'the sheet does not say that B is stored');
    await Promise.all([page.waitForEvent('load'), page.locator('[data-answer="fresh"]').click()]);
    await page.waitForFunction((a) => (JSON.parse(localStorage.getItem('__rows'))[a] || {}).state, A);
    const all = await rows();
    check(all[A].state.xp === 120 && JSON.stringify(all[A]).includes('Salary'), 'A did not get the copy back');
    check(all[B].state.xp === 10 && !JSON.stringify(all[B]).includes('Salary'), 'the row of B changed');
    check(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes(':kept:')).length) === 0, 'a copy stayed behind');
  }),

  section('two tabs: a tab that still shows the old state never takes the owner away', async ({ go, check, base }) => {
    const A = 'a@example.com';
    for (const deaf of [false, true]) {
      const page = await go({ state: stateOf({ syncOn: false }), cfg: { verify: { email: A } } });
      const tab = await page.context().newPage();
      // deaf: a tab the phone had frozen hears nothing of what the other tab stores
      if (deaf) await tab.addInitScript(() => addEventListener('storage', (e) => e.stopImmediatePropagation(), true));
      await tab.goto(base);
      await tab.waitForFunction(() => window.__app);
      await settings(page);
      await page.locator('.sync-card input[type=email]').fill(A);
      await page.locator('.sync-card [data-role="send"]').click();
      await page.locator('.sync-card [data-role="code"]').fill('123456');
      await page.locator('.sync-card [data-role="verify"]').click();
      await page.waitForFunction(() => window.__app.state.settings.syncPrint);
      await tab.waitForTimeout(700);
      await tab.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))).catch(() => {});
      await tab.waitForTimeout(700);
      await tab.waitForFunction(() => window.__app);
      await tab.evaluate(() => window.__app.updateSettings({ reviewCap: 40 }));
      check((await stored(tab)).settings.syncOwner === A, `the owner is gone after a save in the other tab (deaf: ${deaf})`);
    }
  }),

  section('two tabs: a save while the other tab is loading again does not take the owner away', async ({ go, check, base }) => {
    const A = 'a@example.com'; const B = 'b@example.com';
    const page = await go({ state: { ...stateOf({ syncOn: false }), events: [{ id: 'e1', date: '2026-12-24', type: 'other', text: 'Salary talk', reflection: null }] } });
    const tab = await page.context().newPage();
    await tab.goto(base); await tab.waitForFunction(() => window.__app);
    await tab.evaluate(() => { addEventListener('storage', () => setTimeout(() => window.__app.updateSettings({ reviewCap: 40 }), 0)); });
    const signIn = async (email) => {
      await settings(page);
      await page.locator('.sync-card input[type=email]').fill(email);
      await page.locator('.sync-card [data-role="send"]').click();
      await page.locator('.sync-card [data-role="code"]').fill('123456');
      await page.locator('.sync-card [data-role="verify"]').click();
    };
    await signIn(A); await page.waitForTimeout(2500); await tab.close();
    if (await page.evaluate(() => window.__app.state.settings.syncOn)) { await page.evaluate(() => window.__app.accounts.turnOff()); await page.waitForTimeout(500); }
    await signIn(B); await page.waitForTimeout(1500);
    const rows = await page.evaluate(() => JSON.parse(localStorage.getItem('__rows')));
    check(!JSON.stringify(rows[B] || null).includes('Salary'), 'the row of B holds progress of A');
  }),

  section('two tabs: a copy taken back in one tab is not lost by a save in the other', async ({ go, check, base }) => {
    const page = await go({ state: stateOf({ syncOn: false, syncOwner: 'b@example.com', syncEmail: 'b@example.com' }) });
    await page.evaluate(() => localStorage.setItem('spraakwater:v1:kept:?1', JSON.stringify({ history: [{ ts: 7, drill: 'minute', transcript: 'set aside', metrics: { words: 9, fillerRate: 1 } }] })));
    const tab = await page.context().newPage();
    await tab.goto(base); await tab.waitForFunction(() => window.__app);
    await tab.evaluate(() => { addEventListener('storage', () => setTimeout(() => window.__app.updateSettings({ reviewCap: 40 }), 0)); });
    check(await page.evaluate(() => window.__app.accounts.takeBack('spraakwater:v1:kept:?1')), 'the copy was not taken back');
    await page.waitForTimeout(1500);
    await tab.waitForFunction(() => window.__app);
    await tab.evaluate(() => window.__app.updateSettings({ reviewCap: 30 }));
    check(JSON.stringify(await stored(tab)).includes('set aside'), 'the copy is nowhere any more');
  }),

  section('a long address: the title of the question stays on the sheet', async ({ go, check }) => {
    const A = 'anna.verylongname@example.com';
    const page = await go({ state: stateOf({ syncOwner: A, syncEmail: A }) });
    await settings(page);
    await page.locator('.sync-card input[type=email]').fill('b@example.com');
    await page.locator('.sync-card [data-role="send"]').click();
    await page.locator('.sync-card [data-role="code"]').fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    const title = page.locator('.account-sheet h2');
    await title.waitFor();
    const o = await title.evaluate((e) => { const a = e.getBoundingClientRect(); const b = e.closest('.account-sheet').getBoundingClientRect(); return { left: a.left - b.left, right: b.right - a.right }; });
    check(o.left >= 0 && o.right >= 0, `the title sticks out of the sheet (${Math.round(o.left)}, ${Math.round(o.right)})`);
    // The address breaks before the @ when it has to break, and the text stays as it was.
    check(await title.evaluate((e) => e.querySelectorAll('wbr').length === 1 && e.querySelector('wbr').nextSibling.textContent.startsWith('@')), 'no break before the @');
    check(await title.textContent() === en.whoseTitle(A), `the title reads ${await title.textContent()}`);
  }),

  section('a small screen: the question shows that there is more below', async ({ go, check }) => {
    const A = 'a@example.com';
    const page = await go({ state: stateOf({ syncOn: false, syncOwner: A, syncEmail: A }) });
    await page.setViewportSize({ width: 320, height: 568 });
    await settings(page);
    await page.locator('.sync-card input[type=email]').fill('b@example.com');
    await page.locator('.sync-card [data-role="send"]').click();
    await page.locator('.sync-card [data-role="code"]').fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    const sheet = page.locator('.account-sheet');
    await sheet.waitFor();
    const cue = () => sheet.evaluate((e) => ({ over: e.scrollHeight > e.clientHeight, shown: getComputedStyle(e, '::after').content !== 'none' }));
    check(same(await cue(), { over: true, shown: true }), `at the top: ${JSON.stringify(await cue())}`);
    await tall(page, '.account-sheet button', 'small screen', check);
    // The cue lets a tap through to what is under it, and goes away at the end.
    check(await sheet.evaluate((e) => getComputedStyle(e, '::after').pointerEvents) === 'none', 'the cue takes taps');
    await sheet.evaluate((e) => { e.scrollTop = e.scrollHeight; });
    await page.waitForTimeout(200);
    check(!(await cue()).shown, 'the cue stays at the end');
    await sheet.evaluate((e) => { e.scrollTop = 0; });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    check(same(await cue(), { over: false, shown: false }), `on a tall screen: ${JSON.stringify(await cue())}`);
  }),

  section('erase everything: signs out, and leaves nothing of a person on the device', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com', apiKey: 'sk-ant-test' }), cfg: { session: 'me@example.com' } });
    await firstTwo(page);
    await settings(page);
    page.once('dialog', (d) => d.accept());
    await Promise.all([page.waitForEvent('load'), page.locator('[data-section="data"] .btn-danger').click()]);
    await page.waitForFunction(() => window.__app && document.getElementById('app').dataset.screen === 'welcome');
    const st = await stored(page);
    check(!st.settings.syncOn && !st.settings.syncOwner && st.settings.apiKey === '' && st.history.length === 0, 'something is left in the state');
    check(((await win(page, '__auth')) || []).some((a) => a[0] === 'signOut'), 'signOut was not called');
    const row = await page.evaluate(() => JSON.parse(localStorage.getItem('__rows'))['me@example.com']);
    check(row && row.state.xp === 120, 'the row in the cloud changed');
  }),
];

// Run on its own: node e2e/account.mjs [outDir]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const require = createRequire(import.meta.url);
  let playwright;
  try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
  const out = process.argv[2] || 'e2e/out';
  fs.mkdirSync(out, { recursive: true });
  const server = await startServer();
  const browser = await playwright.chromium.launch();
  const errors = [];
  for (const s of accountSections) {
    const e = await s.run({ browser, server, out });
    console.log(e.length ? 'FAIL' : 'ok  ', s.name);
    errors.push(...e);
  }
  await browser.close();
  server.stop();
  if (errors.length) { console.log('\n' + errors.join('\n')); process.exit(1); }
  console.log('ok   sign-in by code, login links ignored, one question for old sessions');
}
