# Review of the perf foundation, tasks F1 to F3 (23 Dec)

Range `a0a670b95..e16f36b43` on `perf-r1`, measured against `docs/superpowers/plans/2026-12-23-perf-wiring.md`. All experiments ran in a scratch copy; nothing in the worktree was changed.

## Verdict

**Go on after small fixes.** Nothing here can lose or change progress. Five findings, all closed by the one diff at the end (tested: `npm test` 2485 pass, 0 fail, 2 skipped; the validator is green; the diff applies cleanly on `e16f36b43`).

Checks on the commit as delivered: `npm test` 2482 pass, 0 fail, 2 skipped; `validate.js` green.

## Findings

### 1. Important. The release guard is green for three of the states it should stop (F1)

Run with `releaseProblems` on made-up release states:

| State | Result today |
|---|---|
| Present state; each state after waves 0 to 7; waves 1, 2, 4, 5 with 3 withdrawn; a wave with a fix block | green, right |
| Module live, block missing | red, right |
| Old lesson out of `pm.perform`, new one not live | red, right |
| Bank without a module, or for a coming or retiring module | red, right |
| `pm.perform` gone after six waves, or still there after seven | red, right |
| **Block of `perf.kpis` numbered 3 instead of 1, or two blocks both numbered 1** | **green** |
| **Live perf module without a bank** (`perf.kpis` or `perf.data`) | **green**; the validator also accepts a module without a bank |
| **Wave 2 or wave 7 shipped first; the table in the order 2, 1** | **green** |

The guard does what the plan's F1 text lists; that text misses these three. `tableProblems` does not catch them either. F10 would catch a wrong number later, but not the order or the bank.

"All seven" from the wave numbers in the alias plan is safe: with a wave 7 row dropped from the plan the function alone is green for "six shipped, `pm.perform` gone", but the test fixes 16 rows and `tests/perf-table.test.js` fixes the rows per module. A wrong number can only make this rule red, never green.

Fix: rule 6 also asks a bank for every live perf module; new rule 7 checks the number against the plan and the order against `alias-shipped.json`, where a withdrawn wave still counts. One test runs the guard over every release state of the plan, so W1 does not discover that the guard is too strict.

### 2. Important. The first screen and the tour say "three subjects" above a list of four (F2)

`src/i18n.js` lines 6, 96, 692 and 782: "Drie vakken, één app" / "Three subjects, one app". Seen in the browser: the welcome slide lists Spreken, Engineering, Projecten and Prestaties under that title. No later task in the plan covers it. `e2e/smoke.mjs:194` waits for the old heading and changes with it.

### 3. Important. The tour offers a module that does not open (F2)

The tour card of Prestaties has the button "Probeer een module: Doelen en targets". `perf.goals` is coming, so the tap lands on the course home (tried in the browser). It stays wrong in R1, when `perf.data` is live, until W2. `tests/tour.test.js` pins the wrong value. The plan review says the tour handles coming modules correctly; it does not.

Fix: `firstModule` is the first module that is not coming, in field order, or null (no button). Engineering and Projects keep `eng.flow` and `pm.approach`, now pinned. After D2 it becomes `perf.data` without a further change.

### 4. Important for the R1 rollback. "Begin vandaag" can point at a subject with nothing to do (F2)

A learner who practised Speaking, Engineering and Projects today got Speaking as the suggestion. Now the suggestion is Prestaties with reason `done`: the button opens a course home with nothing to start. It shows in the foundation state, which is also the state an R1 rollback goes back to. Fix in `startCards`: a card with reason `done` is never the suggestion.

### 5. Small, but the first one contradicts the module. Two blurbs (F2)

- `perf.goals`: "turn them into results with OGSM, OKR and 4DX" / "er met OGSM, OKR en 4DX resultaat van maken" promises what the proposal forbids ("No lesson says a framework improves performance"). It also said "can reach" in English against "halen" in Dutch.
  - nl: "Doelen stellen die mensen halen, ze vertalen naar teamdoelen en werken met OGSM, OKR en 4DX, met een eerlijk oordeel over wat die methoden opleveren."
  - en: "Set goals people reach, turn them into team goals and work with OGSM, OKR and 4DX, with an honest view of what these methods deliver."
- `perf.data`: "wat één getal verbergt" while its own topic is called "Wat één cijfer verbergt". Now "wat één cijfer verbergt" / "what one number hides".

The other six module blurbs and the three field blurbs are true to their proposals, equal in both languages and read naturally.

## Stored state and rollback

- **No storage or sync code changed.** The source files in the range are the course index, two map files and a comment in `subjectbar.js`. No new stored field, nothing new in sync.
- **Same state in, same state out.** Six states (empty, 10, 50 and 100 percent of the live lessons, a phone without `courses.perf`, a phone with hidden `perf.data` progress) were run through both commits. Loaded state, synced row, merge result, look-backs, and the titles, standing, totals and next step of the other three subjects are identical. New medals, titles and badges are too, with one exception: someone who already passed a `perf.data` level test but has no Ken medal gets it, which is right.
- **Old phone, newer phone, cloud row.** A state without `courses.perf` loads with an empty one. A newer phone's lessons, parts, sessions, medal, test record, title and review box survive load, merge with an old row, merge with a row without `perf`, and a pull onto the old phone; its event topic survives on the phone itself (events did not travel in this run, before or after the change). Plans were not covered by this run. Malformed `courses.perf` values in a row do not throw. The known gap of a client from before release 0 is unchanged (R-2, F9).
- **Rollback of this release** to `a0a670b95`: nothing stored is lost. `courses.perf`, `titles.perf` and the review boxes stay; `ui.subject: 'perf'` stays stored and reads as the overview.
- **Rollback of R1 to this foundation:** progress is kept and hidden, except in one place, see "event" below.

## Map (F3)

As the plan says: three zones, order, drawings, 104 and 58 high, the third place on its own row. All eight screenshots were looked at. The fixed navigation bar covers part of the map in them, so the map was photographed again without it, in the same eight combinations: every label is inside its place, no page errors. Places are 149 x 63 px at 390 and 161 x 84 at 1280. Label contrast against the zones is at least 10.9 to 1 in light and 9.2 to 1 in dark. Tab reaches the eight places in reading order; each has role button and a name in the right language. The spoken "0 van 0 niveaus gehaald" goes with F4.

## Security

No `innerHTML` and no `trustedSvg` in the changed source; titles come from the index and are escaped by `mapSvg`.

## Tests

Seventeen parts were taken out one by one; fourteen made a test fail. The three that survived do not need a fix: the `withdrawn` filter in the guard (the shipped table never holds such a block, and the diff now uses it), and two Dutch titles, which no test pins; all titles and topics were compared with the plan by script and match.

## For the later tasks

1. **F4 cannot pass its own test 5 with its file list.** An event linked to a coming module gives `{ reason: 'lesson', lessonId: null }` and the button "Verder met Data waarop je kunt sturen" (seen in the browser, after an R1 rollback). The cause is `prepPick` in `src/core/course.js`, which F4 does not list and F11 limits to `courseSummary`. Add the file to F4. Tested change: `.find((m) => m.lessons.length && !m.lessons.some(...))`.
2. **F11** is confirmed on the Progress screen too: "Modules die je beheerst" shows 2/2, 3/3 and 3/3 for a learner with nothing done.
3. **D2** must put the bank and the module live in one commit; with finding 1 the guard enforces it.
4. **W1 and later:** add the block to `ALIAS_WAVES` and `alias-shipped.json` together, in wave order; a rollback keeps the block there with `withdrawn: true`.
5. **D2 and F5:** the zone colours, tab labels and coming look were left out here as known.

## The diff

Apply on `e16f36b43`.

```diff
diff --git a/e2e/smoke.mjs b/e2e/smoke.mjs
index a68eeff..844ff3f 100644
--- a/e2e/smoke.mjs
+++ b/e2e/smoke.mjs
@@ -191,7 +191,7 @@ const shot = async (n) => {
 
 await page.goto(BASE);
 await step('first run: three short screens (subjects, a day, start or look around), then the start screen', async () => {
-  await page.getByRole('heading', { name: 'Drie vakken, één app' }).waitFor({ timeout: 5000 });
+  await page.getByRole('heading', { name: 'Vier vakken, één app' }).waitFor({ timeout: 5000 });
   for (const s of ['Spreken', 'Engineering', 'Projecten']) await page.locator('.welcome-list li', { hasText: s }).waitFor();
   await shot('00-welcome');
   await page.getByRole('button', { name: 'Volgende' }).click();
diff --git a/src/content/courses/index.js b/src/content/courses/index.js
index d9ec8b4..675f3f6 100644
--- a/src/content/courses/index.js
+++ b/src/content/courses/index.js
@@ -524,7 +524,7 @@ export const MODULES = [
     topics: [], lessons: [], questions: {} },
   // Prestaties (perf wiring plan, F2): all eight modules from the first release; a module is `coming` until its
   // lessons are wired in. With four lessons per coming topic the subject counts 116 lessons from the start.
-  { id: 'perf.goals', subject: 'perf', track: 'direction', level: 1, coming: true, title: { en: 'Goals and targets', nl: 'Doelen en targets' }, blurb: { en: 'Set goals people can reach, pass them down the organisation and turn them into results with OGSM, OKR and 4DX.', nl: 'Doelen stellen die mensen halen, ze door de organisatie vertalen en er met OGSM, OKR en 4DX resultaat van maken.' },
+  { id: 'perf.goals', subject: 'perf', track: 'direction', level: 1, coming: true, title: { en: 'Goals and targets', nl: 'Doelen en targets' }, blurb: { en: 'Set goals people reach, turn them into team goals and work with OGSM, OKR and 4DX, with an honest view of what these methods deliver.', nl: 'Doelen stellen die mensen halen, ze vertalen naar teamdoelen en werken met OGSM, OKR en 4DX, met een eerlijk oordeel over wat die methoden opleveren.' },
     comingTopics: [
       { id: 'goal', title: { en: 'A goal people reach', nl: 'Een doel dat mensen halen' } },
       { id: 'cascade', title: { en: 'Cascading goals', nl: 'Doelen door de organisatie' } },
@@ -541,7 +541,7 @@ export const MODULES = [
       { id: 'define', title: { en: 'Defining an indicator', nl: 'Een indicator definiëren' } },
     ],
     topics: [], lessons: [], questions: {} },
-  { id: 'perf.data', subject: 'perf', track: 'data', level: 1, coming: true, title: { en: 'Data you can steer on', nl: 'Data waarop je kunt sturen' }, blurb: { en: 'How figures are collected and checked, where they come from and what a single number hides.', nl: 'Hoe cijfers worden verzameld en gecontroleerd, waar ze vandaan komen en wat één getal verbergt.' },
+  { id: 'perf.data', subject: 'perf', track: 'data', level: 1, coming: true, title: { en: 'Data you can steer on', nl: 'Data waarop je kunt sturen' }, blurb: { en: 'How figures are collected and checked, where they come from and what one number hides.', nl: 'Hoe cijfers worden verzameld en gecontroleerd, waar ze vandaan komen en wat één cijfer verbergt.' },
     comingTopics: [
       { id: 'collect', title: { en: 'Collecting data', nl: 'Gegevens verzamelen' } },
       { id: 'trust', title: { en: 'Can you trust the number?', nl: 'Kun je het cijfer vertrouwen?' } },
diff --git a/src/core/today.js b/src/core/today.js
index a30a752..4a66d9b 100644
--- a/src/core/today.js
+++ b/src/core/today.js
@@ -83,7 +83,8 @@ export function startCards(state, today, content, lang, now = Date.now(), module
     }
     return { subject, ...courseTodayPick(state, subject, lang, today, modules), done };
   });
-  const pick = Math.max(0, cards.findIndex((c) => !c.done));
+  // A subject with nothing to do (reason 'done') is never the suggestion: the one button on the start screen must start something.
+  const pick = Math.max(0, cards.findIndex((c) => !c.done && c.reason !== 'done'));
   return cards.map((c, i) => ({ ...c, suggested: i === pick }));
 }
 
diff --git a/src/core/tour.js b/src/core/tour.js
index 01addbf..cc22605 100644
--- a/src/core/tour.js
+++ b/src/core/tour.js
@@ -1,6 +1,6 @@
 // The tour page ("What's inside"): what the app holds, counted from the data
 // itself so the numbers never go stale. Pure; the screen is src/ui/tour.js.
-import { MODULES, FIELDS, shownSubjects } from '../content/courses/index.js';
+import { MODULES, FIELDS, shownSubjects, isComing } from '../content/courses/index.js';
 import { mapFor } from '../content/courses/maps/index.js';
 import { DRILLS } from './progress.js';
 
@@ -15,8 +15,9 @@ export function tourModel(manifest, modules = MODULES) {
   const course = (id) => {
     const mods = MODULES.filter((m) => m.subject === id);
     const map = mapFor(id);
-    // The first module of the subject's first field (FIELDS order): where its road or reading order starts.
-    const zone = FIELDS.find((f) => f.subject === id);
+    // The first module that can be opened, in the order of the fields: where the road or reading order starts.
+    // A module still to come opens nothing, so it is never the one to try; null when all are still to come.
+    const first = FIELDS.filter((f) => f.subject === id).flatMap((f) => f.modules).find((x) => mods.some((m) => m.id === x && !isComing(m)));
     return {
       id,
       modules: mods.length,
@@ -24,7 +25,7 @@ export function tourModel(manifest, modules = MODULES) {
       films: films ? films.filter((f) => f.startsWith(`${id}.`)).length : null,
       drills: 0,
       hasMap: Boolean(map),
-      firstModule: (zone && zone.modules[0]) || (mods[0] && mods[0].id) || null,
+      firstModule: first || null,
     };
   };
   return [
diff --git a/src/i18n.js b/src/i18n.js
index 9d0fb52..7d7d6f3 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -3,7 +3,7 @@ import { fmtNum } from './core/numfmt.js';
 const STRINGS = {
   en: {
     // First run: three short screens.
-    welcome1Title: 'Three subjects, one app',
+    welcome1Title: 'Four subjects, one app',
     welcome1Body: 'A few minutes a day, in whichever subject you pick.',
     welcomeSubject_speak: 'Short, timed speaking rounds.',
     welcomeSubject_eng: 'Factories, processes and the power grid.',
@@ -93,7 +93,7 @@ const STRINGS = {
     welcomeStart: "Let’s go",
     welcomeLook: 'Have a look around',
     tourTitle: 'What’s inside', tourEntry: 'What’s inside? Have a look around',
-    tourIntro: 'Three subjects, one app. A few minutes a day, in whichever subject you pick.',
+    tourIntro: 'Four subjects, one app. A few minutes a day, in whichever subject you pick.',
     tourSpeakNote: 'Practising uses your microphone; looking around does not.',
     tourModules: (n) => `${n} ${n === 1 ? 'module' : 'modules'}`, tourLessons: (n) => `${n} ${n === 1 ? 'lesson' : 'lessons'}`,
     tourFilms: (n) => `${n} ${n === 1 ? 'film' : 'films'}`, tourDrills: (n) => `${n} speaking drills`,
@@ -689,7 +689,7 @@ const STRINGS = {
   },
   nl: {
     // Eerste keer: drie korte schermen.
-    welcome1Title: 'Drie vakken, één app',
+    welcome1Title: 'Vier vakken, één app',
     welcome1Body: 'Elke dag een paar minuten, in het vak dat je kiest.',
     welcomeSubject_speak: 'Korte spreekrondes op de klok.',
     welcomeSubject_eng: 'Fabrieken, processen en het stroomnet.',
@@ -779,7 +779,7 @@ const STRINGS = {
     welcomeStart: 'Aan de slag',
     welcomeLook: 'Ik kijk rond',
     tourTitle: 'Wat zit erin', tourEntry: 'Wat zit erin? Rondkijken',
-    tourIntro: 'Drie vakken, één app. Elke dag een paar minuten, in het vak dat je kiest.',
+    tourIntro: 'Vier vakken, één app. Elke dag een paar minuten, in het vak dat je kiest.',
     tourSpeakNote: 'Oefenen gebruikt je microfoon; rondkijken niet.',
     tourModules: (n) => `${n} ${n === 1 ? 'module' : 'modules'}`, tourLessons: (n) => `${n} ${n === 1 ? 'les' : 'lessen'}`,
     tourFilms: (n) => `${n} ${n === 1 ? 'film' : 'films'}`, tourDrills: (n) => `${n} spreekoefeningen`,
diff --git a/tests/perf-release.test.js b/tests/perf-release.test.js
index 215627a..58210e2 100644
--- a/tests/perf-release.test.js
+++ b/tests/perf-release.test.js
@@ -6,11 +6,13 @@ import fs from 'node:fs';
 import { ALIAS_WAVES } from '../src/content/courses/aliases.js';
 import { MODULES, FIELDS, BANKS } from '../src/content/courses/index.js';
 
-const PLAN = JSON.parse(fs.readFileSync(new URL('./fixtures/perf-alias-plan.json', import.meta.url), 'utf8')).rows;
+const fixture = (name) => JSON.parse(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));
+const PLAN = fixture('perf-alias-plan.json').rows;
+const SHIPPED = fixture('alias-shipped.json').blocks; // every block that ever shipped, the withdrawn ones too
 const PERF = ['goals', 'kpis', 'data', 'variation', 'dashboards', 'rhythm', 'behaviour', 'conversation'].map((s) => `perf.${s}`);
 
 // Every problem, each starting with the number of the rule it breaks.
-function releaseProblems(waves, modules, plan, banks) {
+function releaseProblems(waves, modules, plan, banks, shippedEver = waves) {
   const out = [];
   const byId = new Map(modules.map((m) => [m.id, m]));
   const blocks = waves.filter((b) => b && typeof b.wave === 'number' && !b.withdrawn);
@@ -40,16 +42,25 @@ function releaseProblems(waves, modules, plan, banks) {
     if (!mod) out.push(`6: bank ${id} has no module`);
     else if (mod.coming === true || mod.retiring === true) out.push(`6: bank ${id} belongs to a module that is ${mod.coming ? 'coming' : 'retiring'}`);
   }
+  for (const m of modules) if (m.subject === 'perf' && m.coming !== true && !banks.includes(m.id)) out.push(`6: ${m.id} is live but has no bank`);
+  // The number of a block is the plan's number for its module, and waves ship in order: 1, 2, 3, without a gap.
+  // A withdrawn wave still counts as shipped, so waves 1, 2, 4, 5 may be live after a rollback of 3.
+  for (const b of blocks) {
+    const row = plan.find((r) => r.module === b.module);
+    if (!row || row.wave !== b.wave) out.push(`7: the block of ${b.module} has number ${b.wave}, the plan says ${row ? row.wave : 'none'}`);
+  }
+  const order = shippedEver.filter((b) => b && typeof b.wave === 'number').map((b) => b.wave);
+  if (order.some((w, i) => w !== i + 1)) out.push(`7: the waves shipped in the order ${order.join(', ')}`);
   return out;
 }
 
-const problems = (rule, { waves = ALIAS_WAVES, modules = MODULES, plan = PLAN, banks = BANKS } = {}) =>
-  releaseProblems(waves, modules, plan, banks).filter((p) => p.startsWith(`${rule}:`));
+const problems = (rule, { waves = ALIAS_WAVES, modules = MODULES, plan = PLAN, banks = BANKS, shippedEver = waves } = {}) =>
+  releaseProblems(waves, modules, plan, banks, shippedEver).filter((p) => p.startsWith(`${rule}:`));
 const edit = (id, change) => MODULES.map((m) => (m.id === id ? { ...m, ...change } : m));
 const block1 = { wave: 1, module: 'perf.kpis', seedDue: '2027-01-04', lessons: Object.fromEntries(PLAN.filter((r) => r.wave === 1).map((r) => [r.old, r.new])) };
 
 test('release guard: the shipped lists agree', () => {
-  assert.deepEqual(releaseProblems(ALIAS_WAVES, MODULES, PLAN, BANKS), []);
+  assert.deepEqual(releaseProblems(ALIAS_WAVES, MODULES, PLAN, BANKS, SHIPPED), []);
   assert.equal(PLAN.length, 16);
 });
 
@@ -87,6 +98,43 @@ test('release guard 6: a bank belongs to a live module', () => {
   assert.equal(problems(6, { banks: [...BANKS, 'perf.nope'] }).length, 1);
 });
 
+// The lists as they must be once the modules of `slugs` are live (made up from the plan, not from today's lists).
+const WAVE_ORDER = [...new Map(PLAN.map((r) => [r.wave, r.module])).values()];
+function releaseAt(live) {
+  const rows = PLAN.filter((r) => live.includes(r.module));
+  const open = (m) => { const { coming, comingTopics, ...rest } = m; return { ...rest, lessons: PLAN.filter((r) => r.module === m.id).map((r) => r.new) }; };
+  const perform = { id: 'pm.perform', subject: 'pm', lessons: PLAN.filter((r) => !rows.includes(r)).map((r) => r.old), ...(live.length ? { retiring: true } : {}) };
+  const perf = PERF.map((id) => { const m = { id, subject: 'perf', coming: true, lessons: [] }; return live.includes(id) || id === 'perf.data' ? open(m) : m; });
+  return {
+    waves: live.map((module) => { const own = rows.filter((r) => r.module === module); return { wave: own[0].wave, module, seedDue: '2027-01-04', lessons: Object.fromEntries(own.map((r) => [r.old, r.new])) }; }),
+    modules: [...(live.length === WAVE_ORDER.length ? [] : [perform]), ...perf],
+    banks: ['perf.data', ...live],
+  };
+}
+const all = ({ waves, modules, banks }, shippedEver = waves) => releaseProblems(waves, modules, PLAN, banks, shippedEver);
+
+test('release guard: every release of the plan passes, and a rollback of one wave', () => {
+  for (let n = 0; n <= WAVE_ORDER.length; n++) assert.deepEqual(all(releaseAt(WAVE_ORDER.slice(0, n))), [], `after wave ${n}`);
+  const ever = releaseAt(WAVE_ORDER.slice(0, 5)).waves;
+  const back = releaseAt(WAVE_ORDER.slice(0, 5).filter((m) => m !== 'perf.variation'));
+  assert.deepEqual(all(back, ever.map((b) => (b.wave === 3 ? { ...b, withdrawn: true } : b))), []);
+  assert.ok(all(back).some((p) => /^7: the waves shipped in the order 1, 2, 4, 5/.test(p)));
+});
+
+test('release guard 6: a live perf module has a bank', () => {
+  const one = releaseAt(['perf.kpis']);
+  assert.deepEqual(all({ ...one, banks: ['perf.data'] }), ['6: perf.kpis is live but has no bank']);
+  assert.deepEqual(all({ ...one, banks: ['perf.kpis'] }), ['6: perf.data is live but has no bank']);
+});
+
+test('release guard 7: the block carries the number of the plan and the waves ship in order', () => {
+  const one = releaseAt(['perf.kpis']);
+  assert.ok(all({ ...one, waves: [{ ...one.waves[0], wave: 3 }] }).some((p) => /perf\.kpis has number 3, the plan says 1/.test(p)));
+  assert.deepEqual(all(releaseAt(['perf.goals'])), ['7: the waves shipped in the order 2']);
+  const two = releaseAt(['perf.kpis', 'perf.goals']);
+  assert.deepEqual(all({ ...two, waves: [...two.waves].reverse() }), ['7: the waves shipped in the order 2, 1']);
+});
+
 test('release guard: the three perf fields hold the eight modules', () => {
   assert.deepEqual(FIELDS.filter((f) => f.subject === 'perf').flatMap((f) => f.modules).sort(), [...PERF].sort());
 });
diff --git a/tests/tour.test.js b/tests/tour.test.js
index 09c90ac..f3129fa 100644
--- a/tests/tour.test.js
+++ b/tests/tour.test.js
@@ -2,7 +2,7 @@ import { test } from 'node:test';
 import assert from 'node:assert/strict';
 import { readFileSync } from 'node:fs';
 import { installFakeDom } from './fixtures/fakedom.js';
-import { MODULES } from '../src/content/courses/index.js';
+import { MODULES, FIELDS, isComing } from '../src/content/courses/index.js';
 import { DRILLS } from '../src/core/progress.js';
 import { STRINGS } from '../src/i18n.js';
 import { defaultState } from '../src/core/storage.js';
@@ -29,7 +29,11 @@ test('tourModel: the four subjects in order, counts computed from the data', ()
   assert.equal(perf.lessons, MODULES.filter((x) => x.subject === 'perf').reduce((n, x) => n + x.lessons.length, 0));
   assert.equal(perf.films, 0);
   assert.equal(perf.hasMap, true);
-  assert.equal(perf.firstModule, 'perf.goals');
+  // The module to try is one that opens: the first live one in the order of the fields, none while all are coming.
+  const order = FIELDS.filter((f) => f.subject === 'perf').flatMap((f) => f.modules);
+  assert.equal(perf.firstModule, order.find((id) => !isComing(MODULES.find((x) => x.id === id))) || null);
+  assert.equal(m.find((x) => x.id === 'eng').firstModule, 'eng.flow');
+  assert.equal(m.find((x) => x.id === 'pm').firstModule, 'pm.approach');
   const speak = m[0];
   assert.equal(speak.drills, DRILLS.length);
   assert.equal(speak.hasMap, false);
diff --git a/tests/ux.test.js b/tests/ux.test.js
index 8e91d93..5086bae 100644
--- a/tests/ux.test.js
+++ b/tests/ux.test.js
@@ -1,5 +1,6 @@
 import { test } from 'node:test';
 import assert from 'node:assert/strict';
+import { MODULES } from '../src/content/courses/index.js';
 import { lessonSteps } from '../src/core/course.js';
 
 test('lesson steps: four labelled steps, the current one marked; a lesson without a guess starts at Read', () => {
@@ -78,6 +79,12 @@ test('start screen: exactly one card is suggested, the first subject not yet pra
   const all = { ...spoke, courses: { eng: { lessons: {}, sessions: [{ day: TODAY, kind: 'lesson', ts: NOW }] }, pm: { lessons: {}, sessions: [{ day: TODAY, kind: 'lesson', ts: NOW }] }, perf: { lessons: {}, sessions: [{ day: TODAY, kind: 'lesson', ts: NOW }] } } };
   const b = startCards(all, TODAY, nl, 'nl', NOW);
   assert.ok(b.every((c) => c.done));
+  // A subject whose modules are all still to come has nothing to begin: never suggested.
+  const { perf, ...three } = all.courses;
+  const coming = MODULES.map((m) => (m.subject === 'perf' ? { ...m, coming: true, topics: [], lessons: [], questions: {} } : m));
+  const c = startCards({ ...all, courses: three }, TODAY, nl, 'nl', NOW, coming);
+  assert.deepEqual(c.map((x) => [x.subject, x.reason === 'done', x.suggested]).at(-1), ['perf', true, false]);
+  assert.equal(c.filter((x) => x.suggested).length, 1);
   assert.equal(b.filter((c) => c.suggested).length, 1, 'still one suggestion when everything is done');
   assert.equal(b[0].suggested, true);
 });
```
