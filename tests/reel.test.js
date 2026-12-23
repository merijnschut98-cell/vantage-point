import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DECK_OFF, reelOn, splitBlock, reelCards, firstCardOf, gated } from '../src/core/reel.js';
import { sampleLesson } from './fixtures/micro-sample.js';
import { MODULES } from '../src/content/courses/index.js';

const words = (n, end = '.') => Array.from({ length: n }, (_, i) => `w${i}`).join(' ') + end;
const sentences = (n, len) => Array.from({ length: n }, () => words(len)).join(' ');
const wc = (s) => s.split(/\s+/).filter(Boolean).length;

test('every module with split lessons has the deck; a module without parts does not', () => {
  assert.deepEqual(DECK_OFF, []);
  for (const m of MODULES) assert.equal(reelOn(m.id), !!m.parts, m.id);
  assert.equal(reelOn('eng.gridbasics'), true);
  assert.equal(reelOn('eng.ot'), true);
  assert.equal(reelOn('speak.voice'), true);
  assert.equal(reelOn('pm.perform'), false);
  assert.equal(reelOn('speak.structure'), false);
  assert.equal(reelOn(undefined), false);
});

test('one place switches a module off again', () => {
  DECK_OFF.push('eng.ot');
  try {
    assert.equal(reelOn('eng.ot'), false);
    assert.equal(reelOn('eng.cyber'), true);
  } finally { DECK_OFF.pop(); }
});

test('splitBlock keeps a short text whole', () => {
  assert.deepEqual(splitBlock(words(60)), [words(60)]);
});

test('splitBlock splits at the paragraph break nearest the middle', () => {
  const a = sentences(3, 20), b = sentences(3, 10), c = sentences(3, 22);
  // 156 words, breaks after 60 and after 90, middle at 78: the second is nearer
  const text = `${a}\n\n${b}\n\n${c}`;
  const out = splitBlock(text);
  assert.equal(out.length, 2);
  assert.equal(out[0], `${a}\n\n${b}`);
  assert.equal(out[1], c);
});

test('splitBlock falls back to a sentence end and never cuts inside a sentence', () => {
  const text = [words(30), words(30, '?'), words(30, '!'), words(30), words(30), words(30)].join(' ');
  const out = splitBlock(text);
  assert.ok(out.length >= 2);
  for (const p of out) {
    assert.match(p, /[.?!]$/);
    assert.ok(wc(p) <= 90);
  }
  assert.deepEqual(out.join(' ').split(/\s+/), text.split(/\s+/));
});

test('splitBlock leaves one long sentence alone', () => {
  const text = words(150);
  assert.deepEqual(splitBlock(text), [text]);
});

test('reelCards follows the lesson: pre, read cards, one quiz per part, done', () => {
  const lesson = sampleLesson('nl');
  const cards = reelCards(lesson, { filmMain: false });
  assert.equal(cards[0].kind, 'pre');
  assert.equal(cards[0].part, 0);
  assert.deepEqual(cards.slice(-2).map((c) => c.kind), ['again', 'done']);
  assert.equal(cards.at(-1).part, null);
  assert.equal(cards.filter((c) => c.kind === 'quiz').length, lesson.parts.length);
  let g = 0;
  lesson.parts.forEach((p, i) => {
    (p.teach || []).forEach((txt, k) => {
      const c = cards.find((x) => x.kind === 'teach' && x.part === i && x.k === k);
      assert.ok(c);
      assert.equal(c.g, g);
      assert.equal(c.text, txt);
      g += 1;
    });
  });
  const last = cards.filter((c) => c.part === 3);
  assert.deepEqual(last.map((c) => c.kind), ['example', 'quiz']);
  assert.equal(last[0].faded, false);
});

test('a long block becomes several teach cards with the same k and g', () => {
  const lesson = sampleLesson('en', (l) => { l.parts[0].teach = [`${sentences(3, 30)}\n\n${sentences(3, 30)}`]; });
  const cards = reelCards(lesson, { filmMain: false }).filter((c) => c.kind === 'teach' && c.part === 0);
  assert.equal(cards.length, 2);
  assert.deepEqual(cards.map((c) => [c.k, c.g, c.piece, c.pieces]), [[0, 0, 0, 2], [0, 0, 1, 2]]);
});

test('voice comes after teach, then example, then quiz', () => {
  const lesson = sampleLesson('en', (l) => { l.parts[1].voice = true; l.parts[1].example = { kind: 'faded', text: 'x' }; });
  const kinds = reelCards(lesson, { filmMain: false }).filter((c) => c.part === 1).map((c) => c.kind);
  assert.deepEqual(kinds, ['teach', 'teach', 'voice', 'example', 'quiz']);
  const ex = reelCards(lesson, { filmMain: false }).find((c) => c.part === 1 && c.kind === 'example');
  assert.equal(ex.faded, true);
  assert.equal(gated(ex), true);
});

test('with filmMain a part with a film gets one film card and no teach cards', () => {
  const lesson = sampleLesson('en', (l) => { l.parts[0].film = true; });
  const cards = reelCards(lesson, { filmMain: true }).filter((c) => c.part === 0 && c.kind !== 'pre');
  assert.deepEqual(cards.map((c) => c.kind), ['film', 'quiz']);
  const plain = reelCards(lesson, { filmMain: false }).filter((c) => c.part === 0 && c.kind !== 'pre');
  assert.ok(plain.some((c) => c.kind === 'teach'));
});

test('no pre card when the lesson has no guesses', () => {
  const cards = reelCards(sampleLesson('en', (l) => { l.pre = []; }), { filmMain: false });
  assert.notEqual(cards[0].kind, 'pre');
});

test('firstCardOf points at the first read card of a part', () => {
  const cards = reelCards(sampleLesson('nl'), { filmMain: false });
  const i = firstCardOf(cards, 1);
  assert.equal(cards[i].part, 1);
  assert.equal(cards[i].kind, 'teach');
  assert.equal(cards[i - 1].kind, 'quiz');
  assert.equal(firstCardOf(cards, 0), 1);
  assert.equal(cards[firstCardOf(cards, 0)].kind, 'teach');
});

test('gated: pre, quiz, voice, again and faded example only', () => {
  assert.equal(gated({ kind: 'pre' }), true);
  assert.equal(gated({ kind: 'quiz' }), true);
  assert.equal(gated({ kind: 'voice' }), true);
  assert.equal(gated({ kind: 'example', faded: true }), true);
  assert.equal(gated({ kind: 'example', faded: false }), false);
  assert.equal(gated({ kind: 'teach' }), false);
  assert.equal(gated({ kind: 'film' }), false);
  assert.equal(gated({ kind: 'again' }), true);
  assert.equal(gated({ kind: 'done' }), false);
});

test('the again card sits right before done; a lesson without parts has none', () => {
  const kinds = reelCards(sampleLesson('nl')).map((c) => c.kind);
  assert.deepEqual(kinds.slice(-2), ['again', 'done']);
  assert.equal(kinds.filter((k) => k === 'again').length, 1);
  assert.ok(!reelCards({ id: 'x', teach: ['a'] }).some((c) => c.kind === 'again'));
  assert.equal(gated({ kind: 'again', part: null }), true);
});
