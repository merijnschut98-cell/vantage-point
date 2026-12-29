// The browser scripts take pieces of the app by name, and several of them are gates of the deploy (pages.yml). A piece that
// is taken out of the app has to leave them too, or the release stops there: npm test says it first (step 13, 29 Dec).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const root = new URL('../', import.meta.url);

test('every name a browser script takes from the app or the fixtures is still there', async () => {
  const gone = [];
  let read = 0;
  for (const f of fs.readdirSync(new URL('e2e/', root)).filter((x) => x.endsWith('.mjs'))) {
    const src = fs.readFileSync(new URL(`e2e/${f}`, root), 'utf8');
    const uses = [
      ...src.matchAll(/\{([^{}]*)\}\s*=\s*await import\('\/((?:src|tests)\/[^']+)'\)/g),
      ...src.matchAll(/^import\s*\{([^{}]*)\}\s*from\s*'\.\.\/((?:src|tests)\/[^']+)'/gm),
    ];
    for (const [, names, file] of uses) {
      read += 1;
      const url = new URL(file, root);
      if (!fs.existsSync(url)) { gone.push(`${f}: ${file}`); continue; }
      const mod = await import(url.href);
      for (const n of names.split(',').map((x) => x.trim().split(/\s*(?::|\bas\b)\s*/)[0]).filter(Boolean)) if (!(n in mod)) gone.push(`${f}: ${n} of ${file}`);
    }
  }
  assert.ok(read > 30, `${read} imports read`);
  assert.deepEqual(gone, []);
});
