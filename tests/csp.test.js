// The Content Security Policy of index.html (security plan, Task 9, F2b). Films and figures run as srcdoc frames,
// which inherit the page's policy, so every inline script of those pages is listed by its hash.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { inlineScriptHashes, framePages, policy, metaTag } from '../scripts/csp.mjs';
import { SUPABASE_URL } from '../src/core/cloud.js';

const read = (f) => fs.readFileSync(f, 'utf8');
const index = read('index.html');
const allHashes = () => framePages().flatMap((f) => inlineScriptHashes(read(f)));
const directives = () => {
  const m = index.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/);
  assert.ok(m, 'index.html has the CSP meta tag');
  return Object.fromEntries(m[1].split('; ').map((d) => { const [name, ...v] = d.split(' '); return [name, v]; }));
};
const R2 = read('src/core/filmrange.js').match(/var FILMS_R2 = '([^']+)'/)[1];

test('the CSP meta is what the generator writes', () => {
  assert.ok(index.includes(metaTag(policy(allHashes()))),
    'index.html is out of date: run `node scripts/csp.mjs --write` (after a merge conflict in that line: take either side, then run it)');
  assert.equal(index.match(/Content-Security-Policy/g).length, 1, 'one policy only');
});

test('every film and figure page is read', () => {
  const pages = framePages();
  assert.ok(pages.some((f) => f.includes('/films/')) && pages.some((f) => f.includes('/figures/')));
  assert.ok(pages.every((f) => f.endsWith('.html') && !f.includes('_kit')));
});

test('the meta tag comes before anything that loads', () => {
  const at = index.indexOf('<meta http-equiv="Content-Security-Policy"');
  assert.ok(at > index.indexOf('<meta charset'), 'after the charset');
  for (const tag of ['<link', '<script', '<style']) {
    const i = index.indexOf(tag);
    assert.ok(i < 0 || at < i, tag);
  }
});

test('scripts may come from this origin and the listed hashes only', () => {
  const src = directives()['script-src'];
  assert.equal(src[0], "'self'");
  for (const s of src.slice(1)) assert.match(s, /^'sha256-[A-Za-z0-9+/]{43}='$/);
  assert.equal(new Set(src).size, src.length, 'no hash twice');
});

test('the rest of the policy is the one of the plan', () => {
  const d = directives();
  assert.deepEqual(Object.keys(d), ['default-src', 'script-src', 'style-src', 'img-src', 'media-src', 'font-src', 'connect-src',
    'frame-src', 'worker-src', 'manifest-src', 'object-src', 'base-uri', 'form-action']);
  const rest = Object.entries(d).filter(([k]) => k !== 'script-src').map(([k, v]) => `${k} ${v.join(' ')}`);
  assert.deepEqual(rest, [
    "default-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    `media-src 'self' blob: ${R2}`,
    "font-src 'self'",
    `connect-src 'self' ${SUPABASE_URL} https://api.anthropic.com ${R2}`,
    "frame-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ]);
});

test('only three other origins are named, each for a reason', () => {
  const named = new Set(Object.values(directives()).flat().filter((v) => v.startsWith('https:')));
  assert.deepEqual([...named].sort(), [SUPABASE_URL, 'https://api.anthropic.com', R2].sort());
  assert.equal(JSON.parse(read('src/content/courses/films/manifest.json')).base, R2);
});

test('no page relies on what the policy blocks', () => {
  for (const file of ['index.html', ...framePages()]) {
    const html = read(file);
    assert.ok(!/<[a-z][^<>]*\son[a-z]+\s*=\s*["']/i.test(html), `${file}: an inline event handler`);
    assert.ok(!/<script\b[^>]*\ssrc\s*=\s*["']?(?:https?:)?\/\//i.test(html), `${file}: a script from another origin`);
    assert.ok(!/<base\b/i.test(html), `${file}: a base element`);
    assert.ok(!html.includes('\r'), `${file}: a carriage return`);
    assert.ok(!/javascript:/i.test(html), `${file}: a javascript: URL`);
  }
});

test('inlineScriptHashes skips data blocks and hashes module scripts', () => {
  const sha = (s) => `sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}`;
  const html = '<script type="application/json">{}</script><script type="module">a()</script><script>b()</script>';
  assert.deepEqual(inlineScriptHashes(html), [sha('a()'), sha('b()')]);
});

test('the extractor reads tags as a browser does', () => {
  const sha = (s) => `sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}`;
  const hashes = (html) => inlineScriptHashes(html);
  assert.deepEqual(hashes('<!-- <script>old()</script> --><SCRIPT id="x" type="Text/JavaScript">a()</SCRIPT >'), [sha('a()')]);
  assert.deepEqual(hashes('<script src="a.js"></script><script data-src="x">b()</script>'), [sha('b()')]);
  assert.deepEqual(hashes('<script>s = "<!-- <script> </scripts>";</script><style>/* <script> */</style>'), [sha('s = "<!-- <script> </scripts>";')]);
});
