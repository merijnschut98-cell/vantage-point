# Review of the perf foundation, tasks F4, F11 and F5 (23 Dec)

Range `863595b9c..4db9218fb` on `perf-r1`, measured against `docs/superpowers/plans/2026-12-23-perf-wiring.md`. All experiments ran in scratch copies; nothing in the worktree was changed.

## Verdict

**Go on after small fixes.** Four findings, closed by the one diff at the end. With the diff: `npm test` 2500 pass, 0 fail, 2 skipped; the validator is green; `e2e/look.mjs` and `e2e/mapfit.mjs` pass; `git apply --check` accepts it on `4db9218fb`.

## Findings

### 1. Important. The title card asks for something the learner cannot do

"Nog 1 niveau tot Leerling" with nothing open. It also goes wrong after R1: a learner who passed all 16 lessons of `perf.data` reads "Nog 25 niveaus en 2 zilveren medailles tot Vakman", with no lesson left and one module to earn a medal in.

Fix: `titleNextNeeds` compares what the next title needs with what the open modules can still give (lessons not passed, modules whose medal can reach the tier). If that is too little, the card says so without a count:

- nl: "Volgende titel: Vakman. Die kun je halen als er meer modules open zijn."
- en: "Next title: Craftsperson. You can earn it once more modules are open."

After R1, Leerling and Gezel keep their count, because both are within reach. Engineering and Projects keep their line at every rank (tested). The rules for earning a title do not change.

### 2. Medium. Names of coming places are below 4.5 to 1

| Text on the three zones (direction, data, people) | Light | Dark |
|---|---|---|
| Name, as delivered | 4.42, 4.21, 4.76 | 4.35, 4.74, 5.01 |
| Name, with the fix | 6.24, 5.95, 6.72 | 5.64, 6.15, 6.50 |
| "komt nog" | 10.10, 9.62, 10.87 | 7.97, 8.69, 9.19 |
| Dashed frame (3 to 1 is enough) | 3.39, 3.23, 3.65 | 4.35, 4.74, 5.01 |

The names are 12 to 13 px on a phone, so 4.5 applies.

### 3. Small. The drawing touches the dashed frame, "komt nog" and the name

At 384 px the drawing sits 0.1 px under the frame (`perf.data`) and overlaps the box of "komt nog" by 0.3 px. Fix: a coming place draws its picture at 85 percent. Then there is at least 3.3 px to the frame and 1.9 px to "komt nog", and more room above the name. Places that are open, and the films, are unchanged.

### 4. Small, hardening. A refresh pick can carry the id of a coming module

See "The pick" below. Fix: `prepPick` leaves out coming modules at the start; this replaces the `m.lessons.length` test.

## The states

Built with the drafts (`wire.mjs` from validcheck, adapted because the index now already holds the modules) and looked at in the browser at 384 px, light and dark: map, list, start screen, Progress. No page errors.

| State | Next step | Mountain | Owned |
|---|---|---|---|
| Nothing open (now) | none | Basis, 0 of 116 | "Er is nog geen module open." |
| R1, nothing done | first lesson of `perf.data` | Basis, 0 of 116 | data 0/1 |
| R1, all 16 passed | practice test of `perf.data` | Basis, 16 of 116 | data 0/1 until owned |
| All eight live | first lesson of `perf.goals` | Basis, 0 of 116 | 0/2, 0/3, 0/3 |
| R1 rolled back, progress stored | none; nothing throws | Basis, 0 of 116 | as now |

In R1 the map has one button and seven pictures, one bar, and a count on the data zone only. With all eight live there is no trace of the coming look and the old hint is back.

**The pick.** With topics `[perf.goals, perf.data]` and `perf.data` learned, the pick was `prep` with `perf.goals` as its module. The learner would see the start card "Doelen en targets" and the map lighting that closed place, while the button correctly asks questions about `perf.data`. It is not reachable through the app: the screen stores one topic per event, `cleanTopics` refuses coming modules, and `topicsView` adds only open modules for a moved topic. Only an event with two topics in imported or hand-made data, followed by a rollback, gets there.

## What was checked and is right

- **Other subjects.** Speaking, Engineering and Projects, home and Progress, at 384 light nl, 384 dark en and 1280 light en: same markup, positions and colours as `863595b9c`. The one difference is the tab bar, about 3 px higher on a phone.
- **`mapSvg`.** Engineering and Projects are byte-identical in all combinations of language, layout, theme, lit place, app and film. The film drawing of Speaking and Prestaties is identical too. Only the interactive drawing of Speaking changes, and the app never draws it.
- **Stored state.** No storage or sync file changed, and no field is new. No `innerHTML` was added.
- **Tabs.** At 320, 360, 384, 390, 430, 559, 560, 768 and 1280 px, nl and en, with each tab chosen: no cut word, no target under 44 px, no horizontal scroll. This holds for normal text, 130 percent (scaled tokens and browser text scaling) and 200 percent. A browser default font size of 24 px changes nothing, because the text sizes are in px. Switching moves a tab by about 1 px at normal and 130 percent text, and never changes the number of rows. English at 320 px takes two rows at normal size, with whole words.
- **Keyboard.** Tab order follows the screen, the 2 px focus ring shows on every tab, and focus after a switch goes to the page heading, as before. The chosen tab is announced as pressed, and is bold with a thick underline.
- **Screen reader.** "Doelen en targets, komt nog" as a picture without a tab stop; "Data waarop je kunt sturen, 5 van 16 niveaus gehaald" as a button.
- **Words.** The new texts are true in each state and natural in both languages. "komt nog" on the map and "Komt eraan" in the list can both stay: the longer one does not fit beside the drawing, and the list shares its word with Speaking.
- **Tests.** 17 parts of the delivered code and the fix were taken out in turn, plus the two halves of the title rule: 18 of 19 made a test fail. The survivor is the choice of `mapHintSome` on the course home, which can only be tested once a module is live.

## For the later tasks

1. **D2 turns eight tests red, all because they read the real index as "all eight coming".** Six in `perf-coming-ui` and `perf-coming-count` (owned count, Progress, coming place, zones, course home list, no step), the F2 test "eight perf modules in three fields", and "exactly one card is suggested" in `tests/ux.test.js`. Rewrite them for one live module, or give them a list in which all are coming; do not delete them. Pin `mapHintSome` there.
2. **A rollback of R1 must take the bank out of `BANKS` too.** A coming module that still has a bank gets a practice test as its next step. The release guard is red for that state; keep it so.
3. **`e2e/smoke.mjs` fails 11 steps, the same 11 on `863595b9c`.** Not caused by these commits. The first expects three start cards. Someone must repair it before D8, or it cannot guard the release.
4. After R1 with everything passed, the list says "8 modules · 16/16 klaar", as the plan rules (live lessons only).

## The diff

Apply on `4db9218fb`.

```diff
diff --git a/src/core/course.js b/src/core/course.js
index 245d845..e9a8d40 100644
--- a/src/core/course.js
+++ b/src/core/course.js
@@ -601,13 +601,13 @@ function prepPick(state, subject, lang, today, modules, waves = ALIAS_WAVES) {
   const prepped = (((state.courses || {})[subject]) || {}).prepped || [];
   for (const ev of upcoming(state.events || [], today)) {
     if (shiftDay(today, PREP_DAYS) < ev.date) break;
-    const topics = topicsView(ev, waves, modules).filter((id) => modules.some((m) => m.id === id && m.subject === subject));
+    const topics = topicsView(ev, waves, modules).filter((id) => modules.some((m) => m.id === id && m.subject === subject && !isComing(m)));
     if (!topics.length || prepped.includes(ev.id)) continue;
     const questionIds = prepQuestions(state, { ...ev, topics }, lang, today, 5, modules);
     if (questionIds.length) return { reason: 'prep', eventId: ev.id, moduleId: topics[0], questionIds, eventText: ev.text };
     // Nothing learned yet for this topic: its first lesson, for this event.
     const lessons = passedIn(state, subject);
-    const fresh = topics.map((id) => modules.find((m) => m.id === id)).find((m) => m.lessons.length && !m.lessons.some((id) => lessons[id] && lessons[id].passed));
+    const fresh = topics.map((id) => modules.find((m) => m.id === id)).find((m) => !m.lessons.some((id) => lessons[id] && lessons[id].passed));
     if (fresh) return placed({ reason: 'lesson', moduleId: fresh.id, lessonId: nextLesson(state, fresh), why: 'prepLesson', eventId: ev.id }, modules);
   }
   return null;
diff --git a/src/core/flair.js b/src/core/flair.js
index b9a252f..c5a1b57 100644
--- a/src/core/flair.js
+++ b/src/core/flair.js
@@ -2,7 +2,7 @@
 // one big moment of a done screen. Pure. Earned by real learning only;
 // nothing earned is ever taken away, and nothing here gates content.
 // Spec: docs/superpowers/specs/2026-11-11-v16-flair-design.md.
-import { MODULES, SUBJECTS as COURSE_SUBJECTS, lessonTotal, unfinished, isRetiring } from '../content/courses/index.js';
+import { MODULES, SUBJECTS as COURSE_SUBJECTS, lessonTotal, unfinished, isRetiring, isComing } from '../content/courses/index.js';
 import { masteryOf } from './mastery.js';
 import { DRILL_GROUPS } from './layout.js';
 import { finalTestId, GOLD_PCT } from './testrules.js';
@@ -110,7 +110,10 @@ function courseStanding(state, subject, modules) {
   const passed = mods.reduce((a, m) => a + m.lessons.filter((id) => lessons[id] && lessons[id].passed).length, 0);
   const tiers = mods.map((m) => Math.max(rankOf(storedMedal(state, subject, m.id)), rankOf(medalFor(state, m))));
   const atLeast = (tier) => tiers.filter((r) => r >= rankOf(tier)).length;
-  return { total, passed, atLeast };
+  // What the open modules can still give: lessons to pass, and modules whose medal can reach a tier.
+  const open = mods.reduce((a, m) => a + (isComing(m) ? 0 : m.lessons.length), 0) - passed;
+  const canReach = (tier) => mods.filter((m, i) => tiers[i] < rankOf(tier) && m.lessons.length && !unfinished(m)).length;
+  return { total, passed, atLeast, open, canReach };
 }
 
 const needLevels = (rule, total) => Math.max(1, Math.ceil(total * rule.share));
@@ -261,7 +264,8 @@ export function celebrationOf(result) {
 }
 
 // What is still missing for the next rank of a course subject; null at
-// Meester. Speaking returns the counts its next rule still needs.
+// Meester. Speaking returns the counts its next rule still needs. `later: true` when the modules that
+// are open now cannot give it: the rest is still to come, so a count would ask for something he cannot do.
 export function titleNextNeeds(state, subject, now, modules = MODULES) {
   const cur = Math.max(storedTitle(state, subject), titleFor(state, subject, now, modules));
   if (cur >= 4) return null;
@@ -273,10 +277,8 @@ export function titleNextNeeds(state, subject, now, modules = MODULES) {
   }
   const r = TITLE_RULES.course[cur];
   const s = courseStanding(state, subject, modules);
-  return {
-    rank: r.rank,
-    levels: Math.max(0, needLevels(r, s.total) - s.passed),
-    medals: r.tier ? Math.max(0, r.medals - s.atLeast(r.tier)) : 0,
-    tier: r.tier,
-  };
+  const levels = Math.max(0, needLevels(r, s.total) - s.passed);
+  const medals = r.tier ? Math.max(0, r.medals - s.atLeast(r.tier)) : 0;
+  const later = levels > s.open || (medals > 0 && medals > s.canReach(r.tier));
+  return { rank: r.rank, levels, medals, tier: r.tier, ...(later ? { later } : {}) };
 }
diff --git a/src/i18n.js b/src/i18n.js
index 8eeeac0..f2981c4 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -652,6 +652,7 @@ const STRINGS = {
     titleNextLevels: (levels, title) => `${levels} more ${levels === 1 ? 'level' : 'levels'} to ${title}`,
     titleNextMedals: (n, adj) => `${n} ${adj} ${n === 1 ? 'medal' : 'medals'}`, medalAdj_bronze: 'bronze', medalAdj_silver: 'silver', medalAdj_gold: 'gold',
     titleNextSpeak: (title) => `Next: ${title}`,
+    titleNextLater: (title) => `Next title: ${title}. You can earn it once more modules are open.`,
     titleNextOnly: (what, title) => `${what} to ${title}`,
     titleTop: 'Highest title reached',
     titleSoFar: (n, title) => (title ? `You have earned ${n} ${n === 1 ? 'medal' : 'medals'} and the title ${title}` : `You have earned ${n} ${n === 1 ? 'medal' : 'medals'}`),
@@ -1338,6 +1339,7 @@ const STRINGS = {
     titleNextLevels: (levels, title) => `Nog ${levels} ${levels === 1 ? 'niveau' : 'niveaus'} tot ${title}`,
     titleNextMedals: (n, adj) => `${n} ${adj} ${n === 1 ? 'medaille' : 'medailles'}`, medalAdj_bronze: 'bronzen', medalAdj_silver: 'zilveren', medalAdj_gold: 'gouden',
     titleNextSpeak: (title) => `Volgende: ${title}`,
+    titleNextLater: (title) => `Volgende titel: ${title}. Die kun je halen als er meer modules open zijn.`,
     titleNextOnly: (what, title) => `Nog ${what} tot ${title}`,
     titleTop: 'Hoogste titel gehaald',
     titleSoFar: (n, title) => (title ? `Je hebt ${n} ${n === 1 ? 'medaille' : 'medailles'} en de titel ${title} verdiend` : `Je hebt ${n} ${n === 1 ? 'medaille' : 'medailles'} verdiend`),
diff --git a/src/ui/flairui.js b/src/ui/flairui.js
index 1ea44c8..4d0e7e3 100644
--- a/src/ui/flairui.js
+++ b/src/ui/flairui.js
@@ -134,11 +134,12 @@ export function startHead(app) {
 export const subjectTitle = (t, state, subject) => titleTag(t, storedTitle(state, subject));
 
 // One line on Progress: what is still missing for the next rank.
-export function titleNextLine(t, state, subject, now) {
-  const need = titleNextNeeds(state, subject, now);
+export function titleNextLine(t, state, subject, now, modules = MODULES) {
+  const need = titleNextNeeds(state, subject, now, modules);
   if (!need) return t('titleTop');
   const title = t(`title_${need.rank}`);
   if (subject === 'speak') return t('titleNextSpeak', title);
+  if (need.later) return t('titleNextLater', title);
   const medals = need.medals ? t('titleNextMedals', need.medals, t(`medalAdj_${need.tier}`)) : '';
   if (need.levels && medals) return t('titleNext', need.levels, medals, title);
   if (need.levels) return t('titleNextLevels', need.levels, title);
diff --git a/src/ui/subjectmap.js b/src/ui/subjectmap.js
index 121f0ee..50ead77 100644
--- a/src/ui/subjectmap.js
+++ b/src/ui/subjectmap.js
@@ -268,7 +268,7 @@ export function mapSvg(full, { lang = 'en', next = null, theme = null, interacti
     out.push(`<g class="map-place${coming ? ' coming' : ''}${p.module === next ? ' is-next' : ''}" data-module="${esc(p.module)}"${a11y}>`
       + (coming ? `<title>${name}</title>` : '')
       + `<rect class="map-hit" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10"/>`
-      + `<g class="map-obj${field ? ` z-${slug(field)}` : ''}" transform="translate(${cx} ${p.y + floor}) scale(${scale})">`
+      + `<g class="map-obj${field ? ` z-${slug(field)}` : ''}" transform="translate(${cx} ${p.y + floor}) scale(${coming ? f(scale * 0.85) : scale})">`
       + `<g class="map-plinth">${parts[0]}</g>${parts.slice(1).join('')}</g>`
       + `<text class="map-label" text-anchor="middle">${lines.map((l, i) => `<tspan x="${cx}" y="${p.y + top + i * step}">${esc(l)}</tspan>`).join('')}</text>`
       + (prog && !coming ? gauge(p, prog, (gw, gh) => gaugeSpot(p, gw, gh, { phone: Boolean(phone), parts, cx, cy: p.y + floor, scale, mark: letterOf.has(p.module), labelBottom: p.y + top + (lines.length - 1) * step }), Boolean(phone)) : '')
diff --git a/styles.css b/styles.css
index a5c8856..5c3a4d6 100644
--- a/styles.css
+++ b/styles.css
@@ -1583,7 +1583,7 @@ button.trail-stop { cursor: pointer; }
 .subject-map-wrap .map-place.coming { cursor: default; }
 .subject-map-wrap .map-place.coming .map-hit { fill: transparent; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }
 .subject-map-wrap .map-place.coming .map-obj { opacity: 0.55; }
-.subject-map-wrap .map-place.coming .map-label { fill: var(--ink-2); }
+.subject-map-wrap .map-place.coming .map-label { fill: color-mix(in srgb, var(--heading) 40%, var(--ink-2)); } /* at least 4.5:1 on every zone, light and dark */
 .subject-map-wrap .map-soon { fill: var(--heading); font: 500 13px/1 var(--font-body, system-ui, sans-serif); pointer-events: none; }
 .subject-map-wrap .subject-map-phone .map-soon { font-size: 11px; }
 .all-modules .module-coming { padding-left: 20px; }
diff --git a/tests/perf-coming-count.test.js b/tests/perf-coming-count.test.js
index 5499548..3501682 100644
--- a/tests/perf-coming-count.test.js
+++ b/tests/perf-coming-count.test.js
@@ -11,6 +11,7 @@ import { translator } from '../src/i18n.js';
 installFakeDom();
 const { standing } = await import('../src/ui/standing.js');
 const { renderProgress } = await import('../src/ui/progress.js');
+const { titleNextLine } = await import('../src/ui/flairui.js');
 
 const TODAY = '2026-12-23';
 // perf.data live, with 16 lessons in four topics of four levels.
@@ -50,3 +51,20 @@ test('Progress shows no module of Performance as owned, and says so where there
   assert.doesNotMatch(root.textContent, /[1-9]\/\d|0\/0/);
   assert.match(root.textContent, /Er is nog geen module open\./);
 });
+
+test('the title card never asks for levels or medals the open modules cannot give', () => {
+  const line = (state, modules, subject = 'perf', lang = 'nl') => titleNextLine(translator(lang), state, subject, Date.now(), modules);
+  const allComing = MODULES.map((m) => (m.subject === 'perf' ? { ...m, coming: true, comingTopics: m.comingTopics || [{ id: 'x', title: { en: 'x', nl: 'x' } }], topics: [], lessons: [] } : m));
+  // Nothing open: no count.
+  assert.equal(line(defaultState(), allComing), 'Volgende titel: Leerling. Die kun je halen als er meer modules open zijn.');
+  assert.equal(line(defaultState(), allComing, 'perf', 'en'), 'Next title: Apprentice. You can earn it once more modules are open.');
+  // One module of 16 lessons open: the first two titles are within reach, the third is not.
+  assert.equal(line(defaultState(), dataLive), 'Nog 1 niveau tot Leerling');
+  assert.equal(line(passed('perf', LESSONS.slice(0, 5)), dataLive), 'Nog 7 niveaus en 1 bronzen medaille tot Gezel');
+  assert.match(line(passed('perf', LESSONS), dataLive), /^Volgende titel: Vakman\. /);
+  // Enough lessons open but too few modules for the medals: also later.
+  const wide = MODULES.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: undefined, lessons: Array.from({ length: 200 }, (_, i) => `perf.data.x${i}`), questions: {} } : m));
+  assert.match(line({ ...defaultState(), titles: { perf: { rank: 2, ts: 1 } } }, wide), /^Volgende titel: Vakman\. /);
+  // Subjects with every module open keep their count at every rank.
+  for (const subject of ['eng', 'pm']) for (const rank of [0, 1, 2, 3]) assert.match(line({ ...defaultState(), titles: rank ? { [subject]: { rank, ts: 1 } } : {} }, MODULES, subject), /^Nog \d+ niveaus? /, `${subject} ${rank}`);
+});
diff --git a/tests/perf-coming-ui.test.js b/tests/perf-coming-ui.test.js
index 7cc3ca1..2dfa468 100644
--- a/tests/perf-coming-ui.test.js
+++ b/tests/perf-coming-ui.test.js
@@ -122,6 +122,11 @@ test('no step ever leads into a coming module', () => {
   const both = { ...s, events: [{ ...event, topics: ['perf.goals', 'perf.data'] }] };
   const pick = courseTodayPick(both, 'perf', 'nl', TODAY, oneLive);
   assert.deepEqual([pick.moduleId, pick.lessonId], ['perf.data', LIVE[0]]);
+  // With questions to refresh, the pick names the live module too: the map and the start card use that name.
+  const asked = oneLive.map((m) => (m.id === 'perf.data' ? { ...m, questions: { [LIVE[0]]: 3 } } : m));
+  const known = { ...both, courses: { ...s.courses, perf: { lessons: { [LIVE[0]]: { passed: 1 } }, sessions: [] } } };
+  const prep = courseTodayPick(known, 'perf', 'nl', TODAY, asked);
+  assert.deepEqual([prep.reason, prep.moduleId], ['prep', 'perf.data']);
 });
 
 // F5. A node test cannot see pixels: e2e/look.mjs measures the tabs. Pinned here: the parts they are made of.
```
