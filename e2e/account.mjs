// Sign-in by code and the account question in a real browser at 320 x 640 (security plan, Task 2, F1).
// No real sign-in and no real email: both SDK addresses answer a fake module that records every auth call on
// window.__auth and every table call on window.__calls (kept across a reload), and reads its answers from localStorage '__fakeCfg'.
// Sections: a login link in the address bar does nothing (signed out and signed in); the code field survives a page
// that was thrown away; a wrong code; resend after the wait; another address; a device that already syncs; a device
// whose session is for another address than its syncEmail (nothing read or written before a yes).
// Restore: with cfg.keepRow the fake keeps one row (localStorage '__fakeRow'); cfg.offline, cfg.selectFailOnce, cfg.upsertDelayMs and
// cfg.selectDelayMs break or slow the service, cfg.noRefresh is an expired token without a network. A restored backup is merged with that row, never pushed over it.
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
  let session = cfg().session ? { user: { id: 'u1', email: cfg().session } } : null;
  return {
    auth: {
      // cfg.noRefresh: the token has run out and there is no network to refresh it; the stored session stays.
      getSession: async () => (cfg().noRefresh ? { data: { session: null }, error: { name: 'AuthRetryableFetchError', message: 'Failed to fetch' } } : { data: { session }, error: null }),
      signInWithOtp: async (args) => { rec('__auth', ['otp', args]); return cfg().otp || { data: {}, error: null }; },
      verifyOtp: async (args) => {
        rec('__auth', ['verify', args]);
        const a = cfg().verify || {};
        if (a.error) return { data: { session: null, user: null }, error: a.error };
        session = { user: { id: 'u1', email: a.email || args.email } };
        return { data: { session, user: session.user }, error: null };
      },
      signOut: async () => { rec('__auth', ['signOut']); session = null; return { error: null }; },
    },
    from: (table) => ({
      select: () => {
        rec('__calls', ['select', table]);
        return { eq: () => ({ maybeSingle: async () => {
          const c = cfg();
          if (c.selectDelayMs) await new Promise((r) => setTimeout(r, c.selectDelayMs));
          if (c.selectFailOnce) localStorage.setItem('__fakeCfg', JSON.stringify({ ...cfg(), selectFailOnce: false }));
          if (c.selectFail || c.selectFailOnce || c.offline) return { data: null, error: { message: 'boom' } };
          return { data: c.keepRow ? JSON.parse(localStorage.getItem('__fakeRow')) : null, error: null };
        } }) };
      },
      upsert: async (row) => {
        rec('__calls', ['upsert', table, row]);
        if (cfg().upsertDelayMs) await new Promise((r) => setTimeout(r, cfg().upsertDelayMs));
        if (cfg().offline) return { error: { message: 'offline' } };
        if (cfg().keepRow) localStorage.setItem('__fakeRow', JSON.stringify({ state: row.state, updated_at: new Date().toISOString() }));
        return { error: null };
      },
    }),
  };
}`;
const fulfillFake = (route) => route.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: FAKE });

async function open(browser, server, errors, { state, cfg = {}, hash = '', clock = false }) {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' });
  await ctx.route('**/src/vendor/supabase.js*', fulfillFake);
  // Seed once per tab: a later page.goto('/') keeps what the app stored.
  await ctx.addInitScript(([k, s, c]) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        localStorage.setItem(k, JSON.stringify(s));
        localStorage.setItem('__fakeCfg', JSON.stringify(c));
        sessionStorage.setItem('__seeded', '1');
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

// A synced phone: 120 XP, export, practise to 130 XP, sync. The backup is the older of the two.
const SECOND = { ...HISTORY[0], ts: 1700000100000, promptId: 'topic:t02', xp: 10 };
const ME = 'me@example.com';
async function practised(go) {
  const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
  await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
  const backup = await page.evaluate(() => window.__app.exportJson());
  // The newer round is only in the row (another device), so a push without a merge always shows.
  await page.evaluate((entry) => {
    const r = JSON.parse(localStorage.getItem('__fakeRow'));
    localStorage.setItem('__fakeRow', JSON.stringify({ ...r, state: { ...r.state, xp: 130, history: [entry, ...r.state.history] } }));
  }, SECOND);
  return { page, backup };
}
const row = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('__fakeRow')).state);
const rounds = (state) => state.history.map((e) => e.ts).sort();
const BOTH = [HISTORY[0].ts, SECOND.ts];
// Through the real Settings screen: pick the file, then confirm. `then` runs in the same task as the confirm.
async function restore(page, backup, then = '') {
  await settings(page);
  await page.locator('input.file-input').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backup) });
  await page.locator('.import-confirm .btn-danger').waitFor();
  const card = await page.evaluate(() => ({ text: document.querySelector('.import-confirm').textContent, wide: document.documentElement.scrollWidth > document.documentElement.clientWidth }));
  await page.evaluate((t) => {
    document.querySelector('.import-confirm .btn-danger').click();
    if (t === 'hide') {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    }
  }, then);
  return card;
}
const visibility = (page, value) => page.evaluate((v) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v });
  document.dispatchEvent(new Event('visibilitychange'));
}, value);
const leave = async (page) => { await visibility(page, 'hidden'); await page.waitForTimeout(300); };
async function reload(page, base) {
  await page.goto(base);
  await page.waitForFunction(() => window.__app);
  await page.waitForTimeout(500);
}
async function bothKept(page, check, where) {
  const [r, p] = [await row(page), await stored(page)];
  check(same(rounds(r), BOTH) && r.xp === 130, `${where}: the row holds ${r.history.length} round(s), ${r.xp} XP`);
  check(same(rounds(p), BOTH) && p.xp === 130, `${where}: the phone holds ${p.history.length} round(s), ${p.xp} XP`);
}
const rowKept = async (page, check, where) => {
  const r = await row(page);
  check(same(rounds(r), BOTH) && r.xp === 130, `${where}: the row was overwritten (${r.history.length} round(s), ${r.xp} XP)`);
};

export const accountSections = [
  section('sync switched off while a sync started by online is still pushing: it stays off', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    await page.waitForTimeout(300);
    await setCfg(page, { upsertDelayMs: 800 });
    await settings(page);
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForTimeout(200);
    await page.locator('.sync-card [data-role="off"]').click();
    await page.waitForTimeout(1200);
    const st = await stored(page);
    check(st.settings.syncOn === false, 'sync is on again after he switched it off');
    const toasts = await page.locator('.toast').allTextContents();
    check(!toasts.includes(en.syncStarted), `toast: ${JSON.stringify(toasts)}`);
  }),
  section('restore review: unsynced progress on this phone, then a restore', async ({ go, check, base }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    const backup = await page.evaluate(() => window.__app.exportJson());
    await setCfg(page, { offline: true });
    await page.evaluate((entry) => { const a = window.__app; a.setState({ ...a.state, xp: 130, history: [entry, ...a.state.history] }); }, SECOND);
    await page.waitForTimeout(3500);
    const card = await restore(page, backup);
    await setCfg(page, { offline: false });
    await reload(page, base);
    await bothKept(page, check, 'offline work, restore, online, reload');
  }),
  section('restore review: practised under 3 s ago, online, then a restore', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    const backup = await page.evaluate(() => window.__app.exportJson());
    await page.evaluate((entry) => { const a = window.__app; a.setState({ ...a.state, xp: 130, history: [entry, ...a.state.history] }); }, SECOND);
    await restore(page, backup);
    await page.waitForTimeout(4000);
    await bothKept(page, check, 'fresh work, restore');
  }),
  section('restore review: session gone (syncOn still true), then a restore', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    const backup = await page.evaluate(() => window.__app.exportJson());
    await page.evaluate(async (entry) => {
      const a = window.__app;
      a.setState({ ...a.state, xp: 130, history: [entry, ...a.state.history] });
      await a.cloud.signOut();
    }, SECOND);
    await restore(page, backup);
    await page.waitForTimeout(400);
    const p = await stored(page);
    check(p.xp === 130, 'the phone lost the unsynced round');
    check(p.settings.syncOn === false, 'a refused session leaves sync on');
    const toasts = await page.locator('.toast').allTextContents();
    check(same(toasts, [`${en.importDone}. ${en.syncSignedOut}`]), `the toasts are ${JSON.stringify(toasts)}`);
    await noOverflow(page, 'the long toast', check);
  }),
  section('offline start with an expired token: sync stays on and goes on when the network is back', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true, noRefresh: true } });
    await page.waitForTimeout(600);
    check((await stored(page)).settings.syncOn === true, 'sync was switched off');
    check(await page.locator('.toast', { hasText: en.syncSignedOut }).count() === 0, 'it says he was signed out');
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called');
    await setCfg(page, { noRefresh: false });
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'), null, { timeout: 3000 });
  }),
  section('restore: the merge redraws home when it brings something in', async ({ go, check }) => {
    const { page, backup } = await practised(go);
    await setCfg(page, { selectDelayMs: 1500 });
    await restore(page, backup);
    // The first visit of a week opens the focus question; close it so home is what shows.
    if (await page.locator('#app[data-screen="weekly"]').count()) await page.locator('header.top button.icon-btn').click();
    await page.locator('#app[data-screen="home"]').waitFor();
    await page.evaluate(() => { document.querySelector('main').dataset.before = '1'; });
    await page.waitForTimeout(2500);
    check(await page.locator('main[data-before]').count() === 0, 'home was not drawn again');
  }),
  section('restore: sync switched off while the card is open, so the card changes before anything happens', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    await settings(page);
    await page.locator('input.file-input').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ ...stateOf(), xp: 7 })) });
    await page.locator('.import-confirm .btn-danger').waitFor();
    await page.evaluate(() => window.__app.updateSettings({ syncOn: false }));
    await page.locator('.import-confirm .btn-danger').click();
    check((await stored(page)).xp === 120, 'it was restored under the merge card');
    check((await page.locator('.import-confirm').innerText()).includes(en.importReplace), 'the card did not change');
    await page.locator('.import-confirm .btn-danger').click();
    check((await stored(page)).xp === 7, 'the second tap did not restore');
  }),
  section('restore: a damaged backup without sync, and sync turned on afterwards still works', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.evaluate((s) => localStorage.setItem('__fakeRow', JSON.stringify({ state: s })), stateOf());
    await restore(page, JSON.stringify({ ...stateOf(), freezes: { valueOf: 1, toString: 1 }, freezeLog: [{ toString: 1 }, { toString: 1 }] }));
    const res = await page.evaluate(async () => { try { return await window.__app.startSync(); } catch (e) { return { ok: false, error: e.message }; } });
    check(res.ok, `the sync failed: ${res.error}`);
  }),
  section('restore review: damaged backup with sync on', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    const bad = JSON.stringify({ ...JSON.parse(backup), bests: { wpm: { value: 1 }, byDrill: {} }, reviews: { a: { box: 1, due: { toString: 1 } } } });
    await page.evaluate(() => { const r = JSON.parse(localStorage.getItem('__fakeRow')); r.state.reviews = { a: { box: 2, due: '2026-12-20' } }; localStorage.setItem('__fakeRow', JSON.stringify(r)); });
    await restore(page, bad);
    await page.waitForTimeout(500);
    await reload(page, base);
    await settings(page);
    await bothKept(page, check, 'damaged backup');
  }),
  section('restore review: the plain case: a foreground phone without new work leaves after another device synced', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await page.waitForFunction(() => localStorage.getItem('__fakeRow'));
    await page.waitForTimeout(3500);
    await page.evaluate((e) => { const r = JSON.parse(localStorage.getItem('__fakeRow')); r.state.xp = 130; r.state.history.unshift(e); localStorage.setItem('__fakeRow', JSON.stringify(r)); }, SECOND);
    await leave(page);
    await rowKept(page, check, 'other device synced, this phone locks');
  }),
  section('restore with sync on: merged at once, and leaving and reloading keep both rounds', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    await restore(page, backup);
    await page.waitForTimeout(500);
    await bothKept(page, check, 'after the restore');
    await leave(page);
    await reload(page, base);
    await bothKept(page, check, 'after leaving and a reload');
  }),

  section('restore offline: back online, leaving does not push before a merge', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    await setCfg(page, { offline: true });
    await restore(page, backup);
    await page.waitForTimeout(300);
    await setCfg(page, { offline: false });
    await leave(page);
    await rowKept(page, check, 'left right after coming back online');
    await reload(page, base);
    await bothKept(page, check, 'after a reload');
  }),

  section('restore, page hidden at once: nothing is pushed over the row', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    await setCfg(page, { selectDelayMs: 1500 });
    await restore(page, backup, 'hide');
    await page.waitForTimeout(300);
    await rowKept(page, check, 'hidden in the same moment');
    await page.waitForTimeout(1800);
    await setCfg(page, { selectDelayMs: 0 });
    await reload(page, base);
    await bothKept(page, check, 'after the merge and a reload');
  }),

  section('restore, the merge fails once: no push on leaving; back in the app it merges', async ({ go, check }) => {
    const { page, backup } = await practised(go);
    await setCfg(page, { selectFailOnce: true });
    await restore(page, backup);
    await page.waitForTimeout(300);
    await leave(page);
    await rowKept(page, check, 'left after the failed merge');
    await visibility(page, 'visible');
    await page.waitForTimeout(500);
    await bothKept(page, check, 'back in the app');
  }),

  section('restore, reload before the merge: the next start does not push before it merged', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    await setCfg(page, { offline: true });
    await restore(page, backup);
    await reload(page, base);
    await setCfg(page, { offline: false });
    await leave(page);
    await rowKept(page, check, 'left after a reload without a merge');
    await reload(page, base);
    await bothKept(page, check, 'after the next start');
  }),

  section('restore: the merge card fits a narrow phone in Dutch', async ({ go, check }) => {
    const page = await go({ state: stateOf({ lang: 'nl', syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    const card = await restore(page, JSON.stringify(stateOf()));
    check(card.text.includes(STRINGS.nl.importConfirmSync) && card.text.includes(STRINGS.nl.importMerge), `the card says ${card.text}`);
    check(!card.wide, 'horizontal scroll');
  }),

  section('restore: a backup never switches sync or the account; without sync it replaces and keeps a copy', async ({ go, check }) => {
    const synced = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, keepRow: true } });
    await synced.waitForFunction(() => localStorage.getItem('__fakeRow'));
    const merge = await restore(synced, JSON.stringify({ ...stateOf({ syncOn: false, syncEmail: 'other@example.com' }), ui: { syncPending: { email: 'other@example.com', sentAt: Date.now() } } }));
    check(merge.text.includes(en.importConfirmSync) && merge.text.includes(en.importMerge) && !merge.text.includes(en.importReplace), `synced phone: the card says ${merge.text}`);
    await synced.waitForTimeout(300);
    const a = await stored(synced);
    check(a.settings.syncOn === true && a.settings.syncEmail === ME, `synced phone: syncOn ${a.settings.syncOn}, syncEmail ${a.settings.syncEmail}`);
    check(!('syncPending' in a.ui), 'synced phone: the backup brought a pending code');

    const page = await go({ state: { ...stateOf(), xp: 130, history: [SECOND, ...HISTORY] } });
    const replace = await restore(page, JSON.stringify(stateOf({ syncOn: true, syncEmail: 'other@example.com' })));
    check(replace.text.includes(en.importConfirm) && replace.text.includes(en.importReplace), `unsynced phone: the card says ${replace.text}`);
    await page.waitForTimeout(300);
    const b = await stored(page);
    check(b.settings.syncOn === false && b.settings.syncEmail === '', `unsynced phone: syncOn ${b.settings.syncOn}, syncEmail ${b.settings.syncEmail}`);
    check(b.xp === 120 && same(rounds(b), [HISTORY[0].ts]), `without sync the restore did not replace (${b.xp} XP)`);
    const kept = await page.evaluate((k) => JSON.parse(localStorage.getItem(`${k}:backup`)), KEY);
    check(kept && kept.xp === 130, 'the copy under :backup is missing');
    check(await win(page, '__loads') === undefined, 'without sync the SDK was loaded');
  }),

  section('link ignored: a token or an error in the hash does nothing on a signed-out device', async ({ go, check }) => {
    for (const hash of [TOKEN, EXPIRED]) {
      const page = await go({ state: stateOf(), hash });
      await linkIgnored(page, check, hash.slice(0, 14));
    }
  }),

  section('link ignored while signed in: the device goes on syncing as itself', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: 'me@example.com' }), cfg: { session: 'me@example.com' }, hash: TOKEN });
    check(await page.evaluate(() => location.hash) === '', 'the hash is still there');
    check(same(await firstTwo(page), ['select', 'upsert']), 'the first two calls are not a select then an upsert');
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
    check(same(await firstTwo(page), ['select', 'upsert']), 'the first two calls are not a select then an upsert');
    const auth1 = (await win(page, '__auth'))[1];
    check(same(auth1, ['verify', { email: 'me@example.com', token: '123456', type: 'email' }]), `verify call was ${JSON.stringify(auth1)}`);
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).settings.syncOn === true, KEY);
    const st = await stored(page);
    check(st.settings.syncEmail === 'me@example.com', `syncEmail is ${st.settings.syncEmail}`);
    check(!('syncPending' in st.ui), 'ui.syncPending is still there');
    const row = (await win(page, '__calls'))[1][2];
    for (const k of ['settings', 'ui', 'plan']) check(!(k in row.state), `the upserted state has ${k}`);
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
    check(same(await firstTwo(page), ['select', 'upsert']), 'a good code after a wrong one did not start sync');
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
    check(same(await firstTwo(page), ['select', 'upsert']), 'the first two calls are not a select then an upsert');
    check(await page.locator('[role="dialog"]').count() === 0, 'a sheet showed');
    await settings(page);
    check(await page.locator('.sync-card [data-role="code"]').count() === 0, 'a code field showed');
    check((await stored(page)).settings.syncOn === true, 'sync turned off');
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
    await page2.locator('[data-answer="yes"]').click();
    check(same(await firstTwo(page2), ['select', 'upsert']), 'yes did not start sync');
    const st2 = await stored(page2);
    check(st2.settings.syncEmail === 'other@example.com', `syncEmail is ${st2.settings.syncEmail}`);
    check(st2.settings.syncOn === true, 'syncOn is not true');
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
