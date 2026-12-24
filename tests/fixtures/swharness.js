// Runs sw.js in a sandbox: a device (its caches and its lock live on across workers), a site (one deploy, as the
// network serves it) and a worker (one sw.js on that device, looking at that site).
import fs from 'node:fs';
import vm from 'node:vm';
import { buildShell } from '../../scripts/shell.mjs';

export const ORIGIN = 'https://x.test';
export const BASE = `${ORIGIN}/app/`;
export const SW = fs.readFileSync(new URL('../../sw.js', import.meta.url), 'utf8');

export function device() {
  const caches = new Map();
  const key = (r) => (typeof r === 'string' ? r : r.url);
  const cache = (name) => {
    if (!caches.has(name)) caches.set(name, new Map());
    const m = caches.get(name);
    return {
      put: async (r, res) => { m.set(key(r), { body: Buffer.from(await res.arrayBuffer()), type: res.headers.get('Content-Type'), status: res.status }); },
      match: async (r) => {
        const e = m.get(key(r));
        return e ? new Response(e.body, { status: e.status, headers: e.type ? { 'Content-Type': e.type } : {} }) : undefined;
      },
      delete: async (r) => m.delete(key(r)),
      keys: async () => [...m.keys()].map((url) => ({ url })),
    };
  };
  let held = false;
  const queue = [];
  const locks = {
    request: async (name, options, fn) => {
      if (options.ifAvailable && held) return fn(null);
      while (held) await new Promise((r) => queue.push(r));
      held = true;
      try { return await fn({ name }); } finally { held = false; const next = queue.shift(); if (next) next(); }
    },
  };
  // entries('vantage-shell') → Map of key URL → { body, type, status }
  return { caches, cache, locks, entries: (name) => caches.get(name) || new Map() };
}

// files: { path: body } without './' (it is index.html). cacheName replaces the CACHE of sw.js.
export function site(files, cacheName = 'vantage-point-v1') {
  const list = ['./', ...Object.keys(files)].map((p) => `'${p}'`).join(', ');
  const sw = SW.replace(/const SHELL = \[[\s\S]*?\n\];/, `const SHELL = [${list}];`).replace(/const CACHE = '[^']+';/, `const CACHE = '${cacheName}';`);
  const out = buildShell(sw, (p) => { if (!(p in files)) throw new Error('missing'); return Buffer.from(files[p]); });
  // wire: { path: body } sent instead of the file. down: paths whose request fails. hits: every path asked, with its query.
  return { sw: out.sw, unpinned: sw, sha: out.sha, files: { ...files, 'shell.json': out.json }, wire: {}, down: new Set(), hits: [], inits: [], kind: {} };
}

export function worker(dev, st, { locks = true, sw = st.sw } = {}) {
  const handlers = {};
  const flags = { skipped: 0, claimed: 0, waits: 0 };
  let clients = [{ frameType: 'top-level', url: BASE, visibilityState: 'visible' }];
  let registration = { installing: null, waiting: null };
  const net = { online: true };
  const ctx = {
    URL, Request, Response, Promise, console, TextDecoder, Uint8Array, Array, Set, JSON, Error, crypto: globalThis.crypto,
    setTimeout: (fn) => { flags.waits += 1; fn(); },
    location: { origin: ORIGIN, href: `${BASE}sw.js` },
    caches: { open: async (n) => dev.cache(n), keys: async () => [...dev.caches.keys()], delete: async (n) => dev.caches.delete(n) },
    fetch: async (r, init) => {
      const u = new URL(typeof r === 'string' ? r : r.url);
      const p = u.pathname.slice('/app/'.length) || 'index.html';
      st.hits.push(p + u.search);
      st.inits.push(typeof r === 'string' ? init || {} : {});
      if (!net.online || st.down.has(p)) throw new TypeError('Failed to fetch');
      const body = p in st.wire ? st.wire[p] : st.files[p];
      if (body === undefined) return new Response('not found', { status: 404 });
      const res = new Response(body, { status: 200, headers: { 'Content-Type': 'text/x' } });
      Object.defineProperty(res, 'type', { value: st.kind[p] || 'basic' });
      return res;
    },
    importScripts: (...list) => { for (const f of list) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx); },
  };
  ctx.self = {
    location: ctx.location,
    navigator: locks ? { locks: dev.locks } : {},
    addEventListener: (type, fn) => { handlers[type] = fn; },
    get registration() { return registration; },
    skipWaiting: async () => { flags.skipped += 1; },
    clients: { claim: async () => { flags.claimed += 1; }, matchAll: async () => clients },
  };
  vm.createContext(ctx);
  vm.runInContext(sw, ctx);
  const event = async (type, extra = {}) => {
    const waits = [];
    handlers[type]({ waitUntil: (p) => waits.push(p), ...extra });
    await Promise.all(waits);
  };
  return {
    flags, net,
    install: () => event('install'),
    activate: () => event('activate'),
    message: (data) => event('message', { data }),
    // undefined when the worker leaves the request to the browser
    get: (path, { method = 'GET', url = BASE + path } = {}) => {
      let res;
      handlers.fetch({ request: new Request(url, { method }), waitUntil: () => {}, respondWith: (p) => { res = p; } });
      return res;
    },
    setClients: (list) => { clients = list; },
    setRegistration: (r) => { registration = r; },
  };
}

export const paths = (hits) => hits.map((h) => h.split('?')[0]).sort();
export const text = async (p) => (await p).text();
