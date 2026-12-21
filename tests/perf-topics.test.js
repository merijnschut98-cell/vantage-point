// Perf id move, Task 9: event topics are read through a view, never rewritten (design test 22).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load, save } from '../src/core/storage.js';
import { topicsView } from '../src/core/idalias.js';
import { courseTodayPick, applyDue } from '../src/core/course.js';
import { BEFORE, mem } from './fixtures/perf-gen.js';
import { wavesAt, modulesAt } from './fixtures/perf-waves-synthetic.js';

const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const load1 = (s) => { const b = mem(); save(b, s); return load(b, modulesAt(1), wavesAt(1)); };

test('topicsView maps a moved module to its new modules (design test 22)', () => {
  const e1 = BEFORE.state.events.find((e) => e.id === 'e1');
  assert.deepEqual(topicsView(e1, wavesAt(0), modulesAt(0)), ['pm.perform']);
  assert.deepEqual(topicsView(e1, wavesAt(1), modulesAt(1)), ['perf.kpis', 'pm.perform']);
  assert.deepEqual(topicsView(e1, wavesAt(3), modulesAt(3)), ['perf.kpis', 'perf.goals', 'perf.variation', 'pm.perform']);
  assert.deepEqual(topicsView(e1, wavesAt(8), modulesAt(8)).at(-1), 'perf.conversation');
  assert.deepEqual(topicsView({ topics: ['pm.plan', 'pm.perform', 'perf.kpis'] }, wavesAt(1), modulesAt(1)), ['pm.plan', 'perf.kpis', 'pm.perform']);
  assert.deepEqual(topicsView({}, wavesAt(1), modulesAt(1)), []);
  assert.deepEqual(topicsView({ topics: 'pm.perform' }, wavesAt(1), modulesAt(1)), []);
  assert.deepEqual(topicsView({ topics: ['pm.perform', 7, null] }, wavesAt(0), modulesAt(0)), ['pm.perform']);
  // with no wave block the stored list comes back
  const stored = ['pm.plan', 'pm.perform'];
  assert.deepEqual(topicsView({ topics: stored }, [], modulesAt(0)), stored);
});

test('an event about pm.perform refreshes the perf module once (design test 22)', () => {
  const base = load1(BEFORE.state);
  const noPrep = { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, prepped: [] }, perf: { ...base.courses.perf, prepped: [] } } };
  const clear = (s, sub) => ({ ...s, courses: { ...s.courses, [sub]: { ...s.courses[sub], plans: [] } } });
  const pick = courseTodayPick(clear(noPrep, 'perf'), 'perf', 'nl', BEFORE.today, modulesAt(1), wavesAt(1));
  assert.equal(pick.reason, 'prep'); assert.equal(pick.eventId, 'e1'); assert.equal(pick.moduleId, 'perf.kpis');
  const results = Object.fromEntries(pick.questionIds.map((id) => [id, true]));
  const once = applyDue(noPrep, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now);
  assert.ok(once.xp > 0);
  assert.equal(applyDue(once.state, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now).xp, 0);
  // an event already refreshed in pm is not paid again in perf: the fold copied e1 to courses.perf.prepped
  assert.equal(applyDue(base, { subject: 'perf', results, lang: 'nl', prep: 'e1' }, BEFORE.today, BEFORE.now).xp, 0);
  // the remnant still prepares its waiting lessons
  const remnant = clear({ ...noPrep, courses: { ...noPrep.courses, pm: { ...noPrep.courses.pm, lessons: Object.fromEntries(Object.entries(noPrep.courses.pm.lessons).filter(([id]) => id.startsWith('pm.perform.'))) } } }, 'pm');
  assert.equal(courseTodayPick(remnant, 'pm', 'nl', BEFORE.today, modulesAt(1), wavesAt(1)).eventId, 'e1');
  assert.deepEqual(noPrep.events, base.events);
  assert.match(src('src/ui/realweek.js'), /topicsView\(/);
  assert.doesNotMatch(src('src/ui/realweek.js'), /e\.topics\[0\]/);
});
