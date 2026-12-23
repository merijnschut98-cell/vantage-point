// The quiet line of a lesson that grew, on the screens: the lesson's first card and the module's lesson list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { applyPart, partQuiz } from '../src/core/course.js';
import { translator } from '../src/i18n.js';
import { normaliseModule, MODULES, loadModule } from '../src/content/courses/index.js';
import { LESSON_ID, PART_IDS, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson } = await import('../src/ui/lesson.js');
const { lessonList, topicsSection } = await import('../src/ui/coursehome.js');

const tick = () => new Promise((r) => setTimeout(r, 0));
const mod = normaliseModule(sampleModule('nl'));
const lesson = mod.lessons[0];
const t = translator('nl');
const params = { subject: 'eng', moduleId: 'eng.sample', lessonId: LESSON_ID };
const LINE = (n) => (n === 1 ? 'Deze les is uitgebreid: 1 nieuwe vraag.' : `Deze les is uitgebreid: ${n} nieuwe vragen.`);

// Passed, with a box for each recall question but the last `missing`, and no parts (as before a split).
const passed = (missing, ids = lesson.recall.map((_, i) => `${LESSON_ID}#r${i}`)) => {
  const s = defaultState();
  s.courses.eng.lessons = { [LESSON_ID]: { passed: 5, read: 5 } };
  s.courseReviews = Object.fromEntries(ids.slice(0, ids.length - missing).map((id) => [`nl|${id}`, { box: 2, due: '2027-01-01', lesson: LESSON_ID, subject: 'eng' }]));
  return s;
};
const fakeApp = (state, module = mod) => ({
  t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-23', go() {}, setSubject() {}, startSayIt() {},
  setState(s) { this.state = s; },
  openModule: () => Promise.resolve(module), openModuleTerms: () => Promise.resolve(module),
});
const open = async (state) => { const app = fakeApp(state); const root = document.createElement('div'); renderLesson(app, params, root); await tick(); return { app, root }; };
const line = (root) => root.querySelector('.lesson-grown')?.textContent ?? null;

test('grown ui: the words, one and more, in both languages', () => {
  assert.equal(t('lessonGrown', 1), LINE(1));
  assert.equal(t('lessonGrown', 4), LINE(4));
  assert.equal(translator('en')('lessonGrown', 1), 'This lesson has grown: 1 new question.');
  assert.equal(translator('en')('lessonGrown', 4), 'This lesson has grown: 4 new questions.');
  assert.equal(translator('en')('grownLevels', translator('en')('grownAt', 2, 'Basics')), 'New questions: 2 in Basics.');
});

test('grown ui: the first card says it, the next one does not', async () => {
  const { root } = await open(passed(2));
  assert.equal(line(root), LINE(2));
  assert.ok(root.querySelector('.pre-card'));
  root.querySelector('.opt').click();
  await tick();
  assert.equal(line(root), LINE(2), 'the guess is still the first card');
  [...root.querySelectorAll('.btn-primary')].at(-1).click();
  await tick();
  assert.equal(line(root), null);
});

test('grown ui: no line for a lesson passed with every question, or not passed', async () => {
  assert.equal(line((await open(passed(0))).root), null);
  assert.equal(line((await open(defaultState())).root), null);
});

test('grown ui: showing it changes nothing but the last opened mark', async () => {
  const state = passed(2);
  const { app } = await open(state);
  const { opened, ...rec } = app.state.courses.eng.lessons[LESSON_ID];
  assert.ok(opened);
  assert.deepEqual(rec, state.courses.eng.lessons[LESSON_ID]);
  assert.deepEqual(app.state.courseReviews, state.courseReviews);
  assert.equal(app.state.xp, state.xp);
});

test('grown ui: it is gone once every micro lesson has been done again', async () => {
  let state = passed(2);
  lesson.parts.forEach((p, i) => {
    state = applyPart(state, { subject: 'eng', lessonId: LESSON_ID, partId: p.id, partIds: PART_IDS, lang: 'nl', firstTry: Object.fromEntries(partQuiz(lesson, i).map((x) => [x.id, true])) }, '2026-12-23', 100 + i).state;
  });
  assert.equal(line((await open(state)).root), null);
});

test('grown ui: a lesson list of a module without topics carries the line under the title', async () => {
  const meta = { id: 'eng.sample', subject: 'eng', lessons: [LESSON_ID], parts: { [LESSON_ID]: PART_IDS } };
  const list = lessonList(fakeApp(passed(1)), meta);
  await tick();
  const row = list.querySelector('.lesson-row');
  assert.equal(row.querySelector('.lesson-grown').textContent, LINE(1));
  assert.ok(row.textContent.startsWith(lesson.title));
  const quiet = lessonList(fakeApp(passed(0)), meta);
  await tick();
  assert.equal(quiet.querySelector('.lesson-grown'), null);
});

test('grown ui: a topic module names the levels under the topic path in one line, and loads nothing when no lesson is passed', async () => {
  const meta = MODULES.find((m) => m.id === 'eng.gridbasics');
  const real = await loadModule('eng', 'eng.gridbasics', 'nl');
  const [id, second] = meta.topics[0].levels;
  const ids = real.lessons.find((l) => l.id === id).recall.map((_, i) => `${id}#r${i}`);
  const state = defaultState();
  state.courses.eng.lessons = { [id]: { passed: 5 } };
  state.courseReviews = Object.fromEntries(ids.slice(0, -2).map((x) => [`nl|${x}`, { box: 2, due: '2027-01-01', lesson: id, subject: 'eng' }]));
  const app = fakeApp(state, real);
  const el = topicsSection(app, meta);
  await tick();
  const notes = [...el.querySelectorAll('.lesson-grown')].map((n) => n.textContent);
  assert.deepEqual(notes, ['Nieuwe vragen: 2 in Basis.']);
  // Two levels of the topic grew: still one line.
  const more = structuredClone(state);
  more.courses.eng.lessons[second] = { passed: 6 };
  const n2 = real.lessons.find((l) => l.id === second).recall.length;
  for (let i = 0; i < n2 - 1; i++) more.courseReviews[`nl|${second}#r${i}`] = { box: 2, due: '2027-01-01', lesson: second, subject: 'eng' };
  const both = topicsSection(fakeApp(more, real), meta);
  await tick();
  assert.deepEqual([...both.querySelectorAll('.lesson-grown')].map((n) => n.textContent), ['Nieuwe vragen: 2 in Basis, 1 in Werkkennis.']);
  // A module that does not load leaves the path as it is, without an unhandled rejection.
  const off = topicsSection({ ...fakeApp(state, real), openModule: () => Promise.reject(new Error('offline')) }, meta);
  await tick();
  assert.equal(off.querySelector('.lesson-grown'), null);
  assert.ok(off.querySelector('.path-stop'));

  let loads = 0;
  const fresh = { ...fakeApp(defaultState(), real), openModule: () => { loads += 1; return Promise.resolve(real); } };
  topicsSection(fresh, meta);
  await tick();
  assert.equal(loads, 0);
});
