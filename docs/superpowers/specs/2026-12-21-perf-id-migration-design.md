# Performance subject: new lesson ids and the learner-data move (D5 = c)

Status: design only, no app code. Revised 21 Dec after the opus review (`.superpowers/sdd/perf-id-migration-review.md`, verdict "sound with fixes"). Section 11 lists how each finding was handled.

Merijn's decisions: D5 c (new ids plus migration, confirmed 21 Dec knowing the cost), D7 b (module by module, up to seven waves), D8 b (old `pm.perform` medal and scores kept in the data only). This design replaces section 2.4 of `2026-12-13-perf-subject-design.md` ("The move itself"). The rest of that design, the subject plumbing (2.2) and the content pipeline (3), still holds.

## 1. In plain words (for Merijn)

The 16 old lessons in "Sturen op prestaties" get new names (ids) when they move into the new subject. For example, `pm.perform.smart` becomes `perf.goals.smart`. The app files everything it remembers about a lesson under its name: whether it is passed, the review boxes of its questions, plans, and so on. When a name changes, that memory has to follow.

How it follows:

- **A fixed list of old name → new name.** Once a pair has shipped, it never changes and never goes away. The list only grows, by one block per wave.
- **Copy, never move.** When the app starts and when it syncs, it copies what it knows under the old name onto the new name. The old entry stays exactly as it was.
- **Each change is copied once.** The app keeps a small note of which version of an old entry it has already copied. It copies again only when the old entry has changed, for example because a phone that has not updated yet practised under the old name. A miss you make under the new name therefore stays a miss. It is not overwritten by the old copy at the next start.
- **The app shows only lessons that exist in this version.** Old entries stay in the data as a safety copy but are never shown, so nothing appears twice. A phone that is a version behind does not show anything it cannot open.
- **One module per release (D7 b).** Each wave moves the old lessons of one new module, never part of a module. All the copying code, and every new piece of data it needs, ships in the first release (release 0). After that, a wave only adds its block to the list.
- **No change on the server.** The cloud keeps one record per learner and only ever adds to it. The phone does all the copying.
- **Undo is safe, within limits.** The old entries are never changed, so going back one wave shows everything as it was before that wave. Work done in the new module stays in the data and comes back when the wave ships again. The one hard rule: once wave 1 has shipped, we never go back to a version from before release 0, because that version would throw away the new subject's progress on phones without sync.

What you would notice as a learner:

- The moved lessons show up in Prestaties with your progress, and your review questions keep their schedule.
- The old "Sturen op prestaties" medal and test scores stay in your data but are no longer shown (D8 b).
- While `pm.perform` shrinks, it shows as a simple list of the lessons still waiting to move (decision M4).
- A rewritten question either keeps your box or comes back once as a new question (decision M2).

## 2. Every place an id is a key (inventory)

Checked against `src/core/storage.js`, `sync.js`, `course.js`, `coursereview.js`, `practicetest.js`, `testrules.js`, `testgen.js`, `flair.js`, `micro.js`, `unclear.js`, `badges.js`, `realweek.js`, `src/ui/levelup.js`, `lookback.js`, `realweek.js`, `due.js` and `cloud.js`. "Synced" means the value is in the Supabase row.

| Key or field | Shape | Synced | Holds a lesson, question or module id |
|---|---|---|---|
| `courses[s].lessons` | `lessonId → { read, passed, perfect, opened, sayIt, situation, pushback, parts }` | yes | lesson id (key) |
| `courseReviews` | `'lang|questionId' → { box, due, lesson, subject, lastSure }`, where questionId is `<lessonId>#r<n>` | yes | question id (key); `lesson` and `subject` (fields) |
| `courses[s].plans` | list of `{ id, lessonId, … }` | yes | `lessonId` (field) |
| `courses[s].sessions` | log of `{ day, kind, lessonId?, testId?, moduleId?, ts }` | yes | `lessonId`, `testId`, `moduleId` (fields) |
| `courses[s].prepped` | list of event ids refreshed, **per subject** | yes | none, but which subject's list matters |
| `courses[s].lastMaintenance`, `dueSkip` | ISO week, day | yes | none (per subject) |
| `courses[s].medals` | `moduleId → { tier, ts }` | yes | module id (key) |
| `courses[s].checks` | `moduleId → { last, best, total, perfect }` | yes | module id (key) |
| `courses[s].tests` | `'<moduleId>/topic/<topicId>'` or `'<moduleId>/level/<n>' → { …, byTopic, items }` | yes | module and topic ids (key); question and bank ids in `items` |
| `courses[s].seenIntros` | list of module ids | yes | module id |
| `courses[s].seenLevels` | list of `'<moduleId>/<topicId>#<level>'` | yes | module and topic id |
| `events[].topics` | list of module ids, at most 2; the real-week screen reads only `topics[0]` | yes | module id |
| `unclear` | `'lang|lessonId|partId|block|version' → { ts, s }` | yes | lesson id (key) |
| `titles` | `subject → { rank, ts }`, whitelisted to `eng`, `pm`, `speak` in `cleanTitles` (also used on the remote row in `sync.js` `clean`) | yes | subject (key) |
| `xp`, `xpDays`, `days`, `streak`, `freezes`, `badges` | numbers and dates | yes | none |
| `ui.planDraft` | `{ subject, lessonId, text }`, subject whitelisted | no (device) | lesson id |
| `ui.lookBack`, `ui.levelUpSeen` | `'<moduleId>:<level>'`, `moduleId → true` | no (device) | module id |
| Content: bank items | `<lessonId>#b<n>`, never reused; `variant:` points at a lesson question | n/a | lesson id |
| Content: pinned recall slots | `tests/fixtures/v13-pm.perform-recall-keys.json` (kind and answer per `#r<n>`), only 6 of the 16 lessons today | n/a | lesson id |

Ids also turn into subjects in code: `moduleOf` and `subjectOf` in `src/content/courses/index.js`. `dueCourseQuestions` filters on the stored `subject`. `mapNextModule` lights a module from the stored `lesson` field for due questions and from the question id for the weekly keep-sharp question.

The old lessons have no micro parts today, so there are no `parts` and no `unclear` taps under an old id. A test keeps it that way until each lesson's wave (9, item 15).

Release 0 adds two state keys of its own (section 4): `aliasFolded`, the fold ledger, and `courses.perf.title`, a copy of the perf title.

## 3. The id map (question 1)

### 3.1 Where it lives

The map lives in one file, `src/content/courses/aliases.js`. It exports `ALIAS_WAVES`, a frozen, append-only list of wave blocks. `index.js` and the normaliser import it. Nothing derives it from `MODULES`.

```js
// Shipped blocks are frozen forever: never edit, reorder or remove one (tests/fixtures/alias-shipped.json pins them).
export const ALIAS_WAVES = Object.freeze([
  Object.freeze({
    wave: 1, module: 'perf.kpis', seedDue: '2027-01-15',
    lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', /* … */ },
    // Recall slots: 'r<j>' carries the box (same concept); { seed: 'r<j>' } retires the old box and seeds a fresh one.
    slots: { 'pm.perform.tree': { r0: 'r0', r1: 'r1', r2: 'r2', r3: 'r3' }, /* … */ },
  }),
]);
```

A lesson without a `slots` entry maps every recall slot to the same index and carries the box. The file also derives these, frozen at import time:

- `LESSON_ALIAS`: old lesson id → new lesson id.
- `QUESTION_ALIAS(questionId)`: old `#r<n>` → `{ id, carry: true }` or `{ id, seed: true }`.
- `canonical(lessonId)`: the new id for an old one, the id itself otherwise.

### 3.2 The full table (proposed ids; each is frozen when its wave ships)

Module, topic and level come from research table 3a. A new slug keeps the old slug unless it would repeat the module name. Each wave's writer brief confirms the slugs before writing. After the wave ships they never change.

| Wave (D2 order, D3 first) | Old id | New id | Level old → new | Recall slots |
|---|---|---|---|---|
| 1 perf.kpis | pm.perform.kpis | perf.kpis.steer | 1 → 1 | carried |
| 1 | pm.perform.tree | perf.kpis.tree | 2 → 2 | r0, r1 rewritten from calculation to read-and-judge: carried if the same concept is asked (M2 a), else seeded; r2, r3 carried |
| 1 | pm.perform.kpicard | perf.kpis.kpicard | 3 → 2 | carried |
| 1 | pm.perform.strategymap | perf.kpis.strategymap | 4 → 4 | r0 rewritten from calculation: carried if same concept, else seeded; r1–r3 carried |
| 2 perf.goals | pm.perform.smart | perf.goals.smart | 1 → 1 | carried |
| 2 | pm.perform.targets | perf.goals.targets | 2 → 2 | carried |
| 2 | pm.perform.hoshin | perf.goals.hoshin | 3 → 3 | carried |
| 2 | pm.perform.deming | perf.goals.deming | 4 → 4 | carried |
| later | pm.perform.signals | perf.variation.signals | 4 → 3 | carried |
| later | pm.perform.board | perf.dashboards.board | 1 → 2 | carried |
| later | pm.perform.rhythm | perf.rhythm.cadence | 2 → 2 | carried |
| later | pm.perform.monthly | perf.rhythm.monthly | 3 → 2 | carried |
| later | pm.perform.gaming | perf.behaviour.gaming | 2 → 2 | carried |
| later | pm.perform.campbell | perf.behaviour.campbell | 3 → 3 | carried |
| later | pm.perform.dialogue | perf.conversation.dialogue | 1 → 2 | carried |
| later | pm.perform.coach | perf.conversation.coach | 4 → 4 | carried |

That makes seven waves, one for each module that receives old lessons. `perf.data` receives none and needs no alias. Waves 3 to 7 follow the D2 module order.

"Carried" is the default and assumes the slot keeps its question. Rules for slots:

- **Retyping keeps the box when the concept stays.** A pinned slot that changes kind (for example a `num` slot becoming `mc`, as D9 may require for `kpis#r3`, `targets#r2`, `dialogue#r3`, `gaming#r3` and `rhythm#r3`) keeps its box when it asks about the same concept. It must be listed with a reason in `tests/fixtures/perf-retyped-slots.json`, the same rule as `micro-retyped-slots.json` (micro-lessons design 5.3).
- **A new concept is seeded.** A slot whose new question asks about something else is marked `{ seed: … }`.
- **Indices are never reused.** A slot rewritten after its wave has shipped gets a fresh index (`#r<next>`).

### 3.3 What is not in the table

- **Module ids.** `pm.perform` does not become one perf module: its lessons go to seven. Medals, checks, tests, `seenIntros`, `seenLevels`, `lookBack` and `levelUpSeen` keyed by `pm.perform` are therefore not aliased. They stay as history (section 6).
- **Bank item ids.** A bank item moves with its source lesson into the new module's bank under a new id, `<newLessonId>#b<n>`. That is a content change. Its old id goes to the `retired` list of the `pm.perform` bank file. The only state that holds bank ids is `tests[…].items`, the last attempt of an old `pm.perform` test, which stays as history.
- **Part ids and `unclear` keys.** None exist for the old lessons (section 2). New parts are written under the new id.

### 3.4 Table rules (each one a test)

1. Append-only: a shipped block is never edited, reordered or removed. `tests/fixtures/alias-shipped.json` pins the shipped blocks.
2. Every source is a `pm.perform.*` id. Every target is a `perf.*` id that is in `MODULES` from its wave on.
3. Injective: no two sources share a target. The slot maps are injective too.
4. No chains: no target is ever a source. Moving a lesson a second time needs a new design.
5. A wave moves all the old lessons of its module at once.
6. No target id existed as a lesson, question or bank id before its wave.
7. Each block has a fixed `seedDue` date, so every device seeds the same entry (4.1).
8. Every pinned slot that changes kind is listed in `perf-retyped-slots.json` or marked `seed`.

## 4. When and where the alias is applied (question 2)

### 4.1 The normaliser

`foldAliases(state, waves = ALIAS_WAVES)` lives in `src/core/idalias.js` and is pure. If `courses.perf` is missing (for example in a merged row from an old client), it is created empty first. Then, for each old lesson `o` with new id `n` (subject `pm` → `perf`):

1. **Lesson record.** If `courses.pm.lessons[o]` exists: `courses.perf.lessons[n] = mergeLesson(courses.perf.lessons[n], courses.pm.lessons[o])`.
2. **Review boxes, through the ledger.** For each `courseReviews[K]` with `K = 'lang|o#r<i>'`:
   - Let `sig = due|box|lastSure` of the old entry.
   - If `aliasFolded[K] === sig`, skip it. This version has already been folded.
   - Otherwise, for a carried slot: `courseReviews['lang|n#r<j>'] = pickReview(current, { …old, lesson: n, subject: 'perf' })`.
   - For a seeded slot: if the new key has no entry, create `{ box: 1, due: block.seedDue, lesson: n, subject: 'perf', lastSure: false }`. An existing new entry is left alone.
   - In both cases, set `aliasFolded[K] = sig`.
3. **Plans.** Each plan in `courses.pm.plans` with `lessonId === o` is merged by plan id into `courses.perf.plans` with `lessonId: n`, using `mergePlans`. Plans have no way to go backwards, so they need no ledger.
4. **Prepped events.** An event id in `courses.pm.prepped` whose event lists `pm.perform` is added to `courses.perf.prepped` (set union). This stops a second refresh, with a second XP payout, for an event that was already refreshed.
5. **Title copy.** `titles.perf = higher(titles.perf, courses.perf.title)` and `courses.perf.title = titles.perf`. See 4.6, I4.
6. **Device only, in `load()` only.** A `ui.planDraft` with `lessonId === o` is rewritten to `{ subject: 'perf', lessonId: n }`.

Nothing else is written. The old entries (`courses.pm.lessons[o]`, the `lang|o#r<i>` boxes and the pm plans) are never changed or removed. Event topics are not rewritten. Readers see them through a derived view (4.3).

**`pickReview`** compares, in order: due (a missing due counts as `''`), then box, then `lastSure` (true wins), then `lesson`, then `subject`, then `drill`, then `lang`. These are named fields in a fixed order, not JSON. That makes it a true maximum, so the result does not depend on argument order. `laterDue` in `sync.js` gets the same tie-break. The only records it can affect on a tie differ in `lastSure`, which nothing reads, so behaviour does not change.

**`aliasFolded`** is a top-level synced map `'lang|o#r<i>' → sig`. It is cleaned in `load()` and in `sync.js` `clean`, and merged per key by taking the larger signature in `pickReview` order. That is the same order the old entries merge in, so the ledger never runs ahead of the old entry it describes. The w0 client keeps the unknown top-level key on load (`{ ...base, ...parsed }`) and on merge (`{ ...r, ...l }`). It holds at most 128 entries (16 lessons, 4 slots, 2 languages).

### 4.2 Where it runs

| Moment | Call | Why |
|---|---|---|
| Load | end of `load()`, before `settleParts` | every screen reads a folded state, and `settleParts` sees the new lesson with its parts |
| Merge | end of `mergeStates`, on the merged result | data from the cloud, possibly written by an old phone, is folded before the syncer stores and pushes it |
| Import | `parseBackup` calls `load()` (and `importJson` calls it again; the fold is idempotent) | an old backup is folded like a stored state |

The syncer then pushes the folded state. The cloud row holds the old entries, the folded new ones and the ledger.

Import **replaces** the local state, as it does today. A learner without sync who imports a backup from before a wave loses the work done since then under new ids. That is the existing meaning of import, and the snapshot in M3 a does not change it.

### 4.3 Readers show only what this version can open

Every reader of a list uses an **allow-list**. An entry counts only when its lesson is listed in a current module of the reader's subject: `isLive(lessonId, subject)`. This covers three cases with one rule:

- **Old entries after their wave.** The old id is no longer in any module, so the entry is hidden.
- **Lagging phones.** A wave-1 phone hides the perf boxes and plans of wave-2 lessons it cannot open. Without this rule it would count them in the due card and the Andon light, and show a load error when it tried to draw them (`ui/due.js`).
- **Rollback.** A rolled-back client hides the new-id entries of the undone wave.

Where it applies:

- `coursereview.js`: `dueCourseQuestions` and `maintenanceQuestion`. Every count, session and map light goes through these two.
- `course.js`: `plansOf`. It feeds `openPlans`, `planStats`, the plan list and the apply pick.
- Logs: the course summary's recent situations show `canonical(lessonId)` as the title and skip an entry that does not resolve.
- Event topics: `topicsView(e)` replaces `pm.perform` with the perf modules that have received its lessons so far (in wave order), followed by `pm.perform` while it still exists. The real-week screen and `prepPick` read `topicsView(e)[0]` and the whole view. The stored list is left unchanged.

The allow-list applies to every subject. Today an entry for a lesson that is not in content can only give a load error, so hiding it is a small improvement, not a change in what the learner sees.

Lookups by exact key never meet an old entry, because they always use ids from the current content: `isOwned`, `moduleMastery`, `levelState` and `applyQuestionId`.

### 4.4 Why it is idempotent

- **Lessons, plans and prepped.** Each step writes `new = join(new, T(old))`. The `join` is a merge rule that is commutative, associative and idempotent: `mergeLesson`, `mergePlans` by id, or set union. `T` only renames ids and the subject. A second fold computes the same value.
- **Boxes.** After a fold, `aliasFolded[K]` equals `sig(old)`, so a second fold skips every box.
- **Titles.** The title copy takes the higher of two values, so repeating it changes nothing.

### 4.5 Why it converges

- **Merge order.** The fold runs after the merge, so the result is `fold(merge(a, b))`. The merge is per key with join rules, and the ledger merges with the same order as the old entries. So `merge(a, b)` and `merge(b, a)` hold the same old entries, the same ledger and the same new entries, and the fold does the same work on both.
- **A demotion stays.** A miss on the new id lowers the new box. The old entry has not changed, so its signature still matches the ledger and the fold skips it. The miss survives every load and every merge with an unchanged old entry. This was the critical finding: without the ledger, the frozen old box came back at each start.
- **Old and new writers.** A write by an old phone changes `sig(old)`, so the next fold applies it once, with today's two-phone rule (`pickReview`). Between two phones today, "later due wins" can lose a miss once. The same holds here, and no worse.
- **Older new clients.** A wave-k client runs the same code with a shorter table, so it does part of the work and never anything the full table would undo (blocks are frozen and there are no chains). A wave-k client followed by a wave-k+1 client gives the same result as the wave-k+1 client alone. Shared ledger keys belong to lessons both clients know, and they fold them the same way.

### 4.6 An old phone that still writes old ids

"Old phone" means any client whose table lacks the block of a lesson, including the frozen release before wave 1 (the w0 client). It still shows the lesson under its old id in `pm.perform`.

| Key type | What the old phone does | What happens at the next sync of a new client |
|---|---|---|
| Lesson record | marks `pm.perform.tree` read or passed under the old id | joined into `perf.kpis.tree`: passed stays passed, earliest dates win |
| Review box | answers `nl|pm.perform.tree#r2`, so its box and due change | the signature changed, so it is folded once into `nl|perf.kpis.tree#r2` by `pickReview` |
| Seeded slot | answers the old slot | the new slot keeps its own entry; the old answer is not carried (different concept) |
| Plan | answers an old plan | merged by plan id into the perf copy: a real answer beats an open plan. If the old phone makes a new plan P1 for the lesson and a new phone makes P2, the one-open-plan rule keeps only the newer of the two in the perf list |
| `courses.perf` | its own `load()` drops `courses.perf`, but its merge is a union, so the cloud copy passes through and is pushed back unchanged | the cloud never loses `courses.perf` (the Speaking precedent, `speak-oldclient.test.js`) |
| `titles.perf` | `cleanTitles` strips it from the remote row, and it pushes the row without it | the fold restores it from `courses.perf.title`, which the old phone passes through, so no second title moment and no new ts |
| `aliasFolded` | passed through unchanged | unchanged |
| New-id boxes | kept by the union merge; its due pile filters `subject === 'pm'`, so it never sees them | unchanged |

Two things churn without doing harm. On a tie that differs only in `lastSure`, the old phone keeps its local record while a new client takes the maximum. The two pick event records differently too. In both cases the syncer pushes the same row again and nothing visible changes.

What the old phone does not see is progress made on a new phone under new ids (decision M1). It updates itself at its next online start, and then folds everything.

## 5. Module by module (D7 b) (question 3)

### 5.1 Release 0: all plumbing and every new state key, with an empty table

The first perf release ships:

- the subject plumbing (design 2.2), with `perf` in `defaultState` and in every whitelist (`courses`, `cleanTitles`, `ui.subject`, `ui.planDraft`);
- `foldAliases`, `aliasFolded`, `courses.perf.title`, `isLive`, `topicsView`, `pickReview`, and the snapshot of M3 a;
- the `retiring` module flag of M4;
- every test in section 9.

`ALIAS_WAVES` is `[]`, so the learner sees nothing new. From then on, no wave adds a state key or changes code that touches state. A wave only appends data and content, which keeps seven releases affordable.

**Never roll back past release 0 once wave 1 has shipped.** A client from before release 0 rebuilds `courses` from its own whitelist and drops `courses.perf` on every load. It also drops `titles.perf` and a perf plan draft. For a learner without sync, its next save loses all perf progress for good. A fix to a wave goes forward, or back as far as release 0, never further. If a new state key is ever needed after release 0, it needs its own design.

### 5.2 How the table grows

Each wave appends one block at the end, with its wave number, module and `seedDue`. The block is written in the wave's brief and reviewed. It is frozen the moment the release is pushed, and the shipped-blocks fixture is updated in the same commit. The wave's content may change later like any lesson, but a slot rewritten after its wave gets a fresh index (3.2).

### 5.3 Keeping a learner's state in one place

In each release, a lesson lives under exactly one id. Before its wave it is only under the old id (in `pm.perform`). From its wave on it is only under the new id (in its perf module). The release that adds the block also removes the old id from `pm.perform` and adds the new id to the perf module, in the same commit. The fold runs before any screen reads state, and readers see only lessons in current modules (4.3). So within one release there is never a moment when two ids are both live. Across releases, data under the old id keeps flowing into the new one through the fold, once per change, and never in the other direction.

### 5.4 What each wave's release must contain

1. The new block appended to `ALIAS_WAVES`, and `tests/fixtures/alias-shipped.json` updated with it.
2. The perf module entry in `MODULES`, with the new lesson ids, topics, levels and `questions` counts, plus its map place, field, intro text and openers.
3. The moved lessons rewritten under the new ids and split into micro parts. Pinned recall slots stay at their index. Every retyped or seeded slot is listed (3.2).
4. The module's bank: the moved items under new ids, new items and a blueprint. The old bank ids go to the `retired` list in the `pm.perform` bank file.
5. `pm.perform` cut down as decided in M4. Recommended: after wave 1 it is a `retiring` module, a flat list of the lessons still waiting, with no topics, no tests and no new medal. In the last wave `pm.perform` leaves `MODULES`, `FIELDS`, `BANKS`, the pm map, `introtext.js`, `openers.pm.js` and the SW `SHELL`.
6. Tests: the wave's rows of `tests/fixtures/perf-before.json` run through the tests in section 9, and the progress-keep pins found through the alias.
7. A `CACHE` bump, the `SHELL` entries, the three checks, and an opus review (the wave touches state).

### 5.5 Side effects per wave (under M4 a)

- **`pm.perform` earns nothing new.** As a `retiring` module it earns no medal, check or test record after wave 1, and it counts neither for nor against the pm title. What it earned before wave 1 stays (D8 b).
- **The pm title may still rise once.** Taking `pm.perform` out of the standing can raise the pm title at wave 1, and taking `pm.perform` out of `MODULES` at the last wave can unlock the pm `fullMoon` badge. Titles and badges are never lowered. Each of these comes from progress in the other pm modules, and a test allows at most one title moment per subject per wave.
- **A perf title may come from moved progress.** The same rule applies: at most one moment.
- **The review limit splits on wave day.** The daily limit is counted per subject, so on the day of a wave a keep-sharp question can come in both pm and perf, and a skip in pm does not apply to perf. This happens once and does no harm, so `lastMaintenance` and `dueSkip` are not folded.

## 6. What is kept, renamed or never touched (question 4)

| Data | Under D5 c |
|---|---|
| Lesson progress (read, passed, perfect, opened, situation, pushback) | **copied** to the new id; the old record is kept |
| Review boxes (SRS history) | **copied** to the new question id with `lesson` and `subject: 'perf'`, once per change (ledger); the old box is kept. A seeded slot gets a fresh box-1 entry instead (M2) |
| Pinned recall questions | **kept at the same index** under the new id; the `progresskeep` test resolves old pins through the alias, and retyped slots need a listed reason |
| Plans | **copied** by plan id with the new `lessonId`; the old plan is kept and hidden |
| Prepped events | **copied** from `courses.pm.prepped` to `courses.perf.prepped` for events about `pm.perform` |
| Event topics | **never touched**; read through `topicsView` |
| `pm.perform` medal, module check, practice-test records | **never touched**: kept in the data and not shown after the last wave (D8 b); they do not count toward perf medals |
| New perf medals and test scores | **start fresh**, earned by the new module's own tests |
| Titles | **never lowered**; the perf title is also mirrored in `courses.perf.title` |
| Sessions log | **never touched**; it stays in `courses.pm` as a record of what happened there |
| `seenIntros`, `seenLevels`, `lookBack`, `levelUpSeen` | **never touched**; the learner sees each new module's intro and openers once |
| XP, `xpDays`, `days`, streak, freezes, badges | **never touched**. The fold gives no XP, no streak day and no badge. A passed lesson stays passed, so its parts are not offered for XP again |
| `unclear` taps | none exist for the old lessons |

## 7. Server side (Supabase) (question 5)

No server migration is needed. The cloud stores one `progress` row per learner, with the whole state as JSON (`src/core/cloud.js`), and never interprets ids. The client folds on load and on merge, and the syncer pushes the folded state, so each learner's row fills in by itself the next time the app opens.

A server-side migration would not help:

- It cannot stop an old phone from writing old ids, so the client fold is needed anyway.
- It may not delete anything (standing rule).
- It would repeat the fold logic in SQL for each of the seven waves.
- It would not cover learners who do not use sync.

A learner who never opens the app again keeps a row with old ids only. That is harmless, and the row is folded on the day he returns. M3 lists the safety-copy options.

## 8. Risks and rollback (question 7)

### 8.1 Undoing a wave

To undo wave k (where k ≥ 1), ship the release from before it: the wave-k-1 content and table, which is release 0 or later. Nothing is lost:

- Every old entry is exactly as it was, plus anything old phones wrote since. The wave-k-1 client shows the moved lessons in `pm.perform` with all progress up to the wave.
- Work done in the new module under new ids stays in the row, because the union merge keeps it and `perf` is whitelisted from release 0. The allow-list (4.3) keeps it out of view, so no phantom due counts or load errors appear. While the wave is undone, the moved questions are due again under their old ids in pm.
- Shipping wave k again with the **same frozen block** folds both periods together. Changes made under old ids during the undo have new signatures and are folded once. At worst the learner has done a lesson twice.
- The ledger and the title copy are in release 0, so an undo never strips them.

A block that shipped with a wrong slot mapping cannot be edited. The fix goes forward: the affected question gets a fresh index in the new lesson, so the wrong box is never read again. If M3 a is chosen, the snapshot kept before the wave can be **merged** back in with `mergeStates`, never swapped in, to recover anything a broken release dropped.

### 8.2 Risks, in order

1. **The fold re-imposing an old value.** Without the ledger, every start would undo a miss (the critical finding). Mitigation: the ledger, in release 0, and the demotion tests (9, items 5 and 6).
2. **A reader showing an entry it should not.** Mitigation: the allow-list in the two review readers and in `plansOf`, plus the behaviour test that every exported reader gives the same output with and without old and unknown entries (9, item 13).
3. **A join that is not a true join**, where an order-dependent tie makes two phones disagree forever. Mitigation: the named-field tie-break in `pickReview` and `laterDue`, and the merge-order tests.
4. **An edited or chained block**, which would move data twice or split it. Mitigation: the shipped-blocks fixture and the table rules (3.4).
5. **Rolling back past release 0**, which loses perf progress without sync. Mitigation: the rule in 5.1, written into the integrator notes.
6. **Old-phone confusion.** A phone that has not updated shows the moved lessons without the progress made elsewhere since the wave. No data is lost, and it clears at the phone's next update (M1).
7. **Seven state-touching releases.** After release 0 each one is data only, but each still gets an opus review.

## 9. Tests (question 6)

All of these are written in release 0, before any wave, and run on every wave with that wave's block.

**Fixtures**

- `tests/fixtures/perf-before.json`: a rich state from before the move, for all 16 lessons. It has passed and perfect lessons, read-only ones, boxes 1 to 6 in nl and en (including the rewritten slots), an open and an answered plan, sessions with situations, the gold `pm.perform` medal with its check and test records, `seenIntros` and `seenLevels`, an event with topic `pm.perform` that is in `courses.pm.prepped`, a pm title, and a `ui.planDraft`.
- `tests/fixtures/perf-w0-client/`: the frozen release from before release 0 (its `storage.js`, `sync.js` and their imports), as `v18-client` was frozen for micro lessons. This client is used for old-phone and sync tests only, never as a rollback target. Clients of later waves are modelled by the current code with a shorter table. That is exact, because the fold code does not change after release 0.
- `tests/fixtures/alias-shipped.json`: the shipped blocks, byte for byte.
- `tests/fixtures/v13-pm.perform-recall-keys.json`: extended to pin all 16 lessons before wave 1 (today it pins 6).
- `tests/fixtures/perf-retyped-slots.json`: carried slots that changed kind, each with a reason.

**Property tests** (`tests/perf-alias.test.js`, run on seeded random states built from the fixture, as in `micro-sync.test.js`)

1. Idempotent: `fold(fold(s))` deep-equals `fold(s)`.
2. Repeated load: `load(save(load(x)))` deep-equals `load(x)`, and `parseBackup` of a pre-move backup equals `load` of it.
3. Merge in both orders: `fold(merge(a, b))` and `fold(merge(b, a))` agree on every new-id entry, every old entry and the ledger. `pickReview` is commutative, including on a missing `due`.
4. Old entries untouched: every old-id entry in `fold(s)` deep-equals the one in `s`.
5. **A demotion survives.** Fold, then a miss on a moved question (and, separately, `applyExtra` bringing its due date forward), then `load(save(·))` and a merge with a state whose old entry is unchanged: the new box keeps the demoted value.
6. **Each old version is folded once.** A new-id box equals the join of its own history with every distinct old-entry version that was folded. A changed old entry is folded exactly once, and an unchanged one never again.
7. Partial tables: `fold_k+1(fold_k(s))` equals `fold_k+1(s)` for every prefix k.
8. Nothing else moves: `xp`, `xpDays`, `days`, `streak`, `badges`, medals, checks, tests and sessions are equal before and after the fold. `titles` changes only by the title copy.
9. Seeding: a seeded slot gets box 1 due `seedDue` on every device, in either merge order, only when the old slot had an entry, and never over an existing new entry.

**Old client against new client** (`tests/perf-oldclient.test.js`)

10. Every order of three syncs between the w0 client, a wave-k client and the current client (the `micro-sync` loop), with each client doing one random action between syncs. Then:
    - nothing passed is lost;
    - no new-id box loses a change that was made on it;
    - the cloud never loses `courses.perf`, `aliasFolded` or the perf title (`titles.perf` comes back from `courses.perf.title`, with its first ts, and no second title moment);
    - after a final round in which each device syncs twice, every new client shows the same canonical state.

    Known, accepted differences are asserted as such: churn on `lastSure` ties and on event records, and the one-open-plan rule keeping only the newer of two plans made for the same lesson under its two ids.
11. A lesson the w0 client passes after the wave, and a box it answers after the wave, arrive in the new module on the next sync of a new client.
12. Rollback: wave k, then the wave-k-1 client, then wave k again, loses nothing from any of the three periods, and the wave-k-1 client shows no due count, plan or load error for the undone module.

**Readers, table and content**

13. **Readers are blind to old and unknown entries.** For a folded fixture `s`, every exported reader gives the same output on `s` as on `strip(s)`, which is `s` with every alias-source entry and every entry for a lesson outside current content removed. The readers covered:
    - due count, due session, maintenance and map light;
    - open plans, plan stats and the apply pick;
    - course summary;
    - medals, titles, badges and mastery;
    - prep pick and the real-week refresh.

    The test runs against the full table and against every shorter one. It replaces the earlier regex lint, which an alias or a parameter could get around. A short lint stays as a hint only: no hand-rolled id prefix outside `index.js` (design 2.3).
14. The table rules in 3.4, and that every block's lessons are exactly the old ids research table 3a gives its module.
15. Alias sources have no `parts` in content and no `unclear` keys in the fixture until their wave.
16. `progresskeep`: every pin of all 16 lessons is found through the alias at the same index, with the same kind and answer, unless it is listed in `perf-retyped-slots.json` or marked `seed`.
17. UI: a moved lesson's questions appear only in the perf due pile, a pm plan for a moved lesson is not asked, the course summary shows a situation logged under an old id with its new title, and an event about `pm.perform` refreshes the perf module once.
18. M4: a `retiring` `pm.perform` lists its remaining lessons, shows no topics or tests, and earns no medal, check or test record.

## 10. Decisions for Merijn

Answer by letter. The recommended option is first.

**M1. Should a phone that has not updated yet also see progress made under the new names?**
a. No: copying goes one way, old name to new (recommended). Cost: until that phone updates, it shows the moved lessons as they were at the wave. Nothing is lost, and undo stays simple.
b. Yes: the app also copies new-name progress back onto the old names. Cost: the app keeps writing old names forever, which means roughly twice the copying logic and tests, and it is harder to reason about when something goes wrong.

**M2. A rewritten question (for example the three calculations in "tree" and "strategymap" that become read-and-judge questions): what happens to its review box?**
a. Keep the box when the new question asks about the same concept, as was already done for Engineering calculations that became tap questions. When it asks about something else, the old box is retired and the question starts again as new (box 1), so it still comes up in reviews (recommended). Cost: a learner who owned the old question counts as owning the new wording without having seen it, and each carried question needs a written reason that the review checks.
b. Always start a rewritten question again as new (box 1). Cost: learners who had owned those questions see them in reviews again, and the level and module drop from "owned" until they have answered them right a few times over some weeks.
c. Retire the old box and start nothing. Cost: a learner who already passed the lesson is never asked the new question, and that level and the whole module can never be "owned" again unless he reopens the lesson.

**M3. A safety copy before each wave?**
a. On the phone: before a new wave is first folded, the app keeps the previous stored state under one extra key, as an import already does today. Only the latest copy is kept (recommended). Cost: one extra copy of the learner's data in the phone's storage (skipped quietly if storage is full). It covers learners without sync, needs no Supabase change, and is merged back in only if a wave goes wrong.
b. No extra copy: the "copy, never move" rule is the only safety net. Cost: nothing to build, but nothing to restore from if a release itself has a bug that drops data.
c. On the server: one extra Supabase table with a one-time copy of every learner's progress before wave 1 (additive). Cost: a migration you approve, a second copy of everyone's data that needs the same access rules, a restore procedure nobody has written yet, and no protection for learners without sync.

**M4. While "Sturen op prestaties" shrinks (waves 1 to 6), what does it show and what can it still earn?**
a. A flat list of the lessons still waiting to move, with no topics and no tests, and no new medal or test record after wave 1. What was earned before stays in the data (recommended). Cost: during the waves its practice tests disappear, and a learner who was working toward its medal cannot finish it there; he earns the new modules' medals instead.
b. Keep its topics with gaps where lessons left, with rules so a gap never blocks the next level and the half-empty module earns no medal. Cost: new code in shared course screens for a module that is going away, more tests, and a module that looks broken for months.
c. Keep it as it is and let it shrink. Cost: the remaining few lessons can earn a medal, even gold from an old perfect check, and raise the pm title without new learning. The gaps also need fixing anyway, because today a gap hides the next level.

## 11. Review findings and how they were handled

| Finding | Handled in |
|---|---|
| C1: the box fold re-imposed the frozen old box | ledger `aliasFolded` (4.1), release 0 (5.1), tests 5 and 6 |
| I1: rollback and partial tables showed phantom entries | allow-list `isLive` (4.3), tests 12 and 13 |
| I2: M2's cost was wrong, and the precedent was missing | M2 rewritten; slot rules (3.2); seeding (4.1); test 9 |
| I3: null slots in a shrinking `pm.perform` | avoided: M4 a, `retiring` flat list (5.4, 5.5); test 18 |
| I4: `titles.perf` stripped by w0 clients | title copy in `courses.perf.title` (4.1, 4.6); test 10 |
| I5: rollback past release 0 | rule in 5.1; every new key in release 0 |
| I6: the lint could be got around | behaviour test 13; the allow-list makes readers safe by construction |
| `prepped` per subject | fold step 4 |
| Event topics read only `topics[0]`, cap 2 | `topicsView` (4.3); stored list untouched |
| `pickReview` on a missing due; JSON tie-break | named fields, a missing due counts as `''` (4.1) |
| Fold must create `courses.perf` | 4.1 |
| Pin all 16 lessons | fixture in 9 |
| Alias sources without parts or `unclear` | test 15 |
| `fullMoon` unlocking when `pm.perform` leaves | accepted, stated in 5.5 (it comes from gold in the other pm modules) |
| Section 1 wording on "most recent schedule" | rewritten as "each change is copied once" and "later due wins" (4.5) |
| Churn on `lastSure` ties and events | stated in 4.6 and asserted in test 10 |
| `lastMaintenance` and `dueSkip` per subject | accepted, stated in 5.5 (once, harmless) |
| Two open plans under two ids | stated in 4.6 and test 10 (existing one-open-plan rule) |
| Import replaces local state | stated in 4.2 |
| `mapNextModule` note | corrected in section 2 |
