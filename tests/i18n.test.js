import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS, translator } from '../src/i18n.js';

test('en and nl have the same keys', () => {
  assert.deepEqual(Object.keys(STRINGS.en).sort(), Object.keys(STRINGS.nl).sort());
  assert.deepEqual(Object.keys(STRINGS.en.coachErr).sort(), Object.keys(STRINGS.nl.coachErr).sort());
});

test('translator handles functions and missing keys', () => {
  const t = translator('nl');
  assert.equal(t('roundOf', 1, 3), 'Ronde 1 van 3');
  assert.equal(t('nope'), 'nope');
});

test('weekly summary says plainly when there were no rounds', () => {
  for (const lang of ['en', 'nl']) {
    const s = STRINGS[lang].weekRounds(0, 0);
    assert.ok(!/<1/.test(s), s);
    assert.ok(!/\b0\b/.test(s), s);
  }
  assert.match(STRINGS.en.weekRounds(3, 0), /<1 minute/);
});

test('flashcard copy exists in nl and en', () => {
  const nl = translator('nl'); const en = translator('en');
  assert.equal(nl('fcCount', 1, 2), 'Vraag 1 van 2');
  assert.equal(en('fcCount', 1, 2), 'Question 1 of 2');
  assert.equal(nl('fcRightTry', 2), 'Goed, in poging 2');
  assert.equal(nl('againHead', 1, 3), 'Herhaling · kaart 1 van 3');
  assert.equal(nl('trailAgainSub', 1), '1 kaart');
  assert.equal(nl('trailAgainSub', 3), '3 kaarten');
  assert.equal(en('xpChip', 2), '+2 XP');
  for (const k of ['fcWrong', 'fcWrongLive', 'fcWrongCheck', 'fcRight', 'fcWhy', 'fcComesBack', 'fcAnswer', 'fcTurn', 'fcYouWrote', 'fcModel', 'fcGuessLabel', 'fcGuessLine', 'fcGuessBtn', 'againIntro', 'againIntroPractice', 'againMore', 'againNone', 'trailAgain', 'trailAgainGo']) {
    assert.notEqual(nl(k), k); assert.notEqual(en(k), k);
  }
});
