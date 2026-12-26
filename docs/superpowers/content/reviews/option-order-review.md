# Review: varied order of select-all options (71f47c39, branch option-order)

**Verdict: merge.** No fault that a learner would meet. Two gaps in the tests (low); the diffs below close them and can go in with the merge.

## Findings

1. **Low, test gap.** The test "no select-all explanation points at a place" does not catch the wording this commit repaired. With the old text of eng.machining b5 back ("The first and the fourth pass", "De eerste en de vierde snede") all tests stay green. Diff 1.
2. **Low, test gap.** Nothing checks that "Klopt niet" stores the question in the order of the set. With `item: q` in place of the lookup all tests stay green; the same question flagged in two sets would then be listed twice, because `flagKey` includes the options in order. The code itself is right. Diff 2.
3. **Note.** The commit message says three explanations were reworded; the diff has two (pm.plan b22, eng.machining b5), each in nl and en. I found no third that needs it.

## The questions

1. **Paths: right.** The order is made once, before the quiz starts, and the quiz holds that copy: the question, the grading, "your answer" and the right answers in the look back use the same options. Theme and size do not redraw the quiz; a test has no way back to an earlier question. Grading goes by text. Results, sessions, export and backup hold question ids and scores, no options or positions. Bank and AI items do not enter the review box. The saved AI set and "Klopt niet" keep the original order. The validator, which cached AI items also pass, refuses duplicate options; there are none in the live banks or drafts.
2. **Charts and series: right.** 299 select-all items (live and drafts): two keep their order, eng.drawings b5 (item numbers) and eng.improve b27 (D1 to D7), and both should. Two drafts have a chart, perf.data b36 and perf.variation b30; neither uses letters or a rising series, so shuffling is fine. nl and en decide the same for all 299 and have the right options at the same places. pm.scaled b18 lists Kanban steps in flow order and is now shuffled; each option explains itself, so it can still be answered.
3. **Explanations: no wording left that depends on the order.** eng.lines b40 is fine: "the last two" points at the list in its own sentence (an automatic classification, a short fixed list), not at the options.
4. **Seed: right.** Test id, attempt number and question id, calculated and not stored. The same attempt gives the same set and order, also in the other language; the next attempt differs. It is predictable from the code, but so are the answers in the banks. `ts`: `readSets` drops a set whose `ts` is missing or not a number; odd numbers (-3, 1e999) give a stable order and no error.
5. **Tests: meaningful, not flaky.** Everything is seeded; no clock or random. Breaking it on a scratch copy:

| Taken out | Tests that fail |
|---|---|
| the shuffle in `shownOrder` | 5 |
| the call in `composeTest` | 1 |
| the attempt number in the seed | 1 |
| the call for the AI extra test | 1 |
| the order of `answers` | 1 |
| `keepsOrder` | 3 |
| the original item for "Klopt niet" | 0 (finding 2) |
| the new text of eng.machining b5 | 0 (finding 1) |

The draft banks also pass the limit of the spread test (at most 6 points above an even spread, where the limit is 20).

## Checked

`npm test` in the worktree: 2469 pass, 0 fail, 2 skipped. `e2e/chart.mjs`: all ok; it does not open a select-all item. `validate.js`: passed. Both diffs tried on a scratch copy: green, and each fails when its fault is put back.

## Not checked

- The shuffled items in a real browser; the other browser suites; `scripts/shellcheck.sh`.
- English explanations: all 299 read. Dutch ones: only those that a broad search for position words found.
- The `CACHE` bump: not in the commit, due at the push.

## Diff 1: tests/optionorder.test.js

```diff
--- a/tests/optionorder.test.js
+++ b/tests/optionorder.test.js
@@ -139,6 +139,9 @@
 
 test('no select-all explanation points at a place in the list, since the list is shuffled', () => {
   const pointer = /\b(first|second|third|fourth|fifth|sixth|last)\s+(option|answer|statement|choice)s?\b|\b(option|answer)\s+[1-6]\b|\b(eerste|tweede|derde|vierde|vijfde|zesde|laatste)\s+(optie|antwoord|uitspraak|stelling|keuze)(s|en)?\b|\b(optie|antwoord)\s+[1-6]\b/i;
-  const bad = banks.flatMap(({ m, nl, en }) => [...nl, ...en].filter((q) => q.kind === 'all' && pointer.test(q.why)).map((q) => `${m.id} ${q.id}: ${q.why}`));
+  // "The first and the fourth pass": two places named together, whatever the noun.
+  const pair = /\b(first|second|third|fourth|fifth|sixth) and (the )?(second|third|fourth|fifth|sixth|last)\b|\b(eerste|tweede|derde|vierde|vijfde|zesde) en (de |het )?(tweede|derde|vierde|vijfde|zesde|laatste)\b/i;
+  assert.match('The first and the fourth pass lie inside both ranges.', pair);
+  const bad = banks.flatMap(({ m, nl, en }) => [...nl, ...en].filter((q) => q.kind === 'all' && (pointer.test(q.why) || pair.test(q.why))).map((q) => `${m.id} ${q.id}: ${q.why}`));
   assert.deepEqual(bad, []);
 });
```

## Diff 2: tests/practicetest.test.js

```diff
--- a/tests/practicetest.test.js
+++ b/tests/practicetest.test.js
@@ -902,12 +902,17 @@
       const root = document.createElement('div');
       renderTest(app, { subject: 'pm', moduleId: 'pm.plan', testId: `pm.plan/topic/${topicId}`, from: 'module' }, root);
       root.querySelector('.test-extra-sets button').click(); await tick(); await tick();
-      return [...root.querySelectorAll('.opt-tick')].map((b) => b.textContent);
+      const shown = [...root.querySelectorAll('.opt-tick')].map((b) => b.textContent);
+      root.querySelector('.quiz-flag').click();
+      return shown;
     };
     const want = shownOrder(item, `${ts}|${item.id}`).options;
     assert.notDeepEqual(want, item.options);
     assert.deepEqual(await shownNow(), want);
     assert.deepEqual(await shownNow(), want);
+    // "Klopt niet" keeps the question as the set has it, so the same question is one entry.
+    const { readFlags } = await import('../src/core/testgen.js');
+    assert.deepEqual(readFlags(globalThis.localStorage).map((f) => f.item.options), [item.options]);
   } finally {
     globalThis.localStorage = had;
   }
```
