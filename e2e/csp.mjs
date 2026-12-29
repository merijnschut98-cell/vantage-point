// The Content Security Policy in a real browser (security plan, Task 9, F2b). Films and figures run as srcdoc
// frames, which inherit the page's policy. Sections: control (the policy is on and a block is seen), frames (every
// film says hello, every figure asks for its height), app (a film and a figure in the lesson screen, styles),
// origins (the three named services, blob and data), skew (a page out of step with the hash list is never shown),
// sdks (the vendored clients), offline (with the service worker), and again in WebKit where it launches.
// No console message about the policy may appear outside `control`. External origins are answered here, so nothing
// leaves the machine.
// Run: node e2e/csp.mjs (CSP_ONLY=<regex> runs the matching sections only)
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { framePages } from '../scripts/csp.mjs';
import { SUPABASE_URL, SUPABASE_KEY } from '../src/core/cloud.js';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const R2 = JSON.parse(fs.readFileSync(new URL('../src/content/courses/films/manifest.json', import.meta.url), 'utf8')).base;
const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const PAGES = framePages().map((f) => path.relative(ROOT, f).replaceAll('\\', '/'));
const FILMS = PAGES.filter((p) => p.includes('/films/'));
const FIGURES = PAGES.filter((p) => p.includes('/figures/'));
const SKIP_WELCOME = `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' } })); } catch {}`;
const CSP = /content[- ]security[- ]policy/i;
// Playwright's own `serviceWorkers: 'block'` script reads navigator.serviceWorker in every frame, which throws in a
// sandboxed one. No page of the app names serviceWorker in a frame.
// Chromium and WebKit word it differently.
const BLOCKER = /^(Failed to read the 'serviceWorker' property from 'Navigator'.*sandboxed|Service Worker is disabled because the context is sandboxed)/;
const EXTRA = '<script>window.__extra = 1</script>';
const SKEW_FILM = 'eng.gridbasics.load';
const SKEW_FIGURE = 'eng.gridbasics.levels';

const server = await startServer();
const failures = [];
// a policy message carries the whole hash list: cut it short
const check = (ok, msg) => { if (!ok) { failures.push(msg); console.log('FAIL', msg.slice(0, 300)); } };
const only = process.env.CSP_ONLY ? new RegExp(process.env.CSP_ONLY) : null;

// Every request to another origin is answered here.
async function stubExternal(ctx) {
  await ctx.route((url) => url.hostname !== 'localhost', async (route) => {
    const url = new URL(route.request().url());
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (url.hostname === 'esm.sh') return route.fulfill({ status: 200, headers, contentType: 'text/javascript', body: 'window.__cdn = 1;' });
    if (url.pathname.endsWith('.mp4')) return route.fulfill({ status: url.search.includes('ok') ? 200 : 404, headers, contentType: 'video/mp4', body: '' });
    return route.fulfill({ status: 200, headers, contentType: 'application/json', body: '{}' });
  });
}

// A page on the app with everything it says about the policy, from every frame.
async function open(browser, { width = 360, serviceWorkers = 'block', routes = null } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 740 }, serviceWorkers });
  await ctx.addInitScript(SKIP_WELCOME);
  await stubExternal(ctx);
  if (routes) await routes(ctx);
  const page = await ctx.newPage();
  const seen = { csp: [], errors: [] };
  page.on('console', (m) => { if (CSP.test(m.text())) seen.csp.push(m.text()); });
  page.on('pageerror', (e) => { if (serviceWorkers !== 'block' || !BLOCKER.test(e.message)) (CSP.test(e.message) ? seen.csp : seen.errors).push(e.message); });
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  return { ctx, page, seen };
}

const quiet = (tag, seen) => {
  check(seen.csp.length === 0, `${tag} policy messages: ${JSON.stringify(seen.csp.slice(0, 3))}`);
  check(seen.errors.length === 0, `${tag} page errors: ${JSON.stringify(seen.errors.slice(0, 3))}`);
};

async function control(browser, tag) {
  const { ctx, page, seen } = await open(browser);
  const ran = await page.evaluate(() => new Promise((resolve) => {
    let got = false;
    addEventListener('message', (e) => { if (e.data === 'ran') got = true; });
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts');
    f.srcdoc = '<!doctype html><script>parent.postMessage("ran", "*")</script>';
    f.addEventListener('load', () => setTimeout(() => resolve(got), 500));
    document.body.append(f);
  }));
  check(ran === false, `${tag} an unlisted inline script ran in a frame`);
  check(seen.csp.length >= 1, `${tag} no policy message from inside a sandboxed frame`);
  const before = seen.csp.length;
  // From a timer: what an evaluate call runs directly is exempt from the policy's eval rule.
  const r = await page.evaluate(() => new Promise((resolve) => setTimeout(async () => {
    const out = {};
    out.imported = await import('https://esm.sh/x.js').then(() => true, () => false);
    out.cdn = window.__cdn;
    const div = document.createElement('div');
    div.innerHTML = '<img src="/nope.png" onerror="window.__pwned = 1">';
    document.body.append(div);
    await new Promise((done) => setTimeout(done, 500));
    out.pwned = window.__pwned;
    out.fetched = await fetch('https://example.com/').then(() => true, () => false);
    try { new Function('return 1')(); out.evalled = true; } catch { out.evalled = false; }
    resolve(out);
  }, 0)));
  check(!r.imported && r.cdn === undefined, `${tag} a script from another origin ran`);
  check(r.pwned === undefined, `${tag} an onerror attribute ran`);
  check(!r.fetched, `${tag} fetch to an unnamed origin resolved`);
  check(!r.evalled, `${tag} new Function ran`);
  check(seen.csp.length > before, `${tag} no policy message from the top page`);
  await ctx.close();
}

async function frames(browser, tag, pages) {
  const { ctx, page, seen } = await open(browser, { width: 320 });
  let silent = 0;
  for (const file of pages) {
    const film = file.includes('/films/');
    const before = seen.csp.length;
    const said = await page.evaluate(async ([url, want]) => {
      const html = await (await fetch(url)).text();
      const f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts');
      f.name = '?theme=light&lang=nl';
      f.style.cssText = 'width:320px;height:420px;border:0';
      let got = false;
      const listen = (e) => { if (e.source === f.contentWindow && e.data && e.data.type === want.type && e.data.op === want.op) got = true; };
      addEventListener('message', listen);
      const loaded = new Promise((done) => f.addEventListener('load', done, { once: true }));
      f.srcdoc = html;
      document.body.prepend(f);
      await loaded;
      await new Promise((done) => setTimeout(done, 300));
      for (let i = 0; i < 30 && !got; i++) await new Promise((done) => setTimeout(done, 100));
      removeEventListener('message', listen);
      f.remove();
      return got;
    }, [`/${file}`, film ? { type: 'vp-film', op: 'hello' } : { type: 'vp-figure', op: 'size' }]);
    if (!said) silent += 1;
    check(said, `${tag} ${file}: ${film ? 'no hello' : 'no size message'}`);
    check(seen.csp.length === before, `${tag} ${file}: ${seen.csp[before]}`);
  }
  console.log(`${tag} ${pages.length} pages, ${silent} silent, ${seen.csp.length} policy messages`);
  check(seen.errors.length === 0, `${tag} page errors: ${JSON.stringify(seen.errors.slice(0, 3))}`);
  await ctx.close();
}

// The lesson screen with the sample lesson (as e2e/micro.mjs opens it), its first part given a film or a figure.
// One lesson cannot show both at once: a film replaces the reading card a figure sits under.
async function openLesson(page, { film = null, figure = null }) {
  await page.evaluate(async ([film, figure]) => {
    const { sampleModule } = await import('/tests/fixtures/micro-sample.js');
    const { normaliseModule } = await import('/src/content/courses/index.js');
    const mod = normaliseModule(sampleModule('nl', (l) => {
      l.pre = [];
      if (film) l.film = film;
      if (figure) l.figure = figure;
      l.parts = [{ ...l.parts[0], film: !!film }];
    }));
    window.__app.openModuleTerms = () => Promise.resolve(mod);
    window.__app.openModule = () => Promise.resolve(mod);
    window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.sample', lessonId: 'eng.sample.grid' });
  }, [film, figure]);
  await page.locator('.trail-go').click();
  await page.locator(film ? '.film-step' : '.teach-card').waitFor();
}

async function app(browser, tag) {
  const { ctx, page, seen } = await open(browser);
  await openLesson(page, { film: SKEW_FILM });
  // the video is answered 404 here, so the HTML film takes over in its frame
  await page.locator('.film-step[data-mode="frame"] iframe.film-frame').waitFor({ timeout: 10000 }).catch(() => {});
  check(await page.locator('iframe.film-frame').isVisible().catch(() => false), `${tag} the film frame is not visible`);
  await openLesson(page, { figure: SKEW_FIGURE });
  await page.locator('.figure-wrap:not(.is-loading) iframe.figure-frame').waitFor({ timeout: 10000 }).catch(() => {});
  check(await page.locator('iframe.figure-frame').isVisible().catch(() => false), `${tag} the figure frame is not visible`);
  const widths = await page.evaluate(async () => {
    const { h } = await import('/src/ui/dom.js');
    const a = h('div', { style: { width: '10px' } });
    const b = h('div', { style: 'width: 11px' });
    document.body.append(a, b);
    return [getComputedStyle(a).width, getComputedStyle(b).width];
  });
  check(widths[0] === '10px' && widths[1] === '11px', `${tag} styles: ${JSON.stringify(widths)}`);
  quiet(tag, seen);
  await ctx.close();
}

async function origins(browser, tag) {
  const { ctx, page, seen } = await open(browser);
  const r = await page.evaluate(([supabase, r2]) => new Promise((resolve) => setTimeout(async () => {
    const ok = (p) => p.then(() => true, () => false);
    const out = {
      supabase: await ok(fetch(`${supabase}/rest/v1/`)),
      claude: await ok(fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })),
      r2: await ok(fetch(`${r2}/a.b/nl.mp4?ok`)),
    };
    const video = document.createElement('video');
    video.src = `${r2}/a.b/nl.mp4?ok`;
    const audio = document.createElement('audio');
    audio.src = URL.createObjectURL(new Blob([new Uint8Array(44)], { type: 'audio/wav' }));
    const img = document.createElement('img');
    img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
    document.body.append(video, audio, img);
    setTimeout(() => resolve(out), 700);
  }, 0)), [SUPABASE_URL, R2]);
  check(r.supabase && r.claude && r.r2, `${tag} a named service is blocked: ${JSON.stringify(r)}`);
  quiet(tag, seen);
  await ctx.close();
}

async function goesOn(page, tag) {
  await page.locator('.screen.lesson .deck-top .reel-next').click();
  const question = page.locator('.screen.lesson .deck-top .fc-front .quiz-q');
  await question.waitFor({ timeout: 5000 }).catch(() => {});
  check(await question.count() === 1, `${tag}: the lesson did not go on`);
}

async function skew(browser, tag) {
  const asked = { film: 0, figure: 0 };
  const stale = (kind, file) => async (ctx) => {
    const body = fs.readFileSync(path.join(ROOT, file), 'utf8').replace('</body>', `${EXTRA}</body>`);
    check(body.includes(EXTRA), `${tag} ${file} got no extra script`);
    await ctx.route((url) => url.hostname === 'localhost' && url.pathname === `/${file}`, (route) => {
      if (route.request().method() === 'GET') asked[kind] += 1;
      return route.fulfill({ status: 200, contentType: 'text/html', body });
    });
  };
  const { ctx, page, seen } = await open(browser, {
    routes: async (c) => {
      await stale('film', `src/content/courses/films/${SKEW_FILM}.html`)(c);
      await stale('figure', `src/content/courses/figures/${SKEW_FIGURE}.html`)(c);
    },
  });
  await openLesson(page, { film: SKEW_FILM });
  await page.locator('.film-step[data-mode="text"]').waitFor({ timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(2500);
  check(await page.locator('.film-step[data-mode="text"]').count() === 1, `${tag} the film did not fall back to the text`);
  check(await page.locator('.film-step .film-stage').innerText().then((s) => s.trim().length > 10).catch(() => false), `${tag} the fallback is empty`);
  check(await page.locator('iframe.film-frame').count() === 0, `${tag} a stale film is in a frame`);
  check(asked.film === 2, `${tag} the film was fetched ${asked.film} times, not 2`);
  await goesOn(page, `${tag} after the film`);
  await openLesson(page, { figure: SKEW_FIGURE });
  await page.waitForTimeout(3000);
  check(await page.locator('.figure-wrap').count() === 0, `${tag} the figure's wrapper is still there`);
  check(await page.locator('iframe').count() === 0, `${tag} a stale page is in a frame`);
  check(asked.figure === 2, `${tag} the figure was fetched ${asked.figure} times, not 2`);
  await goesOn(page, `${tag} after the figure`);
  quiet(tag, seen);
  await ctx.close();
}

const sdkCheck = async ([url, key]) => {
  const { createClient } = await import('/src/vendor/supabase.js');
  createClient(url, key);
  const Anthropic = (await import('/src/vendor/anthropic.js')).default;
  new Anthropic({ apiKey: 'sk-ant-test', dangerouslyAllowBrowser: true });
  return true;
};

async function sdks(browser, tag) {
  const { ctx, page, seen } = await open(browser);
  check(await page.evaluate(sdkCheck, [SUPABASE_URL, SUPABASE_KEY]).catch((e) => { console.log(e.message); return false; }), `${tag} a vendored SDK does not load`);
  quiet(tag, seen);
  await ctx.close();
}

async function offline(browser, tag) {
  const { ctx, page, seen } = await open(browser, { serviceWorkers: 'allow' });
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 90000 });
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => window.__app, null, { timeout: 15000 });
  check(await page.evaluate(() => navigator.onLine === false), `${tag} not offline`);
  await page.evaluate(async () => {
    window.__hello = false;
    addEventListener('message', (e) => { if (e.data && e.data.type === 'vp-film' && e.data.op === 'hello') window.__hello = true; });
    const { filmButton } = await import('/src/ui/film.js');
    document.body.append(filmButton(window.__app, 'eng.field.making', null));
  });
  // the appended button sits under the app's own fixed bars: click the element itself
  await page.locator('.film-btn').last().waitFor();
  await page.locator('.film-btn').last().evaluate((b) => b.click());
  await page.waitForFunction(() => window.__hello, null, { timeout: 10000 }).catch(() => {});
  check(await page.evaluate(() => window.__hello), `${tag} no film says hello offline`);
  check(await page.evaluate(sdkCheck, [SUPABASE_URL, SUPABASE_KEY]).catch((e) => { console.log(e.message); return false; }), `${tag} a vendored SDK does not load offline`);
  quiet(tag, seen);
  await ctx.close();
}

const chromiumSections = {
  control, frames: (b, tag) => frames(b, tag, PAGES), app, origins, skew, sdks, offline,
};
const webkitSections = {
  control, frames: (b, tag) => frames(b, tag, [...FILMS.filter((_, i) => i % 10 === 0), ...FIGURES]), skew, app,
};

async function run(engine, browser, sections) {
  const at = failures.length;
  for (const [name, section] of Object.entries(sections)) {
    const tag = `[${engine} ${name}]`;
    if (only && !only.test(name)) continue;
    const start = failures.length;
    try { await section(browser, tag); } catch (e) { check(false, `${tag} ${e.message.split('\n')[0]}`); }
    console.log(failures.length === start ? 'ok  ' : 'FAIL', tag);
  }
  return failures.length === at;
}

const chromium = await playwright.chromium.launch();
const results = [`chromium ${await run('chromium', chromium, chromiumSections) ? 'ok' : 'FAILED'}`];
await chromium.close();

let webkit = null;
try { webkit = await playwright.webkit.launch(); } catch (e) { console.log(`webkit: NOT RUN (${e.message.split('\n')[0]})`); }
if (webkit) {
  results.push(`webkit ${await run('webkit', webkit, webkitSections) ? 'ok' : 'FAILED'}`);
  await webkit.close();
} else results.push('webkit NOT RUN');

server.stop();
console.log(`csp: ${results.join(', ')}${only ? ' (only some sections)' : ''}`);
if (failures.length) process.exit(1);
