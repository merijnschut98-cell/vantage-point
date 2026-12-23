# Review: perf foundation F6 to F10

Range `863595b9c..723d56a7b` (branch perf-r1b), against the plan `2026-12-23-perf-wiring.md`. Reviewed in scratch clones; nothing changed in the worktree.

**Verdict: go on after small fixes.** The diff below holds both.

## Findings

1. **Medium, F8, live modules.** "De bedrijven, mensen en cijfers in de toets zijn verzonnen" is not true for the live banks. Real names and facts are the tested knowledge there: the Spotify model of 2012 (pm.scaled b31, b32), the DORA report of 2022 (pm.devops b16), TenneT and the ACM and the real grid voltages (eng.gridbasics b11, b13, b15, b22, b25). The line tells a learner to distrust them. The text comes from the plan (F8), so the builder followed it. Fix: say it of the situations. The plan text of F8 must follow.
2. **Medium, F10, blocks wave 7.** `modulesWith` in `tests/perf-retiring-real.test.js` swaps the entry in place. After wave 7 the index has no `pm.perform`, so nothing is put in and "it would count without the flag" fails. Simulated with the real index: waves 1 and 1 to 6 green, 1 to 7 red; green with the fix.

## Low, no diff

3. **F6, a part that asked nothing.** `ok: false` has the same effect as a wrong answer: if the lesson is passed in that state, replaying the part with the picture sets the part to `ok: true` but the lesson never gets `perfect` (counts for silver). A part that lost only one of its questions does get `ok: true`. Not reachable now: no part in the perf drafts asks only charts. A ruling is needed before one does.
4. **F6, reel.** The same part in the reel is a blank card with only Terug and Verder, gives 0 XP, and the XP cannot be earned later. The reel holds only `eng.gridbasics`, which has no charts. Solve before a module with charts enters `REEL_MODULES`.
5. **Older than these commits.** A `__proto__` key in the phone's own storage survives `load` as a plain own key of `lessons`. No prototype is changed; the cloud row path removes it.

## Diff

```diff
diff --git a/src/i18n.js b/src/i18n.js
index 295d3d794..4d3d09931 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -625,7 +625,7 @@ const STRINGS = {
     testIntroFinal: (n) => `The final test of the module: ${n} questions from every topic, half of them at Expert level.`,
     testRules: (pass) => `One pass: no hints and no going back. Passed at ${pass}%. Stop whenever you like; a test stopped before the last question is not scored.`,
     testRulesFinal: (pass, gold) => `One pass: no hints and no going back. Passed at ${pass}%. Gold needs ${gold}% or more, on top of silver. Stop whenever you like; a test stopped before the last question is not scored.`,
-    testMadeUp: 'The companies, people and numbers in the test are made up.',
+    testMadeUp: 'The situations in the test are made up, and so are the companies, people and numbers in them.',
     testBest: (pct, n) => `Your best: ${pct}% (${n} ${n === 1 ? 'attempt' : 'attempts'}).`,
     testLockedTopic: 'Opens when every level of this topic is passed (the flag).', testLockedLevel: (level) => `Opens once ${level} is passed in every topic of the module.`,
     testComing: 'The practice test for this module is coming.',
@@ -1312,7 +1312,7 @@ const STRINGS = {
     testIntroFinal: (n) => `De eindtoets van de module: ${n} vragen uit elk onderwerp, de helft op Expert-niveau.`,
     testRules: (pass) => `Eén ronde: geen hints en niet terug. Gehaald vanaf ${pass}%. Stoppen mag altijd; een toets die je voor de laatste vraag afbreekt, telt niet mee.`,
     testRulesFinal: (pass, gold) => `Eén ronde: geen hints en niet terug. Gehaald vanaf ${pass}%. Goud vraagt ${gold}% of meer, bovenop zilver. Stoppen mag altijd; een toets die je voor de laatste vraag afbreekt, telt niet mee.`,
-    testMadeUp: 'De bedrijven, mensen en cijfers in de toets zijn verzonnen.',
+    testMadeUp: 'De situaties in de toets zijn verzonnen, ook de bedrijven, mensen en cijfers daarin.',
     testBest: (pct, n) => `Je beste: ${pct}% (${n} ${n === 1 ? 'poging' : 'pogingen'}).`,
     testLockedTopic: 'Gaat open als alle niveaus van dit onderwerp gehaald zijn (de vlag).', testLockedLevel: (level) => `Gaat open als ${level} in elk onderwerp van de module gehaald is.`,
     testComing: 'De oefentoets voor deze module komt eraan.',
diff --git a/tests/perf-retiring-real.test.js b/tests/perf-retiring-real.test.js
index 0214317e4..664026d15 100644
--- a/tests/perf-retiring-real.test.js
+++ b/tests/perf-retiring-real.test.js
@@ -23,7 +23,8 @@ const NOW = new Date(2026, 11, 23, 9).getTime();
 const TODAY = '2026-12-23';
 const SETS = [[1], [1, 2], [1, 2, 3], [1, 2, 3, 4], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], [1, 2, 4, 5]];
 const real = MODULES.find((m) => m.id === 'pm.perform');
-const modulesWith = (entry) => MODULES.flatMap((m) => (m.id !== 'pm.perform' ? [m] : entry ? [entry] : []));
+// Not a swap in place: after wave 7 the index has no pm.perform left to swap, and these cases still need it.
+const modulesWith = (entry) => [...MODULES.filter((m) => m.id !== 'pm.perform'), ...(entry ? [entry] : [])];
 
 function mismatch(entry, shipped) {
   const want = pmPerformAt(shipped);
diff --git a/tests/practicetest-madeup.test.js b/tests/practicetest-madeup.test.js
index ae4fa0c44..b8e951567 100644
--- a/tests/practicetest-madeup.test.js
+++ b/tests/practicetest-madeup.test.js
@@ -12,8 +12,8 @@ const { renderTest } = await import('../src/ui/practicetest.js');
 
 const META = MODULES.find((m) => m.id === 'pm.plan');
 const LINES = {
-  nl: 'De bedrijven, mensen en cijfers in de toets zijn verzonnen.',
-  en: 'The companies, people and numbers in the test are made up.',
+  nl: 'De situaties in de toets zijn verzonnen, ook de bedrijven, mensen en cijfers daarin.',
+  en: 'The situations in the test are made up, and so are the companies, people and numbers in them.',
 };
 
 function open(lang, testId) {
```
