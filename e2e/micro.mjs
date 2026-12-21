// Micro lessons in a real browser at phone widths (320, 360 and 390 px): the sample split lesson
// (tests/fixtures/micro-sample.js) is handed to the lesson screen, since no real lesson is split yet.
// Checks: no horizontal scroll, part bar segments fit and are tappable, the finish moment shows with
// its two buttons and does not move on by itself, a reload resumes at the next part, reduced motion
// shows the end state at once.
// The old flow runs under moduleId eng.sample (not in REEL_MODULES); the lesson reel runs the same sample lesson under
// eng.gridbasics (reelSection): no horizontal scroll or page scroll, a forward swipe or key on an unanswered question card
// stays on it, a reload after part 1 resumes on part 2's first card with one segment filled, reduced motion changes cards
// without a transition.
// Run: node e2e/micro.mjs [outDir]. e2e/smoke.mjs runs the same sections as steps (microSections).
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const SKIP_WELCOME = `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' } })); } catch {}`;

async function openSample(page) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate(async () => {
    const { sampleModule } = await import('/tests/fixtures/micro-sample.js');
    const { normaliseModule } = await import('/src/content/courses/index.js');
    const mod = normaliseModule(sampleModule('nl'));
    window.__app.openModuleTerms = () => Promise.resolve(mod);
    window.__app.openModule = () => Promise.resolve(mod);
    window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.sample', lessonId: 'eng.sample.grid' });
  });
  await page.locator('.part-bar').waitFor();
}

async function noOverflow(page, where, check) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}

// Answers whatever screen is up with the right answer (the sample's questions are mc/best/order/match/gap/all).
async function playPart(page) {
  for (let i = 0; i < 60; i++) {
    if (await page.locator('.part-finish, .lesson-done').count()) return;
    const step = await page.evaluate(async () => {
      const { sampleLesson } = await import('/tests/fixtures/micro-sample.js');
      const l = sampleLesson('nl');
      const all = [...l.recall, ...l.practice, ...l.pre];
      const qEl = document.querySelector('.quiz-card .quiz-q, .pre-card .quiz-q');
      const sheetBtn = document.querySelector('.sheet .btn-chunky');
      if (sheetBtn) { sheetBtn.click(); return 'sheet'; }
      if (document.querySelector('.quiz-review')) { document.querySelector('.quiz-review .btn-primary').click(); return 'review'; }
      if (qEl) {
        const q = all.find((x) => x.q === qEl.textContent);
        const opts = [...document.querySelectorAll('.opt')];
        if (q && q.answer && opts.length) { const o = opts.find((b) => b.textContent === q.answer) || opts[0]; o.click(); return 'mc'; }
        return 'other:' + (q ? (q.kind || 'mc') : '?');
      }
      const btns = [...document.querySelectorAll('.screen.lesson .btn-primary')];
      if (btns.length) { btns.at(-1).click(); return 'next'; }
      return 'none';
    });
    if (step.startsWith('other')) {
      // a puzzle kind: the quiz has a "skip"/"give up" path? use the show-answer route via Verder
      const next = page.locator('.screen.lesson .btn-primary').last();
      if (await next.count()) await next.click(); else throw new Error(`cannot answer ${step}`);
    }
    await page.waitForTimeout(60);
  }
  throw new Error('part did not finish');
}

const widthSection = (width) => async ({ browser, server, out }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(msg); };
  const ctx = await browser.newContext({ viewport: { width, height: 700 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(server.base);
  await openSample(page);
  await noOverflow(page, `${width} first screen`, check);
  const segs = await page.locator('.part-bar li').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, right: r.right }; }));
  check(segs.length === 4, `${width}: ${segs.length} segments`);
  check(segs.every((s) => s.h >= 24 && s.right <= width - 8), `${width}: segments ${JSON.stringify(segs)}`);
  await page.screenshot({ path: `${out}/micro-${width}-start.png`, fullPage: true });
  try {
    await playPart(page);
  } catch (e) { errors.push(`${width}: ${e.message}`); await page.screenshot({ path: `${out}/micro-${width}-FAIL.png`, fullPage: true }); await ctx.close(); return errors; }
  await page.locator('.part-finish').waitFor();
  check(!/(?<![A-Za-z])(null|undefined|NaN)/.test(await page.locator('.part-finish').innerText()), `${width}: stray null/undefined/NaN on the finish moment`);
  await noOverflow(page, `${width} finish moment`, check);
  check(await page.locator('.part-next-btn').count() === 1 && await page.locator('.part-later-btn').count() === 1, `${width}: finish buttons`);
  const box = await page.locator('.part-next-btn').boundingBox();
  check(box && box.height >= 44 && box.x >= 0 && box.x + box.width <= width, `${width}: next button ${JSON.stringify(box)}`);
  await page.waitForTimeout(1300);
  check(await page.locator('.part-finish.settled').count() === 1, `${width}: settles by itself`);
  check(await page.locator('.part-finish').count() === 1, `${width}: nothing starts by itself`);
  await page.screenshot({ path: `${out}/micro-${width}-finish.png`, fullPage: true });
  // the bar now shows part 1 done; a reload opens at part 2
  await page.reload();
  await openSample(page);
  const lab = await page.locator('.part-bar-label').textContent();
  check(/1 van 4|1\/4|1 of 4/.test(lab), `${width}: after reload the label counts 1 done, got "${lab}"`);
  check(await page.locator('.part-bar .part-done').count() === 1, `${width}: one done segment after reload`);
  await ctx.close();
  return errors;
};

const reducedSection = async ({ browser, server, out }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(msg); };
  const ctx = await browser.newContext({ viewport: { width: 360, height: 700 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[reduced] ${e.message}`));
  await page.goto(server.base);
  await openSample(page);
  await playPart(page);
  check(await page.locator('.part-finish.settled').count() === 1, 'reduced motion: settled at once');
  await ctx.close();
  return errors;
};

// The why (design 2026-12-12-why-design.md): the real eng.gridbasics.voltage lesson, opened at its band part (the
// first part is recorded as done). The why is a fold under the explanation (above "Snap ik niet"), closed at first; it unfolds with aria,
// by tap and by keyboard; no horizontal scroll with the depth open; under reduced motion the panel does not animate.
const whySection = (width, { scheme = 'light', reduced = false } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[why ${width}${scheme === 'dark' ? ' dark' : ''}${reduced ? ' reduced' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.voltage';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, parts: { drop: { ts: 100, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.trail-go').click();
  await page.locator('.part-bar').waitFor();
  await page.locator('.teach-card').waitFor();
  const why = page.locator('.teach-card .why');
  check(await why.count() === 1 && await why.isVisible(), 'the why fold is visible on the voltage band part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); const w = kids.indexOf('why'); return w > kids.indexOf('teach-text') && (kids.indexOf('help') < 0 || w < kids.indexOf('help')); });
  check(order, 'the why fold stands after the explanation and before "Snap ik niet"');
  const btn = page.locator('.why-btn');
  check(await btn.count() === 1, 'the band part has a why button');
  check((await btn.textContent()).trim() === 'Waarom werkt het zo?', 'the button says "Waarom werkt het zo?"');
  const panelId = await btn.getAttribute('aria-controls');
  const panel = page.locator(`[id="${panelId}"]`);
  const box = await btn.boundingBox();
  check(box && box.height >= 44, `the button is a 44 px target (${box && box.height})`);
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'the why is closed at first');
  await noOverflow(page, 'voltage band, closed', check);
  // the unfold adds height below the why only: the explanation moves down, nothing moves sideways
  const textX = async () => (await page.locator('.teach-card .teach-text').first().boundingBox()).x;
  const x0 = await textX();
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'a tap unfolds the why');
  check(await textX() === x0, 'the explanation does not shift sideways when the why opens');
  await noOverflow(page, 'voltage band, unfolded', check);
  if (reduced) {
    const running = await page.evaluate((id) => document.getElementById(id).getAnimations().length, panelId);
    check(running === 0, `reduced motion: the panel does not animate (${running} running)`);
  }
  await page.waitForTimeout(400);
  const name = `why-voltage-band-${width}${scheme === 'dark' ? '-dark' : ''}${reduced ? '-reduced' : ''}.png`;
  await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'a second tap folds it again');
  // keyboard: Enter opens, focus stays on the button, Space closes
  await btn.focus();
  await page.keyboard.press('Enter');
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'Enter unfolds the why');
  check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('why-btn')), 'focus stays on the button');
  await page.keyboard.press('Space');
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'Space folds it again');
  await ctx.close();
  return errors;
};

// "Snap ik niet" (help ladder step 2): the real eng.gridbasics.voltage lesson at its band part. Block 1 has a simpler text,
// block 2 has one too (every pilot block has since 12 Dec). A tap shows the simpler text (or a plain "not yet") and records the flag at once, even offline; a second
// tap folds the panel and keeps the flag; 44 px; no horizontal scroll with the panel open; reduced motion; dark mode.
const helpSection = (width, { scheme = 'light', reduced = false, shot = false } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[help ${width}${scheme === 'dark' ? ' dark' : ''}${reduced ? ' reduced' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.voltage';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, parts: { drop: { ts: 100, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.trail-go').click();
  await page.locator('.teach-card').waitFor();
  const flags = () => page.evaluate(() => window.__app.state.unclear);
  check(Object.keys(await flags()).length === 0, 'no flag before a tap');
  // block 1 of the band part: a simpler text
  const CUR = '.reel-card:not([aria-hidden])'; // the voltage lesson is a reel: only the card on screen counts
  const btn = page.locator(`${CUR} .help-btn`);
  check(await btn.count() === 1, 'the teach screen has one "Snap ik niet" button');
  check((await btn.textContent()).trim() === 'Snap ik niet', 'the label says Snap ik niet');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); return kids.indexOf('help') > kids.indexOf('teach-text'); });
  check(order, 'the help stands under the teach text');
  const box = await btn.boundingBox();
  check(box && box.height >= 44 && box.width >= 44, `the button is a 44 px target (${box && box.width}x${box && box.height})`);
  const panelId = await btn.getAttribute('aria-controls');
  const panel = page.locator(`[id="${panelId}"]`);
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'closed at first');
  await noOverflow(page, 'band block 1, closed', check);
  await ctx.setOffline(true);
  await btn.click();
  await ctx.setOffline(false);
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'a tap opens the panel');
  const text = await panel.textContent();
  check(text.includes('Eenvoudiger gezegd') && text.includes('bandenspanning van je auto'), 'the simpler text is shown');
  check(!text.includes('Genoteerd') && !text.includes('schrijvers'), 'no note that the tap was passed on');
  let f = await flags();
  check(Object.keys(f).length === 1 && Object.values(f)[0].s === 1 && /^nl\|eng\.gridbasics\.voltage\|band\|0\|[0-9a-f]{8}$/.test(Object.keys(f)[0]), `the flag is recorded at once, offline, with s = 1 (${JSON.stringify(f)})`);
  await noOverflow(page, 'band block 1, open', check);
  if (reduced) {
    const running = await page.evaluate((id) => [...document.getElementById(id).querySelectorAll('*'), document.getElementById(id)].reduce((n, e) => n + e.getAnimations().length, 0), panelId);
    check(running === 0, `reduced motion: the panel does not animate (${running} running)`);
  }
  await page.waitForTimeout(400);
  if (shot) await page.screenshot({ path: `${out}/help-voltage-band-${width}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
  await btn.click();
  check(await btn.getAttribute('aria-expanded') === 'false' && !(await panel.isVisible()), 'a second tap folds the panel');
  check(JSON.stringify(await flags()) === JSON.stringify(f), 'and keeps the flag');
  await btn.focus();
  await page.keyboard.press('Enter');
  check(await btn.getAttribute('aria-expanded') === 'true' && await panel.isVisible(), 'Enter opens it');
  check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('help-btn')), 'focus stays on the button');
  await page.keyboard.press('Space');
  check(await btn.getAttribute('aria-expanded') === 'false', 'Space folds it');
  // block 2 of the band part
  await page.locator(`${CUR} .reel-next`).click();
  await page.waitForTimeout(100);
  const btn2 = page.locator(`${CUR} .help-btn`);
  const panel2 = page.locator(`[id="${await btn2.getAttribute('aria-controls')}"]`);
  check(await btn2.count() === 1 && await panel2.getAttribute('id') !== panelId, 'the next block has its own button and panel');
  await btn2.click();
  const t2 = await panel2.textContent();
  // since 12 Dec every block of the pilot has a simpler text, so block 2 shows one too
  check(t2.includes('Eenvoudiger gezegd') && t2.includes('gedeelde taart'), 'block 2 of the band part also shows its simpler text');
  check(!t2.includes('onderstreept woord'), 'the underlined-words line belongs to the no-simpler path and is absent here');
  f = await flags();
  check(Object.keys(f).length === 2 && Object.values(f).map((e) => e.s).sort().join() === '1,1', `the second flag has s = 1 (${JSON.stringify(f)})`);
  await noOverflow(page, 'band block 2, open', check);
  if (shot) await page.screenshot({ path: `${out}/help-voltage-band-nosimpler-${width}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).unclear);
  check(persisted && Object.keys(persisted).length === 2, 'the flags are saved on the device');
  await ctx.close();
  return errors;
};


// ---- The lesson reel: the same sample lesson served under the pilot module id ----
const CUR = '.reel-card:not([aria-hidden])';
async function openReel(page) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate(async () => {
    const { sampleModule } = await import('/tests/fixtures/micro-sample.js');
    const { normaliseModule } = await import('/src/content/courses/index.js');
    const mod = normaliseModule(sampleModule('nl'));
    window.__app.openModuleTerms = () => Promise.resolve(mod);
    window.__app.openModule = () => Promise.resolve(mod);
    window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: 'eng.sample.grid' });
  });
  await page.locator('.trail-go').click();
  await page.locator('.reel').waitFor();
}
const reelIndex = (page) => page.evaluate(() => [...document.querySelectorAll('.reel-card')].findIndex((c) => !c.hasAttribute('aria-hidden')));
// Answers the question on the card on screen with the right answer (the sample's mc and best questions); returns false when none is open.
const answerOnCard = (page) => page.evaluate(async () => {
  const { sampleLesson } = await import('/tests/fixtures/micro-sample.js');
  const l = sampleLesson('nl');
  const all = [...l.recall, ...l.practice, ...l.pre];
  const card = document.querySelector('.reel-card:not([aria-hidden])');
  const qEl = card.querySelector('.quiz-card .quiz-q, .pre-card .quiz-q');
  const opts = [...card.querySelectorAll('.opt')];
  if (!qEl || !opts.length) return false;
  const q = all.find((x) => x.q === qEl.textContent);
  (opts.find((o) => q && o.textContent === q.answer) || opts[0]).click();
  return true;
});

// The answer sheet's button goes on to the next question (no-op when no sheet is up).
const pressSheet = (page) => page.evaluate(() => { const b = document.querySelector('.reel-card:not([aria-hidden]) .sheet .btn-chunky'); if (b) b.click(); return !!b; });

// A sideways drag over the deck with the mouse: right to left goes forward, left to right goes back.
async function swipeLeft(page, { back = false } = {}) {
  const box = await page.locator('.reel').boundingBox();
  const y = box.y + box.height / 3;
  const [a, b] = back ? [box.x + 40, box.x + box.width - 40] : [box.x + box.width - 40, box.x + 40];
  await page.mouse.move(a, y);
  await page.mouse.down();
  await page.mouse.move((a + b) / 2, y, { steps: 4 });
  await page.mouse.move(b, y, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(500);
}
// The same with a finger (CDP touch events), so touch-action and the follow are the phone's.
async function touchSwipe(page, cdp, { back = false } = {}) {
  const box = await page.locator('.reel').boundingBox();
  const y = Math.round(box.y + box.height / 3);
  const [a, b] = back ? [box.x + 40, box.x + box.width - 40] : [box.x + box.width - 40, box.x + 40];
  const at = (x) => [{ x: Math.round(x), y }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(a) });
  for (let k = 1; k <= 6; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(a + ((b - a) * k) / 6) });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(500);
}

// Final review I5: the trail's resume line ("Hier was je · kaart k van n") shows whole: it wraps, it is never clipped,
// and its row keeps the trail's 84px step so the stop stays on the drawn path.
async function resumeLineWhole(page, start, check) {
  const subs = await page.evaluate(() => [...document.querySelectorAll('.trail-sub')].map((e) => ({
    text: e.textContent, sw: e.scrollWidth, cw: e.clientWidth, row: Math.round(e.closest('.trail-row').getBoundingClientRect().height),
    style: getComputedStyle(e).textOverflow + ' ' + getComputedStyle(e).whiteSpace,
  })));
  const line = subs.find((x) => x.text.startsWith(start));
  check(!!line, `the resume line "${start} …" is on the trail`);
  for (const x of subs) {
    check(x.sw <= x.cw, `"${x.text}" is cut off (${x.sw} > ${x.cw})`);
    check(!/ellipsis|nowrap/.test(x.style), `"${x.text}" may clip (${x.style})`);
    check(x.row <= 84, `the row of "${x.text}" grew to ${x.row}px: its stop leaves the path`);
  }
  // no label runs into the next row's label
  const rects = await page.evaluate(() => [...document.querySelectorAll('.trail-label')].map((l) => { const r = l.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; }));
  for (let i = 1; i < rects.length; i++) check(rects[i][0] >= rects[i - 1][1], `trail labels ${i - 1} and ${i} overlap (${rects[i - 1][1]} > ${rects[i][0]})`);
}

// Final review I5 in both languages: the resume line at 320, 360 and 390.
const trailLineSection = (width, lang) => async ({ browser, server }) => {
  const errors = [];
  const tag = `[trail ${width} ${lang}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.basics';
  const ctx = await browser.newContext({ viewport: { width, height: 740 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: '${lang}' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { push: { ts: 100, ok: true }, kwh: { ts: 101, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.lesson-trail').waitFor();
  await resumeLineWhole(page, lang === 'en' ? 'You were here' : 'Hier was je', check);
  await noOverflow(page, `${tag} trail`, check);
  await ctx.close();
  return errors;
};

// Final review I3: on the film card of eng.gridbasics.load, a sideways drag that starts on the video (its seek bar)
// belongs to the video: the card does not follow and the deck does not page. The film itself never loads here.
const filmScrubSection = (width) => async ({ browser, server }) => {
  const errors = [];
  const tag = `[film scrub ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.load';
  const done = ['kva', 'simul', 'heatpump', 'solar', 'argue'].map((id, i) => `"${id}": { "ts": ${100 + i}, "ok": true }`).join(', ');
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, hasTouch: true, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { ${done} } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  await page.route(/\.mp4(\?|$)/, () => {}); // never answered: the video element stays, no fallback to the frame
  const cdp = await ctx.newCDPSession(page);
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.trail-go').click();
  await page.locator('.reel.reel-x').waitFor();
  const at0 = await reelIndex(page);
  check(await page.locator(`${CUR}.film-card`).count() === 1, `it opens on the film card (card ${at0})`);
  const video = page.locator(`${CUR} video.film-video`);
  try { await video.waitFor({ timeout: 5000 }); } catch { check(false, 'the film card has its video'); await ctx.close(); return errors; }
  await video.scrollIntoViewIfNeeded();
  const box = await video.boundingBox();
  // across the middle of the video: headless Chromium's own control bar swallows touches before the page sees them,
  // the video's surface hands them on (with the old pager this drag paged the deck)
  const y = Math.round(box.y + box.height / 2);
  const [a, b] = [box.x + box.width - 30, box.x + 30];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(a), y }] });
  let followed = false;
  for (let k = 1; k <= 6; k++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(a + ((b - a) * k) / 6), y }] });
    followed = followed || await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); return c.classList.contains('deck-drag') || !!c.style.transform; });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(500);
  check(!followed, 'a finger drag on the video does not move the card');
  check(await reelIndex(page) === at0, 'and does not page');
  await page.mouse.move(a, y);
  await page.mouse.down();
  await page.mouse.move((a + b) / 2, y, { steps: 4 });
  await page.mouse.move(b, y, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  check(await reelIndex(page) === at0, 'a mouse drag on the video does not page');
  check(await page.evaluate(() => !document.querySelector('.reel-card:not([aria-hidden])').style.transform), 'the card is in place');
  await ctx.close();
  return errors;
};

// Deck (Task 6): the real eng.gridbasics.basics lesson with its first micro lesson done, so it opens on the second.
// Swiped right back to the first read card (the painting, Ken), then left through the second micro lesson into the
// third: a finger swipe, the question card snapping back, a swipe while the sheet is up acting as its button.
const deckSection = (width) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[deck ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'eng.gridbasics.basics';
  const ctx = await browser.newContext({ viewport: { width, height: width === 320 ? 640 : 844 }, deviceScaleFactor: 2, hasTouch: true, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' }, courses: { eng: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { push: { ts: 100, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), LESSON);
  await page.locator('.lesson-trail').waitFor();
  await resumeLineWhole(page, 'Hier was je', check);
  await page.locator('.trail-go').click();
  await page.locator('.reel.reel-x').waitFor();
  check(await page.locator('.deck-sheet').count() === 1, 'one back sheet under the stack');
  check(await reelIndex(page) === 3 && await page.locator(`${CUR}.teach-card`).count() === 1, 'it opens on the second micro lesson');
  check(await page.locator(`${CUR} .deck-scene`).count() === 0 && await page.locator(`${CUR} .deck-peek`).count() === 0, 'no painting or Ken on a later read card');
  // a short sideways mouse drag let go outside the reel: the card goes back and does not follow the hovering mouse
  {
    const box = await page.locator('.reel').boundingBox();
    const y = box.y + box.height / 3;
    const x0 = box.x + box.width - 60;
    await page.mouse.move(x0, y);
    await page.mouse.down();
    await page.mouse.move(x0 - 15, y, { steps: 3 });
    await page.mouse.move(x0 - 30, y, { steps: 3 });
    const during = await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden])').style.transform);
    await page.waitForTimeout(300);
    await page.mouse.move(x0 - 30, 4, { steps: 3 }); // up over the header, outside the reel
    await page.mouse.up();
    await page.mouse.move(box.x + 40, y, { steps: 4 }); // hover back over the reel, no button
    await page.waitForTimeout(400);
    const after = await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); return { t: c.style.transform, drag: c.classList.contains('deck-drag') }; });
    check(/translateX/.test(during), `the card follows the drag (${during})`);
    check(after.t === '' && !after.drag, `let go outside the reel, the card is back in place (${JSON.stringify(after)})`);
    check(await reelIndex(page) === 3, 'and nothing paged');
  }
  await touchSwipe(page, cdp, { back: true });
  check(await reelIndex(page) === 2, 'a right finger swipe goes back');
  await swipeLeft(page, { back: true });
  check(await reelIndex(page) === 1, 'a right mouse drag goes back to the first read card');
  check(await page.locator(`${CUR} img.deck-scene`).count() === 1, 'the painting on the first read card');
  const loaded = await page.evaluate(() => { const i = document.querySelector('.reel-card:not([aria-hidden]) img.deck-scene'); return !i ? false : new Promise((r) => (i.complete ? r(i.naturalWidth > 0) : i.addEventListener('load', () => r(true), { once: true }))); });
  check(loaded, 'the painting loads');
  check(await page.locator(`${CUR} .deck-peek img.guide`).count() === 1, 'Ken peeks on the first read card');
  check(await page.locator(`${CUR} .reel-next.btn-chunky`).isVisible(), 'the chunky Verder on a read card');
  await noOverflow(page, `${tag} first read card`, check);
  await page.screenshot({ path: `${out}/deck-${width}-read.png` });
  await touchSwipe(page, cdp);
  check(await reelIndex(page) === 2, 'a left finger swipe goes on');
  await swipeLeft(page);
  check(await reelIndex(page) === 3, 'a left mouse drag goes on');
  await swipeLeft(page);
  check(await reelIndex(page) === 4 && await page.locator(`${CUR} .quiz-q`).count() === 1, 'a left swipe to the question card');
  await swipeLeft(page);
  check(await reelIndex(page) === 4 && (await page.locator('.reel-hint').textContent()) === 'Beantwoord eerst de vraag', 'a left swipe on the unanswered question snaps back with the hint');
  check(await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden])').style.transform === ''), 'the card is back in place');
  check(await page.locator(`${CUR} .answer-sheet`).count() === 0, 'the drag answered nothing');
  // r0 (a number) and c1 (best): answered right from the module's own data
  for (let k = 0; k < 4; k++) {
    const left = await page.evaluate(async (id) => {
      const card = document.querySelector('.reel-card:not([aria-hidden])');
      const qEl = card.querySelector('.quiz-card .quiz-q');
      if (!qEl) return false;
      const mod = await window.__app.openModuleTerms('eng', 'eng.gridbasics');
      const q = [...[...mod.lessons].find((x) => x.id === id).recall, ...mod.lessons.find((x) => x.id === id).practice].find((x) => x.q === qEl.textContent);
      const num = card.querySelector('.quiz-num');
      if (num) { num.value = String(q.number); card.querySelector('.quiz-actions .btn-primary').click(); return true; }
      const opts = [...card.querySelectorAll('.opt')];
      (opts.find((o) => o.textContent === String(q.answer)) || opts[0]).click();
      return true;
    }, LESSON);
    if (!left) break;
    check(await page.locator(`${CUR} .answer-sheet`).count() === 1, 'the sheet is up after an answer');
    await swipeLeft(page);
    check(await reelIndex(page) === 4, 'a swipe while the sheet is up keeps the card');
    check(await page.locator(`${CUR} .answer-sheet`).count() === 0, 'and closes the sheet, as its button does');
  }
  check(await page.locator('.part-bar .part-done').count() === 2, 'the second micro lesson is done');
  check(await page.locator(`${CUR} .reel-next.btn-chunky`).isVisible(), 'Verder shows after the last answer');
  await page.screenshot({ path: `${out}/deck-${width}-answered.png` });
  await swipeLeft(page);
  check(await reelIndex(page) === 5 && await page.locator(`${CUR}.teach-card`).count() === 1, 'a left swipe into the third micro lesson');
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(500);
  check(await reelIndex(page) === 4, 'ArrowLeft goes back');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(500);
  check(await reelIndex(page) === 5, 'ArrowRight goes on');
  await noOverflow(page, `${tag} after the swipes`, check);
  await ctx.close();
  return errors;
};

const reelSection = (width) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[reel ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width, height: width === 320 ? 640 : 700 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await openReel(page);
  const fits = async (where) => {
    await noOverflow(page, `${tag} ${where}`, check);
    const o = await page.evaluate(() => ({ sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight }));
    check(o.sh <= o.ch, `${where}: the page scrolls, the card should fill the screen (${o.sh} > ${o.ch})`);
  };
  await fits('first card');
  check(await page.locator('.part-bar li').count() === 4 && await page.locator('.dots').count() === 0, 'one part bar of four segments and no dots');
  check(await page.locator('.part-finish').count() === 0, 'no .part-finish in the reel');
  await page.screenshot({ path: `${out}/reel-${width}-pre.png` });
  // a forward swipe (a sideways mouse drag: the deck) and a key on the unanswered guess card stay on it
  const swipeUp = () => swipeLeft(page);
  await swipeUp();
  check(await reelIndex(page) === 0, 'a forward swipe on the unanswered guess card stays on it');
  await page.keyboard.press('PageDown');
  check(await reelIndex(page) === 0 && (await page.locator('.reel-hint').textContent()) === 'Beantwoord eerst de vraag', 'PageDown on it stays and says to answer first');
  check(await answerOnCard(page), 'the guess card has options');
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 1, 'the guess is given: PageDown moves to the first read card');
  await fits('read card');
  await page.screenshot({ path: `${out}/reel-${width}-read.png` });
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 2 && await page.locator(`${CUR} .quiz-q`).count() === 1, 'the question card');
  await swipeUp();
  check(await reelIndex(page) === 2, 'a forward swipe on an unanswered question card stays on it');
  await page.keyboard.press('ArrowRight');
  check(await reelIndex(page) === 2, 'ArrowRight stays too');
  check(await page.locator(`${CUR} .reel-next`).isHidden(), 'no Verder button on a locked card');
  await answerOnCard(page);
  check(await page.locator(`${CUR} .sheet.up`).count() === 1, 'the answer sheet comes up after an answer');
  await page.waitForTimeout(700);
  check(await page.evaluate(() => {
    const b = document.querySelector('.reel-card:not([aria-hidden]) .sheet .btn-chunky');
    if (!b) return false;
    b.scrollIntoView({ block: 'nearest' });
    const r = b.getBoundingClientRect();
    const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !!e && (e === b || b.contains(e));
  }), 'the answer sheet button is not covered (the reel row sits under the sheet)');
  await pressSheet(page);
  await page.waitForTimeout(150);
  check(await page.locator(`${CUR} .quiz-done-row`).count() === 1 && await page.locator(`${CUR} .quiz-q`).count() === 1, 'one answered row above the next question');
  await fits('question card, one answered');
  await page.screenshot({ path: `${out}/reel-${width}-question.png` });
  await answerOnCard(page);
  await page.waitForTimeout(150);
  check(await page.locator('.part-bar .part-done').count() === 1, 'the segment fills when the micro lesson is done');
  await pressSheet(page);
  await page.waitForTimeout(150);
  check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('reel-next')), 'after the last sheet focus lands on Verder');
  await page.locator(`${CUR} .reel-next`).click();
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 3 && await page.locator(`${CUR} .reel-strip`).count() === 1, 'the next card opens with the strip');
  await fits('card with the strip');
  await page.screenshot({ path: `${out}/reel-${width}-strip.png` });
  // a reload opens on part 2's first card with one segment filled
  await page.reload();
  await openReel(page);
  check(await page.locator('.part-bar .part-done').count() === 1, 'one done segment after reload');
  check((await page.locator(`${CUR}`).textContent()).includes('Energie is vermogen maal tijd'), "after reload the reel is on part 2's first card");
  await fits('after reload');
  await ctx.close();
  return errors;
};

const reelReducedSection = async ({ browser, server }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`[reel reduced] ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: 360, height: 700 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[reel reduced] ${e.message}`));
  await page.goto(server.base);
  await openReel(page);
  const dur = () => page.evaluate(() => getComputedStyle(document.querySelector('.reel-track')).transitionDuration);
  check(/^0s(, 0s)*$/.test(await dur()), `no slide under reduced motion (${await dur()})`);
  await answerOnCard(page);
  await page.keyboard.press('PageDown');
  check(await reelIndex(page) === 1, 'the card changes at once');
  await ctx.close();
  return errors;
};

// Each section returns its list of errors; smoke.mjs turns every section into one step.
// Topic 2 of the speaking module (pitch), the real lesson "Wat toonhoogte is": two parts are recorded as done, so it
// resumes at the third (a teach part with its why). Five segments, two done, the why fold after the explanation and closed, no
// horizontal scroll, and a tap on "Verder" after the questions moves on without losing the done parts.
const pitchSection = (width) => async ({ browser, server }) => {
  const errors = [];
  const tag = `[pitch ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const LESSON = 'speak.voice.pitch';
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak' }, settings: { lang: 'nl' }, courses: { speak: { lessons: { '${LESSON}': { opened: 1, pre: 1, parts: { melody: { ts: 100, ok: true }, comfort: { ts: 101, ok: true } } } } } } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: id }), LESSON);
  await page.locator('.part-bar').waitFor();
  check(await page.locator('.part-bar li').count() === 5, 'five parts in the bar');
  check(await page.locator('.part-bar .part-done').count() === 2, 'two parts are done');
  await page.locator('.teach-card').waitFor();
  check(await page.locator('.teach-card .why').count() === 1 && await page.locator('.teach-card .why').isVisible(), 'the why fold is visible on the "Vlak of levendig" part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.children].map((k) => k.className.split(' ')[0]); return kids.indexOf('why') > kids.indexOf('teach-text'); });
  check(order, 'the why fold stands after the explanation');
  const wbtn = page.locator('.why-btn');
  const wpanel = page.locator(`[id="${await wbtn.getAttribute('aria-controls')}"]`);
  check(await wbtn.getAttribute('aria-expanded') === 'false' && !(await wpanel.isVisible()), 'the why fold is closed at first');
  await noOverflow(page, 'pitch lesson at the third part', check);
  await ctx.close();
  return errors;
};

export const microSections = [
  ...[320, 360, 390].map((w) => ({ name: `micro lessons at ${w} px: split lesson, finish moment, reload resumes`, run: widthSection(w) })),
  { name: 'micro lessons: reduced motion shows the finish moment settled', run: reducedSection },
  ...[320, 360, 390].map((w) => ({ name: `lesson reel at ${w} px: no scroll, the question card locks forward, the strip, reload resumes`, run: reelSection(w) })),
  { name: 'lesson reel: reduced motion changes cards without a slide', run: reelReducedSection },
  ...[320, 360, 390].map((w) => ({ name: `deck at ${w} px: swiped left through eng.gridbasics.basics, painting and Ken on the first read card, the sheet takes a swipe`, run: deckSection(w) })),
  ...[320, 360, 390].flatMap((w) => ['nl', 'en'].map((lang) => ({ name: `trail at ${w} px (${lang}): the resume line shows whole`, run: trailLineSection(w, lang) }))),
  { name: 'deck at 390 px: a drag on the film card\'s video is the video\'s, not a swipe', run: filmScrubSection(390) },
  ...[320, 390].map((w) => ({ name: `speaking topic 2 (pitch) at ${w} px: five parts, two done, the why fold after the text, no horizontal scroll`, run: pitchSection(w) })),
  ...[320, 390].map((w) => ({ name: `the why at ${w} px: visible on the voltage band part, unfolds by tap and keyboard, no horizontal scroll`, run: whySection(w) })),
  { name: 'the why in dark mode with reduced motion: the depth opens without animating', run: whySection(390, { scheme: 'dark', reduced: true }) },
  ...[320, 390].map((w) => ({ name: `Snap ik niet at ${w} px: a tap shows the simpler text or a plain "not yet" and records the flag, offline too`, run: helpSection(w, { shot: true }) })),
  { name: 'Snap ik niet in dark mode with reduced motion', run: helpSection(390, { scheme: 'dark', reduced: true, shot: true }) },
];

// Run on its own: node e2e/micro.mjs [outDir]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const require = createRequire(import.meta.url);
  let playwright;
  try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
  const out = process.argv[2] || 'e2e/out';
  fs.mkdirSync(out, { recursive: true });
  const server = await startServer();
  const browser = await playwright.chromium.launch();
  const errors = [];
  for (const s of microSections) {
    const e = await s.run({ browser, server, out });
    console.log(e.length ? 'FAIL' : 'ok  ', s.name);
    errors.push(...e);
  }
  await browser.close();
  server.stop();
  if (errors.length) { console.log('\n' + errors.join('\n')); process.exit(1); }
  console.log('ok   micro lessons and the lesson reel at 320, 360 and 390 px; reload resumes; reduced motion');
}
