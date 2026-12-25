// The shared card run: the stack, the lock, the way back, the result behind the last card, skipping.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { cardRun } = await import('../src/ui/cardrun.js');
const { h } = await import('../src/ui/dom.js');
window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); // the turn is there at once

const q = (n) => ({ id: `a#r${n}`, q: `Vraag ${n}`, options: ['goed', 'fout', 'x', 'y'], answer: 'goed', why: `Omdat ${n}` });
function make({ intro = null, count = 2, ...options } = {}) {
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), today: () => '2026-12-24', setState(s) { this.state = s; } };
  const root = document.createElement('div');
  const main = document.createElement('main');
  root.append(main);
  const log = [];
  const run = cardRun(app, { root, main, intro, name: 'De vragen', result: (el) => { log.push('result'); const head = h('h2', {}, 'Klaar'); el.replaceChildren(head); return head; } });
  const given = { questions: Array.from({ length: count }, (_, i) => q(i)), onDone: (r) => log.push(['done', r.firstTry]), onSkip: (s) => log.push(['skip', s.q.id]), ...options };
  const top = () => root.querySelector('.deck-top');
  return {
    run, main, log, given, top,
    tap: (text) => [...top().querySelectorAll('.opt')].find((o) => o.textContent.startsWith(text)).click(),
    next: () => top().querySelector('.reel-next'),
    prev: () => top().querySelector('.reel-prev'),
    key: (k) => document.dispatchEvent('keydown', { key: k }),
  };
}

test('without an intro the first question is the first card; it has a name and no way back', () => {
  const c = make();
  c.run.open(c.given);
  assert.equal(c.top().getAttribute('aria-label'), 'De vragen');
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 0');
  assert.equal(c.prev(), null);
  assert.equal(c.next().hidden, true, 'no way on before the answer');
  c.key('ArrowRight');
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 0', 'no peeking');
  c.run.stop();
});

test('with an intro the way on waits for the questions, and a second open changes nothing', () => {
  let started = 0;
  const c = make({ intro: { name: 'Begin', nodes: [h('p', {}, 'Uitleg'), null] }, onStart: () => { started += 1; } });
  assert.equal(c.top().getAttribute('aria-label'), 'Begin');
  assert.equal(c.next().hidden, true);
  c.key('ArrowRight');
  assert.equal(c.top().getAttribute('aria-label'), 'Begin');
  c.run.open(c.given);
  c.run.open({ questions: [] });
  assert.equal(started, 0, 'not before he gets there');
  c.next().click();
  assert.equal(started, 1);
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 0');
  c.prev().click();
  c.next().click();
  assert.equal(started, 1, 'back and on again keeps the question');
  c.run.stop();
});

test('the last answer reports before the result is shown; the cross shows the result first, then leaves', () => {
  const c = make();
  c.run.open(c.given);
  c.tap('goed');
  assert.ok(c.top().classList.contains('fc-petrol'));
  c.key('ArrowRight');
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 1');
  assert.ok(!c.top().classList.contains('fc-petrol'));
  c.tap('fout');
  c.tap('goed');
  assert.deepEqual(c.log, [['done', { 'a#r0': true, 'a#r1': false }]]);
  assert.equal(c.main.getAttribute('data-step'), '1', 'back does what the cross does');
  let left = 0;
  c.run.close(() => { left += 1; });
  assert.equal(left, 0);
  assert.equal(c.log.at(-1), 'result');
  assert.equal(c.main.hasAttribute('data-step'), false);
  c.prev().click();
  assert.ok(c.top().querySelector('.fc-back'), 'back to the last turned card');
  c.next().click();
  assert.equal(c.log.filter((x) => x === 'result').length, 1, 'the result is made once');
  c.run.close(() => { left += 1; });
  assert.equal(left, 1);
  c.run.stop();
});

test('skipping: the next question comes unturned; the last one skipped leads to the result, with no dead card behind it', () => {
  const c = make({ skippable: true });
  c.run.open(c.given);
  c.top().querySelector('.quiz-skip').click();
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 1');
  assert.equal(c.next().hidden, true);
  c.top().querySelector('.quiz-skip').click();
  assert.deepEqual(c.log, [['skip', 'a#r0'], ['done', {}], ['skip', 'a#r1'], 'result']);
  assert.equal(c.prev(), null);
  c.key('ArrowLeft');
  assert.ok(c.top().classList.contains('run-done'));
  c.run.stop();
});

test('looking back: every turned card of this run, then on to the open one, which keeps its state; a skipped one is not among them', () => {
  const q = (n) => ({ id: `a#r${n}`, q: `Vraag ${n}`, options: ['goed', 'fout', 'x'], answer: 'goed', why: 'w' });
  const c = make({ lookBack: true, skippable: true, questions: [q(0), q(1), q(2), q(3)] });
  const at = () => [c.top().querySelector('.fc-back') ? 'back' : 'front', (c.top().querySelector('.quiz-q') || c.top().querySelector('.fc-q')).textContent];
  c.run.open(c.given);
  assert.equal(c.prev().hidden, true, 'nothing behind the first card');
  c.key('ArrowLeft');
  assert.deepEqual(at(), ['front', 'Vraag 0']);
  c.tap('goed'); c.next().click();
  c.top().querySelector('.quiz-skip').click();
  c.tap('fout'); c.tap('goed'); c.next().click();
  c.tap('fout');
  assert.equal(c.next().hidden, true);
  c.key('ArrowLeft');
  assert.deepEqual(at(), ['back', 'Vraag 2']);
  assert.ok(!c.top().classList.contains('fc-petrol'));
  assert.equal(c.run.skip(), false, 'a card he looks back at cannot be skipped');
  c.prev().click();
  assert.deepEqual(at(), ['back', 'Vraag 0']);
  assert.ok(c.top().classList.contains('fc-petrol'));
  assert.equal(c.prev().hidden, true);
  c.key('ArrowRight'); c.next().click();
  assert.deepEqual(at(), ['front', 'Vraag 3']);
  assert.ok(c.top().querySelector('.fc-wrong'), 'the wrong try is still on it');
  assert.equal(c.next().hidden, true, 'and it is still locked');
  c.key('ArrowRight');
  assert.deepEqual(at(), ['front', 'Vraag 3']);
  c.key('ArrowLeft'); c.key('ArrowRight');
  c.tap('goed');
  assert.deepEqual(c.log.filter((x) => x[0] === 'done'), [['done', { 'a#r0': true, 'a#r2': false, 'a#r3': false }]]);
  c.key('ArrowLeft'); c.key('ArrowRight');
  assert.deepEqual(at(), ['back', 'Vraag 3']);
  c.key('ArrowRight');
  assert.equal(c.log.at(-1), 'result');
  c.run.stop();
});

test('looking back after the last question was skipped: from the result to the last card that turned, and on again', () => {
  const c = make({ lookBack: true, skippable: true });
  c.run.open(c.given);
  c.tap('goed'); c.next().click();
  c.top().querySelector('.quiz-skip').click();
  assert.ok(c.top().classList.contains('run-done'));
  c.prev().click();
  assert.equal(c.top().querySelector('.fc-q').textContent, 'Vraag 0');
  c.next().click();
  assert.ok(c.top().classList.contains('run-done'), 'not the skipped question');
  c.key('ArrowLeft'); c.key('ArrowRight');
  assert.equal(c.log.filter((x) => x === 'result').length, 1);
  c.run.stop();
});

test('without lookBack a swipe back leaves the questions, as in the level check', () => {
  const c = make({ intro: { name: 'Begin', nodes: [] } });
  c.run.open(c.given);
  c.next().click();
  c.tap('goed'); c.next().click();
  c.key('ArrowLeft');
  assert.equal(c.top().getAttribute('aria-label'), 'Begin');
  c.run.stop();
});

test('a quiet button of the caller sits on both sides, and can pass the question', () => {
  const c = make({ quiet: (x, face) => h('button', { class: 'mine', 'data-face': face, onclick: () => c.run.skip() }, 'Klopt niet') });
  c.run.open(c.given);
  assert.equal(c.top().querySelector('.quiet-row .mine').getAttribute('data-face'), 'front');
  c.top().querySelector('.mine').click();
  assert.equal(c.top().querySelector('.quiz-q').textContent, 'Vraag 1');
  c.tap('goed');
  assert.equal(c.top().querySelector('.fc-back .quiet-row .mine').getAttribute('data-face'), 'back');
  c.run.stop();
});

test('stopped: the keys do nothing any more, and stopping twice is harmless', () => {
  const c = make();
  c.run.open(c.given);
  c.tap('goed');
  c.run.stop();
  c.run.stop();
  c.key('ArrowRight');
  assert.ok(c.top().querySelector('.fc-back'));
  assert.ok(!c.main.classList.contains('reel-on'));
});

test('end(): with an intro and nothing to ask, the result is the next card and the way back skips the empty one', () => {
  const c = make({ intro: { name: 'Begin', nodes: [h('p', {}, 'Uitleg')] } });
  c.run.end();
  assert.equal(c.next().hidden, false);
  c.next().click();
  assert.equal(c.log.at(-1), 'result');
  c.prev().click();
  assert.equal(c.top().getAttribute('aria-label'), 'Begin');
  c.run.stop();
});
