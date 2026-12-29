// The page check (src/core/framecsp.js) is loaded only when a film or figure opens (final review, I1). The worker
// refreshes film.js and figure.js in the cache of the old version, where a new module is missing until the new
// worker has fetched its whole list: a static import there leaves an app that does not start offline.
// This file runs in its own process, in which that module cannot be loaded.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { register } from 'node:module';

register(`data:text/javascript,${encodeURIComponent(`export async function resolve(spec, context, next) {
  if (spec.endsWith('/framecsp.js')) throw new TypeError('Failed to fetch dynamically imported module');
  return next(spec, context);
}`)}`);

// after register(), so that this import meets the missing module as the app would
const ui = async () => ({ ...(await import('../src/ui/film.js')), ...(await import('../src/ui/figure.js')) });

test('film.js and figure.js do not import the page check statically', () => {
  for (const file of ['src/ui/film.js', 'src/ui/figure.js']) {
    const source = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /^\s*(?:import|export)\b(?!\s*\()[^;]*?['"][^'"]*framecsp\.js['"]/m, file);
    assert.match(source, /import\(\s*['"]\.\.\/core\/framecsp\.js['"]\s*\)/, `${file} still checks the page`);
  }
});

const PAGE = '<script type="application/json" id="film-data">{"scenes":[]}</script><script>ok()</script>';
const answer = async () => ({ ok: true, text: async () => PAGE, json: async () => ({ films: {} }) });

test('without the page check a film or figure page is never put in a frame', async () => {
  const { loadFilm, loadFigure } = await ui();
  for (const load of [loadFilm, loadFigure]) {
    let writes = 0;
    const frame = { set srcdoc(v) { writes += 1; } };
    assert.equal(await load(frame, 'a.html?theme=dark', answer), false, load.name);
    assert.equal(writes, 0, load.name);
  }
});

test('without the page check the Film step shows the lesson text', async (t) => {
  class Node {
    constructor(tag) { this.tag = tag; this.children = []; this.dataset = {}; this.hidden = false; this.textContent = ''; this.isConnected = true; }
    setAttribute() {}
    addEventListener() {}
    append(...c) { this.children.push(...c); }
    replaceChildren(...c) { this.children = c; }
  }
  const made = [];
  const before = { Node: globalThis.Node, document: globalThis.document, fetch: globalThis.fetch };
  t.after(() => Object.assign(globalThis, before));
  globalThis.Node = Node;
  globalThis.document = {
    createElement: (tag) => { const el = new Node(tag); made.push(el); return el; },
    createTextNode: (text) => Object.assign(new Node('#text'), { textContent: text }),
  };
  globalThis.fetch = answer;

  const { filmStep } = await ui();
  const app = { t: (k) => k, lang: 'nl', state: { settings: { theme: 'light' } } };
  const box = filmStep(app, { film: 'eng.gridbasics.load' }, 1, { text: () => 'the lesson text' });
  for (let i = 0; i < 200 && !box.dataset.mode; i++) await new Promise((r) => setTimeout(r, 10));
  assert.equal(box.dataset.mode, 'text');
  assert.deepEqual(box.children[0].children, ['the lesson text']);
  assert.equal(made.some((el) => el.tag === 'iframe'), false);
});
