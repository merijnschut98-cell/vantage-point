import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();

// Pins the fake DOM to the real browser surface: querySelectorAll gives a NodeList and
// children an HTMLCollection, neither has array methods. This keeps `.find` on a NodeList
// failing in tests as it does in the browser.
const build = () => {
  const root = document.createElement('div');
  for (let i = 0; i < 3; i++) { const b = document.createElement('button'); b.className = 'b'; root.append(b); }
  return root;
};

test('querySelectorAll returns a NodeList-like: no array methods, iterable, forEach and item', () => {
  const list = build().querySelectorAll('.b');
  for (const m of ['find', 'findIndex', 'filter', 'map', 'some', 'every', 'at', 'includes', 'reduce', 'indexOf', 'slice']) {
    assert.equal(list[m], undefined, `NodeList has no ${m}`);
  }
  assert.equal(Array.isArray(list), false);
  assert.equal(list.length, 3);
  assert.equal(list.item(1), list[1]);
  assert.equal(list.item(5), null);
  assert.equal([...list].length, 3);
  let n = 0;
  list.forEach((el, i) => { assert.equal(el, list[i]); n++; });
  assert.equal(n, 3);
  assert.equal([...list.entries()].length, 3);
  assert.equal([...list.keys()].join(), '0,1,2');
  assert.equal([...list.values()].length, 3);
});

test('children is an HTMLCollection-like: no array methods and no forEach, but item and iteration', () => {
  const kids = build().children;
  for (const m of ['find', 'map', 'filter', 'forEach', 'at', 'indexOf']) assert.equal(kids[m], undefined, `HTMLCollection has no ${m}`);
  assert.equal(kids.length, 3);
  assert.equal(kids.item(0), kids[0]);
  assert.equal([...kids].length, 3);
});
