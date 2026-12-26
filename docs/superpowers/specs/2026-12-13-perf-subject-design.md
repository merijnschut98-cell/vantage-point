# Performance management as a fourth subject: design (Task 15, step 2 and 3)

Status: design only. Merijn has not answered the decisions yet. The design holds under the recommended options; where another option changes it, a line marked **If D<n> = x** says what changes. No lesson content and no app code in this commit.

Read for this design: `CLAUDE.md`; the research `docs/superpowers/content/briefs/perf-subject-research.md`; Task 15 in `docs/superpowers/plans/2026-11-13-v17-big-picture.md`; addenda 14 Nov (2), (3) and (4) of `docs/superpowers/specs/2026-11-13-v17-big-picture-design.md`; the micro-lesson, why, help-ladder and clarity specs (10 and 12 Dec); the film triage (6 Dec); and the code: `src/content/courses/index.js`, `src/core/course.js`, `coursereview.js`, `storage.js`, `sync.js`, `flair.js`, `testrules.js`, `today.js`, `src/ui/subjectbar.js`, `coursehome.js`, `due.js`, `apply.js`, `flairui.js`, `maps/`, `validate.js`, and `tests/progresskeep.test.js`, `speak-oldclient.test.js`, `micro-oldclient.test.js`.

## 1. What the subject is for

The learner is a junior Lean consultant. He sits with plant managers and engineers, mostly reads on a phone, and must help them set goals, choose and read numbers, and run the meetings and conversations where performance is steered. He does not build the data pipeline and does not compute statistics. He must know when a number can be trusted, when a red week is noise, when a target will be gamed, and what to say in the room.

How it differs from today's `pm.perform` (one Projects module, 16 lessons, 4 topics):

- **Scope.** `pm.perform` touches KPIs, SMART, hoshin, Goodhart, the conversation and a board. The subject adds what it misses: OGSM, OKR and the other frameworks, leading and lagging indicators, decision-first dashboards and chart choice, measurement and data quality, variation and signal versus noise, incentives and psychological safety, feedback and accountability.
- **Depth.** Every topic gets four real levels (addendum 3). Today four topics carry the whole subject. The plan has 27 topics in 8 modules.
- **Evidence.** The named frameworks (OGSM, OKR, 4DX) have the weakest evidence. They are taught as "what clients ask for and how to run it". The tested theory (goal setting, variation, feedback, behaviour) carries the Gevorderd and Expert levels (D6).
- **Its own place.** It gets its own tab, home, map, title and review pile. It stops being one module at the edge of Projects.

## 2. App changes for a fourth subject

### 2.1 What a subject is in the code today

A subject is not one thing in one place. It is spread over the code:

| Where | What is hard-coded |
|---|---|
| `index.js` | `SUBJECTS`, `TRACKS`, every `MODULES[].subject`, `FIELDS`, `subjectOf` / `moduleOf` (prefix of the id), `loadModule(subject, …)` (folder = subject), `loadOpeners(subject)` |
| `storage.js` | `defaultState().courses` has `eng`, `pm` and `speak`. `load()` **keeps only those keys**, so a new subject's record is dropped on reload unless it is added. `cleanTitles`, the `ui.subject` and `ui.planDraft` whitelists |
| `sync.js` | no subject list (it merges per key), but `clean()` and `mergeCourses` define what survives |
| `course.js` | all progress per subject: `state.courses[subject].lessons, sessions, plans, prepped, medals, checks, tests, seenIntros, seenLevels, dueSkip, lastMaintenance` |
| `coursereview.js` | review boxes in `state.courseReviews['lang|questionId']`, each **with a stored `subject`**; due piles filter on it |
| `flair.js` | `SUBJECTS_TITLED`, medals per module in `courses[subject].medals`, titles per subject |
| `today.js`, `subjectbar.js`, `welcome.js`, `tour.js`, `flairui.js` (line 332), `i18n.js` | the subject list, tab icon, the `subject_*` and `welcomeSubject_*` strings |
| `maps/index.js` | `MAPS = { pm, eng, speak }` |
| `validate.js` | `meta.subject === 'pm'` requires pushback |

There is a precedent: Speaking became a course subject in v19. `speak-oldclient.test.js` shows the pattern and its known gap: an old client drops `courses.speak` on its own reload, while the cloud keeps it because the merge is a union.

### 2.2 The new subject

- **Id `perf`.** Short, and it never changes, whatever name D1 picks. Folder `src/content/courses/perf/`, module ids `perf.<slug>`, new lesson ids `perf.<slug>.<lesson>`.
- **Tracks** `TRACKS.perf = ['direction', 'data', 'people']`, one per field. They group the review interleaving and the course summary.
- **Fields** (three, as the research proposes): `perf.field.direction` (goals, kpis), `perf.field.data` (data, variation, dashboards), `perf.field.people` (rhythm, behaviour, conversation). No field films at the start (Speaking has none either). Each module opens with a text introduction (`introtext.js`), as `pm.perform` does today.
- **Subject bar.** A fourth tab. At 390 px the tabs share the width, so the label must be short: "Prestaties" / "Performance" (see D1). A test pins that four tabs fit without wrapping at 390 px.
- **Home and start.** `today.js` `SUBJECTS` gets `perf`, so the start screen shows four cards. Welcome and tour get the strings. `ui.subject = 'perf'` must pass the `load()` whitelist.
- **Map.** A new `maps/perf.js` with three zones (one per field) and eight places. It is built with the same drawer and `checkMap` rules as the others. Projects' map loses the `pm.perform` place in the people zone. That changes the pm map tests and the `pm.field.people` blurb ("…en op prestaties stuurt").
- **Progress, medals, titles.** A `courses.perf` record in `defaultState`, and `perf` added to `SUBJECTS_TITLED` and `cleanTitles`. A perf title is earned by the usual rules. Because the old lessons count at once, the first start after the move may award a perf title. That is one celebration, not a cascade (test).
- **Review boxes.** Nothing new: the perf pile is the boxes whose `subject` is `perf`. The daily review limit applies per subject, so a fourth subject raises the possible daily total. That is acceptable and worth a line in the release note.
- **Level openers.** `openers.perf.js`, keyed `'<moduleId>/<topicId>'`, written with the content of each topic. The four old `pm.perform/*` opener entries go. Their `seenLevels` entries stay in the pm record and do nothing; the learner sees the new openers once.
- **Intro.** `seenIntros` is per module, and the new modules have new ids. Nothing to migrate.
- **Pushback and situations.** `perf` follows the Projects rules (`validate.js`: pushback required as for `pm`).
- **`loadModule`.** It takes the folder from `metaOf(moduleId).subject`, not from the caller's `subject`. A plan made under Projects for a lesson that moved (`apply.js` opens `app.openModule(subject, moduleOf(lessonId))`) must load from `perf/`.

### 2.3 The 16 old lesson ids: comparing the options (D5)

Two facts decide this, and both are bigger than the `moduleOf` question the research raised:

1. **Progress is stored per subject.** A passed lesson lives in `courses.pm.lessons['pm.perform.kpis']`, and every review box of it carries `subject: 'pm'`. Once the lesson belongs to `perf`, the app reads `courses.perf` and the perf pile. **Any option that puts the lessons in a new subject must move this state**, including option (b).
2. **Sync never deletes, and old clients keep running.** A phone on the cached release still thinks `pm.perform` is a Projects module. It keeps writing `courses.pm.lessons[pm.perform.*]` and boxes with `subject: 'pm'`, and the union merge brings those back. So a one-time migration is not enough. The move must be **a normaliser that runs after every load and every merge**, is idempotent, and gives the same result in either merge order.

| | (a) Lookup table, ids kept (recommended) | (b) Keep `pm.perform` as one module in the new subject | (c) New ids plus migration |
|---|---|---|---|
| Module of a lesson | `REHOMED` table for the 16 ids, prefix rule for every other id | prefix still works (`pm.perform`) | prefix works |
| Subject of a lesson | from its module (`metaOf(moduleOf(id)).subject`), so it needs the table | **still needs a table**: the prefix says `pm`, the module says `perf` | prefix works |
| State to move | `courses.pm` → `courses.perf` for 16 lesson records and plans; `subject` on their review boxes | the same | everything in (a), and **every key renamed**: review keys `lang|id#rN`, `unclear` keys, plans, sessions, bank item ids `id#bN`, recall pins, events |
| Old client | keeps writing old ids into `pm`; the normaliser folds them in again | the same | keeps writing old ids forever, so the old-to-new alias can never be removed |
| Pinned recall keys and unclear taps | unchanged | unchanged | rewritten, so the pins and the help-ladder report lose their history |
| Learner sees | the eight-module subject, the old lessons at their new place | a big "classic" module with the old four topics next to the new modules: half-built | the same as (a) |
| Risk | medium: two rules for the module of an id, and one normaliser | medium: the same normaliser, a messier subject | high: two id worlds that never converge |

**Recommendation: (a)**, with three guards:

- `REHOMED` in `index.js` is an explicit, frozen map of the 16 ids. It is not derived from `MODULES`, so a misfiled lesson fails the tests instead of being accepted quietly. A test pins it to exactly these 16 `pm.perform.*` ids. Adding to it needs a design.
- `moduleOf(id) = REHOMED[lessonOf(id)] || <prefix rule>`. `subjectOf` is changed the same way. This covers lesson, recall (`#r`), practice (`#c`) and bank (`#b`) ids and test ids (`moduleOfTest`).
- A lint test fails on any code outside `index.js` that takes a lesson's module or subject from the id by hand (`split('.')[0]` or `.slice(0, 2)` on a lesson or question id). `course.js` `subjectOfModule` works on module ids and stays.

**If D5 = b:** no `REHOMED` for modules, but a `SUBJECT_OF` exception for `pm.perform` and the same normaliser. The old four topics stay as they are, and the new topics are added to `pm.perform` or put in new `perf.*` modules. Coming-level slots (2.4) are not needed for the old lessons.
**If D5 = c:** replace 2.4 with an alias table old to new, applied to all the keys listed above on every load and merge, plus rewritten progress-keep fixtures. It needs an opus design of its own before any build.

### 2.4 The move itself (normaliser and coming slots)

**`rehomePerf(state)`**, pure, in `src/core/perfmove.js`, called at the end of `load()` (before `settleParts`) and at the end of `mergeStates`:

1. For each id in `REHOMED`: if `courses.pm.lessons[id]` exists, merge it into `courses.perf.lessons[id]` with the sync rule `mergeLesson` (earliest read, passed and perfect; union of parts; latest situation and pushback). **Copy, never delete**: the pm copy stays. An old client still shows its own progress, and a later fold is a no-op. The pm standing ignores it, because no pm module lists these ids.
2. Every `courseReviews` entry whose lesson is in `REHOMED` gets `subject: 'perf'`. The key, box and due date stay. This includes the boxes in both languages.
3. Open plans (`courses.pm.plans`) for a rehomed lesson are copied into `courses.perf.plans`, by plan id, with the `mergePlans` rule. A pm copy whose plan is answered or expired stays where it is.
4. Event topics (`events[].topics`) that hold `'pm.perform'` get the perf modules that now hold old lessons, so prep questions still come before such an event.
5. Nothing else moves. Sessions, the `pm.perform` medal, its module check and its practice-test records (`pm.perform/topic/*`, `pm.perform/level/*`) stay in `courses.pm` as history. D8 decides whether the old medal is shown.

Properties, each a test: `rehomePerf(rehomePerf(s))` equals `rehomePerf(s)`; `rehomePerf(merge(a, b))` equals `rehomePerf(merge(b, a))` on the perf record; no field of a lesson record moves backwards (no passed lesson becomes unpassed, no box drops).

**Coming slots (needed under D7 = a).** All 16 old lessons move in one release, into the 7 modules that will hold them. Most topics there are not written yet, and each topic needs four levels. So a topic's `levels` may hold `null` for a level still to be written, for example `levels: [null, 'pm.perform.board', null, null]`. Rules, each with a test:

- `lessonTotal` counts a `null` slot as one lesson. `unfinished` is true while any slot is `null`, so no medal and no early title come from a half-written module (as with `comingTopics` today).
- `topicRows`, `moduleBreadth` and `placeOf` skip `null`. For visibility, a `null` slot does not block the next written level. Without this, `pm.perform.board` (now Werkkennis under a coming Basis) could not be reached.
- A lesson that moves down or up a level keeps its record. A learner who passed `signals` (was level 4, now level 3) sees Basis, then his passed Gevorderd, with Werkkennis still hidden until Basis is passed. `levelVisible` already keeps a passed level visible.
- `perf.data` holds no old lesson. It is a `coming: true` module (a place on the map, nothing to open) until it is written.
- The validator accepts `null` only in `perf.*` topics, and never at the position of a `REHOMED` lesson.

**If D7 = b:** no coming slots. `pm.perform` stays in Projects and shrinks as each new module is completed and takes its old lessons. `REHOMED` grows in up to seven waves, and each wave runs the same normaliser, re-cuts the `pm.perform` bank and changes the `pm.perform` medal. The code is written once, but there are seven state-touching releases, each with an opus review.

**Content that moves with the ids**, byte for byte apart from their place: the lesson bodies from `pm/perform.{nl,en}.js` into `perf/<module>.{nl,en}.js`; the `pm.perform` bank items into the bank of the module that now holds their source lesson (bank item ids are `<lessonId>#b<n>`, so they keep working); the blueprints are rebuilt per module; `pm.perform` leaves `BANKS`, `FIELDS`, the pm map, `introtext.js`, `openers.pm.js` and the SW `SHELL`. The `pm.field.people` film still names `pm.perform` lessons. Its links keep resolving through `REHOMED`, and the spoken line about performance is re-cut at the next render batch that touches that film (a follow-up, not a blocker).

### 2.5 Tests to write first (before any app change)

1. `tests/perfmove.test.js` (index): `REHOMED` is exactly the 16 ids, each in the module, topic and level of research table 3a; `moduleOf` and `subjectOf` on `id`, `id#r2`, `id#c0`, `id#b3` and on test ids give the perf module and `perf`; every other lesson id in `MODULES` still follows the prefix rule; the union of lesson ids before and after the move is the same (none lost, none doubled); every lesson sits in exactly one topic at one level; `pm.perform` is gone from `MODULES`, `FIELDS`, `BANKS` and the pm map.
2. `tests/progresskeep.test.js`: the v13 test allows a `REHOMED` id in `v13-pm.perform-recall-keys.json` to sit in its new module, and it keeps its recall count, kinds and key positions. New test "Task 15: an old state keeps progress after the move" with a fixture `tests/fixtures/v19-state-before-perf.json`: passed and perfect lessons, boxes 1 to 6 in nl and en, an open plan, sessions, a gold `pm.perform` medal with test records, `seenIntros` and `seenLevels`, and an event with topic `pm.perform`.
3. `tests/perfstate.test.js`: the `rehomePerf` properties in 2.4; `load()` keeps `courses.perf`; `cleanTitles` keeps a perf title; `ui.subject` and `planDraft` accept `perf`; the pm title standing ignores the copies left in `courses.pm`; the first start after the move gives at most one title moment.
4. `tests/perf-sync.test.js`: a device before the move and one after, in every order of three syncs (the `micro-sync` loop): nothing passed is lost, no box drops, and the perf record is the same in both merge orders.
5. `tests/perf-oldclient.test.js`: freeze the current release as `tests/fixtures/v19-client` (as `v18-client` was frozen for Speaking). The old client drops `courses.perf` on its own reload, and the cloud keeps it. A lesson or review the old client finishes in `pm.perform` after the move arrives in `perf` on the next sync of a new device.
6. Coming slots: `lessonTotal`, `unfinished`, `topicRows` and visibility with `null`, as listed in 2.4; the validator accepts `null` only where allowed.
7. UI: four tabs fit at 390 px; the start screen has four cards; the perf course home and map render (and `checkMap` passes for `maps/perf.js`); `flairui` shows perf course standing; a plan for a rehomed lesson opens from `perf/`.
8. Lint: no hand-rolled id prefix outside `index.js` (2.3).

## 3. Content pipeline per module

The same pattern as the micro-lesson rollout (spec 10 Dec, 6.2), with the rules since then:

- **Proposal first.** The research's four-level table per topic is the proposal Merijn sees (addendum 3). A writer brief per topic repeats the four one-liners and what each level adds over the one below.
- **Micro lessons from the start.** Every new lesson has 3 to 8 parts. Each part has 1 or 2 teach blocks, a **why** under the teach text (the mechanism behind what was just explained, 6 to 40 words), and a **simpler** text per teach block for "Snap ik niet". It follows the clarity standard (12 Dec): one idea per paragraph, the why before the number. XP is per part, as for every split lesson.
- **The old 16 are split when their module is built.** Their pinned recall slots stay (`progresskeep`). Five of them change level (kpicard 3→2, dialogue 1→2, board 1→2, monthly 3→2, signals 4→3; the research says six, but its own table shows five). Their text is rewritten to the new level's role, and the pinned questions stay valid for it. The review checks this explicitly.
- **Tap answers.** At least 80 percent tap kinds (mc, best, all, order, match), at most one gap per lesson, one short word or number.
- **Calculations** (D9). Recommended: as Engineering. At most one basic one-step item per lesson and two per bank. XmR limits, gauge R&R and value of information are read and judged, not computed.
- **A practice bank per module** before the module counts as done: a blueprint, new questions preferred, at most 20 percent `variant:` of a lesson question with every number changed, and never a lesson question (recall, pre, term or practice) as it stands. The validator enforces this.
- **Evidence.** A claim from a source marked `?` in the research is checked by the writer before a lesson relies on it. OGSM claims stay at evidence level C and say so. `pm.lead.feedback` (for C2), `eng.spc.msa` (for D1) and `pm.run.tiers` / `pm.land.tiered` (for R2) are cross-linked, not repeated.
- **Films** (triage 6 Dec: only where motion or a spatial picture makes it much clearer). The 6 Dec triage already removed every `pm.perform` lesson film. Candidates to propose, decided per case with Merijn: V1 (points arriving on an XmR chart, a signal appearing) and V2 (regression to the mean over several weeks). Everything else is text, with a static picture where a structure helps: the KPI tree, OGSM on one page, the driver tree, chart choice, the bullet graph, the tier chain. Each film brief gives the length as "what the content needs".
- **Agents per topic** (four lessons, nl and en in one run): writer `sonnet`, review `sonnet`. Use `opus` for the review of the first perf topic (the first of a new subject) and for any review that touches the move (`REHOMED`, the normaliser or the coming slots). Each module's bank: writer `sonnet`, review `sonnet`. The checks before each merge are `node src/content/courses/validate.js`, `npm test` and `bash scripts/shellcheck.sh`.

Size: 92 new lessons in 27 topics, about 27 writer and 27 review runs, plus 8 banks with reviews: about 70 agent runs after the move.

## 4. Build order, risks and opus reviews

| Step | What | Who | Opus review |
|---|---|---|---|
| 0 | Merijn answers D1 to D9; the answers go into addendum 14 Nov (2) | integrator | no |
| 1 | Tests first (2.5, items 1 to 8, failing), then the subject plumbing with no content: `perf` in index, storage, sync whitelists, flair, today, subject bar, i18n, maps, `loadModule` by meta. The tab shows only once `MODULES` holds a perf module, so this step changes nothing for the learner | `sonnet` | **yes** (storage, titles, shared code) |
| 2 | **The move**: `REHOMED`, `moduleOf` and `subjectOf`, `rehomePerf` in load and merge, coming slots, the 16 bodies and bank items moved, the 8 module entries (7 with coming slots, `perf.data` coming), `maps/perf.js`, intro texts, pm map, fields and tests updated, `SHELL` and `CACHE` | `sonnet` | **yes** (state, sync, storage; the riskiest step) |
| 3 | Merijn opens the new tab on his phone: old progress in place, nothing lost in Projects | Merijn | no |
| 4 | Content of the first module (D3), topic by topic, then its bank | `sonnet` writer and review | first topic only |
| 5 | The other modules in the D2 order; openers per topic with the content | `sonnet` | only where the move is touched |
| 6 | Films proposed under 3 (V1, V2), after Merijn's yes | `sonnet` build and render | first film of the subject (new pattern) |
| 7 | Final review of the branch | `opus` | yes |

Risks, in order:

1. **State under sync (step 2).** If the normaliser is not idempotent or depends on merge order, progress can appear to vanish. Old clients writing to `pm` and the merge bringing records back make this a permanent concern. Mitigation: copy never delete, mergeLesson semantics, the property tests, the frozen old client, an opus review.
2. **Hand-rolled id logic.** Any place that reads a lesson's module or subject from its id would put the 16 lessons back in Projects (for example `due.js` filters on `subjectOf`). Mitigation: the lint test and `subjectOf` through the table.
3. **`load()` dropping unknown subjects.** Forgetting `perf` in `defaultState` loses all perf progress on the next reload. Mitigation: test 3.
4. **Level gaps and re-levelled lessons.** A learner may see a lesson he passed at a different level, with an empty level below it. This is not data loss, but it can confuse. Mitigation: the coming-slot visibility rule, and the module screen marks a `null` slot "komt eraan".
5. **Old medal and test scores.** The `pm.perform` gold, checks and test records have no module to belong to any more (D8).
6. **Volume.** About 70 content runs. The subject stays visibly unfinished (coming slots) for a long time under D7 = a.

## 5. Decisions for Merijn (multiple choice)

**Answers (Merijn, 18 Dec):** D1 a (Prestatiemanagement, tab "Prestaties"); D2 a (all eight); D3 a (perf.kpis first); D4 a (nothing moves, cross-links only); D8 b (old medal and scores kept in the data only); D9 a (calculations as Engineering). D5 c, D6 b and D7 b were chosen from short summaries that left out their cost (D5 c: two id worlds that never converge, an opus design of its own; D7 b: up to seven state-moving releases; D6 b: about 12 more lessons). They are asked again with the full trade-off before anything is built.

**Confirmed (Merijn, 21 Dec), asked again with the full cost:** D5 c (new ids plus migration), D6 b (a topic each for OGSM, OKR and 4DX) and D7 b (module by module). So the next perf step is the opus design of the D5 alias table and migration (section 2.3, "If D5 = c"), before any perf code is built.

Answer by letter. The recommended option is first and marked.

1. **Subject name**
   a. Prestatiemanagement / Performance management; tab label "Prestaties" / "Performance" (recommended)
   b. Sturen op prestaties / Steering on performance
   c. Prestaties sturen en meten / Measuring and steering performance
2. **Modules**
   a. All eight: Goals, Indicators, Data, Variation, Dashboards, Rhythm, Behaviour, Conversations, about 108 lessons (recommended)
   b. Six: Data inside Variation, Behaviour and Conversations as one, about 80 lessons
   c. Four broad modules, about 55 lessons
   *If b or c:* fewer module entries, map places and banks, and `REHOMED` points to the merged modules. The move is the same.
3. **First module to write**
   a. Indicators that steer (`perf.kpis`): four old lessons, the base the others refer to, 12 new (recommended)
   b. Dashboards and decisions: the biggest gap, 15 new
   c. Variation and decisions: the highest-value idea
   *Any choice:* only the content order changes. The move (step 2) comes first in every case.
4. **Lessons in other modules**
   a. Nothing moves; cross-links only; `eng.industry40.kpi` is shortened later (recommended)
   b. As (a), and `pm.run.tiers` and `pm.land.tiered` become one lesson, the other a pointer
   c. The benefits lessons move into the subject as a ninth module
   *If c:* four more ids in `REHOMED`, and `pm.land` and `pm.portfolio` lose lessons, so their banks, tests and medals change. It needs another opus review. *If b:* a Projects-only change, outside this design.
5. **How the 16 old lessons join** (2.3)
   a. A lookup table; the ids stay; progress is moved by a normaliser (recommended)
   b. Keep `pm.perform` as one module inside the new subject. It needs the same progress move, so it is not safer, and the subject looks half-built.
   c. New ids plus a migration: the most code and the most risk, for nicer names only
6. **Weight of OGSM, OKR and 4DX**
   a. Taught at Basis and Werkkennis as "what clients ask for", with the evidence note; theory at the higher levels (recommended)
   b. Each its own topic at all four levels (about 12 more lessons)
   c. One comparison topic; OGSM not as separate content

New decisions this design raises:

7. **When the subject opens**
   a. At once: all eight modules on the map, the old lessons in their new place, the rest marked "komt eraan" (recommended: one move, progress visible at once)
   b. Only when the first module is complete. `pm.perform` stays in Projects and gives up its lessons module by module (up to seven state-moving releases).
8. **The old `pm.perform` medal and test scores**
   a. Kept and shown once on the perf progress screen as "Sturen op prestaties (eerdere opzet)". They do not count toward the new modules' medals (recommended: nobody loses a medal, and the new medals stay honest)
   b. Kept in the data only, not shown
9. **Calculations in this subject**
   a. As Engineering: at most one basic one-step item per lesson and two per bank; numbers are read and judged, not computed (recommended: he is a consultant reading numbers)
   b. As Projects: simple sums allowed throughout
