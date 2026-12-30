# Perf id migration, release 0: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. You see only your own task: everything you need is in it, in the header above it, or in the design section it names.

**Goal:** Ship everything the perf id move needs before any id moves: the copy-once fold, its ledger, readers that show only what this version can open, the `retiring` module, and every test of the design, all run against a synthetic seven-wave table. The learner sees no change.

**Architecture:** A frozen, append-only table (`ALIAS_WAVES`, empty in release 0) maps old lesson ids to new ones. A pure fold copies old-id state onto new ids after every load and every merge, and records per pair of slots which version it copied (`courses.perf.folded`). Nothing old is changed or removed. Readers take `(waves, modules)` as arguments with the live values as defaults, so a "wave-k client" in a test is today's code with a prefix of the synthetic table. No server change.

**Tech Stack:** Vanilla ES modules, `node --test`, `tests/fixtures/fakedom.js` for screens, localStorage state, optional Supabase row per learner.

**Spec:** `docs/superpowers/specs/2026-12-21-perf-id-migration-design.md` (binding; "design" below). Subject decisions: `docs/superpowers/specs/2026-12-13-perf-subject-design.md` ("subject design"). Decisions M1 a, M2 a, M3 b (no safety copy), M4 a are confirmed.

## Design gaps found while planning

Review items I1 to I7 are closed in the revised design: I1 (ledger in `courses.perf.folded`, soak, tests 11 and 12), I2 (helpers take the table and modules, synthetic fixtures), I3 (the 5.4 reader table), I4 (retired with M3 b; nothing relies on a snapshot), I5 (withdrawn blocks kept, pair keys, fix blocks), I6 (the reader/writer table, clean by shape), I7 (oracle for test 6, tests 12, 16, 17, w0 frozen first). What is still open, with the ruling this plan builds on:

1. **Test 11, second bullet cannot hold as written.** "Every change made on a new-id box survives" fails without any fold bug: between two new clients "later due wins" already drops a miss when the other device holds the older copy (design 4.5 says so). This is the I7 problem again, one test further. **Ruling:** the three-sync loop asserts the join: each new-id box ends between the maximum of what was written to it and the maximum of that plus every copied old version. The single-device promise (a miss stays a miss) is tests 5 and 6 (Tasks 6, 7).
2. **`joins.js` is not a leaf as described.** `mergePlans` needs `cleanPlans`, which lives in `storage.js`, and `storage.js` will import the fold. **Ruling:** `validPlan` and `cleanPlans` move to `joins.js` too; `storage.js` re-exports them (Task 2).
3. **"`storage.js`, `sync.js` and their imports" has no end.** The closure reaches `course.js` and the content index. **Ruling:** freeze `storage.js`, `sync.js` and the three import-free cleaners they use (`micro.js`, `unclear.js`, `voicelog.js`); the other imports point at live `src`, as `tests/fixtures/v18-client` does. Old-client tests always pass `modulesAt(0)` to the w0 `load` (Task 1).
4. **The flat module screen does not exist.** 5.4 cites `coursehome.js:199`, which is the list row on the course home. Projects has a map, so `pm.perform` opens in `modulescreen.js`, which reads `meta.topics[0]` (line 74) and draws nothing for a module without topics. **Ruling:** Task 11 adds the flat branch to the module screen.
5. **`hasBank` reads the live `BANKS`, so three `retiring` rows cannot be tested in release 0** (`pm.perform` is still banked). **Ruling:** one helper, `banked(meta) = hasBank(meta.id) && !meta.retiring`, used by `fullMoon`, `openTests` and `newLookBacks`. The validator still demands that a retiring module is out of `BANKS` (Task 10).
6. **`load`, `parseBackup` and `mergeStates` are not in the list of injectable functions**, but tests 2, 11 and 17 need them with a synthetic table. **Ruling:** each takes `waves` last, default `ALIAS_WAVES` (Task 7).
7. **Rule 3 (no two old slots share a target) is silent on unlisted slots.** Listing `r1: 'r3'` alone collides with the unlisted `r3`, which carries to `r3`. **Ruling:** the rule counts unlisted slots, using the old lesson's question count; the synthetic table swaps `r1` and `r3` (Tasks 4, 5).
8. **Malformed old boxes.** `load` leaves a non-object review entry in place. **Ruling:** the fold skips an old entry that is not an object, or whose `due` is neither missing nor a day, or whose `box` is not 1 to 6. It writes no ledger key for it (Task 6).
9. **Test 22 is called a screen test, but screens read the live `MODULES` through `metaOf`.** **Ruling:** in release 0 it runs on the core function each screen calls, with the table injected, plus one source check per screen that it calls that function. The same checks on real screens are a wave-1 gate.
10. **Stored medal display (5.4) names no code.** **Ruling:** `moduleEnd`, `metaSeal` and `medalsLine` (Task 11). Readers not in the 5.4 table stay as they are; resuming an opened waiting lesson still works, only `roadOrder` leaves the retiring module out.
11. **Subject plumbing (5.1, subject design 2.2).** **Ruling:** release 0 ships the state half (Task 3) and the screen half hidden while no perf module exists (Task 14). The perf map, fields, intro texts and openers are wave data (design 5.5 item 2); `openers.perf.js` ships empty. The "four tabs fit at 390 px" check is a wave-1 gate.
12. **The "micro-sync loop" the design points at does not exist**; `micro-sync.test.js` is scripted cases. Task 12 defines the loop.
13. **Fixture shapes are not given.** Pinned in Tasks 4 and 5. Re-shipping a withdrawn block byte for byte means removing its `withdrawn` mark.

## Global Constraints

Values are copied from the design. Do not vary them.

- **New stored keys: exactly two, both inside `courses.perf`.** `courses.perf.folded` (the ledger) and `courses.perf.title` (`{ rank 1..4, ts }`). No top-level key. No other new key, in any task.
- **Ledger key:** `P = K + '>' + T` with `K = '<lang>|<oldLessonId>#r<i>'` and `T = '<lang>|<newLessonId>#r<j>'`. **Ledger value (signature):** `'<due>|<box>'`, a missing due as the empty string.
- **Ledger shape, the only cleaning allowed:** key `^(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}>(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}$`; value `^\d{4}-\d{2}-\d{2}\|[1-6]$` or `^\|[1-6]$`. Never cleaned against a table. No cap.
- **Signature order:** `due` as a string first, then `box` as a number. The larger wins in a merge.
- **`pickReview` order:** `due` (missing counts as `''`), then `box`, then `lastSure` (true wins), then `lesson`, `subject`, `drill`, `lang` as strings. Named fields, never JSON.
- **Seed entry:** `{ box: 1, due: block.seedDue, lesson: n, subject: 'perf', lastSure: false }`, only when the target has no entry.
- **Prepped copy:** set union, `.sort().reverse().slice(0, 50)`.
- **Copy, never move.** No task changes or removes `courses.pm.lessons[old]`, a `lang|old#r<i>` box, a pm plan, or `events[].topics`.
- **The allow-list goes in readers only.** Never in `scheduleCourseReview`, `applyExtra`, `load()`, `clean`, a merge, `withPlans`, `answerPlan`, `skipPlan` or the fold.
- **Table:** `ALIAS_WAVES` stays `[]` in release 0 and no perf module enters `MODULES`. Every function that reads the table or the modules takes them as arguments with the live values as defaults.
- **Supabase:** no server change. Additive only, never delete, no service role key. No task calls a Supabase tool.
- **Soak and floor (for the integrator notes, Task 15):** wave 1 ships no sooner than 14 days after release 0, and only after Merijn has opened the app on each of his devices on release 0. Once wave 1 has shipped, never roll back past release 0.
- **Tests:** `node --test tests/<file>` for your file, then `npm test` (50 to 80 s; expected `# fail 0`; 1989 tests before this plan, 2 of them skipped). fakedom NodeLists have no array methods: use `Array.from(...)` or `forEach`.
- **Every new file under `src/` goes in the `SHELL` list of `sw.js`** in the task that creates it (`tests/sw.test.js` fails otherwise). `CACHE` is bumped once, by the integrator, in Task 15: that is the only push of release 0 (see the next rule).
- **Before the push (integrator):** `npm test`, `node src/content/courses/validate.js`, commit, `bash scripts/shellcheck.sh`.
- **Release 0 reaches the deploy branch in one push.** Every push to `claude/improvisation-practice-game-voon91` deploys to production, with `npm test` as the only gate (`.github/workflows/pages.yml`). So Tasks 1 to 14 are built, reviewed and merged locally on an integration branch `perf-release0` (branched from the deploy branch, in its own worktree, never pushed to the deploy branch), and are merged into the deploy branch and pushed only in Task 15, once the whole-branch review and the three checks are green. No part of release 0 is cherry-picked or pushed earlier, also not "the harmless tasks": there is no safety copy (M3 b), storage and sync code must not be live before Task 12 has played the old client against it, and the 14-day soak needs one start date. Other work keeps going to the deploy branch as usual; the integrator merges the deploy branch into `perf-release0` before Task 12 and again before Task 15.
- Builders do not push. No model names in commit bodies. Design test numbers ("test 6") go in test titles. The integrator, not the builder, writes the line per agent in `docs/superpowers/plans/model-ledger.md` (parallel agents would collide there).
- **Test helpers.** The sketches use these names; define the ones you use at the top of your test file:
  - `mem()` from `tests/fixtures/perf-gen.js` (before Task 5: copy `tests/micro-oldclient.test.js:17`);
  - `reload = (s) => { const b = mem(); save(b, s); return load(b); }`;
  - from Task 7 on: `loadK = (k) => (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); }`, and `load1 = loadK(1)`, `load3 = loadK(3)`, `load8 = loadK(8)`;
  - `read = (name) => fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8')` and `src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')`;
  - `deepFreeze = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; }`.

## Review Focus

1. **A miss on a moved question comes back as known.** The fold copies an unchanged old box a second time. Tests 5 and 6: the exact oracle in Task 6, the miss through load and merge in Task 7.
2. **Progress vanishes on a phone that is one version behind, or after an undo.** A cleaner, a merge or the fold dropped an entry or ledger key this version cannot show. Test 16, Task 7.
3. **A phone that never updated resets the ledger or loses the new subject.** Tests 11 to 13 against the frozen w0 client, Task 12; the w0 facts they rest on are pinned in Task 1.
4. **Ghost reviews and load errors.** A due count includes a question this version cannot open (old id, unknown perf lesson, slot beyond the content). Test 15, Task 8.
5. **Release 0 changes something for today's learner.** With the real, empty table: `load` gives what the w0 client gives plus an empty `courses.perf` (Task 7); every reader gives the same output on real fixture states (Task 8); no live module is `retiring` and the standing is unchanged (Task 10).
6. **A malformed or hostile stored payload.** The local value, an imported file and the cloud row are all untrusted input: a ledger of junk or `__proto__` keys, a review entry with markup in its strings, a title that is not a rank. The app must not throw on load, must not grow a prototype, and must never render such a string as HTML. Tests: the ledger and title cleaners in Task 3, the fold on hostile entries in Task 6, a hostile cloud row and a hostile import in Task 7, the version line in Task 14.

## Security

The app is live (Merijn, 21 Dec: "Please make sure to take into account security when designing the web app further. Its a live application these days, and although there's not much to take right now, there could be in the future."). Release 0 adds a copy path and a ledger, so these rules bind every task. A task that touches one of them has a "Security check" line; its reviewer confirms it.

- **Stored data is untrusted.** localStorage, an imported backup and the Supabase row are all read as if someone else wrote them. Every new key is shape-checked on load, on import and on merge (`cleanFolded`, `cleanCourseTitle`, `sigOf`), before anything reads it. Objects built from stored keys use `Object.fromEntries` or a `Map` over checked keys, never `obj[storedKey] = …` on a shared or prototype-bearing object with an unchecked key.
- **Never HTML from stored strings.** No new code passes a value from state, an import or the cache list to `innerHTML` or to the `html:` attribute of `h()` (`src/ui/dom.js:10`). Text goes in as a child of `h()` or through `textContent`.
- **No new data leaves the device.** The row a client pushes has the same top-level keys as before (`syncable`, `sync.js:32`). The two new keys live inside `courses`, which already syncs, and hold only lesson ids, days, box numbers and a rank. Settings (the API key, the work context) stay local as today. No new network call, no new host.
- **The server is not touched.** Supabase RLS stays as it is. No migration in release 0; any later one is additive only, never a delete. No service role key, in code or in a brief. No task calls a Supabase tool.
- **The service worker caches no user data.** `sw.js` gains only static files in `SHELL` and a new `CACHE` name. No new cache, no cached response that holds state.
- **The version line shows only the `CACHE` name** (Task 14): no user id, no email, no sync state, no build path.
- **No secrets** in a test, a fixture, a commit or a report.

---

### Task 1: Freeze the w0 client (model: sonnet)

This is release 0's first commit. It must land before any other task touches `src/`.

**Files:**
- Create: `tests/fixtures/perf-w0-client/{storage,sync,micro,unclear,voicelog}.js`
- Test: `tests/perf-w0.test.js`

**Interfaces:**
- Produces: `load(backend, modules)`, `save`, `defaultState`, `KEY` from `./fixtures/perf-w0-client/storage.js`; `mergeStates(local, remote)`, `syncable` from `./fixtures/perf-w0-client/sync.js`. Never edited after this commit.

- [ ] **Step 1: Write the failing test.**

```js
const perf = { lessons: { 'perf.kpis.tree': { passed: 5 } }, sessions: [], plans: [], prepped: [],
  folded: { 'nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2': '2027-01-20|3' }, title: { rank: 1, ts: 7 } };
const d = () => oldDefault();
// 1. three subjects only
assert.deepEqual(Object.keys(d().courses), ['eng', 'pm', 'speak']);
// 2. its load drops courses.perf, titles.perf, a perf plan draft and ui.subject 'perf' (storage.js:129-133, :151, :175)
const back = reloadOld({ ...d(), courses: { ...d().courses, perf }, titles: { perf: { rank: 1, ts: 7 }, pm: { rank: 2, ts: 3 } },
  ui: { subject: 'perf', planDraft: { subject: 'perf', lessonId: 'perf.kpis.tree', text: 'x' } } });
assert.equal(back.courses.perf, undefined); assert.deepEqual(back.titles, { pm: { rank: 2, ts: 3 } });
assert.equal(back.ui.planDraft, undefined); assert.equal(back.ui.subject, undefined);
// 3. with no local copy its merge takes the remote courses.perf (sync.js:45-49)
const m = oldMerge(reloadOld(d()), { ...oldSyncable(d()), courses: { perf } });
assert.deepEqual(m.courses.perf.folded, perf.folded); assert.deepEqual(m.courses.perf.title, perf.title);
assert.deepEqual(m.courses.perf.lessons, perf.lessons);
// 4. the stale-ledger case: holding courses.perf in memory, its own folded and title win whole (sync.js:153)
const newer = { ...perf, folded: { ...perf.folded, 'nl|pm.perform.tree#r3>nl|perf.kpis.tree#r3': '2027-02-01|4' }, title: { rank: 2, ts: 9 } };
const stale = oldMerge(m, { ...oldSyncable(d()), courses: { perf: newer } });
assert.deepEqual(stale.courses.perf.folded, perf.folded); assert.deepEqual(stale.courses.perf.title, perf.title);
// 5. it strips titles.perf from the row it pushes
assert.equal(oldMerge(reloadOld(d()), { ...oldSyncable(d()), titles: { perf: { rank: 1, ts: 7 } } }).titles.perf, undefined);
// 6. why the ledger is not top level: an unknown top-level key is local-first (sync.js:234)
assert.deepEqual(oldMerge({ ...d(), aliasFolded: { a: 1 } }, { ...oldSyncable(d()), aliasFolded: { b: 2 } }).aliasFolded, { a: 1 });
// 7. never edited: the sha256 of each of the five files equals a constant pinned in this test
```

`reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b, []); }`, `mem` as in `tests/micro-oldclient.test.js:17`.

- [ ] **Step 2: Run** `node --test tests/perf-w0.test.js`. Expected: FAIL, cannot find module `./fixtures/perf-w0-client/storage.js`.
- [ ] **Step 3: Implement.** For each of the five files: two header lines (`// Frozen copy of src/core/<f>.js at <short HEAD>, the last release before the perf id migration, so tests can play a w0 client against new state.` and `// Only the import paths differ. Never edit.`), then the file unchanged. Then, in `storage.js` and `sync.js` only, rewrite four import paths: `./progress.js`, `./layout.js`, `./badges.js` to `../../../src/core/<name>.js` and `../content/courses/index.js` to `../../../src/content/courses/index.js`. Imports of `./micro.js`, `./unclear.js`, `./voicelog.js` and `./storage.js` stay (they resolve to the frozen copies). Check: for each file, `diff <(tail -n +3 tests/fixtures/perf-w0-client/$f.js | sed -e "s#'../../../src/core/#'./#" -e "s#'../../../src/content/#'../content/#") src/core/$f.js` prints nothing. Then fill the five sha256 constants.
- [ ] **Step 4: Run** `node --test tests/perf-w0.test.js`, then `npm test`. Expected: PASS, `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: freeze the client from before release 0".

### Task 2: The join rules in a leaf module (model: sonnet)

**Files:**
- Create: `src/core/joins.js`
- Modify: `src/core/sync.js` (imports the moved functions; `laterDue` stays until Task 7), `src/core/storage.js` (re-exports `validPlan`, `cleanPlans`), `sw.js` (`SHELL`)
- Test: `tests/joins.test.js`

**Interfaces:**
- Produces, from `src/core/joins.js`, which imports only `./micro.js`:
  - the small helpers the moved functions use (`perKey`, `obj`, `isObj`, `minDefined`, `maxDefined`, `isObject`, `isDay`) move with them; one that `sync.js` or `storage.js` still uses is exported from `joins.js` and imported back. No helper exists twice;
  - moved with their text unchanged: `validPlan(p)`, `cleanPlans(v)` (from `storage.js:53-58, :92`), `mergeLesson(x, y)`, `mergePlans(a, b)` with `mergePlan` and `PLANS_CAP`, `higher(rank)` (from `sync.js:61-83, :87-112, :118-121`);
  - `higherTitle(x, y)`: `!x ? y : !y ? x : higher((t) => t.rank)(x, y)`; undefined when both are missing;
  - `pickReview(x, y)`: a non-object side loses; then the order in Global Constraints; a full tie returns `x`. `lastSure` ranks true 2, false 1, anything else 0. String fields compare as `String(v ?? '')`, larger wins;
  - `sigOf(entry) -> string | null`: `'<due or empty>|<box>'` when `entry` is an object, `box` is an integer 1 to 6 and `due` is missing, `''` or `YYYY-MM-DD`; else null;
  - `sigMax(a, b) -> string`: the larger by due (the text before `|`) then box (the number after it); a missing side loses;
  - `mergeFolded(a, b) -> object`: per key `sigMax`, over the keys of both.
- `storage.js` keeps exporting `validPlan` and `cleanPlans` (`export { validPlan, cleanPlans } from './joins.js'` and an import for its own use).

- [ ] **Step 1: Write the failing tests.**

```js
const dues = [undefined, '2027-01-01', '2027-01-02']; const all = [];
for (const due of dues) for (const box of [1, 3]) for (const lastSure of [undefined, false, true]) for (const lesson of ['a', 'b'])
  all.push({ box, lesson, subject: 'pm', ...(due ? { due } : {}), ...(lastSure === undefined ? {} : { lastSure }) });
for (const x of all) for (const y of all) {
  assert.deepEqual(pickReview(x, y), pickReview(y, x));                       // commutative, also without due or lastSure
  for (const z of all.slice(0, 6)) assert.deepEqual(pickReview(pickReview(x, y), z), pickReview(x, pickReview(y, z)));
}
assert.equal(pickReview({ box: 6, due: '2027-01-01' }, { box: 1, due: '2027-01-02' }).box, 1);  // later due beats a higher box
assert.equal(pickReview({ box: 2, due: '2027-01-01' }, { box: 3, due: '2027-01-01' }).box, 3);
assert.equal(pickReview({ box: 2, due: '2027-01-01', lastSure: false }, { box: 2, due: '2027-01-01', lastSure: true }).lastSure, true);
assert.equal(pickReview({ box: 6 }, { box: 1, due: '2027-01-01' }).box, 1);                     // a missing due is ''
assert.deepEqual(pickReview(null, { box: 1 }), { box: 1 });
assert.equal(sigOf({ box: 3, due: '2027-01-20', lastSure: true }), '2027-01-20|3'); assert.equal(sigOf({ box: 2 }), '|2');
for (const bad of [null, { box: 7, due: '2027-01-20' }, { box: 2, due: 5 }, { box: 'x' }]) assert.equal(sigOf(bad), null);
assert.equal(sigMax('2027-01-20|3', '2027-01-21|1'), '2027-01-21|1'); assert.equal(sigMax('|6', '2027-01-01|1'), '2027-01-01|1');
assert.equal(sigMax('2027-01-20|3', '2027-01-20|4'), '2027-01-20|4'); assert.equal(sigMax(undefined, '|2'), '|2');
assert.deepEqual(mergeFolded({ a: '|2', b: '2027-01-01|1' }, { a: '2027-01-01|1', c: '|3' }), { a: '2027-01-01|1', b: '2027-01-01|1', c: '|3' });
assert.equal(higherTitle(undefined, undefined), undefined);
assert.deepEqual(higherTitle({ rank: 2, ts: 9 }, { rank: 2, ts: 4 }), { rank: 2, ts: 4 });       // equal rank: the earlier ts
// a leaf: the only import in src/core/joins.js is from './micro.js'
assert.deepEqual([...src.matchAll(/^import .* from '(.+)';$/gm)].map((m) => m[1]), ['./micro.js']);
```

- [ ] **Step 2: Run** `node --test tests/joins.test.js`. Expected: FAIL, cannot find module `../src/core/joins.js`.
- [ ] **Step 3: Implement.** Move, do not rewrite. `sync.js` and `storage.js` import what they still use from `joins.js`. Add `'src/core/joins.js'` to `SHELL`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` with no existing test changed (the moved functions behave the same).
- [ ] **Step 5: Commit** "Perf move: join rules in a leaf module, a true maximum for review boxes".

### Task 3: The perf state keys (model: sonnet)

Needs Task 1 merged first (the w0 client is frozen before `perf` reaches a whitelist).

**Files:**
- Modify: `src/core/storage.js`, `src/core/flair.js`
- Test: `tests/perf-state.test.js`

**Interfaces:**
- Produces, from `storage.js`:
  - `defaultState().courses` has `perf` after `speak`, same shape as the others;
  - `cleanTitles` keeps `perf`; `ui.subject` accepts `'perf'`; `ui.planDraft.subject` accepts `'perf'`;
  - `FOLDED_KEY`, `FOLDED_VALUE` (the regexes in Global Constraints; `FOLDED_VALUE` is `/^(\d{4}-\d{2}-\d{2})?\|[1-6]$/`), `cleanFolded(v) -> object` (entries of an object whose key and string value match; anything else gives `{}`), `cleanCourseTitle(v) -> { rank, ts } | null`;
  - `load()`: in every course record, a `folded` key is replaced by `cleanFolded` of it, and `title` is kept as `{ rank, ts }` when valid, removed when not. A record without them gains neither.
- Produces, from `flair.js`: `SUBJECTS_TITLED = ['eng', 'pm', 'speak', 'perf']`; wherever a title is stored (`awardFlair` at `:181-183`, `backfillFlair` at `:230-231`), a perf title is also written to `courses.perf.title` with the same `{ rank, ts }`.

- [ ] **Step 1: Write the failing tests.**

```js
const A = 'nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2', B = 'en|pm.perform.tree#r0>en|perf.kpis.tree#r3';
assert.deepEqual(Object.keys(load(mem()).courses), ['eng', 'pm', 'speak', 'perf']);
assert.equal('folded' in load(mem()).courses.perf, false); assert.equal('title' in load(mem()).courses.eng, false);
const many = Object.fromEntries(Array.from({ length: 300 }, (_, i) => [`nl|pm.perform.x${i}#r0>nl|perf.zzz.x${i}#r0`, '2027-01-20|3']));
const raw = { ...defaultState(), titles: { perf: { rank: 2, ts: 9 } }, ui: { subject: 'perf', planDraft: { subject: 'perf', lessonId: 'perf.kpis.tree', text: 'x' } },
  courses: { ...defaultState().courses, perf: { lessons: { 'perf.kpis.tree': { passed: 5 } }, title: { rank: 2, ts: 9, extra: 1 },
    folded: { ...many, [A]: '2027-01-20|3', [B]: '|6', 'nl|x#r1>nl|y': '2027-01-20|3', 'nl|a.b.c#r0>nl|d.e.f#r0': '2027-01-20|7', 'nl|a.b.c#r1>nl|d.e.f#r1': 5 } } } };
const s = reload(raw);
assert.deepEqual(s.courses.perf.folded, { ...many, [A]: '2027-01-20|3', [B]: '|6' });      // by shape only: no table, no cap
assert.deepEqual(s.courses.perf.title, { rank: 2, ts: 9 }); assert.deepEqual(s.titles.perf, { rank: 2, ts: 9 });
assert.equal(s.ui.subject, 'perf'); assert.equal(s.ui.planDraft.lessonId, 'perf.kpis.tree');
assert.deepEqual(s.courses.perf.lessons, { 'perf.kpis.tree': { passed: 5 } });
const junk = reload({ ...raw, courses: { ...raw.courses, perf: { ...raw.courses.perf, title: { rank: 9, ts: 1 }, folded: 'x' } } });
assert.equal('title' in junk.courses.perf, false); assert.deepEqual(junk.courses.perf.folded, {});
// flair: a perf title is stored in both places with one ts
// (run against today's flair.js: two lessons with one passed is rank 1 and no medal; one lesson of one would be bronze and rank 2)
const mods = [{ id: 'perf.kpis', subject: 'perf', track: 'direction', level: 1, title: { en: 'x', nl: 'x' }, blurb: { en: 'x', nl: 'x' },
  lessons: ['perf.kpis.tree', 'perf.kpis.steer'], questions: { 'perf.kpis.tree': 4, 'perf.kpis.steer': 4 } }];
const start = reload({ ...defaultState(), courses: { ...defaultState().courses, perf: { lessons: { 'perf.kpis.tree': { passed: 5 } }, sessions: [], plans: [], prepped: [] } } });
const won = awardFlair(start, 1234, mods).state;
assert.deepEqual(won.titles.perf, { rank: 1, ts: 1234 }); assert.deepEqual(won.courses.perf.title, won.titles.perf);
// Focus 6: hostile shapes are dropped, nothing throws, no prototype grows
const hostile = JSON.parse('{"__proto__":"2027-01-20|3","constructor":"|1","nl|a.b.c#r0>nl|d.e.f#r0":"<img src=x onerror=alert(1)>","nl|<b>#r0>nl|d.e.f#r0":"|1"}');
assert.deepEqual(cleanFolded(hostile), {}); assert.equal(Object.getPrototypeOf(cleanFolded(hostile)), Object.prototype);
assert.deepEqual(cleanFolded({ [`nl|${'a'.repeat(81)}#r0>nl|d.e.f#r0`]: '|1', 'nl|a.b.c#r100>nl|d.e.f#r0': '|1' }), {});
for (const v of [null, 7, 'x', [], ['|1']]) assert.deepEqual(cleanFolded(v), {});
for (const v of [null, 'x', { rank: '<script>', ts: 1 }, { rank: 2, ts: '1' }, { rank: 2.5, ts: 1 }, { rank: 0, ts: 1 }]) assert.equal(cleanCourseTitle(v), null);
assert.doesNotThrow(() => reload({ ...raw, courses: { ...raw.courses, perf: 'x' } })); assert.equal(({}).polluted, undefined);
```

- [ ] **Step 2: Run** `node --test tests/perf-state.test.js`. Expected: FAIL on the first assertion (three subjects).
- [ ] **Step 3: Implement.** Nothing here reads a table. Do not cap or sort the ledger. `cleanFolded` builds its result with `Object.fromEntries` over the entries that pass both regexes, so a key such as `__proto__` can never be assigned.
- **Security check:** both new keys are shape-checked in `load()`; a value that fails is dropped, never repaired; `ts` is a finite number and `rank` an integer 1 to 4.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`. An existing test that lists the three course subjects of `defaultState` gets `perf` added to its list; change nothing else in old tests.
- [ ] **Step 5: Commit** "Perf move: the perf record, its ledger and title copy survive a load".

### Task 4: The alias table, its helpers and its two fixtures (model: sonnet)

**Files:**
- Create: `src/content/courses/aliases.js`, `tests/fixtures/alias-shipped.json`, `tests/fixtures/perf-alias-plan.json`, `tests/fixtures/perf-table-rules.js`
- Modify: `sw.js` (`SHELL`)
- Test: `tests/perf-table.test.js`

**Interfaces:**
- Block shapes (frozen objects):
  - wave block: `{ wave: 1..7, module: 'perf.<slug>', seedDue: 'YYYY-MM-DD', lessons: { '<old>': '<new>', … }, slots?: { '<old>': { 'r<i>': 'r<j>' | { seed: 'r<j>' } } } }`;
  - fix block: `{ wave: '<k>-fix<n>', seedDue: 'YYYY-MM-DD', slots: { … } }`, no `lessons`, no `module`.
- Produces, from `aliases.js` (no imports):
  - `ALIAS_WAVES = Object.freeze([])`, with the comment of design 3.1 above it;
  - `lessonAlias(waves = ALIAS_WAVES) -> { [old]: new }`;
  - `slotTargets(waves, oldQuestionId) -> Array<{ id, carry: true } | { id, seed: '<the block's seedDue>' }>`: `[]` unless the id is `<old>#r<i>` with `<old>` a source. First the pair from the block that moves the lesson (unlisted: `{ id: '<new>#r<i>', carry: true }`), then one per later block that lists this slot, in table order;
  - `canonical(waves, lessonId) -> string`: the new id for an old one, else the id itself.
- `alias-shipped.json`: `{ "about": "…", "blocks": [] }`. Each entry is a block exactly as in `ALIAS_WAVES`; an undone block gains `"withdrawn": true`.
- `perf-alias-plan.json`: `{ "rows": [ { "wave": 1, "module": "perf.kpis", "old": "pm.perform.kpis", "new": "perf.kpis.steer" }, … ] }`, the 16 rows of design 3.2.
- `tests/fixtures/perf-table-rules.js`: `tableProblems(waves, { shipped = null, plan = null, modulesAt = null, oldQuestions = {} } = {}) -> string[]`, one message per broken rule of design 3.4 (rule 8 is content; it lives in Task 13). `modulesAt(i)` is the module list of the release that ships the first `i` blocks.

- [ ] **Step 1: Write the failing tests.** A small table `T` of two wave blocks and one fix block, in the test file:

```js
const T = [
  { wave: 1, module: 'perf.kpis', seedDue: '2027-01-15', lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree' },
    slots: { 'pm.perform.tree': { r0: { seed: 'r0' }, r1: 'r3', r3: 'r1' } } },
  { wave: 2, module: 'perf.goals', seedDue: '2027-02-01', lessons: { 'pm.perform.smart': 'perf.goals.smart' } },
  { wave: '1-fix1', seedDue: '2027-03-01', slots: { 'pm.perform.tree': { r0: { seed: 'r4' } } } }];
const Q = { 'pm.perform.kpis': 4, 'pm.perform.tree': 4, 'pm.perform.smart': 4 };
assert.deepEqual(lessonAlias(T.slice(0, 1)), { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree' });
assert.equal(canonical(T, 'pm.perform.smart'), 'perf.goals.smart'); assert.equal(canonical(T, 'pm.plan.x'), 'pm.plan.x');
assert.deepEqual(slotTargets(T, 'pm.perform.kpis#r2'), [{ id: 'perf.kpis.steer#r2', carry: true }]);          // unlisted: same index
assert.deepEqual(slotTargets(T, 'pm.perform.tree#r1'), [{ id: 'perf.kpis.tree#r3', carry: true }]);
assert.deepEqual(slotTargets(T, 'pm.perform.tree#r0'), [{ id: 'perf.kpis.tree#r0', seed: '2027-01-15' }, { id: 'perf.kpis.tree#r4', seed: '2027-03-01' }]);
assert.deepEqual(slotTargets(T.slice(0, 2), 'pm.perform.tree#r0'), [{ id: 'perf.kpis.tree#r0', seed: '2027-01-15' }]);
for (const id of ['pm.plan.x#r0', 'pm.perform.tree#b1', 'pm.perform.tree']) assert.deepEqual(slotTargets(T, id), []);
assert.deepEqual(tableProblems(T, { oldQuestions: Q }), []);
// one mutation per rule; each must give a message that matches
const bad = (change, re) => assert.match(tableProblems(change(structuredClone(T)), { oldQuestions: Q }).join('\n'), re);
bad((t) => { t[1].lessons['eng.flow.takt'] = 'perf.goals.takt'; return t; }, /rule 2/);       // source not pm.perform.*
bad((t) => { t[1].lessons['pm.perform.smart'] = 'perf.kpis.smart'; return t; }, /rule 2/);     // target outside its module
bad((t) => { t[1].lessons['pm.perform.hoshin'] = 'perf.goals.smart'; return t; }, /rule 3/);   // two sources, one target
bad((t) => { delete t[0].slots['pm.perform.tree'].r3; return t; }, /rule 3/);                  // r1 and the unlisted r3 both land on r3
bad((t) => { t[1].lessons['perf.kpis.tree'] = 'perf.goals.tree'; return t; }, /rule 4/);       // a target as a source
bad((t) => { delete t[1].seedDue; return t; }, /rule 7/);
bad((t) => { t[2].slots['pm.perform.tree'].r0 = { seed: 'r3' }; return t; }, /rule 9/);        // a fix onto a used index
bad((t) => { t[2].lessons = {}; return t; }, /rule 9/);
// rules 1, 5, 6 need the options
assert.match(tableProblems(T, { shipped: { blocks: T.slice(0, 2) } }).join(), /rule 1/);
assert.match(tableProblems(T.slice(0, 2), { plan: { rows: [{ wave: 2, module: 'perf.goals', old: 'pm.perform.smart', new: 'perf.goals.smart' }, { wave: 2, module: 'perf.goals', old: 'pm.perform.hoshin', new: 'perf.goals.hoshin' }] } }).join(), /rule 5/);
assert.match(tableProblems(T.slice(0, 1), { shipped: { blocks: [{ ...T[0], lessons: { 'pm.perform.kpis': 'perf.kpis.tree' }, slots: undefined, withdrawn: true }, T[0]] } }).join(), /rule 6/);
// the real table (design tests 18 and 19)
assert.equal(JSON.stringify(ALIAS_WAVES), JSON.stringify(shipped.blocks.filter((b) => !b.withdrawn)));
assert.deepEqual(tableProblems(ALIAS_WAVES, { shipped, plan }), []);
// the plan: 16 rows, the sources are the old lessons still in pm.perform plus those already moved
assert.equal(plan.rows.length, 16);
const still = (MODULES.find((m) => m.id === 'pm.perform') || { lessons: [] }).lessons;
assert.deepEqual(new Set(plan.rows.map((r) => r.old)), new Set([...still, ...Object.keys(lessonAlias())]));
assert.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(plan.rows, (r) => r.module)).map(([m, rs]) => [m, rs.length])),
  { 'perf.kpis': 4, 'perf.goals': 4, 'perf.variation': 1, 'perf.dashboards': 1, 'perf.rhythm': 2, 'perf.behaviour': 2, 'perf.conversation': 2 });
for (const r of plan.rows) assert.ok(r.new.startsWith(`${r.module}.`));
```

Rule 3 counts unlisted slots: for each old lesson, slots `r0` to `r<oldQuestions[old] - 1>` each have a first target, and no two may be equal. Rule 5: with `plan`, a wave block's `lessons` equal the plan rows of its module, and no two wave blocks share a module. Rule 6: no lesson target of an active block is a lesson target of a withdrawn block in `shipped`, and (with `modulesAt`) no target lesson is in a module of the release before its block. Rule 9: a fix block has no `lessons` and no `module`, its sources are sources of an earlier wave block, each target index is not already a target for that new lesson, and (with `modulesAt`) each target index is at or above that lesson's question count in the release before the block, so a fix never seeds into a slot that already exists as content.

- [ ] **Step 2: Run** `node --test tests/perf-table.test.js`. Expected: FAIL, cannot find module `../src/content/courses/aliases.js`.
- [ ] **Step 3: Implement.** `Object.groupBy` needs Node 21; if `node -v` is older, group by hand. Add `'src/content/courses/aliases.js'` to `SHELL`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: the alias table (empty), its rules and the planned rows".

### Task 5: The synthetic waves and the state from before the move (model: sonnet)

**Files:**
- Create: `tests/fixtures/perf-waves-synthetic.js`, `tests/fixtures/perf-before.json`, `tests/fixtures/perf-gen.js`
- Test: `tests/perf-fixtures.test.js`

**Interfaces:**
- Consumes: block shapes, `slotTargets`, `tableProblems` (Task 4); the w0 `load` and `save` (Task 1).
- Produces, from `perf-waves-synthetic.js`:
  - `SHIPPED`: nine blocks in this order. (1) wave 1, `perf.kpis`, seedDue `2027-01-15`: `kpis → perf.kpis.steer`, `tree → perf.kpis.tree`, `kpicard → perf.kpis.kpicard`, `strategymap → perf.kpis.strategymap`; slots `pm.perform.strategymap: { r0: { seed: 'r0' } }`, `pm.perform.tree: { r1: 'r3', r3: 'r1' }`. (2) wave 2, `perf.goals`, `2027-02-01`: `smart`, `targets`, `hoshin`, `deming`, same slugs. (3) wave 3, `perf.variation`, `2027-02-15`: `signals → perf.variation.noise`, **`withdrawn: true`**. (4) wave 3, `perf.variation`, `2027-03-01`: `signals → perf.variation.signals`. (5) wave 4, `perf.dashboards`, `2027-03-15`: `board`. (6) wave 5, `perf.rhythm`, `2027-04-01`: `rhythm → perf.rhythm.cadence`, `monthly`. (7) wave 6, `perf.behaviour`, `2027-04-15`: `gaming`, `campbell`. (8) wave 7, `perf.conversation`, `2027-05-01`: `dialogue`, `coach`. (9) `'1-fix1'`, `2027-05-15`: slots `pm.perform.strategymap: { r0: { seed: 'r4' } }`. Old ids are `pm.perform.<slug>`.
  - `WAVES`: the eight blocks without the withdrawn one, frozen. `RELEASES = 8`. `wavesAt(k) = WAVES.slice(0, k)` for k 0 to 8 (k 1 to 7 is the wave-k client, 8 adds the fix).
  - `modulesAt(k)`: a fresh list each call. Always `pm.plan`: `subject: 'pm'`, two topics `a` and `b` with levels `pm.plan.a1..a4` and `pm.plan.b1..b4`, 4 questions each. `pm.perform`: at k 0 a copy of the live entry's topics, lessons and questions (`src/content/courses/index.js:391-399`); at k 1 to 6 `retiring: true`, no `topics`, `lessons` and `questions` only for the lessons no block of `wavesAt(k)` has moved; absent from k 7. One flat module per shipped wave: `{ id, subject: 'perf', track: 'direction', level: 1, title, blurb, lessons: [its targets in block order], questions }` with 4 questions each, except `perf.kpis.steer: 5` (an appended slot) and, at k 8, `perf.kpis.strategymap: 5`. `perf.kpis` also has `parts: { 'perf.kpis.steer': ['a', 'b', 'c'] }`.
  - `withdrawnEra = { waves: [block 1, block 2, block 3 without its mark], modules }`, where `modules` is `modulesAt(2)` with `pm.perform.signals` taken out of `pm.perform` and a module `perf.variation` holding `perf.variation.noise`.
  - `OLD_QUESTIONS`: `{ '<old>': 4 }` for the 16.
- Produces `perf-before.json`: `{ "about", "today": "2027-01-10", "now": <ms of 2027-01-10 12:00 local>, "state": … }`, a state a w0 client could hold:
  - `courses.pm.lessons`: all eight `pm.plan` lessons passed and perfect. Of the 16: `coach` has no record, `targets` is opened only, `dialogue` is read only, the other 13 are passed (every second one also perfect), `signals`, `kpicard`, `board` and `monthly` among them; `kpis` and `tree` have a `situation`.
  - `courseReviews`: for each passed `pm.perform` lesson, slots r0 to r3 in `nl`, and in `en` for the first six. Boxes cover 1 to 6 in both languages. Dues run from 10 days before `today` to 40 days after, and at least 12 are after `today` + 3 with box 3 or more. Pinned, because later tasks name them: `nl|pm.perform.kpicard#r0` is `{ box: 4, due: '2027-01-25' }` and `nl|pm.perform.board#r1` is `{ box: 3, due: '2027-01-20' }` (test 5); `nl|pm.perform.signals#r0` is due `2027-01-08` (before `today`) and `#r1` to `#r3` are due after it (tests 10 and 14). `targets`, `dialogue` and `coach` have no box (test 13 passes `targets` on the old phone). Each has `lesson`, `subject: 'pm'`, `lastSure`; except `nl|pm.perform.kpis#r1` (no `lastSure`) and `nl|pm.perform.smart#r2` (no `due`). Four `pm.plan` boxes.
  - `courses.pm.plans`: `p1` open for `pm.perform.tree` (due `2027-01-09`), `p2` answered for `pm.perform.smart`, `p3` open for `pm.plan.a1`.
  - `courses.pm.sessions`: two `situation` sessions (`pm.perform.kpis`, `pm.perform.tree`) and one `due` session. `medals`: gold for `pm.perform` and `pm.plan`. `checks['pm.perform']`. `tests['pm.perform/level/4']` (best 95) and `tests['pm.perform/topic/indicators']`. `seenIntros: ['pm.perform', 'pm.plan']`, `seenLevels: ['pm.perform/indicators#2']`. `prepped: ['e1']`.
  - `events`: `e1` on `2027-01-11` with `topics: ['pm.perform']`, `e2` on `2027-01-11` with `topics: ['pm.plan']`. `titles: { pm: { rank: 2, ts: 4500 } }`. `ui.planDraft: { subject: 'pm', lessonId: 'pm.perform.hoshin', text: 'Try the X-matrix' }`. Some `xp`, `xpDays`, `days`, `streak`, one valid `history` entry with `promptId: 'course:pm.perform.kpis'`. No `unclear` key, no `parts`, no `courses.perf`.
- Produces, from `perf-gen.js`: `BEFORE` (the parsed fixture), `mem()`, `mulberry32(seed)`, `SEEDS = [1, 2, 3, 5, 8, 13, 21, 34]`, `variant(seed) -> state` (a deep copy of `BEFORE.state`; seeded: a quarter of the old boxes removed, a quarter given another box 1 to 6 and another due within 30 days of `today`, a fifth of the `pm.perform` lesson records removed; never two records with the same `ts` and different content), `withNewWork(state, seed, k) -> state` (for a third of the targets of `wavesAt(k)`: a passed lesson record in `courses.perf.lessons` and boxes with `subject: 'perf'`; no ledger), `addDays(day, n)`.

- [ ] **Step 1: Write the failing tests.**

```js
assert.equal(JSON.stringify(WAVES), JSON.stringify(SHIPPED.filter((b) => !b.withdrawn)));
assert.deepEqual(tableProblems(WAVES, { shipped: { blocks: SHIPPED }, plan, modulesAt, oldQuestions: OLD_QUESTIONS }), []);   // design test 18, synthetic
for (let k = 0; k <= RELEASES; k++) {
  const mods = modulesAt(k); const pm = mods.find((m) => m.id === 'pm.perform');
  const moved = Object.keys(lessonAlias(wavesAt(k)));
  assert.equal(!!pm, k < 7); if (pm) { assert.equal(pm.retiring === true, k >= 1); assert.equal(Array.isArray(pm.topics), k === 0);
    assert.deepEqual(new Set(pm.lessons), new Set(Object.keys(OLD_QUESTIONS).filter((o) => !moved.includes(o)))); }
  for (const n of Object.values(lessonAlias(wavesAt(k)))) assert.ok(mods.some((m) => m.subject === 'perf' && m.lessons.includes(n) && m.questions[n] >= 4));
}
assert.equal(modulesAt(1).find((m) => m.id === 'perf.kpis').questions['perf.kpis.steer'], 5);
// the fixture is what a w0 client holds: its own load keeps every synced key
const b = mem(); oldSave(b, BEFORE.state); const back = oldLoad(b, modulesAt(0));
for (const key of ['courses', 'courseReviews', 'events', 'titles', 'history', 'xp', 'xpDays', 'days', 'streak']) assert.deepEqual(back[key], BEFORE.state[key], key);
const boxes = (lang) => new Set(Object.entries(BEFORE.state.courseReviews).filter(([key]) => key.startsWith(`${lang}|pm.perform.`)).map(([, r]) => r.box));
assert.deepEqual([...boxes('nl')].sort(), [1, 2, 3, 4, 5, 6]); assert.deepEqual([...boxes('en')].sort(), [1, 2, 3, 4, 5, 6]);
assert.equal('lastSure' in BEFORE.state.courseReviews['nl|pm.perform.kpis#r1'], false);
const rv = BEFORE.state.courseReviews, les = BEFORE.state.courses.pm.lessons;      // the pins later tasks rest on
assert.deepEqual([rv['nl|pm.perform.kpicard#r0'].box, rv['nl|pm.perform.kpicard#r0'].due], [4, '2027-01-25']);
assert.deepEqual([rv['nl|pm.perform.board#r1'].box, rv['nl|pm.perform.board#r1'].due], [3, '2027-01-20']);
assert.equal(Object.keys(rv).filter((key) => key.startsWith('nl|pm.perform.signals#')).length, 4); assert.ok(rv['nl|pm.perform.signals#r0'].due < BEFORE.today);
assert.ok(les['pm.perform.signals'].passed); assert.equal(les['pm.perform.coach'], undefined);
assert.ok(les['pm.perform.targets'].opened && !les['pm.perform.targets'].passed); assert.ok(les['pm.perform.dialogue'].read && !les['pm.perform.dialogue'].passed);
assert.equal(Object.keys(rv).some((key) => /pm\.perform\.(targets|dialogue|coach)#/.test(key)), false);
assert.equal('due' in BEFORE.state.courseReviews['nl|pm.perform.smart#r2'], false);
assert.deepEqual(Object.keys(BEFORE.state.unclear || {}), []); assert.equal(BEFORE.state.courses.perf, undefined);
// each bullet of design section 9 "perf-before.json" has one assertion here (plans, sessions, medal, check, tests, seen lists, event, title, draft)
assert.deepEqual(variant(3), variant(3)); assert.notDeepEqual(variant(3), variant(5));
```

- [ ] **Step 2: Run** `node --test tests/perf-fixtures.test.js`. Expected: FAIL, cannot find module `./fixtures/perf-waves-synthetic.js`.
- [ ] **Step 3: Implement.** Write `perf-before.json` with a throwaway script (not committed) so the counts are exact; commit only the JSON.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: a synthetic seven-wave table and the state from before the move".

### Task 6: The fold (model: opus)

**Files:**
- Create: `src/core/idalias.js`
- Modify: `sw.js` (`SHELL`)
- Test: `tests/perf-alias.test.js`

**Interfaces:**
- Consumes: `ALIAS_WAVES`, `lessonAlias`, `slotTargets` (Task 4); `mergeLesson`, `mergePlans`, `pickReview`, `higherTitle`, `sigOf` (Task 2); `subjectOf`, `moduleOf`, `lessonOf` (`src/content/courses/index.js`); the fixtures of Task 5.
- Produces, from `idalias.js` (it imports `joins.js`, `aliases.js` and the content index, never `storage.js` or `sync.js`):
  - `foldAliases(state, waves = ALIAS_WAVES) -> state`: pure, never mutates its argument. With an empty table and nothing to copy for the title it returns the same object.
  - `foldPlanDraft(state, waves = ALIAS_WAVES) -> state`: a `ui.planDraft` whose `lessonId` is a source becomes `{ ...draft, subject: subjectOf(new), lessonId: new }`; otherwise the same object. For `load()` only.
- The algorithm is design 4.1, steps 1 to 6, with these pins:
  - Subjects come from `subjectOf(old)` and `subjectOf(new)`, never from a literal. The title copy alone names `'perf'`.
  - The fold creates `courses.perf` (the shape of `defaultState`) only when it has something to write there.
  - Step 2 walks the keys of `courseReviews` that parse as `<lang>|<old>#r<i>` with `lang` `nl` or `en` and `i` of one or two digits; it skips an entry for which `sigOf` is null. `folded[P]` is written inside `courses.perf`. A carried entry is `{ ...old, lesson: n, subject: 'perf' }`: the two fields that readers trust are always overwritten.
  - Step 3 is one `mergePlans(perfPlans, renamed)` call, skipped when no pm plan belongs to a source.
  - Step 5 writes only when an id is missing from `courses.perf.prepped`; an event counts when its stored `topics` hold `moduleOf(old)` for some source.
  - Step 6 runs with any table: `t = higherTitle(titles.perf, courses.perf.title)`; when `t` exists and either place differs, both become `t`.

- [ ] **Step 1: Write the failing tests** (titles carry the design numbers). `W = wavesAt`, `F = foldAliases`, `states(k) = SEEDS.flatMap((s) => [variant(s), withNewWork(variant(s), s, k)])`, `OLD = /^(nl|en)\|(pm\.perform\.[a-z0-9]+#r\d+)$/`.

```js
for (let k = 0; k <= RELEASES; k++) for (const s of states(k)) {
  const f = F(s, W(k));
  assert.deepEqual(F(f, W(k)), f);                                                        // test 1
  assert.deepEqual(f.courses.pm, s.courses.pm); assert.deepEqual(f.events, s.events);     // test 4
  for (const key of Object.keys(s.courseReviews)) if (OLD.test(key)) assert.deepEqual(f.courseReviews[key], s.courseReviews[key]);
  for (const key of ['xp', 'xpDays', 'days', 'streak', 'badges', 'history', 'titles']) assert.deepEqual(f[key], s[key], key);   // test 8 (no perf title here)
  for (const [o, n] of Object.entries(lessonAlias(W(k)))) {                               // lessons: the join, nothing else
    const want = s.courses.pm.lessons[o] ? mergeLesson((s.courses.perf || { lessons: {} }).lessons[n], s.courses.pm.lessons[o]) : (s.courses.perf || { lessons: {} }).lessons[n];
    assert.deepEqual((f.courses.perf || { lessons: {} }).lessons[n], want);
  }
  for (const [key, old] of Object.entries(s.courseReviews)) {                             // test 6, the exact oracle
    const m = OLD.exec(key); if (!m) continue;
    for (const t of slotTargets(W(k), m[2])) {
      const T = `${m[1]}|${t.id}`, P = `${key}>${T}`, sig = sigOf(old), n = t.id.split('#')[0];
      const before = s.courseReviews[T], was = ((s.courses.perf || {}).folded || {})[P];
      const want = was === sig ? before : t.carry ? pickReview(before, { ...old, lesson: n, subject: 'perf' })
        : (before || { box: 1, due: t.seed, lesson: n, subject: 'perf', lastSure: false });
      assert.deepEqual(f.courseReviews[T], want); assert.equal(f.courses.perf.folded[P], sig);
    }
  }
  if (k < RELEASES) assert.deepEqual(F(F(s, W(k)), W(k + 1)), F(s, W(k + 1)));            // test 7, also over the fix block (k = 7)
}
```

Scripted cases, on `BEFORE.state` unless said:

```js
const f8 = F(BEFORE.state, W(8));
// test 6, the skip: a state already folded, then a new-id box lowered by hand, is left alone
const T = 'nl|perf.kpis.kpicard#r0'; const low = { ...f8, courseReviews: { ...f8.courseReviews, [T]: { ...f8.courseReviews[T], box: 1, due: '2027-01-11' } } };
assert.deepEqual(F(low, W(8)).courseReviews[T], low.courseReviews[T]);
// and an old-phone write (a new signature) is applied once
const K = 'nl|pm.perform.kpicard#r0'; const wrote = { ...low, courseReviews: { ...low.courseReviews, [K]: { ...low.courseReviews[K], box: 6, due: '2027-06-01' } } };
assert.equal(F(wrote, W(8)).courseReviews[T].due, '2027-06-01'); assert.equal(F(wrote, W(8)).courses.perf.folded[`${K}>${T}`], '2027-06-01|6');
// test 9: seeding. The seeded slot starts at box 1 on seedDue, only where the old slot had a box, never over an existing one
const S0 = 'nl|perf.kpis.strategymap#r0', S4 = 'nl|perf.kpis.strategymap#r4', KS = 'nl|pm.perform.strategymap#r0';
assert.deepEqual(F(BEFORE.state, W(1)).courseReviews[S0], { box: 1, due: '2027-01-15', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: false });
assert.deepEqual(f8.courseReviews[S4], { box: 1, due: '2027-05-15', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: false });   // the fix block, after r0 was folded
const own = { box: 4, due: '2027-02-02', lesson: 'perf.kpis.strategymap', subject: 'perf', lastSure: true };
assert.deepEqual(F({ ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, [S0]: own } }, W(1)).courseReviews[S0], own);
const { [KS]: _gone, ...noOld } = BEFORE.state.courseReviews; assert.equal(F({ ...BEFORE.state, courseReviews: noOld }, W(1)).courseReviews[S0], undefined);
assert.equal(f8.courseReviews['en|perf.kpis.strategymap#r0'] !== undefined, BEFORE.state.courseReviews['en|pm.perform.strategymap#r0'] !== undefined);
// a carry with i != j
assert.equal(f8.courseReviews['nl|perf.kpis.tree#r3'].box, BEFORE.state.courseReviews['nl|pm.perform.tree#r1'].box);
// test 10: folded, withdrawn, re-shipped with another target: the new target is folded in full, the first stays in the data
const era = F(BEFORE.state, withdrawnEra.waves); const again = F(F(era, W(2)), W(3));
const sig = Object.keys(BEFORE.state.courseReviews).filter((x) => x.includes('pm.perform.signals#')); assert.ok(sig.length >= 4);   // the loop below must run
for (const key of sig) {
  const to = key.replace('pm.perform.signals', 'perf.variation.signals');
  assert.deepEqual(again.courseReviews[to], { ...BEFORE.state.courseReviews[key], lesson: 'perf.variation.signals', subject: 'perf' });
  assert.deepEqual(again.courseReviews[key.replace('pm.perform.signals', 'perf.variation.noise')], era.courseReviews[key.replace('pm.perform.signals', 'perf.variation.noise')]);
}
// plans, prepped, draft
assert.equal(F(BEFORE.state, W(1)).courses.perf.plans.find((p) => p.id === 'p1').lessonId, 'perf.kpis.tree');
assert.equal(F(BEFORE.state, W(1)).courses.perf.plans.some((p) => p.id === 'p2'), false); assert.equal(f8.courses.perf.plans.find((p) => p.id === 'p2').lessonId, 'perf.goals.smart');
assert.equal(f8.courses.perf.plans.some((p) => p.id === 'p3'), false);
assert.deepEqual(F(BEFORE.state, W(1)).courses.perf.prepped, ['e1']);                     // e1 is about pm.perform; e2 is not
assert.deepEqual(foldPlanDraft(BEFORE.state, W(2)).ui.planDraft, { subject: 'perf', lessonId: 'perf.goals.hoshin', text: 'Try the X-matrix' });
assert.equal(foldPlanDraft(BEFORE.state, W(1)), BEFORE.state);
// release 0: an empty table
assert.equal(F(BEFORE.state, []), BEFORE.state);
const t = { rank: 1, ts: 111 }; const withPerf = { ...BEFORE.state, courses: { ...BEFORE.state.courses, perf: { lessons: {}, sessions: [], plans: [], prepped: [] } } };
assert.deepEqual(F({ ...withPerf, titles: { ...withPerf.titles, perf: t } }, []).courses.perf.title, t);                          // titles -> copy
assert.deepEqual(F({ ...withPerf, courses: { ...withPerf.courses, perf: { ...withPerf.courses.perf, title: t } } }, []).titles.perf, t);   // copy -> titles (a w0 phone stripped it)
// gap 8: malformed old entries are skipped, and no ledger key is written for them
const odd = { ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews, 'nl|pm.perform.kpis#r0': null, 'nl|pm.perform.kpis#r2': { box: 'x', due: 5 } } };
assert.equal(F(odd, W(1)).courseReviews['nl|perf.kpis.steer#r0'], undefined); assert.equal(F(odd, W(1)).courseReviews['nl|perf.kpis.steer#r2'], undefined);
// purity: a deep-frozen input does not throw
F(deepFreeze(structuredClone(BEFORE.state)), W(8));
// Focus 6: hostile entries. Markup in a stored string is carried as data, but lesson and subject are overwritten; odd keys are ignored; nothing throws
// a '__proto__' key in an object literal sets the prototype instead of making a key: build the hostile key with JSON.parse
const evil = { ...BEFORE.state, courseReviews: { ...BEFORE.state.courseReviews,
  'nl|pm.perform.kpis#r0': { box: 3, due: '2027-01-20', lesson: '<img src=x onerror=alert(1)>', subject: '__proto__' },
  'nl|pm.perform.kpis#r999': { box: 3, due: '2027-01-20' }, 'xx|pm.perform.kpis#r1': { box: 3, due: '2027-01-20' }, ...JSON.parse('{"__proto__":{"box":3,"due":"2027-01-20"}}') } };
assert.ok(Object.hasOwn(evil.courseReviews, '__proto__'));
const fe = F(evil, W(1));
assert.deepEqual([fe.courseReviews['nl|perf.kpis.steer#r0'].lesson, fe.courseReviews['nl|perf.kpis.steer#r0'].subject], ['perf.kpis.steer', 'perf']);
assert.equal(fe.courseReviews['nl|perf.kpis.steer#r999'], undefined); assert.equal(fe.courseReviews['xx|perf.kpis.steer#r1'], undefined);
for (const P of Object.keys(fe.courses.perf.folded)) assert.match(P, FOLDED_KEY);                       // every key the fold writes passes the cleaner
for (const junk of [null, 'x', [], { '<b>': 1 }]) assert.doesNotThrow(() => F({ ...BEFORE.state, courseReviews: junk }, W(8)));
assert.equal(({}).polluted, undefined);
```

`FOLDED_KEY` is exported by `storage.js` from Task 3; the test may import it, the fold may not (the fold builds keys from the table and from parsed keys only).

- [ ] **Step 2: Run** `node --test tests/perf-alias.test.js`. Expected: FAIL, cannot find module `../src/core/idalias.js`.
- [ ] **Step 3: Implement** `foldAliases` and `foldPlanDraft`. Add `'src/core/idalias.js'` to `SHELL`. Do not call the fold from anywhere yet.
- **Security check:** the fold treats every stored value as untrusted: it reads review keys through one anchored regex, skips what `sigOf` rejects, writes only ids that come from the table, and never throws on a wrong type (`courseReviews`, `courses.pm`, `plans`, `events`, `ui` may each be anything).
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: the fold, copying each old version once".

### Task 7: The fold in load, merge and import (model: opus)

**Files:**
- Modify: `src/core/storage.js` (`load`, `parseBackup`), `src/core/sync.js` (`clean`, `mergeCourses`, `mergeStates`)
- Test: `tests/perf-wiring.test.js`

**Interfaces:**
- Consumes: `foldAliases`, `foldPlanDraft` (Task 6); `pickReview`, `mergeFolded`, `higherTitle` (Task 2); `cleanFolded`, `cleanCourseTitle` (Task 3).
- Produces:
  - `load(backend, modules = MODULES, waves = ALIAS_WAVES)`; its last line becomes `return settleParts(foldPlanDraft(foldAliases(merged, waves), waves), modules);`
  - `parseBackup(text, modules = MODULES, waves = ALIAS_WAVES)`, passing both to `load`.
  - `mergeStates(local, remote, waves = ALIAS_WAVES)`: both returns go through the fold (`sync.js:231` returns `foldAliases(local, waves)`; the end returns `foldAliases(m, waves)`).
  - `m.reviews` and `m.courseReviews` merge with `pickReview`; `laterDue` is removed.
  - `mergeCourses`: when either side has `folded`, `out.folded = mergeFolded(cleanFolded(cx.folded), cleanFolded(cy.folded))`; `out.title = higherTitle(cleanCourseTitle(cx.title), cleanCourseTitle(cy.title))`, deleted when there is none.
  - `clean(remote)`: per course, `folded` through `cleanFolded` and `title` through `cleanCourseTitle` (removed when invalid), only where the key is present.
- No filter by table or by modules anywhere in this task.

- [ ] **Step 1: Write the failing tests.** `L(k) = (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); }`, `M(k) = (l, r) => mergeStates(l, r, wavesAt(k))`.

```js
// Focus 5: release 0 changes nothing. The new load equals the w0 load plus an empty perf record.
for (const raw of [JSON.stringify(BEFORE.state), read('v18-state-before-micro.json'), JSON.stringify(JSON.parse(read('v19-state-before-speak-modules.json')).state)]) {
  const now = load({ getItem: () => raw, setItem() {} }); const was = oldLoad({ getItem: () => raw, setItem() {} });
  assert.deepEqual(now, { ...was, courses: { ...was.courses, perf: defaultState().courses.perf } });
}
for (let k = 0; k <= RELEASES; k++) for (const seed of SEEDS) {
  const a = L(k)(variant(seed)), b = L(k)(withNewWork(variant(seed + 100), seed, k));
  assert.deepEqual(L(k)(a), a);                                                           // test 2
  assert.deepEqual(parseBackup(JSON.stringify(variant(seed)), modulesAt(k), wavesAt(k)).state, a);
  const ab = M(k)(a, syncable(b)), ba = M(k)(b, syncable(a));                             // test 3
  for (const key of ['courseReviews', 'titles']) assert.deepEqual(ab[key], ba[key], key);
  for (const sub of ['pm', 'perf']) for (const key of ['lessons', 'plans', 'prepped', 'folded', 'title']) assert.deepEqual(ab.courses[sub][key], ba.courses[sub][key], `${sub}.${key}`);
  assert.deepEqual(M(k)(ab, syncable(ab)).courseReviews, ab.courseReviews);
}
// test 5: a miss on a moved question survives load, load again, and a merge with a row whose old entry is unchanged
const a0 = L(8)(BEFORE.state);
const K = 'nl|pm.perform.kpicard#r0';                                         // pinned in the fixture: box 4, due 2027-01-25 (repeat with 'nl|pm.perform.board#r1')
assert.ok(BEFORE.state.courseReviews[K].box >= 3 && BEFORE.state.courseReviews[K].due > addDays(BEFORE.today, 3));
const T = `nl|${slotTargets(wavesAt(8), K.slice(3))[0].id}`; const qid = T.slice(3);
const missed = { ...a0, courseReviews: scheduleCourseReview(a0.courseReviews, { questionId: qid, lessonId: qid.split('#')[0], subject: 'perf', lang: 'nl' }, BEFORE.today, false) };
assert.equal(missed.courseReviews[T].box, 1);
assert.deepEqual(L(8)(missed).courseReviews[T], missed.courseReviews[T]); assert.deepEqual(L(8)(L(8)(missed)).courseReviews[T], missed.courseReviews[T]);
assert.deepEqual(M(8)(missed, syncable(BEFORE.state)).courseReviews[T], missed.courseReviews[T]);       // the cloud row from before the wave
// the same for applyExtra's "due today" (testgen.js:512)
const early = { ...a0, courseReviews: { ...a0.courseReviews, [T]: { ...a0.courseReviews[T], due: BEFORE.today } } };
assert.deepEqual(M(8)(L(8)(early), syncable(BEFORE.state)).courseReviews[T], early.courseReviews[T]);
// a first sync with an empty remote row also folds (sync.js:231)
assert.ok(mergeStates(BEFORE.state, null, wavesAt(1)).courses.perf.lessons['perf.kpis.tree']);
```

Test 16 (Focus 2), writers and cleaners keep what they cannot show. `full = L(8)(BEFORE.state)` plus these hidden entries: boxes `nl|perf.future.x#r0` (subject perf) and `nl|pm.gone.y#r9` (subject pm); `courses.perf.lessons['perf.future.x'] = { passed: 5 }`; a valid plan for `perf.future.x` in `courses.perf.plans`; ledger key `nl|pm.perform.zz#r0>nl|perf.future.zz#r0` with value `2027-03-01|3`.

```js
const fresh = () => L(1)(defaultState());
const ops = { load: (s) => L(1)(s), fold: (s) => foldAliases(s, wavesAt(1)), mergeSelf: (s) => M(1)(s, syncable(s)),
  asRemote: (s) => M(1)(fresh(), syncable(s)), asLocal: (s) => M(1)(s, syncable(fresh())) };
for (const [name, op] of Object.entries(ops)) {
  const out = op(full); const same = (x, y, what) => assert.equal(JSON.stringify(x), JSON.stringify(y), `${name}: ${what}`);
  for (const key of Object.keys(full.courseReviews)) same(out.courseReviews[key], full.courseReviews[key], key);       // old ids, later waves, unknown lessons
  for (const key of Object.keys(full.courses.perf.folded)) same(out.courses.perf.folded[key], full.courses.perf.folded[key], key);
  for (const id of Object.keys(full.courses.perf.lessons)) same(out.courses.perf.lessons[id], full.courses.perf.lessons[id], id);
  for (const id of Object.keys(full.courses.pm.lessons)) same(out.courses.pm.lessons[id], full.courses.pm.lessons[id], id);
  for (const p of full.courses.perf.plans) assert.ok(out.courses.perf.plans.some((q) => q.id === p.id), `${name}: plan ${p.id}`);
}
```

Test 17, import after the waves:

```js
const cloudDev = L(8)(BEFORE.state); const up = Object.keys(cloudDev.courseReviews).filter((key) => key.includes('|perf.')).slice(0, 6);
let c = cloudDev; for (const key of up) c = { ...c, courseReviews: scheduleCourseReview(c.courseReviews, { questionId: key.slice(3), lessonId: key.slice(3).split('#')[0], subject: 'perf', lang: key.slice(0, 2) }, '2027-03-01', true) };
const imported = parseBackup(JSON.stringify(BEFORE.state), modulesAt(8), wavesAt(8)).state;     // an export from before wave 1
const merged = M(8)(imported, syncable(c));
for (const key of up) assert.deepEqual(merged.courseReviews[key], c.courseReviews[key]);         // the newer cloud boxes win
for (const [P, sig] of Object.entries(c.courses.perf.folded)) assert.equal(sigMax(merged.courses.perf.folded[P], sig), merged.courses.perf.folded[P]);
for (const [o, n] of Object.entries(lessonAlias(wavesAt(8)))) if ((BEFORE.state.courses.pm.lessons[o] || {}).passed) assert.ok(merged.courses.perf.lessons[n].passed);
```

Focus 6, a hostile cloud row and a hostile import, and nothing new leaves the device:

```js
const junkLedger = JSON.parse('{"__proto__":"2027-01-20|3","nl|a.b.c#r0>nl|d.e.f#r0":"<svg onload=alert(1)>","nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2":"2027-01-20|3"}');
const rows = [{ courses: { perf: { folded: junkLedger, title: { rank: '<script>', ts: 1 }, lessons: 'x', plans: { a: 1 } } } },
  { courses: { perf: 'x' } }, { courses: { perf: { folded: 'x', title: 7 } }, courseReviews: JSON.parse('{"nl|pm.perform.tree#r0":"<b>","__proto__":{"box":9}}') }, { courses: null }];   // JSON.parse: a literal '__proto__' would set the prototype, not a key
for (const row of rows) {
  const out = mergeStates(a0, { ...syncable(a0), ...row }, wavesAt(8));
  for (const [P, sig] of Object.entries(out.courses.perf.folded)) { assert.match(P, FOLDED_KEY); assert.match(sig, FOLDED_VALUE); }
  assert.ok(out.courses.perf.title === undefined || Number.isInteger(out.courses.perf.title.rank));
  assert.doesNotThrow(() => parseBackup(JSON.stringify({ ...BEFORE.state, ...row }), modulesAt(8), wavesAt(8)));
}
assert.equal(({}).polluted, undefined);
assert.deepEqual(Object.keys(syncable(a0)).sort(), Object.keys(oldSyncable(oldLoad(memWith(BEFORE.state), modulesAt(0)))).sort());   // the pushed row has no new top-level key
```

`memWith(s)` is `mem()` after `oldSave(b, s)`; `oldLoad`, `oldSave`, `oldSyncable` come from the w0 client (Task 1). If `parseBackup` rejects a row by design (it returns an error instead of a state), that counts as not throwing.

- [ ] **Step 2: Run** `node --test tests/perf-wiring.test.js`. Expected: FAIL. With Task 3 merged, the no-op block and the test-2 and test-3 loops pass before the wiring; the first failure is an assertion that needs the fold, at the latest `mergeStates(BEFORE.state, null, wavesAt(1))`, where `courses.perf.lessons` is empty.
- **Security check:** `clean(remote)` and `load()` shape-check `folded` and `title` before the merge and the fold read them; the import path (`parseBackup`) goes through the same `load`; `syncable` and `LOCAL_ONLY` are unchanged; no Supabase call, no change to `syncer.js`.
- [ ] **Step 3: Implement.** `storage.js` imports `foldAliases`, `foldPlanDraft` from `./idalias.js` and `ALIAS_WAVES` from `../content/courses/aliases.js`. Check there is no import cycle: `node -e "import('./src/core/storage.js')"` exits 0.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`. If an old sync test pinned "local wins" on a full tie of a review entry, it now gets the maximum; change only that assertion and name it in the commit body.
- [ ] **Step 5: Commit** "Perf move: fold after every load, merge and import; the ledger merges per pair".

### Task 8: Readers show only what this version can open (model: sonnet)

**Files:**
- Modify: `src/core/idalias.js`, `src/core/coursereview.js`, `src/core/course.js`, `src/ui/apply.js` (line 13), `src/ui/progress.js` (no change expected; check)
- Test: `tests/perf-readers.test.js`

**Interfaces:**
- Consumes: `canonical` (Task 4); fixtures (Task 5); `load`, `mergeStates` with a table (Task 7).
- Produces, in `idalias.js`:
  - `liveLessons(subject, modules = MODULES) -> Map<lessonId, questionCount>`: the lessons of every module with that subject that is not `coming`;
  - `isLive({ lessonId, questionId = null }, subject, modules = MODULES) -> boolean`: the lesson is in `liveLessons`; and, when `questionId` is given, it ends in `#r<n>` with `n` below the lesson's question count.
- Produces, in `coursereview.js` (each filters with `isLive({ lessonId: lessonOf(id), questionId: id }, subject, modules)`, built once per call, not per box):
  - `dueCourseQuestions(reviews, today, subject, lang, modules = MODULES)`
  - `dueCount(reviews, today, subject, lang, left = Infinity, modules = MODULES)`
  - `dueSession(reviews, today, subject, lang, rng, { max = 10, trackOf = indexTrackOf, left = Infinity, modules = MODULES } = {})`
  - `maintenanceQuestion(reviews, today, subject, lang, lastWeek, modules = MODULES)`
  - `mapNextModule(pick, reviews, today, subject, lang, moduleOf, modules = MODULES)`
- Produces, in `course.js`:
  - `dueNow`, `dueWaiting`, `dueSignal`: `(state, subject, lang, today, modules = MODULES)`
  - `livePlansOf(state, subject, modules = MODULES) -> plan[]` (new export): the plans whose `lessonId` is live for that subject. `plansOf` stays raw and private; `withPlans`, `answerPlan`, `skipPlan`, `addPlan` keep using it.
  - `openPlans(state, subject, today, modules = MODULES)` and `planStats(state, subject, since, modules = MODULES)` read `livePlansOf`.
  - `courseSummary(state, subject, lang, today, modules = MODULES, waves = ALIAS_WAVES)`: `situations` hold `lessonId: canonical(waves, x.lessonId)`; an entry whose canonical lesson is in no module of `modules` is skipped; the five newest that remain.
  - `courseTodayPick(state, subject, lang, today, modules = MODULES, waves = ALIAS_WAVES)` passes `modules` to every reader above.
  - `prepQuestions(state, event, lang, today, max = 5, modules = MODULES)` (it has the argument today, `course.js:557`) returns only questions that are live in `modules`.
- **The default is the live index and is never relaxed.** The filter runs on every call, with or without a `modules` argument. An unknown lesson is not live. The app's screens call these readers with no `modules` argument (`coursehome.js`, `due.js`, `deckhome.js`, `flairui.js`), so the default path is the one learners get.
- `src/ui/apply.js:13` finds the plan in `livePlansOf(app.state, subject)`.

- [ ] **Step 1: Write the failing tests.** `strip(state, modules)`: a deep copy without every `courseReviews` entry, `courses[s].lessons` record and `courses[s].plans` entry that `isLive` rejects for its subject (a box's subject is its stored `subject`).

```js
const readers = (s, k) => { const mods = modulesAt(k), w = wavesAt(k), d = BEFORE.today; const out = {};
  for (const sub of ['pm', 'perf']) for (const lang of ['nl', 'en']) out[`${sub}.${lang}`] = {
    due: dueCourseQuestions(s.courseReviews, d, sub, lang, mods), count: dueCount(s.courseReviews, d, sub, lang, Infinity, mods),
    now: dueNow(s, sub, lang, d, mods), waiting: dueWaiting(s, sub, lang, d, mods), signal: dueSignal(s, sub, lang, d, mods),
    session: dueSession(s.courseReviews, d, sub, lang, mulberry32(7), { modules: mods, trackOf: () => null }),
    keep: maintenanceQuestion(s.courseReviews, d, sub, lang, null, mods),
    light: mapNextModule({ reason: 'due' }, s.courseReviews, d, sub, lang, moduleOf, mods),
    plans: livePlansOf(s, sub, mods), open: openPlans(s, sub, d, mods), stats: planStats(s, sub, '2026-12-01', mods),
    summary: courseSummary(s, sub, lang, d, mods, w), pick: courseTodayPick(s, sub, lang, d, mods, w),
    mastery: mods.filter((m) => m.subject === sub).map((m) => moduleMastery(s, m, lang)),
    medals: newMedals(s, sub, mods), title: titleFor(s, sub, BEFORE.now, mods) };
  out.badges = newBadges(s, BEFORE.now, { modules: mods }); return out; };
for (let k = 0; k <= RELEASES; k++) for (const seed of SEEDS.slice(0, 4)) {                // test 15 (Focus 4)
  const s = load8(withNewWork(variant(seed), seed, 8));                                    // folded with the full table: full of entries a wave-k phone cannot show
  assert.deepEqual(readers(s, k), readers(strip(s, modulesAt(k)), k));
}
// the default path (Focus 4): with NO modules argument the live index filters. eng.flow.takt has 5 questions today.
const box = (lesson) => ({ box: 5, due: '2027-01-01', lesson, subject: 'eng', lastSure: true });
const rv0 = { 'nl|eng.nope.x#r0': box('eng.nope.x'), 'nl|eng.flow.takt#r5': box('eng.flow.takt'), 'nl|eng.flow.takt#r4': box('eng.flow.takt') };
assert.equal(MODULES.find((m) => m.id === 'eng.flow').questions['eng.flow.takt'], 5);
assert.deepEqual(dueCourseQuestions(rv0, '2027-01-10', 'eng', 'nl').map((q) => q.questionId), ['eng.flow.takt#r4']);
assert.equal(dueCount(rv0, '2027-01-10', 'eng', 'nl'), 1);
assert.equal(maintenanceQuestion(rv0, '2027-01-10', 'eng', 'nl', null), 'eng.flow.takt#r4');
const { 'nl|eng.flow.takt#r4': _live, ...ghosts } = rv0; assert.equal(maintenanceQuestion(ghosts, '2027-01-10', 'eng', 'nl', null), null);
const s0 = { ...defaultState(), courseReviews: rv0, courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng,
  plans: [{ id: 'g1', lessonId: 'eng.nope.x', text: 'x', day: '2027-01-01', due: '2027-01-05', asked: 0, outcome: null }],     // passes validPlan today
  sessions: [{ kind: 'situation', lessonId: 'eng.nope.x', ts: 5, date: '2027-01-02' }] } } };
assert.deepEqual(livePlansOf(s0, 'eng'), []); assert.deepEqual(openPlans(s0, 'eng', '2027-01-10'), []);
assert.deepEqual(courseSummary(s0, 'eng', 'nl', '2027-01-10').situations, []);
assert.equal(dueNow(s0, 'eng', 'nl', '2027-01-10'), dueNow({ ...s0, courseReviews: { 'nl|eng.flow.takt#r4': rv0['nl|eng.flow.takt#r4'] } }, 'eng', 'nl', '2027-01-10'));
// the slot bound: perf.kpis.steer has 5 questions, so r4 is live and r5 is hidden
const rv = { 'nl|perf.kpis.steer#r4': { box: 2, due: '2027-01-01', lesson: 'perf.kpis.steer', subject: 'perf' }, 'nl|perf.kpis.steer#r5': { box: 2, due: '2027-01-01', lesson: 'perf.kpis.steer', subject: 'perf' } };
assert.deepEqual(dueCourseQuestions(rv, '2027-01-10', 'perf', 'nl', modulesAt(1)).map((q) => q.questionId), ['perf.kpis.steer#r4']);
// test 22: a moved lesson's questions are due only in perf; a pm plan for a moved lesson is not asked; a situation shows under its new id
const f = load1(BEFORE.state);                                                             // the wave-1 client
assert.equal(dueCourseQuestions(f.courseReviews, '2027-03-01', 'pm', 'nl', modulesAt(1)).some((q) => /pm\.perform\.(kpis|tree|kpicard|strategymap)#/.test(q.questionId)), false);
assert.ok(dueCourseQuestions(f.courseReviews, '2027-03-01', 'perf', 'nl', modulesAt(1)).some((q) => q.questionId.startsWith('perf.kpis.tree#')));
assert.ok(dueCourseQuestions(f.courseReviews, '2027-03-01', 'pm', 'nl', modulesAt(1)).some((q) => q.questionId.startsWith('pm.perform.smart#')));   // still waiting
assert.equal(openPlans(f, 'pm', BEFORE.today, modulesAt(1)).some((p) => p.id === 'p1'), false);
assert.equal(openPlans(f, 'perf', BEFORE.today, modulesAt(1))[0].lessonId, 'perf.kpis.tree');
assert.deepEqual(courseSummary(f, 'pm', 'nl', BEFORE.today, modulesAt(1), wavesAt(1)).situations.map((x) => x.lessonId), ['perf.kpis.kpis', 'perf.kpis.tree'].map((x) => (x === 'perf.kpis.kpis' ? 'perf.kpis.steer' : x)));
// Focus 5: on live content nothing is hidden. Every live lesson has a question count, and the due pile of real fixtures is unchanged
for (const m of MODULES) if (!m.coming) for (const id of m.lessons) assert.ok(Number.isInteger(m.questions[id]) && m.questions[id] > 0, id);
for (const name of ['v18-state-before-micro.json']) { const st = load({ getItem: () => read(name), setItem() {} });
  for (const sub of ['eng', 'pm', 'speak']) assert.equal(dueCourseQuestions(st.courseReviews, '2030-01-01', sub, 'nl').length,
    Object.entries(st.courseReviews).filter(([key, r]) => key.startsWith('nl|') && r.subject === sub && MODULES.some((m) => m.lessons.includes(key.slice(3).split('#')[0]))).length); }
// source checks (gap 9): the screens call the filtered readers
assert.match(src('src/ui/apply.js'), /livePlansOf\(/); assert.doesNotMatch(src('src/core/coursereview.js'), /\.filter\(\(\[key, r\]\) => key\.startsWith\(`\$\{lang\}\|`\) && r && r\.subject === subject && r\.due <= today\)\s*\.map/);
```

The order of the two situations follows the fixture's session order; fix the expected list to it when writing the fixture-facing line. Run against today's code: the three boxes are all due (`dueNow` is 3), the plan is open and the situation is listed, so the default-path lines fail before the filter and for the right reason; the one exception is the first `maintenanceQuestion` line, which already returns `eng.flow.takt#r4` today (the `ghosts` line is the one that bites).

- [ ] **Step 2: Run** `node --test tests/perf-readers.test.js`. Expected: FAIL, `livePlansOf` is not exported.
- [ ] **Step 3: Implement.** When a reader differs on `s` and `strip(s)`, the fix is a filter in that reader. Never change state, a cleaner or a merge to make this test pass.
- [ ] **Step 3b: Repair the existing reader tests.** Old tests hold review boxes that are not `#r<n>` ids of a live lesson, call the changed readers with no module list, and fail once the default filters. A trial build of the filter failed in nine files:
  - made-up lesson ids: `tests/coursereview.test.js` (`eng.flow.a`, `eng.quality.a`, `pm.intake.ask`, `pm.lead.a`), `tests/reviewskip.test.js` (`eng.flow.a`, `eng.flow.b`), `tests/course.test.js` (`eng.flow.a`, `eng.machining.a`, `eng.flow.other`), `tests/apply.test.js` (`eng.flow.a` to `d`, `pm.x.a`);
  - screen tests with box ids that are no lesson slot: `tests/coursehome.test.js` and `tests/deckhome.test.js` (`eng.gridbasics.basics#b<i>`, up to 12 on one lesson), `tests/flairui.test.js` (`:209`, `speak.voice.pace.r1`), `tests/guide.test.js` (`:355`, `q1` with lesson `l`), `tests/practicetest.test.js` (`:396`, `:589`, six boxes on a lesson with four questions).
  `tests/topics.test.js` and `tests/micro.test.js` did not fail (real ids, or their own module list). The list is what a trial run showed and is a lower bound (the trial did not filter `dueSession`, `prepQuestions`, `mapNextModule` or the summary); `npm test` decides. Any other file that fails for the same reason gets the same repair. `#b` ids are bank ids and never reach the review table in the app, so this is test data only. The repair, per file, in this order of preference (the five screen tests take option 3: real `#r<n>` ids, spread over the lessons of the module where one lesson has too few questions):
  1. the file already builds a module list for other calls: pass that list as `modules` to the reader calls too, and add the made-up lessons to it where missing;
  2. otherwise add one `MODS` constant at the top of the file with a module per made-up prefix (`{ id, subject, track, level: 1, title, blurb, lessons, questions }`, question counts high enough for every slot the file uses) and pass it as `modules`;
  3. only where a call cannot take `modules` (it goes through a screen), switch the ids to real lessons of the live index.
  Forbidden: "filter only when `modules` is passed", "an unknown lesson counts as live", or any other change to the default. The default-path assertions above fail if you do. Change no expected value in an old test: only the ids or the added argument. List the changed files in the commit body.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`, with the default-path assertions in and the old files repaired as in Step 3b.
- [ ] **Step 5: Commit** "Perf move: due piles, plans and the summary show only what this version can open".

### Task 9: Event topics through a view (model: sonnet)

**Files:**
- Modify: `src/core/idalias.js`, `src/core/course.js` (`prepPick` at `:573`, its call in `courseTodayPick`), `src/ui/realweek.js` (`:110`, `:140`)
- Test: `tests/perf-topics.test.js`

**Interfaces:**
- Consumes: `courseTodayPick(state, subject, lang, today, modules, waves)` (Task 8); `applyDue` (`course.js:200`).
- Produces: `topicsView(event, waves = ALIAS_WAVES, modules = MODULES) -> string[]`. The stored topics, with each id that is `moduleOf` a source replaced by: the `module` of every wave block that moved one of that module's lessons, in table order, kept only when it is a non-coming module of `modules`; then the id itself when `modules` still holds it. Other ids pass through. No duplicates. With no wave block the stored list is returned. Stored `events[].topics` are never written.
- `prepPick(state, subject, lang, today, modules, waves)` reads `topicsView(ev, waves, modules)` where it read `ev.topics`. `src/ui/realweek.js` reads `topicsView(e)[0]` where it read `e.topics[0]`.

- [ ] **Step 1: Write the failing tests.**

```js
const e1 = BEFORE.state.events.find((e) => e.id === 'e1');
assert.deepEqual(topicsView(e1, wavesAt(0), modulesAt(0)), ['pm.perform']);
assert.deepEqual(topicsView(e1, wavesAt(1), modulesAt(1)), ['perf.kpis', 'pm.perform']);
assert.deepEqual(topicsView(e1, wavesAt(3), modulesAt(3)), ['perf.kpis', 'perf.goals', 'perf.variation', 'pm.perform']);
assert.deepEqual(topicsView(e1, wavesAt(8), modulesAt(8)).at(-1), 'perf.conversation');                 // pm.perform is gone from wave 7
assert.deepEqual(topicsView({ topics: ['pm.plan', 'pm.perform', 'perf.kpis'] }, wavesAt(1), modulesAt(1)), ['pm.plan', 'perf.kpis', 'pm.perform']);
assert.deepEqual(topicsView({}, wavesAt(1), modulesAt(1)), []);
// test 22: an event about pm.perform refreshes the perf module once
const base = load1(BEFORE.state); const noPrep = { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, prepped: [] }, perf: { ...base.courses.perf, prepped: [] } } };
const pick = courseTodayPick({ ...noPrep, courses: { ...noPrep.courses, perf: { ...noPrep.courses.perf, plans: [] } } }, 'perf', 'nl', BEFORE.today, modulesAt(1), wavesAt(1));
assert.equal(pick.reason, 'prep'); assert.equal(pick.eventId, 'e1'); assert.equal(pick.moduleId, 'perf.kpis');
const results = Object.fromEntries(pick.questionIds.map((id) => [id, true]));
const once = applyDue(noPrep, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now);
assert.ok(once.xp > 0); assert.equal(applyDue(once.state, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now).xp, 0);
// an event already refreshed in pm (the fixture) is not paid again in perf: the fold copied e1 to courses.perf.prepped
assert.equal(applyDue(base, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now).xp, 0);
// the remnant still prepares its waiting lessons
assert.equal(courseTodayPick({ ...noPrep, courses: { ...noPrep.courses, pm: { ...noPrep.courses.pm, plans: [], lessons: Object.fromEntries(Object.entries(noPrep.courses.pm.lessons).filter(([id]) => id.startsWith('pm.perform.'))) } } }, 'pm', 'nl', BEFORE.today, modulesAt(1), wavesAt(1)).eventId, 'e1');
assert.deepEqual(noPrep.events, base.events);                                                           // stored topics untouched
assert.match(src('src/ui/realweek.js'), /topicsView\(/); assert.doesNotMatch(src('src/ui/realweek.js'), /e\.topics\[0\]/);
```

If a pick comes out as `resume` or `apply` first, clear what causes it in the test state (as done for plans above); do not change the order in `courseTodayPick`.

- [ ] **Step 2: Run** `node --test tests/perf-topics.test.js`. Expected: FAIL, `topicsView` is not exported.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: event topics are read through a view, never rewritten".

### Task 10: `retiring` in the engine and the validator (model: sonnet)

**Files:**
- Modify: `src/content/courses/index.js`, `src/core/flair.js` (`medalFor` `:29`, `courseStanding` `:105`), `src/core/badges.js` (`fullMoon` `:126`), `src/core/testrules.js` (`openTests` `:88`), `src/core/lookback.js` (`newLookBacks` `:16`), `src/core/course.js` (`roadOrder` `:359`), `src/core/realweek.js` (`pickableModules`, `cleanTopics` `:40-42`), `src/content/courses/validate.js`
- Test: `tests/perf-retiring.test.js`

**Interfaces:**
- Produces, in `index.js`: `isRetiring(meta) -> boolean` (`meta.retiring === true`); `banked(meta) -> boolean` (`hasBank(meta.id) && !isRetiring(meta)`).
- Behaviour, one line per row of design 5.4 that is engine code:
  - `medalFor` returns null for a retiring module (so `newMedals` and `backfillFlair` skip it).
  - `courseStanding` leaves a retiring module out: neither its lessons nor its medal count.
  - `fullMoon`, `openTests`, `newLookBacks` use `banked(m)`.
  - `roadOrder` leaves retiring modules out, so `breadthOrder`, `recommendedModule` and `nextCourseLesson` never name one. `resumeLesson`, `nextLesson(state, meta)` and `prepPick` are unchanged.
  - `pickableModules` and `cleanTopics` leave retiring modules out. `cleanTopics(topics, modules = MODULES)` becomes an export with a `modules` argument (it reads the live list and is private today, `realweek.js:41`); `addEvent` and its other callers keep the default.
- Produces, in `validate.js`: `checkRetiring(meta, banks = BANKS) -> string[]`: an error when `retiring` is set on a module other than `pm.perform`, when a retiring module has `topics`, or when it is listed in `banks`. `runAll` adds it to each module's errors.

- [ ] **Step 1: Write the failing tests** (test 23). `s = load3(BEFORE.state)` with `load3` the wave-3 client; `mods = modulesAt(3)`; `ret = mods.find((m) => m.id === 'pm.perform')`.

```js
assert.equal(isRetiring(ret), true); assert.equal(banked(ret), false); assert.equal(banked(mods.find((m) => m.id === 'pm.plan')), true);
// no medal earned: every waiting lesson passed and perfect, an old perfect check in the data
const allIn = { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, medals: { 'pm.plan': s.courses.pm.medals['pm.plan'] }, lessons: { ...s.courses.pm.lessons, ...Object.fromEntries(ret.lessons.map((id) => [id, { read: 1, passed: 2, perfect: 2 }])) } } } };
assert.equal(medalFor(allIn, ret), null); assert.deepEqual(newMedals(allIn, 'pm', mods).filter((m) => m.moduleId === 'pm.perform'), []);
assert.equal(awardFlair(allIn, BEFORE.now, mods).state.courses.pm.medals['pm.perform'], undefined);
// not counted in the standing: the pm title is what pm.plan alone gives, with or without the retiring module and its stored gold
assert.equal(titleFor(s, 'pm', BEFORE.now, mods), titleFor(s, 'pm', BEFORE.now, mods.filter((m) => m.id !== 'pm.perform')));
// not recommended, still openable and resumable
assert.equal(roadOrder('pm', mods).some((m) => m.id === 'pm.perform'), false);
const fresh = { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, lessons: {} } } };
assert.notEqual(recommendedModule(fresh, 'pm', mods), 'pm.perform'); assert.ok(ret.lessons.includes(nextLesson(fresh, ret)));
const opened = { ...fresh, courses: { ...fresh.courses, pm: { ...fresh.courses.pm, lessons: { [ret.lessons[0]]: { opened: 9 } } } } };
assert.deepEqual(resumeLesson(opened, 'pm', mods), { moduleId: 'pm.perform', lessonId: ret.lessons[0] });
// a flat list, no tests, no look-back
assert.equal(topicRows(s, ret, 'nl'), null); assert.deepEqual(testSpecs(ret), []);
assert.equal(openTests(allIn, 'pm', mods).some((t) => t.moduleId === 'pm.perform'), false); assert.equal(newLookBacks(allIn, mods).some((x) => x.moduleId === 'pm.perform'), false);
// not pickable for a new event
assert.equal(pickableModules('pm', mods).some((m) => m.id === 'pm.perform'), false);
assert.deepEqual(cleanTopics(['pm.perform', 'pm.plan'], mods), ['pm.plan']); assert.deepEqual(cleanTopics(['pm.perform'], modulesAt(0)), ['pm.perform']);
// fullMoon is not blocked by it: gold on pm.plan, none on the retiring module
const moon = { ...allIn, badges: {} };
assert.ok(newBadges(moon, BEFORE.now, { modules: mods }).includes('fullMoon'));
assert.equal(newBadges(moon, BEFORE.now, { modules: modulesAt(0) }).includes('fullMoon'), false);        // before the wave it still needs its gold
// its waiting lessons are still reviewed
assert.ok(dueCourseQuestions(s.courseReviews, '2027-06-01', 'pm', 'nl', mods).some((q) => q.questionId.startsWith('pm.perform.')));
// the validator
assert.deepEqual(checkRetiring(ret, []), []); assert.match(checkRetiring(ret, ['pm.perform']).join(), /bank/);
assert.match(checkRetiring({ ...ret, id: 'pm.plan' }, []).join(), /only pm\.perform/); assert.match(checkRetiring({ ...ret, topics: [] }, []).join(), /topics/);
assert.deepEqual(checkRetiring(mods.find((m) => m.id === 'pm.plan'), ['pm.plan']), []);
// Focus 5: nothing live is retiring
assert.deepEqual(MODULES.filter(isRetiring), []);
```

Which assertions bite: `openTests` and `newLookBacks` are already empty for a module without topics, so those two lines pass before the change and stay as guards; `fullMoon` is the one that tests `banked`. Focus 5, "the standing is unchanged": `titleFor` for `eng`, `pm` and `speak` on the three real fixture states of Task 7 gives the same rank before and after this task (write the ranks down from a run on the base commit and pin them). `moon` must hold no `pm.perform` gold: `allIn` removed it. If `fullMoon` stays false, check that `pm.plan` is in the live `BANKS` (it is today).

- [ ] **Step 2: Run** `node --test tests/perf-retiring.test.js`. Expected: FAIL, `isRetiring` is not exported.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test` and `node src/content/courses/validate.js`. Expected: `# fail 0`; "validate: all content checks passed".
- [ ] **Step 5: Commit** "Perf move: a retiring module earns nothing, is not recommended and keeps its waiting lessons".

### Task 11: `retiring` on the screens (model: sonnet)

**Files:**
- Modify: `src/ui/modulescreen.js`, `src/ui/coursehome.js`, `src/ui/flairui.js`, `src/ui/levelup.js`
- Test: `tests/perf-retiring-ui.test.js`

**Interfaces:**
- Consumes: `isRetiring` (Task 10), `topicsOf` (index).
- Produces:
  - `coursehome.js`: `lessonList(app, meta) -> HTMLElement`, the `.lesson-list` of lesson rows that `moduleRow` builds today (`:199-213`); it starts loading when it is called. `moduleRow` calls it on the first toggle, so the course home loads a module's lessons on toggle as it does today; the module screen calls it when it draws. `moduleEnd(app, meta)` returns null for a retiring module.
  - `modulescreen.js`: `screenParts(meta) -> { path, list, tests, medal, startLine }`: `path` and `startLine` are true with topics; `list` is true without; `tests` is true with topics and not retiring; `medal` is true unless retiring. `renderModule` draws by it: `lessonList` in place of the topic paths, no level tests, no medal seal, and `textIntro` leaves out the start line instead of reading `meta.topics[0]`.
  - `flairui.js`: `metaSeal` returns null for a retiring module; `medalsLine(t, state, subject, modules = MODULES)` counts, for a course subject, only the medals of modules in `modules` that are not retiring.
  - `levelup.js`: `levelUpStep` returns null for a retiring module.

- [ ] **Step 1: Write the failing tests** (fakedom; `installFakeDom()` before importing a screen).

```js
const ret = modulesAt(3).find((m) => m.id === 'pm.perform'), plan = modulesAt(3).find((m) => m.id === 'pm.plan');
assert.deepEqual(screenParts(ret), { path: false, list: true, tests: false, medal: false, startLine: false });
assert.deepEqual(screenParts(plan), { path: true, list: false, tests: true, medal: true, startLine: true });
const s = { ...defaultState(), courses: { ...defaultState().courses, pm: { ...defaultState().courses.pm, lessons: { [ret.lessons[0]]: { passed: 3 } }, medals: { 'pm.perform': { tier: 'gold', ts: 1 }, 'pm.plan': { tier: 'gold', ts: 2 } } } } };
const went = []; const app = { state: s, lang: 'nl', t: translator('nl'), go: (...a) => went.push(a),
  openModule: async () => ({ lessons: ret.lessons.map((id) => ({ id, title: id })) }) };
const list = lessonList(app, ret); await new Promise((r) => setTimeout(r, 0));
const rows = Array.from(list.querySelectorAll('.lesson-row'));
assert.equal(rows.length, ret.lessons.length); assert.ok(rows[0].className.includes('passed'));
rows[1].click(); assert.deepEqual(went[0], ['lesson', { subject: 'pm', moduleId: 'pm.perform', lessonId: ret.lessons[1] }]);
assert.equal(moduleEnd(app, ret), null); assert.equal(metaSeal(app.t, s, ret), null); assert.ok(metaSeal(app.t, s, plan));
assert.equal(medalsLine(app.t, s, 'pm', modulesAt(3)), medalsLine(app.t, { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, medals: { 'pm.plan': { tier: 'gold', ts: 2 } } } } }, 'pm', modulesAt(3)));
assert.equal(medalsLine(app.t, s, 'pm', modulesAt(8)), medalsLine(app.t, { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, medals: { 'pm.plan': { tier: 'gold', ts: 2 } } } } }, 'pm', modulesAt(8)));   // after wave 7 the old gold is not shown
assert.equal(levelUpStep(app, { meta: ret, subject: 'pm', moduleId: 'pm.perform' }), null);
// today's module screen is unchanged: every live module has topics
for (const m of MODULES) if (!m.coming) assert.equal(screenParts(m).path, true, m.id);
```

- [ ] **Step 2: Run** `node --test tests/perf-retiring-ui.test.js`. Expected: FAIL, `screenParts` is not exported.
`levelUpStep` is already null for every module but `eng.gridbasics`, so that line passes before the change and stays as a guard. The flat branch of `renderModule` itself is drawn by no test until wave 1 (gap 9); `screenParts` is its seam.

- [ ] **Step 3: Implement.** Do not restyle the list: reuse the existing rows and classes.
- **Security check:** lesson titles come from content files, never from state; the list is built with `h()` children, no `html:` attribute.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: the module screen shows a retiring module as a plain list, with no medal and no tests".

### Task 12: Old client against new client (model: opus)

Tests only. A failure that shows a bug in Tasks 2 to 10 is fixed in that code, with the fix named in the commit body; a failure of the test's own model is fixed in the test.

**Files:**
- Test: `tests/perf-oldclient.test.js`

**Interfaces:**
- Consumes: the w0 client (Task 1); `load`, `save`, `mergeStates`, `syncable` with a table (Task 7); `afterSync` (`flair.js:198`); `scheduleCourseReview`; `answerPlan`, `addPlan`; `pickReview`, `sigOf`, `sigMax`; `dueCount`, `livePlansOf` (Task 8); fixtures (Task 5).
- Model of a device: `{ kind: 'w0' | k, state }`. One sync is `merged = merge(local, cloud); cloud = syncable(merged); local = after(merged)`, with the client's own functions: w0 uses the frozen `mergeStates` and `syncable` and `load(b, modulesAt(0))`, and runs nothing after a merge (`after` is the identity for it); a wave-k client uses `mergeStates(l, r, wavesAt(k))`, `afterSync(s, BEFORE.now, modulesAt(k))` and `load(b, modulesAt(k), wavesAt(k))`.

- [ ] **Step 1: Write the tests.**

Test 11, the loop. Three devices start from `BEFORE.state`, each loaded by its own client: W (w0), K (wave k, for k in 1, 3, 5) and C (k = 8). The cloud starts as `syncable(BEFORE.state)`. For each of the six orders of the three, for each k, for `SEEDS.slice(0, 4)`: in that order each device does one seeded action and then syncs; W reloads through its own `save` and `load` before the sync on odd seeds only (so both the dropped and the stale `courses.perf` occur). Then a final round: W, K, C, W, K, C. Actions: W passes an old lesson not yet passed, or answers an old box right or wrong (`scheduleCourseReview`), or answers plan `p1`; K and C pass a live perf lesson, or answer a live new-id box right or wrong, or add a plan for a live perf lesson. Every write to a review key is logged: `log[key].push(entry)`. A run has three actions and then six closing syncs; the three actions happen on `addDays(BEFORE.today, 0)`, `1` and `2`, so two writes to one box never share a day.

```js
// after every sync
assert.ok(cloud.courses.perf && typeof cloud.courses.perf.lessons === 'object');                     // the cloud never loses courses.perf
if (dev.kind !== 'w0') { assert.deepEqual(cloud.courses.perf.folded, dev.state.courses.perf.folded);  // the cloud ledger is what this client holds
  for (const [P, sig] of Object.entries(heldBefore)) assert.equal(sigMax(dev.state.courses.perf.folded[P], sig), dev.state.courses.perf.folded[P]); }   // and never below what it held
// at the end
for (const o of passedAnywhere) assert.ok(C.state.courses.perf.lessons[canonical(wavesAt(8), o)].passed, o);          // nothing passed is lost
for (const n of perfPassedAnywhere) assert.ok(C.state.courses.perf.lessons[n].passed && cloud.courses.perf.lessons[n].passed, n);
for (const [T, writes] of Object.entries(log)) if (T.includes('|perf.')) {                            // gap 1: the join oracle, on due and box
  const top = (list) => list.reduce(pickReview); const got = sigOf(C.state.courseReviews[T]);
  const copied = pairsInto(T).flatMap((K) => (log[K] || []).concat(BEFORE.state.courseReviews[K] || []));   // every version of the old slots that carry into T
  const seeds = seedsInto(T).map((due) => ({ box: 1, due, lastSure: false }));                        // a seeded target also holds its seed entry (strategymap r0: 2027-01-15, r4: 2027-05-15)
  const allowed = [...writes, ...copied, ...seeds];
  assert.equal(sigMax(got, sigOf(top(writes))), got);                                                 // at least every value written to it
  assert.equal(sigMax(got, sigOf(top(allowed))), sigOf(top(allowed)));                                // at most that plus the copied old versions and the seed
}
// K and C agree on everything K can show (due and box only; lastSure ties and event records may differ, as design 4.6 says)
// pairsInto(T): the old keys whose slotTargets(wavesAt(8), …) hold T's id with carry; seedsInto(T): the seed days of the targets that hold it with seed
const shared = Object.keys(C.state.courseReviews).filter((key) => /\|pm\./.test(key) || Object.values(lessonAlias(wavesAt(k))).includes(key.slice(3).split('#')[0]));
for (const key of shared) assert.equal(sigOf(K.state.courseReviews[key]), sigOf(C.state.courseReviews[key]), key);
for (const n of Object.values(lessonAlias(wavesAt(k)))) assert.deepEqual(K.state.courses.perf.lessons[n], C.state.courses.perf.lessons[n]);
assert.deepEqual(K.state.courses.pm.lessons, C.state.courses.pm.lessons);
```

Scripted cases:

```js
// test 11: titles.perf comes back from the copy with its first ts; no second title moment
// newDevice(kind, state = BEFORE.state) = { kind, state } with the state loaded by that client; sync(dev) = one sync as in the device model, on the shared cloud;
// withPerfTitle(dev, t) sets titles.perf and courses.perf.title to t on the device.
// rank 4 is the top: afterSync awards only a rank above the stored one, so the rules cannot replace it and only the ts is in question
let c = withPerfTitle(newDevice(8), { rank: 4, ts: 111 }); sync(c); const w = newDevice('w0'); sync(w);
assert.equal(cloud.titles.perf, undefined);                                   // the w0 phone stripped it
const d = newDevice(8, defaultState()); sync(d);
assert.deepEqual(d.state.titles.perf, { rank: 4, ts: 111 }); assert.deepEqual(newTitles(d.state, BEFORE.now, modulesAt(8)).filter((x) => x.subject === 'perf'), []);
// test 11, accepted differences, asserted as such
//  - a lastSure tie: the w0 phone keeps its local record, a new client takes lastSure true
//  - plan P1 made by the w0 phone for pm.perform.tree and P2 by a new phone for perf.kpis.tree: livePlansOf(…, 'perf') holds only the newer open one
// test 13: after wave 2 the w0 phone passes pm.perform.targets and answers nl|pm.perform.targets#r2; the next sync of C has
//   courses.perf.lessons['perf.goals.targets'].passed, and nl|perf.goals.targets#r2 carries the new signature in the ledger
// test 12 (Focus 3): the stale ledger
//   1. C syncs (cloud ledger L1). W syncs and is not reloaded (it now holds courses.perf with L1).
//   2. W answers K_old (a new signature s2) and syncs. C syncs: it folds s2; the cloud ledger for the pair is s2.
//   3. W syncs again: the cloud ledger for the pair is back at its old value (stale). Assert that, as the known limit.
//   4. A fresh device D (k = 8, defaultState) syncs: D.folded[P] === s2; foldAliases(D.state, wavesAt(8)) deep-equals D.state (no second refold);
//      every lesson passed anywhere is passed on D.
//   5. W syncs again (stale again), then D syncs again: sigOf(D.courseReviews[T]) is unchanged by that sync and D.folded[P] is still s2.
//   6. After D's sync the cloud ledger for the pair is s2 again ("the next sync of any new client restores the larger ledger").
// test 14: rollback. A = wave-3 client on BEFORE, does perf work in perf.variation (a miss on a signals box, a plan), syncs.
//   The withdrawn-3 release is the wave-2 client: load(b, modulesAt(2), wavesAt(2)) of A's stored state.
//   On it: dueCount(…, 'perf', 'nl', Infinity, modulesAt(2)) counts no perf.variation box; livePlansOf(…, 'perf', modulesAt(2)) holds no perf.variation plan;
//   the old signals boxes are due again in pm; every perf.variation entry and ledger key is still in the state, byte for byte.
//   It answers an old signals box (a new signature). Then the wave-3 client again: that answer is folded once, the earlier perf.variation work is there, nothing passed is lost.
```

- [ ] **Step 2: Run** `node --test tests/perf-oldclient.test.js`. Expected: PASS if Tasks 1 to 10 are right. To prove the tests bite, break the code three times, see the named test fail, and restore: (a) make `cleanFolded` drop keys whose source is not in `ALIAS_WAVES` (test 12 step 4 or the loop's ledger line fails); (b) remove the fold from the end of `mergeStates` (test 12 step 2 fails: after C's sync the cloud ledger for the pair is not `s2`; step 4 fails too); (c) remove the title copy in the fold (the title case fails). Write the three results in the commit body. "The fold ignores the ledger" cannot be caught here: in a synced case the cloud's own copy of the new box restores it. It is caught by Task 7, test 5 (`perf-wiring.test.js`, the miss through load and merge) and by Task 6, test 6; name both in the commit body. A fourth break, "`mergeCourses` takes the remote ledger whole instead of `mergeFolded`", is also invisible in this file (the fold after the merge writes the signature straight back): run `node --test tests/perf-wiring.test.js` with it and see test 5's merge line `M(8)(missed, syncable(BEFORE.state))` fail, then restore.
- **Security check:** after every sync in the loop, `Object.keys(cloud)` has no key that `oldSyncable` of the same state would not have (nothing new leaves the device).
- [ ] **Step 3: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 4: Commit** "Perf move: a phone from before release 0, a phone one wave behind and a current phone, in every sync order".

### Task 13: Pins, content checks and the film id check (model: sonnet)

**Files:**
- Create: `tests/fixtures/perf-pins.js`
- Modify: `tests/fixtures/v13-pm.perform-recall-keys.json` (6 lessons to 16), `tests/progresskeep.test.js`
- Test: `tests/perf-content.test.js`

**Interfaces:**
- Consumes: `ALIAS_WAVES`, `canonical`, `slotTargets`, `lessonAlias` (Task 4); `perf-alias-plan.json`; `slotProblems(id, lang, want, recall, retypedSlots)` (`tests/progresskeep.test.js:24`); `filmDataOf` (`src/ui/film.js:205`).
- Produces, in `tests/fixtures/perf-pins.js` (not in a `.test.js`: importing one from another test file runs all its tests twice): `slotProblems`, moved there with its text unchanged and imported back by `progresskeep.test.js` (its default argument `retyped`, the fixture read at the top of that file, and its `kindOf` import move with it), and `aliasPinProblems(pins, waves, recallOf, retypedSlots) -> string[]`, where `recallOf(lang, lessonId)` gives the recall list of a lesson under its current id. For each pinned lesson and slot `n`: take `slotTargets(waves, '<id>#r<n>')` (for a lesson no block moves: the slot itself); a seed target is free; a carry target at index `j` must satisfy `slotProblems` for that pin against `recall[j]`, with the retype list still keyed by the old slot (`<oldId>#r<n>`).

- [ ] **Step 1: Write the failing tests.**

```js
// all 16 are pinned, and the six existing pins are unchanged
assert.deepEqual(new Set(Object.keys(pins)), new Set(plan.rows.map((r) => r.old)));
assert.equal(sha256(JSON.stringify(pick(pins, SIX))), SIX_SHA);     // `SIX` = the six lesson ids pinned today, `pick(o, keys)` = an object with those keys in that order, `sha256(text)` = `createHash('sha256').update(text).digest('hex')` from `node:crypto`. SIX_SHA: computed from the file BEFORE you edit it, pinned as a constant (a `git show HEAD:` compare would test the file against itself after the commit)
// test 21 on a made-up table: a pin is found through the alias, at the carried index
const mc = (i) => ({ q: 'q', options: ['a', 'b', 'c', 'd'], answer: 'abcd'[i], why: 'w' }); const num = (n) => ({ q: 'q', number: n, tolerance: 1, why: 'w' });
const P = { 'pm.x.a': { questions: 3, en: { recall: [{ kind: 'mc', answerIndex: 2 }, { kind: 'num', number: 24 }, { kind: 'mc', answerIndex: 0 }] }, nl: { recall: [{ kind: 'mc', answerIndex: 2 }, { kind: 'num', number: 24 }, { kind: 'mc', answerIndex: 0 }] } } };
const Wt = [{ wave: 1, module: 'perf.y', seedDue: '2027-01-15', lessons: { 'pm.x.a': 'perf.y.a' }, slots: { 'pm.x.a': { r0: 'r2', r2: 'r0', r1: { seed: 'r1' } } } }];
const moved = (recall) => (lang, id) => (id === 'perf.y.a' ? recall : null);
assert.deepEqual(aliasPinProblems(P, Wt, moved([mc(0), mc(3), mc(2)]), {}), []);                        // r0 and r2 swapped, r1 seeded so free
assert.match(aliasPinProblems(P, Wt, moved([mc(1), mc(3), mc(2)]), {}).join(), /answer position changed/);
assert.match(aliasPinProblems(P, [{ ...Wt[0], slots: {} }], moved([mc(2), mc(1), mc(0)]), {}).join(), /was numeric/);       // a retype needs a listing or a seed (rule 8)
assert.deepEqual(aliasPinProblems(P, [{ ...Wt[0], slots: {} }], moved([mc(2), mc(1), mc(0)]), { 'pm.x.a#r1': 'the same concept, asked as a choice' }), []);
assert.match(aliasPinProblems(P, Wt, () => null, {}).join(), /perf\.y\.a.*missing/);
// test 20: a lesson that still has to move has no micro parts, and no unclear tap sits under an old id
const pm = MODULES.find((m) => m.id === 'pm.perform'); const waiting = plan.rows.map((r) => r.old).filter((o) => !(o in lessonAlias()));
for (const o of waiting) assert.equal(((pm || {}).parts || {})[o], undefined, o);
assert.deepEqual(Object.keys(BEFORE.state.unclear || {}).filter((key) => key.includes('pm.perform.')), []);
// test 22: every lesson id in every film's data is in the index
const all = new Set(MODULES.flatMap((m) => m.lessons));
for (const f of fs.readdirSync(FILMS).filter((x) => x.endsWith('.html'))) { const d = filmDataOf(fs.readFileSync(new URL(f, FILMS), 'utf8'));
  for (const id of (d && d.lessons) || []) assert.ok(all.has(id), `${f}: ${id}`); }
// the lint hint (design test 15, last line): no new hand-rolled id prefix outside the index. A ratchet per file, never a ban.
const HAND = /split\('\.'\)\[0\]|split\('\.'\)\.slice\(0, 2\)|startsWith\(`\$\{[a-z.]+\}\.`\)/g;
for (const [file, max] of Object.entries(BASELINE)) assert.ok((src(file).match(HAND) || []).length <= max, `${file}: derive a module or subject with moduleOf / subjectOf from the index`);
```

`FILMS` is `src/content/courses/films/`. `BASELINE` is `{ file: count }` for every file under `src/core` and `src/ui` with a match today, counted when you write the test, and 0 for `src/core/idalias.js`. Tasks 8 to 11 run beside this one: the integrator recounts when merging and may only lower a number.

- [ ] **Step 2: Run** `node --test tests/perf-content.test.js`. Expected: FAIL, 6 pinned lessons, 16 wanted.
- [ ] **Step 3: Implement.**
  - Pins: for the ten unpinned lessons, write the pin from `src/content/courses/pm/perform.{en,nl}.js` in the format of the six: `questions` (the index count), and per language `pre` (the number of prequestions) and `recall` (per slot `{ kind: 'mc', answerIndex }` or `{ kind: 'num', number, tolerance }`). All 64 slots are mc or num today.
  - `progresskeep.test.js`: `assertKept(pins)` resolves each pinned id through `canonical(ALIAS_WAVES, id)` to find its module and lesson, and checks its slots with `aliasPinProblems`. In the v13 test (`:70-82`), the two asserts "is from another module" and "has no topics yet" apply only to ids that are not alias sources. With the empty table every existing assertion behaves as before.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** "Perf move: all sixteen old lessons pinned, pins found through the alias, film lesson ids checked".

### Task 14: The subject on the screens, hidden until its first module; the version line (model: sonnet)

**Files:**
- Create: `src/content/courses/openers.perf.js` (`export default {};`), `src/core/version.js`
- Modify: `src/content/courses/index.js` (`SUBJECTS`, `TRACKS`, `loadModule` `:607`), `src/core/today.js` (`:57-83`), `src/core/tour.js`, `src/ui/subjectbar.js`, `src/ui/welcome.js` (`:21`), `src/ui/realweek.js` (`:101`), `src/ui/flairui.js` (`:371`), `src/ui/settings.js`, `src/content/courses/validate.js` (`:137`), `src/i18n.js`, `sw.js` (`SHELL`, two entries)
- Test: `tests/perf-subject.test.js`

**Interfaces:**
- Produces:
  - `index.js`: `SUBJECTS = ['eng', 'pm', 'speak', 'perf']`; `TRACKS.perf = ['direction', 'data', 'people']`; `shownSubjects(modules = MODULES) -> string[]`: the subjects, in `SUBJECTS` order, that have a course module in `modules`. It is about course modules only; `loadModule` takes the folder from `metaOf(moduleId).subject`, falling back to its `subject` argument.
  - **Speaking is always shown.** It has its own home, drills and start card, with or without a course module. So "shown" below means: `speak`, or a subject in `shownSubjects(modules)`.
  - `today.js`: `SUBJECTS = ['speak', 'eng', 'pm', 'perf']`; `homeSubject(ui, modules = MODULES)` returns `'start'` for a subject that is not shown; `startCards(state, today, content, lang, now = Date.now(), modules = MODULES)` gives the Speaking card always and one card per shown course subject, in `today.js` order, and passes `modules` on to `courseTodayPick` (the table stays the default).
  - `subjectbar.js`: `SUBJECT_TABS` gains `['perf', 'gauge']`; `shownTabs(modules = MODULES)`: the `speak` tab always, the others when shown; the bar, the welcome list and the tour draw `shownTabs()`. `tourModel` adds the perf course only when shown.
  - `src/core/version.js` (no imports): `versionName(keys) -> string`: of the strings in `keys` that match `/^vantage-point-v\d{1,6}$/`, the one with the lowest number (while a new shell is still installing, the lowest is the one serving this page); `''` when there is none or `keys` is not an array.
  - `src/ui/settings.js`: the last element of the settings screen, above the nav bar, is `h('p', { class: 'muted small version-line' })`. It is filled with `textContent = versionName(await caches.keys())` when `globalThis.caches` exists, and stays empty and hidden otherwise. This is Merijn's check for the wave-1 gate: the line reads the `CACHE` name of `sw.js`.
  - `ui/realweek.js`: a subject with no pickable module gets no option group.
  - The guide's due light (`flairui.js:371`) and the pushback rule (`validate.js:137`) treat `perf` as `pm`.
  - New keys, in both languages: `subject_perf` ("Performance" / "Prestaties"), `welcomeSubject_perf` ("Goals, indicators and the conversations that steer performance." / "Doelen, indicatoren en de gesprekken waarmee je op prestaties stuurt."), `track_direction` ("Direction" / "Richting"), `track_data` ("Data" / "Data"), `track_people` ("People" / "Mensen").
- Not in this task (wave data, design 5.5 item 2): `maps/perf.js`, `FIELDS` entries, intro texts, opener texts.

- [ ] **Step 1: Write the failing tests.**

```js
assert.deepEqual(shownSubjects(), ['eng', 'pm', 'speak']); assert.deepEqual(shownSubjects(modulesAt(1)), ['pm', 'perf']);   // course modules only
assert.equal(homeSubject({ subject: 'perf' }), 'start'); assert.equal(homeSubject({ subject: 'perf' }, modulesAt(1)), 'perf');
assert.deepEqual(startCards(defaultState(), TODAY, nl, 'nl', NOW).map((c) => c.subject), ['speak', 'eng', 'pm']);
const four = startCards(load1(BEFORE.state), BEFORE.today, nl, 'nl', BEFORE.now, modulesAt(1));
assert.deepEqual(four.map((c) => c.subject), ['speak', 'pm', 'perf']);                         // Speaking always, then the shown course subjects
assert.equal(homeSubject({ subject: 'speak' }, modulesAt(1)), 'speak');
assert.deepEqual(shownTabs().map(([id]) => id), ['speak', 'eng', 'pm']); assert.deepEqual(shownTabs(modulesAt(1)).map(([id]) => id), ['speak', 'pm', 'perf']);
const bar = subjectBar({ t: translator('nl'), subject: 'pm', setSubject() {} }); assert.equal(Array.from(bar.querySelectorAll('.subject-tab')).length, 3);
for (const lang of ['en', 'nl']) for (const key of ['subject_perf', 'welcomeSubject_perf', 'track_direction', 'track_data', 'track_people']) assert.equal(typeof STRINGS[lang][key], 'string');
assert.ok((await loadModule('pm', 'eng.flow', 'nl')).lessons.length > 0);          // the folder comes from the module, not the caller
assert.deepEqual((await import('../src/content/courses/openers.perf.js')).default, {});
// the version line: only the CACHE name, whatever else the cache list holds
const CACHE = /const CACHE = '([^']+)'/.exec(src('sw.js'))[1];
assert.equal(versionName([CACHE, 'spraakwater-meta', 'vantage-films']), CACHE);
assert.equal(versionName(['vantage-point-v748', 'vantage-point-v747']), 'vantage-point-v747');
for (const keys of [[], null, 'vantage-point-v747', ['<img src=x onerror=alert(1)>', 'vantage-point-v1<script>', 'user@example.com', 'vantage-point-v1234567']]) assert.equal(versionName(keys), '');
const st = src('src/ui/settings.js');
assert.match(st, /version-line/); assert.match(st, /textContent = versionName\(/); assert.doesNotMatch(st, /html:[^\n]*version/i);
```

`modulesAt(1)` holds no eng or speak module: eng drops out of those lists, Speaking stays because it is always shown. Ran against today's code: `startCards(defaultState(), …)` gives `speak`, `eng`, `pm` in that order, and `subjectBar` draws three tabs. Also assert, by calling the checker that holds `validate.js:137` on a made-up lesson, that a `perf` lesson without `pushback` gets the same error as a `pm` one.

- [ ] **Step 2: Run** `node --test tests/perf-subject.test.js`. Expected: FAIL, `shownSubjects` is not exported.
- [ ] **Step 3: Implement.** Add `'src/content/courses/openers.perf.js'` and `'src/core/version.js'` to `SHELL`. Nothing may show a fourth subject while `MODULES` holds no perf module.
- **Security check:** the version line shows the cache name and nothing else (no user id, email, sync state or path), set through `textContent`; `versionName` returns only a string that matches the anchored pattern, so nothing else in the cache list can reach the page; `sw.js` gains two `SHELL` entries and no new cache or fetch rule.
- [ ] **Step 4: Run** `npm test` and `node src/content/courses/validate.js`. Expected: `# fail 0`; all content checks passed (it now reports "openers perf (0 topics)").
- [ ] **Step 5: Commit** "Perf move: the fourth subject is wired in and stays hidden until its first module; settings shows the version".

### Task 15: Review, checks and the push (integrator; review model: opus)

- [ ] **Step 1:** Opus review of the whole branch diff against the design and the six Review Focus items. It checks by name: no filter in a writer, cleaner, merge or the fold; the ledger is cleaned by shape only; no stored key beyond `courses.perf.folded` and `courses.perf.title`; `ALIAS_WAVES` is `[]`; no perf module in `MODULES`; `tests/fixtures/perf-w0-client/` is unchanged since Task 1. It runs the Security section as a checklist over the whole diff: `git diff <base> -- src | grep -n "innerHTML\|html:"` shows no new line fed from state; no new top-level key in `syncable`; no change to `syncer.js`, to the Supabase folder or to RLS; `sw.js` differs only in `CACHE` and `SHELL`; no secret anywhere in the diff.
- [ ] **Step 2:** Confirm every design test has a home (table below) and runs: `npm test` (`# fail 0`), `node src/content/courses/validate.js`, `node e2e/smoke.mjs` (the learner sees no change).
- [ ] **Step 3:** Write the soak rule and the rollback floor (Global Constraints, the exact words) into `docs/superpowers/plans/2026-11-11-v16-notes.md`, with the push date of release 0 and the earliest date for wave 1 (push date + 14 days).
- [ ] **Step 4:** Merge the deploy branch into `perf-release0` once more and re-run the checks, then merge `perf-release0` into `claude/improvisation-practice-game-voon91`. Check `SHELL` holds `src/core/joins.js`, `src/core/idalias.js`, `src/core/version.js`, `src/content/courses/aliases.js`, `src/content/courses/openers.perf.js`. Bump `CACHE` once. Commit, `bash scripts/shellcheck.sh`, push.
- [ ] **Step 5:** Update the live plan and the model ledger. Ask Merijn, as one multiple-choice question per device, to open the app online on that device, close it and open it again, go to Settings and read the version line at the bottom: it must show the new `CACHE` name (Task 14 adds the line). The 14 days count from the push; the device check is recorded per device in the integrator notes.

## Where each design test lives

| Design test | Task | Design test | Task |
|---|---|---|---|
| 1, 4, 6, 7, 8, 9, 10 | 6 | 15, 22 (due, plan, summary) | 8 |
| 2, 3, 5, 16, 17 | 7 | 22 (event) | 9 |
| 11, 12, 13, 14 | 12 | 22 (films), 20, 21, rule 8 | 13 |
| 18, 19 | 4 (real), 5 (synthetic) | 23 | 10, 11 |

## Order and agents

All merges below are local merges into the integration branch `perf-release0`; the only push is in Task 15. Task 1 first, alone. Then 2, then 4 (both add a `SHELL` entry, so not together). Then 3 and 5 together. Then 6, then 7. Then 8, 9, 10, 11 in that order (they share `course.js`), with 13 beside them. Then 12 and 14 together; merge 14 first (12 may fix code of Tasks 2 to 10 while 14 edits `index.js`, `validate.js` and `flairui.js`). Then 15. Builder models: sonnet for 1, 2, 3, 4, 5, 8, 9, 10, 11, 13, 14; opus for 6, 7, 12. No task is small and fixed enough for haiku.

**A review per task, before its merge.** There is no safety copy (M3 b), so the review is part of the safety case (design 8.2, item 1). The reviewer gets the task text, the header of this plan and the diff, and checks the task's Security check line where it has one.

| Task | Builder | Reviewer | Why this reviewer |
|---|---|---|---|
| 1 Freeze w0 | sonnet | opus | every old-client test rests on it |
| 2 Joins | sonnet | opus | sync merge rules |
| 3 State keys | sonnet | opus | storage, untrusted input |
| 4 Table | sonnet | sonnet | pure data and rules |
| 5 Fixtures | sonnet | sonnet | test data |
| 6 Fold | opus | opus | data loss |
| 7 Wiring | opus | opus | storage and sync |
| 8 Readers | sonnet | opus | shared code, ghost reviews |
| 9 Topics view | sonnet | sonnet | one reader |
| 10 Retiring, engine | sonnet | sonnet | feature |
| 11 Retiring, screens | sonnet | sonnet | feature |
| 12 Old client | opus | opus | sync, data loss |
| 13 Pins and content | sonnet | sonnet | tests and fixtures |
| 14 Subject, version line | sonnet | sonnet | feature |
| 15 Whole branch | integrator | opus | final review |

A third send-back of the same item goes one tier up (CLAUDE.md).

---

## Waves 1 to 7 (one section each; each gets its own plan from the content work)

Every wave uses the same release-0 machinery and adds no code that touches state: the fold and ledger (Tasks 6, 7), the readers (Task 8), the topics view (Task 9), `retiring` (Tasks 10, 11) and the table rules (Task 4). Every wave's release holds the eight items of design 5.5 and re-runs the release-0 tests with its real block: `tableProblems(ALIAS_WAVES, { shipped, plan })`, test 19 after `alias-shipped.json` gains the block in the same commit, `aliasPinProblems` on the real pins, and tests 1 to 17 with `(ALIAS_WAVES, MODULES)` on `perf-before.json`. Each wave gets an opus review. A rollback is a forward release without the block, with the block marked `withdrawn`.

**Gate for every wave after the first:** the design sets no soak between waves. This plan's rule: the previous wave is live, Merijn has opened it on his phone and confirmed the moved lessons show in Prestaties with their progress, and the three checks are green.

### Wave 1: `perf.kpis` (kpis, tree, kpicard, strategymap)

- **Ships:** the first block; the `perf.kpis` module with its 16 lessons, bank, map place, field, intro text and openers; `maps/perf.js`; the tab becomes visible. `pm.perform` becomes `retiring`: no topics, out of `BANKS`, its four openers removed, the waiting lessons' bank items moved to `docs/superpowers/content/drafts/pm.perform-bank-waiting/`. Film data of `pm.field.people` rewritten for the four lessons (`pm.perform.tree#0`).
- **Slots:** `kpis` r4 is appended (no box for those who passed); `tree` r0 and r1 and `strategymap` r0 are carried only if the review judges them the same concept, else seeded; `kpis#r3` may be retyped (D9) with a line in `micro-retyped-slots.json`. `kpicard` moves from level 3 to 2.
- **Gate:** at least 14 days after the release-0 push, and Merijn has opened release 0 on each of his devices and read its `CACHE` name on the version line in Settings (Task 14). Screen checks that release 0 could only do on core functions (gap 9): the perf due pile, the apply card, the progress page and the real-week refresh on the real build; four tabs fit at 390 px; the flat `pm.perform` screen on a phone.
- **Side effects to tell Merijn:** `pm.perform` practice tests go; the pm title can rise once; `fullMoon` can unlock; a keep-sharp question can come in both subjects that day.
- **Machinery:** everything; this is the first real use of the seed path and of `retiring`.

### Wave 2: `perf.goals` (smart, targets, hoshin, deming)

- **Ships:** block 2, the module with its OGSM, OKR and 4DX topics (D6 b), bank items back from the waiting folder under new ids.
- **Slots:** all carried; `targets#r2` may be retyped (D9). Levels are fixed in this wave's brief (provisional in design 3.2).
- **Machinery:** fold, readers, table rules. `pm.perform` shrinks to eight waiting lessons.

### Wave 3: `perf.variation` (signals)

- **Ships:** block 3 and the module. `signals` moves from level 4 to 3; its text is rewritten for that level and the pins stay valid.
- **Machinery:** fold, readers. `perf.data` holds no old lesson: it ships as content without a block, at any point after wave 1.

### Wave 4: `perf.dashboards` (board)

- **Ships:** block 4 and the module. `board` moves from level 1 to 2. The picture ref `pm.perform.board#1` in the `pm.field.people` film data is rewritten.
- **Machinery:** fold, readers, the film id check (Task 13).

### Wave 5: `perf.rhythm` (rhythm, monthly)

- **Ships:** block 5 and the module; `rhythm` becomes `perf.rhythm.cadence`; `monthly` moves from level 3 to 2. `rhythm#r3` may be retyped (D9).
- **Machinery:** fold, readers.

### Wave 6: `perf.behaviour` (gaming, campbell)

- **Ships:** block 6 and the module. `gaming#r3` may be retyped (D9).
- **Machinery:** fold, readers. After this wave `pm.perform` holds two waiting lessons.

### Wave 7: `perf.conversation` (dialogue, coach)

- **Ships:** block 7 and the module; `dialogue` moves from level 1 to 2; `dialogue#r3` may be retyped (D9). `pm.perform` leaves `MODULES`, `FIELDS`, the pm map, `introtext.js` and the `SHELL`; `tests/fields.test.js:22`, `tests/breadth.test.js:25` and the two `e2e/smoke.mjs` steps that open `pm.perform` are updated; the waiting folder is empty and removed.
- **Gate, extra:** an event that lists `pm.perform` still refreshes (through `topicsView`, now without the remnant); the old gold is no longer in the Projects medal line (Task 11's `medalsLine`).
- **Machinery:** fold, readers, topics view. The table, the fixtures and the fold stay in the app for good: an old phone can write old ids at any time.
