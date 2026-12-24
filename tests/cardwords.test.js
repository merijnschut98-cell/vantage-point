import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { textsOf, measure, overLimit, longCards, idOf, LIMITS } from '../scripts/cardwords.mjs';

const w = (n) => Array(n).fill('word').join(' ');
const lesson = {
  id: 'eng.sample.a', said: w(3), gist: w(4),
  parts: [{ id: 'one', teach: [w(20)], example: { kind: 'faded', text: w(100), ask: w(21), reveal: w(121) }, ask: ['r0'] }],
  pre: [], recall: [{ q: w(5), answer: w(2), why: w(61) }], practice: [],
};

test('card words: one row per read card, example, answer of a faded example and explanation', () => {
  const rows = textsOf(lesson);
  assert.deepEqual(rows.map((r) => [r.key, r.words]), [
    ['eng.sample.a/one/teach0', 20], ['eng.sample.a/one/example', 121], ['eng.sample.a/one/reveal', 121], ['eng.sample.a#r0', 61],
  ]);
  assert.equal(rows[0].card, 24, 'the gist is on the first card');
  assert.equal(rows[3].card, 68, 'question and answer stand above the explanation');
});

test('long cards: over the limit is strictly more, and only what is not listed yet is new', () => {
  const rows = textsOf(lesson).map((r) => ({ lang: 'nl', ...r }));
  assert.deepEqual(overLimit(rows).map(idOf), ['nl eng.sample.a/one/example', 'nl eng.sample.a/one/reveal', 'nl eng.sample.a#r0']);
  assert.ok(!overLimit([{ kind: 'example', words: LIMITS.example }]).length);
  const got = longCards(rows, ['nl eng.sample.a/one/example', 'nl eng.gone.b/x/example']);
  assert.deepEqual(got.fresh.map(idOf), ['nl eng.sample.a/one/reveal', 'nl eng.sample.a#r0']);
  assert.deepEqual(got.done, ['nl eng.gone.b/x/example']);
});

// The same ratchet as the question lint: a warning in the validator, and the list of exceptions only shrinks.
test('ratchet: the long texts are the ones in tests/fixtures/long-cards-pending.json', async () => {
  const pending = JSON.parse(fs.readFileSync(new URL('./fixtures/long-cards-pending.json', import.meta.url), 'utf8')).texts;
  const got = longCards(await measure(), pending);
  assert.deepEqual(got.fresh.map((r) => `${idOf(r)}: ${r.words} words (limit ${LIMITS[r.kind]})`), [], 'a new long text: shorten it, or give the lesson a second card');
  assert.deepEqual(got.done, [], 'now within the limit: take it out of tests/fixtures/long-cards-pending.json');
});
