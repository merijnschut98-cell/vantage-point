// A long worked example as two cards (plan 2026-12-24-long-cards): `split:` holds the first words of card 2.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reelCards, splitExample, gated, firstCardOf } from '../src/core/reel.js';
import { textsOf } from '../scripts/cardwords.mjs';
import { validateModule } from '../src/content/courses/validate.js';
import { SAMPLE_META, sampleLesson, sampleModule } from './fixtures/micro-sample.js';

const w = (n, word = 'word') => Array(n).fill(word).join(' ');
const HEAD = `${w(70)}.`;
const TAIL = `Then ${w(70)}.`;
const long = (extra = {}) => ({ kind: 'worked', text: `${HEAD}\n\n${TAIL}`, split: 'Then word', ...extra });
const withExample = (ex, lang = 'en') => sampleLesson(lang, (l) => { l.parts[3].example = ex; });
const exCards = (lesson) => reelCards(lesson).filter((c) => c.kind === 'example');

test('splitExample: the two halves at the marker; without one, or with one that is not there, the whole text', () => {
  assert.deepEqual(splitExample(long()), [HEAD, TAIL]);
  assert.deepEqual(splitExample({ text: 'a b c' }), ['a b c']);
  assert.deepEqual(splitExample({ text: 'a b c', split: 'zz' }), ['a b c']);
  assert.deepEqual(splitExample({ text: 'a b c', split: 'a' }), ['a b c']);
});

test('splitExample: a wrong split gives one card with the whole text, never an empty or a broken one', () => {
  for (const [text, split] of [['a b b c', 'b'], ['one two', 'wo'], [' \n a b', 'a'], ['a b c', ' '], ['a b c', 7], ['', 'a'], ['a. The van', 'De']]) {
    assert.deepEqual(splitExample({ text, split }), [text], JSON.stringify([text, split]));
    assert.equal(exCards(withExample({ kind: 'worked', text, split })).length, 1);
  }
  assert.deepEqual(splitExample({ text: 'a. b c', split: ' b ' }), ['a.', 'b c']);
  assert.deepEqual(splitExample(undefined), ['']);
});

test('reel: a split example is two cards in a row in its part, before the question', () => {
  const cards = reelCards(withExample(long()));
  const part = cards.filter((c) => c.part === 3);
  assert.deepEqual(part.map((c) => c.kind), ['example', 'example', 'quiz']);
  assert.deepEqual(part.slice(0, 2).map((c) => [c.text, c.piece, c.pieces, c.faded]), [[HEAD, 0, 2, false], [TAIL, 1, 2, false]]);
  assert.equal(firstCardOf(cards, 3), cards.indexOf(part[0]));
});

test('reel: without split the cards are as before', () => {
  assert.deepEqual(exCards(sampleLesson('en')), [{ kind: 'example', part: 3, faded: false }]);
});

test('reel: of a split faded example only the second card asks and locks', () => {
  const cards = exCards(withExample(long({ kind: 'faded', ask: 'What now?', reveal: 'This.' })));
  assert.deepEqual(cards.map((c) => gated(c)), [false, true]);
});

test('card words: each half is counted on its own, the ask with the second', () => {
  const rows = textsOf(withExample(long({ kind: 'faded', ask: 'What now?', reveal: 'This.' }))).filter((r) => r.key.includes('/peak/'));
  assert.deepEqual(rows.map((r) => [r.key.split('/').pop(), r.words]), [['example.0', 70], ['example.1', 73], ['reveal', 1]]);
});

const check = (en, nl = en) => validateModule(
  sampleModule('en', (l) => { l.parts[3].example = en; }),
  sampleModule('nl', (l) => { l.parts[3].example = nl; }),
  SAMPLE_META,
).filter((e) => /split|example/.test(e));
const has = (errs, re) => assert.ok(errs.some((e) => re.test(e)), `${re} not in ${JSON.stringify(errs)}`);

test('validator: a good split in both languages is silent', () => {
  assert.deepEqual(check(long()), []);
});

test('validator: split must stand once in the text, after its start', () => {
  has(check(long({ split: 'not there' })), /split must be words that stand once in the example text/);
  has(check(long({ split: 'word word' })), /split must be words that stand once/);
  has(check(long({ split: '' })), /split must be words that stand once/);
  has(check({ kind: 'worked', text: `Start ${w(130)}.`, split: 'Start word' }), /split must be words that stand once/);
});

test('validator: each half at most 120 words, the ask counted with the second', () => {
  has(check({ kind: 'worked', text: `${w(121)}. Then ${w(20)}.`, split: 'Then' }), /first card of the example has 121 words/);
  has(check({ kind: 'worked', text: `${w(20)}. Then ${w(121)}.`, split: 'Then' }), /second card of the example has 122 words/);
});

test('validator: split in both languages or in neither, and only for a long example', () => {
  has(check(long(), { kind: 'worked', text: `${HEAD}\n\n${TAIL}` }), /split in one language only/);
  has(check({ kind: 'worked', text: 'Short start. Then short.', split: 'Then' }), /split is not needed/);
});

test('validator: the first card ends with a whole sentence', () => {
  has(check({ kind: 'worked', text: `${w(70)}, then ${w(70)}.`, split: 'then' }), /first card of the example must end with a whole sentence/);
  assert.deepEqual(check({ kind: 'worked', text: `He said: “${w(70)}.” Then ${w(70)}.`, split: 'Then' }), []);
});
