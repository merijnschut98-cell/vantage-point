// Look Task 6: where you stand on the mountain.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES, topicsOf } from '../src/content/courses/index.js';
import { translator } from '../src/i18n.js';
import { ROUTE } from '../src/ui/lessonview.js';

installFakeDom();
const { standing, standingPanel, routePoint } = await import('../src/ui/standing.js');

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

test('the four dots lie on the route, start to summit, spread by distance', () => {
  assert.deepEqual(routePoint(0), ROUTE[0]);
  assert.deepEqual(routePoint(1), ROUTE[ROUTE.length - 1]);
  const xs = [0, 1, 2, 3].map((i) => routePoint(i / 3)[0]);
  assert.ok(xs.every((x, i) => i === 0 || x > xs[i - 1] + 0.05), 'evenly climbing, never on top of each other');
});

test('the panel has four dots and labels, one current, and the line from state', () => {
  const t = translator('en');
  const st = withPassed('eng', levelIds('eng', 0));
  const el = standingPanel({ t, state: st }, 'eng');
  assert.equal(el.querySelectorAll('.stand-dot').length, 4);
  assert.equal(el.querySelectorAll('.stand-dot.now').length, 1);
  assert.equal(el.querySelectorAll('.stand-dot.past').length, 1);
  assert.equal(el.querySelectorAll('.stand-label').length, 4);
  const n = standing(st, 'eng');
  assert.match(el.querySelector('.stand-line').textContent, new RegExp(`Working knowledge in Engineering. ${n.lessonsDone} of ${n.lessonsTotal} lessons walked`));
  assert.equal(el.querySelector('img').getAttribute('alt'), '');
});

test('standLine exists in both languages', () => {
  for (const lang of ['nl', 'en']) assert.ok(translator(lang)('standLine', 'a', 'b', 1, 2).includes('1'), lang);
});
