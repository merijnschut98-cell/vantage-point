import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { shellOf } from '../scripts/shell.mjs';
import { device, site, worker, paths, text, BASE, SW } from './fixtures/swharness.js';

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
  const wf = fs.readFileSync('.github/workflows/pages.yml', 'utf8');
  const cp = (wf.match(/cp -r ([^\n]+) _site\//) || [])[1] || '';
  const copied = new Set(cp.trim().split(/\s+/));
  for (const p of shellOf(fs.readFileSync('sw.js', 'utf8'))) {
    if (p === './') continue;
    assert.ok(copied.has(p.split('/')[0]), `${p}: '${p.split('/')[0]}' is not copied by the deploy`);
  }
});

const A = { 'index.html': 'index A', 'src/app.js': 'app A', 'src/tips.js': 'tips A', 'brand/a.webp': 'paint A' };
const STORE = 'vantage-shell';
const keyOf = (dev, part) => [...dev.entries(STORE).keys()].find((k) => k.includes(part));
// A phone that runs version A, installed and active.
async function onA() {
  const dev = device();
  const a = site(A, 'vantage-point-v1');
  const w = worker(dev, a);
  await w.install();
  await w.activate();
  return { dev, a, w };
}

test('the repo worker has no pinned list and does not install', async () => {
  assert.equal(SW.split("const LIST_SHA = '';").length, 2, "sw.js holds the line const LIST_SHA = ''; once");
  const a = site(A);
  await assert.rejects(worker(device(), a, { sw: a.unpinned }).install(), /no pinned list/);
});

test('a first visit stores every file once, takes over at once and works offline', async () => {
  const { dev, a, w } = await onA();
  assert.deepEqual(paths(a.hits), ['brand/a.webp', 'index.html', 'index.html', 'shell.json', 'src/app.js', 'src/tips.js']);
  assert.ok(a.hits.every((h) => /\?v=[0-9a-f]{64}$/.test(h)), 'every request carries its hash');
  assert.equal(w.flags.skipped, 1);
  assert.equal(w.flags.claimed, 1);
  assert.equal(dev.entries(STORE).size, 7, 'five files, the list and the marker');
  assert.deepEqual([...dev.caches.keys()].sort(), ['vantage-films', 'vantage-point-v1', 'vantage-shell']);
  assert.equal(dev.entries('vantage-point-v1').size, 0, 'the cache named CACHE is empty');
  w.net.online = false;
  assert.equal(await text(w.get('src/app.js')), 'app A');
  assert.equal(await text(w.get('', { url: `${BASE}?theme=dark` })), 'index A');
  assert.equal(await text(w.get('src/tips.js', { url: `${BASE}src/tips.js?retry=2` })), 'tips A');
});

test('an update downloads the list and the changed file, and waits', async () => {
  const { dev, w } = await onA();
  const b = site({ ...A, 'src/tips.js': 'tips B' }, 'vantage-point-v2');
  const w2 = worker(dev, b);
  await w2.install();
  assert.deepEqual(paths(b.hits), ['shell.json', 'src/tips.js']);
  assert.equal(w2.flags.skipped, 0, 'it waits');
  assert.equal(await text(w.get('src/tips.js')), 'tips A', 'the active worker still serves its own version');
  await w2.message({ type: 'something-else' });
  assert.equal(w2.flags.skipped, 0);
  await w2.message({ type: 'vp-activate' });
  assert.equal(w2.flags.skipped, 1);
  await w2.activate();
  assert.equal(await text(w2.get('src/tips.js')), 'tips B');
  assert.equal(dev.entries(STORE).size, 7, 'the old file and the old list are swept');
  assert.deepEqual([...dev.caches.keys()].sort(), ['vantage-films', 'vantage-point-v2', 'vantage-shell']);
});

test('only windows of the app on screen count: a second one holds the new version back', async () => {
  const { dev } = await onA();
  const w2 = worker(dev, site({ ...A, 'src/tips.js': 'tips B' }, 'vantage-point-v2'));
  await w2.install();
  const win = (more) => ({ frameType: 'top-level', url: BASE, visibilityState: 'visible', ...more });
  // How often the worker takes over when the asking window has these others next to it.
  const asks = async (...others) => {
    const before = w2.flags.skipped;
    w2.setClients([win(), ...others]);
    await w2.message({ type: 'vp-activate' });
    return w2.flags.skipped - before;
  };
  assert.equal(await asks(win({ url: `${BASE}?c=1` })), 0, 'a second window on screen');
  assert.equal(await asks(win({ visibilityState: 'hidden' })), 1, 'a window that is not on screen, like a forgotten tab');
  assert.equal(await asks(win({ frameType: 'nested' })), 1, 'a film frame is not a second window');
  assert.equal(await asks(win({ url: 'https://x.test/other-site/' })), 1, 'nor is a page of another site on this origin');
  assert.equal(await asks(win({ visibilityState: 'hidden' }), win({ url: `${BASE}?c=2` })), 0, 'a hidden window does not make up for one on screen');
});

test('an update that is cut short leaves the old version whole, and the next try asks only for what is missing', async () => {
  const { dev, w } = await onA();
  const before = new Map(dev.entries(STORE));
  const c = site({ ...A, 'src/tips.js': 'tips C', 'src/app.js': 'app C' }, 'vantage-point-v3');
  c.down.add('src/app.js');
  const w3 = worker(dev, c);
  await assert.rejects(w3.install(), /Failed to fetch/);
  assert.equal(w3.flags.skipped, 0);
  for (const [k, v] of before) assert.equal(dev.entries(STORE).get(k), v, `${k} is untouched`);
  w.net.online = false;
  assert.equal(await text(w.get('index.html')), 'index A');
  assert.equal(await text(w.get('src/app.js')), 'app A');
  assert.equal(await text(w.get('src/tips.js')), 'tips A');
  assert.deepEqual([...dev.caches.keys()].sort(), ['vantage-films', 'vantage-point-v1', 'vantage-shell']);
  c.down.clear();
  c.hits.length = 0;
  const again = worker(dev, c);
  await again.install();
  assert.deepEqual(paths(c.hits), ['src/app.js'], 'the list and tips.js were kept from the first try');
});

test('an old copy from the CDN is asked once more and then refused', async () => {
  const { dev, w } = await onA();
  const d = site({ ...A, 'src/tips.js': 'tips D' }, 'vantage-point-v4');
  d.wire['src/tips.js'] = 'tips A';
  const w4 = worker(dev, d);
  await assert.rejects(w4.install(), /src\/tips\.js does not match the list/);
  assert.equal(w4.flags.waits, 1, 'one wait before the second try');
  assert.equal(d.hits.filter((h) => h.startsWith('src/tips.js')).length, 2);
  assert.equal([...dev.entries(STORE).keys()].filter((k) => k.includes('src/tips.js?v=')).length, 1, 'nothing was stored under the new hash');
  assert.equal(await text(w.get('src/tips.js')), 'tips A');
});

test('an old or foreign list is refused', async () => {
  const { dev, a } = await onA();
  const d = site({ ...A, 'src/tips.js': 'tips D' }, 'vantage-point-v4');
  d.wire['shell.json'] = a.files['shell.json'];
  await assert.rejects(worker(dev, d).install(), /shell\.json does not match the list/);
  // a list with the right hash for another worker: same files, another CACHE name
  const e = site(A, 'vantage-point-v5');
  await assert.rejects(worker(device(), { ...e, sw: e.sw.replace('vantage-point-v5', 'vantage-point-v6') }).install(), /not the one of this worker/);
});

test('a phone on the old worker keeps the files that are still right and downloads the rest', async () => {
  const dev = device();
  const old = dev.cache('vantage-point-v700');
  const kept = { '': 'index A', 'index.html': 'index of another version', 'src/app.js': 'app A', 'brand/a.webp': 'paint A' };
  for (const [p, body] of Object.entries(kept)) await old.put(BASE + p, new Response(body, { headers: { 'Content-Type': 'text/old' } }));
  const a = site(A, 'vantage-point-v768');
  const w = worker(dev, a);
  await w.install();
  assert.deepEqual(paths(a.hits), ['index.html', 'shell.json', 'src/tips.js']);
  assert.equal(w.flags.skipped, 1, 'the first worker of this design takes over at once');
  assert.ok(dev.caches.has('vantage-point-v700'), 'the old cache stays until activation');
  await w.activate();
  assert.deepEqual([...dev.caches.keys()].sort(), ['vantage-films', 'vantage-point-v768', 'vantage-shell']);
  w.net.online = false;
  assert.equal(await text(w.get('index.html')), 'index A');
  assert.equal((await w.get('src/app.js')).headers.get('Content-Type'), 'text/javascript; charset=utf-8', 'the type comes from the name, not from the old cache');
});

test('a damaged entry is never served: healed online, refused offline', async () => {
  const { dev, a, w } = await onA();
  const k = keyOf(dev, 'src/tips.js?v=');
  dev.entries(STORE).get(k).body = Buffer.from('evil');
  a.hits.length = 0;
  assert.equal(await text(w.get('src/tips.js')), 'tips A');
  assert.deepEqual(paths(a.hits), ['src/tips.js']);
  assert.equal(dev.entries(STORE).get(k).body.toString(), 'tips A');
  dev.entries(STORE).get(k).body = Buffer.from('evil');
  w.net.online = false;
  await assert.rejects(w.get('src/tips.js'));
  assert.ok(!dev.entries(STORE).has(k), 'the damaged entry is gone');
});

test('a file with no good copy comes from the network and is not stored', async () => {
  const { dev, a, w } = await onA();
  const k = keyOf(dev, 'src/tips.js?v=');
  dev.entries(STORE).delete(k);
  a.wire['src/tips.js'] = 'tips of a newer deploy';
  assert.equal(await text(w.get('src/tips.js')), 'tips of a newer deploy');
  assert.ok(!dev.entries(STORE).has(k));
  assert.equal(dev.entries(STORE).size, 6);
});

test('the worker stores nothing at fetch time and leaves everything else to the browser', async () => {
  const { dev, a, w } = await onA();
  const before = JSON.stringify([...dev.caches].map(([n, m]) => [n, [...m.keys()]]));
  a.hits.length = 0;
  assert.equal(w.get('sw.js'), undefined, 'not a shell file');
  assert.equal(w.get('src/unknown.js'), undefined);
  assert.equal(w.get('', { url: `${BASE}?code=secret` }) === undefined, false, 'the start page, whatever the query');
  assert.equal(w.get('', { url: 'https://x.test/other/index.html' }), undefined, 'outside the scope');
  assert.equal(w.get('', { url: 'https://example.supabase.co/rest/v1/state' }), undefined, 'another origin');
  assert.equal(w.get('src/app.js', { method: 'POST' }), undefined);
  await text(w.get('src/app.js'));
  assert.deepEqual(a.hits, [], 'no request leaves for a stored file');
  assert.equal(JSON.stringify([...dev.caches].map(([n, m]) => [n, [...m.keys()]])), before);
});

test('a HEAD request is answered from the store, so a figure check works offline', async () => {
  const { w } = await onA();
  w.net.online = false;
  const res = await w.get('src/app.js', { method: 'HEAD', url: `${BASE}src/app.js?theme=dark` });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '');
});

test('the sweep is skipped while an install holds the lock, and install works without the Locks API', async () => {
  const { dev } = await onA();
  const w2 = worker(dev, site({ ...A, 'src/tips.js': 'tips B' }, 'vantage-point-v2'));
  await w2.install();
  let release;
  const held = dev.locks.request('vp-shell', {}, () => new Promise((r) => { release = r; }));
  await w2.activate();
  assert.equal(dev.entries(STORE).size, 9, 'nothing was swept');
  release();
  await held;
  const fresh = device();
  const w = worker(fresh, site(A), { locks: false });
  await w.install();
  await w.activate();
  assert.equal(fresh.entries(STORE).size, 7);
});

test('the only writes to a cache are the checked store, the marker and the film move', () => {
  const puts = SW.split('\n').filter((l) => /\.put\(/.test(l)).map((l) => l.trim());
  assert.deepEqual(puts.map((l) => l.replace(/^.*?(\w+\.put\([^,]+),.*$/, '$1')), [
    'store.put(LIST_KEY',
    'store.put(keyUrl(p',
    'store.put(GEN_KEY',
    'store.put(key',
    'c.put(to',
  ]);
  assert.ok(!/addAll|cache: 'reload'|cache: 'no-cache'/.test(SW), 'no whole-list download and no background refresh');
});

test('the type of a file comes from its name: a store entry with the right bytes and another type changes nothing', async () => {
  const { dev, w } = await onA();
  w.net.online = false;
  dev.entries(STORE).get(keyOf(dev, 'src/app.js?v=')).type = 'text/plain';
  dev.entries(STORE).get(keyOf(dev, 'index.html?v=')).type = 'text/plain';
  assert.equal((await w.get('src/app.js')).headers.get('Content-Type'), 'text/javascript; charset=utf-8');
  assert.equal((await w.get('index.html')).headers.get('Content-Type'), 'text/html; charset=utf-8');
  assert.equal((await w.get('')).headers.get('Content-Type'), 'text/html; charset=utf-8');
  assert.equal((await w.get('brand/a.webp', { method: 'HEAD' })).headers.get('Content-Type'), 'image/webp');
  for (const p of shellOf(fs.readFileSync('sw.js', 'utf8'))) {
    assert.ok(p === './' || /\.(html|js|css|json|webmanifest|vtt|svg|png|jpg|webp|woff2)$/.test(p), `${p}: add its type to TYPES in sw.js and to this test`);
  }
});

test('a version that waits keeps its files when the version before it activates late', async () => {
  const { dev } = await onA();
  const x = worker(dev, site({ ...A, 'src/tips.js': 'tips X' }, 'vantage-point-v2'));
  await x.install();
  const y = worker(dev, site({ ...A, 'src/tips.js': 'tips Y', 'src/app.js': 'app Y' }, 'vantage-point-v3'));
  await y.install();
  x.setRegistration({ installing: null, waiting: {} });
  await x.activate();
  y.net.online = false;
  await y.activate();
  assert.equal(await text(y.get('src/app.js')), 'app Y');
  assert.equal(await text(y.get('index.html')), 'index A');
  assert.equal(dev.entries(STORE).size, 7, 'and Y sweeps what X left');
});

test('a list in the store that was changed is refused when the worker starts again', async () => {
  const { dev, a } = await onA();
  const k = keyOf(dev, 'shell.json?v=');
  const evil = JSON.parse(dev.entries(STORE).get(k).body.toString());
  evil.files['src/app.js'] = '0'.repeat(64);
  dev.entries(STORE).get(k).body = Buffer.from(JSON.stringify(evil));
  const again = worker(dev, a);
  assert.equal(await text(again.get('src/app.js')), 'app A', 'online: the list is fetched again');
  assert.equal(dev.entries(STORE).get(k).body.toString(), a.files['shell.json']);
  dev.entries(STORE).get(k).body = Buffer.from(JSON.stringify(evil));
  const offline = worker(dev, a);
  offline.net.online = false;
  await assert.rejects(offline.get('src/app.js'), 'offline: nothing is served by a list that is not the pinned one');
});

test('every download skips the browser cache, sends no credentials and refuses a redirect or a foreign answer', async () => {
  const { a } = await onA();
  assert.equal(a.inits.length, a.hits.length);
  for (const init of a.inits) assert.deepEqual({ ...init }, { cache: 'no-store', credentials: 'omit', redirect: 'error' });
  const b = site(A, 'vantage-point-v2');
  b.kind['src/tips.js'] = 'cors';
  await assert.rejects(worker(device(), b).install(), /src\/tips\.js: status 200/);
});

test('after a failed download no new one starts', async () => {
  const many = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`src/f${i}.js`, `file ${i}`]));
  const s = site({ 'index.html': 'index', ...many });
  for (const p of Object.keys(many)) s.down.add(p);
  await assert.rejects(worker(device(), s).install(), /Failed to fetch/);
  assert.ok(s.hits.length <= 1 + 2 + 6, `${s.hits.length} requests for a site that is down`);
});

// A phone without room: from now on every put on this device fails.
const fill = (dev) => {
  const open = dev.cache;
  dev.cache = (name) => ({ ...open(name), put: async () => { throw new Error('QuotaExceededError'); } });
};

test('a full phone: a checked download answers the request, also when it cannot be stored', async () => {
  const { dev, a, w } = await onA();
  dev.entries(STORE).delete(keyOf(dev, 'src/tips.js?v='));
  fill(dev);
  a.hits.length = 0;
  assert.equal(await text(w.get('src/tips.js')), 'tips A');
  assert.equal(a.hits.length, 1, 'no second, unchecked request');
});

test('a full phone: a list that cannot be stored again is still used', async () => {
  const { dev, a } = await onA();
  dev.entries(STORE).delete(keyOf(dev, 'shell.json?v='));
  fill(dev);
  a.wire['src/app.js'] = 'app of a newer deploy';
  assert.equal(await text(worker(dev, a).get('src/app.js')), 'app A');
  await assert.rejects(worker(dev, site({ ...A, 'src/tips.js': 'tips B' }, 'vantage-point-v2')).install(), /QuotaExceededError/);
});

test('an old cache with the same name as this version is used and emptied', async () => {
  const dev = device();
  const old = dev.cache('vantage-point-v1');
  for (const [p, body] of Object.entries(A)) await old.put(BASE + p, new Response(body));
  const a = site(A, 'vantage-point-v1');
  const w = worker(dev, a);
  await w.install();
  assert.deepEqual(paths(a.hits), ['index.html', 'shell.json']);
  await w.activate();
  assert.equal(dev.entries('vantage-point-v1').size, 0);
});

test('without the Locks API: an install that starts while the sweep reads the store keeps its files', async () => {
  const { dev } = await onA();
  const x = worker(dev, site({ ...A, 'src/tips.js': 'tips X' }, 'vantage-point-v2'), { locks: false });
  await x.install();
  const open = dev.cache;
  dev.cache = (name) => ({ ...open(name), keys: async () => { const k = await open(name).keys(); if (name === STORE) x.setRegistration({ installing: {}, waiting: null }); return k; } });
  await x.activate();
  assert.equal(dev.entries(STORE).size, 9, 'nothing was swept');
});

// Three lines that no other test guards.
test('an install fails when a stored file is not there at the end', async () => {
  const dev = device();
  const open = dev.cache;
  dev.cache = (name) => ({ ...open(name), put: async (r, res) => (String(r).includes('src/tips.js?v=') ? undefined : open(name).put(r, res)) });
  await assert.rejects(worker(dev, site(A, 'vantage-point-v1')).install(), /src\/tips\.js is missing after the install/);
});

test('a marker that cannot be written does not stop the activation', async () => {
  const { dev } = await onA();
  const w2 = worker(dev, site({ ...A, 'src/tips.js': 'tips B' }, 'vantage-point-v2'));
  await w2.install();
  dev.entries(STORE).delete(keyOf(dev, '__vp-gen'));
  const open = dev.cache;
  dev.cache = (name) => ({ ...open(name), put: async () => { throw new Error('QuotaExceededError'); } });
  await w2.activate();
  assert.equal(w2.flags.claimed, 1);
  assert.equal(dev.entries(STORE).size, 6, 'five files and the list: the old ones were swept');
});

test('a list that could not be loaded is asked again at the next request', async () => {
  const { dev, a } = await onA();
  dev.entries(STORE).delete(keyOf(dev, 'shell.json?v='));
  const w = worker(dev, a);
  a.down.add('shell.json');
  await w.get('src/app.js');
  a.down.delete('shell.json');
  a.wire['src/app.js'] = 'app of a newer deploy';
  assert.equal(await text(w.get('src/app.js')), 'app A', 'from the store, checked, not from the network');
});

// "Wereld nu" (design, "News files"): a news change is a release. The packs are checked files like any other.
const NEWS = 'src/content/courses/world/now/index.js';

test('a news file is served from the checked store, whatever the query and whatever the network has', async () => {
  const dev = device();
  const a = site({ ...A, [NEWS]: 'news A' });
  const w = worker(dev, a);
  await w.install();
  await w.activate();
  a.wire[NEWS] = 'not in the list';
  a.hits.length = 0;
  assert.equal(await text(w.get(NEWS, { url: `${BASE}${NEWS}?v=495000.0` })), 'news A');
  assert.deepEqual(a.hits, []);
});

test('a withdrawn item or pack is gone with the next version, offline too', async () => {
  const PACK = 'src/content/courses/world/now/d20261228.js';
  const dev = device();
  const w = worker(dev, site({ ...A, [NEWS]: 'one pack', [PACK]: 'wrong item' }));
  await w.install();
  await w.activate();
  const b = site({ ...A, [NEWS]: 'no pack' }, 'vantage-point-v2');
  const w2 = worker(dev, b);
  await w2.install();
  assert.deepEqual(paths(b.hits), ['shell.json', NEWS]);
  await w2.message({ type: 'vp-activate' });
  await w2.activate();
  w2.net.online = false;
  assert.equal(await text(w2.get(NEWS)), 'no pack');
  assert.ok(![...dev.entries(STORE).keys()].some((k) => k.includes(PACK)), 'the pack left the store');
  assert.equal(w2.get(PACK), undefined);
});
