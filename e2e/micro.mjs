// Lessons in a real browser at phone widths. The lesson reel runs the sample split lesson (tests/fixtures/micro-sample.js)
// under eng.gridbasics (reelSection): no horizontal scroll or page scroll, a forward swipe or key on an unanswered question
// card stays on it, a reload after part 1 resumes on part 2's first card with one segment filled, reduced motion changes
// cards without a transition. A lesson without micro lessons (wholeSection) runs one whose parts are taken off to its end.
// The flashcards (flashSection and its reduced-motion and dark siblings) play the real eng.gridbasics.balance lesson from a fresh state at
// 320, 360 and 390 px: buzz and lock, the flip, the repeat series, a reload mid-series, the end screen.
// Run: node e2e/micro.mjs [outDir] (MICRO_ONLY=<regex> runs the matching sections only). e2e/smoke.mjs runs the same sections as steps (microSections).
import { startServer } from './serve.mjs';
import { cardStill } from './still.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const SKIP_WELCOME = `try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, settings: { lang: 'nl' } })); } catch {}`;

async function noOverflow(page, where, check) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  check(o.sw <= o.cw, `${where}: horizontal scroll (${o.sw} > ${o.cw})`);
}

// A lesson part that starts a drill, through the real app: every way out of the round leads back to the lesson, an
// ordinary round still ends on home, a reload reopens the lesson, a finished round counts once. The drill sits in the
// first part of speak.voice.pace here (served from memory), so the module loads after a reload too.
const drillSection = async ({ browser, server }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`drill: ${msg}`); };
  for (const l of ['nl', 'en']) {
    const file = `src/content/courses/speak/voice.${l}.js`;
    const src = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace('export default', 'const M =');
    server.fake(`/${file}`, `${src}\nconst P = M.lessons[0].parts[0]; delete P.voice; P.drill = { id: 'real', promptId: 'work:w01' };\nexport default M;`);
  }
  const ctx = await browser.newContext({ viewport: { width: 360, height: 720 }, serviceWorkers: 'block' });
  try {
    await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', drillVisit: { subject: 'speak', moduleId: 'speak.voice', lessonId: 'speak.voice.pace', partId: 'words', guesses: ['x'], done: false, pending: true, ts: Date.now() } }, settings: { lang: 'nl' } })); } catch {}`);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`drill: ${e.message}`));
    const ready = () => page.waitForFunction(() => window.__app);
    const screen = () => page.evaluate(() => document.getElementById('app').dataset.screen);
    const rounds = () => page.evaluate(() => window.__app.state.history.length);
    const start = page.locator('.drill-start');
    const cross = page.locator('.round-top .icon-btn');
    const open = async () => { await start.click(); await page.locator('.intro-card').waitFor(); };
    const say = () => page.evaluate(async () => {
      const { drillPrompt } = await import('/src/core/lessondrill.js');
      window.__app.go('feedback', { prompt: drillPrompt({ id: 'real', promptId: 'work:w01' }, window.__app.content), transcript: 'een twee drie vier vijf zes zeven acht', durationS: 20, targetS: 60, mode: 'type', audio: null });
    });
    await page.goto(server.base);
    await start.waitFor(); // a round left halfway: the start opens its lesson
    await noOverflow(page, 'drill card', check);
    await open(); await cross.click(); await start.waitFor();
    await open(); await page.goBack(); await start.waitFor();
    await open(); await page.reload(); await ready(); await start.waitFor();
    check(await rounds() === 0, 'a round broken off is not saved');
    await open(); await say(); await page.goBack(); await page.locator('.drill-done').waitFor();
    check(await rounds() === 1, 'a finished round counts once');
    await page.evaluate(() => window.__app.go('home'));
    await page.evaluate(() => window.__app.startDrill('real'));
    await cross.click();
    check(await screen() === 'home', 'an ordinary round ends on home');
    // left through a shared link, then home: the next start stays home
    await page.evaluate(() => { const s = window.__app.state; window.__app.setState({ ...s, ui: { ...s.ui, drillVisit: { ...s.ui.drillVisit, pending: true, ts: Date.now() } } }); });
    await page.goto(`${server.base}?c=real.work:w02.nl`); await ready(); await cross.click();
    await page.reload(); await ready(); await page.waitForTimeout(300);
    check(await screen() === 'home', 'after a link and home the next start is home');
    // speak.voice without a drill keeps its own "Say it" text
    await page.evaluate(() => window.__app.startSayIt('speak', 'speak.voice', 'speak.voice.pause'));
    await page.locator('.intro-card').waitFor();
    check(await screen() === 'round', 'speak.voice keeps "Explain it out loud"');
  } catch (e) { check(false, e.message.split('\n')[0]); } finally {
    await ctx.close();
    for (const l of ['nl', 'en']) { const file = `src/content/courses/speak/voice.${l}.js`; server.fake(`/${file}`, fs.readFileSync(new URL(`../${file}`, import.meta.url))); }
  }
  return errors;
};

// A lesson without micro lessons (none is left; the parts are taken off a loaded one): one deck from the guess to the end. Every card fits the screen, only the card
// itself scrolls, a locked card stays, the steps above it fill and lead back, what is stored is one passed lesson, and the
// phone's back button leaves the lesson.
const WHOLE = 'perf.conversation.dialogue';
const wholeSection = ({ width, height = width > 400 ? 820 : 740, scheme = 'light', lang = 'nl', reduced = false, big = 1 }) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `whole-${width}-${scheme}-${lang}${big > 1 ? `-${Math.round(big * 100)}` : ''}${reduced ? '-still' : ''}`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', serviceWorkers: 'block' });
  try {
    await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'perf', swipeSeen: true, andonIntro: true }, settings: { lang: '${lang}' } })); } catch {}`);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    if (big > 1) await page.evaluate((by) => {
      const root = document.documentElement;
      for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) {
        const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`));
        if (v) root.style.setProperty(`--text-${k}`, `${v * by}px`);
      }
    }, big);
    await page.evaluate(async (id) => { for (const l of ['nl', 'en']) delete (await window.__app.openModule('perf', 'perf.conversation', l)).lessons.find((x) => x.id === id).parts; }, WHOLE);
    const go = () => page.evaluate((id) => window.__app.go('lesson', { subject: 'perf', moduleId: 'perf.conversation', lessonId: id }), WHOLE);
    const card = page.locator('.screen.lesson .reel-card.deck-top');
    const screen = () => page.evaluate(() => document.getElementById('app').dataset.screen);
    await go();
    await card.waitFor();
    check(await page.locator('.lesson-trail').count() === 0, 'a trail for a lesson in one piece');
    await page.goBack();
    await page.waitForFunction(() => document.getElementById('app').dataset.screen !== 'lesson', null, { timeout: 5000 });
    await go();
    await card.waitFor();
    const segs = () => page.locator('.part-bar li').evaluateAll((els) => els.map((e) => e.className.replace('part part-', '')).join(' '));
    const seen = [];
    let shots = 0;
    const look = async (what) => {
      await cardStill(page);
      await noOverflow(page, `${tag} ${what}`, check);
      const o = await card.evaluate((e) => {
        const head = document.querySelector('.round-head, .round-top').getBoundingClientRect();
        const r = e.getBoundingClientRect();
        const small = [...e.querySelectorAll('button')].filter((b) => b.offsetParent && b.getBoundingClientRect().height && !b.classList.contains('term')).filter((b) => b.getBoundingClientRect().height < 43.5).map((b) => b.className);
        return { side: e.scrollWidth - e.clientWidth, page: document.documentElement.scrollHeight - innerHeight, under: head.bottom - r.top, bottom: r.bottom - innerHeight, small, text: e.innerText };
      });
      check(o.side <= 1, `${what}: the card scrolls sideways by ${o.side}px`);
      check(o.page <= 1, `${what}: the page scrolls by ${o.page}px, the card should fill the screen`);
      check(o.under <= 1, `${what}: the header lies ${Math.round(o.under)}px over the card`);
      check(o.bottom <= 1, `${what}: the card runs ${Math.round(o.bottom)}px off the screen`);
      check(!o.small.length, `${what}: lower than 44 px: ${o.small.join(' | ')}`);
      check(!/(?<![A-Za-z])(null|undefined|NaN)/.test(o.text), `${what}: stray null/undefined/NaN`);
      shots += 1;
      await page.screenshot({ path: `${out}/${tag}-${String(shots).padStart(2, '0')}-${what}.png` });
    };
    const kind = () => card.evaluate((c) => (c.classList.contains('reel-done') ? 'done' : c.classList.contains('opener-card') ? 'opener' : c.querySelector('.fc-turn') ? 'turn' : c.classList.contains('pre-card') ? (c.querySelector('.fc-front') ? 'guess' : 'guessed') : c.querySelector('.fc-front .quiz-q') ? 'question' : c.querySelector('.fc-back') ? 'back' : c.classList.contains('example-card') ? 'example' : 'read'));
    const answer = (wrong) => page.evaluate(async ([id, l, miss]) => {
      const { quizFor } = await import('/src/ui/lesson.js');
      const mod = await window.__app.openModuleTerms('perf', 'perf.conversation');
      const lesson = mod.lessons.find((x) => x.id === id);
      const face = document.querySelector('.screen.lesson .deck-top .fc-front');
      const text = face.querySelector('.quiz-q').textContent;
      const q = [...quizFor(window.__app.t, lesson, mod, mod.lessons.flatMap((x) => x.terms || [])), ...mod.lessons.flatMap((x) => x.recall), ...lesson.pre].find((x) => x.q === text);
      if (!q) throw new Error(`unknown question ${text}`);
      const num = face.querySelector('.quiz-num');
      if (num) { num.value = String(miss ? q.number + 1000 : q.number); num.dispatchEvent(new Event('input', { bubbles: true })); face.querySelector('.btn-primary').click(); } else [...face.querySelectorAll('.opt')].find((o) => (o.textContent === q.answer) !== miss && !o.disabled).click();
    }, [WHOLE, lang, wrong]);
    let missed = false;
    for (let i = 0; i < 60; i++) {
      const k = await kind();
      seen.push(k);
      if (!seen.slice(0, -1).includes(k) || k === 'done') await look(k); else { await cardStill(page); await noOverflow(page, `${tag} ${k} ${i}`, check); }
      if (k === 'done') break;
      if (k === 'guess' || k === 'question' || k === 'turn') { // locked: a swipe and a key leave him where he is
        await swipeLeft(page);
        await page.keyboard.press('ArrowRight');
        check(await kind() === k, `the ${k} card let him past without an answer`);
      }
      if (k === 'guess') { const o = card.locator('.opt').first(); if (await o.count()) await o.click(); else { await card.locator('.quiz-num').fill('1'); await card.locator('.pre-next').click(); } await card.locator('.fc-guess').waitFor(); await look('guess-back'); }
      if (k === 'turn') { await card.locator('.fc-turn').click(); await card.locator('.fc-back').waitFor(); await look('example-back'); }
      if (k === 'question') {
        if (!missed) { missed = true; await answer(true); await page.waitForTimeout(500); check(await kind() === 'question', 'a wrong answer turned the card'); await look('question-miss'); }
        await answer(false);
        await card.locator('.fc-back').waitFor();
        if (!seen.includes('back')) { await look('back'); seen.push('back'); }
      }
      if (i % 2) await swipeLeft(page); else await card.locator('.reel-next').click();
      await page.waitForTimeout(700);
      if ((k === 'read' || k === 'example') && await kind() === k && big > 1) { // a long card scrolls first
        await card.evaluate((e) => { e.scrollTop = e.scrollHeight; });
      }
    }
    check(seen.at(-1) === 'done', `the lesson does not end: ${seen.join(' ')}`);
    check(await segs() === 'done done done done', `the steps at the end: ${await segs()}`);
    const rec = await page.evaluate((id) => ({ ...window.__app.state.courses.perf.lessons[id], xp: window.__app.state.xp }), WHOLE);
    check(rec.passed && rec.read && !rec.parts && !rec.again && rec.xp === 20, `stored: ${JSON.stringify(rec)}`);
    // back to a step from the end, and out with the cross
    await page.locator('.part-bar .part-jump').nth(1).click();
    await page.waitForTimeout(700);
    check(await card.evaluate((c) => c.classList.contains('teach-card')), 'the second step leads back to the reading');
    await page.locator('.round-top .icon-btn').first().click();
    check(await screen() !== 'lesson', 'the cross leaves the lesson');
  } catch (e) { check(false, e.message.split('\n')[0]); } finally { await ctx.close(); }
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
  check(await why.count() === 1 && await page.locator('.why-btn').isVisible(), 'the why fold is visible on the voltage band part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.querySelectorAll('.teach-text, .why, .help')].map((k) => k.className.split(' ')[0]); const w = kids.indexOf('why'); return w > kids.indexOf('teach-text') && (kids.indexOf('help') < 0 || w < kids.indexOf('help')); });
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
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.querySelectorAll('.teach-text, .why, .help')].map((k) => k.className.split(' ')[0]); return kids.indexOf('help') > kids.indexOf('teach-text'); });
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
// Answers the question on the card on screen with the right answer (the sample's mc and best questions) and waits for the
// card to flip to its back; returns false when no question is open.
const answerOnCard = async (page) => {
  const ok = await page.evaluate(async () => {
    const { sampleLesson } = await import('/tests/fixtures/micro-sample.js');
    const l = sampleLesson('nl');
    const all = [...l.recall, ...l.practice, ...l.pre];
    const card = document.querySelector('.reel-card:not([aria-hidden])');
    const front = card.querySelector('.fc-front');
    const qEl = front && front.querySelector('.quiz-q');
    const opts = front ? [...front.querySelectorAll('.opt')] : [];
    if (!qEl || !opts.length) return false;
    const q = all.find((x) => x.q === qEl.textContent);
    (opts.find((o) => q && o.textContent === q.answer) || opts[0]).click();
    return true;
  });
  if (ok) await page.locator(`${CUR} .fc-back`).waitFor();
  return ok;
};

// Verder on the card on screen: the next question of the card, or the next card (no-op when it is hidden).
const pressNext = (page) => page.evaluate(() => { const b = document.querySelector('.reel-card:not([aria-hidden]) .reel-next'); const ok = !!b && !b.hidden; if (ok) b.click(); return ok; });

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
  // the once-only swipe hint moves the whole card to and fro (deck-nudge): a press then can land beside the video, on
  // the card below, and rightly turns the card. So wait until the card lies still, and measure again
  await cardStill(page);
  const now = await video.boundingBox();
  const y2 = Math.round(now.y + now.height / 2);
  const under = await page.evaluate(([px, py]) => { const e = document.elementFromPoint(px, py); return e ? `${e.tagName}.${e.className}` : 'nothing'; }, [a, y2]);
  check(under.startsWith('VIDEO'), `the press lands on the video (${under})`);
  await page.mouse.move(a, y2);
  await page.mouse.down();
  await page.mouse.move((a + b) / 2, y2, { steps: 4 });
  await page.mouse.move(b, y2, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  check(await reelIndex(page) === at0, `a mouse drag on the video does not page (video at ${Math.round(box.y)}, then ${Math.round(now.y)}; under the pointer: ${under})`);
  check(await page.evaluate(() => !document.querySelector('.reel-card:not([aria-hidden])').style.transform), 'the card is in place');
  await ctx.close();
  return errors;
};

// Deck (Task 6): the real eng.gridbasics.basics lesson with its first micro lesson done, so it opens on the second.
// Swiped right back to the first read card (the painting, Ken), then left through the second micro lesson into the
// third (cards: 0 guess, 1 read, 2 model card, 3 question, 4 read, 5 question, 6 read): a finger swipe, the question card snapping back, a swipe while the sheet is up acting as its button.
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
  check(await reelIndex(page) === 4 && await page.locator(`${CUR}.teach-card`).count() === 1, 'it opens on the second micro lesson');
  check(await page.locator(`${CUR} .deck-scene`).count() === 0 && await page.locator(`${CUR} .deck-peek`).count() === 0, 'no painting or Ken on a later read card');
  // the whole card is in view: the home stack's margin once pushed its lower edge out of the reel (v795)
  await cardStill(page);
  const edge = await page.evaluate(() => { const r = document.querySelector('.reel.reel-x').getBoundingClientRect(); const c = document.querySelector('.reel-card:not([aria-hidden])').getBoundingClientRect(); return { top: c.top - r.top, bottom: r.bottom - c.bottom, screen: innerHeight - c.bottom }; });
  check(edge.top >= 8 && edge.bottom >= 8 && edge.screen >= 8, `the card's upper and lower edge are in view (${JSON.stringify(edge)})`);
  // the header of the card: a tap on the title or the place never jumps back to a finished micro lesson, it shows a cut title whole
  {
    const over = await page.evaluate(() => {
      const box = document.querySelector('.round-head .part-bar').getBoundingClientRect();
      const top = document.querySelector('.round-title').getBoundingClientRect().top;
      const out = [];
      for (let y = Math.ceil(top) + 1; y < box.top - 1; y += 2) for (let x = box.left + 2; x < box.right; x += 6) if (document.elementFromPoint(x, y)?.closest('.part-bar-wrap')) out.push([x, y]);
      const card = document.querySelector('.reel-card:not([aria-hidden])').getBoundingClientRect();
      const jump = document.querySelector('.part-jump').getBoundingClientRect();
      let high = 0;
      for (let y = box.top; y < card.bottom && document.elementFromPoint(jump.left + jump.width / 2, y)?.closest('.part-jump'); y += 1) high += 1;
      return { words: out.length, high, inCard: Math.round(box.top + high - card.top) };
    });
    check(over.words === 0, `the progress line takes taps on the words above it (${over.words} points)`);
    check(over.high >= 24 && over.inCard <= 4, `the tap area of the line is 24 px or more and ends at the card's edge (${JSON.stringify(over)})`);
    await page.locator('.round-title').click();
    const open = await page.evaluate(async () => { await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const t = document.querySelector('.round-title'); const c = document.querySelector('.reel-card:not([aria-hidden])').getBoundingClientRect(); return { cut: t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1, below: innerHeight - c.bottom, page: document.documentElement.scrollHeight - innerHeight }; });
    check(!open.cut && open.below >= 8 && open.page <= 0, `a tap shows the whole title and the card still fits (${JSON.stringify(open)})`);
    check(await reelIndex(page) === 4, 'a tap on the title stays on this card');
    await page.locator('.round-title').click();
  }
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
    check(await reelIndex(page) === 4, 'and nothing paged');
  }
  await touchSwipe(page, cdp, { back: true });
  check(await reelIndex(page) === 3, 'a right finger swipe goes back');
  await swipeLeft(page, { back: true });
  check(await reelIndex(page) === 2 && await page.locator(`${CUR} .teach-text`).count() === 0 && await page.locator(`${CUR} img.deck-scene`).count() === 0, 'a right mouse drag goes back to the model card, which has no painting');
  await swipeLeft(page, { back: true });
  check(await reelIndex(page) === 1, 'a right mouse drag goes back to the first read card');
  check(await page.locator(`${CUR} img.deck-scene`).count() === 1, 'the painting on the first read card');
  const loaded = await page.evaluate(() => { const i = document.querySelector('.reel-card:not([aria-hidden]) img.deck-scene'); return !i ? false : new Promise((r) => (i.complete ? r(i.naturalWidth > 0) : i.addEventListener('load', () => r(true), { once: true }))); });
  check(loaded, 'the painting loads');
  check(await page.locator(`${CUR} .deck-peek img.guide`).count() === 1, 'Ken peeks on the first read card');
  // minimal buttons (Merijn, 23 Dec): two small arrows, always there, without a word, a fill, a border or a line
  await cardStill(page);
  const quiet = await page.evaluate(() => {
    const card = document.querySelector('.reel-card:not([aria-hidden])');
    const row = card.querySelector('.reel-row'); const b = card.querySelector('.reel-next');
    const cs = getComputedStyle(b); const rs = getComputedStyle(row); const r = b.getBoundingClientRect();
    return { w: r.width, h: r.height, row: row.getBoundingClientRect().height, bg: cs.backgroundColor, border: cs.borderTopColor, line: rs.borderTopWidth, text: row.textContent.trim(), label: b.getAttribute('aria-label') };
  });
  check(quiet.w >= 44 && quiet.h >= 44 && quiet.row <= 40, `a 44 px tap area in a low row (${JSON.stringify(quiet)})`);
  check(quiet.bg === 'rgba(0, 0, 0, 0)' && quiet.border === 'rgba(0, 0, 0, 0)' && quiet.line === '0px' && quiet.text === '', `no block, border, line or word (${JSON.stringify(quiet)})`);
  check(quiet.label === 'Volgende kaart', 'a screen reader finds "Volgende kaart"');
  await page.locator(`${CUR} .teach-text`).first().click();
  check(await reelIndex(page) === 1, 'a tap on a read card does nothing');
  await noOverflow(page, `${tag} first read card`, check);
  await page.screenshot({ path: `${out}/deck-${width}-read.png` });
  await touchSwipe(page, cdp);
  check(await reelIndex(page) === 2, 'a left finger swipe goes on to the model card');
  await touchSwipe(page, cdp);
  check(await reelIndex(page) === 3, 'a left finger swipe goes on past the model card');
  await swipeLeft(page);
  check(await reelIndex(page) === 4, 'a left mouse drag goes on');
  await swipeLeft(page);
  check(await reelIndex(page) === 5 && await page.locator(`${CUR} .quiz-q`).count() === 1, 'a left swipe to the question card');
  await swipeLeft(page);
  check(await reelIndex(page) === 5 && (await page.locator('.reel-hint').textContent()) === 'Beantwoord eerst de vraag', 'a left swipe on the unanswered question snaps back with the hint');
  check(await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden])').style.transform === ''), 'the card is back in place');
  check(await page.locator(`${CUR} .fc-back`).count() === 0, 'the drag answered nothing');
  // r0 (a number) and c1 (best): answered right from the module's own data. Each answer flips the card to its back; a left
  // swipe on the flipped card brings the next question, or on the last one the next card.
  for (let k = 0; k < 6; k++) {
    const left = await page.evaluate(async (id) => {
      const card = document.querySelector('.reel-card:not([aria-hidden])');
      const qEl = card.querySelector('.fc-front .quiz-q');
      if (!qEl) return null;
      const mod = await window.__app.openModuleTerms('eng', 'eng.gridbasics');
      const q = [...[...mod.lessons].find((x) => x.id === id).recall, ...mod.lessons.find((x) => x.id === id).practice].find((x) => x.q === qEl.textContent);
      const cnt = card.querySelector('.fc-front .fc-count');
      const m = cnt ? /(\d+)\D+(\d+)\s*$/.exec(cnt.textContent) : null;
      const last = !m || m[1] === m[2];
      const num = card.querySelector('.fc-front .quiz-num');
      if (num) { num.value = String(q.number); card.querySelector('.fc-front .quiz-check').click(); return { last, num: true }; }
      const opts = [...card.querySelectorAll('.fc-front .opt')];
      (opts.find((o) => o.textContent === String(q.answer)) || opts[0]).click();
      return { last, num: false };
    }, LESSON);
    if (!left) break;
    await page.locator(`${CUR} .fc-back`).waitFor();
    check(await page.locator(`${CUR} .fc-back[data-result]`).count() === 1, 'the card is flipped to its back after an answer');
    check(await page.locator(`${CUR} .reel-next:visible`).count() === 1 && await page.locator(`${CUR} .reel-next.btn-chunky`).count() === 0, 'one quiet way on from the flipped card');
    if (left.last) await cardStill(page);
    if (left.last) await page.screenshot({ path: `${out}/deck-${width}-answered.png` });
    await swipeLeft(page);
    if (left.last) {
      check(await reelIndex(page) === 6, 'a left swipe on the last flipped card brings the next card');
      break;
    }
    check(await reelIndex(page) === 5 && await page.locator(`${CUR} .fc-front .quiz-q`).count() === 1, 'a left swipe on a flipped card brings the next question');
  }
  check(await page.locator('.part-bar .part-done').count() === 2, 'the second micro lesson is done');
  check(await reelIndex(page) === 6 && await page.locator(`${CUR}.teach-card`).count() === 1, 'the last swipe went into the third micro lesson');
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(500);
  check(await reelIndex(page) === 5, 'ArrowLeft goes back');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(500);
  check(await reelIndex(page) === 6, 'ArrowRight goes on');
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
  await cardStill(page);
  await page.screenshot({ path: `${out}/reel-${width}-pre.png` });
  // a forward swipe (a sideways mouse drag: the deck) and a key on the unanswered guess card stay on it
  const swipeUp = () => swipeLeft(page);
  await swipeUp();
  check(await reelIndex(page) === 0, 'a forward swipe on the unanswered guess card stays on it');
  await page.keyboard.press('PageDown');
  check(await reelIndex(page) === 0 && (await page.locator('.reel-hint').textContent()) === 'Beantwoord eerst de vraag', 'PageDown on it stays and says to answer first');
  check(await answerOnCard(page), 'the guess card has options');
  check((await page.locator(`${CUR} .fc-back`).textContent()).includes('Jouw gok'), 'the guess flips to "Jouw gok"');
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 1, 'the guess is given: PageDown moves to the first read card');
  await fits('read card');
  await cardStill(page);
  await page.screenshot({ path: `${out}/reel-${width}-read.png` });
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 2 && await page.locator(`${CUR} .quiz-q`).count() === 1, 'the question card');
  await swipeUp();
  check(await reelIndex(page) === 2, 'a forward swipe on an unanswered question card stays on it');
  await page.keyboard.press('ArrowRight');
  check(await reelIndex(page) === 2, 'ArrowRight stays too');
  check(await page.locator(`${CUR} .reel-next`).isHidden(), 'no arrow on a locked card');
  await answerOnCard(page);
  check(await page.locator(`${CUR} .fc-back`).count() === 1, 'the card flips to its back after an answer');
  check(await page.locator(`${CUR} .reel-next:visible`).count() === 1 && (await page.locator(`${CUR} .reel-next`).textContent()).trim() === '', 'one arrow without a word in the card');
  await cardStill(page);
  check(await page.evaluate(() => {
    const b = document.querySelector('.reel-card:not([aria-hidden]) .reel-next');
    if (!b) return false;
    b.scrollIntoView({ block: 'nearest' });
    const r = b.getBoundingClientRect();
    const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !!e && (e === b || b.contains(e));
  }), 'the arrow is not covered');
  await fits('question card, flipped');
  await pressNext(page);
  await page.locator(`${CUR} .fc-front .quiz-q`).waitFor();
  check((await page.locator(`${CUR} .fc-count`).textContent()).trim() === 'Vraag 2 van 2' && await page.locator(`${CUR} .quiz-done-row`).count() === 0, 'the arrow brings question 2 of 2, with no answered row above it');
  await fits('question card, second question');
  await cardStill(page);
  await page.screenshot({ path: `${out}/reel-${width}-question.png` });
  await answerOnCard(page);
  check(await page.locator('.part-bar .part-done').count() === 1, 'the segment fills when the micro lesson is done');
  await page.locator(`${CUR} .reel-next`).click();
  await page.waitForTimeout(350);
  check(await reelIndex(page) === 3 && await page.locator(`${CUR} .reel-strip`).count() === 0, 'the next card opens without a strip');
  await fits('next card');
  await cardStill(page);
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

// ---- Flashcards (the lesson question flow) on the real eng.gridbasics.balance lesson, fresh state ----
const BAL = 'eng.gridbasics.balance';

// Opens the lesson (past the level opener once) on its trail; start = press the trail's button to open the reel.
async function openBalance(page, { start = true } = {}) {
  await page.waitForFunction(() => window.__app);
  await page.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: id }), BAL);
  await page.locator('.trail-go').waitFor();
  // The level opener is card 0 of the deck, the first time only: past it once, then back on the trail.
  await page.locator('.trail-go').click();
  await page.locator('.reel').waitFor();
  if (await page.locator('.opener-card').count()) await page.locator('.opener-card .reel-next').click();
  await page.locator('.round-top .icon-btn').click();
  await page.locator('.trail-go').waitFor();
  if (start) {
    await page.locator('.trail-go').click();
    await page.locator('.reel').waitFor();
  }
}

// What the card on screen is doing: pre (a guess to give), front (a question), open (the faded example's front),
// back (any flipped face, the guess back included), read (a text card), done (the end screen).
const cardState = (page) => page.evaluate(() => {
  const c = document.querySelector('.reel-card:not([aria-hidden])');
  if (!c) return 'none';
  if (c.classList.contains('reel-done')) return 'done';
  const has = (s) => !!c.querySelector(s);
  if (has('.fc-back')) return 'back';
  if (c.classList.contains('pre-card')) return has('.fc-front') ? 'pre' : 'read';
  if (has('.fc-open')) return 'open';
  if (has('.fc-front')) return 'front';
  return 'read';
});

// The kind of the question on the front: mc, num, order, match, all, gap.
const frontInfo = (page) => page.evaluate(() => {
  const c = document.querySelector('.reel-card:not([aria-hidden])');
  const f = c.querySelector('.fc-front');
  const q = f.querySelector('.quiz-q');
  const kind = f.querySelector('.quiz-num') ? 'num' : f.querySelector('.kind-order') ? 'order' : f.querySelector('.kind-match') ? 'match'
    : f.querySelector('.kind-all') ? 'all' : f.querySelector('.kind-gap') ? 'gap' : 'mc';
  const cnt = f.querySelector('.fc-count');
  return {
    kind, q: q ? q.textContent : '', again: c.classList.contains('again-card'), hint: !!f.querySelector('.quiz-hint-btn'),
    count: cnt ? cnt.textContent.trim() : '', idx: [...document.querySelectorAll('.reel-card')].indexOf(c),
  };
});

// Answers the question on the front from the module's own data. mode: 'right', 'miss' (one wrong try on a choice question,
// then right) or 'wrong' (one wrong try only). Waits for the back unless mode is 'wrong'.
async function answerQ(page, mode = 'right') {
  const r = await page.evaluate(async (mode) => {
    const mod = await window.__app.openModuleTerms('eng', 'eng.gridbasics');
    const all = mod.lessons.flatMap((l) => [...(l.pre || []), ...(l.recall || []), ...(l.practice || [])]);
    const card = document.querySelector('.reel-card:not([aria-hidden])');
    const front = card.querySelector('.fc-front');
    const qEl = front.querySelector('.quiz-q');
    const q = all.find((x) => x.q === qEl.textContent);
    if (!q) return { err: `no data for "${qEl.textContent}"` };
    const check = () => front.querySelector('.quiz-check').click();
    const item = (root, sel, text) => [...root.querySelectorAll(sel)].find((e) => ((e.querySelector('.opt-text, .item') || e).textContent) === text);
    if (front.querySelector('.quiz-num')) {
      const num = front.querySelector('.quiz-num');
      num.value = String(q.number);
      num.dispatchEvent(new Event('input', { bubbles: true }));
      check();
      return { kind: 'num' };
    }
    if (front.querySelector('.kind-order')) {
      for (const it of q.items) item(front, '.order-pool .order-item', it).click();
      check();
      return { kind: 'order' };
    }
    if (front.querySelector('.kind-match')) {
      for (const [l, r] of q.pairs) {
        item(front.querySelector('.match-col:nth-child(1)'), '.match-item:not(.paired)', l).click();
        item(front.querySelector('.match-col:nth-child(2)'), '.match-item:not(.paired)', r).click();
      }
      check();
      return { kind: 'match' };
    }
    if (front.querySelector('.kind-all')) {
      for (const o of q.answers) item(front, '.opt-tick', o).click();
      check();
      return { kind: 'all' };
    }
    if (front.querySelector('.kind-gap')) {
      const input = front.querySelector('.gap-input');
      const ans = Array.isArray(q.answer) ? q.answer[0] : q.answer;
      if (input) { input.value = String(ans); input.dispatchEvent(new Event('input', { bubbles: true })); } else item(front, '.gap-chip', String(ans)).click();
      check();
      return { kind: 'gap' };
    }
    const opts = [...front.querySelectorAll('.opt')];
    const right = opts.find((o) => o.textContent === String(q.answer));
    const wrong = opts.find((o) => o !== right && o.getAttribute('aria-disabled') !== 'true' && !o.classList.contains('struck'));
    if (mode === 'wrong-index') return { kind: 'mc', index: opts.indexOf(wrong), right: opts.indexOf(right) };
    if (mode === 'wrong' || mode === 'miss') wrong.click();
    if (mode !== 'wrong') right.click();
    return { kind: 'mc' };
  }, mode);
  if (r.err) throw new Error(r.err);
  if (mode === 'right' || mode === 'miss') await page.locator(`${CUR} .fc-back`).waitFor();
  return r;
}

// Layout facts of the card on screen, for check 2: its bottom edge, sideways room, and every option scrolled into view
// in turn against the card's top and the top of the row that sticks to its bottom.
const layoutOf = (page) => cardStill(page).then(() => page.evaluate(() => {
  const card = document.querySelector('.reel-card:not([aria-hidden])');
  const cr = card.getBoundingClientRect();
  const row = card.querySelector('.reel-row');
  const rowTop = () => (row ? row.getBoundingClientRect().top : cr.bottom);
  const doc = document.documentElement;
  const opts = [...card.querySelectorAll('.fc-front .opt')];
  const out = {
    bottom: cr.bottom, vh: window.innerHeight, cardSW: card.scrollWidth, cardCW: card.clientWidth, docSW: doc.scrollWidth, docCW: doc.clientWidth,
    cardTop: cr.top, rowTop: rowTop(), n: opts.length, first: null, bad: [],
  };
  card.scrollTop = 0;
  if (opts[0]) { const b = opts[0].getBoundingClientRect(); out.first = { top: b.top, bottom: b.bottom }; }
  for (const o of opts) {
    o.scrollIntoView({ block: 'nearest' });
    const b = o.getBoundingClientRect();
    if (b.top < cr.top - 0.5 || b.bottom > rowTop() + 0.5) out.bad.push({ text: o.textContent.slice(0, 40), top: Math.round(b.top), bottom: Math.round(b.bottom), cardTop: Math.round(cr.top), rowTop: Math.round(rowTop()), h: Math.round(b.height) });
  }
  card.scrollTop = 0;
  return out;
}));

async function checkLayout(page, w, label, check) {
  const l = await layoutOf(page);
  check(l.bottom <= l.vh + 0.5, `${label}: the card's bottom edge (${Math.round(l.bottom)}) is outside the viewport (${l.vh})`);
  check(l.cardSW <= l.cardCW, `${label}: the card scrolls sideways (${l.cardSW} > ${l.cardCW})`);
  check(l.docSW <= l.docCW, `${label}: the page scrolls sideways (${l.docSW} > ${l.docCW})`);
  if (w === 390 && l.first) check(l.first.top >= l.cardTop - 0.5 && l.first.bottom <= l.rowTop + 0.5, `${label}: the first option is not fully in view without scrolling (${JSON.stringify({ ...l.first, cardTop: l.cardTop, rowTop: l.rowTop })})`);
  check(l.bad.length === 0, `${label}: an option cannot be brought fully between the card top and the row: ${JSON.stringify(l.bad)}`);
}

// Plays the lesson from where it stands. hooks.front(info) runs on every question front and answers 'right' (default),
// 'miss', or 'stop' (the caller takes over); hooks.open() runs on the faded example's front (default: turn it over).
async function play(page, hooks = {}) {
  for (let n = 0; n < 300; n++) {
    const k = await cardState(page);
    if (k === 'done') return k;
    if (hooks.until && hooks.until(k)) return k;
    if (k === 'pre') {
      await answerQ(page, 'right'); // a guess: the first option
    } else if (k === 'front') {
      const info = await frontInfo(page);
      const act = hooks.front ? await hooks.front(info) : 'right';
      if (act === 'stop') return k;
      await answerQ(page, act);
    } else if (k === 'open') {
      if (hooks.open) await hooks.open();
      else await page.locator(`${CUR} .fc-turn`).click();
      await page.locator(`${CUR} .fc-open-back`).waitFor();
    } else {
      if (!(await pressNext(page))) throw new Error(`stuck on a ${k} card without a visible Verder: ${(await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden])').outerHTML)).replace(/<p class="quiz-q">.*?<\/p>/, "").slice(-900)}`);
      await page.waitForTimeout(420);
    }
  }
  throw new Error('the lesson did not finish');
}

const accentOf = (page) => page.evaluate(() => {
  const p = document.createElement('i');
  p.style.color = 'var(--accent)';
  document.body.append(p);
  const c = getComputedStyle(p).color;
  p.remove();
  return c;
});
const xpNow = (page) => page.evaluate(() => window.__app.state.xp || 0);

const flashSection = (width) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[flash ${width}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const height = width === 320 ? 640 : width === 360 ? 700 : 844;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: true, serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
  try {
    await page.goto(server.base);
    await openBalance(page);
    const shot = async (name) => { await cardStill(page); await page.screenshot({ path: `${out}/flash-${width}-${name}.png` }); };
    const seen = new Set();
    const lay = async (info, label) => {
      const key = `${info.idx}|${info.q}|${label}`;
      if (seen.has(key)) return;
      seen.add(key);
      await checkLayout(page, width, `${label} "${info.q.slice(0, 30)}"`, check);
    };

    // 1. the guess card
    check(await cardState(page) === 'pre', 'the lesson opens on the guess card');
    await answerQ(page, 'right');
    check((await page.locator(`${CUR} .fc-back`).textContent()).includes('Jouw gok'), 'the guess flips to "Jouw gok"');
    check(await page.locator(`${CUR} .fc-xp`).count() === 0, 'a guess earns no XP chip');
    await shot('pre-back');

    // 2 and 3. read through to the first choice question; its layout is checked on the way
    let missed2 = false;
    let hinted = false;
    const front = async (info) => {
      await lay(info, 'front');
      if (info.kind === 'mc') return 'stop';
      return 'right';
    };
    await play(page, { front });
    const info1 = await frontInfo(page);
    check(info1.kind === 'mc', `the first stop is a choice question (${info1.kind})`);
    const idx = await answerQ(page, 'wrong-index');
    const opts = page.locator(`${CUR} .fc-front .opt`);
    await opts.nth(idx.index).click();
    check(await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden]) .fc').classList.contains('fc-buzz')), 'a wrong tap buzzes the card at once');
    const wrongOpt = opts.nth(idx.index);
    const wcls = await wrongOpt.getAttribute('class');
    check(/fc-wrong/.test(wcls) && await wrongOpt.getAttribute('aria-disabled') === 'true', `the wrong option is locked (${wcls})`);
    check((await wrongOpt.textContent()).includes('Niet goed'), 'the wrong option says "Niet goed"');
    check(await wrongOpt.evaluate((e) => getComputedStyle(e).outlineStyle) === 'solid', 'the wrong option has a solid outline');
    await shot('wrong');
    await wrongOpt.click({ force: true });
    check(await page.locator(`${CUR} .fc-wrong`).count() === 1 && await page.locator(`${CUR} .fc-back`).count() === 0, 'a second tap on the locked option changes nothing');

    // 4. the right answer after a miss, then a first-try card
    const xp0 = await xpNow(page);
    await opts.nth(idx.right).click();
    await page.locator(`${CUR} .fc-back[data-result="retry"]`).waitFor({ timeout: 1000 });
    check((await page.locator(`${CUR} .fc-xp`).textContent()).trim() === '+1 XP', 'a right answer on try 2 shows +1 XP');
    check((await page.locator(`${CUR} .fc-note`).textContent()).includes('komt aan het eind'), 'the comes-back line is on the back');
    check(await page.locator(`${CUR} .reel-next:visible`).count() === 1, 'one way on in the card');
    await cardStill(page);
    const top = await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); const r = document.querySelector('.reel'); return { card: c.scrollTop, reel: r.scrollTop, top: c.getBoundingClientRect().top }; });
    check(top.card === 0 && top.reel === 0 && top.top >= 0, `the back opens at its top (card scroll ${top.card}, reel scroll ${top.reel}, card top ${Math.round(top.top)})`);
    await shot('back-retry');
    await play(page, { front: async (info) => { await lay(info, 'front'); return 'stop'; } });
    await answerQ(page, 'right');
    check(await page.locator(`${CUR} .fc-back[data-result="first"]`).count() === 1, 'the next card is right on the first try');
    check((await page.locator(`${CUR} .fc-xp`).textContent()).trim() === '+2 XP', 'a first-try card shows +2 XP');
    check(await page.evaluate(() => getComputedStyle(document.querySelector('.reel-card:not([aria-hidden])')).borderTopColor) === await accentOf(page), 'a first-try card has the accent border');
    await shot('back-first');

    // 5 to 7. the rest of the lesson: every front is checked; one more miss; at 320 the hint panel and two locked options
    let againInfo = null;
    await play(page, {
      front: async (info) => {
        await lay(info, 'front');
        if (info.again) { againInfo = info; return 'stop'; }
        if (width === 320 && info.kind === 'mc' && info.hint && !hinted) {
          hinted = true;
          // Review Focus 5: the hint panel and two "Niet goed" labels, then the layout once more
          for (let k = 0; k < 2; k++) await answerQ(page, 'wrong');
          await page.locator(`${CUR} .quiz-hint-btn`).click();
          await page.waitForTimeout(200);
          check(await page.locator(`${CUR} .fc-wrong-label`).count() === 2, 'two wrong options carry their label');
          await checkLayout(page, width, 'front with hint and two wrong options', check);
          await shot('hint');
          return 'right';
        }
        if (info.kind === 'mc' && !missed2) { missed2 = true; return 'miss'; }
        return 'right';
      },
      open: async () => {
        const c = CUR;
        const ta = page.locator(`${c} textarea.fc-grow`);
        await cardStill(page);
        const info = await page.evaluate(() => {
          const card = document.querySelector('.reel-card:not([aria-hidden])');
          const r = card.getBoundingClientRect();
          const cs = getComputedStyle(card);
          const t = card.querySelector('textarea.fc-grow').getBoundingClientRect();
          return { right: r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth), taRight: t.right, taH: t.height };
        });
        check(info.taRight <= info.right + 0.5, `the open card's textarea fits the card (${info.taRight} > ${info.right})`);
        await lay({ idx: -1, q: 'open card' }, 'open front');
        await shot('open-front');
        await ta.fill('een\ntwee\ndrie\nvier\nvijf\nzes');
        const after = await page.evaluate(() => {
          const card = document.querySelector('.reel-card:not([aria-hidden])');
          const t = card.querySelector('textarea.fc-grow');
          return { h: t.getBoundingClientRect().height, resize: getComputedStyle(t).resize, sw: card.scrollWidth, cw: card.clientWidth, dsw: document.documentElement.scrollWidth, dcw: document.documentElement.clientWidth };
        });
        check(after.h > info.taH, `the textarea grows with six lines (${info.taH} to ${after.h})`);
        check(after.sw <= after.cw && after.dsw <= after.dcw, 'the open card does not scroll sideways with six lines');
        check(after.resize === 'none', `the textarea has no resize handle (${after.resize})`);
        await page.locator(`${c} .fc-turn`).click();
        await page.locator(`${c} .fc-open-back`).waitFor();
        await page.waitForTimeout(100);
        check(await page.locator(`${c} .fc-open-back button:not(.term)`).count() === 0, 'the open back has no button of its own (glossary terms in the model answer aside)');
        await shot('open-back');
      },
    });
    check(hinted || width !== 320, 'a front with a hint was found for the 320 check');
    check(!!againInfo, 'the lesson ends on the repeat card');

    // 7. the repeat series
    const n = againInfo ? Number((/van (\d+)/.exec(againInfo.count) || [])[1]) : 0;
    check(/^Herhaling · kaart 1 van \d+$/.test(againInfo ? againInfo.count : ''), `the repeat card reads "Herhaling · kaart 1 van N" (${againInfo && againInfo.count})`);
    check(n >= 2, `at least two cards are pending, to exercise the resume (${n})`);
    await shot('series');
    const before = await xpNow(page);
    await answerQ(page, 'right');
    check((await page.locator(`${CUR} .fc-xp`).textContent()).trim() === '+1 XP erbij', 'a right repeat card shows "+1 XP erbij"');
    check(await xpNow(page) === before + 1, `a repeat card pays one XP (${before} to ${await xpNow(page)})`);

    // 8. reload mid-series
    const kept = await xpNow(page);
    await page.reload();
    await openBalance(page, { start: false });
    check((await page.locator('.trail-label', { hasText: 'Herhaling' }).count()) >= 1, 'the trail shows the Herhaling stop after a reload');
    check((await page.locator('.trail-go').textContent()).trim() === 'Verder met de herhaling', 'the trail button resumes the repeat');
    check(await xpNow(page) === kept, 'a reload keeps the XP');
    await page.locator('.trail-go').click();
    await page.locator('.reel').waitFor();
    const resumed = await frontInfo(page);
    check(resumed.count === `Herhaling · kaart 1 van ${n - 1}`, `the series resumes with the cards still to do (${resumed.count})`);
    await lay(resumed, 'resumed series');

    // 9. finish the series; the end screen
    await play(page, { front: async (info) => { await lay(info, 'series'); return 'right'; } });
    await page.waitForTimeout(400);
    check(await page.locator(`${CUR} .xp-line`).count() === 1, 'one XP line on the end screen');
    check(await page.locator(`${CUR} .view-walked, ${CUR} .view-gist, ${CUR} .view-place`).count() === 0, 'no walked line, gist or place line on the end screen');
    const end = await page.evaluate(() => {
      const hero = document.querySelector('.reel-card:not([aria-hidden]) .view-hero');
      const h = hero.getBoundingClientRect();
      const img = hero.querySelector('img').getBoundingClientRect();
      const dots = [...hero.querySelectorAll('.route-dot')].map((d) => { const r = d.getBoundingClientRect(); return { l: r.left - h.left, t: r.top - h.top, r: h.right - r.right, b: h.bottom - r.bottom }; });
      return { hh: h.height, img: img.height, vh: window.innerHeight, n: dots.length, dots, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    check(end.hh <= end.vh * 0.4 + 1, `the hero is at most 40% of the screen (${end.hh} of ${end.vh})`);
    check(end.img <= end.hh + 1, `the picture is not cut off by the hero cap, so the route dots stay on the route (${end.img} in ${end.hh})`);
    check(end.n === 5 && end.dots.every((d) => d.l >= 0 && d.t >= 0 && d.r >= 0 && d.b >= 0), `five route dots, all inside the hero (${JSON.stringify(end.dots)})`);
    check(end.sw <= end.cw, 'the end screen does not scroll sideways');
    await shot('end');
  } catch (e) {
    errors.push(`${tag} ${e.message}`);
    try { await page.screenshot({ path: `${out}/flash-${width}-FAIL.png` }); } catch { /* none */ }
  }
  await ctx.close();
  return errors;
};

// Reduced motion: a wrong try carries the outline and label without the buzz; the back replaces the front at once, with a fade.
const flashReducedSection = async ({ browser, server }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`[flash reduced] ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[flash reduced] ${e.message}`));
  try {
    await page.goto(server.base);
    await openBalance(page);
    await play(page, { front: async (info) => (info.kind === 'mc' ? 'stop' : 'right') });
    const idx = await answerQ(page, 'wrong-index');
    const opts = page.locator(`${CUR} .fc-front .opt`);
    await opts.nth(idx.index).click();
    check(await page.evaluate(() => document.querySelector('.reel-card:not([aria-hidden]) .fc').classList.contains('fc-buzz')) === false, 'a wrong tap does not buzz under reduced motion');
    check(await opts.nth(idx.index).evaluate((e) => e.classList.contains('fc-wrong') && getComputedStyle(e).outlineStyle === 'solid') && (await opts.nth(idx.index).textContent()).includes('Niet goed'), 'the outline and the label carry the wrong try');
    await opts.nth(idx.right).click();
    const at = await page.evaluate(() => {
      const b = document.querySelector('.reel-card:not([aria-hidden]) .fc-back');
      return b ? { fade: b.classList.contains('fc-fade'), anim: getComputedStyle(b).animationName } : null;
    });
    check(!!at && at.fade, 'a right tap shows the back with fc-fade at once, without the flip wait');
    check(!!at && at.anim === 'deck-fc-fade', `the back fades with deck-fc-fade (${at && at.anim})`);
  } catch (e) { errors.push(`[flash reduced] ${e.message}`); }
  await ctx.close();
  return errors;
};

// Dark mode: a wrong option, a first-try back and the repeat card, a screenshot each; the wrong label reads differently from
// the option text; nothing scrolls sideways.
const flashDarkSection = async ({ browser, server, out }) => {
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`[flash dark] ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, colorScheme: 'dark', serviceWorkers: 'block' });
  await ctx.addInitScript(SKIP_WELCOME);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`[flash dark] ${e.message}`));
  try {
    await page.goto(server.base);
    await openBalance(page);
    await play(page, { front: async (info) => (info.kind === 'mc' ? 'stop' : 'right') });
    const idx = await answerQ(page, 'wrong-index');
    const opts = page.locator(`${CUR} .fc-front .opt`);
    await opts.nth(idx.index).click();
    const colors = await opts.nth(idx.index).evaluate((e) => ({ label: getComputedStyle(e.querySelector('.fc-wrong-label')).color, text: getComputedStyle(e).color }));
    check(colors.label !== colors.text, `the wrong label differs from the option text (${colors.label} / ${colors.text})`);
    await noOverflow(page, 'dark wrong option', check);
    await cardStill(page);
    await page.screenshot({ path: `${out}/flash-390-dark-wrong.png` });
    await opts.nth(idx.right).click();
    await page.locator(`${CUR} .fc-back`).waitFor();
    await play(page, { front: async () => 'stop' });
    await answerQ(page, 'right');
    check(await page.locator(`${CUR} .fc-back[data-result="first"]`).count() === 1, 'a first-try back');
    await noOverflow(page, 'dark first-try back', check);
    await cardStill(page);
    await page.screenshot({ path: `${out}/flash-390-dark-first.png` });
    await play(page, { front: async (info) => (info.again ? 'stop' : 'right') });
    check((await page.locator(`${CUR} .fc-count`).textContent()).startsWith('Herhaling'), 'the repeat card is up');
    await noOverflow(page, 'dark series card', check);
    await cardStill(page);
    await page.screenshot({ path: `${out}/flash-390-dark-series.png` });
  } catch (e) { errors.push(`[flash dark] ${e.message}`); }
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
  await page.locator('.trail-go').click();
  await page.locator('.part-bar').waitFor();
  check(await page.locator('.part-bar li').count() === 5, 'five parts in the bar');
  check(await page.locator('.part-bar .part-done').count() === 2, 'two parts are done');
  await page.locator('.teach-card').waitFor();
  check(await page.locator('.teach-card .why').count() === 1 && await page.locator('.teach-card .why').isVisible(), 'the why fold is visible on the "Vlak of levendig" part');
  const order = await page.evaluate(() => { const c = document.querySelector('.teach-card'); const kids = [...c.querySelectorAll('.teach-text, .why')].map((k) => k.className.split(' ')[0]); return kids.indexOf('why') > kids.indexOf('teach-text'); });
  check(order, 'the why fold stands after the explanation');
  const wbtn = page.locator('.why-btn');
  const wpanel = page.locator(`[id="${await wbtn.getAttribute('aria-controls')}"]`);
  check(await wbtn.getAttribute('aria-expanded') === 'false' && !(await wpanel.isVisible()), 'the why fold is closed at first');
  await noOverflow(page, 'pitch lesson at the third part', check);
  await ctx.close();
  return errors;
};

// The said line and the figure close a split lesson, whatever its last read card is: a worked example, a faded one
// (on its back) or a main film. Real lessons, opened on their last part.
const END_CASES = [
  { kind: 'worked', moduleId: 'eng.flow', lessonId: 'eng.flow.bottleneck' },
  { kind: 'faded', moduleId: 'eng.maintenance', lessonId: 'eng.maintenance.condition' },
  { kind: 'film', moduleId: 'eng.machining', lessonId: 'eng.machining.cutting' },
];
const endExtrasSection = (width) => async ({ browser, server, out }) => {
  const runs = await Promise.all(END_CASES.map(async ({ kind, moduleId, lessonId }) => {
    const errors = [];
    const tag = `[lesson end ${width} ${kind}]`;
    const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
    try {
      await ctx.addInitScript(SKIP_WELCOME);
      const page = await ctx.newPage();
      // serviceWorkers: 'block' makes Playwright read navigator.serviceWorker in the sandboxed figure frame, which throws there: not the app's error (as in smoke.mjs)
      page.on('pageerror', (e) => { if (!/serviceWorker.*sandboxed/.test(e.message)) errors.push(`${tag} ${e.message}`); });
      await page.route(/\.mp4(\?|$)/, () => {}); // never answered: the video element stays
      await page.goto(server.base);
      await page.waitForFunction(() => window.__app);
      const said = await page.evaluate(async ({ moduleId: m, lessonId: id }) => {
        const app = window.__app;
        const lesson = (await app.openModule('eng', m)).lessons.find((l) => l.id === id);
        const parts = Object.fromEntries(lesson.parts.slice(0, -1).map((p, i) => [p.id, { ts: 100 + i, ok: true }]));
        const eng = (app.state.courses || {}).eng || {};
        app.setState({ ...app.state, courses: { ...app.state.courses, eng: { ...eng, lessons: { ...(eng.lessons || {}), [id]: { opened: 1, pre: 1, parts } } } } });
        app.go('lesson', { subject: 'eng', moduleId: m, lessonId: id });
        return lesson.said;
      }, { moduleId, lessonId });
      await page.locator('.trail-go').click();
      const top = page.locator('.screen.lesson .reel-card.deck-top');
      const card = page.locator(`.screen.lesson .reel-card.deck-top${kind === 'film' ? '.film-card' : '.example-card'}`);
      for (let i = 0; i < 6; i++) { // over the last part's blocks to its last read card
        await cardStill(page);
        if (await card.count() && (kind !== 'worked' || await card.locator('.said').count())) break;
        if (await card.locator('.fc-turn').count()) break;
        await top.locator('.reel-next').click();
      }
      if (kind === 'faded') {
        check(await top.locator('.said, .figure-frame').count() === 0, 'nothing is given away before the card turns');
        await card.locator('.fc-turn').click();
        await card.locator('.fc-back').waitFor();
      }
      const frame = card.locator('iframe.figure-frame');
      await card.locator('.figure-wrap:not(.film-box):not(.is-loading)').waitFor({ timeout: 10000 });
      check(await frame.count() === 1, 'the figure is there, once');
      check(await card.locator('.said').allTextContents().then((x) => x.length === 1 && x[0] === said), 'the said line is there, once');
      check(await card.locator('.btn-primary:visible').count() === 0, 'no filled button where a swipe goes on');
      await noOverflow(page, `${tag} last read screen`, check);
      await top.evaluate((e) => { e.scrollTop = e.scrollHeight; }); // the arrows stay at the bottom edge, over the text until its end
      const boxes = await page.evaluate(() => {
        const r = (el) => { const b = el.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom }; };
        return { said: r(document.querySelector('.deck-top .said')), fig: r(document.querySelector('.deck-top .figure-frame')), cap: r(document.querySelector('.deck-top .figure-wrap:not(.film-box) figcaption')), btn: r(document.querySelector('.deck-top .reel-row')), w: innerWidth };
      });
      check(boxes.fig.l >= 0 && boxes.fig.r <= boxes.w, `the figure runs off the screen (${boxes.fig.l} to ${boxes.fig.r})`);
      check(boxes.said.b <= boxes.fig.t && boxes.fig.b <= boxes.btn.t, 'said line, figure and the arrows stand under each other');
      check(boxes.btn.t - boxes.cap.b >= 0, `the row of arrows lies over the figure's caption (${boxes.btn.t - boxes.cap.b}px)`);
      await frame.scrollIntoViewIfNeeded(); // a frame off screen is not painted
      await card.frameLocator('iframe.figure-frame').locator('svg:visible, canvas:visible').first().waitFor({ timeout: 10000 });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/micro-end-${kind}-${width}.png` });
      await top.locator('.reel-next').click();
      await page.locator('.deck-top .fc-front .quiz-q').waitFor({ timeout: 5000 });
    } catch (e) { check(false, e.message.split('\n')[0]); } finally { await ctx.close(); }
    return errors;
  }));
  return runs.flat();
};

// From the trail over the guess and the reading to the card with the reply.
async function toReply(page) {
  await page.locator('.trail-go').click();
  for (let i = 0; i < 8; i++) {
    await cardStill(page);
    if (await page.locator('.deck-top .voice-reply').count()) return;
    if (await page.locator('.deck-top.pre-card .opt').count()) await page.locator('.deck-top .opt').first().click();
    await page.locator('.deck-top .reel-next').click();
  }
  throw new Error('no card with the reply');
}

// Reply (speaking): the lesson of tests/fixtures/reply-sample.js, with Chromium's fake microphone and a stand-in
// for the phone's voice. Checks: the first line before the start, the microphone muted while a line is read
// and for the echo tail after it, the next line in a live region, the two sides apart, one take with numbers
// only, no network request, the microphone off afterwards and when the app is hidden; no sideways scroll,
// also with all text at 150%.
const replySection = (width, { scheme = 'light', reduced = false, big = false, denied = false, facts = false } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const scale = facts ? 1.3 : 1.5;
  const tag = `[reply ${width}${big ? ` ${scale * 100}%` : ''}${facts ? ' facts' : ''}${scheme === 'dark' ? ' dark' : ''}${denied ? ' no mic' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const mic = await browser.browserType().launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  try {
    const ctx = await mic.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', permissions: ['microphone'] });
    await ctx.addInitScript(SKIP_WELCOME);
    await ctx.addInitScript((deny) => {
      window.__tracks = [];
      const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async (c) => {
        if (deny) throw new DOMException('denied', 'NotAllowedError');
        const s = await gum(c);
        window.__tracks.push(...s.getTracks());
        return s;
      };
      const synth = { speaking: false, getVoices: () => [], cancel() { this.speaking = false; }, speak(u) { this.speaking = true; setTimeout(() => { this.speaking = false; if (u.onend) u.onend(); }, 900); } };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth });
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    }, denied);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await page.evaluate(async (withFacts) => {
      const { replyModule, REPLY_FACTS } = await import('/tests/fixtures/reply-sample.js');
      const { normaliseModule } = await import('/src/content/courses/index.js');
      const mod = normaliseModule(replyModule('nl', withFacts ? REPLY_FACTS : null));
      window.__app.openModuleTerms = () => Promise.resolve(mod);
      window.__app.openModule = () => Promise.resolve(mod);
      window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: 'eng.sample.grid' });
    }, facts);
    await toReply(page);
    const enlarge = async () => {
      if (!big) return;
      await page.evaluate((by) => {
        const all = [...document.querySelectorAll('body, body *')].filter((e) => !e.dataset.big);
        const sizes = all.map((e) => parseFloat(getComputedStyle(e).fontSize));
        all.forEach((e, i) => { e.dataset.big = '1'; e.style.setProperty('font-size', `${sizes[i] * by}px`, 'important'); });
      }, scale);
    };
    const look = async (where, name) => {
      await enlarge();
      check(await page.locator('.voice-notes').count() === (facts ? 1 : 0), `${where}: the facts are on the screen only when the part has them`);
      await noOverflow(page, where, check);
      const cut = await page.evaluate(() => [...document.querySelectorAll('.voice-reply *')].filter((e) => !e.closest('.sr-only, svg') && e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).map((e) => e.className || e.tagName));
      check(!cut.length, `${where}: past the right edge: ${cut.join(', ')}`);
      if (name) await page.screenshot({ path: `${out}/reply-${width}-${name}${facts ? '-facts' : ''}${big ? `-${scale * 100}` : ''}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
    };
    const btn = (name) => page.locator('.voice-reply').getByRole('button', { name, exact: true });
    check(await page.locator('.reply-text').count() === 1, 'the first line is on the screen before he starts');
    check(await btn('Laat horen').count() === 1, 'it can be heard');
    await look('before the start', 'start');
    if (denied) {
      await btn('Start en antwoord').click();
      await btn('Volgende zin').waitFor();
      await page.waitForTimeout(600); // the button came where Start was: no tap at once
      await btn('Volgende zin').click();
      await btn('Volgende zin').click();
      check(await page.locator('.reply-text').count() === 3, 'without a microphone all lines can be read');
      await btn('Ik zei het hardop').click();
      await page.locator('.voice-part .fc-back').waitFor(); // the card has turned
      await look('without a microphone', 'nomic');
    } else {
      const requests = [];
      await page.route('**/*', (route) => { requests.push(route.request().url()); route.continue(); });
      await btn('Start en antwoord').click();
      await page.locator('.reply-on').waitFor();
      await page.waitForTimeout(1500);
      await btn('Volgende zin').click();
      check(await page.locator('.reply-text').count() === 2, 'the next line appears');
      check((await page.locator('.reply-live').textContent()).includes('het moet echt vandaag'), 'a screen reader hears it');
      const sides = await page.evaluate(() => { const l = document.querySelector('.reply-line').getBoundingClientRect(); const t = document.querySelector('.reply-turn').getBoundingClientRect(); return { line: l.left, turn: t.left }; });
      check(sides.turn > sides.line, 'his turn stands apart from the other line');
      await btn('Laat horen').click();
      const micOn = () => page.evaluate(() => window.__tracks[0].enabled);
      check(!(await micOn()), 'muted while the line is read');
      await page.waitForTimeout(1100);
      check(!(await micOn()), 'still muted right after the voice');
      await look('while the phone reads', 'reading');
      await page.waitForFunction(() => window.__tracks[0].enabled, null, { timeout: 4000 });
      await page.waitForTimeout(2500);
      await look('second turn', 'turn');
      // under long facts and large text the buttons of the exchange stay in view, wherever the card is scrolled
      const seen = await page.evaluate(() => { const c = document.querySelector('.voice-reply').closest('.reel-card'); const b = document.querySelector('.reply-next').getBoundingClientRect(); if (!c) return null; c.scrollTop = 0; const r = document.querySelector('.reply-next').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, card: c.getBoundingClientRect().bottom - 40, b: b.bottom }; });
      check(!seen || (seen.bottom <= seen.card + 1 && seen.b <= seen.card + 1), `the next line can be tapped without scrolling: ${JSON.stringify(seen)}`);
      await btn('Volgende zin').focus();
      await page.keyboard.press('Enter');
      check(await page.evaluate(() => document.activeElement.classList.contains('reply-end')), 'the keyboard goes on to the button that is left');
      await page.waitForTimeout(500); // sooner is the second tap of a double tap, which ends nothing
      await btn('Klaar').click();
      await page.locator('.take-strip').waitFor({ timeout: 10000 });
      await page.waitForTimeout(600); // the card turns to the take; what lands under the thumb takes no tap at once
      check(await page.evaluate(() => window.__tracks.every((t) => t.readyState === 'ended')), 'the microphone is off');
      check(await page.locator('.voice-facts li', { hasText: 'Antwoord 2' }).count() === 1, 'the seconds before each answer are shown');
      const log = await page.evaluate(() => window.__app.state.voiceLog);
      check(log.length === 1 && log[0].kind === 'reply' && Object.values(log[0].stats).every((v) => v === null || typeof v === 'number'), `one reply take with numbers only: ${JSON.stringify(log)}`);
      await look('with the take', 'take');
      // hidden mid-take: the microphone stops and nothing is kept
      await btn('Opnieuw opnemen').click();
      await page.locator('.voice-part .fc-front').waitFor(); // turned back
      await page.waitForTimeout(600); // and takes a tap
      await btn('Start en antwoord').click();
      await page.locator('.reply-on').waitFor();
      await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); });
      check(await page.evaluate(() => window.__tracks.every((t) => t.readyState === 'ended')), 'hidden: the microphone is off');
      check(await page.locator('.voice-reply .notice').count() === 1 && await btn('Start en antwoord').count() === 1, 'hidden: he can start again');
      check(await page.evaluate(() => window.__app.state.voiceLog.length) === 1, 'hidden: nothing is logged');
      await page.waitForTimeout(300);
      const outside = requests.filter((u) => !u.startsWith('blob:'));
      check(!outside.length, `network requests during the exchange: ${outside.join(', ')}`);
    }
    await ctx.close();
  } catch (e) { check(false, e.message.split('\n')[0]); } finally { await mic.close(); }
  return errors;
};

// The two optional ways of a Reply, with the real parts of "Gesprek en luisteren" and "Onder druk" on a phone of
// 412 x 892: earFirst (the text hidden while he listens, "Lees mee", the text and what was in it afterwards) and cutIn
// (the second line comes by itself and is spoken; stopped halfway, nothing is kept).
const replyExtraSection = (which, { scheme = 'light', width = 412 } = {}) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `[reply ${which} ${width}${scheme === 'dark' ? ' dark' : ''}]`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag} ${msg}`); };
  const mic = await browser.browserType().launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  try {
    const ctx = await mic.newContext({ viewport: { width, height: 892 }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme, permissions: ['microphone'] });
    await ctx.addInitScript(SKIP_WELCOME);
    await ctx.addInitScript(() => {
      window.__tracks = []; window.__spoken = [];
      const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async (c) => { const s = await gum(c); window.__tracks.push(...s.getTracks()); return s; };
      const synth = { speaking: false, getVoices: () => [], cancel() { this.speaking = false; }, speak(u) { window.__spoken.push(u.text); this.speaking = true; setTimeout(() => { this.speaking = false; if (u.onend) u.onend(); }, 1500); } };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth });
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`${tag} ${e.message}`));
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    const lines = await page.evaluate(async (ear) => {
      const { sampleLesson } = await import('/tests/fixtures/micro-sample.js');
      const { normaliseModule } = await import('/src/content/courses/index.js');
      const file = (await import(`/src/content/courses/speak/${ear ? 'talk' : 'pressure'}.nl.js`)).default;
      const part = file.lessons.find((l) => l.id === (ear ? 'speak.talk.summary' : 'speak.pressure.blank')).parts.find((p) => p.voice);
      const mod = normaliseModule({ lessons: [sampleLesson('nl', (l) => { Object.assign(l.parts[0], { title: part.title, teach: part.teach, voice: { ...part.voice, ...(ear ? {} : { cutIn: 5 }) } }); })] });
      window.__app.openModuleTerms = () => Promise.resolve(mod);
      window.__app.openModule = () => Promise.resolve(mod);
      window.__app.go('lesson', { subject: 'speak', moduleId: 'speak.voice', lessonId: 'eng.sample.grid' });
      return part.voice.lines;
    }, which === 'ear');
    await toReply(page);
    const btn = (name) => page.locator('.voice-reply').getByRole('button', { name, exact: true });
    const shot = async (name) => { await noOverflow(page, name, check); await page.waitForTimeout(150); await page.screenshot({ path: `${out}/reply-${which}-${width}-${name}${scheme === 'dark' ? '-dark' : ''}.png` }); };
    const shown = () => page.locator('.reply-text').allTextContents();
    const micOn = () => page.evaluate(() => window.__tracks.at(-1).enabled);
    if (which === 'ear') {
      check((await shown()).length === 0, 'the line is not on the screen');
      for (const name of ['Laat horen', 'Lees mee']) {
        const look = await btn(name).evaluate((b) => { const c = getComputedStyle(b); return { h: b.getBoundingClientRect().height, bg: c.backgroundColor, border: c.borderTopWidth }; });
        check(look.h >= 44 && look.bg === 'rgba(0, 0, 0, 0)', `${name} is a quiet button of 44 px: ${JSON.stringify(look)}`);
      }
      await btn('Lees mee').scrollIntoViewIfNeeded();
      await shot('start');
      await btn('Start en antwoord').click();
      await page.locator('.reply-on').waitFor();
      check((await page.evaluate(() => window.__spoken))[0] === lines[0] && !(await micOn()), 'Start reads the line he had not heard, with the microphone muted');
      await page.waitForFunction(() => window.__tracks[0].enabled, null, { timeout: 5000 });
      await page.waitForTimeout(1200);
      await btn('Volgende zin').click();
      check((await shown()).join() === lines[0] && (await page.evaluate(() => window.__spoken.length)) === 2, 'the answered line can be read, the next one is spoken');
      await shot('turn');
      await page.waitForFunction(() => window.__tracks[0].enabled, null, { timeout: 5000 });
      await page.waitForTimeout(2500);
      await btn('Klaar').click();
      await page.locator('.take-strip').waitFor({ timeout: 10000 });
      await page.waitForTimeout(600); // the card turns to the take; what lands under the thumb takes no tap at once
      // the beeps of the fake microphone may be less than three seconds of voice: then he says he said it aloud
      if (await btn('Ik zei het hardop').count()) { check(await page.locator('.voice-after').count() === 0, 'what was in it waits for a real answer'); await btn('Ik zei het hardop').click(); }
      await page.locator('.voice-after').waitFor({ timeout: 5000 });
      check((await shown()).length === lines.length, 'afterwards every line can be read');
      await page.locator('.voice-after').scrollIntoViewIfNeeded();
      await shot('after');
      await page.waitForTimeout(600); // after "I said it" the card has new buttons: no tap at once
      await btn('Opnieuw opnemen').click();
      await page.locator('.voice-part .fc-front').waitFor(); // turned back
      await page.waitForTimeout(600); // and takes a tap
      await btn('Lees mee').click();
      check((await shown())[0] === lines[0] && await btn('Lees mee').count() === 0, '"Lees mee" shows the text at once');
    } else {
      await btn('Start en antwoord').click();
      await page.locator('.reply-on').waitFor();
      await page.waitForFunction(() => document.querySelectorAll('.reply-text').length === 2, null, { timeout: 9000 });
      check((await page.evaluate(() => window.__spoken)).join() === lines[1] && !(await micOn()), 'the second line comes by itself, spoken, with the microphone muted');
      await shot('cut');
      await page.waitForFunction(() => window.__tracks[0].enabled, null, { timeout: 5000 });
      await shot('turn');
      await btn('Stop').click();
      await page.locator('.voice-reply .notice').waitFor();
      check(await page.evaluate(() => window.__tracks.every((t) => t.readyState === 'ended') && window.__app.state.voiceLog.length === 0), 'stopped halfway: the microphone is off and nothing is kept');
      await page.waitForTimeout(5500);
      check((await shown()).length === 1, 'no line comes after he stopped');
    }
    await ctx.close();
  } catch (e) { check(false, e.message.split('\n')[0]); } finally { await mic.close(); }
  return errors;
};

// "Dit ken ik al": from the module screen through the check as one stack of cards, once failed and once passed,
// left halfway by a reload and gone on with. One answer per card. The check is played with the module's choice
// questions only, so every answer is a tap. No horizontal scroll, tap targets of 44 px. `big`: text at 130 percent.
export const knownCheckSection = (width, { pass, scheme = 'light', reduced = false, big = false, height = 760, scale = 1, dir = null }) => async ({ browser, server, out }) => {
  const errors = [];
  const where = `known ${pass ? 'pass' : 'fail'} ${width} ${scheme}`;
  const check = (ok, m) => { if (!ok) errors.push(`${where}: ${m}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', deviceScaleFactor: scale, hasTouch: true });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`));
  const shot = async (name) => { if (!out) return; await page.waitForTimeout(name === 'intro' ? 2500 : 450); await cardStill(page); await page.screenshot({ path: `${dir || out}/known-${name}-${width}-${scheme}.png`, fullPage: /module|button/.test(name) }); };
  const tall = async (sel) => { await cardStill(page); const b = await page.locator(sel).first().boundingBox(); check(!!b && b.height >= 44, `${sel} is lower than 44 px`); };
  const setUp = async () => {
    await page.waitForFunction(() => window.__app);
    if (big) await page.evaluate(() => { // every text size token a third larger, as in the hard cases
      const root = document.documentElement;
      for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) { const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`)); if (v) root.style.setProperty(`--text-${k}`, `${v * 1.3}px`); }
    });
    await page.evaluate(async () => {
      const { loadModule } = await import('/src/content/courses/index.js');
      const full = await loadModule('eng', 'eng.flow', 'nl');
      const mod = { ...full, lessons: full.lessons.map((l) => ({ ...l, recall: l.recall.filter((q) => q.options && q.answer && (q.kind || 'mc') !== 'all') })) };
      window.__answers = Object.fromEntries(mod.lessons.flatMap((l) => l.recall).map((q) => [q.q, q.answer]));
      window.__app.openModule = () => Promise.resolve(mod);
      window.__app.go('module', { subject: 'eng', moduleId: 'eng.flow' });
    });
    await page.locator('.known-btn').waitFor();
  };
  const top = '.level-check .deck-top';
  const swipe = async () => { // a real drag to the left on the top card
    const b = await page.locator(top).boundingBox();
    const y = b.y + Math.min(60, b.height / 2);
    await page.mouse.move(b.x + b.width * 0.8, y);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width * 0.5, y, { steps: 4 });
    await page.mouse.move(b.x + 10, y, { steps: 4 });
    await page.mouse.up();
  };
  const answer = async (miss) => {
    await page.locator(`${top} .fc-front .opt`).first().waitFor();
    await page.waitForTimeout(80);
    const at = await page.evaluate((wrong) => {
      const front = document.querySelector('.level-check .deck-top .fc-front');
      const right = window.__answers[front.querySelector('.quiz-q').textContent];
      return [...front.querySelectorAll('.opt')].findIndex((o) => (o.childNodes[0].textContent === right) !== wrong);
    }, miss);
    await page.locator(`${top} .fc-front .opt`).nth(at).click();
    await page.locator(`${top} .fc-back`).waitFor();
    await page.waitForFunction((want) => { const f = document.querySelector('.level-check .deck-top .fc-back'); return f && f.getAttribute('data-result') === want && !f.inert; }, miss ? 'wrong' : 'first');
  };
  const count = () => page.locator(`${top} .fc-count`).first().textContent();
  try {
    await page.addInitScript(SKIP_WELCOME);
    await page.goto(server.base);
    await setUp();
    await tall('.known-btn');
    await noOverflow(page, where, check);
    await shot('button');
    await page.locator('.known-btn').click();
    await page.locator(`${top} .reel-next`).waitFor();
    check(await page.locator('.level-check .btn-primary').count() === 0, 'a filled button where a swipe does it');
    await tall(`${top} .reel-next`);
    await noOverflow(page, where, check);
    await shot('intro');
    await swipe();
    await page.locator(`${top} .fc-front`).waitFor();
    check(await page.locator('.quiz-hint-btn').count() === 0, 'a hint during the check');
    await shot('question');
    await answer(!pass);
    await noOverflow(page, where, check);
    check(await page.locator(`${top} .fc-back`).evaluate((f) => f.contains(document.activeElement) || f === document.activeElement), 'the turned card has no focus');
    await shot(pass ? 'right' : 'wrong');
    await page.locator(`${top} .reel-next`).click();
    await answer(true);
    if (pass) await shot('wrong');
    // closed halfway: the module offers to go on, at the third question
    await page.reload();
    await setUp();
    check((await page.locator('.known-btn').textContent()).includes('verder met vraag 3'), 'the module does not offer to go on');
    await shot('module-halfway');
    await page.locator('.known-btn').click();
    await page.locator(`${top} .known-at`).waitFor();
    await swipe();
    await page.locator(`${top} .fc-front`).waitFor();
    check(/3/.test(await count()), `it goes on at ${await count()}`);
    for (let i = 2; i < 8; i++) {
      await answer(!pass && i < 4);
      if (i < 7) { if (i % 2) await swipe(); else await page.locator(`${top} .reel-next`).click(); }
    }
    // recorded with the last answer; back shows the result first
    check(await page.evaluate(() => window.__app.state.xp) === (pass ? 30 : 0), 'the XP');
    if (pass) await page.goBack(); else await swipe();
    await page.locator('.known-done.deck-top').waitFor();
    check(await page.locator(`.known-done.${pass ? 'passed' : 'missed'}`).count() === 1, 'wrong outcome');
    await page.waitForFunction(() => document.activeElement && document.activeElement.matches('.known-done .card-title'), null, { timeout: 3000 }).catch(() => check(false, 'the result heading has no focus'));
    check(await page.evaluate(() => { const s = window.__app.state; return s.streak.count === 1 && Object.keys(s.days).length === 1 && !(s.ui || {}).knownRuns; }), 'the day is not counted, or the run is still there');
    if (pass) check((await page.locator('.known-done').textContent()).includes('+30 XP'), 'the result does not show the XP');
    await noOverflow(page, where, check);
    await shot(pass ? 'result-pass' : 'result-fail');
    if (pass) { check((await page.locator('.known-done .known-btn').textContent()).includes('Werkkennis'), 'the next level is not offered on the result'); await tall('.known-done .known-btn'); }
    if (!pass) await tall('.known-lesson');
    await page.locator('.known-done .known-back').click();
    if (pass) { await page.waitForTimeout(300); if (await page.locator('.level-up').count()) await page.locator('.level-up button').last().click(); }
    await page.locator('.module-screen').waitFor();
    if (pass) {
      await page.locator('.known-btn').waitFor();
      check((await page.locator('.known-btn').textContent()).includes('Werkkennis'), 'Werkkennis is not offered next');
      check(await page.locator('.ls-row.ls-done').count() >= 4, 'the lessons do not look finished');
      await tall('.known-undo');
    } else {
      check(await page.locator('.known-tomorrow').count() === 1, 'no line about tomorrow');
      check(await page.locator('.known-btn').count() === 0, 'a second attempt the same day');
    }
    await noOverflow(page, where, check);
    await shot(pass ? 'module-after-pass' : 'module-after-fail');
    if (pass) {
      await page.locator('.known-undo').click();
      check(await page.locator('.ls-row.ls-done').count() >= 4, 'one tap already undid it');
      await noOverflow(page, where, check);
      await page.locator('.known-undo').click();
      await page.locator('.known-tomorrow').waitFor();
      check(await page.locator('.ls-row.ls-done').count() === 0, 'still finished after the undo');
    }
  } catch (e) { check(false, e.message.split('\n')[0]); await shot('error').catch(() => {}); } finally { await ctx.close(); }
  return errors;
};

// "Ophalen" (ui/due.js) as one stack of cards: every kind of question once, one skipped, a wrong first try, a swipe and
// the arrow, left halfway by the cross, by the phone's back and by a reload, and what each of those keeps.
export const dueSection = (width, { scheme = 'light', reduced = false, big = false, height = 760, scale = 1, dir = null }) => async ({ browser, server, out }) => {
  const errors = [];
  const where = `due ${width} ${scheme}`;
  const check = (ok, m) => { if (!ok) errors.push(`${where}: ${m}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', deviceScaleFactor: scale, hasTouch: true });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`));
  const shot = async (name) => { if (!out) return; await cardStill(page); await page.screenshot({ path: `${dir || out}/due-${name}-${width}-${scheme}.png` }); };
  const top = '.screen.due .deck-top';
  const tall = async (sel) => { await cardStill(page); const b = await page.locator(sel).first().boundingBox(); check(!!b && b.height >= 44 && b.width >= 44, `${sel} is smaller than 44 px`); };
  // The questions come from real modules, put in one lesson so that a session holds every kind.
  const setUp = async (first) => {
    await page.waitForFunction(() => window.__app);
    if (big) await page.evaluate(() => {
      const root = document.documentElement;
      for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) { const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`)); if (v) root.style.setProperty(`--text-${k}`, `${v * 1.3}px`); }
    });
    await page.evaluate(async (seed) => {
      const { loadModule, loadPictures } = await import('/src/content/courses/index.js');
      const get = async (id) => { const [l, n] = id.split('#r'); const m = l.split('.').slice(0, 2).join('.'); const mod = await loadModule(m.split('.')[0], m, 'nl'); return mod.lessons.find((x) => x.id === l).recall[n]; };
      const recall = await Promise.all(['eng.flow.takt#r0', 'eng.flow.takt#r4', 'eng.quality.tolerance#r5', 'eng.quality.gauges#r1', 'eng.transformers.rating#r5', 'perf.kpis.steer#r3', 'eng.quality.variation#r5'].map(get));
      const pics = await loadPictures('world.money');
      const chart = Object.keys(pics).find((k) => pics[k].kind === 'chart');
      recall.push({ ...recall[0], q: 'Wat lees je uit deze grafiek?', chart });
      window.__recall = recall;
      const a = window.__app;
      a.openModule = () => Promise.resolve({ lessons: [{ id: 'eng.flow.takt', terms: [], recall }] });
      a.loadPictures = () => Promise.resolve(pics);
      if (seed) {
        const y = new Date(Date.now() - 86400000);
        const due = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
        a.setState({ ...a.state, courseReviews: Object.fromEntries(recall.map((_, i) => [`nl|eng.flow.takt#r${i}`, { box: 1, due, lesson: 'eng.flow.takt', subject: 'eng', lastSure: true }])) });
      }
    }, first);
  };
  const go = (ids) => page.evaluate((n) => window.__app.go('due', { subject: 'eng', questionIds: n.map((i) => `eng.flow.takt#r${i}`) }), ids);
  const state = () => page.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); return { box: Object.values(s.courseReviews).map((r) => r.box), xp: s.xp, days: Object.values(s.days || {}).reduce((x, y) => x + y, 0), log: s.courses.eng.sessions.map((x) => [x.correct, x.total]) }; });
  const swipe = async () => {
    await cardStill(page);
    const b = await page.locator(top).boundingBox();
    const y = b.y + Math.min(60, b.height / 2);
    await page.mouse.move(b.x + b.width * 0.8, y);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width * 0.5, y, { steps: 4 });
    await page.mouse.move(b.x + 10, y, { steps: 4 });
    await page.mouse.up();
  };
  const tapText = async (sel, text) => {
    const i = await page.locator(`${top} ${sel}`).evaluateAll((els, x) => els.findIndex((e) => (e.querySelector('.item, .opt-text') || e.childNodes[0]).textContent.trim() === x.trim()), String(text));
    await page.locator(`${top} ${sel}`).nth(i).click();
  };
  const answer = async (n) => {
    const q = await page.evaluate((i) => window.__recall[i], n);
    await page.locator(`${top} .fc-front .quiz-q`, { hasText: q.q.trim() }).waitFor();
    await page.waitForTimeout(80);
    const kind = q.kind || ('number' in q ? 'num' : 'mc');
    if (kind === 'mc' || kind === 'best') await tapText('.opt', q.answer);
    else {
      if (kind === 'all') for (const a of q.answers) await tapText('.opt-tick', a);
      if (kind === 'order') for (const x of q.items) await tapText('.order-item', x);
      if (kind === 'match') for (const [l, r] of q.pairs) { await tapText('.match-col:first-child .match-item', l); await tapText('.match-col:last-child .match-item', r); }
      if (kind === 'gap') { if (q.choices) await tapText('.gap-chip', q.accept.find((a) => q.choices.includes(a))); else await page.locator(`${top} .gap-input`).fill(q.accept[0]); }
      if (kind === 'num') await page.locator(`${top} .quiz-num`).fill(String(q.number).replace('.', ','));
      await noOverflow(page, `${where} ${kind} filled in`, check);
      await page.locator(`${top} .quiz-check`).click();
    }
    await page.locator(`${top} .fc-back`).waitFor();
    await page.waitForFunction((sel) => { const b = document.querySelector(`${sel} .fc-back`); const next = document.querySelector(`${sel} .reel-next`); return b && !next.hidden; }, top);
  };
  try {
    await page.addInitScript(SKIP_WELCOME);
    await page.goto(server.base);
    await setUp(true);
    await go([0, 1, 2, 3, 4, 5, 6, 7]);
    await page.locator(`${top} .fc-front`).waitFor();
    check(await page.locator('.screen.due .btn-primary').count() === 0, 'a filled button next to the answers');
    check(await page.locator(top).getAttribute('aria-label') === 'Ophalen', 'the card has no name');
    await tall(`${top} .quiz-skip`);
    await noOverflow(page, where, check);
    await shot('question');
    await swipe(); // no peeking
    check(await page.locator(`${top} .fc-front`).count() === 1, 'a swipe turned or passed an open question');
    const wrong = await page.evaluate(() => window.__recall[0].options.find((o) => o !== window.__recall[0].answer));
    await tapText('.opt', wrong);
    check(await page.locator(`${top} .quiz-skip`).count() === 0, 'a tried question can still be skipped');
    await shot('wrong');
    await answer(0);
    check(await page.locator(`${top} .fc-back`).evaluate((f) => f.contains(document.activeElement)), 'the turned card has no focus');
    await tall(`${top} .reel-next`);
    await noOverflow(page, where, check);
    await shot('back');
    await swipe();
    await page.locator(`${top} .kind-all`).waitFor();
    check(await page.evaluate((sel) => { const a = document.activeElement; const c = document.querySelector(sel); return a === c || c.contains(a); }, top), 'the focus is not on the new card');
    await shot('all');
    // back to the card he turned, and on again: the open question is still there
    const swipeBack = async () => { await cardStill(page); const b = await page.locator(top).boundingBox(); const y = b.y + 40; await page.mouse.move(b.x + 40, y); await page.mouse.down(); await page.mouse.move(b.x + b.width * 0.5, y, { steps: 4 }); await page.mouse.move(b.x + b.width - 20, y, { steps: 4 }); await page.mouse.up(); };
    await swipeBack();
    await page.locator(`${top} .fc-back`).waitFor();
    check(await page.evaluate((sel) => document.querySelector(sel).contains(document.activeElement), top), 'looking back: the focus is not on the card');
    check(await page.locator(`${top} .reel-prev:visible`).count() === 0, 'an arrow back on the first card');
    await noOverflow(page, where, check);
    await shot('look-back');
    await swipe();
    await page.locator(`${top} .kind-all`).waitFor();
    // the quiet buttons of a long question can be scrolled to and tapped
    await page.locator(`${top} .quiz-skip`).scrollIntoViewIfNeeded();
    await tall(`${top} .quiz-skip`);
    check(await page.locator(`${top} .quiz-skip`).evaluate((b) => { const r = b.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b; }), 'Overslaan lies under something');
    await shot('all-end');
    await answer(1);
    await page.locator(`${top} .reel-next`).click();
    await page.locator(`${top} .kind-order`).waitFor();
    // the cross halfway: two are kept, nothing else moved
    await page.locator('.round-top .icon-btn').click();
    await page.locator('.screen.due').waitFor({ state: 'detached' });
    let s = await state();
    check(JSON.stringify(s) === JSON.stringify({ box: [1, 2, 1, 1, 1, 1, 1, 1], xp: 1, days: 0, log: [[1, 2]] }), `after the cross: ${JSON.stringify(s)}`);
    // the phone's back does the same
    await go([2, 3, 4]);
    await answer(2);
    await shot('order-back');
    await page.locator(`${top} .reel-next`).click();
    await page.locator(`${top} .kind-match`).waitFor();
    await noOverflow(page, where, check);
    await shot('match');
    await page.goBack();
    await page.locator('.screen.due').waitFor({ state: 'detached' });
    s = await state();
    check(s.box[2] === 2 && s.box[3] === 1 && s.log.length === 2, `after back: ${JSON.stringify(s)}`);
    // the page goes away halfway: kept too
    await go([3, 4]);
    await answer(3);
    await page.reload();
    await setUp(false);
    s = await state();
    check(s.box[3] === 2 && s.box[4] === 1 && s.log.length === 3, `after a reload: ${JSON.stringify(s)}`);
    // the rest to the end, the last but one skipped
    await go([4, 5, 6, 7]);
    await answer(4); await swipe();
    await page.locator(`${top} .quiz-num`).waitFor();
    await shot('number');
    await answer(5); await swipe();
    await page.locator(`${top} .quiz-kind`).waitFor();
    await page.locator(`${top} .quiz-skip`).click();
    await page.locator(`${top} .chart-svg`).waitFor();
    await noOverflow(page, where, check);
    await shot('chart');
    await answer(7);
    await page.goBack(); // back on the last card shows the result first
    await page.locator('.due-done.deck-top').waitFor();
    await page.waitForFunction(() => document.activeElement && document.activeElement.matches('.due-done .card-title'), null, { timeout: 3000 }).catch(() => check(false, 'the result heading has no focus'));
    s = await state();
    check(s.box[6] === 1 && s.box[7] === 2 && s.days === 1 && s.xp === 3 + 13, `at the end: ${JSON.stringify(s)}`);
    check((await page.locator('.due-done').textContent()).includes('+13 XP'), 'the result does not show the XP');
    check(await page.locator('.screen.due .btn-primary').count() === 0, 'a filled button on the result');
    await tall('.due-done .due-back');
    await noOverflow(page, where, check);
    await shot('result');
    await page.locator('.due-done .due-back').click();
    await page.locator('.screen.due').waitFor({ state: 'detached' });
    check((await state()).xp === 16, 'leaving after the end counted again');
  } catch (e) { check(false, e.message.split('\n')[0]); await shot('error').catch(() => {}); } finally { await ctx.close(); }
  return errors;
};

// A practice test (ui/practicetest.js) as one stack of cards, played with a finger's moves: every question of a real
// bank, right and wrong in turn; nothing may tell which. Back to change an answer, the hand-in card, the cross and the
// phone's back with every question answered, the result, and the answer cards that turn, the misses first.
export const testSection = (width, { scheme = 'light', reduced = false, big = false, height = 760, lang = 'nl', module: mod = 'pm.plan', id = 'level/4' }) => async ({ browser, server, out }) => {
  const errors = [];
  const where = `test ${width} ${scheme} ${lang}`;
  const check = (ok, m) => { if (!ok) errors.push(`${where}: ${m}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', hasTouch: true });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`));
  const shot = async (name) => { if (!out) return; await cardStill(page); await page.screenshot({ path: `${out}/test-${name}-${width}-${scheme}-${lang}.png` }); };
  const top = '.practice-test .deck-top';
  const tall = async (sel) => { await cardStill(page); const b = await page.locator(sel).first().boundingBox(); check(!!b && b.height >= 44 && b.width >= 44, `${sel} is smaller than 44 px`); };
  const swipe = async (dir) => {
    await cardStill(page);
    const b = await page.locator(top).boundingBox();
    const y = b.y + 30;
    const [from, to] = dir > 0 ? [b.x + b.width * 0.8, b.x + 10] : [b.x + 40, b.x + b.width - 20];
    await page.mouse.move(from, y); await page.mouse.down();
    await page.mouse.move((from + to) / 2, y, { steps: 4 }); await page.mouse.move(to, y, { steps: 4 });
    await page.mouse.up();
  };
  const tests = () => page.evaluate(() => { const c = JSON.parse(localStorage.getItem('spraakwater:v1')).courses; return Object.values(c).flatMap((x) => Object.values((x && x.tests) || {})); });
  // Fills the card on top in the page itself: right or wrong, whatever its kind. Returns the kind.
  const answer = (right) => page.evaluate(async ([sel, good]) => {
    const el = document.querySelector(sel);
    const { judge, kindOf } = await import('/src/core/questionkinds.js');
    // several questions may share their first line ("Vul het woord in"): one of their own words has to be on the card too
    const own = (x) => (x.text ? x.text.split('___')[0] : x.options ? x.options[0] : x.items ? x.items[0] : x.pairs ? x.pairs[0][0] : '').trim();
    const q = window.__bank.find((x) => x.q === el.querySelector('.quiz-q').textContent && el.textContent.includes(own(x)));
    if (!q) return `no question for ${el.querySelector('.quiz-q').textContent}`;
    const kind = kindOf(q);
    const byText = (s, x) => [...el.querySelectorAll(s)].find((b) => (b.querySelector('.item, .opt-text') || b).textContent.trim() === String(x).trim());
    if (kind === 'mc' || kind === 'best') { byText('.opt', good ? q.answer : q.options.find((o) => o !== q.answer)).click(); return kind; }
    if (kind === 'all') for (const o of good ? q.answers : q.options) byText('.opt-tick', o).click();
    if (kind === 'num') { const i = el.querySelector('.quiz-num'); i.value = good ? String(q.number).replace('.', ',') : '98765'; i.dispatchEvent(new Event('input')); }
    if (kind === 'gap') { const i = el.querySelector('.gap-input'); if (i) { i.value = good ? q.accept[0] : 'zzz'; i.dispatchEvent(new Event('input')); } else byText('.gap-chip', q.choices.find((c) => judge(q, c) === good)).click(); }
    if (kind === 'order') for (const x of good ? q.items : [...q.items].reverse()) byText('.order-item', x).click();
    if (kind === 'match') q.pairs.forEach(([l], i) => { byText('.match-col:first-child .match-item', l).click(); byText('.match-col:last-child .match-item', q.pairs[(i + (good ? 0 : 1)) % q.pairs.length][1]).click(); });
    return kind;
  }, [top, right]);
  const silent = async (when) => {
    const n = await page.evaluate(() => document.querySelectorAll('.practice-test :is(.fc-wrong, .fc-right, .fc-wrong-part, .fc-back, .fc-buzz, .fc-petrol)').length);
    check(n === 0, `${when}: something shows right or wrong`);
  };
  try {
    await page.addInitScript(SKIP_WELCOME);
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    if (big) await page.evaluate(() => {
      const root = document.documentElement;
      for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) { const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`)); if (v) root.style.setProperty(`--text-${k}`, `${v * 1.3}px`); }
    });
    await page.evaluate(async ([m, l, test]) => {
      const { MODULES, loadBank } = await import('/src/content/courses/index.js');
      const meta = MODULES.find((x) => x.id === m);
      const a = window.__app;
      a.setState({ ...a.state, settings: { ...a.state.settings, lang: l }, courses: { ...a.state.courses, [meta.subject]: { ...(a.state.courses[meta.subject] || { sessions: [] }), lessons: Object.fromEntries(meta.lessons.map((x) => [x, { passed: 1, read: 1 }])) } } });
      window.__bank = (await loadBank(m, a.lang)).items;
      a.go('module', { subject: meta.subject, moduleId: m });
      a.go('test', { subject: meta.subject, moduleId: m, testId: `${m}/${test}`, from: 'module' });
    }, [mod, lang, id]);
    await page.locator(`${top} .reel-next:visible`).waitFor();
    check(await page.locator('.practice-test .btn-primary:visible').count() === 0, 'a filled button on the intro');
    await noOverflow(page, where, check);
    await shot('intro');
    await swipe(1);
    const total = Number((await page.locator(`${top} .fc-count`).textContent()).match(/\d+/g)[1]);
    const seen = new Set();
    for (let i = 0; i < total; i++) {
      await page.locator(`${top} .fc-count`, { hasText: new RegExp(`${i + 1} (van|of) ${total}$`) }).waitFor();
      await cardStill(page);
      if (i === 0) { await swipe(1); check((await page.locator(`${top} .fc-count`).textContent()).includes(`1 `), 'a swipe passed an open question'); await cardStill(page); }
      const right = i % 3 !== 1;
      const kind = await answer(right);
      check(!kind.startsWith('no '), kind);
      await silent(`question ${i + 1}`);
      if (!seen.has(kind)) { seen.add(kind); await noOverflow(page, `${where} ${kind}`, check); if (!['mc', 'best'].includes(kind)) await shot(kind); }
      const go = page.locator(`${top} .quiz-check`);
      if (!['mc', 'best'].includes(kind)) { if (i % 2) await swipe(1); else await go.click(); }
      await silent(`after question ${i + 1}`);
      if (i === 2) { // back twice, change nothing, on again
        await page.locator(`${top} .fc-count`, { hasText: /4 (van|of)/ }).waitFor(); // the moment the tap shows takes no swipe
        await swipe(-1); await page.locator(`${top} .fc-count`, { hasText: /3 (van|of)/ }).waitFor();
        await swipe(-1); await page.locator(`${top} .fc-count`, { hasText: /2 (van|of)/ }).waitFor();
        await silent('looking back');
        await shot('back');
        await swipe(1); await page.locator(`${top} .fc-count`, { hasText: /3 (van|of)/ }).waitFor();
        await page.locator(`${top} .reel-next`).click();
      }
    }
    await page.locator(`${top}.hand-in`).waitFor();
    check(await page.locator(`${top} .btn-primary`).count() === 1, 'one filled button on the hand-in card');
    await tall('.test-hand');
    await noOverflow(page, where, check);
    await shot('hand-in');
    await swipe(1);
    check(await page.locator('.reel-hint:not(:empty)').count() === 1 && await page.locator(`${top}.hand-in`).count() === 1, 'a swipe handed in, or said nothing');
    await page.waitForTimeout(700);
    for (const how of ['cross', 'back']) {
      await swipe(-1);
      await page.locator(`${top} .fc-count`).waitFor();
      if (how === 'cross') { await swipe(-1); await swipe(-1); await page.locator(`${top} .fc-count`, { hasText: new RegExp(`^\\D*${total - 2} `) }).waitFor(); }
      if (how === 'cross') await page.locator('.round-top .icon-btn').click(); else await page.goBack();
      await page.locator(`${top}.hand-in`).waitFor({ timeout: 5000 }).catch(() => check(false, `the ${how} did not go to the hand-in card`));
    }
    check(await page.locator('.test-hand:visible').count() === 1, 'an empty hand-in card');
    // a number goes to that question; a swipe on from there is back at the card
    await tall('.test-jump .btn');
    await cardStill(page);
    await page.locator('.test-jump .btn').first().click();
    await page.locator(`${top} .fc-count`, { hasText: /1 (van|of)/ }).waitFor();
    await silent('question 1 again');
    await swipe(1);
    await page.locator(`${top}.hand-in`).waitFor();
    // the app closed before he handed in: the test opens where he was
    await page.reload();
    await page.waitForFunction(() => window.__app);
    await page.evaluate(([m, test, subject]) => { window.__app.go('module', { subject, moduleId: m }); window.__app.go('test', { subject, moduleId: m, testId: `${m}/${test}`, from: 'module' }); }, [mod, id, mod.split('.')[0]]);
    await page.locator(`${top}.hand-in`).waitFor();
    await noOverflow(page, where, check);
    await shot('hand-in-kept');
    check((await tests()).length === 0, 'a score before he handed in');
    await cardStill(page);
    await page.locator('.test-hand').click();
    await page.locator(`${top}.test-done`).waitFor();
    const rec = (await tests())[0];
    const missed = Math.floor((total + 1) / 3);
    check(rec && rec.attempts === 1 && rec.last === Math.floor(((total - missed) * 100) / total), `the record: ${JSON.stringify(rec)} of ${total}`);
    check(await page.locator(`${top} .btn-primary:visible`).count() <= 1, 'more than one filled button on the result');
    await tall(`${top} .test-back`);
    await noOverflow(page, where, check);
    await shot('result');
    await page.locator(`${top}`).evaluate((e) => { e.scrollTop = e.scrollHeight; });
    await shot('result-end');
    await swipe(-1);
    check(await page.locator(`${top}.test-done`).count() === 1, 'back to the questions after handing in');
    for (let i = 0; i < total; i++) {
      await swipe(1);
      const label = new RegExp(i < missed ? `^(Fout|Wrong), ${i + 1} ` : `^(Goed|Right), ${i - missed + 1} `);
      await page.locator(`${top} .fc-front .fc-count`, { hasText: label }).waitFor({ timeout: 5000 }).catch(() => check(false, `answer card ${i + 1}: not ${label}`));
      await cardStill(page);
      if (i === 0) { await tall(`${top} .answer-turn`); await shot('answer'); }
      if (i > 1 && i !== missed) continue;
      if (i) await page.locator(`${top} .answer-turn`).click(); else await page.locator(`${top} .quiz-q`).tap();
      await page.locator(`${top} .fc-back`).waitFor();
      await noOverflow(page, where, check);
      await shot(`answer-back-${i}`);
    }
    await page.locator('.round-top .icon-btn').click();
    await page.locator('.practice-test').waitFor({ state: 'detached' });
    check((await tests())[0].attempts === 1, 'leaving scored it again');
  } catch (e) { check(false, e.message.split('\n')[0]); await shot('error').catch(() => {}); } finally { await ctx.close(); }
  return errors;
};

// The hard cases: both pilots, and three of the later ones, played to the end once at 360 or 412 px. The block on the subject home (locked, then
// open), a choice confirmed by a drag, a key and the small arrow, nothing about quality before the end, a reload
// half way, the review, and no sideways scroll. A confirmed choice turns the card to what happened; a tap turns it back and
// forth, and the next gesture goes on. `big`: all text that much larger. `offline`: the last part without a network.
const CASE_PLAYS = { 'eng.case.pomphuis': { subject: 'eng', anchor: 'eng.quality', steps: 6 }, 'pm.case.omstellen': { subject: 'pm', anchor: 'pm.stuck', steps: 5 },
  'eng.case.ovenlager': { subject: 'eng', anchor: 'eng.maintenance', steps: 5 }, 'eng.case.modem': { subject: 'eng', anchor: 'eng.ot', steps: 5 }, 'pm.case.aanvoerder': { subject: 'pm', anchor: 'pm.lead', steps: 5 },
  'pm.case.golive': { subject: 'pm', anchor: 'pm.itproject', steps: 5, roads: true } };
const PILOTS = ['eng.case.pomphuis', 'pm.case.omstellen'];
const QUALITY = /(Sterk|Verdedigbaar|Riskant|Schadelijk|Leerzame run|ervaren adviseur|Strong|Defensible|Risky|Harmful)/;
export const caseSection = ({ width, height = width > 400 ? 820 : 740, scheme = 'light', lang = 'nl', big = false, offline = false, ids = PILOTS }) => async ({ browser, server, out }) => {
  const errors = [];
  const factor = big === true ? 1.3 : big || 1;
  const tag = `cases-${width}-${scheme}${lang === 'en' ? '-en' : ''}${big ? `-${Math.round(factor * 100)}` : ''}`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: scheme === 'dark' ? 'reduce' : 'no-preference', serviceWorkers: offline ? 'allow' : 'block' });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng', swipeSeen: true }, settings: { lang: '${lang}' } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  // Larger text: every text size token that much larger (all sizes in the app are these tokens or follow from them).
  const scale = () => (big ? page.evaluate((by) => {
    const root = document.documentElement;
    if (root.dataset.big) return;
    root.dataset.big = '1';
    for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) {
      const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`));
      if (v) root.style.setProperty(`--text-${k}`, `${v * by}px`);
    }
  }, factor) : null);
  const card = page.locator('.reel-card.deck-top');
  const turned = async (face) => { await card.locator(`.fc-${face}`).waitFor(); await settle(); };
  // under larger text the back can be longer than the card: the gesture pages from its end
  const toEnd = () => card.evaluate((e) => { e.scrollTop = e.scrollHeight; });
  const settle = () => page.waitForTimeout(600);
  const shot = async (name) => { await scale(); await cardStill(page); await page.screenshot({ path: `${out}/${tag}-${name}.png` }); };
  const tidy = async (where) => {
    await scale();
    await noOverflow(page, `${tag} ${where}`, check);
    const inner = await card.evaluate((e) => e.scrollWidth - e.clientWidth);
    check(inner <= 1, `${where}: the card scrolls sideways by ${inner}px`);
  };
  const arrow = () => card.locator('.reel-next').click();
  const drag = async () => {
    const b = await page.locator('.reel').boundingBox();
    const y = b.y + b.height - 70;
    await page.mouse.move(b.x + b.width - 40, y);
    await page.mouse.down();
    await page.mouse.move(b.x + 40, y, { steps: 8 });
    await page.mouse.up();
  };
  const ways = [drag, () => page.keyboard.press('ArrowRight'), arrow];

  // Locked: one line, no button.
  await page.evaluate(() => window.__app.setSubject('eng'));
  await page.locator('.case-block').waitFor();
  check(await page.locator('.case-block button').count() === 0, 'a locked case has no button');
  await page.locator('.case-block').scrollIntoViewIfNeeded();
  await shot('home-locked');
  await page.evaluate(async (plays) => {
    const { MODULES } = await import('/src/content/courses/index.js');
    const a = window.__app;
    const courses = { ...a.state.courses };
    for (const p of plays) {
      const lessons = Object.fromEntries(MODULES.find((m) => m.id === p.anchor).lessons.map((id) => [id, { passed: 1 }]));
      courses[p.subject] = { ...courses[p.subject], lessons: { ...courses[p.subject]?.lessons, ...lessons } };
    }
    a.setState({ ...a.state, courses });
  }, ids.map((id) => CASE_PLAYS[id]));

  for (const id of ids) {
    const { subject, steps, roads } = CASE_PLAYS[id];
    const short = id.split('.').pop();
    const recordNow = () => page.evaluate(([s, c]) => window.__app.state.courses[s].cases?.[c], [subject, id]);
    await page.evaluate((s) => window.__app.setSubject(s), subject);
    const row = page.locator(`button.case-row[data-case="${id}"]`);
    await row.waitFor();
    await row.scrollIntoViewIfNeeded();
    await shot(`${short}-home-open`);
    await row.click();
    await card.locator('.case-head').waitFor();
    await settle();
    await tidy('situation');
    await shot(`${short}-1-situation`);
    await arrow(); await settle();
    await tidy('people');
    await shot(`${short}-2-people`);
    await arrow(); await settle();
    for (let i = 0; i < steps; i++) {
      await card.locator('.case-opt').first().waitFor();
      const text = await card.innerText();
      check(!QUALITY.test(text), `step ${i + 1} says something about quality: ${text.match(QUALITY)?.[0]}`);
      check(await card.locator('.reel-next').isHidden(), `step ${i + 1}: the way on shows before a choice`);
      await tidy(`step ${i + 1}`);
      // a swipe without a choice stays
      await drag(); await settle();
      check(await card.locator('.case-opt').count() > 0 && await card.locator('.case-opt:disabled').count() === 0, `step ${i + 1}: turned without a choice`);
      const need = /(Kies er twee|Pick two)/.test(await card.innerText()) ? 2 : 1;
      for (let k = 0; k < need; k++) await card.locator('.case-opt').nth((i + k) % 3).click();
      check(await card.locator('.case-hint').innerText() !== '', `step ${i + 1}: no line that says how to confirm`);
      const inSight = await page.evaluate(() => {
        const r = document.querySelector('.deck-top .case-hint').getBoundingClientRect();
        const c = document.querySelector('.deck-top').getBoundingClientRect();
        const bar = document.querySelector('.reel-hint');
        return { line: r.top >= c.top && r.bottom <= Math.min(c.bottom, innerHeight) + 1, bar: !bar.textContent && getComputedStyle(bar).visibility === 'visible' };
      });
      check(inSight.line, `step ${i + 1}: the line that says how to confirm is out of sight`);
      check(!inSight.bar, `step ${i + 1}: an empty bar lies over the card`);
      check(((await recordNow())?.progress?.p.split('.').length || 0) === i, `step ${i + 1}: saved before the card was turned`);
      if (i === 0 || need === 2) { await card.locator('.case-hint').scrollIntoViewIfNeeded(); await shot(`${short}-step${i + 1}-chosen`); }
      const place = await page.locator('.reel-place').innerText();
      await ways[i % ways.length]();
      if (i === 1) for (const ms of [80, 300]) { await page.waitForTimeout(ms); await page.keyboard.press('ArrowRight'); } // more of the same on top of it does not skip the back
      await turned('back');
      if (i < steps - 1) check((await recordNow())?.progress?.p.split('.').length === i + 1, `step ${i + 1}: not saved after turning (${JSON.stringify(await recordNow())})`);
      check(await page.locator('.reel-place').innerText() === place, `step ${i + 1}: the confirming gesture left the card`);
      const back = await card.locator('.fc-back').innerText();
      check(!QUALITY.test(await card.locator('.fc-head').innerText()), `step ${i + 1}: the back says something about quality`);
      check(await card.locator('.fc-back').getAttribute('data-result') === 'chosen', `step ${i + 1}: the back carries a result`);
      check(await card.locator('.case-hint').innerText() === '', `step ${i + 1}: the line of the front stays under the back`);
      await tidy(`back ${i + 1}`);
      if (i === 0 || need === 2) await shot(`${short}-step${i + 1}-back`);
      if (i === 0) {
        // a tap turns it back and forth; the quiet button too, by the keyboard, and the focus goes with it
        await card.locator('.fc-title').click(); await turned('front');
        check(await card.locator('.case-opt:disabled.case-on').count() === need, 'turned back: his choice, closed');
        await shot(`${short}-step1-turned-back`);
        const button = card.locator('.fc-front .answer-turn');
        await button.scrollIntoViewIfNeeded();
        check((await button.boundingBox()).height >= 44, 'the turn button is under 44 px');
        await button.focus();
        await page.keyboard.press('Enter'); await turned('back');
        check(await page.evaluate(() => document.activeElement?.classList.contains('fc-title')), 'after a turn by the keyboard the heading of the back has the focus');
        check(await card.locator('.fc-back').innerText() === back, 'turned twice, the back is another one');
      }
      await toEnd();
      await ways[(i + 1) % ways.length](); await settle();
      if (i < steps - 1) check(await card.locator('.fc-front .case-opt').count() > 0, `step ${i + 1}: the next gesture did not go on`);
      if (i === 2) {
        if (offline) {
          await page.evaluate(() => navigator.serviceWorker.ready);
          await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30000 }).catch(() => {});
          await ctx.setOffline(true);
        }
        await page.reload();
        await page.waitForFunction(() => window.__app);
        await page.evaluate((s) => window.__app.setSubject(s), subject);
        await page.locator(`button.case-row[data-case="${id}"]`).click();
        await card.locator('.case-opt').first().waitFor();
        await settle();
        check((await page.locator('.reel-place').innerText()).includes(`${i + 2}`), 'after a reload he is at the next step');
        check(await card.locator('.fc-front .case-after').count() === 1, 'after a reload the card does not say what happened');
        await shot(`${short}-reopened`);
        // back: the step before lies on its back; turned, his choice and nothing to change
        await card.locator('.reel-prev').click(); await settle();
        check(await card.locator('.fc-back').count() === 1, 'the step before does not lie on its back');
        await card.locator('.fc-back .answer-turn').click(); await turned('front');
        check(await card.locator('.case-opt:disabled.case-on').count() > 0, 'the step before shows his choice, closed');
        await toEnd();
        await arrow(); await settle();
      }
    }
    const rec = await recordNow();
    check(rec && rec.plays === 1 && !rec.progress && rec.done, `the play is counted once: ${JSON.stringify(rec)}`);
    await tidy('later');
    await shot(`${short}-3-later`);
    await arrow(); await settle();
    await card.locator('.case-band').waitFor();
    check(await card.locator('.case-marks li').count() === steps, 'a mark per step');
    await tidy('outcome');
    await shot(`${short}-4-outcome`);
    for (let k = 0; k < steps; k++) {
      await arrow(); await settle();
      await tidy(`review ${k + 1}`);
      if (k === 0 || await card.locator('.case-choice-harm').count()) await shot(`${short}-5-review${k + 1}`);
    }
    if (roads) { // the two roads: one card, a tap turns it, a swipe goes on
      await arrow(); await settle(); await tidy('two roads');
      check(await card.evaluate((e) => e.classList.contains('case-roads-card')), 'no card with the two roads after the steps');
      const fits = async (side) => { // at normal text size each side fits the card
        const over = await card.evaluate((e) => e.scrollHeight - e.clientHeight);
        if (!big) check(over <= 1, `two roads, ${side}: ${over}px longer than the card`);
      };
      await fits('front'); await shot(`${short}-5-roads-front`);
      await card.locator('.fc-front .case-road-cost').click(); await turned('back');
      await tidy('two roads, turned'); await fits('back'); await shot(`${short}-5-roads-back`);
      const button = card.locator('.fc-back .answer-turn');
      await button.scrollIntoViewIfNeeded();
      check((await button.boundingBox()).height >= 44, 'the turn button is under 44 px');
      await button.click(); await turned('front');
      await toEnd();
    }
    await arrow(); await settle(); await tidy('after'); await shot(`${short}-6-after`);
    await arrow(); await settle(); await tidy('people');
    await arrow(); await settle(); await tidy('takeaways');
    await card.locator('.case-again').scrollIntoViewIfNeeded();
    await shot(`${short}-7-take`);
    check(await card.locator('.reel-next').count() === 0, 'nothing after the last card');
    check(await page.locator('.reel-card.deck-top .btn-primary').count() === 0, 'no filled button in a case');
    // closed with the cross (the first case) or the phone's back: back on the home, and the case opens on its review
    if (id === ids[0]) await page.locator('.round-top .icon-btn').click(); else await page.goBack();
    await page.locator(`button.case-row[data-case="${id}"]`).click();
    await card.locator('.case-band').waitFor();
    if (id === ids[0]) {
      const xp = await page.evaluate(() => window.__app.state.xp);
      for (let k = 0; k < steps + 3 + (roads ? 1 : 0); k++) { await arrow(); await page.waitForTimeout(150); }
      await settle();
      await card.locator('.case-again').click();
      await card.locator('.case-head').waitFor();
      check(await page.evaluate(() => window.__app.state.xp) === xp, 'playing again gives nothing');
    }
  }
  await ctx.close();
  return errors;
};

// "Wereld nu" with the sample pack of the repository (no week pack is published, and none is switched on here): the
// question of an item is a small card inside the item's card; a tap on an option turns it, a tap turns it back and
// forth, the item counts as before, a swipe goes on and the phone's back goes to the list.
export const nowSection = ({ width, height, scheme = 'light', lang = 'nl', big = 0, reduced = false }) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `now-${width}-${scheme}-${lang}${big ? `-${Math.round(big * 100)}` : ''}`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: true, colorScheme: scheme, reducedMotion: reduced ? 'reduce' : 'no-preference', serviceWorkers: 'block' });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'world', swipeSeen: true }, settings: { lang: '${lang}' } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  await page.evaluate(async (by) => {
    const { samplePack, sampleIndex } = await import('/tests/fixtures/nowpack-sample.js');
    window.__app.nowSource = { index: async () => sampleIndex(), pack: async () => samplePack() };
    if (by) {
      const root = document.documentElement;
      for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) {
        const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`));
        if (v) root.style.setProperty(`--text-${k}`, `${v * by}px`);
      }
    }
    window.__app.go('now', {});
  }, big);
  const card = page.locator('.reel-card.deck-top');
  const settle = () => page.waitForTimeout(900);
  const shot = async (name) => { await cardStill(page); await page.screenshot({ path: `${out}/${tag}-${name}.png` }); };
  const tidy = async (where) => {
    await noOverflow(page, `${tag} ${where}`, check);
    check(await card.evaluate((e) => e.scrollWidth - e.clientWidth) <= 1, `${where}: the card scrolls sideways`);
  };
  const stored = () => page.evaluate(() => JSON.stringify([window.__app.state.courses.world.lessons, window.__app.state.xp || 0]));
  try {
    await page.locator('.now-row').first().tap();
    await card.locator('.now-fc .fc-front').first().waitFor();
    await settle();
    const q1 = card.locator('.now-q').first();
    await shot('1-guess');
    await tidy('guess');
    check(await card.locator('.now-body').isHidden(), 'the story shows before the guess');
    const empty = await stored();
    // a tap on the card beside an option does not turn an open question
    await q1.locator('.quiz-q').tap(); await page.waitForTimeout(300);
    check(await q1.locator('.fc-back').count() === 0, 'an open question turned');
    await q1.locator('.opt').first().tap();
    await q1.locator('.fc-back').waitFor();
    await card.locator('.now-story').waitFor();
    await settle();
    await shot('2-turned');
    await tidy('turned');
    check(await stored() === empty, 'one of two answered and something is stored');
    check(await card.locator('.reel-next').count() === 1, 'the item card itself lost its arrow');
    const answer = await q1.locator('.fc-back').innerText();
    await q1.locator('.fc-head').tap();
    await q1.locator('.fc-front').waitFor(); await settle();
    check(await q1.locator('.opt:disabled').count() > 1, 'turned back: the options are open again');
    check(await q1.locator('.opt.fc-right .fc-right-label').isVisible(), 'the right option is marked by colour alone');
    await shot('3-turned-back');
    // a tap on a closed option turns the card too
    await page.waitForTimeout(400);
    const o = await q1.locator('.opt').first().boundingBox();
    await page.touchscreen.tap(o.x + o.width / 2, o.y + o.height / 2);
    await q1.locator('.fc-back').waitFor(); await settle();
    await q1.locator('.fc-head').tap();
    await q1.locator('.fc-front').waitFor(); await settle();
    const button = q1.locator('.answer-turn');
    check((await button.boundingBox()).height >= 44, 'the turn button is under 44 px');
    await button.focus();
    await page.keyboard.press('Enter');
    await q1.locator('.fc-back').waitFor(); await settle();
    check(await page.evaluate(() => document.activeElement?.classList.contains('fc-title')), 'by the keyboard the focus does not go to the heading');
    check(await q1.locator('.fc-back').innerText() === answer, 'turned twice, the back is another one');
    // the second question: the item counts at the tap
    const q2 = card.locator('.now-q').nth(1);
    await q2.locator('.opt').first().scrollIntoViewIfNeeded();
    await q2.locator('.opt').first().tap();
    check(await stored() !== empty, 'the item did not count at the tap');
    await q2.locator('.fc-back').waitFor(); await settle();
    check((await card.locator('.now-done').innerText()).includes('+2 XP'), 'the line that it is read is not there');
    // seen without scrolling: the XP stands at the top of the back
    const chip = await q2.locator('.fc-back .fc-xp').boundingBox();
    const view = await card.boundingBox();
    check(chip.y >= view.y && chip.y + chip.height <= view.y + view.height - 40, 'the XP is out of sight');
    await shot('4-second-turned');
    await tidy('second');
    check(await page.locator('.now-screen .btn-primary').count() === 0, 'a filled button on an item');
    // a swipe goes on
    const at = await card.locator('.now-meta').innerText();
    await card.evaluate((e) => { e.scrollTop = 0; });
    const b = await page.locator('.reel').boundingBox();
    await page.mouse.move(b.x + b.width - 40, b.y + 60);
    await page.mouse.down();
    await page.mouse.move(b.x + 40, b.y + 60, { steps: 8 });
    await page.mouse.up();
    await settle();
    check(await card.locator('.now-meta').innerText() !== at, 'a swipe did not go on');
    await page.goBack();
    await page.locator('.now-row').first().waitFor();
    check(await page.locator('.now-row.read').count() === 1, 'the list does not mark one item as read');
    const kept = await stored();
    await page.locator('.now-row').first().tap();
    await card.locator('.now-fc .fc-front').first().waitFor(); await settle();
    check(await card.locator('.now-body').isVisible(), 'read before: the story waits for a guess again');
    await card.locator('.now-q').first().locator('.opt').first().scrollIntoViewIfNeeded();
    await card.locator('.now-q').first().locator('.opt').first().tap();
    await card.locator('.now-q .fc-back').first().waitFor();
    check(await stored() === kept, 'answered again and something changed');
    await page.goBack();
    await page.locator('.now-row').first().waitFor();
  } catch (e) { check(false, e.message.split('\n')[0]); await shot('error').catch(() => {}); } finally { await ctx.close(); }
  return errors;
};

// The list of cases on a subject's home: none open, one open, all open, and all open with the rest unfolded.
export const caseListSection = ({ width, scheme = 'light', lang = 'nl', big = false }) => async ({ browser, server, out }) => {
  const errors = [];
  const tag = `caselist-${width}-${scheme}-${lang}${big ? '-130' : ''}`;
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 2, colorScheme: scheme, serviceWorkers: 'block' });
  await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng', swipeSeen: true }, settings: { lang: '${lang}' } })); } catch {}`);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
  const files = [];
  page.on('request', (r) => { if (/content\/cases\/(?!index\.js)|ui\/casescreen/.test(r.url())) files.push(r.url()); });
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  if (big) await page.evaluate(() => {
    const root = document.documentElement;
    for (const k of ['2xs', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl']) {
      const v = parseFloat(getComputedStyle(root).getPropertyValue(`--text-${k}`));
      if (v) root.style.setProperty(`--text-${k}`, `${v * 1.3}px`);
    }
  });
  for (const subject of ['eng', 'pm']) for (const [name, count, rows] of [['none', 0, 1], ['one', 1, 1], ['all', 99, 3]]) {
    await page.evaluate(async ([s, n]) => {
      const { MODULES } = await import('/src/content/courses/index.js');
      const { CASES } = await import('/src/content/cases/index.js');
      const a = window.__app;
      const ids = CASES.filter((c) => c.subject === s).slice(0, n).flatMap((c) => MODULES.find((m) => m.id === c.anchor).lessons);
      a.setState({ ...a.state, courses: { ...a.state.courses, [s]: { ...a.state.courses[s], lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])) } } });
      a.setSubject(s);
    }, [subject, count]);
    const block = page.locator('.case-block');
    await block.waitFor();
    check(await block.locator('> .case-row').count() === rows, `${subject} ${name}: not ${rows} rows in sight`);
    const shot = async (n) => { await block.scrollIntoViewIfNeeded(); await block.screenshot({ path: `${out}/${tag}-${subject}-${n}.png` }); };
    const height = (await block.boundingBox()).height;
    check(height <= (big ? 480 : 360), `${subject} ${name}: the block is ${Math.round(height)}px high`);
    await shot(name);
    await noOverflow(page, `${tag} ${subject} ${name}`, check);
    await block.locator('.case-more > summary').click();
    check(await block.locator('.case-more .case-row').last().isVisible(), `${subject} ${name}: the rest does not unfold`);
    await noOverflow(page, `${tag} ${subject} ${name} unfolded`, check);
    await shot(`${name}-unfolded`);
  }
  check(files.length === 0, `a case or its screen was fetched before one was opened: ${files}`);
  await ctx.close();
  return errors;
};

export const microSections = [
  { name: 'a drill in a lesson: every way out of the round, a reload, a link', run: drillSection },
  { name: 'a lesson in one piece at 360 x 740: guess, read, example, questions, end', run: wholeSection({ width: 360 }) },
  { name: 'a lesson in one piece at 412 x 820, dark, English, reduced motion', run: wholeSection({ width: 412, scheme: 'dark', lang: 'en', reduced: true }) },
  { name: 'a lesson in one piece at 360 x 740 with all text at 200 percent', run: wholeSection({ width: 360, big: 2 }) },
  ...[320, 390].map((w) => ({ name: `the last read card of a split lesson at ${w} px: said line and figure after an example or a film`, run: endExtrasSection(w) })),
  ...[320, 360, 390].map((w) => ({ name: `lesson reel at ${w} px: no scroll, the question card locks forward, the strip, reload resumes`, run: reelSection(w) })),
  { name: 'lesson reel: reduced motion changes cards without a slide', run: reelReducedSection },
  ...[320, 360, 390].map((w) => ({ name: `deck at ${w} px: swiped left through eng.gridbasics.basics, painting and Ken on the first read card, a flipped card takes a swipe`, run: deckSection(w) })),
  ...[320, 360, 390].flatMap((w) => ['nl', 'en'].map((lang) => ({ name: `trail at ${w} px (${lang}): the resume line shows whole`, run: trailLineSection(w, lang) }))),
  { name: 'deck at 390 px: a drag on the film card\'s video is the video\'s, not a swipe', run: filmScrubSection(390) },
  ...[320, 390].map((w) => ({ name: `speaking topic 2 (pitch) at ${w} px: five parts, two done, the why fold after the text, no horizontal scroll`, run: pitchSection(w) })),
  ...[320, 390].map((w) => ({ name: `the why at ${w} px: visible on the voltage band part, unfolds by tap and keyboard, no horizontal scroll`, run: whySection(w) })),
  { name: 'the why in dark mode with reduced motion: the depth opens without animating', run: whySection(390, { scheme: 'dark', reduced: true }) },
  ...[320, 360, 390].map((w) => ({ name: `flashcards at ${w} px: buzz and lock, flip, repeat series, reload resumes, end screen`, run: flashSection(w) })),
  { name: 'flashcards with reduced motion: outline without a buzz, the back fades in at once', run: flashReducedSection },
  { name: 'flashcards in dark mode: wrong option, first-try back and repeat card', run: flashDarkSection },
  ...[320, 390].map((w) => ({ name: `Snap ik niet at ${w} px: a tap shows the simpler text or a plain "not yet" and records the flag, offline too`, run: helpSection(w, { shot: true }) })),
  { name: 'Snap ik niet in dark mode with reduced motion', run: helpSection(390, { scheme: 'dark', reduced: true, shot: true }) },
  ...[320, 390].map((w) => ({ name: `reply at ${w} px: lines, muted while read, one take, numbers only, off when hidden`, run: replySection(w) })),
  { name: 'reply at 320 px with text at 150 percent', run: replySection(320, { big: true }) },
  { name: 'reply at 360 px with the facts on screen, text at 130 percent', run: replySection(360, { big: true, facts: true }) },
  { name: 'reply in dark mode with reduced motion', run: replySection(390, { scheme: 'dark', reduced: true }) },
  { name: 'reply on a phone: hear the line before you read it', run: replyExtraSection('ear') },
  { name: 'reply on a phone: the other person cuts in', run: replyExtraSection('cut') },
  { name: 'reply at 320 px, dark: hear the line before you read it', run: replyExtraSection('ear', { width: 320, scheme: 'dark' }) },
  { name: 'reply without a microphone at 320 px', run: replySection(320, { denied: true }) },
  ...['light', 'dark'].flatMap((scheme) => [
    { name: `Dit ken ik al at 360 px (${scheme}): played as cards, left halfway, passed, Werkkennis is offered, undone with two taps`, run: knownCheckSection(360, { pass: true, scheme }) },
    { name: `Dit ken ik al at 360 px (${scheme}): not passed, the lessons to open and tomorrow again`, run: knownCheckSection(360, { pass: false, scheme }) },
  ]),
  { name: 'Dit ken ik al at 320 px with text at 130 percent and reduced motion', run: knownCheckSection(320, { pass: true, reduced: true, big: true, height: 640 }) },
  { name: 'Ophalen as cards at 360 px with text at 130 percent: every kind, skipped, left halfway three ways', run: dueSection(360, { big: true }) },
  { name: 'Ophalen as cards at 412 px, dark, reduced motion', run: dueSection(412, { scheme: 'dark', reduced: true, height: 892 }) },
  { name: 'a practice test as cards at 360 px with text at 130 percent: silent until he hands in, then the answers', run: testSection(360, { big: true }) },
  { name: 'a practice test as cards at 412 px, dark, English, reduced motion', run: testSection(412, { scheme: 'dark', lang: 'en', reduced: true, height: 892 }) },
  { name: 'a practice test of world.how at 360 px', run: testSection(360, { module: 'world.how', id: 'level/4' }) },
  ...[360, 412].map((w) => ({ name: `hard cases at ${w} px: both pilots played to the end, reload half way, the review`, run: caseSection({ width: w }) })),
  { name: 'hard cases at 360 px, dark, English, reduced motion, offline after a reload', run: caseSection({ width: 360, scheme: 'dark', lang: 'en', offline: true, ids: ['pm.case.omstellen'] }) },
  { name: 'hard cases at 360 px with all text at 130 percent', run: caseSection({ width: 360, big: true, ids: ['eng.case.pomphuis'] }) },
  { name: 'hard cases at 360 px, text at 130 percent: the oven bearing and the captain', run: caseSection({ width: 360, big: true, ids: ['eng.case.ovenlager', 'pm.case.aanvoerder'] }) },
  { name: 'hard cases at 412 px, dark, English, offline: the quick little box', run: caseSection({ width: 412, scheme: 'dark', lang: 'en', offline: true, ids: ['eng.case.modem'] }) },
  { name: 'hard cases at 360 x 740: the go-live, with its two roads', run: caseSection({ width: 360, ids: ['pm.case.golive'] }) },
  { name: 'hard cases at 412 x 820, dark, English: the go-live, with its two roads', run: caseSection({ width: 412, scheme: 'dark', lang: 'en', ids: ['pm.case.golive'] }) },
  { name: 'hard cases at 360 x 740, text at 200 percent: the go-live, with its two roads', run: caseSection({ width: 360, big: 2, ids: ['pm.case.golive'] }) },
  { name: 'hard cases at 360 x 740 with all text at 200 percent', run: caseSection({ width: 360, big: 2, ids: ['pm.case.omstellen'] }) },
  { name: 'Wereld nu at 360 x 740: a question card inside the item turns', run: nowSection({ width: 360, height: 740 }) },
  { name: 'Wereld nu at 412 x 820, dark, English, reduced motion', run: nowSection({ width: 412, height: 820, scheme: 'dark', lang: 'en', reduced: true }) },
  { name: 'Wereld nu at 360 x 740 with all text at 200 percent', run: nowSection({ width: 360, height: 740, big: 2 }) },
  { name: 'the list of cases at 360 px, text at 130 percent: none, one and all open', run: caseListSection({ width: 360, big: true }) },
  { name: 'the list of cases at 412 px, dark, English: none, one and all open', run: caseListSection({ width: 412, scheme: 'dark', lang: 'en' }) },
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
  const only = process.env.MICRO_ONLY ? new RegExp(process.env.MICRO_ONLY) : null; // MICRO_ONLY=flashcards: run the matching sections only
  for (const s of microSections) {
    if (only && !only.test(s.name)) continue;
    const e = await s.run({ browser, server, out });
    console.log(e.length ? 'FAIL' : 'ok  ', s.name);
    errors.push(...e);
  }
  await browser.close();
  server.stop();
  if (errors.length) { console.log('\n' + errors.join('\n')); process.exit(1); }
  console.log('ok   micro lessons and the lesson reel at 320, 360 and 390 px; reload resumes; reduced motion');
}
