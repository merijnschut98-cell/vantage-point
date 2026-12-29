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
// caches as the worker sees them: match() looks through every cache; `stored` maps a cache name to its files.
const cachesWith = (names, held = CORE) => {
  const stored = new Map(names.map((n) => [n, held]));
  return { match: async (u) => ([...stored.values()].some((files) => files.includes(u)) ? {} : undefined) };
};
const nav = (controller, reg) => ({ serviceWorker: { controller, getRegistration: async () => reg } });

test('the constant in the source is the number of CACHE in sw.js', () => {
  assert.equal(Number(/const CACHE = 'vantage-point-v(\d+)';/.exec(src('sw.js'))[1]), VERSION);
});

test('the core files of the ready check are in the SHELL list', () => {
  for (const p of CORE) assert.ok(src('sw.js').includes(`'${p}'`), p);
});

test('ready means the stored files hold the core of the app, under any cache name', async () => {
  assert.equal(await shellReady(cachesWith([NAME])), true);
  assert.equal(await shellReady(cachesWith(['vantage-point-v1'])), true, 'after a failed update the old cache serves the app');
  assert.equal(await shellReady(cachesWith([NAME], [])), false, 'an empty cache left by a failed install');
  assert.equal(await shellReady(cachesWith([NAME], CORE.slice(1))), false);
  await assert.rejects(shellReady({ match: async () => { throw boom('SecurityError'); } }));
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
  assert.deepEqual(await state({ nav: { serviceWorker: undefined } }), { id: 'unsupported' }, 'a private window has it in name only');
  assert.deepEqual(await state({ cachesApi: { match: async () => { throw boom('SecurityError'); } } }), { id: 'storage', name: 'SecurityError' });
  assert.deepEqual(await state({ cachesApi: undefined }), { id: 'storage', name: 'NotSupportedError' });
  assert.deepEqual(await state({ nav: nav(null), swError: 'SecurityError' }), { id: 'failed', name: 'SecurityError' });
  assert.deepEqual(await state({ nav: nav(null), swError: 'http://x' }), { id: 'failed', name: 'Error' });
  const blocked = { get serviceWorker() { throw boom('SecurityError'); } };
  assert.deepEqual(await state({ nav: blocked }), { id: 'storage', name: 'SecurityError' });
});

test('app.js keeps the name of a failed registration', () => {
  assert.match(src('src/app.js'), /register\('\.\/sw\.js'\)[^\n]*\.catch\(\(err\) => \{ app\.swError = err && err\.name; \}\)\)?;/);
});

const tick = async () => { for (let i = 0; i < 30; i++) await Promise.resolve(); };
async function draw(lang, navigatorStub, cachesStub, extra, run) {
  const had = ['navigator', 'caches'].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]);
  Object.defineProperty(globalThis, 'navigator', { value: navigatorStub, configurable: true });
  Object.defineProperty(globalThis, 'caches', { value: cachesStub, configurable: true, writable: true });
  try {
    const app = { t: translator(lang), lang, state: defaultState(), today: () => '2026-12-23', accounts: { kept: () => [], unclaimed: () => false, staying: () => '' }, go() {}, toast() {}, setState() {}, updateSettings() {}, ...extra };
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
    const gate = new Promise((r) => { answer = r; });
    const slow = { match: () => gate };
    await draw('en', nav({}), slow, {}, async (line, now) => {
      await tick();
      assert.equal(now(), '\u00a0');
      mock.timers.tick(3000);
      assert.equal(now(), STRINGS.en.offline_notReady);
      answer({});
      await tick();
      assert.equal(now(), STRINGS.en.offline_ready);
    });
    await draw('en', nav({}), cachesWith([NAME]), {}, async (line, now) => {
      await tick();
      mock.timers.tick(3000);
      assert.equal(now(), STRINGS.en.offline_ready, 'the short-time text never overwrites an answer');
    });
  } finally { mock.timers.reset(); }
});
