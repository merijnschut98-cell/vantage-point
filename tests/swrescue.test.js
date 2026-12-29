// The way out of a version that does not start (src/core/swrescue.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rescue, TRIES, MAX } from '../src/core/swrescue.js';

const target = () => {
  const listeners = {};
  return {
    addEventListener: (type, fn, options) => { (listeners[type] ||= []).push({ fn, once: !!(options && options.once) }); },
    fire: (type) => {
      for (const l of [...(listeners[type] || [])]) {
        if (l.once) listeners[type].splice(listeners[type].indexOf(l), 1);
        l.fn();
      }
    },
  };
};
const session = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
};
// A loaded page under a worker, with a registration; `started` says whether app.js got to its end.
function page({ controller = {}, started = false, storage = session(), registration = true } = {}) {
  const posted = [];
  const worker = (state) => Object.assign(target(), { state, postMessage: (m) => posted.push(m) });
  const reg = Object.assign(target(), { installing: null, waiting: null, updates: 0 });
  reg.update = async () => { reg.updates += 1; };
  const container = Object.assign(target(), { controller, getRegistration: async () => (registration ? reg : undefined) });
  const app = { started };
  let reloads = 0;
  const run = () => rescue({ started: () => app.started, container, storage: () => storage, reload: () => { reloads += 1; } });
  return { container, reg, posted, worker, app, storage, run, reloads: () => reloads };
}

test('a page that started is left alone: nothing is asked, looked for or reloaded', async () => {
  const x = page({ started: true });
  x.reg.waiting = x.worker('installed');
  await x.run();
  x.container.fire('controllerchange');
  assert.deepEqual(x.posted, []);
  assert.equal(x.reg.updates, 0);
  assert.equal(x.reloads(), 0);
});

test('a page that did not start asks the waiting version and reloads once it took over', async () => {
  const x = page();
  x.reg.waiting = x.worker('installed');
  await x.run();
  assert.deepEqual(x.posted, [{ type: 'vp-activate' }]);
  assert.equal(x.reg.updates, 1);
  assert.equal(x.reloads(), 0, 'not before the takeover');
  x.container.fire('controllerchange');
  x.container.fire('controllerchange');
  assert.equal(x.reloads(), 1);
});

test('a repaired version that is still downloading, or not yet found, is asked when it is installed', async () => {
  for (const found of ['before', 'after']) {
    const x = page();
    const w = x.worker('installing');
    if (found === 'before') x.reg.installing = w;
    await x.run();
    if (found === 'after') { x.reg.installing = w; x.reg.fire('updatefound'); }
    w.fire('statechange');
    assert.deepEqual(x.posted, []);
    w.state = 'installed';
    x.reg.waiting = w;
    w.fire('statechange');
    assert.deepEqual(x.posted, [{ type: 'vp-activate' }], found);
  }
});

test('a first visit and a page without a registration do nothing', async () => {
  const first = page({ controller: null });
  first.reg.waiting = first.worker('installed');
  await first.run();
  assert.deepEqual(first.posted, []);
  assert.equal(first.reg.updates, 0);
  const none = page({ registration: false });
  await none.run();
  assert.equal(none.reg.updates, 0);
  await rescue({ started: () => false, container: undefined, storage: () => null, reload: () => { throw new Error('no'); } });
});

test('a page that started after all is not asked for and not reloaded', async () => {
  const x = page();
  const w = x.worker('installing');
  x.reg.installing = w;
  await x.run();
  x.app.started = true;
  x.reg.waiting = w;
  w.state = 'installed';
  w.fire('statechange');
  x.container.fire('controllerchange');
  assert.deepEqual(x.posted, []);
  assert.equal(x.reloads(), 0);
});

test(`never a loop: at most ${MAX} rescue reloads until a page starts again`, async () => {
  const storage = session();
  let reloads = 0;
  for (let i = 0; i < 6; i += 1) {
    const x = page({ storage });
    await x.run();
    x.container.fire('controllerchange');
    reloads += x.reloads();
  }
  assert.equal(reloads, MAX);
  await page({ storage, started: true }).run();
  assert.equal(storage.getItem(TRIES), null, 'a page that starts forgets the count');
});

test('without session storage it asks but does not reload by itself', async () => {
  const x = page();
  x.reg.waiting = x.worker('installed');
  await rescue({ started: () => false, container: x.container, storage: () => { throw new Error('denied'); }, reload: () => { throw new Error('reloaded'); } });
  x.container.fire('controllerchange');
  assert.deepEqual(x.posted, [{ type: 'vp-activate' }]);
});

test('it stands apart from the app: no import, its own tag before app.js, and app.js marks its start last', () => {
  const src = fs.readFileSync('src/core/swrescue.js', 'utf8');
  assert.ok(!/^\s*import\b/m.test(src) && !src.includes('import('));
  const html = fs.readFileSync('index.html', 'utf8');
  const own = html.indexOf('<script type="module" src="src/core/swrescue.js"></script>');
  assert.ok(own > 0 && own < html.indexOf('<script type="module" src="src/app.js"></script>'));
  assert.ok(fs.readFileSync('src/app.js', 'utf8').trimEnd().endsWith("root.dataset.started = '1';"));
});
