import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pickReview, sigOf, sigMax, mergeFolded, higherTitle, validPlan, cleanPlans, mergePlans, mergeLesson, higher } from '../src/core/joins.js';
import * as storage from '../src/core/storage.js';

const src = fs.readFileSync(new URL('../src/core/joins.js', import.meta.url), 'utf8');

test('test 6 oracle: pickReview is commutative and associative', () => {
  const dues = [undefined, '2027-01-01', '2027-01-02']; const all = [];
  for (const due of dues) for (const box of [1, 3]) for (const lastSure of [undefined, false, true]) for (const lesson of ['a', 'b'])
    all.push({ box, lesson, subject: 'pm', ...(due ? { due } : {}), ...(lastSure === undefined ? {} : { lastSure }) });
  for (const x of all) for (const y of all) {
    assert.deepEqual(pickReview(x, y), pickReview(y, x));
    for (const z of all.slice(0, 6)) assert.deepEqual(pickReview(pickReview(x, y), z), pickReview(x, pickReview(y, z)));
  }
});

test('pickReview order and edge cases', () => {
  assert.equal(pickReview({ box: 6, due: '2027-01-01' }, { box: 1, due: '2027-01-02' }).box, 1);
  assert.equal(pickReview({ box: 2, due: '2027-01-01' }, { box: 3, due: '2027-01-01' }).box, 3);
  assert.equal(pickReview({ box: 2, due: '2027-01-01', lastSure: false }, { box: 2, due: '2027-01-01', lastSure: true }).lastSure, true);
  assert.equal(pickReview({ box: 6 }, { box: 1, due: '2027-01-01' }).box, 1);
  assert.deepEqual(pickReview(null, { box: 1 }), { box: 1 });
  assert.deepEqual(pickReview({ box: 1 }, 'x'), { box: 1 });
  const x = { box: 2, due: '2027-01-01' };
  assert.equal(pickReview(x, { ...x }), x);
});

test('sigOf, sigMax, mergeFolded', () => {
  assert.equal(sigOf({ box: 3, due: '2027-01-20', lastSure: true }), '2027-01-20|3');
  assert.equal(sigOf({ box: 2 }), '|2');
  assert.equal(sigOf({ box: 2, due: '' }), '|2');
  for (const bad of [null, { box: 7, due: '2027-01-20' }, { box: 2, due: 5 }, { box: 'x' }, { box: 2.5 }, { box: 0 }]) assert.equal(sigOf(bad), null);
  assert.equal(sigMax('2027-01-20|3', '2027-01-21|1'), '2027-01-21|1');
  assert.equal(sigMax('|6', '2027-01-01|1'), '2027-01-01|1');
  assert.equal(sigMax('2027-01-20|3', '2027-01-20|4'), '2027-01-20|4');
  assert.equal(sigMax(undefined, '|2'), '|2');
  assert.equal(sigMax('|2', undefined), '|2');
  assert.deepEqual(mergeFolded({ a: '|2', b: '2027-01-01|1' }, { a: '2027-01-01|1', c: '|3' }), { a: '2027-01-01|1', b: '2027-01-01|1', c: '|3' });
});

test('hostile keys never grow a prototype', () => {
  const evil = JSON.parse('{"__proto__": "|2", "constructor": "|1"}');
  const out = mergeFolded(evil, JSON.parse('{"__proto__": "2027-01-01|1"}'));
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
  assert.equal({}.polluted, undefined);
  assert.equal(Object.keys(out).length, 2);
  assert.equal(Object.getOwnPropertyDescriptor(out, '__proto__').value, '2027-01-01|1');
  assert.deepEqual(mergeFolded(null, undefined), {});
});

test('higherTitle', () => {
  assert.equal(higherTitle(undefined, undefined), undefined);
  assert.deepEqual(higherTitle({ rank: 2, ts: 9 }, { rank: 2, ts: 4 }), { rank: 2, ts: 4 });
  assert.deepEqual(higherTitle({ rank: 3, ts: 9 }, { rank: 2, ts: 4 }), { rank: 3, ts: 9 });
  assert.deepEqual(higherTitle(undefined, { rank: 1, ts: 1 }), { rank: 1, ts: 1 });
  assert.deepEqual(higherTitle({ rank: 1, ts: 1 }, undefined), { rank: 1, ts: 1 });
});

test('moved functions are exported and storage re-exports the plan cleaners', () => {
  for (const f of [validPlan, cleanPlans, mergePlans, mergeLesson, higher]) assert.equal(typeof f, 'function');
  assert.equal(storage.validPlan, validPlan);
  assert.equal(storage.cleanPlans, cleanPlans);
  assert.deepEqual(cleanPlans('x'), []);
});

test('joins.js is a leaf: its only import is ./micro.js', () => {
  assert.deepEqual([...src.matchAll(/^import .* from '(.+)';$/gm)].map((m) => m[1]), ['./micro.js']);
});
