// The app refuses to run inside another site's page (security plan, Task 11, F8). tests/fixtures/framed.html puts the app
// in an iframe: it shows the refusal with a link to the top window and runs nothing else. At the top level the app boots,
// and its own sandboxed film frame still says hello (the guard does not hit the app's own frames).
// Run: node e2e/framed.mjs [outDir]
import { startServer } from './serve.mjs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const KEY = 'spraakwater:v1';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const out = process.argv[2] || 'e2e/out';
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
const failures = [];
const check = (ok, msg) => { console.log(ok ? 'ok  ' : 'FAIL', msg); if (!ok) failures.push(msg); };

const ctx = await browser.newContext({ viewport: { width: 360, height: 640 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${server.base}tests/fixtures/framed.html`, { waitUntil: 'networkidle' });
const inner = page.frameLocator('iframe');
await inner.getByText('Vantage Point does not open inside another page.').waitFor({ timeout: 5000 }).catch(() => {});
check(await inner.getByText('Vantage Point does not open inside another page.').isVisible(), 'framed: the English refusal shows');
check(await inner.getByText('Vantage Point opent niet binnen een andere pagina.').isVisible(), 'framed: the Dutch refusal shows');
const link = inner.getByRole('link', { name: 'Open Vantage Point' });
check(await link.getAttribute('target') === '_top', 'framed: the link targets the top window');
const box = await link.boundingBox();
check(!!box && box.height >= 44, `framed: the link is ${box && Math.round(box.height)} px high`);
await page.waitForTimeout(500); // a late registration or write would show up now
const frame = page.frames().find((f) => f !== page.mainFrame());
const state = await frame.evaluate(async (key) => ({
  app: typeof window.__app,
  children: document.querySelectorAll('#app > *').length,
  stored: localStorage.getItem(key),
  workers: (await navigator.serviceWorker.getRegistrations()).length,
}), KEY);
check(state.app === 'undefined', 'framed: window.__app is undefined');
check(state.children === 0, 'framed: #app has no child');
check(state.stored === null, 'framed: no stored state');
check(state.workers === 0, 'framed: no service worker registered');
check(errors.length === 1 && errors[0] === 'framed', `framed: the only page error is "framed" (${JSON.stringify(errors)})`);
await page.screenshot({ path: `${out}/framed.png` });
await link.click();
await page.waitForURL(server.base);
await page.waitForFunction(() => window.__app);
check(true, 'the link opens the app in the whole window');

errors.length = 0;
await page.goto(server.base);
await page.waitForFunction(() => window.__app);
check(await page.getByText('does not open inside another page').count() === 0, 'top level: no refusal');
await page.evaluate(async () => {
  window.__hello = false;
  addEventListener('message', (e) => { if (e.data && e.data.type === 'vp-film' && e.data.op === 'hello') window.__hello = true; });
  const { filmButton } = await import('/src/ui/film.js');
  document.body.append(filmButton(window.__app, 'eng.field.making', null));
});
await page.locator('.film-btn').last().click();
await page.waitForFunction(() => window.__hello, null, { timeout: 10000 }).catch(() => {});
check(await page.evaluate(() => window.__hello), 'top level: the app\'s own film frame says hello');
check(errors.length === 0, `top level: no page errors (${JSON.stringify(errors)})`);

await browser.close();
server.stop();
if (failures.length) process.exit(1);
