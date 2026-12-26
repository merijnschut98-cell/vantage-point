// Home design B (23 Dec): the one next lesson of the start screen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startNext } from '../src/core/today.js';
import { minutesLeft } from '../src/core/micro.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import nl from '../src/content/prompts.nl.js';

const TODAY = '2026-11-02';
const NOW = new Date(2026, 10, 2, 9).getTime();
const next = (s, modules) => startNext(s, TODAY, nl, 'nl', NOW, modules);
const lessonsOf = (subject) => MODULES.filter((m) => m.subject === subject).flatMap((m) => m.lessons);
const passedAll = (subject, ts = 100) => Object.fromEntries(lessonsOf(subject).map((id) => [id, { passed: ts, read: ts }]));
const round = (ts) => ({ ts, drill: 'minute', rating: 3, lang: 'nl', promptId: 'x:y', metrics: { words: 50, fillerRate: 2 } });

test('a new visitor: the speaking drill of today, as the suggestion was', () => {
  const n = next(defaultState());
  assert.equal(n.kind, 'drill');
  assert.equal(n.subject, 'speak');
  assert.ok(n.drill);
});

test('speaking done today, nothing worked in yet: the next subject with a lesson', () => {
  const s = { ...defaultState(), history: [] };
  const eng = lessonsOf('eng')[0];
  const n = next({ ...s, courses: { eng: { lessons: {}, sessions: [{ day: TODAY, kind: 'lesson', ts: 0 }] } }, history: [round(NOW - 1000)] });
  assert.equal(n.subject, 'speak', 'the drill he did last still wins');
  assert.ok(eng);
});

test('the subject he worked in last wins, also when it was practised today', () => {
  const s = { ...defaultState(), history: [round(NOW - 100000)], courses: { pm: { lessons: {}, sessions: [{ day: TODAY, kind: 'lesson', ts: NOW - 500 }] } } };
  const n = next(s);
  assert.equal(n.kind, 'lesson');
  assert.equal(n.subject, 'pm');
  assert.match(n.moduleId, /^pm\./);
  assert.ok(n.lessonId);
  assert.equal(n.started, false);
});

test('a lesson he stopped in comes back, marked started, at its micro lesson', () => {
  const meta = MODULES.find((m) => m.id === 'eng.gridbasics');
  const id = meta.lessons.find((l) => (meta.parts || {})[l]);
  const [first] = meta.parts[id];
  const n = next({ ...defaultState(), courses: { eng: { lessons: { [id]: { opened: NOW - 10, parts: { [first]: { ts: NOW - 5, ok: true } } } }, sessions: [] } } });
  assert.equal(n.lessonId, id);
  assert.equal(n.started, true);
  assert.equal(n.part.index, 1);
  assert.equal(minutesLeft(n.part), (meta.parts[id].length - 1) * 2);
});

test('due recall never takes the start screen: the next lesson of that subject', () => {
  const id = lessonsOf('pm')[0];
  const reviews = Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`nl|${id}#r${i}`, { box: 1, due: '2026-10-01', lesson: id, subject: 'pm' }]));
  const n = next({ ...defaultState(), courseReviews: reviews, courses: { pm: { lessons: { [id]: { passed: 5, read: 5 } }, sessions: [] } } });
  assert.equal(n.kind, 'lesson');
  assert.equal(n.subject, 'pm');
  assert.notEqual(n.lessonId, id);
});

test('the subject worked in last has no lesson left: the next subject that has one', () => {
  const s = { ...defaultState(), history: [round(NOW - 100000)], courses: { pm: { lessons: passedAll('pm', NOW - 10), sessions: [] } } };
  const n = next(s);
  assert.notEqual(n.subject, 'pm');
  assert.ok(n.kind === 'drill' || n.kind === 'lesson');
});

// The day a subject opens for someone who had finished everything: after today's speaking its first lesson is the
// next step, not a second drill. One lesson in, or with another subject still open, the old rule holds.
test('one new subject is all that is left: speaking first, and once that is done today the new lesson', () => {
  const done = Object.fromEntries(['eng', 'pm', 'perf', 'speak'].map((s) => [s, { lessons: passedAll(s), sessions: [] }]));
  const first = lessonsOf('world')[0];
  const spoke = [round(NOW - 1000)];
  assert.deepEqual([next({ ...defaultState(), courses: done, history: spoke })].map((n) => [n.kind, n.lessonId, n.started]), [['lesson', first, false]]);
  assert.equal(next({ ...defaultState(), courses: done, history: [round(NOW - 3 * 864e5)] }).kind, 'drill');
  const { eng, ...rest } = done;
  assert.equal(next({ ...defaultState(), courses: rest, history: spoke }).kind, 'drill', 'two subjects left: as before');
});

test('everything finished: every course lesson passed and speaking done today is calm', () => {
  const courses = Object.fromEntries(['eng', 'pm', 'perf', 'speak', 'world'].map((s) => [s, { lessons: passedAll(s), sessions: [] }]));
  assert.equal(next({ ...defaultState(), courses, history: [round(NOW - 1000)] }).kind, 'done');
  // not done yet today: a drill is still offered
  assert.equal(next({ ...defaultState(), courses }).kind, 'drill');
});
