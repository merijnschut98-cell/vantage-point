# perf.data R1: final branch review (D7)

Branch `perf-d2` at `f4c0a8b55`, compared with the live branch. **Verdict: release after small fixes.** Findings 1 to 3 before the push; finding 4 may ride along.

## Findings

1. **Medium. Steps, checks and file rows run together in one paragraph.** Text with a single line break is drawn without that break; only "• " lines were repaired. In `perf.data` this hits five of the 16 lessons' teach text or example in nl and en (record, goodenough, path, extract, reconcile; twoway mildly). Worst: the extract example, eight rows of a file in which the reader must see what is wrong, reads "101, pers 1, 1 maart, 45 102, pers 2, 4 maart, leeg 103, ...". Twelve live modules have the same fault, up to a CNC program in `eng.machining`; all those I listed in nl were written as separate lines. One CSS line repairs them all. Before and after seen in Chromium at 384 px.
2. **Medium. The rollback of 3.3 is not green, which is a release condition.** After the reverts `npm test` fails on `tests/lessonlists.test.js` ("perf.data has its lists (0)"): the test demands lists while `perf.data` is coming again. With the diff below the rolled-back tree is green.
3. **Medium, for the integrator. The live branch moved on during this review** (`606ebb827`, `14766380b`), so condition 1 is not met at this tip. Merged in a scratch clone: no conflict, and with the diff below `npm test`, validator and shellcheck are green.
4. **Low. A lesson sends the learner to a check in a module that is not open** (`goodenough`, last part: "gebruik dan de controle uit de module Indicatoren die sturen"). The other mentions of coming modules only say where a subject belongs. Old/New below.

Also for the plan (no code): 3.3 names the commits of D2, D3 and D5, but three later commits touch the same files. The order that reverts without conflict is
`git revert e1eacb0c1 f4743a3f0 515f57d67 c9b36ca68 3fbbd307d db0247081`, then a new `CACHE` and `VERSION`.

## Diff (findings 1 and 2)

```diff
diff --git a/styles.css b/styles.css
index a6eaab0d7..9c5d559ed 100644
--- a/styles.css
+++ b/styles.css
@@ -886,7 +886,7 @@ details.finder summary::-webkit-details-marker { display: none; }
 .topic-count { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--muted); }
 .lesson .card { margin-bottom: 12px; }
 .teach-text { font-size: var(--text-md); line-height: 28px; margin: 8px 0; }
-.teach-text p { margin: 0 0 0.8em; }
+.teach-text p { margin: 0 0 0.8em; white-space: pre-line; } /* a single line break in the content (steps, checks, rows of a file) stays a line break */
 .teach-text p:last-child { margin-bottom: 0; }
 /* "• " lines in learning text: a real list, in the teach text, the why, the simpler text and a situation */
 .text-list { margin: 0 0 0.8em; padding-left: var(--space-5, 20px); overflow-wrap: anywhere; }
diff --git a/tests/lessonlists.test.js b/tests/lessonlists.test.js
index 4ea8a0867..d4706f366 100644
--- a/tests/lessonlists.test.js
+++ b/tests/lessonlists.test.js
@@ -94,7 +94,8 @@ test('lists: no live text has "• " lines where the screen would run them toget
       }
     }
   }
-  assert.ok(lists >= 6, `perf.data has its lists (${lists})`);
+  // after a rollback of R1 (plan 3.3) perf.data is coming again and no live module has a list
+  if (!MODULES.find((m) => m.id === 'perf.data').coming) assert.ok(lists >= 6, `perf.data has its lists (${lists})`);
 });
 
 test('lists: the reel never cuts a long block inside a list item', () => {
@@ -110,6 +111,11 @@ test('lists: the list is styled from the tokens', () => {
   assert.match(css, /\.text-list\s*\{[^}]*padding-left:\s*var\(--space-/);
 });
 
+test('lists: a single line break without "• " (steps, checks, rows of a file) is a line break on the screen', () => {
+  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
+  assert.match(css, /\.teach-text p\s*\{[^}]*white-space:\s*pre-line/);
+});
+
 test('lists: the paragraphs and terms of a text without a list are the same as before', () => {
   const el = prose('teach-text', 'One.\n\nTwo\nthree.');
   assert.deepEqual(tags(el), ['P', 'P', 'P', 'P']);
```

## Old/New in the drafts (finding 4), then `node scripts/perfwire.mjs perf.data`

`docs/superpowers/content/drafts/perf.data/trust.nl.js`
- Old: `Stuur je zelf een cijfer naar het bord, gebruik dan de controle uit de module Indicatoren die sturen.`
- New: `Hoe je een cijfer controleert dat je zelf naar het bord stuurt, hoort bij de module Indicatoren die sturen.`

`docs/superpowers/content/drafts/perf.data/trust.en.js`
- Old: `If you send a number to the board yourself, use the check from the module Indicators that steer.`
- New: `How to check a number you send to the board yourself belongs to the module Indicators that steer.`

Tested together with the diff: script run again, 2582 tests pass, 0 fail, 2 skipped; validator green.

## 1. Joints

Level order per topic equals the README tables; `BANKS`, `SHELL`, part pins and generated files agree. The changed expected values I read follow from a fourth subject; none is weakened. `perf-drift` compares gzip sizes, so I ran it on Node 22.11, 22.21, 22.24 and 24.11 (three zlib versions): no failures.

## 2. Learner's path

Walked in Chromium: first visit, start, home, module list, module, tour and progress (384 light nl, 384 dark, 1280 light en, 1280 dark nl); whole lessons with wrong and right answers (384 nl light, 1280 en dark); next-day review, topic test (72 %) and level test (100 %) with chart questions, medal, title, glossary and search, at 384 light and dark nl and 1280 light en; "Mijn echte week" with a `perf.data` event and its refresh (384 nl); offline after install (384 nl: home, lesson, glossary; banks and lessons load in both languages). No page errors, no sideways scroll. On my dark "en" run the welcome screen itself was in Dutch, because the app started in nl.

## 3. Content

All 16 lessons and 43 bank items read in nl, and the sums redone; in en all bank items and six lessons (routine, average, summary, goodenough, path, mix). Nothing false or contradictory found between lesson, why, picture and test. Besides finding 4 only a matter of taste: in the `goodenough` situation the model answer uses "u" and the pushback "jij" to the same manager.

## 4. Rollback dry run

- Six reverts without conflict; validator and shellcheck green; `npm test` red on finding 2, green with the diff (2578 pass, 0 fail, 2 skipped).
- State used: 16 lessons with parts, 70 review boxes, four tests, a plan, bronze, title rank 2, a linked event. Not synced, synced, and a fresh device from the cloud row: all identical after going back to the rolled-back tree and to the literal v779 code, and again after going forward. In Chromium the rolled-back app shows "komt nog", hides the reviews and opens without errors; forward, all is back.
- v753 beside a new phone: after its sync the cloud row is still complete. After a restart v753 drops `courses.perf` on the device; a push without a pull first would empty it in the cloud, and the next sync of the new phone restores it (known limit; the device check covers it).

## 5. Stored and synced data

Same row keys as v779, no new stored field found. An event text with `<b>` is shown as text. The service worker caches only app files and films.

## 6. Size and speed

| | v779 | R1 |
|---|---|---|
| Shell files | 912 | 919 |
| Raw | 72.64 MB | 73.18 MB (+0.7 %) |
| Gzip | 23.41 MB | 23.56 MB (+0.7 %) |
| `index.js` | 172 kB | 182 kB |
| Install, CPU 4x slower, three runs | 2.3 / 2.3 / 3.2 s | 2.0 / 2.9 / 3.8 s |
| Start-up, median per run | 0.68 / 0.65 / 1.28 s | 0.70 / 1.11 / 1.27 s |

The machine was busy and the network local, so the times are noise-level: no clear slowdown, but no proof for a slow phone network either.

## 7. Conditions 3.2

| Condition | State |
|---|---|
| 1. Holds the current deploy branch | **Not met**: two commits behind (finding 3) |
| 2. `npm test`, validator, shellcheck | Met on the tip (2581 pass, 0 fail, 2 skipped); again on the merge commit: integrator |
| 3. Browser suites | look, micro, chart, framed and smoke (`E2E_SET=app`, 112 steps) green on the tip; account green on my scratch merge. Once on the merge commit: integrator |
| 4. Reviews done and closed | Final review done; findings above open. I did not re-check that every earlier finding is closed |
| 5. `CACHE` and `VERSION` bumped | Integrator (still 779) |
| R1: answer to Q1 | Integrator: I found no recorded answer; without one the plan says not before 4 Jan 2027 |
| R1: device check | Both devices showed v778 according to the task, above v754; the dates per device are not yet in the v16 notes: integrator |
| Rollback tried, green | **Not met** on the tip; met with the diff |

## Not checked

A real phone, Samsung Internet or Safari; a slow network; real Supabase sync (merge functions only); a service worker update from v779 to R1 on an installed app; the other ten lessons in en; every lesson on screen (about seven were walked, by script; I looked at the screenshots of the first ones).
