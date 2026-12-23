// Sync in a real browser with the vendored Supabase client itself, against a small fake of the service on localhost.
// Nothing leaves the machine and no real key is used: the app and its Content Security Policy are unchanged, the
// browser's requests for the project's address are handed to the fake (Playwright route, after the policy has
// allowed them), every other foreign request is cut off, and no foreign host name resolves at all.
// Two phones on one account, in order: sign in with a code and the first sync; a second device joins and changes
// something; offline and back; a server that asks to wait; a hidden app; an expired token refreshed, and a rate limit on
// that; the network coming back during a failing attempt; signing out; a login that was ended elsewhere. At the end: no
// token and no address in the console.
// Run: node e2e/sync.mjs (about 45 s)
import http from 'node:http';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { startServer } from './serve.mjs';
import { SUPABASE_URL } from '../src/core/cloud.js';
import { STRINGS } from '../src/i18n.js';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const started = Date.now();
const KEY = 'spraakwater:v1';
const HOST = new URL(SUPABASE_URL).host;
const SESSION_KEY = `sb-${HOST.split('.')[0]}-auth-token`;
const EMAIL = 'learner@example.com';
const CODE = '123456';
const en = STRINGS.en;

const failures = [];
const check = (ok, msg) => { if (!ok) { failures.push(msg); console.log('FAIL', msg); } };

// ---- the fake service: sign-in by code, rotating refresh tokens, one row per user ----
const fake = { log: [], rows: new Map(), access: new Map(), refresh: new Map(), secrets: [], n: 0, fail: null };
function newSession(email) {
  fake.n += 1;
  const id = '00000000-0000-4000-8000-000000000001';
  const part = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const expires = Math.floor(Date.now() / 1000) + 3600;
  const access = `${part({ alg: 'HS256', typ: 'JWT' })}.${part({ sub: id, exp: expires, n: fake.n })}.fakesignature${fake.n}`;
  const refresh = `fake-refresh-${fake.n}`;
  fake.access.set(access, id);
  fake.refresh.set(refresh, email);
  fake.secrets.push(access, refresh);
  return { access_token: access, refresh_token: refresh, token_type: 'bearer', expires_in: 3600, expires_at: expires, user: { id, email, aud: 'authenticated', role: 'authenticated' } };
}
const stamp = () => { fake.n += 1; return `2026-12-23T10:00:00.${String(100000 + fake.n)}+00:00`; };

function answer(method, url, headers, body) {
  const q = url.searchParams;
  const is = (name) => (q.get(name) || '').replace(/^eq\./, '');
  if (url.pathname === '/auth/v1/otp') return [200, {}];
  if (url.pathname === '/auth/v1/verify') return body.token === CODE ? [200, newSession(body.email)] : [403, { code: 'otp_expired', message: 'no' }];
  if (url.pathname === '/auth/v1/token' && q.get('grant_type') === 'refresh_token') {
    const email = fake.refresh.get(body.refresh_token);
    if (!email) return [400, { code: 'refresh_token_not_found', message: 'no' }];
    fake.refresh.delete(body.refresh_token);
    return [200, newSession(email)];
  }
  if (url.pathname === '/auth/v1/logout') return [204, null];
  if (url.pathname !== '/rest/v1/progress') return [404, { message: 'no such address' }];
  const user = fake.access.get(String(headers.authorization || '').replace(/^Bearer /, ''));
  if (!user) return [401, { code: 'PGRST301', message: 'no' }];
  if (method === 'GET') return [200, is('user_id') === user && fake.rows.has(user) ? [fake.rows.get(user)] : []];
  if (method === 'POST') {
    if (body.user_id !== user) return [403, { code: '42501', message: 'row-level security' }];
    if (fake.rows.has(user)) return [409, { code: '23505', message: 'duplicate key' }];
    fake.rows.set(user, { state: body.state, updated_at: stamp() });
    return [201, [{ updated_at: fake.rows.get(user).updated_at }]];
  }
  if (method === 'PATCH') {
    const row = fake.rows.get(is('user_id'));
    if (is('user_id') !== user || !row || row.updated_at !== is('updated_at')) return [200, []];
    fake.rows.set(user, { state: body.state, updated_at: stamp() });
    return [200, [{ updated_at: fake.rows.get(user).updated_at }]];
  }
  return [405, { message: 'no' }];
}

const service = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const url = new URL(req.url, 'http://localhost');
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'retry-after' };
    if (req.method === 'OPTIONS') { res.writeHead(204, cors).end(); return; }
    const text = Buffer.concat(chunks).toString();
    let out;
    let extra = {};
    if (fake.fail) {
      out = [fake.fail.status, { message: 'the fake is told to fail' }];
      if (fake.fail.retryAfter) extra = { 'retry-after': String(fake.fail.retryAfter) };
    } else out = answer(req.method, url, req.headers, text ? JSON.parse(text) : {});
    fake.log.push({ method: req.method, path: url.pathname, grant: url.searchParams.get('grant_type'), who: req.headers['x-e2e-phone'], status: out[0] });
    res.writeHead(out[0], { ...cors, ...extra, 'content-type': 'application/json' }).end(out[1] === null ? '' : JSON.stringify(out[1]));
  });
});
await new Promise((r) => { service.listen(0, r); });
const serviceUrl = `http://localhost:${service.address().port}`;

// ---- the phones ----
const app = await startServer();
// No proxy: with HTTPS_PROXY set the proxy resolves the names, past the rule.
const launch = { args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost', '--no-proxy-server'] };
const browser = fs.existsSync('/opt/pw-browsers/chromium') && !process.env.PLAYWRIGHT_BROWSERS_PATH
  ? await playwright.chromium.launch({ ...launch, executablePath: '/opt/pw-browsers/chromium' })
  : await playwright.chromium.launch(launch);

const round = (ts, promptId) => ({ ts, drill: 'minute', promptId, lang: 'en', mode: 'type', durationS: 40, transcript: 'x', metrics: { words: 60, wpm: 90, fillerCount: 1, fillerRate: 1.5, fillers: {} }, rating: 3, xp: 20 });
const stateOf = (ts, promptId) => ({ onboarded: true, xp: 20, history: [round(ts, promptId)], ui: { subject: 'speak' }, settings: { lang: 'en', syncOn: false, syncEmail: '' } });
const consoleLines = [];

async function phone(name, state) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block' });
  const net = { offline: false };
  await ctx.route((url) => url.hostname !== 'localhost', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.host !== HOST) { failures.push(`${name}: a request for ${url.host}`); return route.abort(); }
    if (net.offline) return route.abort('internetdisconnected');
    const headers = { ...await req.allHeaders(), 'x-e2e-phone': name };
    for (const h of Object.keys(headers)) if (h.startsWith(':') || h === 'host' || h === 'content-length') delete headers[h];
    const res = await fetch(`${serviceUrl}${url.pathname}${url.search}`, { method: req.method(), headers, body: req.postData() ?? undefined });
    const body = Buffer.from(await res.arrayBuffer());
    return route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body });
  });
  await ctx.addInitScript(([k, s]) => {
    if (!localStorage.getItem('__seeded')) {
      localStorage.setItem(k, JSON.stringify(s));
      localStorage.setItem('__seeded', '1');
    }
    // The test says when the app is in the background.
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => window.__hidden ? 'hidden' : 'visible' });
  }, [KEY, state]);
  const page = await ctx.newPage();
  page.on('console', (m) => consoleLines.push(m.text()));
  page.on('pageerror', (e) => failures.push(`${name}: pageerror: ${e.message}`));
  await page.clock.install();
  await page.goto(app.base);
  await page.waitForFunction(() => window.__app);
  const setNet = async (offline) => { net.offline = offline; await ctx.setOffline(offline); };
  return { name, ctx, page, net, setNet };
}

const requests = (p) => fake.log.filter((r) => r.who === p.name);
const row = () => [...fake.rows.values()][0];
const rounds = (s) => (s ? s.history.map((e) => e.promptId).sort().join(' ') : '');
const stored = (p) => p.page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const session = (p) => p.page.evaluate((k) => JSON.parse(localStorage.getItem(k)), SESSION_KEY);
const status = (p) => p.page.evaluate(() => window.__app.syncer.status());
const settings = async (p) => { await p.page.evaluate(() => window.__app.go('settings')); await p.page.locator('.sync-card').waitFor(); };
const syncNow = async (p) => { await settings(p); await p.page.locator('.sync-card button', { hasText: en.syncNow }).click(); };
const play = (p, ts, promptId) => p.page.evaluate((r) => { const a = window.__app; a.setState({ ...a.state, history: [r, ...a.state.history] }); }, round(ts, promptId));
const show = (p, hidden) => p.page.evaluate((h) => { window.__hidden = h; document.dispatchEvent(new Event('visibilitychange')); }, hidden);
async function until(what, fn, ms = 8000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await fn()) return true;
    await new Promise((r) => { setTimeout(r, 50); });
  }
  check(false, `timed out: ${what}`);
  return false;
}
const quiet = (ms = 600) => new Promise((r) => { setTimeout(r, ms); });
// Moves the page's clock on in steps, so that an answer can arrive between two timers.
async function pass(p, seconds) {
  for (let i = 0; i < seconds; i += 5) { await p.page.clock.fastForward(Math.min(5, seconds - i) * 1000); await quiet(20); }
}

async function signIn(p) {
  await settings(p);
  await p.page.locator('.sync-card input[type="email"]').fill(EMAIL);
  await p.page.locator('[data-role="send"]').click();
  await p.page.locator('[data-role="code"]').fill(CODE);
  await p.page.locator('[data-role="verify"]').click();
  await until(`${p.name} signs in`, async () => (await stored(p)).settings.syncOn && (await status(p)).lastSync);
}

try {
  const one = await phone('phone 1', stateOf(1700000000000, 'topic:t01'));
  await signIn(one);
  check(rounds(row()?.state) === 'topic:t01', `first sync: the row holds ${rounds(row()?.state)}`);
  check(!JSON.stringify(row()).includes(EMAIL), 'the row holds the address');
  check(!!(await session(one))?.refresh_token, 'no session stored after the code');

  const two = await phone('phone 2', stateOf(1700000100000, 'topic:t02'));
  await signIn(two);
  check(rounds(await stored(two)) === 'topic:t01 topic:t02', `second device: it holds ${rounds(await stored(two))}`);
  check(rounds(row().state) === 'topic:t01 topic:t02', `second device: the row holds ${rounds(row().state)}`);

  // A change on phone 2 reaches the row by itself and phone 1 when it is looked at.
  await play(two, 1700000200000, 'topic:t03');
  await pass(two, 4);
  await until('a change on phone 2 reaches the row', () => rounds(row().state).includes('t03'));
  await show(one, true);
  await show(one, false);
  await until('phone 1 gets the change on return', async () => rounds(await stored(one)).includes('t03'));

  // Offline: nothing is lost and sync stays on. Back online: the round goes up without a tap.
  await one.setNet(true);
  await play(one, 1700000300000, 'topic:t04');
  await pass(one, 10);
  await until('offline: the sync says it failed', async () => (await status(one)).error);
  check((await stored(one)).settings.syncOn, 'offline switched sync off');
  await one.setNet(false);
  await until('back online, the offline round reaches the row', () => rounds(row().state).includes('t04'));

  // A server that asks to wait 90 s: one request, a failure on screen, nothing before the 90 s, then by itself.
  await quiet();
  fake.fail = { status: 503, retryAfter: 90 };
  let mark = requests(one).length;
  await syncNow(one);
  await until('the failure shows', async () => (await one.page.locator('.sync-note').textContent()) === en.syncFailed);
  await pass(one, 30);
  check(requests(one).length === mark + 1, `asked to wait: ${requests(one).length - mark} requests for one attempt`);
  fake.fail = null;
  await pass(one, 40);
  check(requests(one).length === mark + 1, 'asked to wait 90 s: a request after 70 s');
  await pass(one, 25);
  await until('after the wait it syncs by itself', async () => !(await status(one)).error);

  // A server error while the app is hidden: nothing is sent until it is looked at.
  fake.fail = { status: 500 };
  await syncNow(one);
  await until('the server error shows', async () => (await status(one)).error === 'pull');
  await show(one, true);
  await quiet();
  mark = requests(one).length;
  await pass(one, 1800);
  check(requests(one).length === mark, `hidden for half an hour: ${requests(one).length - mark} requests`);
  fake.fail = null;
  await show(one, false);
  await until('visible again, it syncs', async () => !(await status(one)).error);

  // And while visible: tried again after 8 seconds, then after a minute, without a tap.
  await quiet();
  fake.fail = { status: 500 };
  await syncNow(one);
  await until('the server error shows again', async () => (await status(one)).error === 'pull');
  mark = requests(one).length;
  await pass(one, 10);
  await until('the first retry', () => requests(one).length === mark + 1);
  await quiet();
  fake.fail = null;
  await pass(one, 35);
  check(requests(one).length === mark + 1, 'a second retry before the minute');
  await pass(one, 30);
  await until('after a minute it syncs by itself', async () => !(await status(one)).error);

  // An access token that has run out is refreshed with the stored refresh token, and the new one is used.
  const before = await session(two);
  await two.page.evaluate(([k]) => { const s = JSON.parse(localStorage.getItem(k)); s.expires_at = Math.floor(Date.now() / 1000) - 60; localStorage.setItem(k, JSON.stringify(s)); }, [SESSION_KEY]);
  mark = requests(two).length;
  await two.page.reload();
  await two.page.waitForFunction(() => window.__app);
  await until('after the refresh the sync succeeds', async () => (await status(two)).lastSync);
  check(requests(two).slice(mark).some((r) => r.grant === 'refresh_token' && r.status === 200), 'no token refresh');
  const after = await session(two);
  check(after.refresh_token !== before.refresh_token && after.access_token !== before.access_token, 'the stored session was not renewed');
  check((await stored(two)).settings.syncOn, 'an expired token switched sync off');

  // A rate limit on that refresh, with a wait: asked once, the login stays, and after the wait it goes on by itself.
  await two.page.evaluate(([k]) => { const s = JSON.parse(localStorage.getItem(k)); s.expires_at = Math.floor(Date.now() / 1000) - 60; localStorage.setItem(k, JSON.stringify(s)); }, [SESSION_KEY]);
  fake.fail = { status: 429, retryAfter: 90 };
  mark = requests(two).length;
  await two.page.reload();
  await two.page.waitForFunction(() => window.__app);
  await pass(two, 45);
  await until('the rate limit shows', async () => (await status(two)).error === 'network');
  check(requests(two).length === mark + 1, `a rate-limited refresh: ${requests(two).length - mark} requests`);
  check(!!(await session(two)) && (await stored(two)).settings.syncOn, 'a rate limit ended the login');
  fake.fail = null;
  await pass(two, 130);
  await until('after the rate limit it syncs by itself', async () => (await status(two)).lastSync && !(await status(two)).error);

  // The network comes back during an attempt that is failing: the token has run out, the client's own tries all fail,
  // and it then answers from memory for a minute. A later try still gets through, without a tap.
  await quiet();
  await one.page.evaluate(([k]) => { const s = JSON.parse(localStorage.getItem(k)); s.expires_at = Math.floor(Date.now() / 1000) - 3600 * 24; localStorage.setItem(k, JSON.stringify(s)); }, [SESSION_KEY]);
  await one.setNet(true);
  mark = requests(one).length;
  await play(one, 1700000400000, 'topic:t05');
  await pass(one, 5);
  // The browser says online while the requests still fail.
  await one.ctx.setOffline(false);
  for (let i = 0; i < 20 && !(await status(one)).error; i += 1) await pass(one, 5);
  await quiet();
  one.net.offline = false;
  check(requests(one).length === mark, 'the fake was reached while the network was down');
  check((await status(one)).error === 'network', `during the outage: ${(await status(one)).error}`);
  check(!rounds(row().state).includes('t05'), 'the round was in the row during the outage');
  await pass(one, 130);
  await until('after the network came back the round reaches the row', () => rounds(row().state).includes('t05'));
  check((await stored(one)).settings.syncOn, 'the outage switched sync off');

  // Sign out while a retry is planned: the login goes, and nothing is sent afterwards.
  fake.fail = { status: 500 };
  await syncNow(one);
  await until('a failure before signing out', async () => (await status(one)).error === 'pull');
  await one.page.locator('[data-role="off"]').click();
  await one.page.locator('[data-role="send"]').waitFor();
  fake.fail = null;
  await quiet();
  check(await session(one) === null, 'a session is left after signing out');
  check((await stored(one)).settings.syncOn === false, 'sync is still on after signing out');
  mark = requests(one).length;
  await pass(one, 1800);
  await show(one, true);
  await show(one, false);
  await quiet();
  check(requests(one).length === mark, `signed out: ${requests(one).length - mark} requests afterwards`);
  check(rounds(await stored(one)).split(' ').length === 5, 'signing out lost progress');
  check(!!(await session(two)), 'signing out on phone 1 signed phone 2 out');

  // A login ended elsewhere: sync goes off once, and it is not retried.
  fake.refresh.clear();
  fake.access.clear();
  await two.page.evaluate(([k]) => { const s = JSON.parse(localStorage.getItem(k)); s.expires_at = Math.floor(Date.now() / 1000) - 60; localStorage.setItem(k, JSON.stringify(s)); }, [SESSION_KEY]);
  await two.page.reload();
  await two.page.waitForFunction(() => window.__app);
  await until('an ended login switches sync off', async () => (await stored(two)).settings.syncOn === false);
  await quiet();
  mark = requests(two).length;
  await pass(two, 1800);
  check(requests(two).length === mark, `ended login: ${requests(two).length - mark} requests afterwards`);
  check(rounds(await stored(two)).split(' ').length >= 3, 'the sign-out lost progress');

  const leaked = consoleLines.filter((l) => l.includes(EMAIL) || fake.secrets.some((s) => l.includes(s)));
  check(leaked.length === 0, `a token or the address in ${leaked.length} console lines`);
} catch (e) {
  check(false, e.message.split('\n')[0]);
}

await browser.close();
app.stop();
service.closeAllConnections();
service.close();
const took = `${Math.round((Date.now() - started) / 1000)} s`;
if (failures.length) {
  console.log(`e2e sync: ${failures.length} failure(s) in ${took}`);
  for (const f of failures) console.log(' -', f);
  process.exit(1);
}
console.log(`e2e sync: all passed in ${took} (${fake.log.length} requests to the fake service)`);
