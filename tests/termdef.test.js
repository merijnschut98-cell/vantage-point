// Real browsers write replaceChildren(null) as the word "null".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('a term definition without an English word, and an optional line, are never passed as null', () => {
  const src = fs.readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8');
  for (const line of src.split('\n').filter((l) => l.includes('.replaceChildren('))) {
    assert.ok(!/\) : null/.test(line) || /replaceChildren\(\.\.\.\[/.test(line) , line.trim());
  }
});

test('a single line break in lesson text (steps, checks, rows of a file) is a line break on the screen', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.teach-text p\s*\{[^}]*white-space:\s*pre-line/);
});
