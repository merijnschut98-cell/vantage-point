import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Every shipped module must be in the service worker shell, or the app breaks offline.
test('service worker precaches every source file', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
  for (const file of walk('src')) assert.ok(sw.includes(`'${file}'`), `${file} missing from sw.js`);
  for (const file of fs.readdirSync('icons').filter((f) => !f.startsWith('maskable.svg'))) {
    assert.ok(sw.includes(`'icons/${file}'`), `icons/${file} missing from sw.js`);
  }
});

// The Pages deploy copies an explicit list; anything the app loads must be on it.
test('the deploy copies every top-level path the service worker precaches', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const wf = fs.readFileSync('.github/workflows/pages.yml', 'utf8');
  const cp = (wf.match(/cp -r ([^\n]+) _site\//) || [])[1] || '';
  const copied = new Set(cp.trim().split(/\s+/));
  const shell = [...sw.matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((p) => /^[\w.-]+(\/|$)/.test(p) && !p.startsWith('http'));
  for (const p of shell) {
    if (p === './') continue;
    const top = p.split('/')[0];
    if (!/\./.test(top) && !p.includes('/')) continue;
    assert.ok(copied.has(top), `${p}: '${top}' is not copied by the deploy`);
  }
});

// Runs sw.js in a sandbox with a fake cache and returns its event handlers.
async function loadWorker(store, extra = {}) {
  const vm = await import('node:vm');
  const handlers = {};
  const key = (req) => (typeof req === 'string' ? req : req.url);
  const cache = {
    put: async (req, res) => { store.set(key(req), res); },
    delete: async (req) => store.delete(key(req)),
    match: async (req) => store.get(key(req)),
    addAll: async () => {},
  };
  const ctx = {
    URL, Request, Response, Promise, console,
    location: { origin: 'https://x.test' },
    self: { addEventListener: (type, fn) => { handlers[type] = fn; } },
    caches: {
      open: async () => cache,
      match: async (req) => store.get(new URL(key(req)).origin + new URL(key(req)).pathname),
      keys: async () => [],
    },
    fetch: async () => new Response('page', { status: 200 }),
    setTimeout: (fn) => setTimeout(fn, 5),
    ...extra,
    importScripts: (...files) => { for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx); },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('sw.js', 'utf8'), ctx);
  return handlers;
}

function fire(handlers, url, method = 'GET') {
  const waits = [];
  let response;
  handlers.fetch({
    request: new Request(url, { method }),
    waitUntil: (p) => waits.push(p),
    respondWith: (p) => { response = p; waits.push(p); },
  });
  return Promise.all(waits).then(() => response);
}

test('background refresh stores one entry per path, without the query string', async () => {
  const store = new Map();
  const handlers = await loadWorker(store);
  for (const q of ['?retry=1', '?retry=2', '?theme=dark&lang=en']) await fire(handlers, `https://x.test/src/content/courses/figures/a.html${q}`);
  assert.deepEqual([...store.keys()], ['https://x.test/src/content/courses/figures/a.html']);
});

test('a HEAD request is answered from the cache, so a figure check works offline', async () => {
  const store = new Map([['https://x.test/f.html', new Response('x', { status: 200 })]]);
  const handlers = await loadWorker(store);
  const res = await fire(handlers, 'https://x.test/f.html?theme=dark', 'HEAD');
  assert.ok(res, 'the worker answers HEAD');
  assert.equal((await res).ok, true);
});

// "Wereld nu" is news: a corrected or withdrawn item has to be right at the next look, not one visit later.
const NEWS = 'https://x.test/src/content/courses/world/now/index.js';
const newsWorker = (fetch) => loadWorker(new Map([[NEWS, new Response('old')], ['https://x.test/a.js', new Response('old')]]), { fetch });
const textOf = async (h, url) => (await (await fire(h, url))).text();

test('the news packs come from the network first, everything else from the cache first', async () => {
  const h = await newsWorker(async () => new Response('new'));
  assert.equal(await textOf(h, `${NEWS}?v=5`), 'new');
  assert.equal(await textOf(h, 'https://x.test/a.js'), 'old');
});

test('offline, on a server error or a slow line the kept news pack is shown', async () => {
  assert.equal(await textOf(await newsWorker(async () => { throw new TypeError('offline'); }), NEWS), 'old');
  assert.equal(await textOf(await newsWorker(async () => new Response('x', { status: 503 })), NEWS), 'old');
  assert.equal(await textOf(await newsWorker(() => new Promise((r) => { setTimeout(() => r(new Response('late')), 60); })), NEWS), 'old');
});

test('a news pack that was taken off the site leaves the cache too', async () => {
  const store = new Map([[NEWS, new Response('old')]]);
  const h = await loadWorker(store, { fetch: async () => new Response('gone', { status: 404 }) });
  assert.equal((await (await fire(h, NEWS))).status, 404);
  assert.equal(store.has(NEWS), false);
});
