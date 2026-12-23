// The four structures added to the frame drill: management update, choosing
// between two, bad news, loaded question.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import en from '../src/content/prompts.en.js';
import nl from '../src/content/prompts.nl.js';
import { STRINGS } from '../src/i18n.js';
import { FRAME_IDS, BASIC_FRAMES, NEW_FRAMES_AFTER, rivals, makePrompt, seededRng } from '../src/core/lesson.js';
import { challengePrompt } from '../src/core/share.js';
import { dueReviews } from '../src/core/spaced.js';
import { buildCoachRequest } from '../src/core/coach.js';
import { applyRound } from '../src/core/round.js';
import { mergeStates } from '../src/core/sync.js';
import { defaultState } from '../src/core/storage.js';
import { masteryOf } from '../src/core/mastery.js';

const BASIC = ['prep', 'star', 'wsn', 'psb', 'ppf', 'answer', 'story3'];
const ADDED = ['scqa', 'compare', 'badnews', 'loaded'];
// Seen map after n rounds with the first n prompts.
const seenFirst = (n) => Object.fromEntries(nl.frames.slice(0, n).map((f, i) => [`frame:${f.id}`, i + 1]));
const frameOf = (p) => p.extra.frame;

test('eleven frames: the seven basics and the four added', () => {
  assert.equal(NEW_FRAMES_AFTER, 5);
  assert.deepEqual(BASIC_FRAMES, BASIC);
  assert.deepEqual(FRAME_IDS, [...BASIC, ...ADDED]);
});

test('every frame has a name, steps and six prompts or more, parallel in en and nl', () => {
  for (const id of FRAME_IDS) {
    for (const L of ['en', 'nl']) {
      assert.ok(STRINGS[L][`frameName_${id}`], `${L} name ${id}`);
      assert.ok(STRINGS[L][`frameSteps_${id}`].length >= 3, `${L} steps ${id}`);
    }
    assert.equal(STRINGS.en[`frameSteps_${id}`].length, STRINGS.nl[`frameSteps_${id}`].length, id);
    for (const c of [en, nl]) assert.ok(c.frames.filter((f) => f.frame === id).length >= 6, `prompts ${id}`);
  }
  // Each added step carries a short cue after its label.
  for (const id of ADDED) for (const L of ['en', 'nl']) for (const s of STRINGS[L][`frameSteps_${id}`]) assert.match(s, /^[^:]+: .+/);
  assert.deepEqual(en.frames.map((f) => [f.id, f.frame]), nl.frames.map((f) => [f.id, f.frame]));
});

test('a beginner gets only the basic seven, also as wrong options, until he has done enough rounds', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const p = makePrompt('frame', nl, seededRng(seed), seenFirst(NEW_FRAMES_AFTER - 1));
    assert.ok(BASIC.includes(frameOf(p)));
    for (const o of p.extra.options) assert.ok(BASIC.includes(o), o);
  }
});

test('the pick step never offers a second structure that also fits', () => {
  const RIVAL = { scqa: ['wsn', 'psb', 'ppf', 'answer', 'compare', 'badnews', 'loaded'], compare: ['prep', 'answer'], badnews: ['wsn', 'answer'], loaded: ['prep', 'wsn', 'ppf', 'answer'] };
  for (const [a, bs] of Object.entries(RIVAL)) for (const b of bs) assert.ok(rivals(a, b) && rivals(b, a), `${a} ${b}`);
  for (const f of nl.frames) {
    // Only this prompt is unseen, so it is the one picked.
    const seen = Object.fromEntries(nl.frames.filter((x) => x !== f).map((x) => [`frame:${x.id}`, 1]));
    for (let seed = 1; seed <= 40; seed++) {
      const { options, frame } = makePrompt('frame', nl, seededRng(seed), seen).extra;
      assert.equal(frame, f.frame);
      assert.equal(new Set(options).size, 3, f.id);
      assert.ok(options.includes(frame), f.id);
      for (const o of options) assert.ok(!rivals(o, frame), `${f.id}: ${o} also fits`);
    }
  }
});

test('after that many frame rounds the four join, also for someone who practised before', () => {
  for (const n of [NEW_FRAMES_AFTER, 44]) {
    const got = new Set();
    for (let seed = 1; seed <= 300; seed++) got.add(frameOf(makePrompt('frame', nl, seededRng(seed), seenFirst(n))));
    for (const id of ADDED) assert.ok(got.has(id), `${id} after ${n}`);
  }
  // Rounds of other drills do not count.
  const other = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`topic:t${i}`, i]));
  for (let seed = 1; seed <= 100; seed++) assert.ok(BASIC.includes(frameOf(makePrompt('frame', nl, seededRng(seed), other))));
});

test('a shared link or a due review of an added frame is rebuilt on any device', () => {
  for (const f of nl.frames.filter((x) => ADDED.includes(x.frame))) {
    const p = challengePrompt({ drill: 'frame', promptId: `frame:${f.id}` }, nl);
    assert.equal(p && p.extra.frame, f.frame, f.id);
  }
});

const roundOn = (prompt) => ({ prompt, metrics: { words: 40, fillerRate: 1 }, durationS: 30, targetS: 45, rating: 4, lang: 'nl', mode: 'speak', transcript: 'x' });
const promptFor = (id) => challengePrompt({ drill: 'frame', promptId: `frame:${nl.frames.find((f) => f.frame === id).id}` }, nl);

test('earlier rounds, level, mastery and bests stay; a round on a new frame counts like any other', () => {
  const day = 86400000;
  let state = defaultState();
  for (let i = 0; i < 3; i++) {
    const p = challengePrompt({ drill: 'frame', promptId: `frame:${nl.frames[i].id}` }, nl);
    state = applyRound(state, roundOn(p), `2026-12-0${i + 1}`, Date.UTC(2026, 11, 1) + i * day).state;
  }
  const before = structuredClone(state);
  assert.equal(before.drillLevels.frame, 4);
  const after = applyRound(state, roundOn(promptFor('loaded')), '2026-12-04', Date.UTC(2026, 11, 4)).state;
  assert.equal(after.drillLevels.frame, 5);
  assert.deepEqual(after.history.slice(1), before.history);
  assert.equal(masteryOf(after.history, 'frame', Date.UTC(2026, 11, 4)), 'own');
  for (const [k, v] of Object.entries(before.bests)) assert.ok(k in after.bests, `${k} ${JSON.stringify(v)}`);
});

test('sync keeps a round with a frame id this version does not know', () => {
  const remote = {
    ...defaultState(),
    history: [{ ts: 5, drill: 'frame', promptId: 'frame:f999', extra: { frame: 'from-later', options: ['from-later'] }, metrics: { words: 9 } }],
    seen: { 'frame:f999': 5 },
    reviews: { 'nl|frame:f999': { box: 1, due: '2026-12-20', drill: 'frame', lang: 'nl' } },
    drillLevels: { frame: 3 },
  };
  const m = mergeStates(defaultState(), remote);
  assert.equal(m.history[0].extra.frame, 'from-later');
  assert.equal(m.seen['frame:f999'], 5);
  assert.ok(m.reviews['nl|frame:f999']);
  // It is not offered here, and stays stored for the newer app.
  assert.deepEqual(dueReviews(m.reviews, '2026-12-21', nl, 'nl'), []);
  assert.ok(m.reviews['nl|frame:f999']);
});

const coachText = (frame) => JSON.stringify(buildCoachRequest({ transcript: 'x', lang: 'en', durationS: 30, metrics: { words: 3 }, model: 'm', drill: 'frame', prompt: { body: 'b', extra: { frame } } }));

test('the coach is told what each added frame asks', () => {
  assert.match(coachText('scqa'), /Situation, Complication, Question, Answer/);
  assert.match(coachText('compare'), /pick one/);
  assert.match(coachText('badnews'), /first sentence/);
  // The lesson on bad news allows one warning sentence; the coach must not mark it down.
  assert.match(coachText('badnews'), /or straight after one short warning sentence/);
  assert.match(coachText('badnews'), /pause cannot be seen/);
  assert.match(coachText('loaded'), /must hear an answer/);
});
