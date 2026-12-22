import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { SUPABASE_URL, SUPABASE_KEY } from '../src/core/cloud.js';

// Both SDKs are built once (scripts/vendor/build.sh) and served from the app's
// own origin: no code runs from a third party.
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const walk = (dir) => readdirSync(new URL(`${dir}/`, root), { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`]));
const BUNDLES = ['src/vendor/supabase.js', 'src/vendor/anthropic.js'];

test('no module is imported from another origin', () => {
  for (const file of walk('src').filter((f) => f.endsWith('.js'))) {
    const code = read(file);
    assert.ok(!/import\s*\(\s*[`'"]https?:/.test(code), `${file}: dynamic import from another origin`);
    assert.ok(!/from\s*['"]https?:/.test(code), `${file}: import from another origin`);
  }
  // An e2e that still stubs the old CDN would load the real SDK and call the real service.
  const files = [...walk('src'), 'sw.js', ...walk('e2e').filter((f) => f.endsWith('.mjs') && !f.startsWith('e2e/out'))];
  // e2e/csp.mjs proves the policy blocks a script from that host: its import and the stub answering it, nothing else.
  const probe = [`import('https://esm.sh/x.js')`, `url.hostname === 'esm.sh'`];
  for (const file of files) {
    let code = read(file);
    if (file === 'e2e/csp.mjs') for (const line of probe) code = code.replace(line, '');
    assert.ok(!code.includes('esm.sh'), `${file} names esm.sh`);
  }
});

test('the app loads both SDKs from src/vendor', () => {
  assert.match(read('src/core/cloud.js'), /const SDK_URL = '\.\.\/vendor\/supabase\.js';/);
  assert.match(read('src/core/claude.js'), /export const SDK_URL = '\.\.\/vendor\/anthropic\.js';/);
});

// A route on a same-origin file does not see a request a service worker
// answers. So an e2e that fakes an SDK has the server answer for it
// (server.fake), or blocks service workers in every context.
test('no e2e fake of an SDK can be passed by a service worker', () => {
  for (const file of walk('e2e').filter((f) => f.endsWith('.mjs'))) {
    const code = read(file);
    for (const [, name] of code.matchAll(/route\('\*\*\/src\/vendor\/(\w+)\.js\*'/g)) {
      if (code.includes(`server.fake('/src/vendor/${name}.js'`)) continue;
      for (const call of code.match(/\.newContext\([^\n]*/g) || []) {
        assert.match(call, /serviceWorkers: 'block'/, `${file}: ${call}`);
      }
    }
  }
  // The smoke run keeps service workers on for its offline step.
  for (const name of ['anthropic', 'supabase']) {
    assert.ok(read('e2e/smoke.mjs').includes(`server.fake('/src/vendor/${name}.js'`), `smoke serves a fake ${name}`);
  }
});

test('the vendored files are the ones that were built', () => {
  assert.ok(existsSync(new URL('scripts/vendor/SHA256SUMS', root)), 'SHA256SUMS exists');
  const sums = Object.fromEntries(read('scripts/vendor/SHA256SUMS').trim().split('\n')
    .map((line) => line.split(/\s+/).reverse()));
  for (const file of BUNDLES) {
    const hash = createHash('sha256').update(readFileSync(new URL(file, root))).digest('hex');
    assert.equal(hash, sums[file.split('/').pop()], file);
  }
});

test('the versions are pinned exactly', () => {
  const pkg = JSON.parse(read('scripts/vendor/package.json'));
  assert.equal(pkg.private, true);
  assert.equal(pkg.devDependencies['@supabase/supabase-js'], '2.45.4');
  assert.equal(pkg.devDependencies['@anthropic-ai/sdk'], '0.133.0');
  assert.match(pkg.devDependencies.esbuild, /^\d+\.\d+\.\d+$/);
  const lock = JSON.parse(read('scripts/vendor/package-lock.json')).packages;
  assert.equal(lock['node_modules/@supabase/supabase-js'].version, '2.45.4');
  assert.equal(lock['node_modules/@anthropic-ai/sdk'].version, '0.133.0');
  for (const [name, p] of Object.entries(lock)) if (name) assert.match(p.integrity || '', /^sha512-/, name);
});

test('the vendored Supabase client loads and keeps the session where it was', async () => {
  const { createClient } = await import('../src/vendor/supabase.js');
  const c = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  assert.equal(typeof c.from, 'function');
  assert.equal(c.auth.storageKey, 'sb-ysybqtdzcutmyabfwijl-auth-token');
  for (const n of ['signInWithOtp', 'verifyOtp', 'getSession', 'signOut']) assert.equal(typeof c.auth[n], 'function', n);
});

test('the vendored Anthropic SDK loads with its error classes', async () => {
  const Anthropic = (await import('../src/vendor/anthropic.js')).default;
  for (const n of ['AuthenticationError', 'PermissionDeniedError', 'NotFoundError', 'RateLimitError', 'BadRequestError', 'APIConnectionError']) {
    assert.equal(typeof Anthropic[n], 'function', n);
  }
  const client = new Anthropic({ apiKey: 'sk-ant-test', dangerouslyAllowBrowser: true, maxRetries: 1 });
  assert.equal(typeof client.beta.messages.create, 'function');
  assert.equal(typeof client.models.retrieve, 'function');
});

test('the bundles stay small and self-contained', () => {
  for (const file of BUNDLES) {
    const code = read(file);
    assert.ok(Buffer.byteLength(code) < 600_000, `${file} is under 600 kB`);
    for (const host of ['esm.sh', 'unpkg.com', 'jsdelivr']) assert.ok(!code.includes(host), `${file} names ${host}`);
    // No import left for the browser to resolve. The one exception is text: an
    // error message of the Anthropic SDK that quotes import('node:buffer').
    const bare = code.replace(/\/\*[\s\S]*?\*\//g, '').replaceAll("`import('node:buffer').File`", '');
    assert.ok(!/\bimport\s*\(\s*[`'"]/.test(bare), `${file} imports another module at run time`);
    assert.ok(!/(^|[;}\n])\s*(import|export)\s*(\{[^}]*\}|\*(\s*as\s+[\w$]+)?|[\w$]+)?\s*(from\s*)?['"]/.test(bare), `${file} has an import statement`);
    assert.ok(!/\b__require\(\s*['"]/.test(bare), `${file} has an unresolved require`);
  }
});

test('LICENSES.md names both SDKs and how to rebuild them', () => {
  const text = read('LICENSES.md');
  for (const s of ['@supabase/supabase-js', '2.45.4', '@anthropic-ai/sdk', '0.133.0', 'bash scripts/vendor/build.sh']) assert.ok(text.includes(s), s);
});
