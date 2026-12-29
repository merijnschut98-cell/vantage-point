// scripts/apply-questions.mjs finds the whole question in the file, also when its answer stands after long options.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { changed, edit } from '../scripts/apply-questions.mjs';

const long = 'Een foute optie die zo lang is dat het antwoord eronder ver van de uitleg af staat';
const q = { q: 'Wat eerst?', why: 'Omdat het zo is.', options: ['De goede stap', `${long} (een)`, `${long} (twee)`], answer: 'De goede stap' };
const src = (x) => `{ id: 'a.b.c', recall: [${JSON.stringify(x)}, ${JSON.stringify({ q: 'En daarna?', options: ['De goede stap', 'Niets'], answer: 'Niets', why: 'Daarom.' })}] }`;

test('the why, the last option and the answer after the options all move along', () => {
  for (const order of [q, { q: q.q, options: q.options, answer: q.answer, why: q.why }]) {
    const { next, swaps } = changed(order, { why: 'Nieuw.', o: { a: 'De betere stap', c: 'Een andere optie' } });
    assert.equal(next.answer, 'De betere stap');
    assert.equal(edit(src(order), 'a.b.c', order, swaps), src(next), 'and the next question stays as it was');
  }
});
