import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { authFetch, createCloud, SUPABASE_URL, SUPABASE_KEY } from '../src/core/cloud.js';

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
  assert.equal(pkg.devDependencies['@anthropic-ai/sdk'], '0.133.0');
  assert.match(pkg.devDependencies.esbuild, /^\d+\.\d+\.\d+$/);
  const lock = JSON.parse(read('scripts/vendor/package-lock.json')).packages;
  assert.equal(lock['node_modules/@supabase/supabase-js'].version, '2.119.2');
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

test('supabase-js is the version the ask backend uses', () => {
  const pkg = JSON.parse(read('scripts/vendor/package.json'));
  assert.equal(pkg.devDependencies['@supabase/supabase-js'], '2.119.2');
});

// Signed-in devices must stay signed in across an update of the client: same
// storage key, and a session as the earlier client stored it is read as is.
const STORAGE_KEY = 'sb-ysybqtdzcutmyabfwijl-auth-token';
const memoryStorage = (seed = {}) => {
  const m = new Map(Object.entries(seed));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: (k) => { m.delete(k); } };
};
const storedSession = (expiresIn) => ({
  access_token: 'x.y.z', refresh_token: 'r', token_type: 'bearer',
  expires_at: Math.floor(Date.now() / 1000) + expiresIn, expires_in: 3600,
  user: { id: 'u1', email: 'me@example.com' },
});
const appClient = async (storage, autoRefreshToken = false) => {
  const { createClient } = await import('../src/vendor/supabase.js');
  return createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, detectSessionInUrl: false, flowType: 'implicit', autoRefreshToken, storage } });
};
const withFetch = async (fake, fn) => {
  const real = globalThis.fetch;
  globalThis.fetch = fake;
  try { return await fn(); } finally { globalThis.fetch = real; }
};

test('the client still accepts the options the app passes', async () => {
  const c = await appClient(memoryStorage());
  assert.equal(c.auth.flowType, 'implicit');
  assert.equal(c.auth.storageKey, STORAGE_KEY);
  assert.equal((await c.auth.getSession()).data.session, null);
  for (const m of ['signInWithOtp', 'verifyOtp', 'signOut', 'getSession']) assert.equal(typeof c.auth[m], 'function');
});

test('a session stored by the old version is read by the new one', async () => {
  let calls = 0;
  await withFetch(async () => { calls += 1; throw new Error('no network'); }, async () => {
    const c = await appClient(memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(3600)) }));
    const { data, error } = await c.auth.getSession();
    assert.equal(error, null);
    assert.equal(data.session.user.email, 'me@example.com');
    assert.equal(data.session.refresh_token, 'r');
  });
  assert.equal(calls, 0);
});

// The usual case on a phone: the hour-long access token has run out.
test('an expired stored session is refreshed with its own refresh token', async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(-3600)) });
  const seen = [];
  await withFetch(async (url, init) => {
    seen.push([String(url), JSON.parse(init.body)]);
    const next = { ...storedSession(3600), access_token: 'x.y.z2', refresh_token: 'r2' };
    return new Response(JSON.stringify(next), { status: 200, headers: { 'content-type': 'application/json' } });
  }, async () => {
    const c = await appClient(storage);
    assert.equal((await c.auth.getSession()).data.session.user.email, 'me@example.com');
  });
  assert.equal(seen.length, 1);
  assert.equal(seen[0][0], `${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`);
  assert.deepEqual(seen[0][1], { refresh_token: 'r' });
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).refresh_token, 'r2');
});

// 2.119.2 answers from a cached failure for a minute after a refresh failed,
// also once the network is back. Neither answer may read as "signed out": the
// app would turn sync off.
test('an expired session is kept while the network is down, and is not a sign-out', async (t) => {
  // The client retries a failed refresh with growing pauses: run its clock.
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  const pass = async (promise) => {
    let done = false;
    const settled = promise.finally(() => { done = true; });
    for (let i = 0; !done && i < 200; i += 1) {
      await new Promise((r) => { setImmediate(r); });
      t.mock.timers.tick(1000);
    }
    assert.ok(done, 'the client answered');
    return settled;
  };
  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(-3600)) });
  const { createClient } = await import('../src/vendor/supabase.js');
  let online = false;
  let tableCalls = 0;
  await withFetch(async (url) => {
    if (!online) throw new TypeError('fetch failed');
    if (String(url).includes('/rest/')) tableCalls += 1;
    return new Response('[]', { status: 200, headers: { 'content-type': 'application/json' } });
  }, async () => {
    const cloud = createCloud({
      load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }),
      expect: () => 'me@example.com',
    });
    assert.equal((await pass(cloud.pull())).error, 'network');
    online = true;
    assert.equal((await pass(cloud.push({ settings: {} }))).error, 'network');
  });
  assert.equal(tableCalls, 0);
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).refresh_token, 'r');
});

// The exact string goes back to the server: microseconds and the '+' of the
// offset must survive the address, or the row never matches.
test('the vendored client sends the compare in one PATCH with the updated_at as it was given', async () => {
  const rev = '2026-12-22T10:00:00.123456+00:00';
  const seen = [];
  await withFetch(async (url, init) => {
    seen.push([init.method, new URL(String(url)), JSON.parse(init.body)]);
    return new Response('[]', { status: 200, headers: { 'content-type': 'application/json' } });
  }, async () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(3600)) });
    const { createClient } = await import('../src/vendor/supabase.js');
    const cloud = createCloud({
      load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }),
      expect: () => 'me@example.com',
    });
    assert.deepEqual(await cloud.push({ xp: 5 }, rev), { ok: true, written: false, rev: null });
  });
  assert.equal(seen.length, 1);
  const [method, url, body] = seen[0];
  assert.equal(method, 'PATCH');
  assert.equal(url.pathname, '/rest/v1/progress');
  assert.equal(url.searchParams.get('user_id'), 'eq.u1');
  assert.equal(url.searchParams.get('updated_at'), `eq.${rev}`);
  assert.equal(url.searchParams.get('select'), 'updated_at');
  assert.deepEqual(body, { state: { xp: 5 } });
});

// The answer to an insert onto an existing row, as PostgREST words it.
test('the vendored client reports a duplicate insert with the code the app reads', async () => {
  const seen = [];
  await withFetch(async (url, init) => {
    seen.push([init.method, new Headers(init.headers).get('prefer')]);
    return new Response(JSON.stringify({ code: '23505', details: null, hint: null, message: 'duplicate key value violates unique constraint "progress_pkey"' }), { status: 409, headers: { 'content-type': 'application/json' } });
  }, async () => {
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(3600)) });
    const { createClient } = await import('../src/vendor/supabase.js');
    const cloud = createCloud({
      load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }),
      expect: () => 'me@example.com',
    });
    assert.deepEqual(await cloud.push({ xp: 5 }), { ok: true, written: false, rev: null });
  });
  assert.equal(seen.length, 1);
  assert.equal(seen[0][0], 'POST');
  assert.doesNotMatch(seen[0][1] || '', /resolution=/, 'a plain insert, not an upsert');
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
  for (const s of ['@supabase/supabase-js', '2.119.2', '@anthropic-ai/sdk', '0.133.0', 'bash scripts/vendor/build.sh']) assert.ok(text.includes(s), s);
});

test('signing out without a network removes the login from the device', async () => {
  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(3600)) });
  const { createClient } = await import('../src/vendor/supabase.js');
  await withFetch(async () => { throw new TypeError('fetch failed'); }, async () => {
    const cloud = createCloud({ load: async () => ({ createClient: (u, k, o) => createClient(u, k, { ...o, auth: { ...o.auth, storage, autoRefreshToken: false } }) }) });
    assert.equal((await cloud.signOut()).ok, true);
  });
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

// Which answers to a token refresh make this version throw the stored session away, and what authFetch does about
// it. The session's access token has run out, so the client has to refresh it.
async function refreshAnswer(t, status, type, fetchOption) {
  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(storedSession(-3600)) });
  const { createClient } = await import('../src/vendor/supabase.js');
  const body = type.includes('json') ? JSON.stringify({ code: 'x', message: 'x' }) : '<html>x</html>';
  return withFetch(async () => new Response(body, { status, headers: { 'content-type': type } }), async () => {
    const c = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, detectSessionInUrl: false, autoRefreshToken: false, storage },
      ...(fetchOption ? { global: { fetch: fetchOption } } : {}),
    });
    let done = false;
    const answer = c.auth.getSession().finally(() => { done = true; });
    for (let i = 0; !done && i < 200; i += 1) {
      await new Promise((r) => { setImmediate(r); });
      t.mock.timers.tick(1000);
    }
    const { data, error } = await answer;
    assert.equal(data.session, null, `${status} ${type}`);
    return { kept: storage.getItem(STORAGE_KEY) !== null, error: error && error.name };
  });
}
const JSON_TYPE = 'application/json';
const HTML = 'text/html';

test('the SDK drops the session on a rate limit, 544 and a proxy page; authFetch keeps it', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  const quiet = [console.error, console.warn];
  console.error = () => {}; console.warn = () => {};
  t.after(() => { [console.error, console.warn] = quiet; });
  // Safe without help.
  for (const [status, type] of [[500, JSON_TYPE], [500, HTML], [501, HTML], [502, HTML], [503, JSON_TYPE], [504, HTML], [520, HTML], [522, HTML], [530, HTML], [200, HTML]]) {
    assert.deepEqual(await refreshAnswer(t, status, type), { kept: true, error: 'AuthRetryableFetchError' }, `bare ${status} ${type}`);
  }
  // Thrown away without help, kept with authFetch.
  for (const [status, type] of [[429, JSON_TYPE], [429, HTML], [544, JSON_TYPE], [505, HTML], [511, HTML], [531, HTML], [403, HTML], [404, HTML], [408, HTML], [400, HTML]]) {
    assert.equal((await refreshAnswer(t, status, type)).kept, false, `bare ${status} ${type}`);
    assert.deepEqual(await refreshAnswer(t, status, type, authFetch), { kept: true, error: 'AuthRetryableFetchError' }, `authFetch ${status} ${type}`);
  }
  // A real refusal of the refresh token is still a sign-out.
  for (const status of [400, 401, 403]) {
    assert.equal((await refreshAnswer(t, status, JSON_TYPE, authFetch)).kept, false, `refused ${status}`);
  }
});

test('the app gives the SDK a fetch that works like authFetch', async (t) => {
  let options;
  await createCloud({ load: async () => ({ createClient: (_u, _k, o) => { options = o; return { auth: { getSession: async () => ({ data: { session: null } }) } }; } }) }).who();
  t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 429, headers: { 'content-type': 'application/json' } }));
  assert.equal((await options.global.fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {})).status, 503);
});
