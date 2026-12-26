// Where you stand in a subject: passed of all lessons, and the level.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES, topicsOf } from '../src/content/courses/index.js';

installFakeDom();
const { standing } = await import('../src/ui/standing.js');

const withPassed = (subject, ids) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])), sessions: [] } } });
const mods = (subject) => MODULES.filter((m) => m.subject === subject);
const levelIds = (subject, i) => mods(subject).flatMap((m) => (topicsOf(m) || []).map((tp) => tp.levels[i]).filter(Boolean));

test('an empty state stands at level 0 with nothing walked', () => {
  const s = standing(defaultState(), 'eng');
  assert.equal(s.level, 0);
  assert.equal(s.lessonsDone, 0);
});

test('every Basis lesson passed stands at level 1; Basis and Werkkennis at 2', () => {
  assert.equal(standing(withPassed('eng', levelIds('eng', 0)), 'eng').level, 1);
  assert.equal(standing(withPassed('eng', [...levelIds('eng', 0), ...levelIds('eng', 1)]), 'eng').level, 2);
});

test('one Basis lesson missing keeps the level at 0', () => {
  assert.equal(standing(withPassed('eng', levelIds('eng', 0).slice(1)), 'eng').level, 0);
});

test('every lesson passed: level 3 and done equals total', () => {
  const all = mods('pm').flatMap((m) => m.lessons);
  const s = standing(withPassed('pm', all), 'pm');
  assert.equal(s.level, 3);
  assert.equal(s.lessonsDone, s.lessonsTotal);
});

test('lessonsTotal is the number of lessons of the subject in the course index', () => {
  for (const sub of ['eng', 'pm']) assert.equal(standing(defaultState(), sub).lessonsTotal, mods(sub).reduce((n, m) => n + m.lessons.length, 0));
});
