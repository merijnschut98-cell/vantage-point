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
  // The four forms of a chart question on the real question screens: asked in a test and on a reel card, and
  // after the answer with the chart's fold open (the answer card of a test, the back of a card).
  const { answerCard } = await import('/src/ui/answercard.js');
  const { renderFlashQuiz } = await import('/src/ui/flashquiz.js');
  const { withCharts } = await import('/src/core/chart.js');
  const { defaultState } = await import('/src/core/storage.js');
  const app = { t: translator(lang), lang, state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setState() {} };
  const q = (id, chart, more) => ({ id: `m.x#${id}`, q: 'Welke vraag hoort bij deze grafiek?', why: 'w', chart, ...more });
  const teams = ['Start de balken bij nul', 'Zet er een waarschuwing bij', 'Gebruik overal een kleur', 'Toon maar een team'];
  const forms = withCharts([
    q('choose', 'choose', { options: ['A', 'B', 'C', 'D'], answer: 'A' }),
    q('read', 'readchart', { kind: 'best', options: teams, answer: teams[0], close: teams[1] }),
    q('repair', 'mislead', { options: teams, answer: teams[0] }),
    q('together', 'fore', { kind: 'order', items: ['eerst kijken', 'dan vragen', 'dan kiezen'] }),
  ], CHARTS);
  if (forms.length !== 4) return ['a sample chart of a question form is missing'];
  const width = window.innerWidth;
  for (const form of forms) {
    const name = form.id.split('#')[1];
    const test = document.createElement('section');
    test.className = 'card reel-card quiz-pane';
    test.id = `ask-${name}`;
    if (width < 350) test.style.width = '268px';
    const asked = document.createElement('div');
    test.append(asked);
    renderFlashQuiz(app, { questions: [form], silent: true }, asked);
    const reel = document.createElement('section');
    reel.className = 'card reel-card quiz-pane';
    reel.id = `card-${name}`;
    if (width < 350) reel.style.width = '268px';
    const box = document.createElement('div');
    reel.append(box);
    renderFlashQuiz(app, { questions: [form], onDone() {} }, box);
    main.append(test, reel);
  }
  const review = document.createElement('section');
  review.className = 'card reel-card quiz-pane';
  review.id = 'review';
  if (width < 350) review.style.width = '268px';
  answerCard(app, { q: forms[0], value: 'B', ok: false, count: '1/1' }, review);
  main.append(review);
  review.querySelector('.answer-turn').click();
  const back = document.createElement('section');
  back.className = 'card reel-card quiz-pane';
  back.id = 'back';
  if (width < 350) back.style.width = '268px';
  const backBox = document.createElement('div');
  back.append(backBox);
  renderFlashQuiz(app, { questions: [forms[0]], onDone() {} }, backBox);
  main.append(back);
  backBox.querySelector('.opt').click();
  for (const el of [review, back]) {
    for (let i = 0; i < 50 && !el.querySelector('.fc-back'); i += 1) await new Promise((r) => setTimeout(r, 100));
    await Promise.all(el.getAnimations({ subtree: true }).map((x) => x.finished.catch(() => {}))); // the turn is over
  }
  for (const d of main.querySelectorAll('#review details, #back details')) d.open = true;
  for (const id of ['review', 'back']) if (!main.querySelector(`#${id} details[open] svg`)) return [`${id}: no chart in the fold`];

  await document.fonts.ready;
  const bad = [];
  for (const b of main.querySelectorAll('.opt')) if (b.getBoundingClientRect().height < 44) bad.push(`option ${b.textContent} is under 44 px`);
  for (const card of main.children) for (const svg of card.querySelectorAll('svg.chart-svg')) {
    if (!svg.getBoundingClientRect().width) { bad.push(`${card.id}: the chart has no size`); continue; }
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
  for (const id of ['ask-choose', 'ask-read', 'ask-repair', 'ask-together', 'card-choose', 'review', 'back']) await page.locator(`#${id}`).screenshot({ path: `${out}/${width}-${scheme}-${lang}-${id}.png` });
  console.log(problems.length ? 'FAIL' : 'ok  ', tag);
  all.push(...problems.map((p) => `${tag}: ${p}`));
  await ctx.close();
}
await browser.close();
server.stop();
if (all.length) { console.log(`\n${all.join('\n')}`); process.exit(1); }
console.log('ok   every chart is readable at 390 and 320 px, light and dark, nl and en');
