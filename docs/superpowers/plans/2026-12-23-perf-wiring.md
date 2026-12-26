# Wiring the eight perf modules: plan

Written 23 Dec 2026. For the builders and reviewers who wire the finished content of the subject "Prestaties" into the live app. Nothing here is built yet. This plan decides what a builder cannot know; it does not write out code that the signatures and the tests already fix.

Read first: `CLAUDE.md`; design `docs/superpowers/specs/2026-12-21-perf-id-migration-design.md` (sections 3, 5 and 9); `docs/superpowers/plans/2026-12-21-perf-migration-release0.md`; `docs/superpowers/plans/2026-12-22-rulings.md`; the section "Perf id migration: release 0" in `docs/superpowers/plans/2026-11-11-v16-notes.md`; the README files of the module you wire in `docs/superpowers/content/drafts/<module>/`.

Words used here: **R1** is the release with the foundation and `perf.data`. **W1 to W7** are the seven wave releases of the design. **The deploy branch** is `claude/improvisation-practice-game-voon91`; every push to it goes live (`.github/workflows/pages.yml`). **The integrator** is the main session that commits, merges and pushes.

---

## 0. Summary

| Release | Holds | Earliest | Alias block |
|---|---|---|---|
| R1 | Foundation (subject visible, map of eight places, seven modules shown as "coming") and `perf.data` | built, reviewed, green and every device of Merijn seen on v754 or later; without an answer to Q1 not before 4 Jan 2027 (R-2, Q1) | none |
| W1 | `perf.kpis`; `pm.perform` becomes `retiring` | 4 Jan 2027 and every device seen on v754 or later | wave 1 |
| W2 | `perf.goals` | after W1 is live and checked | wave 2 |
| W3 | `perf.variation` (with the funnel plot step) | after W2 | wave 3 |
| W4 | `perf.dashboards` | after W3 | wave 4 |
| W5 | `perf.rhythm` | after W4 | wave 5 |
| W6 | `perf.behaviour` | after W5 | wave 6 |
| W7 | `perf.conversation`; `pm.perform` leaves the app | after W6 | wave 7 |

The order is the design's order. I found no reason to change it: every later module links back to `perf.kpis`, and the link titles in the drafts assume this order.

Task counts: foundation 11 tasks (F1 to F11), `perf.data` 7 tasks (D1 to D3 and D5 to D8). Each later module follows the recipe in section 6 (9 fixed steps).

---

## 1. What was checked by script, and what broke

All checks ran on a scratch copy; nothing in the repository was changed. Node tests only, no browser suites.

### 1.1 `perf.data` wired minimally

Wiring used: the four topic drafts joined into one lesson file per language (topic order collect, trust, source, shape), one picture file (24 pictures, no id twice), the bank files copied, `'perf.data'` in `BANKS`, one `MODULES` entry, one field, a map with one place, stand-in intro text and openers, seven `SHELL` entries.

`node src/content/courses/validate.js` gave **7 problems**, all content:

| # | Problem | Fix (task D1) |
|---|---|---|
| 1, 2 | Term "percentile" / "percentiel" is defined in `perf.data.summary` and in `perf.data.mix` | keep it in `summary` (the lower level); in `mix` remove the term entry and keep the word in the text |
| 3 to 7 | Select-all questions whose right options are the first ones in the list: `error` practice 0, `goodenough` practice 3, `extract` practice 1, `reconcile` practice 1, `corrections` recall 2 (both languages) | reorder the options and the answer list in both languages; `corrections` recall 2 keeps its slot index and kind, only the option order changes |

Plus the accepted warning "bank warning perf.data: no num item in the bank" (ruling of 22 Dec).

`npm test` gave **14 new failures** next to the scratch copy's own 15 (those 15 come from folders the copy lacks):

| Test | Why | Where it is solved |
|---|---|---|
| `tests/bank.test.js:272` "the real banks are valid" | it calls `checkModuleBank` without the module's pictures, so every chart item fails ("chart ... is not a chart in the module's picture file") | F7 |
| `tests/coursecontent.test.js:96` | the percentile duplicate | D1 |
| `tests/coursecontent.test.js:145` "every term is tappable in its own lesson's teach text" | 22 terms do not occur in their lesson's teach text (list in D1) | D1 |
| `tests/selectallorder.test.js:32` | the five select-all items | D1 |
| `tests/openers.test.js:89` and `:149` | my stand-in openers were identical; real openers must differ | D3 |
| `tests/perf-subject.test.js:22, 32, 44` | pins "no perf module is shown" and `openers.perf.js` equals `{}` | F2 |
| `tests/tour.test.js:14`, `tests/ux.test.js:59, 72` | pins three subjects and three start cards | F2 |
| `tests/progresskeep.test.js:152` | part ids of the split lessons are not in `tests/fixtures/micro-parts-pins.json` | D2 |
| `tests/simpler.test.js:75` | `perf.data` is not in `SIMPLER_MODULES` (line 73) | D2 |

Passing without change: the shell tests (once the files are in `SHELL`), `tests/fields.test.js`, `tests/introtext.test.js` (with stand-ins), the question lint.

### 1.2 Seven modules listed as `coming`, three fields, a map of eight places

On top of 1.1: the validator gives the same 7 problems and no new one (so `checkComing`, `checkMap` and the field checks accept this shape), and `npm test` gives the same failures and no new one. The map used `wideLayout` and `phoneLayout` from `maps/layout.js` with rows of 2, 3 and 3 places (phone: rows of two, 58 high).

### 1.3 A phone from before release 0 against `perf.data` progress

Script against the frozen client in `tests/fixtures/perf-w0-client/`. A new phone passes two `perf.data` lessons (one with parts), has boxes, two plans, a medal, a test record and a course title. An old phone syncs, the new phone adds work, the old phone syncs again from its stale session, a fresh new phone pulls the row.

Result: nothing is lost. Lessons, parts, medal, test record, plans, boxes and `courses.perf.title` are all in the row after the stale sync. `titles.perf` is stripped by the old client and comes back on the next new client from `courses.perf.title`. Two paths do lose: an old phone that pushes on hide without pulling (R-2, F9 assertion 6), and a phone **without sync** that is put back on code from before release 0, which loses `courses.perf` at its first load (the rollback floor of design 5.1).

### 1.4 Draft scan

No part in any draft asks only chart questions. Three lessons have a chart question as their only practice question: `perf.dashboards.question`, `dense`, `mislead`. `perf.variation.signals` has 8 recall questions (r4 to r7 appended), which the known notes did not mention.

---

## 2. Rulings

Each ruling: what is decided, why, and what it costs if it is wrong.

**R-1. Release order is the design's.** R1, then W1 to W7 as in section 0. Cost if wrong: none found; a different order would need the link titles in the drafts rewritten.

**R-2. `perf.data` is not bound by the 14 days, but it is bound by the device check.** The 14 days protect the fold ledger (design 5.1, risk 7) and are not needed here: `perf.data` has no alias block, so nothing is folded. The device check is needed: a client from before release 0 drops `courses.perf` at load and pushes its state when the app is hidden without pulling first (`src/app.js:439`), so it can replace the cloud row by one without perf progress. The phone that holds the progress puts it back at its next sync; it is lost for good only when that phone is lost or cleared first. So R1 ships only after Merijn has confirmed for each of his devices that Settings shows `vantage-point-v754` or higher. For other learners the risk stays for any device not opened since 21 Dec; it is accepted and written in the release note of D8. What does change at R1: **the rollback floor becomes real**. Before R1 `courses.perf` is empty, so going back past release 0 loses nothing; after R1 it would lose real progress on a phone without sync. So after R1 a rollback is always a forward release (section 3.3). Cost if wrong: a learner's `perf.data` progress; guarded by the device check and F9. Until Merijn answers Q1, R1 does not ship before 4 Jan.

**R-3. All eight modules are in `MODULES` from R1; seven are `coming: true` with `comingTopics`.** The design says each wave adds "its map place". I rule otherwise for three reasons. (1) Titles: `courseStanding` counts `lessonTotal` = lessons + 4 per coming topic, so with all eight listed the total is 116 from day one (16 + 100, equal to the final 116 lessons). With only the live modules listed the share is taken of a total that grows with each wave, so a title's share threshold is reached early (rank 3 at 12 of 32 lessons with two modules live, against 41 of 116) and stored titles are never lowered. The medal conditions (one bronze, two silver, three gold) still hold, so rank 3 and 4 cannot be earned on one module. (2) The map is drawn and checked once instead of eight times. (3) A wave then only flips one entry from coming to real. Cost: a "coming" look on the course home and the map (F4) and the counts of F11, both shared code with an opus review. Cost if wrong: learners see seven places they cannot open for some weeks; the fallback is to hide coming places with one filter in `zoneGroups`.

**R-4. `pm.perform` is untouched in R1.** `retiring` goes live with W1, as in the design. The foundation only adds a test that fixes the shape `pm.perform` must have after each wave (F10).

**R-5. The waiting folder is an archive, not a queue.** The reworked old bank items already sit in each draft bank (ids in table 6.2). At W1 the three files `banks/pm.perform.{nl,en,blueprint}.js` move as they are to `docs/superpowers/content/drafts/pm.perform-bank-waiting/` and leave `BANKS` and `SHELL`. No wave takes items from that folder. It is deleted after W7. The three files leave `src/content/courses/banks/` in the same commit as `BANKS`, because the bank test compares the folder with the list.

**R-6. The film `pm.field.people` does not "only get the new lesson id".** Design 5.5 item 6 says rewrite the ids. `films/_kit/assert.mjs` refuses that: a field film may only serve lessons of its own field's modules (line 93), and a term must still be the lesson's term at that index (lines 106 to 109). Also the term `pm.perform.tree#0` "KPI-boom" is gone: the draft `perf.kpis.tree` has terms Rekenboom, Logische boom, Teamcijfer. Ruling: at each wave the moved lessons are **removed** from `film-data.lessons`; a scene term of a moved lesson is removed from `scenes[].terms`; in `beats[].say` (the narration) a piece `{ t, k }` that points to a moved lesson becomes the plain string `t`; the pieces in `beats[].seg` (the caption) stay as they are, because the caption text is checked against them and they carry the cue of the drawing. This is a data edit of the film page (`src/content/courses/films/pm.field.people.html`); no spoken line changes, so no re-render. Affected: W1 (tree: 1 scene term, 2 `say` pieces, one per language) and W4 (board, the same). Check: `tests/filmcontent.test.js` green. At W7 the station `pm.perform` leaves `stations`, and in the page's drawing the place `data-module="pm.perform"` loses the class `is-lit` (one class in the markup, no kit change), otherwise the film check fails on "the map lights pm.perform". The rendered film still shows the stop lit: see Q3. Cost if wrong: `tests/filmcontent.test.js` fails, which blocks the push, so it cannot go wrong silently.

**R-7. The other three field films** (`pm.field.portfolio`, `lifecycle`, `it`) draw the pm map with a `pm.perform` place in their rendered picture. Their data needs no edit at any wave (check with `tests/filmcontent.test.js` at W7). Re-rendering is part of Q3. Never block a wave on it.

**R-8. Links to a module that is not live yet are plain names without a lesson title.** At each wave the builder runs the title-link check of step 6 in recipe 6.1, in both directions: links in the new module, and links in live modules that can now name the new one. `eng.industry40.floor` is the one existing link that must change (W4, and its KPI sentence at W1; table 6.2).

**R-9. Seed date.** A block's `seedDue` is the earliest allowed ship day at the time the block is written, and never later than the real push day. W1: `'2027-01-04'`. If a push slips, the date stays.

**R-10. The line "cases are made up" is a fixed line on the start screen of every practice test,** for every module, with no stored flag. The ruling of 22 Dec says "once"; a line that shows once needs a new stored field, and no new stored data is wanted for a sentence. Cost if wrong: one muted line more on a screen.

**R-11. Module levels and tracks** (`level` orders modules inside a track): goals 1, kpis 1 (track `direction`); data 1, variation 2, dashboards 2 (track `data`); rhythm 2, behaviour 3, conversation 3 (track `people`).

**R-12. One assembler script wires every module** (D2). Eight modules joined by hand by cheaper models is eight chances for a dropped lesson. The script is small, lives in `scripts/` (not published) and is checked by the validator and the tests.

**R-14. Size is accepted** (section 8).

---

## 3. Branches, shipping, rollback

### 3.1 Branches

| Branch | From | Holds |
|---|---|---|
| `claude/perf-r1` | the deploy branch | foundation and `perf.data` |
| `claude/perf-w1` ... `claude/perf-w7` | the branch before it | one wave each |

- These branches are pushed to `origin` under their own names. Only `main` and the deploy branch deploy, so nothing goes live. CI (`npm test`) runs on every push. Push after every reviewed task: unpushed work is lost when the machine is replaced.
- Never bump `CACHE` on a perf branch. The integrator bumps it once, in the merge to the deploy branch.
- Once a day the integrator merges the deploy branch into `claude/perf-r1`, and each branch into the next. Expected conflicts: `sw.js` (`SHELL`), `src/content/courses/index.js`, `styles.css`, `src/i18n.js`. Keep both sides.
- Content fixes in `docs/superpowers/content/drafts/` (D1 and the like) may go on the deploy branch directly: `docs/` is not published.
- Agents: at most 5 at once, each in its own worktree, each `Agent` call with an explicit `model`.
- A wave branch may be built before the wave before it is live. Its alias block and `tests/fixtures/alias-shipped.json` are frozen only in the release commit.

### 3.2 Conditions for shipping

Every release:

1. The branch holds the current deploy branch (merged in, no conflict left).
2. `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` green on the merge commit.
3. The browser suites that the deploy runs (micro, look, account, framed, chart) are run once by the integrator on the merge commit, at a time the machine is free. A failed e2e job on the deploy branch stops the deploy but the commit is then already on the branch.
4. The reviews named in the tasks are done and their findings closed; the final branch review (opus) is done.
5. `CACHE` bumped once; the release-0 version line in Settings is how a device is checked afterwards.

Extra for R1: the answer to Q1 (without one: not before 4 Jan 2027); and Merijn has confirmed for each device that Settings shows `vantage-point-v754` or higher, with the date per device in the v16 notes. This is the same check wave 1 asks for, done once.

Extra for W1: 4 Jan 2027 or later; R1 is live; the device check above covers this wave, and a device added since is checked the same way.

Extra for every wave: the wave before it is live for at least one day and Merijn has opened the app once on it (a look at the new module and at the perf due pile); the content checks of table 6.2 are done (bill 35.592 before W6, the Autoriteit Persoonsgegevens page before W7, the funnel plot before W3).

For R1 and every wave the rollback of 3.3 has been tried in a scratch worktree, with `npm test` and the validator green.

### 3.3 Rollback

R1 as built (dry run 23 Dec, no conflict, tests and validator green): `git revert 1601c9515 e1eacb0c1 f4743a3f0 515f57d67 c9b36ca68 3fbbd307d db0247081`, then a new `CACHE` and `VERSION`. A later commit that touches the generated perf.data files goes in front of this list.

Never by putting old code back. Always a new commit with a new `CACHE`.

| Release | Rollback |
|---|---|
| R1 | A new commit that reverts the commits of D2, D3 and D5 (`git revert`, no hand edits), so the tree is the tested foundation state: all eight modules `coming`, `perf.data` out of `BANKS`, its bank, lesson and picture files gone from the tree and from `SHELL`. Learners keep their progress in `courses.perf`; it is hidden until the module returns. Never remove the perf modules from `MODULES` and never go back past release 0. To make this possible D2's generated files and hand steps are one commit, D3 one, D5 one (a later commit that touches the wired files is reverted with them). Before D8 the integrator makes this revert once in a scratch worktree and runs `npm test` and the validator; both must be green, and that is a release condition. |
| W1 to W7 | A new commit that reverts the wave's merge on the deploy branch (`git revert -m 1`), then one hand edit: the wave's block stays in `tests/fixtures/alias-shipped.json` with `withdrawn: true`. That puts the module back to `coming` and out of `BANKS` and `SHELL`, puts the moved ids and lesson bodies back in `pm.perform`, and takes the block out of `ALIAS_WAVES`. The copies under the new ids stay in the data and are hidden. The same dry run as for R1 is a release condition of every wave. A second try ships the same block again, byte for byte: remove `withdrawn: true` and revert the revert (design 3.4 rule 1 and 8.1). A block with other targets is only for a wrong mapping and is an owner decision. |

The release guard F1 fails when a rollback is half done (module live without its block, a block without its module, or a bank left behind for a module that is not live).

---

## 4. Foundation (branch `claude/perf-r1`)

Tasks that may run side by side carry the same group letter and touch different files. Order: group A first, then B, then C. F1 is red until F2 lands, so the two merge together. F4 merges after F3 (its tests use the perf map).

| Task | Group | Files | Builder | Reviewer |
|---|---|---|---|---|
| F1 Release guard | A | `tests/perf-release.test.js` | sonnet | opus |
| F2 Index: eight modules, three fields | A | `src/content/courses/index.js`, `tests/perf-subject.test.js`, `tests/tour.test.js`, `tests/ux.test.js`, `tests/fields.test.js`, `tests/breadth.test.js` | sonnet | sonnet |
| F3 Map | B (after F2) | `src/content/courses/maps/perf.js`, `maps/index.js`, `sw.js` | sonnet | sonnet |
| F4 "Coming" on the course home and the map | B (after F2) | `src/ui/coursehome.js`, `src/ui/subjectmap.js`, `src/i18n.js`, `tests/perf-coming-ui.test.js` | sonnet | opus (`mapSvg` serves the film kit) |
| F5 Four tabs, four cards, zone colours | C (after F3, F4) | `styles.css`, `e2e/look.mjs` | sonnet | sonnet |
| F6 Chart questions cannot break a quiz | A | `src/ui/flashquiz.js`, `src/ui/lesson.js`, `tests/chartquiz.test.js` | sonnet | opus (shared code) |
| F7 Bank test with pictures; charts resolve | A | `tests/bank.test.js`, `tests/perf-charts.test.js` | haiku for the one-line change in `bank.test.js`, sonnet for the new test | sonnet |
| F8 "Cases are made up" line | A | `src/ui/practicetest.js`, `src/i18n.js`, `tests/practicetest-madeup.test.js` | sonnet | sonnet |
| F9 Old client against `perf.data` progress | A | `tests/perf-oldclient.test.js` (add tests only) | sonnet | opus (sync and storage) |
| F10 The shape of `pm.perform` after each wave | A | `tests/fixtures/pm-perform-at.js`, `tests/perf-retiring-real.test.js` | sonnet | opus |
| F11 Standing and Progress with coming modules | B (after F2) | `src/ui/standing.js`, `src/core/course.js` (`courseSummary` only), `tests/perf-coming-count.test.js` | sonnet | opus (shared code) |

F4 and F8 both edit `src/i18n.js`: F8 adds its two keys next to `testRules`, F4 next to `moduleComing`; the integrator merges.

Command for every task: `npm test` (expected: only the tests of this task change from fail to pass; no other test changes), then `node src/content/courses/validate.js` (expected after F2 and F3: "validate: all content checks passed").

### F1. Release guard

A test that ties three things together, so that a release or a rollback cannot be half done.

Write `tests/perf-release.test.js`. It reads `ALIAS_WAVES`, `tests/fixtures/perf-alias-plan.json` (rows `{ wave, module, old, new }`), `MODULES`, `FIELDS` and `BANKS`. It asserts:

1. For every plan row: the module is not `coming` **exactly when** a block for that module is in `ALIAS_WAVES`. Today: no block, all seven are coming.
2. For every plan row whose block is shipped: `old` is not in `pm.perform.lessons`, the block's own target for `old` is in the module's `lessons`. Otherwise: `old` is in `pm.perform.lessons`.
3. `pm.perform` has `retiring: true` exactly when `ALIAS_WAVES` has at least one block; `pm.perform` is absent from `MODULES` exactly when all seven wave blocks are in.
4. `perf.data` is in `MODULES` and no plan row names it.
5. The eight perf module ids are exactly `perf.goals, perf.kpis, perf.data, perf.variation, perf.dashboards, perf.rhythm, perf.behaviour, perf.conversation`.
6. Every id in `BANKS` is a module in `MODULES` that is neither `coming` nor `retiring`. Failing case: a copy with `perf.kpis` coming and `'perf.kpis'` in the bank list must be reported.

Each assertion has a failing case built from a copy of the lists (for example: a copy of `MODULES` with `perf.kpis` not coming and no block must be reported). Write the checker as a function `releaseProblems(waves, modules, plan, banks)` inside the test file so the failing cases can call it. Before F2 lands, assertions 4 and 5 fail; that is the expected red.

### F2. Index: eight modules, three fields

`src/content/courses/index.js`:

- Eight entries with `subject: 'perf'`, in this order in the file: goals, kpis, data, variation, dashboards, rhythm, behaviour, conversation. Tracks and levels: R-11. In F2 **all eight are `coming: true`** (`topics: []`, `lessons: []`, `questions: {}`, `comingTopics` as below); D2 flips `perf.data`.
- Three `FIELDS` entries, no `film`: `perf.field.direction` ("Direction" / "Richting", modules goals, kpis), `perf.field.data` ("Data and decisions" / "Data en besluiten", modules data, variation, dashboards), `perf.field.people` ("People and rhythm" / "Mensen en ritme", modules rhythm, behaviour, conversation). Blurbs: one sentence each, written by the builder, reviewed.
- Module blurbs: one sentence per language saying what the module is about; no "coming" wording in the blurb (the screen says that).

Titles and coming topics (id: en / nl):

| Module | Title en / nl | Topics in path order |
|---|---|---|
| `perf.goals` | Goals and targets / Doelen en targets | goal: A goal people reach / Een doel dat mensen halen; cascade: Cascading goals / Doelen door de organisatie; ogsm: OGSM: strategy on one page / OGSM: strategie op één pagina; okr: OKR: objectives and key results (both); execution: 4DX: the four disciplines / 4DX: de vier disciplines |
| `perf.kpis` | Indicators that steer / Indicatoren die sturen | few: The few that matter / De paar die tellen; lead: Leading and lagging / Voorlopend en achterlopend; tree: From goal to indicators / Van doel naar indicatoren; define: Defining an indicator / Een indicator definiëren |
| `perf.data` | Data you can steer on / Data waarop je kunt sturen | collect: Collecting data / Gegevens verzamelen; trust: Can you trust the number? / Kun je het cijfer vertrouwen?; source: Where does the number come from? / Waar komt het cijfer vandaan?; shape: What one number hides / Wat één cijfer verbergt |
| `perf.variation` | Variation and decisions / Spreiding en besluiten | signal: Signal and noise / Signaal en ruis; compare: Fair comparisons / Eerlijk vergelijken; decide: From number to decision / Van cijfer naar besluit |
| `perf.dashboards` | Dashboards and decisions / Dashboards en besluiten | decisions: Decisions first / Eerst het besluit; charts: Choosing the chart / De juiste grafiek; notation: One visual language / Eén beeldtaal; board: The board in use / Het bord in gebruik |
| `perf.rhythm` | Rhythm and reviews / Ritme en overleg | cadence: The rhythm of reviews / Het ritme van overleggen; daystart: The daily start / De dagstart; review: The monthly and quarterly review / De maand- en kwartaalreview |
| `perf.behaviour` | Behaviour and incentives / Gedrag en prikkels | target: When a number becomes a target / Als een cijfer een target wordt; reward: Rewards and recognition / Belonen en waarderen; red: Getting red on the table / Rood boven tafel |
| `perf.conversation` | The conversations / Gesprekken over prestaties | talk: The performance conversation / Het prestatiegesprek; feedback: Feedback on results / Feedback op resultaat; hold: Agreements and holding people to them / Afspraken en aanspreken |

Tests to change first (values):

- `tests/perf-subject.test.js:22`: `shownSubjects()` deep-equals `['eng', 'pm', 'speak', 'perf']`; `homeSubject({ subject: 'perf' })` equals `'perf'`. Line 32: start cards for a default state `['speak', 'eng', 'pm', 'perf']`; `shownTabs()` ids `['speak', 'eng', 'pm', 'perf']`; the subject bar has 4 tabs; `tourModel(null)` ids `['speak', 'eng', 'pm', 'perf']`. Line 44: `openers.perf.js` has keys only for perf modules that are not coming (in F2: still `{}`; write the assertion in that general form so D3 needs no change here). The `modulesAt(1)` assertions stay.
- `tests/tour.test.js:14`: `['speak', 'eng', 'pm', 'perf']`. The tour counts for perf: `modules` 8, `lessons` = sum of `lessons.length` (0 in F2, 16 after D2), `hasMap` true after F3 (until then leave perf out of the `for` loop that checks maps).
- `tests/ux.test.js:59`: `['speak', 'eng', 'pm', 'perf']`; the perf card for a default state has `reason` `'lesson'` only after D2, so in F2 assert just the subject list and `done === false`. Line 72: suggested `[true, false, false, false]`; `[[true, false], [false, true], [false, false], [false, false]]`; the "all done" case adds `perf: { lessons: {}, sessions: [...] }`.
- New in `tests/perf-subject.test.js`: the sum of `lessonTotal(m)` over the perf modules is 116 with the F2 index (no lessons yet, 29 coming topics × 4). This is the total the titles are taken of (`courseStanding` in `src/core/flair.js`, not exported). It stays 116 after every release.
- `tests/fields.test.js`, `tests/breadth.test.js`: add the perf fields where the tests list fields by hand; do not touch the `pm.perform` lines (line 22 and 25 change at W7).

Until F3 lands the validator reports "module ... has no place on the map" for perf or accepts a subject without a map; either way F2 and F3 are merged together before `validate.js` must be green.

### F3. Map

`src/content/courses/maps/perf.js`, built with `wideLayout` and `phoneLayout` from `maps/layout.js` the way `maps/pm.js` does it, registered in `maps/index.js`, added to `SHELL`.

- Three zones in the order direction, data, people; labels are the field titles.
- Wide: one row per zone, places of 104 high. Phone: rows of two, 58 high; the third place of a three-place zone gets its own row.
- Draw names (all exist in `MAP_OBJECTS`): goals `gate`, kpis `dashboard`, data `server`, variation `board`, dashboards `dashboard`, rhythm `whiteboard`, behaviour `desk`, conversation `handshake`.
- No new drawing, no painting. If Merijn later wants a painted map, that is a separate request and never blocks.

Check: `node src/content/courses/validate.js` (`checkMap`: every module has a place, at least 44 px at 390, inside its zone, no overlap). This layout passed in the scratch run.

### F4. "Coming" on the course home and the map

Today a coming module on a mapped course home is a row with "0 of 0" and a place that opens a screen which sends the learner straight back (`modulescreen.js:114`). Speaking already has a coming look in `home.js:241` (`module-coming`, string `moduleComing`).

Behaviour to build:

- `coursehome.js`: in the tracks list a coming module is a plain block (not a `details`, not a button): title, blurb, the `moduleComing` text, and its coming topic titles as a muted list. Reuse the class `module-coming`.
- `subjectmap.js` `mapSvg`: a place whose module is coming gets the class `coming` on its group and is not a button: no `role`, no `tabindex`; and `fire` in `subjectMap` returns without calling `onPlace` when the place has the class `coming` (the click and key handlers sit on the wrapper). Its accessible name is the module title plus the `moduleComing` text. `mapProgress` gives a coming module `{ done: 0, total: 0, label: t('moduleComing') }`. Zone progress counts only modules that are not coming. `mapSvg` gets one new option `modules = MODULES`, used only to look up titles and `coming`; no caller passes it except the test.
- `mapSvg` is called by the film kit. A map without coming modules must give **byte-identical** output to today's.
- All text through `textContent` or the existing escaping of `mapSvg`; module titles come from the index, never from stored data.

Tests first, `tests/perf-coming-ui.test.js` (fakedom, as `tests/perf-retiring-ui.test.js`):

1. `mapSvg` for the `eng` map equals the output on the commit before (store a hash of today's output, both languages, as constants in the test; the pm map is already pinned in `tests/mapphone.test.js`).
2. With the perf map and the F2 index: 8 places; the places of coming modules have the class `coming` and no interactive attribute; after flipping one module in a copy of the list (passed as `modules`), exactly that place is interactive; a click and an Enter key on a coming place do not call `onPlace`.
3. The course home for perf renders no `details` and no button for a coming module, and its text includes the Dutch `moduleComing` string.
4. `mapProgress(...).zones['perf.field.data']` counts only live modules.
5. `nextLesson`, `pickableModules` and "Your next step" for perf never return a coming module (with F2 alone: no next step; the home shows the map and the list and does not throw); an event whose stored topic is a coming module gives no next step for it.

### F5. Four tabs, four cards, zone colours

- `styles.css`: `.subject-map .z-direction`, `.z-data` get a zone colour from the existing variables; `perf.field.people` shares the class `z-people` with the pm field (the class is the last part of the field id), which is fine. A `.map-obj.coming` / place `.coming` look: lower contrast, dashed outline, still at least 3:1 against the background. Four tabs fit at 390 px without wrapping or shrinking the icon below 44 px touch height.
- `e2e/look.mjs`: add one step that opens the perf course home at 390 px and at desktop width. The builder does **not** run browser suites; the integrator runs `look` once before release (3.2).
- A node test cannot see pixels. Pin what can be pinned in `tests/perf-coming-ui.test.js`: the subject bar has 4 tabs each with an icon and a label, and `styles.css` holds the three selectors.

### F6. Chart questions cannot break a quiz

From `docs/superpowers/content/reviews/chart-stage2-review.md`, R3 and R2.

- R3: when the picture file did not load, `lesson.js` drops chart questions; a list that becomes empty makes `renderQuiz` throw outside the reel. Fix: a part or quiz whose questions are all dropped is skipped as "nothing to ask" (the part counts as read, not as failed, and no progress record is written for a question that was not asked). No lesson in the eight drafts has a part with only chart questions, but `perf.dashboards.question`, `dense` and `mislead` have a single practice question that is a chart.
- R2: after "Verder" the focus falls to the body. In `next()` of `src/ui/flashquiz.js`: when the active element is the body or is no longer in the page, focus the new `.quiz-q` (give it `tabindex="-1"`). Do not move focus when it already sits inside the quiz.

Tests first, `tests/chartquiz.test.js`: (1) a quiz of one chart question with pictures `{}` does not throw and calls the done callback with nothing asked and nothing wrong; (2) a quiz of one chart and one mc question asks one question; (3) after `next()` with focus on body, `document.activeElement` is the `.quiz-q` of the new question; (4) after `next()` with focus on a button inside the quiz that still exists, focus is unchanged; (5) a failed picture load writes nothing to `courseReviews` for the chart slot.

### F7. Bank test with pictures; charts resolve

- `tests/bank.test.js:272`: pass the module's pictures as the fourth argument of `checkModuleBank` (load them with `loadPictures`, as `bankProblems` in `validatebank.js` does). Full text of the change goes in the haiku brief; the check that must pass is this test, green on the deploy branch as it is today.
- New `tests/perf-charts.test.js`: for every live module, every `chart` id used by a lesson question or a bank item is a picture of kind chart in `pictures/<module>.js`; and when a module uses any picture, `src/content/courses/pictures/<module>.js` is in `SHELL`. With no chart content live today the test passes on an empty set; add one synthetic failing case (a lesson question naming a chart that is not there must be reported).

### F8. "Cases are made up" line

`src/ui/practicetest.js`, the intro card built near line 170 (class `test-intro`): one muted line under the rules line. New i18n key `testMadeUp`:

- nl: "De situaties in de toets zijn verzonnen, ook de bedrijven, mensen en cijfers daarin."
- en: "The situations in the test are made up, and so are the companies, people and numbers in them."

Test: the intro card of a topic test, a level test and a final test each hold the line once, in both languages; the "coming" card (line 130) does not.

### F9. Old client against `perf.data` progress

Add to `tests/perf-oldclient.test.js`, with the helpers already there (`client`, `sync`, `newWorld`) and a module list in which `perf.data` is live (a copy with a synthetic live `perf.data` of two lessons, as `planModule` in `tests/fixtures/perf-waves-synthetic.js`; D5 switches it to the real `MODULES`).

State to build on a new client: two passed lessons (one with a `parts` record), boxes `nl|perf.data.record#r0` and `nl|perf.data.routine#r0`, two valid plans, medal `{ tier: 'bronze' }` for `perf.data`, a test record `perf.data/level/1` (best 80, last 80, attempts 1, a `lastDay`), `courses.perf.title` and `titles.perf` at rank 2.

Assert, in every order of (new syncs, old syncs, new adds work, old syncs from its stale session, a fresh new client pulls), over the seeds in `SEEDS`:

1. The cloud row keeps both lessons with `passed` and `parts`, both boxes, both plans, the medal, the test record and `courses.perf.title`.
2. The fresh new client ends with all of those and with `titles.perf` rank 2.
3. The old client's own state after load has no `courses.perf` and its row has no key a w0 row would not have (the existing security assertion in `sync`).
4. Nothing appears twice: plans by id, lessons by id, one box per slot.
5. A hostile row: `courses.perf.lessons` with `__proto__`, a lesson id of 5,000 characters, a `parts` that is a string, a plan whose `text` is `<img src=x onerror=alert(1)>`: the new client loads without throwing, keeps no prototype key, drops the malformed `parts`, and the plan text is stored as text (rendering is covered by the existing no-innerHTML tests).
6. The push on hide. The old client loads again from its own storage (a restart on old code) and pushes `syncable(state)` straight to the cloud, with no pull (this is `app.cloud.push(app.state)` on `visibilitychange`; write a helper `hidePush(dev, world)` next to `sync`). Assert what really happens: the row has no `courses.perf`; a fresh new client that pulls now has no `perf.data` lessons; after the new client that holds the progress syncs once, the row and a fresh client have everything of assertion 1 again. This test pins the known gap so nobody reads F9 as "an old phone can never hurt".

The scratch run of 1.3 passed 1 to 3 for one order; this task makes it a kept test over all orders.

### F10. The shape of `pm.perform` after each wave

`tests/fixtures/pm-perform-at.js` exports `pmPerformAt(shipped)`, where `shipped` is the set of wave numbers whose module block is in the table (blocks with a number as `wave`; fix blocks are not counted). Given the frozen copy of today's entry (its 16 lesson ids in order and `questions`) it returns: empty set, the entry unchanged; otherwise `retiring: true`, no `topics`, `lessons` and `questions` without the ids of the shipped waves (from `perf-alias-plan.json`), order kept; all seven shipped, `null`.

`tests/perf-retiring-real.test.js`:

1. With `shipped` read from `ALIAS_WAVES`: the real `pm.perform` entry has the same `lessons`, `questions`, `retiring` and (no) `topics` as `pmPerformAt(shipped)`; with all seven it is absent. Today the set is empty. Failing cases on copies: waves 1, 2, 4, 5 shipped and 3 withdrawn must want `pm.perform.signals` in the entry; a fix block does not change the result.
2. For the sets {1}, {1,2}, ... {1..6} and {1,2,4,5}, on a copy of `MODULES` with `pmPerformAt(set)` and `BANKS` without `pm.perform`: `checkRetiring` reports no problem for the entry; `pickableModules`, `nextLesson`, `medalFor`, the look-back and the level-up do not return or count the retiring module; `titleFor` for pm does not count it.
3. For the set {1} on the same copy: `openers.pm.js` filtered of keys starting `pm.perform/` passes `checkOpeners`; with the four keys left in, the validator reports them (so W1 knows it must delete them).

### F11. Standing and Progress with coming modules

Today both count a coming module as finished: the mountain on the course home (`standing` in `src/ui/standing.js`) and "modules owned" on the Progress screen (`courseSummary(...).tracks`).

- `standing`: `lessonsTotal` is the sum of `lessonTotal(m)` over the subject's modules (import from `src/content/courses/index.js`), so Prestaties is 116 from R1. A coming module counts as open at every level, so the level cannot pass a level in which a module is still to come.
- `courseSummary`: a coming module is left out of `owned` and of `total` in its track.
- Subjects without a coming module give the same result as today.

Tests first, `tests/perf-coming-count.test.js`: with the F2 index and an empty state `standing` for perf is `{ level: 0, lessonsDone: 0, lessonsTotal: 116 }`; on a copy of the list in which `perf.data` is live with its 16 lessons, all passed, it is `{ level: 0, lessonsDone: 16, lessonsTotal: 116 }`; with the F2 index `courseSummary` for perf has `owned` 0 in every track; for `eng` and `pm` both functions return what they return on the commit before (pin the values).

---

## 5. `perf.data` (branch `claude/perf-r1`, after the foundation)

| Task | Group | Builder | Reviewer |
|---|---|---|---|
| D1 Content fixes in the drafts | A | sonnet | sonnet |
| D2 Assembler script and the wired files | A (script), then after D1 (run) | sonnet | opus for the script and the index entry (later modules depend on it) |
| D3 Intro text, openers, link names | B (after D2) | sonnet | sonnet |
| D5 Content tests for the wired module | B (after D2) | sonnet | sonnet |
| D6 Shell, size, full checks | C | integrator | n/a |
| D7 Final review of the branch | C | opus | n/a |
| D8 Release | C | integrator | n/a |

### D1. Content fixes in the drafts

Files: `docs/superpowers/content/drafts/perf.data/*.{nl,en}.js` only. Read `docs/superpowers/content/writing-checklist.md`.

1. Percentile: remove the term entry from `perf.data.mix` in both languages; `summary` keeps it.
2. The five select-all items of 1.1: spread the wrong options between the right ones; same order in nl and en; the answer indexes follow. No slot changes kind or index.
3. Terms that do not occur in their lesson's teach text. `linkTerms` (`src/core/course.js:931`) matches the term plus the endings s, es, en, e, n, 's. For each: use the term once, literally, in a teach block of that lesson (preferred), or rename the term to the wording the text already uses. Do not delete a term to make the test pass.
   - en: `routine` "Trial shift"; `method` "Automatic measuring"; `burden` "Recording burden", "Process owner", "Compulsory record"; `goodenough` "Action line"; `reconcile` "Leading source"; `corrections` "Closing moment", "Trace"; `blindspot` "Break".
   - nl: `routine` "Redenenlijst", "Proefdienst"; `method` "Automatisch meten"; `burden` "Registratielast", "Proceseigenaar", "Verplichte registratie"; `goodenough` "Actiegrens"; `reconcile` "Leidende bron"; `corrections` "Sluitmoment", "Spoor"; `summary` "Openstaand geval"; `blindspot` "Breuk".
4. `collect.README.md` holds two picture tables that exist only as text in the README. Write them as a real file `collect.pictures.js` in the same shape as `trust.pictures.js`.
5. Links (R-8): `method` part `stop` names "choosing KPIs" → plain "de module Indicatoren die sturen" / "the module Indicators that steer", no lesson title; `ratings` names the gaming lesson → plain "de module Gedrag en prikkels" / "Behaviour and incentives"; `shape` already uses the plain name "Spreiding en besluiten".

Check: D2's run plus `node src/content/courses/validate.js` shows 0 problems for `perf.data`; `tests/coursecontent.test.js` and `tests/selectallorder.test.js` green. The reviewer reads every changed question in both languages and confirms no entry was added to `tests/fixtures/selectall-order-pending.json`. The reviewer also answers, from the drafts: for bank items b10 and b26 (the two with a `close` answer), does the item's lesson reject what the bank calls "also defensible"? Does each of the 9 chart items still make sense from the text alternative alone (`chartText` leaves out the axis title; `perf.variation/decide.README.md`)? Findings go back to the writer.

### D2. Assembler script and the wired files

`scripts/perfwire.mjs`, run as `node scripts/perfwire.mjs <module>` (for example `perf.data`). It is a build tool: not in `SHELL`, not imported by the app.

Input: a table inside the script, per module: the topic order, per topic its four lesson ids in level order (Basis, Werkkennis, Gevorderd, Expert), and the list of draft files to read lessons and pictures from. The lesson ids and their order are the "Lessons" rows of 6.2 and, for `perf.data`, the list under "Expected numbers" below; the script finds each id in whichever file holds it. For `perf.data`: topics collect, trust, source, shape; lesson files `<topic>.{nl,en}.js`; pictures `collect.pictures.js` (from D1), `trust.pictures.js`, `source.pictures.js`, `shape.pictures.js`, `bank.pictures.js`.

Output files:

- `src/content/courses/perf/<slug>.nl.js` and `.en.js`: `export default { lessons: [...] }`, lessons in topic order and inside a topic in level order 1 to 4.
- `src/content/courses/pictures/<module>.js`: all pictures of the module and its bank; the script stops with an error on a picture id used twice.
- `src/content/courses/banks/<module>.{nl,en,blueprint}.js`: copies of the draft bank files.
- `docs/superpowers/content/drafts/<module>/wiring.json` (a report, not shipped): the `MODULES` entry to paste (`topics` with `levels`, `lessons`, `questions` = number of recall questions per lesson, `parts` where the index holds them; look at a split live module such as `eng.gridbasics` for the exact fields), the part ids per lesson for `tests/fixtures/micro-parts-pins.json`, the `SHELL` lines, and the byte size of each output file raw and gzip.

The script stops with an error when: nl and en differ in lesson ids, order, number of recall, practice or pre questions, question kinds or part ids; a topic does not list exactly four ids; a listed id is in no draft file or in two; a lesson in the draft files is in no topic.

By hand after the run (the builder pastes from `wiring.json`; the generated files and these steps are one commit, apart from the script and its test):

- `index.js`: `perf.data` loses `coming` and `comingTopics`, gets the entry; title and blurb stay.
- `src/content/courses/banklist.js`: `'perf.data'` in `BANKS`.
- `sw.js` `SHELL`: 6 lines for `perf.data` (2 lesson files, 1 picture file, 3 bank files); `maps/perf.js` came in F3.
- `tests/fixtures/micro-parts-pins.json`: the 16 lessons with their part ids (append only).
- `tests/simpler.test.js:73`: `'perf.data'` in `SIMPLER_MODULES`.
- `tests/perf-subject.test.js`, `tests/ux.test.js`, `tests/tour.test.js`: the values F2 left open (perf card `reason` `'lesson'` with `moduleId` matching `/^perf\./`; tour `lessons` 16).

Expected numbers for `perf.data`: 16 lessons; recall per lesson: record 4, routine 5, method 4, burden 4, error 4, twoway 4, goodenough 5, ratings 5, path 4, extract 4, reconcile 5, corrections 4, average 4, summary 4, mix 5, blindspot 5; 24 pictures; bank 43 items of which 9 chart items.

The opus reviewer compares the level order of every topic with the four-level lines of the topic's README.

Tests first: `tests/perfwire.test.js` runs the script's pure functions on a tiny made-up draft folder under `tests/fixtures/perfwire/` (two topics, eight lessons) and asserts each stop condition above with a failing case, and that running twice gives the same bytes.

### D3. Intro text, openers, link names

One commit.

- `src/content/courses/introtext.js`: entry `perf.data`, 2 paragraphs per language (about, route), each 60 to 520 characters, no " - " dashes; the route paragraph names all four topic titles in path order, exactly as in the index.
- `src/content/courses/openers.perf.js`: 12 openers, keys as in `openers.pm.js` (`perf.data/<topic>` per level 2, 3, 4). Rules of `checkOpeners`: 2 to 4 sentences, at most 320 characters, no colon, names the level word (Werkkennis / Working knowledge, Gevorderd / Advanced, Expert), the same number of sentences in nl and en, no lesson ids; and `tests/openers.test.js:89`: the openers of a subject must not all begin or end alike.
- Each opener says what this level adds over the one below; take it from the topic README's four-level lines.

Check: `tests/introtext.test.js`, `tests/openers.test.js`, the validator. Review: a sonnet reviewer with the writing checklist, both languages.

### D5. Content tests for the wired module

One commit. In `tests/perf-oldclient.test.js` the F9 cases use the real `MODULES` from here on. Add `perf.data` cases only where a test lists modules by hand; most content tests loop over `MODULES`. New, in `tests/perf-content.test.js`:

1. Every `perf.data` lesson id starts with `perf.data.` and the module's lessons file is found by `loadModule('perf', 'perf.data', lang)` for nl and en with 16 lessons.
2. No `perf.data` lesson id, slot or bank id equals or is a prefix of any id in `perf-alias-plan.json` (new ids of later waves), so a later fold cannot land on a `perf.data` record.
3. The bank holds no lesson question: already enforced by the validator; assert `bankProblems` for `perf.data` is empty.

### D6. Shell, size, full checks (integrator)

Merge the deploy branch in; `npm test`; `node src/content/courses/validate.js`; commit; `bash scripts/shellcheck.sh`. Compare the sizes in `wiring.json` with section 8 (expected for `perf.data`: about 515 kB raw, about 147 kB gzip). Run the browser suites micro, look and chart once.

### D7. Final review (opus)

Whole branch against this plan; points: sections 2, 3 and 7.

### D8. Release (integrator)

Conditions 3.2, including the rollback dry run of 3.3. Merge into the deploy branch, bump `CACHE`, the three checks, push. Then: open the live app, check the version line, open the perf tab, pass one part of `perf.data.record`, start a practice test. Write the release in the v16 notes (date, cache name, "rollback floor is now real", and that a device not opened since 21 Dec can still drop perf progress from the cloud row until the phone that holds it syncs), add the ledger lines, ask Merijn to open the app on each device.

---

## 6. Recipe for each later module

### 6.1 The fixed steps

One branch per wave (3.1). Steps 1, 2 and 5 can run side by side; then 3; then 4 and 6; then 7 to 9.

| Step | What | Builder | Reviewer |
|---|---|---|---|
| 1 | **Draft checks.** Run `node scripts/perfwire.mjs <module>` and the validator on the branch with the module wired locally; fix what it reports in the drafts (duplicate terms, select-all order, terms not in the teach text, as D1). Do the module's content checks from table 6.2 | sonnet | sonnet |
| 2 | **Intro text and openers** as D3 (openers: topics × 3 levels). Blurb stays | sonnet | sonnet |
| 3 | **Wire.** As D2's hand steps: flip the entry from coming to real, `BANKS`, `SHELL`, part pins, `SIMPLER_MODULES`. Moved lessons keep their pinned recall slots at the same index; `tests/perf-content.test.js` ("a pin is found through the alias") must find all pins with the real block | sonnet | opus |
| 4 | **Alias block.** Append the block of table 6.2 to `ALIAS_WAVES`, the same block to `tests/fixtures/alias-shipped.json`, the retyped slots to `tests/fixtures/micro-retyped-slots.json` with a reason. `pm.perform`: moved ids out of `lessons` and `questions`, lesson bodies out of `pm/perform.{nl,en}.js`. F1 and F10 must be green with the new block. Tests pinned to the empty table change as listed below the table | sonnet | opus |
| 5 | **Films and links** from table 6.2; film data per R-6 | sonnet | sonnet; opus if `films/_kit` is touched (it should not be) |
| 6 | **Title links.** Script or grep: every lesson or module title quoted in running text of a live module still exists exactly (old `pm.perform` titles: only `eng/industry40` and `introtext.js` quote them today). Links inside the new module to modules that are live get the exact title; to modules not yet live, the plain module name (R-8). Go back through the modules already live for links that can now name this module (list per module in 6.2) | sonnet | sonnet |
| 7 | **Design tests with the real block.** A new file `tests/perf-real-wave.test.js` runs section 9 of the design with `ALIAS_WAVES` and `MODULES` as they are, on the wave's rows of `tests/fixtures/perf-before.json`. `tests/perf-wiring.test.js`, `tests/perf-oldclient.test.js` and `tests/fixtures/perf-waves-synthetic.js` are not edited: they keep the withdrawn block and the fix block that the real table does not have (design 5.5 item 7). Values: every moved lesson's `passed`, `perfect` and parts are under the new id and still under the old; every carried slot has the old box and due date; every seeded slot is box 1 due `seedDue` only where the old slot had an entry; nothing new in the row | sonnet | opus |
| 8 | **Final branch review** | opus | n/a |
| 9 | **Release** as D8, conditions 3.2, rollback 3.3; the merge into the deploy branch is a merge commit (`--no-ff`) | integrator | n/a |

Tests that are pinned to the empty table change at W1 (step 4), and only like this: in `tests/perf-table.test.js` `assert.deepEqual(ALIAS_WAVES, [])` becomes "the wave numbers in `ALIAS_WAVES` are those of the fixture's blocks without `withdrawn`" (the first assertion of that test already compares the bytes); in `tests/perf-content.test.js` test 20 `waiting.length` equals 16 minus the plan rows of the shipped waves; in `tests/perf-alias.test.js` ("an empty table leaves the state alone") keep `F(BEFORE.state, [])` and drop the line `F(BEFORE.state)`, which is true only of an empty real table; the first test of `tests/perf-wiring.test.js` passes `[]` as the table and today's frozen module list explicitly, and its title says so. No assertion is deleted. The opus reviewer of step 4 checks these four by name. The v13 pin test in `tests/progresskeep.test.js` also fails on the block alone and goes green when the module is wired.

W1 adds to step 4: `retiring: true` on `pm.perform`, `topics` removed, `'pm.perform'` out of `BANKS`, the three bank files moved to `docs/superpowers/content/drafts/pm.perform-bank-waiting/` and out of `SHELL`, the four `pm.perform/*` openers deleted from `openers.pm.js`, the intro text of `pm.perform` kept. `checkRetiring` and F10 decide when this is complete. `introtext.js` for `pm.perform`: the route paragraph names topic titles; with no topics the test no longer asks for them, so shorten it to one "about" paragraph plus one sentence that the lessons are moving to Prestaties.

W7 adds to step 4: `pm.perform` out of `MODULES`, `FIELDS` (`pm.field.people.modules`), `maps/pm.js` (the wide place and the phone row; the phone row `[['pm.outside','desk'],['pm.perform','dashboard']]` becomes a row of one), `introtext.js`, `SHELL` (`pm/perform.{nl,en}.js`); `tests/fields.test.js:22`, `tests/breadth.test.js:25`, `tests/mapphone.test.js` (the four hashes of the pm map and the count of 20 places change with the map), `e2e/smoke.mjs` near lines 3390 and 3670 (find by the text `pm.perform`; line numbers will have moved); the waiting folder deleted. `checkMap` for pm must pass with the place gone.

### 6.2 Specifics per module

**W1 `perf.kpis`**

| | |
|---|---|
| Alias block | `{ wave: 1, module: 'perf.kpis', seedDue: '2027-01-04', lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', 'pm.perform.kpicard': 'perf.kpis.kpicard', 'pm.perform.strategymap': 'perf.kpis.strategymap' }, slots: { 'pm.perform.tree': { r0: { seed: 'r0' } }, 'pm.perform.strategymap': { r0: { seed: 'r0' } } } }` |
| Seeds | `tree#r0`, `strategymap#r0` |
| Retyped fixture | `pm.perform.tree#r1` (keeps its box) |
| Appended, other | `steer#r4` appended (questions: steer 5); `steer#r1` carries `lintOk`; tree and strategymap have a fourth practice item; kpicard level 3 → 2 |
| Lessons | few: steer 5, choose 5, basket 5, prune 5; lead: chain 4, findlead 5, predict 5, activity 5; tree: drivers 4, tree 4, shape 5, strategymap 4; define: meaning 4, kpicard 4, change 5, dictionary 5 |
| Draft files | lessons in `few`, `lead`, `define`, `tree` and `old` (`old` holds the four moved lessons; the script places each in its topic by id); pictures `pictures.{basis,few,lead,old,tree}.js`, `bank.pictures.js` |
| Bank | 45 items, 2 charts; `close`: b27. Old b1 to b10 are in the draft under the same numbers (b1 findlead, b2 b3 steer, b4 b5 tree, b6 b7 kpicard, b8 change, b9 b10 strategymap) |
| Film | `pm.field.people.html`: remove the four moved ids from `lessons`; remove the scene term `pm.perform.tree#0`; the 2 `say` pieces with that `k` become plain strings; `seg` stays (R-6) |
| Links | `eng.industry40` (nl, en): "Hoe je elke KPI zo definieert dat niemand discussieert, staat in Sturen op prestaties." → name the subject Prestaties and the module "Indicatoren die sturen"; en likewise with "Indicators that steer". `introtext.js` `pm.perform`: see the W1 addition above. In `perf.data.method` part `stop`: now the lesson title of `perf.kpis.choose` or the lesson the README names |
| Medal, title | `pm.perform` medal and tests stay in the data only (D8 b); no medal is copied. The perf title may rise at the first load after W1 through folded passes; `tests/perf-wiring.test.js` covers "never lowered" |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files; − 3 `banks/pm.perform.*` |
| Checks | W1 starts from the approved `perf.kpis` draft in `docs/superpowers/content/drafts/perf.kpis/` (repaired as a content task of its own, reviewed in both languages); at step 1 the validator reports 0 problems for the module, otherwise it goes back to the writer. NL uses "directie" throughout; the 45 conflict edits of the README are already in |

**W2 `perf.goals`**

| | |
|---|---|
| Alias block | `{ wave: 2, module: 'perf.goals', seedDue: <R-9>, lessons: { 'pm.perform.smart': 'perf.goals.smart', 'pm.perform.targets': 'perf.goals.targets', 'pm.perform.hoshin': 'perf.goals.hoshin', 'pm.perform.deming': 'perf.goals.deming' } }` (no `slots`) |
| Seeds, retyped, appended | none; all 16 carried slots at the same index |
| Lessons | goal: smart, targets, stretch, deming; cascade: linesight, translate, hoshin, ownership; ogsm: onepage 4, ogsmrun 5, ogsmfit 4, ogsmtest 5; okr: okrbasics 4, okrwrite 4, okrstretch 4, okrpay 5; execution: wig, wigrun, wigfit 4, wiglast 5. Recall counts of the first eight and of wig, wigrun: take from `wiring.json` |
| Pictures | none: no picture file, no `SHELL` line for one |
| Bank | 48 items, no charts; `close`: b18. Old b11 to b20 keep their numbers (b11 b12 smart; b13 to b15 targets; b16 to b18 hoshin; b19 b20 deming); b19 is select-all (ruled) |
| Film | `pm.field.people.html`: remove the four ids from `lessons` |
| Links | the README's "check module names at wiring" pointers: meeting rhythm (plain name "Ritme en overleg"), the KPI module (now exact titles), cascade, behaviour (plain "Gedrag en prikkels") |
| `SHELL` | + 2 lesson files, 3 bank files |

**W3 `perf.variation`**

| | |
|---|---|
| Before the wave | the funnel plot chart step (exact binomial limits; data in `compare.README.md`); `grep funnel src/core/chart.js` is empty today. It is a change to shared chart code: sonnet builds, opus reviews, own task before step 1. The lesson is complete without it; if the step is not ready the wave ships and bank b21 stays as it is |
| Alias block | `{ wave: 3, module: 'perf.variation', seedDue: <R-9>, lessons: { 'pm.perform.signals': 'perf.variation.signals' } }` (no `slots`) |
| Retyped fixture | `pm.perform.signals#r0` (num → tap, same concept, keeps its box) |
| Appended | `signals#r4` to `#r7` (questions: signals 8); six parts two, limits, redday, redweek, target, redraw |
| Lessons | signal: normal 5, readchart 5, signals 8, culture 5; compare: fair 4, regress 4, smallcounts 4, boardcompare 5; decide: react 5, nextdata 4, threshold 4, pressure 4 |
| Bank | 35 items, 14 charts; `close`: b23. Old b38 → b8, b39 → b9, b40 → b10 (b38's place taken by the jump-rule item, ruled) |
| Film | `pm.field.people.html`: remove `pm.perform.signals` from `lessons` |
| Links | list in `decide.README.md`; `perf.data` topic shape can now name lessons of this module |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files |

**W4 `perf.dashboards`**

| | |
|---|---|
| Alias block | `{ wave: 4, module: 'perf.dashboards', seedDue: <R-9>, lessons: { 'pm.perform.board': 'perf.dashboards.board' } }` (no `slots`; r0 to r3 unchanged) |
| Appended | `board#r4` to `#r6` (questions: board 7); board level 1 → 2. `decide` has parts purpose, sentence, uses |
| Lessons | decisions: decide 6, sketch 6, layers 5, owner 5; charts: question 5, clean 6, dense 5, mislead 6; notation: samelook 6, variance 6, standard 6, convert 6; board: readboard 4, board 7, alive 5, story 5 |
| Bank | 42 items, 16 charts; `close`: b5, b19, b26, b39; b2, b36 and b37 carry `lintOk`. Old b31 → b32, b32 → b35, b33 → b36 |
| Chart risk | `question`, `dense`, `mislead` have a chart as their only practice question: F6 must be in, and `pictures/perf.dashboards.js` must be in `SHELL` (F7's test) |
| Film | `pm.field.people.html`: remove `pm.perform.board` from `lessons`; remove the scene term `pm.perform.board#1`; the 2 `say` pieces with that `k` become plain strings; `seg` stays (R-6) |
| Links | `eng.industry40.floor` (nl, en): "(zie Sturen op prestaties, Een prestatiebord dat stuurt)" → "(zie Prestaties, <the nl title of `perf.dashboards.board`>)"; en "(see Performance, <en title>)". Take the titles from the wired lesson file, not from this plan |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files |

**W5 `perf.rhythm`**

| | |
|---|---|
| Alias block | `{ wave: 5, module: 'perf.rhythm', seedDue: <R-9>, lessons: { 'pm.perform.rhythm': 'perf.rhythm.cadence', 'pm.perform.monthly': 'perf.rhythm.monthly' } }` (no `slots`) |
| Appended | `monthly#r4` (questions: monthly 5); monthly level 3 → 2 |
| Lessons | cadence: meetings 5, cadence 4, followup 5, calendar 5; daystart: tenminutes 4, leadstart 5, triage 6, moreteams 5; review: decidemonth 4, monthly 5, adjust 5, quarter 5 |
| Bank | 37 items, 4 charts; `close`: b9. Old b34, b35 (cadence), b36, b37 (monthly) keep their numbers |
| Other lesson | `pm.formats.governance`, part `chair`, teach block 1, after "met jou als coach." add: "Dit geldt voor een overleg dat jij zelf leidt, zoals in een project; een prestatieoverleg van de lijn zit de lijnmanager zo vroeg mogelijk voor, liefst vanaf de eerste keer." After "with you as coach." add: "This is for a meeting you lead yourself, as in a project; the line manager chairs a performance review of the line as early as possible, preferably from the first time." Each anchor occurs once per file (checked). Mechanical with full text: haiku, check = validator and `tests/coursecontent.test.js` |
| Film | `pm.field.people.html`: remove the two ids from `lessons` |
| Links | to `perf.variation`, `perf.goals.hoshin`, `perf.goals.targets`, `perf.kpis.meaning`: all live by now, exact titles; `perf.goals` can now name this module |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files |

**W6 `perf.behaviour`**

| | |
|---|---|
| Before the wave | check the state of Dutch bill 35.592 and correct the lesson that names it if it changed (content task, sonnet, reviewed) |
| Alias block | `{ wave: 6, module: 'perf.behaviour', seedDue: <R-9>, lessons: { 'pm.perform.gaming': 'perf.behaviour.gaming', 'pm.perform.campbell': 'perf.behaviour.campbell' } }` (no `slots`) |
| Seeds, retyped, appended | none |
| Lessons | target: attention 4, gaming 4, campbell 4, redesign 5; reward: fine 4, bonusread 5, recognise 5, payround 6; red: hidden 4, askred 4, confidence 5, blame 5 |
| Bank | 37 items, 3 charts (among them `gaming.bands`, `campbell.silence`); `close`: b11, b25, b27. Old b24 → b5, b25 → b6, b26 → b9, b27 → b10, b28 → b11 |
| Film | `pm.field.people.html`: remove the two ids from `lessons` |
| Links | the `bent` card names "Wie mag een cijfer aanpassen?" of `perf.data` (live); `perf.data.ratings` can now name the gaming lesson by title |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files |

**W7 `perf.conversation`**

| | |
|---|---|
| Before the wave | open the Autoriteit Persoonsgegevens page on sick leave and correct the lesson if it changed |
| Alias block | `{ wave: 7, module: 'perf.conversation', seedDue: <R-9>, lessons: { 'pm.perform.dialogue': 'perf.conversation.dialogue', 'pm.perform.coach': 'perf.conversation.coach' } }` (no `slots`) |
| Appended | `dialogue#r4`, `#r5` (questions: dialogue 6, not seeded); dialogue level 1 → 2, title "Feiten, oorzaak, afspraak"; five parts |
| Lessons | talk: purpose 4, dialogue 6, stuck 5, person 5; feedback: task 4, teamnumbers 5, nohelp 5, coach 4; hold: owner 4, agree 6, promise 6, peers 5 |
| Bank | 36 items, no charts; `close`: b20, b22. Old b21 → b4, b22 → b5, b23 → b6, b29 → b22, b30 → b23. A chart question may replace b17 (optional; needs its own review) |
| Film | `pm.field.people.html`: remove the last two ids from `lessons` and the station `pm.perform` from `stations`; remove `is-lit` from the `pm.perform` place in the page (R-6); see Q3 |
| End of `pm.perform` | the W7 addition in 6.1 |
| `SHELL` | + 2 lesson files, 1 picture file, 3 bank files; − `pm/perform.{nl,en}.js` |

---

## 7. Security and data safety

No task in this plan adds a stored field, a synced key, a table, a migration or a request. Supabase RLS and the size limit of a row (8 MiB) are untouched. The service worker keeps caching only files of the app; lesson files, banks and pictures are content, not user data. No secret is needed anywhere in this work.

What could lose or duplicate progress, and the test that guards it:

| Risk | Guard |
|---|---|
| A module goes live without its alias block (old progress looks gone), or a block ships without its module | F1 |
| A phone from before release 0 syncs over `perf.data` progress | the device check of 3.2; F9 assertion 6 pins what is left |
| Going back to code from before release 0 after R1: `courses.perf` is dropped on a phone without sync | rollback table 3.3 (forward only); the release note of D8 says the floor is real |
| A `perf.data` id collides with the target of a later fold, so a fold writes over or merges into a `perf.data` record | D5 test 2 |
| A split lesson's part id is renamed later and part progress is orphaned | `tests/fixtures/micro-parts-pins.json` (append only), filled in D2 and in step 3 |
| A moved recall slot changes index or kind, so a box lands on another question | the pins in `tests/perf-content.test.js` found through the alias; `micro-retyped-slots.json` with a reason for the two retyped slots; step 7 |
| A seed overwrites a box the learner already earned under the new id | design test 9, rerun with the real block in step 7 |
| The same lesson counted twice (old id in `pm.perform` and new id in perf) in titles, due piles or plans | F1 assertion 2; F10; design tests 20 to 22 in step 7 |
| `pm.perform` medal or test scores shown or copied after `retiring` | F10 test 2; `tests/perf-retiring-ui.test.js` |
| A chart question that could not be drawn is marked wrong or writes a box | F6 test 5 |
| Stored strings drawn as HTML on the new screens (coming rows, map, test line) | F4: titles come from the index and go through `textContent` or the map's escaping; F9 assertion 5 feeds hostile stored data; the existing no-innerHTML tests keep running |
| The assembler changes content silently | D2: nl and en compared, stop conditions, same bytes on a second run; the validator and the bank checks run on the output |
| An unreviewed perf file reaches production by a push to the deploy branch | 3.1: perf work lives on its own branches; a release is one merge by the integrator |

Not solved here, to know about: the fold does not carry a lesson's `again` ids (release-0 note; no pm lesson has them today, check again at W1 with a grep for `again` in `pm/perform.*.js`).

---

## 8. App size

Measured with gzip level 6 over the files as they would be in `SHELL`.

Today: `SHELL` has 912 files, 72.63 MB raw, 23.40 MB gzip (films pages, subtitles and posters 25.6 MB raw; lessons 22.4; code and other 13.7; banks 5.7; images and fonts 5.2).

| Module | Raw | Gzip |
|---|---|---|
| perf.data | 515 kB | 147 kB |
| perf.kpis | 643 kB | 177 kB |
| perf.goals | 632 kB | 180 kB |
| perf.variation | 398 kB | 111 kB |
| perf.dashboards | 558 kB | 156 kB |
| perf.rhythm | 450 kB | 129 kB |
| perf.behaviour | 424 kB | 121 kB |
| perf.conversation | 466 kB | 132 kB |
| **Eight modules** | **4.09 MB (+5.6 %)** | **1.15 MB (+4.9 %)** |
| `pm.perform` files that leave by W7 | −428 kB | −126 kB |
| **Net after W7** | **+3.66 MB** | **+1.03 MB** |

Pictures are small (91 kB raw for all eight). Both languages are precached, as for every module.

First load (what a new visitor's browser must read before the first screen): only `index.js` grows, by about 23 kB raw / 4 kB gzip for all eight entries (172 kB raw / 42.7 kB gzip today), plus `maps/perf.js` (under 2 kB). Lesson, bank and picture files load when a lesson or test opens; `introtext.js` and `openers.perf.js` grow by about 1 to 2 kB per module.

Ruling R-14: accepted. Five percent on the precache, spread over eight releases, with no change to the first screen. No lazy precache, no split of languages. Two things to keep in view: every `CACHE` bump makes each device fetch the whole shell again (about 24 MB gzip), so this plan's eight releases cost eight full fetches per device however small the change; that is today's behaviour and Task 16 on `claude/security-hold` is the fix. And the scratch numbers are for the drafts as they are; D2's `wiring.json` reports the real size per module, and a module more than 15 percent above its row here is looked at before release.

---

## 9. Conflicts found

| # | Conflict | Ruling | Cost if wrong |
|---|---|---|---|
| 1 | Brief: nothing of a perf module before 4 Jan and the device check. Rulings 22 Dec: "Ship perf.data first". Design: the soak is for the ledger | R-2: device check yes, 14 days no; Q1 | progress of one module; F9 |
| 2 | Design 5.5 item 2: a wave adds its map place. Titles and the map check argue for all eight from R1 | R-3; Q2 | weeks of visible "coming" places |
| 3 | Design 5.5 item 6: film ids are rewritten. Film kit: a field film serves only its field's lessons; the term "KPI-boom" is no longer term 0 of the tree lesson | R-6 | none silently: the film test blocks the push |
| 4 | Known note: `pm.perform.tree#r0` and `strategymap#r0` seeded; the synthetic fixture has other slot rules for wave 1 (`tree` r1 ↔ r3) | the fixture is synthetic and stays; the real block is the one in 6.2, from the kpis README and the ruling of 22 Dec | a wrong block is frozen for good: step 4 has an opus review and step 7 runs the real block |
| 5 | Known note: old bank items leave "through the waiting folder". READMEs: the items are already reworked inside each draft bank | R-5 | a bank item lost; the validator's blueprint check counts items per topic and level |
| 6 | Known note: signals gets r0 retyped. Draft: also r4 to r7 appended (8 recall) | index `questions` for signals is 8 | a recall slot that is never asked |
| 7 | Ruling "the test screen says once that cases are made up" against "no new stored data" | R-10 | one line more per test start |
| 8 | Design: wave releases bump `CACHE` and add `SHELL` entries. Security hold Task 16 replaces `SHELL` | if Task 16 (`claude/security-hold`) lands first, "add to `SHELL`" means "is in whatever `tests/swshell.test.js` then enforces"; perf branches never merge `claude/security-hold` | a merge conflict in `sw.js` |
| 9 | `tests/bank.test.js` checks banks without pictures; the validator checks with them | F7 | chart banks cannot pass the test |
| 10 | README of `collect`: two pictures exist only as README text | D1 item 4 | two lessons without their table |
| 11 | Drafts link to lessons of modules not yet live | R-8 and step 6 | a link that names a title nobody can find |
| 12 | After W7 the three other pm field films show a `pm.perform` place | R-7; Q3 | a stale picture in three films |

---

## 10. Questions for Merijn

**Q1. When may `perf.data` go live?**
- a. As soon as it is built and green, and you have opened the app once on each of your devices (Settings shows v754 or higher). Recommended: no old lesson moves, so the 14 days add nothing; the device check closes the one path where an old phone can wipe the cloud copy.
- b. Not before 4 Jan, and after the same device check.
- c. Together with wave 1.

Without an answer: b.

**Q2. What does the Prestaties map show at the start?**
- a. All eight places, seven marked "komt nog" with their topic titles. Recommended: titles keep their meaning (116 lessons from day one) and the map is made once.
- b. Only the modules that are live; the map grows with each release. Titles then come a little early in the first weeks, because the total is smaller.

Without an answer: a.

**Q3. The film of the field "Mensen" in Projects talks about performance management as a stop on the road, and three other field films show that place on the map. After wave 7 the stop is gone from the app.**
- a. Re-render the people film without that stop at wave 7 and the other three when they are next rendered anyway; you upload four MP4s over time. Recommended.
- b. Leave the films as they are.
- c. Re-render all four at wave 7.

Until wave 7 only data edits are needed. At wave 7 the people film page gets the one-class edit of R-6 whatever you choose; its rendered film then differs from the page until it is rendered again.

Without an answer: b until asked again at wave 7. No wave waits for this.
