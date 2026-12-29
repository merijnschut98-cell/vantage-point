// "Ophalen" as cards. The scheduling and the score are the old ones: the same answers through the old quiz (kept here as
// the reference, it was the body of ui/due.js) and through the cards give the same saved progress.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { applyDue, reviewsToday } from '../src/core/course.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { startQuiz, answerQuiz, hintQuiz, skipQuiz } = await import('./fixtures/oldquiz.js'); // the old session, as the reference
const { renderDue } = await import('../src/ui/due.js');
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });

const TODAY = '2026-12-24';
const L = 'eng.flow.takt';
const mc = (n, more = {}) => ({ q: `Keuze ${n}`, options: ['goed', 'fout', 'x', 'y'], answer: 'goed', why: `Omdat ${n}`, ...more });
const RECALL = [
  mc(0),
  { q: 'Beste', kind: 'best', options: ['goed', 'fout', 'x', 'y'], answer: 'goed', close: 'x', why: 'w' },
  { q: 'Alle', kind: 'all', options: ['a', 'b', 'c', 'd'], answers: ['a', 'c'], why: 'w' },
  { q: 'Volgorde', kind: 'order', items: ['eerst de lange', 'dan de korte', 'tot slot de rest'], why: 'w' },
  { q: 'Paren', kind: 'match', pairs: [['een', 'uno'], ['twee', 'due'], ['drie', 'tre']], why: 'w' },
  { q: 'Woord', kind: 'gap', text: 'De ___ is hoog', accept: ['taktijd'], choices: ['taktijd', 'voorraad', 'marge'], why: 'w' },
  { q: 'Getal', number: 12, tolerance: 0, why: 'w' },
];
const MOD = { lessons: [{ id: L, terms: [{ term: 'goed', def: 'wat klopt' }], recall: RECALL }] };
const id = (n) => `${L}#r${n}`;
const IDS = RECALL.map((_, i) => id(i));
const RIGHT = [mc(0).answer, 'goed', ['a', 'c'], RECALL[3].items, RECALL[4].pairs, 'taktijd', '12'];
const WRONG = ['fout', 'x', ['a', 'b'], [...RECALL[3].items].reverse(), [['een', 'uno'], ['twee', 'tre'], ['drie', 'due']], 'marge', '99'];

const seed = (over = {}) => ({
  ...defaultState(),
  courseReviews: Object.fromEntries(IDS.map((q, i) => [`nl|${q}`, { box: 1 + (i % 4), due: i === 6 ? '2026-12-30' : '2026-12-23', lesson: L, subject: 'eng', lastSure: true }])),
  streak: { count: 3, lastDay: '2026-12-23' }, xp: 40,
  ...over,
});
const tick = () => new Promise((r) => setTimeout(r, 0));
async function open(state = seed(), params = {}, over = {}) {
  const calls = [];
  const app = { t: translator('nl'), lang: 'nl', state, navSeq: 1, day: TODAY, today() { return this.day; }, setState(s) { this.state = s; }, go: (s) => calls.push(s), openModule: () => Promise.resolve(MOD), ...over };
  const root = document.createElement('div');
  document.visibilityState = 'visible';
  const leave = renderDue(app, { subject: 'eng', questionIds: IDS, ...params }, root);
  await tick(); await tick();
  return { app, root, calls, leave, top: () => root.querySelector('.deck-top') };
}
const byText = (el, sel, text) => [...el.querySelectorAll(sel)].find((o) => o.textContent.includes(text));
// One try on the open card, whatever its kind, by tapping as he does.
function attempt(top, n, value) {
  const kind = RECALL[n].kind || ('number' in RECALL[n] ? 'num' : 'mc');
  const clear = (sel) => { for (let b; (b = [...top.querySelectorAll(sel)].find((x) => !x.disabled));) b.click(); };
  if (kind === 'mc' || kind === 'best') { byText(top, '.opt', value).click(); return; }
  if (kind === 'all') for (const b of top.querySelectorAll('.opt-tick')) { if (b.classList.contains('chosen') !== value.includes(b.textContent)) b.click(); }
  if (kind === 'num') top.querySelector('.quiz-num').value = value;
  if (kind === 'gap') byText(top, '.gap-chip', value).click();
  if (kind === 'order') {
    clear('.order-slot.filled');
    for (const x of value) { const b = byText(top, '.order-item', x); if (b) b.click(); } // the first one is there after a hint
  }
  if (kind === 'match') {
    clear('.match-item.paired');
    for (const [l, r] of value) { if (byText(top.querySelectorAll('.match-col')[0], '.match-item', l).disabled) continue; byText(top.querySelectorAll('.match-col')[0], '.match-item', l).click(); byText(top.querySelectorAll('.match-col')[1], '.match-item', r).click(); }
  }
  top.querySelector('.quiz-check').click();
}
// step: 'right' | 'wrong' | 'hint' (then right) | 'hintwrong' | 'late' (wrong, then a hint, then right) | 'skip'
function play(s, n, step) {
  const hint = () => { const b = s.top().querySelector('.quiz-hint-btn'); assert.ok(b, `a hint on question ${n}`); b.click(); };
  if (step === 'skip') { s.top().querySelector('.quiz-skip').click(); return; }
  if (step.startsWith('hint')) hint();
  if (step === 'wrong' || step === 'hintwrong' || step === 'late') attempt(s.top(), n, WRONG[n]);
  if (step === 'late') hint();
  attempt(s.top(), n, RIGHT[n]);
  assert.ok(s.top().querySelector('.fc-back'), `question ${n} turns`);
}
const nextCard = (s) => { const b = s.top().querySelector('.reel-next'); if (b && !b.hidden) b.click(); };

// The old screen without its drawing: the first pass of the quiz, then one applyDue.
function reference(state, steps, extra = {}) {
  const qs = RECALL.map((q, i) => ({ ...q, id: id(i) }));
  let st = startQuiz(qs);
  while (st.phase === 'ask' && st.pass === 1) {
    const n = st.order[st.i];
    if (steps[n] === 'skip') { st = skipQuiz(st, qs); continue; }
    if (steps[n].startsWith('hint')) st = hintQuiz(st, qs);
    st = answerQuiz(st, qs, ['wrong', 'hintwrong', 'late'].includes(steps[n]) ? WRONG[n] : RIGHT[n]);
  }
  return Object.keys(st.firstTry).length ? applyDue(state, { subject: 'eng', results: st.firstTry, sure: st.sure, lang: 'nl', maintenance: false, prep: null, ...extra }, TODAY, 1).state : state;
}
const plain = (s) => { const c = JSON.parse(JSON.stringify(s)); for (const x of c.courses.eng.sessions) x.ts = 1; if (c.ui) delete c.ui.swipeSeen; return c; };

const SCRIPTS = {
  'all right': Array(7).fill('right'),
  'all wrong': Array(7).fill('wrong'),
  'mixed, with hints before and after the first try': ['late', 'hint', 'wrong', 'hint', 'hintwrong', 'right', 'right'],
  'some skipped, the last one too': ['right', 'skip', 'wrong', 'skip', 'right', 'right', 'skip'],
  'all skipped': Array(7).fill('skip'),
};
for (const [name, steps] of Object.entries(SCRIPTS)) {
  test(`the same answers give the same saved progress as before: ${name}`, async () => {
    const s = await open();
    steps.forEach((step, n) => { play(s, n, step); if (n < 6) nextCard(s); });
    assert.deepEqual(plain(s.app.state), plain(reference(seed(), steps)));
    const kept = s.app.state;
    nextCard(s);
    s.leave();
    assert.equal(s.app.state.courseReviews, kept.courseReviews, 'leaving after the end records nothing more');
    assert.equal(s.app.state.xp, kept.xp);
  });
}

test('the same for a refresh before an event and for the weekly question; a second refresh for the event is practice', async () => {
  const steps = SCRIPTS['mixed, with hints before and after the first try'];
  let was = seed();
  let now = seed();
  for (const extra of [{ prep: 'ev1' }, { prep: 'ev1' }, { maintenance: true }]) {
    const s = await open(now, extra);
    steps.forEach((step, n) => { play(s, n, step); nextCard(s); });
    s.leave();
    was = reference(was, steps, extra);
    now = s.app.state;
    assert.deepEqual(plain(now), plain(was));
  }
});

test('a right answer turns the card to the why; the way on opens then; the last card is the result', async () => {
  const s = await open(seed(), { questionIds: [id(0), id(1)] });
  assert.equal(s.root.querySelector('.btn-primary'), null, 'nothing filled');
  assert.equal(s.top().getAttribute('aria-label'), 'Ophalen');
  assert.equal(s.top().querySelector('.fc-count').textContent, 'Vraag 1 van 2');
  attempt(s.top(), 0, 'fout');
  assert.ok(s.top().querySelector('.fc-front'), 'a wrong tap does not turn it');
  assert.equal(s.top().querySelector('.quiz-skip'), null, 'tried: no longer to be skipped');
  attempt(s.top(), 0, 'goed');
  assert.ok(s.top().querySelector('.fc-back').textContent.includes('Omdat 0'));
  assert.equal(s.top().querySelector('.fc-xp'), null, 'no XP per card: it is counted at the end');
  nextCard(s);
  play(s, 1, 'right');
  s.root.querySelector('.icon-btn').click();
  assert.equal(s.calls.length, 0, 'the cross shows the result first');
  assert.ok(s.top().classList.contains('due-done'));
  assert.equal(s.top().querySelector('.xp-line').textContent, '+11 XP');
  s.top().querySelector('.due-back').click();
  assert.deepEqual(s.calls, ['home']);
});

test('leaving after 2 of 5: 2 are recorded, 3 stay due, and leaving again counts nothing twice', async () => {
  const s = await open(seed(), { questionIds: IDS.slice(0, 5) });
  play(s, 0, 'right'); nextCard(s);
  play(s, 1, 'wrong'); nextCard(s);
  s.leave();
  s.leave();
  const r = s.app.state;
  const want = applyDue(seed(), { subject: 'eng', results: { [id(0)]: true, [id(1)]: false }, sure: { [id(0)]: true, [id(1)]: true }, lang: 'nl' }, TODAY, 1).state;
  assert.deepEqual(r.courseReviews, want.courseReviews, 'the boxes as in a finished session');
  assert.equal(r.xp, 41, 'the right one; the 10 for a whole session is not given');
  assert.deepEqual(r.days, {}, 'no round');
  assert.deepEqual(r.streak, { count: 4, lastDay: TODAY }, 'he did practise today');
  for (const n of [2, 3, 4]) assert.deepEqual(r.courseReviews[`nl|${id(n)}`], seed().courseReviews[`nl|${id(n)}`]);
  assert.equal(reviewsToday(r, 'eng', TODAY), 2);
});

test('stopping and starting again after every question pays no more than one session, and one round', async () => {
  let state = seed();
  for (let n = 0; n < 5; n++) {
    const s = await open(state, { questionIds: IDS.slice(n, 5) });
    play(s, n, 'right');
    nextCard(s);
    s.leave();
    state = s.app.state;
  }
  assert.equal(state.xp, 40 + 15);
  assert.deepEqual(state.days, { [TODAY]: 1 });
});

test('a refresh before an event, left halfway: the answers count, it is still offered, and its XP comes once, at the end', async () => {
  const a = await open(seed(), { prep: 'ev1', questionIds: IDS.slice(0, 2) });
  play(a, 0, 'wrong');
  a.leave();
  assert.equal(a.app.state.courseReviews[`nl|${id(0)}`].box, 1);
  assert.equal(a.app.state.xp, 40);
  assert.deepEqual(a.app.state.courses.eng.prepped, []);
  const b = await open(a.app.state, { prep: 'ev1', questionIds: IDS.slice(0, 2) });
  play(b, 0, 'right'); nextCard(b);
  play(b, 1, 'right');
  b.leave();
  assert.equal(b.app.state.xp, 52);
  assert.deepEqual(b.app.state.courses.eng.prepped, ['ev1']);
});

test('another device finished the same refresh while this one lay halfway: the event pays once', () => {
  const part = applyDue(seed(), { subject: 'eng', results: { [id(0)]: true }, lang: 'nl', prep: 'ev1', done: false }, TODAY, 1);
  const synced = { ...part.state, courses: { ...part.state.courses, eng: { ...part.state.courses.eng, prepped: ['ev1'] } } };
  const end = applyDue(synced, { subject: 'eng', results: { [id(1)]: true }, lang: 'nl', prep: 'ev1', after: part.run }, TODAY, 2);
  assert.equal(end.xp, 0);
  assert.deepEqual(end.state.days, {});
});

test('to the background on a wrong first try, then finished: the round and the rest of the XP still come', async () => {
  const s = await open(seed(), { questionIds: IDS.slice(0, 2) });
  play(s, 0, 'right'); nextCard(s);
  attempt(s.top(), 1, 'fout');
  document.visibilityState = 'hidden'; document.dispatchEvent('visibilitychange');
  assert.equal(s.app.state.xp, 41);
  attempt(s.top(), 1, 'goed');
  assert.equal(s.app.state.xp, 51);
  assert.deepEqual(s.app.state.days, { [TODAY]: 1 });
  assert.equal(s.app.state.courses.eng.sessions.length, 1);
  s.leave();
});

test('a wrong first try counts when he leaves on it; opened and left without an answer nothing is stored', async () => {
  const s = await open();
  attempt(s.top(), 0, 'fout');
  s.leave();
  assert.equal(s.app.state.courseReviews[`nl|${id(0)}`].box, 1);
  assert.equal(reviewsToday(s.app.state, 'eng', TODAY), 1);
  const state = seed();
  const o = await open(state);
  o.leave();
  assert.equal(o.app.state, state);
});

test('the app to the background halfway: recorded then, and going on adds up to one session', async () => {
  const steps = ['right', 'wrong', 'right', 'hint', 'right', 'right', 'right'];
  const hide = () => { document.visibilityState = 'hidden'; document.dispatchEvent('visibilitychange'); document.visibilityState = 'visible'; document.dispatchEvent('visibilitychange'); };
  for (const params of [{}, { prep: 'ev1' }]) {
    const s = await open(seed(), params);
    steps.forEach((step, n) => {
      play(s, n, step);
      if (n === 1 || n === 3) { hide(); hide(); }
      if (n === 1) assert.equal(s.app.state.courseReviews[`nl|${id(0)}`].box, 2, 'on the device already');
      nextCard(s);
    });
    assert.equal(s.top().querySelector('.xp-line').textContent, '+16 XP');
    s.leave();
    const got = plain(s.app.state);
    const want = plain(reference(seed(), steps, params));
    const log = got.courses.eng.sessions;
    assert.equal(log.reduce((n, x) => n + x.total, 0), 7, 'the day\'s limit counts each question once');
    assert.equal(log.reduce((n, x) => n + x.correct, 0), 6);
    got.courses.eng.sessions = want.courses.eng.sessions = [];
    assert.deepEqual(got, want);
    hide();
    assert.equal(plain(s.app.state).xp, want.xp, 'the listener is gone with the screen');
  }
});

test('the XP cap holds over the parts of one session, and past midnight the new day keeps the streak', () => {
  const many = (a, b) => Object.fromEntries(Array.from({ length: b - a }, (_, i) => [id(a + i), true]));
  const all = applyDue(seed(), { subject: 'eng', results: many(0, 40), lang: 'nl' }, TODAY, 1);
  let one = applyDue(seed(), { subject: 'eng', results: many(0, 13), lang: 'nl', done: false }, TODAY, 1);
  const two = applyDue(one.state, { subject: 'eng', results: many(13, 40), lang: 'nl', after: one.run }, TODAY, 2);
  assert.equal(one.xp + two.xp, all.xp);
  assert.deepEqual(two.state.days, all.state.days);
  one = applyDue(seed(), { subject: 'eng', results: many(0, 1), lang: 'nl', done: false }, TODAY, 1);
  const next = applyDue(one.state, { subject: 'eng', results: many(1, 2), lang: 'nl', after: one.run }, '2026-12-25', 2);
  assert.equal(one.xp + next.xp, 12);
  assert.deepEqual(next.state.streak, { count: 5, lastDay: '2026-12-25' });
});

test('a question about a chart is asked with its chart, and not asked when the chart did not load', async () => {
  const mod = { lessons: [{ ...MOD.lessons[0], recall: [mc(0), mc(1, { chart: 'c1' })] }] };
  const pic = { kind: 'chart', title: { nl: 'T', en: 'T' }, type: 'columns', x: { labels: [{ nl: 'a', en: 'a' }, { nl: 'b', en: 'b' }] }, axis: { min: 0, max: 10, step: 5 }, series: [{ look: 'solid', label: { nl: 's', en: 's' }, values: [5, 8] }] };
  const params = { questionIds: [id(1), id(0)] };
  const s = await open(seed(), params, { openModule: () => Promise.resolve(mod), loadPictures: () => Promise.resolve({ c1: pic }) });
  assert.ok(s.top().querySelector('.fc-front .chart-svg'));
  s.leave();
  const no = await open(seed(), params, { openModule: () => Promise.resolve(mod), loadPictures: () => Promise.resolve({}) });
  assert.equal(no.top().querySelector('.quiz-q').textContent, 'Keuze 0');
  no.leave();
});

test('stored ids that lead nowhere are not asked, and leave nothing broken', async () => {
  const s = await open(seed(), { questionIds: [`${L}#r99`, 'eng.flow.takt#x<img src=x>', id(0)] });
  play(s, 0, 'right');
  nextCard(s);
  assert.ok(s.top().classList.contains('due-done'));
  const none = await open(seed(), { questionIds: [`${L}#r99`] });
  assert.ok(none.root.querySelector('.load-error'));
  none.leave();
});
