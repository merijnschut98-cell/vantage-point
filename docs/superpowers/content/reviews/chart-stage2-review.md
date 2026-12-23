# Review: chart component, stage 2, Tasks 7 to 9 (chart-stage2, 0d0aa801)

**Overall: not ready to merge yet. 0 Critical, 2 Important, 3 Minor.** The code does what the plan asks. One screen fault needs a one-line fix, and most of the new guards have no test. No live question has a chart yet, so nothing breaks today; fix both before the first writer uses the field.

## Findings

### Important

**I1. After a card with the chart fold open, the next question opens scrolled down.** `src/ui/flashquiz.js:227` (`draw`)
- Failure: on the back of a card, open "Bekijk de grafiek nog eens", scroll down and tap Verder. `draw()` puts in the next question but keeps the scroll position of the card. Measured with the "choose" sample: at 320x640 the next question's text ends 118 px above the top edge of the card, so the learner sees half a chart and A to D without the question. At 390x844 most of the text is cut off. The same card without a chart did not scroll in this measurement. The missing reset is older, but the fold makes long backs normal.
- Fix: in `draw()`, right after `host.replaceChildren(face);`:
  ```js
  for (const sel of ['.reel-card', '.reel']) { const n = typeof host.closest === 'function' ? host.closest(sel) : null; if (n) n.scrollTop = 0; }
  ```
  Tried in a copy: the question is at the top at both widths; `flashquiz` and `chartquiz` tests pass.

**I2. Most new guards can be removed without a failing test.** `tests/chartquestion.test.js`, `tests/chartquiz.test.js`, `tests/practicetest.test.js:863`
- Failure: 17 breaks in the code, plus the one style rule, were put in together. `npm test` still gave 0 failures and the validator still passed. Not covered:
  - Checks: a `num` question with a chart; a mark that holds the answer; panel titles read in the other language; a broken chart that is skipped; equal options.
  - Wiring: `checkLessonCharts` called by `checkModulePictures`, and its look at practice questions; the Dutch bank; reuse of a practice question's chart; `checkModuleBank` and `bankProblems` passing the pictures on.
  - Screens: letters in order for `all` in the series; the chart on the back of a card (only `e2e/chart.mjs` sees that one); a lesson loading the file for a chart question only; `withCharts` in the practice test (the test looks for a card, not for a chart); a picture that is not a chart; the filter on the examples for the model.
- Fix: add the file in the appendix as `tests/chartguards.test.js` (8 tests, all pass on the current code). In `tests/practicetest.test.js`, after the line `assert.ok(good.root.querySelector('.quiz-card'));`, add:
  ```js
  const only = await run(withChart.filter((b) => b.chart), async () => ({ 'pm.plan.x': CHARTS.fore }));
  assert.ok(only.root.querySelector('.quiz-card svg.chart-svg'), 'the chart is on the question');
  ```
  With these, each of the 17 code breaks fails a test. The style rule stays a matter for the screenshots.

### Minor

**M1. The validator accepts letters in the wrong order.** `src/core/chart.js:256-259`
- Failure: options C, A, D, B pass, and so do panels drawn as C, B, A, D. Panel titles that are A/B in English and B/A in Dutch pass too; then the right letter differs per language for the same drawing.
- Fix: after the two letter checks:
  ```js
  const inOrder = (xs) => xs.join() === [...xs].sort().join();
  if (letters.length && !(inOrder(letters) && inOrder(names.filter((x) => LETTER.test(x))))) errs.push(`${at}: the letters go in order, in the options and in the panels`);
  ```

**M2. "Grafiek A" or "Chart A" as an option escapes every letter rule.** `src/core/chart.js:239-241`
- Failure: with options "Chart A", "Chart B", "Chart C", "Chart E" there is no error, although there is no panel E, and in the repeat series the options are shuffled. A `match` question with A, B, E on the left is not checked against the panels either.
- Fix: in `checkChartQuestion`, refuse an option that is a word plus one letter: `for (const o of q.options || []) if (/^(chart|grafiek|panel|paneel) [A-Z]$/i.test(o)) errs.push(`${at}: write option "${o}" as the letter alone`);`. For `match`, take the letters from `(q.pairs || []).map((p) => p[0])` as well.

**M3. A chart id of another module passes when it is a key in this module's file.** `src/core/chart.js:249-250`
- Failure: `chart: 'other.mod.c'` gives no error if the picture file has that key. It works on screen, but it breaks the rule `<moduleId>.<name>` that lesson pictures do follow.
- Fix: in `checkModulePictures` (`src/content/courses/validate.js:982`), report every key of `pictures` whose `kind` is `chart` and that does not start with `${moduleId}.`.

## The eight questions

1. **Plan.** Tasks 7 and 8 and the code of Task 9 are met. `CACHE` is still v769: the integrator raises it at the push (Task 9, step 5). The deviations are justified: the answer check also runs when the options are letters and per right option of `all`; the count on the trail uses the same filtered list as the series; the fold has normal weight; the browser check covers four forms, the review and the back.
2. **Forms and loading.** Played in a copy with charts in `pm.measure` and the reel switched on for that module (live, only `eng.gridbasics` uses the reel): a lesson in the reel (`match` and "choose"), the repeat series, a topic test and its review. The chart is there before the answer and in a fold after it. A test with the service worker, offline after the first visit: works. Picture file blocked: the test shows the connection note, and a new tap loads it. The lesson goes on without its chart questions, and opening it again loads the file. An unknown id leaves the question out. A test stores no half-finished attempt; the same attempt draws the same questions again.
3. **Leaks.** None found in the drawing, label, hidden text, fold or attributes. The label is neutral. Letters stay in order, apart from M1 and M2. A series or line name that equals the answer is not refused; that is needed for reading questions, so it stays with the content reviewer.
4. **Validator.** Refuses an unknown id, another kind of picture, `gap` and `num`, pre and recall, a missing picture file, a different chart in the other language, and reused values; also in a bank run through the real command. Gaps: M1 to M3.
5. **Phone and accessibility.** Looked at pictures at 320 and 390 px, light and dark, and high contrast. No sideways scroll, also at 195 px wide (as at 200 percent zoom). Options are 44 px or more, chart text 12 px or more. Reading order: question, chart label, numbers, options. The fold opens with the keyboard and has a visible focus ring. Only fault: I1. On 320x640 a "choose" card needs scrolling to reach B to D, and a three-panel chart much more; writers should prefer small charts in questions.
6. **Start-up.** No new file under `src/`; both chart files are in `SHELL`. The chart code (32 kB) loads at start, but it did already in stage 1, through `lesson.js`. The data loads only for a lesson or a bank that has a chart or picture.
7. **Security.** Text goes in through `textContent` and `setAttribute` only. Nothing from storage reaches the chart: a stored extra test with `chart` or `chartPic` is dropped, and model output keeps only known fields.
8. **Tests.** See I2.

## Not checked

A real phone, Safari or Firefox, a real screen reader, a full `best`, `all` or `order` chart question inside a lesson (only on their own screens), and the comparison of 16,022 existing questions (not repeated). The older lesson flow outside the reel was read, not played. `e2e/micro.mjs` and `e2e/smoke.mjs` were not run. The full `npm test` was run only on the copy with the breaks, not on the clean branch.

## Appendix: `tests/chartguards.test.js`

```js
// Guards of the chart questions that the other two files leave open.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { CHARTS } from './fixtures/charts.js';
import { meta, lessons, bankEn, bankNl, blueprint } from './fixtures/bank/tiny.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { checkChartQuestion, withCharts } from '../src/core/chart.js';
import { checkModulePictures, checkQuestion } from '../src/content/courses/validate.js';
import { checkBank, checkModuleBank } from '../src/content/courses/validatebank.js';
import { buildGenRequest } from '../src/core/testgen.js';

installFakeDom();
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const pictures = { 'm.x.cut': CHARTS.mislead, 'm.x.fore': CHARTS.fore, 'm.x.table': { kind: 'table' } };
const q = { q: 'x', why: 'w', options: ['a1', 'b1', 'c1', 'd1'], answer: 'a1', chart: 'm.x.cut' };
const errs = (x, lang = 'en', pics = pictures) => { const out = []; checkChartQuestion(x, pics, lang, 'q', out); return out; };
const banks = (chart) => [bankEn, bankNl].map((b) => { const c = structuredClone(b); c.items.find((x) => x.id === 'b1').chart = chart; return c; });

test('a num question has no chart; a mark may not hold the answer; panels are read in the own language', () => {
  assert.deepEqual(errs({ kind: 'num', q: 'x', number: 1, chart: 'm.x.cut' }), ['q: a num question may not have a chart']);
  const mark = CHARTS.fore.marks[0].label.en;
  assert.equal(errs({ ...q, options: [mark, 'b', 'c', 'd'], answer: mark, chart: 'm.x.fore' }).length, 1);
  const pic = structuredClone(CHARTS.choose);
  pic.panels[3].title.nl = 'X';
  assert.deepEqual(errs({ ...q, options: ['A', 'B', 'C', 'D'], answer: 'A' }, 'nl', { 'm.x.cut': pic }), ['q: option D has no panel titled D']);
  assert.deepEqual(errs(q, 'en', { 'm.x.cut': { kind: 'chart' } }), [], 'a broken chart is reported with its file, and nothing throws');
});
test('two options that are the same are refused with a chart too', () => {
  const out = []; checkQuestion({ ...q, options: ['a1', 'b1', 'b1'] }, 'q', out);
  assert.deepEqual(out, ['q: options must be distinct']);
});
test('the module check looks at the practice questions of both languages, also without a picture file', () => {
  const mod = (chart) => ({ lessons: [{ id: 'm.x.a', teach: ['t'], practice: [{ ...q, chart }] }] });
  for (const pics of [pictures, null]) assert.equal(checkModulePictures(mod('m.x.none'), mod('m.x.none'), pics, 'm.x').filter((e) => e.includes('is not a chart in the module')).length, 2);
});
test('the bank check looks at both languages, at the charts of practice questions, and gets the pictures', async () => {
  const [en, nl] = banks('m.x.cut');
  const ls = structuredClone(lessons);
  for (const l of ['en', 'nl']) ls[l][0].practice = [{ ...q }];
  assert.equal(checkBank(en, nl, blueprint, meta, ls, pictures).errors.filter((e) => e.includes('which the lesson shows')).length, 2);
  const r = await checkModuleBank(meta, async (w) => ({ en, nl, blueprint })[w], async (l) => lessons[l], pictures);
  assert.deepEqual(r.errors, []);
  assert.match(readFileSync(new URL('../src/content/courses/validatebank.js', import.meta.url), 'utf8'), /\? await loadPictures\(meta\.id\) : null\)/);
});
test('a chart item is not an example for the model', () => {
  const [en] = banks('m.x.cut');
  for (const b of en.items) b.chart = 'm.x.cut';
  const topicId = en.items[0].topic;
  const body = JSON.parse(buildGenRequest({ meta, topicId, lessons: lessons.en, blueprint, bank: en, lang: 'en', model: 'x' }).messages[0].content);
  assert.deepEqual(body.exemplars, []);
});
test('withCharts leaves out a picture that is not a chart', () => assert.deepEqual(withCharts([{ ...q, chart: 'm.x.table' }], pictures), []));
test('the card: letters of a select-all stay in order in the series, and the back has the chart', async () => {
  const all = { id: 'm.x#c1', q: 'x', why: 'w', kind: 'all', options: ['A', 'B', 'C', 'D'], answers: ['A', 'C'], chart: 'c', chartPic: CHARTS.choose };
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), today: () => '2026-12-22' };
  const box = document.createElement('div');
  renderFlashQuiz(app, { questions: [all], series: true, onDone() {} }, box);
  assert.deepEqual([...box.querySelectorAll('.opt-text')].map((b) => b.textContent), ['A', 'B', 'C', 'D']);
  box.querySelectorAll('.opt')[0].click(); box.querySelectorAll('.opt')[2].click(); box.querySelector('.quiz-check').click();
  await new Promise((r) => setTimeout(r, 500));
  assert.ok(box.querySelector('.fc-back .chart-again'));
});
test('a lesson with a chart only in a question loads the picture file', () => {
  assert.match(readFileSync(new URL('../src/ui/lesson.js', import.meta.url), 'utf8'), /\(lesson\.practice \|\| \[\]\)\.some\(hasChart\) \? loadPictures\(/);
});
```


## Re-review 1 (fdf4b186, 23 Dec)

**Ready to merge.** 0 Critical, 0 Important, 3 Minor open. None of them blocks the merge.

### What was checked

- **I1 is fixed.** Played in Chromium at 320x640, in a copy, with and without the new line: a reel lesson with two long questions without a chart, a typed gap, two chart questions and a short one, then the repeat series. Each time the back was scrolled to its end first.
  - Without the line, the next question's text started 28 to 637 px above the top of the card, also for questions without a chart. With it, every next choice question opens at its top, after a tap, a swipe, the arrow key and Enter on Verder, and with reduced motion.
  - The back still opens at its top with focus on its title.
  - The reset does not move focus. After Verder by tap or Enter, focus falls to the page body. That is the same without the line, so it is older than this commit (see R2).
  - A typed gap takes focus itself and scrolls to its field when the stem is longer than the card. No gap question in the content is typed (182 of 182 have choices), so nothing to do.
- **I2 is fixed**, with one weak spot (R1). The scroll test checks behaviour: it fails when the line is taken out.
- **Validator.** No false alarm: the validator passes on the merged tree. No live chart exists yet, so the id rule was also run on the 17 picture drafts in `docs/superpowers/content/drafts`: 0 errors. The texts are clear and name the option or the id.
- **Merge.** `git merge-tree` with `claude/improvisation-practice-game-voon91` is clean (tree b5f44b63).

### Open

**R1 (Minor). Two new tests read the source text and break under a harmless refactor.** `tests/chartguards.test.js:46` and `:66-68` match the exact wording of `validatebank.js` and `lesson.js`. (The appendix of this review proposed them, so this is not the author's fault.) Replacement, run in a copy: all 9 pass, and each of the two new ones fails when its `loadPictures` call is taken out. Delete line 46 and the last test, delete the `readFileSync` import, add `bankProblems` to the import from `validatebank.js`, and add:

```js
import { MODULES, loadPictures, normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, sampleModule } from './fixtures/micro-sample.js';
// after the import of renderFlashQuiz:
const { renderLesson } = await import('../src/ui/lesson.js');

test('the bank command reads the picture file of the module', async () => {
  const id = 'eng.power';
  const pics = await loadPictures(id);
  const files = await Promise.all(['en', 'nl'].map(async (l) => (await import(`../src/content/courses/banks/${id}.${l}.js`)).default));
  const items = files.map((f) => f.items.find((x) => !x.kind || x.kind === 'mc'));
  pics[`${id}.guard`] = CHARTS.mislead;
  for (const x of items) x.chart = `${id}.guard`;
  try {
    assert.deepEqual((await bankProblems(MODULES.find((m) => m.id === id))).filter((e) => e.includes('is not a chart in the module')), []);
  } finally { delete pics[`${id}.guard`]; for (const x of items) delete x.chart; }
});
test('a lesson with a chart only in a question loads the picture file', async () => {
  const id = 'eng.power';
  const pics = await loadPictures(id);
  pics[`${id}.guard`] = CHARTS.fore;
  const mod = normaliseModule(sampleModule('nl', (l) => { delete l.pre; l.practice[0].chart = `${id}.guard`; l.parts[0].ask = ['c0']; }));
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-22', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModule: async () => mod, openModuleTerms: async () => mod, startSayIt() {} };
  const root = document.createElement('div');
  const stop = renderLesson(app, { subject: 'eng', moduleId: id, lessonId: LESSON_ID }, root);
  try {
    await new Promise((r) => setTimeout(r, 50));
    for (let i = 0; i < 6 && !root.querySelector('.quiz-card'); i += 1) [...root.querySelectorAll('.btn-primary')].at(-1).click();
    assert.ok(root.querySelector('.quiz-card svg.chart-svg'), 'the question is asked, with its chart');
  } finally { delete pics[`${id}.guard`]; if (typeof stop === 'function') stop(); }
});
```

**R2 (Minor, older than this commit). After Verder, a keyboard or screen reader user is on the page body, and the new question is not announced.** The Verder button is hidden while it has focus; the next Tab usually leaves the page. For a separate task, not for this merge. Proposal, not tried: in `next()` in `src/ui/flashquiz.js`, after `fire(onFace, { face: 'front' });`:

```js
const a = typeof document !== 'undefined' ? document.activeElement : null;
const head = host.querySelector('.quiz-q');
if (head && typeof head.focus === 'function' && (!a || a === document.body || a.closest?.('[hidden]'))) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
```

**R3 (Minor, older than this commit). A part with only chart questions breaks when the picture file does not load.** In the lesson flow outside the reel, `renderQuiz` then gets an empty list and throws ("Cannot use 'in' operator to search for 'guess' in undefined"; seen in a test with the load taken out). No content does this yet. The second writing rule below prevents it.

### Decision on the large chart: a writing rule, no code

The height comes from the number of panels, so code cannot solve it. Measured at 320 px: one panel 201 to 259 px, two panels with two bars each 205 px, four small panels A to D 260 px. Those leave the first option on the screen. Two line panels are 382 px, three panels 378 to 595 px, six small ones 370 px; the options then start below the screen. Moving the instruction above the chart would save one line and leave the scrolling.

Add to `docs/superpowers/content/writing-checklist.md`, at the end of the list "Lessons with charts":

```
18. **A chart in a question is small:** one panel, or two panels with at most two bars each, or the four small panels A to D (`small: true`). Three panels, or two panels with lines or columns, belong in the lesson text; for a question, take the one panel that it is about.
19. **Every part of a lesson has at least one question without a chart,** so the part still works when the chart does not load.
```

In rule 8 of that list, after the merge, replace "Until charts work inside questions, the stem gives the numbers itself." with "The question names its chart with `chart: '<moduleId>.<name>'`."

### Not checked

A real phone, Safari, a real screen reader. The author's green runs (`npm test`, e2e) were not repeated.
