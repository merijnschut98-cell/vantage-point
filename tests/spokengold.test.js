// The spoken gold check (docs/superpowers/plans/2026-12-23-speak-gold-check.md): gold in a Speaking module with a
// set piece needs the final test and one recording he rates 4 or higher himself. Stored as numbers only in
// courses.speak.spoken; medals already earned stay.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES } from '../src/content/courses/index.js';
import { medalFor, awardFlair, afterSync, storedMedal, goldSteps } from '../src/core/flair.js';
import { cleanSpoken, mergeSpoken, setSpoken, spokenRating, SPOKEN_CAP } from '../src/core/spoken.js';
import { load, save, defaultState } from '../src/core/storage.js';
import { mergeStates, syncable, restoreState } from '../src/core/sync.js';
import { finalTestId } from '../src/core/testrules.js';

const meta = (id) => MODULES.find((m) => m.id === id);
const WORDS = meta('speak.words');
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
const reload = (s) => { const b = mem(); save(b, s); return load(b); };
const rec = (best) => ({ best, last: best, attempts: 1, lastDay: '2026-12-23', byTopic: {}, items: [] });
// Silver on a module: every level passed with a perfect quiz; best: the final test score, or none.
const silver = (m, best = null, extra = {}) => {
  const s = defaultState();
  const lessons = Object.fromEntries(m.lessons.map((id) => [id, { passed: 1, perfect: 1 }]));
  s.courses[m.subject] = { ...s.courses[m.subject], lessons, ...(best === null ? {} : { tests: { [finalTestId(m.id)]: rec(best) } }), ...extra };
  return s;
};
const tier = (s, m = WORDS) => storedMedal(s, m.subject, m.id);

test('every live speaking module has the spoken check; no other module has it', () => {
  assert.deepEqual(MODULES.filter((m) => m.spokenCheck).map((m) => m.id), MODULES.filter((m) => m.subject === 'speak' && !m.coming).map((m) => m.id));
});

test('the test at 90 without a recording is silver; then a 4 gives gold, once', () => {
  let s = awardFlair(silver(WORDS, 90), 10).state;
  assert.equal(tier(s), 'silver');
  assert.deepEqual(goldSteps(s, WORDS), { test: false, spoken: true });
  s = setSpoken(s, WORDS.id, 4, 20);
  const first = awardFlair(s, 20);
  assert.deepEqual(first.medals, [{ subject: 'speak', moduleId: 'speak.words', tier: 'gold' }]);
  assert.deepEqual(goldSteps(first.state, WORDS), { test: false, spoken: false });
  assert.deepEqual(awardFlair(setSpoken(first.state, WORDS.id, 5, 30), 30).medals, []);
});

test('a 3 stays silver and a later 5 gives gold', () => {
  let s = awardFlair(setSpoken(silver(WORDS, 100), WORDS.id, 3, 10), 10).state;
  assert.equal(tier(s), 'silver');
  s = awardFlair(setSpoken(s, WORDS.id, 5, 20), 20).state;
  assert.equal(tier(s), 'gold');
});

test('recording first, test later: gold at the test', () => {
  let s = awardFlair(setSpoken(silver(WORDS), WORDS.id, 5, 10), 10).state;
  assert.equal(tier(s), 'silver');
  assert.deepEqual(goldSteps(s, WORDS), { test: true, spoken: false });
  s = { ...s, courses: { ...s.courses, speak: { ...s.courses.speak, tests: { [finalTestId(WORDS.id)]: rec(92) } } } };
  assert.equal(tier(awardFlair(s, 20).state), 'gold');
});

test('the recording alone is not gold; an old perfect module check stays gold on its own, as it was', () => {
  assert.equal(medalFor(setSpoken(silver(WORDS, 89), WORDS.id, 5, 1), WORDS), 'silver');
  const check = silver(WORDS, null, { checks: { 'speak.words': { last: '2026-12-01', best: 10, total: 10, perfect: '2026-12-01' } } });
  assert.equal(medalFor(check, WORDS), 'gold');
  assert.deepEqual(goldSteps(check, WORDS), { test: false, spoken: false });
});

test('the rating of one module does not count for another', () => {
  const VOICE = meta('speak.voice');
  assert.equal(medalFor(setSpoken(silver(VOICE, 95), WORDS.id, 5, 1), VOICE), 'silver');
});

test('a gold stored before this version stays after load, after awardFlair and after a sync', () => {
  const s = silver(WORDS, 95, { medals: { 'speak.words': { tier: 'gold', ts: 5 } } });
  const back = reload(s);
  assert.equal(tier(back), 'gold');
  assert.equal(tier(awardFlair(back, 99).state), 'gold');
  const merged = afterSync(mergeStates(back, syncable(reload(silver(WORDS, 95)))), 100);
  assert.equal(tier(merged), 'gold');
  assert.equal(tier(mergeStates(reload(awardFlair(silver(WORDS, 95), 1).state), syncable(back))), 'gold');
});

test('other subjects keep gold from the test alone', () => {
  for (const id of ['eng.gridbasics', 'pm.plan', 'perf.data']) {
    const m = meta(id);
    assert.equal(m.spokenCheck, undefined, id);
    assert.equal(medalFor(silver(m, 90), m), 'gold', id);
  }
});

test('cleanSpoken keeps numbers for speak ids only, whatever it is given', () => {
  for (const v of ['x', 7, null, undefined, [{ rating: 5, ts: 1 }]]) assert.deepEqual(cleanSpoken(v), {});
  const hostile = JSON.parse('{"__proto__":{"rating":5,"ts":1},"constructor":{"rating":5,"ts":1},"eng.flow":{"rating":5,"ts":1},"speak.words":{"rating":9,"ts":1},"speak.voice":{"rating":4.5,"ts":1},"speak.talk":{"rating":"5","ts":1},"speak.a":{"rating":5,"ts":"1"},"speak.b":null,"speak.<img>":{"rating":5,"ts":1},"speak.c":{"rating":0,"ts":1}}');
  const out = cleanSpoken(hostile);
  assert.deepEqual(out, {});
  assert.equal(Object.getPrototypeOf(out), Object.prototype);
  // an id this version does not know is kept; extra fields (words, audio) are dropped
  assert.deepEqual(cleanSpoken({ 'speak.later': { rating: 5, ts: 3, text: 'hello', audio: 'data:' } }), { 'speak.later': { ts: 3, rating: 5 } });
  const many = Object.fromEntries(Array.from({ length: 500 }, (_, i) => [`speak.m${String(i).padStart(3, '0')}`, { rating: 3, ts: i }]));
  assert.equal(Object.keys(cleanSpoken(many)).length, SPOKEN_CAP);
  assert.equal(SPOKEN_CAP, 20);
  // a row full of ids nobody knows never pushes out the rating of a module that has the check
  const own = { 'speak.words': { ts: 1, rating: 5 }, 'speak.voice': { ts: 2, rating: 4 } };
  assert.equal(cleanSpoken({ ...many, ...own })['speak.words'].rating, 5);
  for (const m of [mergeSpoken(own, many), mergeSpoken(many, own)]) assert.deepEqual([m['speak.words'], m['speak.voice'], Object.keys(m).length], [own['speak.words'], own['speak.voice'], SPOKEN_CAP]);
});

test('merge: the higher rating, then the earlier moment, the same in either order', () => {
  const a = { 'speak.words': { rating: 3, ts: 50 }, 'speak.voice': { rating: 4, ts: 90 } };
  const b = { 'speak.words': { rating: 5, ts: 80 }, 'speak.voice': { rating: 4, ts: 70 }, 'speak.later': { rating: 2, ts: 1 } };
  const want = { 'speak.voice': { ts: 70, rating: 4 }, 'speak.words': { ts: 80, rating: 5 }, 'speak.later': { ts: 1, rating: 2 } };
  assert.equal(JSON.stringify(mergeSpoken(a, b)), JSON.stringify(want));
  assert.equal(JSON.stringify(mergeSpoken(b, a)), JSON.stringify(want));
  const with_ = (x) => reload(silver(WORDS, null, { spoken: x }));
  const one = mergeStates(with_(a), syncable(with_(b)));
  const two = mergeStates(with_(b), syncable(with_(a)));
  assert.deepEqual(one.courses.speak.spoken, want);
  assert.deepEqual(two.courses.speak.spoken, want);
});

test('a lower rating later does not overwrite a higher one', () => {
  const s = setSpoken(setSpoken(defaultState(), 'speak.words', 5, 1), 'speak.words', 2, 9);
  assert.equal(spokenRating(s, 'speak.words'), 5);
  assert.equal(spokenRating(defaultState(), 'speak.words'), 0);
});

test('stored data is cleaned on load, on sync and on restore; a state without it gets no new field', () => {
  assert.equal('spoken' in reload(defaultState()).courses.speak, false);
  assert.equal('spoken' in mergeStates(reload(defaultState()), syncable(reload(defaultState()))).courses.speak, false);
  const dirty = silver(WORDS, null, { spoken: { 'speak.words': { rating: 5, ts: 2, note: 'x' }, bad: { rating: 5, ts: 2 } } });
  const clean = { 'speak.words': { ts: 2, rating: 5 } };
  assert.deepEqual(reload(dirty).courses.speak.spoken, clean);
  assert.deepEqual(mergeStates(defaultState(), dirty).courses.speak.spoken, clean);
  assert.deepEqual(restoreState(defaultState(), reload(dirty)).courses.speak.spoken, clean);
  assert.deepEqual(reload(silver(WORDS, null, { spoken: 'junk' })).courses.speak.spoken, {});
});

test('three devices in any order, a clock that is wrong and a repeated sync: the same rating, gold once, no XP', () => {
  const start = reload(awardFlair(silver(WORDS, 95), 1).state);
  const dev = (rating, ts) => reload(awardFlair(setSpoken(start, WORDS.id, rating, ts), 5).state);
  const [a, b, c] = [dev(3, 9e15), dev(5, -4), dev(5, 1e300)];
  const results = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]].map((list) => list.reduce((x, y) => afterSync(mergeStates(x, syncable(y)), 50)));
  for (const r of results) {
    assert.deepEqual(r.courses.speak.spoken, { 'speak.words': { ts: -4, rating: 5 } });
    assert.equal(tier(r), 'gold');
    assert.equal(r.xp, start.xp);
    const again = afterSync(mergeStates(r, syncable(c)), 60);
    assert.deepEqual(again.courses.speak, r.courses.speak);
    assert.deepEqual(awardFlair(again, 70).medals, []);
  }
});

test('after a sync the medal follows from a recording made on the other phone', () => {
  const here = reload(awardFlair(silver(WORDS, 95), 1).state);
  const there = reload(setSpoken(silver(WORDS), WORDS.id, 4, 2));
  assert.equal(tier(afterSync(mergeStates(here, syncable(there)), 3)), 'gold');
});

test('each module with the check has a set piece in nl and en that passes the validator, equal in both', async () => {
  const { checkSetPiece } = await import('../src/content/courses/validate.js');
  const { loadModule } = await import('../src/content/courses/index.js');
  for (const m of MODULES.filter((x) => x.spokenCheck)) {
    const [en, nl] = [await loadModule('speak', m.id, 'en'), await loadModule('speak', m.id, 'nl')];
    assert.deepEqual(checkSetPiece(en, nl, m), [], m.id);
    assert.equal(nl.setPiece.voice.kind, 'free');
    assert.match(checkSetPiece(en, { ...nl, setPiece: undefined }, m).join(), /needs a task/);
    assert.match(checkSetPiece(en, { ...nl, setPiece: { ...nl.setPiece, voice: { ...nl.setPiece.voice, seconds: 30 } } }, m).join(), /differs/);
    assert.match(checkSetPiece(en, nl, { ...m, spokenCheck: undefined }).join(), /no spokenCheck/);
  }
});
