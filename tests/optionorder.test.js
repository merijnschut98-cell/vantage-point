// Practice tests show the options of a select-all item in a varied order (the banks list the right ones first).
// The order is fixed for one attempt, the same in nl and en, and options that belong in their order stay.
import test from 'node:test';
import assert from 'node:assert/strict';
import { keepsOrder, shownOrder, composeTest } from '../src/core/practicetest.js';
import { grade, toggleOption } from '../src/core/questionkinds.js';
import { MODULES, loadBank, hasBank, bankQuestionId } from '../src/content/courses/index.js';

const all = (options, answers = [options[0]]) => ({ id: 'm.x#b1', kind: 'all', q: 'q', why: 'w', options, answers });
const words = ['alpha', 'bravo', 'charlie', 'delta', 'echo'];

test('letters keep their order', () => {
  assert.equal(keepsOrder(all(['A', 'B', 'C', 'D'])), true);
  assert.equal(keepsOrder({ ...all(['A', 'B', 'C', 'D', 'Both']), chart: 'm.x.c' }), true);
  assert.equal(keepsOrder(all(['A plan', 'B plan', 'C plan'])), false);
});

test('a series of numbers, amounts, dates or durations keeps its order', () => {
  for (const s of [
    ['5', '10', '15'], ['20', '10', '5'], ['5%', '10%', '12,5%'], ['€ 500', '€ 1.000', '€ 2.500'], ['€500', '€1,000', '€2,500'],
    ['2 days', '1 week', '3 weeks', '2 months'], ['2 dagen', '1 week', '3 weken', '2 maanden'], ['about 10 kV', 'about 20 kV', 'about 110 kV'],
    ['3 March', '10 March', '1 April'], ['3 maart 2026', '10 mei 2026', '1 januari 2027'], ['0.5 mm', '1.5 mm', '2 mm'],
    ['D1: team', 'D2: pull', 'D4: cause', 'D7: limit'], ['Item 2: plate', 'Item 5: nut', 'Item 9: shaft'],
  ]) assert.equal(keepsOrder(all(s)), true, s.join(' | '));
});

test('anything else does not', () => {
  for (const s of [
    words,
    ['5', '20', '10'], ['5', '5', '10'],
    ['Feed 0.30, depth of cut 3 mm', 'Feed 0.12, depth of cut 0.4 mm'],
    ['A hub that asks for 1.8 MVA', 'A company that asks for 2.5 MVA'],
    ['Bolts of class 4.6', 'Bolts of class 8.8'],
    ['1 pump', 'no pump', '3 pumps'],
    ['D1: team', 'Item 2: nut'],
  ]) assert.equal(keepsOrder(all(s)), false, s.join(' | '));
});

test('shownOrder: the same seed gives the same order, another seed varies it, the input stays as it is', () => {
  const q = all(words, ['alpha', 'bravo']);
  const first = shownOrder(q, 'seed');
  assert.deepEqual(shownOrder(q, 'seed'), first);
  assert.deepEqual([...first.options].sort(), words);
  assert.deepEqual(q.options, words);
  assert.ok(new Set(Array.from({ length: 20 }, (_, i) => shownOrder(q, `s${i}`).options.join())).size > 10);
});

test('shownOrder goes by index, so nl and en agree; the answers read in the shown order and grade the same', () => {
  const en = shownOrder(all(['one', 'two', 'three', 'four'], ['one', 'three']), 'k');
  const nl = shownOrder(all(['een', 'twee', 'drie', 'vier'], ['een', 'drie']), 'k');
  const at = (q, list) => list.map((o) => q.indexOf(o));
  assert.deepEqual(at(['one', 'two', 'three', 'four'], en.options), at(['een', 'twee', 'drie', 'vier'], nl.options));
  assert.deepEqual(en.answers, en.options.filter((o) => ['one', 'three'].includes(o)));
  let picked = [];
  for (const o of en.answers.slice().reverse()) picked = toggleOption(en.options, picked, o);
  assert.deepEqual(picked, en.answers);
  assert.equal(grade(en, picked).ok, true);
});

test('single-answer items, other kinds and ordered options are left alone', () => {
  for (const q of [
    { id: 'x', q: 'q', options: words, answer: 'alpha' },
    { id: 'x', kind: 'best', q: 'q', options: words, answer: 'alpha' },
    { id: 'x', kind: 'order', q: 'q', items: words },
    all(['A', 'B', 'C', 'D'], ['B']),
  ]) assert.equal(shownOrder(q, 'seed'), q);
});

const spec = { id: 'm.x/topic/t', type: 'topic', topicId: 't', size: 6 };
const pool = Array.from({ length: 6 }, (_, i) => ({ ...all(words, ['alpha', 'bravo']), id: `m.x#b${i}`, topic: 't', level: 1 }));
const orders = (attempt) => new Map(composeTest(spec, pool, { attempt }).map((q) => [q.id, q.options.join()]));

test('composeTest: an attempt keeps its order when drawn again, the next attempt has another', () => {
  assert.deepEqual(orders(0), orders(0));
  assert.notDeepEqual(orders(0), orders(1));
  assert.ok(new Set(orders(0).values()).size > 1, 'items differ among themselves');
  assert.deepEqual(pool[0].options, words);
});

// ---- over the real banks ----

const live = MODULES.filter((m) => !m.coming && hasBank(m.id));
const banks = await Promise.all(live.map(async (m) => ({ m, nl: (await loadBank(m.id, 'nl')).items, en: (await loadBank(m.id, 'en')).items })));
const ATTEMPTS = 20;

// Per shown position: how many right options stand there, and how many an even spread would put there.
function spread(items, seedOf) {
  const got = [];
  const even = [];
  const seen = [];
  for (const q of items) {
    for (let a = 0; a < ATTEMPTS; a++) {
      const s = shownOrder(q, seedOf(q, a));
      s.options.forEach((o, i) => {
        seen[i] = (seen[i] || 0) + 1;
        even[i] = (even[i] || 0) + q.answers.length / q.options.length;
        got[i] = (got[i] || 0) + (q.answers.includes(o) ? 1 : 0);
      });
    }
  }
  return seen.map((n, i) => ({ n, share: got[i] / n, even: even[i] / n }));
}
const seed = (m) => (q, a) => `${m.id}/level/4|${a}|${bankQuestionId(q)}`;

test('every select-all bank item is shown alike in nl and en: same order rule, same right places', () => {
  for (const { m, nl, en } of banks) {
    for (const q of en.filter((x) => x.kind === 'all')) {
      const d = nl.find((x) => x.id === q.id);
      assert.equal(keepsOrder(d), keepsOrder(q), `${m.id} ${q.id}: kept in one language only`);
      const places = (x) => x.answers.map((a) => x.options.indexOf(a)).sort((a, b) => a - b);
      assert.deepEqual(places(d), places(q), `${m.id} ${q.id}: the right options stand elsewhere in nl`);
    }
  }
});

test('over all banks the right options are spread evenly over the positions as shown', () => {
  for (const lang of ['en', 'nl']) {
    const rows = banks.flatMap(({ m, [lang]: items }) => items.filter((q) => q.kind === 'all').map((q) => ({ q, m })));
    const of = new Map(rows.map(({ q, m }) => [q, seed(m)]));
    const res = spread(rows.map((r) => r.q), (q, a) => of.get(q)(q, a));
    for (const [i, r] of res.entries()) {
      if (r.n < 500) continue;
      assert.ok(Math.abs(r.share - r.even) <= 0.05, `${lang} position ${i + 1}: ${(100 * r.share).toFixed(1)}% right, an even spread gives ${(100 * r.even).toFixed(1)}%`);
    }
    assert.ok(Math.max(...res.slice(0, 4).map((r) => r.share)) - Math.min(...res.slice(0, 4).map((r) => r.share)) <= 0.08, `${lang}: positions 1 to 4 differ too much`);
  }
});

test('no bank brings the pattern back on its own', () => {
  for (const { m, en } of banks) {
    const items = en.filter((q) => q.kind === 'all');
    if (items.length < 5) continue;
    for (const [i, r] of spread(items, seed(m)).entries()) {
      if (r.n < 100) continue;
      assert.ok(r.share - r.even <= 0.2, `${m.id} position ${i + 1}: ${(100 * r.share).toFixed(0)}% right, an even spread gives ${(100 * r.even).toFixed(0)}%`);
    }
  }
});

test('no select-all explanation points at a place in the list, since the list is shuffled', () => {
  const pointer = /\b(first|second|third|fourth|fifth|sixth|last)\s+(option|answer|statement|choice)s?\b|\b(option|answer)\s+[1-6]\b|\b(eerste|tweede|derde|vierde|vijfde|zesde|laatste)\s+(optie|antwoord|uitspraak|stelling|keuze)(s|en)?\b|\b(optie|antwoord)\s+[1-6]\b/i;
  // "The first and the fourth pass": two places named together, whatever the noun.
  const pair = /\b(first|second|third|fourth|fifth|sixth) and (the )?(second|third|fourth|fifth|sixth|last)\b|\b(eerste|tweede|derde|vierde|vijfde|zesde) en (de |het )?(tweede|derde|vierde|vijfde|zesde|laatste)\b/i;
  assert.match('The first and the fourth pass lie inside both ranges.', pair);
  const bad = banks.flatMap(({ m, nl, en }) => [...nl, ...en].filter((q) => q.kind === 'all' && (pointer.test(q.why) || pair.test(q.why))).map((q) => `${m.id} ${q.id}: ${q.why}`));
  assert.deepEqual(bad, []);
});
