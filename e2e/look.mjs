// The look on phone sizes (look plan Task 7): 390x844 and 320x640, light and dark. Opens the start screen, a course home
// (its theme cards), the Prestaties home with its subject tabs, a lesson part, the lesson end and a module screen with the look-back card, from seeded
// localStorage state, and asserts: no horizontal scroll; .bubble and img.guide inside the viewport; at most one .bubble
// visible per screen; the summit dot inside the hero on the lesson end; the guide images loaded. One screenshot per screen
// in e2e/out-look/. Prints "ok ..." / "FAIL ..." per check; exits non-zero on any FAIL.
// Then one deck card of every kind (film, figure, chart, model card, voice, order question, long example) at 360 and 412 px.
// Then two checks in nl and en: the smallest text in a lesson picture at 320 px is at least 11 CSS px as shown (one lesson
// of every kind of picture: the kit kinds, the chart and the figure page), and the end screen opens at the top.
// Run: node e2e/look.mjs [outDir]
import { startServer } from './serve.mjs';
import { cardStill } from './still.mjs';
import { loadModule, metaOf, partsOf } from '../src/content/courses/index.js';
import { KINDS } from '../src/ui/picture.js';
import { splitExample } from '../src/core/reel.js';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const KEY = 'spraakwater:v1';
const MODULE = 'eng.gridbasics';
const LESSON = 'eng.gridbasics.voltage';
const BASIS = ['eng.gridbasics.basics', 'eng.gridbasics.levels', 'eng.gridbasics.roles', 'eng.gridbasics.congestion'];
const SIZES = [{ w: 390, h: 844 }, { w: 320, h: 640 }];
const SCHEMES = ['light', 'dark'];

// Seeded device state. `parts` are the done parts of the voltage lesson; `basis` passes the four Basis lessons of the module.
const stateOf = ({ subject = 'eng', basis = false, parts = [] } = {}) => {
  const lessons = {};
  if (basis) for (const id of BASIS) lessons[id] = { opened: 1, read: 100, passed: 100 };
  if (parts.length) lessons[LESSON] = { opened: 1, parts: Object.fromEntries(parts.map((p, i) => [p, { ts: 100 + i, ok: true }])) };
  return { onboarded: true, ui: { subject }, settings: { lang: 'nl' }, courses: { eng: { lessons } } };
};

async function seed(page, state) {
  await page.evaluate(([k, s]) => localStorage.setItem(k, JSON.stringify(s)), [KEY, state]);
  await page.reload();
  await page.waitForFunction(() => window.__app);
}

// Answers whatever the lesson shows with the right answer, read from the lesson's own data, until the lesson end is up.
// The lesson is a reel of flashcards: a front is answered, a back goes on with its .reel-next, the faded example is turned over.
async function playToEnd(page) {
  for (let i = 0; i < 200; i++) {
    if (await page.locator('.lesson-view').count()) return;
    await page.evaluate(async ([moduleId, lessonId]) => {
      const { loadModule } = await import('/src/content/courses/index.js');
      const mod = await loadModule('eng', moduleId, 'nl');
      const all = mod.lessons.flatMap((x) => [...(x.pre || []), ...(x.practice || []), ...(x.recall || [])]);
      const click = (el) => el && el.click();
      const scope = document.querySelector('.reel-card:not([aria-hidden])') || document;
      const next = () => [...scope.querySelectorAll('.reel-next')].find((b) => !b.hidden && !b.closest('[hidden]'));
      if (scope.querySelector('.fc-back')) return click(next());
      const front = scope.querySelector('.fc-front');
      if (!front) return click(next());
      const turn = front.querySelector('.fc-turn');
      if (turn) return click(turn);
      const qEl = front.querySelector('.quiz-q');
      const q = qEl && ((rows) => rows.find((x) => x.text && front.textContent.includes(x.text.split('___')[0].trim())) || rows[0])(all.filter((x) => x.q === qEl.textContent)); // several gaps share "Maak de zin af."
      if (!q) return click(front.querySelector('.opt') || next());
      const item = (root, sel, text) => [...root.querySelectorAll(sel)].find((e) => ((e.querySelector('.opt-text, .item') || e).textContent) === text) || { click() { /* already taken: the step is repeated until the card moves on */ } };
      const check = () => front.querySelector('.quiz-check').click();
      const set = (input, v) => { input.value = String(v); input.dispatchEvent(new Event('input', { bubbles: true })); };
      if (front.querySelector('.quiz-num')) { set(front.querySelector('.quiz-num'), q.number); return check(); }
      if (front.querySelector('.kind-order')) { for (const it of q.items) item(front, '.order-pool .order-item', it).click(); return check(); }
      if (front.querySelector('.kind-match')) {
        for (const [a, b] of q.pairs) {
          item(front.querySelector('.match-col:nth-child(1)'), '.match-item:not(.paired)', a).click();
          item(front.querySelector('.match-col:nth-child(2)'), '.match-item:not(.paired)', b).click();
        }
        return check();
      }
      if (front.querySelector('.kind-all')) { for (const o of q.answers) item(front, '.opt-tick', o).click(); return check(); }
      if (front.querySelector('.kind-gap')) {
        const input = front.querySelector('.gap-input');
        const ans = (q.accept && q.accept[0]) ?? (Array.isArray(q.answer) ? q.answer[0] : q.answer);
        if (input) set(input, ans); else item(front, '.gap-chip', String(ans)).click();
        return check();
      }
      const opts = [...front.querySelectorAll('.opt')];
      return click(opts.find((o) => o.textContent === String(q.answer)) || opts[0] || next()); // nothing to press yet: the card is mid-turn
    }, [MODULE, LESSON]);
    await page.waitForTimeout(80);
  }
  throw new Error('the lesson did not reach its end');
}


// A flashcard screen: the reel of the voltage lesson with the part "drop" done, played to the first choice question.
const flashOpen = async (page) => {
  await seed(page, stateOf({ parts: ['drop'] }));
  await page.evaluate(([m, l]) => window.__app.go('lesson', { subject: 'eng', moduleId: m, lessonId: l }), [MODULE, LESSON]);
  await page.locator('.trail-go').click();
  await page.locator('.reel').waitFor();
};
const CARD = '.reel-card:not([aria-hidden])';
// Plays card by card (answering right) until the card on screen is a choice question front with at least two options.
const toChoice = async (page) => {
  for (let i = 0; i < 80; i++) {
    const n = await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); return c && !c.classList.contains('pre-card') && !c.querySelector('.fc-back') && c.querySelector('.fc-front .quiz-q') ? c.querySelectorAll('.fc-front .opt').length : 0; });
    if (n >= 2) return;
    await playOne(page);
  }
  throw new Error('no choice question found');
};
// One step: turn, answer right or go on, like playToEnd but a single move.
const playOne = (page, lang = 'nl', { subject = 'eng', moduleId = MODULE, lessonId = LESSON } = {}) => page.evaluate(async ([sub, moduleId, lessonId, language]) => {
  const { loadModule } = await import('/src/content/courses/index.js');
  const mod = await loadModule(sub, moduleId, language);
  const all = mod.lessons.flatMap((x) => [...(x.pre || []), ...(x.practice || []), ...(x.recall || [])]);
  const scope = document.querySelector('.reel-card:not([aria-hidden])');
  const next = () => [...scope.querySelectorAll('.reel-next')].find((b) => !b.hidden && !b.closest('[hidden]'));
  if (scope.querySelector('.fc-back')) return next().click();
  const front = scope.querySelector('.fc-front');
  if (!front) return next().click();
  const turn = front.querySelector('.fc-turn');
  if (turn) return turn.click();
  const q = ((rows) => rows.find((x) => x.text && front.textContent.includes(x.text.split('___')[0].trim())) || rows[0])(all.filter((x) => x.q === (front.querySelector('.quiz-q') || {}).textContent));
  const opts = [...front.querySelectorAll('.opt')];
  if (scope.classList.contains('pre-card') || !q) return (opts[0] || next()).click();
  const item = (root, sel, text) => [...root.querySelectorAll(sel)].find((e) => ((e.querySelector('.opt-text, .item') || e).textContent) === text) || { click() { /* already taken: the step is repeated until the card moves on */ } };
  const set = (input, v) => { input.value = String(v); input.dispatchEvent(new Event('input', { bubbles: true })); };
  const check = () => front.querySelector('.quiz-check').click();
  if (front.querySelector('.quiz-num')) { set(front.querySelector('.quiz-num'), q.number); return check(); }
  if (front.querySelector('.kind-order')) { for (const it of q.items) item(front, '.order-pool .order-item', it).click(); return check(); }
  if (front.querySelector('.kind-match')) {
    for (const [a, b] of q.pairs) { item(front.querySelector('.match-col:nth-child(1)'), '.match-item:not(.paired)', a).click(); item(front.querySelector('.match-col:nth-child(2)'), '.match-item:not(.paired)', b).click(); }
    return check();
  }
  if (front.querySelector('.kind-all')) { for (const o of q.answers) item(front, '.opt-tick', o).click(); return check(); }
  if (front.querySelector('.kind-gap')) {
    const input = front.querySelector('.gap-input');
    const ans = (q.accept && q.accept[0]) ?? (Array.isArray(q.answer) ? q.answer[0] : q.answer);
    if (input) set(input, ans); else item(front, '.gap-chip', String(ans)).click();
    return check();
  }
  return (opts.find((o) => o.textContent === String(q.answer)) || opts[0]).click();
}, [subject, moduleId, lessonId, lang]);
// The right and a wrong option of the choice question on screen, as indexes.
const choiceIdx = (page) => page.evaluate(async ([moduleId, lessonId]) => {
  const { loadModule } = await import('/src/content/courses/index.js');
  const mod = await loadModule('eng', moduleId, 'nl');
  const all = mod.lessons.flatMap((x) => [...(x.pre || []), ...(x.practice || []), ...(x.recall || [])]);
  const front = document.querySelector('.reel-card:not([aria-hidden]) .fc-front');
  const q = all.find((x) => x.q === front.querySelector('.quiz-q').textContent);
  const opts = [...front.querySelectorAll('.opt')];
  const right = opts.findIndex((o) => o.textContent === String(q.answer));
  return { right, wrong: opts.findIndex((o, i) => i !== right) };
}, [MODULE, LESSON]);

const SCREENS = [
  { name: 'start', setup: async (page) => { await seed(page, stateOf({ subject: 'start' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.screen.start').waitFor(); } },
  { name: 'course', setup: async (page) => { await seed(page, stateOf({ basis: true })); await page.evaluate(() => window.__app.go('home')); await page.locator('.subject-page .theme-grid').waitFor(); } },
  {
    // Prestaties: one module open (perf.data) among seven still to come; and the five subject tabs, at every phone width and with larger text.
    name: 'course-perf',
    desktop: true,
    setup: async (page) => { await seed(page, stateOf({ subject: 'perf' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.course-perf .theme-grid').waitFor(); },
    extra: async (page, check) => {
      let soon = 0; let open = 0;
      for (let i = 0; i < await page.locator('.theme-card').count(); i++) {
        await page.locator('.theme-card').nth(i).click();
        await page.locator('.theme-back').waitFor(); // half a turn later
        soon += await page.locator('div.theme-row.is-soon').count();
        open += await page.locator('button.theme-row').count();
        await page.locator('.theme-turn').click();
        await page.locator('.theme-grid').waitFor();
      }
      check(soon === 7 && open === 1, `the seven coming modules are rows without a button, perf.data is the one button (${soon}, ${open})`);
      const size = page.viewportSize();
      const widths = size.width < 560 ? (size.width === 390 ? [320, 360, 384, 390, 430] : [320]) : [size.width];
      // Android's font size 1.3 scales the pixel text sizes, so the tokens are scaled here.
      for (const scale of [1, 1.3]) for (const w of widths) for (const lang of ['nl', 'en']) {
        await page.setViewportSize({ width: w, height: size.height });
        const bad = await page.evaluate(async ([k, l]) => {
          window.__app.setState({ ...window.__app.state, settings: { ...window.__app.state.settings, lang: l } });
          window.__app.go('home');
          const root = document.documentElement;
          for (const [name, px] of [['--text-xs', 12], ['--text-sm', 14], ['--text-base', 16]]) root.style.setProperty(name, `${px * k}px`);
          await document.fonts.ready;
          return [...document.querySelectorAll('.subject-tab')].filter((b) => {
            const r = b.getBoundingClientRect();
            const s = b.querySelector('span').getBoundingClientRect();
            return r.height < 44 || r.width < 44 || s.left < r.left + 1 || s.right > r.right - 1 || r.right > window.innerWidth;
          }).map((b) => b.textContent);
        }, [scale, lang]);
        check(!bad.length, `tabs not whole or too small at ${w}px, text ${scale}, ${lang}: ${bad.join(', ')}`);
      }
      await page.setViewportSize(size);
      await page.evaluate(() => { document.documentElement.removeAttribute('style'); window.__app.setState({ ...window.__app.state, settings: { ...window.__app.state.settings, lang: 'nl' } }); window.__app.go('home'); });
      await page.waitForTimeout(400);
    },
  },
  {
    // Wereldkennis as it opened: How things work, Earth and map, Money and Power and politics are open among two still to come, and nothing of "Wereld nu" without a live pack.
    name: 'course-world',
    desktop: true,
    setup: async (page) => { await seed(page, stateOf({ subject: 'world' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.course-world .theme-grid').waitFor(); },
    extra: async (page, check) => {
      const now = await page.locator('.now-home').evaluate((e) => ({ kids: e.childNodes.length, high: e.getBoundingClientRect().height }));
      check(now.kids === 0 && now.high === 0, `"Wereld nu" takes a place without a pack (${JSON.stringify(now)})`);
      let soon = 0; const open = [];
      for (let i = 0; i < await page.locator('.theme-card').count(); i++) {
        await page.locator('.theme-card').nth(i).click();
        await page.locator('.theme-back').waitFor();
        soon += await page.locator('div.theme-row.is-soon').count();
        open.push(...await page.locator('button.theme-row').evaluateAll((els) => els.map((e) => e.dataset.module)));
        await page.locator('.theme-turn').click();
        await page.locator('.theme-grid').waitFor();
        await page.waitForFunction(() => !document.querySelector('.theme-stage.is-turning'));
      }
      check(soon === 2 && open.join() === 'world.how,world.earth,world.money,world.power', `the four written modules are buttons, the two to come are rows (${soon}, ${open})`);
    },
  },
  { name: 'lesson-part', setup: async (page) => { await seed(page, stateOf({ parts: ['drop'] })); await page.evaluate(([m, l]) => window.__app.go('lesson', { subject: 'eng', moduleId: m, lessonId: l }), [MODULE, LESSON]); await page.locator('.trail-go').click(); await page.locator('.teach-card').waitFor(); } },
  {
    name: 'lesson-end',
    setup: async (page) => {
      // every part but the first is done, so the first part (guess, teach, questions) is played and the guesses fill "More"
      await seed(page, stateOf({ parts: ['band', 'rise', 'levers', 'field'] }));
      await page.evaluate(([m, l]) => window.__app.go('lesson', { subject: 'eng', moduleId: m, lessonId: l }), [MODULE, LESSON]);
      await page.locator('.trail-go').click();
      await page.locator('.part-bar').waitFor();
      await playToEnd(page);
      await page.waitForTimeout(1500);
    },
    extra: async (page, check) => {
      const hero = await page.locator('.view-hero').boundingBox();
      const dot = await page.locator('.route-dot.summit').boundingBox();
      check(hero && dot && dot.x >= hero.x && dot.y >= hero.y && dot.x + dot.width <= hero.x + hero.width && dot.y + dot.height <= hero.y + hero.height, `the summit dot lies inside the hero (dot ${JSON.stringify(dot)}, hero ${JSON.stringify(hero)})`);
      const more = page.locator('.lesson-view .more');
      if (await more.count()) await more.evaluate((d) => { d.open = true; });
      for (const sel of ['.view-walked', '.view-gist', '.view-place']) check((await page.locator(sel).count()) === 0, `the end screen has no ${sel}`);
      check((await page.locator('.xp-line').count()) === 1, `the end screen has exactly one .xp-line (${await page.locator('.xp-line').count()})`);
    },
  },
  {
    name: 'flash-front',
    setup: async (page) => { await flashOpen(page); await toChoice(page); },
    extra: async (page, check) => {
      const r = await page.evaluate(() => {
        const card = document.querySelector('.reel-card:not([aria-hidden])');
        const row = card.querySelector('.reel-row');
        const o = card.querySelector('.fc-front .opt').getBoundingClientRect();
        return { top: o.top, bottom: o.bottom, cardTop: card.getBoundingClientRect().top, rowTop: row ? row.getBoundingClientRect().top : card.getBoundingClientRect().bottom };
      });
      if (page.viewportSize().width === 390) check(r.top >= r.cardTop - 0.5 && r.bottom <= r.rowTop + 0.5, `the first option is fully visible (${JSON.stringify(r)})`);
    },
  },
  {
    name: 'flash-wrong',
    setup: async (page) => {
      await flashOpen(page); await toChoice(page);
      const { wrong } = await choiceIdx(page);
      await page.locator(`${CARD} .fc-front .opt`).nth(wrong).click();
      await page.locator(`${CARD} .fc-wrong`).waitFor();
      await page.waitForTimeout(500);
    },
    extra: async (page, check) => {
      check((await page.locator(`${CARD} .fc-wrong-label`).count()) >= 1, 'the wrong label is there');
      check(await page.locator(`${CARD} .fc-wrong-label`).first().isVisible(), 'the wrong label is visible');
    },
  },
  {
    name: 'flash-back',
    setup: async (page) => {
      await flashOpen(page); await toChoice(page);
      const { right } = await choiceIdx(page);
      await page.locator(`${CARD} .fc-front .opt`).nth(right).click();
      await page.locator(`${CARD} .fc-back`).waitFor();
      await page.waitForTimeout(600);
    },
    extra: async (page, check) => {
      const vp = page.viewportSize();
      const g = await page.evaluate(() => {
        const e = document.querySelector('.reel-card:not([aria-hidden]) img.guide');
        if (!e) return null;
        const r = e.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, loaded: e.complete && e.naturalWidth > 0 };
      });
      if (g) check(g.loaded && g.top >= 0 && g.bottom <= vp.height, `img.guide is loaded and inside the viewport (${JSON.stringify(g)})`);
      const v = await page.locator(`${CARD} .reel-next:visible`).count();
      check(v === 1, `one way on, the quiet arrow (${v})`);
    },
  },
  {
    // The practice test of a module: its first question.
    name: 'practice-test',
    setup: async (page) => {
      await seed(page, stateOf({ basis: true }));
      await page.evaluate(([m]) => window.__app.go('test', { subject: 'eng', moduleId: m, testId: `${m}/level/1` }), [MODULE]);
      await page.locator('.test-intro .reel-next:visible').click();
      await page.locator('.deck-top .quiz-q').waitFor();
    },
  },
  { name: 'account', setup: async (page) => { await seed(page, stateOf({ subject: 'start' })); await page.evaluate(() => window.__app.go('settings')); await page.locator('.version-now', { hasText: /\w/ }).waitFor(); } },
  { name: 'module-lookback', setup: async (page) => { await seed(page, stateOf({ basis: true })); await page.evaluate(([m]) => window.__app.go('module', { subject: 'eng', moduleId: m }), [MODULE]); await page.locator('.look-back').waitFor(); } },
  {
    name: 'badges',
    setup: async (page) => {
      const st = stateOf();
      st.milestones = ['firstWords', 'threeDays'];
      st.kenMedal = { ts: Date.UTC(2026, 10, 3, 12) };
      st.badges = { earlyWolf: Date.UTC(2026, 11, 3, 6), lookBack: Date.UTC(2026, 11, 5, 9) };
      await seed(page, st);
      await page.evaluate(() => window.__app.go('badges'));
      await page.locator('.badges-grid').waitFor();
    },
    extra: async (page, check) => {
      check((await page.locator('.badge-btn').count()) === 26, 'the shelf has 26 badges');
      const cols = await page.evaluate(() => new Set([...document.querySelectorAll('.badge-btn')].slice(0, 6).map((b) => Math.round(b.getBoundingClientRect().left))).size);
      check(cols === 3, `the grid has 3 columns (${cols})`);
    },
  },
  {
    name: 'badge-sheet',
    setup: async (page) => {
      const st = stateOf();
      st.badges = { earlyWolf: Date.UTC(2026, 11, 3, 6) };
      await seed(page, st);
      await page.evaluate(() => window.__app.go('badges'));
      await page.locator('.badges-grid').waitFor();
      await page.locator('.badge-btn[data-id="earlyWolf"]').click();
      await page.locator('.badge-sheet').waitFor();
    },
    extra: async (page, check) => {
      const b = await page.locator('.badge-sheet').boundingBox();
      const vp = page.viewportSize();
      check(b && b.x >= 0 && b.x + b.width <= vp.width && b.y >= 0 && b.y + b.height <= vp.height + 1, `the sheet lies inside the screen (${JSON.stringify(b)})`);
      check(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('badge-sheet-close')), 'focus is on the close button');
    },
  },
  {
    name: 'badge-sheet-secret',
    setup: async (page) => {
      await seed(page, stateOf());
      await page.evaluate(() => window.__app.go('badges'));
      await page.locator('.badge-btn[data-id="curious"]').click();
      await page.locator('.badge-sheet').waitFor();
    },
  },
];

// Text against the colour it stands on (WCAG AA: 4.5, large text 3). Text in a drawing, over a painting or a gradient,
// on a disabled control or out of sight is not measured.
const contrastFaults = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const rgba = (colour) => { g.clearRect(0, 0, 1, 1); g.fillStyle = colour; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  const lum = (c) => c.slice(0, 3).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : (((v / 255) + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const out = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!/[\p{L}\p{N}]/u.test(n.nodeValue) || !el || el instanceof SVGElement || el.closest('.sr, .reel-card[aria-hidden], .deck-peek, .start-hero, :disabled, [aria-disabled="true"], script, style')) continue;
    if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1 || r.right <= 0 || r.left >= window.innerWidth) continue;
    const layers = [];
    let opacity = 1;
    let painted = false;
    for (let a = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      opacity *= parseFloat(s.opacity);
      if (layers.length && layers[layers.length - 1][3] === 1) continue;
      if (s.backgroundImage !== 'none') painted = true;
      const bg = rgba(s.backgroundColor);
      if (bg[3] > 0) layers.push(bg);
    }
    if (painted) continue;
    const bg = layers.reverse().reduce((under, top) => over(top, under), [255, 255, 255]);
    const style = getComputedStyle(el);
    const ink = rgba(style.color);
    const fg = over([ink[0], ink[1], ink[2], ink[3] * opacity], bg);
    const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    const px = parseFloat(style.fontSize);
    const need = px >= 24 || (px >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need - 0.05) out.add(`${ratio.toFixed(2)} < ${need}: ${el.tagName.toLowerCase()}.${String(el.getAttribute('class') || '').split(' ')[0]} "${n.nodeValue.trim().slice(0, 30)}"`);
  }
  return [...out];
};

async function run(browser, server, out, size, scheme, screen) {
  const tag = `${screen.name} ${size.w}x${size.h} ${scheme}`;
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 2, serviceWorkers: 'block', colorScheme: scheme });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
  try {
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await screen.setup(page);
    await cardStill(page);
    await page.waitForTimeout(600);
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
    const m = await page.evaluate((w) => {
      const vis = (e) => { if (e.closest('.reel-card[aria-hidden]')) return false; /* the other cards of the reel lie beside the screen */ const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const box = (e) => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right) }; };
      return {
        sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        bubbles: [...document.querySelectorAll('.bubble')].filter(vis).map(box),
        guides: [...document.querySelectorAll('img.guide')].filter(vis).map((e) => ({ ...box(e), loaded: e.complete && e.naturalWidth > 0 })),
        w,
      };
    }, size.w);
    check(m.sw <= m.cw, `horizontal scroll (${m.sw} > ${m.cw})`);
    check(m.bubbles.every((b) => b.l >= 0 && b.r <= size.w), `a bubble crosses the screen edge ${JSON.stringify(m.bubbles)}`);
    check(m.guides.every((g) => g.l >= 0 && g.r <= size.w), `a guide picture crosses the screen edge ${JSON.stringify(m.guides)}`);
    check(m.bubbles.length <= 1, `${m.bubbles.length} bubbles visible, at most one`);
    check(m.guides.every((g) => g.loaded), 'a guide picture did not load');
    const faint = await page.evaluate(contrastFaults);
    check(!faint.length, `low contrast: ${faint.join('; ')}`);
    if (screen.extra) await screen.extra(page, check);
    await page.screenshot({ path: `${out}/${screen.name}-${size.w}-${scheme}.png`, fullPage: true });
  } catch (e) {
    errors.push(`${tag}: ${e.message}`);
    await page.screenshot({ path: `${out}/${screen.name}-${size.w}-${scheme}-FAIL.png`, fullPage: true }).catch(() => {});
  }
  await ctx.close();
  return { tag, errors };
}

// ---- Picture text and the end screen, in nl and en at 320 px ----

// Opens a lesson with these parts done. A lesson of the reel starts on its trail, which is passed here.
async function openLesson(page, { subject, moduleId, lessonId, lang, done, passed }) {
  const parts = Object.fromEntries(done.map((p, i) => [p, { ts: 100 + i, ok: true }]));
  const lesson = { opened: 1, parts, ...(passed ? { read: 100, passed: 100 } : {}) };
  await seed(page, { onboarded: true, ui: { subject }, settings: { lang }, courses: { [subject]: { lessons: { [lessonId]: lesson } } } });
  await page.evaluate((params) => window.__app.go('lesson', params), { subject, moduleId, lessonId });
  await page.locator('.lesson .part-bar, .lesson .trail-go').first().waitFor();
  if (await page.locator('.trail-go').count()) { await page.locator('.trail-go').click(); await page.locator('.reel').waitFor(); }
}

// One read screen (or read card) further; false at the questions, where reading ends.
const readOn = (page) => page.evaluate(() => {
  const main = document.querySelector('main.lesson');
  if (main.querySelector('.reel')) {
    const card = main.querySelector('.reel-card:not([aria-hidden])');
    const next = card.querySelector('.reel-next');
    if (card.classList.contains('quiz-pane') || !next || next.hidden) return false;
    next.click();
    return true;
  }
  if (main.querySelector('.quiz-card')) return false;
  const reveal = main.querySelector('.reveal-btn');
  if (reveal) { reveal.click(); return true; }
  const on = [...main.querySelectorAll('.btn-primary')].find((b) => !b.disabled && !b.closest('.figure-wrap, .explain') && (b.classList.contains('btn-big') || b.closest('.example-card')));
  if (!on) return false;
  on.click();
  return true;
});

// One lesson for every kind of picture. Measured over all lessons with a picture (Dec 2026), each kind draws its
// smallest text at one size whatever the lesson: kit kinds 11.8 px, charts 12.3 px, figure pages 11.0 px.
const PICTURE_LESSONS = [
  { subject: 'pm', moduleId: 'pm.scaled', lessonId: 'pm.scaled.roles', kinds: ['table', 'cycle'] },
  { subject: 'pm', moduleId: 'pm.scaled', lessonId: 'pm.scaled.backlog', kinds: ['tree', 'timeline'] },
  { subject: 'eng', moduleId: 'eng.moulding', lessonId: 'eng.moulding.defectdata', kinds: ['flow', 'grid'] },
  { subject: 'perf', moduleId: 'perf.data', lessonId: 'perf.data.mix', kinds: ['chart', 'table'] },
  { subject: 'eng', moduleId: 'eng.gridops', lessonId: 'eng.gridops.outage', kinds: ['figure'] },
];
const MIN_PX = 10.95; // 11 CSS px, with room for rounding (as in smoke.mjs)

// The smallest text of each lesson picture on screen, at its shown size: font size times the drawing's scale.
const pictureTexts = (page) => page.evaluate(() => [...document.querySelectorAll('.lesson .picture > svg')]
  .filter((svg) => !svg.closest('.reel-card[aria-hidden]') && svg.getBoundingClientRect().width)
  .map((svg) => {
    const texts = [...svg.querySelectorAll('text')].map((t) => { const m = t.getScreenCTM(); return { px: parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b), text: t.textContent }; });
    return { kind: svg.classList.contains('chart-svg') ? 'chart' : [...svg.classList].find((c) => c !== 'pic-svg').replace('pic-', ''), label: svg.getAttribute('aria-label'), min: texts.sort((a, b) => a.px - b.px)[0] };
  }));

// The smallest text a figure page shows, drawing and readout alike.
const figureText = () => {
  let min = null;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!n.nodeValue.trim() || !el || /^(script|style|title|desc)$/i.test(el.tagName) || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (!(r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement) { const m = el.getScreenCTM(); if (m) px *= Math.hypot(m.a, m.b); }
    if (!min || px < min.px) min = { px, text: n.nodeValue.trim().slice(0, 30) };
  }
  return min;
};

async function pictureCheck(page, { subject, moduleId, lessonId, kinds }, lang, check) {
  const lesson = (await loadModule(subject, moduleId, lang)).lessons.find((l) => l.id === lessonId);
  const ids = partsOf(metaOf(moduleId), lessonId);
  await openLesson(page, { subject, moduleId, lessonId, lang, done: ids, passed: true });
  const seen = new Map();
  let figure = null;
  // The last part first is not possible (the part he is in has no button), so 2, 3, ... and then the first.
  for (const i of [...ids.keys()].slice(1).concat(0)) {
    await page.locator('.part-bar li').nth(i).locator('button').click();
    for (let step = 0; step < 30; step++) {
      await cardStill(page); // a card comes up from scale .9: measured in that moment, 11.8 px is 10.6
      for (const p of await pictureTexts(page)) seen.set(p.label, p);
      if (kinds.includes('figure') && !figure) {
        const wrap = page.locator('.lesson .figure-wrap:not(.film-box)');
        if (await wrap.count()) {
          const frame = wrap.locator('.figure-frame');
          await frame.waitFor(); // the page is fetched first
          const inner = await (await frame.elementHandle()).contentFrame();
          await inner.waitForSelector('html[data-vp-ready]', { state: 'attached' });
          await frame.scrollIntoViewIfNeeded();
          await page.waitForTimeout(1300);
          figure = await inner.evaluate(figureText);
          // a label that has just appeared is enlarged at the figure's next check
          if (figure && figure.px < MIN_PX) { await page.waitForTimeout(700); figure = await inner.evaluate(figureText); }
          check(figure && figure.px >= MIN_PX, `figure ${lesson.figure}: smallest text ${figure && figure.px.toFixed(1)} px "${figure && figure.text}"`);
        }
      }
      if (!(await readOn(page))) break;
    }
  }
  const want = (lesson.pictures || []).length;
  check(seen.size === want, `${seen.size} of ${want} pictures were on screen`);
  for (const p of seen.values()) check(p.min && p.min.px >= MIN_PX, `${p.kind}: smallest text ${p.min && p.min.px.toFixed(1)} px "${p.min && p.min.text}"`);
  for (const kind of kinds) check(kind === 'figure' ? !!figure : [...seen.values()].some((p) => p.kind === kind), `no ${kind} was measured`);
}

// The end of a lesson outside the reel: the last part ends on a long review, so its button is pressed scrolled down.
async function endCheck(page, lang, check) {
  const where = { subject: 'pm', moduleId: 'pm.land', lessonId: 'pm.land.savings' };
  const mod = await loadModule(where.subject, where.moduleId, lang);
  const lesson = mod.lessons.find((l) => l.id === where.lessonId);
  const questions = mod.lessons.flatMap((l) => [...(l.pre || []), ...(l.practice || []), ...(l.recall || []), ...(l.parts || []).flatMap((p) => p.practice || [])]);
  await openLesson(page, { ...where, lang, done: partsOf(metaOf(where.moduleId), lesson.id).slice(0, -1) });
  for (let i = 0; i < 30 && await readOn(page); i++);
  for (let i = 0; i < 30; i++) {
    const review = page.locator('.lesson .quiz-review');
    if (await review.count()) break;
    await page.evaluate((all) => {
      const card = document.querySelector('.lesson .quiz-card');
      const text = card.querySelector('.quiz-q').textContent;
      const q = all.find((x) => x.q === text) || {};
      const item = (root, sel, t) => [...root.querySelectorAll(sel)].find((e) => (e.querySelector('.opt-text, .item') || e).textContent === t);
      const set = (input, v) => { input.value = String(v); input.dispatchEvent(new Event('input', { bubbles: true })); };
      const go = () => card.querySelector('.quiz-check, .quiz-actions > .btn-primary').click();
      if (card.querySelector('.quiz-num')) { set(card.querySelector('.quiz-num'), q.number); go(); }
      else if (card.querySelector('.kind-order')) { for (const it of q.items) item(card, '.order-pool .order-item', it).click(); go(); }
      else if (card.querySelector('.kind-match')) { for (const [a, b] of q.pairs) { item(card.querySelector('.match-col:nth-child(1)'), '.match-item:not(.paired)', a).click(); item(card.querySelector('.match-col:nth-child(2)'), '.match-item:not(.paired)', b).click(); } go(); }
      else if (card.querySelector('.kind-all')) { for (const o of q.answers) item(card, '.opt-tick', o).click(); go(); }
      else if (card.querySelector('.kind-gap')) { const input = card.querySelector('.gap-input'); const a = String((q.accept && q.accept[0]) ?? [q.answer].flat()[0]); if (input) set(input, a); else item(card, '.gap-chip', a).click(); go(); }
      else ([...card.querySelectorAll('.opt')].find((o) => o.textContent === String(q.answer)) || card.querySelector('.opt')).click();
    }, questions);
  }
  // Right or wrong, the review's button leads on; after a miss the misses come again first.
  const button = page.locator('.lesson .quiz-review > .btn-primary');
  await button.waitFor();
  const before = await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight); return window.scrollY; });
  check(before > 100, `the last review is not long enough to scroll (${before})`);
  await button.evaluate((b) => b.click()); // a Playwright click would scroll by itself
  await page.locator('.lesson-done').waitFor();
  await page.waitForTimeout(400);
  const y = await page.evaluate(() => window.scrollY);
  check(y === 0, `the end screen opens at scroll position ${y}, not 0`);
}

// The same on the reel, where the end screen is a card of its own: the cards before it are left scrolled down.
async function reelEndCheck(page, lang, check) {
  await openLesson(page, { subject: 'eng', moduleId: MODULE, lessonId: LESSON, lang, done: partsOf(metaOf(MODULE), LESSON).slice(0, -1) });
  let scrolled = 0;
  for (let i = 0; i < 80 && !await page.locator('.reel-card.reel-done:not([aria-hidden])').count(); i++) {
    scrolled = Math.max(scrolled, await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); c.scrollTop = c.scrollHeight; return c.scrollTop; }));
    await playOne(page, lang);
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(600);
  await cardStill(page);
  check(scrolled > 0, 'no card of the last part was long enough to scroll');
  const at = await page.evaluate(() => {
    const c = document.querySelector('.reel-card.reel-done:not([aria-hidden])');
    return c && { card: c.scrollTop, page: window.scrollY, reel: document.querySelector('.reel').scrollTop, top: Math.round(c.getBoundingClientRect().top) };
  });
  check(at && at.card === 0 && at.page === 0 && at.reel === 0 && at.top >= 0, `the end screen does not open at the top ${JSON.stringify(at)}`);
}

// One card of every kind the deck holds, from a passed lesson: the part's segment, then on until that card is up.
// Nothing on it may stick out sideways. At the owner's phone widths, 360 light and 412 dark.
const DECK_CARDS = [
  { name: 'film', subject: 'eng', moduleId: 'eng.quality', lessonId: 'eng.quality.variation', part: 4, card: '.film-card', has: '.film-stage' },
  { name: 'figure', subject: 'eng', moduleId: 'eng.quality', lessonId: 'eng.quality.capability', part: 5, card: '.example-card', has: '.figure-wrap' },
  { name: 'chart', subject: 'perf', moduleId: 'perf.data', lessonId: 'perf.data.summary', part: 1, card: '.teach-card', has: '.chart-svg' },
  { name: 'model', subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.stakeholders', part: 1, card: '.model-card', has: '.mc-svg', turns: true },
  { name: 'model-world', subject: 'world', moduleId: 'world.how', lessonId: 'world.how.body', part: 1, card: '.model-card', has: '.mc-svg', turns: true },
  { name: 'voice', subject: 'speak', moduleId: 'speak.voice', lessonId: 'speak.voice.pace', part: 3, card: '.voice-card', has: '.voice-part' },
  { name: 'order', subject: 'pm', moduleId: 'pm.run', lessonId: 'pm.run.scope', part: 2, card: '.quiz-pane', has: '.kind-order' },
  { name: 'long-example', subject: 'pm', moduleId: 'pm.consult', lessonId: 'pm.consult.proposal', part: 3, card: '.example-card', has: '.example-card', split: true }, // on two cards: both are looked at
];

async function deckCheck(page, c, check, shot) {
  await openLesson(page, { ...c, lang: 'nl', done: partsOf(metaOf(c.moduleId), c.lessonId), passed: true });
  await page.locator('.part-bar li').nth(c.part).locator('button').click();
  const found = () => page.evaluate(([card, has]) => { const el = document.querySelector('.reel-card:not([aria-hidden])'); return !!el && el.matches(card) && (el.matches(has) || !!el.querySelector(has)) && !el.querySelector('.fc-back'); }, [c.card, c.has]);
  for (let i = 0; i < 40 && !await found(); i++) { await playOne(page, 'nl', c); await page.waitForTimeout(80); }
  if (!await found()) return check(false, `no ${c.name} card found`);
  if (c.turns) return modelCheck(page, check, shot);
  if (!c.split) return cardCheck(page, check, shot);
  const { example } = (await loadModule(c.subject, c.moduleId, 'nl')).lessons.find((l) => l.id === c.lessonId);
  const halves = splitExample(example);
  check(halves.length === 2, `${c.lessonId} has no split example any more: pick another lesson`);
  const plain = (s) => s.replace(/\s+/g, '');
  for (const [k, half] of halves.entries()) {
    const text = await page.locator('.reel-card:not([aria-hidden]) .teach-text').evaluateAll((els) => els.map((e) => { const c = e.cloneNode(true); c.querySelectorAll('.term-en').forEach((x) => x.remove()); return c.textContent; }).join('')); // without the English word the app adds after a term
    check(plain(text) === plain(half), `card ${k + 1} of the example does not hold its half of the text: "${text.slice(0, 60)}"`);
    await cardCheck(page, (ok, msg) => check(ok, `card ${k + 1}: ${msg}`), k ? shot.replace('.png', '-2.png') : shot);
    if (k < halves.length - 1) await page.locator('.reel-card:not([aria-hidden]) .reel-next').click();
  }
}

// A model card: a drag never turns it, a tap does, the back needs no scrolling and stays when he comes back to it.
// Then every drawing of every model card in both languages, on this card: no small, clipped or overlapping label.
async function modelCheck(page, check, shot) {
  const side = () => page.evaluate(() => { const f = document.querySelector('.reel-card:not([aria-hidden]) .mc-face'); return f ? (f.classList.contains('mc-back') ? 'back' : 'front') : 'other'; });
  const swipe = async (dx) => { const b = await page.locator('.reel').boundingBox(); const [x, y] = [b.x + b.width / 2, b.y + b.height / 2]; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(700); };
  await cardCheck(page, check, shot);
  check(await page.locator('.reel-card:not([aria-hidden]) .mc-tip').isVisible(), 'no "Tik om te draaien"');
  const cut = await page.evaluate(() => { // text twice as large, as on a phone with large letters
    const root = document.documentElement; const tip = document.querySelector('.reel-card:not([aria-hidden]) .mc-tip');
    for (const [k, v] of [['xs', 12], ['sm', 14]]) root.style.setProperty(`--text-${k}`, `${v * 2}px`);
    const over = tip.scrollWidth - tip.clientWidth; root.style.removeProperty('--text-xs'); root.style.removeProperty('--text-sm');
    return over;
  });
  check(cut <= 0, `with text 200% the hint is cut off by ${cut}px`);
  await swipe(-30);
  check(await side() === 'front', 'a short drag turned the card or the page');
  await page.locator('.reel-card:not([aria-hidden]) .mc-pic').click();
  await page.waitForTimeout(600);
  check(await side() === 'back', 'a tap does not turn the card');
  check(await page.evaluate(() => document.activeElement.classList.contains('mc-title')), 'after the turn the title has no focus');
  check(await page.locator('.mc-tip:visible').count() === 0, 'the hint stays after the first turn');
  await cardCheck(page, check, shot.replace('.png', '-back.png'));
  const over = await page.evaluate(() => { const c = document.querySelector('.reel-card:not([aria-hidden])'); return c.scrollHeight - c.clientHeight; });
  check(page.viewportSize().width < 400 || over <= 1, `the back scrolls ${over}px`);
  await swipe(-160);
  check(await side() === 'other', 'a swipe on the back does not go to the next card');
  await swipe(160);
  check(await side() === 'back', 'swiped back, the card does not stand as he left it');
  await page.locator('.reel-card:not([aria-hidden]) .mc-turn').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  check(await side() === 'front', 'Enter on the turn sign does not turn it back');
  await cardStill(page); // measured during the turn, 12 px letters read as 11.7
  const files = fs.readdirSync(new URL('../src/content/courses/models/', import.meta.url)).map((f) => f.replace('.js', ''));
  const bad = await page.evaluate(async (mods) => {
    const { modelSvg } = await import('/src/ui/modelshapes.js');
    const pic = document.querySelector('.reel-card:not([aria-hidden]) .mc-pic');
    const out = [];
    for (const mod of mods) for (const [id, m] of Object.entries((await import(`/src/content/courses/models/${mod}.js`)).default)) for (const lang of ['nl', 'en']) {
      const svg = modelSvg(m, lang);
      pic.replaceChildren(svg);
      const s = svg.getBoundingClientRect();
      const ts = [...svg.querySelectorAll('text')].map((n) => ({ t: n.textContent, r: n.getBoundingClientRect(), px: parseFloat(getComputedStyle(n).fontSize) * n.getScreenCTM().a }));
      ts.forEach((a, i) => {
        if (a.px < 11.95) out.push(`${id} ${lang}: "${a.t}" is ${a.px.toFixed(1)}px`);
        if (a.r.left < s.left - 1 || a.r.right > s.right + 1 || a.r.top < s.top - 1 || a.r.bottom > s.bottom + 1) out.push(`${id} ${lang}: "${a.t}" is cut off`);
        for (const b of ts.slice(i + 1)) if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 4) out.push(`${id} ${lang}: "${a.t}" over "${b.t}"`);
      });
    }
    return out;
  }, files);
  check(!bad.length, bad.join('; '));
}

// The card on screen: nothing on it sticks out sideways.
async function cardCheck(page, check, shot) {
  await page.waitForTimeout(900); // a figure page draws
  await cardStill(page);
  const bad = await page.evaluate(() => {
    const card = document.querySelector('.reel-card:not([aria-hidden])');
    const box = card.getBoundingClientRect();
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push('the page scrolls sideways');
    if (card.scrollWidth > card.clientWidth) out.push(`the card scrolls sideways (${card.scrollWidth} > ${card.clientWidth})`);
    for (const e of card.querySelectorAll('img, video, iframe, button, table, .figure-wrap, .picture > svg')) {
      const r = e.getBoundingClientRect();
      if (!r.width || e.closest('[hidden], .deck-peek')) continue;
      if (r.left < box.left - 0.5 || r.right > box.right + 0.5) out.push(`${e.tagName.toLowerCase()}.${String(e.getAttribute('class') || '').split(' ')[0]} sticks out of the card`);
    }
    return out;
  });
  check(!bad.length, bad.join('; '));
  await page.screenshot({ path: shot });
}

async function runDeck(browser, server, out, c, { w, h, scheme }) {
  const tag = `deck ${c.name} card ${w}x${h} ${scheme}`;
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', colorScheme: scheme });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => { if (!/serviceWorker.*sandboxed/.test(e.message)) errors.push(`${tag}: ${e.message}`); });
  try {
    await page.route(/\.mp4(\?|$)/, () => {}); // never answered: the video element stays
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await deckCheck(page, c, check, `${out}/deck-${c.name}-${w}-${scheme}.png`);
  } catch (e) {
    errors.push(`${tag}: ${e.message.split('\n')[0]}`);
  }
  await ctx.close();
  return { tag, errors };
}

// Settings with all text at 150%: every element's own size is scaled, so pixel, rem and token sizes grow alike.
async function settingsCheck(page, lang, check) {
  await seed(page, { ...stateOf({ subject: 'eng' }), settings: { lang } });
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.version-now', { hasText: /\w/ }).waitFor();
  await page.waitForTimeout(700); // the screen fades in; a faded element counts as hidden
  const bad = await page.evaluate(async () => {
    await document.fonts.ready;
    const all = [...document.querySelectorAll('body, body *')];
    const sizes = all.map((e) => parseFloat(getComputedStyle(e).fontSize));
    all.forEach((e, i) => e.style.setProperty('font-size', `${sizes[i] * 1.5}px`, 'important'));
    const out = [];
    const W = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > W) out.push(`sideways scroll ${document.documentElement.scrollWidth} > ${W}`);
    const vis = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('.sr');
    const name = (e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} "${(e.textContent || '').trim().slice(0, 30)}"`;
    const lines = [];
    const walker = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!n.nodeValue.trim() || !vis(el) || el.closest('select')) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      let layer = null; // the fixed nav bar lies over the page by design
      for (let a = el; a && !layer; a = a.parentElement) if (/fixed|sticky/.test(getComputedStyle(a).position)) layer = a;
      for (const r of range.getClientRects()) {
        if (r.width < 1) continue;
        lines.push({ n, el, r, layer });
        if (r.left < -0.5 || r.right > W + 0.5) out.push(`text off the screen: ${name(el)}`);
        for (let a = el; a && a !== document.body; a = a.parentElement) {
          const s = getComputedStyle(a);
          const b = a.getBoundingClientRect();
          const clips = s.overflowX !== 'visible' || s.overflowY !== 'visible';
          if ((clips || a.matches('button, .card, .segmented, label.file-btn')) && (r.left < b.left - 1 || r.right > b.right + 1 || (clips && (r.top < b.top - 2 || r.bottom > b.bottom + 2)))) { out.push(`cut text: ${name(el)} in ${name(a).split(' ')[0]}`); break; }
        }
      }
    }
    for (let i = 0; i < lines.length; i++) {
      for (let j = i + 1; j < lines.length; j++) {
        const a = lines[i];
        const b = lines[j];
        if (a.n === b.n || a.layer !== b.layer) continue;
        const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (x > 1.5 && y > 0.3 * Math.min(a.r.height, b.r.height)) out.push(`overlapping text: ${name(a.el)} and ${name(b.el)}`);
      }
    }
    // What a field shows: the chosen option, the typed value or the placeholder.
    const ctx = document.createElement('canvas').getContext('2d');
    for (const e of document.querySelectorAll('#app select, #app input:not([type=checkbox]):not([type=file])')) {
      if (!vis(e)) continue;
      const s = getComputedStyle(e);
      ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      const select = e.tagName === 'SELECT';
      const text = select ? e.selectedOptions[0].textContent : e.value || e.placeholder;
      // a select keeps its arrow's room (about 20 px); an input's text may run into its right padding
      const room = e.clientWidth - parseFloat(s.paddingLeft) - (select ? parseFloat(s.paddingRight) + 20 : 0);
      if (ctx.measureText(text).width > room + 1) out.push(`cut in a field: "${text}" needs ${Math.round(ctx.measureText(text).width)} px of ${Math.round(room)}`);
    }
    const controls = [...document.querySelectorAll('#app button, #app a[href], #app input:not(.file-input), #app select, #app textarea, #app summary, #app label.file-btn')].filter(vis);
    for (const e of controls) {
      e.scrollIntoView({ block: 'center' });
      const r = e.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      const own = hit && (e.contains(hit) || (e.closest('label') && e.closest('label').contains(hit)));
      if (!r.width || r.left < -0.5 || r.right > W + 0.5 || !own) out.push(`not reachable: ${name(e)}`);
    }
    if (controls.length < 30) out.push(`only ${controls.length} controls found`);
    return [...new Set(out)];
  });
  check(!bad.length, bad.join('; '));
}

// All text at k times its size, as Android's font size does: every element's own size, so pixel, rem and token sizes grow alike.
const scaleText = (page, k) => page.evaluate((k) => {
  const all = [...document.querySelectorAll('body, body *')];
  const sizes = all.map((e) => parseFloat(getComputedStyle(e).fontSize));
  all.forEach((e, i) => e.style.setProperty('font-size', `${sizes[i] * k}px`, 'important'));
}, k);

// The header of a subject home with all it can hold (a title, a long streak, freezes): nothing sticks out.
async function headerCheck(page, lang, check) {
  for (const rank of [1, 3]) {
    await seed(page, { onboarded: true, ui: { subject: 'speak' }, settings: { lang }, streak: { count: 128, lastDay: new Date().toISOString().slice(0, 10) }, freezes: 2, titles: { speak: { rank, ts: 1 } } });
    for (const k of [1, 1.3]) for (const w of [320, 360, 412]) {
      await page.setViewportSize({ width: w, height: 740 });
      await page.evaluate(() => window.__app.go('home')); // drawn afresh: no scaled sizes are left over
      await page.locator('header.top .title-tag').waitFor();
      if (k !== 1) await scaleText(page, k);
      const over = await page.evaluate(async () => {
        await document.fonts.ready;
        const top = document.querySelector('header.top');
        const right = Math.max(...[...top.querySelectorAll('*')].map((e) => e.getBoundingClientRect().right));
        return Math.round(Math.max(right - (document.documentElement.clientWidth - 16), document.documentElement.scrollWidth - document.documentElement.clientWidth, top.scrollWidth - top.clientWidth));
      });
      check(over <= 0, `the header is ${over} px too wide at ${w} px, text ${k}, title ${rank}`);
    }
  }
}

// The one button of a lesson's introduction (the trail; the level opener's arrow) is on the screen without a scroll, on a
// 360x740 phone, also for the longest trail and with large text.
async function beginCheck(page, lang, check) {
  await page.setViewportSize({ width: 360, height: 740 });
  const onScreen = async (sel, what) => {
    for (const k of [1, 1.3]) {
      // A deck measures the room under the header again when the window changes, as it does for a reader with large text.
      if (k !== 1) { await scaleText(page, k); await page.evaluate(() => window.dispatchEvent(new Event('resize'))); }
      const r = await page.locator(sel).evaluate((b) => { const q = b.getBoundingClientRect(); const hit = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return { top: Math.round(q.top), bottom: Math.round(q.bottom), own: !!hit && b.contains(hit) }; });
      check(r.top >= 0 && r.bottom <= 740 && r.own, `the button of ${what} is not on the screen, text ${k} (${JSON.stringify(r)})`);
    }
  };
  for (const [moduleId, lessonId] of [['eng.maintenance', 'eng.maintenance.pmreview'], ['world.money', 'world.money.burden'], ['eng.lines', 'eng.lines.risk']]) {
    const { subject } = metaOf(moduleId);
    await seed(page, { onboarded: true, ui: { subject }, settings: { lang } });
    await page.evaluate((p) => window.__app.go('lesson', p), { subject, moduleId, lessonId });
    await page.locator('.trail-go').waitFor();
    await onScreen('.trail-go', `the trail of ${lessonId}`);
    // The level opener is card 0 of the deck: its arrow is on the screen too.
    await page.locator('.trail-go').click();
    await page.locator('.reel').waitFor();
    if (await page.locator('.opener-card').count()) await onScreen('.opener-card .reel-next', `the opener of ${lessonId}`);
  }
}

// The subject pages, front and every turned card, at 320, 360 and 412 px, plain and with large text: nothing sticks out,
// no title is cut, every control is 44 px high, and a turned card is not wider than the grid was.
async function subjectCheck(page, lang, check) {
  const look = (what) => page.evaluate((w) => {
    const out = [];
    const W = innerWidth;
    if (document.documentElement.scrollWidth > W) out.push(`${w}: sideways scroll ${document.documentElement.scrollWidth - W}`);
    const main = document.querySelector('.subject-page');
    for (const e of main.querySelectorAll('h1, h2, .theme-name, .theme-row-name, .strip-title, .strip-kicker, .theme-count, .theme-coming')) {
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < 0 || r.right > W + 0.5 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline')) out.push(`${w}: "${e.textContent.slice(0, 30)}" is cut`);
    }
    for (const b of main.querySelectorAll('.theme-stage button, .subject-next button, .subject-quiet button')) {
      const r = b.getBoundingClientRect();
      if (r.height && r.height < 43.5) out.push(`${w}: ${b.className} is ${Math.round(r.height)} px high`);
    }
    return [...new Set(out)];
  }, what);
  for (const subject of ['eng', 'pm', 'perf', 'world', 'speak']) {
    await seed(page, { onboarded: true, ui: { subject }, settings: { lang } });
    for (const k of [1, 1.3]) for (const w of [320, 360, 412]) {
      await page.setViewportSize({ width: w, height: 740 });
      await page.evaluate(() => { window.__app.subjectView = null; window.__app.go('home'); });
      if (!(await page.locator('.subject-page').count())) { check(false, `${subject}: no subject page`); continue; }
      if (k !== 1) await scaleText(page, k);
      const at = `${subject} ${w} px text ${k}`;
      for (const b of await look(at)) check(false, b);
      if (subject === 'speak') continue;
      for (let i = 0; i < await page.locator('.theme-card').count(); i++) {
        await page.locator('.theme-card').nth(i).click();
        await page.locator('.theme-back').waitFor();
        if (k !== 1) await page.evaluate((x) => { for (const e of document.querySelectorAll('.theme-back *')) e.dataset.fs = parseFloat(getComputedStyle(e).fontSize) * x; for (const e of document.querySelectorAll('.theme-back *')) e.style.setProperty('font-size', `${e.dataset.fs}px`, 'important'); }, k);
        await page.waitForFunction(() => !document.querySelector('.theme-stage.is-turning'));
        for (const b of await look(`${at}, card ${i + 1} turned`)) check(false, b);
        await page.locator('.theme-turn').click();
        await page.locator('.theme-grid').waitFor();
        await page.waitForFunction(() => !document.querySelector('.theme-stage.is-turning'));
      }
    }
  }
}

// The names of the subjects with text twice as large: whole on the subject page and on the start screen.
async function bigNameCheck(page, lang, check) {
  for (const subject of ['eng', 'pm', 'perf', 'world', 'speak']) for (const start of [false, true]) {
    const id = { eng: 'eng.flow.takt', pm: 'pm.plan.wbs', perf: 'perf.data.record', world: 'world.money.money' }[subject];
    if (start && !id) continue;
    await seed(page, { onboarded: true, ui: { subject: start ? 'start' : subject }, settings: { lang }, courses: id ? { [subject]: { lessons: { [id]: { opened: 5 } } } } : {} });
    await page.setViewportSize({ width: 360, height: 740 });
    await page.evaluate(() => { for (const [k, v] of [['xs', 12], ['sm', 14], ['base', 16], ['md', 18], ['lg', 22], ['xl', 28], ['2xl', 36], ['3xl', 48]]) document.documentElement.style.setProperty(`--text-${k}`, `${v * 2}px`); window.__app.go('home'); });
    const name = page.locator(start ? '.start-subject' : '.subject-head h1');
    await name.waitFor();
    const got = await name.evaluate(async (e) => {
      await document.fonts.ready;
      const range = document.createRange(); range.selectNodeContents(e);
      const text = [...range.getClientRects()];
      return { right: Math.max(...text.map((r) => r.right)), wide: document.documentElement.scrollWidth, hyphens: getComputedStyle(e).hyphens };
    });
    const at = `${subject} on the ${start ? 'start screen' : 'subject page'}, text 2`;
    check(got.right <= 344.5 && (subject !== 'world' || got.wide <= 360), `${at}: the name runs to ${Math.round(got.right)} px, the page is ${got.wide} px wide`);
    check(got.hyphens === 'auto', `${at}: a name that does not fit is cut without a hyphen`);
  }
  await page.evaluate(() => document.documentElement.removeAttribute('style'));
}

// The situation and its push-back as cards (ui/situation.js), at both phone sizes, light and dark, with motion, without
// it and with text twice as large: every state has no sideways scroll, targets of 44 px and at most one filled button.
async function situationCheck(page, lang, check) {
  const card = '.screen.situation .reel-card:not([aria-hidden])';
  for (const v of [{ w: 360, h: 740, scheme: 'light', scale: 1, motion: 'no-preference' }, { w: 412, h: 820, scheme: 'dark', scale: 1, motion: 'reduce' }, { w: 360, h: 740, scheme: 'dark', scale: 2, motion: 'reduce' }]) {
    const at = `${v.w}x${v.h} ${v.scheme} text ${v.scale * 100}%`;
    await page.setViewportSize({ width: v.w, height: v.h });
    await page.emulateMedia({ colorScheme: v.scheme, reducedMotion: v.motion });
    await page.evaluate(([k, s]) => localStorage.setItem(k, JSON.stringify(s)), [KEY, { onboarded: true, ui: { subject: 'pm' }, settings: { lang } }]);
    await page.reload();
    await page.waitForFunction(() => window.__app);
    await page.evaluate(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }));
    await page.locator(`${card} .sit-scene`).waitFor();
    const state = async (name, filled) => {
      await page.waitForTimeout(700);
      // the app's sizes are in px: every element from its own size again, so what came later is not enlarged twice
      if (v.scale !== 1) await page.evaluate((by) => {
        const all = [...document.querySelectorAll('.screen, .screen *, header, header *')];
        for (const e of all) e.style.fontSize = '';
        const sizes = all.map((e) => parseFloat(getComputedStyle(e).fontSize));
        all.forEach((e, i) => { e.style.fontSize = `${sizes[i] * by}px`; });
      }, v.scale);
      await cardStill(page);
      const got = await page.locator(card).evaluate((c) => ({
        wide: Math.max(c.scrollWidth - c.clientWidth, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        small: [...c.querySelectorAll('button, textarea')].filter((b) => !b.hidden && !b.disabled && b.getClientRects().length && (b.offsetHeight < 43.5 || b.offsetWidth < 43.5)).map((b) => `${b.className} ${b.offsetWidth}x${b.offsetHeight}`),
        filled: c.querySelectorAll('.btn-primary').length,
      }));
      check(got.wide <= 1, `${at}, ${name}: scrolls sideways by ${got.wide}px`);
      check(!got.small.length, `${at}, ${name}: targets under 44 px ${got.small.join(', ')}`);
      check(got.filled === filled, `${at}, ${name}: ${got.filled} filled buttons, expected ${filled}`);
      await page.screenshot({ path: `${out}/situation-${v.w}-${v.scheme}-${v.scale * 100}-${lang}-${name}.png` });
    };
    const on = (sel) => page.locator(`${card} ${sel}`);
    const next = () => on('.reel-next').click();
    const rubric = async () => { await on('.sit-rubric .btn').first().waitFor(); await page.waitForTimeout(700); };
    await state('1-scene', 0);
    await next();
    await state('2-question', 1);
    await on('.sit-answer').fill('Waar zit het verlies per perslijn, en sinds wanneer?');
    await on('.btn-primary').click();
    await rubric();
    await on('.sit-rubric .btn').nth(0).click();
    check(await page.evaluate(() => document.activeElement.getAttribute('aria-pressed') === 'true'), `${at}: a tick keeps the focus and says it is pressed`);
    await state('3-selfcheck', 0);
    await next();
    await state('4-model', 0);
    await on('.sit-flip').click();
    await page.waitForTimeout(700);
    await state('5-mine', 0);
    await on('.sit-flip').click();
    await page.waitForTimeout(700);
    await on('.pb-open').click();
    await on('.pb-they').waitFor();
    await state('6-pushback', 1);
    await on('.pb-answer').fill('Laat me deze week de verliezen per soort zien.');
    await on('.btn-primary').click();
    await page.waitForTimeout(700);
    await state('7-reply', 0);
    await next();
    await page.waitForTimeout(700);
    await on('.pb-answer').fill('Maandag zetten we het team op het grootste verlies.');
    await on('.btn-primary').click();
    await rubric();
    check(await on('.reel-next').isHidden(), `${at}: no way on before he has chosen`);
    await on('.rubric-none').click();
    await state('8-rubric', 0);
    await next();
    await page.locator(`${card}.pb-result`).waitFor();
    await state('9-result', 0);
  }
}

const PHONE_CHECKS = [
  { name: 'situation cards', run: situationCheck },
  { name: 'subject names at 200%', run: bigNameCheck },
  { name: 'subject pages fit, front and back', run: subjectCheck },
  { name: 'begin button on screen', run: beginCheck },
  { name: 'subject header fits', run: headerCheck },
  { name: 'settings text 150%', run: settingsCheck },
  ...PICTURE_LESSONS.map((l) => ({ name: `picture-text ${l.lessonId} (${l.kinds.join(', ')})`, run: (page, lang, check) => pictureCheck(page, l, lang, check) })),
  { name: 'end-at-top pm.land.savings (step by step)', run: endCheck, deckOnly: [MODULE] }, // that flow is what a module switched off gets
  { name: `end-at-top ${LESSON} (reel)`, run: reelEndCheck },
];

async function phoneCheck(browser, server, lang, { name, run: body, deckOnly = null }) {
  server.deckOnly(deckOnly);
  const tag = `${name} 320x640 ${lang}`;
  const errors = [];
  const check = (ok, msg) => { if (!ok) errors.push(`${tag}: ${msg}`); };
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  ctx.setDefaultTimeout(10000);
  const page = await ctx.newPage();
  // serviceWorkers: 'block' makes that read throw inside a sandboxed figure frame: the harness, not the app (as in smoke.mjs)
  page.on('pageerror', (e) => { if (!/'serviceWorker' property from 'Navigator'.*sandboxed/.test(e.message)) errors.push(`${tag}: ${e.message}`); });
  try {
    await page.goto(server.base);
    await page.waitForFunction(() => window.__app);
    await body(page, lang, check);
  } catch (e) {
    errors.push(`${tag}: ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `${out}/${name.split(' ').slice(0, 2).join('-')}-${lang}-FAIL.png` }).catch(() => {});
  }
  await ctx.close();
  return { tag, errors };
}

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const out = process.argv[2] || 'e2e/out-look';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
const all = [];
// LOOK_ONLY=<regex> runs only the screens, checks and deck cards whose name matches, while working on one of them.
const only = process.env.LOOK_ONLY ? new RegExp(process.env.LOOK_ONLY) : null;
const wanted = (name) => !only || only.test(name);
const DESKTOP = { w: 1280, h: 800 };
let seenScreens = 0;
for (const size of [...SIZES, DESKTOP]) for (const scheme of SCHEMES) for (const screen of SCREENS.filter((s) => (size !== DESKTOP || s.desktop) && wanted(s.name))) {
  const r = await run(browser, server, out, size, scheme, screen);
  seenScreens += 1;
  console.log(r.errors.length ? 'FAIL' : 'ok  ', r.tag);
  all.push(...r.errors);
}
// Every kind of picture the app has is measured: a new kind needs a lesson in PICTURE_LESSONS.
if (!only && seenScreens < SCREENS.length * SIZES.length * SCHEMES.length) all.push(`only ${seenScreens} screens were looked at`);
const unmeasured = [...KINDS, 'chart', 'figure'].filter((k) => !PICTURE_LESSONS.some((l) => l.kinds.includes(k)));
if (unmeasured.length) all.push(`no lesson measures the picture kind(s): ${unmeasured.join(', ')}`);
for (const lang of ['nl', 'en']) for (const one of PHONE_CHECKS.filter((c) => wanted(c.name))) {
  const r = await phoneCheck(browser, server, lang, one);
  console.log(r.errors.length ? 'FAIL' : 'ok  ', r.tag);
  all.push(...r.errors);
}
server.deckOnly(null);
// The deck's cards, all at once: each is its own context and takes a few seconds.
for (const r of await Promise.all(DECK_CARDS.filter((c) => wanted(`deck ${c.name}`)).flatMap((c) => [{ w: 360, h: 740, scheme: 'light' }, { w: 412, h: 820, scheme: 'dark' }].map((v) => runDeck(browser, server, out, c, v))))) {
  console.log(r.errors.length ? 'FAIL' : 'ok  ', r.tag);
  all.push(...r.errors);
}
await browser.close();
server.stop();
if (all.length) { console.log('\n' + all.join('\n')); process.exit(1); }
console.log('ok   the look holds at 390x844 and 320x640 (Prestaties also at 1280), light and dark');
