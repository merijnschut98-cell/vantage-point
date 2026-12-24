// Opens model-cards-15.html from disk, checks every card and saves contact sheets in screenshots/.
// Run through the browser queue: node docs/superpowers/content/drafts/model-cards/shoot.mjs
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const here = dirname(fileURLToPath(import.meta.url));
const page0 = pathToFileURL(resolve(here, 'model-cards-15.html')).href;
const out = resolve(here, 'screenshots');
mkdirSync(out, { recursive: true });
const N = 15;
const bad = new Set();
const browser = await pw.chromium.launch();

// Runs in the page, on the card that shows.
const look = () => {
  const card = [...document.querySelectorAll('.reel-card')].find((c) => { const r = c.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1 && r.width > 0 && c.querySelector('.mc-face'); });
  if (!card) return ['no card in view'];
  const res = [];
  if (card.scrollHeight > card.clientHeight + 1) res.push(`scrolls ${card.scrollHeight - card.clientHeight}`);
  if (document.documentElement.scrollWidth > innerWidth) res.push('page wider than the screen');
  const svg = card.querySelector('.mc-svg');
  if (svg) {
    const s = svg.getBoundingClientRect();
    const k = s.width / 300;
    const ts = [...svg.querySelectorAll('text')].map((t) => ({ t: t.textContent, r: t.getBoundingClientRect(), f: parseFloat(getComputedStyle(t).fontSize) * k }));
    const shapes = [...svg.querySelectorAll('rect, circle, polygon')].map((x) => x.getBoundingClientRect());
    ts.forEach((a, i) => {
      if (a.f < 12) res.push(`"${a.t}" ${a.f.toFixed(1)} px`);
      if (a.r.left < s.left - 0.5 || a.r.right > s.right + 0.5 || a.r.top < s.top - 1 || a.r.bottom > s.bottom + 1) res.push(`"${a.t}" outside the drawing`);
      for (const b of ts.slice(i + 1)) if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 4) res.push(`"${a.t}" over "${b.t}"`);
      // a label whose middle lies in a box must fit in the smallest such box
      const [cx, cy] = [(a.r.left + a.r.right) / 2, (a.r.top + a.r.bottom) / 2];
      const box = shapes.filter((r) => r.left < cx && r.right > cx && r.top < cy && r.bottom > cy).sort((x, y) => x.width * x.height - y.width * y.height)[0];
      if (box && (a.r.left < box.left + 1 || a.r.right > box.right - 1)) res.push(`"${a.t}" wider than its box`);
    });
  }
  return res;
};

async function run(w, h, theme, lang, { names = true, save = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: save ? 1.5 : 1, reducedMotion: 'reduce', offline: true });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => bad.add(`error ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') bad.add(`console ${m.text()}`); });
  const shots = [[], []];
  for (let i = 0; i < N; i++) {
    await page.goto(`${page0}?card=${i}&lang=${lang}&theme=${theme}${names ? '' : '&names=0'}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    for (const side of [0, 1]) {
      if (side) { if (!names) break; await page.mouse.click(w / 2, h - 60); await page.waitForTimeout(250); }
      for (const r of await page.evaluate(look)) bad.add(`${w} ${lang}${names ? '' : ' no names'} card ${i + 1} ${side ? 'back' : 'front'}: ${r}`);
      if (side && !(await page.locator('.mc-parts').count())) bad.add(`${w} card ${i + 1} did not turn`);
      if (save) shots[side].push((await page.screenshot()).toString('base64'));
    }
  }
  if (save) {
    // five cards beside each other; a front row, then its back row
    const rows = [];
    for (let r = 0; r < N; r += 5) for (const s of names ? [0, 1] : [0]) rows.push(shots[s].slice(r, r + 5));
    const sheet = await ctx.newPage();
    await sheet.setViewportSize({ width: 5 * (w + 8), height: 600 });
    await sheet.setContent(`<body style="margin:0;background:#888">${rows.map((r) => `<div style="display:flex;gap:8px;margin-bottom:8px">${r.map((b) => `<img width="${w}" src="data:image/png;base64,${b}">`).join('')}</div>`).join('')}`);
    await sheet.waitForTimeout(300);
    await sheet.screenshot({ path: resolve(out, `cards15-${w}-${theme}${lang === 'nl' ? '' : `-${lang}`}${names ? '' : '-nonames'}.png`), fullPage: true });
  }
  await ctx.close();
}

for (const [w, h] of [[360, 740], [412, 860]]) for (const theme of ['light', 'dark']) await run(w, h, theme, 'nl');
await run(360, 740, 'light', 'en');
await run(412, 860, 'light', 'en', { save: false });
await run(360, 740, 'light', 'nl', { names: false });
await browser.close();
console.log(bad.size ? [...bad].join('\n') : 'ok');
process.exit(bad.size ? 1 : 0);
