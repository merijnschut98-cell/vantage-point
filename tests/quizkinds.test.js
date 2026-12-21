import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { sampleLesson } from './fixtures/micro-sample.js';

installFakeDom();
const { kindBody } = await import('../src/ui/quizkinds.js');
const { grade } = await import('../src/core/questionkinds.js');
const t = translator('nl');
const L = sampleLesson('nl');
const withId = (q, id) => ({ ...q, id });
const qAll = withId(L.recall[1], 'k.all');
const qOrder = withId(L.recall[2], 'k.order');
const qMatch = withId(L.recall[3], 'k.match');
const qGapBank = withId(L.practice[1], 'k.gap');
const qGapTyped = (() => { const q = withId(L.practice[1], 'k.gaptyped'); delete q.choices; return q; })();

const wrongOf = (el) => [...el.querySelectorAll('.fc-wrong-part')];
const byText = (els, txt) => els.find((e) => e.textContent.includes(txt));
const build = (kind, q, extra = {}) => {
  const sent = [];
  const body = kindBody(kind, q, { t, submit: (v) => sent.push(v), ...extra });
  return { body, sent };
};

test('all: markWrong marks ticked wrong options only, never missed ones; the next tap clears it', () => {
  const { body, sent } = build('all', qAll);
  const opts = [...body.el.querySelectorAll('.opt')];
  byText(opts, 'kWh').click();
  byText(opts, 'Watt').click();
  body.el.querySelector('.quiz-check').click();
  const g = grade(qAll, sent[0]);
  body.markWrong(g);
  const marked = wrongOf(body.el);
  assert.equal(marked.length, 1);
  assert.ok(marked[0].textContent.includes('Watt'));
  assert.ok(!byText(opts, 'Joule').classList.contains('fc-wrong-part'), 'a missed option is not marked');
  assert.ok(opts.every((o) => !o.disabled));
  byText(opts, 'Joule').click();
  assert.equal(wrongOf(body.el).length, 0);
  assert.ok(opts.every((o) => !o.disabled));
});

test('gap with a word bank: the slot is marked and clears on the next chip', () => {
  const { body, sent } = build('gap', qGapBank);
  const chips = [...body.el.querySelectorAll('.gap-chip')];
  byText(chips, 'ohm').click();
  body.el.querySelector('.quiz-check').click();
  body.markWrong(grade(qGapBank, sent[0]));
  const marked = wrongOf(body.el);
  assert.equal(marked.length, 1);
  assert.ok(marked[0].classList.contains('gap-slot'));
  byText(chips, 'watt').click();
  assert.equal(wrongOf(body.el).length, 0);
  assert.ok(chips.every((c) => !c.disabled));
});

test('gap typed: the input is marked and its text selected; typing clears the mark', () => {
  const { body, sent } = build('gap', qGapTyped);
  const input = body.el.querySelector('.gap-input');
  let selected = 0;
  input.select = () => { selected += 1; };
  input.value = 'ohm';
  input.dispatch('input');
  body.el.querySelector('.quiz-check').click();
  assert.equal(sent[0], 'ohm');
  body.markWrong(grade(qGapTyped, sent[0]));
  assert.deepEqual(wrongOf(body.el), [input]);
  assert.equal(selected, 1);
  assert.equal(input.disabled, false);
  input.value = 'wat';
  input.dispatch('input');
  assert.equal(wrongOf(body.el).length, 0);
});

test('gap typed: an input without select() does not throw', () => {
  const { body, sent } = build('gap', qGapTyped);
  const input = body.el.querySelector('.gap-input');
  input.select = undefined;
  input.value = 'ohm';
  input.dispatch('input');
  body.el.querySelector('.quiz-check').click();
  body.markWrong(grade(qGapTyped, sent[0]));
  assert.equal(wrongOf(body.el).length, 1);
});

test('order: the filled slots at wrongAt are marked; a tap on a slot clears the marks', () => {
  const { body, sent } = build('order', qOrder);
  for (const item of ['Transport', 'Centrale', 'Distributie', 'Stopcontact']) {
    byText([...body.el.querySelectorAll('.order-item')], item).click();
  }
  body.el.querySelector('.quiz-check').click();
  const g = grade(qOrder, sent[0]);
  assert.deepEqual(g.wrongAt, [0, 1]);
  body.markWrong(g);
  const marked = wrongOf(body.el);
  assert.equal(marked.length, 2);
  assert.ok(marked.every((m) => m.classList.contains('order-slot')));
  assert.ok(marked[0].textContent.includes('Transport'));
  assert.ok(marked[1].textContent.includes('Centrale'));
  assert.ok(![...body.el.querySelectorAll('.order-slot')].some((s) => s.disabled));
  body.el.querySelectorAll('.order-slot.filled')[3].click();
  assert.equal(wrongOf(body.el).length, 0);
});

test('match: the left items in wrongLeft are marked; the next tap clears them', () => {
  const { body, sent } = build('match', qMatch);
  const col = (i) => [...body.el.querySelectorAll('.match-col')[i].querySelectorAll('.match-item')];
  const pair = (l, r) => { byText(col(0), l).click(); byText(col(1), r).click(); };
  pair('Watt', 'Energie');
  pair('kWh', 'Vermogen');
  pair('Volt', 'Duw');
  body.el.querySelector('.quiz-check').click();
  const g = grade(qMatch, sent[0]);
  assert.deepEqual(g.wrongLeft.sort(), ['Watt', 'kWh'].sort());
  body.markWrong(g);
  const marked = wrongOf(body.el);
  assert.equal(marked.length, 2);
  assert.ok(marked.every((m) => m.textContent.includes('Watt') || m.textContent.includes('kWh')));
  assert.ok(!byText(col(0), 'Volt').classList.contains('fc-wrong-part'));
  assert.ok(col(0).every((b) => !b.disabled));
  byText(col(0), 'Watt').click();
  assert.equal(wrongOf(body.el).length, 0);
});

test('shuffle decides the order pool and the match right column', () => {
  const rev = (items) => [...items].reverse();
  const o = build('order', qOrder, { shuffle: rev }).body;
  assert.deepEqual([...o.el.querySelectorAll('.order-item')].map((b) => b.textContent), rev(qOrder.items));
  const m = build('match', qMatch, { shuffle: rev }).body;
  const rights = [...m.el.querySelectorAll('.match-col')[1].querySelectorAll('.match-item')].map((b) => b.textContent);
  assert.deepEqual(rights, rev(qMatch.pairs.map((p) => p[1])));
});

test('without the new options a body is as before', () => {
  const a = kindBody('all', qAll, { t, submit() {} });
  const b = kindBody('all', qAll, { t, submit() {} });
  assert.equal(typeof a.applyHint, 'function');
  assert.equal(a.el.textContent, b.el.textContent);
  assert.equal(a.el.querySelectorAll('button').length, b.el.querySelectorAll('button').length);
  assert.equal(wrongOf(a.el).length, 0);
  for (const [k, q] of [['order', qOrder], ['match', qMatch], ['gap', qGapBank]]) {
    assert.equal(typeof kindBody(k, q, { t, submit() {} }).markWrong, 'function');
  }
});
