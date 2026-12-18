import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderQuiz, quizRecap } = await import('../src/ui/quiz.js');
const tNl = translator('nl');
const fakeApp = (over = {}) => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; }, ...over });
const qs = () => [
  { id: 'eng.fx.a#r0', q: 'Vraag een', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom een' },
  { id: 'eng.fx.b#r0', q: 'Vraag twee', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom twee' },
];
const optText = (box) => box.querySelectorAll('.opt').map((o) => o.textContent);

test('inline: answered question becomes a row, next question on the same box, no review or back', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  assert.equal(box.querySelector('.quiz-back'), null);
  assert.equal(box.querySelector('.lesson-back'), null);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(box.querySelectorAll('.quiz-done-row.ok').length, 1);
  assert.equal(box.querySelector('.quiz-review'), null);
  assert.equal(box.querySelector('.quiz-back'), null);
  assert.equal(box.querySelectorAll('.opt').length, 4);
  assert.ok(box.querySelector('.quiz-q').textContent.includes('Vraag twee'));
});

test('inline: a right answer is one compact line, the question with a check and nothing under it', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  const row = box.querySelector('.quiz-done-row.ok');
  assert.equal(row.children.length, 1, 'only the question line');
  assert.ok(row.querySelector('.quiz-done-q .ico-check'));
  assert.ok(row.querySelector('.quiz-done-q').textContent.includes('Vraag een'));
  assert.ok(!row.textContent.includes('Waarom een'), 'no why under a right answer');
});

test('inline: a miss row is the question with a cross, the right answer and the why, small', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  const row = box.querySelector('.quiz-done-row.miss');
  assert.ok(row.querySelector('.quiz-done-q .ico-x'));
  assert.ok(row.querySelector('.quiz-done-q').textContent.includes('Vraag een'));
  assert.ok(row.textContent.includes('juist'));
  const why = row.querySelectorAll('p').find((p) => p.textContent === 'Waarom een');
  assert.ok(why && why.classList.contains('small'));
  assert.ok(!row.textContent.includes(tNl('quizYours', 'fout')), 'no "your answer" line: the row stays small');
});

test('inline: a miss shows the given and right answer, then the question comes again, onDone once', () => {
  const box = document.createElement('div');
  const done = [];
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone: (ft, sure) => done.push([ft, sure]) }, box);
  box.querySelectorAll('.opt')[0].click();
  box.querySelectorAll('.opt')[1].click();
  assert.equal(done.length, 0);
  assert.equal(box.querySelector('.quiz-review'), null);
  const miss = box.querySelector('.quiz-done-row.miss');
  assert.ok(miss);
  assert.ok(box.textContent.includes(tNl('reelAgain')));
  assert.ok(box.querySelector('.quiz-q').textContent.includes('Vraag twee'));
  assert.equal(optText(box).length, 4);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(done.length, 1);
  assert.deepEqual(done[0][0], { 'eng.fx.a#r0': true, 'eng.fx.b#r0': false });
  assert.equal(box.querySelectorAll('.quiz-done-row').length, 3, 'rows of the first pass stay');
});

test('inline: onProgress after every answer', () => {
  const box = document.createElement('div');
  const seen = [];
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {}, onProgress: (p) => seen.push(p) }, box);
  box.querySelectorAll('.opt')[0].click();
  box.querySelectorAll('.opt')[0].click();
  assert.deepEqual(seen.map((p) => p.answered), [1, 2]);
  assert.ok(seen.every((p) => p.total === 2));
  assert.deepEqual(seen.map((p) => p.done), [false, true]);
});

test('inline: the guess-back question shows its guess steps in a miss row, one line when right', () => {
  const box = document.createElement('div');
  const q = { ...qs()[0], guess: 'fout' };
  renderQuiz(fakeApp(), { questions: [q, qs()[1]], inline: true, onDone() {} }, box);
  assert.ok(box.querySelector('.quiz-guess'));
  box.querySelectorAll('.opt')[0].click();
  assert.equal(box.querySelector('.quiz-done-row .guess-steps'), null);
  const box2 = document.createElement('div');
  renderQuiz(fakeApp(), { questions: [q, qs()[1]], inline: true, onDone() {} }, box2);
  box2.querySelectorAll('.opt')[1].click();
  assert.ok(box2.querySelector('.quiz-done-row.miss .guess-steps'));
});

test('without inline the review card still follows the pass', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelector('.quiz-back'));
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelector('.quiz-review'));
  assert.equal(box.querySelector('.quiz-done-row'), null);
});

test('quizRecap lists each question with the right answer and why, no buttons', () => {
  const el = quizRecap(fakeApp(), qs());
  assert.ok(el.classList.contains('quiz-recap'));
  assert.equal(el.querySelectorAll('.quiz-done-row').length, 2);
  assert.ok(el.textContent.includes('juist'));
  assert.ok(el.textContent.includes('Waarom twee'));
  assert.equal(el.querySelectorAll('button').length, 0);
});
