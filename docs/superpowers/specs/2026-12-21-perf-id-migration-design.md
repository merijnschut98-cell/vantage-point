# Performance subject: new lesson ids and the learner-data move (D5 = c)

Status: design only, no app code. This is the second revision (21 Dec), after two reviews:

- the first review (`.superpowers/sdd/perf-id-migration-review.md`, "sound with fixes");
- the end-to-end review (`.superpowers/sdd/2026-12-21-deck/perf-migration-fable-review.md`, "ready after fixes").

Section 11 lists how each finding was handled.

**Merijn's decisions.** Earlier: D5 c (new ids plus migration), D7 b (module by module, up to seven waves) and D8 b (the old `pm.perform` medal and scores kept in the data only). On 21 Dec, for this design (section 10): **M1 a** (copy one way), **M2 a** (keep the box if the concept is the same), **M3 b** (no safety copy) and **M4 a** (a flat list while `pm.perform` shrinks).

This design replaces section 2.4 of `2026-12-13-perf-subject-design.md` ("The move itself"). The rest of that design, the subject plumbing (2.2) and the content pipeline (3), still holds.

## 1. In plain words (for Merijn)

The 16 old lessons in "Sturen op prestaties" get new names (ids) when they move into the new subject. For example, `pm.perform.smart` becomes `perf.goals.smart`. The app files everything it remembers about a lesson under its name: passed or not, the review boxes of its questions, plans, and so on. When a name changes, that memory must follow.

How it follows:

- **A fixed list of old name → new name.** Once a pair has shipped, it never changes and never goes away, even if a wave is undone. The list only grows, one block per wave.
- **Copy, never move.** Every time the app starts and every time it syncs, it copies what it knows under the old name onto the new name. The old entry stays exactly as it was.
- **Each change is copied once.** The app keeps a small note of which version of an old entry it has already copied. It copies again only when the old entry has changed, for example because a phone that has not updated yet practised under the old name. So a miss you make under the new name stays a miss.
- **The app shows only lessons that exist in this version.** Old entries stay in the data but are never shown, so nothing appears twice. A phone that is one version behind does not show anything it cannot open.
- **One module per release (D7 b).** Each wave moves the old lessons of one new module. All the copying code, and every new piece of stored data it needs, ships in the first release (release 0). After that, a wave adds only its block to the list, and the new lessons.
- **A waiting period before the first wave.** Wave 1 ships at least two weeks after release 0, and only after you have opened the app on each of your devices. That way hardly any phone is still running the version from before release 0.
- **No change on the server, and no extra safety copy (M3 b).** The cloud keeps one record per learner and only ever adds to it. The phone does all the copying. Safety rests on three things: nothing is ever deleted, the "copied once" note, and the tests. If a release itself has a bug, there is no separate copy to restore from. That is the cost you accepted with M3 b.
- **Undo is safe, within limits.** Because old entries are never changed, going back one wave shows everything as it was before that wave. The one hard rule: once wave 1 has shipped, we never go back to a version from before release 0, because that version throws away the new subject's progress on phones without sync.

What a learner notices:

- The moved lessons show up in Prestaties with his progress, and his review questions keep their schedule.
- The old "Sturen op prestaties" medal and test scores stay in his data but are no longer shown (D8 b).
- While `pm.perform` shrinks, it shows as a plain list of the lessons still waiting to move, with no tests and no medal (M4 a).
- A rewritten question keeps its box when it asks about the same thing. Otherwise it comes back once as a new question (M2 a).
- A question added to an old lesson is asked only when he takes that lesson again. Until then, that level does not count as "owned" (section 6).

## 2. Every place an id is a key (inventory)

Checked against `src/core/storage.js`, `sync.js`, `course.js`, `coursereview.js`, `practicetest.js`, `testrules.js`, `testgen.js`, `flair.js`, `micro.js`, `unclear.js`, `badges.js`, `realweek.js`, `src/ui/levelup.js`, `lookback.js`, `realweek.js`, `due.js`, `coursehome.js`, `src/app.js` and `cloud.js`. "Synced" means the value is in the Supabase row.

| Key or field | Shape | Synced | Holds a lesson, question or module id |
|---|---|---|---|
| `courses[s].lessons` | `lessonId → { read, passed, perfect, opened, sayIt, situation, pushback, parts }` | yes | lesson id (key) |
| `courseReviews` | `'lang|questionId' → { box, due, lesson, subject, lastSure }`, questionId `<lessonId>#r<n>` | yes | question id (key); `lesson`, `subject` (fields) |
| `courses[s].plans` | list of `{ id, lessonId, … }` | yes | `lessonId` (field) |
| `courses[s].sessions` | log `{ day, kind, lessonId?, testId?, moduleId?, ts }` | yes | `lessonId`, `testId`, `moduleId` (fields) |
| `courses[s].prepped` | list of event ids refreshed, **per subject** | yes | none, but which subject's list matters |
| `courses[s].lastMaintenance`, `dueSkip` | ISO week, day | yes | none (per subject) |
| `courses[s].medals` | `moduleId → { tier, ts }` | yes | module id (key) |
| `courses[s].checks` | `moduleId → { last, best, total, perfect }` | yes | module id (key) |
| `courses[s].tests` | `'<moduleId>/topic/<topicId>'` or `'<moduleId>/level/<n>' → { …, byTopic, items }` | yes | module and topic ids (key); question and bank ids in `items` |
| `courses[s].seenIntros` | list of module ids | yes | module id |
| `courses[s].seenLevels` | list of `'<moduleId>/<topicId>#<level>'` | yes | module and topic id |
| `events[].topics` | list of module ids, at most 2; the real-week screen reads only `topics[0]` | yes | module id |
| `unclear` | `'lang|lessonId|partId|block|version' → { ts, s }` | yes | lesson id (key) |
| `titles` | `subject → { rank, ts }`, whitelisted to `eng`, `pm`, `speak` (`cleanTitles`, also applied to the remote row in `sync.js` `clean`) | yes | subject (key) |
| `xp`, `xpDays`, `days`, `streak`, `freezes`, `badges` | numbers and dates | yes | none |
| `history[].promptId` | `course:<lessonId>` for course rounds | yes | lesson id, with no reader |
| `ui.planDraft` | `{ subject, lessonId, text }`, subject whitelisted | no (device) | lesson id |
| `ui.lookBack`, `ui.levelUpSeen` | `'<moduleId>:<level>'`, `moduleId → true` | no (device) | module id |
| Content: bank items | `<lessonId>#b<n>`, never reused; `variant:` points at a lesson question | n/a | lesson id |
| Content: pinned recall slots | `tests/fixtures/v13-pm.perform-recall-keys.json`, 6 of the 16 lessons today | n/a | lesson id |
| Content: field film data | `films/pm.field.people.html` `film-data.lessons` lists all 16 old ids; picture refs `pm.perform.tree#0`, `pm.perform.board#1` | n/a | lesson id |
| Tests naming `pm.perform` | `tests/fields.test.js:22`, `tests/breadth.test.js:25`, `e2e/smoke.mjs` (module screen) | n/a | module id |

Ids also become subjects in code: `moduleOf` and `subjectOf` in `src/content/courses/index.js`. `dueCourseQuestions` filters on the stored `subject`. `mapNextModule` lights a module from the stored `lesson` field for due questions, and from the question id for the weekly keep-sharp question.

The old lessons have no micro parts today, so there are no `parts` and no `unclear` taps under an old id. A test keeps it that way until each lesson's wave (section 9, test 20). `history` prompt ids have no reader and stay as they are.

Release 0 adds two synced keys, both inside `courses.perf` (section 4.1): `courses.perf.folded` (the fold ledger) and `courses.perf.title` (a copy of the perf title).

## 3. The id map (question 1)

### 3.1 Where it lives

The map lives in one file, `src/content/courses/aliases.js`, which exports `ALIAS_WAVES`: a frozen, append-only list of wave blocks. Nothing derives the map from `MODULES`.

```js
// Shipped blocks are frozen forever: never edit or reorder one. A withdrawn block stays in
// tests/fixtures/alias-shipped.json with withdrawn: true (3.4, rule 1).
export const ALIAS_WAVES = Object.freeze([
  Object.freeze({
    wave: 1, module: 'perf.kpis', seedDue: '2027-01-15', // seedDue: the planned ship date or earlier
    lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', /* … */ },
    // Listed slots only; an unlisted slot carries its box at the same index.
    // 'r<j>' carries the box (same concept); { seed: 'r<j>' } starts the new slot at box 1 instead.
    slots: { 'pm.perform.strategymap': { r0: { seed: 'r0' } } },
  }),
]);
```

Helpers that read the map (`aliases.js` and `src/core/idalias.js`) all take the table as an argument, and readers also take the modules: `(waves = ALIAS_WAVES, modules = MODULES)`. The live values are only the defaults. This is what lets every test run in release 0 against a synthetic seven-wave table (section 9). The helpers:

- `lessonAlias(waves)`: old lesson id → new lesson id;
- `slotTargets(waves, oldQuestionId)`: a list of `{ id, carry }` or `{ id, seed }` (a list because a fix block may add a pair, 3.4);
- `canonical(waves, lessonId)`: the new id for an old one, the id itself otherwise;
- `isLive(entry, subject, modules)` (4.3);
- `topicsView(event, waves, modules)` (4.3).

### 3.2 The full table (proposed ids; each is frozen when its wave ships)

Module, topic and level come from research table 3a. A new slug keeps the old slug unless it would repeat the module name. None clashes with the slugs in the `perf.kpis` drafts (`choose`, `basket`, `prune`, `chain`, `findlead`, `predict`, `activity`, `meaning`, `change`, `dictionary`, `drivers`, `shape`). Each wave's writer brief confirms its slugs. After the wave ships they never change.

The wave numbers follow D3 (kpis first) and then the D2 order. `perf.data` holds no old lesson, so it ships as content without a block. A test pins the planned rows as JSON in `tests/fixtures/perf-alias-plan.json`, so the test does not depend on the markdown table.

| Wave | Old id | New id | Level old → new | Recall slots |
|---|---|---|---|---|
| 1 perf.kpis | pm.perform.kpis | perf.kpis.steer | 1 → 1 | carried; r4 appended in the Basis rework (no box for those who passed, section 6) |
| 1 | pm.perform.tree | perf.kpis.tree | 2 → 2 | r0, r1 rewritten from calculation to read-and-judge: carried if the same concept is asked, else seeded (M2 a); r2, r3 carried |
| 1 | pm.perform.kpicard | perf.kpis.kpicard | 3 → 2 | carried |
| 1 | pm.perform.strategymap | perf.kpis.strategymap | 4 → 4 | r0 rewritten (a count became "what does an objective without a measure tell you"): seeded unless the wave review judges it the same concept; r1–r3 carried |
| 2 perf.goals | pm.perform.smart | perf.goals.smart | 1 → 1 | carried |
| 2 | pm.perform.targets | perf.goals.targets | 2 → 2 | carried |
| 2 | pm.perform.hoshin | perf.goals.hoshin | 3 → 3 | carried |
| 2 | pm.perform.deming | perf.goals.deming | 4 → 4 | carried |
| 3 perf.variation | pm.perform.signals | perf.variation.signals | 4 → 3 | carried |
| 4 perf.dashboards | pm.perform.board | perf.dashboards.board | 1 → 2 | carried |
| 5 perf.rhythm | pm.perform.rhythm | perf.rhythm.cadence | 2 → 2 | carried |
| 5 | pm.perform.monthly | perf.rhythm.monthly | 3 → 2 | carried |
| 6 perf.behaviour | pm.perform.gaming | perf.behaviour.gaming | 2 → 2 | carried |
| 6 | pm.perform.campbell | perf.behaviour.campbell | 3 → 3 | carried |
| 7 perf.conversation | pm.perform.dialogue | perf.conversation.dialogue | 1 → 2 | carried |
| 7 | pm.perform.coach | perf.conversation.coach | 4 → 4 | carried |

The levels of wave 2 are provisional. D6 b adds OGSM, OKR and 4DX topics to `perf.goals` after research table 3a was written. The alias rows (module and slug) stay valid either way, and the wave-2 brief fixes the levels.

Slot rules:

- **Retyped, same concept: the box carries.** A pinned slot that changes kind (for example `num` to `mc`, as D9 may require for `kpis#r3`, `targets#r2`, `dialogue#r3`, `gaming#r3` and `rhythm#r3`) keeps its box when it asks about the same concept. It is then listed, with a reason, in the existing `tests/fixtures/micro-retyped-slots.json`, keyed by the old-id slot (`pm.perform.tree#r0`) as the pins are. This is the same rule as micro-lessons design 5.3.
- **A new concept is seeded.** A slot whose new question asks about something else is marked `{ seed: … }`.
- **Indices are never reused.** A slot rewritten after its wave gets a fresh index (`#r<next>`), and a fix block may seed it (3.4).

### 3.3 What is not in the table

- **Module ids.** `pm.perform` does not become one perf module, because its lessons go to seven. Its medals, checks, tests, `seenIntros`, `seenLevels`, `lookBack` and `levelUpSeen` entries are not aliased. They stay as history (section 6).
- **Bank item ids.** A bank item moves with its source lesson into the new module's bank under a new id, `<newLessonId>#b<n>`. That is a content change. The only state holding bank ids is `tests[…].items`, which stays as history.
- **Part ids and `unclear` keys.** None exist for the old lessons. New parts are written under the new id.

### 3.4 Table rules (each one a test)

1. **Append-only, withdrawn blocks kept.** `tests/fixtures/alias-shipped.json` holds every block that has ever shipped, byte for byte. A block that is undone is kept there with `withdrawn: true`. The test is that `ALIAS_WAVES` equals the fixture's blocks without the withdrawn mark, in order, minus the withdrawn ones. A withdrawn block comes back only byte for byte as it was. If it must change, it comes back as a new block, and the targets of the withdrawn block can never be used again (rule 6).
2. Every source is a `pm.perform.*` id. Every target is a `perf.*` id that is in `MODULES` from its wave on.
3. Injective: no two sources share a target lesson, and no two old slots share a target slot.
4. No chains: no target is ever a source. Moving a lesson again needs a new design.
5. A wave moves all old lessons of its module at once.
6. No target id existed before its wave as a lesson, question or bank id, or as a target of a withdrawn block.
7. Every block has `seedDue`, the planned ship date or earlier, so seeded questions are due on wave day on every device.
8. Every pinned slot that changes kind is listed in `micro-retyped-slots.json` or marked `seed`.
9. **Fix blocks** (`{ wave: '<k>-fix<n>', slots: … }`) may only add new pairs from an old slot to a fresh target index. They never change an existing pair. Because the ledger is keyed by pair (4.1), a new pair is folded even where the old slot was folded before.

## 4. When and where the alias is applied (question 2)

### 4.1 The normaliser

`foldAliases(state, waves = ALIAS_WAVES)` in `src/core/idalias.js` is pure. To avoid an import cycle (`sync.js` imports `storage.js`, and `storage.js` will call the fold), the join rules `mergeLesson`, `mergePlans`, `pickReview` and the medal/title `higher` move to a leaf module, `src/core/joins.js`. `sync.js` and `idalias.js` both import from it.

If `courses.perf` is missing (for example in a merged row from an old client), the fold creates it first.

**Per lesson** (for each old lesson `o` with new id `n` in the table; subject `pm` → `perf`):

1. **Lesson record.** If `courses.pm.lessons[o]` exists: `courses.perf.lessons[n] = mergeLesson(courses.perf.lessons[n], courses.pm.lessons[o])`.
2. **Review boxes, through the ledger.** For each `courseReviews[K]` with `K = 'lang|o#r<i>'`, and each target `T = 'lang|n#r<j>'` that `slotTargets` gives for it:
   - let `P = K + '>' + T` and `sig = due|box` of the old entry, where a missing due counts as `''`;
   - if `folded[P] === sig`, skip;
   - otherwise, for a carry: `courseReviews[T] = pickReview(courseReviews[T], { …old, lesson: n, subject: 'perf' })`;
   - for a seed: if `T` has no entry, create `{ box: 1, due: block.seedDue, lesson: n, subject: 'perf', lastSure: false }`; an existing `T` is left alone;
   - then set `folded[P] = sig`.
3. **Plans.** Each plan in `courses.pm.plans` with `lessonId === o` is merged by plan id into `courses.perf.plans` with `lessonId: n`, using `mergePlans`. Plans have no path backwards, so they need no ledger.
4. **Device only, in `load()` only.** A `ui.planDraft` with `lessonId === o` becomes `{ subject: 'perf', lessonId: n }`.

**Once per fold, when the table is not empty:**

5. **Prepped events.** An event id in `courses.pm.prepped` whose event's stored `topics` holds `pm.perform` is added to `courses.perf.prepped`. This uses the merge's rule: set union, sorted newest first, capped at 50 (`sync.js:161`). It stops a second refresh, with a second XP payout, for an event already refreshed in pm. It is one-way: a refresh made in perf first lets the pm remnant refresh the same event once more. That is accepted: it means a few XP, once.

**Always, even with an empty table (release 0):**

6. **Title copy.** `titles.perf = higher(titles.perf, courses.perf.title)` and `courses.perf.title = titles.perf`. `awardFlair` also writes both places when it awards a perf title, so the copy never waits for the next fold.

Nothing else is written. Old entries (`courses.pm.lessons[o]`, the `lang|o#r<i>` boxes and the pm plans) are never changed or removed. Event topics are not rewritten. Readers see them through `topicsView` (4.3).

**`pickReview`** compares, in order: `due` (a missing due counts as `''`), then `box`, then `lastSure` (true wins), then `lesson`, `subject`, `drill` and `lang` as strings. It compares named fields, not JSON, so it is a true maximum and does not depend on argument order. `laterDue` in `sync.js` gets the same tie-break. The only course or speaking records it can affect on a tie differ in `lastSure`, which nothing reads, so behaviour does not change.

**The ledger, `courses.perf.folded`.** It is a map `'lang|o#r<i>>lang|n#r<j>' → 'YYYY-MM-DD|<box>'`.

- It sits inside `courses.perf`, not at the top level. The w0 client merges an unknown top-level key as "local copy wins whole" (`sync.js:234`), and it keeps that copy through every start (`storage.js:113`). So a top-level ledger would be reset to an old version by every w0 sync. Inside `courses.perf` it is safe: the w0 client's `load()` drops `courses.perf` at every start (`storage.js:129-133`), and its merge takes the remote copy whole when it has none (`sync.js:45-49`). Only a w0 session that stays open across two syncs can push a stale copy. The soak rule (5.1) makes that rare, and its effect is bounded (4.5).
- New clients merge it per key, taking the larger signature: `due` as a string first, then `box` as a number. That is the same order in which the old entries merge, so the ledger never runs ahead of the old entry it describes. `lastSure` is left out of the signature: nothing reads it, and the w0 client breaks ties on it differently.
- It is cleaned **by shape only**, in `load()` and in `sync.js` `clean`. The key must match `^(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}>(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}$`, and the value `^\d{4}-\d{2}-\d{2}\|[1-6]$` or `^\|[1-6]$`. It is **never** cleaned against the current table and has **no cap**. A wave-k phone must keep the ledger keys of wave k+1 that it does not know. Otherwise every newer phone folds those boxes again. It holds at most a few hundred entries.
- `courses.perf.title` is cleaned by shape (`{ rank 1..4, ts }`) in `load()` and `clean`. New clients merge it with `higher`.

### 4.2 Where it runs

| Moment | Call | Why |
|---|---|---|
| Load | end of `load()`, before `settleParts` | every screen reads a folded state; `settleParts` sees the new lesson with its parts |
| Merge | end of `mergeStates`, on the merged result, including the early return when the remote row is empty (`sync.js:231`), so a first sync also folds | data from the cloud, possibly written by an old phone, is folded before the syncer stores and pushes it |
| Import | `parseBackup` calls `load()` (and `importJson` calls it again; the fold is idempotent) | an old backup is folded like a stored state |

The syncer pushes the folded state. The cloud row then holds the old entries, the folded new ones and the ledger.

Import **replaces** the local state, as it does today. A learner without sync who imports a backup from before a wave loses the work done since then under new ids. That is the existing meaning of import.

### 4.3 Readers show only what this version can open

**The `isLive` rule.** An entry is live for a reader of subject `s` when:

- its lesson is listed in `lessons` of a module in `modules` with `subject === s`, that module is not `coming`, **and**
- for a review box, its slot index is below `meta.questions[lesson]`.

So a phone never counts a box for a slot its content lacks. That would give the load error in `ui/due.js:33-40`.

This one rule covers three cases:

- old entries after their wave (the old id is in no module);
- lagging phones (a wave-1 phone hides wave-2 perf entries);
- rollback (the undone module's entries are hidden).

It applies to every subject. Today an entry for a lesson outside the content can only produce a load error.

**Where the filter goes, and where it never goes.**

| Reader (filtered) | Writer or cleaner (never filtered) |
|---|---|
| `dueCourseQuestions`, `maintenanceQuestion` (`coursereview.js`); every count, session and map light goes through these | `scheduleCourseReview`, `applyExtra`, `load()`, `clean`, every merge, the fold |
| `livePlansOf(state, subject, modules)`, a new reader used by `openPlans`, `planStats`, the plan list and the apply pick | `plansOf` stays raw; `withPlans`, `answerPlan` and `skipPlan` keep using it |
| course summary: recent situations show `canonical(lessonId)` as the title and skip an entry that does not resolve | sessions are never rewritten |
| `topicsView(event, waves, modules)`: `pm.perform` is replaced by the perf modules that have received its lessons so far (in wave order), followed by `pm.perform` while it is in `MODULES`; the real-week screen (`topics[0]`) and `prepPick` read the view | stored `events[].topics` are never rewritten |

Every reader takes `(waves, modules)` with the live values as defaults (3.1). A filter in a writer, a cleaner or a merge would delete the hidden entries that rollback and lagging phones depend on. Test 16 checks that this never happens.

Exact-key lookups (`isOwned`, `moduleMastery`, `levelState`, `applyQuestionId`) use ids from the current content, so they never meet an old entry.

### 4.4 Why it is idempotent

- **Lessons, plans, prepped and title.** Each is a join (`mergeLesson`, `mergePlans` by id, set union with the merge's order and cap, `higher`) of the new value with a renamed copy of the old one. A second fold computes the same value.
- **Boxes.** After a fold, `folded[P]` equals `sig(old)` for every pair, so a second fold skips them all.

### 4.5 Why it converges

- **Merge order.** The fold runs after the merge, so the result is `fold(merge(a, b))`. The merge is per key with join rules, and the ledger merges in the same order as the old entries. So `merge(a, b)` and `merge(b, a)` hold the same old entries, ledger and new entries, and the fold does the same work.
- **A demotion stays.** A miss on the new id lowers the new box. The old entry has not changed, so its signature matches the ledger and the fold skips it. The miss survives every load and every merge with an unchanged old entry.
- **Old writers.** A write by an old phone changes `sig(old)`, so the next fold applies it once, with today's two-phone rule (`pickReview`). Between two phones today, "later due wins" can lose a miss once. The same holds here, no worse.
- **A stale ledger** (a w0 session open across two syncs, or a fresh device that pulls before the ledger arrives). The fold refolds that pair once, with `pickReview`. That can undo one demotion on that box once, the same bounded loss as between two phones. It cannot loop: the refold writes the current signature, and the larger one wins in every later merge.
- **Older new clients.** A wave-k client is the same code with `waves[0..k]` and the modules of wave k. It does part of the work and never anything the full table would undo, because blocks are frozen, there are no chains, and keys are pairs. A wave-k fold followed by a wave-k+1 fold equals the wave-k+1 fold alone.

### 4.6 An old phone that still writes old ids

"Old phone" means any client whose table lacks a lesson's block, including the frozen client from before release 0 (w0). It still shows the lesson under its old id in `pm.perform`.

| Key type | What the old phone does | At the next sync of a new client |
|---|---|---|
| Lesson record | marks `pm.perform.tree` read or passed | joined into `perf.kpis.tree`: passed stays passed, earliest dates win |
| Review box | answers `nl|pm.perform.tree#r2` | the signature changed, so it is folded once into `nl|perf.kpis.tree#r2` |
| Seeded slot | answers the old slot | the new slot keeps its own entry; the old answer is not carried |
| Plan | answers an old plan | merged by plan id into the perf copy: a real answer beats an open plan. If the old phone makes plan P1 and a new phone makes P2 for the same lesson under its two ids, the one-open-plan rule keeps the newer of the two in the perf list |
| `courses.perf` (with `folded` and `title`) | its `load()` drops `courses.perf` at every start; its merge passes the remote copy through; a session open across two syncs can push a stale copy | the cloud never loses `courses.perf`; a stale ledger causes at most one refold per pair (4.5); a stale title copy is healed by `higher` |
| `titles.perf` | `cleanTitles` strips it from the remote row, and it pushes the row without it | the fold restores it from `courses.perf.title` with its first ts: no second title moment |
| New-id boxes | kept by the union merge; its due pile filters `subject === 'pm'`, so it never sees them | unchanged |

Two things churn without doing harm, and test 11 names them:

- On a tie that differs only in `lastSure`, the old phone keeps its local record while a new client takes the maximum.
- The two clients pick event records differently.

The old phone does not see progress made under new ids (M1 a). It updates at its next online start, and then folds everything.

**Mixed versions within one session.** A new service worker takes over at once, but the page reloads only on the home screen (`app.js:372-383`). A session that stays open keeps the old index and may fetch the new content files, so a moved lesson opened under its old id shows a load error until the reload. No data is at risk.

## 5. Module by module (D7 b) (question 3)

### 5.1 Release 0, the soak, and the rollback floor

**Its first commit** freezes the w0 client: `tests/fixtures/perf-w0-client/` gets the current `storage.js`, `sync.js` and their imports, before `perf` reaches any whitelist.

**Then release 0 ships:**

- the subject plumbing (design 2.2), with `perf` in `defaultState` and in every whitelist (`courses`, `cleanTitles`, `ui.subject`, `ui.planDraft`);
- `joins.js`, `foldAliases`, `courses.perf.folded`, `courses.perf.title`, `isLive`, `livePlansOf`, `topicsView`, `pickReview` and the `laterDue` tie-break;
- the `retiring` module flag with every reader change in 5.4;
- the synthetic fixtures and every test in section 9.

`ALIAS_WAVES` is `[]` and no perf module is in `MODULES`, so the learner sees nothing new. From then on, no wave adds a stored key or changes code that touches state. A wave appends data and content only. If a new stored key is ever needed after release 0, it needs its own design.

**Soak.** Wave 1 ships no sooner than 14 days after release 0, and only after Merijn has opened the app on each of his devices on release 0. That leaves almost no w0 client to push a stale `courses.perf` copy.

**Rollback floor.** Once wave 1 has shipped, never roll back past release 0. A client from before release 0 rebuilds `courses` from its own whitelist and drops `courses.perf` at every load (`storage.js:129-133`). It also drops `titles.perf` and a perf plan draft. On a phone without sync, its next save loses all perf progress for good. A fix goes forward, or back as far as release 0, never further.

### 5.2 How the table grows

Each wave appends one block, with its wave number, module and `seedDue`. The block is written in the wave's brief, reviewed, and frozen when the release is pushed. `alias-shipped.json` is updated in the same commit. A rollback is a forward release (a new `CACHE`) that ships the table without the block and marks the block `withdrawn` in the fixture (3.4, rule 1). A slot fixed after its wave gets a fresh index and, where it must be seeded, a fix block.

### 5.3 Keeping a learner's state in one place

In each release, a lesson lives under exactly one id: before its wave only under the old id (in `pm.perform`), from its wave only under the new id (in its perf module). The release that adds the block also removes the old id from `pm.perform` and adds the new id to the perf module, in the same commit. The fold runs before any screen reads state, and readers see only live entries (4.3). So within one release there is never a moment when two ids are both live. Across releases, old-id data flows into the new id through the fold, once per change, and never the other way.

### 5.4 `retiring`: what `pm.perform` is during waves 1 to 6 (M4 a)

From wave 1, `pm.perform` carries `retiring: true`. It has no `topics`. Its `lessons` and `questions` hold only the lessons still waiting, and it leaves `BANKS`. The validator allows `retiring` only on `pm.perform`. No module is flat today, so this is new behaviour in shared screens, and each row below is a code change with a test (test 23) on a synthetic retiring module in release 0.

| Where | What `retiring` does |
|---|---|
| `medalFor` (`flair.js:29-37`) | returns null: no new bronze, silver or gold, not even from an old perfect check |
| stored medal display | not shown; the stored medal stays in the data (D8 b) |
| `courseStanding` (`flair.js:105-113`) | the module counts for nothing: neither its lessons nor its medal. Stored titles are never lowered, but its earlier gold no longer helps toward the next pm rank |
| `backfillFlair` (`flair.js:211-226`) | skips it |
| `fullMoon` (`badges.js:126-131`) | not banked once it leaves `BANKS`, so it no longer blocks the badge; a learner with gold on every other banked pm module may get `fullMoon` at wave 1 |
| `openTests`, `testSpecs`, `newLookBacks` (`testrules.js:88-90`, `lookback.js:16-21`) | no tests and no look-back (no bank); its old test records stay as history |
| `levelUpStep` (`levelup.js:43`) | null for a retiring module |
| `topicRows` (`course.js:426-428`) and the course home (`coursehome.js:199`) | `topicRows` returns null, so the module screen takes the flat path: a plain list of the waiting lessons |
| `recommendedModule`, `nextCourseLesson` (`course.js:473`) | never recommends it; its lessons can still be opened from its own screen |
| `pickableModules`, `cleanTopics` (`realweek.js:40-42`) | it cannot be picked for a new event; existing events keep it through `topicsView` |
| `prepPick` (`course.js:573-588`) | still prepares its waiting lessons for an event that lists it |
| due reviews | its waiting lessons' boxes stay live (they are in a current module) |
| pm map and `pm.field.people` | its place stays until the last wave, with no medal ring |
| openers (`openers.pm.js:516-558`) | removed at wave 1 (no topics); its intro text stays |
| bank | leaves `BANKS` at wave 1. The items of lessons still waiting move to `docs/superpowers/content/drafts/pm.perform-bank-waiting/`, outside the validator (which errors on bank files of a module not in `BANKS`, `validatebank.js:297`). Each comes back into the receiving module's bank at its wave, with its topic field set to the new topic and a new id |

### 5.5 What each wave's release must contain

1. The new block appended to `ALIAS_WAVES`, and `alias-shipped.json` updated.
2. The perf module entry in `MODULES`: new lesson ids, topics, levels and `questions` counts, plus its map place, field, intro text and openers.
3. The moved lessons rewritten under the new ids and split into micro parts. Pinned recall slots stay at their index. Every retyped or seeded slot is listed (3.2). Every appended slot is noted in the brief.
4. The module's bank: moved items (from the waiting folder) under new ids, new items, and the blueprint.
5. `pm.perform`: the moved ids out of its `lessons` and `questions`. Wave 1 also sets `retiring` and makes the cuts listed in 5.4. In the last wave `pm.perform` leaves `MODULES`, `FIELDS`, the pm map, `introtext.js` and the SW `SHELL`, and `tests/fields.test.js`, `tests/breadth.test.js` and the `e2e/smoke.mjs` steps that open `pm.perform` are updated.
6. Field film data: `films/pm.field.people.html` `film-data.lessons` and the picture refs (`pm.perform.tree#0`, `pm.perform.board#1`) are rewritten to the new ids of the wave's lessons. This is a data edit, or a re-render if a spoken line changes. A test checks that every lesson id in every film's `film-data.lessons` is in `MODULES`.
7. Tests: the wave's rows in `perf-before.json` run through section 9 with the real block; the progress-keep pins are found through the alias.
8. A `CACHE` bump, the `SHELL` entries, the three checks, and an opus review (it touches state).

### 5.6 Side effects per wave

- **Titles.** Taking `pm.perform` out of the pm standing can raise the pm title once at wave 1. A perf title can come from moved progress. The fold awards nothing itself. As with any title today, the perf title is stored by `awardFlair` at the next finished lesson in any subject (`flair.js:181-183`), or quietly after a sync (`afterSync`, `app.js:164`). A "title moment" is one newly stored `titles[s]` entry, and the test allows at most one per subject per wave.
- **`fullMoon`.** It may unlock at wave 1, from gold on the other pm modules (5.4).
- **The daily review limit and keep-sharp question are per subject.** On wave day a keep-sharp question can come in both pm and perf, and a skip in pm does not apply to perf. It happens once and does no harm, so `lastMaintenance` and `dueSkip` are not folded.

## 6. What is kept, renamed or never touched (question 4)

| Data | Under D5 c |
|---|---|
| Lesson progress (read, passed, perfect, opened, situation, pushback) | **copied** to the new id; the old record is kept |
| Review boxes (SRS history) | **copied** to the new question id with `lesson` and `subject: 'perf'`, once per change (ledger); the old box is kept. A seeded slot gets a fresh box-1 entry instead (M2 a) |
| Pinned recall questions | **kept at the same index** under the new id; a retyped slot needs a listed reason |
| Appended recall slots (for example `perf.kpis.steer#r4`) | **no box** for a learner who passed the old lesson; the slot is asked when he takes the lesson again. Until then, that level and its module are not "owned" (`course.js:317-323`, `:410-416`). This matches the micro precedent |
| Plans | **copied** by plan id with the new `lessonId`; the old plan is kept and hidden |
| Prepped events | **copied** from `courses.pm.prepped` to `courses.perf.prepped` for events about `pm.perform` |
| Event topics | **never touched**; read through `topicsView` |
| `pm.perform` medal, module check, practice-test records | **never touched**, not shown from wave 1 (M4 a, D8 b), not counted toward any medal or title |
| New perf medals and test scores | **start fresh** |
| Titles | **never lowered**; the perf title is mirrored in `courses.perf.title` |
| Sessions log, `history` | **never touched** |
| `seenIntros`, `seenLevels`, `lookBack`, `levelUpSeen` | **never touched**; the learner sees each new module's intro and openers once |
| XP, `xpDays`, `days`, streak, freezes, badges | **never touched** by the fold. A passed lesson stays passed, so its parts are not offered for XP again |
| `unclear` taps | none exist for the old lessons |

## 7. Server side (Supabase) (question 5)

No server migration is needed. The cloud stores one `progress` row per learner, with the whole state as JSON (`src/core/cloud.js`), and never interprets ids. The client folds on load and on merge, and the syncer pushes the folded state, so each row fills in by itself the next time the app opens. The client only adds keys to its own row. That keeps to "additive only" and needs no service role key.

A server-side migration would not help:

- It cannot stop an old phone from writing old ids, so the client fold is needed anyway.
- It may not delete anything.
- It would repeat the fold logic in SQL for each of the seven waves.
- It would not cover learners without sync.

A learner who never opens the app again keeps a row with old ids only. That is harmless, and the row is folded on the day he returns.

There is no safety copy, neither on the phone nor on the server (M3 b). Nothing in this design relies on one. Safety rests on copy-never-move, the ledger, the allow-list, the rollback floor, the soak, and the tests in section 9.

## 8. Risks and rollback (question 7)

### 8.1 Undoing a wave

To undo wave k (k ≥ 1), ship a forward release with a new `CACHE`. It carries the wave-k-1 content and a table without block k, and it marks block k `withdrawn` in `alias-shipped.json`. Nothing is lost:

- Every old entry is as it was, plus anything old phones wrote since. The client shows the moved lessons in `pm.perform` with all progress up to the wave.
- Work done under new ids stays in the row (the union merge, and `perf` whitelisted since release 0). The allow-list keeps it out of view: no phantom due counts and no load errors. During the undo, the moved questions are due again under their old ids in pm.
- Shipping block k again, byte for byte, folds both periods together. Old-id changes made during the undo have new signatures and are folded once. At worst the learner has done a lesson twice.
- If block k must change, it comes back as a new block with new targets (3.4, rules 1 and 6). The ledger is keyed by pair, so the new targets are folded in full.
- The ledger and title copy live in `courses.perf`, which exists from release 0, so an undo never strips them.

A wrong slot mapping in a shipped block cannot be edited. A fix block adds the right pair (3.4, rule 9). The wrongly carried box on the first target stays a schedule error, and that question's next reviews correct it.

There is no snapshot to restore from (M3 b). A release with a bug that drops or corrupts data in a way the fold cannot repair has no separate copy to fall back on. The protection against that is the testing before each release (section 9) and the opus review per wave.

### 8.2 Risks, in order

1. **A release bug with no copy to restore from (M3 b).** Mitigation: every test in section 9 runs in release 0 against a synthetic seven-wave table, and again with each real block; plus an opus review per wave.
2. **The fold re-imposing an old value.** Mitigation: the ledger, keyed by pair, kept in `courses.perf`, cleaned by shape only; tests 5, 6 and 12.
3. **A reader showing an entry it should not, or a writer deleting one it should keep.** Mitigation: the allow-list only in readers (4.3); tests 15 and 16.
4. **A join that is not a true join.** Mitigation: the named-field tie-break; test 3.
5. **An edited, chained or silently re-shipped block.** Mitigation: `alias-shipped.json` with withdrawn blocks, and the table rules (3.4).
6. **Rolling back past release 0.** Mitigation: the floor in 5.1, written into the integrator notes.
7. **A stale w0 ledger.** Mitigation: the ledger lives in `courses.perf`, plus the soak (5.1). The remaining effect is at most one refold per pair (4.5).
8. **The flat `retiring` path is new.** Mitigation: the reader table in 5.4 and test 23.
9. **Seven state-touching releases.** After release 0 each is data only, but each still gets an opus review.

## 9. Tests (question 6)

All of these are written in release 0 and run there against synthetic fixtures. Each wave runs them again with its real block and modules.

**Fixtures**

- `tests/fixtures/perf-w0-client/`: frozen in **release 0's first commit**, before `perf` reaches any whitelist. It is used for old-phone and sync tests, never as a rollback target.
- `tests/fixtures/perf-waves-synthetic.js`:
  - a seven-wave table with the 3.2 rows, at least one `seed` slot, at least one carry with i ≠ j (`r1 → r3`), one fix block, and one withdrawn block;
  - `modulesAt(k)`: synthetic module lists for each prefix, with `pm.perform` shrinking (`retiring` from k = 1), the perf modules growing, and `questions` counts that include one appended slot.

  A "wave-k client" in every test is the current code with `(waves[0..k], modulesAt(k))`. That is exact, because the fold and the readers take both as arguments and the code does not change after release 0.
- `tests/fixtures/perf-before.json`: a rich state from before the move, for all 16 lessons. It has:
  - passed and perfect lessons, and read-only ones;
  - boxes 1 to 6 in nl and en, including the rewritten slots, an entry without `lastSure` and an entry without `due`;
  - an open plan and an answered plan;
  - sessions with situations;
  - the gold `pm.perform` medal with its check and test records;
  - `seenIntros` and `seenLevels`;
  - an event with topic `pm.perform` that is in `courses.pm.prepped`;
  - a pm title and a `ui.planDraft`.
- `tests/fixtures/alias-shipped.json` (shipped blocks, withdrawn ones kept) and `tests/fixtures/perf-alias-plan.json` (the planned source → module rows).
- `tests/fixtures/v13-pm.perform-recall-keys.json`, extended to pin all 16 lessons before wave 1. Retyped slots are listed in `micro-retyped-slots.json`, keyed by old-id slots.

**Fold properties** (`tests/perf-alias.test.js`, run on seeded random states built from the fixtures, as `micro-sync.test.js` does)

1. Idempotent: `fold(fold(s))` deep-equals `fold(s)`, for every prefix table.
2. Repeated load: `load(save(load(x)))` deep-equals `load(x)`; `parseBackup` of a pre-move backup equals `load` of it.
3. Merge in both orders: `fold(merge(a, b))` and `fold(merge(b, a))` agree on every new-id entry, every old entry and the ledger. `pickReview` and the signature order are commutative, including for a missing `due` and a missing `lastSure`.
4. Old entries untouched: every old-id entry in `fold(s)` deep-equals the one in `s`.
5. A demotion survives. Fold, then a miss on a moved question (and, separately, `applyExtra` moving its due date forward), then `load(save(·))` and a merge with a state whose old entry is unchanged: the new box keeps the demoted value.
6. The exact oracle for boxes. For each pair P, when `sig(old) !== folded[P]` before the fold: carry gives `new = pickReview(new_before, T(old))`, and seed gives box 1 at `seedDue` if `new_before` is empty, else `new_before`. When the signatures are equal, `new = new_before`. After the fold, `folded[P] = sig(old)`.
7. Partial tables: `fold_k+1(fold_k(s))` equals `fold_k+1(s)` for every k, including over a fix block.
8. Nothing else moves: `xp`, `xpDays`, `days`, `streak`, `badges`, medals, checks, tests, sessions and `history` are equal before and after. `titles` changes only by the title copy.
9. Seeding: box 1 at `seedDue` on every device and in either merge order, only where the old slot had an entry, never over an existing new entry.
10. Withdrawn and re-shipped: a block folded, withdrawn, then re-shipped with a different target folds the box into the new target in full.

**Old client against new client** (`tests/perf-oldclient.test.js`)

11. Every order of three syncs between the w0 client, a wave-k client and the current client (the `micro-sync` loop), each doing one random action between syncs:
    - nothing passed is lost;
    - every change made on a new-id box survives, except the one bounded refold in test 12;
    - the cloud never loses `courses.perf`;
    - `titles.perf` comes back from `courses.perf.title` with its first ts, with no second title moment;
    - after any new client syncs, the cloud ledger is at least what that client held;
    - after a final round in which each device syncs twice, every new client shows the same canonical state.

    The known, accepted differences are asserted as such: churn on `lastSure` ties and on event records, and the one-open-plan rule keeping the newer of two plans made under the two ids.
12. A stale ledger. A w0 session open across two syncs pushes a stale `courses.perf`, and a fresh device pulls it: each pair is refolded at most once, nothing passed is lost, and the next sync of any new client restores the larger ledger.
13. A lesson the w0 client passes after the wave, and a box it answers, arrive in the new module on the next sync of a new client.
14. Rollback: wave k, then the withdrawn-k release, then wave k again, loses nothing from any period. The withdrawn-k client shows no due count, plan or load error for the undone module.

**Readers and writers**

15. Readers are blind to hidden entries. For a folded fixture `s`, every exported reader gives the same output on `s` as on `strip(s)`, which is `s` without every entry `isLive` rejects. The readers covered:
    - due count, due session, maintenance and map light;
    - live plans, plan stats and the apply pick;
    - the course summary;
    - medals, titles, badges and mastery;
    - prep pick and the real-week refresh.

    This runs for every `(waves[0..k], modulesAt(k))`. A box for a slot index at or above `meta.questions[lesson]` is hidden. This replaces the regex lint. A short lint stays only as a hint: no hand-rolled id prefix outside `index.js`.
16. Writers and cleaners keep hidden entries. Save, load, `clean`, merge (both orders) and the fold on a state full of hidden entries (old ids, unknown perf lessons, unknown ledger keys) keep every one of them byte for byte. A lagging client (`waves[0..1]`) keeps the ledger keys and perf entries of later waves through its `load()` and `clean`.
17. Import after the waves. An export from before wave 1, imported on a full-table client, then merged with a cloud row that holds newer new-id entries and a newer ledger: nothing in the cloud row is lost, and nothing passed in the export is lost.

**Table, content and screens**

18. The table rules in 3.4, run on the synthetic table, and with each wave on the real one. Every block's lessons equal the `perf-alias-plan.json` rows for its module.
19. `ALIAS_WAVES` equals the non-withdrawn blocks of `alias-shipped.json`, in order, byte for byte.
20. Alias sources have no `parts` in content and no `unclear` keys in the fixture until their wave.
21. `progresskeep`: every pin of all 16 lessons is found through the alias at the same index, with the same kind and answer, unless it is listed in `micro-retyped-slots.json` or marked `seed`.
22. UI: a moved lesson's questions appear only in the perf due pile; a pm plan for a moved lesson is not asked; the course summary shows a situation logged under an old id with its new title; an event about `pm.perform` refreshes the perf module once; every lesson id in every film's `film-data.lessons` is in `MODULES`.
23. `retiring` (synthetic in release 0, `pm.perform` from wave 1): every row of the 5.4 table, namely:
    - a flat list and no topics;
    - no medal, check or test record earned;
    - not counted in the standing, not recommended, not pickable for a new event;
    - its waiting lessons still prepped and reviewed;
    - no level-up and no look-back;
    - `fullMoon` not blocked by it.

## 10. Decisions for Merijn (all answered, 21 Dec)

**M1. Should a phone that has not updated yet see progress made under the new names?**
**Confirmed: a. No, copying goes one way, old name to new.** Cost: until that phone updates, it shows the moved lessons as they were at the wave. Nothing is lost.
(Not chosen: b, also copy back to the old names. Cost: old names written forever, about twice the logic and tests.)

**M2. A rewritten question: what happens to its review box?**
**Confirmed: a. Keep the box when the new question asks about the same concept, as with the Engineering calculations that became tap questions. Otherwise start it again at box 1, so it still comes up in reviews.** Cost: a learner can count as owning a new wording he has not seen, and each carried question needs a written reason that the review checks.
Separate from this: a question **added** to an old lesson (as the Basis rework adds `r4`) has no box for learners who already passed. It is asked when they take the lesson again, and until then that level is not "owned".
(Not chosen: b, always start again at box 1, where owners see those questions again and lose "owned" for some weeks; c, start nothing, where the new question is never asked and "owned" is out of reach.)

**M3. A safety copy before each wave?**
**Confirmed: b. No extra copy.** Cost: nothing to build, but if a release has a bug that drops or damages data, there is no separate copy to restore from. Safety rests on copy-never-move, the ledger, the rollback floor, the soak and the tests.
(Not chosen: a, a copy on the phone before each wave; c, a Supabase snapshot table.)

**M4. While "Sturen op prestaties" shrinks (waves 1 to 6), what does it show and what can it earn?**
**Confirmed: a. A flat list of the lessons still waiting, with no topics, no tests, and no new medal or test record after wave 1.** What was earned before stays in the data. Cost:
- its practice tests disappear at wave 1, and a learner working toward its medal earns the new modules' medals instead;
- its stored gold stops counting toward the next Projects title (stored titles never go down);
- the flat module screen is unused today, so it is new, tested behaviour in shared screens (5.4).

(Not chosen: b, keep topics with gaps, which means more new code and a module that looks broken; c, let it shrink as it is, where it earns medals and title steps without new learning.)

## 11. Review findings and how they were handled

### First review (`.superpowers/sdd/perf-id-migration-review.md`)

| Finding | Handled in |
|---|---|
| C1: the box fold re-imposed the frozen old box | ledger (4.1), release 0 (5.1), tests 5, 6, 12 |
| I1: rollback and partial tables showed phantom entries | `isLive` allow-list (4.3), tests 14, 15 |
| I2: M2's cost was wrong, and the precedent was missing | M2 rewritten; slot rules (3.2); seeding (4.1); test 9 |
| I3: null slots in a shrinking `pm.perform` | avoided by M4 a; `retiring` (5.4); test 23 |
| I4: `titles.perf` stripped by w0 clients | title copy in `courses.perf.title` (4.1, 4.6); test 11 |
| I5: rollback past release 0 | floor in 5.1; every new key in release 0 |
| I6: the lint could be got around | behaviour tests 15, 16 |
| Minors: `prepped`, event topics, `pickReview`, `courses.perf` creation, all 16 pins, parts and `unclear`, `fullMoon`, wording, churn, `lastMaintenance`/`dueSkip`, two open plans, import, `mapNextModule` | 4.1 step 5; `topicsView`; 4.1; 4.1; fixtures; test 20; 5.4, 5.6; section 1; test 11; 5.6; 4.6; 4.2; section 2 |

### End-to-end review (`.superpowers/sdd/2026-12-21-deck/perf-migration-fable-review.md`)

Each claim was checked against the code before the text changed: `sync.js:45-49, 153, 161, 231, 234`; `storage.js:113, 129-133`; `flair.js:29-37, 105-113, 181-183, 211-226`; `badges.js:126-131`; `testrules.js:88-90`; `lookback.js:16-21`; `levelup.js:43`; `realweek.js:40-42`; `course.js:426-428, 473, 791-839`; `validatebank.js:77-84, 297`; `app.js:148-150, 164, 372-383`; `progresskeep.test.js:18-22`; the field film data; and the kpis drafts.

| Finding | Handled in |
|---|---|
| I1: the w0 client overwrites a top-level ledger | ledger moved to `courses.perf.folded` (4.1); soak rule (5.1); bounded refold (4.5); test 11 restated, test 12 added |
| I2: tests could not run in release 0; "shorter table" was not exact | helpers and readers take `(waves, modules)` (3.1, 4.3); synthetic seven-wave table and `modulesAt(k)` (9); `perf-alias-plan.json` |
| I3: `retiring` unspecified; bank and openers contradicted it | 5.4 reader table; bank waiting folder; openers removed at wave 1; test 23 |
| I4: the snapshot was not buildable | retired: Merijn chose M3 b, no snapshot; nothing relies on one (7, 8.1, 8.2) |
| I5: a withdrawn and re-shipped block was unguarded | withdrawn blocks kept in `alias-shipped.json`; ledger keyed by pair; fix blocks; rollback as a forward release (3.4, 5.2, 8.1); tests 10, 19 |
| I6: where the allow-list goes; how the ledger is cleaned; scope of the fold steps | `isLive` rule and the reader/writer table (4.3); clean by shape, no table, no cap (4.1); steps split per lesson, once per fold, always (4.1); test 16 |
| I7: test gaps; when to freeze w0 | exact oracle (test 6); tests 12, 16, 17 added; missing `due`/`lastSure` in fixtures; w0 frozen in release 0's first commit (5.1, 9) |
| Minor: signature | `due|box` only, with a defined order (4.1) |
| Minor: slots default | unlisted slots carry at the same index (3.1) |
| Minor: appended slots | section 6 and M2 note; synthetic appended slot |
| Minor: slot bound | `isLive` requires index < `questions` (4.3); test 15 |
| Minor: title moment | defined in 5.6; awarded by the existing paths |
| Minor: title copy lag | `awardFlair` writes both places; shape clean; fold on the empty-remote path (4.1, 4.2) |
| Minor: prepped copy is one-way | accepted and stated (4.1 step 5) |
| Minor: seed date | `seedDue` is the planned ship date or earlier (3.4, rule 7) |
| Minor: wave numbers, `perf.data` | numbered in 3.2 |
| Minor: D6 b levels | wave 2 levels provisional (3.2) |
| Minor: field film data and tests naming `pm.perform` | section 2; 5.5 items 5 and 6; test 22 |
| Minor: retyped-slot fixture | `micro-retyped-slots.json`, keyed by old-id slots (3.2, test 21) |
| Minor: mixed versions | stated in 4.6 (no data risk) |
| Minor: import cycle | join rules in the leaf `joins.js` (4.1) |
| M4 a true cost | stated in M4 |
