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
