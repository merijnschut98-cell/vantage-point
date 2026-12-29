// Two drawing files that export the same name: the last one wins without a word, and a card gets the wrong picture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('every drawing has a name of its own', async () => {
  const text = readFileSync('src/ui/modelshapes.js', 'utf8');
  const list = text.slice(text.indexOf('const SHAPES = {'), text.indexOf('export const SHAPE_NAMES'));
  const files = Object.fromEntries([...text.matchAll(/^import \* as (\w+) from '\.\/(\w+\.js)'/gm)].map((m) => [m[1], m[2]]));
  const owner = {};
  const double = [];
  const claim = (name, by) => { if (owner[name]) double.push(`${name}: ${owner[name]} and ${by}`); owner[name] = by; };
  const spread = [...list.matchAll(/\.\.\.(\w+)/g)].map((m) => m[1]);
  assert.ok(spread.length > 20);
  for (const s of spread) for (const name of Object.keys(await import(`../src/ui/${files[s]}`))) claim(name, files[s]);
  for (const m of list.replace(/\.\.\.\w+/g, '').matchAll(/[{,]\s*(\w+)(?=\s*[:,}])/g)) claim(m[1], 'modelshapes.js');
  assert.deepEqual(double, []);
});
