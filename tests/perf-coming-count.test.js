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

const TODAY = '2026-12-23';
// perf.data live, with 16 lessons in four topics of four levels.
const TOPICS = ['collect', 'trust', 'source', 'shape'].map((id) => ({ id, title: { en: id, nl: id }, levels: [1, 2, 3, 4].map((n) => `perf.data.${id}.${n}`) }));
const LESSONS = TOPICS.flatMap((t) => t.levels);
const dataLive = MODULES.map((m) => (m.id === 'perf.data' ? { ...m, coming: false, comingTopics: undefined, topics: TOPICS, lessons: LESSONS, questions: {} } : m));
const passed = (subject, ids) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])), sessions: [] } } });
const owned = (state, subject, modules) => courseSummary(state, subject, 'nl', TODAY, modules).tracks.map((x) => `${x.track} ${x.owned}/${x.total}`);

test('a learner who did nothing has walked none of the 116 lessons and stands at the first level', () => {
  assert.deepEqual(standing(defaultState(), 'perf'), { level: 0, lessonsDone: 0, lessonsTotal: 116 });
});

test('with one module live and passed, the level does not pass the modules still to come', () => {
  assert.deepEqual(standing(passed('perf', LESSONS), 'perf', dataLive), { level: 0, lessonsDone: 16, lessonsTotal: 116 });
});

test('a coming module is in neither the owned count nor the total of its track', () => {
  assert.deepEqual(owned(defaultState(), 'perf'), ['direction 0/0', 'data 0/1', 'people 0/0']);
  assert.deepEqual(owned(passed('perf', LESSONS), 'perf', dataLive), ['direction 0/0', 'data 1/1', 'people 0/0']);
});

test('eng and pm count as before', () => {
  const basis = (subject) => MODULES.filter((m) => m.subject === subject).flatMap((m) => (topicsOf(m) || []).map((t) => t.levels[0]).filter(Boolean));
  const all = (subject) => MODULES.filter((m) => m.subject === subject).flatMap((m) => m.lessons);
  const pins = {eng: [[{level: 0, lessonsDone: 0, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']], [{level: 1, lessonsDone: 112, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']], [{level: 3, lessonsDone: 448, lessonsTotal: 448}, ['basics 0/12', 'discrete 0/5', 'grid 0/5', 'it 0/4']]], pm: [[{level: 0, lessonsDone: 0, lessonsTotal: 320}, ['project 0/16', 'agile 0/4']], [{level: 1, lessonsDone: 80, lessonsTotal: 320}, ['project 0/16', 'agile 0/4']], [{level: 3, lessonsDone: 320, lessonsTotal: 320}, ['project 0/16', 'agile 0/4']]]};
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

test('Progress counts only the open module of Performance, none of it owned', () => {
  const text = progressText();
  assert.match(text, /0\/1/);
  assert.doesNotMatch(text, /[1-9]\/\d|0\/0/);
  assert.doesNotMatch(text, /Er is nog geen module open\./);
});

test('Progress says so where a subject has no module open (the state after a rollback)', () => {
  const at = MODULES.findIndex((m) => m.id === 'perf.data');
  const real = MODULES[at];
  MODULES[at] = { ...real, coming: true, topics: [], lessons: [], questions: {} };
  try {
    const text = progressText();
    assert.doesNotMatch(text, /[1-9]\/\d|0\/0/);
    assert.match(text, /Er is nog geen module open\./);
  } finally { MODULES[at] = real; }
});
