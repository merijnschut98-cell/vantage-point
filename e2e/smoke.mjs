// End-to-end smoke test: fake speech + fake coach SDK, mobile viewport.
// Run: node e2e/smoke.mjs [outDir]
// The steps are in groups and the groups are shared out over E2E_WORKERS processes (default: the
// number of cores, at most 4; 1 runs everything in one process, in order).
// E2E_SET=<sets> runs a part: app (the steps through the app), sweeps (every figure and film page
// loads clean) and micro (the sections of e2e/micro.mjs, which also runs by itself); default all three.
// E2E_ONLY=<text> runs only the steps whose name or group contains it.
// Port: the script serves its own worktree (e2e/serve.mjs) on a free port the OS
// picks, and prints it, so parallel runs in several worktrees never collide.
// E2E_PORT=nnnn forces a port. The server closes on exit, failure and SIGINT;
// the script never kills a process it did not start.
import { toCard, seeCard, goOn, rate } from './deck.mjs';
import { cardStill } from './still.mjs';
import { startServer } from './serve.mjs';
import { microSections } from './micro.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { isWorker, claim, runWorkers, REPORT } from './workers.mjs';
import { dayKey } from '../src/core/progress.js';

const SETS = ['app', 'sweeps', 'micro'];
const wanted = (process.env.E2E_SET || SETS.join()).split(',').map((x) => x.trim());
if (wanted.some((x) => !SETS.includes(x))) { console.log(`E2E_SET takes ${SETS.join(', ')}`); process.exit(1); }
const WORKERS = Number(process.env.E2E_WORKERS) || Math.min(4, os.availableParallelism());
if (!isWorker() && !process.env.E2E_ONLY && WORKERS > 1) process.exit(await runWorkers(fileURLToPath(import.meta.url), process.argv.slice(2), WORKERS));

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`);
}
const { chromium } = playwright;
const out = process.argv[2] || 'e2e/out';
fs.mkdirSync(out, { recursive: true });

const server = await startServer();
server.deckOnly(['eng.gridbasics']); // the steps below check the step-by-step flow; the micro set checks the deck
const BASE = server.base;

const FAKE_SPEECH = `
  window.__speechMode = 'ok';
  class FakeRec {
    start() {
      if (window.__speechMode === 'deny' || window.__speechMode === 'network') {
        window.__recStarts = (window.__recStarts || 0) + 1;
        const error = window.__speechMode === 'deny' ? 'not-allowed' : 'network';
        setTimeout(() => this.onerror && this.onerror({ error }), 50); setTimeout(() => this.onend && this.onend(), 80); return;
      }
      // 'silent': the engine runs but never hears anything (Android, when another
      // stream holds the mic): no result, no error.
      if (window.__speechMode === 'silent') return;
      // An automatic restart after a natural end (Android behaviour, no stop()
      // in between) stays silent: real speech would not replay the sentence.
      if (window.__autoRestart) return;
      const lines = ['Um so I think', 'Um so I think this is like a really good', 'Um so I think this is like a really good point about the bridge and the river'];
      let i = 0;
      this._t = setInterval(() => {
        if (i >= lines.length) { clearInterval(this._t); window.__autoRestart = true; this.onend && this.onend(); return; }
        const res = lines.slice(0, i + 1).map((l, k) => Object.assign([{ transcript: l }], { isFinal: k < i || i === lines.length - 1 }));
        this.onresult && this.onresult({ results: res });
        i++;
      }, 300);
    }
    stop() { window.__autoRestart = false; clearInterval(this._t); setTimeout(() => this.onend && this.onend(), 30); }
  }
  window.SpeechRecognition = FakeRec;
`;

const FAKE_SDK = `
  class APIError extends Error {}
  export default class Anthropic {
    static AuthenticationError = class extends APIError {};
    static RateLimitError = class extends APIError {};
    static APIConnectionError = class extends APIError {};
    constructor(o) { window.__coachOpts = o; this.models = { retrieve: async (m) => ({ id: m }) }; this.beta = { messages: { create: async (req) => {
      await new Promise((r) => setTimeout(r, 200));
      // v18 T3: the AI extra test. The generator answers with the items the test put on window.__extraItems; the checker
      // answers each of them correctly, from the same list (it is blind in the real app; the fake only knows the keys).
      if (req.output_config.format.schema.properties.items && req.output_config.format.schema.required.includes('items')) {
        window.__genReq = req;
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ items: window.__extraItems || [] }) }] };
      }
      if (req.output_config.format.schema.properties.verdicts) {
        window.__verifyReq = req;
        const keyOf = (it) => it.kind === 'all' ? { picks: it.answers } : it.kind === 'gap' ? { text: it.accept[0] } : it.kind === 'num' ? { number: it.number } : it.kind === 'order' ? { order: it.items } : it.kind === 'match' ? { pairs: it.pairs } : { pick: it.answer };
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ verdicts: (window.__extraItems || []).map((it, n) => ({ n, unambiguous: true, nonsenseOption: false, ...keyOf(it) })) }) }] };
      }
      if (req.output_config.format.schema.properties.drill) {
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ drill: 'bridge', focus: 'Minder eh, meer pauze', body: 'Je laatste teamuitje', audience: '', words: ['anker', 'fiets', 'storm'], setting: '' }) }] };
      }
      if (req.output_config.format.schema.properties.question) {
        window.__hqReq = req;
        window.__hqCount = (window.__hqCount || 0) + 1;
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ question: 'En wat als de plantmanager zegt dat er geen tijd voor is?' }) }] };
      }
      if (req.output_config.format.schema.properties.scene) {
        window.__sceneReq = req;
        const rubric = window.__sceneMode === 'bad' ? ['Alleen twee', 'regels'] : ['Vraagt naar de verliesverdeling', 'Vraagt welke ploeg het meest verliest', 'Noemt een concrete volgende stap'];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ scene: 'In het Enexis-depot staat de <i>OEE</i> van de montagecel op 61%. De teamleider wil een extra ploeg.', ask: 'Wat vraag je eerst?', model: 'Waar gaan de 39 punten heen, per verliessoort?', rubric }) }] };
      }
      if (req.output_config.format.schema.properties.end) {
        window.__pbReqs = [...(window.__pbReqs || []), req];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ reply: 'Mooi plan, maar <b>wie</b> gaat dat betalen?', end: false }) }] };
      }
      if (req.output_config.format.schema.properties.points && window.__fakeGrade) {
        window.__gradeReqs = [...(window.__gradeReqs || []), req];
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ points: [1, 1, 0], missed: 'Je noemde geen concrete volgende stap.' }) }] };
      }
      if (req.output_config.format.schema.properties.reply) {
        window.__partnerReqs = (window.__partnerReqs || 0) + 1;
        window.__partnerBodies = [...(window.__partnerBodies || []), JSON.stringify(req.messages)];
        if (window.__partnerFail > 0) { window.__partnerFail -= 1; throw new APIError('nee'); }
        return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ reply: 'Leuk! En hoe was dat?', end_conversation: false }) }] };
      }
      window.__coachReq = req;
      return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({
        scores: { clarity: 4, structure: 3, fluency: 4, vocabulary: 3 }, overall: 4,
        strength: 'Je begon meteen.', improvement: 'Begin met je punt.', stronger_version: 'Mijn punt is helder: de brug verbindt.',
        ...(window.__misheard ? { misheard: window.__misheard } : {}) }) }] };
    } } }; }
  }
`;

// v14b films: the public bucket's URL (from the manifest, so it moves when the bucket does), and a tiny
// real MP4 (2 s, one colour, silent) to stand in for an uploaded film.
const FILM_BASE = JSON.parse(fs.readFileSync(new URL('../src/content/courses/films/manifest.json', import.meta.url), 'utf8')).base;
const FILM_URL = new RegExp(`^${FILM_BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/`);
const STUB_MP4 = fs.readFileSync(new URL('fixtures/film.mp4', import.meta.url));
const fulfillStub = (r) => r.fulfill({ status: 200, contentType: 'video/mp4', headers: { 'access-control-allow-origin': '*' }, body: STUB_MP4 });

// Stands in for the vendored Supabase client: one signed-in user, the row in localStorage.
const FAKE_SUPABASE = `
  const store = JSON.parse(localStorage.getItem('__fakeCloud') || 'null') || { row: null };
  const save = () => localStorage.setItem('__fakeCloud', JSON.stringify(store));
  const write = (patch) => {
    store.n = (store.n || 0) + 1;
    store.row = { ...store.row, ...patch, updated_at: 't' + store.n };
    save();
    return { data: [{ updated_at: store.row.updated_at }], error: null };
  };
  const user = { id: 'u1', email: 'merijn@example.com' };
  export function createClient() {
    return {
      auth: {
        getSession: async () => ({ data: { session: { user } } }),
        signInWithOtp: async ({ email }) => { localStorage.setItem('__otp', email); return { error: null }; },
        signOut: async () => ({ error: null }),
      },
      from: () => ({
        select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: store.row, error: null }) }) }),
        // as the database does: a new updated_at on every write, an insert
        // refused when the row exists, an update only where the filters match
        insert: (row) => ({ select: async () => (store.row ? { data: null, error: { code: '23505', message: 'duplicate key' } } : write(row)) }),
        update: (patch) => {
          const where = [];
          const q = { eq: (col, v) => { where.push([col, v]); return q; }, select: async () => (store.row && where.every(([col, v]) => col === 'user_id' || store.row[col] === v) ? write(patch) : { data: [], error: null }) };
          return q;
        },
      }),
    };
  }`;

const errors = [];
const browser = await chromium.launch();
// Every wait has a ceiling of 15 s (Playwright's default is 30 s); steps that need less say so.
const STEP_TIMEOUT = 15000;
const rawContext = browser.newContext.bind(browser);
browser.newContext = async (opts) => { const c = await rawContext(opts); c.setDefaultTimeout(STEP_TIMEOUT); return c; };

// Most steps click drills on the speaking home directly: on every load, open on
// speaking (not the start screen) with "More practice", the quests and the practice fold open. The start screen
// itself is checked in its own context and by tapping Home.
const OPEN_ON_SPEAKING = () => {
  try {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1') || 'null');
    const ui = (st && st.ui) || {};
    const subject = ui.subject && ui.subject !== 'start' ? ui.subject : 'speak';
    if (st) localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, ui: { ...ui, moreOpen: true, speakOpen: ui.speakOpen || ['quests', 'practice'], subject } }));
  } catch { /* first run */ }
};
// The real SDKs never load here. The server answers for them, so the service
// worker's cache holds the fakes too; the route covers this context without it.
server.fake('/src/vendor/anthropic.js', FAKE_SDK);
server.fake('/src/vendor/supabase.js', FAKE_SUPABASE);
let currentStep = 'setup';
// Playwright's serviceWorkers: 'block' patches navigator.serviceWorker in every
// frame; in a sandboxed figure frame that read throws. The app's own frame is
// never sandboxed, so this exact message is the harness, not the app.
const HARNESS_SW = /Failed to read the 'serviceWorker' property from 'Navigator': Service worker is disabled because the context is sandboxed/;
function onPageError(e) { if (!HARNESS_SW.test(e.message)) errors.push(`[${currentStep}] ${e.message}`); }
// Offline, a film video that was never cached fails to load: expected there, not an app error.
function onConsole(m) { if (m.type() === 'error' && !(currentStep.startsWith('offline') && /^Failed to load resource: net::ERR_/.test(m.text()))) errors.push(`[${currentStep}] ${m.text()}`); }

const KEY = 'spraakwater:v1';
// The shared page: ctx and page are the current ones, replaced by openPage.
let ctx = null;
let page = null;
// What the shared page loaded badly, in order: printed when a step fails. On 23 December a reload stayed blank on
// GitHub, without one error on the page.
const loads = [];
const note = (line) => { loads.push(line); if (loads.length > 40) loads.shift(); };

// Opens a new shared page in its own context. state: the raw stored state to start from; without it
// the first run is done and nothing else, with `fresh` not even that (the welcome screens show).
async function openPage({ state = null, fresh = false, round = false } = {}) {
  if (ctx) await ctx.close();
  ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(FAKE_SPEECH);
  await ctx.addInitScript(OPEN_ON_SPEAKING);
  await ctx.route('**/src/vendor/anthropic.js*', (route) => route.fulfill({ contentType: 'application/javascript', body: FAKE_SDK }));
  await ctx.route(FILM_URL, fulfillStub);
  page = await ctx.newPage();
  page.on('pageerror', onPageError);
  page.on('console', onConsole);
  loads.length = 0;
  page.on('requestfailed', (r) => note(`failed ${r.url()} ${(r.failure() || {}).errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) note(`${r.status()} ${r.url()}`); });
  page.on('console', (m) => { if (m.type() === 'warning') note(`warning ${m.text().slice(0, 200)}`); });
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) note(`opened ${f.url()}`); });
  await page.goto(BASE);
  if (fresh) return;
  await page.evaluate(async ([key, raw]) => {
    // Mark this week's focus as answered so seeded older rounds don't open the weekly screen.
    const { isoWeekKey } = await import('./src/core/boss.js');
    localStorage.setItem(key, raw || JSON.stringify({ onboarded: true, settings: { apiKey: 'sk-test' }, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { moreOpen: true, subject: 'speak' } }));
  }, [KEY, state]);
  await page.reload();
  await page.waitForFunction(() => window.__app);
  if (round && !state) await playRound();
}
// One spoken minute round, for the steps that build on a round that was really played.
async function playRound() {
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  // The round counts once it is rated and closed.
  await rate(page, 4);
  await goOn(page);
  await page.waitForFunction((k) => (JSON.parse(localStorage.getItem(k)).history || []).length === 1, KEY);
  await page.goto(BASE);
}

// Steps between two group() lines share one page and its state, and run in order in one worker. A
// group starts on a new page, so it never depends on the group before it. `fresh`: see openPage;
// `round`: a round is played first.
let mine = true;
let opening = { fresh: false }; // how the next step must open its page; null when the page is good
let inSet = true;
let groupName = '';
const group = (name, { fresh = false, round = false, set = 'app' } = {}) => {
  groupName = name;
  inSet = wanted.includes(set);
  mine = inSet && claim(name);
  opening = { fresh, round };
};
const seen = [];
const ran = [];

// E2E_ONLY=<text>: run only the steps whose name contains it (setup still runs).
const step = async (name, fn) => {
  if (!inSet) return;
  seen.push(name);
  if (!mine || (process.env.E2E_ONLY && ![name, groupName].some((x) => x.includes(process.env.E2E_ONLY)))) return;
  ran.push(name);
  currentStep = name;
  const started = Date.now();
  const took = () => `(${((Date.now() - started) / 1000).toFixed(1)} s)`;
  let before = null;
  try {
    if (opening) { await openPage(opening); opening = null; }
    before = await page.evaluate((k) => localStorage.getItem(k), KEY);
    await fn();
    console.log('ok  ', name, took());
  } catch (e) {
    console.log('FAIL', name, took(), e.message.split('\n').slice(0, 3).join(' / ')); errors.push(`${name}: ${e.message}`);
    // What the screen showed when it failed.
    await page.screenshot({ path: `${out}/FAIL-${name.slice(0, 40).replace(/[^a-z0-9]+/gi, '-')}.png`, fullPage: true }).catch(() => {});
    // And in the log, for a failure that comes only now and then on another machine: every open page.
    for (const pg of browser.contexts().flatMap((c) => c.pages())) {
      const seenThere = pg.evaluate((k) => {
        const st = JSON.parse(localStorage.getItem(k) || '{}');
        const app = window.__app;
        return JSON.stringify({ url: location.pathname + location.search, ready: document.readyState, loaded: app ? undefined : performance.getEntriesByType('resource').filter((e) => /\.js/.test(e.name)).map((e) => `${e.name.split('/').pop()}:${e.responseStatus}:${e.decodedBodySize}`).filter((e) => !/:200:[1-9]/.test(e)).slice(0, 20), files: performance.getEntriesByType('resource').length, screen: (document.getElementById('app') || { dataset: {} }).dataset.screen,
          weekly: st.weekly, weeklyInApp: app && app.state.weekly, updateReady: app && app.update && app.update.state.ready, controlled: !!(navigator.serviceWorker && navigator.serviceWorker.controller),
          rounds: (st.history || []).slice(0, 12).map((r) => `${r.drill} ${new Date(r.ts).toISOString().slice(0, 16)}`), events: (st.events || []).length, text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300) });
      }, KEY).catch((err) => err.message.split('\n')[0]);
      console.log('SEEN', await Promise.race([seenThere, new Promise((r) => { setTimeout(() => r('the page does not answer'), 5000); })]));
    }
    if (loads.length) console.log('LOADS', loads.join(' | '));
    // One broken step must not fail the next: go on from the state before it, on a new page.
    opening = before ? { state: before } : { fresh: false };
  }
};
// The subject page is cards (24 Dec): a module's row lies on the back of its theme's card. Turn that card when the
// row is not there yet. Takes a module title or a module id.
const turnTo = async (p, key) => {
  await p.locator('.subject-page').waitFor();
  const hit = await p.evaluate(async (k) => {
    const [{ MODULES }, { themesOf }] = await Promise.all([import('/src/content/courses/index.js'), import('/src/ui/subjectpage.js')]);
    const a = window.__app;
    const own = MODULES.filter((m) => m.subject === a.subject);
    const m = own.find((x) => x.id === k) || own.find((x) => (x.title[a.lang] || x.title.en) === k) || own.find((x) => (x.title[a.lang] || x.title.en).includes(k));
    const theme = m && themesOf(a.subject).find((x) => x.modules.some((y) => y.id === m.id));
    return theme && { id: m.id, theme: theme.id };
  }, key);
  if (!hit) throw new Error(`no module ${key} on this subject`);
  if (!(await p.locator(`.theme-row[data-module="${hit.id}"]`).count())) {
    if (await p.locator('.theme-turn').count()) await p.locator('.theme-turn').click();
    await p.locator(`.theme-card[data-theme-id="${hit.theme}"]`).click();
    await p.locator(`.theme-row[data-module="${hit.id}"]`).waitFor(); // the card turns first
  }
  return p.locator(`.theme-row[data-module="${hit.id}"]`);
};
const clickModuleRow = async (p, key) => (await turnTo(p, key)).click();
const shot = async (n) => {
  const text = await page.evaluate(() => document.body.innerText);
  // No word boundary on the right: "nullnull" must be caught too.
  if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
  await page.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
};

group('start', { fresh: true });
await step('first run: three short screens (subjects, a day, start or look around), then the start screen', async () => {
  await page.getByRole('heading', { name: 'Vijf vakken, één app' }).waitFor({ timeout: 5000 });
  for (const s of ['Spreken', 'Engineering', 'Projecten', 'Prestaties', 'Wereldkennis']) await page.locator('.welcome-list li', { hasText: s }).waitFor();
  await shot('00-welcome');
  await page.getByRole('button', { name: 'Volgende' }).click();
  await page.getByRole('heading', { name: 'Je volgende les staat klaar' }).waitFor();
  await shot('00b-welcome-day');
  await page.getByRole('button', { name: 'Volgende' }).click();
  await page.getByRole('heading', { name: 'Aan de slag, of eerst rondkijken?' }).waitFor();
  await page.getByRole('button', { name: 'Ik kijk rond' }).waitFor();
  await shot('00c-welcome-choice');
  await page.getByRole('button', { name: 'Aan de slag' }).click();
  await page.locator('.start-tile').nth(3).waitFor();
  await page.locator('.start-next .start-go').waitFor();
});
await step('home renders', async () => { await openPage(); await page.locator('.btn-hero').waitFor(); await shot('01-home'); });

// Exactly one filled button in view on a screen (the one next thing).
const SPEAK_TALL = 2.6; // screens of 390x844 with every drill group closed (as before the module cards, 24 Dec)
const onePrimary = async (pg, where) => {
  const n = await pg.locator('.btn-primary:visible').count();
  if (n !== 1) throw new Error(`${where}: ${n} visible .btn-primary, expected 1`);
};

// The situation is a few cards (ui/situation.js): only the card on top can be tapped.
const SIT = '.screen.situation .reel-card:not([aria-hidden])';
const sitPause = () => page.waitForTimeout(700); // the card lies still, and what turned takes a tap
const sitNext = async () => { await page.locator(`${SIT} .reel-next`).click(); await sitPause(); };
const sitFill = async (sel, text) => page.locator(`${SIT} ${sel}`).fill(text);
const sitSend = async () => page.locator(`${SIT} .btn-primary`).click();
const sitTick = async (...list) => { await page.locator(`${SIT} .sit-rubric .btn`).first().waitFor(); await sitPause(); for (const i of list) await page.locator(`${SIT} .sit-rubric .btn`).nth(i).click(); };
const sitPrimaries = async (where, want = 1) => {
  const n = await page.locator(`${SIT} .btn-primary:visible`).count();
  if (n !== want) throw new Error(`${where}: ${n} filled buttons on the card, expected ${want}`);
};
// The module page (24 Dec): the next lesson is a card, so nothing is filled there (the look back sheet has its own button).
const noPrimary = async (pg, where) => {
  const n = await pg.locator('.btn-primary:visible').count();
  if (n) throw new Error(`${where}: ${n} visible .btn-primary, expected none`);
};
// Opens the chapter of a topic (0-based) when it is shut, and waits until its rows can be tapped.
const openChapter = async (ms, i = 0) => {
  const ch = ms.locator('.topic-row').nth(i);
  await ch.waitFor();
  if (await ch.locator('.ch-head').getAttribute('aria-expanded') !== 'true') await ch.locator('.ch-head').click();
  await ch.locator('.ls-row').first().waitFor();
  return ch;
};
const openAbout = async (ms) => {
  const head = ms.locator('.module-about .ch-head');
  if (await head.getAttribute('aria-expanded') !== 'true') await head.click();
};

group('start screen');
await step('start screen: the next lesson on its painting, one button, the subjects as pictures that open each home', async () => {
  const c5 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p5 = await c5.newPage();
  p5.on('pageerror', onPageError);
  await c5.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, streak: { count: 0, lastDay: null } })); });
  const shot5 = async (n) => {
    const text = await p5.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p5.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  await p5.goto(BASE);
  // ui.subject absent: the app opens on the start screen.
  await p5.locator('.start-tile').nth(3).waitFor({ timeout: 5000 });
  const subjects = await p5.locator('.start-tile').allInnerTexts();
  if (subjects.map((x) => x.trim()).join('|') !== 'Spreken|Engineering|Projecten|Prestaties|Wereldkennis') throw new Error(`subjects: ${subjects}`);
  // A new visitor: today's speaking drill, in the hall; the tour is offered and Ken says hello.
  await p5.locator('.start-next[data-kind="drill"] .start-subject', { hasText: 'Spreken' }).waitFor();
  await p5.locator('.start-art-speak[src="brand/scenes/speak.webp"]').waitFor();
  await p5.locator('.tour-entry').waitFor();
  await onePrimary(p5, 'start');
  await shot5('80-start');
  // With a lesson behind him the subject he worked in last is next: its lesson, module and minutes.
  await p5.evaluate(() => { const a = window.__app; a.setState({ ...a.state, ui: { ...(a.state.ui || {}), andonIntro: true }, courses: { ...a.state.courses, eng: { lessons: {}, sessions: [{ day: a.today(), kind: 'due', correct: 1, total: 1, ts: Date.now() }] } } }); a.go('welcome'); a.go('home'); });
  const card = p5.locator('.start-next[data-subject="eng"]');
  await card.waitFor();
  await card.locator('.start-module', { hasText: /^Module .+, nog \d+ minuten$/ }).waitFor();
  await p5.waitForFunction(() => /\S/.test(document.querySelector('.start-lesson').textContent));
  if ((await card.locator('.start-go').innerText()).trim() !== 'Begin') throw new Error('a lesson not started says Begin');
  await onePrimary(p5, 'start with a next lesson');
  // Nothing scrolls, also not the five subjects sideways, on the owner's size and the narrow ones; the pictures are at least 64 px.
  for (const [w, h] of [[360, 800], [412, 890], [430, 932]]) {
    await p5.setViewportSize({ width: w, height: h });
    const fit = await p5.evaluate(() => ({ wide: document.documentElement.scrollWidth > window.innerWidth, tall: document.documentElement.scrollHeight > window.innerHeight + 1,
      cut: ((n) => n.scrollWidth > n.clientWidth)(document.querySelector('.start-subjects')), small: [...document.querySelectorAll('.start-tile img')].some((i) => i.getBoundingClientRect().width < 64), low: [...document.querySelectorAll('.start-tile, .start-go')].some((b) => b.getBoundingClientRect().height < 44) }));
    if (fit.wide || fit.tall || fit.cut || fit.small || fit.low) throw new Error(`start at ${w}x${h}: ${JSON.stringify(fit)}`);
  }
  await p5.setViewportSize({ width: 390, height: 844 });
  // The button opens the lesson itself; back from it comes home.
  const lessonId = await card.getAttribute('data-lesson');
  await card.locator('.start-go').click();
  await p5.locator('main.screen.lesson').waitFor();
  await p5.waitForFunction((id) => window.__app.state.courses?.eng?.lessons?.[id]?.opened, lessonId); // a lesson counts as opened once its text is there
  await p5.locator('.icon-btn[aria-label="Sluiten"]').first().click();
  await p5.locator(`.start-next[data-lesson="${lessonId}"] .start-go`, { hasText: 'Verder' }).waitFor();
  await p5.locator('.start-tile-eng').click();
  await p5.locator('.course-home.course-eng').waitFor();
  if ((await p5.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.subject)) !== 'eng') throw new Error('subject not stored');
  await p5.getByRole('button', { name: 'Overzicht' }).click();
  await p5.locator('.start-tile-speak').click();
  await p5.locator('.today-card .today-go').waitFor();
  // Four bands in order; the drill groups start closed.
  const bands = await p5.locator('.band-title').allInnerTexts();
  if (bands.map((x) => x.trim().toUpperCase()).join('|') !== 'VANDAAG|OEFENEN|UITDAGEN|ECHT EN TERUGKIJKEN') throw new Error(`bands: ${bands}`);
  if (await p5.locator('details.drill-group[open]').count()) throw new Error('drill groups should start closed');
  await p5.locator('details.practice-fold > summary').click();
  await p5.locator('details.group-basics > summary').click();
  await p5.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups || []).includes('basics'), null, { timeout: 3000 });
  for (const g of ['Basis', 'Structuur', 'Gesprek en luisteren', 'Onder druk']) await p5.locator('.group-name', { hasText: g }).waitFor();
  await p5.locator('.group-basics .drill-minute').waitFor();
  await noPrimary(p5, 'speaking home with a drill group open');
  await shot5('82-more-practice');
  await p5.reload();
  await p5.locator('details.practice-fold[open] details.group-basics[open]').waitFor();
  if (await p5.locator('details.group-pressure[open]').count()) throw new Error('only the opened group stays open');
  // Home in the bottom bar always returns to the overview, which stays the default after a reload.
  await p5.getByRole('button', { name: /Home/ }).click();
  await p5.locator('.start-tile').first().waitFor();
  await p5.reload();
  await p5.locator('.start-tile').first().waitFor();
  await p5.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p5.evaluate(() => window.__app.go('home'));
  await p5.locator('.start-next').waitFor();
  await shot5('81-start-dark');
  // One tap on a speaking drill starts the round directly.
  await p5.evaluate(() => { const a = window.__app; a.setState({ ...a.state, courses: {}, history: [{ ts: Date.now(), drill: 'minute', rating: 3, lang: 'nl', promptId: 'topic:t1', metrics: { words: 50, fillerRate: 2 } }] }); a.go('home'); });
  await p5.locator('.start-next[data-kind="drill"] .start-go').click();
  await p5.locator('.intro-card').waitFor({ timeout: 5000 });
  await c5.close();
});

await step('start screen: a slow lesson title and painting move nothing; a waiting plan follow-up is two taps away', async () => {
  const c = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  const plan = { id: 'p1', lessonId: 'eng.gridbasics.backbone', text: 'Morgen meten', day: '2026-01-01', due: '2026-01-03', asked: 0, outcome: null };
  await c.addInitScript((pl) => {
    if (localStorage.getItem('spraakwater:v1')) return;
    const day = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const due = day(new Date());
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { andonIntro: true }, courses: { eng: {
      lessons: { 'eng.gridbasics.balance': { opened: Date.now() } }, sessions: [], plans: [{ ...pl, day: due, due }] } } }));
  }, plan);
  let release;
  const held = new Promise((r) => { release = r; });
  await p.route(/content\/courses\/eng\/.*gridbasics|brand\/scenes\//, async (route) => { await held; await route.continue(); });
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  await p.locator('.start-next[data-subject="eng"] .start-go').waitFor();
  const where = () => p.evaluate(() => ['.start-hero', '.start-next', '.start-go', '.start-subjects'].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return `${Math.round(r.top)}+${Math.round(r.height)}`; }).join(' '));
  const before = await where();
  const early = await p.locator('.start-lesson').innerText();
  release();
  await p.waitForFunction((x) => document.querySelector('.start-lesson').textContent !== x && document.querySelector('.start-art').complete, early);
  const after = await where();
  if (before !== after) throw new Error(`the start screen jumped: ${before} -> ${after}`);
  // A one-line title sits close under the subject.
  const gap = await p.evaluate(() => { document.querySelector('.start-lesson').textContent = 'Kort'; return document.querySelector('.start-lesson').getBoundingClientRect().top - document.querySelector('.start-subject').getBoundingClientRect().bottom; });
  if (gap > 12) throw new Error(`gap between subject and title: ${gap}px`);
  await p.locator('.start-tile-eng').click();
  await p.locator('.course-eng .plan-row').click();
  await p.locator('main.screen.apply .plan-text', { hasText: 'Morgen meten' }).waitFor();
  await c.close();
});

group('speaking home');
await step('speaking home: one next round on top, quests and practice collapsed, opened state remembered after reload', async () => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const pg = await c.newPage();
  pg.on('pageerror', onPageError);
  await c.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, xp: 40, ui: { subject: 'speak' } })); });
  const snap = async (n) => { await pg.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' }); };
  await pg.goto(BASE);
  await pg.locator('.today-card .today-go').waitFor();
  // The next round is the strip on top, above the module cards and the bands.
  const top = await pg.evaluate(() => [...document.querySelector('.speak-home').children].map((e) => e.className));
  const at = (re) => top.findIndex((c) => re.test(c));
  if (!(at(/today-card/) >= 0 && at(/today-card/) < at(/theme-stage/) && at(/today-card/) < at(/^bands/))) throw new Error(`the next round is not on top: ${top.join(' | ')}`);
  await noPrimary(pg, 'speaking home, folds closed');
  if (await pg.locator('details.speak-fold[open]').count()) throw new Error('quests and practice should start closed');
  // Closed, each fold says what is inside in one line.
  const q = (await pg.locator('details.quest-card > summary').innerText()).replace(/\s+/g, ' ');
  if (!/0\/3 · alle 3 = een streak-bevriezer/.test(q)) throw new Error(`quest summary: ${q}`);
  const pr = (await pg.locator('details.practice-fold > summary').innerText()).replace(/\s+/g, ' ');
  if (!/16 oefeningen/.test(pr)) throw new Error(`practice summary: ${pr}`);
  // Nothing is hidden for good: one tap each.
  if (await pg.locator('.quest-card .quest:visible').count()) throw new Error('quests visible while closed');
  await snap('speak-home');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-dark');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'en' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 drills' }).waitFor();
  if (await pg.locator('details.speak-fold[open]').count()) throw new Error('en: folds should start closed');
  await snap('speak-home-en-dark');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-en');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'nl' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 oefeningen' }).waitFor();
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await pg.locator('.today-card .today-go').waitFor();
  // Both summaries are real 44 px targets.
  for (const sel of ['details.quest-card > summary', 'details.practice-fold > summary']) {
    const hgt = await pg.locator(sel).evaluate((el) => el.getBoundingClientRect().height);
    if (hgt < 44) throw new Error(`${sel} is ${hgt}px tall`);
  }
  // Keyboard: the quests open with Enter on the focused summary.
  await pg.locator('details.quest-card > summary').focus();
  await pg.keyboard.press('Enter');
  await pg.locator('.quest-card .quest').first().waitFor({ state: 'visible' });
  await pg.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).ui.speakOpen || []).includes('quests'), null, { timeout: 3000 });
  await noPrimary(pg, 'speaking home, quests open');
  await pg.reload();
  await pg.locator('details.quest-card[open]').waitFor();
  if (await pg.locator('details.practice-fold[open]').count()) throw new Error('practice should still be closed');
  await pg.locator('details.practice-fold > summary').click();
  await pg.locator('details.group-basics > summary').click();
  await pg.locator('.group-basics .drill-minute').waitFor({ state: 'visible' });
  await pg.reload();
  await pg.locator('details.practice-fold[open]').waitFor();
  const ui = await pg.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.speakOpen);
  if (ui.join() !== 'quests,practice') throw new Error(`speakOpen: ${ui}`);
  await noPrimary(pg, 'speaking home, quests and practice open');
  const wide = await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  if (wide) throw new Error('horizontal scroll with the folds open');
  await snap('speak-home-open');
  await pg.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await pg.locator('.today-card .today-go').waitFor();
  await snap('speak-home-open-dark');
  await pg.evaluate(() => { window.__app.updateSettings({ theme: 'light', lang: 'en' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 drills' }).waitFor();
  await snap('speak-home-open-en');
  await pg.evaluate(() => { window.__app.updateSettings({ lang: 'nl' }); window.__app.go('home'); });
  await pg.locator('details.practice-fold > summary', { hasText: '16 oefeningen' }).waitFor();
  // A drill inside the opened folds starts its round.
  await pg.locator('.group-basics .drill-minute').click();
  await pg.getByRole('button', { name: 'Start' }).waitFor({ timeout: 5000 });
  await c.close();
});

group('course');
await step('one filled button per screen: speaking home, course home, every lesson step, due and situation', async () => {
  await page.goto(BASE);
  // Later steps expect untouched course progress: put it back afterwards.
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.locator('.btn-hero').waitFor();
  await noPrimary(page, 'speaking home'); // cards and the strip: nothing filled (24 Dec)
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').waitFor();
  await noPrimary(page, 'course home');
  await page.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.flow' }));
  await page.locator('.module-screen .module-next').waitFor();
  await noPrimary(page, 'module screen');
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor();
  // The bar: one segment per micro lesson, the first one current, none done yet.
  const oee = await lessonOf(page, 'eng', 'flow', 'eng.flow.oee');
  if (await page.locator('.part-bar li').count() !== oee.parts.length || await page.locator('.part-bar .part-done').count()) throw new Error('the bar does not show the micro lessons');
  // Walk the lesson: each screen with a button has exactly one filled one, a plain choice has none.
  await playLesson(page, 'eng', 'flow', 'eng.flow.oee', { onScreen: (where) => onePrimary(page, `lesson, ${where}`) });
  await onePrimary(page, 'lesson done');
  await page.evaluate(() => window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator(`${SIT} .sit-scene`).waitFor();
  await sitPrimaries('the scene card', 0);
  await sitNext();
  await sitPrimaries('the question card');
  await page.evaluate(() => {
    const st = window.__app.state;
    const y = window.__app.today();
    window.__app.setState({ ...st, courseReviews: { ...st.courseReviews, 'nl|eng.flow.oee#r0': { box: 2, due: y, lesson: 'eng.flow.oee', subject: 'eng' } } });
    window.__app.go('due', { subject: 'eng', questionIds: ['eng.flow.oee#r0'] });
  });
  await page.locator('.screen.due .quiz-card').waitFor();
  await questionPrimary(page, 'due', '.screen.due .quiz-card');
  await answerQ(page, oee.recall[0], { wrong: true, scope: '.screen.due .quiz-card' });
  if (await page.locator('.screen.due .fc-back').count()) throw new Error('a wrong answer turned the card');
  await answerQ(page, oee.recall[0], { scope: '.screen.due .quiz-card' });
  await dueNext(page);
  await page.locator('.due-done.deck-top').waitFor();
  if (await page.locator('.btn-primary:visible').count()) throw new Error('due: a filled button where a swipe does it');
  await page.evaluate((v) => localStorage.setItem('spraakwater:v1', v), saved);
  await page.goto(BASE);
  await page.locator('.btn-hero').waitFor();
});

await step('subject bar switches to Engineering and Projects and back; speaking home unchanged', async () => {
  await page.locator('.subject-bar .subject-tab[aria-pressed="true"]', { hasText: 'Spreken' }).waitFor();
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-eng .theme-grid').waitFor();
  await page.locator('.course-today[data-lesson^="eng.flow.takt"] .today-go').waitFor();
  await shot('60-course-home');
  await clickModuleRow(page, 'Capaciteit en flow');
  await page.locator('.module-screen .topic-row').nth(3).waitFor();
  await shot('60b-module-open');
  await page.locator('.module-screen .lesson-back').click();
  // Back on the card he left from, still turned over.
  await page.locator('.course-eng .theme-row[data-module="eng.flow"]').waitFor();
  await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await page.locator('.course-pm .theme-grid').waitFor();
  await page.reload();
  await page.locator('.course-pm').waitFor();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('Projects home: the themes are cards that turn over to their modules; Planning opens its module screen; the field film entry is there; Engineering has its cards too', async () => {
  await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await page.locator('.course-pm .theme-grid').waitFor();
  const kids = () => page.evaluate(() => [...document.querySelector('.subject-page').children].map((e) => e.classList[0]));
  if ((await kids()).slice(0, 3).join() !== 'subject-head,course-today,theme-stage') throw new Error(`order: ${await kids()}`);
  // one card per theme, each a button of 44 px at 390, no sideways scroll, no field film list
  const cards = await page.locator('.course-pm button.theme-card').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return { w: r.width, h: r.height }; }));
  if (cards.length !== 4 || cards.some((c) => c.w < 43.5 || c.h < 43.5)) throw new Error(`theme cards: ${JSON.stringify(cards)}`);
  if (await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw new Error('sideways scroll');
  if (await page.locator('.course-pm .field-film').count()) throw new Error('the home still lists field films');
  await shot('cards-home-pm');
  // every Projects module of the index lies on one of the backs, and the next one is marked once
  const pmModules = await page.evaluate(async () => (await import('/src/content/courses/index.js')).MODULES.filter((m) => m.subject === 'pm').length);
  let rows = 0; let next = 0;
  for (let i = 0; i < cards.length; i++) {
    await page.locator('.course-pm .theme-card').nth(i).click();
    await page.locator('.course-pm .theme-back').waitFor();
    rows += await page.locator('.course-pm .theme-row').count();
    next += await page.locator('.course-pm .theme-row.is-next').count();
    await page.locator('.course-pm .theme-turn').click();
    await page.locator('.course-pm .theme-grid').waitFor();
  }
  if (rows !== pmModules) throw new Error(`${rows} rows, ${pmModules} modules`);
  if (next !== 1) throw new Error(`the next module is marked ${next} times`);
  // the field film lives inside the field: on the module screen of its modules, under the field name.
  await clickModuleRow(page, 'pm.plan');
  await openAbout(page.locator('.module-screen'));
  await page.locator('.module-screen .module-about .field-film .film-btn').waitFor();
  if (await page.locator('.module-screen .module-about .field-film .film-btn').count() !== 1) throw new Error('not exactly one field film button on the module screen');
  await page.locator('.module-screen .module-about .field-film .film-btn').click();
  await page.locator('.module-about .field-film .film-step[data-mode="video"] video.film-video').waitFor();
  if (await page.locator('.module-about .field-film iframe.film-frame').count()) throw new Error('the field film opened the HTML film, not the video');
  await noPrimary(page, 'module screen with the field film open');
  await page.locator('.module-about .field-film .film-btn').click();
  if (await page.locator('.module-about .field-film .film-step').count()) throw new Error('the field film did not close');
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.course-pm .theme-row[data-module="pm.plan"]').waitFor();
  // dark
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('cards-home-pm-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  // keyboard: Turn back, then Enter on a card turns it and Enter on a row opens the module
  await page.locator('.course-pm .theme-turn').focus();
  await page.keyboard.press('Enter');
  await page.locator('.course-pm .theme-grid').waitFor();
  await page.locator('.course-pm .theme-card').first().focus();
  await page.keyboard.press('Enter');
  await page.locator('.course-pm .theme-row').first().focus();
  await page.keyboard.press('Enter');
  await page.locator('.module-screen').waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-eng .theme-grid').waitFor();
  if (await page.locator('.course-eng .field-film').count()) throw new Error('Engineering home still lists field films');
  if ((await kids()).slice(0, 3).join() !== 'subject-head,course-today,theme-stage') throw new Error(`Engineering order: ${await kids()}`);
  if (await page.locator('.course-eng button.theme-card').count() !== 5) throw new Error('Engineering: not 5 theme cards');
  await clickModuleRow(page, 'eng.machining');
  await page.locator('.module-screen', { hasText: 'Verspanen' }).waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await clickModuleRow(page, 'eng.flow');
  await page.locator('.module-screen', { hasText: 'Capaciteit en flow' }).waitFor();
  await page.locator('.module-screen .lesson-back').click();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

// Review (14 Nov): the field film falls back as the module intro does: no video,
// the HTML film; no video and no HTML film, the field's blurb. The entry used to
// wait for the HTML page and vanished without it, leaving its title alone.
await step('offline (video and page not cached): Projects home field film falls back to the HTML film, then to the blurb', async () => {
  const FIELD_PAGE = /\/films\/pm\.field\.lifecycle\.html/;
  const noVideo = (r) => r.abort();
  const noPage = (r) => r.abort();
  // Takes the page out of the worker's cache; returns what to put back after.
  const dropCached = () => page.evaluate(async () => {
    const gone = [];
    for (const k of await caches.keys()) {
      const c = await caches.open(k);
      for (const req of await c.keys()) if (/pm\.field\.lifecycle\.html/.test(req.url)) { await c.delete(req); gone.push([k, req.url]); }
    }
    return gone;
  });
  let dropped = [];
  // The lifecycle field film entry, by its title (other fields have films too).
  // (the field film is on the module screen now, 12 Dec: Planning is in the lifecycle field)
  const life = () => page.locator('.module-screen .module-about .field-film');
  // Opens the field film and waits for the mode it should fall back to (the
  // step shows "video" first, until the video fails); returns the mode it has.
  const openField = async (want) => {
    await page.locator('.subject-tab', { hasText: 'Projecten' }).click();
    await clickModuleRow(page, 'pm.plan');
    await openAbout(page.locator('.module-screen'));
    await life().locator('.film-btn').waitFor({ timeout: 4000 });
    await life().locator('.film-btn').click();
    await life().locator(`.film-step[data-mode="${want}"]`).waitFor({ timeout: 5000 }).catch(() => {});
    return life().locator('.film-step').getAttribute('data-mode');
  };
  const back = async () => {
    await page.locator('.module-screen .lesson-back').click();
    await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
    await page.locator('.btn-hero').waitFor();
  };
  try {
    await ctx.route(FILM_URL, noVideo);
    if (await openField('frame') !== 'frame') throw new Error('without the video the field film did not play the HTML film');
    await back();
    await ctx.route(FIELD_PAGE, noPage);
    dropped = await dropCached();
    const mode = await openField('text').catch((e) => { throw new Error(`without video and HTML film: ${e.message.split('\n')[0]}`); });
    if (mode !== 'text') throw new Error(`without video and HTML film the mode is ${mode}, not text`);
    await life().locator('.film-stage', { hasText: 'de weg die elk project loopt' }).waitFor({ timeout: 3000 });
    await back();
  } finally {
    await ctx.unroute(FIELD_PAGE, noPage);
    await ctx.unroute(FILM_URL, noVideo);
    await page.evaluate(async (list) => { for (const [k, url] of list) await (await caches.open(k)).add(url); }, dropped);
  }
});

// The lesson as the app runs it: the normalised module, so a lesson split in micro lessons has its
// `parts` and also the flat `teach` and `example`. filmMain: the film replaces the reading of its part.
async function lessonOf(pg, subject, slug, lessonId) {
  return pg.evaluate(async ([sub, sl, id]) => {
    const { filmIsMain } = await import('/src/core/course.js');
    const mod = await window.__app.openModuleTerms(sub, `${sub}.${sl}`);
    const lesson = mod.lessons.find((l) => l.id === id);
    return { ...lesson, filmMain: !!lesson.film && filmIsMain(lesson) };
  }, [subject, slug, lessonId]);
}
// Every question a lesson can ask: of all its parts, or (a lesson that is not split) its one quiz.
async function quizOf(pg, subject, slug, lessonId, guesses = []) {
  return pg.evaluate(async ([sub, sl, id, g]) => {
    const { quizFor, earlierOf } = await import('/src/ui/lesson.js');
    const { glossary, lessonCards } = await import('/src/core/course.js');
    const mod = await window.__app.openModuleTerms(sub, `${sub}.${sl}`);
    const lesson = mod.lessons.find((l) => l.id === id);
    if (lesson.parts && lesson.parts.length) return lessonCards(lesson, { earlier: earlierOf(lesson, mod) });
    return quizFor(window.__app.t, lesson, mod, glossary([{ ...mod, id: `${sub}.${sl}` }]), g);
  }, [subject, slug, lessonId, guesses]);
}
// The questions of micro lesson i, in the order the app asks them.
async function partQuizOf(pg, subject, slug, lessonId, i, guesses = []) {
  return pg.evaluate(async ([sub, sl, id, n, g]) => {
    const { partQuizFor } = await import('/src/ui/lesson.js');
    const mod = await window.__app.openModuleTerms(sub, `${sub}.${sl}`);
    return partQuizFor(mod.lessons.find((l) => l.id === id), n, mod, g);
  }, [subject, slug, lessonId, i, guesses]);
}
// An answer option by its exact text (term options can share a prefix).
function optExact(pg, scope, text) {
  const esc = String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return pg.locator(`${scope} .opt`).filter({ hasText: new RegExp(`^\\s*${esc}\\s*$`) }).first();
}
// Answers question q on screen, right or wrong on purpose, whatever its kind.
async function answerQ(pg, q, { wrong = false, scope = '.quiz-card' } = {}) {
  const card = pg.locator(scope);
  await card.locator('.quiz-q', { hasText: q.q.trim() }).waitFor();
  const kind = q.kind || ('number' in q ? 'num' : 'mc');
  if (kind === 'num') {
    await card.locator('.quiz-num').fill(String(wrong ? q.number + 1000 : q.number).replace('.', ','));
    await card.locator('.btn-primary').click();
    return;
  }
  if (kind === 'mc' || kind === 'best') {
    await optExact(pg, scope, wrong ? q.options.find((o) => o !== q.answer) : q.answer).click();
    return;
  }
  const byText = async (sel, text) => {
    const all = card.locator(sel);
    const texts = (await all.locator('.item, .opt-text').count()) ? await all.locator('.item, .opt-text').allTextContents() : await all.allTextContents();
    const i = texts.findIndex((x) => x.trim() === String(text).trim());
    if (i < 0) throw new Error(`${kind}: no "${text}" among ${JSON.stringify(texts)}`);
    await all.nth(i).click();
  };
  // After "Vorige vraag" the earlier answer is still filled in: take it out first.
  for (const sel of ['.opt-tick.chosen', '.order-slot.filled:not(.locked)', '.match-col:first-child .match-item.paired:not(.locked)']) {
    while (await card.locator(sel).count()) await card.locator(sel).last().click();
  }
  if (kind === 'all') {
    for (const a of wrong ? [q.options.find((o) => !q.answers.includes(o))] : q.answers) await byText('.opt-tick', a);
  } else if (kind === 'match') {
    // wrong: every left item gets the partner of the next one
    for (let i = 0; i < q.pairs.length; i++) {
      await byText('.match-col:first-child .match-item', q.pairs[i][0]);
      await byText('.match-col:last-child .match-item', q.pairs[wrong ? (i + 1) % q.pairs.length : i][1]);
    }
  } else if (kind === 'order') {
    for (const x of wrong ? [...q.items].reverse() : q.items) await byText('.order-item', x);
  } else if (kind === 'gap') {
    const right = q.answers ? q.answers[0] : q.answer;
    if (q.choices) await byText('.gap-chip', wrong ? q.choices.find((c) => c !== right) : right);
    else await card.locator('.gap-input').fill(wrong ? 'xxxx' : String(right));
  } else throw new Error(`unknown question kind ${kind}`);
  await card.locator('.quiz-check').click();
}
// On a question card: a plain choice has no filled button next to its options; every other kind
// (a number, select all, match, order, gap) has exactly one, its Controleer or Verder.
async function questionPrimary(pg, where, scope = '.quiz-card') {
  const plain = await pg.locator(`${scope} .opt`).count() && !(await pg.locator(`${scope} [class*="kind-"]:not(.quiz-kind)`).count());
  if (!plain) await onePrimary(pg, where);
  else if (await pg.locator('.btn-primary:visible').count()) throw new Error(`${where}: filled button next to the options`);
}
// Ophalen: the right answer turns the card; the small arrow goes on.
async function dueNext(pg) {
  await pg.locator('.screen.due .deck-top .fc-back').waitFor();
  await pg.locator('.screen.due .deck-top .reel-next').click();
}
// The guess at the start: the first option, or 1. Returns the guesses as the app keeps them.
async function playPre(pg, lesson, { onScreen = async () => {} } = {}) {
  const guesses = [];
  for (const q of lesson.pre) {
    await pg.locator('.pre-card .quiz-q', { hasText: q.q.trim() }).waitFor();
    if ('number' in q) { await onScreen('guess, number'); await pg.locator('.pre-card .quiz-num').fill('1'); await pg.locator('.lesson > .pre-next').click(); guesses.push('1'); } else {
      if (await pg.locator('.btn-primary:visible').count()) throw new Error('guess: filled button next to the options');
      await pg.locator('.pre-card .opt').first().click();
      guesses.push(q.options[0]);
    }
    await onScreen('guess, answered');
    await pg.locator('.lesson > .pre-next', { hasText: 'Verder' }).click();
  }
  return guesses;
}
// The read screens of micro lesson i, up to its first question. stopAtLast: stay on the last screen.
async function readPart(pg, lesson, i, { onScreen = async () => {}, stopAtLast = false, back = false } = {}) {
  const part = lesson.parts[i];
  if (part.voice) throw new Error('readPart cannot do a voice part');
  const items = part.film && lesson.filmMain ? ['film'] : [...(part.teach || []).map(() => 'teach'), ...(part.example ? ['example'] : [])];
  await pg.locator('.part-bar li[aria-current="step"]').waitFor();
  const at = await pg.locator('.part-bar li').evaluateAll((els) => [els.findIndex((e) => e.getAttribute('aria-current') === 'step'), els.length]);
  if (at[0] !== i || at[1] !== lesson.parts.length) throw new Error(`the bar shows part ${at[0] + 1} of ${at[1]}, expected ${i + 1} of ${lesson.parts.length}`);
  for (let k = 0; k < items.length; k++) {
    const last = k === items.length - 1;
    const shown = async (n) => {
      await pg.locator({ teach: '.teach-card', film: '.film-card', example: '.example-card' }[items[n]]).waitFor();
      if (items[n] === 'teach' && await pg.locator('.teach-card .dots i.on').count() !== n + 1) throw new Error(`read screen ${n + 1} of part ${part.id} is not on`);
    };
    await shown(k);
    // One screen back and forth again, within the micro lesson.
    if (back && k > 0) {
      await pg.locator('.lesson > .lesson-back').click();
      await shown(k - 1);
      await pg.locator('.lesson > .btn-primary').click();
      await shown(k);
    }
    await onScreen(`part ${i + 1}, ${items[k]}`);
    if (stopAtLast && last) return;
    if (items[k] === 'film') await pg.locator('.lesson > .film-next').click();
    else if (items[k] === 'example' && part.example.kind === 'faded') {
      await pg.locator('.reveal-btn').click();
      await onScreen(`part ${i + 1}, example shown`);
      await pg.locator('.example-card .btn-primary').click();
    } else await pg.locator('.lesson > .btn-primary', { hasText: 'Verder' }).click();
  }
  await pg.locator('.quiz-card').waitFor();
}
// From the start of micro lesson `from` to the end of the lesson. miss: the first question wrong.
async function playParts(pg, subject, slug, lesson, from, guesses, { miss = false, onScreen, reviewShot = null, back = false } = {}) {
  const look = onScreen || (async () => {});
  for (let i = from; i < lesson.parts.length; i++) {
    const last = i === lesson.parts.length - 1;
    const missHere = miss && i === from;
    await readPart(pg, lesson, i, { onScreen, back });
    const qs = await partQuizOf(pg, subject, slug, lesson.id, i, guesses);
    // From the first question back to the reading, and on again.
    if (back && i === from) {
      await pg.locator('.quiz-card .lesson-back').click();
      await pg.locator('.teach-card, .example-card, .film-card').waitFor();
      await pg.locator('.lesson > .btn-primary').click();
      await pg.locator('.quiz-card').waitFor();
    }
    for (let k = 0; k < qs.length; k++) {
      await pg.locator('.quiz-card .quiz-progress', { hasText: `${k + 1}/${qs.length}` }).waitFor({ timeout: 5000 });
      if (onScreen) await questionPrimary(pg, `part ${i + 1}, question ${k + 1}`);
      if ('guess' in qs[k]) await pg.locator('.quiz-card .quiz-guess', { hasText: 'Terug naar' }).waitFor();
      if (k === 0 && qs.length > 1 && !missHere) {
        // An accidental wrong tap, taken back with 'Vorige vraag': it never counts as a miss.
        await answerQ(pg, qs[0], { wrong: true });
        await pg.locator('.quiz-card .quiz-back').click();
        const prog = (await pg.locator('.quiz-card .quiz-progress').innerText()).trim();
        if (!prog.startsWith('1/')) throw new Error(`back did not return to question 1: ${prog}`);
        if (await pg.locator('.quiz-card .btn-primary, .quiz-card .opt').count() < 1) throw new Error('no answer controls after back');
      }
      await answerQ(pg, qs[k], { wrong: missHere && k === 0 });
    }
    await pg.locator('.quiz-review').waitFor();
    await look(`part ${i + 1}, review`);
    if (await pg.locator('.review-row').count() !== qs.length) throw new Error(`part ${part(lesson, i)}: the review does not show every question`);
    if (await pg.locator('.review-row.miss').count() !== (missHere ? 1 : 0)) throw new Error(`part ${part(lesson, i)}: expected ${missHere ? 'one miss' : 'no miss'} in the review`);
    // The guess back in the review: guess at the start, answer now, right answer.
    if (last && guesses.length && (await pg.locator('.quiz-review .guess-row-back .guess-step').count()) !== 3) throw new Error('no guess → now → right answer in the review');
    if (reviewShot && (last || missHere)) await pg.screenshot({ path: `${out}/${reviewShot}${last ? '' : '-miss'}.png`, fullPage: true, animations: 'disabled' });
    if (missHere) {
      await pg.locator('.quiz-review .btn-primary').click();
      await answerQ(pg, qs[0]);
      await pg.locator('.quiz-review .review-row.ok').waitFor();
    }
    await pg.locator('.quiz-review .btn-primary').click();
    if (last) break;
    await pg.locator('.part-finish .part-count', { hasText: `${i + 1}/${lesson.parts.length}` }).waitFor();
    await look(`part ${i + 1}, finished`);
    await pg.locator('.part-finish .part-next-btn').click();
  }
  await pg.locator('.lesson-done').waitFor();
  if (guesses.length && !(await pg.locator('.guess-review .review-row').count())) throw new Error('no feedback on the guesses');
}
const part = (lesson, i) => `${i + 1} (${lesson.parts[i].id})`;

// Plays a lesson that is split in micro lessons from the guess to the end; it must be on screen.
async function playLesson(pg, subject, slug, lessonId, { missFirst = true, reviewShot = null, onScreen } = {}) {
  const lesson = await lessonOf(pg, subject, slug, lessonId);
  if (!lesson.parts) throw new Error(`${lessonId} is not split in micro lessons`);
  lesson.quiz = await quizOf(pg, subject, slug, lessonId);
  const guesses = await playPre(pg, lesson, { onScreen });
  // A term in the text explains itself on a tap, and closes again.
  if (lessonId === 'eng.flow.takt') {
    const term = pg.locator('.teach-card .term').first();
    await term.click();
    await pg.locator('.teach-card .term-def:not([hidden])', { hasText: 'Takttijd' }).waitFor();
    if (await term.getAttribute('aria-expanded') !== 'true') throw new Error('term not marked open');
    // In Dutch the English word is shown next to the term, and in its definition.
    if (!(await pg.locator('.teach-card .term-en[lang="en"]').count())) throw new Error('no English word next to the Dutch term');
    if (!(await pg.locator('.teach-card .term-def .term-en', { hasText: 'EN:' }).count())) throw new Error('no English word in the definition');
    await pg.screenshot({ path: `${out}/105-term-open.png` });
    await term.click();
    if (await pg.locator('.teach-card .term-def:not([hidden])').count()) throw new Error('term definition did not close');
  }
  await playParts(pg, subject, slug, lesson, 0, guesses, { miss: missFirst, onScreen, reviewShot, back: true });
  return lesson;
}
// Opens a split lesson at micro lesson k: the ones before it are marked done, as after a real visit.
async function openAtPart(pg, subject, slug, lessonId, k) {
  const lesson = await lessonOf(pg, subject, slug, lessonId);
  await pg.evaluate(([sub, sl, id, ids]) => {
    const a = window.__app;
    const all = a.state.courses || {};
    const mine = all[sub] || { lessons: {}, sessions: [] };
    const now = Date.now();
    const rec = { opened: now, parts: Object.fromEntries(ids.map((x) => [x, { ts: now, ok: true }])) };
    a.setState({ ...a.state, courses: { ...all, [sub]: { ...mine, lessons: { ...mine.lessons, [id]: rec } } } });
    a.go('lesson', { subject: sub, moduleId: `${sub}.${sl}`, lessonId: id });
  }, [subject, slug, lessonId, lesson.parts.slice(0, k).map((x) => x.id)]);
  await pg.locator('.opener-card, .part-bar').first().waitFor();
  if (await pg.locator('.opener-card').count()) await pg.locator('.opener-card .reel-next').click();
  await pg.locator('.part-bar').waitFor();
  return lesson;
}
// The view at the end of a lesson keeps the plan, the situation and the explain-back behind "Meer".
const openMore = async (pg) => {
  if (await pg.locator('.lesson-done details.more[open]').count()) return;
  await pg.locator('.lesson-done details.more > summary', { hasText: 'Meer' }).click();
};
// The look back: a sheet on the module screen, once, when a level test opened. It has its own filled
// button (the test) and "Later"; the checks on the module screen itself start after it.
const lookBackLater = async (pg) => {
  const sheet = pg.locator('.module-screen .look-back');
  await sheet.waitFor();
  if (await sheet.locator('.btn-primary').count() !== 1) throw new Error('the look back sheet has not exactly one filled button');
  await sheet.locator('.look-back-later', { hasText: 'Later' }).click();
  await sheet.waitFor({ state: 'detached' });
};

await step('where you left off: a lesson left before the end comes back on top of the course (v16)', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').waitFor();
  // A fresh course starts with takt, in Capaciteit en flow. The lesson left open is in another module: inside the
  // suggested module the next lesson would be it anyway.
  await page.locator('.course-today[data-lesson^="eng.flow.takt"]').waitFor();
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.machining', lessonId: 'eng.machining.processes' }));
  await page.locator('.pre-card').waitFor();
  await page.locator('.round-top .icon-btn').first().click();
  await page.locator('.course-today[data-lesson="eng.machining.processes"] .strip-kicker', { hasText: 'Verspanen' }).waitFor();
  await page.evaluate((s) => localStorage.setItem('spraakwater:v1', s), saved);
  await page.reload();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('a full lesson: guess, read, example, quiz with one miss, review, pass', async () => {
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.course-today .today-go').click();
  await page.locator('.pre-card').waitFor();
  await shot('61a-lesson-pre');
  const xp0 = await page.evaluate(() => window.__app.state.xp || 0);
  const lesson = await playLesson(page, 'eng', 'flow', 'eng.flow.takt', { reviewShot: '61r-quiz-review' });
  // The whole lesson is 20 XP: 3 per micro lesson, and 5 on the last one for finishing all.
  if (!(await page.locator('.lesson-done .xp-line').textContent()).includes('+5 bonus')) throw new Error('no bonus on the last micro lesson');
  const won = (await page.evaluate(() => window.__app.state.xp)) - xp0;
  if (won !== 20) throw new Error(`the lesson gave ${won} XP, not 20`);
  await shot('61-lesson-done');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.courses.eng.lessons['eng.flow.takt'].passed) throw new Error('lesson not passed');
  // r0 was missed; r2 was tapped wrong and taken back, which is not a miss.
  if (st.courseReviews['nl|eng.flow.takt#r0'].box !== 1 || st.courseReviews['nl|eng.flow.takt#r1'].box !== 2 || st.courseReviews['nl|eng.flow.takt#r2'].box !== 2) throw new Error('queue boxes wrong');
  // Every recall question of the lesson comes back later, and nothing else does.
  const scheduled = Object.keys(st.courseReviews).sort().join();
  if (scheduled !== lesson.recall.map((_, i) => `nl|eng.flow.takt#r${i}`).sort().join()) throw new Error(`scheduled: ${scheduled}`);
  await page.locator('.lesson-done .btn', { hasText: 'Terug naar de cursus' }).click();
  await page.locator('.course-today[data-lesson^="eng.flow.bottleneck"] .today-go').waitFor();
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.btn-hero').waitFor();
});

await step('due session: 4 due questions, answered, XP and boxes move', async () => {
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const y = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.courseReviews = Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|eng.flow.takt#r${i}`, { box: 2, due: y, lesson: 'eng.flow.takt', subject: 'eng' }]));
    st.ui = { ...(st.ui || {}), subject: 'eng' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.due-card', { hasText: '4' }).click();
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons[0]);
  for (let i = 0; i < 4; i++) {
    const text = await page.locator('.quiz-card .quiz-q').textContent();
    const q = lesson.recall.find((x) => x.q === text);
    if ('number' in q) { await page.locator('.quiz-card .quiz-num').fill(String(q.number)); await page.locator('.quiz-card .btn-primary').click(); }
    else await page.locator('.quiz-card .opt', { hasText: q.answer }).first().click();
    await dueNext(page);
  }
  await page.locator('.due-done.deck-top').waitFor();
  await shot('62-due-done');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (![0, 1, 2, 3].every((i) => st.courseReviews[`nl|eng.flow.takt#r${i}`].box === 3)) throw new Error('boxes did not move to 3');
});

await step('situation without a key: answer, self-rate 2 of 3, 10 XP once; glossary search; course progress', async () => {
  await page.evaluate(() => window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt' }));
  await page.locator(`${SIT} .sit-scene`).waitFor();
  await shot('63-situation-scene');
  await page.keyboard.press('ArrowRight');
  await sitPause();
  await shot('63-situation-question');
  await sitFill('.sit-answer', 'Welke takt rekenen we, en hoeveel netto beschikbare tijd zit er per dienst in?');
  await sitSend();
  // Without a choice a swipe or a key stays here and stores nothing.
  await page.locator(`${SIT} .rubric-none`).waitFor();
  await sitPause();
  await page.keyboard.press('ArrowRight');
  await sitPause();
  if (!(await page.locator(`${SIT} .rubric-none`).count())) throw new Error('went on without a choice');
  if (await page.evaluate(() => !!((window.__app.state.courses.eng.lessons['eng.flow.takt'] || {}).situation))) throw new Error('stored without a choice');
  await sitTick(0, 2);
  await shot('63-situation-selfcheck');
  await sitNext();
  await page.locator(`${SIT}.sit-result`, { hasText: '2 van 3' }).waitFor();
  if (!(await page.locator('.sit-result').textContent()).includes('+10 XP')) throw new Error('no situation XP');
  await shot('63-situation');
  // A tap turns the model answer to what he said himself, and back.
  await page.locator(`${SIT} .said`).click();
  await page.locator(`${SIT} .sit-mine`).waitFor();
  await sitPause();
  await shot('63-situation-mine');
  await page.locator(`${SIT} .sit-flip`).click();
  await page.locator(`${SIT} .said`).waitFor();
  await sitPause();
  // Back shows the question card as it was left, with the ticks fixed; on to the end card.
  await page.locator(`${SIT} .reel-prev`).click();
  await sitPause();
  if (await page.locator(`${SIT} .sit-rubric .btn:not([disabled])`).count()) throw new Error('the ticks can still be changed after they were stored');
  await sitNext();
  await sitNext();
  await page.locator(`${SIT}.sit-end`).waitFor();
  await sitPrimaries('the end card', 0);
  await shot('63-situation-end');
  await page.evaluate(() => window.__app.go('glossary', { subject: 'eng' }));
  await page.locator('.glossary .term').first().waitFor();
  await page.locator('.glossary input[type=search]').fill('takt');
  await page.locator('.glossary .term', { hasText: /takt/i }).first().waitFor();
  await shot('65-glossary');
  await page.evaluate(() => window.__app.go('progress'));
  await page.locator('.course-progress .strip i.on').first().waitFor();
  await shot('64-progress-course');
  await page.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await page.locator('.screen.progress .stats').waitFor();
  await page.evaluate(() => window.__app.go('home'));
  await page.locator('.btn-hero').waitFor();
});

// Puts back a saved blob through the app too: the page writes its own state on the way out.
const restoreState = async (saved) => {
  await page.evaluate((v) => { window.__app.setState(JSON.parse(v)); localStorage.setItem('spraakwater:v1', v); }, saved);
  await page.goto(BASE);
  await page.locator('.btn-hero').waitFor();
};

group('situation');
await step('pushback without a key: two objections from the lesson, self-rate 2, the model reply; 0 XP', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => window.__app.updateSettings({ apiKey: '' }));
  const lesson = await page.evaluate(async () => (await import('/src/content/courses/pm/intake.nl.js')).default.lessons.find((l) => l.id === 'pm.intake.ask'));
  // Opened as if from the module screen (v17 Task 6b): "Klaar" at the end returns there.
  await page.evaluate(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask', from: 'module' }));
  await page.locator(`${SIT} .sit-scene`).waitFor();
  await sitNext();
  await sitFill('.sit-answer', 'Waar gaan die 42 punten nu naartoe, en welke perslijn raakt jullie leveringen het meest?');
  await sitSend();
  await sitTick(1);
  await sitNext();
  await sitPrimaries('the model card', 0);
  const xp0 = await page.evaluate(() => window.__app.state.xp);
  await page.locator(`${SIT} .pb-open`).click();
  await page.locator(`${SIT} .pb-they`, { hasText: lesson.situation.pushback.lines[0] }).waitFor();
  await sitPause();
  await sitPrimaries('pushback turn 1');
  await shot('96-pushback-turn');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('96-pushback-turn-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  // An empty reply is not sent.
  await sitSend();
  if (!(await page.locator(`${SIT} .pb-answer`).count())) throw new Error('an empty reply was sent');
  await sitFill('.pb-answer', 'Klopt, jij kent de persen beter. Laat me deze week de verliesverdeling zien.');
  await sitSend();
  await page.locator(`${SIT} .fc-back`).waitFor();
  await sitPause();
  await sitNext();
  await page.locator(`${SIT} .pb-they`, { hasText: lesson.situation.pushback.lines[1] }).waitFor();
  await sitPrimaries('pushback turn 2');
  await sitFill('.pb-answer', 'Eén week kijken, maandag zet ik het team op het grootste verlies.');
  await sitSend();
  await page.locator(`${SIT} .sit-rubric .btn`, { hasText: lesson.situation.pushback.rubric[0] }).waitFor();
  await sitPrimaries('pushback self-rating', 0);
  await sitTick(0, 2);
  await shot('97-pushback-grade');
  await sitNext();
  await page.locator(`${SIT}.pb-result`, { hasText: '2 van 3' }).waitFor();
  await page.locator('.pb-result .said', { hasText: lesson.situation.pushback.model.slice(0, 40) }).waitFor();
  await sitPrimaries('pushback result', 0);
  await shot('97b-pushback-model');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const pb = st.courses.pm.lessons['pm.intake.ask'].pushback;
  if (!pb || pb.pts !== 2 || typeof pb.ts !== 'number') throw new Error(`pushback not saved: ${JSON.stringify(pb)}`);
  if (st.xp !== xp0) throw new Error('pushback gave XP');
  if (st.courses.pm.sessions.some((x) => x.kind !== 'situation')) throw new Error('pushback logged a session');
  await page.locator(`${SIT} .sit-exit`).click();
  await page.locator('.module-screen .module-screen-title', { hasText: 'Intake' }).waitFor();
  await restoreState(saved);
});

await step('pushback with a stubbed coach: the coach plays the other person, its text shows as text, then grades', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => { window.__fakeGrade = true; window.__pbReqs = []; window.__app.updateSettings({ apiKey: 'sk-test' }); });
  await page.evaluate(() => window.__app.go('situation', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }));
  await page.locator(`${SIT} .sit-scene`).waitFor();
  await sitNext();
  await sitFill('.sit-answer', 'Waar zit het verlies per perslijn?');
  await sitSend();
  await page.locator(`${SIT} .sit-rubric .btn[disabled]`).first().waitFor(); // the coach ticked them
  await sitPause();
  await sitNext();
  await page.locator(`${SIT} .pb-open`).click();
  const they = page.locator(`${SIT} .pb-they`, { hasText: 'wie' });
  await they.waitFor();
  if (await page.locator('.pb-they b').count()) throw new Error('coach reply rendered as html');
  if (!(await they.textContent()).includes('<b>wie</b>')) throw new Error('coach reply not shown as text');
  await sitPause();
  await sitPrimaries('pushback turn with coach');
  await sitFill('.pb-answer', 'Dat betalen we uit de besparing op stilstand.');
  await sitSend();
  await page.locator(`${SIT} .fc-back`).waitFor();
  await sitPause();
  await sitNext();
  await page.locator(`${SIT} .pb-they`, { hasText: 'wie' }).waitFor();
  await sitFill('.pb-answer', 'Twee weken proef op één lijn, dan beslis jij.');
  await sitSend();
  await page.locator(`${SIT} .sit-rubric .btn[disabled]`).first().waitFor();
  await sitPause();
  await sitNext();
  await page.locator(`${SIT}.pb-result`, { hasText: '2 van 3' }).waitFor();
  await page.locator('.pb-result .note', { hasText: 'concrete volgende stap' }).waitFor();
  await sitPrimaries('pushback coach result', 0);
  const reqs = await page.evaluate(() => window.__pbReqs.map((r) => JSON.stringify(r)));
  if (reqs.length !== 2) throw new Error(`expected 2 pushback requests, got ${reqs.length}`);
  if (!reqs[1].includes('Waar zit het verlies per perslijn?') || !reqs[1].includes('Dat betalen we uit de besparing')) throw new Error('request lacks his answers');
  if (/work context/i.test(reqs[0])) throw new Error('empty context was sent');
  await page.evaluate(() => { window.__fakeGrade = false; });
  await restoreState(saved);
});

await step('coach context: saved in Settings, a fresh scene from a stubbed coach shows as text; a malformed one keeps the lesson scene', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => { window.__app.updateSettings({ apiKey: 'sk-test' }); window.__app.go('settings'); });
  const ctx = page.locator('.ctx-input');
  await ctx.fill('Ik plan MS-werk bij een netbeheerder en help maakbedrijven met hun OEE.');
  await ctx.blur();
  await page.waitForFunction(() => (window.__app.state.settings.context || '').startsWith('Ik plan MS-werk'));
  await ctx.scrollIntoViewIfNeeded();
  await shot('98-settings-context');
  const oee = await lessonOf(page, 'eng', 'flow', 'eng.flow.oee');
  await page.evaluate(() => { window.__sceneMode = 'good'; window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }); });
  await page.locator('.scene-new').waitFor();
  await sitPrimaries('the scene card with a fresh-scene button', 0);
  await page.locator('.scene-new').click();
  const scene = page.locator('.sit-scene', { hasText: 'Enexis-depot' });
  await scene.waitFor();
  if (await page.locator('.sit-scene i').count()) throw new Error('fresh scene rendered as html');
  if (!(await scene.textContent()).includes('<i>OEE</i>')) throw new Error('fresh scene not shown as text');
  await sitPrimaries('fresh scene', 0);
  const req = await page.evaluate(() => JSON.stringify(window.__sceneReq));
  if (!req.includes('Ik plan MS-werk')) throw new Error('scene request lacks his context');
  if (oee.teach.some((b) => req.includes(b.slice(0, 40)))) throw new Error('scene request carries teach text');
  await shot('99-fresh-scene');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await shot('99-fresh-scene-dark');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'auto' }));
  await sitNext();
  await sitFill('.sit-answer', 'Waar gaan de 39 punten heen, per verliessoort?');
  await sitSend();
  await page.locator(`${SIT} .sit-rubric .btn`).first().waitFor();
  await sitPause();
  await page.locator(`${SIT} .sit-rubric .btn`, { hasText: 'Vraagt naar de verliesverdeling' }).click();
  await sitNext();
  await page.locator(`${SIT}.sit-result`, { hasText: '1 van 3' }).waitFor();
  if (await page.locator('.pb-open').count()) throw new Error('pushback offered on a generated scene');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (st.courses.eng.lessons['eng.flow.oee'].situation.pts !== 1) throw new Error('fresh scene points not saved under the lesson');
  await page.evaluate(() => { window.__sceneMode = 'bad'; window.__app.go('situation', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }); });
  await page.locator('.scene-new').click();
  await page.locator('.scene-note').waitFor();
  if ((await page.locator('.sit-scene').textContent()).replace(/\s+/g, '') !== oee.situation.scene.replace(/\s+/g, '')) throw new Error('malformed scene did not keep the lesson scene');
  await sitPrimaries('scene note', 0);
  await restoreState(saved);
});

await step('explain it back: one filled button on the last reading step with a key; without a key, a self-check of the terms on the done card', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => window.__app.updateSettings({ apiKey: 'sk-test', context: 'Ik plan MS-werk' }));
  // A lesson whose last micro lesson ends in reading (see the known bug in the next step).
  const strategies = await openAtPart(page, 'eng', 'process', 'eng.process.strategies', 3);
  await readPart(page, strategies, 3, { stopAtLast: true });
  await page.locator('.explain .btn-ghost', { hasText: 'Leg dit uit voor mijn situatie' }).click();
  await page.locator('.explain-ask input').waitFor();
  if ((await page.locator('.explain-ask input').inputValue()) !== 'Ik plan MS-werk') throw new Error('explain box not prefilled from his context');
  await onePrimary(page, 'last teach card with the explain box open');
  await page.evaluate(() => window.__app.updateSettings({ apiKey: '' }));
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor();
  const lesson = await playLesson(page, 'eng', 'flow', 'eng.flow.oee', { missFirst: false });
  await openMore(page);
  const xp0 = await page.evaluate(() => window.__app.state.xp);
  if (await page.locator('details.explain-back[open]').count()) throw new Error('explain-back open by default');
  await page.locator('details.explain-back > summary').click();
  await page.locator('.eb-text').fill('OEE is beschikbaarheid maal prestatie maal kwaliteit; zo zie je waar de tijd van een lijn heen gaat.');
  await page.locator('.explain-back .rubric-line input').nth(0).check();
  await page.locator('.explain-back .rubric-line input').nth(1).check();
  await page.locator('.eb-count', { hasText: `2 van ${lesson.terms.length}` }).waitFor();
  await onePrimary(page, 'lesson done with explain-back open');
  await page.locator('details.explain-back').scrollIntoViewIfNeeded();
  await shot('100-explain-back');
  if ((await page.evaluate(() => window.__app.state.xp)) !== xp0) throw new Error('explain-back gave XP');
  await restoreState(saved);
});

await step('a lesson with a figure shows it under the last reading block', async () => {
  const safety = await openAtPart(page, 'eng', 'lines', 'eng.lines.safety', 3);
  await readPart(page, safety, 3, { stopAtLast: true });
  const frame = page.locator('.figure-wrap iframe.figure-frame');
  await frame.waitFor();
  // srcdoc with the parameters in the frame name: offline-safe, like the films
  if (await frame.getAttribute('src')) throw new Error('figure frame has a src: offline it would be empty');
  // with the level of the lesson: this one is Werkkennis (2)
  if (!/^\?theme=.*[?&]level=2(&|$)/.test(await frame.getAttribute('name'))) throw new Error(`figure frame name ${await frame.getAttribute('name')}`);
  if (!(await frame.evaluate((f) => f.srcdoc.includes('id="vp-phone"')))) throw new Error('figure srcdoc');
  await page.frameLocator('.figure-frame').locator('svg').first().waitFor({ timeout: 10000 });
  await page.waitForTimeout(800);
  await shot('67-figure');
  // Most lessons end in an example or a film: there the figure stands under that.
  for (const [slug, id] of [['flow', 'eng.flow.bottleneck'], ['machining', 'eng.machining.cutting']]) {
    const lesson = await openAtPart(page, 'eng', slug, id, 4);
    await readPart(page, lesson, 4, { stopAtLast: true });
    await page.locator('.figure-wrap:not(.film-box) .figure-frame').waitFor();
    if (await page.locator('.figure-wrap:not(.film-box) .figure-frame').count() !== 1) throw new Error(`${id}: more than one figure`);
  }
  await page.evaluate(() => window.__app.go('home'));
});

// The lessons of pm.perform are not split in micro lessons: four steps, one quiz at the end.
group('lesson in one piece');
await step('a lesson that is not split: guess, read, example, one quiz with a miss, pass; back to the guess and a jump to a done step', async () => {
  const id = 'pm.perform.kpis';
  await page.evaluate((x) => window.__app.go('lesson', { subject: 'pm', moduleId: 'pm.perform', lessonId: x }), id);
  await page.locator('.opener-card, .pre-card').first().waitFor();
  if (await page.locator('.opener-card').count()) await page.locator('.opener-card .reel-next').click();
  const lesson = await lessonOf(page, 'pm', 'perform', id);
  if (lesson.parts) throw new Error(`${id} is split now: take another lesson, or drop this step when none is left`);
  const now = async (name) => page.locator('.steps [aria-current="step"]', { hasText: name }).waitFor();
  const verder = () => page.locator('.lesson > .btn-primary', { hasText: 'Verder' }).click();
  await now('Raden');
  const guesses = await playPre(page, lesson);
  // Always a way back: the guess is shown as it was, not asked again.
  await page.locator('.teach-card').waitFor();
  await page.locator('.lesson > .lesson-back').click();
  await page.locator('.pre-card').waitFor();
  if (await page.locator('.pre-card .opt').count()) throw new Error('going back asked the guess again');
  await page.locator('.lesson > .pre-next', { hasText: 'Verder' }).click();
  await now('Lezen');
  for (let i = 0; i < lesson.teach.length; i++) {
    await onePrimary(page, `read screen ${i + 1}`);
    if (await page.locator('.teach-card .dots i.on').count() !== i + 1) throw new Error(`read screen ${i + 1} is not on`);
    await verder();
  }
  await now('Voorbeeld');
  if (lesson.example.kind === 'faded') { await page.locator('.reveal-btn').click(); await page.locator('.example-card .btn-primary').click(); } else await verder();
  await now('Check');
  // A done step is a button back to it.
  await page.locator('.steps .step-jump', { hasText: 'Lezen' }).click();
  await page.locator('.teach-card').waitFor();
  for (let i = 0; i < lesson.teach.length; i++) await verder();
  if (lesson.example.kind === 'faded') { await page.locator('.reveal-btn').click(); await page.locator('.example-card .btn-primary').click(); } else await verder();
  const quiz = await quizOf(page, 'pm', 'perform', id, guesses);
  for (let k = 0; k < quiz.length; k++) {
    await page.locator('.quiz-card .quiz-progress', { hasText: `${k + 1}/${quiz.length}` }).waitFor();
    if (k === 1) {
      // An accidental wrong tap, taken back.
      await answerQ(page, quiz[1], { wrong: true });
      await page.locator('.quiz-card .quiz-back').click();
    }
    await answerQ(page, quiz[k], { wrong: k === 0 });
  }
  await page.locator('.quiz-review').waitFor();
  if (await page.locator('.review-row.miss').count() !== 1) throw new Error('expected one miss in the review');
  if (await page.locator('.quiz-review .guess-row-back .guess-step').count() !== 3) throw new Error('no guess → now → right answer in the review');
  await page.locator('.quiz-review .btn-primary').click();
  await answerQ(page, quiz[0]);
  await page.locator('.quiz-review .btn-primary').click();
  await page.locator('.lesson-done').waitFor();
  await onePrimary(page, 'lesson done');
  if (!(await page.locator('.guess-review .review-row').count())) throw new Error('no feedback on the guesses');
  if (!(await page.evaluate((x) => window.__app.state.courses.pm.lessons[x].passed, id))) throw new Error('lesson not passed');
});

// v14b: in a lesson with a film the Film step replaces the reading. The video
// comes from the public film bucket; the network is stubbed here: a tiny
// real MP4 for "uploaded", an aborted request for "not there". Its own context
// without the service worker, so the stubs see every request.
group('films in a lesson');
await step('films: the film is the watch step of its own micro lesson, plays the video with captions, Lees mee opens, falls back to the HTML film', async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await cf.addInitScript(FAKE_SPEECH);
  let filmMode = 'ok';
  const asked = [];
  await cf.route(FILM_URL, (r) => { asked.push(r.request().url()); return filmMode === 'ok' ? fulfillStub(r) : r.abort('failed'); });
  const p = await cf.newPage();
  const bad = [];
  p.on('pageerror', onPageError);
  // the stubs fail on purpose: the aborted video (ERR_FAILED) and the missing film page (404)
  p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource: (net::ERR_FAILED|the server responded with a status of 404)/.test(m.text())) bad.push(m.text()); });
  const shotF = async (n) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  await p.goto(BASE);
  // the opener of this level is already seen (the opener has its own step)
  await p.evaluate(() => localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'eng' }, courses: { eng: { lessons: {}, sessions: [], seenLevels: ['eng.machining/turning#2'] } } })));
  await p.reload();
  // The film sits in the last of the five micro lessons; the four before it are done.
  const LAST = 4;
  const open = () => openAtPart(p, 'eng', 'machining', 'eng.machining.cutting', LAST);
  const barOf = () => p.locator('.part-bar').getAttribute('aria-label');
  const lesson = await open();
  if (!lesson.parts[LAST].film || lesson.parts.length !== LAST + 1) throw new Error('eng.machining.cutting no longer ends in its film');
  if ((await barOf()) !== `Microles 5 van 5: ${lesson.parts[LAST].title}`) throw new Error(`bar: ${await barOf()}`);
  if (await p.locator('.part-bar .part-done').count() !== LAST) throw new Error('the bar does not show the four micro lessons done');
  if (await p.locator('.teach-card').count()) throw new Error('the reading is shown in a film lesson');
  // the video, with a captions track in the app language and a poster
  const video = p.locator('.film-card video.film-video');
  await video.waitFor({ timeout: 5000 });
  const v = await video.evaluate((el) => ({ controls: el.controls, inline: el.hasAttribute('playsinline'), poster: el.getAttribute('poster'), src: el.src, track: el.querySelector('track') && { kind: el.querySelector('track').kind, lang: el.querySelector('track').srclang, src: el.querySelector('track').getAttribute('src') } }));
  if (!v.controls || !v.inline) throw new Error(`video attributes: ${JSON.stringify(v)}`);
  if (!v.src.startsWith(`${FILM_BASE}/`) || !/\/eng\.machining\.cutting\/nl\.mp4\?v=\d+$/.test(v.src)) throw new Error(`video src ${v.src}`);
  if (!v.track || v.track.kind !== 'captions' || v.track.lang !== 'nl' || v.track.src !== 'src/content/courses/films/eng.machining.cutting.nl.vtt') throw new Error(`track ${JSON.stringify(v.track)}`);
  if (v.poster !== 'src/content/courses/films/eng.machining.cutting.jpg') throw new Error(`poster ${v.poster}`);
  await p.waitForFunction(() => document.querySelector('.film-video').readyState >= 1, null, { timeout: 8000 });
  if (await p.locator('.film-card .film-frame').count()) throw new Error('fallback frame while the video plays');
  // one primary; Lees mee is closed, opens, and holds the spoken script with terms
  if ((await p.locator('.lesson .btn-primary').count()) !== 1) throw new Error('not exactly one primary on the Film step');
  const read = p.locator('.film-card details.read-along');
  await read.locator('summary').waitFor({ timeout: 5000 });
  if ((await read.locator('summary').innerText()).trim() !== 'Lees mee') throw new Error('no Lees mee');
  if (await read.evaluate((d) => d.open)) throw new Error('Lees mee open by default');
  await read.locator('summary').click();
  await read.locator('.read-scene').first().waitFor();
  const script = await read.innerText();
  if (!/wisselplaat \(carbide insert\)/.test(script) || (await read.locator('.read-scene').count()) !== 5) throw new Error(`read along: ${script.slice(0, 200)}`);
  await p.waitForTimeout(400);
  await shotF('118-lesson-film-step');
  // forward to the check (no Voorbeeld after a film, v16) and back to the film
  await p.locator('.lesson > .film-next').click();
  await p.locator('.quiz-card').waitFor();
  if (await p.locator('.example-card').count()) throw new Error('a film lesson still shows the worked example');
  await p.locator('.quiz-card .lesson-back').click();
  await p.locator('.film-card video.film-video').waitFor({ timeout: 5000 });
  // the bar jumps back to a done micro lesson
  await p.locator('.part-bar .part-jump').first().click();
  await p.locator('.teach-card').waitFor();
  if ((await barOf()) !== `Microles 1 van 5: ${lesson.parts[0].title}`) throw new Error(`bar after the jump: ${await barOf()}`);
  // a lesson that is not split keeps its four steps
  await p.evaluate(() => window.__app.go('lesson', { subject: 'pm', moduleId: 'pm.perform', lessonId: 'pm.perform.kpis' }));
  await p.locator('.pre-card').waitFor();
  const steps = (await p.locator('.steps .step').allTextContents()).map((x) => x.trim()).join('|');
  if (steps !== 'Raden|Lezen|Voorbeeld|Check') throw new Error(`a lesson that is not split lost a step: ${steps}`);
  // English: the video, captions and script in English
  await p.evaluate(() => window.__app.updateSettings({ lang: 'en' }));
  const lessonEn = await open();
  await p.locator('.film-card video.film-video').waitFor({ timeout: 5000 });
  const en = await p.locator('.film-video').evaluate((el) => [el.src, el.querySelector('track').srclang, el.querySelector('track').label]);
  if (!/\/eng\.machining\.cutting\/en\.mp4\?v=\d+$/.test(en[0]) || en[1] !== 'en' || en[2] !== 'English captions') throw new Error(`en video ${en}`);
  await p.locator('details.read-along summary').waitFor({ timeout: 5000 });
  if ((await p.locator('details.read-along summary').innerText()).trim() !== 'Read along') throw new Error('no Read along');
  if ((await barOf()) !== `Micro lesson 5 of 5: ${lessonEn.parts[LAST].title}`) throw new Error(`en bar: ${await barOf()}`);
  await p.evaluate(() => window.__app.updateSettings({ lang: 'nl' }));
  // not uploaded (or offline and not cached): the HTML film plays in its sandboxed frame
  filmMode = 'fail';
  await open();
  const frame = p.locator('.film-card iframe.film-frame');
  await frame.waitFor({ timeout: 8000 });
  if ((await frame.getAttribute('sandbox')) !== 'allow-scripts') throw new Error('fallback frame not sandboxed');
  if (!/^\?theme=(light|dark)&lang=nl&level=2/.test(await frame.getAttribute('name'))) throw new Error(`fallback params ${await frame.getAttribute('name')}`);
  await p.frameLocator('.film-card .film-frame').locator('.fp-poster-go').waitFor({ timeout: 8000 });
  if (!(await p.locator('.film-note').innerText()).includes('geanimeerde versie')) throw new Error('no fallback note');
  if (!(await p.locator('details.read-along').count())) throw new Error('Lees mee gone in the fallback');
  if (await p.locator('.film-card video').count()) throw new Error('video still shown after it failed');
  // the fallback film narrates through the app: it says the narration script
  await p.evaluate(() => {
    window.__spoken = [];
    window.speechSynthesis.speak = (u) => { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 300); };
  });
  await p.frameLocator('.film-card .film-frame').locator('.fp-poster-go').click();
  await p.waitForFunction(() => window.__spoken.length >= 1, null, { timeout: 8000 });
  const said = await p.evaluate(() => window.__spoken[0]);
  if (!/^Een CNC-draaibank van dichtbij\./.test(said)) throw new Error(`fallback narration: ${said}`);
  await shotF('119-lesson-film-fallback');
  // leaving the step closes the frame
  await p.locator('.lesson > .film-next').click();
  if (await p.locator('.film-frame').count()) throw new Error('film frame left open on the next step');
  // no film page either: the lesson's own text, so he is never stuck
  await cf.route(/films\/eng\.machining\.cutting\.html/, (r) => r.fulfill({ status: 404, body: '' }));
  await open();
  await p.locator('.film-card .teach-text').waitFor({ timeout: 8000 });
  if (!(await p.locator('.film-card .teach-text').innerText()).includes(lesson.parts[LAST].example.text.slice(-25))) throw new Error('text fallback without the lesson text');
  if (await p.locator('details.read-along:not([hidden])').count()) throw new Error('Lees mee without a script');
  if (!asked.length) throw new Error('the video URL was never asked for');
  await cf.close();
  if (bad.length) throw new Error(`console errors: ${bad.join(' | ')}`);
});

group('app');
await step('sync: send a code; a signed-in device merges the cloud state without losing local rounds', async () => {
  const saved = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.sync-card input[type=email]').fill('merijn@example.com');
  await page.locator('.sync-card .btn', { hasText: 'Stuur me een code' }).click();
  await page.locator('.sync-card [data-role="code"]').waitFor();
  if (await page.evaluate(() => localStorage.getItem('__otp')) !== 'merijn@example.com') throw new Error('no login request');
  await shot('68-sync-send');
  // The other device already uploaded a round this one never saw.
  const localTs = await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const remote = { ...st, settings: undefined, ui: undefined, xp: st.xp + 500, history: [{ ts: 42, drill: 'minute', promptId: 'topic:t01', lang: 'nl', mode: 'type', durationS: 40, transcript: 'x', metrics: { words: 60, wpm: 90, fillerCount: 1, fillerRate: 1.5, fillers: {} }, rating: 3, xp: 20 }] };
    localStorage.setItem('__fakeCloud', JSON.stringify({ row: { user_id: 'u1', state: remote, updated_at: 't0' } }));
    // Signed in by a verified code: the confirmed address is the session's.
    localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, settings: { ...st.settings, syncOn: true, syncEmail: 'merijn@example.com' } }));
    return st.history.map((e) => e.ts);
  });
  await page.reload();
  await page.waitForFunction(() => window.__app.syncer && window.__app.syncer.status().lastSync);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.history.some((e) => e.ts === 42)) throw new Error('remote round not merged');
  if (!localTs.every((ts) => st.history.some((e) => e.ts === ts))) throw new Error('a local round was lost');
  const cloud = await page.evaluate(() => JSON.parse(localStorage.getItem('__fakeCloud')).row.state);
  if ('settings' in cloud) throw new Error('settings were uploaded');
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.sync-card', { hasText: 'Synchroniseren staat aan' }).waitFor();
  await shot('69-sync-on');
  await page.locator('.sync-card .btn', { hasText: 'Synchroniseren uitzetten' }).click();
  await page.locator('.sync-card input[type=email]').waitFor();
  // Leave the state as later steps expect it: no merged round, sync off.
  await page.evaluate((st) => { localStorage.removeItem('__fakeCloud'); localStorage.removeItem('__otp'); localStorage.setItem('spraakwater:v1', st); }, saved);
  await page.reload();
  await page.locator('.btn-hero').waitFor();
});

await step('changing a setting keeps the scroll position', async () => {
  await page.evaluate(() => window.__app.go('settings'));
  await page.locator('.screen.settings').waitFor();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(200);
  const before = await page.evaluate(() => window.scrollY);
  if (before < 200) throw new Error(`settings page too short to test (${before})`);
  await page.evaluate(() => window.__app.updateSettings({ sound: false }));
  await page.evaluate(() => window.__app.go('settings'));
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => window.scrollY);
  if (Math.abs(after - before) > 40) throw new Error(`scroll jumped from ${before} to ${after}`);
  await page.evaluate(() => { window.__app.updateSettings({ sound: true }); window.__app.go('home'); });
});

await step('a lesson whose module fails to load shows a retry, then loads', async () => {
  const c4 = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await c4.addInitScript(() => localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'pm' } })));
  const p4 = await c4.newPage();
  let block = true;
  await c4.route(/courses\/pm\/intake\.nl\.js/, (r) => (block ? r.fulfill({ status: 404, body: '' }) : r.continue()));
  await p4.goto(BASE);
  await p4.locator('.course-pm').waitFor();
  await p4.evaluate(() => window.__app.go('lesson', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }));
  await p4.locator('.load-error').waitFor();
  await p4.screenshot({ path: `${out}/61b-load-error.png` });
  block = false;
  await p4.locator('.load-error .btn-primary').click();
  await p4.locator('.pre-card').waitFor();
  await c4.close();
});

group('rounds');
await step('lesson: 3 rounds', async () => {
  await page.locator('.btn-hero').click();
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Start' }).click();
    const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
    if (await ready.isVisible().catch(() => false)) { if (i === 0) await shot('02-prep'); await ready.click(); }
    // Spoken-cue drills talk first; wait until it is his turn.
    await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
    await page.waitForTimeout(1300);
    if (i === 0) {
      await page.locator('.clean-chip', { hasText: 'schone reeks' }).waitFor();
      await shot('03-answer');
    }
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor();
    await seeCard(page, '.coach-card .scores', { timeout: 5000 });
    await rate(page, 4);
    if (i === 0) await shot('04-feedback');
    await goOn(page);
  }
  await page.getByRole('heading', { name: 'Les voltooid' }).waitFor(); // the live region says it too
  await shot('05-done');
});

await step('coach request is well-formed', async () => {
  const req = await page.evaluate(() => window.__coachReq);
  const opts = await page.evaluate(() => window.__coachOpts);
  if (req.model !== 'claude-opus-5-5' || req.fallbacks !== 'default' || !opts.dangerouslyAllowBrowser) throw new Error(JSON.stringify(req).slice(0, 200));
  if (!/Um so I think/.test(req.messages[0].content)) throw new Error('transcript missing');
});

await step('state persisted after reload', async () => {
  await page.getByRole('button', { name: 'Terug naar home' }).click();
  await page.reload();
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (st.history.length !== 3) throw new Error(`history ${st.history.length}`);
  if (st.streak.count !== 1) throw new Error('streak');
  if (!(st.xp > 0)) throw new Error('xp');
  const dup = st.history.find((h) => /(\bUm so I think\b.*){2}/.test(h.transcript));
  if (dup) throw new Error(`duplicated transcript in ${dup.drill} (${dup.durationS}s): ${dup.transcript}`);
  await shot('06-home-after');
});

await step('the app closed on a card after a take, and a second tab: the round counts once, with its rating', async () => {
  const c = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block' });
  await c.addInitScript(() => { try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', recordAsked: true, swipeSeen: true }, settings: { lang: 'nl', mode: 'type' } })); } catch { /* a frame */ } });
  const start = async () => { const p = await c.newPage(); await p.goto(BASE); await p.locator('#app[data-started]').waitFor(); return p; };
  const p = await start();
  const take = () => p.evaluate(async () => {
    const { drillPrompt } = await import('./src/core/lessondrill.js');
    window.__app.session = null;
    window.__app.go('feedback', { prompt: drillPrompt({ id: 'real', promptId: 'work:w01' }, window.__app.content), transcript: 'ik denk dat het plan goed is en we beginnen morgen met de eerste stap', durationS: 30, targetS: 60, mode: 'type', audio: null });
  });
  const stored = (q) => q.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); return [s.history.length, s.history[0]?.rating ?? null, s.xp, !!s.ui.pendingRound].join(); });
  const is = async (q, want, where) => { const got = await stored(q); if (got !== want) throw new Error(`${where}: ${got}, not ${want}`); };
  await take();
  await rate(p, 4);
  await is(p, '0,,0,true', 'on the card');
  await p.reload();
  await p.locator('#app[data-started]').waitFor();
  const [n, rating, xp] = (await stored(p)).split(',');
  if (n !== '1' || rating !== '4' || !(Number(xp) > 0)) throw new Error(`after the start: ${await stored(p)}`);
  await p.reload();
  await p.locator('#app[data-started]').waitFor();
  await is(p, `1,4,${xp},false`, 'after a second start');
  await take();
  const q = await start(); // this one counts the waiting round
  if (!(await stored(q)).startsWith('2,')) throw new Error(`second tab: ${await stored(q)}`);
  await rate(p, 2);
  await goOn(p);
  if (!(await stored(p)).startsWith('2,2,') || (await stored(p)).endsWith('true')) throw new Error(`first tab after it: ${await stored(p)}`);
  await c.close();
});

await step('mic denied falls back to typing', async () => {
  await page.evaluate(() => { window.__speechMode = 'deny'; });
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').waitFor({ timeout: 3000 });
  await page.locator('textarea').fill('Dit is een getypt antwoord over het onderwerp met genoeg woorden erin');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await page.evaluate(() => { window.__speechMode = 'ok'; });
});

await step('network speech error falls back to typing without restart loop', async () => {
  await page.goto(BASE);
  await page.evaluate(() => { window.__speechMode = 'network'; window.__recStarts = 0; });
  await page.locator('.drill-prep').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').waitFor({ timeout: 3000 });
  await page.waitForTimeout(600);
  const starts = await page.evaluate(() => window.__recStarts);
  if (starts !== 1) throw new Error(`recognizer started ${starts} times`);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
});

await step('quitting mid-round stays home', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.waitForTimeout(2000);
  const screen = await page.evaluate(() => document.getElementById('app').dataset.screen);
  if (screen !== 'home') throw new Error(`ended on ${screen}`);
});

// The live conversation is a deck: one card per line of the other person (ui/conversation.js). Only the card on top can
// be tapped; the next one comes by itself after a send with a finger or a mouse, else by the small arrow.
const TALK = '.screen.convo .reel-card:not([aria-hidden])';
const talkCards = () => page.locator('.screen.convo .reel-card').count();
const talkTop = () => page.evaluate(() => [...document.querySelectorAll('.screen.convo .reel-card')].findIndex((c) => !c.hasAttribute('aria-hidden')));
const onTop = (n) => page.waitForFunction((i) => [...document.querySelectorAll('.screen.convo .reel-card')].findIndex((c) => !c.hasAttribute('aria-hidden')) === i, n, { timeout: 10000 });
const openTalk = async () => {
  await page.goto(BASE);
  await page.locator('.convo-card:not(.target-card)').click();
  await page.locator(`${TALK} .talk-start`).click();
};
// A press as a hand does it: beside the middle, and not over at once. A click in the exact middle counts as a screen
// reader's: then the next card waits for him.
const byHand = (loc) => loc.click({ position: { x: 24, y: 14 }, delay: 40 });
const EARLY = 600; // a button that has just come takes no tap in its first half second
const speakTurn = async ({ key = false } = {}) => {
  const mic = page.locator(`${TALK} .mic`);
  await mic.waitFor({ timeout: 15000 });
  await page.waitForTimeout(EARLY);
  await mic.click();
  await page.waitForTimeout(1100);
  if (key) { await mic.focus(); await page.keyboard.press('Enter'); } else await byHand(mic);
};

await step('live conversation: four turns as cards, then feedback with the dialogue', async () => {
  await openTalk();
  await page.evaluate(() => { window.__partnerReqs = 0; });
  // 1: by hand, the card turns to his words and the next line comes by itself
  await page.locator(`${TALK} .mic`).waitFor({ timeout: 15000 });
  if ((await talkTop()) !== 1) throw new Error('the first line is not on card 1');
  await page.waitForTimeout(EARLY);
  await page.locator(`${TALK} .mic`).click();
  if ((await page.locator(`${TALK}[data-no-swipe]`).count()) !== 1) throw new Error('a running take can be swiped away');
  await page.waitForTimeout(1100);
  await shot('10-convo');
  await byHand(page.locator(`${TALK} .mic`));
  await page.locator(`${TALK} .fc-back`).waitFor();
  if (!(await page.locator(`${TALK} .fc-back .fc-wrote`).textContent()).includes('bridge')) throw new Error('his words are not on the back');
  await page.waitForTimeout(900);
  await shot('10-convo-turned');
  await onTop(2);
  // 2: with the keyboard it stays until the arrow
  await speakTurn({ key: true });
  await page.locator(`${TALK} .talk-after`).getByText('Veeg verder', { exact: false }).waitFor({ timeout: 8000 });
  await page.waitForTimeout(3000);
  if ((await talkTop()) !== 2) throw new Error('the next card came by itself after a key');
  await page.locator(`${TALK} .reel-next`).click();
  await onTop(3);
  // 3: back to read, and on again
  await page.locator(`${TALK} .reel-prev`).click();
  await onTop(2);
  if (!(await page.locator(`${TALK} .fc-back .fc-q`).textContent()).includes('Leuk')) throw new Error('the earlier line is not to be read back');
  await page.waitForTimeout(900);
  await page.locator(`${TALK} .reel-next`).click();
  await onTop(3);
  await speakTurn();
  await onTop(4);
  // 4: the last turn; the closing line has no microphone
  await speakTurn();
  await onTop(5);
  await page.locator(`${TALK} .talk-finish`).waitFor({ timeout: 15000 });
  if (await page.locator(`${TALK} .mic`).count()) throw new Error('a fifth turn');
  if ((await talkCards()) !== 6) throw new Error(`cards: ${await talkCards()}`);
  await page.waitForTimeout(900);
  await shot('11-convo-end');
  await page.locator(`${TALK} .talk-finish`).click();
  await seeCard(page, '.coach-card .scores', { timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!/Them: /.test(req.messages[0].content) || !/Him: /.test(req.messages[0].content)) throw new Error('dialogue missing in coach request');
  const n = await page.evaluate(() => window.__partnerReqs);
  if (n !== 4) throw new Error(`partner called ${n} times`);
});

await step('live conversation: typed, a failed coach call asks again, closed early stores nothing', async () => {
  await page.goto(BASE);
  await page.locator('.convo-card:not(.target-card)').click();
  const rounds = () => page.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).history || []).length);
  const before = await rounds();
  await page.locator(`${TALK} .segmented button`).nth(1).click();
  await page.locator(`${TALK} .talk-start`).click();
  await page.locator(`${TALK} .type-input`).waitFor({ timeout: 15000 });
  await page.evaluate(() => { window.__partnerFail = 1; window.__partnerBodies = []; });
  await page.locator(`${TALK} .type-input`).fill('Ik had een <b>drukke</b> week met een workshop.');
  await shot('10-convo-typing');
  await page.waitForTimeout(EARLY);
  await page.locator(`${TALK} .talk-send`).click();
  await page.locator(`${TALK} .talk-retry`).waitFor({ timeout: 8000 });
  await page.waitForTimeout(900);
  await shot('10-convo-failed');
  if (await page.locator('.screen.convo .fc-wrote b').count()) throw new Error('his text became markup');
  await page.locator(`${TALK} .talk-retry`).click();
  await page.locator(`${TALK} .talk-after`).getByText('Veeg verder', { exact: false }).waitFor({ timeout: 8000 });
  const bodies = await page.evaluate(() => window.__partnerBodies);
  if (bodies.length !== 2 || bodies[0] !== bodies[1]) throw new Error('the second try sent something else');
  await page.locator(`${TALK} .reel-next`).click();
  await onTop(2);
  await page.locator(`${TALK} .type-input`).waitFor({ timeout: 8000 });
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.convo-card:not(.target-card)').waitFor();
  if ((await rounds()) !== before) throw new Error('a closed conversation was stored');
});

await step('live conversation: the arrow during a take keeps his words; Stay on this card stops the way on', async () => {
  await openTalk();
  await speakTurn();
  await onTop(2);
  const mic = page.locator(`${TALK} .mic`);
  await mic.waitFor({ timeout: 15000 });
  await page.waitForTimeout(EARLY);
  await mic.click();
  await page.waitForTimeout(1100);
  await page.locator(`${TALK} .reel-prev`).click();
  await onTop(1);
  await page.waitForTimeout(900);
  await page.locator(`${TALK} .reel-next`).click();
  await onTop(2);
  if (!(await page.locator(`${TALK} .live`).textContent()).includes('bridge')) throw new Error('his words are gone');
  await page.waitForTimeout(900);
  await shot('10-convo-kept');
  await byHand(page.locator(`${TALK} .talk-send-kept`));
  await page.locator(`${TALK} .talk-stay`).click();
  await page.locator(`${TALK} .talk-after`).getByText('Veeg verder', { exact: false }).waitFor({ timeout: 8000 });
  await page.waitForTimeout(7000); // longer than reading his words takes
  if ((await talkTop()) !== 2) throw new Error('it moved on all the same');
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.convo-card:not(.target-card)').waitFor();
});

await step('live conversation: the phone back asks once during a take', async () => {
  await openTalk();
  await page.locator(`${TALK} .mic`).waitFor({ timeout: 15000 });
  await page.waitForTimeout(EARLY);
  await page.locator(`${TALK} .mic`).click();
  await page.evaluate(() => history.back());
  await page.locator('.screen.convo .rec-leave:not([hidden])').waitFor({ timeout: 5000 });
  if ((await page.evaluate(() => document.getElementById('app').dataset.screen)) !== 'conversation') throw new Error('left at the first back');
  await shot('10-convo-back');
  await page.evaluate(() => history.back());
  await page.locator('.convo-card:not(.target-card)').waitFor({ timeout: 5000 });
});

group('drills 1');
await step('story chain shows a twist and passes it to the coach', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.story = 5;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-story').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.twist:not([hidden])').waitFor({ timeout: 12000 });
  await shot('12-story');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.coach-card .scores', { timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!/Twists that appeared, in order: (?!\(none\))/.test(req.messages[0].content)) throw new Error('twists missing in coach request');
});

await step('pause drill shows live counters and pause stats', async () => {
  await page.goto(BASE);
  await page.locator('.drill-pause').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.pause-counters .counter.bad').waitFor({ timeout: 5000 });
  await page.waitForTimeout(1000); // let the fake mic finish its sentence (under 5 words = too short)
  await shot('13-pause');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.stats.two', { timeout: 5000 });
  await shot('14-pause-feedback');
});

await step('test my key reports success', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: /Test mijn sleutel/ }).click();
  await page.getByText('Sleutel werkt', { exact: false }).waitFor({ timeout: 5000 });
  await shot('15-testkey');
});

await step('targeted practice: AI exercise with focus line', async () => {
  await page.goto(BASE);
  await page.locator('.target-card').click();
  await page.locator('.focus', { hasText: 'Minder eh, meer pauze' }).waitFor({ timeout: 5000 });
  await page.getByRole('heading', { name: 'Woordbrug' }).waitFor();
  await shot('16-targeted');
});

await step('targeted practice without key falls back to the weekly focus', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings.apiKey = '';
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.target-card').click();
  await page.locator('.intro-card').waitFor({ timeout: 5000 });
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings.apiKey = 'sk-test';
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
});

await step('finish while recording keeps the last answer', async () => {
  await openTalk();
  await speakTurn();
  await onTop(2);
  const mic = page.locator(`${TALK} .mic`);
  await mic.waitFor({ timeout: 15000 });
  await page.waitForTimeout(EARLY);
  await mic.click(); await page.waitForTimeout(1100);
  await page.locator(`${TALK} .talk-finish`).click();
  await seeCard(page, '.coach-card .scores', { timeout: 8000 });
  const req = await page.evaluate(() => window.__coachReq);
  const hims = (req.messages[0].content.match(/^Him: /gm) || []).length;
  if (hims !== 2) throw new Error(`expected 2 user turns, got ${hims}`);
});

await step('leaving home while targeted practice loads stays where you went', async () => {
  await page.goto(BASE);
  await page.locator('.target-card').click();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.waitForTimeout(1200);
  const screen = await page.evaluate(() => document.getElementById('app').dataset.screen);
  if (screen !== 'progress') throw new Error(`ended on ${screen}`);
});

await step('say it again shows a before/after comparison', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: 'Start' }).click();
    const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
    if (await ready.isVisible().catch(() => false)) await ready.click();
    await page.waitForTimeout(1300);
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor();
    if (i === 0) await (await toCard(page, '.say-again')).click();
  }
  await seeCard(page, '.compare-card', { timeout: 3000 });
  await shot('17-compare');
});

await step('coach checks recognition: misheard pairs show, and the transcript can be corrected and sent again', async () => {
  await page.goto(BASE);
  await page.evaluate(() => { window.__misheard = [{ heard: 'river', likely: 'rivier' }, { heard: 'like a', likely: 'echt een' }]; });
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  const card = page.locator('.coach-card');
  await seeCard(page, '.coach-card .scores', { timeout: 5000 });
  // Card shots: the sticky header would cover the top of a tall card.
  await page.addStyleTag({ content: '.coach-shot header.top { visibility: hidden; }' });
  await page.evaluate(() => document.body.classList.add('coach-shot'));
  const mis = card.locator('.misheard');
  await mis.waitFor({ timeout: 3000 });
  const misText = await mis.innerText();
  if (!/Mogelijk verkeerd verstaan/i.test(misText) || !misText.includes('river') || !misText.includes('rivier') || !misText.includes('echt een')) throw new Error(`misheard block: ${misText}`);
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: `${out}/31-coach-misheard.png`, animations: 'disabled' });
  // Correct the recognised text, then ask the coach with it.
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  const area = card.locator('textarea.transcript-edit');
  const before = await area.inputValue();
  if (!before.includes('the bridge and the river')) throw new Error(`textarea not prefilled: ${before}`);
  await area.fill('Ik denk dat dit een heel goed punt is over de brug en de rivier');
  await card.screenshot({ path: `${out}/32-coach-edit.png`, animations: 'disabled' });
  await page.evaluate(() => { window.__coachReq = null; window.__misheard = []; });
  await card.getByRole('button', { name: 'Vraag de coach opnieuw' }).click();
  await page.waitForFunction(() => window.__coachReq);
  await card.locator('.scores').waitFor({ timeout: 5000 });
  const req = await page.evaluate(() => window.__coachReq);
  if (!req.messages[0].content.includes('over de brug en de rivier')) throw new Error('corrected text not sent');
  if (!/corrected the transcript by hand/.test(req.messages[0].content)) throw new Error('coach not told about the correction');
  if (!(await page.locator('.transcript').textContent()).includes('over de brug en de rivier')) throw new Error('transcript on screen not updated');
  if (await card.locator('.misheard').count()) throw new Error('empty misheard list still shows a block');
  // Dark theme: the same card with misheard items and the open editor.
  await page.evaluate(() => { window.__misheard = [{ heard: 'river', likely: 'rivier' }, { heard: 'like a', likely: 'echt een' }]; window.__app.updateSettings({ theme: 'dark' }); });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  await card.getByRole('button', { name: 'Vraag de coach opnieuw' }).click();
  await card.locator('.misheard').waitFor({ timeout: 5000 });
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: `${out}/33-coach-misheard-dark.png`, animations: 'disabled' });
  await card.getByRole('button', { name: 'Klopt de tekst niet? Pas hem aan' }).click();
  await card.screenshot({ path: `${out}/34-coach-edit-dark.png`, animations: 'disabled' });
  await page.evaluate(() => document.body.classList.remove('coach-shot'));
  await shot('35-feedback-misheard-dark');
  await page.evaluate(() => { window.__misheard = undefined; window.__app.updateSettings({ theme: 'light' }); });
});

group('drills 2');
await step('debate flips sides at half time', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.debate = 1; // 30 s answer: flips at 15 s
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-debate').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.side-banner:not(.against)').waitFor({ timeout: 3000 });
  await page.locator('.side-banner.against').waitFor({ timeout: 20000 });
  await shot('18-debate');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('daily quests: cold start completes a quest with a toast', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(); const p = (n) => String(n).padStart(2, '0');
    const today = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    st.quests = { day: today, items: [{ id: 'coldStart', done: false }, { id: 'sayAgain', done: false }, { id: 'bridgeAll', done: false }] };
    st.drillLevels.minute = 1;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.quest-card .quest').first().waitFor();
  await shot('19-quests');
  await page.locator('.drill-minute').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await goOn(page);
  await page.locator('.toast', { hasText: 'Opdracht' }).waitFor({ timeout: 3000 });
  await page.locator('.quest.done').first().waitFor({ timeout: 3000 });
});

const dayAgo = (n) => page.evaluate((n) => {
  const d = new Date(); d.setDate(d.getDate() - n); const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}, n);
const patchState = (patch) => page.evaluate((patch) => {
  const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
  localStorage.setItem('spraakwater:v1', JSON.stringify({ ...st, ...patch }));
}, patch);

await step('streak freeze covers one missed day', async () => {
  await page.goto(BASE);
  await patchState({ streak: { count: 5, lastDay: await dayAgo(2) }, freezes: 1, freezeLog: [] });
  await page.reload();
  await page.locator('.toast', { hasText: 'bevriezer' }).waitFor({ timeout: 3000 });
  const head = await page.locator('.top .streak b').textContent();
  if (head !== '5') throw new Error(`streak shows ${head}`);
  await shot('20-freeze');
});

await step('broken streak shows a gentle banner once', async () => {
  await patchState({ streak: { count: 5, lastDay: await dayAgo(4) }, freezes: 0, ui: {} });
  await page.reload();
  // 10 s: on a loaded machine the reload itself (the service worker refreshes every file) can take longer than 3 s.
  await page.locator('.break-card').waitFor({ timeout: 10000 });
  await page.reload();
  await page.waitForTimeout(300);
  if (await page.locator('.break-card').count()) throw new Error('banner shown twice');
});

await step('quick round is a 60 second minute round', async () => {
  await page.goto(BASE);
  await page.locator('.quick-btn').click();
  await page.locator('.intro-card', { hasText: '1:00' }).waitFor({ timeout: 3000 });
});

await step('personal best card on a real-length round', async () => {
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').fill(Array.from({ length: 40 }, (_, i) => `woord${i}`).join(' '));
  await page.waitForTimeout(5500);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.pb-card', { timeout: 3000 });
  await shot('21-pb');
});

await step('make it harder adds a modifier with a feedback note', async () => {
  await page.goto(BASE);
  await page.locator('.drill-explain').click();
  const harder = page.getByRole('button', { name: /moeilijker|Normale ronde/ });
  if (!(await page.locator('.modifier-chip').count())) await harder.click();
  await page.locator('.modifier-chip').waitFor();
  await shot('22-modifier');
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.modifier-card', { timeout: 3000 });
  await page.locator('.note', { hasText: '+5 XP' }).waitFor({ timeout: 3000 });
});

await step('boss card shows on a Friday', async () => {
  // Own context: Playwright's clock is context-wide and would leak into later steps.
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await c2.addInitScript(() => {
    if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', moreOpen: true } }));
  });
  const p2 = await c2.newPage();
  await p2.clock.setFixedTime(new Date(2026, 9, 30, 10, 0));
  await p2.goto(BASE);
  await p2.locator('.boss-card').waitFor({ timeout: 5000 });
  // Nothing is filled: the boss card has the card colour of the next round's strip, in both themes.
  await noPrimary(p2, 'speaking home with the boss card');
  for (const theme of ['light', 'dark']) {
    await p2.evaluate((th) => window.__app.updateSettings({ theme: th }), theme);
    await p2.locator('.boss-card').waitFor();
    // Colours ease between themes: compare once they have settled.
    const bg = () => p2.evaluate(() => [getComputedStyle(document.querySelector('.boss-card')).backgroundColor, getComputedStyle(document.querySelector('.today-card .today-go')).backgroundColor]);
    let [boss, card] = await bg();
    for (let i = 0; i < 20 && boss !== card; i++) { await p2.waitForTimeout(100); [boss, card] = await bg(); }
    if (boss !== card) throw new Error(`${theme}: boss card is filled (${boss}), expected the card colour ${card}`);
  }
  await p2.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await p2.locator('.boss-card').waitFor();
  await p2.screenshot({ path: `${out}/23-boss-home.png`, fullPage: true });
  await c2.close();
});

await step('boss round combines words, sides and double XP framing', async () => {
  await page.goto(BASE);
  await page.waitForFunction(() => window.__app); // the app module may still be loading
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.go('round', { prompt: makePrompt('boss', nl, Math.random, {}), modifier: null });
  });
  await page.locator('.intro-card', { hasText: 'Dubbele XP' }).waitFor();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.locator('.side-banner:not(.against)').waitFor();
  if ((await page.locator('.chip.word').count()) !== 3) throw new Error('expected 3 word chips');
  await page.waitForTimeout(1300);
  await shot('24-boss');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

group('programme', { round: true });
await step('progress shows skill radar and calibration', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const fake = [3, 2, 3, 2].map((rating, i) => ({ ...base, ts: Date.now() - i * 60000, rating,
      coach: { overall: 4, scores: { clarity: 4, structure: 3, fluency: 4 - (i % 2), vocabulary: 3 }, strength: 's', improvement: 'i', stronger_version: 'v' } }));
    st.history = [...fake, ...st.history];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.skill-card .radar-shape').waitFor();
  await page.locator('.calib-card', { hasText: 'strenger' }).waitFor();
  await page.locator('.skill-card').scrollIntoViewIfNeeded();
  await shot('25-radar');
});

await step('4-week programme: start plays the baseline, Today shows the week, stop clears it', async () => {
  await page.goto(BASE);
  await page.locator('.band-challenge .programme-card').scrollIntoViewIfNeeded();
  await shot('25b-programme-off');
  await page.getByRole('button', { name: 'Start het programma' }).click();
  await page.getByText('Nulmeting: doe het gewoon', { exact: false }).waitFor();
  const prog = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).programme);
  if (!prog || !prog.baseline || !prog.baseline.promptId) throw new Error('baseline not stored');
  await page.goto(BASE);
  await page.locator('.today-card .strip-kicker', { hasText: 'Week 1 van 4' }).waitFor();
  await page.locator('.programme-card', { hasText: 'helderheid en structuur' }).scrollIntoViewIfNeeded();
  await shot('25c-programme-on');
  await page.getByRole('button', { name: 'Stop het programma' }).click();
  await page.getByRole('button', { name: 'Start het programma' }).waitFor();
});

await step('journey path and the theme setting', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.milestones = ['firstWords', 'threeDays', 'weekOne'];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.badges-card').waitFor();
  if ((await page.locator('.badges-card .badges-mini').count()) !== 3) throw new Error('expected 3 badges on the card (the last three)');
  await page.locator('.badges-card').click();
  await page.locator('.badge-btn.earned').first().waitFor();
  if ((await page.locator('.badge-btn.earned').count()) < 3) throw new Error('expected at least 3 earned badges on the shelf (time badges can add more)');
  await shot('26-badges');
  await page.getByRole('button', { name: /Sluiten/ }).click();
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: 'Licht', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.getByRole('button', { name: 'Donker', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  if (bg !== 'rgb(11, 41, 27)') throw new Error(`dark canvas is ${bg}`);
  await page.getByRole('button', { name: 'Donker', exact: true }).scrollIntoViewIfNeeded();
  await shot('27-theme-dark');
  await page.getByRole('button', { name: 'Automatisch', exact: true }).click();
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.theme);
  if (st !== 'auto') throw new Error(`stored theme ${st}`);
});

await step('dark theme: home, course home and a lesson', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: 'Donker', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await page.getByRole('button', { name: /Home/ }).click();
  await page.locator('.start-next').waitFor();
  if (!(await page.locator('.brand .mark-dark').isVisible()) || (await page.locator('.brand .mark-light').isVisible())) throw new Error('wrong mark for dark');
  await page.locator('.start-tile-speak').click();
  await page.locator('.btn-hero').waitFor();
  await shot('70-dark-home');
  await page.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await page.locator('.subject-page .theme-grid').waitFor();
  await shot('71-dark-course');
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor();
  await shot('72-dark-lesson');
  await page.evaluate(() => { window.__app.setSubject('speak'); window.__app.go('progress'); });
  await page.locator('.week-card').waitFor();
  await shot('73-dark-progress');
  await page.evaluate(() => window.__app.go('settings'));
  await page.getByRole('button', { name: 'Automatisch', exact: true }).click();
  await page.waitForFunction(() => !document.documentElement.dataset.theme);
  await page.evaluate(() => { window.__app.setSubject('speak'); });
  await page.locator('.btn-hero').waitFor();
});

await step('yes-and speaks a line, then listens per item', async () => {
  await page.goto(BASE);
  await page.locator('.drill-yesAnd').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 12000 });
  const line = await page.locator('.cue-text').textContent();
  if (!line || line === '…') throw new Error('cue line not shown');
  await page.waitForTimeout(1300);
  await shot('28-yesand');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('listen & respond hides the statement and shows the question', async () => {
  await page.goto(BASE);
  await page.locator('.drill-listen').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 12000 });
  if (await page.locator('.listen-statement').isVisible()) throw new Error('statement should be hidden');
  const q = await page.locator('.cue-text').textContent();
  if (!q.trim().endsWith('?')) throw new Error(`expected a question, got ${q}`);
  await page.waitForTimeout(1300);
  await shot('29-listen');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

group('drills 3', { round: true });
await step('expert interview runs all five items and finishes by itself', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.go('round', { prompt: makePrompt('expert', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 2, questions: 5 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.rapid-dots i.on').nth(4).waitFor({ timeout: 45000 });
  await page.locator('.stats').first().waitFor({ timeout: 20000 });
  await shot('30-expert-feedback');
});

await step('challenge link opens the same prompt and offers a reply', async () => {
  await page.goto(`${BASE}?c=prep.opinion:o07.nl`);
  await page.locator('.note', { hasText: 'daagt je uit' }).waitFor();
  if (page.url().includes('?c=')) throw new Error('challenge query should be cleared');
  await page.getByRole('button', { name: 'Start' }).click();
  const go = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await go.isVisible().catch(() => false)) await go.click();
  await page.locator('.live').waitFor();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
  await toCard(page, '.challenge-btn');
  await page.getByRole('button', { name: /Antwoord met jouw resultaat/ }).click();
  await page.locator('.toast').first().waitFor({ timeout: 3000 });
  await shot('31-challenge-reply');
});

await step('share card renders as a PNG', async () => {
  const data = await page.evaluate(async () => {
    const { drawShareCard } = await import('./src/core/share.js');
    const blob = await drawShareCard({ title: 'Les klaar', rows: [['verdiend deze les', '+45 XP'], ['dagen op rij', 4], ['Langste schone reeks: 54 woorden zonder stopwoord', 54]], footer: 'Vantage Point' });
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = '';
    for (const b of buf) bin += String.fromCharCode(b);
    return btoa(bin);
  });
  const { writeFileSync } = await import('node:fs');
  writeFileSync(`${out}/32-share-card.png`, Buffer.from(data, 'base64'));
});

await step('spaced re-attempt: due prompt on home, compared with last time', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const yesterday = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.reviews = { 'opinion:o07': { box: 1, due: yesterday, drill: 'prep', lang: 'nl' } };
    const base = st.history[0];
    st.history.push({ ...base, ts: Date.now() - 2 * 86400000, drill: 'prep', promptId: 'opinion:o07', metrics: { ...base.metrics, fillerRate: 9.9, words: 40 } });
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.review-card').waitFor();
  await page.locator('.review-card').scrollIntoViewIfNeeded();
  await shot('33-review-home');
  await page.locator('.review-card').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.compare-card');
  await page.locator('.compare-card', { hasText: 'Vorige keer' }).waitFor();
  await toCard(page, '.compare-card');
  await shot('34-review-compare');
});

await step('adaptive lesson leads with the weakest drill', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    st.history = [1, 2, 1].map((rating, i) => ({ ...base, ts: Date.now() - i * 1000, drill: 'debate', rating }))
      .concat(st.history.map((e) => ({ ...e, rating: 5 })));
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.btn-hero', { hasText: 'focus: Debat' }).waitFor();
  await page.locator('.btn-hero').click();
  await page.locator('.reason-chip', { hasText: 'zwakste' }).waitFor();
  await shot('35-adaptive-intro');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('frames drill: pick a frame at level 3, then see its steps', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.frame = 3;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.drill-frame').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.frame-pick button').first().waitFor();
  if (await page.locator('.ring-wrap').count()) throw new Error('timer must not run while picking a frame');
  await shot('36-frame-pick');
  await page.locator('.frame-pick button').first().click();
  await page.locator('.frame-name').waitFor();
  if ((await page.locator('.prompt-card .scaffold .chip').count()) < 3) throw new Error('frame steps missing');
  await shot('37-frame-steps');
  // Level-3 prep is only 6 s; the full-page screenshot can use most of it.
  const ready3 = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready3.isVisible().catch(() => false)) await ready3.click().catch(() => {});
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('real-life drill shows a captain or work situation', async () => {
  await page.goto(BASE);
  await page.locator('.drill-real').click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  await page.locator('.real-text').waitFor();
  await page.locator('.prompt-card .prompt-sub', { hasText: /Als aanvoerder|Op het werk/ }).waitFor();
  await shot('38-real');
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.stats').first().waitFor();
});

await step('follow-up drill speaks a line and checks question + detail', async () => {
  await page.goto(BASE);
  await page.locator('.drill-followUp').click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.followup-card');
  await shot('39-followup');
});

group('real week', { round: true });
await step('my real week: add, rehearse, reflect (text stays text)', async () => {
  await page.goto(BASE);
  await page.locator('.rw-invite').click();
  await page.locator('.realweek select').selectOption('presentation');
  await page.locator('.realweek .text-input').fill('<b>A3</b> review met de plantmanager');
  await page.getByRole('button', { name: /Toevoegen/ }).click();
  await page.locator('.rw-event .rw-text', { hasText: '<b>A3</b> review' }).waitFor();
  if (await page.locator('.rw-event .rw-text b').count()) throw new Error('event text was interpreted as HTML');
  await shot('40-realweek');
  await page.getByRole('button', { name: /Oefenen/ }).first().click();
  await page.locator('.intro-card .focus', { hasText: '60' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.rw-home').waitFor();
  await page.locator('.rw-home').scrollIntoViewIfNeeded();
  await shot('41-realweek-home');
  // A past event asks for a two-tap reflection, which shows up on Progress.
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.events = [{ id: 'old', type: 'teamtalk', date: '2026-01-05', text: 'Praatje voor de wedstrijd', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.locator('.rw-card').click();
  // The tap on how it went is stored there and turns the card; the line on the back is kept when he leaves the field.
  await page.locator('.rw-reflect .rate-btn').nth(3).click();
  await page.locator('.rw-reflect .fc-back').waitFor();
  await page.waitForTimeout(600);
  await page.locator('.rw-reflect .text-input').fill('eerst mijn punt, dan de uitleg');
  await page.locator('.rw-reflect .text-input').press('Enter');
  await page.getByRole('button', { name: /Voortgang/ }).click().catch(async () => { await page.goto(BASE); await page.getByRole('button', { name: /Voortgang/ }).click(); });
  await page.locator('.rw-learned', { hasText: 'eerst mijn punt' }).waitFor();
});

await step('pace over time and one fix carried to the next round', async () => {
  await page.goto(BASE);
  const open = () => page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await open();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.stats').first().waitFor({ timeout: 40000 });
  await seeCard(page, '.pace-card .pace-bar');
  await shot('42-pace');
  await (await toCard(page, '.fix-options')).locator('button').first().click();
  await page.locator('.fix-card .fc-back').waitFor();
  await shot('43-fix');
  await open();
  await page.locator('.intro-card .fix-chip').waitFor();
  await shot('44-fix-intro');
});

await step('too-short retry keeps the modifier and the chosen fix', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.ui = { ...(st.ui || {}), nextFix: { text: 'Noem mijn punt eerst' } };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: 'slow', timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.waitForTimeout(600); // it takes no tap in its first half second (a late tap on Done)
  await page.getByRole('button', { name: 'Opnieuw', exact: true }).click();
  await page.locator('.intro-card .fix-chip').waitFor();
  await page.locator('.intro-card .modifier-chip').waitFor();
});

await step('a past event can be deleted instead of reflected on', async () => {
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.events = [{ id: 'gone', type: 'client', date: '2026-01-06', text: 'Geannuleerd overleg', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-card').click();
  await page.locator('.rw-reflect .icon-btn').click();
  await page.locator('.realweek').waitFor();
  if (await page.locator('.rw-reflect').count()) throw new Error('past event should be gone');
});

await step('a fresh install opened from a challenge gets the welcome afterwards', async () => {
  const c3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await c3.addInitScript(FAKE_SPEECH);
  const p3 = await c3.newPage();
  await p3.goto(`${BASE}?c=minute.topic:t01.nl`);
  await p3.getByRole('button', { name: 'Start' }).click();
  const ready = p3.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await p3.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await p3.waitForTimeout(1300);
  await p3.getByRole('button', { name: 'Klaar' }).click();
  await p3.locator('.stats').first().waitFor();
  await goOn(p3);
  await p3.locator('.screen.welcome').waitFor();
  await c3.close();
});

await step('accessibility: focus moves to the screen heading, close button is labelled', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Voortgang/ }).click();
  const tag = await page.evaluate(() => document.activeElement && document.activeElement.className);
  if (!/round-title/.test(tag)) throw new Error(`focus is on "${tag}", expected the screen heading`);
  await page.locator('.drill-minute').click().catch(async () => { await page.goto(BASE); await page.locator('.drill-minute').click(); });
  await page.getByRole('button', { name: 'Sluiten' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('coach writes the hard question only after he shares the event line', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    st.events = [{ id: 'hq', type: 'presentation', date: '2099-01-01', text: 'A3 over omsteltijden', reflection: null }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-home').getByRole('button', { name: 'Alles' }).click();
  await page.locator('.rw-share input').check();
  await shot('45-rw-share');
  await page.getByRole('button', { name: /Oefenen/ }).first().click();
  await page.locator('.intro-card').waitFor();
  const hard = await page.evaluate(() => window.__app.session.prompts[1].body);
  if (!/geen tijd/.test(hard)) throw new Error(`hard question not from coach: ${hard}`);
  const sent = await page.evaluate(() => JSON.stringify(window.__hqReq));
  if (!sent.includes('A3 over omsteltijden')) throw new Error('shared line missing from request');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('import a backup: confirm replaces progress and keeps the old value', async () => {
  await page.goto(BASE);
  const exported = await page.evaluate(() => localStorage.getItem('spraakwater:v1'));
  const st = JSON.parse(exported);
  st.xp = 4321;
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from('{oops') });
  await page.locator('.toast').filter({ hasText: 'Vantage Point' }).first().waitFor();
  if (await page.locator('.import-confirm').count()) throw new Error('bad file should not offer a confirm');
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(st)) });
  await page.locator('.import-confirm').getByText('4321 XP').waitFor();
  await shot('07b-import-confirm');
  await page.getByRole('button', { name: 'Vervang mijn voortgang' }).click();
  await page.locator('.btn-hero').waitFor();
  const after = await page.evaluate(() => ({ xp: JSON.parse(localStorage.getItem('spraakwater:v1')).xp, backup: localStorage.getItem('spraakwater:v1:backup') }));
  if (after.xp !== 4321) throw new Error(`xp after import: ${after.xp}`);
  if (after.backup !== exported) throw new Error('previous value not kept under spraakwater:v1:backup');
});

await step('weekly reset: new week asks for a focus, which then leads the lesson', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.weekly = { week: '2000-W01', focus: null };
    st.history.push({ ...st.history[0], ts: Date.now() - 9 * 86400000 });
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.screen.weekly .week-card-look').waitFor();
  await shot('46-weekly');
  if (await page.locator('.screen.weekly .btn-primary').count()) throw new Error('no filled button on new week');
  await page.keyboard.press('ArrowRight');
  await page.locator('.week-option', { hasText: 'Spreekstructuren' }).click();
  await page.locator('.week-card-pick .fc-back').waitFor();
  if (await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).weekly.focus) !== 'frame') throw new Error('not stored at the tap');
  await page.waitForTimeout(600);
  await shot('46b-weekly-chosen');
  await page.locator('.week-done').click();
  await page.locator('.btn-hero', { hasText: 'focus: Spreekstructuren' }).waitFor();
  await page.locator('.btn-hero').click();
  await page.locator('.reason-chip', { hasText: 'focus deze week' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.btn-hero').waitFor();
});

group('voice');
await step('voice variety card after a spoken round (optional toggle)', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, voiceStats: true };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.waitForFunction(() => window.__app); // the app is up before we drive it
  await page.evaluate(async () => {
    // Fake mic + analyser: loud/soft alternation, fading in the last part.
    window.__meter = { gum: 0, stopped: 0, closed: 0, n: 0 };
    const track = { stop: () => { window.__meter.stopped += 1; } };
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: {
      getUserMedia: async () => { window.__meter.gum += 1; return { getTracks: () => [track] }; },
    } });
    class FakeAC {
      createAnalyser() {
        return {
          fftSize: 2048,
          getFloatTimeDomainData(buf) {
            const k = window.__meter.n++;
            const amp = (k % 2 ? 0.1 : 0.4) * (k > 150 ? 0.3 : 1);
            for (let i = 0; i < buf.length; i++) buf[i] = i % 2 ? amp : -amp;
          },
        };
      }
      createMediaStreamSource() { return { connect() {} }; }
      close() { window.__meter.closed += 1; return Promise.resolve(); }
    }
    window.AudioContext = FakeAC;
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.stats').first().waitFor({ timeout: 40000 });
  await seeCard(page, '.voice-card', { timeout: 3000 });
  await page.locator('.voice-card', { hasText: 'Levendige stem' }).waitFor({ timeout: 1000 });
  await page.locator('.voice-card', { hasText: 'zakte aan het eind weg' }).waitFor({ timeout: 1000 });
  const m = await page.evaluate(() => window.__meter);
  if (m.gum !== 1 || m.stopped !== 1 || m.closed !== 1) throw new Error(`meter not cleaned up: ${JSON.stringify(m)}`);
  await shot('45b-voice');
  await page.evaluate(() => window.__app.updateSettings({ voiceStats: false }));
  const off = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.voiceStats);
  if (off !== false) throw new Error('voiceStats not switched back off');
});

await step('word budget counter turns red over the cap', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.minute = 3; // 45-word budget
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.waitForFunction(() => window.__app); // the app is up before we drive it
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: 'budget', timing: { prepS: 0, answerS: 60, questions: 1 } });
  });
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.budget-chip', { hasText: '0 / 45' }).waitFor();
  await page.locator('textarea').fill(Array.from({ length: 50 }, (_, i) => `woord${i}`).join(' '));
  await page.locator('.budget-chip.over', { hasText: '50 / 45' }).waitFor();
  await shot('47-budget');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.modifier-note, .stats').first().waitFor();
});

group('mic');
await step('voice variety switches itself off when recognition breaks', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, voiceStats: true };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
    window.AudioContext = class { createAnalyser() { return { fftSize: 2048, getFloatTimeDomainData() {} }; } createMediaStreamSource() { return { connect() {} }; } close() { return Promise.resolve(); } };
    window.__speechMode = 'network';
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.note', { hasText: 'Stemvariatie staat nu uit' }).waitFor({ timeout: 5000 });
  const on = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).settings.voiceStats);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
  if (on !== false) throw new Error('voiceStats should have switched itself off');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

// Fake mic + MediaRecorder for the mic-clash steps: each recording is one
// second of WAV, a loud tone or silence (window.__mrTone), so it decodes.
const FAKE_RECORDER = () => {
  const wav = () => {
    const rate = 8000; const n = rate; const buf = new ArrayBuffer(44 + n * 2); const v = new DataView(buf);
    const str = (o, x) => { for (let i = 0; i < x.length; i++) v.setUint8(o + i, x.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, window.__mrTone ? Math.round(12000 * Math.sin(i / 3)) : 0, true);
    return new Blob([buf], { type: 'audio/wav' });
  };
  window.__mr = { starts: 0, stops: 0 };
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
  window.MediaRecorder = class {
    constructor() { this.state = 'inactive'; this.mimeType = 'audio/wav'; }
    start() { this.state = 'recording'; window.__mr.starts += 1; }
    stop() {
      this.state = 'inactive'; window.__mr.stops += 1;
      setTimeout(() => { if (this.ondataavailable) this.ondataavailable({ data: wav() }); if (this.onstop) this.onstop(); }, 20);
    }
  };
};

await step('mic clash: recognition hears nothing while recording, so recording goes off and the same prompt is retried unscored', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, record: true, voiceStats: false, mode: 'speak', lang: 'nl' };
    st.ui = { ...st.ui, nextModifier: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.waitForFunction(() => window.__app);
  await page.evaluate(FAKE_RECORDER);
  const go = () => page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__clashPrompt = window.__clashPrompt || makePrompt('minute', nl, Math.random, {});
    window.__app.session = null;
    window.__app.go('round', { prompt: window.__clashPrompt, modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  const saved = () => page.evaluate(() => { const st = JSON.parse(localStorage.getItem('spraakwater:v1')); return { xp: st.xp || 0, rounds: (st.history || []).length, record: st.settings.record }; });
  // 1. He was silent too (the recording is silence): the usual "too short", recording stays on.
  await page.evaluate(() => { window.__speechMode = 'silent'; window.__mrTone = false; });
  await go();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.card', { hasText: 'Te weinig verstaan' }).waitFor({ timeout: 6000 });
  if (!(await saved()).record) throw new Error('a silent speaker must not switch recording off');
  // 2. The recording has sound but recognition heard nothing: a clash.
  const before = await saved();
  await page.evaluate(() => { window.__mrTone = true; });
  await go();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.mic-clash', { hasText: 'Opnemen staat nu uit; probeer het nog een keer.' }).waitFor({ timeout: 6000 });
  await shot('45c-mic-clash');
  const after = await saved();
  if (after.record !== false) throw new Error('recording should have switched itself off');
  if (after.xp !== before.xp || after.rounds !== before.rounds) throw new Error(`the empty attempt was scored: ${JSON.stringify([before, after])}`);
  // 3. Retry: the same prompt, recognition works, no recorder this time.
  const starts = await page.evaluate(() => window.__mr.starts);
  await page.evaluate(() => { window.__speechMode = 'ok'; });
  await page.waitForTimeout(600); // it takes no tap in its first half second (a late tap on Done)
  await page.getByRole('button', { name: 'Opnieuw' }).click();
  const body = await page.evaluate(() => window.__clashPrompt.body);
  await page.locator('.intro-card').waitFor();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.prompt-card', { hasText: body.slice(0, 20) }).waitFor();
  // The retry uses the drill's own timing: skip the thinking time first.
  await page.getByRole('button', { name: 'Ik ben er klaar voor' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar', exact: true }).click();
  await page.locator('.stats').first().waitFor({ timeout: 8000 });
  if ((await page.evaluate(() => window.__mr.starts)) !== starts) throw new Error('the recorder ran again after switching off');
});

await step('mic clash: on Android spoken rounds skip the recorder and Settings says why', async () => {
  const ca = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36' });
  await ca.addInitScript(FAKE_SPEECH);
  await ca.addInitScript(() => { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, settings: { record: true, voiceStats: true, mode: 'speak', lang: 'nl' }, ui: { recordAsked: false, subject: 'speak' } })); });
  const pa = await ca.newPage();
  pa.on('pageerror', onPageError);
  await pa.goto(BASE);
  await pa.waitForFunction(() => window.__app);
  await pa.evaluate(FAKE_RECORDER);
  await pa.evaluate(() => { window.__gum = 0; const md = navigator.mediaDevices; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async (c) => { window.__gum += 1; return md.getUserMedia(c); } } }); });
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  await pa.waitForTimeout(1300);
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  // This Chrome ignores start(track) (the FAKE_SPEECH engine takes no argument):
  // the first round opens the mic once to test that, closes it again and
  // keeps the guard. No recorder ran; the transcript came through.
  const gum = await pa.evaluate(() => window.__gum);
  if (gum > 1) throw new Error(`more than the one test stream was opened on Android (${gum})`);
  if (await pa.evaluate(() => window.__mr.starts)) throw new Error('the recorder ran on Android without track input');
  if (await pa.locator('.record-ask').count()) throw new Error('Android should not be asked to turn recording on');
  const verdict = await pa.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:micTrack') || 'null'));
  if (!verdict || verdict.ok !== false) throw new Error(`the test result was not kept: ${JSON.stringify(verdict)}`);
  // The next round does not test again: no mic stream at all.
  await pa.evaluate(() => { window.__gum = 0; });
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  await pa.waitForTimeout(1300);
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  if ((await pa.evaluate(() => window.__gum)) !== 0) throw new Error('the second round opened the mic again');
  await pa.evaluate(() => window.__app.go('settings'));
  await pa.locator('.mic-share-note', { hasText: 'kan je stem niet opnemen terwijl de live spraakherkenning luistert' }).waitFor();
  if ((await pa.locator('.mic-share-note').count()) !== 1) throw new Error('the Android note should show once');
  await pa.screenshot({ path: `${out}/45d-android-note.png`, fullPage: true });
  await pa.evaluate(() => window.__app.go('listenback'));
  await pa.locator('.lb-android', { hasText: 'Chrome op Android' }).waitFor({ timeout: 3000 });
  await ca.close();
});

// A Chrome whose recogniser takes a MediaStreamTrack (the Web Speech API's
// start(audioTrack)): one getUserMedia stream, its track goes to the recogniser
// (every restart) and to the MediaRecorder; an ended track throws InvalidStateError.
const FAKE_TRACK_MIC = () => {
  window.__gum = 0; window.__recTracks = []; window.__mrStreams = [];
  const track = () => ({ kind: 'audio', readyState: 'live', stop() { this.readyState = 'ended'; }, clone() { return track(); } });
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => {
    window.__gum += 1;
    const t = track(); window.__micTrack = t;
    return { getTracks: () => [t], getAudioTracks: () => [t] };
  } } });
  const Rec = window.SpeechRecognition;
  window.SpeechRecognition = class extends Rec {
    start(t) {
      if (t !== undefined) {
        if (t.kind !== 'audio' || t.readyState !== 'live') throw new DOMException('track not live', 'InvalidStateError');
        window.__recTracks.push(t);
      }
      super.start();
    }
    abort() { this.stop(); }
  };
  const MR = window.MediaRecorder;
  window.MediaRecorder = class extends MR { constructor(s) { super(s); window.__mrStreams.push(s); } };
};

await step('mic clash: on Android with track input a spoken round records AND shows the live transcript', async () => {
  const ca = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Mobile Safari/537.36' });
  await ca.addInitScript(FAKE_SPEECH);
  // Before the app loads: speech.js picks up SpeechRecognition when it is imported.
  await ca.addInitScript(FAKE_RECORDER);
  await ca.addInitScript(FAKE_TRACK_MIC);
  await ca.addInitScript(() => { window.__mrTone = true; if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, settings: { record: true, voiceStats: false, mode: 'speak', lang: 'nl' }, ui: { recordAsked: true, subject: 'speak' } })); });
  const pa = await ca.newPage();
  pa.on('pageerror', onPageError);
  await pa.goto(BASE);
  await pa.waitForFunction(() => window.__app);
  await pa.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
  });
  await pa.getByRole('button', { name: 'Start' }).click();
  // The live transcript shows while the recorder runs.
  await pa.locator('.live', { hasText: 'Um so I think' }).waitFor({ timeout: 4000 });
  const mid = await pa.evaluate(() => ({ starts: window.__mr.starts, gum: window.__gum }));
  if (mid.starts !== 1) throw new Error(`the recorder did not run (${mid.starts})`);
  await pa.waitForTimeout(1300); // the fake session ends and the recogniser restarts
  await pa.getByRole('button', { name: 'Klaar' }).click();
  await pa.locator('.stats').first().waitFor({ timeout: 8000 });
  const r = await pa.evaluate(() => ({
    gum: window.__gum,
    tracks: window.__recTracks.length,
    same: window.__recTracks.every((t) => t === window.__micTrack),
    recorderStream: window.__mrStreams.length === 1 && window.__mrStreams[0].getAudioTracks()[0] === window.__micTrack,
    ended: window.__micTrack.readyState,
    verdict: JSON.parse(localStorage.getItem('spraakwater:micTrack') || 'null'),
    record: JSON.parse(localStorage.getItem('spraakwater:v1')).settings.record,
  }));
  if (r.gum !== 1) throw new Error(`expected one mic stream, got ${r.gum}`);
  if (r.tracks < 2 || !r.same) throw new Error(`the recogniser should get the same track on every (re)start: ${JSON.stringify(r)}`);
  if (!r.recorderStream) throw new Error('the recorder should record the same stream');
  if (r.ended !== 'ended') throw new Error('the mic should be released after the round');
  if (!r.verdict || r.verdict.ok !== true) throw new Error(`verdict ${JSON.stringify(r.verdict)}`);
  if (r.record !== true) throw new Error('recording should stay on');
  await pa.locator('audio').waitFor({ state: 'attached', timeout: 3000 });
  if (await pa.locator('.mic-clash').count()) throw new Error('no clash expected');
  await pa.screenshot({ path: `${out}/45e-android-track.png`, fullPage: true });
  await pa.evaluate(() => window.__app.go('settings'));
  await pa.locator('.toggle, label', { hasText: 'Audio opnemen' }).first().waitFor();
  if (await pa.locator('.mic-share-note').count()) throw new Error('no Android caveat where sharing works');
  await ca.close();
});

group('drills 4', { round: true });
await step('a double tap on rehearse starts the rehearsal once', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    st.events = [{ id: 'dt', type: 'client', date: '2099-01-02', text: 'Dubbel getikt', reflection: null, shareWithCoach: true }];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  const rounds = await page.evaluate(async () => {
    const { startRehearsal } = await import('./src/ui/realweek.js');
    let n = 0;
    const go = window.__app.go.bind(window.__app);
    window.__app.go = (screen, params) => { if (screen === 'round') n += 1; return go(screen, params); };
    const ev = window.__app.state.events[0];
    const before = window.__hqCount || 0;
    await Promise.all([startRehearsal(window.__app, ev), startRehearsal(window.__app, ev)]);
    window.__app.go = go;
    return { n, requests: (window.__hqCount || 0) - before };
  });
  if (rounds.n !== 1 || rounds.requests !== 1) throw new Error(`rehearsal: ${JSON.stringify(rounds)}`);
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('story frame shows Hook, Detail, Question back', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.drillLevels.frame = 1;
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { challengePrompt } = await import('./src/core/share.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: challengePrompt({ drill: 'frame', promptId: 'frame:f37' }, nl), modifier: null });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.prompt-card .chip', { hasText: 'Vraag terug' }).waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('under pressure: interruption, then a checklist on the reply', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    const p = makePrompt('pressure', nl, Math.random, {});
    p.extra.itemS = [3, 4];
    window.__app.session = null;
    window.__app.go('round', { prompt: p, modifier: null });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.cue-text.interrupt').waitFor({ timeout: 20000 });
  await shot('48-pressure');
  await seeCard(page, '.pressure-card', { timeout: 30000 });
  if ((await page.locator('.pressure-card p').count()) < 4) throw new Error('checklist missing');
  await shot('49-pressure-feedback');
});

await step('shadow the stronger version, then say it in your own words', async () => {
  await page.goto(BASE);
  await page.evaluate(async () => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.settings = { ...st.settings, apiKey: 'sk-test' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.evaluate(async () => {
    const { makePrompt } = await import('./src/core/lesson.js');
    const { default: nl } = await import('./src/content/prompts.nl.js');
    window.__app.session = null;
    window.__app.go('round', { prompt: makePrompt('minute', nl, Math.random, {}), modifier: null, timing: { prepS: 0, answerS: 30, questions: 1 } });
  });
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  // First his own fix, then the card turns to the stronger version.
  await seeCard(page, '.self-q');
  await page.locator('.self-q input').fill('begin met mijn punt');
  await shot('51-self-fix');
  await page.getByRole('button', { name: 'Toon de sterkere versie' }).click();
  await page.locator('.self-fix', { hasText: 'begin met mijn punt' }).waitFor();
  await page.getByRole('button', { name: /Naspreken/ }).click();
  const fix = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).history[0].selfFix);
  if (fix !== 'begin met mijn punt') throw new Error(`selfFix not stored: ${fix}`);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('.shadow-model').waitFor();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  if (await page.locator('.shadow-model').isVisible()) throw new Error('model should be hidden while he repeats it');
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.shadow-card');
  if (await page.locator('.coach-card').count()) throw new Error('shadow rounds should not call the coach');
  await shot('50-shadow');
  await page.getByRole('button', { name: /Nu in je eigen woorden/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const readyOwn = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await readyOwn.isVisible().catch(() => false)) await readyOwn.click();
  await page.locator('.phase-label.go').waitFor({ timeout: 20000 });
  await page.waitForTimeout(1300);
  await page.getByRole('button', { name: 'Klaar' }).click();
  await seeCard(page, '.compare-card');
  await page.locator('.compare-card', { hasText: 'Vorige → nu' }).waitFor();
});

await step('friend rates a round through links and it shows on Progress', async () => {
  // The friend: a fresh phone, no stored state, no onboarding.
  const c3 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p3 = await c3.newPage();
  p3.on('console', (m) => m.type() === 'error' && errors.push(`friend page: ${m.text()}`));
  await p3.goto(`${BASE}?r=prep.opinion:o07.nl.abc123`);
  await p3.locator('main.screen.friendrate').waitFor({ timeout: 5000 });
  if (p3.url().includes('?r=')) throw new Error('rate query should be cleared');
  const body = (await p3.locator('.friendrate .prompt-main').textContent()).trim();
  if (!body) throw new Error('friend page shows no prompt');
  if ((await p3.locator('.friend-row').count()) !== 3) throw new Error('expected three score rows');
  await p3.getByRole('button', { name: 'Duidelijk: 4 van 5' }).click();
  await p3.getByRole('button', { name: 'Gestructureerd: 3 van 5' }).click();
  await p3.getByRole('button', { name: 'Zelfverzekerd: 5 van 5' }).click();
  const line = '<img src=x onerror=alert(1)> Sterk begin — “top” 😅';
  await p3.getByLabel('Eén zin voor hem of haar (optioneel)').fill(line);
  await p3.getByRole('button', { name: 'Verstuur mijn beoordeling' }).click();
  const link = (await p3.locator('.friend-link').textContent()).trim();
  if (!link.includes('?rr=abc123.4.3.5.')) throw new Error(`answer link: ${link}`);
  const friendText = await p3.evaluate(() => document.body.innerText);
  if (/\b(null|undefined|NaN)\b/.test(friendText)) throw new Error('stray null/undefined/NaN on the friend page');
  const friendStored = await p3.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1') || '{}').onboarded === true);
  if (friendStored) throw new Error('the friend must not be marked onboarded');
  await p3.screenshot({ path: `${out}/48-friend-rate.png`, fullPage: true });
  await c3.close();

  // Back on his phone: a link that doesn't match a request is refused.
  await page.goto(`${BASE}?rr=zzz999.4.3.5.`);
  await page.locator('.toast', { hasText: 'hoort niet bij een verzoek' }).waitFor({ timeout: 3000 });
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.friendAsks = { abc123: { promptId: 'opinion:o07', drill: 'prep', ts: Date.now() } };
    st.friendRatings = {};
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(link);
  await page.locator('.toast', { hasText: 'Een vriend heeft je ronde beoordeeld' }).waitFor({ timeout: 3000 });
  if (page.url().includes('?rr=')) throw new Error('answer query should be cleared');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).friendRatings.abc123);
  if (!stored || stored.line !== line || stored.clear !== 4) throw new Error(`stored: ${JSON.stringify(stored)}`);
  if ((await page.locator('img[src="x"]').count()) !== 0) throw new Error('friend line must never become HTML');
  await page.getByRole('button', { name: /Voortgang/ }).click();
  await page.locator('.calib-card', { hasText: 'Vrienden (1): duidelijk 4 · structuur 3 · zelfverzekerd 5' }).waitFor();
  // The friend's line is shown, as literal text: the <img> must not become an element.
  await page.locator('.friend-line', { hasText: '<img src=x onerror=alert(1)> Sterk begin' }).waitFor();
  if ((await page.locator('.calib-card img').count()) !== 0) throw new Error('friend line rendered as HTML');
  await page.locator('.calib-card').scrollIntoViewIfNeeded();
  await shot('49b-friend-calib');
});

group('mastery', { round: true });
await step('mastery: three good rounds on different days show "Beheerst"', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const good = [1, 2, 3].map((d) => ({ ...base, ts: Date.now() - d * 86400000, drill: 'explain', rating: 5, promptId: `concept:c0${d}` }));
    st.history = [...good, ...st.history];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.drill-explain .mastery.m-own', { hasText: 'Beheerst' }).waitFor();
  await page.locator('.drill-explain').scrollIntoViewIfNeeded();
  await shot('52-mastery');
});

await step('today card recommends one round; a drill group folds away and remembers it', async () => {
  await page.goto(BASE);
  await page.locator('.today-card .today-what').waitFor();
  await page.locator('details.group-basics > summary').click();
  // The toggle event fires just after the click: wait for the saved state.
  await page.waitForFunction(() => { const g = JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups; return Array.isArray(g) && !g.includes('basics'); }, null, { timeout: 3000 });
  if (await page.locator('.drill-minute').isVisible()) throw new Error('drills still visible with their group closed');
  if (!(await page.locator('.drill-prep').isVisible())) throw new Error('closing one group closed another');
  await shot('53-today');
  await page.locator('details.group-basics > summary').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.drillGroups.includes('basics'), null, { timeout: 3000 });
  await page.locator('.today-go').click();
  await page.locator('.intro-card').waitFor();
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('your words: filler movers and a vague-word swap on Progress, vague words marked in feedback', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const base = st.history[0];
    const w = (n) => Array(n).fill('woord').join(' ');
    const mk = (days, transcript, fillers, lang = 'nl') => ({ ...base, ts: Date.now() - days * 86400000, lang, transcript,
      metrics: { ...base.metrics, words: transcript.split(' ').length, fillers } });
    st.history = [
      mk(1, `${w(96)} ding ding dingen heel`, { eh: 2, dus: 4, nou: 1 }),
      mk(20, w(100), { eh: 6, dus: 4, nou: 3 }),
      mk(2, 'the thing thing thing stuff', { um: 9 }, 'en'),
      ...st.history,
    ];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.getByRole('button', { name: /Voortgang/ }).click();
  const card = page.locator('.words-card');
  await card.waitFor();
  await card.locator('.week-row', { hasText: '“eh”' }).filter({ hasText: '▼' }).waitFor();
  await card.locator('.words-vague', { hasText: '“ding”' }).waitFor();
  await card.getByText('noem het ding').waitFor();
  await card.getByText('Spraakherkenning mist soms stopwoorden').waitFor();
  if (await card.getByText('thing').count()) throw new Error('English vague word shown on the Dutch card');
  await card.scrollIntoViewIfNeeded();
  await shot('53b-your-words');
  // A typed round with vague and repeated words.
  await page.goto(BASE);
  await page.locator('.drill-minute').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  const ready = page.getByRole('button', { name: 'Ik ben er klaar voor' });
  if (await ready.isVisible().catch(() => false)) await ready.click();
  await page.locator('textarea').fill('Het proces is een <b>ding</b>. Het proces moet sneller, eh, en het proces wordt dan sneller. Dat ding is best wel sneller, gewoon. Dingetje.');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.locator('.transcript').first().waitFor();
  const vague = await page.locator('.transcript .vague').allInnerTexts();
  if (vague.join('|') !== 'ding|ding|best wel') throw new Error(`vague marks: ${vague.join('|')}`);
  const marks = await page.locator('.transcript mark').allInnerTexts();
  if (marks.join('|') !== 'eh|gewoon') throw new Error(`filler marks: ${marks.join('|')}`);
  if (await page.locator('.transcript b').count()) throw new Error('transcript was interpreted as HTML');
  await page.locator('.leaning', { hasText: 'Je leunt op: proces ×3, sneller ×3' }).waitFor();
  await page.locator('.transcript').first().scrollIntoViewIfNeeded();
  await shot('54-vague-feedback');
});

await step('skills used in real life: chips on the reflection, counts on the weekly reset', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const d = new Date(Date.now() - 86400000);
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    st.events = [{ id: 'sk1', type: 'client', date: day, text: 'Klantgesprek over de 5S-audit', reflection: null }];
    // Only one skill-mapped round this week, so the card's top 3 does not depend on earlier steps.
    st.history = [{ ...st.history[0], drill: 'frame', ts: Date.now() - 3600000 }, ...st.history.filter((e) => !['frame', 'followUp', 'pressure', 'pause'].includes(e.drill))];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.rw-card').click();
  await page.locator('.rw-reflect .rate-btn').nth(3).click();
  await page.locator('.rw-reflect .fc-back').waitFor();
  await page.waitForTimeout(600);
  await page.locator('.skill-chip', { hasText: 'Spreekstructuren' }).click();
  await page.locator('.skill-chip', { hasText: 'Doorvragen' }).click();
  await page.locator('.skill-chip', { hasText: 'Doorvragen' }).click(); // tap again: off
  await page.locator('.skill-chip', { hasText: 'Iets anders' }).click();
  if (await page.locator('.skill-chip[aria-pressed="true"]').count() !== 2) throw new Error('chip toggle state');
  await shot('55-reflect-skills');
  // A mis-tap is put right: back to the front, another number, the skills stay.
  await page.locator('.rw-reflect .turn-change').click();
  await page.locator('.rw-reflect .fc-front .rate-btn').first().waitFor();
  await page.waitForTimeout(600); // a tap during the turn is dropped
  await page.locator('.rw-reflect .fc-front .rate-btn').nth(4).click();
  await page.locator('.rw-reflect .fc-back .fc-title', { hasText: '5 van 5' }).waitFor();
  if (await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).events.find((e) => e.id === 'sk1').reflection.rating) !== 5) throw new Error('the change was not stored');
  const skills = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).events.find((e) => e.id === 'sk1').reflection.skills);
  if (skills.join(',') !== 'frame,other') throw new Error(`stored skills: ${skills}`);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.weekly = { week: '2000-W01', focus: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  const card = page.locator('.screen.weekly .skill-use');
  await card.waitFor();
  await card.locator('.skill-use-line', { hasText: /Spreekstructuren: \d+× geoefend, 1× echt gebruikt/ }).waitFor();
  await card.locator('.skill-use-line', { hasText: 'Iets anders: 1× echt gebruikt' }).waitFor();
  if (await card.locator('.skill-use-line').count() > 3) throw new Error('more than three lines');
  await shot('56-weekly-skills');
  await page.locator('.week-card-look .reel-next').click();
  await page.getByRole('button', { name: /Laat het meebewegen/ }).click();
  await page.locator('.week-card-pick .fc-back .fc-title', { hasText: 'Gekozen: Laat het meebewegen' }).waitFor();
  await page.waitForTimeout(600);
  await page.locator('.week-done').click();
  await page.locator('.btn-hero').waitFor();
});

await step('today card nudges toward a real-life skill not used lately', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    const day = (n) => { const d = new Date(Date.now() - n * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const ev = (id, n, skills) => ({ id, type: 'team', date: day(n), text: 'x', reflection: { rating: 4, next: '', skills } });
    st.events = [ev('n1', 1, ['frame']), ev('n2', 3, ['pressure', 'pause'])];
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('.today-nudge', { hasText: 'Doorvragen' }).waitFor();
  await shot('57-today-nudge');
});

group('typing');
await step('situation finder and a first-time tip on the intro', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    st.ui = { ...(st.ui || {}), tipsSeen: {} };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.goto(BASE);
  await page.locator('details.finder > summary').click();
  await page.locator('.finder-row', { hasText: 'Klant gaat tegen je idee in' }).waitFor();
  await shot('57-finder');
  await page.locator('.finder-row', { hasText: 'Klant gaat tegen je idee in' }).getByRole('button', { name: /PREP/ }).click();
  await page.locator('details.tip[open]').waitFor();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.locator('details.tip[open]').waitFor(); // stays open after the redraw
  await shot('58-tip');
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await page.locator('.drill-prep').click();
  if (await page.locator('details.tip[open]').count()) throw new Error('tip should be folded the second time');
  await page.getByRole('button', { name: 'Sluiten' }).click();
});

await step('too-short answer offers retry', async () => {
  await page.goto(BASE);
  await page.locator('.drill-rapid').click();
  await page.getByRole('radio', { name: /Typen/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.locator('textarea').fill('ja');
  await page.getByRole('button', { name: 'Klaar' }).click();
  await page.getByRole('button', { name: 'Opnieuw' }).waitFor();
  await shot('07-too-short');
});

await step('english + progress + settings', async () => {
  await page.goto(BASE);
  await page.getByRole('button', { name: /Instellingen/ }).click();
  await page.getByRole('button', { name: /English/ }).click();
  await page.getByText('Settings', { exact: false }).first().waitFor();
  await shot('08-settings');
  await page.getByRole('button', { name: /Progress/ }).click();
  await page.locator('.spark').first().waitFor();
  await shot('09-progress');
});

// v9: a separate context per feature, seeded from scratch, so the steps above keep their state.
async function v9Context(seed = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { subject: 'eng' }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled' });
  };
  const dark = async (n, redraw) => {
    await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
    await redraw();
    await shotP(n);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  };
  return { c, p, shotP, dark };
}
const yesterdayKey = () => { const d = new Date(Date.now() - 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// Answers the visible quiz question correctly from the lesson file.
async function answerRight(pg, lesson, scope = '.quiz-card') {
  const text = (await pg.locator(`${scope} .quiz-q`).innerText()).trim();
  const q = (lesson.quiz || lesson.recall).find((x) => x.q.trim() === text);
  if (!q) throw new Error(`question not in lesson: ${text}`);
  await answerQ(pg, q, { scope });
  return q;
}

group('plan');
await step('use it this week: plan at lesson end, check back two days later', async () => {
  // A speaking round today, so the start screen suggests Engineering.
  const round = await page.evaluate(() => ((JSON.parse(localStorage.getItem('spraakwater:v1')) || {}).history || [])[0]);
  const r0 = round || { ts: Date.now(), drill: 'minute', promptId: 'topic:t1', metrics: { words: 50, fillerRate: 2 } };
  const { c, p, shotP, dark } = await v9Context();
  await p.locator('.course-today .today-go').waitFor();
  await p.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.takt' }));
  await p.locator('.pre-card').waitFor();
  const lesson = await playLesson(p, 'eng', 'flow', 'eng.flow.takt');
  await onePrimary(p, 'lesson done with the plan field');
  await openMore(p);
  await p.locator('.plan-card .plan-input').fill('Als de planner maandag de takt noemt, dan vraag ik hoe die berekend is.');
  await shotP('90-plan-field');
  await p.locator('.lesson-done .btn', { hasText: 'Terug naar de cursus' }).click();
  await p.locator('.course-home').waitFor();
  let st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (!st.courses.eng.plans[0] || !st.courses.eng.plans[0].text.startsWith('Als de planner')) throw new Error('plan not saved');
  if (st.xp !== 20) throw new Error(`a plan gave XP: ${st.xp}`);
  // Four days later: the plan is due.
  await p.evaluate(([r, y]) => {
    const s = JSON.parse(localStorage.getItem('spraakwater:v1'));
    s.courses.eng.plans[0].due = y;
    s.courses.eng.sessions = s.courses.eng.sessions.map((x) => ({ ...x, day: y }));
    s.history = [{ ...r, ts: Date.now() }];
    s.ui = { ...s.ui, subject: 'start' };
    localStorage.setItem('spraakwater:v1', JSON.stringify(s));
  }, [r0, yesterdayKey()]);
  await p.reload();
  // The start screen never opens the follow-up itself (it shows lessons); the subject's home does.
  await p.locator('.start-next').waitFor();
  if (await p.locator('.start-next', { hasText: 'Je wilde dit gebruiken' }).count()) throw new Error('the start screen shows the follow-up');
  await p.locator('.start-tile-eng').click();
  await p.locator('.course-eng .course-today[data-reason="apply"] .strip-kicker', { hasText: 'Je wilde dit gebruiken' }).waitFor();
  await p.locator('.course-eng .today-go').click();
  await p.locator('.screen.apply .deck-top .plan-text', { hasText: 'Als de planner' }).waitFor();
  await noPrimary(p, 'apply: three taps, nothing filled');
  await shotP('91-apply');
  await dark('91-apply-dark', async () => {
    await p.evaluate(() => { const s = window.__app.state; window.__app.go('apply', { subject: 'eng', planId: s.courses.eng.plans[0].id }); });
    await p.locator('.screen.apply .plan-text').waitFor();
  });
  const stored = () => p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.plans[0]);
  // Leaving the check-back without an answer counts as "ask me later", so it can't come back daily.
  if (((await stored()).asked || 0) < 1) throw new Error('leaving the check-back unanswered did not count as asked');
  // The tap is the answer (a double tap is one answer) and the card turns; nothing on the front waits for a button.
  await p.locator('.screen.apply .deck-top .opt', { hasText: 'Deels' }).dblclick();
  if ((await stored()).outcome.used !== 'partly') throw new Error(`not stored at the tap: ${JSON.stringify(await stored())}`);
  await p.locator('.screen.apply .deck-top .fc-back .fc-title', { hasText: 'Je koos: Deels' }).waitFor();
  await p.locator('.apply-note').fill('Gevraagd, bleek bruto tijd.');
  await noPrimary(p, 'apply after the choice');
  await p.locator('.screen.apply .deck-top .reel-next').click();
  await p.locator('.screen.apply .deck-top .quiz-card').waitFor();
  if ((await stored()).outcome.note !== 'Gevraagd, bleek bruto tijd.') throw new Error('the line is not stored when he moves on');
  await noPrimary(p, 'apply question');
  await answerRight(p, lesson, '.screen.apply .deck-top .quiz-card');
  await p.locator('.screen.apply .deck-top .fc-back').waitFor();
  await p.locator('.screen.apply .deck-top .reel-next').click();
  await p.locator('.screen.apply .deck-top.apply-done').waitFor();
  await noPrimary(p, 'apply done');
  await shotP('91-apply-done');
  // The phone's back button leaves as the cross does.
  await p.goBack();
  await p.locator('.course-home').waitFor();
  st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const plan = st.courses.eng.plans[0];
  if (!plan.outcome || plan.outcome.used !== 'partly' || plan.outcome.note !== 'Gevraagd, bleek bruto tijd.') throw new Error(`outcome: ${JSON.stringify(plan.outcome)}`);
  if (st.xp !== 20) throw new Error(`the check-back gave XP: ${st.xp}`);
  await p.evaluate(() => window.__app.setSubject('eng'));
  await p.locator('.course-today').waitFor();
  if ((await p.locator('.course-today').innerText()).includes('Je wilde dit gebruiken')) throw new Error('Today is still the plan');
  await c.close();
});

group('meeting');
await step('before the meeting: event with a topic offers a refresh', async () => {
  const later = new Date(Date.now() + 9 * 86400000);
  const laterKey = `${later.getFullYear()}-${String(later.getMonth() + 1).padStart(2, '0')}-${String(later.getDate()).padStart(2, '0')}`;
  const lid = 'eng.gridbasics.basics';
  const { c, p, shotP, dark } = await v9Context({
    xp: 20,
    courses: { eng: { lessons: { [lid]: { read: 1, passed: 1 } }, sessions: [] }, pm: { lessons: {}, sessions: [] } },
    courseReviews: Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|${lid}#r${i}`, { box: 2, due: laterKey, lesson: lid, subject: 'eng' }])),
  });
  const lesson = await p.evaluate(async (id) => (await import('/src/content/courses/eng/gridbasics.nl.js')).default.lessons.find((l) => l.id === id), lid);
  await p.locator('.course-today').waitFor();
  await p.evaluate(() => window.__app.go('realweek'));
  await p.locator('.realweek .text-input').waitFor();
  await onePrimary(p, 'real week form');
  const tomorrow = new Date(Date.now() + 86400000);
  await p.locator('.realweek input[type="date"]').fill(`${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`);
  await p.locator('.realweek .text-input').fill('Netcongestie-overleg bij Enexis');
  await p.locator('details.rw-topic > summary').click();
  await p.locator('.rw-topic-select').selectOption('eng.gridbasics');
  await onePrimary(p, 'real week form with the topic open');
  await shotP('92-event-topic');
  await p.getByRole('button', { name: /Toevoegen/ }).click();
  await p.locator('.rw-refresh', { hasText: 'Het elektriciteitsnet' }).waitFor();
  await onePrimary(p, 'real week with an event');
  const st0 = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (JSON.stringify(st0.events[0].topics) !== '["eng.gridbasics"]') throw new Error(`topics: ${JSON.stringify(st0.events[0].topics)}`);
  await p.evaluate(() => window.__app.go('home'));
  await p.locator('.course-today', { hasText: 'Voor Netcongestie-overleg bij Enexis' }).waitFor();
  await shotP('93-prep-today');
  await dark('93-prep-today-dark', async () => {
    await p.evaluate(() => window.__app.go('home'));
    await p.locator('.course-today', { hasText: 'Voor Netcongestie' }).waitFor();
  });
  await p.locator('.course-today .today-go').click();
  await p.locator('.screen.due .quiz-card').waitFor();
  // The prep set is up to five questions (every recall question of the lesson counts, not just the four seeded ones).
  for (let i = 0; i < 5 && !(await p.locator('.due-done').count()); i++) {
    await p.locator('.screen.due .quiz-card').waitFor();
    // The prep set draws from every recall question of the lesson, so it holds the new kinds (select all,
    // match pairs, ...) too: those have options AND a Controleer button by design (v18 F1). Only a plain
    // choice question must show no filled button next to its options.
    const kind = await p.locator('.screen.due .quiz-card [class*="kind-"]').count();
    if (!(await p.locator('.screen.due .opt').count()) || kind) await onePrimary(p, 'prep due screen');
    else if (await p.locator('.btn-primary:visible').count()) throw new Error('prep: filled button next to the options');
    await answerRight(p, lesson, '.screen.due .quiz-card');
    await dueNext(p);
  }
  await p.locator('.due-done.deck-top').waitFor();
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if (JSON.stringify(st.courses.eng.prepped) !== JSON.stringify([st.events[0].id])) throw new Error(`prepped: ${JSON.stringify(st.courses.eng.prepped)}`);
  if (Object.values(st.days).reduce((a, b) => a + b, 0) !== 1) throw new Error('a prep session counts once');
  await p.locator('.due-done .due-back').click();
  await p.locator('.course-today').waitFor();
  if ((await p.locator('.course-today').innerText()).includes('Voor Netcongestie')) throw new Error('Today still offers the refresh');
  await c.close();
});

group('hint');
await step('hint: the sure/guess control is gone; one hint per question; correct after a hint does not climb', async () => {
  const lid = 'eng.flow.changeover';
  const { c, p, shotP, dark } = await v9Context();
  await p.locator('.course-today').waitFor();
  // The second micro lesson: a choice (r0), then a match (c1).
  const lesson = await openAtPart(p, 'eng', 'flow', lid, 1);
  const [q1, q2, ...more] = await partQuizOf(p, 'eng', 'flow', lid, 1);
  if (q1.kind || q2.kind !== 'match' || more.length) throw new Error('the questions of this micro lesson changed: pick another');
  await readPart(p, lesson, 1);
  // Q1 (a choice): no "Ik weet het / Ik gok" control; a secondary Hint button.
  await p.locator('.quiz-card .quiz-hint-btn', { hasText: 'Hint' }).waitFor();
  if (await p.locator('.guess-row, .guess-sure, .guess-toggle').count()) throw new Error('the sure/guess control is still there');
  if (await p.locator('.quiz-card .quiz-hint-btn.btn-primary').count()) throw new Error('Hint must not be the primary button');
  if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz: filled button next to the options and the hint');
  await p.locator('.quiz-card .quiz-hint-btn').click();
  await p.locator('.quiz-card .quiz-hint.on', { hasText: 'Deze valt af' }).waitFor();
  if (await p.locator('.quiz-card .quiz-hint-btn').count()) throw new Error('a hint can be used once: the button should be gone');
  const struck = p.locator('.quiz-card .opt.struck');
  if (await struck.count() !== 1) throw new Error(`expected one struck option, got ${await struck.count()}`);
  if (!(await struck.isDisabled())) throw new Error('the struck option can still be tapped');
  if ((await struck.innerText()).trim() === q1.answer) throw new Error('the hint struck the right answer');
  if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz with a hint: filled button next to the options');
  await shotP('94-quiz-hint');
  await dark('94-quiz-hint-dark', async () => { await p.locator('.quiz-card .quiz-hint.on').waitFor(); });
  await answerQ(p, q1);
  // Q2 (match pairs): a fresh question has its own Hint again; one filled button; answer wrong without a hint.
  await p.locator('.quiz-card .quiz-progress', { hasText: '2/' }).waitFor();
  await p.locator('.quiz-card .quiz-hint-btn').waitFor();
  if (await p.locator('.quiz-card .quiz-hint.on').count()) throw new Error('the hint of Q1 carried over to Q2');
  await onePrimary(p, 'quiz card with the hint button');
  await answerQ(p, q2, { wrong: true });
  await p.locator('.quiz-review').waitFor();
  if (await p.locator('.review-row.hinted').count() !== 1) throw new Error('expected one hinted question in the review');
  await p.locator('.review-row.hinted.ok .hint-mark', { hasText: 'Met een hint' }).waitFor();
  await onePrimary(p, 'quiz review with a hinted question');
  await shotP('95-hint-review');
  await dark('95-hint-review-dark', async () => { await p.locator('.quiz-review').waitFor(); });
  await p.locator('.quiz-review .btn-primary').click();
  await answerQ(p, q2);
  await p.locator('.quiz-review .btn-primary').click();
  // The other micro lessons without a hint, for the comparison: r1 missed, r4 right.
  await p.locator('.part-finish .part-next-btn').click();
  await playParts(p, 'eng', 'flow', lesson, 2, [], { miss: true });
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const box = (ref) => (st.courseReviews[`nl|${lid}#${ref}`] || {}).box;
  // Correct after a hint: box 1 (no climb); wrong: box 1; correct without a hint: box 2.
  if (box('r0') !== 1 || box('r1') !== 1 || box('r4') !== 2) throw new Error(`boxes: ${['r0', 'r1', 'r4'].map(box)}`);
  // Back after a long break: a question due 90 days ago is still in the queue.
  const old = new Date(Date.now() - 90 * 86400000);
  const oldKey = `${old.getFullYear()}-${String(old.getMonth() + 1).padStart(2, '0')}-${String(old.getDate()).padStart(2, '0')}`;
  await p.evaluate(([k, d]) => {
    const s = JSON.parse(localStorage.getItem('spraakwater:v1'));
    s.courseReviews = { [k]: { box: 3, due: d, lesson: 'eng.flow.takt', subject: 'eng' } };
    localStorage.setItem('spraakwater:v1', JSON.stringify(s));
  }, ['nl|eng.flow.takt#r1', oldKey]);
  await p.reload();
  await p.locator('.due-card', { hasText: '1' }).click();
  const takt = await p.evaluate(async () => (await import('/src/content/courses/eng/flow.nl.js')).default.lessons.find((l) => l.id === 'eng.flow.takt'));
  await p.locator('.screen.due .quiz-q', { hasText: takt.recall[1].q.trim().slice(0, 30) }).waitFor();
  await c.close();
});

group('layout');
await step('layout: each home at 390 px in light and dark, one primary, bands, tracks and the Spreken height', async () => {
  // The weekend boss card (Fri-Sun, one per week) adds about 100 px, so the Spreken height is measured with this week's
  // boss round done (the same on every weekday) and, separately, with the card showing when the day allows it.
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'start' }, history: [{ drill: 'boss', ts: Date.now() }] });
  const ready = { start: '.start-next', speak: '.today-card .today-go', eng: '.course-eng .theme-grid', pm: '.course-pm .theme-grid' };
  for (const sub of ['start', 'speak', 'eng', 'pm']) {
    const redraw = async () => { await p.evaluate((x) => window.__app.setSubject(x), sub); await p.locator(ready[sub]).first().waitFor(); };
    await redraw();
    const filled = sub === 'start' ? onePrimary : noPrimary; // a subject page is cards: nothing filled
    await filled(p, `${sub} home`);
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > 390);
    if (wide) throw new Error(`${sub} home scrolls sideways at 390 px`);
    await shotP(`98-home-${sub}`);
    await dark(`98-home-${sub}-dark`, redraw);
    await filled(p, `${sub} home (dark)`);
  }
  // Spreken with every group closed: the strip, the five module cards and the bands.
  await p.evaluate(() => window.__app.setSubject('speak'));
  await p.locator('.today-card .today-go').waitFor();
  if (await p.locator('details.drill-group[open]').count()) throw new Error('groups open by default');
  const tall = await p.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  if (tall > SPEAK_TALL) throw new Error(`Spreken home is ${tall.toFixed(2)} screens tall`);
  // Fri-Sun with the boss card still open: that one extra card may add at most 0.2 screen.
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); s.history = []; localStorage.setItem('spraakwater:v1', JSON.stringify(s)); });
  await p.reload();
  await p.locator('.today-card .today-go').waitFor();
  const tallBoss = await p.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  if (tallBoss > SPEAK_TALL + 0.2) throw new Error(`Spreken home with the boss card is ${tallBoss.toFixed(2)} screens tall`);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('spraakwater:v1')); s.history = [{ drill: 'boss', ts: Date.now() }]; localStorage.setItem('spraakwater:v1', JSON.stringify(s)); });
  await p.reload();
  await p.locator('.today-card .today-go').waitFor();
  // The next round is on top, then the module cards; the quests fold comes last in Vandaag. Terugluisteren is in the last band.
  const top = await p.evaluate(() => [...document.querySelector('.speak-home').children].map((e) => e.className));
  const at = (re) => top.findIndex((c) => re.test(c));
  if (!(at(/today-card/) < at(/theme-stage/) && at(/theme-stage/) < at(/^bands/))) throw new Error(`Spreken order: ${top.join(' | ')}`);
  const order = await p.locator('.band-today > *').evaluateAll((els) => els.map((e) => e.className));
  if (!order[order.length - 1].includes('quest-card')) throw new Error(`Vandaag order: ${order.join(' | ')}`);
  await p.locator('.band-real .lb-entry').waitFor();
  // Course homes: one card per zone of the map, in the order of the fields; turned, it lists that field's modules.
  const themeCards = async (subject) => {
    await p.evaluate((x) => window.__app.setSubject(x), subject);
    await p.locator(`.course-${subject} .theme-grid`).waitFor();
    const want = await p.evaluate(async (s) => { const [{ mapFor }, { FIELDS }] = await Promise.all([import('/src/content/courses/maps/index.js'), import('/src/content/courses/index.js')]);
      const zones = mapFor(s).zones.map((z) => z.field);
      return FIELDS.filter((f) => zones.includes(f.id)).map((f) => ({ id: f.id, n: f.modules.length })); }, subject);
    const got = [];
    for (let i = 0; i < want.length; i++) {
      const card = p.locator(`.course-${subject} .theme-card`).nth(i);
      const id = await card.getAttribute('data-theme-id');
      await card.click();
      await p.locator(`.course-${subject} .theme-back`).waitFor();
      got.push({ id, n: await p.locator(`.course-${subject} .theme-row`).count() });
      await p.locator(`.course-${subject} .theme-turn`).click();
      await p.locator(`.course-${subject} .theme-grid`).waitFor();
    }
    if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${subject} cards ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
  };
  await themeCards('eng');
  await p.locator('.subject-quiet .glossary-entry').waitFor();
  if (await p.locator('.subject-page .rw-entry').count()) throw new Error('My real week is still on the subject page');
  await themeCards('pm');
  await p.locator('.course-pm .theme-card').last().click();
  await p.locator('.course-pm .theme-back').waitFor();
  await shotP('98-home-pm-card-turned');
  await c.close();
});

group('polish 1');
await step('polish: the real week from Settings only; welcome text; settings order; page language', async () => {
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'start' } });
  if (await p.evaluate(() => document.documentElement.lang) !== 'nl') throw new Error('html lang is not nl');
  await p.locator('.start-tile').nth(3).waitFor();
  if (await p.locator('.start .rw-entry').count()) throw new Error('My real week is still on the start screen');
  await onePrimary(p, 'start screen');
  // Its quiet way in is under Settings, Practice.
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.settings .rw-entry', { hasText: 'Mijn echte week' }).waitFor();
  await p.locator('.settings .rw-entry').scrollIntoViewIfNeeded();
  await shotP('96-settings-realweek-entry');
  await dark('96-settings-realweek-entry-dark', async () => { await p.evaluate(() => window.__app.go('settings')); await p.locator('.settings .rw-entry').waitFor(); });
  await p.locator('.settings .rw-entry').click();
  await p.locator('main.screen.realweek').waitFor();
  for (const sub of ['eng', 'pm']) {
    await p.evaluate((x) => window.__app.setSubject(x), sub);
    await p.locator(`.course-${sub} .glossary-entry`).waitFor();
    if (await p.locator(`.course-${sub} .rw-entry`).count()) throw new Error(`My real week is still on the ${sub} home`);
    await noPrimary(p, `course home ${sub}`);
  }
  await shotP('97-course-quick-row');
  // Settings: sync above the coach and the key.
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.settings-group').first().waitFor();
  const order = await p.locator('[data-section]').evaluateAll((els) => els.map((e) => e.dataset.section));
  if (order.indexOf('sync') < 0 || order.indexOf('sync') > order.indexOf('coach')) throw new Error(`settings order: ${order}`);
  await shotP('98a-settings-sync-first');
  await p.evaluate(() => window.__app.updateSettings({ lang: 'en' }));
  if (await p.evaluate(() => document.documentElement.lang) !== 'en') throw new Error('html lang did not follow the language');
  await p.evaluate(() => window.__app.updateSettings({ lang: 'nl' }));
  // Welcome: plain subject list, extras per subject, sync mentioned.
  await p.evaluate(() => window.__app.go('welcome'));
  await p.locator('.welcome-list li').first().waitFor();
  const look = await p.locator('.welcome-list li').first().evaluate((el) => { const cs = getComputedStyle(el); return `${cs.borderTopWidth}|${cs.backgroundColor}`; });
  if (!look.startsWith('0px|') || !/rgba\(0, 0, 0, 0\)|transparent/.test(look)) throw new Error(`welcome subjects still look like cards: ${look}`);
  await shotP('98-welcome-subjects');
  await dark('98-welcome-subjects-dark', async () => { await p.evaluate(() => window.__app.go('welcome')); await p.locator('.welcome-list li').first().waitFor(); });
  await p.evaluate(() => window.__app.go('welcome'));
  await p.getByRole('button', { name: 'Volgende' }).click();
  await p.locator('.welcome-slide', { hasText: 'elk met de andere lessen en extra oefeningen' }).waitFor();
  await p.getByRole('button', { name: 'Volgende' }).click();
  await p.locator('.welcome-slide', { hasText: 'eerst rondkijken' }).waitFor();
  await p.getByRole('button', { name: 'Ik kijk rond' }).click();
  await p.locator('main.screen.tour').waitFor();
  await c.close();
});

group('polish 2');
await step('polish: quiz back shows the earlier answer; Raden and Lezen buttons alike; spacing; plan saved under the done card', async () => {
  const lid = 'eng.flow.takt';
  const { c, p, shotP, dark } = await v9Context();
  await p.locator('.course-today').waitFor();
  const lesson = await lessonOf(p, 'eng', 'flow', lid);
  await p.evaluate((id) => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: id }), lid);
  await p.locator('.pre-card').waitFor();
  const width = async (sel) => (await p.locator(sel).first().boundingBox()).width;
  for (const q of lesson.pre) {
    if ('number' in q) { await p.locator('.pre-card .quiz-num').fill('1'); await p.locator('.lesson > .pre-next').click(); }
    else await p.locator('.pre-card .opt').first().click();
    const w = await width('.lesson > .pre-next');
    if (w < 340) throw new Error(`Raden: Verder is not full width (${w})`);
    await shotP('104-pre-next-full-width');
    await p.locator('.lesson > .pre-next').click();
  }
  await p.locator('.teach-card').waitFor();
  // v16: always a way back, from the first read card to the guess kept: shown, not asked again.
  await p.locator('.lesson > .lesson-back').click();
  await p.locator('.pre-card').waitFor();
  if (await p.locator('.pre-card .opt').count()) throw new Error('going back asked the guess again');
  await p.locator('.lesson > .pre-next', { hasText: 'Verder' }).click();
  await p.locator('.teach-card').waitFor();
  const wRead = await width('.lesson > .btn-primary');
  if (wRead < 340) throw new Error(`Lezen: Verder is not full width (${wRead})`);
  // On to the fourth micro lesson: the first one with two questions, so there is a question to go back to.
  await openAtPart(p, 'eng', 'flow', lid, 3);
  await readPart(p, lesson, 3);
  const qs = await partQuizOf(p, 'eng', 'flow', lid, 3);
  if (qs.length !== 2) throw new Error(`expected two questions, got ${qs.length}`);
  // The first question: the back button sits apart from the answer controls.
  const backBox = await p.locator('.quiz-card .lesson-back').boundingBox();
  const above = await p.locator('.quiz-card .btn-primary, .quiz-card .opt').last().boundingBox();
  if (backBox.y - (above.y + above.height) < 8) throw new Error('first question: back touches the answer controls');
  await shotP('99-quiz-first-spacing');
  await dark('99-quiz-first-spacing-dark', async () => { await p.locator('.quiz-card').waitFor(); });
  // Answer the first question (with a hint, wrong), then go back: the pick and the hint are shown again.
  const q1 = qs[0];
  await p.locator('.quiz-card .quiz-hint-btn').click();
  await p.locator('.quiz-card .quiz-hint.on').waitFor();
  let mine;
  if ('number' in q1) { mine = String(q1.number + 7); await p.locator('.quiz-card .quiz-num').fill(mine); await p.locator('.quiz-card .btn-primary').click(); }
  else {
    // A wrong option the hint did not strike.
    const gone = (await p.locator('.quiz-card .opt.struck').innerText()).trim();
    mine = q1.options.find((o) => o !== q1.answer && o !== gone);
    await p.locator('.quiz-card .opt', { hasText: mine }).first().click();
  }
  await p.locator('.quiz-card .quiz-progress', { hasText: '2/' }).waitFor();
  await p.locator('.quiz-card .quiz-back').click();
  await p.locator('.quiz-card .quiz-picked', { hasText: 'Je koos:' }).waitFor();
  await p.locator('.quiz-card .quiz-hint.on').waitFor();
  if (await p.locator('.quiz-card .quiz-hint-btn').count()) throw new Error('quiz back: the hint was used, no second Hint button');
  if ('number' in q1) {
    if ((await p.locator('.quiz-card .quiz-num').inputValue()) !== mine) throw new Error('numeric answer not prefilled');
    await onePrimary(p, 'quiz back with the earlier answer');
  } else {
    await p.locator('.quiz-card .opt.chosen[aria-pressed="true"]', { hasText: mine }).waitFor();
    if (await p.locator('.btn-primary:visible').count()) throw new Error('quiz back: filled button next to the options');
  }
  await shotP('100-quiz-back-picked');
  await dark('100-quiz-back-picked-dark', async () => { await p.locator('.quiz-card .quiz-picked').waitFor(); });
  for (const q of qs) await answerQ(p, q);
  await p.locator('.quiz-review .btn-primary').click();
  await p.locator('.part-finish .part-next-btn').click();
  await playParts(p, 'eng', 'flow', lesson, 4, []);
  // The plan field directly under the done card; a quiet "Bewaard" after typing.
  if (!(await p.locator('.lesson-done .more .plan-card').count())) throw new Error('plan field is not behind More on the view');
  await openMore(p);
  await p.locator('.plan-card .plan-input').fill('Als de planner de takt noemt, vraag ik hoe die berekend is.');
  await p.locator('.plan-card .plan-saved[aria-live="polite"]', { hasText: 'Bewaard' }).waitFor({ timeout: 3000 });
  const draft = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).ui.planDraft);
  if (!draft || !draft.text.startsWith('Als de planner')) throw new Error(`draft not kept: ${JSON.stringify(draft)}`);
  await onePrimary(p, 'lesson done with the plan saved');
  await shotP('101-plan-saved');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await shotP('101-plan-saved-dark');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // Closing the app on this screen: the next start turns the draft into the plan, once.
  await p.reload();
  await p.locator('.course-today').waitFor();
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  if ('planDraft' in st.ui || !st.courses.eng.plans || st.courses.eng.plans.length !== 1) throw new Error(`draft not committed once: ${JSON.stringify(st.courses.eng.plans)}`);
  await c.close();
});

group('polish 3');
await step('polish: speaking intro shows Start without scrolling, labelled timing; the real week shows the linked topic', async () => {
  const { c, p, shotP, dark } = await v9Context({ ui: { subject: 'speak' } });
  await p.locator('.btn-hero').waitFor();
  await p.evaluate(() => window.__app.startDrill('explain'));
  await p.locator('.intro-card .tip[open]').waitFor();
  await p.locator('.intro-card .timing-line', { hasText: 'Spreektijd' }).waitFor();
  const box = await p.getByRole('button', { name: 'Start' }).boundingBox();
  if (!box || box.y + box.height > 844) throw new Error(`Start is below the fold: ${JSON.stringify(box)}`);
  await onePrimary(p, 'speaking intro');
  await p.screenshot({ path: `${out}/102-intro-start-visible.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.screenshot({ path: `${out}/102-intro-start-visible-dark.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  await shotP('102b-intro-full');
  // A saved event with a topic shows the module title.
  const tomorrow = new Date(Date.now() + 86400000);
  const tk = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  await p.evaluate((d) => { const s = window.__app.state; window.__app.setState({ ...s, events: [{ id: 'e1', type: 'client', date: d, text: 'Overleg met de netbeheerder', topics: ['eng.gridbasics'] }] }); window.__app.go('realweek'); }, tk);
  await p.locator('.rw-event .rw-topic-line', { hasText: 'Onderwerp: Het elektriciteitsnet' }).waitFor();
  await onePrimary(p, 'real week with a topic line');
  await shotP('103-realweek-topic');
  await dark('103-realweek-topic-dark', async () => { await p.evaluate(() => window.__app.go('realweek')); await p.locator('.rw-topic-line').waitFor(); });
  await c.close();
});

// v10: topic modules. Until real topic content lands, the index is served with
// the eng.machining entry replaced by a fixture: one topic (Draaien) whose four
// levels are lessons that exist today. Reusable: pass another entry text.
const MACHINING_TOPIC_FIXTURE = `{ id: 'eng.machining', subject: 'eng', track: 'discrete', level: 1, title: { en: 'Machining', nl: 'Verspanen' }, blurb: { en: 'Turning, milling, drilling and CNC.', nl: 'Draaien, frezen, boren en CNC.' },
    topics: [{ id: 'turning', title: { en: 'Turning', nl: 'Draaien' }, levels: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.tools', 'eng.machining.quality'] }],
    lessons: ['eng.machining.processes', 'eng.machining.cutting', 'eng.machining.tools', 'eng.machining.quality'],
    questions: { 'eng.machining.processes': 4, 'eng.machining.cutting': 4, 'eng.machining.tools': 4, 'eng.machining.quality': 4 } },`;
async function routeModuleEntry(c, moduleId, entry) {
  await c.route(/\/src\/content\/courses\/index\.js(\?.*)?$/, async (route) => {
    const res = await route.fetch();
    const text = await res.text();
    const start = text.indexOf(`{ id: '${moduleId}',`);
    if (start < 0) throw new Error(`${moduleId} not in the index`);
    // The next module entry (two-space indent), not a topic inside this one.
    const after = text.slice(start + 1).search(/\n  \{ id: '|\n\];/);
    const end = start + 1 + after;
    await route.fulfill({ response: res, body: `${text.slice(0, start)}${entry}${text.slice(end)}` });
  });
}
// A context without the service worker (it would answer before the route) and
// with the fixture index; seeded like v9Context.
async function topicContext(seed = {}, { entry = MACHINING_TOPIC_FIXTURE, setup = null } = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await routeModuleEntry(c, 'eng.machining', entry);
  if (setup) await setup(c);
  await c.route(FILM_URL, fulfillStub);
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, ui: { subject: 'eng' }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n, opts = {}) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled', ...opts });
  };
  return { c, p, shotP };
}
// v9-style progress on the fixture topic: Basis passed, Werkkennis owned.
const topicSeed = () => {
  const lessons = { 'eng.machining.processes': { read: 1000, passed: 1000 }, 'eng.machining.cutting': { read: 2000, passed: 2000 } };
  const courseReviews = Object.fromEntries([0, 1, 2, 3].map((i) => [`nl|eng.machining.cutting#r${i}`, { box: 4, due: '2099-01-01', lesson: 'eng.machining.cutting', subject: 'eng' }]));
  // Gevorderd and Expert openers of this topic are seen already (the opener step has its own seed);
  // Werkkennis is passed, which counts as seen without an entry.
  const seenLevels = [3, 4].map((n) => `eng.machining/turning#${n}`);
  return { courses: { eng: { lessons, sessions: [], seenLevels } }, courseReviews };
};
// Since the practice tests (v18 T2) "your next step" offers an open test he never took, between
// modules, once a day. The steps below that check the next LESSON turn that off: one test of the
// subject finished today (a record with lastDay today) is enough. The test offer has its own step.
const testedTodaySeed = (seed, subject) => ({ ...seed, courses: { ...seed.courses, [subject]: { ...seed.courses[subject], tests: { [`${subject === 'eng' ? 'eng.machining' : 'pm.intake'}/level/1`]: { best: 50, last: 50, attempts: 1, lastDay: dayKey() } } } } });
// v17: a topic module lives on its own screen; tap its row on the course home.
const openTopicModule = async (p) => {
  if (!(await p.locator('.module-screen').count())) {
    await p.locator('.course-home').waitFor();
    await clickModuleRow(p, 'Verspanen');
  }
  const mod = p.locator('.module-screen');
  await openChapter(mod);
  return mod;
};

group('path map');
await step('topics: the path map in a module (fixture)', async () => {
  const { c, p, shotP } = await topicContext(topicSeed());
  // The row on the card's back keeps the module's progress; the topics are on the module screen.
  const row = await turnTo(p, 'eng.machining');
  const counted = await p.evaluate(() => window.__app.t('subjectCountSr', 2, 4));
  if (!(await row.locator('.sr', { hasText: counted }).count())) throw new Error('no count of passed lessons in the module row');
  // No title is cut off at 390 px.
  const cut = await p.locator('.theme-row-name').evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent));
  if (cut.length) throw new Error(`module titles cut off: ${cut.join(', ')}`);
  if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) throw new Error('module rows scroll sideways');
  if (await p.locator('.course-home .topic-row').count()) throw new Error('the course home still unfolds topics');
  const mod = await openTopicModule(p);
  await lookBackLater(p);
  const chips = mod.locator('.topic-row').first().locator('.ls-row');
  // All four lessons by title (24 Dec), also the one that is not open yet.
  if (await chips.count() !== 4) throw new Error(`expected 4 lessons, got ${await chips.count()}`);
  const cls = await chips.evaluateAll((els) => els.map((e) => /ls-(done|next|open|later)/.exec(e.className)[1]).join());
  if (cls !== 'done,done,next,later') throw new Error(`lesson states: ${cls}`);
  if (!(await chips.nth(0).locator('.ico-check').count()) || !(await chips.nth(1).locator('.ico-check-check').count())) throw new Error('state icons missing');
  await p.waitForFunction(() => document.querySelector('.ls-title').textContent);
  if ((await chips.nth(2).locator('.ls-sub').innerText()).trim() !== 'Gevorderd · volgende') throw new Error(`next lesson: ${await chips.nth(2).locator('.ls-sub').innerText()}`);
  await chips.nth(3).click();
  const nextTitle = (await chips.nth(2).locator('.ls-title').innerText()).trim();
  if ((await chips.nth(3).locator('.ls-sub').innerText()).trim() !== `Eerst komt: ${nextTitle}`) throw new Error('a later lesson does not say which one comes first');
  if (!(await p.locator('.module-screen').count())) throw new Error('a later lesson opened');
  if (await mod.locator('.topic-row').first().locator('.ch-bars i.on').count() !== 2) throw new Error('the bars do not show two finished lessons');
  if ((await mod.locator('.module-done > span').first().innerText()).trim() !== '2 van 4') throw new Error('no count in the head');
  if ((await mod.locator('.next-title').innerText()).trim() !== nextTitle || !/Draaien · Gevorderd/.test(await mod.locator('.next-line').innerText())) throw new Error('the card does not name the next lesson and its level');
  if (!(await mod.locator('.path-end .medal-none').count())) throw new Error('no empty medal ring at the module end');
  await noPrimary(p, 'module screen');
  const small = await mod.locator('button:visible').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().width < 44 || e.getBoundingClientRect().height < 44).map((e) => e.className));
  if (small.length) throw new Error(`under 44 px: ${small}`);
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('the module page scrolls sideways');
  // A shut chapter is out of reach of the keyboard and the screen reader.
  await mod.locator('.topic-row .ch-head').first().click();
  if (!(await mod.locator('.topic-row .ch-panel').first().evaluate((e) => e.inert))) throw new Error('a shut chapter is not inert');
  await openChapter(mod);
  await mod.scrollIntoViewIfNeeded();
  await shotP('110-topic-chips');
  await mod.screenshot({ path: `${out}/111-topic-chips-390.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await openTopicModule(p);
  await shotP('110-topic-chips-dark');
  await mod.screenshot({ path: `${out}/111-topic-chips-390-dark.png`, animations: 'disabled' });
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // A visible chip opens its lesson.
  const title = await p.evaluate(async () => (await import('/src/content/courses/eng/machining.nl.js')).default.lessons.find((l) => l.id === 'eng.machining.processes').title);
  await chips.nth(0).click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  if ((await p.locator('.round-title').innerText()).trim() !== title) throw new Error('Basis chip did not open eng.machining.processes');
  await p.locator('.round-top .icon-btn').first().click();
  await openTopicModule(p);
  await c.close();
});

// v18 T2: when the level just finished opens a practice test, "your next step" offers it (once, between
// modules) before the next lesson. The two steps below turn the offer off to check the lesson pick.
await step('topics: finishing a level offers its practice test as the next step (fixture)', async () => {
  const { c, p } = await topicContext(topicSeed());
  await p.locator('.course-today[data-reason="test"] .strip-kicker', { hasText: 'Net open: toets wat je weet' }).waitFor();
  await c.close();
});

group('where');
await step('topics: where you are (fixture)', async () => {
  const { c, p, shotP } = await topicContext(testedTodaySeed(topicSeed(), 'eng'));
  const mod = await openTopicModule(p);
  // Chip 3 is Gevorderd: eng.machining.tools in the fixture.
  await (await openChapter(mod)).locator('.ls-row').nth(2).click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await shotP('112-lesson-place');
  await playLesson(p, 'eng', 'machining', 'eng.machining.tools');
  const nextBtn = p.locator('.lesson-done .btn-primary');
  if ((await nextBtn.innerText()).trim() !== 'Volgende les: Draaien · Expert') throw new Error(`next level: ${await nextBtn.innerText()}`);
  await onePrimary(p, 'lesson done with a next level');
  await shotP('113-done-next-level');
  // Dark through the system setting (theme Auto), so the done card stays.
  await p.emulateMedia({ colorScheme: 'dark' });
  await shotP('113-done-next-level-dark');
  await p.emulateMedia({ colorScheme: 'light' });
  await p.getByRole('button', { name: 'Terug naar de cursus' }).click();
  // v17 Task 6b: a lesson opened from the module screen returns to it; the course home is one tap away.
  await p.locator('.module-screen .module-next').waitFor();
  await p.locator('.module-screen .lesson-back').click();
  await p.locator('.course-today[data-lesson^="eng.flow.takt"] .today-go').waitFor();
  await noPrimary(p, 'course home after a topic lesson');
  await shotP('114-today-topic');
  await p.getByRole('button', { name: 'Overzicht' }).click();
  await p.locator('.start-next[data-subject="eng"][data-lesson^="eng.flow."] .start-module', { hasText: 'Module Capaciteit en flow' }).waitFor();
  // (The level in a lesson's figure: the step "a lesson with a figure" checks it.)
  await c.close();
});

// v17 Task 6b: a lesson, check or situation opened from the module screen returns to it;
// opened from the course home's Today card it still returns to the course home.
group('return');
await step('module return: a lesson opened from the module screen ends on the module screen (fixture)', async () => {
  const { c, p, shotP } = await topicContext(topicSeed());
  const mod = await openTopicModule(p);
  if (!(await mod.locator('.module-done', { hasText: '2 van 4' }).count())) throw new Error('start: expected 2 of 4');
  await (await openChapter(mod)).locator('.ls-row').nth(2).click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await playLesson(p, 'eng', 'machining', 'eng.machining.tools');
  await onePrimary(p, 'lesson done (module origin)');
  // The next lesson keeps the origin: play the Expert lesson it opens.
  await p.locator('.lesson-done .btn-primary').click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Expert' }).waitFor();
  await playLesson(p, 'eng', 'machining', 'eng.machining.quality');
  // The situation (behind Meer) still carries the origin, so its primary returns to the module screen.
  await openMore(p);
  await p.locator('.lesson-done .more .btn', { hasText: 'Probeer het in een situatie' }).click();
  const on = async (sel) => p.locator(`${SIT} ${sel}`);
  const onward = async () => { await (await on('.reel-next')).click(); await p.waitForTimeout(700); };
  await (await on('.sit-scene')).waitFor();
  await onward();
  await (await on('.sit-answer')).fill('Welke maat valt buiten de tolerantie, en sinds wanneer?');
  await (await on('.btn-primary')).click();
  await (await on('.sit-rubric .btn')).first().waitFor();
  await p.waitForTimeout(700);
  await (await on('.sit-rubric .btn')).nth(0).click();
  await onward();
  await onward(); // the model card, then the end card
  await (await on('.sit-exit')).click();
  await p.locator('.module-screen .module-done', { hasText: '4 van 4' }).waitFor();
  await lookBackLater(p);
  // Every level passed: the card says so.
  await p.locator('.module-next .next-label', { hasText: 'Module klaar' }).waitFor();
  await noPrimary(p, 'finished module');
  await openChapter(p.locator('.module-screen'));
  await shotP('115-module-after-lesson');
  // A lesson opened from a path stop and closed with x lands on the module screen too.
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').first().click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  await p.locator('.round-top .icon-btn').first().click();
  await p.locator('.module-screen .topic-row').first().waitFor();
  await c.close();
});

await step('module return: a lesson opened from the Today card still returns to the course home (fixture)', async () => {
  const { c, p } = await topicContext(testedTodaySeed(topicSeed(), 'eng'));
  await p.locator('.course-today .today-go').click();
  await p.locator('.lesson .pre-card, .lesson .teach-card, .lesson .film-card').first().waitFor();
  await p.locator('.round-top .icon-btn').first().click();
  await p.locator('.course-today .today-go').waitFor();
  if (await p.locator('.module-screen').count()) throw new Error('Today lesson closed onto a module screen');
  await c.close();
});

// Breadth-first: Intake's last Basis lesson, opened from the Today card, ends
// with "next" pointing at the first Basis lesson of the next module on the road, as the start card
// does. Since 4 Dec that is Measure (DMAIC), no longer Plan: the road runs Intake, Measure, Analyse, Plan.
group('breadth');
await step('breadth-first: the last Basis lesson of Intake leads to Measure\'s first Basis lesson', async () => {
  // Approach and tools (first on the road) has its four Basis lessons passed too, so Intake is next.
  const lessons = Object.fromEntries(['pm.approach.route', 'pm.approach.families', 'pm.approach.toolfamilies', 'pm.approach.systems', 'pm.intake.ask', 'pm.intake.stakeholders', 'pm.intake.done'].map((id, i) => [id, { read: 1000 + i, passed: 1000 + i }]));
  const { c, p, shotP } = await topicContext(testedTodaySeed({ courses: { pm: { lessons, sessions: [] } }, ui: { subject: 'pm', andonIntro: true } }, 'pm'));
  await p.locator('.course-pm .course-today[data-lesson="pm.intake.value"] .today-go').waitFor();
  await turnTo(p, 'pm.intake');
  if (await p.locator('.course-pm .theme-row.is-next[data-module="pm.intake"]').count() !== 1) throw new Error('the card does not mark Intake');
  await p.locator('.course-today .today-go').click();
  await playLesson(p, 'pm', 'intake', 'pm.intake.value');
  const next = p.locator('.lesson-done .btn-primary');
  if ((await next.innerText()).trim() !== 'Volgende les: Meten · Het huidige proces zien · Basis') throw new Error(`next: ${await next.innerText()}`);
  await shotP('116-breadth-next-module');
  await p.getByRole('button', { name: 'Terug naar de cursus' }).click();
  await p.locator('.course-pm .course-today[data-module="pm.measure"] .today-go').waitFor();
  await turnTo(p, 'pm.measure');
  if (await p.locator('.course-pm .theme-row.is-next[data-module="pm.measure"]').count() !== 1) throw new Error('the card does not mark Meten');
  await c.close();
});

// v17: the module screen. The fixture machining module gets an intro film (a
// stub video and a stub film page), so the intro block is real; pm.stuck has
// none and shows its blurb where the film would be.
const MACHINING_INTRO_FIXTURE = MACHINING_TOPIC_FIXTURE.replace("track: 'discrete',", "track: 'discrete', intro: 'eng.machining.intro',");
const PNG_1PX = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const introSetup = async (c) => {
  await c.route(/\/src\/content\/courses\/films\/manifest\.json(\?.*)?$/, async (r) => {
    const res = await r.fetch();
    const m = await res.json();
    const one = { bytes: 1, vtt: 'stub-intro.vtt', dur: 2, scenes: [0] };
    m.films = { ...m.films, 'eng.machining.intro': { poster: 'stub-intro.png', nl: one, en: one } };
    await r.fulfill({ response: res, json: m });
  });
  await c.route(/\/stub-intro\.vtt$/, (r) => r.fulfill({ status: 200, contentType: 'text/vtt', body: 'WEBVTT\n\n' }));
  await c.route(/\/stub-intro\.png$/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PNG_1PX }));
  await c.route(/\/src\/content\/courses\/films\/eng\.machining\.intro\.html(\?.*)?$/, (r) => r.fulfill({
    status: 200, contentType: 'text/html',
    body: '<!doctype html><title>intro</title><script type="application/json" id="film-data">{"scenes":[{"title":{"nl":"Het plaatje","en":"The picture"},"beats":[{"say":{"nl":["Verspanen haalt metaal weg."],"en":["Machining removes metal."]}}]}]}</script>',
  }));
};

group('module screen');
await step('module screen: open Verspanen from the Engineering list, the intro block is on top, topics below, continue opens the next lesson', async () => {
  const { c, p, shotP } = await topicContext(topicSeed(), { entry: MACHINING_INTRO_FIXTURE, setup: introSetup });
  await p.locator('.course-home').waitFor();
  // The row keeps its progress line and now opens the module screen; nothing unfolds.
  if (await p.locator('.course-home details.module').count()) throw new Error('a topic module still unfolds on the course home');
  await clickModuleRow(p, 'Verspanen');
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  if ((await ms.locator('h1').innerText()).trim() !== 'Verspanen') throw new Error(`title: ${await ms.locator('h1').innerText()}`);
  if ((await ms.locator('.module-en-line').innerText()).trim() !== 'Machining') throw new Error('no English name under the Dutch title');
  // Order: title, the next lesson, "About this module" (its film is not seen yet), the chapters.
  const tops = await ms.evaluate((el) => ['.module-screen-title', '.module-next', '.module-about', '.topics'].map((q) => el.querySelector(q).getBoundingClientRect().top));
  if (!(tops[0] < tops[1] && tops[1] < tops[2] && tops[2] < tops[3])) throw new Error(`order: ${tops}`);
  if (await ms.locator('.module-intro').count()) throw new Error('the film loads before he asks');
  // The look back is up (every Basis lesson passed): its button is the one filled one.
  await onePrimary(p, 'module screen with the look back');
  if (!(await ms.locator('.look-back-open.btn-primary').count())) throw new Error('the look back does not hold the filled button');
  await ms.locator('.look-back-later').click();
  await openAbout(ms);
  await ms.locator('.module-field').waitFor(); // the row unfolds first
  if (!/^dingen maken$/i.test((await ms.locator('.module-field').innerText()).trim())) throw new Error('an Engineering module shows its field (Dingen maken)');
  const video = ms.locator('.module-intro video.film-video');
  await video.waitFor({ timeout: 8000 });
  await noPrimary(p, 'module screen after Later');
  const over = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  if (over) throw new Error('module screen scrolls sideways');
  // The intro counts as seen only when the video ends.
  const seen = () => p.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenIntros || []));
  if ((await seen()).includes('eng.machining')) throw new Error('intro seen before it played');
  await video.evaluate((v) => v.dispatchEvent(new Event('ended')));
  await p.waitForFunction(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenIntros || []).includes('eng.machining'));
  await shotP('ms-module-nl');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  // Next time the row stands below the chapters, and the film is still there.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await openAbout(ms);
  await ms.locator('.module-intro video').waitFor();
  if (!(await ms.evaluate((el) => el.querySelector('.module-about').getBoundingClientRect().top > el.querySelector('.topics').getBoundingClientRect().top))) throw new Error('a seen introduction is still above the chapters');
  await shotP('ms-module-dark');
  await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
  // An unknown module goes to the course home.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.nope' }));
  await p.locator('.course-home').waitFor();
  await clickModuleRow(p, 'Verspanen');
  await ms.waitFor();
  // Back goes to the subject home; continue opens the next lesson.
  await ms.locator('.lesson-back').click();
  await p.locator('.course-home').waitFor();
  await clickModuleRow(p, 'Verspanen');
  await ms.locator('.module-next').click();
  await p.locator('.lesson-place', { hasText: 'Draaien · Gevorderd' }).waitFor();
  await c.close();

  // A module without an intro: its field, and the blurb where the film would be.
  const other = await topicContext({});
  const q = other.p;
  await q.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.perform' }));
  const pm = q.locator('.module-screen');
  await pm.waitFor();
  await openAbout(pm);
  if (!(await pm.locator('.module-field', { hasText: 'Mensen en invloed' }).count())) throw new Error('no field label');
  // Film cleanup (10 Dec): no film, but the text introduction with its start line, whole.
  if (await pm.locator('.film-step, .module-intro video').count()) throw new Error('a module without an intro shows a film');
  await pm.locator('.module-intro-text .module-intro-start').waitFor();
  if (!(await pm.locator('.module-intro-text').innerText()).trim()) throw new Error('no blurb');
  if (!(await pm.locator('.topic-row').count())) throw new Error('no topics');
  await noPrimary(q, 'module screen without an intro');
  await other.shotP('ms-module-nointro-nl');
  await q.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await q.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await other.shotP('ms-module-nointro-dark');
  await other.c.close();
});
// v17 Task 19: the level opener before the first lesson at Werkkennis, Gevorderd or Expert of a topic,
// once; a slow load starts the lesson instead; a level passed before counts as seen; the module screen reads it again.
group('openers');
await step('level openers: the card before the first lesson at a level, once; "What you learn here" on the module page reads it again', async () => {
  const seed = { courses: { eng: { lessons: { 'eng.machining.processes': { read: 1000, passed: 1000 } }, sessions: [] } } };
  const { c, p, shotP } = await topicContext(seed);
  const seenLevels = () => p.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.eng.seenLevels || []));
  const text = (lang, level) => p.evaluate(async ([l, n]) => (await import('./src/content/courses/openers.eng.js')).default['eng.machining/turning'][n][l], [lang, level]);
  // A slow load (here 5 s, the lesson waits 2.5 s) starts the lesson without the card, and the
  // late answer does not draw it over the lesson. The opener stays unseen for next time.
  await c.route('**/openers.eng.js*', async (r) => { await new Promise((res) => setTimeout(res, 5000)); await r.continue(); });
  const mod = await openTopicModule(p);
  const row = mod.locator('.topic-row').first();
  const slowStart = Date.now();
  await row.locator('.ls-row').nth(1).click();
  await p.locator('.lesson .part-bar').waitFor({ timeout: 4500 });
  if (await p.locator('.opener-card').count()) throw new Error('slow load: the card shows');
  await p.waitForTimeout(Math.max(0, 5600 - (Date.now() - slowStart)));
  if (await p.locator('.opener-card').count() || !(await p.locator('.lesson .part-bar').count())) throw new Error('slow load: the late openers replaced the lesson');
  if ((await seenLevels()).length) throw new Error('slow load: marked seen');
  await c.unroute('**/openers.eng.js*');
  await p.locator('.round-top .icon-btn').click();
  await p.locator('.module-screen').waitFor();
  // Opening a lesson at level 2 the first time: the opener card first, Andon says it.
  await row.locator('.ls-row').nth(1).click();
  const card = p.locator('.opener-card');
  await card.waitFor();
  if (await p.locator('.lesson .part-bar').count()) throw new Error('the lesson started before the opener');
  if (await card.locator('.guide').count() !== 1) throw new Error('Andon missing on the opener card');
  if ((await card.locator('.guide-say').innerText()).trim() !== await text('nl', 2)) throw new Error('opener text differs from the data');
  if ((await card.locator('.opener-title').innerText()).trim() !== 'Wat verandert op Werkkennis') throw new Error('opener title');
  await noPrimary(p, 'opener card');
  const begin = p.locator('.opener-card .reel-next');
  if ((await begin.getAttribute('aria-label')) !== 'Volgende kaart') throw new Error('arrow label (nl)');
  if ((await begin.boundingBox()).height < 44) throw new Error('arrow under 44 px');
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('opener card scrolls sideways');
  await shotP('opener-card-light-nl');
  // Focus is on the card, which is named by its heading, so a screen reader starts there.
  if (!(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-labelledby') === 'opener-title'))) throw new Error('focus not on the opener card');
  await p.setViewportSize({ width: 320, height: 700 });
  if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error('opener card scrolls sideways at 320');
  await p.setViewportSize({ width: 390, height: 844 });
  if ((await seenLevels()).length) throw new Error('marked seen before the button');
  // Leaving without pressing does not mark it: it shows again.
  await p.locator('.round-top .icon-btn').click();
  await p.locator('.module-screen').waitFor();
  if ((await seenLevels()).length) throw new Error('marked seen by leaving');
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').nth(1).click();
  await p.locator('.opener-card').waitFor();
  // Dark and English.
  await p.evaluate(() => { window.__app.updateSettings({ theme: 'dark', lang: 'en' }); window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }); });
  await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').nth(1).click();
  await p.locator('.opener-title', { hasText: 'What changes at Working knowledge' }).waitFor();
  if ((await p.locator('.opener-card .guide-say').innerText()).trim() !== await text('en', 2)) throw new Error('English opener text differs from the data');
  if ((await p.locator('.opener-card .reel-next').getAttribute('aria-label')) !== 'Next card') throw new Error('arrow label (en)');
  await shotP('opener-card-dark-en');
  await p.evaluate(() => { window.__app.updateSettings({ theme: 'light', lang: 'nl' }); window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }); });
  // Guide off: the card stays, without Andon.
  await p.evaluate(() => window.__app.updateSettings({ guide: false }));
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').nth(1).click();
  await p.locator('.opener-card').waitFor();
  if (await p.locator('.opener-card .guide, .opener-card .guide-name').count()) throw new Error('Andon shows with the guide off');
  if ((await p.locator('.opener-card .opener-text').innerText()).trim() !== await text('nl', 2)) throw new Error('guide off: text');
  await shotP('opener-card-noguide-nl');
  await p.evaluate(() => window.__app.updateSettings({ guide: true }));
  // A swipe or the arrow keys begin: marked seen, the first step starts.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').nth(1).click();
  await p.locator('.opener-card').waitFor();
  await p.keyboard.press('ArrowRight');
  await p.locator('.lesson .part-bar').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('the card stays after the swipe');
  const after = await seenLevels();
  if (JSON.stringify(after) !== JSON.stringify(['eng.machining/turning#2'])) throw new Error(`seenLevels: ${JSON.stringify(after)}`);
  // Second time: no card, straight to the lesson.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await (await openChapter(p.locator('.module-screen'))).locator('.ls-row').nth(1).click();
  await p.locator('.lesson .part-bar').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('the card shows a second time');
  // "What you learn here" in the open chapter reads the texts of levels 2 to 4 again, without touching what is seen.
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  const ms = p.locator('.module-screen');
  const btn = (await openChapter(ms)).locator('.learn-btn');
  await btn.click();
  const box = ms.locator('.topic-row').first().locator('.learn-text');
  await box.waitFor();
  const told = (await box.locator('p').allInnerTexts()).map((x) => x.trim());
  for (const n of [2, 3, 4]) if (told[n - 2] !== await text('nl', n)) throw new Error(`what you learn here, level ${n}`);
  if ((await btn.getAttribute('aria-expanded')) !== 'true') throw new Error('aria-expanded not set');
  for (const w of [390, 320]) {
    await p.setViewportSize({ width: w, height: 844 });
    if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) throw new Error(`module page with the texts scrolls sideways at ${w}`);
  }
  await p.setViewportSize({ width: 390, height: 844 });
  if (JSON.stringify(await seenLevels()) !== JSON.stringify(['eng.machining/turning#2'])) throw new Error('reading them changed what is seen');
  await shotP('opener-module-info-nl');
  await btn.click();
  if (await box.isVisible()) throw new Error('second tap did not fold the texts away');
  // A level 1 lesson never shows an opener.
  await (await openChapter(ms)).locator('.ls-row').first().click();
  await p.locator('.lesson .part-bar').waitFor();
  if (await p.locator('.opener-card').count()) throw new Error('an opener at level 1');
  await c.close();
  // A learner who passed Werkkennis before the openers existed has been at that level: no card.
  const old = await topicContext({ courses: { eng: { lessons: { 'eng.machining.processes': { read: 1000, passed: 1000 }, 'eng.machining.cutting': { read: 2000, passed: 2000 } }, sessions: [] } } });
  const oms = await openTopicModule(old.p);
  await (await openChapter(oms)).locator('.ls-row').nth(1).click();
  await old.p.locator('.lesson .part-bar').waitFor();
  if (await old.p.locator('.opener-card').count()) throw new Error('an opener on a level passed before');
  await old.c.close();
});

// v17 Task 8: Andon is visible: he greets on the home screens (80 px plus his name, one line in a bubble), presents the intro on a
// module screen (72 px, one line, beside the heading), lights his top segment once the intro has been
// watched, and leaves no gap anywhere when the guide is off.
group('andon');
await step('Andon: greets on the home screens, presents the intro on a module screen, lights up after the intro, no gap when the guide is off', async () => {
  const { c, p, shotP } = await topicContext(topicSeed(), { entry: MACHINING_INTRO_FIXTURE, setup: introSetup });
  await p.locator('.course-home').waitFor();
  const sideways = () => p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  const greeting = async (where, main, size = 72) => {
    const g = p.locator(`${main} .guide-greeting`);
    if (await g.count() !== 1) throw new Error(`${where}: ${await g.count()} greetings`);
    const r = await g.locator('.guide').evaluate((e) => { const b = e.getBoundingClientRect(); return { h: b.height, w: b.width }; });
    if (Math.abs(r.h - size) > 1) throw new Error(`${where}: Ken ${r.h}px, expected ${size}`);
    if (await g.locator('.guide-name').count()) throw new Error(`${where}: a name label under the picture`);
    if (await g.locator('.guide-say').count() !== 1) throw new Error(`${where}: not exactly one line`);
    if (!(await g.locator('.guide-say').innerText()).trim()) throw new Error(`${where}: empty line`);
    if (await g.locator('button, a, [role="button"]').count()) throw new Error(`${where}: Andon is interactive`);
    if (await g.locator('img.guide').count() !== 1 || await g.locator('.bubble').count() !== 1) throw new Error(`${where}: not one wolf with one bubble`);
    if (await sideways()) throw new Error(`${where}: sideways scroll`);
  };
  // Engineering home (the map under Andon, then the next step).
  // Light, then dark, then back to light.
  const both = async (n) => {
    await shotP(n);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await shotP(`${n}-dark`);
    await p.evaluate(() => window.__app.updateSettings({ theme: 'light' }));
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  };
  // A subject page is cards and the strip (24 Dec, design D): no Ken on it.
  const noKen = async (where, main) => {
    if (await p.locator(`${main} .guide, ${main} .guide-says, ${main} .guide-greeting`).count()) throw new Error(`${where}: Ken on a subject page`);
    if (!(await p.locator(`${main} .course-today .strip-title`).innerText()).trim()) throw new Error(`${where}: the next step has no title`);
    if (await sideways()) throw new Error(`${where}: sideways scroll`);
  };
  await noKen('Engineering home', '.course-eng');
  await noPrimary(p, 'Engineering home');
  await both('andon-eng');
  // Speaking home: above the first band; the one filled button stays.
  await p.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await p.locator('.speak-home').waitFor();
  // Unslop phase 4: on the speaking home Andon speaks only with the goal line, small, with no bubble and no introduction.
  if (await p.locator('.speak-home .guide-greeting').count()) throw new Error('speaking home: Andon with nothing to say');
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: { ...a.state.xpDays, [a.today()]: 5 } }); a.go('home'); });
  await p.locator('.speak-home .guide-greeting .goal-line').waitFor();
  if (await p.locator('.speak-home .guide-say, .speak-home [data-line="intro"]').count()) throw new Error('speaking home: a bubble or an introduction');
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: {} }); a.go('home'); });
  await noPrimary(p, 'speaking home with Andon');
  await both('andon-home');
  // Projects home: no Ken either; with the daily goal half done the XP left is a small line at the bottom.
  await p.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await p.locator('.course-pm .theme-grid').waitFor();
  await noKen('Projects home', '.course-pm');
  await both('andon-pm');
  const guidesOn = (main) => p.evaluate((m) => {
    const el = document.querySelector(m);
    return { andons: el.querySelectorAll('.guide').length, lines: el.querySelectorAll('.guide-say, .guide-line').length };
  }, main);
  await p.evaluate(() => { const a = window.__app; a.setState({ ...a.state, xpDays: { ...a.state.xpDays, [a.today()]: 5 } }); a.go('home'); });
  await p.locator('.course-pm > .goal-line').waitFor();
  if ((await p.locator('.course-pm > .goal-line').innerText()).trim() !== 'Nog 25 XP tot je dagdoel.') throw new Error('the goal line (XP left)');
  await noKen('Projects home with the goal half done', '.course-pm');
  // Start screen: a new visitor gets his introduction, small, under the subjects; not the next day.
  await p.evaluate(() => { const a = window.__app; const { andonIntro, ...ui } = a.state.ui || {}; a.setState({ ...a.state, ui }); a.setSubject('start'); });
  await p.locator('.home.start .start-go').waitFor();
  await greeting('start screen', '.home.start', 48);
  if ((await p.locator('.home.start .guide-greeting .guide-say').innerText()).trim() !== (await p.evaluate(() => window.__app.t('kenIntro')))) throw new Error('no introduction on a fresh device');
  const startOrder = await p.evaluate(() => [...document.querySelector('.home.start').children].map((e) => e.className));
  const gi0 = startOrder.findIndex((c) => /guide-greeting/.test(c));
  if (!(gi0 > startOrder.findIndex((c) => /start-subjects/.test(c)))) throw new Error(`start screen order: ${startOrder}`);
  await onePrimary(p, 'start screen with Andon');
  const sc = await guidesOn('.home.start');
  if (sc.andons !== 1 || sc.lines !== 1) throw new Error(`start screen: ${JSON.stringify(sc)}`);
  await both('andon-start');
  await p.evaluate(() => { window.__app.setSubject('pm'); window.__app.setSubject('start'); });
  await p.locator('.home.start .start-go').waitFor();
  if (await p.locator('.home.start .guide').count()) throw new Error('Ken introduces himself twice');
  await p.evaluate(() => window.__app.setSubject('pm'));
  await p.locator('.course-pm .theme-grid').waitFor();

  // Module screen with an intro: Andon beside the heading, idle, one line.
  await p.locator('.subject-tab', { hasText: 'Engineering' }).click();
  await p.locator('.course-eng').waitFor();
  // While the look back sheet waits Ken stands there and not at the intro: put it off, both levels.
  const ms = p.locator('.module-screen');
  for (let i = 0; i < 2; i++) {
    await clickModuleRow(p, 'Verspanen');
    await lookBackLater(p);
    await ms.locator('.lesson-back').click();
    await p.locator('.course-eng').waitFor();
  }
  await clickModuleRow(p, 'Verspanen');
  await ms.waitFor();
  await openAbout(ms);
  const gi = ms.locator('.guide-intro');
  if (await gi.count() !== 1) throw new Error('no Andon at the intro');
  const gh = await gi.locator('.guide').evaluate((e) => e.getBoundingClientRect().height);
  if (Math.abs(gh - 72) > 1) throw new Error(`Andon at the intro is ${gh}px, expected 72`);
  if ((await gi.locator('.guide-say').innerText()).trim() !== 'Eerst het grote plaatje, dan de details.') throw new Error('intro line');
  if (await gi.locator('button, a').count()) throw new Error('Andon at the intro is interactive');
  await ms.locator('video.film-video').waitFor({ timeout: 8000 });
  await both('andon-module'); // the theme change redraws the screen: open the row and mark the video after it
  await openAbout(ms);
  await ms.locator('video.film-video').waitFor({ timeout: 8000 });
  await p.evaluate(() => { document.querySelector('.module-screen video.film-video').dataset.keep = '1'; });
  const before = await ms.evaluate((el) => ({ topics: el.querySelector('.topics').getBoundingClientRect().top, intro: el.querySelector('.module-intro').getBoundingClientRect().height }));
  await noPrimary(p, 'module screen with Andon');
  if (await sideways()) throw new Error('module screen scrolls sideways with Andon');
  // The video ends: his top light comes on in place, the line goes, nothing moves, the video is not re-rendered.
  await ms.locator('video.film-video').evaluate((v) => v.dispatchEvent(new Event('ended')));
  await gi.locator('.guide-say').waitFor({ state: 'detached', timeout: 4000 });
  if (await gi.locator('.guide-say').count()) throw new Error('the line stays after the intro was seen');
  if (!(await ms.locator('video.film-video').getAttribute('data-keep'))) throw new Error('the video was re-rendered');
  const after = await ms.evaluate((el) => ({ topics: el.querySelector('.topics').getBoundingClientRect().top, intro: el.querySelector('.module-intro').getBoundingClientRect().height }));
  if (Math.abs(after.topics - before.topics) > 1 || Math.abs(after.intro - before.intro) > 1) throw new Error(`layout jump when the light came on: ${JSON.stringify({ before, after })}`);
  await both('andon-module-seen');
  // A reload: seen from the start, lit, no line.
  await p.reload();
  await clickModuleRow(p, 'Verspanen'); // a reload lands on the course home
  await openAbout(ms);
  await p.locator('.module-screen .guide-intro').waitFor({ timeout: 8000 });
  if (await p.locator('.module-screen .guide-intro .guide-say').count()) throw new Error('a seen intro shows a line');

  // A module without an intro: no Andon.
  await p.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.perform' }));
  await openAbout(ms);
  await p.locator('.module-screen .module-intro-text').waitFor();
  if (await p.locator('.module-screen .guide, .module-screen .guide-intro').count()) throw new Error('Andon on a module without an intro');

  // The guide off: nothing where he stood, and no gap.
  await p.evaluate(() => window.__app.updateSettings({ guide: false }));
  await p.evaluate(() => window.__app.go('module', { subject: 'eng', moduleId: 'eng.machining' }));
  await openAbout(ms);
  await ms.locator('.module-intro').waitFor();
  if (await ms.locator('.guide, .guide-intro, .guide-say').count()) throw new Error('Andon at the intro with the guide off');
  // the film step is the first thing in the block: no gap where he stood
  if (!(await ms.evaluate((el) => el.querySelector('.module-intro').firstElementChild.classList.contains('film-step')))) throw new Error('something is left where Andon stood');
  await noPrimary(p, 'module screen, guide off');
  await p.evaluate(() => window.__app.go('home'));
  await p.locator('.course-eng').waitFor();
  const off = await p.evaluate(() => {
    const m = document.querySelector('.course-eng');
    const card = m.querySelector('.course-today');
    const prev = card.previousElementSibling;
    return { n: m.querySelectorAll('.guide, .guide-says, .guide-greeting').length, why: (card.querySelector('.strip-kicker') || {}).textContent, gap: card.getBoundingClientRect().top - prev.getBoundingClientRect().bottom, second: [...m.children].filter((e) => !e.classList.contains('sr')).indexOf(card) };
  });
  if (off.n) throw new Error('Ken on the Engineering home with the guide off');
  if (!off.why) throw new Error('the reason for the next step is gone with the guide off');
  if (off.second !== 1) throw new Error(`the next step is not right under the head with the guide off: ${off.second}`);
  if (off.gap > 40) throw new Error(`a gap of ${off.gap}px above the next step with the guide off`);
  await p.locator('.subject-tab', { hasText: 'Spreken' }).click();
  await p.locator('.speak-home').waitFor();
  if (await p.locator('.speak-home .guide, .speak-home .guide-greeting').count()) throw new Error('Andon on the speaking home with the guide off');
  await p.locator('.subject-tab', { hasText: 'Projecten' }).click();
  await p.locator('.course-pm .theme-grid').waitFor();
  if (await p.locator('.course-pm .guide, .course-pm .guide-greeting').count()) throw new Error('Andon on the Projects home with the guide off');
  await both('andon-home-off');
  await c.close();
});


group('worker meta', { round: true });
await step('reminder meta is written for the service worker', async () => {
  const meta = await page.evaluate(async () => {
    const r = await (await caches.open('spraakwater-meta')).match('./__meta');
    return r ? r.json() : null;
  });
  if (!meta || !meta.lastDay || !meta.nudge || !meta.nudge.title) throw new Error(JSON.stringify(meta));
});

// Every lesson figure loads clean in the app's sandboxed frame: no console
// errors (an invalid SVG d attribute, a script error) at any level or theme.
for (let part = 0; part < 4; part++) {
group(`figures ${part + 1}`, { set: 'sweeps' });
await step(`figures: every figure loads without console errors (${part + 1}/4)`, async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const ids = fs.readdirSync('src/content/courses/figures').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).filter((_, i) => i % 4 === part);
  if (!ids.length) throw new Error('nothing to check');
  const problems = [];
  // four pages side by side, so the sweep stays quick
  await Promise.all([0, 1, 2, 3].map(async (w) => {
    const pf = await cf.newPage();
    const bad = [];
    pf.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) bad.push(m.text()); });
    pf.on('pageerror', (e) => bad.push(e.message));
    await pf.goto(BASE);
    for (const id of ids.filter((_, i) => i % 4 === w)) {
      for (const [lv, theme, lang] of [[1, 'light', 'nl'], [2, 'dark', 'en'], [3, 'light', 'nl'], [4, 'dark', 'nl']]) {
        const before = bad.length;
        await pf.evaluate((src) => { document.body.innerHTML = `<iframe sandbox="allow-scripts" width="390" height="600" src="${src}"></iframe>`; }, `src/content/courses/figures/${id}.html?theme=${theme}&lang=${lang}&level=${lv}`);
        await pf.waitForTimeout(700);
        if (bad.length > before) bad.splice(before, bad.length - before, `${id} L${lv} ${theme} ${lang}: ${bad.slice(before).join(' | ').slice(0, 200)}`);
      }
    }
    problems.push(...bad);
  }));
  await cf.close();
  if (problems.length) throw new Error(problems.join('\n'));
});
}

// Every figure on a phone: loaded the way the app loads it (srcdoc, parameters in
// the frame name, the height the figure asks for), at the lesson's width on a
// 360 × 640 and a 390 × 844 screen, at every level. No sideways scroll, the
// drawing at least 60 % of the frame, no text under 11 px, no tap target under
// 44 px; and the corner button opens and closes full screen.
const PHONE_PROBE = () => {
  const W = innerWidth, H = innerHeight;
  const vis = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const inView = (r) => r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W;
  const out = [];
  const de = document.scrollingElement;
  if (de.scrollWidth > de.clientWidth + 1) out.push(`sideways scroll ${de.scrollWidth}/${de.clientWidth}`);
  if (!document.documentElement.classList.contains('vp-phone')) out.push('no phone layout');
  const svg = [...document.querySelectorAll('svg.iso-svg')].sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height - ra.width * ra.height; })[0];
  if (svg) {
    const box = svg.getBoundingClientRect();
    const b = svg.getBBox(), m = svg.getScreenCTM();
    const ys = [b.y, b.y + b.height].map((y) => m.d * y + m.f);
    const h = Math.min(Math.max(...ys), box.bottom, H) - Math.max(Math.min(...ys), box.top, 0);
    if (h < 0.6 * H) out.push(`drawing ${Math.round((h / H) * 100)} % of ${H} px`);
  } else out.push('no drawing');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!n.nodeValue.trim() || !el || !vis(el)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (!inView(r)) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement) { const t = el.getScreenCTM(); if (t) px *= Math.hypot(t.a, t.b); }
    if (px < 10.95) { out.push(`text ${px.toFixed(1)} px "${n.nodeValue.trim().slice(0, 16)}"`); break; }
  }
  for (const el of document.querySelectorAll('button,input:not([type=hidden]),select,a[href],[role=button]')) {
    const r = el.getBoundingClientRect();
    if (vis(el) && inView(r) && Math.min(r.width, r.height) < 43.5) { out.push(`tap target ${Math.round(r.width)}×${Math.round(r.height)} ${el.className || el.tagName}`); break; }
  }
  return out;
};
for (let part = 0; part < 4; part++) {
group(`phone layout ${part + 1}`, { set: 'sweeps' });
await step(`figures: phone layout at 360×640 and 390×844, levels 1–4 (scroll, drawing share, text, tap targets) (${part + 1}/4)`, async () => {
  const ids = fs.readdirSync('src/content/courses/figures').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).filter((_, i) => i % 4 === part);
  if (!ids.length) throw new Error('nothing to check');
  const bad = [];
  for (const [vw, vh] of [[360, 640], [390, 844]]) {
    const cf = await browser.newContext({ viewport: { width: vw, height: vh }, isMobile: true, hasTouch: true });
    const jobs = ids.flatMap((id) => [1, 2, 3, 4].map((lv) => [id, lv]));
    // two pages side by side: most of it is waiting for the figure to run
    await Promise.all([0, 1].map(async (w) => {
      const pf = await cf.newPage();
      pf.on('pageerror', (e) => bad.push(`${vw}: ${e.message}`));
      await pf.goto(BASE);
      for (let j = w; j < jobs.length; j += 2) {
        const [id, lv] = jobs[j];
        await pf.evaluate(async ({ src, width }) => {
          document.body.innerHTML = '';
          document.body.style.margin = '0';
          const m = await import('/src/ui/figure.js');
          const wrap = document.createElement('figure');
          wrap.className = 'figure-wrap';
          wrap.style.cssText = `margin:0;width:${width}px`;
          const f = document.createElement('iframe');
          f.className = 'figure-frame';
          f.setAttribute('sandbox', 'allow-scripts');
          f.style.cssText = `display:block;border:0;width:${width}px;height:${Math.round(width * 1.05)}px`;
          if (window.__stopFig) window.__stopFig();
          if (!(await m.loadFigure(f, src))) throw new Error('not loaded');
          wrap.append(f);
          document.body.append(wrap);
          window.__stopFig = m.figureBridge(f, wrap, {});
        }, { src: `src/content/courses/figures/${id}.html?theme=${lv % 2 ? 'light' : 'dark'}&lang=${lv === 2 ? 'en' : 'nl'}&level=${lv}`, width: vw - 34 });
        const fr = pf.frames().find((f) => f !== pf.mainFrame());
        await fr.waitForSelector('html[data-vp-ready]', { timeout: 5000 });
        await pf.waitForTimeout(1300);
        let issues = await fr.evaluate(PHONE_PROBE);
        // A running figure enlarges a label that just appeared at its next check, up to 0.4 s later
        // (measured: 0.25 s in eng.improve.doe). Only what is still wrong after that is a problem.
        if (issues.length) { await pf.waitForTimeout(700); issues = await fr.evaluate(PHONE_PROBE); }
        if (issues.length) bad.push(`${id} L${lv} ${vw}×${vh}: ${issues.join('; ')}`);
      }
      await pf.close();
    }));
    await cf.close();
  }
  if (bad.length) throw new Error(`${bad.length} problems:\n${bad.slice(0, 40).join('\n')}`);
});
}

group('full screen');
await step('figures: the corner button asks the app for full screen, and back', async () => {
  const cf = await browser.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
  const pf = await cf.newPage();
  await pf.goto(BASE);
  await pf.evaluate(async () => {
    document.body.innerHTML = '<main class="screen"><section class="card teach-card"></section></main>';
    const m = await import('/src/ui/figure.js');
    const wrap = document.createElement('figure');
    wrap.className = 'figure-wrap';
    const f = document.createElement('iframe');
    f.className = 'figure-frame';
    f.setAttribute('sandbox', 'allow-scripts');
    await m.loadFigure(f, 'src/content/courses/figures/eng.lines.mixed.html?theme=light&lang=nl&level=3');
    wrap.append(f);
    document.querySelector('.teach-card').append(wrap);
    m.figureBridge(f, wrap, { label: 'Sluiten' });
  });
  const fr = pf.frameLocator('.figure-frame');
  await fr.locator('html[data-vp-ready]').waitFor({ state: 'attached', timeout: 5000 });
  const h0 = await pf.locator('.figure-frame').evaluate((f) => f.getBoundingClientRect().height);
  if (Math.abs(h0 - 326 * 1.05) < 2) throw new Error(`the frame kept its default height ${h0}`);
  await fr.locator('.vp-full').click();
  await pf.locator('.figure-wrap.figure-full').waitFor({ timeout: 3000 });
  const r = await pf.locator('.figure-frame').evaluate((f) => { const b = f.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; });
  if (r[2] < 359 || r[3] < 600) throw new Error(`full screen frame ${r.join(',')}`);
  await fr.locator('html[data-vp-full]').waitFor({ state: 'attached', timeout: 3000 });
  // "meer" opens the rest of the readout and the title
  await fr.locator('.vp-more').click();
  await fr.locator('.vp-sheet .vp-head').waitFor({ timeout: 3000 });
  await fr.locator('.vp-more').click();
  await pf.locator('.figure-close').click();
  await pf.locator('.figure-wrap.figure-full').waitFor({ state: 'detached', timeout: 3000 });
  await fr.locator('html:not([data-vp-full])').waitFor({ state: 'attached', timeout: 3000 });
  await cf.close();
});

// Every film page loads clean in a sandboxed frame, in both themes and languages
// and with reduced motion; English captions carry no Dutch term.
for (let part = 0; part < 12; part++) {
group(`film pages ${part + 1}`, { set: 'sweeps' });
await step(`films: every film loads without console errors (light/dark, nl/en, reduced motion) (${part + 1}/12)`, async () => {
  const cf = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const ids = fs.readdirSync('src/content/courses/films').filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).filter((_, i) => i % 12 === part);
  if (!ids.length) throw new Error('nothing to check');
  const pf = await cf.newPage();
  const bad = [];
  pf.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) bad.push(m.text()); });
  pf.on('pageerror', (e) => bad.push(e.message));
  await pf.goto(BASE);
  for (const id of ids) {
    for (const [theme, lang, extra] of [['light', 'nl', '&level=2&muted=1'], ['dark', 'en', '&level=3'], ['dark', 'nl', '&motion=reduce'], ['light', 'en', '&motion=reduce&scene=5']]) {
      const before = bad.length;
      const where = `${id} ${theme} ${lang}${extra}`;
      await pf.evaluate((src) => { document.body.innerHTML = `<iframe sandbox="allow-scripts" width="390" height="700" src="${src}"></iframe>`; }, `src/content/courses/films/${id}.html?theme=${theme}&lang=${lang}${extra}`);
      const fr = pf.frameLocator('iframe');
      await fr.locator('.fp-poster-go').click({ timeout: 5000 });
      const data = JSON.parse(await fr.locator('#film-data').textContent());
      const caption = async () => (await fr.locator('.fp-cap').innerText()).trim();
      // Waits for the state itself, not a fixed time: a busy machine is slow, not wrong.
      const captioned = () => fr.locator('.fp-cap', { hasText: /\S/ }).waitFor({ timeout: 5000 }).then(() => true, () => false);
      const atScene = (n) => fr.locator(`html[data-scene="${n}"]`).waitFor({ state: 'attached', timeout: 5000 }).then(() => true, () => false);
      if (!(await captioned())) bad.push(`${where}: caption empty after play`);
      // the last scene, then the end and replay
      await fr.locator('[data-act="scenes"]').click();
      await fr.locator('.fp-item').last().click();
      if (!(await atScene(data.scenes.length))) bad.push(`${where}: the last scene does not show`);
      await pf.waitForTimeout(300); // time for an error in the scene to come up
      if (!(await captioned())) bad.push(`${where}: caption empty in the last scene`);
      if (lang === 'en') {
        const dutch = data.scenes.flatMap((s) => s.terms).filter((t) => t.nl.toLowerCase() !== t.en.toLowerCase()).map((t) => t.nl.toLowerCase());
        for (let i = 0; i < data.scenes.length; i++) {
          await fr.locator('[data-act="scenes"]').click();
          await fr.locator('.fp-item').nth(i).click();
          if (!(await atScene(i + 1))) bad.push(`${where}: scene ${i + 1} does not show`);
          await pf.waitForTimeout(120);
          const text = (await caption()).toLowerCase();
          const hit = dutch.find((w) => new RegExp(`(^|[^\\p{L}-])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}-])`, 'u').test(text));
          if (hit) bad.push(`${where}: Dutch "${hit}" in the English caption of scene ${i + 1}`);
        }
      }
      if (extra.includes('muted')) {
        // muted, the clock runs freely: to the end, the end card, replay
        await fr.locator('.fp-range').evaluate((r) => { r.value = r.max; r.dispatchEvent(new Event('input')); });
        const ds = await fr.locator('.fp').evaluate((m) => ({ ...m.dataset }));
        if (ds.ended !== '1' && ds.playing !== '1') await fr.locator('[data-act="play"]').click();
        await fr.locator('.fp[data-ended="1"]').waitFor({ state: 'attached', timeout: 10000 });
        await fr.locator('.fp-again').click();
        if (!(await atScene(1))) bad.push(`${where}: replay did not start at scene 1`);
      } else if (extra.includes('reduce') && !(await fr.locator('[data-act="next"]').isVisible())) bad.push(`${where}: reduced motion has no Next button`);
      if (bad.length > before) bad.splice(before, bad.length - before, `${where}: ${bad.slice(before).join(' | ').slice(0, 300)}`);
    }
  }
  await cf.close();
  if (bad.length) throw new Error(bad.join('\n'));
});
}

group('listen back');
await step('listen back: ask once, rounds kept, Terugluisteren plays at 1.25x, checklist, rating, one point for the next round', async () => {
  await page.goto(BASE);
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('spraakwater:v1'));
    window.name = JSON.stringify({ lbLang: st.settings.lang }); // put back at the end
    st.settings = { ...st.settings, record: false, mode: 'speak', lang: 'nl' };
    st.ui = { ...st.ui, recordAsked: false, nextModifier: null };
    localStorage.setItem('spraakwater:v1', JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(async () => {
    await new Promise((res) => { const r = indexedDB.deleteDatabase('vantage-recordings'); r.onsuccess = r.onerror = r.onblocked = () => res(); });
    // Fake mic and MediaRecorder: each recording is one second of real (silent) WAV, so it plays.
    const wav = () => {
      const rate = 8000; const n = rate; const buf = new ArrayBuffer(44 + n * 2); const v = new DataView(buf);
      const str = (o, x) => { for (let i = 0; i < x.length; i++) v.setUint8(o + i, x.charCodeAt(i)); };
      str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true);
      v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
      v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
      return new Blob([buf], { type: 'audio/wav' });
    };
    window.__mr = { starts: 0, stops: 0 };
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) } });
    window.MediaRecorder = class {
      constructor() { this.state = 'inactive'; this.mimeType = 'audio/wav'; }
      start() { this.state = 'recording'; window.__mr.starts += 1; }
      stop() {
        this.state = 'inactive'; window.__mr.stops += 1;
        setTimeout(() => { if (this.ondataavailable) this.ondataavailable({ data: wav() }); if (this.onstop) this.onstop(); }, 20);
      }
    };
  });
  const round = async (stars) => {
    await page.evaluate(async () => {
      const { makePrompt } = await import('./src/core/lesson.js');
      const { default: nl } = await import('./src/content/prompts.nl.js');
      window.__lbPrompt = window.__lbPrompt || makePrompt('minute', nl, Math.random, {});
      window.__app.session = null;
      window.__app.go('round', { prompt: window.__lbPrompt, modifier: null, timing: { prepS: 0, answerS: 22, questions: 1 } });
    });
    await page.getByRole('button', { name: 'Start' }).click();
    await page.waitForTimeout(1300);
    await page.getByRole('button', { name: 'Klaar' }).click();
    await page.locator('.stats').first().waitFor({ timeout: 8000 });
    if (stars) await rate(page, stars);
  };
  // 1. Recording is off: the feedback asks once, with the Android caveat.
  await round(4);
  await seeCard(page, '.record-ask', { timeout: 3000 });
  await page.locator('.record-ask', { hasText: 'Android' }).waitFor({ timeout: 3000 });
  await shot('80-listen-ask');
  await page.getByRole('button', { name: 'Ja, opnemen' }).click();
  await page.locator('.record-ask', { hasText: 'Opnemen staat aan' }).waitFor();
  await goOn(page);
  // 2. Two recorded rounds on the same prompt; no second question.
  for (const r of [4, 4]) {
    await round(r);
    if (await page.locator('.record-ask').count()) throw new Error('asked twice');
    await page.locator('audio').waitFor({ state: 'attached', timeout: 3000 });
    await goOn(page);
    await page.locator('.btn-hero').waitFor();
  }
  const mr = await page.evaluate(() => window.__mr);
  if (mr.starts !== 2 || mr.stops !== 2) throw new Error(`recorder ${JSON.stringify(mr)}`);
  // 3. Terugluisteren from the Spreken home: grouped by exercise, newest first.
  await page.locator('.lb-entry', { hasText: '2 opnames' }).waitFor({ timeout: 3000 });
  await page.locator('.lb-entry').click();
  await page.locator('.lb-group .lb-item').nth(1).waitFor({ timeout: 3000 });
  if ((await page.locator('.lb-group').count()) !== 1) throw new Error('expected one exercise group');
  if ((await page.locator('main .btn-primary').count()) !== 1) throw new Error('one primary on the list');
  await page.locator('.lb-item .lb-play').first().click();
  await page.locator('.lb-item .lb-speed button', { hasText: '1,25×' }).click();
  await page.waitForFunction(() => { const a = document.querySelector('.lb-item audio'); return a && a.currentTime > 0 && a.playbackRate === 1.25; }, null, { timeout: 4000 });
  await shot('81-listen-list');
  // 4. The exercise, as cards: listen, the checklist, how it sounded now, one point; then before and after.
  await page.locator('.lb-start').click();
  await page.locator('.lb-prompt .fc-back audio').waitFor();
  if (await page.locator('main .btn-primary').count()) throw new Error('no filled button in the exercise');
  if ((await page.locator('.lb-check').count()) !== 5) throw new Error('checklist needs five points');
  if (await page.locator('.lb-prompt .reel-next').isVisible()) throw new Error('the way on shows before listening');
  await page.keyboard.press('ArrowRight');
  if (!(await page.locator('.lb-prompt.deck-top').count())) throw new Error('a card moved before listening');
  await page.locator('.lb-prompt .lb-speed button', { hasText: '1,25×' }).click();
  await shot('82-listen-exercise');
  await page.locator('.lb-prompt audio').evaluate((a) => a.play());
  await page.locator('.lb-prompt .reel-next').click();
  await page.waitForTimeout(600);
  await page.locator('.lb-check', { hasText: 'Opening in één zin' }).click();
  await page.locator('.lb-check', { hasText: 'Rustig tempo' }).click();
  await shot('82b-listen-checks');
  await page.locator('.lb-checks .reel-next').click();
  await page.waitForTimeout(600);
  await page.locator('.lb-after .rate-btn').nth(2).click();
  await page.locator('.lb-gap', { hasText: 'te hoog' }).waitFor();
  await page.waitForTimeout(600);
  if (await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')).history.some((e) => e.listen))) throw new Error('stored before the last card');
  await page.locator('.lb-after .reel-next').click();
  await page.waitForTimeout(600);
  await page.locator('.lb-point', { hasText: 'Weinig stopwoorden' }).click();
  await page.locator('.lb-fix .fc-back').waitFor();
  await page.waitForTimeout(600);
  await shot('82c-listen-point');
  await page.locator('.lb-fix .reel-next').click();
  await page.locator('.lb-compare.deck-top .lb-col').nth(1).waitFor();
  if (!(await page.locator('.lb-compare mark').count())) throw new Error('fillers not marked in the transcripts');
  await page.waitForTimeout(600);
  await shot('83-listen-compare');
  await page.evaluate(() => window.__app.updateSettings({ theme: 'dark' }));
  await shot('84-listen-exercise-dark');
  await page.locator('.lb-compare .reel-prev').click();
  await page.waitForTimeout(600);
  await page.locator('.lb-done').click();
  await page.locator('.lb-item', { hasText: 'teruggeluisterd' }).waitFor({ timeout: 3000 });
  await shot('85-listen-list-dark');
  await page.evaluate(() => { window.__app.updateSettings({ theme: 'auto' }); });
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const listened = st.history.find((e) => e.listen);
  if (!listened || listened.listen.before !== 4 || listened.listen.after !== 3) throw new Error(`listen not in history: ${JSON.stringify(listened && listened.listen)}`);
  if (!st.ui.nextModifier || st.ui.nextModifier.id !== 'noFillers') throw new Error(`next modifier ${JSON.stringify(st.ui.nextModifier)}`);
  // 5. The point becomes the next round's modifier, once; the gap shows on Progress.
  await page.evaluate(() => window.__app.startDrill('minute'));
  await page.locator('.modifier-chip', { hasText: 'Geen stopwoorden' }).waitFor({ timeout: 3000 });
  await page.locator('.modifier-chip .mod-from').waitFor();
  await page.evaluate(() => window.__app.go('progress'));
  await page.locator('.listen-calib', { hasText: 'Na het terugluisteren' }).waitFor({ timeout: 3000 });
  // 6. Delete all from Settings.
  await page.evaluate(() => window.__app.go('settings'));
  page.once('dialog', (d) => d.accept());
  await page.locator('.rec-clear', { hasText: '(2)' }).click();
  await page.locator('.rec-clear').waitFor({ state: 'detached', timeout: 3000 });
  const left = await page.evaluate(async () => (await (await import('./src/core/recordings.js')).recordings().list()).length);
  if (left !== 0) throw new Error(`${left} recordings left`);
  await page.evaluate(() => {
    window.__app.setState({ ...window.__app.state, ui: { ...window.__app.state.ui, nextModifier: null } });
    let lang = 'nl';
    try { lang = JSON.parse(window.name).lbLang || 'nl'; } catch { /* default */ }
    window.name = '';
    window.__app.updateSettings({ record: false, lang });
  });
});

// ---- v16 flair: goal ring, path map, medals, the old check route, Andon ----
async function flairContext(seed = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c.route(FILM_URL, fulfillStub);
  const p = await c.newPage();
  p.on('pageerror', onPageError);
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(BASE);
  await p.evaluate(async (s) => {
    const { isoWeekKey } = await import('./src/core/boss.js');
    const { dayKey } = await import('./src/core/progress.js');
    const today = dayKey(new Date());
    localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, weekly: { week: isoWeekKey(new Date()), focus: null }, xp: 140, xpDays: { [today]: 18 }, streak: { count: 4, lastDay: today }, ...s }));
  }, seed);
  await p.reload();
  const shotP = async (n, opts = {}) => {
    const text = await p.evaluate(() => document.body.innerText);
    if (/(?<![A-Za-z])(null|undefined|NaN)/.test(text)) errors.push(`${n}: stray null/undefined/NaN on screen`);
    await p.screenshot({ path: `${out}/${n}.png`, fullPage: true, animations: 'disabled', ...opts });
  };
  const dark = async (on) => {
    await p.evaluate((on) => window.__app.updateSettings({ theme: on ? 'dark' : 'light' }), on);
    await p.waitForFunction((on) => document.documentElement.dataset.theme === (on ? 'dark' : 'light'), on);
  };
  return { c, p, shotP, dark };
}

group('flair');
await step('flair: start ring and title, path map with the bronze seal, an old check route lands on the module screen, Andon in a review, the goal setting', async () => {
  const flowIds = await page.evaluate(async () => (await import('/src/content/courses/index.js')).MODULES.find((m) => m.id === 'eng.flow').lessons);
  const lessons = Object.fromEntries(flowIds.map((id, i) => [id, { read: 1000 + i, passed: 1000 + i }]));
  const { c, p, shotP, dark } = await flairContext({ ui: { subject: 'start' }, courses: { eng: { lessons, sessions: [] } } });
  // Start screen: the ring (18/30 of the default goal) and the flame over the painting; no level line.
  await p.locator('.start-bar .goal-ring').waitFor();
  if (await p.locator('.start-bar .goal-ring').getAttribute('aria-label') !== 'Dagdoel: 18 van 30 XP') throw new Error('start ring label');
  if ((await p.locator('.start-bar .goal-num').innerText()).trim() !== '18/30') throw new Error('start ring number');
  if ((await p.locator('.start-flame b').innerText()).trim() !== '4') throw new Error('flame next to the ring');
  if (await p.locator('.start', { hasText: 'Level 2' }).count()) throw new Error('the level line is back on the start screen');
  // The quiet backfill line, once: his earlier work earned bronze and a title.
  await p.locator('.flair-note', { hasText: 'medaille' }).waitFor();
    await onePrimary(p, 'start screen with the ring');
  await shotP('flair-01-start-390');
  await dark(true);
  await shotP('flair-01-start-390-dark');
  await dark(false);
  // Course home: the path map, the bronze seal on the module and at its end, the check flag.
  await p.locator('.start-tile-eng').click();
  await p.locator('.course-home').waitFor();
  if (!(await p.locator('.top .title-tag', { hasText: 'Leerling' }).count())) throw new Error('no title on the Engineering home');
  const row = await turnTo(p, 'eng.flow');
  await row.locator('.medal-bronze', { hasText: 'Brons' }).waitFor();
  await shotP('flair-02-course-home-390');
  await row.click();
  const mod = p.locator('.module-screen');
  await mod.locator('.path-end .medal-bronze').waitFor();
  if (await mod.locator('.topic-row').first().locator('.ch-bars i.on').count() !== 4) throw new Error('a finished topic has not four full bars');
  await mod.locator('.module-next .next-label', { hasText: 'Module klaar' }).waitFor();
  // v18 T2 replaced the check button on the module screen by the level tests (the Expert test is the final
  // test): the button is gone, the check screen stays reachable for old links and records.
  if (await mod.locator('.check-btn').count()) throw new Error('the module screen still has the check button (replaced by the level tests)');
  if (!(await mod.locator('.tests .test-chip').count())) throw new Error('the module screen shows no practice tests');
  await mod.scrollIntoViewIfNeeded();
  await mod.screenshot({ path: `${out}/flair-02-path-medal-390.png`, animations: 'disabled' });
  await dark(true);
  await mod.locator('.path-end .medal-bronze').waitFor();
  await mod.screenshot({ path: `${out}/flair-02-path-medal-390-dark.png`, animations: 'disabled' });
  await dark(false);
  // The module check is gone (11 Dec): an old 'check' route (old link, saved route) lands on the module screen.
  await p.evaluate(async () => window.__app.go('check', { subject: 'eng', moduleId: 'eng.flow', from: (await import('/src/core/moduleexit.js')).FROM_MODULE }));
  const mod2 = p.locator('.module-screen');
  await mod2.locator('.path-end').waitFor();
  if (await p.locator('.check-intro, .check-done, .check-start').count()) throw new Error('an old check route opened a check screen');
  if (await mod2.locator('.check-btn, .check-tomorrow').count()) throw new Error('the module screen offers the check again (replaced by the level tests)');
  // Without a module the old route lands on Today, not on a blank screen.
  await p.evaluate(() => window.__app.go('check', {}));
  await p.locator('main').first().waitFor();
  if (await p.evaluate(() => document.getElementById('app').dataset.screen) !== 'home') throw new Error('an old check route without a module did not land on home');
  // Ken on the back of a card in a review.
  await p.evaluate(() => window.__app.go('due', { subject: 'eng', questionIds: ['eng.flow.takt#r0', 'eng.flow.takt#r1'] }));
  const dueQs = await p.evaluate(async () => {
    const mod = await window.__app.openModule('eng', 'eng.flow');
    const l = mod.lessons.find((x) => x.id === 'eng.flow.takt');
    return [l.recall[0], l.recall[1]];
  });
  for (const [i, q] of dueQs.entries()) {
    await p.locator('.quiz-card .fc-count', { hasText: `Vraag ${i + 1} van 2` }).waitFor();
    if (i === 0) await answerQ(p, q, { wrong: true });
    await answerQ(p, q);
    if (i === 0) await dueNext(p);
  }
  await p.locator('.fc-back img.guide').waitFor();
  await shotP('flair-05-andon-review-390');
  await dark(true);
  await shotP('flair-05-andon-review-390-dark');
  await dark(false);
  // Settings: the goal to 20; the start ring reads x/20.
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.goal-picker button', { hasText: 'Licht (20 XP)' }).click();
  await p.locator('.goal-picker button.on', { hasText: 'Licht (20 XP)' }).waitFor();
  await p.evaluate(() => { window.__app.setSubject('start'); window.__app.go('home'); });
  await p.locator('.start-bar .goal-num', { hasText: '/20' }).waitFor();
  await c.close();
});

// Gives some answer (right or wrong) to the visible question, whatever its kind: choice, number, select all, fill in
// the word, order, match. The tests draw from the bank, which holds every kind.
async function answerAnyKind(p) {
  await p.waitForTimeout(200); // the moment the tap shows
  await cardStill(p); // the last card may still be on its way out
  if (await p.locator('.hand-in.deck-top').count()) return; // that was the last question
  const card = p.locator('.deck-top .quiz-card');
  if (await card.locator('.quiz-num').count()) { await card.locator('.quiz-num').fill('1'); await card.locator('.quiz-actions .btn-primary').click(); return; }
  if (await card.locator('.kind-all').count()) { await card.locator('.opt-tick').first().click(); await card.locator('.quiz-check').click(); return; }
  if (await card.locator('.kind-gap').count()) {
    if (await card.locator('.gap-chip').count()) await card.locator('.gap-chip').first().click();
    else await card.locator('.gap-input').fill('x');
    await card.locator('.quiz-check').click();
    return;
  }
  if (await card.locator('.kind-order').count()) {
    while (await card.locator('.order-item').count()) await card.locator('.order-item').first().click();
    await card.locator('.quiz-check').click();
    return;
  }
  if (await card.locator('.kind-match').count()) {
    while (await card.locator('.match-col').first().locator('.match-item:not(.paired)').count()) {
      await card.locator('.match-col').first().locator('.match-item:not(.paired)').first().click();
      await card.locator('.match-col').last().locator('.match-item:not(.paired)').first().click();
    }
    await card.locator('.quiz-check').click();
    return;
  }
  await card.locator('.quiz-opts .opt').first().click();
}

// v18 T2: practice tests. Every pm.plan lesson passed: the module screen shows the topic test stops and the four
// level tests; a Basis level test has no hints and tells nothing before he hands in, scores, stores its record, and the screen shows the score.
group('tests');
await step('practice tests: module screen rows, no hints, handed in, score and record, the screen shows the result', async () => {
  const ids = await (async () => { const c = await browser.newContext(); const pg = await c.newPage(); await pg.goto(BASE); const r = await pg.evaluate(async () => (await import('./src/content/courses/index.js')).MODULES.find((m) => m.id === 'pm.plan').lessons); await c.close(); return r; })();
  const lessons = Object.fromEntries(ids.map((id) => [id, { passed: 1, read: 1 }]));
  // One XP short of the daily goal, so passing the test is the big moment (the goal reached).
  const { c, p, shotP } = await topicContext({ ui: { subject: 'pm' }, xp: 29, xpDays: { [dayKey(new Date())]: 29 }, courses: { pm: { lessons, sessions: [] }, eng: { lessons: {}, sessions: [] } } });
  await p.evaluate(() => window.__app.go('module', { subject: 'pm', moduleId: 'pm.plan' }));
  const ms = p.locator('.module-screen');
  await ms.waitFor();
  if ((await ms.locator('.topic-tests button.test-chip').count()) !== 4) throw new Error('a topic test for every finished topic');
  if ((await ms.locator('.level-tests button.test-chip').count()) !== 4) throw new Error('four level tests open');
  await shotP('tests-module-nl');
  await ms.locator('button.test-chip').first().click();
  await p.locator('.test-intro .reel-next:visible').waitFor();
  await shotP('tests-intro-nl');
  await p.locator('.test-intro .reel-next').click();
  await p.locator('.deck-top .quiz-card').waitFor();
  if (await p.locator('.quiz-hint-btn').count()) throw new Error('a test has no hint');
  for (let i = 0; i < 40 && !(await p.locator('.hand-in.deck-top').count()); i++) await answerAnyKind(p);
  await p.locator('.hand-in.deck-top').waitFor();
  // nothing counts before he hands in
  if (await p.evaluate(() => (JSON.parse(localStorage.getItem('spraakwater:v1')).courses.pm.tests || {})['pm.plan/level/1'])) throw new Error('a record before he handed in');
  await cardStill(p);
  await p.locator('.test-hand').click();
  await p.locator('.test-done.deck-top').waitFor();
  await cardStill(p);
  await shotP('tests-done-nl');
  // UI phase 3: the score leads and Andon follows the result (random answers usually miss: a miss lights the middle
  // segment, ochre, and celebrates nothing; a pass celebrates). The goal is one quiet line with the small ring.
  const passed = await p.locator('.test-done.passed').count();
  if ((await p.locator('.test-done').first().evaluate((e) => e.firstElementChild.className)) !== 'result-score') throw new Error('the score does not lead the result');
  if (!(await p.locator('.test-done .result-figure', { hasText: '%' }).count())) throw new Error('no score figure');
  // A miss celebrates nothing; a pass has at most one big moment (a title or a medal, never the goal).
  if ((await p.locator('.test-done .celebrate-big').count()) > (passed ? 1 : 0)) throw new Error('a big moment on a missed test, or more than one');
  if (await p.locator('.test-done .celebrate-goal').count()) throw new Error('the goal is a big moment');
  if (!(await p.locator('.test-done .result-count .sr', { hasText: '%' }).count())) throw new Error('the score has no text after the heading');
  if (!(await p.locator('.test-done > .test-bars ~ .result-goal').count())) throw new Error('the goal line is not under the topic bars');
  if (passed) {
    if (!(await p.locator('.test-done img.guide[src$="back.webp"]').count())) throw new Error('Ken does not look out on a pass');
  } else if (!(await p.locator('.test-done img.guide[src$="sit.webp"]').count())) throw new Error('Ken does not show the miss');
  if ((await p.locator('.test-done .result-goal .goal-ring').count()) !== 1 || (await p.locator('.test-done .goal-ring').count()) !== 1) throw new Error('the goal is not one quiet line with the small ring');
  if (await p.locator('.test-done .result-goal .goal-ring').getAttribute('aria-label') !== 'Dagdoel: 30 van 30 XP') throw new Error('ring not at the new value');
  await shotP('flair-04-celebration-390');
  await p.emulateMedia({ colorScheme: 'dark' });
  await shotP('flair-04-celebration-390-dark');
  await p.emulateMedia({ colorScheme: 'light' });
  // Reduced motion: the end state is there at once.
  await p.emulateMedia({ reducedMotion: 'reduce' });
  const opacity = await p.locator('.test-done img.guide').first().evaluate((e) => getComputedStyle(e).opacity);
  if (opacity !== '1') throw new Error(`reduced motion: Ken opacity ${opacity}`);
  await p.screenshot({ path: `${out}/flair-04-celebration-390-reduced.png`, fullPage: true });
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('spraakwater:v1')));
  const rec = saved.courses.pm.tests['pm.plan/level/1'];
  if (!rec || rec.attempts !== 1 || rec.items.length < 4 || rec.items.some((id) => /#b\d+$/.test(id) && (saved.courseReviews || {})[`nl|${id}`])) throw new Error(`test record: ${JSON.stringify(rec)}`);
  await p.locator('.test-done .test-back').click();
  await ms.waitFor();
  if (!(await ms.locator('.test-chip').first().innerText()).includes(`${rec.best}%`)) throw new Error('the level test chip shows the score');
  await c.close();
});
// v18 T3: the AI extra test on a topic test. With a key: the button, a generated set that passed the checks, "Klopt niet"
// leaves a question out and puts it on the local list (Settings), the set is cached on the device. Without a key: no button.
const EXTRA_ITEMS_NL = [{"topic":"breakdown","level":1,"kind":"mc","source":{"lesson":"pm.plan.wbs","quote":"groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen"},"q":"Je plant een werkpakket van 150 uur voor één analist. Wat is het probleem hiervan?","options":["Het is te groot om te volgen en verbergt verrassingen","Het is te klein om te managen en kost te veel overleg","Het heeft geen werkwoord in de naam van het pakket","Het heeft een tweede analist nodig om te beginnen"],"answer":"Het is te groot om te volgen en verbergt verrassingen","why":"Een pakket groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen."},{"topic":"breakdown","level":1,"kind":"all","source":{"lesson":"pm.plan.wbs","quote":"Elk pakket krijgt een werkwoord, een eigenaar en een definition of done"},"q":"Wat krijgt elk werkpakket? Kies alles wat past.","options":["Een werkwoord","Een eigenaar","Een definition of done","Een eigen resultaat","Een tweede pakket als reserve"],"answers":["Een werkwoord","Een eigenaar","Een definition of done"],"why":"Elk pakket krijgt een werkwoord, een eigenaar en een definition of done."},{"topic":"breakdown","level":1,"kind":"gap","source":{"lesson":"pm.plan.wbs","quote":"Mensen committeren zich aan wat ze zelf hebben helpen opdelen"},"q":"Vul het ontbrekende woord in.","text":"Mensen ___ zich aan wat ze zelf hebben helpen opdelen.","accept":["committeren"],"choices":["committeren","verzetten","onderwerpen","verontschuldigen"],"why":"Mensen committeren zich aan wat ze zelf hebben helpen opdelen."},{"topic":"breakdown","level":1,"kind":"num","source":{"lesson":"pm.plan.wbs","quote":"groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen"},"q":"Een teamleider verdeelt een pakket van 240 uur in gelijke pakketten van 60 uur. Hoeveel pakketten krijgt hij?","number":4,"tolerance":0.1,"unit":"pakketten","why":"240 gedeeld door 60 is 4."},{"topic":"breakdown","level":1,"kind":"order","source":{"lesson":"pm.plan.wbs","quote":"Schrijf er vier tot zeven op. Activiteiten komen later, eronder"},"q":"Zet de stappen van een opdeling in de juiste volgorde.","items":["Vraag wat er is als het project klaar is","Schrijf vier tot zeven resultaten op","Deel elk resultaat op in werkpakketten","Geef elk pakket een eigenaar"],"why":"Eerst de resultaten, de activiteiten komen later, eronder."},{"topic":"breakdown","level":1,"kind":"match","source":{"lesson":"pm.plan.wbs","quote":"Samen dekken de takken al het werk, en niets buiten het project"},"q":"Koppel elke situatie aan wat die zegt over de opdeling.","pairs":[["Niemand regelt de toegang tot data","Er mist werk in de boom"],["Een pakket van 500 uur","Te groot om te volgen"],["Een pakket van 2 uur","Micromanagement"]],"why":"De takken dekken al het werk; de grootte van een pakket is aan twee kanten begrensd."}];
group('extra');
await step('extra test: button with a key, generated set, Klopt niet, cache, list in Settings; no button without a key', async () => {
  const ids = await (async () => { const c = await browser.newContext(); const pg = await c.newPage(); await pg.goto(BASE); const r = await pg.evaluate(async () => (await import('./src/content/courses/index.js')).MODULES.find((m) => m.id === 'pm.plan').lessons); await c.close(); return r; })();
  const lessons = Object.fromEntries(ids.map((id) => [id, { passed: 1, read: 1 }]));
  const seed = (settings) => ({ settings, ui: { subject: 'pm' }, courses: { pm: { lessons, sessions: [] }, eng: { lessons: {}, sessions: [] } } });
  const open = (p) => p.evaluate(() => window.__app.go('test', { subject: 'pm', moduleId: 'pm.plan', testId: 'pm.plan/topic/breakdown' }));
  const bare = await topicContext(seed({}));
  await open(bare.p);
  await bare.p.locator('.test-intro .reel-next:visible').waitFor();
  if (await bare.p.locator('.test-extra').count()) throw new Error('no key: no extra test button');
  await bare.c.close();
  const { c, p, shotP } = await topicContext(seed({ apiKey: 'sk-test' }), { setup: (cx) => cx.route('**/src/vendor/anthropic.js*', (route) => route.fulfill({ contentType: 'application/javascript', body: FAKE_SDK })) });
  await p.evaluate((items) => { window.__extraItems = items; }, EXTRA_ITEMS_NL);
  await open(p);
  await p.locator('.test-extra-btn').waitFor();
  await shotP('tests-extra-intro-nl');
  await p.locator('.test-extra-btn').click();
  await p.locator('.deck-top .quiz-card').waitFor();
  const gen = await p.evaluate(() => JSON.stringify(window.__genReq));
  if (/sk-test/.test(gen) || !gen.includes('pm.plan.wbs')) throw new Error('the request holds the lesson text and no key');
  if ((await p.evaluate(() => window.__coachOpts.apiKey)) !== 'sk-test') throw new Error('the key reaches the SDK');
  if (await p.locator('.quiz-hint-btn').count()) throw new Error('an extra test has no hint');
  // flag every generated question: each is left out and listed
  for (let i = 0; i < 12 && !(await p.locator('.hand-in.deck-top').count()); i++) { await cardStill(p); await p.locator('.deck-top .quiz-flag').click(); await p.waitForTimeout(50); }
  await p.locator('.hand-in.deck-top').waitFor();
  await cardStill(p);
  await p.locator('.test-hand').click();
  await p.locator('.test-extra-done.deck-top').waitFor();
  await cardStill(p);
  await shotP('tests-extra-done-nl');
  const done = await p.locator('.test-extra-done').innerText();
  if (!/6 gemeld/.test(done)) throw new Error(`done screen: ${done}`);
  const st = await p.evaluate(() => ({ sets: JSON.parse(localStorage.getItem('vp:testgen:v1')), flags: JSON.parse(localStorage.getItem('vp:testgen:flags:v1')), app: JSON.parse(localStorage.getItem('spraakwater:v1')) }));
  if (Object.values(st.sets)[0].length !== 1 || st.flags.length !== 6) throw new Error('cache and flag list');
  if (JSON.stringify([st.sets, st.flags]).includes('sk-test')) throw new Error('the key is in the cache');
  if (st.app.courses.pm.sessions.filter((x) => x.kind === 'extratest').length !== 1) throw new Error('one session per extra test');
  if (Object.keys(st.app.courseReviews || {}).some((k) => /#g\d+$/.test(k))) throw new Error('generated questions in the reviews');
  await p.evaluate(() => window.__app.go('settings'));
  await p.locator('.flag-item').first().waitFor();
  if ((await p.locator('.flag-item').count()) !== 6) throw new Error('six reported questions in Settings');
  await shotP('settings-flagged-nl');
  await c.close();
});
group('offline');
await step('offline after first load', async () => {
  await page.goto(BASE);
  // The worker is ready once the whole shell (a few hundred files) is stored: that takes long on a busy machine.
  await page.waitForFunction(() => navigator.serviceWorker.ready.then(() => !!navigator.serviceWorker.controller), null, { timeout: 60000 });
  // the film stub stays online: offline the video request must really fail
  await ctx.unroute(FILM_URL);
  await ctx.setOffline(true);
  await page.reload();
  await page.locator('.btn-hero').waitFor({ timeout: 5000 });
  // Every screen works offline (all modules come from the service worker cache).
  for (const screen of ['progress', 'settings', 'realweek', 'weekly', 'glossary']) {
    await page.evaluate((sc) => window.__app.go(sc), screen);
    await page.locator(`main.screen.${screen}`).waitFor({ timeout: 5000 });
  }
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: 'eng.flow.oee' }));
  await page.locator('.pre-card').waitFor({ timeout: 5000 });
  // A film lesson offline, the video never cached: the Film step plays the
  // HTML film instead. A sandboxed frame's own navigation skips the service
  // worker, so the page goes in as srcdoc from the cache, never an empty frame.
  await page.evaluate(() => window.__app.go('lesson', { subject: 'eng', moduleId: 'eng.machining', lessonId: 'eng.machining.cutting' }));
  // The level opener comes from the service worker cache too: its card first (on the deck, behind the trail for a
  // lesson in micro lessons), the arrow begins the lesson.
  await page.locator('.opener-card, .lesson .trail-go').first().waitFor({ timeout: 5000 });
  if (await page.locator('.trail-go').count()) await page.locator('.trail-go').click();
  await page.locator('.opener-card .reel-next').click();
  await page.locator('.pre-card').waitFor();
  await openAtPart(page, 'eng', 'machining', 'eng.machining.cutting', 4); // the film's own micro lesson
  await page.frameLocator('.film-card .film-frame').locator('.fp-poster-go').waitFor({ timeout: 8000 });
  await page.locator('details.read-along summary').click();
  await page.locator('details.read-along .read-scene').first().waitFor();
  // A lesson figure shows offline too: srcdoc from the service worker's cache.
  await readPart(page, await openAtPart(page, 'eng', 'lines', 'eng.lines.safety', 3), 3, { stopAtLast: true });
  await page.frameLocator('.figure-frame').locator('svg.iso-svg').first().waitFor({ timeout: 8000 });
  await page.evaluate(() => window.__app.go('home'));
  await page.locator('.drill-frame').click();
  await page.locator('.intro-card').waitFor({ timeout: 5000 });
  await ctx.setOffline(false);
});

// The micro-lesson checks (e2e/micro.mjs, also runnable on its own): each section is one step here.
for (const sec of microSections) {
  group(sec.name, { set: 'micro' });
  await step(sec.name, async () => {
    const errs = await sec.run({ browser, server, out });
    if (errs.length) throw new Error(errs.join(' / '));
  });
}

await browser.close();
server.stop();
if (isWorker()) console.log(REPORT + JSON.stringify({ seen, ran }));
if (process.env.E2E_ONLY && !ran.length) { console.log(`no step contains "${process.env.E2E_ONLY}"`); process.exit(1); }
if (errors.length) { console.log('\nERRORS:\n' + errors.join('\n')); process.exit(1); }
console.log('\nall good');
