// scripts/shell.mjs makes the list of shell files with their hashes (design: 2026-12-22-sw-update-design.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { buildShell, shellOf, cacheOf, verifySite, PIN } from '../scripts/shell.mjs';

const sha = (s) => createHash('sha256').update(s).digest('hex');
const SW = `const CACHE = 'vantage-point-v9';\n${PIN}\nconst SHELL = [\n  './', 'index.html',\n  'src/app.js',\n];\n`;
const FILES = { 'index.html': '<p>hi</p>', 'src/app.js': 'let a;' };
const read = (files) => (p) => { if (!(p in files)) throw new Error('ENOENT'); return Buffer.from(files[p]); };
const run = (...args) => execFileSync('node', ['scripts/shell.mjs', ...args], { encoding: 'utf8', stdio: 'pipe' });

test('the list names every SHELL entry in order, with the hash of its bytes', () => {
  const out = buildShell(SW, read(FILES));
  assert.deepEqual(JSON.parse(out.json), { v: 1, cache: 'vantage-point-v9', files: { './': sha('<p>hi</p>'), 'index.html': sha('<p>hi</p>'), 'src/app.js': sha('let a;') } });
  assert.equal(out.sha, sha(out.json));
  assert.equal(out.count, 3);
  assert.ok(out.sw.includes(`const LIST_SHA = '${out.sha}';`));
  assert.equal(out.sw.replace(`const LIST_SHA = '${out.sha}';`, PIN), SW, 'nothing else in sw.js changes');
});

test('a changed byte changes the pin; the same files give the same pin', () => {
  const a = buildShell(SW, read(FILES));
  assert.equal(buildShell(SW, read(FILES)).sha, a.sha);
  assert.notEqual(buildShell(SW, read({ ...FILES, 'src/app.js': 'let b;' })).sha, a.sha);
  assert.notEqual(buildShell(SW.replace('v9', 'v10'), read(FILES)).sha, a.sha);
});

test('a forgotten file, a double entry, an odd path and a missing pin line all fail, with every problem named', () => {
  assert.throws(() => buildShell(SW, read({ 'index.html': 'x' })), /src\/app\.js: not in the site/);
  assert.throws(() => buildShell(SW.replace("'src/app.js',", "'src/app.js', 'src/app.js', 'src/gone.js',"), read(FILES)), /2 problem\(s\)\nsrc\/app\.js: listed twice\nsrc\/gone\.js: not in the site/);
  for (const bad of ['../x.js', '/abs.js', 'a.js?v=1', 'http://x/a.js', 'a//b.js', '.hidden']) {
    assert.throws(() => buildShell(SW.replace("'src/app.js'", `'${bad}'`), read({ ...FILES, [bad]: 'x' })), /not a plain relative path/, bad);
  }
  assert.throws(() => buildShell(SW.replace(PIN, ''), read(FILES)), /exactly once/);
  assert.throws(() => buildShell(SW.replace(PIN, "const LIST_SHA = 'abc';"), read(FILES)), /exactly once/);
  assert.throws(() => buildShell(SW.replace('vantage-point-v9', 'shell-9'), read(FILES)), /CACHE name/);
});

test('shellOf and cacheOf read the real sw.js', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const list = shellOf(sw);
  assert.ok(list.length > 900 && list[0] === './' && list.includes('src/app.js'));
  assert.equal(new Set(list).size, list.length);
  assert.match(cacheOf(sw), /^vantage-point-v\d+$/);
});

test('the repo passes --check, with the pin left empty', () => {
  assert.match(run('--check'), /^shell ok: \d+ files, list [0-9a-f]{12}\n$/);
  assert.ok(fs.readFileSync('sw.js', 'utf8').includes(PIN), 'the pin is never committed filled in');
});

test('a site dir is written and verified; a changed file or list after that fails', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'shell-'));
  fs.mkdirSync(path.join(dir, 'src'));
  fs.writeFileSync(path.join(dir, 'sw.js'), SW);
  for (const [p, body] of Object.entries(FILES)) fs.writeFileSync(path.join(dir, p), body);
  assert.match(run(dir), /^shell written: 3 files, list [0-9a-f]{12}\n$/);
  assert.match(run('--verify', dir), /^shell verified: 3 files\n$/);
  assert.equal(verifySite(dir), 3);
  fs.writeFileSync(path.join(dir, 'src/app.js'), 'let changed;');
  assert.throws(() => verifySite(dir), /src\/app\.js does not match its hash/);
  assert.throws(() => run('--verify', dir));
  fs.writeFileSync(path.join(dir, 'src/app.js'), FILES['src/app.js']);
  fs.writeFileSync(path.join(dir, 'shell.json'), fs.readFileSync(path.join(dir, 'shell.json'), 'utf8').replace('"v":1', '"v":2'));
  assert.throws(() => verifySite(dir), /shell\.json does not match LIST_SHA/);
  fs.writeFileSync(path.join(dir, 'sw.js'), SW);
  assert.throws(() => verifySite(dir), /no filled LIST_SHA/);
  fs.rmSync(dir, { recursive: true });
});
