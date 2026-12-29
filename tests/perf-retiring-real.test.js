// The shape of the real pm.perform entry after each wave of the perf id move (perf wiring, F10, design 5.4).
// Today no block is shipped. Each wave has to leave exactly this entry behind, and a module that is on its way
// out must earn, count and recommend nothing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { ALIAS_WAVES } from '../src/content/courses/aliases.js';
import { MODULES, BANKS } from '../src/content/courses/index.js';
import { checkRetiring, checkOpeners } from '../src/content/courses/validate.js';
import { medalFor, newMedals, awardFlair, titleFor } from '../src/core/flair.js';
import { nextCourseLesson, lessonEndNext, courseTodayPick } from '../src/core/course.js';
import { newLookBacks } from '../src/core/lookback.js';
import { pickableModules } from '../src/core/realweek.js';
import { reelOn } from '../src/core/reel.js';
import { defaultState } from '../src/core/storage.js';
import pmOpeners from '../src/content/courses/openers.pm.js';
import { ENTRY, pmPerformAt, shippedIn } from './fixtures/pm-perform-at.js';

installFakeDom();
const { noteLevelUp, levelUpStep, markLevelUpPending } = await import('../src/ui/levelup.js');

const NOW = new Date(2026, 11, 23, 9).getTime();
const TODAY = '2026-12-23';
const SETS = [[1], [1, 2], [1, 2, 3], [1, 2, 3, 4], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], [1, 2, 4, 5]];
const real = MODULES.find((m) => m.id === 'pm.perform');
// Not a swap in place: after wave 7 the index has no pm.perform left to swap, and these cases still need it.
const modulesWith = (entry) => [...MODULES.filter((m) => m.id !== 'pm.perform'), ...(entry ? [entry] : [])];

function mismatch(entry, shipped) {
  const want = pmPerformAt(shipped);
  if (!want || !entry) return !want === !entry ? [] : [want ? 'pm.perform is missing' : 'pm.perform should be gone'];
  return ['lessons', 'questions', 'retiring', 'topics'].filter((k) => JSON.stringify(entry[k]) !== JSON.stringify(want[k]));
}

test('the pm.perform entry is what the shipped waves leave behind', () => {
  assert.deepEqual(mismatch(real, shippedIn(ALIAS_WAVES)), []);
});

test('the check catches a wrong entry: a withdrawn wave keeps its lesson, a fix block changes nothing', () => {
  const blocks = [{ wave: 1 }, { wave: 2 }, { wave: 3, withdrawn: true }, { wave: 4 }, { wave: 5 }];
  const shipped = shippedIn(blocks);
  assert.deepEqual([...shipped], [1, 2, 4, 5]);
  assert.deepEqual([...shippedIn([...blocks, { wave: '1-fix1' }])], [1, 2, 4, 5]);
  const want = pmPerformAt(shipped);
  assert.ok(want.lessons.includes('pm.perform.signals'));
  assert.deepEqual(mismatch(want, shipped), []);
  const without = want.lessons.filter((l) => l !== 'pm.perform.signals');
  assert.deepEqual(mismatch({ ...want, lessons: without }, shipped), ['lessons']);
  assert.deepEqual(mismatch(ENTRY, new Set([1])), ['lessons', 'questions', 'retiring', 'topics']);
  assert.deepEqual(mismatch(undefined, new Set()), ['pm.perform is missing']);
  assert.deepEqual(mismatch(want, new Set([1, 2, 3, 4, 5, 6, 7])), ['pm.perform should be gone']);
  assert.equal(pmPerformAt(new Set([1, 2, 3, 4, 5, 6])).lessons.length > 0, true);
});

// Every pm lesson passed except those of `skip`, with stored gold on two other modules and on pm.perform.
function pmState(mods, skip = []) {
  const ids = mods.filter((m) => m.subject === 'pm').flatMap((m) => m.lessons).filter((l) => !skip.includes(l));
  const base = defaultState();
  const gold = { tier: 'gold', ts: NOW };
  return { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, medals: { 'pm.plan': gold, 'pm.intake': gold, 'pm.perform': gold },
    lessons: Object.fromEntries(ids.map((id) => [id, { read: 1, passed: 1 }])) } } };
}

test('while it retires, pm.perform is not recommended, counted or rewarded, whatever waves are in', () => {
  for (const set of SETS) {
    const at = `waves ${set.join(',')}`;
    const ret = pmPerformAt(new Set(set));
    const mods = modulesWith(ret);
    assert.deepEqual(checkRetiring(ret, BANKS.filter((b) => b !== 'pm.perform')), [], at);
    assert.match(checkRetiring(ret, ['pm.perform']).join(), /bank/, at);
    assert.equal(pickableModules('pm', mods).some((m) => m.id === 'pm.perform'), false, at);

    // Everything else in pm passed, its waiting lessons not: there is no next lesson rather than one of these.
    const waiting = pmState(mods, ret.lessons);
    assert.equal(nextCourseLesson(waiting, 'pm', mods), null, at);
    assert.equal(lessonEndNext(waiting, mods.find((m) => m.id === 'pm.plan'), 'x', false, mods), null, at);
    assert.notEqual(courseTodayPick(waiting, 'pm', 'nl', TODAY, mods).moduleId, 'pm.perform', at);
    assert.notEqual(nextCourseLesson(defaultState(), 'pm', mods).moduleId, 'pm.perform', at);

    // Everything passed, the waiting lessons too: no medal for it while it has none stored.
    const all = pmState(mods);
    const { 'pm.perform': _stored, ...others } = all.courses.pm.medals;
    const unstored = { ...all, courses: { ...all.courses, pm: { ...all.courses.pm, medals: others } } };
    assert.equal(medalFor(unstored, ret), null, at);
    assert.equal(newMedals(unstored, 'pm', mods).some((m) => m.moduleId === 'pm.perform'), false, at);
    assert.equal(awardFlair(unstored, NOW, mods).state.courses.pm.medals['pm.perform'], undefined, at);
    assert.equal(newLookBacks(all, mods).some((x) => x.moduleId === 'pm.perform'), false, at);
    // two gold modules and a gold pm.perform: rank 4 asks three, and this one does not count
    assert.equal(titleFor(all, 'pm', NOW, mods), 3, at);
    assert.equal(titleFor(all, 'pm', NOW, modulesWith({ ...ret, retiring: false })), 4, `${at}: it would count without the flag`);
  }
});

test('while it retires, pm.perform has no level-up moment', () => {
  const ret = pmPerformAt(new Set([1]));
  const lessonId = ret.lessons.at(-1);
  const meta = { ...ret };
  const after = pmState(modulesWith(ret));
  // It is not in the reel; noteLevelUp itself does not ask whether a module is retiring.
  assert.equal(reelOn('pm.perform'), false);
  assert.equal(noteLevelUp(pmState(modulesWith(ret), [lessonId]), after, { meta, moduleId: 'pm.perform', lessonId }), after);
  // After the last wave the module is gone from the list: then it is lent one for this test.
  let entry = MODULES.find((m) => m.id === 'pm.perform');
  const lent = !entry;
  if (lent) MODULES.push(entry = { ...ret });
  entry.parts = { [lessonId]: ['a'] }; // as if it were split: the deck would have it
  try {
    const app = { state: markLevelUpPending(after, 'pm.perform') };
    assert.equal(levelUpStep(app, { meta, subject: 'pm', moduleId: 'pm.perform', reached: true }), null);
    assert.ok(levelUpStep(app, { meta: { ...meta, retiring: false }, subject: 'pm', moduleId: 'pm.perform', reached: true }), 'the same without the flag');
  } finally { delete entry.parts; if (lent) MODULES.pop(); }
});

test('after wave 1 the four openers of pm.perform go: left in, the validator reports them', () => {
  const mods = modulesWith(pmPerformAt(new Set([1]))).filter((m) => m.subject === 'pm');
  const stale = Object.keys(pmOpeners).filter((k) => k.startsWith('pm.perform/'));
  const kept = Object.fromEntries(Object.entries(pmOpeners).filter(([k]) => !k.startsWith('pm.perform/')));
  assert.deepEqual(checkOpeners(mods, kept), []);
  if (shippedIn(ALIAS_WAVES).size) return assert.deepEqual(stale, []);
  assert.equal(stale.length, 4);
  assert.deepEqual(checkOpeners(mods, pmOpeners), stale.map((k) => `opener ${k}: no such topic`));
});
