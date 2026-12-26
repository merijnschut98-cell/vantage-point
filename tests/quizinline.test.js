import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const tNl = translator('nl');
const fakeApp = (over = {}) => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; }, ...over });
const qs = () => [
  { id: 'eng.fx.a#r0', q: 'Vraag een', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom een' },
  { id: 'eng.fx.b#r0', q: 'Vraag twee', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom twee' },
];
const optText = (box) => [...box.querySelectorAll('.opt')].map((o) => o.textContent);

test('without inline the review card still follows the pass', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelector('.quiz-back'));
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelector('.quiz-review'));
  assert.equal(box.querySelector('.quiz-done-row'), null);
});

test('the quiz without a deck has no sheet and no flashcard', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(box.querySelector('.sheet'), null);
  assert.equal(box.querySelector('.ok-glow'), null);
  assert.equal(box.querySelector('.fc'), null);
  assert.deepEqual(box.querySelector('section').className.split(' ').sort(), ['card', 'quiz-card']);
});

test('reel card: no blanket outline: none; a focus-visible ring', () => {
  assert.doesNotMatch(css, /\.reel-card:focus\s*\{\s*outline:\s*none/);
  assert.match(css, /\.reel-card:focus-visible\s*\{\s*outline:\s*2px solid var\(--accent\)/);
});

test('the answer sheet, the recap rows and the inline quiz are gone', async () => {
  const src = readFileSync(new URL('../src/ui/quiz.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /answer-sheet|quiz-done-row|quizRecap|\binline\b|onClosed|onProgress/);
  assert.doesNotMatch(css, /answer-sheet|quiz-done-row|quiz-again|deck-q-sheet-in|\/\* Deck question \*\//);
  const { STRINGS } = await import('../src/i18n.js');
  for (const k of ['sheetRight', 'sheetWrong']) { assert.ok(!(k in STRINGS.nl)); assert.ok(!(k in STRINGS.en)); }
});
