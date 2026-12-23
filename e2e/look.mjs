// The look on phone sizes (look plan Task 7): 390x844 and 320x640, light and dark. Opens the start screen, a course home
// (with the standing panel), the Prestaties home with its subject tabs, a lesson part, the lesson end and a module screen with the look-back card, from seeded
// localStorage state, and asserts: no horizontal scroll; .bubble and img.guide inside the viewport; at most one .bubble
// visible per screen; the summit dot inside the hero on the lesson end; the guide images loaded. One screenshot per screen
// in e2e/out-look/. Prints "ok ..." / "FAIL ..." per check; exits non-zero on any FAIL.
// Run: node e2e/look.mjs [outDir]
import { startServer } from './serve.mjs';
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
const playOne = (page) => page.evaluate(async ([moduleId, lessonId]) => {
  const { loadModule } = await import('/src/content/courses/index.js');
  const mod = await loadModule('eng', moduleId, 'nl');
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
}, [MODULE, LESSON]);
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
  { name: 'course', setup: async (page) => { await seed(page, stateOf({ basis: true })); await page.evaluate(() => window.__app.go('home')); await page.locator('.standing').waitFor(); } },
  {
    // Prestaties: seven modules open (perf.goals, perf.kpis, perf.data, perf.variation, perf.dashboards, perf.rhythm, perf.behaviour) and one still to come; and the four subject tabs, at every phone width and with larger text.
    name: 'course-perf',
    desktop: true,
    setup: async (page) => { await seed(page, stateOf({ subject: 'perf' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.map-place').first().waitFor(); },
    extra: async (page, check) => {
      check((await page.locator('.map-place.coming[role="img"]').count()) === 1 && (await page.locator('.map-place[role="button"], .map-place[tabindex]').count()) === 7
        && (await page.locator('.map-place[role="button"][data-module="perf.data"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.rhythm"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.behaviour"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.kpis"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.goals"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.variation"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.dashboards"]').count()) === 1, 'the coming place is a picture, not a button; the seven open modules are the buttons');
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
      const v = await page.locator(`${CARD} button:visible`).filter({ hasText: /^Verder$/ }).count();
      check(v === 1, `one visible Verder (${v})`);
    },
  },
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
      check((await page.locator('.badge-btn').count()) === 24, 'the shelf has 24 badges');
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
    if (screen.extra) await screen.extra(page, check);
    await page.screenshot({ path: `${out}/${screen.name}-${size.w}-${scheme}.png`, fullPage: true });
  } catch (e) {
    errors.push(`${tag}: ${e.message}`);
    await page.screenshot({ path: `${out}/${screen.name}-${size.w}-${scheme}-FAIL.png`, fullPage: true }).catch(() => {});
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
const DESKTOP = { w: 1280, h: 800 };
for (const size of [...SIZES, DESKTOP]) for (const scheme of SCHEMES) for (const screen of SCREENS.filter((s) => size !== DESKTOP || s.desktop)) {
  const r = await run(browser, server, out, size, scheme, screen);
  console.log(r.errors.length ? 'FAIL' : 'ok  ', r.tag);
  all.push(...r.errors);
}
await browser.close();
server.stop();
if (all.length) { console.log('\n' + all.join('\n')); process.exit(1); }
console.log('ok   the look holds at 390x844 and 320x640 (Prestaties also at 1280), light and dark');
