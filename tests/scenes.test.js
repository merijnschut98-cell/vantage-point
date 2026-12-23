// Deck Task 1: lesson paintings with fallbacks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { SCENES, SUBJECT_SCENES, FALLBACK_SCENE, sceneFor } from '../src/core/scenes.js';
import { MODULES } from '../src/content/courses/index.js';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('lesson scene wins', () => {
  assert.equal(sceneFor('eng.gridbasics', 'eng.gridbasics.basics'), 'brand/scenes/eng.gridbasics.basics.webp');
});
const FAKE = Object.freeze({ 'm.a': 'brand/scenes/m.a.webp', 'm': 'brand/scenes/m.webp' });
test('lesson key wins over module key', () => {
  assert.equal(sceneFor('m', 'm.a', FAKE), 'brand/scenes/m.a.webp');
});
test('module key is used when the lesson key is missing', () => {
  assert.equal(sceneFor('m', 'm.b', FAKE), 'brand/scenes/m.webp');
});
test('mountain fallback when neither key exists', () => {
  assert.equal(sceneFor('x', 'x.y', FAKE), 'brand/mountain.webp');
  assert.equal(sceneFor(undefined, undefined), 'brand/mountain.webp');
  assert.equal(sceneFor('x', 'nope'), 'brand/mountain.webp');
});
test('inherited keys do not count', () => {
  assert.equal(sceneFor('x', 'constructor'), 'brand/mountain.webp');
  assert.equal(sceneFor('toString', 'x.y'), 'brand/mountain.webp');
});
test('SCENES is frozen and every key is a real lesson id', () => {
  assert.ok(Object.isFrozen(SCENES));
  const ids = new Set(MODULES.flatMap((m) => (m.lessons || []).map((l) => (typeof l === 'string' ? l : l.id))));
  assert.ok(ids.has('eng.gridbasics.basics'), 'lesson ids readable from MODULES');
  for (const k of Object.keys(SCENES)) assert.ok(ids.has(k), k);
});
for (const [id, path] of Object.entries(SCENES)) {
  test(`${id}: file exists, under 120 kB, in SHELL`, () => {
    const url = new URL(`../${path}`, import.meta.url);
    assert.ok(existsSync(url), `${path} missing`);
    assert.ok(statSync(url).size < 120 * 1024);
    assert.ok(sw.includes(`'${path}'`), `${path} not in SHELL`);
  });
}

test('a module without a painting shows its subject\'s, before the mountain', () => {
  for (const m of MODULES) {
    const got = sceneFor(m.id);
    if (!SCENES[m.id]) assert.equal(got, SUBJECT_SCENES[m.subject] || FALLBACK_SCENE, m.id);
  }
  assert.equal(sceneFor('speak'), 'brand/scenes/speak.webp');
  assert.equal(sceneFor('pm.plan', 'pm.plan.x'), 'brand/scenes/pm.webp');
  assert.equal(sceneFor('nope.module'), 'brand/mountain.webp');
  assert.equal(sceneFor('eng.cost'), 'brand/scenes/eng.flow.takt.webp');
});
for (const [id, path] of Object.entries(SUBJECT_SCENES)) {
  test(`${id} subject painting: under 120 kB, in SHELL`, () => {
    assert.ok(statSync(new URL(`../${path}`, import.meta.url)).size < 120 * 1024);
    assert.ok(sw.includes(`'${path}'`), `${path} not in SHELL`);
  });
}
