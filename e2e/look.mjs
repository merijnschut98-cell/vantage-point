// The look on phone sizes (look plan Task 7): 390x844 and 320x640, light and dark. Opens the start screen, a course home
// (with the standing panel), a lesson part, the lesson end and a module screen with the look-back card, from seeded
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
async function playToEnd(page) {
  for (let i = 0; i < 120; i++) {
    if (await page.locator('.lesson-view').count()) return;
    await page.evaluate(async ([moduleId, lessonId]) => {
      const { loadModule } = await import('/src/content/courses/index.js');
      const mod = await loadModule('eng', moduleId, 'nl');
      const l = mod.lessons.find((x) => x.id === lessonId);
      const all = [...(l.pre || []), ...(l.practice || []), ...(l.recall || [])];
      const click = (el) => el && el.click();
      // in the lesson reel only the card on screen counts (the others stay in the page, hidden from view)
      const scope = document.querySelector('.reel-card:not([aria-hidden])') || document;
      const sheetBtn = scope.querySelector('.sheet .btn-chunky'); // the answer sheet's button goes on
      if (sheetBtn) return click(sheetBtn);
      if (scope.querySelector('.quiz-review')) return click(scope.querySelector('.quiz-review .btn-primary'));
      const qEl = scope.querySelector('.quiz-card .quiz-q, .pre-card .quiz-q');
      const primary = [...scope.querySelectorAll(scope === document ? '.screen.lesson .btn-primary, .screen.lesson .btn-chunky' : '.btn-primary, .btn-chunky')].filter((b) => !b.hidden && !b.closest('[hidden]')).at(-1);
      if (qEl) {
        const q = all.find((x) => x.q === qEl.textContent);
        const opts = [...scope.querySelectorAll('.opt')];
        const kind = q && q.kind || 'mc';
        if (scope.querySelector('.pre-card') || scope.classList.contains('pre-card')) return click(opts[0] || primary);
        if (kind === 'gap') {
          if (scope.querySelector('.quiz-card .chosen, .quiz-card [aria-pressed="true"]')) return click(primary);
          const pick = [...scope.querySelectorAll('.quiz-card button')].find((b) => q.accept.includes(b.textContent.trim()));
          if (pick) return click(pick);
          const input = scope.querySelector('input.text-input, .quiz-card input');
          if (input) { input.value = q.accept[0]; input.dispatchEvent(new Event('input', { bubbles: true })); }
          return click(primary || [...scope.querySelectorAll('.quiz-card button')].at(-1));
        }
        if (kind === 'all') {
          if (opts.some((o) => o.getAttribute('aria-pressed') === 'true')) return click(primary);
          opts.filter((o) => q.answers.includes(o.textContent)).forEach(click);
          return;
        }
        if (q && q.answer && opts.length) return click(opts.find((o) => o.textContent === q.answer) || opts[0]);
        return click(primary);
      }
      return click(primary);
    }, [MODULE, LESSON]);
    await page.waitForTimeout(80);
  }
  throw new Error('the lesson did not reach its end');
}

const SCREENS = [
  { name: 'start', setup: async (page) => { await seed(page, stateOf({ subject: 'start' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.screen.start').waitFor(); } },
  { name: 'course', setup: async (page) => { await seed(page, stateOf({ basis: true })); await page.evaluate(() => window.__app.go('home')); await page.locator('.standing').waitFor(); } },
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
      const label = page.locator('.guess-review .card-title');
      if (await label.count()) {
        const st = await label.evaluate((e) => { const c = getComputedStyle(e); return { ls: c.letterSpacing, tt: c.textTransform }; });
        check(st.tt === 'none' && (st.ls === 'normal' || parseFloat(st.ls) === 0), `the guesses label has no tracking and no uppercase (${JSON.stringify(st)})`);
      }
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
      const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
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
for (const size of SIZES) for (const scheme of SCHEMES) for (const screen of SCREENS) {
  const r = await run(browser, server, out, size, scheme, screen);
  console.log(r.errors.length ? 'FAIL' : 'ok  ', r.tag);
  all.push(...r.errors);
}
await browser.close();
server.stop();
if (all.length) { console.log('\n' + all.join('\n')); process.exit(1); }
console.log('ok   the look holds at 390x844 and 320x640, light and dark');
