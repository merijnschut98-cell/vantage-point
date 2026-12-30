// The cheat sheet in a real browser (design 2026-12-24-cheat-sheet-design.md, step 4): both sheets at two phone sizes,
// light and dark, both languages; nothing wider than the screen; the core and the fronts fit without scrolling at
// normal text; a tap turns, a swipe pages and never turns; back ends on the module page; it opens without a network;
// no content policy message; no way to it from a practice test, and a test left for it starts anew. A model card named
// on a back opens over the sheet, turns, and back returns to the same card.
// Run: node e2e/sheet.mjs: the short run of the deploy gate. Its layout checks take two phones and two fixed sheets, so a
// new sheet does not make them longer; the gestures, the practice test and the run without a network are the full ones.
//      FULL=1 node e2e/sheet.mjs: every size, theme and language on every sheet (over 8 minutes);
//      FULL=1 SHOTS=<dir> also writes pictures.
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { MODULES } from '../src/content/courses/index.js';
import { SHEETS } from '../src/content/courses/sheetlist.js';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const FULL = !!process.env.FULL;
const SHOTS = (FULL && process.env.SHOTS) || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const CSP = /content[- ]security[- ]policy/i;
const metaOf = (id) => MODULES.find((m) => m.id === id);
// Every lesson of both modules finished, or only the first topic of each up to Werkkennis.
const lessonsFor = (some) => {
  const out = {};
  for (const id of SHEETS) {
    const m = metaOf(id);
    const ids = some ? m.topics[0].levels.slice(0, 2) : m.topics.flatMap((t) => t.levels.slice(0, 2));
    (out[m.subject] ||= {});
    for (const x of ids) out[m.subject][x] = { passed: 5 };
  }
  return out;
};

const server = await startServer();
const browser = await playwright.chromium.launch();
const failures = [];
const check = (ok, msg) => { if (!ok) { failures.push(msg); console.log('FAIL', msg.slice(0, 300)); } };

async function open({ width, height, scheme, lang, some = false, sw = 'block', motion = 'no-preference' }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, colorScheme: scheme, reducedMotion: motion, serviceWorkers: sw });
  const state = { onboarded: true, ui: { subject: 'eng', swipeSeen: true }, settings: { lang }, courses: {} };
  await ctx.addInitScript(([s, lessons]) => {
    try {
      if (localStorage.getItem('spraakwater:v1')) return;
      for (const [subject, l] of Object.entries(lessons)) s.courses[subject] = { lessons: l };
      localStorage.setItem('spraakwater:v1', JSON.stringify(s));
    } catch { /* a sandboxed frame */ }
  }, [state, lessonsFor(some)]);
  const page = await ctx.newPage();
  const seen = [];
  page.on('console', (m) => { if (CSP.test(m.text())) seen.push(m.text()); });
  page.on('pageerror', (e) => seen.push(e.message));
  await page.goto('about:blank');
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  return { ctx, page, seen };
}

const wait = (page, ms = 450) => page.waitForTimeout(ms);
const toModule = async (page, id) => {
  await page.evaluate(([s, m]) => window.__app.go('module', { subject: s, moduleId: m }), [metaOf(id).subject, id]);
  await page.locator('.sheet-door').waitFor();
};
const toSheet = async (page) => {
  await page.locator('.sheet-door').tap();
  await page.locator('.sheet-card.deck-top').waitFor();
  await wait(page);
};
const where = (page) => page.evaluate(() => ({ screen: document.getElementById('app') && document.getElementById('app').dataset.screen, count: document.querySelector('.sheet-count-see')?.textContent, side: document.querySelector('.sheet-card.deck-top .sheet-back') ? 'back' : 'front' }));
// The card on top: does it scroll, and does anything stick out of the screen?
const fit = (page) => page.evaluate(() => {
  const card = document.querySelector('.sheet-card.deck-top');
  const wide = [...document.querySelectorAll('.sheet-head *, .sheet-card.deck-top *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && (r.right > innerWidth + 0.5 || r.left < -0.5); }).map((e) => e.className);
  const small = [...card.querySelectorAll('button'), ...document.querySelectorAll('.sheet-close')].map((e) => [e.className, e.getBoundingClientRect()]).filter(([, r]) => r.width && (r.width < 43.5 || r.height < 43.5)).map(([c]) => c);
  return { over: card.scrollHeight - card.clientHeight, inner: card.scrollWidth - card.clientWidth, page: document.documentElement.scrollWidth - innerWidth, down: document.documentElement.scrollHeight - innerHeight, wide, small };
});
const scale = (page, k) => page.evaluate((x) => { for (const [n, v] of [['xs', 12], ['sm', 14], ['base', 16], ['md', 18], ['lg', 22]]) document.documentElement.style.setProperty(`--text-${n}`, `${v * x}px`); }, k);
const next = async (page) => { await page.locator('.sheet-card.deck-top .reel-next').tap(); await wait(page, 900); };
const tapCard = async (page) => { await page.locator('.sheet-card.deck-top .sheet-h').tap(); await wait(page, 1000); };
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` }); };
// The model card a back names: opened, is it wider than the screen, is its cross big enough?
const openModel = async (page) => {
  await page.locator('.sheet-card.deck-top .sheet-model').tap();
  await page.locator('.sheet-model-box .mc-svg').waitFor();
  await wait(page);
};
const modelFit = (page) => page.evaluate(() => {
  const box = document.querySelector('.sheet-model-box');
  const small = [...box.querySelectorAll('button')].map((e) => [e.className, e.getBoundingClientRect()]).filter(([, r]) => r.width < 43.5 || r.height < 43.5).map(([c]) => c);
  return { inner: box.scrollWidth - box.clientWidth, page: document.documentElement.scrollWidth - innerWidth, small };
});
const modelOpen = (page) => page.locator('.sheet-model-box').count();

// The layout checks: [width, height, text scale, theme, language].
const LAYOUTS = FULL
  ? [[412, 915, 1], [360, 740, 1], [360, 740, 1.3], [360, 740, 2]].flatMap((size) => ['light', 'dark'].flatMap((scheme) => ['nl', 'en'].map((lang) => [...size, scheme, lang])))
  : [[360, 740, 1, 'dark', 'nl'], [412, 915, 1, 'light', 'en']];
const LAID_OUT = FULL ? SHEETS : ['eng.flow', 'pm.intake'];

try {
  for (const [width, height, k, scheme, lang] of LAYOUTS) {
    const { ctx, page, seen } = await open({ width, height, scheme, lang });
    await scale(page, k);
    const pictures = (width === 412 && scheme === 'light' && lang === 'nl') || (width === 360 && k === 1 && scheme === 'dark' && lang === 'nl');
    for (const id of LAID_OUT) {
      const tag = `${id} ${width} ${k} ${scheme} ${lang}`;
      const name = `${id}-${width}-${scheme}`;
      await toModule(page, id);
      if (pictures) await shot(page, `${name}-module`);
      await toSheet(page);
      check(await page.evaluate(() => document.activeElement === document.querySelector('.sheet-names')), `${tag}: the focus is on the name of the screen`);
      const n = 1 + metaOf(id).topics.length;
      for (let i = 0; i < n; i += 1) {
        const sides = i ? ['front', 'back'] : ['front'];
        for (const side of sides) {
          if (side === 'back') { await tapCard(page); check((await where(page)).side === 'back', `${tag} card ${i + 1}: a tap turns`); }
          const f = await fit(page);
          check(f.inner <= 0 && f.page <= 0 && !f.wide.length, `${tag} card ${i + 1} ${side}: wider than the screen ${JSON.stringify(f)}`);
          check(f.down <= 0, `${tag} card ${i + 1} ${side}: the page itself scrolls ${f.down}`);
          check(!f.small.length, `${tag} card ${i + 1} ${side}: tap area under 44 px ${f.small}`);
          if (k === 1 && side === 'front') check(f.over <= 1, `${tag} card ${i + 1}: scrolls by ${f.over}`);
          if (pictures) await shot(page, `${name}-${i + 1}-${side}`);
          if (side === 'back' && await page.locator('.sheet-card.deck-top .sheet-model').count()) {
            await openModel(page);
            const m = await modelFit(page);
            check(m.inner <= 0 && m.page <= 0 && !m.small.length, `${tag} card ${i + 1} model: ${JSON.stringify(m)}`);
            if (pictures) await shot(page, `${name}-${i + 1}-model`);
            await page.locator('.sheet-model-box .mc-turn').tap(); await wait(page, 900);
            const b = await modelFit(page);
            check(b.inner <= 0 && b.page <= 0 && !b.small.length, `${tag} card ${i + 1} model back: ${JSON.stringify(b)}`);
            if (pictures) await shot(page, `${name}-${i + 1}-model-back`);
            await page.locator('.sheet-model-close').tap(); await wait(page);
            check(!await modelOpen(page) && (await where(page)).side === 'back', `${tag} card ${i + 1}: the cross of the model returns to the card`);
          }
          if (side === 'back') { await tapCard(page); check((await where(page)).side === 'front', `${tag} card ${i + 1}: a tap turns it back`); }
        }
        if (i < n - 1) await next(page);
      }
    }
    check(!seen.length, `${width} ${k} ${scheme} ${lang}: ${JSON.stringify(seen.slice(0, 3))}`);
    await ctx.close();
  }

  // a topic that is not open yet, gestures, the back button, the keys
  for (const motion of ['no-preference', 'reduce']) {
    const { ctx, page, seen } = await open({ width: 360, height: 740, scheme: 'light', lang: 'nl', some: true, motion });
    const tag = `gestures (${motion})`;
    const cdp = await ctx.newCDPSession(page);
    const swipe = async (from, to) => {
      const y = 420;
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
      // at a finger's pace: a swipe without time flings, and Chromium then spends the next tap on stopping it
      for (let i = 1; i <= 6; i++) { await wait(page, 30); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(from + ((to - from) * i) / 6), y }] }); }
      await wait(page, 120);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await wait(page, 900);
    };
    await page.locator('.start-tile-eng').tap().catch(() => {});
    await toModule(page, 'eng.flow');
    await toSheet(page);
    await shot(page, motion === 'reduce' ? 'closed-still-core' : 'closed-core');
    await swipe(300, 60);
    let w = await where(page); check(w.count === '2 / 5' && w.side === 'front', `${tag}: a swipe goes on and does not turn ${JSON.stringify(w)}`);
    await swipe(300, 60);
    w = await where(page); check(w.count === '3 / 5', `${tag}: ${JSON.stringify(w)}`);
    check(await page.locator('.sheet-card.deck-top .sheet-turn').count() === 0, `${tag}: a closed topic has no turn sign`);
    await shot(page, motion === 'reduce' ? 'closed-still-topic' : 'closed-topic');
    await tapCard(page); check((await where(page)).side === 'front', `${tag}: a closed topic does not turn`);
    await swipe(60, 300);
    w = await where(page); check(w.count === '2 / 5' && w.side === 'front', `${tag}: a swipe back ${JSON.stringify(w)}`);
    await tapCard(page); check((await where(page)).side === 'back', `${tag}: tap turns the open topic`);
    check(await page.evaluate(() => document.activeElement.classList.contains('sheet-h')), `${tag}: the focus is on the card's name after a turn`);
    await openModel(page);
    await shot(page, motion === 'reduce' ? 'model-still' : 'model');
    await page.locator('.sheet-model-box .mc-pic').tap(); await wait(page, 900);
    check(await page.locator('.sheet-model-box .mc-back').count() === 1, `${tag}: a tap turns the model card`);
    await page.keyboard.press('ArrowRight'); await wait(page, 600);
    check((await where(page)).count === '2 / 5', `${tag}: an arrow key does not page behind the model card`);
    await swipe(300, 60);
    check((await where(page)).count === '2 / 5' && await modelOpen(page) === 1, `${tag}: a swipe does not page behind the model card`);
    await page.goBack(); await wait(page, 600);
    w = await where(page); check(!await modelOpen(page) && w.screen === 'sheet' && w.count === '2 / 5' && w.side === 'back', `${tag}: back from the model card returns to the same card ${JSON.stringify(w)}`);
    await openModel(page);
    await page.keyboard.press('Escape'); await wait(page);
    check(!await modelOpen(page) && (await where(page)).screen === 'sheet', `${tag}: Escape closes the model card only`);
    await page.keyboard.press('ArrowRight'); await wait(page, 900);
    check((await where(page)).count === '3 / 5', `${tag}: the arrow key pages`);
    await page.goBack(); await wait(page, 600);
    w = await where(page); check(w.screen === 'module', `${tag}: back from a turned stack ends on the module page ${JSON.stringify(w)}`);
    await toSheet(page);
    await page.keyboard.press('Escape'); await wait(page);
    check((await where(page)).screen === 'module', `${tag}: Escape`);
    await toSheet(page);
    await page.locator('.sheet-close').tap(); await wait(page);
    check((await where(page)).screen === 'module', `${tag}: the cross`);
    await toSheet(page);
    await page.locator('.sheet-card.deck-top .sheet-line').nth(1).tap(); await wait(page, 900);
    check((await where(page)).count === '3 / 5', `${tag}: a rule of the core goes to its card`);
    await page.locator('.sheet-tolesson:visible').first().tap(); await wait(page, 900);
    check((await where(page)).screen === 'lesson', `${tag}: the link to the lesson`);
    check(!seen.length, `${tag}: ${JSON.stringify(seen.slice(0, 3))}`);
    await ctx.close();
  }

  // never from a practice test; a test left for the sheet starts anew
  {
    const { ctx, page, seen } = await open({ width: 360, height: 740, scheme: 'light', lang: 'nl' });
    const test = async () => { await page.evaluate(() => window.__app.go('test', { subject: 'eng', moduleId: 'eng.flow', testId: 'eng.flow/level/1' })); await page.locator('.test-intro .reel-next:visible').waitFor(); };
    await test();
    const doors = () => page.evaluate(() => document.querySelectorAll('.sheet-door').length + [...document.querySelectorAll('button, a')].filter((b) => /spiekkaart/i.test(b.textContent)).length);
    check(await doors() === 0, 'no sheet on the test intro');
    await page.locator('.test-intro .reel-next').tap();
    await page.locator('.deck-top .quiz-q').waitFor();
    check(await doors() === 0, 'no sheet on a test question');
    await page.evaluate(() => window.__app.go('sheet', { subject: 'eng', moduleId: 'eng.flow' }));
    await page.locator('.sheet-card.deck-top').waitFor();
    await test();
    await wait(page);
    check(await page.evaluate(() => !!document.querySelector('.deck-top.test-intro')), 'a test left for the sheet starts at its intro again');
    check(!seen.length, `test: ${JSON.stringify(seen.slice(0, 3))}`);
    await ctx.close();
  }

  // without a network, never opened before: the service worker has it all
  {
    const { ctx, page, seen } = await open({ width: 360, height: 740, scheme: 'dark', lang: 'nl', sw: 'allow' });
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 180000 });
    await ctx.setOffline(true);
    await page.reload();
    await page.waitForFunction(() => window.__app);
    for (const id of SHEETS) {
      await toModule(page, id);
      await toSheet(page);
      check((await where(page)).count === '1 / 5', `offline: ${id} opens`);
      await next(page);
      await tapCard(page);
      if (await page.locator('.sheet-card.deck-top .sheet-model').count()) { // the first topic of both sheets has one
        await openModel(page);
        await page.locator('.sheet-model-close').tap(); await wait(page);
      } else check(false, `offline: ${id} names its model card`);
    }
    check(!seen.length, `offline: ${JSON.stringify(seen.slice(0, 3))}`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.stop();
}
console.log(failures.length ? `\n${failures.length} failures` : 'sheet: all ok');
process.exit(failures.length ? 1 : 0);
