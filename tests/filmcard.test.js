// A film that draws a card (class fp-card) must also style it: without a rule an SVG shape is filled black, and in the
// light theme dark text then stands on black (eng.joining.weldcell and .fixturing, until v800).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const DIR = 'src/content/courses/films/';

test('every film that draws an fp-card has a style for it', () => {
  const bare = readdirSync(DIR).filter((f) => f.endsWith('.html')).filter((f) => {
    const page = readFileSync(DIR + f, 'utf8');
    return page.includes('class="fp-card') && !/\.fp-card\s*[,{]/.test(page);
  });
  assert.deepEqual(bare, []);
});
