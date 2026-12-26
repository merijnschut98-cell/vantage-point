// What the four subjects before World knowledge do, pinned before the subject lists became one list
// (The World design, step 1). Written and run against the old code first; it must pass unchanged after.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState, load, save, cleanTitles } = await import('../src/core/storage.js');
const { MODULES, shownSubjects } = await import('../src/content/courses/index.js');
const today = await import('../src/core/today.js');
const { homeSubject } = today;
const { shownTabs } = await import('../src/ui/subjectbar.js');
const { tourModel } = await import('../src/core/tour.js');
const { dueFor } = await import('../src/ui/flairui.js');
const { translator } = await import('../src/i18n.js');
const nl = (await import('../src/content/prompts.nl.js')).default;
const { mem } = await import('./fixtures/perf-gen.js');

const FOUR = ['eng', 'pm', 'speak', 'perf'];
const ON_SCREEN = ['speak', 'eng', 'pm', 'perf', 'world'];
const TODAY = '2026-12-23';
const NOW = Date.parse('2026-12-23T12:00:00Z');
const EMPTY = { lessons: {}, sessions: [], plans: [], prepped: [], medals: {}, checks: {}, tests: {}, seenIntros: [], seenLevels: [] };
const reload = (s) => { const b = mem(); save(b, s); return load(b); };

test('the four subjects are shown in the same orders, World knowledge after them', () => {
  assert.deepEqual(shownSubjects(), [...FOUR, 'world']);
  assert.deepEqual(shownTabs(), [['speak', 'mic'], ['eng', 'cog'], ['pm', 'route'], ['perf', 'gauge'], ['world', 'globe']]);
  // the start screen's subjects; its cards are checked where this version has them (the home screen is being rebuilt)
  assert.deepEqual(today.SUBJECTS, ON_SCREEN);
  if (today.startCards) assert.deepEqual(today.startCards(defaultState(), TODAY, nl, 'nl', NOW).map((c) => c.subject), ON_SCREEN);
  assert.deepEqual(tourModel(null).map((s) => s.id), ON_SCREEN);
  for (const s of ON_SCREEN) assert.equal(homeSubject({ subject: s }), s);
  assert.equal(homeSubject({ subject: 'nope' }), 'start');
});

test('each of the four has its empty course record, first and in order', () => {
  const s = defaultState();
  assert.deepEqual(Object.keys(s.courses).slice(0, 4), FOUR);
  for (const id of FOUR) assert.deepEqual(s.courses[id], EMPTY);
});

test('titles, the remembered subject and the plan draft are cleaned as before', () => {
  const titles = Object.fromEntries([...FOUR, 'junk', '__x'].map((k, i) => [k, { rank: 2, ts: i }]));
  assert.deepEqual(Object.keys(cleanTitles(titles)), FOUR);
  for (const subject of ['start', ...FOUR]) assert.equal(reload({ ...defaultState(), ui: { subject } }).ui.subject, subject);
  assert.equal('subject' in reload({ ...defaultState(), ui: { subject: 'junk' } }).ui, false);
  for (const subject of FOUR) {
    const planDraft = { subject, lessonId: `${subject}.x.y`, text: 'do it' };
    assert.deepEqual(reload({ ...defaultState(), ui: { planDraft } }).ui.planDraft, planDraft);
  }
  assert.equal('planDraft' in reload({ ...defaultState(), ui: { planDraft: { subject: 'junk', lessonId: 'a.b.c', text: 'x' } } }).ui, false);
});

test('waiting reviews are counted per subject and all together on the start screen', () => {
  const boxes = {};
  for (const subject of FOUR) {
    const m = MODULES.find((x) => x.subject === subject && x.lessons.length);
    boxes[`nl|${m.lessons[0]}#r0`] = { box: 1, due: '2020-01-01', lesson: m.lessons[0], subject, lang: 'nl' };
  }
  const app = { state: { ...defaultState(), courseReviews: boxes }, lang: 'nl', t: translator('nl'), today: () => TODAY, dueReviews: () => [1, 2] };
  assert.equal(dueFor(app, 'eng'), 1);
  assert.equal(dueFor(app, 'pm'), 1);
  assert.equal(dueFor(app, 'perf'), 1);
  assert.equal(dueFor(app, 'speak'), 3);
  assert.equal(dueFor(app, 'start'), 6);
});
