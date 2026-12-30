// Sign-in by code and the account question in a real browser at 320 x 640 (security plan, Task 2, F1).
// No real sign-in and no real email: both SDK addresses answer a fake module that records every auth call on
// window.__auth and every table call on window.__calls (kept across a reload), and reads its answers from localStorage '__fakeCfg'.
// Sections: a login link in the address bar does nothing (signed out and signed in); the code field survives a page
// that was thrown away; a wrong code; resend after the wait; another address; a device that already syncs; a device
// whose session is for another address than its syncEmail (nothing read or written before a yes).
// The fake keeps a row per account (localStorage '__rows'); cfg.offline, cfg.selectFailOnce, cfg.writeDelayMs and
// cfg.selectDelayMs break or slow the service. A restored backup of the same owner is merged, one of somebody else
// replaces and is asked about; a row is never written over unseen.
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
  // cfg.writeDelayMs slows a write down, cfg.offline breaks it.
  const unwritten = async () => {
    if (cfg().writeDelayMs) await new Promise((r) => setTimeout(r, cfg().writeDelayMs));
    return !!cfg().offline;
  };
  return {
    auth: {
      // cfg.offline: no network, so a token that has run out cannot be refreshed; the stored session stays.
      getSession: async () => (cfg().offline ? { data: { session: null }, error: { name: 'AuthRetryableFetchError', message: 'Failed to fetch' } } : { data: { session }, error: null }),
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
        return { eq: (_c, id) => ({ maybeSingle: async () => {
          const c = cfg();
          if (c.selectDelayMs) await new Promise((r) => setTimeout(r, c.selectDelayMs));
          if (c.selectFailOnce) localStorage.setItem('__fakeCfg', JSON.stringify({ ...cfg(), selectFailOnce: false }));
          if (c.selectFail || c.selectFailOnce || c.offline) return { data: null, error: { message: 'boom' } };
          return { data: rows()[id] || null, error: null };
        } }) };
      },
      insert: (row) => ({ select: async () => {
        rec('__calls', ['insert', table, row]);
        if (await unwritten()) return { data: null, error: { message: 'offline' } };
        return { data: [{ updated_at: put(row.user_id, row.state) }], error: null };
      } }),
      update: (row) => {
        const at = {};
        const q = { eq: (c, v) => { at[c] = v; return q; }, select: async () => {
          rec('__calls', ['update', table, row]);
          if (await unwritten()) return { data: null, error: { message: 'offline' } };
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
// A choice on the question, as a person makes it: only once the sheet stands still.
const choose = async (page, answer) => {
  const b = page.locator(`[data-answer="${answer}"]`);
  await b.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await b.click();
};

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
  const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
  await synced(page);
  const backup = await page.evaluate(() => window.__app.exportJson());
  // The newer round is only in the row (another device), so a push without a merge always shows.
  await another(page, SECOND);
  return { page, backup };
}
// The first sync has put the row of ME there.
const synced = (page) => page.waitForFunction(() => window.__app.syncer.status().lastSync !== null);
// Another device writes to the row of ME: a new updated_at, as the live trigger gives.
const another = (page, entry) => page.evaluate(([me, e]) => {
  const all = JSON.parse(localStorage.getItem('__rows'));
  const r = all[me];
  all[me] = { updated_at: `other-${Date.now()}`, state: { ...r.state, xp: 130, history: [e, ...r.state.history] } };
  localStorage.setItem('__rows', JSON.stringify(all));
}, [ME, entry]);
const row = (page) => page.evaluate((me) => JSON.parse(localStorage.getItem('__rows'))[me].state, ME);
const putRow = (page, state) => page.evaluate(([me, s]) => localStorage.setItem('__rows', JSON.stringify({ [me]: { state: s, updated_at: 't0' } })), [ME, state]);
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
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    await page.waitForTimeout(300);
    await setCfg(page, { writeDelayMs: 800 });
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
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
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
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    const backup = await page.evaluate(() => window.__app.exportJson());
    await page.evaluate((entry) => { const a = window.__app; a.setState({ ...a.state, xp: 130, history: [entry, ...a.state.history] }); }, SECOND);
    await restore(page, backup);
    await page.waitForTimeout(4000);
    await bothKept(page, check, 'fresh work, restore');
  }),
  section('restore review: session gone (syncOn still true), then a restore', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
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
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME, offline: true } });
    await page.waitForTimeout(600);
    check((await stored(page)).settings.syncOn === true, 'sync was switched off');
    check(await page.locator('.toast', { hasText: en.syncSignedOut }).count() === 0, 'it says he was signed out');
    check(((await win(page, '__calls')) || []).length === 0, 'a table was called');
    await setCfg(page, { offline: false });
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForFunction(() => localStorage.getItem('__rows'), null, { timeout: 3000 });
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
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    await settings(page);
    await page.locator('input.file-input').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ ...stateOf({ syncOwner: ME }), xp: 7 })) });
    await page.locator('.import-confirm .btn-danger').waitFor();
    await page.evaluate(() => window.__app.updateSettings({ syncOn: false }));
    await page.locator('.import-confirm .btn-danger').click();
    check((await stored(page)).xp === 120, 'it was restored under the merge card');
    check((await page.locator('.import-confirm').innerText()).includes(en.importReplace), 'the card did not change');
    await page.locator('.import-confirm .btn-danger').click();
    check((await stored(page)).xp === 7, 'the second tap did not restore');
  }),
  section('restore: a damaged backup without sync, and sync turned on afterwards still works', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncEmail: ME, syncOwner: ME }), cfg: { session: ME } });
    await putRow(page, stateOf());
    await restore(page, JSON.stringify({ ...stateOf({ syncOwner: ME }), freezes: { valueOf: 1, toString: 1 }, freezeLog: [{ toString: 1 }, { toString: 1 }] }));
    const res = await page.evaluate(async () => { try { return await window.__app.startSync(); } catch (e) { return { ok: false, error: e.message }; } });
    check(res.ok, `the sync failed: ${res.error}`);
  }),
  section('restore review: damaged backup with sync on', async ({ go, check, base }) => {
    const { page, backup } = await practised(go);
    const bad = JSON.stringify({ ...JSON.parse(backup), bests: { wpm: { value: 1 }, byDrill: {} }, reviews: { a: { box: 1, due: { toString: 1 } } } });
    await page.evaluate((me) => { const all = JSON.parse(localStorage.getItem('__rows')); all[me].state.reviews = { a: { box: 2, due: '2026-12-20' } }; all[me].updated_at = 'other-r'; localStorage.setItem('__rows', JSON.stringify(all)); }, ME);
    await restore(page, bad);
    await page.waitForTimeout(500);
    await reload(page, base);
    await settings(page);
    await bothKept(page, check, 'damaged backup');
  }),
  section('restore review: the plain case: a foreground phone without new work leaves after another device synced', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    await page.waitForTimeout(3500);
    await another(page, SECOND);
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
    const card = await restore(page, JSON.stringify(stateOf({ syncOwner: ME })));
    check(card.text.includes(STRINGS.nl.importConfirmSync) && card.text.includes(STRINGS.nl.importMerge), `the card says ${card.text}`);
    check(!card.wide, 'horizontal scroll');
    const other = await go({ state: stateOf({ lang: 'nl', syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    const theirs = await restore(other, JSON.stringify(stateOf({ syncOwner: 'b@example.com' })));
    check(theirs.text.includes(STRINGS.nl.importConfirmOther) && theirs.text.includes(STRINGS.nl.importReplace) && !theirs.text.includes(STRINGS.nl.importMerge), `somebody else’s: the card says ${theirs.text}`);
    check(!theirs.wide, 'somebody else’s: horizontal scroll');
  }),

  section('restore: a backup never switches sync or the account; without sync it replaces and keeps a copy', async ({ go, check }) => {
    const synced = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced.waitForFunction(() => window.__app.syncer.status().lastSync !== null);
    const before = await row(synced);
    const merge = await restore(synced, JSON.stringify({ ...stateOf({ syncOn: false, syncEmail: 'other@example.com' }), ui: { syncPending: { email: 'other@example.com', sentAt: Date.now() } } }));
    check(merge.text.includes(en.importConfirmOther) && merge.text.includes(en.importReplace) && !merge.text.includes(en.importMerge), `synced phone: the card says ${merge.text}`);
    await synced.waitForTimeout(300);
    const a = await stored(synced);
    check(a.settings.syncOn === true && a.settings.syncEmail === ME, `synced phone: syncOn ${a.settings.syncOn}, syncEmail ${a.settings.syncEmail}`);
    check(!('syncPending' in a.ui), 'synced phone: the backup brought a pending code');
    check(a.settings.syncOwner === '?', `synced phone: owner ${a.settings.syncOwner}`);
    await synced.locator('[role="dialog"]').waitFor();
    check(same(await row(synced), before), 'synced phone: the row changed before an answer');

    const page = await go({ state: { ...stateOf(), xp: 130, history: [SECOND, ...HISTORY] } });
    const replace = await restore(page, JSON.stringify(stateOf({ syncOn: true, syncEmail: 'other@example.com' })));
    check(replace.text.includes(en.importConfirmOther) && replace.text.includes(en.importReplace), `unsynced phone: the card says ${replace.text}`);
    await page.waitForTimeout(300);
    const b = await stored(page);
    check(b.settings.syncOn === false && b.settings.syncEmail === '', `unsynced phone: syncOn ${b.settings.syncOn}, syncEmail ${b.settings.syncEmail}`);
    check(b.xp === 120 && same(rounds(b), [HISTORY[0].ts]), `without sync the restore did not replace (${b.xp} XP)`);
    const kept = await page.evaluate((k) => JSON.parse(localStorage.getItem(`${k}:backup`)), KEY);
    check(kept && kept.xp === 130, 'the copy under :backup is missing');
    check(await win(page, '__loads') === undefined, 'without sync the SDK was loaded');
  }),

  // T1: the backup of A on a phone that syncs as B. However the file says whose it is, or does not say it, nothing
  // of it reaches the row of B without an answer, and B's own unsynced round is set aside.
  section('restore: a backup of somebody else never reaches the row without a question', async ({ go, check, base }) => {
    const A = 'a@example.com';
    const theirs = { ...stateOf(), events: [{ id: 'a1', date: '2026-12-24', type: 'other', text: 'Salary talk', reflection: null }] };
    const kinds = {
      'owner A': { ...theirs, settings: { ...theirs.settings, syncOwner: A } },
      'the live format, sync on': { ...theirs, settings: { ...theirs.settings, syncOn: true, syncEmail: A } },
      'the live format, sync off': { ...theirs, settings: { ...theirs.settings, syncEmail: A } },
      'never signed in': theirs,
      'no settings': { history: theirs.history, events: theirs.events, xp: 120, onboarded: true },
    };
    for (const [name, file] of Object.entries(kinds)) {
      for (const offline of [false, true]) {
        const where = `${name}${offline ? ', offline then a reload' : ''}`;
        const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
        await synced(page);
        await setCfg(page, { offline: true });
        await page.evaluate((e) => { const a = window.__app; a.setState({ ...a.state, history: [e, ...a.state.history] }); }, SECOND);
        await setCfg(page, { offline });
        await restore(page, JSON.stringify(file));
        if (offline) { await page.waitForTimeout(400); await setCfg(page, { offline: false }); await reload(page, base); }
        // Give a sync that should not happen the time to happen, then look before and after the question.
        await page.waitForTimeout(600);
        check(!JSON.stringify(await row(page)).includes('Salary'), `${where}: the row of B holds progress of A`);
        check(!rounds(await stored(page)).includes(SECOND.ts), `${where}: the round of B went into the backup of A`);
        await page.locator('[role="dialog"]').waitFor({ timeout: 4000 });
        await leave(page);
        check(!JSON.stringify(await row(page)).includes('Salary'), `${where}: the row of B holds progress of A after leaving`);
        const kept = await page.evaluate((k) => localStorage.getItem(`${k}:kept:me@example.com`), KEY);
        check(!!kept && rounds(JSON.parse(kept)).includes(SECOND.ts), `${where}: the unsynced round of B was not set aside`);
        await page.context().close();
      }
    }
  }),

  section('restore of the same owner, sync on: work that is not yet in the row stays', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    const backup = await page.evaluate(() => window.__app.exportJson());
    await setCfg(page, { offline: true });
    await page.evaluate((e) => { const a = window.__app; a.setState({ ...a.state, xp: 130, history: [e, ...a.state.history] }); }, SECOND);
    const card = await restore(page, backup);
    check(card.text.includes(en.importConfirmSync), `the card says ${card.text}`);
    check(same(rounds(await stored(page)), BOTH), 'the phone lost the unsynced round');
    check(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes(':kept:')).length) === 0, 'a copy of one’s own progress was set aside');
  }),

  // The other tab loads again after a restore, so what it saved and did not sync yet must not hang on its memory.
  section('restore with two tabs open: unsynced work from the other tab is merged or set aside', async ({ go, check, base }) => {
    for (const owner of [ME, 'b@example.com']) {
      const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
      await synced(page);
      const tab = await page.context().newPage();
      await tab.goto(base);
      await tab.waitForFunction(() => window.__app);
      await synced(tab);
      await setCfg(page, { offline: true });
      await page.evaluate((e) => { const a = window.__app; a.setState({ ...a.state, history: [e, ...a.state.history] }); }, SECOND);
      await restore(tab, JSON.stringify(stateOf({ syncOwner: owner })));
      await tab.waitForTimeout(500);
      const left = owner === ME ? await stored(tab) : await tab.evaluate((k) => JSON.parse(localStorage.getItem(`${k}:kept:me@example.com`)), KEY);
      check(!!left && rounds(left).includes(SECOND.ts), `backup of ${owner}: the round of the other tab is gone`);
    }
  }),

  // The tab wakes up with the restore card open, and the tap comes before the new page is there.
  section('restore: a tab that holds somebody else’s state restores nothing over what is stored', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    await settings(page);
    await page.locator('input.file-input').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(stateOf({ syncOwner: ME }))) });
    await page.locator('.import-confirm .btn-danger').waitFor();
    await page.evaluate((k) => {
      window.__old = true;
      const s = JSON.parse(localStorage.getItem(k));
      localStorage.setItem(k, JSON.stringify({ ...s, xp: 5, history: [], settings: { ...s.settings, syncOwner: 'b@example.com', syncEmail: 'b@example.com', handed: Date.now() } }));
      localStorage.setItem('__fakeCfg', JSON.stringify({ session: 'b@example.com' }));
      document.querySelector('.import-confirm .btn-danger').click();
    }, KEY);
    await page.waitForFunction(() => window.__app && !window.__old, null, { timeout: 4000 });
    await page.waitForTimeout(500);
    const st = await stored(page);
    check(st.xp === 5 && st.settings.syncOwner === 'b@example.com', `the unsynced work of the other person was replaced (${st.xp} XP, ${st.settings.syncOwner})`);
    check(await page.locator('[role="dialog"]').count() === 0, 'it asked');
  }),

  // A tab that was frozen hears nothing. Back online it must look first, not sync or ask with the old state.
  section('online: a tab that holds somebody else’s state loads again before it syncs', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: true, syncEmail: ME }), cfg: { session: ME } });
    await synced(page);
    await page.evaluate((k) => {
      window.__old = true;
      const s = JSON.parse(localStorage.getItem(k));
      localStorage.setItem(k, JSON.stringify({ ...s, xp: 5, history: [], settings: { ...s.settings, syncOwner: 'b@example.com', syncEmail: 'b@example.com', handed: Date.now() + 1000 } }));
      localStorage.setItem('__fakeCfg', JSON.stringify({ session: 'b@example.com' }));
    }, KEY);
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForFunction(() => window.__app && !window.__old, null, { timeout: 4000 });
    await page.waitForTimeout(500);
    check(await page.locator('[role="dialog"]').count() === 0, 'it asked about the old progress');
    check((await stored(page)).xp === 5, 'the old state came back');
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
    await choose(page, 'no');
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
    await choose(page2, 'add');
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
    await Promise.all([tab.waitForEvent('load'), page.waitForEvent('load'), choose(page, 'fresh')]);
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
    await Promise.all([page.waitForEvent('load'), choose(page, 'fresh')]);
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

  section('two tabs: one that slept does not undo a restored backup, nor a first sign-in', async ({ go, check, base }) => {
    const A = 'a@example.com';
    const asleep = async (state) => {
      const page = await go({ state });
      const tab = await page.context().newPage();
      await tab.goto(base); await tab.waitForFunction(() => window.__app);
      await page.bringToFront();
      // It hears nothing for 4 seconds; then a save that was due comes before the news.
      await tab.evaluate(() => { setTimeout(() => { const t = Date.now(); while (Date.now() - t < 4000); }, 0); setTimeout(() => window.__app.updateSettings({ reviewCap: 40 }), 20); });
      return { page, tab };
    };
    const one = await asleep(stateOf({ syncOn: false, syncOwner: A, syncEmail: A, handed: 1700000000000 }));
    await one.page.evaluate((b) => window.__app.importJson(b), JSON.stringify(stateOf({ syncOn: false, syncOwner: A, syncEmail: A })));
    await one.page.evaluate(() => { const a = window.__app; a.setState({ ...a.state, history: [{ ...a.state.history[0], ts: Date.now(), transcript: 'after the restore' }, ...a.state.history] }); });
    await one.page.waitForTimeout(200); await one.page.close(); await one.tab.waitForTimeout(5000);
    check(JSON.stringify(await stored(one.tab)).includes('after the restore'), 'what was practised after the restore is gone');
    const two = await asleep(stateOf({ syncOn: false }));
    await settings(two.page);
    await two.page.locator('.sync-card input[type=email]').fill(A);
    await two.page.locator('.sync-card [data-role="send"]').click();
    await two.page.locator('.sync-card [data-role="code"]').fill('123456');
    await two.page.locator('.sync-card [data-role="verify"]').click();
    await two.page.waitForTimeout(800); await two.page.close(); await two.tab.waitForTimeout(5000);
    check((await stored(two.tab)).settings.syncOwner === A, 'the owner is gone: the next person gets this progress without a question');
  }),

  section('two tabs: a late save of an old tab does not undo "erase everything"', async ({ go, check, base }) => {
    const page = await go({ state: stateOf({ syncOn: false }) });
    const tab = await page.context().newPage();
    // The old tab hears nothing: its save is the late one.
    await tab.addInitScript(() => addEventListener('storage', (e) => e.stopImmediatePropagation(), true));
    await tab.goto(base); await tab.waitForFunction(() => window.__app);
    // The load after the erase does not come through: the tab that erased is still the one that listens.
    await page.context().route(base, (route) => route.fulfill({ status: 204 }));
    await page.evaluate(() => window.__app.accounts.erase());
    await tab.evaluate(() => window.__app.updateSettings({ reviewCap: 40 }));
    await page.waitForTimeout(500);
    const st = await stored(page);
    check(st.history.length === 0 && st.xp === 0, 'what was erased is back');
  }),

  section('two tabs: a tab whose reload did not come through asks again when it is looked at', async ({ go, check, base }) => {
    const page = await go({ state: stateOf({ syncOn: false }) });
    const tab = await page.context().newPage();
    await tab.goto(base); await tab.waitForFunction(() => window.__app);
    await page.context().route(base, (route) => route.fulfill({ status: 204 }));
    await tab.evaluate(() => { window.__old = true; });
    await page.evaluate(() => window.__app.accounts.notMine());
    await tab.waitForTimeout(800);
    check(await tab.evaluate(() => window.__old === true && window.__app.stale === true), 'the tab did not wait for its load');
    await page.context().unroute(base);
    await tab.bringToFront();
    await tab.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))).catch(() => {});
    await tab.waitForTimeout(1500);
    check(await tab.evaluate(() => !window.__old && !!window.__app && !window.__app.stale), 'the tab stays dead');
  }),

  section('a backup without an owner over progress of an unknown owner: that progress is set aside', async ({ go, check }) => {
    const page = await go({ state: { ...stateOf({ syncOn: false, syncOwner: '?' }), history: [{ ...HISTORY[0], transcript: 'before the backup' }] } });
    const res = await page.evaluate((b) => window.__app.importJson(b), JSON.stringify(stateOf({ syncOn: false, syncOwner: '?' })));
    check(res.ok, 'the restore failed');
    const kept = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes(':kept:')).map((k) => localStorage.getItem(k)).join(''));
    check(kept.includes('before the backup'), 'the progress of before the backup has no copy of its own');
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
    // The arrow is not read aloud after the last button.
    check(await sheet.evaluate((e) => getComputedStyle(e, '::after').content.endsWith('/ ""')), `the arrow has a spoken text: ${await sheet.evaluate((e) => getComputedStyle(e, '::after').content)}`);
    // A tap on the cue scrolls on. It never answers, also when a button is under it.
    await page.waitForTimeout(400); // the sheet slides in
    await page.mouse.click(160, 552);
    check(await sheet.count() === 1 && await sheet.evaluate((e) => e.scrollTop) > 100, 'a tap on the cue does not scroll on');
    // The cue goes away at the end.
    await sheet.evaluate((e) => { e.scrollTop = e.scrollHeight; });
    await page.waitForTimeout(200);
    check(!(await cue()).shown, 'the cue stays at the end');
    await sheet.evaluate((e) => { e.scrollTop = 0; });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    check(same(await cue(), { over: false, shown: false }), `on a tall screen: ${JSON.stringify(await cue())}`);
  }),

  section('a small screen: one tap on the arrow never adds the progress to the other account', async ({ go, check }) => {
    const A = 'a@example.com'; const B = 'b@example.com';
    const page = await go({ state: { ...stateOf({ lang: 'nl', syncOn: false, syncOwner: A, syncEmail: A }), events: [{ id: 'e1', date: '2026-12-24', type: 'other', text: 'Salary talk', reflection: null }] } });
    await page.setViewportSize({ width: 320, height: 568 });
    await settings(page);
    await page.locator('.sync-card input[type=email]').fill(B);
    await page.locator('.sync-card [data-role="send"]').click();
    await page.locator('.sync-card [data-role="code"]').fill('123456');
    await page.locator('.sync-card [data-role="verify"]').click();
    await page.locator('.account-sheet').waitFor();
    await page.waitForTimeout(600);
    await page.mouse.click(160, 552);
    await page.waitForTimeout(1500);
    const row = await page.evaluate((b) => JSON.stringify(JSON.parse(localStorage.getItem('__rows') || '{}')[b] || null), B);
    check(!row.includes('Salary'), 'the row of B holds progress of A');
    check(await page.locator('.account-sheet').count() === 1, 'the tap answered the question');
  }),

  section('the strip with the arrow: every tap on it scrolls on and chooses nothing', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: false }) });
    // Every click that reaches a button, also one that the sheet would ignore.
    await page.evaluate(() => { window.__hits = []; document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) window.__hits.push(b.dataset.answer || b.textContent); }, true); });
    const sheet = page.locator('.account-sheet');
    const frames = () => page.evaluate(() => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); }));
    const scrollTo = async (y) => { await sheet.evaluate((e, v) => { e.scrollTop = v; }, y); await frames(); };
    const ADDRESSES = { short: ['a@example.com', 'b@example.com'], long: ['anna.verylongname@example.com', 'bernard.anotherlongname@example.com'] };
    const SIZES = [[320, 568], [320, 640], [360, 560], [375, 553], [390, 844], [414, 896]];
    let strips = 0; let taps = 0; const bad = [];
    for (const lang of ['nl', 'en']) {
      await page.evaluate((l) => window.__app.updateSettings({ lang: l }), lang);
      for (const [width, height] of SIZES) {
        await page.setViewportSize({ width, height });
        for (const known of [true, false]) {
          for (const [len, [owner, email]] of Object.entries(ADDRESSES)) {
            const where = `${lang} ${width}x${height} ${known ? 'known' : 'unknown'} ${len}`;
            await page.evaluate(async (q) => { const { askWhose } = await import('./src/ui/accountconfirm.js'); askWhose(window.__app, q); }, { email, owner: known ? owner : '', stored: false });
            await page.waitForTimeout(350); // the sheet slides in
            const box = await sheet.evaluate((e) => { const r = e.getBoundingClientRect(); return { left: r.left, width: r.width, bottom: r.bottom, end: e.scrollHeight - e.clientHeight }; });
            const points = [0.02, 0.25, 0.5, 0.75, 0.98].flatMap((f) => [2, 16, 31].map((up) => [box.left + f * box.width, box.bottom - up]));
            if (box.end > 2) {
              strips += 1;
              // At every scroll position with a strip, nothing but the sheet is under a finger there.
              for (let y = 0; y < box.end - 2; y += 12) {
                await scrollTo(y);
                const under = await page.evaluate((ps) => ps.map(([x, py]) => document.elementFromPoint(x, py)).filter((e) => !e.matches('.account-sheet')).map((e) => e.closest('button')?.dataset.answer || e.className || e.tagName), points);
                if (under.length) { bad.push(`${where} at ${y}: under the strip is ${under[0]}`); break; }
              }
              // The strip lies at the lower edge also near the end, where it could come to rest higher up.
              await scrollTo(box.end - 3);
              const above = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('button')?.dataset.answer || '', [box.left + box.width / 2, box.bottom - 40]);
              if (above !== 'no') bad.push(`${where}: near the end the strip is not at the lower edge`);
              // Real taps, at the top and just before the end.
              for (const y of [0, Math.max(0, box.end - 4)]) {
                for (const [x, py] of points) {
                  await scrollTo(y);
                  const from = await sheet.evaluate((e) => e.scrollTop);
                  await page.mouse.click(x, py);
                  taps += 1;
                  if (await sheet.count() !== 1) { bad.push(`${where}: a tap at ${Math.round(x)},${Math.round(py)} answered`); break; }
                  if (await sheet.evaluate((e) => e.scrollTop) <= from) { bad.push(`${where}: a tap at ${Math.round(x)},${Math.round(py)} does not scroll on`); break; }
                }
                if (await sheet.count() !== 1) break;
              }
            }
            if (await sheet.count()) { await sheet.locator('[data-answer="no"]').evaluate((b) => b.focus({ preventScroll: true })); await page.keyboard.press('Escape'); }
          }
        }
      }
    }
    const hits = await page.evaluate(() => window.__hits);
    check(hits.length === 0, `${hits.length} taps reached a button (${[...new Set(hits)].join(', ')})`);
    check(bad.length === 0, `${bad.length} failures, first: ${bad.slice(0, 3).join(' | ')}`);
    check(strips > 0, 'no screen showed a strip');
    console.log(`     strip grid: ${strips} of 48 sheets with a strip, ${taps} taps`);
  }),

  section('no choice answers the tap that opened the question, nor one that stops a scroll', async ({ go, check }) => {
    const page = await go({ state: stateOf({ syncOn: false }) });
    const sheet = page.locator('.account-sheet');
    const ask = () => page.evaluate(async () => { const { askWhose } = await import('./src/ui/accountconfirm.js'); window.__answer = undefined; askWhose(window.__app, { email: 'b@example.com', owner: 'a@example.com', stored: false }).then((v) => { window.__answer = v; }); });
    const middle = async (answer) => { const r = await sheet.locator(`[data-answer="${answer}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
    const open = () => sheet.count();
    // Tall screen: a finger that is on its way when the sheet appears.
    await page.setViewportSize({ width: 390, height: 844 });
    await ask();
    await page.mouse.click(...await middle('fresh'));
    check(await open() === 1, 'the tap that came with the sheet chose');
    if (await open()) {
      await page.waitForTimeout(600);
      await page.mouse.click(...await middle('fresh'));
      await page.waitForTimeout(100);
      check(await open() === 0 && await page.evaluate(() => window.__answer) === 'fresh', 'a tap on a sheet that stands still does not choose');
    }
    // Small screen: the tap that stops a scroll, and a scroll under a finger that is already down.
    await page.setViewportSize({ width: 320, height: 568 });
    await ask();
    await page.waitForTimeout(600);
    await sheet.evaluate((e) => new Promise((r) => { e.addEventListener('scroll', () => setTimeout(r, 0), { once: true }); e.scrollTop = e.scrollHeight; }));
    await page.mouse.click(...await middle('no'));
    check(await open() === 1, 'a tap at the end of a scroll chose');
    if (!(await open())) return;
    await page.waitForTimeout(600);
    await page.mouse.move(...await middle('no'));
    await page.mouse.down();
    await sheet.evaluate((e) => new Promise((r) => { e.addEventListener('scroll', () => setTimeout(r, 0), { once: true }); e.scrollTop -= 3; }));
    await page.mouse.up();
    check(await open() === 1, 'a tap during a scroll chose');
    if (!(await open())) return;
    await page.waitForTimeout(600);
    await page.mouse.click(...await middle('no'));
    await page.waitForTimeout(100);
    check(await open() === 0 && await page.evaluate(() => window.__answer) === 'no', 'Cancel does not answer a sheet that stands still');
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
