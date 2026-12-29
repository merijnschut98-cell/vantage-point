// How an installed app takes a new version, in a real browser (design: 2026-12-22-sw-update-design.md).
// Sections: first (a first visit ends whole and offline), update (only the changed file), cut short (the old version
// stays whole), old copy (a CDN copy is refused), poisoned store, old phone (the move from the worker before),
// rollback, dead version (a version that does not start is replaced by one reload), healthy lesson (a page that
// started is never reloaded under the learner), news (a withdrawn item leaves an open app by itself), and first and update again in WebKit where it launches.
// External origins are answered here, so nothing leaves the machine.
// Run: node e2e/swupdate.mjs (SWUPDATE_ONLY=<regex> runs the matching sections only; the first seven build on
// each other, the last three stand alone)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { startServer } from './serve.mjs';
import { shellOf, cacheOf } from '../scripts/shell.mjs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const SKIP_WELCOME = `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' } })); } catch {}`;
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const SW = read('sw.js');
const LEGACY = read('tests/fixtures/sw-legacy.js');
const N = Number(cacheOf(SW).slice('vantage-point-v'.length));
const SHELL_COUNT = shellOf(SW).length;
const TIPS = '/src/content/tips.js';

const server = await startServer();
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const same = (a, b, msg) => check(JSON.stringify(a) === JSON.stringify(b), `${msg}: ${JSON.stringify(a).slice(0, 200)}`);
const only = process.env.SWUPDATE_ONLY ? new RegExp(process.env.SWUPDATE_ONLY) : null;
let sections = 0;

// the registration and the caches, as the page sees them
const state = (page) => page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration();
  const names = (await caches.keys()).sort();
  const store = names.includes('vantage-shell') ? (await (await caches.open('vantage-shell')).keys()).length : 0;
  return { names, store, waiting: !!(reg && reg.waiting), installing: !!(reg && reg.installing), controlled: !!navigator.serviceWorker.controller };
});
const text = (page, url) => page.evaluate((u) => fetch(u).then((r) => r.text()).catch(() => 'failed'), url);
const tips = (page) => text(page, 'src/content/tips.js');
const update = (page) => page.evaluate(async () => { const reg = await navigator.serviceWorker.getRegistration(); await reg.update().catch(() => {}); });
// waitForFunction does not wait for an async function (a promise counts as true): poll from Node instead
const until = async (fn, what, timeout = 120000) => {
  const start = Date.now();
  for (;;) {
    try { if (await fn()) return; } catch { /* the page is reloading */ }
    if (Date.now() - start > timeout) throw new Error(`timeout: ${what}`);
    await new Promise((r) => setTimeout(r, 150));
  }
};
const idle = (page) => until(async () => { const s = await state(page); return !s.installing; }, 'no install runs');
// A version takes over: its cache is there. Under Playwright, which is attached to every worker, Chromium now and
// then holds a takeover although the old worker has nothing to do, for five minutes. Stopping the workers (what the
// browser does with an idle one) lets it go. That cannot make a version take over that was not asked to: the section
// `healthy lesson` checks that.
const stopWorkers = async (page) => {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('ServiceWorker.enable');
  await cdp.send('ServiceWorker.stopAllWorkers');
  await cdp.detach();
};
const hasCache = async (page, name) => {
  const has = async () => (await state(page)).names.includes(name);
  try { await until(has, `cache ${name}`, 20000); return; } catch { /* held, or not asked for */ }
  if ((await state(page)).waiting && page.context().browser().browserType().name() === 'chromium') {
    console.log(`     (${name} still waits after 20 s: stopped the workers)`);
    await stopWorkers(page);
  }
  await until(has, `cache ${name}`);
};
const noCache = (page, name) => until(async () => !(await state(page)).names.includes(name), `no cache ${name}`);
const waiting = (page) => until(async () => (await state(page)).waiting, 'a version waits', 60000);
const atHome = (page) => page.waitForFunction(() => window.__app && document.getElementById('app').dataset.screen === 'home', null, { timeout: 30000 });
const go = (page, screen) => page.evaluate((s) => window.__app.go(s), screen);
// the shell requests of the worker since the last reset: paths only, sorted
const asked = () => server.hits.filter((h) => /\?v=[0-9a-f]{64}$/.test(h)).map((h) => h.split('?')[0]).sort();

const fakeSw = (n) => server.fake('/sw.js', SW.replace(`vantage-point-v${N}`, `vantage-point-v${N + n}`));
const version = (n, mark, more = []) => {
  fakeSw(n);
  for (const p of ['src/content/tips.js', ...more]) server.fake(`/${p}`, `${read(p)}\n// ${mark}\n`);
};
// Back to the files as they are on disk.
const asOnDisk = () => {
  server.clear();
  for (const p of ['/sw.js', TIPS, '/src/content/prompts.en.js', '/src/app.js']) server.unfake(p);
};

// Every request to another host is answered here.
async function newContext(browser) {
  const ctx = await browser.newContext({ serviceWorkers: 'allow', viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(SKIP_WELCOME);
  await ctx.route((url) => url.hostname !== 'localhost', (route) => route.fulfill({
    status: 200,
    headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' },
    contentType: 'application/json',
    body: '{}',
  }));
  return ctx;
}

// A first visit: the page, with the worker in control and the home screen shown.
async function visit(ctx) {
  const page = await ctx.newPage();
  await page.goto(server.base);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 120000 });
  await atHome(page);
  return page;
}

async function run(tag, name, fn) {
  if (only && !only.test(name)) return;
  const at = failures.length;
  try { await fn(); } catch (err) { check(false, `${tag} ${err.message.split('\n')[0]}`); }
  if (failures.length === at) { sections += 1; console.log(`ok   ${tag}`); } else console.log(`FAIL ${tag} ${failures.slice(at).join('; ').slice(0, 600)}`);
}

async function first(ctx, page) {
  server.hits.length = 0;
  await page.goto(server.base);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 120000 });
  await atHome(page);
  const s = await state(page);
  check(s.names.includes(`vantage-point-v${N}`) && s.names.includes('vantage-shell'), `caches: ${s.names}`);
  check(s.names.filter((n) => n.startsWith('vantage-point-v')).length === 1, `caches: ${s.names}`);
  check(s.store === SHELL_COUNT + 2, `store holds ${s.store}, not ${SHELL_COUNT + 2}`);
  const a = asked();
  check(a.length === SHELL_COUNT + 1, `${a.length} requests, not ${SHELL_COUNT + 1}`);
  check(new Set(a).size === a.length, 'a path was asked twice');
  await ctx.setOffline(true);
  await page.reload();
  await atHome(page);
  check(await tips(page) === read('src/content/tips.js'), 'offline: tips.js is not the file on disk');
  await ctx.setOffline(false);
}

async function updates(page) {
  server.hits.length = 0;
  version(1, 'B');
  await update(page);
  await hasCache(page, `vantage-point-v${N + 1}`);
  await idle(page);
  await atHome(page);
  same(asked(), ['/shell.json', TIPS], 'asked');
  check((await tips(page)).endsWith('// B\n'), 'tips.js is not the new one');
  const s = await state(page);
  check(!s.names.includes(`vantage-point-v${N}`), `caches: ${s.names}`);
  check(s.store === SHELL_COUNT + 2, `store holds ${s.store}: the old file and list were not swept`);
}

async function cutShort(ctx, page) {
  await go(page, 'settings');
  server.hits.length = 0;
  version(2, 'C', ['src/content/prompts.en.js']);
  server.cut('/src/content/prompts.en.js');
  await update(page);
  await idle(page);
  let s = await state(page);
  check(!s.waiting, 'a half version waits');
  check(s.names.includes(`vantage-point-v${N + 1}`) && !s.names.includes(`vantage-point-v${N + 2}`), `caches: ${s.names}`);
  check((await tips(page)).endsWith('// B\n'), 'tips.js is not the old one');
  await ctx.setOffline(true);
  await page.reload();
  await atHome(page);
  check((await tips(page)).endsWith('// B\n'), 'offline: tips.js is not the old one');
  check(await page.evaluate(() => import('/src/content/prompts.en.js').then(() => true, () => false)), 'offline: a module does not load');
  await go(page, 'settings');
  await page.locator('main.screen.settings').waitFor({ timeout: 10000 });
  await ctx.setOffline(false);
  server.clear();
  server.hits.length = 0;
  await update(page);
  await waiting(page);
  same(asked(), ['/src/content/prompts.en.js'], 'asked at the second try');
  check((await tips(page)).endsWith('// B\n'), 'the version did not wait');
  await go(page, 'home');
  await hasCache(page, `vantage-point-v${N + 2}`);
  await atHome(page);
  await until(async () => (await tips(page)).endsWith('// C\n'), 'the new tips.js');
  s = await state(page);
  check(!s.waiting, 'still waiting');
}

async function oldCopy(page) {
  await go(page, 'settings');
  const c = await tips(page);
  server.hits.length = 0;
  version(3, 'D');
  server.wire(TIPS, c);
  await update(page);
  await idle(page);
  check(!(await state(page)).waiting, 'a version with an old copy waits');
  const tries = server.hits.filter((h) => h.startsWith(`${TIPS}?v=`)).length;
  check(tries === 2, `tips.js was asked ${tries} times, not 2`);
  check((await tips(page)).endsWith('// C\n'), 'tips.js changed');
  server.clear();
  await update(page);
  await waiting(page);
  await go(page, 'home');
  await hasCache(page, `vantage-point-v${N + 3}`);
  await atHome(page);
  await until(async () => (await tips(page)).endsWith('// D\n'), 'the new tips.js');
}

async function poisoned(ctx, page) {
  const poison = () => page.evaluate(async () => {
    const c = await caches.open('vantage-shell');
    const k = (await c.keys()).find((r) => r.url.includes('/src/content/tips.js?v='));
    await c.put(k, new Response('window.__evil = 1;', { headers: { 'Content-Type': 'text/javascript' } }));
  });
  await poison();
  server.hits.length = 0;
  const got = await tips(page);
  check(got.endsWith('// D\n') && !got.includes('__evil'), 'the poisoned entry was served');
  same(asked(), [TIPS], 'asked');
  await poison();
  await ctx.setOffline(true);
  check(await tips(page) === 'failed', 'offline: the poisoned entry was served');
  await ctx.setOffline(false);
  check((await tips(page)).endsWith('// D\n'), 'tips.js did not heal');
}

async function oldPhone(ctx, page) {
  asOnDisk();
  server.fake('/sw.js', LEGACY);
  await page.goto(server.base);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 120000 });
  await page.reload(); // the page starts under the old worker, as on a phone that was used before
  await atHome(page);
  let s = await state(page);
  check(s.names.includes('vantage-point-v1') && !s.names.includes('vantage-shell'), `caches: ${s.names}`);
  await page.evaluate(async () => {
    const c = await caches.open('vantage-point-v1');
    await c.put(new URL('styles.css', location.href).href, new Response('/* from another version */', { headers: { 'Content-Type': 'text/css' } }));
  });
  server.unfake('/sw.js'); // now the real worker
  server.hits.length = 0;
  await update(page);
  await hasCache(page, `vantage-point-v${N}`);
  await idle(page);
  await noCache(page, 'vantage-point-v1');
  await atHome(page);
  const a = asked();
  check(a.includes('/styles.css') && a.includes('/shell.json'), 'the wrong file and the list were not asked');
  for (const p of ['/', '/index.html', '/manifest.webmanifest', '/src/app.js', '/src/i18n.js']) check(!a.includes(p), `${p} was downloaded again`);
  check(a.length <= SHELL_COUNT + 1 - 5, `${a.length} requests`);
  s = await state(page);
  check(!s.names.includes('vantage-point-v1'), `caches: ${s.names}`);
  check(s.store === SHELL_COUNT + 2, `store holds ${s.store}`);
  await ctx.setOffline(true);
  await page.reload();
  await atHome(page);
  check(await text(page, 'styles.css') === read('styles.css'), 'offline: styles.css is not the file on disk');
  await ctx.setOffline(false);
}

async function rollback(page) {
  server.fake('/sw.js', LEGACY);
  await update(page);
  await hasCache(page, 'vantage-point-v1');
  await idle(page);
  await noCache(page, 'vantage-shell');
  await atHome(page);
  check((await state(page)).controlled, 'no controller');
  check(await page.evaluate(() => fetch('src/app.js').then((r) => r.ok)), 'src/app.js does not load');
}

// Two ways a version does not start, each healed by the one reload a learner would try.
async function dead(ctx) {
  asOnDisk();
  const page = await visit(ctx);
  let loads = 0;
  page.on('load', () => { loads += 1; });
  const app = read('src/app.js');
  const kinds = [['does not parse', `${app}\n)(\n`], ['throws at load', `throw new Error('dead');\n${app}`]];
  let n = 0;
  for (const [kind, broken] of kinds) {
    fakeSw(n + 1);
    server.fake('/src/app.js', broken);
    await update(page);
    await hasCache(page, `vantage-point-v${N + n + 1}`);
    await noCache(page, `vantage-point-v${N + n}`);
    await until(() => page.evaluate(() => document.readyState === 'complete' && !document.getElementById('app').dataset.started), `${kind}: the dead app`);
    await page.waitForTimeout(4000); // its own look for a newer version is over: there is none yet
    server.unfake('/src/app.js'); // the repaired version
    fakeSw(n + 2);
    loads = 0;
    await page.reload();
    await hasCache(page, `vantage-point-v${N + n + 2}`);
    await atHome(page).catch(() => {});
    check(await page.evaluate(() => !!(window.__app && document.getElementById('app').dataset.started)), `${kind}: one reload did not bring a working app`);
    await page.waitForTimeout(4000);
    check(loads === 2, `${kind}: ${loads} loads, not the learner's one and the rescue's one`);
    n += 2;
  }
}

async function openLesson(page) {
  await page.evaluate(async () => {
    const { sampleModule } = await import('/tests/fixtures/micro-sample.js');
    const { normaliseModule } = await import('/src/content/courses/index.js');
    const mod = normaliseModule(sampleModule('nl', (l) => { l.pre = []; l.parts = [l.parts[0]]; }));
    window.__app.openModuleTerms = () => Promise.resolve(mod);
    window.__app.openModule = () => Promise.resolve(mod);
    window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.sample', lessonId: 'eng.sample.grid' });
  });
  await page.locator('.trail-go').click(); // into the deck: a lesson he is in the middle of
  await page.locator('.screen.lesson .deck-top.teach-card').waitFor();
}

// A version waits (a second window holds it back). The page is loaded again, a lesson opens at once, and the second
// window closes: nothing may ask for the version or reload under the lesson.
async function healthy(ctx) {
  asOnDisk();
  const page = await visit(ctx);
  const other = await ctx.newPage();
  await other.goto(server.base);
  await atHome(other);
  version(1, 'B');
  await update(page);
  await waiting(page);
  let loads = 0;
  page.on('load', () => { loads += 1; });
  await page.reload();
  await page.waitForFunction(() => window.__app);
  await openLesson(page);
  await other.close();
  await page.waitForTimeout(6000);
  check(loads === 1, `${loads} loads: the page was reloaded during the lesson`);
  check(await page.evaluate(() => document.getElementById('app').dataset.screen === 'lesson'), 'the lesson is gone');
  check((await state(page)).waiting, 'the version took over during the lesson');
  await stopWorkers(page); // a version nobody was let in must stay waiting, also when the old worker stops
  await page.waitForTimeout(3000);
  check((await state(page)).waiting && loads === 1, 'stopping the workers let the waiting version in');
  await go(page, 'home');
  await hasCache(page, `vantage-point-v${N + 1}`);
  await noCache(page, `vantage-point-v${N}`);
  await atHome(page);
}

// "Wereld nu": the news files are part of the checked version. An open app that nobody touches looks by itself (here
// every 3 s instead of LOOK_MS), and the withdrawn item is gone from the list, also offline.
async function news(ctx) {
  asOnDisk();
  const { samplePack, sampleIndex } = await import('../tests/fixtures/nowpack-sample.js');
  const { LOOK_MS } = await import('../src/core/swupdate.js');
  const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const dates = (o) => ({ ...o, published: day(-1), expires: day(20) });
  const pack = dates(samplePack());
  pack.items = pack.items.map((i) => ({ ...i, expires: day(20) }));
  const mod = (o) => `export default ${JSON.stringify(o)};\n`;
  const dir = 'src/content/courses/world/now';
  const file = `${dir}/d20261228.js`;
  const release = (n, p) => {
    server.fake('/sw.js', SW.replace(`vantage-point-v${N}`, `vantage-point-v${N + n}`).replace(`'${dir}/index.js',`, `'${dir}/index.js', '${file}',`));
    server.fake(`/${dir}/index.js`, mod(sampleIndex().map(dates)));
    server.fake(`/${file}`, mod(p));
  };
  try {
    release(1, pack);
    await ctx.addInitScript((ms) => { const real = window.setInterval; window.setInterval = (fn, t, ...a) => real(fn, t === ms ? 3000 : t, ...a); }, LOOK_MS);
    const page = await visit(ctx);
    const rows = () => page.locator('.now-row').count();
    const wrong = pack.items[2];
    const seen = () => page.locator('.now-row', { hasText: wrong.title.nl }).count();
    await go(page, 'now');
    await until(async () => await rows() === pack.items.length, 'the list', 15000);
    check(await seen() === 1, 'the item is not in the list to begin with');
    let loads = 0;
    page.on('load', () => { loads += 1; });
    release(2, { ...pack, items: pack.items.filter((i) => i !== wrong), withdrawn: [{ id: wrong.id, on: day(0), what: { nl: 'fout', en: 'wrong' } }] });
    server.hits.length = 0;
    await hasCache(page, `vantage-point-v${N + 2}`);
    await atHome(page);
    same(asked(), ['/shell.json', `/${file}`], 'asked');
    await until(() => loads === 1, 'the one reload', 15000);
    await ctx.setOffline(true);
    await page.reload();
    await atHome(page);
    await go(page, 'now');
    await until(async () => await rows() === pack.items.length - 1, 'the shorter list', 15000);
    check(await seen() === 0, 'the withdrawn item is still there');
    await ctx.setOffline(false);
    // an item that is being read is not taken away under his thumb
    await page.evaluate(({ packId, itemId }) => window.__app.go('now', { packId, itemId }), { packId: pack.id, itemId: pack.items[0].id });
    release(3, pack);
    await waiting(page);
    await page.waitForTimeout(4000);
    check(loads === 2 && await page.locator('.now-card').count() > 0, 'the item he was reading was reloaded away');
    await page.evaluate((packId) => window.__app.go('now', { packId }), pack.id);
    await hasCache(page, `vantage-point-v${N + 3}`);
    await atHome(page);
  } finally { server.unfake(`/${dir}/index.js`); server.unfake(`/${file}`); }
}

const chromium = await playwright.chromium.launch();
{
  const ctx = await newContext(chromium);
  const page = await ctx.newPage();
  await run('[first]', 'first', () => first(ctx, page));
  await run('[update]', 'update', () => updates(page));
  await run('[cut short]', 'cut short', () => cutShort(ctx, page));
  await run('[old copy]', 'old copy', () => oldCopy(page));
  await run('[poisoned store]', 'poisoned store', () => poisoned(ctx, page));
  await ctx.close();
}
{
  const ctx = await newContext(chromium);
  const page = await ctx.newPage();
  await run('[old phone]', 'old phone', () => oldPhone(ctx, page));
  await run('[rollback]', 'rollback', () => rollback(page));
  await ctx.close();
}
for (const [name, section] of [['dead version', dead], ['healthy lesson', healthy], ['news', news]]) {
  const ctx = await newContext(chromium);
  await run(`[${name}]`, name, () => section(ctx));
  await ctx.close();
}
await chromium.close();

let webkit = null;
try { webkit = await playwright.webkit.launch(); } catch (e) { console.log(`webkit: NOT RUN (${e.message.split('\n')[0]})`); }
if (webkit) {
  asOnDisk();
  const ctx = await newContext(webkit);
  const page = await ctx.newPage();
  await run('[webkit first]', 'first', () => first(ctx, page));
  await run('[webkit update]', 'update', () => updates(page));
  await webkit.close();
}

server.stop();
console.log(failures.length ? `swupdate: ${failures.length} failure(s)` : `swupdate: ${sections} sections ok${only ? ' (only some sections)' : ''}`);
if (failures.length) process.exit(1);
