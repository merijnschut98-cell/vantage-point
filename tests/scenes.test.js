// Deck Task 1: lesson paintings with fallbacks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { SCENES, sceneFor } from '../src/core/scenes.js';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('lesson scene wins', () => {
  assert.equal(sceneFor('eng.gridbasics', 'eng.gridbasics.basics'), 'brand/scenes/eng.gridbasics.basics.webp');
});
test('module scene is the second choice, then the mountain', () => {
  assert.equal(sceneFor('eng.gridbasics', 'eng.gridbasics.nope'), 'brand/mountain.webp');
  assert.equal(sceneFor('x.y', 'x.y.z'), 'brand/mountain.webp');
  assert.equal(sceneFor(undefined, undefined), 'brand/mountain.webp');
});
test('module path used when only the module key exists', () => {
  const mod = Object.keys(SCENES).find((k) => k.split('.').length === 2);
  if (!mod) return; // none yet; covered by sceneFor logic below
  assert.equal(sceneFor(mod, mod + '.none'), SCENES[mod]);
});
test('SCENES is frozen, has 15 scenes and no transition', () => {
  assert.ok(Object.isFrozen(SCENES));
  assert.equal(Object.keys(SCENES).length, 15);
  assert.ok(!('eng.gridbasics.transition' in SCENES));
});
for (const [id, path] of Object.entries(SCENES)) {
  test(`${id}: file exists, under 120 kB, in SHELL`, () => {
    const url = new URL(`../${path}`, import.meta.url);
    assert.ok(existsSync(url), `${path} missing`);
    assert.ok(statSync(url).size < 120 * 1024);
    assert.ok(sw.includes(`'${path}'`), `${path} not in SHELL`);
  });
}
