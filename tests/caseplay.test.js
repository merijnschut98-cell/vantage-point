// What playing a hard case does to the state: saved after each choice, counted once, XP and badges for the first play.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { saveRun, finishCase } from '../src/core/caseplay.js';
import { startRun, choose, scoreCase } from '../src/core/cases.js';
import { recordOf } from '../src/core/caserecord.js';
import { defaultState } from '../src/core/storage.js';
import { CASES, loadCase } from '../src/content/cases/index.js';

const meta = CASES[0];
const c = await loadCase(meta.id, 'nl');
const NOW = new Date(2026, 11, 23, 12).getTime();
const pick = (tier, s) => [...s.options].sort((a, b) => (a.tier === tier ? -1 : b.tier === tier ? 1 : 0)).slice(0, s.kind === 'ask' ? s.pick : 1).map((o) => o.id);
const playAll = (tier, plays = 0) => c.steps.reduce((r, s) => choose(c, r, s.id, pick(tier, s)), startRun(c, 7, plays));

test('a half-finished run is saved; one of a finished play is not', () => {
  const half = choose(c, startRun(c, 7), 's1', pick('best', c.steps[0]));
  const s = saveRun(defaultState(), meta, half);
  assert.deepEqual(recordOf(s, meta), { plays: 0, progress: half });
  const done = finishCase(s, c, meta, playAll('best'), '2026-12-23', NOW).state;
  assert.equal(saveRun(done, meta, half), done, 'a stale tab changes nothing');
});

test('the first finish counts once: XP, the record, the badges; the review stays', () => {
  const run = playAll('best');
  const before = saveRun(defaultState(), meta, run);
  const res = finishCase(before, c, meta, run, '2026-12-23', NOW);
  assert.equal(scoreCase(c, run).band, 'strong');
  assert.equal(res.xp, 40);
  assert.equal(res.state.xp, 40);
  assert.deepEqual(res.badges.filter((b) => b.startsWith('case')), ['caseFirst', 'caseStrong']);
  assert.deepEqual(recordOf(res.state, meta), { plays: 1, first: scoreCase(c, run).percent, firstDay: '2026-12-23', done: run });
  assert.deepEqual(res.state.courses.eng.medals, {}, 'no effect on medals');
  assert.deepEqual(res.state.courseReviews, {}, 'nothing goes into spaced review');
  assert.equal(res.state.streak.count, 1);
  const again = finishCase(res.state, c, meta, run, '2026-12-23', NOW);
  assert.equal(again.state, res.state, 'a second tap or a second tab');
  assert.equal(again.xp, 0);
});

test('a weak first play gives 30 XP and no strong badge; a replay gives nothing and keeps the first', () => {
  const first = finishCase(defaultState(), c, meta, playAll('risky'), '2026-12-23', NOW);
  assert.equal(first.xp, 30);
  assert.equal(first.state.badges.caseStrong, undefined);
  const replay = playAll('best', 1);
  const res = finishCase(first.state, c, meta, replay, '2026-12-24', NOW + 1);
  assert.equal(res.xp, 0);
  assert.deepEqual(res.badges, []);
  assert.equal(res.state.badges.caseStrong, undefined);
  assert.equal(res.state.xp, 30);
  assert.deepEqual(recordOf(res.state, meta), { plays: 2, first: recordOf(first.state, meta).first, firstDay: '2026-12-23', done: replay });
  assert.equal(finishCase(res.state, c, meta, playAll('best'), '2026-12-24', NOW).xp, 0);
});

test('an unfinished run is not counted', () => {
  const s = defaultState();
  assert.equal(finishCase(s, c, meta, startRun(c, 1), '2026-12-23', NOW).state, s);
});
