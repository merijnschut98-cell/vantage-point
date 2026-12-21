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
const optText = (box) => [...box.querySelectorAll('.opt')].map((o) => o.textContent);
const next = (box) => box.querySelector('.sheet .btn-chunky').click();

test('inline: answered question becomes a row, next question on the same box, no review or back', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  assert.equal(box.querySelector('.quiz-back'), null);
  assert.equal(box.querySelector('.lesson-back'), null);
  box.querySelectorAll('.opt')[0].click();
  next(box);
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
  next(box);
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
  next(box);
  const row = box.querySelector('.quiz-done-row.miss');
  assert.ok(row.querySelector('.quiz-done-q .ico-x'));
  assert.ok(row.querySelector('.quiz-done-q').textContent.includes('Vraag een'));
  assert.ok(row.textContent.includes('juist'));
  const why = [...row.querySelectorAll('p')].find((p) => p.textContent === 'Waarom een');
  assert.ok(why && why.classList.contains('small'));
  assert.ok(!row.textContent.includes(tNl('quizYours', 'fout')), 'no "your answer" line: the row stays small');
});

test('inline: a miss shows the given and right answer, then the question comes again, onDone once', () => {
  const box = document.createElement('div');
  const done = [];
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone: (ft, sure) => done.push([ft, sure]) }, box);
  box.querySelectorAll('.opt')[0].click();
  next(box);
  box.querySelectorAll('.opt')[1].click();
  next(box);
  assert.equal(done.length, 0);
  assert.equal(box.querySelector('.quiz-review'), null);
  const miss = box.querySelector('.quiz-done-row.miss');
  assert.ok(miss);
  assert.ok(box.textContent.includes(tNl('reelAgain')));
  assert.ok(box.querySelector('.quiz-q').textContent.includes('Vraag twee'));
  assert.equal(optText(box).length, 4);
  box.querySelectorAll('.opt')[0].click();
  next(box);
  assert.equal(done.length, 1);
  assert.deepEqual(done[0][0], { 'eng.fx.a#r0': true, 'eng.fx.b#r0': false });
  assert.equal(box.querySelectorAll('.quiz-done-row').length, 3, 'rows of the first pass stay');
});

test('inline: onProgress after every answer', () => {
  const box = document.createElement('div');
  const seen = [];
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {}, onProgress: (p) => seen.push(p) }, box);
  box.querySelectorAll('.opt')[0].click();
  next(box);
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
  next(box);
  assert.equal(box.querySelector('.quiz-done-row .guess-steps'), null);
  const box2 = document.createElement('div');
  renderQuiz(fakeApp(), { questions: [q, qs()[1]], inline: true, onDone() {} }, box2);
  box2.querySelectorAll('.opt')[1].click();
  next(box2);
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

// ---- Deck: the answer sheet ----
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('sheet: a right answer glows the option, then a sheet comes up with the XP and Ken cheering', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelectorAll('.opt')[0].classList.contains('ok-glow'));
  const sheet = box.querySelector('.sheet.up');
  assert.ok(sheet && sheet.classList.contains('right'));
  assert.ok(sheet.textContent.includes(tNl('sheetRight')));
  assert.ok(!/XP/.test(sheet.textContent), 'no per-question XP on the sheet');
  assert.ok(sheet.querySelector('img.guide').getAttribute('src').endsWith('cheer.webp'));
  assert.ok(sheet.querySelector('.btn-chunky').textContent.includes(tNl('reelNext')));
  assert.ok([...box.querySelectorAll('.opt')].every((o) => o.disabled), 'the answered options are locked');
});

test('sheet: a wrong answer shakes the option and the sheet gives the why with Ken thinking', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  assert.ok(box.querySelectorAll('.opt')[1].classList.contains('shake'));
  const sheet = box.querySelector('.sheet.up');
  assert.ok(sheet.classList.contains('wrong'));
  assert.ok(sheet.textContent.includes(tNl('sheetWrong')));
  assert.ok(sheet.textContent.includes('Waarom een'));
  assert.ok(sheet.querySelector('img.guide').getAttribute('src').endsWith('think.webp'));
  assert.ok(sheet.querySelector('.btn-chunky').textContent.includes(tNl('reelAgain')));
});

test('sheet: with the guide off the sheet has no Ken', () => {
  const app = fakeApp();
  app.state = { ...app.state, settings: { ...app.state.settings, guide: false } };
  const box = document.createElement('div');
  renderQuiz(app, { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.ok(box.querySelector('.sheet.up'));
  assert.equal(box.querySelector('.sheet img'), null);
});

test('sheet: the last answer fires onDone at once, the button only closes the sheet', () => {
  const box = document.createElement('div');
  let done = 0;
  renderQuiz(fakeApp(), { questions: [qs()[0]], inline: true, onDone() { done += 1; } }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(done, 1, 'a swipe forward loses nothing');
  next(box);
  assert.equal(done, 1);
  assert.equal(box.querySelector('.sheet'), null);
});

test('sheet: non-inline quiz has no sheet and keeps its classes', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(box.querySelector('.sheet'), null);
  assert.equal(box.querySelector('.ok-glow'), null);
  assert.deepEqual(box.querySelector('section').className.split(' ').sort(), ['card', 'quiz-card']);
});

test('sheet: a long why scrolls inside the sheet body (60vh)', () => {
  const rule = css.match(/\.answer-sheet-body\s*\{[^}]*\}/);
  assert.ok(rule, 'rule exists');
  assert.match(rule[0], /overflow-y:\s*auto/);
  assert.match(rule[0], /max-height:\s*60vh/);
  const box = document.createElement('div');
  const long = [{ ...qs()[0], why: 'x'.repeat(600) }];
  renderQuiz(fakeApp(), { questions: long, inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click();
  assert.ok(box.querySelector('.sheet .answer-sheet-body').textContent.includes('x'.repeat(600)));
});

test('sheet: Deck question CSS block sits before the flair marker, keyframes are deck-q-*', () => {
  const at = css.indexOf('/* Deck question */');
  assert.ok(at > 0 && at < css.indexOf('/* ---- v16 flair'));
  const next = css.indexOf('/* Deck ', at + 1);
  const flair = css.indexOf('/* ---- v16 flair');
  const block = css.slice(at, next > 0 && next < flair ? next : flair);
  for (const m of block.matchAll(/@keyframes\s+([\w-]+)/g)) assert.ok(m[1].startsWith('deck-q-'), m[1]);
  assert.ok(!/forwards/.test(block));
});

test('sheet: with the sheet up every control is dead and a second check press changes nothing', () => {
  const box = document.createElement('div');
  const seen = []; let done = 0;
  const q = [{ id: 'k1', q: 'Kies alle', kind: 'all', options: ['a', 'b', 'c'], answer: ['a', 'b'], why: 'w1' }, qs()[1]];
  renderQuiz(fakeApp(), { questions: q, inline: true, onDone() { done += 1; }, onProgress: (p) => seen.push(p.answered) }, box);
  const check = box.querySelector('.quiz-check');
  assert.ok(check, 'a kind question has a check button');
  box.querySelectorAll('.opt').forEach((o) => o.click());
  check.click();
  assert.ok(box.querySelector('.sheet'));
  assert.ok([...box.querySelectorAll('button')].filter((b) => !b.closest?.('.sheet') && !b.classList.contains('btn-chunky')).every((b) => b.disabled));
  check.onclick?.();
  check.click();
  assert.deepEqual(seen, [1]);
  assert.equal(box.querySelectorAll('.sheet').length, 1);
  assert.equal(done, 0);
});

test('sheet: after the last sheet button onClosed fires so the caller can move focus', () => {
  const box = document.createElement('div');
  let closed = 0;
  renderQuiz(fakeApp(), { questions: [qs()[0]], inline: true, onDone() {}, onClosed() { closed += 1; } }, box);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(closed, 0);
  next(box);
  assert.equal(closed, 1);
});

// Final review M1: a finger's double tap on the sheet button must not answer the next question unseen.
test('sheet: a tap on an option right after a tap on the sheet button is ignored; a later tap answers', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[0].click();
  box.querySelector('.sheet .btn-chunky').dispatch('click', { detail: 1 }); // a finger tap
  const opt = box.querySelectorAll('.opt')[1];
  opt.dispatch('click', { detail: 2 }); // the second tap of the double tap lands here
  assert.equal(box.querySelector('.sheet'), null, 'not answered');
  assert.equal(box.querySelectorAll('.quiz-done-row').length, 1);
  const real = Date.now;
  const t0 = real();
  Date.now = () => t0 + 1000;
  try { box.querySelectorAll('.opt')[1].dispatch('click', { detail: 1 }); } finally { Date.now = real; }
  assert.ok(box.querySelector('.sheet'), 'a tap a moment later answers');
});

// Final review M6: focus goes to the sheet button, so it carries the title and the why; no live region around it.
test('sheet: the button is described by the title and the why; the sheet is not a status region', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs(), inline: true, onDone() {} }, box);
  box.querySelectorAll('.opt')[1].click(); // wrong
  const sheet = box.querySelector('.sheet');
  assert.equal(sheet.getAttribute('role'), null);
  assert.equal(sheet.getAttribute('aria-live'), null);
  const ids = sheet.querySelector('.btn-chunky').getAttribute('aria-describedby').split(' ');
  assert.equal(ids.length, 2);
  assert.equal(sheet.querySelector('.answer-sheet-title').getAttribute('id'), ids[0]);
  assert.equal(sheet.querySelector('.answer-sheet-body').getAttribute('id'), ids[1]);
  assert.match(sheet.querySelector('.answer-sheet-body').textContent, /Waarom een/);
});

// Final review M6: a reel card focused from the keyboard shows a ring (every focusable element has one).
test('reel card: no blanket outline: none; a focus-visible ring', () => {
  assert.doesNotMatch(css, /\.reel-card:focus\s*\{\s*outline:\s*none/);
  assert.match(css, /\.reel-card:focus-visible\s*\{\s*outline:\s*2px solid var\(--accent\)/);
});
