// The browser look at 200% text on a 360 px phone is by hand; these are the rules that make tour and glossary fit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('tour and glossary wrap long words, and the header of the tour may take two lines', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.screen\.tour, \.screen\.glossary \{[^}]*overflow-wrap: anywhere/);
  assert.match(css, /\.top:has\(\+ \.tour\) \{[^}]*flex-wrap: wrap/);
});
