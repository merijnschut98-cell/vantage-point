// Perf id migration, release 0, Task 3: the perf state keys.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState, load, save, cleanFolded, cleanCourseTitle } from '../src/core/storage.js';
import { awardFlair, backfillFlair, SUBJECTS_TITLED } from '../src/core/flair.js';

const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
const reload = (s) => { const b = mem(); save(b, s); return load(b); };

const A = 'nl|pm.perform.tree#r2>nl|perf.kpis.tree#r2', B = 'en|pm.perform.tree#r0>en|perf.kpis.tree#r3';

test('perf state: record, ledger and title survive a load by shape', () => {
  assert.deepEqual(Object.keys(load(mem()).courses), ['eng', 'pm', 'speak', 'perf', 'world']);
  assert.equal('folded' in load(mem()).courses.perf, false);
  assert.equal('title' in load(mem()).courses.eng, false);
  const many = Object.fromEntries(Array.from({ length: 300 }, (_, i) => [`nl|pm.perform.x${i}#r0>nl|perf.zzz.x${i}#r0`, '2027-01-20|3']));
  const raw = { ...defaultState(), titles: { perf: { rank: 2, ts: 9 } }, ui: { subject: 'perf', planDraft: { subject: 'perf', lessonId: 'perf.kpis.tree', text: 'x' } },
    courses: { ...defaultState().courses, perf: { lessons: { 'perf.kpis.tree': { passed: 5 } }, title: { rank: 2, ts: 9, extra: 1 },
      folded: { ...many, [A]: '2027-01-20|3', [B]: '|6', 'nl|x#r1>nl|y': '2027-01-20|3', 'nl|a.b.c#r0>nl|d.e.f#r0': '2027-01-20|7', 'nl|a.b.c#r1>nl|d.e.f#r1': 5 } } } };
  const s = reload(raw);
  assert.deepEqual(s.courses.perf.folded, { ...many, [A]: '2027-01-20|3', [B]: '|6' });
  assert.deepEqual(s.courses.perf.title, { rank: 2, ts: 9 });
  assert.deepEqual(s.titles.perf, { rank: 2, ts: 9 });
  assert.equal(s.ui.subject, 'perf');
  assert.equal(s.ui.planDraft.lessonId, 'perf.kpis.tree');
  assert.deepEqual(s.courses.perf.lessons, { 'perf.kpis.tree': { passed: 5 } });
  const junk = reload({ ...raw, courses: { ...raw.courses, perf: { ...raw.courses.perf, title: { rank: 9, ts: 1 }, folded: 'x' } } });
  // the junk course title is dropped; since Task 7 the fold in load copies the valid titles.perf back in
  assert.deepEqual(junk.courses.perf.title, { rank: 2, ts: 9 });
  const noTop = reload({ ...raw, titles: {}, courses: { ...raw.courses, perf: { ...raw.courses.perf, title: { rank: 9, ts: 1 } } } });
  assert.equal('title' in noTop.courses.perf, false);
  assert.deepEqual(junk.courses.perf.folded, {});
  // the other subjects get the same cleaning
  const eng = reload({ ...raw, courses: { ...raw.courses, eng: { ...raw.courses.eng, folded: { [A]: '|1', bad: '|1' }, title: { rank: 3, ts: 4 } } } });
  assert.deepEqual(eng.courses.eng.folded, { [A]: '|1' });
  assert.deepEqual(eng.courses.eng.title, { rank: 3, ts: 4 });
});

test('perf state: a perf title is stored in both places with one ts', () => {
  assert.deepEqual(SUBJECTS_TITLED, ['eng', 'pm', 'speak', 'perf', 'world']);
  const mods = [{ id: 'perf.kpis', subject: 'perf', track: 'direction', level: 1, title: { en: 'x', nl: 'x' }, blurb: { en: 'x', nl: 'x' },
    lessons: ['perf.kpis.tree', 'perf.kpis.steer'], questions: { 'perf.kpis.tree': 4, 'perf.kpis.steer': 4 } }];
  const start = reload({ ...defaultState(), courses: { ...defaultState().courses, perf: { lessons: { 'perf.kpis.tree': { passed: 5 } }, sessions: [], plans: [], prepped: [] } } });
  const won = awardFlair(start, 1234, mods).state;
  assert.deepEqual(won.titles.perf, { rank: 1, ts: 1234 });
  assert.deepEqual(won.courses.perf.title, won.titles.perf);
  const back = backfillFlair(start, 77, mods).state;
  assert.deepEqual(back.titles.perf, { rank: 1, ts: 77 });
  assert.deepEqual(back.courses.perf.title, { rank: 1, ts: 77 });
  assert.equal('title' in won.courses.eng, false);
});

test('perf state: hostile shapes are dropped, nothing throws, no prototype grows', () => {
  const hostile = JSON.parse('{"__proto__":"2027-01-20|3","constructor":"|1","nl|a.b.c#r0>nl|d.e.f#r0":"<img src=x onerror=alert(1)>","nl|<b>#r0>nl|d.e.f#r0":"|1"}');
  assert.deepEqual(cleanFolded(hostile), {});
  assert.equal(Object.getPrototypeOf(cleanFolded(hostile)), Object.prototype);
  assert.deepEqual(cleanFolded({ [`nl|${'a'.repeat(81)}#r0>nl|d.e.f#r0`]: '|1', 'nl|a.b.c#r100>nl|d.e.f#r0': '|1' }), {});
  for (const v of [null, 7, 'x', [], ['|1']]) assert.deepEqual(cleanFolded(v), {});
  for (const v of [null, 'x', { rank: '<script>', ts: 1 }, { rank: 2, ts: '1' }, { rank: 2.5, ts: 1 }, { rank: 0, ts: 1 }, { rank: 2, ts: NaN }]) assert.equal(cleanCourseTitle(v), null);
  assert.deepEqual(cleanCourseTitle({ rank: 4, ts: 5, x: 1 }), { rank: 4, ts: 5 });
  const raw = { ...defaultState() };
  assert.doesNotThrow(() => reload({ ...raw, courses: { ...raw.courses, perf: 'x' } }));
  const b = mem(); b.setItem('spraakwater:v1', JSON.stringify(raw).replace('"perf":{', '"perf":{"folded":{"__proto__":"|1"},'));
  assert.doesNotThrow(() => load(b));
  assert.equal(({}).polluted, undefined);
  assert.deepEqual(load(b).courses.perf.folded, {});
});
