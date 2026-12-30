# Review: wave W2 (perf.goals live, four lessons out of pm.perform)

Range `ec07a49a3..8c65cc37a` on top of W1 (`fd50b5601`). Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 3.3, 6.1, 6.2 W2, 7.

**Verdict: approve.** No progress is lost or changed in any order tested. Nothing blocks the push. L1 to L3 and the pairs (L4) are best applied before W3 starts; the diff and the pairs go in together.

## Findings

No high or medium findings.

### Low

- **L1. The real-wave test needs a rewrite in every later wave.** Reproduction: on a copy of the tip, add blocks for waves 3 to 7 and open their modules in `MODULES`. With wave 3 alone 4 tests fail, with all of them 12. Causes: the fixed module list; "at least 3 lessons with a box", while the fixture has 1 in waves 3 and 4, 2 in 5 and 6, 0 in 7; `OLD_WORK`, `BACK_WORK` and `OWN` keyed by wave number; `pm.perform.coach` has no record at all in the fixture. Worse, after wave 7 `releaseBefore(n)` and `W0` map over `MODULES`, which then has no `pm.perform`: the "old phone" silently loses the module the test is about. The diff reads all of this from the alias table, the plan fixture and the frozen entry; it passes on the tip and, unedited, with simulated waves 3, 4, 5, 6 and 7.
- **L2. One claim in that test cannot see what it claims.** Tip line 224: `newMedals(s, 'perf').some(([id]) => id === b.module)`. `newMedals` returns objects `{ moduleId, tier }`, not pairs. It passes only because the list is empty; with any new medal it throws "object is not iterable" instead of naming the module. Fixed in the diff.
- **L3. The filter for the row without a due day hides more than that row.** Reproduction: delete `due` from `nl|pm.perform.hoshin#r0` in `perf-before.json`: the tip test stays green. The filter is right for the one row (`nl|pm.perform.smart#r2`; the old version never asks it either, and an earlier test checks that it is carried). The diff names that row and asserts it is the only one.
- **L4. Text, perf.goals.** (a) Two bare pointers to closed modules between brackets, nl and en: deming "(de module Spreiding en besluiten)" and wiglast "(1979, module Gedrag en prikkels)". The test for closed modules does not see brackets; the diff extends it. (b) Dutch lessons call a topic "het onderwerp cascade" in five places, but its title on screen is "Doelen door de organisatie". (c) "Waar zo'n actiegrens volgens de data staat, hoort bij de module ..." is an awkward sentence, in English too. Pairs below.
- **L5. `restoreKpiLink` can drift silently in the narration and the text.** Reproduction, real builds in a scratch copy: narration without "KPI-boom" builds with exit 0 and writes `null` into the page's `say`; caption with the word twice also exits 0 and drops the rest of the sentence (", en een" is gone). A caption without the word is stopped. `tests/filmcontent.test.js` catches both bad pages once built (4 and 2 failures), so it would not ship unnoticed, but nothing tests the builder itself. The diff adds three asserts; an unchanged build stays byte-identical. The narration assert fires after the page was written, so after an error restore the page from git.

### Notes (no action needed)

- **N1. The next suggested lesson changes for someone halfway perf.kpis.** After three perf.kpis lessons W1 suggests `perf.kpis.chain`, W2 suggests `perf.goals.smart`, because perf.goals comes first in the module order. No progress is touched and the learner can still open perf.kpis. It follows from the module order in the plan.
- **N2.** A rebuild of the field film today would also change the drawn map (the Projects map changed after the last render), as the commit says. The film data is equal.
- **N3.** The builder's default skill path does not exist on this machine now; `ANATOMY_SKILL` had to be set.
- **N4.** The field film still describes pm.perform as numbers, goals and the conversation (known, Q3 in the plan); the monthly lesson still names the KPI card (known from W1).
- **N5.** perf.goals.smart keeps goal (what and why) and target (level) apart, while the KPI card in perf.kpis uses "doel" for the level. Both are explained where they are used.

## The six points

1. **Block and 16 slots.** Right. The block equals plan 6.2 and the shipped pin, no seeds. All 16 slots compared by script and read, nl and en: 13 are identical per language; `smart#r0`, `targets#r1` and `hoshin#r1` only gained a hint. Same question, options and answer.
2. **Two shipped waves together.** Right. 2100 simulated histories (three devices plus a fresh one, v780, R1, W1, W2, W2 withdrawn, W2 again), no loss, all devices end equal. Revert of the merge gives a tree identical to W1; with `withdrawn: true` the related tests (266) and the validator pass; shipping again gives a tree identical to the tip.
3. **Changed sentences.** Every quoted title exists exactly and points to the right lesson, nl and en. No sentence sends a learner to a lesson that left pm.perform. Remaining: L4.
4. **Rewritten test and changed counts.** No assertion of the W1 version was lost; W1 is still tested against R1 and the client before release 0. Two weak spots: L2 (it was already empty of meaning) and L3. The pattern does not hold for W3 to W7 without rewriting: L1. The counts (coming 6 to 5, pm 316 to 312, perf 32 to 52, pm.perform 12 to 8) are right. The changed map hash is only text: the drawn map differs in `0/76` to `0/72` and 12 to 8 levels, both languages.
5. **`restoreKpiLink`.** Yes, in the narration and with a repeated word: L5. The caption itself is guarded.
6. **The perf.goals lessons in Dutch.** All 20 read. Facts, dates, sources and sums right, from memory, with one web lookup (Businessplan op 1 A4, 2012). No contradiction with perf.kpis or perf.data; see N5.

## Checks

| Check | Result |
|---|---|
| `npm test`, once, on the tip plus an earlier version of this fix | 2599 tests, 2596 pass, 2 skipped, 1 fail: the bank lint ratchet, caused by my first wording of L4 (c), not by the wave. That file passes on the untouched tip |
| Final fix (diff and pairs, regenerated) | 579 tests pass (question lint, perf, films, bank, openers, shell list and others), validator and shellcheck pass |
| Diff alone on the tip | applies; 152 of 153 perf tests; the one failure is the extended closed-module test, which needs the pairs |
| New real-wave test with simulated waves 3, 4, 5, 6, 7 | 11, 13, 15, 17, 19 of the same number pass |
| Control: swap two lessons in the W2 block | the new test fails, as it should |
| `E2E_SET=app node e2e/smoke.mjs`, tip, once | 112 steps, all good |
| `node e2e/look.mjs`, tip, once | 51 ok, 0 fail |
| Simulation, 300 histories each in 7 modes | 2096 of 2100; the other 4 came from the simulation using the restored state without the app's reload. With the reload that mode gives 300 of 300 |

## Not checked

- A real phone, the live site, the real Supabase project.
- The whole `npm test` on the bare tip or with the final wording (one run was allowed).
- `origin/security-hold`: no trial merge with W2.
- The English perf.goals lessons as a whole: only the slots, the changed sentences and the findings.
- Two source claims: the FranklinCovey quote "successfully every time" and the claim about Doerr introducing OKRs in a course.
- The simulated waves 3 to 7 use stand-in lessons, so they test the test's shape, not the content of those waves.

## Fix: tested diff (on the tip, together with the pairs)

```diff
diff --git a/films/pm.field.people/build.mjs b/films/pm.field.people/build.mjs
index 9e0b29fc7..a572a3e5b 100644
--- a/films/pm.field.people/build.mjs
+++ b/films/pm.field.people/build.mjs
@@ -413,17 +413,20 @@ function restoreKpiLink(resolved) {
   const beat = resolved.scenes[5].beats[1];
   const link = (lang, word) => {
     const [first, ...rest] = beat.seg[lang];
-    const [head, tail] = first.split(word);
+    const [head, tail, more] = first.split(word);
     assert(tail !== undefined, `the caption of s6 no longer says ${word}`);
+    assert(more === undefined, `the caption of s6 says ${word} more than once`);
     beat.seg[lang] = [head, { t: word, c: 't1', k: 'pm.perform.tree#0', ...(lang === 'nl' ? { en: 'KPI tree' } : {}) }, tail, ...rest];
     // the narration keeps the word as a piece of its own, as the published page has it
     if (!beat.say) return; // the stills are set before the narration is added
     const [said, ...after] = beat.say[lang];
-    const [a, b] = said.split(word);
+    const [a, b, again] = said.split(word);
+    assert(b !== undefined && again === undefined, `the narration of s6 no longer says ${word} exactly once`);
     beat.say[lang] = [a, word, b, ...after];
   };
   link('nl', 'KPI-boom');
   link('en', 'KPI tree');
+  assert(beat.text.nl.includes('KPI-boom') && beat.cues.includes('t1'), 'the text or the first cue of s6 is no longer the KPI-boom');
   beat.text.nl = beat.text.nl.replace('KPI-boom', 'KPI-boom (KPI tree)');
 }
 // Each beat's still (reduced motion) sits late in its own share of the scene.
diff --git a/tests/perf-coming-count.test.js b/tests/perf-coming-count.test.js
index ad601b8ed..ab93b6840 100644
--- a/tests/perf-coming-count.test.js
+++ b/tests/perf-coming-count.test.js
@@ -17,8 +17,8 @@ const TODAY = '2026-12-23';
 // perf.data live, with 16 lessons in four topics of four levels.
 const TOPICS = ['collect', 'trust', 'source', 'shape'].map((id) => ({ id, title: { en: id, nl: id }, levels: [1, 2, 3, 4].map((n) => `perf.data.${id}.${n}`) }));
 const LESSONS = TOPICS.flatMap((t) => t.levels);
-// Performance as it was at R1, with perf.kpis and perf.goals still to come: the cases that need exactly one open module.
-const R1 = MODULES.map((m) => (m.id === 'perf.kpis' || m.id === 'perf.goals' ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
+// Performance as it was at R1, with every module but perf.data still to come: the cases that need exactly one open module.
+const R1 = MODULES.map((m) => (m.subject === 'perf' && m.id !== 'perf.data' && !m.coming ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
 const dataLive = R1.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: TOPICS, lessons: LESSONS, questions: {} } : m));
 const passed = (subject, ids) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])), sessions: [] } } });
 const owned = (state, subject, modules) => courseSummary(state, subject, 'nl', TODAY, modules).tracks.map((x) => `${x.track} ${x.owned}/${x.total}`);
diff --git a/tests/perf-coming-ui.test.js b/tests/perf-coming-ui.test.js
index 3d9a2899c..91290343f 100644
--- a/tests/perf-coming-ui.test.js
+++ b/tests/perf-coming-ui.test.js
@@ -22,8 +22,8 @@ const COMING = PERF.filter(isComing); // five; perf.data is open since D2, perf.
 const TODAY = '2026-12-23';
 // perf.data as it will be once wired: live, with two lessons.
 const LIVE = ['perf.data.collect.basis', 'perf.data.trust.basis'];
-// Performance as it was at R1, with perf.kpis and perf.goals still to come: the cases that need exactly one open module.
-const R1 = MODULES.map((m) => (m.id === 'perf.kpis' || m.id === 'perf.goals' ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
+// Performance as it was at R1, with every module but perf.data still to come: the cases that need exactly one open module.
+const R1 = MODULES.map((m) => (m.subject === 'perf' && m.id !== 'perf.data' && !m.coming ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
 const oneLive = R1.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: undefined, lessons: LIVE, questions: {} } : m));
 const progressFor = (modules = MODULES, lang = 'nl') => mapProgress(defaultState(), 'perf', perf, translator(lang), modules);
 const groups = (svg) => [...svg.matchAll(/<g class="map-place[^"]*"[^>]*>/g)].map((m) => m[0]);
diff --git a/tests/perf-content.test.js b/tests/perf-content.test.js
index cc8b57341..a1a1497ed 100644
--- a/tests/perf-content.test.js
+++ b/tests/perf-content.test.js
@@ -130,10 +130,10 @@ test('a waiting lesson that names a moved lesson by its title says it is in Perf
 
 test('no live perf lesson says an answer is in a module that is not open', async () => {
   const live = MODULES.filter((m) => m.subject === 'perf' && !m.coming), coming = MODULES.filter((m) => m.subject === 'perf' && m.coming);
-  // "belongs to" a module is fine; saying it is there, or that the module shows or covers it, sends the learner looking
+  // "belongs to" a module is fine; saying it is there, that the module shows or covers it, or only its name between brackets, sends the learner looking
   const looks = {
-    nl: (t) => [`(staat|staan|kijk|meer|behandeld) in (de module )?${t}`, `[Mm]odule ${t} (laat|behandelt|gaat|geeft|leert|toont)`],
-    en: (t) => [`(is in|are in|check|[Ss]ee|covered in|[Mm]ore in) (the module )?${t}`, `[Mm]odule ${t} (shows|covers|gives|teaches)`],
+    nl: (t) => [`(staat|staan|kijk|meer|behandeld) in (de module )?${t}`, `[Mm]odule ${t} (laat|behandelt|gaat|geeft|leert|toont)`, `[(,] ?(de )?module ${t}\\)`],
+    en: (t) => [`(is in|are in|check|[Ss]ee|covered in|[Mm]ore in) (the module )?${t}`, `[Mm]odule ${t} (shows|covers|gives|teaches)`, `[(,] ?(the )?module ${t}\\)`],
   };
   for (const lang of ['nl', 'en']) {
     for (const m of live) for (const l of (await loadModule('perf', m.id, lang)).lessons) {
diff --git a/tests/perf-real-wave.test.js b/tests/perf-real-wave.test.js
index 862059aaf..ff32d1811 100644
--- a/tests/perf-real-wave.test.js
+++ b/tests/perf-real-wave.test.js
@@ -1,7 +1,9 @@
-// Perf wiring, W1 and W2 (plan 6.1 step 7): section 9 of the id migration design with the real alias table and the
+// Perf wiring, W1 and later (plan 6.1 step 7): section 9 of the id migration design with the real alias table and the
 // real module list, on the rows of the shipped waves in perf-before.json. The cases of a wave run for every shipped
 // wave, against a phone on the release before it. The synthetic tests keep the cases the real
-// table does not have (a fix block, a withdrawn block, a carry to another slot).
+// table does not have (a fix block, a withdrawn block, a carry to another slot). A new wave needs no edit here:
+// everything per wave is read from the alias table, the plan and the frozen pm.perform entry.
+import fs from 'node:fs';
 import { test } from 'node:test';
 import assert from 'node:assert/strict';
 import { load, save, parseBackup } from '../src/core/storage.js';
@@ -22,20 +24,25 @@ const copy = (o) => JSON.parse(JSON.stringify(o));
 const F = (s) => foldAliases(s, ALIAS_WAVES);
 const moved = lessonAlias();
 const WAVES = ALIAS_WAVES.filter((b) => typeof b.wave === 'number');
-const block = WAVES[0];
+const PLAN = JSON.parse(fs.readFileSync(new URL('./fixtures/perf-alias-plan.json', import.meta.url), 'utf8')).rows;
+// The old slots of a wave whose box is carried, in lesson order.
+const carriedSlots = (b) => Object.keys(b.lessons).flatMap((o) => Array.from({ length: ENTRY.questions[o] }, (_, i) => `${o}#r${i}`)).filter((id) => slotTargets(ALIAS_WAVES, id)[0].carry);
 const OLD_KEY = /^(nl|en)\|(.+#r\d+)$/;
 const isMoved = (key) => { const m = OLD_KEY.exec(key); return !!m && Object.hasOwn(moved, m[2].split('#')[0]); };
 const loadNow = (s) => { const b = mem(); save(b, s); return load(b); };
 
 // The release before wave n: pm.perform as it was then, the modules of wave n and later still to come, and the
 // table without their blocks. Before wave 1 that is R1 (live as v780). W0 is the client from before release 0.
+// pm.perform is put in, not looked up: after wave 7 it is no longer in MODULES, and an old phone still has it.
+const REST = MODULES.filter((m) => m.id !== 'pm.perform');
 const releaseBefore = (n) => {
   const later = WAVES.filter((b) => b.wave >= n).map((b) => b.module);
   const perform = pmPerformAt(new Set(WAVES.filter((b) => b.wave < n).map((b) => b.wave)));
-  return MODULES.map((m) => (m.id === 'pm.perform' ? perform : later.includes(m.id) ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m));
+  assert.ok(perform, `pm.perform is there before wave ${n}`);
+  return [perform, ...REST.map((m) => (later.includes(m.id) ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m))];
 };
 const tableBefore = (n) => ALIAS_WAVES.filter((b) => b.wave < n);
-const W0 = MODULES.filter((m) => m.subject !== 'perf').map((m) => (m.id === 'pm.perform' ? ENTRY : m));
+const W0 = [ENTRY, ...REST.filter((m) => m.subject !== 'perf')];
 const releaseClient = (n) => ({
   load: (s) => { const b = mem(); save(b, s); return load(b, releaseBefore(n), tableBefore(n)); },
   merge: (l, r) => mergeStates(l, r, tableBefore(n)), row: syncable,
@@ -54,12 +61,12 @@ const sync = (dev, world) => {
 const device = (kind, state = BEFORE.state) => ({ kind, state: CLIENTS[kind].load(copy(state)) });
 
 test('the shipped waves: the fixture has a record for every moved lesson, and boxes for each wave', () => {
-  assert.deepEqual(WAVES.map((b) => b.module), ['perf.kpis', 'perf.goals']);
+  const old = BEFORE.state.courses.pm.lessons, boxed = (o) => Object.keys(BEFORE.state.courseReviews).some((k) => k.includes(`|${o}#`));
   for (const b of WAVES) {
-    for (const o of Object.keys(b.lessons)) assert.ok(BEFORE.state.courses.pm.lessons[o], `${o}: no lesson record`);
-    assert.ok(Object.keys(b.lessons).filter((o) => Object.keys(BEFORE.state.courseReviews).some((k) => k.includes(`|${o}#`))).length >= 3, `${b.module}: too few lessons with a box`);
+    assert.deepEqual(Object.entries(b.lessons), PLAN.filter((r) => r.wave === b.wave).map((r) => [r.old, r.new]), `wave ${b.wave}: the lessons of the plan`);
+    assert.ok(Object.keys(b.lessons).some((o) => old[o]), `${b.module}: no lesson record`);
+    for (const o of Object.keys(b.lessons)) assert.equal(boxed(o), !!old[o]?.passed, `${o}: a passed lesson has a box`);
   }
-  for (const o of Object.keys(block.lessons)) assert.ok(Object.keys(BEFORE.state.courseReviews).some((k) => k.includes(`|${o}#`)), `${o}: no box`);
 });
 
 test('the shipped waves: lesson records and boxes arrive, the old ones stay, nothing else moves (tests 1, 4, 6, 8, 9)', () => {
@@ -104,10 +111,14 @@ test('the shipped waves: lesson records and boxes arrive, the old ones stay, not
     }
   }
   assert.ok(carried > 50 && seeded > 5 && unseeded > 0, `${carried} carried, ${seeded} seeded, ${unseeded} without`);
-  // wave 2 has no seeds: every box of the four goal lessons is carried, at its own index
-  assert.ok(perWave['perf.goals'].carried > 50 && perWave['perf.goals'].seeded === 0, JSON.stringify(perWave));
-  for (const o of Object.keys(WAVES[1].lessons)) for (let r = 0; r < ENTRY.questions[o]; r++) {
-    assert.deepEqual(slotTargets(ALIAS_WAVES, `${o}#r${r}`), [{ id: `${WAVES[1].lessons[o]}#r${r}`, carry: true }]);
+  // every slot the block does not name is carried, at its own index
+  for (const b of WAVES) {
+    const boxes = Object.keys(BEFORE.state.courseReviews).some((k) => Object.keys(b.lessons).some((o) => k.includes(`|${o}#`)));
+    assert.equal(perWave[b.module].carried > 0, boxes, b.module);
+    if (!b.slots) assert.equal(perWave[b.module].seeded, 0, b.module);
+    for (const [o, n] of Object.entries(b.lessons)) for (let r = 0; r < ENTRY.questions[o]; r++) {
+      if (!b.slots?.[o]?.[`r${r}`]) assert.deepEqual(slotTargets(ALIAS_WAVES, `${o}#r${r}`), [{ id: `${n}#r${r}`, carry: true }]);
+    }
   }
 });
 
@@ -141,29 +152,26 @@ test('the shipped waves: load, save, backup and both merge orders agree; a demot
   }
 });
 
-// Two moved questions a phone that is not yet updated answers, per wave.
-const OLD_WORK = { 1: ['pm.perform.kpicard#r0', 'pm.perform.tree#r2'], 2: ['pm.perform.smart#r1', 'pm.perform.hoshin#r0'] };
-// What the same phone works on while it is back on the release before: an old id of that wave.
-const BACK_WORK = { 1: 'pm.perform.kpicard#r1', 2: 'pm.perform.deming#r2' };
-const OWN = { 1: 'nl|perf.kpis.steer#r0', 2: 'nl|perf.goals.targets#r0' };
-
 for (const wave of WAVES) {
-  const n = wave.wave;
+  const n = wave.wave, slots = carriedSlots(wave);
+  // Two moved questions a phone that is not yet updated answers; the one the same phone answers while it is back on
+  // the release before; and a box of another slot, earned under the new id.
+  const oldWork = [slots[1], slots.at(-1)], backWork = slots[0], own = `nl|${slotTargets(ALIAS_WAVES, slots[2])[0].id}`;
   test(`wave ${n}: what a phone on the release before, or from before release 0 or wave 1, does later arrives (tests 11 to 13)`, () => {
     for (const kind of ['w0', ...WAVES.filter((b) => b.wave <= n).map((b) => `before${b.wave}`)]) {
       const world = { cloud: copy(syncable(BEFORE.state)) };
       const old = device(kind), now = device('now');
       sync(now, world);
       // the old phone, not yet updated, answers two moved questions
-      for (const id of OLD_WORK[n]) {
+      for (const id of oldWork) {
         old.state = { ...old.state, courseReviews: scheduleCourseReview(old.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, '2027-03-01', true) };
       }
       sync(old, world); sync(now, world); sync(old, world); sync(now, world);
-      for (const id of OLD_WORK[n]) {
+      for (const id of oldWork) {
         const [t] = slotTargets(ALIAS_WAVES, id);
         assert.equal(now.state.courseReviews[`nl|${t.id}`].due, old.state.courseReviews[`nl|${id}`].due, `${kind}: ${id}`);
       }
-      for (const [o, to] of Object.entries(wave.lessons)) if (BEFORE.state.courses.pm.lessons[o].passed) assert.ok(now.state.courses.perf.lessons[to].passed, `${kind}: ${to}`);
+      for (const [o, to] of Object.entries(wave.lessons)) if (BEFORE.state.courses.pm.lessons[o]?.passed) assert.ok(now.state.courses.perf.lessons[to].passed, `${kind}: ${to}`);
       const fresh = device('now', world.cloud);
       for (const to of Object.values(wave.lessons)) assert.deepEqual(fresh.state.courses.perf.lessons[to], now.state.courses.perf.lessons[to], `${kind}: fresh ${to}`);
     }
@@ -173,7 +181,7 @@ for (const wave of WAVES) {
     const world = { cloud: copy(syncable(BEFORE.state)) };
     const dev = device('now');
     sync(dev, world);
-    const T = OWN[n];
+    const T = own;
     dev.state = { ...dev.state, courseReviews: scheduleCourseReview(dev.state.courseReviews, { questionId: T.slice(3), lessonId: T.slice(3).split('#')[0], subject: 'perf', lang: 'nl' }, '2027-03-01', true) };
     sync(dev, world);
     const held = dev.state.courseReviews[T];
@@ -182,7 +190,7 @@ for (const wave of WAVES) {
     assert.deepEqual(back.state.courseReviews[T], held, 'kept while hidden');
     assert.equal(dueCourseQuestions(back.state.courseReviews, '2027-06-01', 'perf', 'nl', releaseBefore(n)).some((q) => q.lessonId.startsWith(`${wave.module}.`)), false);
     sync(back, world);
-    const id = BACK_WORK[n];
+    const id = backWork;
     back.state = { ...back.state, courseReviews: scheduleCourseReview(back.state.courseReviews, { questionId: id, lessonId: id.split('#')[0], subject: 'pm', lang: 'nl' }, '2027-04-01', true) };
     sync(back, world);
     const again = device('now', back.state);
@@ -196,12 +204,15 @@ for (const wave of WAVES) {
 test('the shipped waves: a moved lesson is due, planned, counted and titled once, in Prestaties (tests 15, 21, 22)', () => {
   const s = loadNow(copy(BEFORE.state));
   const day = '2027-06-01';
+  // one fixture row has no due day, so it is never asked, before the move or after
+  const NO_DUE = 'nl|pm.perform.smart#r2';
+  assert.deepEqual(Object.keys(BEFORE.state.courseReviews).filter((k) => isMoved(k) && !BEFORE.state.courseReviews[k].due), Object.hasOwn(moved, 'pm.perform.smart') ? [NO_DUE] : []);
   for (const lang of ['nl', 'en']) {
     const pm = dueCourseQuestions(s.courseReviews, day, 'pm', lang), perf = dueCourseQuestions(s.courseReviews, day, 'perf', lang);
     assert.equal(pm.some((q) => Object.hasOwn(moved, q.lessonId)), false, `${lang}: a moved question still in pm`);
     for (const b of WAVES) {
       const had = Object.keys(BEFORE.state.courseReviews).filter((k) => k.startsWith(`${lang}|`) && isMoved(k) && Object.hasOwn(b.lessons, OLD_KEY.exec(k)[2].split('#')[0])
-        && BEFORE.state.courseReviews[k].due).length; // one fixture row has no due day, so it is never asked
+        && k !== NO_DUE).length;
       assert.equal(perf.filter((q) => moduleOf(q.lessonId) === b.module).length, had, `${lang}: every box of a lesson moved to ${b.module}, once`);
     }
     assert.equal(dueCount(s.courseReviews, day, 'perf', lang), perf.filter((q) => !q.lapsed).length + Math.min(3, perf.filter((q) => q.lapsed).length));
@@ -221,7 +232,7 @@ test('the shipped waves: a moved lesson is due, planned, counted and titled once
   assert.deepEqual(s.courses.pm.medals['pm.perform'], BEFORE.state.courses.pm.medals['pm.perform']);
   for (const b of WAVES) {
     assert.equal(s.courses.perf.medals[b.module], undefined);
-    assert.equal(newMedals(s, 'perf').some(([id]) => id === b.module), false);
+    assert.equal(newMedals(s, 'perf').some((m) => m.moduleId === b.module), false);
   }
   assert.ok(titleFor(s, 'pm', BEFORE.now) >= 0 && s.titles.pm.rank === BEFORE.state.titles.pm.rank);
 });
```

## Fix: Old/New pairs for the drafts (L4)

Then run `node scripts/perfwire.mjs perf.goals` (it rewrites the two lesson files and the sizes in `wiring.json`). In the first pair, keep the word "staat": a bank item of the targets lesson leans on it in the lint.

`docs/superpowers/content/drafts/perf.goals/goal.nl.js`

- Old: `Waar zo’n actiegrens volgens de data staat, hoort bij de module Spreiding en besluiten.`
- New: `Waar zo’n actiegrens volgens de data staat, is een vraag voor de module Spreiding en besluiten.`
- Old: `Laat de natuurlijke bandbreedte van het cijfer zien (de module Spreiding en besluiten), en maak`
- New: `Laat de natuurlijke bandbreedte van het cijfer zien (hoe je die berekent, hoort bij de module Spreiding en besluiten), en maak`

`docs/superpowers/content/drafts/perf.goals/goal.en.js`

- Old: `Where the data would put such a trigger belongs to the module Variation and decisions.`
- New: `Where the data would put such a trigger is a question for the module Variation and decisions.`
- Old: `Show the natural range of the number (the module Variation and decisions), and take`
- New: `Show the natural range of the number (how to work it out belongs to the module Variation and decisions), and take`

`docs/superpowers/content/drafts/perf.goals/ogsm.nl.js`

- Old: `OGSM, in het onderwerp cascade in één regel genoemd, is`
- New: `OGSM, in het onderwerp Doelen door de organisatie in één regel genoemd, is`
- Old: `dat niveau 3 van het onderwerp cascade volledig behandelt`
- New: `dat niveau 3 van het onderwerp Doelen door de organisatie volledig behandelt`
- Old: `De X-matrix uit het onderwerp cascade is`
- New: `De X-matrix uit het onderwerp Doelen door de organisatie is`

`docs/superpowers/content/drafts/perf.goals/okr.nl.js`

- Old: `Het onderwerp over de cascade geldt ook hier:`
- New: `Wat je leerde bij het onderwerp Doelen door de organisatie geldt ook hier:`

`docs/superpowers/content/drafts/perf.goals/execution.nl.js`

- Old: `Een hoshin-doorbraak (onderwerp cascade) wordt`
- New: `Een hoshin-doorbraak (onderwerp Doelen door de organisatie) wordt`
- Old: `(1979, module Gedrag en prikkels)`
- New: `(1979; meer daarover hoort bij de module Gedrag en prikkels)`

`docs/superpowers/content/drafts/perf.goals/execution.en.js`

- Old: `(1979, module Behaviour and incentives)`
- New: `(1979; more on that belongs to the module Behaviour and incentives)`
