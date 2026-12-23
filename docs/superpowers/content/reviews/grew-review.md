# Review: a lesson that grew says so (branch `grew`)

Commit `3edf8a9cc`, tip `8c0275a47` (merged with v784).

**Verdict: approve, with the diff below for M1.** No false alarm found, no stored progress changed, the numbers for `signals`, `board` and `steer` are right.

## Findings

No high findings.

### Medium

- **M1. The module screen repeats the same sentence up to 24 times.** Every grown level has its own line ("Basis · Deze les is uitgebreid: 3 nieuwe vragen."). For someone who passed `eng.moulding` before the split that is 24 lines, 1179 px at 320 px wide, almost two phone screens. They arrive after the module has loaded, so on a slow first load the last topic moves down 979 px while he may be about to tap. Reproduction: state of a learner who passed everything on 15 November, open `eng.moulding` at 320 x 640, delay `moulding.nl.js` by 1.5 s. Fixed in the diff: one line per topic, "Nieuwe vragen: 3 in Basis, 1 in Werkkennis." That gives 6 lines and 300 px; the last topic moves 250 px. The ruled sentence "Deze les is uitgebreid" stays on the lesson and in the flat list, where "deze les" is clear.

### Low

- **L1. `passed: 0` counts as passed here and nowhere else.** `newQuestions` tests `Number.isFinite`, all other code tests truth. Only damaged data has it; the lesson then shows as not passed and still says it grew. Reproduction: the changed test in `tests/grown.test.js` fails on the tip. Fixed in the diff.

### Notes (no change)

- **N1. A question added to an existing micro lesson stays silent** for who did that micro lesson: a recorded part covers all its questions. That is the safe side, but whoever extends a split lesson later must put new questions in a new part, or the line never shows.
- **N2. Three lessons had a question moved to another slot** in the split (`eng.quality.datatools` r1 to r4, `eng.quality.spcpractice` r2 to r4, `eng.gridbasics.regulation` r3 to r4). The question counted as new is one he did; the one in its old slot is new and not counted. The number shown is still right.

## The eight points

1. **False alarm after a pass in the present form: none found.**
   - All 800 lessons, five ways (nl, en, alternating languages, charts not loaded, half on each of two devices with merge and `settleParts`), each read directly, after a sync and after a backup: 12,000 readings, 0 lines. On the wave 4 tree 12,810 readings, 0 lines.
   - For 35 days from 2 November to 23 December, that day's own code and content passed every lesson, then the tip read the state: passes from 18 December on give 0 lines, 13 December 48 lessons, 15 November 646 of 733. Load and sync always gave the same number.
   - `passed` is written in two places only, `finishLesson` and `settleParts`. There is no test-out or placement.
   - No part asks only charts, every recall question is asked by exactly one part, nl and en have the same parts. Only `pm.perform` is still unsplit.
2. **First box from a plan recall or topic refresh.** The mechanism is real: a passed lesson without boxes is silent, and after one plan recall `eng.gridbasics.basics` says 5 new. But no version ever made that state: on all 35 days every passed lesson had at least 4 boxes. It takes damaged data. It should then stay silent; if that is ever wanted, the rule is "r0 to r3 must all be covered, else 0". Not worth building now.
3. **`applyExtra`** boxes all recall questions of a missed lesson, due today, so the line goes at once (checked: 2 to 0). Harmless: the new questions then come up in the reviews, which is what the line is for. Only the hint that there is new text to read is lost.
4. **First card.** Right. Browser, reel lesson `eng.gridbasics.basics`: the line is on the trail, not on the cards, and back on the trail after the cross. After the micro lesson with r4 it says 1, after the one with r5 it is gone; `passed` keeps its date. In the other lessons it stays while he guesses and goes on the next card. An opener never comes before a passed lesson.
5. **Module screen load.** Leaving early: nothing appears on the next screen. Failed load: the path stays whole, no error, and the next visit retries and shows the lines. Offline with the service worker: lines show, course files are precached. One request, reused by the lesson. 40 to 85 KB compressed, only when a lesson is passed. Processor slowed six times, 24 passed lessons: 166 ms from tap to lines; `newQuestions` takes 0.006 ms.
6. **The text.** "Gevorderd · Deze les is uitgebreid" is understandable, since the level names stand right above it, but "deze les" is odd on a screen with 24 lessons, and it repeats. Better: "Nieuwe vragen: 2 in Basis, 1 in Werkkennis." / "New questions: 2 in Basics, 1 in Working knowledge." Tip and fix looked at at 320 px, nl and en, light and dark: no overflow, readable grey.
7. **Untrusted values.** Text nodes only, no innerHTML. 200,000 random broken states: no crash, always a whole number from 0 to one less than the number of recall questions.
8. **Waves 3 and 4.** Used `perf-w4` (holds wave 3) with this commit on top. A learner who passed everything on v784: `signals` 4, `board` 3, `steer` 1; the other moved lessons and all other modules 0. The same after load, sync, backup, and a second merge with the old row. Doing the new form counts down to 0, and an old row merged at each step changes nothing.

## Checks

| Check | Result |
|---|---|
| `npm test`, once, tip plus a first form of the diff | 2638 tests, 2635 pass, 2 skipped, 1 fail: `brand.test.js`, caused by my new text function. Rewritten |
| Final diff: every test file that touches i18n, the course home or this feature | 882 of 882 |
| Changed tests on the tip without the fix | 3 fail, as they should |
| Validator, shellcheck (tip plus diff) | pass |
| `git apply --check` on the tip and on wave 4 | applies |

**Not checked:** the whole suite with the final form of the diff; a real phone; a screen reader; `e2e/look.mjs` and `e2e/smoke.mjs`; a merge of `grew` into the wave branches with v784 (wave 3 conflicts with v784 in `index.js`, `openers.pm.js` and a draft `wiring.json`, apart from this feature); the browser measurements were made with the first form of the diff, which gives the same text.

## Diff

```diff
diff --git a/src/core/course.js b/src/core/course.js
index 567b578ba..b5c3a23b9 100644
--- a/src/core/course.js
+++ b/src/core/course.js
@@ -752,7 +752,7 @@ export function newQuestions(state, subject, lesson) {
   const courses = state && state.courses;
   const course = courses && Object.hasOwn(courses, subject) ? courses[subject] : null;
   const rec = course && course.lessons && Object.hasOwn(course.lessons, id) ? course.lessons[id] : null;
-  if (!rec || !Number.isFinite(rec.passed)) return 0;
+  if (!rec || !rec.passed || !Number.isFinite(rec.passed)) return 0; // 0 is not passed, as everywhere else
   const reviews = state.courseReviews || {};
   const boxed = (i) => ['nl', 'en'].some((lang) => isObject(reviews[`${lang}|${id}#r${i}`]));
   const recall = lesson.recall || [];
diff --git a/src/i18n.js b/src/i18n.js
index 3356026b7..5f16304f7 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -82,6 +82,7 @@ const STRINGS = {
     // Micro lessons (a lesson in 3 to 8 short parts)
     partsLabel: 'Micro lessons', partOf: (n, total) => `Micro lesson ${n} of ${total}`, partOfTitle: (n, total, title) => `Micro lesson ${n} of ${total}: ${title}`, partLine: (a, b) => `${a} of ${b}`,
     lessonGrown: (n) => `This lesson has grown: ${n} new question${n === 1 ? '' : 's'}.`,
+    grownLevels: (list) => `New questions: ${list}.`, grownAt: (n, level) => `${n} in ${level}`,
     partGoTo: (n, title) => `Back to micro lesson ${n}: ${title}`, partsDone: (done, total) => `${done} of ${total} micro lessons done`, partsCount: (n) => `${n} micro lessons`,
     reelAnswerFirst: 'Answer the question first', reelNext: 'Next', reelBack: 'Back', deckPeek: 'Swipe the card left, or tap Next.',
     fcCount: (k, n) => `Question ${k} of ${n}`, fcWrong: 'Not right', fcWrongLive: 'Not right. Pick another answer.', fcWrongCheck: 'Not right. Change your answer and check again.', fcRight: 'Right', fcRightTry: (n) => `Right, on try ${n}`, fcWhy: 'Why', fcComesBack: 'This card comes back once more at the end of the lesson.', fcAnswer: 'The answer', fcTurn: 'Turn over', fcYouWrote: 'You wrote', fcModel: 'One way to put it', fcGuessLabel: 'Your guess', fcGuessLine: 'Hold on to it. You’ll come back to it at the end of the lesson.', fcGuessBtn: 'Guess',
@@ -780,6 +781,7 @@ const STRINGS = {
     // Microlessen (een les in 3 tot 8 korte delen)
     partsLabel: 'Microlessen', partOf: (n, total) => `Microles ${n} van ${total}`, partOfTitle: (n, total, title) => `Microles ${n} van ${total}: ${title}`, partLine: (a, b) => `${a} van ${b}`,
     lessonGrown: (n) => `Deze les is uitgebreid: ${n} nieuwe ${n === 1 ? 'vraag' : 'vragen'}.`,
+    grownLevels: (list) => `Nieuwe vragen: ${list}.`, grownAt: (n, level) => `${n} in ${level}`,
     partGoTo: (n, title) => `Terug naar microles ${n}: ${title}`, partsDone: (done, total) => `${done} van ${total} microlessen klaar`, partsCount: (n) => `${n} microlessen`,
     reelAnswerFirst: 'Beantwoord eerst de vraag', reelNext: 'Verder', reelBack: 'Terug', deckPeek: 'Veeg de kaart naar links, of tik op Verder.',
     fcCount: (k, n) => `Vraag ${k} van ${n}`, fcWrong: 'Niet goed', fcWrongLive: 'Niet goed. Kies een ander antwoord.', fcWrongCheck: 'Niet goed. Pas je antwoord aan en controleer opnieuw.', fcRight: 'Goed', fcRightTry: (n) => `Goed, in poging ${n}`, fcWhy: 'Waarom', fcComesBack: 'Deze kaart komt aan het eind van de les nog één keer terug.', fcAnswer: 'Het antwoord', fcTurn: 'Draai om', fcYouWrote: 'Jij schreef', fcModel: 'Zo zou je het kunnen zeggen', fcGuessLabel: 'Jouw gok', fcGuessLine: 'Hou hem vast. Aan het eind van de les kom je erop terug.', fcGuessBtn: 'Gok',
diff --git a/src/ui/coursehome.js b/src/ui/coursehome.js
index 77277b5b1..4a98ad7ad 100644
--- a/src/ui/coursehome.js
+++ b/src/ui/coursehome.js
@@ -169,16 +169,18 @@ export function topicsSection(app, meta, model = pathModel(app.state, meta, app.
   return el;
 }
 
-// Under a topic's path: the levels whose lesson grew since he passed it. Which questions a lesson asks is in its
-// content, so the lines come when the module has loaded; a failed load leaves the path as it is.
+// Under a topic's path, one line: the levels whose lesson grew since he passed it, by the names under the stops.
+// Which questions a lesson asks is in its content, so the lines come when the module has loaded; a failed load
+// leaves the path as it is.
 function grownNotes(app, meta, notes) {
   const t = app.t;
   Promise.resolve().then(() => app.openModule(meta.subject, meta.id)).then((mod) => {
     for (const [holder, levels] of notes) {
-      holder.replaceChildren(...levels.map((id, k) => {
+      const list = levels.map((id, k) => {
         const n = newQuestions(app.state, meta.subject, mod.lessons.find((l) => l.id === id));
-        return n ? h('p', { class: 'lesson-grown muted small' }, `${t(`level_${k + 1}`)} \u00b7 ${t('lessonGrown', n)}`) : null;
-      }).filter(Boolean));
+        return n ? t('grownAt', n, t(`level_${k + 1}`)) : null;
+      }).filter(Boolean);
+      if (list.length) holder.replaceChildren(h('p', { class: 'lesson-grown muted small' }, t('grownLevels', list.join(', '))));
     }
   }).catch(() => {});
 }
diff --git a/tests/grown-ui.test.js b/tests/grown-ui.test.js
index 016f8a6c0..0929665f8 100644
--- a/tests/grown-ui.test.js
+++ b/tests/grown-ui.test.js
@@ -39,6 +39,7 @@ test('grown ui: the words, one and more, in both languages', () => {
   assert.equal(t('lessonGrown', 4), LINE(4));
   assert.equal(translator('en')('lessonGrown', 1), 'This lesson has grown: 1 new question.');
   assert.equal(translator('en')('lessonGrown', 4), 'This lesson has grown: 4 new questions.');
+  assert.equal(translator('en')('grownLevels', translator('en')('grownAt', 2, 'Basics')), 'New questions: 2 in Basics.');
 });
 
 test('grown ui: the first card says it, the next one does not', async () => {
@@ -88,10 +89,10 @@ test('grown ui: a lesson list of a module without topics carries the line under
   assert.equal(quiet.querySelector('.lesson-grown'), null);
 });
 
-test('grown ui: a topic module names the level under the topic path, and loads nothing when no lesson is passed', async () => {
+test('grown ui: a topic module names the levels under the topic path in one line, and loads nothing when no lesson is passed', async () => {
   const meta = MODULES.find((m) => m.id === 'eng.gridbasics');
   const real = await loadModule('eng', 'eng.gridbasics', 'nl');
-  const id = meta.topics[0].levels[0];
+  const [id, second] = meta.topics[0].levels;
   const ids = real.lessons.find((l) => l.id === id).recall.map((_, i) => `${id}#r${i}`);
   const state = defaultState();
   state.courses.eng.lessons = { [id]: { passed: 5 } };
@@ -100,7 +101,20 @@ test('grown ui: a topic module names the level under the topic path, and loads n
   const el = topicsSection(app, meta);
   await tick();
   const notes = [...el.querySelectorAll('.lesson-grown')].map((n) => n.textContent);
-  assert.deepEqual(notes, [`Basis · ${LINE(2)}`]);
+  assert.deepEqual(notes, ['Nieuwe vragen: 2 in Basis.']);
+  // Two levels of the topic grew: still one line.
+  const more = structuredClone(state);
+  more.courses.eng.lessons[second] = { passed: 6 };
+  const n2 = real.lessons.find((l) => l.id === second).recall.length;
+  for (let i = 0; i < n2 - 1; i++) more.courseReviews[`nl|${second}#r${i}`] = { box: 2, due: '2027-01-01', lesson: second, subject: 'eng' };
+  const both = topicsSection(fakeApp(more, real), meta);
+  await tick();
+  assert.deepEqual([...both.querySelectorAll('.lesson-grown')].map((n) => n.textContent), ['Nieuwe vragen: 2 in Basis, 1 in Werkkennis.']);
+  // A module that does not load leaves the path as it is, without an unhandled rejection.
+  const off = topicsSection({ ...fakeApp(state, real), openModule: () => Promise.reject(new Error('offline')) }, meta);
+  await tick();
+  assert.equal(off.querySelector('.lesson-grown'), null);
+  assert.ok(off.querySelector('.path-stop'));
 
   let loads = 0;
   const fresh = { ...fakeApp(defaultState(), real), openModule: () => { loads += 1; return Promise.resolve(real); } };
diff --git a/tests/grown.test.js b/tests/grown.test.js
index 1c148a065..2b5fb2caf 100644
--- a/tests/grown.test.js
+++ b/tests/grown.test.js
@@ -155,8 +155,10 @@ test('grown: stored data is untrusted and never breaks or invents a line', () =>
     assert.equal(newQuestions({ ...old, courseReviews: { ...old.courseReviews, [`nl|${ID}#r0`]: v } }, 'eng', newLesson), v && typeof v === 'object' && !Array.isArray(v) ? 4 : 5);
   }
   const state = passOld();
-  const rec = { ...recOf(state), passed: 'yes' };
-  assert.equal(count({ ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [ID]: rec } } } }), 0);
+  for (const passed of ['yes', 0, null, true]) {
+    const rec = { ...recOf(state), passed };
+    assert.equal(count({ ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [ID]: rec } } } }), 0);
+  }
   const junk = { ...recOf(state), parts: { two: { ts: 'x', ok: 1 }, redday: null } };
   assert.equal(count({ ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [ID]: junk } } } }), 4);
   assert.equal(newQuestions(state, 'eng', null), 0);
```
