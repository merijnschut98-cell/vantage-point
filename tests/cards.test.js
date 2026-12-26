import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startCard, tryCard, revealCard, cardXp, cardFirstTry, canReveal, againOrder } from '../src/core/cards.js';
import { shuffled } from '../src/core/questionkinds.js';

const mc = { id: 'eng.a.b#r0', q: 'Q', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' };
const all = { id: 'eng.a.b#r1', q: 'Q', kind: 'all', options: ['a', 'b', 'c'], answers: ['a', 'b'], why: 'w' };

test('right on the first try: 2 XP, first try', () => {
  const r = tryCard(startCard(mc), mc, 'a');
  assert.equal(r.ok, true); assert.equal(cardXp(r.card), 2); assert.equal(cardFirstTry(r.card), true); assert.equal(r.card.tries, 1);
});
test('wrong then right: 1 XP, not first try, tries 2', () => {
  let c = tryCard(startCard(mc), mc, 'b'); assert.equal(c.ok, false); assert.equal(cardXp(c.card), 0);
  c = tryCard(c.card, mc, 'a');
  assert.equal(cardXp(c.card), 1); assert.equal(cardFirstTry(c.card), false); assert.equal(c.card.tries, 2);
});
test('a done card takes no more tries', () => {
  const done = tryCard(startCard(mc), mc, 'a').card;
  const again = tryCard(done, mc, 'b');
  assert.equal(again.card, done); assert.equal(again.ok, false);
});
test('reveal: only for check kinds after two wrong checks; a revealed card is worth 0', () => {
  let c = startCard(all);
  assert.equal(canReveal(c, all), false);
  c = tryCard(c, all, ['a']).card; assert.equal(canReveal(c, all), false);
  c = tryCard(c, all, ['c']).card; assert.equal(canReveal(c, all), true);
  assert.equal(canReveal(tryCard(tryCard(startCard(mc), mc, 'b').card, mc, 'c').card, mc), false, 'a single choice always ends by itself');
  const r = revealCard(c);
  assert.equal(r.done, true); assert.equal(cardXp(r), 0); assert.equal(cardFirstTry(r), false);
  assert.equal(revealCard(r), r);
});
test('againOrder differs from the lesson order and is stable', () => {
  const items = ['a', 'b', 'c', 'd'];
  const lesson = shuffled(items, 'eng.a.b#r2');
  const o = againOrder(items, lesson, 'eng.a.b#r2');
  assert.notDeepEqual(o, lesson); assert.deepEqual([...o].sort(), items);
  assert.deepEqual(againOrder(items, lesson, 'eng.a.b#r2'), o);
  assert.deepEqual(againOrder(['only'], ['only'], 'x'), ['only']);
});
test('againOrder with realistic ids', () => {
  const items = ['eng.a.b#r0', 'eng.a.b#r1', 'eng.a.b#r2', 'eng.a.b#r3', 'eng.a.b#r4'];
  const lesson = shuffled(items, 'eng.a.b#r2');
  const o = againOrder(items, lesson, 'eng.a.b#r2');
  assert.notDeepEqual(o, lesson); assert.deepEqual([...o].sort(), items);
});
test('againOrder rotates the lesson order when every shuffle matches it', () => {
  const items = ['eng.a.b#r0', 'eng.a.b#r1', 'eng.a.b#r2', 'eng.a.b#r3', 'eng.a.b#r4'];
  const lesson = shuffled(items, 'again1|q1');
  for (const k of [1, 2, 3]) assert.deepEqual(shuffled(items, `again${k}|q1`), lesson, 'precondition: every k gives the lesson order');
  const o = againOrder(items, lesson, 'q1');
  assert.deepEqual(o, [...lesson.slice(1), lesson[0]]);
  assert.deepEqual(againOrder(items, lesson, 'q1'), o);
});
