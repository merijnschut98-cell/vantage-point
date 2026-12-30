# Review of the perf wiring plan (23 Dec)

Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md`. Measured against CLAUDE.md, the migration design of 21 Dec, the rulings of 22 Dec, the drafts and the code at commit 4a38a43c. Nothing in the repo was changed; all runs were in scratch copies.

## Verdict

**Build after fixes.** No Critical finding. Eleven Important findings, each with replacement text below, and eight Minor ones. The foundation tasks F1 to F10 and `perf.data` can start once findings 1, 2, 5 and 9 are in the plan; findings 3, 4, 6, 7 and 8 must be in before wave 1 is built.

What holds, checked by run:

- The plan's numbers for the drafts are right: lesson counts, recall counts per lesson, bank sizes, chart counts and `close` items for all eight modules; nl and en agree everywhere.
- `perf.data` wired in a scratch copy gives exactly the seven content problems the plan lists. All eight as `coming` with three fields and a map passes the validator.
- The W1 alias block passes `tableProblems` with the plan file and the pins. With `pm.perform.tree#r1` and `pm.perform.signals#r0` on the retyped list, all 64 pinned slots are found through the seven blocks of 6.2 with no problem; without those two entries exactly those two slots fail. Seeds on `tree#r0` and `strategymap#r0` match `old.README.md` "After the review".
- The other three pm field films pass the film check after wave 7 with no edit (R-7 is right).
- Size: 912 files in `SHELL`, 72.63 MB raw; `perf.data` plus the map adds 513 kB raw, 144 kB gzip. Section 8 is right.
- A release-0 client (v754 to v776) keeps all perf progress through load, sync, restart and the push on hide.

## Important findings, by harm

### 1. A phone from before release 0 can wipe all perf progress from the cloud row (R-2, F9, Q1)

R-2 says a device that goes from old code to R1 "gets the release-0 code inside R1, which is all the device check asks for". That misses one path. `src/app.js:439-441` pushes the local state when the app is hidden, with no pull and no merge, and `cloud.push` is a plain upsert (`src/core/cloud.js:98`). The same lines are in the old client (`164ff1f:src/app.js:412-414`). An old client's `load()` drops `courses.perf`.

Run with the real code of commit `164ff1f` against a wired `perf.data`: the old phone syncs once (row intact), restarts on its old code, and is hidden before its boot sync finishes or after a failed pull. The row then has no `courses.perf`: a fresh new client pulls 0 lessons, no plans, no medal, no test record, no title. The phone that holds the progress restores the row at its next sync. The loss is permanent only when that phone is lost or cleared first. The window is narrow, but the claim "nothing is lost" is wrong, and F9's `sync` helper (pull, merge, push) cannot see it.

The 14 days are indeed not needed for `perf.data`. The device check is.

Replace in R-2, from "A device that goes from pre-release-0 code" up to and including "which is all the device check asks for." with:

> The 14 days protect the fold ledger and are not needed here. The device check is needed: a client from before release 0 drops `courses.perf` at load and pushes its state when the app is hidden without pulling first (`src/app.js:439`), so it can replace the cloud row by one without perf progress. The phone that holds the progress puts it back at its next sync; it is lost for good only when that phone is lost or cleared first. So R1 ships only after Merijn has confirmed for each of his devices that Settings shows `vantage-point-v754` or higher. For other learners the risk stays for any device not opened since 21 Dec; it is accepted and written in the release note of D8.

Replace "Extra for R1: the answer to Q1, or 4 Jan 2027." in 3.2 with:

> Extra for R1: the answer to Q1; and Merijn has confirmed for each device that Settings shows `vantage-point-v754` or higher, with the date per device in the v16 notes. This is the same check wave 1 asks for, done once.

Add to F9, after assertion 5:

> 6. The push on hide. The old client loads again from its own storage (a restart on old code) and pushes `syncable(state)` straight to the cloud, with no pull (this is `app.cloud.push(app.state)` on `visibilitychange`; write a helper `hidePush(dev, world)` next to `sync`). Assert what really happens: the row has no `courses.perf`; a fresh new client that pulls now has no `perf.data` lessons; after the new client that holds the progress syncs once, the row and a fresh client have everything of assertion 1 again. This test pins the known gap so nobody reads F9 as "an old phone can never hurt".

Replace Q1 with:

> **Q1. When may `perf.data` go live?**
> - a. As soon as it is green and you have opened the app once on each of your devices (Settings shows v754 or higher). Recommended: no old lesson moves, so the 14 days add nothing; the device check closes the one path where an old phone can wipe the cloud copy.
> - b. Not before 4 Jan, and after the same device check.
> - c. Together with wave 1.
>
> Without an answer: b.

Change the row "A phone from before release 0 syncs over `perf.data` progress" in section 7 to name the guard as "the device check of 3.2; F9 assertion 6 pins what is left".

### 2. The R1 rollback as written cannot be built, and the nearest working version grants tests and a badge for a hidden module (3.3)

"Set `perf.data` back to `coming: true` (entry otherwise unchanged ...)" fails the validator with three problems (`checkComing`: a coming module has no lessons, no topics, and lists `comingTopics`). Run in scratch.

A builder who then makes the entry a valid coming entry and leaves `'perf.data'` in `BANKS`, as the row implies by keeping the files, gets a green validator and this, for a learner with nothing in perf: `openTests` returns all four level tests of `perf.data` (a coming module has `topics: []`, so "every topic passed" is true of nothing), `newLookBacks` returns four look-backs, "Your next step" is `{ reason: 'test', testId: 'perf.data/level/1' }`, the test screen composes a test of 20 items, and a passed Expert record gives the `summit` badge and the Ken medal. No test catches it. Also after a rollback: an event whose topic is `perf.data` gives a next step with `lessonId: null`, and the start card of Prestaties says "done".

Replace the R1 row of 3.3 with:

> | R1 | A new commit that reverts the commits of D2, D3 and D5 (`git revert`, no hand edits), so the tree is the tested foundation state: all eight modules `coming`, `perf.data` out of `BANKS`, its bank, lesson and picture files gone from the tree and from `SHELL`. Learners keep their progress in `courses.perf`; it is hidden until the module returns. Never remove the perf modules from `MODULES` and never go back past release 0. To make this possible D2's generated files and hand steps are one commit, D3 one, D5 one. Before D8 the integrator makes this revert once in a scratch worktree and runs `npm test` and the validator; both must be green, and that is a release condition. |

Replace the W1 to W7 row with:

> | W1 to W7 | A new commit that reverts the wave's merge on the deploy branch (`git revert -m 1`), then one hand edit: the wave's block stays in `tests/fixtures/alias-shipped.json` with `withdrawn: true`. That puts the module back to `coming` and out of `BANKS` and `SHELL`, puts the moved ids and lesson bodies back in `pm.perform`, and takes the block out of `ALIAS_WAVES`. The copies under the new ids stay in the data and are hidden. The same dry run as for R1 is a release condition of every wave. A second try ships the same block again, byte for byte: remove `withdrawn: true` and revert the revert (design 3.4 rule 1 and 8.1). A block with other targets is only for a wrong mapping and is an owner decision. |

Delete the rows "W1 only" and "W7 only"; the revert covers them.

Add to F1:

> 6. Every id in `BANKS` is a module in `MODULES` that is neither `coming` nor `retiring`. Failing case: a copy with `perf.kpis` coming and `'perf.kpis'` in the bank list must be reported.

Add to F4 test 5: "an event whose stored topic is a coming module gives no next step for it".

### 3. "A second try gets a new block" blocks a right re-release (3.3)

The existing guard refuses it: with the withdrawn block kept in the fixture and the same block added again, `tableProblems` reports rule 6 four times ("perf.kpis.steer was the target of a withdrawn block"). Run in scratch. The only passing forms are the same block with the mark removed, or new target ids, which means new lesson ids in the drafts, the plan file and the index, and progress earned under the first targets left behind. The design says the first (3.4 rule 1, 8.1: "byte for byte, folds both periods together").

Replacement text: the W1 to W7 row in finding 2. Also replace reviewer point 4's premise in 3.3, last line, with:

> The release guard F1 fails when a rollback is half done (module live without its block, a block without its module, or a bank left behind for a module that is not live).

### 4. F10 counts blocks, so it is wrong for a rollback that is not the last wave, and for fix blocks

`k` = "the number of wave blocks in `ALIAS_WAVES`" assumes waves 1 to k are in. Withdraw wave 3 after waves 4 and 5 shipped: four blocks, so `pmPerformAt(4)` expects `pm.perform.board` back in `pm.perform` and `pm.perform.signals` gone, the reverse of the truth. The table checker accepts that table (run), so this is a state the guards must handle. A fix block (`wave: '3-fix1'`) may also be counted.

Replace the F10 fixture paragraph with:

> `tests/fixtures/pm-perform-at.js` exports `pmPerformAt(shipped)`, where `shipped` is the set of wave numbers whose module block is in the table (blocks with a number as `wave`; fix blocks are not counted). Given the frozen copy of today's entry it returns: empty set, the entry unchanged; otherwise `retiring: true`, no `topics`, `lessons` and `questions` without the ids of the shipped waves (from `perf-alias-plan.json`), order kept; all seven shipped, `null`.

Replace F10 test 1 with:

> 1. With `shipped` read from `ALIAS_WAVES`: the real `pm.perform` entry has the same `lessons`, `questions`, `retiring` and (no) `topics` as `pmPerformAt(shipped)`; with all seven it is absent. Today the set is empty. Failing cases on copies: waves 1, 2, 4, 5 shipped and 3 withdrawn must want `pm.perform.signals` in the entry; a fix block does not change the result.

In test 2 read "for `k` 1 to 6" as "for the sets {1}, {1,2}, ... {1..6} and {1,2,4,5}".

In F1 assertion 2 replace "`new` is in the module's `lessons`" with "the block's own target for `old` is in the module's `lessons`".

### 5. Two screens count a coming module as finished; R-3 says titles and standing keep their meaning

Run with the plan's index, a learner with nothing done:

- `standing(state, 'perf')` (`src/ui/standing.js:17`, the mountain on the course home) returns level 3 and "0 of 0" with all eight coming, and level 3 with "16 of 16" once `perf.data` is passed: "Expert in Prestaties" after one module of eight.
- `courseSummary(...).tracks` (`src/core/course.js:768`, the Progress screen, "modules owned") returns direction 2 of 2, data 2 of 3, people 3 of 3. `moduleMastery` is true of a module with no lessons. Speaking has the same fault today (core 1 of 2).

Neither is in the plan. `lessonTotal` 116, `roadOrder`, `breadthOrder`, the tour, `pickableModules`, `medalFor`, `levelsDone`, look-back, level-up, the event topic list and search handle coming modules correctly (run).

Add a task to the foundation table:

> | F11 Standing and Progress with coming modules | A | `src/ui/standing.js`, `src/core/course.js` (`courseSummary` only), `tests/perf-coming-count.test.js` | sonnet | opus (shared code) |

And the task:

> ### F11. Standing and Progress with coming modules
>
> - `standing`: `lessonsTotal` is the sum of `lessonTotal(m)` over the subject's modules (import from `index.js`), so Prestaties is 116 from R1. A coming module counts as open at every level, so the level cannot pass a level in which a module is still to come.
> - `courseSummary`: a coming module is left out of `owned` and of `total` in its track.
> - Subjects without a coming module give the same result as today.
>
> Tests first: with the F2 index and an empty state `standing` is `{ level: 0, lessonsDone: 0, lessonsTotal: 116 }`; with all `perf.data` lessons passed `{ level: 0, lessonsDone: 16, lessonsTotal: 116 }` (after D2); `courseSummary` for perf has `owned` 0 in every track; for `eng` and `pm` both functions return what they return on the commit before (pin the values).

### 6. The film edit of R-6 breaks the film check as worded, and wave 7 cannot pass with a data edit alone

Run of `checkFilm` on `pm.field.people` with the index as it is after each wave:

- Wave 1 and 4, lessons and scene term removed, the `say` pieces made plain: 0 problems. R-6 is right in kind.
- The "4 narration pieces" are two narration pieces (`beats[].say`) and two caption pieces (`beats[].seg`, with a cue `c`). Making the caption pieces plain gives "scene s6: nl text and segments differ", because the Dutch caption text carries the English gloss. Leaving the caption pieces alone passes.
- Wave 7, station removed, `pm.perform` out of the field: "the map lights pm.perform, which is no module of pm.field.people". The lit place is in the page's drawing, not in the data. So "no wave waits for this" is not true as planned.

Replace in R-6 "a narration piece `{ t, k }` that points to a moved lesson becomes the plain string `t`" with:

> in `beats[].say` (the narration) a piece `{ t, k }` that points to a moved lesson becomes the plain string `t`; the pieces in `beats[].seg` (the caption) stay as they are, because the caption text is checked against them and they carry the cue of the drawing

Replace "Affected: W1 (tree, 4 narration refs and 1 scene term) and W4 (board, same)." with:

> Affected: W1 (tree: 1 scene term, 2 `say` pieces, one per language) and W4 (board, the same). Check: `tests/filmcontent.test.js` green.

Replace the sentence about W7 in R-6 with:

> At W7 the station `pm.perform` leaves `stations`, and in the page's drawing the place `data-module="pm.perform"` loses the class `is-lit` (one class in the markup, no kit change), otherwise the film check fails on "the map lights pm.perform". The rendered film still shows the stop lit: see Q3.

In the W1 and W4 rows of 6.2 replace "the 4 narration pieces with `k: ...` become plain strings" with "the 2 `say` pieces with that `k` become plain strings; `seg` stays (R-6)". In the W7 row add "and remove `is-lit` from the `pm.perform` place in the page".

### 7. The wave recipe does not name the release-0 tests that are pinned to an empty table

With only the W1 block added to `ALIAS_WAVES` and the fixture, five tests fail (run): `tests/perf-alias.test.js:90`, `tests/perf-content.test.js:60` (test 20), `tests/perf-table.test.js:84`, `tests/perf-wiring.test.js:23`, and the v13 pin test in `tests/progresskeep.test.js` (that one goes green when the module is wired). Step 4 says only "F1 and F10 must be green". A builder has to decide alone how to change four tests that guard progress. Step 7 says "the real table instead of the synthetic one", which can be read as replacing the synthetic table and so dropping the withdrawn-block and fix-block cases.

Add to step 4 of 6.1:

> Tests that are pinned to the empty table change at W1, and only like this: `tests/perf-table.test.js:84` `assert.deepEqual(ALIAS_WAVES, [])` becomes "the wave numbers in `ALIAS_WAVES` are those of the fixture's blocks without `withdrawn`" (the line above it already compares the bytes); `tests/perf-content.test.js:60` `waiting.length` equals 16 minus the plan rows of the shipped waves; `tests/perf-alias.test.js:90` keeps `F(BEFORE.state, [])` and drops the line `F(BEFORE.state)`, which is true only of an empty real table; `tests/perf-wiring.test.js:23` passes `[]` as the table and today's frozen module list explicitly, and its title says so. No assertion is deleted. The opus reviewer of step 4 checks these four by name.

Replace step 7's first sentence with:

> **Design tests with the real block.** A new file `tests/perf-real-wave.test.js` runs section 9 of the design with `ALIAS_WAVES` and `MODULES` as they are, on the wave's rows of `tests/fixtures/perf-before.json`. `tests/perf-wiring.test.js`, `tests/perf-oldclient.test.js` and `tests/fixtures/perf-waves-synthetic.js` are not edited: they keep the withdrawn block and the fix block that the real table does not have.

Add to the W7 paragraph of 6.1: "`tests/mapphone.test.js:22-25` (four hashes of the pm map) and `:128-129` (20 places) change with the map".

### 8. The `perf.kpis` draft is not ready to wire; the plan's W1 checks row says it is

`perf.kpis` wired in scratch with the lesson order of 6.2: bank 0 problems, module 33 problems. Not mechanical: `perf.kpis.shape` has three teach blocks over 90 words in both languages, no `simpler` entries in any of its four parts and a gist over 25 words; `choose`, `basket` and `prune` have a situation without a pushback (nl and en); the picture `perf.kpis.chain` that the lesson `chain` names is in no picture file; the alt of the `shape` picture is over 30 words. Mechanical: one select-all order (`dictionary` practice 1). This is content work with a content review, not "as D1".

The other six modules have only D1-type problems (run): goals 19 select-all orders and the term "baseline" twice; variation 5 select-all orders in recall, bank b30, and two terms twice in each language; rhythm 7 double terms; behaviour 2; dashboards and conversation 0.

Replace the "Checks" row of W1 in 6.2 with:

> | Checks | Before step 1, as a content task (sonnet writer with the writing checklist, sonnet review, both languages): `perf.kpis.shape` teach blocks to at most 90 words, `simpler` entries for each part, gist to one sentence of at most 25 words, picture alt to at most 30 words; a pushback in the situations of `choose`, `basket`, `prune`; the picture `perf.kpis.chain` written into `pictures.lead.js` or the reference removed from `chain`; `dictionary` practice 1 reordered. The validator then reports 0 problems for the module. NL uses "directie" throughout; the 45 conflict edits of the README are already in |

### 9. D2 cannot check levels: lessons carry no level, and the wrong order is silent

No lesson in any draft has a `level` field (scan). The stop condition "a topic has not exactly four lessons with levels 1 to 4" has nothing to read. The level of a lesson is its place in `topic.levels`, so the order in the script's table is the only source, and for `perf.kpis` the file `old.*` holds lessons of three topics. A wrong order gives a valid index with lessons at the wrong level: level tests, look-backs and openers then ask the wrong things, and no check sees it.

Replace in D2 "Input: a table inside the script, per module: the topic order, and per topic the draft files that hold its lessons and pictures" with:

> Input: a table inside the script, per module: the topic order, per topic its four lesson ids in level order (Basis, Werkkennis, Gevorderd, Expert), and the list of draft files to read lessons and pictures from. The lesson ids and their order are the "Lessons" rows of 6.2 and, for `perf.data`, the list under "Expected numbers" below; the script finds each id in whichever file holds it.

Replace the stop condition "a topic has not exactly four lessons with levels 1 to 4; a lesson of the module is in no topic" with:

> a topic does not list exactly four ids; a listed id is in no draft file or in two; a lesson in the draft files is in no topic.

Add to the D2 review line: "the opus reviewer compares the level order of every topic with the four-level lines of the topic's README".

### 10. F4 leaves two decisions in shared code that feeds the film kit

- "No click handler" cannot be done on the place: clicks and keys are handled once on the wrapper (`subjectmap.js:315-320`, `fire`).
- Test 2 says "after flipping one module in a copy of the list", but `mapSvg` reads `MODULES` itself (`subjectmap.js:157`) and takes no list.

Replace in F4 "is **not** a link or button (no `href`, no `tabindex`, no click handler)" with:

> is not a button: no `role`, no `tabindex`; and `fire` in `subjectMap` returns without calling `onPlace` when the place has the class `coming` (the click and key handlers sit on the wrapper)

Add to F4: "`mapSvg` gets one new option `modules = MODULES`, used only to look up titles and `coming`; no caller passes it except the test." Add to test 2: "a click and an Enter key on a coming place do not call `onPlace`."

### 11. The reason given for R-3 and Q2 b is wrong, so the owner is asked on a false premise

"Meester could be earned on one module" cannot happen: rank 4 needs 70 percent and three gold medals, rank 3 needs two silver. With only live modules listed the real effect is smaller: rank 3 would come at 12 of 32 lessons with two modules live instead of 41 of 116. The ruling itself (all eight from R1) is still the better one, for the map and for the totals.

Replace reason (1) of R-3 from "With only `perf.data` listed" to "stored titles are never lowered." with:

> With only the live modules listed the share is taken of a total that grows with each wave, so a title's share threshold is reached early (rank 3 at 12 of 32 lessons with two modules live, against 41 of 116) and stored titles are never lowered. The medal conditions (one bronze, two silver, three gold) still hold, so no title can be earned on one module.

Replace Q2 b with:

> - b. Only the modules that are live; the map grows with each release. Titles then come a little early in the first weeks, because the total is smaller.

## Minor findings (8)

1. F2: `courseStanding` in `src/core/flair.js` is not exported. Pin 116 as the sum of `lessonTotal(m)` over the perf modules.
2. F1 is red on its own until F2 lands, against "only the tests of this task change"; F9 is in group A but needs D2 for the real list. Say that F1 merges with F2 and that F9 uses the synthetic module until D5.
3. F4 test 1 stores new hashes for the pm map; `tests/mapphone.test.js:22-25` already pins them. Add only `eng`.
4. 3.3 and 6.1: "W1 only: `retiring` off" should read "when no wave block is left" (covered by the revert in finding 2).
5. 6.2 W4: the bank's `lintOk` is on b2, b36 and b37 in the draft; the notes name b2 and b37.
6. Section 8 says 913 files; the list has 912.
7. R-5 holds, but say in it that the three bank files leave `src/content/courses/banks/` in the same commit as `BANKS`, because the bank test compares the folder with the list.
8. The plan's own Q3 default (b) and the claim "no wave waits" need the one-class page edit of finding 6; say so in Q3.

## What can go from the plan

- R-13: it asks for nothing; one line in section 9 is enough.
- D4 as a task: its two questions fit in the review of D1.
- The rows "W1 only" and "W7 only" of 3.3, once rollback is a revert.
- F4 test 1's pm hashes (Minor 3).

## The three owner questions

- **Q1:** a, with the device check on Merijn's own devices added (finding 1). The 14 days add nothing for `perf.data`.
- **Q2:** a. The stated reason must be corrected (finding 11) and F11 must be built with it (finding 5), or the mountain says "Expert" from day one.
- **Q3:** a. Until wave 7 only data edits are needed. At wave 7 the people film page needs the one-class edit of finding 6 either way; the rendered film then differs from the page until it is rendered again.

## What was run

- `node --test` on a clean copy: 2471 tests, 2469 pass, 2 skipped.
- A scan of all eight draft folders against 6.2 and D2 (counts, kinds, parts, pictures, bank items, charts, `close`, nl against en).
- `perf.data` wired, all eight coming, `perf.kpis` wired, and the other six wired, each through the validator; the full test run on the `perf.data` copy.
- The old client of commit `164ff1f` against a wired `perf.data`: sync in several orders, restart, push on hide, export and import, and a release-0 client without the modules.
- Readers of `MODULES` with coming modules: totals, road, breadth, tour, next step, pickable modules, standing, Progress summary, level tests, look-back, medals, titles, start cards, event topics.
- Two rollback states of R1 (the plan's text literally; a valid coming entry with the bank left in).
- The seven blocks of 6.2 through `tableProblems` and `aliasPinProblems`; withdrawn and re-shipped tables; wave 3 withdrawn after wave 5.
- The W1 block alone added to the table, full test run (five failures, finding 7).
- `checkFilm` on the four pm field films for the states after waves 1, 4 and 7, with and without the edits of R-6.
- The size of `SHELL` before and after `perf.data`.

## Not checked

- No browser suite was run. Nothing on pixels, focus or layout (F5, F6 R2, the map at 390 px).
- F6 and F8 were only located in the code (line numbers are right); their behaviour was not run.
- A full wave 1 (block, retiring `pm.perform`, moved bodies, bank folder) was not built; findings 3, 4 and 7 come from the table and the tests, not from a built wave.
- My wiring script is not the plan's assembler; D2's script and `wiring.json` do not exist yet.
- The old bank item numbers were checked for kpis, goals and variation only. The 45 conflict edits, the link sentences of W2 to W7, the openers and the content checks (bill 35.592, the Autoriteit Persoonsgegevens page, the funnel plot) were not checked.
- Whether a caption piece that keeps a `k` of a removed lesson matters in the film player: the app's `film.js` does not read `k`, the kit's player was not read.
- `docs/superpowers/plans/2026-12-21-perf-migration-release0.md` and the v16 notes were not read in full; the release-0 behaviour was taken from the code and its tests.
- Supabase, RLS and the row size were not looked at; the plan changes none of them.
- `e2e/smoke.mjs` line references for W7.
