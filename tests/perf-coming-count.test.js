// Perf wiring plan, F11: a module still to come is never counted as walked or owned (the mountain on the
// course home and "Modules you own" on Progress). Subjects without such a module count as before.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { MODULES, topicsOf } from '../src/content/courses/index.js';
import { defaultState } from '../src/core/storage.js';
import { courseSummary } from '../src/core/course.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { standing } = await import('../src/ui/standing.js');
const { renderProgress } = await import('../src/ui/progress.js');
const { titleNextLine } = await import('../src/ui/flairui.js');

const TODAY = '2026-12-23';
// perf.data live, with 16 lessons in four topics of four levels.
const TOPICS = ['collect', 'trust', 'source', 'shape'].map((id) => ({ id, title: { en: id, nl: id }, levels: [1, 2, 3, 4].map((n) => `perf.data.${id}.${n}`) }));
const LESSONS = TOPICS.flatMap((t) => t.levels);
// Performance as it was at R1, with every module but perf.data still to come: the cases that need exactly one open module.
const R1 = MODULES.map((m) => (m.subject === 'perf' && m.id !== 'perf.data' && !m.coming ? { ...m, coming: true, topics: [], lessons: [], questions: {}, comingTopics: m.topics.map(({ id, title }) => ({ id, title })) } : m));
const dataLive = R1.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: TOPICS, lessons: LESSONS, questions: {} } : m));
const passed = (subject, ids) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])), sessions: [] } } });
const owned = (state, subject, modules) => courseSummary(state, subject, 'nl', TODAY, modules).tracks.map((x) => `${x.track} ${x.owned}/${x.total}`);

test('a learner who did nothing has walked none of the 116 lessons and stands at the first level', () => {
  assert.deepEqual(standing(defaultState(), 'perf'), { level: 0, lessonsDone: 0, lessonsTotal: 116 });
});

test('with one module live and passed, the level does not pass the modules still to come', () => {
  assert.deepEqual(standing(passed('perf', LESSONS), 'perf', dataLive), { level: 0, lessonsDone: 16, lessonsTotal: 116 });
});

test('a coming module is in neither the owned count nor the total of its track', () => {
  assert.deepEqual(owned(defaultState(), 'perf'), ['direction 0/2', 'data 0/3', 'people 0/3']);
  assert.deepEqual(owned(passed('perf', LESSONS), 'perf', dataLive), ['direction 0/0', 'data 1/1', 'people 0/0']);
});

test('eng and pm count as before', () => {
  const basis = (subject) => MODULES.filter((m) => m.subject === subject).flatMap((m) => (topicsOf(m) || []).map((t) => t.levels[0]).filter(Boolean));
  const all = (subject) => MODULES.filter((m) => m.subject === subject).flatMap((m) => m.lessons);
  const pins = {eng: [[{level: 0, lessonsDone: 0, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']], [{level: 1, lessonsDone: 112, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']], [{level: 3, lessonsDone: 448, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']]], pm: [[{level: 0, lessonsDone: 0, lessonsTotal: 304}, ['project 0/15', 'agile 0/4']], [{level: 1, lessonsDone: 76, lessonsTotal: 304}, ['project 0/15', 'agile 0/4']], [{level: 3, lessonsDone: 304, lessonsTotal: 304}, ['project 0/15', 'agile 0/4']]]}; // W1 and W2: eight lessons left pm.perform W5 and W6: two more each. W7: the last two, and the module itself.
  for (const subject of ['eng', 'pm']) {
    const got = [defaultState(), passed(subject, basis(subject)), passed(subject, all(subject))]
      .map((s) => [standing(s, subject), owned(s, subject)]);
    assert.deepEqual(got, pins[subject], subject);
  }
});

const progressText = () => {
  const root = document.createElement('main');
  renderProgress({ state: defaultState(), subject: 'perf', lang: 'nl', t: translator('nl'), today: () => TODAY, go() {}, setSubject() {}, toast() {} }, {}, root);
  return root.textContent;
};

test('Progress counts only the open modules of Performance, none of them owned', () => {
  const text = progressText();
  assert.match(text, /Richting0\/2Data0\/3/);
  assert.doesNotMatch(text, /[1-9]\/\d|0\/0/);
  assert.doesNotMatch(text, /Er is nog geen module open\./);
});

test('Progress says so where a subject has no module open (the state after a rollback)', () => {
  const open = MODULES.map((m, i) => [i, m]).filter(([, m]) => m.subject === 'perf' && !m.coming);
  for (const [i, m] of open) MODULES[i] = { ...m, coming: true, topics: [], lessons: [], questions: {} };
  try {
    const text = progressText();
    assert.doesNotMatch(text, /[1-9]\/\d|0\/0/);
    assert.match(text, /Er is nog geen module open\./);
  } finally { for (const [i, m] of open) MODULES[i] = m; }
});

test('the title card never asks for levels or medals the open modules cannot give', () => {
  const line = (state, modules, subject = 'perf', lang = 'nl') => titleNextLine(translator(lang), state, subject, Date.now(), modules);
  const allComing = MODULES.map((m) => (m.subject === 'perf' ? { ...m, coming: true, comingTopics: m.comingTopics || [{ id: 'x', title: { en: 'x', nl: 'x' } }], topics: [], lessons: [] } : m));
  // Nothing open: no count.
  assert.equal(line(defaultState(), allComing), 'Volgende titel: Leerling. Die kun je halen als er meer modules open zijn.');
  assert.equal(line(defaultState(), allComing, 'perf', 'en'), 'Next title: Apprentice. You can earn it once more modules are open.');
  // One module of 16 lessons open: the first two titles are within reach, the third is not.
  assert.equal(line(defaultState(), dataLive), 'Nog 1 niveau tot Leerling');
  assert.equal(line(passed('perf', LESSONS.slice(0, 5)), dataLive), 'Nog 7 niveaus en 1 bronzen medaille tot Gezel');
  assert.match(line(passed('perf', LESSONS), dataLive), /^Volgende titel: Vakman\. /);
  // Enough lessons open but too few modules for the medals: also later.
  const wide = R1.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: undefined, lessons: Array.from({ length: 200 }, (_, i) => `perf.data.x${i}`), questions: {} } : m));
  assert.match(line({ ...defaultState(), titles: { perf: { rank: 2, ts: 1 } } }, wide), /^Volgende titel: Vakman\. /);
  // Subjects with every module open keep their count at every rank.
  for (const subject of ['eng', 'pm']) for (const rank of [0, 1, 2, 3]) assert.match(line({ ...defaultState(), titles: rank ? { [subject]: { rank, ts: 1 } } : {} }, MODULES, subject), /^Nog \d+ niveaus? /, `${subject} ${rank}`);
});
