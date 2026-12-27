// The voice part of the Speaking pilot in a real browser, with Chromium's fake microphone.
// Privacy: from opening the voice step to leaving it, the page makes zero network requests (every
// request is intercepted and counted; the app's own files are loaded before the count starts).
// Also: the take is drawn, one voiceLog entry with numbers only, the mic is released, the part can be
// finished; with the microphone refused the part finishes through "I said it out loud". The Speaking
// home and the voice module at 320, 360 and 390 px: no horizontal scroll, coming modules not openable.
// Run: node e2e/voice.mjs [outDir]
import { goOn } from './deck.mjs';
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`);
}
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

const LESSON = 'speak.voice.pace';
// The first three parts are done, so the lesson opens at part 4 ("Meet je tempo"), the voice part.
const SEED = (subject = 'speak') => `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({
  onboarded: true, ui: { subject: '${subject}' }, settings: { lang: 'nl' },
  courses: { speak: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { words: { ts: 1, ok: true }, nerves: { ts: 2, ok: true }, pause: { ts: 3, ok: true } } } } } } })); } catch {}`;

async function noOverflow(page, where) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}

// The speaking lesson is a deck: the button on the trail, then card by card until the voice card is the one on screen
// (answers the part's questions with the first option and goes on).
const CUR = '.reel-card:not([aria-hidden])';
async function toVoiceStep(page) {
  await page.locator('.trail-go').click();
  for (let i = 0; i < 60; i++) {
    if (await page.locator(`${CUR} .voice-part`).count()) return;
    const clicked = await page.evaluate((cur) => {
      const card = document.querySelector(cur);
      if (!card) return 'none';
      const shown = (b) => !b.disabled && !b.closest('[hidden]');
      const next = [...card.querySelectorAll('.reel-next')].find(shown);
      if (next) { next.click(); return 'next'; }
      const b = [...card.querySelectorAll('.fc-turn, .opt, .btn-primary')].find(shown);
      if (b) { b.click(); return 'act'; }
      return 'none';
    }, CUR);
    await page.waitForTimeout(clicked === 'none' ? 200 : 120);
  }
  throw new Error('the voice card did not show');
}

async function openLesson(page) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), LESSON);
  await page.locator('.screen.lesson .trail-go').waitFor();
}

const fakeMic = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });

// 1. Privacy and the whole voice part with the fake microphone.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', permissions: ['microphone'] });
  await ctx.addInitScript(SEED());
  await ctx.addInitScript(() => {
    // count live tracks, so the test can see that the mic is released
    window.__liveTracks = 0;
    const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      const s = await gum(c);
      for (const t of s.getTracks()) { window.__liveTracks++; const stop = t.stop.bind(t); t.stop = () => { if (t.readyState !== 'ended') window.__liveTracks--; stop(); }; }
      return s;
    };
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[voice] ${e.message}`));
  await page.goto(server.base);
  await openLesson(page);
  await toVoiceStep(page);
  // From here on every request counts.
  const requests = [];
  await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
  page.on('websocket', (ws) => requests.push(`ws:${ws.url()}`));
  await noOverflow(page, 'voice step');
  await page.screenshot({ path: `${out}/voice-360-start.png`, fullPage: true });
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.locator('.voice-timer').waitFor();
  await page.waitForTimeout(4500);
  await page.getByRole('button', { name: 'Stop' }).click();
  await page.locator('.take-strip, .voice-part .notice').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(600); // the card turns to the take; what lands under the thumb takes no tap at once
  const drawn = await page.locator('.take-strip').count();
  check(drawn === 1, 'the take is drawn');
  check(await page.locator('.voice-part .fc-back .take-strip').count() === 1 && await page.locator('.voice-part .btn-primary').count() === 0, 'the take turned the card; no filled button on the back');
  const small = await page.locator('.voice-part .fc-back button').evaluateAll((els) => els.map((b) => Math.round(b.getBoundingClientRect().height)).filter((h) => h < 44));
  check(!small.length, `tap areas on the back under 44 px: ${small}`);
  check(await page.evaluate(() => window.__liveTracks) === 0, 'the microphone is released after the take');
  await noOverflow(page, 'voice step with a take');
  await page.screenshot({ path: `${out}/voice-360-take.png`, fullPage: true });
  const log = await page.evaluate(() => window.__app.state.voiceLog);
  check(log.length === 1, `one take in the voice log, got ${log.length}`);
  if (log.length) {
    check(Object.values(log[0].stats).every((v) => v === null || typeof v === 'number'), 'the voice log holds numbers only');
    check(!JSON.stringify(log).includes('blob:') && JSON.stringify(log).length < 800, 'no audio or URL in the voice log');
  }
  const src = await page.locator('audio.voice-audio').getAttribute('src');
  check(src && src.startsWith('blob:'), 'listen back plays a local blob');
  // the fake device beeps: too little voice to count, so the part says so and offers "I said it out loud"
  if (!(await page.locator('.voice-checks').count())) {
    check(await page.locator('.voice-part .notice').count() === 1, 'a quiet take says why the step cannot finish yet');
    await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  }
  await page.locator('.voice-part .fc-back .voice-checks').waitFor(); // the card has turned
  await page.waitForTimeout(600); // and takes a tap
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  const next = page.locator(`${CUR} .reel-next`);
  check(await yes.count() >= 1 && await next.isVisible(), 'the card can turn after the take and the self-check');
  // leaving the step while the take plays: the sound stops, the player lets it go, the blob URL is revoked
  await page.evaluate(async () => { window.__player = document.querySelector('audio.voice-audio'); window.__player.loop = true; await window.__player.play(); });
  if (await next.isVisible()) await next.click(); else await page.evaluate(() => window.__app.go('home'));
  await page.waitForTimeout(300);
  const revoked = await page.evaluate(async (u) => { try { await fetch(u); return false; } catch { return true; } }, src);
  check(await page.evaluate(() => window.__player.paused && !window.__player.getAttribute('src')), 'the take does not play on under the next card');
  check(revoked, 'the take is gone (its blob URL revoked) once the step is left');
  await page.unroute('**/*');
  const outside = requests.filter((u) => !u.startsWith('blob:'));
  check(outside.length === 0, `the voice part made network requests: ${outside.join(', ')}`);
  await ctx.close();
}

// 2. The microphone refused: the part finishes through "I said it out loud" and the self-check.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 320, height: 700 }, serviceWorkers: 'block' });
  await ctx.addInitScript(SEED());
  await ctx.addInitScript(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('denied', 'NotAllowedError')); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[denied] ${e.message}`));
  await page.goto(server.base);
  await openLesson(page);
  await toVoiceStep(page);
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.getByRole('button', { name: 'Ik zei het hardop' }).waitFor();
  check(await page.locator('.voice-part .notice').count() === 1, 'denied: a notice says the mic is not available');
  await page.waitForTimeout(600); // "I said it" came where Record was: no tap at once
  await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  await page.locator('.voice-part .fc-back .voice-checks').waitFor(); // the card has turned
  await page.waitForTimeout(600); // and takes a tap
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  check(await page.locator(`${CUR} .reel-next`).isVisible(), 'denied: the card can turn');
  await noOverflow(page, 'voice fallback at 320');
  await page.screenshot({ path: `${out}/voice-320-fallback.png`, fullPage: true });
  await ctx.close();
}

// 3. The Speaking home and the voice module at phone widths.
for (const width of [320, 360, 390]) {
  const ctx = await fakeMic.newContext({ viewport: { width, height: 760 }, serviceWorkers: 'block' });
  await ctx.addInitScript(SEED());
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate(() => window.__app.setSubject('speak'));
  await page.locator('.speak-home .theme-grid').waitFor();
  await noOverflow(page, `${width} Speaking home`);
  check(await page.locator('.speak-home .theme-card').count() === 5, `${width}: five module cards`);
  const speakIds = await page.evaluate(async () => { const { MODULES, isComing } = await import('/src/content/courses/index.js'); const own = MODULES.filter((m) => m.subject === 'speak'); return { open: own.filter((m) => !isComing(m)).map((m) => m.id), coming: own.filter(isComing).map((m) => m.id) }; });
  check(await page.locator('.speak-home button.theme-card').count() === speakIds.open.length, `${width}: the open modules are buttons, and only those`);
  check(await page.locator('.speak-home .theme-card.is-soon button').count() === 0, `${width}: a coming module has no button`);
  // "Alle oefeningen" fold opens
  const fold = page.locator('details.practice-fold > summary');
  if (await fold.count()) { await fold.click(); await page.locator('.drill-groups').waitFor(); }
  else errors.push(`${width}: no "Alle oefeningen" fold`);
  await noOverflow(page, `${width} Speaking home, all drills open`);
  await page.screenshot({ path: `${out}/voice-${width}-home.png`, fullPage: true });
  // the quick round button is there
  check(await page.locator('.quick-btn').count() === 1, `${width}: quick round`);
  await page.locator('.speak-home button.theme-card', { hasText: 'Hoe je het zegt' }).click();
  await page.locator('.module-screen .chapters').waitFor();
  await noOverflow(page, `${width} voice module screen`);
  await page.screenshot({ path: `${out}/voice-${width}-module.png`, fullPage: true });
  // a coming module opened by id goes back to the Speaking home
  if (speakIds.coming.length) {
    await page.evaluate((moduleId) => window.__app.go('module', { subject: 'speak', moduleId }), speakIds.coming[0]);
    await page.locator('.speak-home .theme-grid').waitFor();
  }
  // the real-week topic picker offers only the open modules under Spreken
  await page.evaluate(() => window.__app.go('realweek'));
  await page.locator('details.rw-topic > summary').click();
  await page.locator('.rw-topic-select').waitFor();
  const speakOpts = await page.evaluate(() => [...document.querySelectorAll('.rw-topic-select option')].map((o) => o.value).filter((v) => v.startsWith('speak.')));
  check(JSON.stringify(speakOpts) === JSON.stringify(speakIds.open), `${width}: real-week speak topics ${JSON.stringify(speakOpts)}`);
  await ctx.close();
}

// 4. Topic 2 (pitch): the hold exercise "Je comfortabele toonhoogte" in a real browser. Zero requests, a numbers-only
// log entry of kind hold, the mic released, and the part finishes. The module screen lists two written topics.
{
  const PITCH = 'speak.voice.pitch';
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', permissions: ['microphone'] });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({
    onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl' },
    courses: { speak: { lessons: { '${PITCH}': { opened: 1, pre: 1, parts: { melody: { ts: 1, ok: true } } } } } } })); } catch {}`);
  await ctx.addInitScript(() => {
    window.__liveTracks = 0;
    const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      const st = await gum(c);
      for (const t of st.getTracks()) { window.__liveTracks++; const stop = t.stop.bind(t); t.stop = () => { if (t.readyState !== 'ended') window.__liveTracks--; stop(); }; }
      return st;
    };
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[pitch] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate(() => window.__app.go('module', { subject: 'speak', moduleId: 'speak.voice' }));
  await page.locator('.screen').first().waitFor();
  const topicTitles = await page.evaluate(() => [...document.querySelectorAll('.module-screen .ch-name')].map((e) => e.textContent.trim()));
  check(topicTitles.some((t) => /Toonhoogte en melodie/.test(t)), `module screen lists the pitch topic: ${JSON.stringify(topicTitles)}`);
  check(await page.locator('.topics-coming li').count() === 0, 'no topic is still coming');
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), PITCH);
  await page.locator('.screen.lesson .trail-go').waitFor();
  await toVoiceStep(page);
  await noOverflow(page, 'pitch hold step');
  const requests = [];
  await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
  await page.getByRole('button', { name: 'Opnemen' }).click();
  await page.locator('.voice-timer').waitFor();
  await page.waitForTimeout(4500);
  await page.getByRole('button', { name: 'Stop' }).click();
  await page.locator('.take-strip, .voice-part .notice').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(600); // the card turns to the take; what lands under the thumb takes no tap at once
  check(await page.evaluate(() => window.__liveTracks) === 0, 'pitch: the microphone is released after the take');
  const log = await page.evaluate(() => window.__app.state.voiceLog);
  check(log.length === 1 && log[0].kind === 'hold' && log[0].partId === 'comfort' && log[0].lessonId === PITCH, `pitch: one hold take logged ${JSON.stringify(log.map((l) => [l.kind, l.partId]))}`);
  if (log.length) check(Object.values(log[0].stats).every((v) => v === null || typeof v === 'number'), 'pitch: numbers only in the voice log');
  if (!(await page.locator('.voice-checks').count())) await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  await page.locator('.voice-part .fc-back .voice-checks').waitFor(); // the card has turned
  await page.waitForTimeout(600); // and takes a tap
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  check(await page.locator(`${CUR} .reel-next`).isVisible(), 'pitch: the hold card can turn');
  await page.unroute('**/*');
  const outside = requests.filter((u) => !u.startsWith('blob:'));
  check(outside.length === 0, `pitch: network requests during the voice part: ${outside.join(', ')}`);
  await ctx.close();
}

// 5. The module piece (the spoken check for gold): from the module screen, the microphone released when the app is
// hidden and on leaving, no request, only the rating stored; without a microphone it can be finished too.
const PIECE = (best) => `try { if (!localStorage.getItem('spraakwater:v1')) {
  const ids = ['core','trim','leaveout','nuance','tone','ask','hold','rank','spot','swap','fair','range','differ','feedback','askortell','badnews'];
  localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl' }, courses: { speak: {
    lessons: Object.fromEntries(ids.map((i) => ['speak.words.' + i, { passed: 1, perfect: 1 }])),
    medals: { 'speak.words': { tier: 'silver', ts: 1 } },
    tests: { 'speak.words:level:4': { best: ${best}, last: ${best}, attempts: 1, lastDay: '2026-12-23', byTopic: {}, items: [] } } } } })); } } catch {}`;
const counting = () => {
  window.__liveTracks = 0;
  const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async (c) => {
    const st = await gum(c);
    for (const t of st.getTracks()) { window.__liveTracks++; const stop = t.stop.bind(t); t.stop = () => { if (t.readyState !== 'ended') window.__liveTracks--; stop(); }; }
    return st;
  };
};
const finalId = await import('../src/core/testrules.js').then((m) => m.finalTestId('speak.words'));
const hide = (page, to) => page.evaluate((v) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, to);
for (const look of [{ name: '360-light', width: 360, height: 740, scheme: 'light', scale: 100, mic: true }, { name: '412-dark', width: 412, height: 820, scheme: 'dark', scale: 100, mic: true }, { name: '360-dark-200', width: 360, height: 740, scheme: 'dark', scale: 200, mic: true }, { name: '320-nomic-130', width: 320, height: 760, scheme: 'light', scale: 130, mic: false }]) {
  const ctx = await fakeMic.newContext({ viewport: { width: look.width, height: look.height }, serviceWorkers: 'block', colorScheme: look.scheme, reducedMotion: 'reduce', ...(look.mic ? { permissions: ['microphone'] } : {}) });
  await ctx.addInitScript(PIECE(95).replace('speak.words:level:4', finalId));
  await ctx.addInitScript(look.mic ? counting : () => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('denied', 'NotAllowedError')); });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[piece ${look.name}] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  // the app's sizes are in px: enlarge what is on the screen, each element once
  const enlarge = () => page.evaluate((by) => {
    if (by === 1) return;
    const all = [...document.querySelectorAll('body, body *')];
    for (const e of all) e.style.fontSize = ''; // never twice: a child added later would inherit the larger size
    const sizes = all.map((e) => parseFloat(getComputedStyle(e).fontSize));
    all.forEach((e, i) => { e.style.fontSize = `${sizes[i] * by}px`; });
  }, look.scale / 100);
  const fits = async (where) => {
    await enlarge();
    await noOverflow(page, `${look.name} ${where}`);
    const cut = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => !e.closest('svg, .sr, .sr-only') && e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).map((e) => e.className || e.tagName));
    check(!cut.length, `${look.name} ${where}: cut off ${JSON.stringify(cut)}`);
  };
  await page.evaluate(() => window.__app.go('module', { subject: 'speak', moduleId: 'speak.words' }));
  await page.locator('.spoken-row').waitFor();
  await fits('module screen');
  await page.locator('.spoken-row').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${out}/piece-${look.name}-module.png` });
  await page.locator('.spoken-open').focus();
  await page.keyboard.press('Enter');
  await page.locator('.spoken-screen .voice-part').waitFor();
  const shot = async (name) => { await enlarge(); await page.waitForTimeout(500); await page.screenshot({ path: `${out}/piece-${look.name}-${name}.png` }); };
  const top = '.spoken-screen .reel-card:not([aria-hidden])';
  const onTop = (sel) => page.locator(`${top}${sel}`).count();
  await fits('piece start');
  await shot('start');
  check(await page.locator('.spoken-screen .btn-primary:visible').count() === 1, `${look.name}: one filled button`);
  check(await page.locator(`${top} .reel-next`).isHidden(), `${look.name}: no way to the rating before the take`);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(200);
  check(await onTop('.spoken-card') === 1, `${look.name}: the take card stays before the take`);
  const requests = [];
  await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
  await page.getByRole('button', { name: 'Opnemen' }).click();
  if (look.mic) {
    await page.locator('.voice-timer').waitFor();
    await hide(page, 'hidden');
    check(await page.evaluate(() => window.__liveTracks) === 0, `${look.name}: the microphone is released when the app is hidden`);
    await hide(page, 'visible');
    await page.waitForTimeout(600); // Record is back where Stop was: no tap at once
    await page.getByRole('button', { name: 'Opnemen' }).click();
    await page.locator('.voice-timer').waitFor();
    await shot('recording');
    // the phone's back asks once while the take runs, and the screen stays
    await page.goBack().catch(() => {});
    await page.waitForTimeout(300);
    check(await page.locator('.spoken-screen').count() === 1 && await page.getByText('De opname loopt nog').count() === 1, `${look.name}: back asks once during a take`);
    check(await page.locator('.rec-leave').evaluate((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; }), `${look.name}: the question of back is on screen`);
    await shot('leave');
    await page.waitForTimeout(4200);
    await page.getByRole('button', { name: 'Stop' }).click();
    await page.locator('.take-strip').waitFor({ timeout: 10000 });
    await page.waitForTimeout(600); // the card turns to the take; what lands under the thumb takes no tap at once
    check(await page.evaluate(() => window.__liveTracks) === 0, `${look.name}: released after the take`);
    // (before any tap of the suite, which scrolls to what it taps)
    check(await page.locator('.spoken-card').evaluate((c) => c.scrollTop) <= 2 && await page.locator('.spoken-card h1').isHidden(), `${look.name}: the card is the take now, from its top`);
    if (!(await page.locator('.voice-checks').count())) await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  } else {
    await page.getByRole('button', { name: 'Ik zei het hardop' }).waitFor();
    await page.waitForTimeout(600); // it came where Record was: no tap at once
    await page.getByRole('button', { name: 'Ik zei het hardop' }).click();
  }
  await page.locator('.voice-part .fc-back .voice-checks').waitFor(); // the card has turned
  await page.waitForTimeout(600); // and takes a tap
  await shot('take');
  await page.locator('.spoken-task-btn').click(); // the task, while he checks himself
  check(await page.locator('.spoken-recall').isVisible(), `${look.name}: the task is one tap away`);
  await fits('piece task');
  await shot('task');
  await page.locator('.spoken-task-btn').click();
  const yes = page.locator('.voice-checks button.check-true');
  for (let i = 0; i < await yes.count(); i++) await yes.nth(i).click();
  await page.locator(`${top} .reel-next`).click();
  await page.locator('.spoken-rate:not([aria-hidden]) .spoken-n').first().waitFor();
  await page.waitForTimeout(800);
  await fits('piece rating');
  await shot('rate');
  const boxes = await page.locator('.spoken-n').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => [r.width, r.height]));
  check(boxes.every(([w, h]) => w >= 43.5 && h >= 43.5), `${look.name}: rating targets of 44 px ${JSON.stringify(boxes)}`);
  const four = page.getByRole('button', { name: '4 van 5' });
  await four.focus();
  await page.keyboard.press('Enter');
  await page.locator('.spoken-rate .fc-back .fc-title').waitFor();
  check(await page.locator('.spoken-rate .fc-back .fc-title').evaluate((e) => document.activeElement === e), `${look.name}: the back's heading has the focus`);
  const speak = await page.evaluate(() => window.__app.state.courses.speak);
  check(speak.spoken['speak.words'].rating === 4 && Object.keys(speak.spoken['speak.words']).sort().join() === 'rating,ts', `${look.name}: only the rating and the moment are stored`);
  check(speak.medals['speak.words'].tier === 'gold', `${look.name}: gold after the 4`);
  check((await page.evaluate(() => window.__app.state.voiceLog.length)) === 0, `${look.name}: nothing in the voice log`);
  await page.waitForTimeout(800);
  await fits('piece rated');
  await shot('rated');
  await page.getByRole('button', { name: 'Toch anders' }).click();
  await page.locator('.spoken-rate .fc-front .spoken-n[aria-pressed="true"]').waitFor();
  await page.locator(`${top} .reel-prev`).click(); // back to the take
  await page.waitForTimeout(800);
  check(await onTop('.spoken-card') === 1, `${look.name}: back to the take`);
  if (look.mic) {
    // leaving while recording releases the microphone
    await page.getByRole('button', { name: 'Opnieuw opnemen' }).click();
    await page.locator('.voice-part .fc-front').waitFor(); // turned back
    await page.waitForTimeout(600); // and takes a tap
    check(await page.locator(`${top} .reel-next`).isHidden(), `${look.name}: the way to the rating goes with the take`);
    await page.getByRole('button', { name: 'Opnemen', exact: true }).click();
    await page.locator('.voice-timer').waitFor();
    await page.locator('.round-top .icon-btn').click();
    await page.locator('.spoken-row').waitFor();
    check(await page.evaluate(() => window.__liveTracks) === 0, `${look.name}: released on leaving`);
  } else {
    await page.locator(`${top} .reel-next`).click();
    await page.locator('.spoken-rate:not([aria-hidden])').waitFor();
    await page.getByRole('button', { name: '5 van 5' }).click();
    await page.waitForTimeout(700); // the card turned: what lies on it takes no tap at once
    await page.locator('.spoken-rate .spoken-back').click();
    await page.locator('.spoken-row').waitFor();
  }
  await page.unroute('**/*');
  // the app's own files (Ken's picture at the gold moment) may load; nothing goes anywhere else
  const outside = requests.filter((u) => !u.startsWith('blob:') && !(u.startsWith(server.base) && /\.(js|css|webp|png|svg|woff2)(\?.*)?$/.test(u)));
  check(outside.length === 0, `${look.name}: requests during the module piece: ${outside.join(', ')}`);
  await ctx.close();
}

// 6. An ordinary round (from home) with a recording: hidden while it listens closes the microphone and the round starts
// again with the reason. The recogniser is a stand-in, the recorder's microphone is Chromium's fake one.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', permissions: ['microphone'] });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl', mode: 'speak', record: true } })); } catch {}`);
  await ctx.addInitScript(counting);
  await ctx.addInitScript(() => {
    window.__listening = 0;
    window.SpeechRecognition = window.webkitSpeechRecognition = class {
      start(track) { if (track && track.readyState === 'ended') throw new DOMException('ended', 'InvalidStateError'); if (!this.on) { this.on = true; window.__listening++; } }
      stop() { if (!this.on) return; this.on = false; window.__listening--; setTimeout(() => this.onend && this.onend(), 0); }
      abort() { this.stop(); }
    };
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[round] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.locator('.quick-btn').click();
  const go = async () => {
    await page.locator('.screen.round .sticky-cta .btn-primary').click();
    await page.waitForFunction(() => window.__liveTracks > 0);
    const now = page.getByRole('button', { name: 'Ik ben er klaar voor' });
    for (let i = 0; i < 40 && !(await page.evaluate(() => window.__listening)); i++) { if (await now.count()) await now.click(); await page.waitForTimeout(100); }
  };
  await go();
  check(await page.evaluate(() => window.__listening) === 1, 'round: it listens');
  await hide(page, 'hidden');
  await page.waitForTimeout(300);
  check(await page.evaluate(() => window.__listening) === 0 && await page.evaluate(() => window.__liveTracks) === 0, 'round: recogniser and microphone closed when hidden');
  await hide(page, 'visible');
  check(await page.locator('.screen.round .note', { hasText: 'naar de achtergrond' }).count() === 1, 'round: back at its start with the reason');
  check((await page.evaluate(() => window.__app.state.history.length)) === 0, 'round: nothing was scored');
  await noOverflow(page, 'round after hiding');
  await go();
  check(await page.evaluate(() => window.__listening) === 1, 'round: it can start again');
  await page.evaluate(() => window.__app.go('home'));
  await page.waitForTimeout(300);
  check(await page.evaluate(() => window.__liveTracks) === 0, 'round: closed on leaving');
  await ctx.close();
}

// 7. The end of the take turns the round's card: the same place and size, no back before it stands on its side, one
// round counted, the recording kept once. A swipe during the take does nothing; too little said buzzes and does not turn.
{
  const ctx = await fakeMic.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: 'block', permissions: ['microphone'], hasTouch: true, isMobile: true });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', recordAsked: true, swipeSeen: true }, settings: { lang: 'nl', mode: 'speak', record: true } })); } catch {}`);
  await ctx.addInitScript(counting);
  await ctx.addInitScript(() => {
    window.SpeechRecognition = window.webkitSpeechRecognition = class {
      start(track) { if (track && track.readyState === 'ended') throw new DOMException('ended', 'InvalidStateError'); window.__rec = this; }
      stop() { setTimeout(() => this.onend && this.onend(), 0); }
      abort() { this.stop(); }
    };
    window.__say = (x) => window.__rec.onresult({ results: [Object.assign([{ transcript: x }], { isFinal: true })] });
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[turn] ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  const start = async () => {
    await page.evaluate(async () => {
      const { makePrompt } = await import('/src/core/lesson.js');
      window.__rec = null;
      window.__app.go('round', { prompt: makePrompt('minute', window.__app.content, () => 0.3, {}), modifier: null, timing: { prepS: 0, answerS: 60, questions: 1 } });
    });
    await page.locator('.round-card .sticky-cta .btn-primary').click();
    await page.locator('.round-card .live').waitFor();
    await page.waitForFunction(() => window.__rec);
  };
  const place = () => page.evaluate(() => { const r = document.querySelector('.round-card').getBoundingClientRect(); return [r.x, r.y, r.width, r.height, document.querySelector('header').offsetHeight].map((v) => Math.round(v * 2) / 2).join(); });
  await start();
  await page.evaluate(() => window.__say('ik zeg een rustige zin van meer dan vijf woorden'));
  const was = await place();
  const cdp = await ctx.newCDPSession(page);
  for (const [a, b] of [[300, 60], [60, 300]]) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a, y: 130 }] });
    for (let k = 1; k <= 4; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a + ((b - a) * k) / 4, y: 130 }] });
    check(await place() === was, 'turn: a swipe moves the card of a running take');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  check(await page.locator('.round-card .live').count() === 1, 'turn: the take still runs after a swipe');
  await page.evaluate(() => {
    window.__frames = [];
    const t0 = performance.now();
    const look = () => {
      const c = document.querySelector('.round-card');
      if (c) window.__frames.push({ back: !!c.querySelector('.fc-back'), out: c.classList.contains('card-turn-out'), in: c.classList.contains('card-turn-in'), h: c.offsetHeight, top: c.offsetTop, seen: getComputedStyle(document.querySelector('main')).opacity, top: !!c && c.classList.contains('deck-top') });
      if (performance.now() - t0 < 1800) requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await page.locator('.round-card .sticky-cta .btn-primary').click();
  await page.locator('.round-card .fc-back .transcript').waitFor();
  await page.waitForTimeout(1500);
  const frames = await page.evaluate(() => window.__frames);
  const first = frames.findIndex((f) => f.back);
  check(first > 0 && frames[first - 1].out && frames[first].in, `turn: the back came without the turn (${JSON.stringify(frames.slice(Math.max(0, first - 1), first + 1))})`);
  check(frames.filter((f) => f.back).every((f) => f.top), 'turn: the card that turned was not on top');
  check(new Set(frames.map((f) => `${f.h} ${f.top} ${f.seen}`)).size === 1, `turn: the card jumped or blinked: ${JSON.stringify([...new Set(frames.map((f) => `${f.h} ${f.top} ${f.seen}`))])}`);
  check(await place() === was, `turn: the card lies where it lay (${was} became ${await place()})`);
  check(await page.evaluate(() => document.activeElement.classList.contains('fc-title')), 'turn: the focus is on the heading of the back');
  check(await page.evaluate(() => window.__liveTracks) === 0, 'turn: the microphone is closed');
  await noOverflow(page, 'the back of a round');
  const kept = () => page.evaluate(async () => { const { recordings } = await import('/src/core/recordings.js'); return [window.__app.state.history.length, (await recordings().list()).length].join(); });
  check(await kept() === '0,1', `turn: counted before he goes on, or the recording not kept yet (${await kept()})`);
  await goOn(page);
  await page.waitForTimeout(500);
  check(await kept() === '1,1', `turn: one round and one recording (${await kept()})`);
  await start();
  await page.evaluate(() => window.__say('ja'));
  await page.locator('.round-card .sticky-cta .btn-primary').click();
  await page.locator('.round-card.fc-buzz .round-short').waitFor();
  await page.waitForTimeout(900);
  check(await page.locator('.round-card .fc-back').count() === 0 && await page.getByRole('button', { name: 'Opnieuw' }).count() === 1, 'turn: too short turns nothing and offers again');
  check(await kept() === '1,1', 'turn: too short is not counted');
  // a double tap on Done after too little: the second one does not land on Again, which came in its place
  await start();
  await page.waitForTimeout(600); // longer than the guard against a double tap on Start
  const done = await page.locator('.round-card .sticky-cta .btn-primary').boundingBox();
  for (let k = 0; k < 2; k++) { await page.touchscreen.tap(done.x + done.width / 2, done.y + done.height / 2); await page.waitForTimeout(120); }
  await page.waitForTimeout(700);
  check(await page.locator('.round-short').count() === 1, 'turn: a double tap on Done skipped the message');
  // the smallest phone: his last words stay above Done while he talks, and the assignment stays in view
  await page.setViewportSize({ width: 320, height: 568 });
  await start();
  for (let n = 5; n <= 90; n += 5) await page.evaluate((k) => window.__say(Array(k).fill('woord').join(' ')), n);
  const lines = await page.evaluate(() => {
    const at = (sel) => document.querySelector(sel).getBoundingClientRect();
    const live = document.querySelector('.round-card .live');
    return { end: at('.round-card .live').bottom, foot: at('.round-card .sticky-cta').top, asked: at('.round-card .prompt-main').top, card: at('.round-card').top, last: live.scrollHeight - live.scrollTop - live.clientHeight };
  });
  check(lines.end <= lines.foot && lines.last <= 2, `turn: the last words lie under Done ${JSON.stringify(lines)}`);
  check(lines.asked >= lines.card, `turn: the assignment went out of view ${JSON.stringify(lines)}`);
  check(await page.evaluate(() => document.activeElement === document.querySelector('.round-card')), 'turn: the focus fell off the card at Start');
  await ctx.close();
}

await fakeMic.close();
server.stop();
if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
console.log('ok   voice part: zero requests with a fake mic, numbers-only log, mic released, take revoked; mic refused falls back; Speaking home and module at 320, 360, 390 px; module piece; an ordinary round hidden while it listens, and turned over at the end of its take');
