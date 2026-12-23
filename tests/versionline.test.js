// The version line on Settings: the number of the running code, then whether the app works offline.
import { test, mock } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { VERSION, CORE, shellReady, errorName, offlineState } = await import('../src/core/version.js');
const { defaultState } = await import('../src/core/storage.js');
const { translator, STRINGS } = await import('../src/i18n.js');
const { renderSettings } = await import('../src/ui/settings.js');
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const NAME = `vantage-point-v${VERSION}`;
const boom = (name) => Object.assign(new Error('secret@example.com'), { name });
const cachesWith = (names, held = CORE) => ({
  keys: async () => names,
  open: async (n) => ({ match: async (u) => (n === NAME && held.includes(u) ? {} : undefined) }),
});
const nav = (controller, reg) => ({ serviceWorker: { controller, getRegistration: async () => reg } });

test('the constant in the source is the number of CACHE in sw.js', () => {
  assert.equal(Number(/const CACHE = 'vantage-point-v(\d+)';/.exec(src('sw.js'))[1]), VERSION);
});

test('the core files of the ready check are in the SHELL list', () => {
  for (const p of CORE) assert.ok(src('sw.js').includes(`'${p}'`), p);
});

test('ready means the cache of this version holds the core files', async () => {
  assert.equal(await shellReady(cachesWith([NAME])), true);
  assert.equal(await shellReady(cachesWith([NAME], [])), false, 'an empty cache left by a failed install');
  assert.equal(await shellReady(cachesWith([NAME], CORE.slice(1))), false);
  let opened = 0;
  assert.equal(await shellReady({ keys: async () => ['vantage-point-v1'], open: async () => { opened++; } }), false);
  assert.equal(opened, 0, 'looking may not create the cache');
  await assert.rejects(shellReady({ keys: async () => { throw boom('SecurityError'); } }));
});

test('only a plain error name of at most 40 letters passes', () => {
  assert.equal(errorName(boom('QuotaExceededError')), 'QuotaExceededError');
  for (const e of [null, {}, { name: 'a b' }, { name: '<img>' }, { name: 'me@example.com' }, { name: 'A'.repeat(41) }, { name: 5 }]) assert.equal(errorName(e), 'Error');
});

test('offline state: ready, not ready, installing and the refusals', async () => {
  const state = (o) => offlineState({ nav: nav({}), cachesApi: cachesWith([NAME]), ...o });
  assert.deepEqual(await state({}), { id: 'ready' });
  assert.deepEqual(await state({ swError: 'TypeError' }), { id: 'ready' }, 'a failed update check offline changes nothing');
  assert.deepEqual(await state({ nav: nav(null) }), { id: 'notReady' });
  assert.deepEqual(await state({ cachesApi: cachesWith([NAME], []) }), { id: 'notReady' });
  assert.deepEqual(await state({ nav: nav(null, { installing: {} }) }), { id: 'installing' });
  assert.deepEqual(await state({ cachesApi: cachesWith([]), nav: nav({}, { waiting: {} }) }), { id: 'installing' });
  assert.deepEqual(await state({ nav: {} }), { id: 'unsupported' });
  assert.deepEqual(await state({ cachesApi: { keys: async () => { throw boom('SecurityError'); } } }), { id: 'storage', name: 'SecurityError' });
  assert.deepEqual(await state({ cachesApi: undefined }), { id: 'storage', name: 'NotSupportedError' });
  assert.deepEqual(await state({ nav: nav(null), swError: 'SecurityError' }), { id: 'failed', name: 'SecurityError' });
  assert.deepEqual(await state({ nav: nav(null), swError: 'http://x' }), { id: 'failed', name: 'Error' });
  const blocked = { get serviceWorker() { throw boom('SecurityError'); } };
  assert.deepEqual(await state({ nav: blocked }), { id: 'storage', name: 'SecurityError' });
});

test('app.js keeps the name of a failed registration', () => {
  assert.match(src('src/app.js'), /register\('\.\/sw\.js'\)[^\n]*\.catch\(\(err\) => \{ app\.swError = err && err\.name; \}\);/);
});

const tick = async () => { for (let i = 0; i < 30; i++) await Promise.resolve(); };
async function draw(lang, navigatorStub, cachesStub, extra, run) {
  const had = ['navigator', 'caches'].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]);
  Object.defineProperty(globalThis, 'navigator', { value: navigatorStub, configurable: true });
  Object.defineProperty(globalThis, 'caches', { value: cachesStub, configurable: true, writable: true });
  try {
    const app = { t: translator(lang), lang, state: defaultState(), today: () => '2026-12-23', go() {}, toast() {}, setState() {}, updateSettings() {}, ...extra };
    const root = document.createElement('div');
    renderSettings(app, {}, root);
    const line = root.querySelector('.version-line');
    await run(line, () => line.querySelector('.version-now').textContent);
  } finally {
    for (const [k, d] of had) if (d) Object.defineProperty(globalThis, k, d); else delete globalThis[k];
  }
}

test('the number is there from the first frame, the offline part follows', async () => {
  for (const [lang, word] of [['nl', 'Versie'], ['en', 'Version']]) {
    await draw(lang, nav({}), cachesWith([NAME]), {}, async (line, now) => {
      assert.equal(line.querySelector('.version-num').textContent, `${word} ${VERSION}`);
      assert.equal(now(), '\u00a0');
      await tick();
      assert.equal(now(), STRINGS[lang].offline_ready);
    });
    await draw(lang, nav(null), cachesWith([]), { swError: 'SecurityError' }, async (line, now) => {
      await tick();
      assert.equal(now(), STRINGS[lang].offline_failed('SecurityError'));
    });
  }
});

test('the line is inside main, whose bottom padding keeps it above the fixed nav bar', async () => {
  await draw('nl', nav({}), cachesWith([NAME]), {}, async (line) => {
    assert.equal(line.parentNode.tagName.toLowerCase(), 'main');
  });
});

test('every possible text is laid out unseen, so filling the line never moves the page', async () => {
  await draw('nl', nav({}), cachesWith([NAME]), {}, async (line) => {
    const sizes = Array.from(line.querySelectorAll('.version-size'));
    assert.equal(sizes.length, 6);
    for (const s of sizes) assert.equal(s.getAttribute('aria-hidden'), 'true');
    assert.ok(sizes.some((s) => s.textContent.includes('n'.repeat(40))), 'room for the longest error name');
  });
  assert.match(src('styles.css'), /\.version-state \{ display: grid; \}/);
  assert.doesNotMatch(src('styles.css'), /\.version-line > span/, 'it would outrank the grid and stack the texts');
  assert.match(src('styles.css'), /\.version-state > span \{ grid-area: 1 \/ 1; overflow-wrap: anywhere; \}/);
  assert.match(src('styles.css'), /\.version-size \{ visibility: hidden; \}/);
});

test('a caches call that never answers: not ready after a short time, the true answer still wins', async () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  try {
    let answer;
    const slow = { ...cachesWith([NAME]), keys: () => new Promise((r) => { answer = r; }) };
    await draw('en', nav({}), slow, {}, async (line, now) => {
      await tick();
      assert.equal(now(), '\u00a0');
      mock.timers.tick(3000);
      assert.equal(now(), STRINGS.en.offline_notReady);
      answer([NAME]);
      await tick();
      assert.equal(now(), STRINGS.en.offline_ready);
    });
  } finally { mock.timers.reset(); }
});
