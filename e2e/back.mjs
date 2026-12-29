// The phone's back button in a real browser (design 2026-12-23-back-gesture.md): Playwright's goBack and real touch at a
// phone size. Back goes one step back in the app, from the start screen it leaves (to the blank page opened first),
// every history entry is added during a tap, and one touch never turns a card and goes back at once.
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
  const open = async () => { await page.goto('about:blank'); await page.goto(server.base); await page.waitForFunction(() => window.__app); await settle(); await page.evaluate(() => { if (window.__app.subject !== 'start') window.__app.setSubject('start'); }); await settle(); };
  const tap = async (sel) => { await page.locator(sel).first().tap(); await settle(); };
  const app = (fn, arg) => page.evaluate(fn, arg);
  // taken: the phone takes the touch over for its own back gesture, and the page gets a touchcancel
  const swipe = async (from, to, taken = false) => {
    const box = await page.locator('.reel').boundingBox();
    const y = Math.round(box.y + 60);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    for (let k = 1; k <= (taken ? 2 : 6); k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(from + ((to - from) * k) / 6), y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: taken ? 'touchCancel' : 'touchEnd', touchPoints: [] });
    await settle();
  };
  const card = () => page.evaluate(() => [...document.querySelectorAll('.reel-card')].findIndex((c) => !c.hasAttribute('inert')));
  const left = async (msg) => { await back(); check(page.url() === 'about:blank', `${msg}: the next back leaves (${page.url()})`); };
  const LESSON = { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: 'eng.gridbasics.basics' };

  // the chain: card stack, trail, module, subject, start, out
  await open();
  await tap('.start-tile-eng');
  await app(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.gridbasics' }));
  await app((p) => window.__app.go('lesson', p), { ...LESSON, from: 'module' });
  await page.locator('.trail-go').waitFor();
  await tap('.trail-go');
  let w = await where();
  check(w.stack && w.vp === 4, `card stack, four entries: ${JSON.stringify(w)}`);
  // answer the guesses, so the first card turns
  for (let i = 0; i < 6 && await page.locator('.reel-card:not([inert]) .opt').count(); i++) { await tap('.reel-card:not([inert]) .opt'); await page.waitForTimeout(900); if (await page.locator('.reel-card:not([inert]) .opt').count()) await tap('.reel-card:not([inert]) .reel-next'); }
  const first = await card();
  await swipe(358, 120, true);
  check(await card() === first, 'a swipe the phone takes for back turns no card');
  await swipe(357, 120);
  check(await card() === first + 1, `a thumb that starts at the very side turns the card (${first} to ${await card()})`);
  await swipe(3, 250);
  check(await card() === first, `and back again (${await card()})`);
  await back(); w = await where(); check(w.trail && !w.stack, `back from a later card: the trail ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'module', `then the module ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'eng', `then the subject ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'start' && w.vp === 0, `then the start screen ${JSON.stringify(w)}`);
  await left('after the chain');

  // back from a lesson lands on the module page where he left it: the same chapter open, at the same height
  await open();
  await tap('.start-tile-eng');
  await app(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.gridbasics' }));
  await tap('.topic-row:nth-child(3) .ch-head');
  await page.waitForTimeout(500);
  await app(() => window.scrollTo(0, 320));
  const spot = () => app(() => ({ open: [...document.querySelectorAll('.topic-row')].findIndex((c) => c.classList.contains('is-open')), top: Math.round(document.querySelectorAll('.topic-row')[2].getBoundingClientRect().top), y: window.scrollY }));
  const spotLeft = await spot();
  await tap('.topic-row:nth-child(3) .ls-row');
  await page.locator('.trail-go').waitFor();
  await back();
  const spotBack = await spot();
  check(spotLeft.y > 0 && spotLeft.open === 2 && spotBack.open === 2 && Math.abs(spotBack.top - spotLeft.top) <= 2, `back from a lesson: ${JSON.stringify(spotLeft)} became ${JSON.stringify(spotBack)}`);
  await app(() => window.scrollTo(0, 0));
  await tap('.lesson-back');
  await app(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.gridbasics' }));
  check((await spot()).y === 0, 'opened from the subject: at the top');

  // a turned theme card on the subject page: back turns it back first, then leaves the page
  const face = async () => { await page.waitForFunction(() => !document.querySelector('.theme-stage.is-turning')); return app(() => (document.querySelector('.theme-back') ? 'back' : 'front')); };
  await open();
  await tap('.start-tile-eng');
  await tap('.theme-card');
  w = await where(); check(w.vp === 2 && await face() === 'back', `a turned card is one entry more: ${JSON.stringify(w)}`);
  check(await app(() => document.activeElement.classList.contains('fc-title')), 'the focus is on the title of the turned card');
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'eng' && await face() === 'front', `back turns the card back: ${JSON.stringify(w)}`);
  check(await app(() => document.activeElement.classList.contains('theme-card')), 'and the focus on the card he came from');
  // back while the card is still turning: the card closes, the page stays
  await page.locator('.theme-card').first().tap();
  await page.waitForTimeout(120);
  await back(); w = await where(); await page.waitForTimeout(1500);
  check(w.screen === 'home' && w.subject === 'eng' && w.vp === 1 && await face() === 'front', `back in the middle of a turn: ${JSON.stringify(w)}`);
  // a double tap is one turn: nothing of the other side is pressed
  { const r = await page.locator('.theme-card').nth(2).boundingBox(); for (const t of [0, 420]) { await page.waitForTimeout(t); await page.touchscreen.tap(r.x + r.width / 2, r.y + 30); } }
  await page.waitForTimeout(900);
  w = await where(); check(w.screen === 'home' && await face() === 'back', `a double tap: ${JSON.stringify(w)}`);
  await back(); await face();
  // and from a module opened on a turned card: the module, the turned card, the cards, the start screen
  await tap('.theme-card');
  await face();
  await app(() => window.scrollTo(0, 200));
  const rowAt = () => app(() => ({ y: window.scrollY, top: Math.round(document.querySelector('.theme-row').getBoundingClientRect().top) }));
  const leftAt = await rowAt();
  const leave = () => app(() => document.querySelector('.theme-row').click());
  await leave();
  await settle();
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'eng' && await face() === 'back', `from the module back to the turned card: ${JSON.stringify(w)}`);
  check(leftAt.y > 0 && JSON.stringify(await rowAt()) === JSON.stringify(leftAt), `and at the same scroll place: left at ${JSON.stringify(leftAt)}, back at ${JSON.stringify(await rowAt())}`);
  // a sync that redraws the page leaves it as it is, also after scrolling without a tap
  await app(() => { window.scrollTo(0, 120); window.__app.go('home'); });
  await settle();
  check((await rowAt()).y === 120 && await face() === 'back', `a redraw keeps the place: ${JSON.stringify(await rowAt())}`);
  await back(); check(await face() === 'front', 'then the card turns back');
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'start' && w.vp === 0, `then the start screen ${JSON.stringify(w)}`);
  await left('after the turned card');
  // a reload with a card turned: the front, and back goes to the start screen
  await open();
  await tap('.start-tile-pm');
  await tap('.theme-card');
  await face();
  await page.reload(); await page.waitForFunction(() => window.__app); await page.waitForTimeout(600);
  w = await where(); check(w.screen === 'home' && w.subject === 'pm' && w.vp === 1 && await face() === 'front', `a reload with a turned card: ${JSON.stringify(w)}`);
  // another subject in between starts on its front
  await tap('.theme-card'); await face();
  await tap('.subject-tab:not(.on)');
  w = await where(); check(w.vp === 1 && w.subject !== 'pm', `another subject: one entry, nothing left of the card ${JSON.stringify(w)}`);
  await back(); w = await where(); check(w.subject === 'start' && w.vp === 0, `and back is the start screen ${JSON.stringify(w)}`);

  // back and the cross go to the same place: a lesson opened from the start screen returns there
  for (const how of ['back', 'cross']) {
    await open();
    await tap('.start-tile-eng');
    await app(() => window.__app.setSubject('start'));
    await app((p) => window.__app.go('lesson', p), LESSON);
    await page.locator('.trail-go').waitFor();
    await tap('.round-title');
    if (how === 'back') await back(); else await tap('.round-top .icon-btn');
    w = await where(); check(w.screen === 'home' && w.subject === 'start' && w.vp === 0, `${how} on a lesson opened from the start screen ${JSON.stringify(w)}`);
    await left(`after ${how} on that lesson`);
  }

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
  w = await where(); check(w.screen === 'home' && w.subject === 'eng', `two quick backs end on the subject it was opened from ${JSON.stringify(w)}`);

  // a practice test: as its cross
  await open();
  await app(() => window.__app.go('test', { subject: 'eng', moduleId: 'eng.gridbasics', testId: 'eng.gridbasics/level/1', from: 'module' }));
  check((await where()).screen === 'test', 'a practice test is open');
  await tap('.round-title');
  await back(); w = await where(); check(w.screen === 'module', `back from a test: its module ${JSON.stringify(w)}`);

  // a situation is a few cards: back is its cross, from any card, and closing before the rubric stores nothing
  await open();
  await tap('.start-tile-pm');
  await app(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.intake' }));
  await app(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask', from: 'module' }));
  const SIT = '.screen.situation .reel-card:not([aria-hidden])';
  await page.locator(`${SIT} .sit-scene`).waitFor();
  const coursesBefore = await app(() => JSON.stringify(window.__app.state.courses));
  await tap(`${SIT} .reel-next`);
  await page.waitForTimeout(600);
  await page.locator(`${SIT} .sit-answer`).fill('Waar zit het verlies per perslijn?');
  await tap(`${SIT} .btn-primary`);
  await page.locator(`${SIT} .sit-rubric .btn`).first().waitFor();
  await back(); w = await where(); check(w.screen === 'module', `back on the self-check leaves for the module ${JSON.stringify(w)}`);
  check(await app(() => JSON.stringify(window.__app.state.courses)) === coursesBefore, 'closing before the rubric stores nothing');

  // a speaking round: back before the take leaves; during it the first back asks and the second leaves
  const begin = () => app(async () => {
    const { makePrompt } = await import('/src/core/lesson.js');
    const a = window.__app;
    a.updateSettings({ mode: 'type' });
    a.go('round', { prompt: makePrompt('minute', a.content, () => 0.3, {}), modifier: null, timing: { prepS: 0, answerS: 60, questions: 1 } });
  });
  await open();
  await begin();
  await tap('.round-title');
  await back(); check((await where()).screen === 'home', 'back on the start of a round leaves it');
  await begin();
  await tap('.round-card .btn-primary');
  await page.locator('.type-input').fill('dit wil ik niet kwijt');
  await back(); w = await where();
  check(w.screen === 'round' && await page.locator('.type-input').inputValue() === 'dit wil ik niet kwijt' && await page.locator('.round-leave').isVisible(), `one back in a take asks and keeps it ${JSON.stringify(w)}`);
  await back(); check((await where()).screen === 'home', 'the second back leaves the take');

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
  await tap('.round-title');
  await back(); w = await where(); check(w.screen === 'home' && w.subject === 'speak', `back from a round: home ${JSON.stringify(w)}`);

  // a session of three rounds: back on the feedback goes on to the next round, as its button; that round's back is its cross
  await open();
  await tap('.start-tile-speak');
  const rounds = () => page.evaluate(() => window.__app.state.history.length);
  await app(() => {
    const a = window.__app;
    const prompts = [1, 2, 3].map((n) => ({ drill: 'minute', id: `x${n}`, body: `b${n}`, seenIds: [] }));
    a.session = { prompts, index: 0, xp: 0, levelUp: false };
    a.go('feedback', { prompt: prompts[0], transcript: 'een twee drie vier vijf zes zeven acht', durationS: 20, targetS: 60, mode: 'type', audio: null });
  });
  await tap('.round-title');
  const before = await rounds();
  await back(); w = await where();
  check(w.screen === 'round' && await page.evaluate(() => window.__app.session && window.__app.session.index) === 1, `back on the feedback: the next round ${JSON.stringify(w)}`);
  check(await rounds() === before + 1, `the round is saved once (${before} to ${await rounds()})`);
  await tap('.round-title');
  await back(); w = await where(); check(w.screen === 'home' && await rounds() === before + 1, `then home, nothing counted again ${JSON.stringify(w)}`);

  // the welcome: the slide before, and out from the first
  await open();
  await app(() => { localStorage.setItem('spraakwater:v1', JSON.stringify({ settings: { lang: 'nl' } })); });
  await page.goto('about:blank'); await page.goto(server.base); await page.waitForFunction(() => window.__app); await settle();
  const slide = () => page.locator('.welcome-count').textContent();
  const slide1 = await slide();
  await tap('.welcome .btn-primary');
  const slide2 = await slide();
  await tap('.welcome .btn-primary');
  await back(); check(await slide() === slide2, `back on the third slide: ${await slide()}`);
  await back(); check(await slide() === slide1, `back on the second slide: ${await slide()}`);
  await left('from the first slide');
  await page.goto(server.base); await page.waitForFunction(() => window.__app);

  check(await page.evaluate(() => sessionStorage.getItem('unasked')) === null, 'an entry was added without a tap');
  await ctx.close();
} catch (e) { try { const p = browser.contexts()[0].pages()[0]; errors.push(JSON.stringify(await p.evaluate(() => [document.getElementById('app')?.dataset.screen, history.state, document.getElementById('app')?.innerText.slice(0, 400), document.getElementById('app')?.innerHTML.slice(0,300)]))); } catch {} errors.push(e.stack.split('\n').slice(0, 6).join(' | ')); } finally {
  await browser.close();
  server.stop();
}
console.log(errors.length ? `FAIL\n${errors.join('\n')}` : 'back: all checks passed');
process.exit(errors.length ? 1 : 0);
