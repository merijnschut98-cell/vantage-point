import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bankQuestionsOf, render, score } from '../scripts/cold-questions.mjs';

const meta = { id: 'pm.x', subject: 'pm' };
const bank = { items: [{ id: 'b1', level: 2, q: 'Wat doe je?', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'geheim' }] };

test('a bank makes a cold sheet with ids, levels and no answer or feedback', () => {
  const items = bankQuestionsOf(meta, bank);
  assert.deepEqual(items.map((x) => [x.id, x.level, x.slot]), [['pm.x#b1', 2, 'bank']]);
  const sheet = render(items, 'a');
  assert.match(sheet, /^1\. Wat doe je\?/);
  assert.doesNotMatch(sheet, /geheim/);
  assert.deepEqual(score(items, { 1: 'S' }).repair, ['S pm.x#b1']);
});
