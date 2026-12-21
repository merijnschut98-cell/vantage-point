# Performance subject: new lesson ids and the learner-data move (D5 = c)

Status: design only, no app code. Decided by Merijn: D5 c (new ids plus migration, confirmed 21 Dec knowing the cost), D7 b (module by module, up to seven waves), D8 b (old `pm.perform` medal and scores kept in the data only). This replaces section 2.4 of `2026-12-13-perf-subject-design.md` ("The move itself"); the rest of that design (subject plumbing in 2.2, content pipeline in 3) still holds.

## 1. In plain words (for Merijn)

The 16 old lessons in "Sturen op prestaties" get new names (ids) when they move into the new subject, for example `pm.perform.smart` becomes `perf.goals.smart`. Everything the app remembers about a lesson is filed under its name: passed or not, the review boxes of its questions, plans, and so on. So when a name changes, that memory must follow.

How it follows:

- **A fixed list of old name → new name.** Once a name pair is shipped, it never changes and never goes away. The list only grows: one block per wave.
- **Copy, never move.** Every time the app starts and every time it syncs, it copies what it knows under the old name onto the new name. The old entry stays exactly as it was. Copying twice gives the same result as copying once, so it is safe to do it all the time.
- **The best of both wins.** If both names hold something (for example a phone that has not updated yet keeps practising under the old name), the app combines them with the same rule it already uses between two phones: a passed lesson stays passed, a review box takes the most recent schedule.
- **The app only reads the new name.** Old entries stay in the data as a safety copy but are never shown, so nothing appears twice.
- **One module per release (D7 b).** Each wave moves the old lessons of exactly one new module, never part of one. The copying code is written once, in the first release; each later wave only adds its block to the list.
- **No change on the server.** The cloud keeps one record per learner and only ever adds to it. The phone does all the copying.
- **Undo is safe.** Because the old entries are never changed, going back to the previous release shows everything as it was before the wave. Work done in the new module meanwhile stays in the data and comes back when the wave is shipped again.

What you would notice as a learner: the moved lessons show up in Prestaties with your progress, your review questions keep their schedule, the old "Sturen op prestaties" medal and test scores stay in your data but are no longer shown (D8 b), and three rewritten calculation questions in the first wave start fresh (decision M2).

## 2. Every place an id is a key (inventory)

From `src/core/storage.js`, `sync.js`, `course.js`, `coursereview.js`, `practicetest.js`, `testrules.js`, `flair.js`, `micro.js`, `unclear.js`, `badges.js`, `src/ui/levelup.js`, `lookback.js`, `cloud.js`. "Synced" means it is in the Supabase row.

| Key or field | Shape | Synced | Holds a lesson, question or module id |
|---|---|---|---|
| `courses[s].lessons` | `lessonId → { read, passed, perfect, opened, sayIt, situation, pushback, parts }` | yes | lesson id (key) |
| `courseReviews` | `'lang|questionId' → { box, due, lesson, subject, lastSure }`, questionId `<lessonId>#r<n>` | yes | question id (key), `lesson` and `subject` (fields) |
| `courses[s].plans` | list of `{ id, lessonId, … }` | yes | `lessonId` (field) |
| `courses[s].sessions` | log `{ day, kind, lessonId?, testId?, moduleId?, ts }` | yes | `lessonId`, `testId`, `moduleId` (fields) |
| `courses[s].medals` | `moduleId → { tier, ts }` | yes | module id (key) |
| `courses[s].checks` | `moduleId → { last, best, total, perfect }` | yes | module id (key) |
| `courses[s].tests` | `'<moduleId>/topic/<topicId>'` or `'<moduleId>/level/<n>' → { …, byTopic, items }` | yes | module and topic ids (key), question and bank ids in `items` |
| `courses[s].seenIntros` | list of module ids | yes | module id |
| `courses[s].seenLevels` | list of `'<moduleId>/<topicId>#<level>'` | yes | module and topic id |
| `events[].topics` | list of module ids | yes | module id |
| `unclear` | `'lang|lessonId|partId|block|version' → { ts, s }` | yes | lesson id (key) |
| `titles` | `subject → { rank, ts }` | yes | subject only |
| `xp`, `xpDays`, `days`, `streak`, `freezes`, `badges` | numbers and dates | yes | none |
| `ui.planDraft` | `{ subject, lessonId, text }` | no (device) | lesson id |
| `ui.lookBack`, `ui.levelUpSeen` | `'<moduleId>:<level>'`, `moduleId → true` | no (device) | module id |
| Content: bank items | `<lessonId>#b<n>`, never reused, `variant:` points at a lesson question | n/a | lesson id |
| Content: pinned recall slots | `tests/fixtures/v13-pm.perform-recall-keys.json` (kind and answer per `#r<n>`) | n/a | lesson id |

`subject` is also derived from ids in code: `moduleOf` and `subjectOf` in `src/content/courses/index.js`, `dueCourseQuestions` filters on the stored `subject`, `mapNextModule` calls `moduleOf` on question ids.

The old lessons have no micro parts yet (they are split when their module is built, under the new id), so there are no `parts` and no `unclear` taps under an old id today.

## 3. The id map (question 1)

### 3.1 Where it lives

One file, `src/content/courses/aliases.js`, exporting `ALIAS_WAVES`: a frozen, append-only list of wave blocks. `index.js` and the normaliser import it; nothing derives it from `MODULES`.

```js
// Shipped blocks are frozen forever: never edit, reorder or remove one (tests/fixtures/alias-shipped.json pins them).
export const ALIAS_WAVES = Object.freeze([
  Object.freeze({
    wave: 1, module: 'perf.kpis',
    lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', /* … */ },
    // Recall slots: old index → new index, or null when the question was rewritten (history retired).
    slots: { 'pm.perform.tree': { r0: null, r1: null, r2: 'r2', r3: 'r3' }, 'pm.perform.strategymap': { r0: null, r1: 'r1', r2: 'r2', r3: 'r3' } },
  }),
]);
```

A lesson without a `slots` entry maps every recall slot to the same index. Derived at import time, also frozen: `LESSON_ALIAS` (old → new lesson id), `QUESTION_ALIAS(questionId)` (old `#r<n>` → new `#r<m>` or null), `canonical(lessonId)` (new id for an old one, the id itself otherwise).

### 3.2 The full table (proposed ids; each is frozen when its wave ships)

Module, topic and level come from research table 3a. New slugs keep the old slug unless it would repeat the module name. The writer brief of each wave confirms the slugs before writing; after the wave ships they never change.

| Wave (D2 order, D3 first) | Old id | New id | Level old → new | Recall slots |
|---|---|---|---|---|
| 1 perf.kpis | pm.perform.kpis | perf.kpis.steer | 1 → 1 | r0–r3 same |
| 1 | pm.perform.tree | perf.kpis.tree | 2 → 2 | r0, r1 retired (calculations rewritten to read-and-judge); r2, r3 same |
| 1 | pm.perform.kpicard | perf.kpis.kpicard | 3 → 2 | same |
| 1 | pm.perform.strategymap | perf.kpis.strategymap | 4 → 4 | r0 retired (calculation rewritten); r1–r3 same |
| 2 perf.goals | pm.perform.smart | perf.goals.smart | 1 → 1 | same |
| 2 | pm.perform.targets | perf.goals.targets | 2 → 2 | same |
| 2 | pm.perform.hoshin | perf.goals.hoshin | 3 → 3 | same |
| 2 | pm.perform.deming | perf.goals.deming | 4 → 4 | same |
| later | pm.perform.signals | perf.variation.signals | 4 → 3 | same |
| later | pm.perform.board | perf.dashboards.board | 1 → 2 | same |
| later | pm.perform.rhythm | perf.rhythm.cadence | 2 → 2 | same |
| later | pm.perform.monthly | perf.rhythm.monthly | 3 → 2 | same |
| later | pm.perform.gaming | perf.behaviour.gaming | 2 → 2 | same |
| later | pm.perform.campbell | perf.behaviour.campbell | 3 → 3 | same |
| later | pm.perform.dialogue | perf.conversation.dialogue | 1 → 2 | same |
| later | pm.perform.coach | perf.conversation.coach | 4 → 4 | same |

Seven waves, one per module that receives old lessons; `perf.data` receives none and needs no alias. Waves 3 to 7 follow the D2 module order. A slot is retired only when its question is replaced by a different one (the three calculations Merijn asked to rewrite; any later rewrite the review finds). A pinned slot that keeps its question keeps its index, so `progresskeep` still holds through the alias.

### 3.3 What is not in the table

- **Module ids.** `pm.perform` does not become one perf module (its lessons go to seven), so medals, checks, tests, `seenIntros`, `seenLevels`, `lookBack` and `levelUpSeen` keyed by `pm.perform` are not aliased. They stay as history (section 6).
- **Bank item ids.** Bank items move with their source lesson into the new module's bank under new ids `<newLessonId>#b<n>` (a content change). Their old ids go to the `retired` list of the `pm.perform` bank. The only state that holds bank ids is `tests[…].items`, the last attempt of an old `pm.perform` test, which stays as history.
- **Part ids and `unclear` keys.** None exist for the old lessons (2). New parts are written under the new id.

### 3.4 Table rules (each a test)

1. Append-only: a shipped block is never edited, reordered or removed (pinned by `tests/fixtures/alias-shipped.json`).
2. Every source is a `pm.perform.*` id; every target is a `perf.*` id that is in `MODULES` from that wave on.
3. Injective: no two sources share a target; slot maps are injective too.
4. No chains: no target is ever a source. If a lesson must move again, that needs a new design.
5. A wave moves all old lessons of its module at once; a module never holds both an alias target and a still-unmoved old lesson it should receive.
6. No target id existed as a lesson, question or bank id before its wave (it has no history of its own to clash with).

## 4. When and where the alias is applied (question 2)

### 4.1 The normaliser

`foldAliases(state, waves = ALIAS_WAVES)` in `src/core/idalias.js`, pure. For each old lesson `o` with new id `n` (subject `pm` → `perf`):

1. **Lesson record.** If `courses.pm.lessons[o]` exists: `courses.perf.lessons[n] = mergeLesson(courses.perf.lessons[n], courses.pm.lessons[o])`.
2. **Review boxes.** For each `courseReviews['lang|o#r<i>']` whose slot maps to `r<j>`: `courseReviews['lang|n#r<j>'] = pickReview(current, { …old, lesson: n, subject: 'perf' })`. A retired slot is skipped.
3. **Plans.** Each plan in `courses.pm.plans` with `lessonId === o` is merged by plan id into `courses.perf.plans` with `lessonId: n`, using `mergePlans`.
4. **Events.** An event whose `topics` holds `pm.perform` gets the wave's module added (set union; `pm.perform` stays).
5. **Device only, in `load()` only.** `ui.planDraft` with `lessonId === o` is rewritten to `{ subject: 'perf', lessonId: n }`.

Nothing else is written. The old entries (`courses.pm.lessons[o]`, the `lang|o#r<i>` boxes, the pm plans) are never changed or removed.

`pickReview` is the sync rule `laterDue` (later due date, then higher box) with a full tie-break added (then `lastSure` true, then the lexically larger JSON), so it is a true maximum and the result does not depend on argument order. The same tie-break goes into `laterDue` in `sync.js`, so the fold and the merge use one rule.

### 4.2 Where it runs

| Moment | Call | Why |
|---|---|---|
| Load | end of `load()`, before `settleParts` | every screen reads a folded state; `settleParts` sees the new lesson with its parts |
| Merge | end of `mergeStates`, on the merged result | data from the cloud (possibly written by an old phone) is folded before the syncer stores and pushes it |
| Import | `parseBackup` calls `load()` | an old backup is folded like a stored state |

The syncer then pushes the folded state, so the cloud row holds both the old entries and the folded new ones.

### 4.3 Reading only the new id

Old entries stay in the data, so the new client must not show them. One helper, `isShadowed(lessonId) = lessonId in LESSON_ALIAS`, and every enumeration filters on it:

- `coursereview.js`: `dueCourseQuestions`, `maintenanceQuestion` and every count over `courseReviews` skip entries whose `lesson` is shadowed. (Before its wave a lesson is not shadowed, so `pm.perform` boxes keep working in Projects until they move.)
- Plan reminders, the plan list and `planStats` skip pm plans whose `lessonId` is shadowed.
- Logs: the course summary's recent situations (`course.js`, sessions with `kind: 'situation'`) show `canonical(lessonId)` for the title; a log entry whose id no longer resolves is skipped, never an error.
- `courses.pm.lessons[o]`: nothing to do, no pm module lists `o` after its wave.

Lookups by exact key (`isOwned`, and `moduleMastery`, `levelState` and `applyQuestionId` in `course.js`) always use ids from content, which are new ids, so they never meet an old entry. A lint test fails on any enumeration of `courseReviews` or `plans` outside the filtered helpers.

### 4.4 Why it is idempotent

Every step writes `new = join(new, T(old))`, where `join` is a merge rule that is commutative, associative and idempotent (`mergeLesson`, `pickReview`, `mergePlans` by id, set union), and `T` only renames ids and the subject. Old entries are inputs and are never written. So a second fold computes `join(join(new, T(old)), T(old)) = join(new, T(old))`: the same state. Running it on every load, every merge and every import is therefore harmless.

### 4.5 Why it converges

- **Merge order.** The fold runs after the merge, so the result is `fold(merge(a, b))`. The merge is per key with the same join rules, so `merge(a, b)` and `merge(b, a)` hold the same old and new entries, and the fold derives the same new entries from them. Fields derived from old data (event topics, the copied boxes) are recomputed after every merge, so even a merge rule that picks one whole record (events) converges.
- **Old and new writers.** Because `T` keeps the order the join looks at (due, box, passed date), `join(new_a, new_b, T(old_a), T(old_b))` is the same however the four arrive. Whatever any phone wrote under either id ends up in the new entry at the next fold.
- **Older new clients.** A client from wave k knows blocks 1 to k. Its fold is the same code with a shorter table, so it does part of the work and never anything the full table would undo (blocks are frozen and there are no chains). A wave-k client followed by a wave-k+1 client gives the same result as the wave-k+1 client alone.

### 4.6 An old phone that still writes old ids

"Old phone" means any client whose table lacks the block of a lesson, including the frozen release before wave 1. It still shows the lesson under its old id in `pm.perform`.

| Key type | What the old phone does | What happens at the next sync |
|---|---|---|
| Lesson record | marks `pm.perform.tree` read or passed under the old id | the new client's fold joins it into `perf.kpis.tree`: passed stays passed, earliest dates win |
| Review box | answers `nl|pm.perform.tree#r2`, box and due change | folded into `nl|perf.kpis.tree#r2` by `pickReview`: the most recent schedule wins, as between two phones today |
| Retired slot | answers `nl|pm.perform.tree#r0` | stays in its old entry; no new entry receives it (the new question is different) |
| Plan | answers an old plan | merged by plan id into the perf copy: a real answer beats an open plan |
| `courses.perf` | its own `load()` drops `courses.perf` (it does not know the subject); its merge is a union, so the cloud copy passes through and is pushed back unchanged | the cloud never loses perf data (the Speaking precedent, `speak-oldclient.test.js`) |
| New-id boxes | kept by the union merge; its due pile filters `subject === 'pm'`, so they are invisible to it | unchanged |
| Event topics | keeps whichever copy of the event its merge picks, with or without the added perf module | the fold adds the module again if it is missing |

What the old phone does not see: progress made on the new phone under new ids (decision M1). It updates itself at its next online start, and then folds everything.

## 5. Module by module (D7 b) (question 3)

### 5.1 Release 0: plumbing with an empty table

The first perf release ships the subject plumbing (design 2.2), `foldAliases`, `isShadowed`, the reader filters and every test in section 9, with `ALIAS_WAVES = []`. The learner sees nothing new. From then on, no wave changes code that touches state; a wave only appends data and content. This is what makes seven releases affordable.

### 5.2 How the table grows

One block per wave, appended at the end, with the wave number and the module. The block is written in the wave's brief, reviewed, and frozen the moment the release is pushed (the shipped-blocks fixture is updated in the same commit). Content for a wave may be changed later like any lesson, but a retired slot is never reused and a slot rewritten later gets a fresh index (`#r<next>`), never an old one.

### 5.3 Keeping a learner's state in one place

A lesson lives under exactly one id in each release: before its wave only under the old id (in `pm.perform`), from its wave only under the new id (in its perf module). The release that adds the block also removes the old id from `pm.perform` and adds the new id to the perf module, in the same commit. The fold runs before any screen reads state, and readers see only the new id (4.3). So within one release there is never a moment where two ids are both live. Across releases, the old id's data keeps flowing into the new one through the fold, never the other way.

### 5.4 What each wave's release must contain

1. The new block appended to `ALIAS_WAVES`, and `tests/fixtures/alias-shipped.json` updated with it.
2. The perf module entry in `MODULES` with the new lesson ids, topics, levels and `questions` counts; its map place, field, intro text and openers.
3. The moved lessons rewritten under the new ids and split into micro parts; pinned recall slots kept at their index; rewritten questions at retired indices only where the slot map says `null`.
4. The module's bank: moved items under new ids, new items, blueprint; the old bank ids in the `pm.perform` bank's `retired` list.
5. `pm.perform` re-cut: the moved ids out of `lessons`, `topics` and `questions`; its bank and blueprint rebuilt for what is left. A topic that loses only some lessons keeps the others at their levels, with `null` for an empty level slot (allowed by the validator only in `pm.perform`, only where an alias source left). In the last wave `pm.perform` leaves `MODULES`, `FIELDS`, `BANKS`, the pm map, `introtext.js`, `openers.pm.js` and the SW `SHELL`.
6. Tests: the wave's rows in `tests/fixtures/perf-before.json` exercised by the property tests (9), and the progress-keep pins found through the alias.
7. `CACHE` bump, `SHELL` entries, the three checks, and an opus review (it touches state).

### 5.5 Side effects per wave

- `pm.perform` gets smaller, so its medal or the pm title may be reached when the rest is passed. Medals and titles are never lowered, so nothing goes down. A test pins at most one title moment per subject per wave.
- A perf title may be earned from moved progress. Same rule: at most one moment.
- A `pm.perform` level or topic test whose topic left keeps its record (history, D8 b); its bank shrinks. When the remaining bank is too small for a test, that test is hidden ("a module without a bank has no test").

## 6. What is kept, renamed or never touched (question 4)

| Data | Under D5 c |
|---|---|
| Lesson progress (read, passed, perfect, opened, situation, pushback) | **copied** to the new id; old record kept |
| Review boxes (SRS history) | **copied** to the new question id with `lesson` and `subject: 'perf'`; old box kept. Retired slots: not copied (M2) |
| Pinned recall questions | **kept at the same index** under the new id; the `progresskeep` test resolves old pins through the alias |
| Plans | **copied** by plan id with the new `lessonId`; old plan kept and hidden |
| Event topics | **added** the perf module; `pm.perform` stays |
| `pm.perform` medal, module check, practice-test records | **never touched**; kept in the data, not shown after the last wave (D8 b); they do not count toward perf medals |
| New perf medals and test scores | **start fresh**, earned by the new module's own tests |
| Sessions log | **never touched**; it stays in `courses.pm` as what happened there (it feeds the 14-day strip and today's review count of the day it was made) |
| `seenIntros`, `seenLevels`, `lookBack`, `levelUpSeen` | **never touched**; the learner sees each new module's intro and openers once |
| XP, `xpDays`, `days`, streak, freezes, badges, titles | **never touched**. The fold gives no XP, no streak day and no badge; a passed lesson stays passed, so its parts are not offered for XP again |
| `unclear` taps | none exist for the old lessons; nothing to do |

## 7. Server side (Supabase) (question 5)

No server migration is needed. The cloud stores one `progress` row per learner with the whole state as JSON (`src/core/cloud.js`); it never interprets ids. The client folds on load and on merge, and the syncer pushes the folded state, so the row fills in by itself the next time each learner opens the app.

A server-side migration would not help: it cannot stop an old phone from writing old ids, so the client fold is needed anyway; it could not delete anything (standing rule); and it would repeat the fold logic in SQL for each of the seven waves. A learner who never opens the app again keeps a row with old ids only, which is harmless and is folded the day he returns.

The only server option worth considering is an extra safety copy before wave 1 (M3), which is purely additive.

## 8. Risks and rollback (question 7)

### 8.1 Undoing a wave

To undo wave k, ship the release from before it (the wave-k-1 content and table). Nothing is lost:

- Every old entry is exactly as it was, plus anything old phones wrote since, so the wave-k-1 client shows the moved lessons in `pm.perform` with all progress up to the wave.
- Work done in the new module under new ids stays in the row (the union merge and the old client's pass-through keep it) but is invisible until wave k ships again.
- Shipping wave k again with the **same frozen block** folds both worlds together: work done in `pm.perform` during the undo and work done in the new module before it. At worst the learner did a lesson twice.

A block that shipped with a wrong slot mapping cannot be edited. The fix is a roll-forward: give the affected question a fresh index in the new lesson, so the polluted box is never read again.

### 8.2 Risks, in order

1. **A reader that enumerates old entries** would show a moved question twice or in Projects. Mitigation: one filtered helper for each enumeration and a lint test (4.3).
2. **A join that is not a true join** (order-dependent tie) would make two phones disagree forever. Mitigation: the full tie-break in `pickReview` and `laterDue`, and the merge-order property tests.
3. **An edited or chained block** would move data twice or split it. Mitigation: the shipped-blocks fixture and the table rules (3.4).
4. **`load()` dropping `courses.perf`** on the new client. Mitigation: `perf` in `defaultState` and the whitelists, with a test.
5. **Old phone confusion.** An un-updated phone shows the moved lessons without the progress made elsewhere since the wave. No data loss; it clears at its next update (M1).
6. **Seven state-touching releases.** Each is data only after release 0, but each still gets an opus review.

## 9. Tests (question 6)

All written in release 0, before any wave, and run on every wave with that wave's block.

**Fixtures**

- `tests/fixtures/perf-before.json`: a rich state before the move, for all 16 lessons: passed and perfect lessons, read-only ones, boxes 1 to 6 in nl and en (including the retired slots), an open and an answered plan, sessions with situations, the gold `pm.perform` medal with check and test records, `seenIntros` and `seenLevels`, an event with topic `pm.perform`, a `ui.planDraft`.
- `tests/fixtures/perf-w0-client/`: the frozen release before wave 1 (its `storage.js`, `sync.js` and their imports), as `v18-client` was frozen for micro lessons. Clients of later waves are modelled by the current code with a shorter table, which is exact because the fold code does not change after release 0.
- `tests/fixtures/alias-shipped.json`: the shipped blocks, byte for byte.

**Property tests** (`tests/perf-alias.test.js`, seeded random states built from the fixture, as in `micro-sync.test.js`)

1. Idempotent: `fold(fold(s))` deep-equals `fold(s)`.
2. Repeated load: `load(save(load(x)))` deep-equals `load(x)`; `parseBackup` of a pre-move backup equals `load` of it.
3. Merge in both orders: `fold(merge(a, b))` and `fold(merge(b, a))` agree on every new-id entry, and on every old entry.
4. Old entries untouched: every old-id entry in `fold(s)` deep-equals the one in `s`.
5. Monotone: no new-id box is lower-dated than the most recent schedule any input held for either id; no passed lesson becomes unpassed.
6. Partial tables: `fold_k+1(fold_k(s))` equals `fold_k+1(s)` for every prefix k.
7. Nothing else moves: `xp`, `xpDays`, `days`, `streak`, `badges`, `titles`, medals, checks, tests and sessions are equal before and after the fold.

**Old client against new client** (`tests/perf-oldclient.test.js`)

8. Every order of three syncs between the w0 client, a wave-k client and the current client (the `micro-sync` loop), with each client doing one random action between syncs: nothing passed is lost, no box drops below its most recent schedule, the cloud never loses `courses.perf`, and after a final round in which each device syncs twice, every new client shows the same canonical state.
9. A lesson the w0 client passes, and a box it answers, after the wave arrive in the new module on the next sync of a new client.
10. Rollback: wave k, then the wave-k-1 client, then wave k again, loses nothing from any of the three periods.

**Table and readers**

11. The table rules in 3.4, and that every block's lessons are exactly the old ids its module receives in research table 3a.
12. `progresskeep`: every pin in `v13-pm.perform-recall-keys.json` is found through the alias at the same index with the same kind and answer, except slots marked `null`.
13. Lint: no enumeration of `courseReviews` or `plans` outside the filtered helpers; no hand-rolled id prefix outside `index.js` (design 2.3).
14. UI: a moved lesson's questions appear only in the perf due pile; a pm plan for a moved lesson is not asked; the course summary shows a situation logged under an old id with the new title.

## 10. Decisions for Merijn

Answer by letter. The recommended option is first.

**M1. Should a phone that has not updated yet also see progress made under the new names?**
a. No: copying goes one way, old name to new (recommended). Cost: until that phone updates, it shows the moved lessons as they were at the wave; nothing is lost. Undo stays simple.
b. Yes: the app also copies new-name progress back onto the old names. Cost: the app keeps writing old names forever, roughly twice the copying logic and tests, and harder to reason about when something goes wrong.

**M2. Three old questions with a calculation are rewritten to read-and-judge (two in "tree", one in "strategymap"). What happens to their review history?**
a. They start fresh: the old box stays in the data, the new question begins as new (recommended). Cost: a learner who owned those questions sees three of them again as new.
b. The old box carries over to the new question. Cost: the app marks a question as owned that the learner has never seen.

**M3. A safety copy on the server before the first wave?**
a. No server change; the "copy, never move" rule is the safety net (recommended). Cost: none extra; undo relies on that rule.
b. One extra Supabase table with a one-time copy of every learner's progress before wave 1 (additive). Cost: a migration you approve, a second copy of everyone's data that needs the same access rules, kept until the last wave.
