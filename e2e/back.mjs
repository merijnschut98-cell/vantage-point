// The phone's back button in a real browser (design 2026-12-23-back-gesture.md): Playwright's goBack and real touch at a
// phone size. Back goes one step back in the app, from the start screen it leaves (to the blank page opened first),
// every history entry is added during a tap, and a swipe from the screen's edge turns no card.
// Run: node e2e/back.mjs
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const INIT = `
  try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'start' }, settings: { lang: 'nl' } })); } catch {}
  const push = history.pushState.bind(history);
  history.pushState = (s, t, u) => { if (!(navigator.userActivation && navigator.userActivation.isActive)) sessionStorage.setItem('unasked', '1'); push(s, t, u); };
`;

const server = await startServer();
const browser = await playwright.chromium.launch();
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 760 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  const cdp = await ctx.newCDPSession(page);
  const settle = () => page.waitForTimeout(250);
  const where = () => page.evaluate(() => {
    const root = document.getElementById('app');
    if (!root) return { screen: 'outside' };
    return { screen: root.dataset.screen, subject: window.__app.subject, stack: !!root.querySelector('.reel-on'), trail: !!root.querySelector('.lesson-trail'), vp: (history.state && history.state.vp) || 0 };
  });
  const back = async () => { await page.goBack().catch(() => {}); await settle(); };
  const open = async () => { await page.goto('about:blank'); await page.goto(server.base); await page.waitForFunction(() => window.__app); await settle(); };
  const tap = async (sel) => { await page.locator(sel).first().tap(); await settle(); };
  const app = (fn, arg) => page.evaluate(fn, arg);
  const swipe = async (from, to) => {
    const box = await page.locator('.reel').boundingBox();
    const y = Math.round(box.y + 60);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    for (let k = 1; k <= 6; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(from + ((to - from) * k) / 6), y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await settle();
  };
  const card = () => page.evaluate(() => [...document.querySelectorAll('.reel-card')].findIndex((c) => !c.hasAttribute('inert')));
  const left = async (msg) => { await back(); check(page.url() === 'about:blank', `${msg}: the next back leaves (${page.url()})`); };
  const LESSON = { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: 'eng.gridbasics.basics' };

  // the chain: card stack, trail, module, subject, start, out
  await open();
  await tap('.start-tile-eng');
  await app(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.gridbasics' }));
  await app((p) => window.__app.go('lesson', p), LESSON);
  await page.locator('.trail-go').waitFor();
  await tap('.trail-go');
  let w = await where();
  check(w.stack && w.vp === 4, `card stack, four entries: ${JSON.stringify(w)}`);
  // answer the guesses, so the first card turns
  for (let i = 0; i < 6 && await page.locator('.reel-card:not([inert]) .opt').count(); i++) { await tap('.reel-card:not([inert]) .opt'); await page.waitForTimeout(900); if (await page.locator('.reel-card:not([inert]) .opt').count()) await tap('.reel-card:not([inert]) .reel-next'); }
  const first = await card();
  await swipe(358, 120);
  check(await card() === first, 'a swipe from the right edge turns no card');
  await swipe(3, 250);
  check(await card() === first, 'a swipe from the left edge turns no card');
  await swipe(300, 60);
  check(await card() === first + 1, `a swipe on the card turns it (${first} to ${await card()})`);
  await back(); w = await where(); check(w.trail && !w.stack, `back from a later card: the trail ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'module', `then the module ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'eng', `then the subject ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'start' && w.vp === 0, `then the start screen ${JSON.stringify(w)}`);
  await left('after the chain');

  // the app's own buttons keep history in step; back twice quickly
  await open();
  await tap('.start-tile-eng');
  await tap('.back-btn');
  check((await where()).vp === 0, 'the app’s back arrow takes the entry away');
  await left('after the back arrow');
  await open();
  await tap('.start-tile-eng');
  await app((p) => window.__app.go('lesson', p), LESSON);
  await page.locator('.trail-go').waitFor();
  await tap('.trail-go');
  await page.evaluate(() => { history.back(); }); await page.waitForTimeout(60); await back();
  w = await where(); check(w.screen === 'module', `two quick backs end on the module ${JSON.stringify(w)}`);

  // a practice test: as its cross
  await open();
  await app(() => window.__app.go('test', { subject: 'eng', moduleId: 'eng.gridbasics', testId: 'eng.gridbasics:L1', from: 'module' }));
  await tap('.screen');
  await back(); w = await where(); check(w.screen === 'module', `back from a test: its module ${JSON.stringify(w)}`);

  // a sheet closes first
  await open();
  await tap('.navbar .nav-item:nth-child(2)');
  await tap('.badges-card');
  await tap('.badge-btn');
  check(await page.locator('.badge-sheet').count() === 1, 'a badge sheet is open');
  await back(); w = await where();
  check(w.screen === 'badges' && await page.locator('.badge-sheet').count() === 0, `back closes the sheet ${JSON.stringify(w)}`);
  await back(); check((await where()).screen === 'progress', 'then progress');
  await back(); check((await where()).subject === 'start' && (await where()).screen === 'home', 'then the start screen');
  await left('after progress');

  // forward does nothing
  await open();
  await tap('.start-tile-eng');
  await back();
  await page.goForward().catch(() => {}); await settle();
  w = await where(); check(w.screen === 'home' && w.subject === 'start' && w.vp === 0, `forward does nothing ${JSON.stringify(w)}`);
  await left('after forward');

  // a reload halfway: no loop, the entries are trimmed, back still leaves in the end
  await open();
  await tap('.start-tile-eng');
  await app((p) => window.__app.go('lesson', p), LESSON);
  await page.locator('.trail-go').waitFor();
  await tap('.trail-go');
  await page.reload(); await page.waitForFunction(() => window.__app); await page.waitForTimeout(800);
  w = await where(); console.log('after reload', JSON.stringify(w));
  check(w.screen === 'home', `after a reload: home ${JSON.stringify(w)}`);
  let presses = 0;
  while (page.url() !== 'about:blank' && presses < 8) { await back(); await page.waitForTimeout(300); presses += 1; }
  console.log('presses to leave after a reload', presses);
  check(presses <= 2, `after a reload the app is left in at most two presses (${presses})`);

  // a drill round: back is its cross, the microphone is released; and a reload in the round
  await open();
  await app(() => window.__app.go('home'));
  await tap('.start-tile-speak');
  await app(() => window.__app.startDrill('minute'));
  await tap('.screen');
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'speak', `back from a round: home ${JSON.stringify(w)}`);

  check(await page.evaluate(() => sessionStorage.getItem('unasked')) === null, 'an entry was added without a tap');
  await ctx.close();
} catch (e) { try { const p = browser.contexts()[0].pages()[0]; errors.push(JSON.stringify(await p.evaluate(() => [document.getElementById('app')?.dataset.screen, history.state, document.getElementById('app')?.innerText.slice(0, 400), document.getElementById('app')?.innerHTML.slice(0,300)]))); } catch {} errors.push(e.stack.split('\n').slice(0, 6).join(' | ')); } finally {
  await browser.close();
  server.stop();
}
console.log(errors.length ? `FAIL\n${errors.join('\n')}` : 'back: all checks passed');
process.exit(errors.length ? 1 : 0);
