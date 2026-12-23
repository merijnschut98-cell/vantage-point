// Perf id migration, release 0, Task 10: a retiring module earns nothing, is not recommended and keeps its waiting lessons (design 5.4, test 23).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, save } from '../src/core/storage.js';
import { MODULES, isRetiring, banked } from '../src/content/courses/index.js';
import { medalFor, newMedals, awardFlair, titleFor } from '../src/core/flair.js';
import { newBadges } from '../src/core/badges.js';
import { roadOrder, recommendedModule, nextLesson, resumeLesson, topicRows } from '../src/core/course.js';
import { testSpecs, openTests } from '../src/core/testrules.js';
import { newLookBacks } from '../src/core/lookback.js';
import { pickableModules, cleanTopics } from '../src/core/realweek.js';
import { dueCourseQuestions } from '../src/core/coursereview.js';
import { checkRetiring } from '../src/content/courses/validate.js';
import { BEFORE, mem, variant } from './fixtures/perf-gen.js';
import { ENTRY } from './fixtures/pm-perform-at.js';
import { wavesAt, modulesAt } from './fixtures/perf-waves-synthetic.js';

const loadK = (k) => (s) => { const b = mem(); save(b, s); return load(b, modulesAt(k), wavesAt(k)); };
const load3 = loadK(3);

test('test 23: a retiring module earns nothing, is not recommended and keeps its waiting lessons', () => {
  const s = load3(BEFORE.state);
  const mods = modulesAt(3);
  const ret = mods.find((m) => m.id === 'pm.perform');
  assert.equal(isRetiring(ret), true); assert.equal(banked(ret), false); assert.equal(banked(mods.find((m) => m.id === 'pm.plan')), true);
  const allIn = { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, medals: { 'pm.plan': (s.courses.pm.medals || {})['pm.plan'] }, lessons: { ...s.courses.pm.lessons, ...Object.fromEntries(ret.lessons.map((id) => [id, { read: 1, passed: 2, perfect: 2 }])) } } } };
  assert.equal(medalFor(allIn, ret), null); assert.deepEqual(newMedals(allIn, 'pm', mods).filter((m) => m.moduleId === 'pm.perform'), []);
  assert.equal(awardFlair(allIn, BEFORE.now, mods).state.courses.pm.medals['pm.perform'], undefined);
  assert.equal(titleFor(s, 'pm', BEFORE.now, mods), titleFor(s, 'pm', BEFORE.now, mods.filter((m) => m.id !== 'pm.perform')));
  assert.equal(roadOrder('pm', mods).some((m) => m.id === 'pm.perform'), false);
  const fresh = { ...s, courses: { ...s.courses, pm: { ...s.courses.pm, lessons: {} } } };
  assert.notEqual(recommendedModule(fresh, 'pm', mods), 'pm.perform'); assert.ok(ret.lessons.includes(nextLesson(fresh, ret)));
  const opened = { ...fresh, courses: { ...fresh.courses, pm: { ...fresh.courses.pm, lessons: { [ret.lessons[0]]: { opened: 9 } } } } };
  assert.deepEqual(resumeLesson(opened, 'pm', mods), { moduleId: 'pm.perform', lessonId: ret.lessons[0] });
  assert.equal(topicRows(s, ret, 'nl'), null); assert.deepEqual(testSpecs(ret), []);
  assert.equal(openTests(allIn, 'pm', mods).some((t) => t.moduleId === 'pm.perform'), false); assert.equal(newLookBacks(allIn, mods).some((x) => x.moduleId === 'pm.perform'), false);
  assert.equal(pickableModules('pm', mods).some((m) => m.id === 'pm.perform'), false);
  assert.deepEqual(cleanTopics(['pm.perform', 'pm.plan'], mods), ['pm.plan']); assert.deepEqual(cleanTopics(['pm.perform'], modulesAt(0)), ['pm.perform']);
  const moon = { ...allIn, badges: {} };
  assert.ok(newBadges(moon, BEFORE.now, { modules: mods }).includes('fullMoon'));
  // A banked pm module without gold keeps the moon away; the same module while retiring does not. pm.perform left
  // BANKS at wave 1, so another banked id stands in for it.
  const other = (retiring) => [...modulesAt(0).filter((m) => m.id !== 'pm.perform'), { ...ret, id: 'pm.intake', retiring }];
  assert.equal(newBadges(moon, BEFORE.now, { modules: other(false) }).includes('fullMoon'), false);
  assert.ok(newBadges(moon, BEFORE.now, { modules: other(true) }).includes('fullMoon'));
  assert.ok(dueCourseQuestions(s.courseReviews, '2027-06-01', 'pm', 'nl', mods).some((q) => q.questionId.startsWith('pm.perform.')));
  assert.deepEqual(checkRetiring(ret, []), []); assert.match(checkRetiring(ret, ['pm.perform']).join(), /bank/);
  assert.match(checkRetiring({ ...ret, id: 'pm.plan' }, []).join(), /only pm\.perform/); assert.match(checkRetiring({ ...ret, topics: [] }, []).join(), /topics/);
  assert.deepEqual(checkRetiring(mods.find((m) => m.id === 'pm.plan'), ['pm.plan']), []);
  assert.deepEqual(MODULES.filter(isRetiring).map((m) => m.id), ['pm.perform']);
  // With the list from before wave 1 the titles are those of release 0. Now pm.perform counts for nothing, so the
  // same state earns no pm rank by itself (design 5.4); a title already stored is never lowered.
  const frozen = MODULES.map((m) => (m.id === 'pm.perform' ? ENTRY : m));
  for (const [n, st] of [['before', BEFORE.state], ['v1', variant(1)], ['v2', variant(2)]]) {
    assert.deepEqual(['eng', 'pm', 'speak'].map((x) => titleFor(st, x, BEFORE.now, frozen)), [0, 1, 1], n);
    assert.deepEqual(['eng', 'pm', 'speak'].map((x) => titleFor(st, x, BEFORE.now)), [0, 0, 1], n);
  }
  assert.equal(awardFlair(BEFORE.state, BEFORE.now).state.titles.pm.rank, BEFORE.state.titles.pm.rank);
});
