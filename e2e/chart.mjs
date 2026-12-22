// Real browser check of the charts: every sample in tests/fixtures/charts.js at 390 and 320 px, light and dark, nl and en.
// Text is 12 px or more, stays inside the drawing and off other text, and nothing scrolls sideways.
// Run from the worktree root: node e2e/chart.mjs [outdir]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { startServer } from './serve.mjs';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const out = process.argv[2] || 'e2e/out-chart';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
const all = [];

// Runs in the page: draws the samples in cards and measures them.
async function measure(lang) {
  const { chartFigure } = await import('/src/ui/chart.js');
  const { CHARTS } = await import('/tests/fixtures/charts.js');
  const { translator } = await import('/src/i18n.js');
  const main = document.createElement('main');
  main.className = 'screen';
  document.body.replaceChildren(main);
  for (const reel of window.innerWidth < 350 ? [false, true] : [false]) for (const [name, pic] of Object.entries(CHARTS)) {
    const card = document.createElement('section');
    card.className = reel ? 'card reel-card' : 'card';
    if (reel) card.style.width = '268px'; // the reel card on a 320 px phone
    card.id = `${reel ? 'reel' : 'chart'}-${name}`;
    card.append(chartFigure(translator(lang), pic, lang, name));
    main.append(card);
  }
  await document.fonts.ready;
  const bad = [];
  for (const card of main.children) {
    const svg = card.querySelector('svg');
    const box = svg.getBoundingClientRect();
    const scale = box.width / svg.viewBox.baseVal.width;
    const texts = [...svg.querySelectorAll('text')].map((e) => ({ s: e.textContent, r: e.getBoundingClientRect(), px: parseFloat(getComputedStyle(e).fontSize) * scale }));
    for (const x of texts) {
      if (x.px < 12) bad.push(`${card.id}: "${x.s}" is ${x.px.toFixed(1)} px`);
      if (x.r.left < box.left - 1 || x.r.right > box.right + 1 || x.r.bottom > box.bottom + 2 * scale) bad.push(`${card.id}: "${x.s}" runs out of the drawing`);
    }
    texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => {
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 1 && h > 5 * scale) bad.push(`${card.id}: "${a.s}" and "${b.s}" overlap`);
    }));
  }
  if (document.documentElement.scrollWidth > window.innerWidth) bad.push('the page scrolls sideways');
  return bad;
}

for (const width of [390, 320]) for (const scheme of ['light', 'dark']) for (const lang of ['nl', 'en']) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await page.goto(server.base);
  await page.waitForFunction(() => window.__app);
  problems.push(...await page.evaluate(measure, lang));
  const tag = `${width} ${scheme} ${lang}`;
  await page.screenshot({ path: `${out}/${width}-${scheme}-${lang}.png`, fullPage: true });
  console.log(problems.length ? 'FAIL' : 'ok  ', tag);
  all.push(...problems.map((p) => `${tag}: ${p}`));
  await ctx.close();
}
await browser.close();
server.stop();
if (all.length) { console.log(`\n${all.join('\n')}`); process.exit(1); }
console.log('ok   every chart is readable at 390 and 320 px, light and dark, nl and en');
