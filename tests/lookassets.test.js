// Look and feel Task 1: Ken's three poses and the mountain ship, small, and offline.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';

const FILES = [
  ['brand/ken/sit.webp', 120], ['brand/ken/walk.webp', 120], ['brand/ken/back.webp', 120],
  ['brand/ken/cheer.webp', 120], ['brand/ken/think.webp', 120], ['brand/ken/howl.webp', 120],
  ['brand/ken/peek.webp', 120], ['brand/ken/rest.webp', 120],
  ['brand/mountain.webp', 200],
  ['brand/subjects/speak.webp', 12], ['brand/subjects/eng.webp', 12], ['brand/subjects/pm.webp', 12], ['brand/subjects/perf.webp', 12],
];
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

for (const [path, kb] of FILES) {
  test(`${path} exists, is under ${kb} kB and is in SHELL`, () => {
    const url = new URL(`../${path}`, import.meta.url);
    assert.ok(existsSync(url), `${path} missing`);
    assert.ok(statSync(url).size < kb * 1024, `${path} is ${statSync(url).size} bytes`);
    assert.ok(sw.includes(`'./${path}'`) || sw.includes(`'${path}'`) || sw.includes(`'/${path}'`), `${path} not in SHELL`);
  });
}
