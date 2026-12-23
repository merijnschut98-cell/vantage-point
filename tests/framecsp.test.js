// A film or figure page is only put in its frame when the page's policy lists its scripts (security plan, Task 9).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { inlineScripts, hashesOf, frameAllowed } from '../src/core/framecsp.js';
import { inlineScriptHashes, framePages } from '../scripts/csp.mjs';

const LISTED = '<script>ok()</script>';
const UNLISTED = '<script>ok()</script><script>extra()</script>';
const docWithoutMeta = { querySelector: () => null };
const docWith = async (html) => {
  const hashes = (await hashesOf(html)).map((h) => `'${h}'`).join(' ');
  const meta = { getAttribute: () => `default-src 'self'; script-src 'self' ${hashes}; style-src 'self'` };
  return { querySelector: (s) => (s === 'meta[http-equiv="Content-Security-Policy"]' ? meta : null) };
};

test('hashesOf gives what the generator gives', async () => {
  const pages = framePages();
  const film = pages.find((f) => f.includes('/films/'));
  const figure = pages.find((f) => f.includes('/figures/'));
  const phone = pages.find((f) => f !== figure && fs.readFileSync(f, 'utf8').includes('id="vp-phone"'));
  for (const file of [film, figure, phone]) {
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(inlineScripts(html).length > 0, file);
    assert.deepEqual(await hashesOf(html), inlineScriptHashes(html), file);
  }
});

test('a document without a policy allows every page', async () => {
  assert.equal(await frameAllowed(UNLISTED, docWithoutMeta), true);
});

test('a page with a script that is not on the list is not allowed', async () => {
  const doc = await docWith(LISTED);
  assert.equal(await frameAllowed(LISTED, doc), true);
  assert.equal(await frameAllowed(UNLISTED, doc), false);
});

test('a policy without script-src lists no script', async () => {
  const doc = { querySelector: () => ({ getAttribute: () => "default-src 'self'" }) };
  assert.equal(await frameAllowed(LISTED, doc), false);
});
