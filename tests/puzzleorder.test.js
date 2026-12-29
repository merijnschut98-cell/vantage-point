// shuffled() has a weak hash: short items of one length get the same order for every seed. This measures the order
// and match questions as the app shows them, so new content with short items is noticed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kindOf, shuffled } from '../src/core/questionkinds.js';
import { MODULES, loadModule, loadBank, hasBank, bankQuestionId } from '../src/content/courses/index.js';

test('the first item of a puzzle, or the first partner of a match, is shown in every place', async () => {
  const at = {};
  let total = 0;
  const add = (q) => {
    const items = kindOf(q) === 'order' ? q.items : kindOf(q) === 'match' ? q.pairs.map((p) => p[1]) : null;
    if (!items || items.length !== 4) return;
    const out = shuffled(items, q.id);
    assert.notDeepEqual(out, items, q.id);
    const place = out.indexOf(items[0]);
    at[place] = (at[place] || 0) + 1;
    total += 1;
  };
  for (const m of MODULES.filter((x) => x.lessons.length)) {
    const mod = await loadModule(m.subject, m.id, 'nl');
    for (const l of mod.lessons) {
      (l.recall || []).forEach((q, i) => add({ ...q, id: `${l.id}#r${i}` }));
      (l.practice || []).forEach((q, i) => add({ ...q, id: `${l.id}#c${i}` }));
    }
    if (hasBank(m.id)) for (const it of (await loadBank(m.id, 'nl')).items) add({ ...it, id: bankQuestionId(it) });
  }
  assert.ok(total > 400, `${total} puzzles`);
  for (let place = 0; place < 4; place++) assert.ok(at[place] > 0.18 * total && at[place] < 0.32 * total, `${JSON.stringify(at)} of ${total}`);
});
