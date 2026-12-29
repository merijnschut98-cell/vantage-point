// The guessing test (scripts/guess-sheet.mjs): sheets hold no key and no question, and the score counts what it says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeSheets, scoreSheet } from '../scripts/guess-sheet.mjs';

const entry = (n) => ({ id: `x.y.z#r${n}`, level: 4, q: { q: `Vraag ${n}?`, options: [`juist ${n}`, `b ${n}`, `c ${n}`, `d ${n}`], answer: `juist ${n}` } });

test('a sheet shows the four options only, and its key points at the right one', () => {
  const [s, second] = makeSheets(Array.from({ length: 5 }, (_, i) => entry(i)), { max: 3 });
  assert.equal(s.key.length, 3);
  assert.equal(second.key.length, 2);
  assert.ok(!s.text.includes('Vraag') && !s.text.includes('x.y.z'));
  for (const k of s.key) {
    const block = s.text.split(/^\d+\.\n/m)[k.i];
    assert.match(block.split('\n').find((l) => l.trim().startsWith(`${k.letter} `)), /juist/);
  }
});

test('questions without four options and one answer are left out', () => {
  const pair = { id: 'm', level: 1, q: { pairs: [] } };
  const all = { id: 'a', level: 1, q: { options: ['a', 'b', 'c', 'd'], answers: ['a', 'b'] } };
  assert.equal(makeSheets([pair, all]).length, 0);
});

test('the score counts right, sure, and sure and right; a missing line is not a wrong one', () => {
  const key = [{ i: 1, id: 'p', letter: 'a' }, { i: 2, id: 'q', letter: 'b' }, { i: 3, id: 'r', letter: 'c' }, { i: 4, id: 's', letter: 'd' }];
  assert.deepEqual(scoreSheet(key, '1 a s\n2 b l\n3 a s\n'), { n: 3, right: 2, sure: 2, sureRight: 1, missing: 1, givenAway: ['p'] });
});
