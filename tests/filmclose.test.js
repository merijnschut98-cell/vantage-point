// A film closed while it still loads stays closed: what arrives later opens no frame and does not stop the film
// opened since (src/ui/film.js keeps one open film, and a new frame closes it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const listeners = new Set();
window.addEventListener = (type, fn) => { if (type === 'message') listeners.add(fn); };
window.removeEventListener = (type, fn) => { listeners.delete(fn); };
const page = '<script type="application/json" id="film-data">{"scenes":[]}</script>';
const waiting = {};
globalThis.fetch = (url) => (url.endsWith('manifest.json') ? Promise.resolve({ ok: true, json: async () => ({ films: {} }) })
  : new Promise((r) => { waiting[/films\/(.+)\.html/.exec(url)[1]] = () => r({ ok: true, text: async () => page }); }));
const { filmButton } = await import('../src/ui/film.js');
const settle = () => new Promise((r) => setTimeout(r, 5));

test('a film closed while it loads does not stop the film opened since', async () => {
  const root = document.createElement('main');
  // the fake DOM calls every node connected: here a node is, while it is under root
  const proto = Object.getPrototypeOf(Object.getPrototypeOf(root));
  const was = Object.getOwnPropertyDescriptor(proto, 'isConnected');
  Object.defineProperty(proto, 'isConnected', { configurable: true, get() { let n = this; while (n && n !== root) n = n.parentNode; return n === root; } });
  try {
    const app = { t: (k) => k, lang: 'nl', state: { settings: {} } };
    const [a, b] = ['pm.x.a', 'pm.x.b'].map((id) => filmButton(app, id, null, { video: true }));
    root.append(a, b);
    const tap = (wrap) => wrap.querySelector('.film-btn').onclick();
    tap(a); // opens
    tap(a); // closes before anything came
    tap(b);
    waiting['pm.x.b']();
    await settle();
    assert.ok(b.querySelector('.film-frame'), 'the second film plays');
    const [bridge] = listeners;
    assert.ok(bridge);
    waiting['pm.x.a']();
    await settle();
    assert.ok(listeners.has(bridge), 'the second film is still answered');
    assert.equal(listeners.size, 1, 'the closed film opened no frame');
  } finally { Object.defineProperty(proto, 'isConnected', was); }
});
