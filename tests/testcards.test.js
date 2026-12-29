// The practice test as one stack of cards: nothing says whether an answer is right before he hands in, he can go back
// and change it, and what is stored is what the old screen stored. The old screen was renderQuiz in one pass plus
// applyTest or applyExtra; it is played here beside the new one with the same answers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { MODULES, topicsOf, loadBank } from '../src/content/courses/index.js';
import { applyTest, composeTest, finalTestId, levelTestId, shownOrder, specOf, testPool, testRecord, topicTestId } from '../src/core/practicetest.js';
import { applyExtra, extraScore, saveSet, setKey, readFlags } from '../src/core/testgen.js';
import { judge, kindOf } from '../src/core/questionkinds.js';
import { seededRng } from '../src/core/lesson.js';

installFakeDom();
const { renderTest, testResultCard } = await import('../src/ui/practicetest.js');
const { renderQuiz } = await import('./fixtures/oldquiz.js');
let still = true; // less motion: no timers between the cards
window.matchMedia = (q) => ({ matches: still && /reduce/.test(q) });

const TODAY = '2026-12-24';
const NOW = 1798000000000;
const META = MODULES.find((m) => m.id === 'pm.plan');
const BANKS = { nl: await loadBank('pm.plan', 'nl'), en: await loadBank('pm.plan', 'en') };
const tick = () => new Promise((r) => setTimeout(r, 0));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const LESSONS = META.lessons.map((id) => ({ id, terms: [], recall: [0, 1].map((i) => ({ q: `${id} ${i}`, options: ['a', 'b'], answer: 'a', why: 'w' })) }));

const seed = (tests = {}, more = {}) => {
  const d = defaultState();
  return { ...d, streak: { count: 2, lastDay: '2026-12-23' }, xp: 45, ...more, courses: { ...d.courses, pm: { ...d.courses.pm, lessons: Object.fromEntries(META.lessons.map((id) => [id, { passed: 1 }])), tests } } };
};
const makeApp = (state, lang = 'nl') => ({
  t: translator(lang), lang, state, navSeq: 1, today: () => TODAY, calls: [], go(...a) { this.calls.push(a); }, setSubject() {}, setState(s) { this.state = s; },
  openModule: async () => ({ lessons: LESSONS }), loadBank: async () => BANKS[lang], loadPictures: async () => ({}),
});
async function open(app, testId) {
  const root = document.createElement('div');
  const leave = renderTest(app, { subject: 'pm', moduleId: 'pm.plan', testId, from: 'module' }, root);
  await tick(); await tick(); await tick();
  const top = () => root.querySelector('.deck-top');
  return {
    app, root, leave, top,
    next: () => { const b = top().querySelector('.reel-next'); assert.ok(b && !b.hidden, 'a way on'); b.click(); },
    prev: () => top().querySelector('.reel-prev').click(),
    key: (k) => document.dispatchEvent('keydown', { key: k }),
    hand: () => top().querySelector('.test-hand').click(),
    cross: () => root.querySelector('.round-top .icon-btn').click(),
    asked: () => top().querySelector('.quiz-q').textContent,
  };
}

// ---- answering as he does, on the old and on the new screen
const texts = (el) => { const x = el.querySelector('.item') || el.querySelector('.opt-text') || el; return x.textContent; };
const pick = (el, sel, text) => [...el.querySelectorAll(sel)].find((o) => texts(o) === String(text));
function fill(el, q, value) {
  const kind = kindOf(q);
  const clear = (sel) => { for (let b; (b = el.querySelector(sel));) b.click(); };
  if (kind === 'num') { const i = el.querySelector('.quiz-num'); i.value = value; i.dispatch('input'); }
  if (kind === 'all') for (const o of q.options) { const b = pick(el, '.opt-tick', o); if (b.classList.contains('chosen') !== value.includes(o)) b.click(); }
  if (kind === 'gap') { const i = el.querySelector('.gap-input'); if (i) { i.value = value; i.dispatch('input'); } else pick(el, '.gap-chip', value).click(); }
  if (kind === 'order') { clear('.order-slot.filled'); for (const x of value) pick(el, '.order-item', x).click(); }
  if (kind === 'match') { clear('.match-item.paired'); for (const [l, r] of value) { pick(el.querySelectorAll('.match-col')[0], '.match-item', l).click(); pick(el.querySelectorAll('.match-col')[1], '.match-item', r).click(); } }
}
const taps = (q) => ['mc', 'best'].includes(kindOf(q));
function answer(el, q, value) {
  if (taps(q)) { pick(el, '.opt', value).click(); return; }
  fill(el, q, value);
  (el.querySelector('.quiz-check') || el.querySelector('.quiz-actions .btn-primary')).click();
}
const right = (q) => {
  const k = kindOf(q);
  return k === 'num' ? String(q.number).replace('.', ',') : k === 'all' ? q.answers : k === 'gap' ? (q.choices ? q.choices.find((c) => judge(q, c)) : q.accept[0]) : k === 'order' ? q.items : k === 'match' ? q.pairs : q.answer;
};
const wrong = (q) => {
  const k = kindOf(q);
  return k === 'num' ? '987654' : k === 'all' ? [q.options.find((o) => !q.answers.includes(o)) || q.options[0]] : k === 'gap' ? (q.choices ? q.choices.find((c) => !judge(q, c)) : 'zzz')
    : k === 'order' ? [...q.items].reverse() : k === 'match' ? q.pairs.map(([l], i) => [l, q.pairs[(i + 1) % q.pairs.length][1]]) : q.options.find((o) => o !== q.answer);
};
const drawOf = (state, testId, lang) => {
  const rec = testRecord(state, 'pm', testId);
  return composeTest(specOf(META, testId), testPool(META, LESSONS, BANKS[lang]), { attempt: rec ? rec.attempts : 0, lastIds: rec ? rec.items : [] });
};
// The old screen: every question once, then the score.
function oldTest(state, testId, lang, values) {
  const app = makeApp(state, lang);
  const questions = drawOf(state, testId, lang);
  const box = document.createElement('div');
  let res = null;
  renderQuiz(app, { questions, onePass: true, onDone() {}, onScore: (firstTry) => { res = applyTest(app.state, { subject: 'pm', testId, questions, results: firstTry, lang }, TODAY, Date.now()); } }, box);
  questions.forEach((q, i) => answer(box, q, values[i]));
  app.setState(res.state);
  testResultCard(app, res, { meta: META, spec: specOf(META, testId), subject: 'pm' }); // it stores that Ken's own moment was seen
  return { ...res, state: app.state };
}
const frozen = async (fn) => { const had = Date.now; Date.now = () => NOW; try { return await fn(); } finally { Date.now = had; } };

test('random runs: the same answers store the same progress as the old screen, also when he goes back and changes them', () => frozen(async () => {
  const rng = seededRng(805);
  const ids = [levelTestId(META.id, 1), levelTestId(META.id, 3), finalTestId(META.id), ...topicsOf(META).slice(0, 2).map((tp) => topicTestId(META.id, tp.id))];
  const seen = { passed: 0, missed: 0, gold: 0, kinds: new Set(), changed: 0 };
  for (let n = 0; n < 60; n++) {
    const lang = n % 2 ? 'en' : 'nl';
    const testId = ids[n % ids.length];
    const had = n % 3 ? {} : { [testId]: { best: [40, 85, 95][n % 9 / 3], last: 40, attempts: 1 + (n % 4), lastDay: '2026-12-20', byTopic: {}, items: [] } };
    const state = seed(had, n % 4 ? {} : { xpDays: { [TODAY]: 25 } });
    const questions = drawOf(state, testId, lang);
    const share = [0.5, 0.85, 1][n % 3];
    const values = questions.map((q) => (rng() < share ? right(q) : wrong(q)));
    const s = await open(makeApp(state, lang), testId);
    s.next();
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      seen.kinds.add(kindOf(q));
      assert.equal(s.asked(), q.q);
      const detour = rng();
      if (detour < 0.25) { // first something else, later the answer that counts
        answer(s.top(), q, judge(q, values[i]) ? wrong(q) : right(q));
        s.key('ArrowLeft');
        assert.equal(s.asked(), q.q, 'back on the same question');
        seen.changed += 1;
      }
      if (detour > 0.8 && !taps(q)) { fill(s.top(), q, values[i]); s.key('ArrowRight'); } // a swipe instead of the button
      else answer(s.top(), q, values[i]);
      if (rng() < 0.15 && i) { s.prev(); s.prev(); s.next(); s.next(); } // a look back changes nothing
      assert.equal(s.app.state, state, 'nothing is stored during the test');
    }
    s.hand();
    const want = oldTest(state, testId, lang, values);
    assert.deepEqual(s.app.state, want.state, `run ${n}, ${testId}`);
    assert.equal(s.root.querySelector('.result-figure').textContent, `${want.pct}%`);
    seen[want.passed ? 'passed' : 'missed'] += 1;
    if (want.gold) seen.gold += 1;
    s.leave();
  }
  assert.ok(seen.passed > 10 && seen.missed > 10 && seen.gold > 5 && seen.changed > 100, JSON.stringify({ ...seen, kinds: [...seen.kinds] }));
  assert.deepEqual([...seen.kinds].sort(), ['all', 'best', 'gap', 'match', 'mc', 'num', 'order'].filter((k) => BANKS.nl.items.some((q) => kindOf(q) === k)));
}));

const tap = (s) => s.top().dispatch('click', { target: s.top().querySelector('.quiz-q') }); // on the text of the card

// ---- the extra test, with every kind and flags
const LESSON = topicsOf(META)[0].levels[0];
const ai = (n, more) => ({ id: `${LESSON}#g${n}`, src: 'ai', topic: topicsOf(META)[0].id, level: 1, q: `Extra ${n}`, why: 'w', source: { lesson: LESSON, quote: 'q' }, ...more });
const SET = { id: 'g1', ts: 1000, items: [
  ai(1, { options: ['a', 'b', 'c', 'd'], answer: 'a' }),
  ai(2, { kind: 'all', options: ['alfa', 'bravo', 'charlie', 'delta'], answers: ['alfa', 'charlie'] }),
  ai(3, { kind: 'order', items: ['een', 'twee', 'drie'] }),
  ai(4, { kind: 'match', pairs: [['x', '1'], ['y', '2'], ['z', '3']] }),
  ai(5, { kind: 'gap', text: 'Een ___ hier', accept: ['woord'] }),
  ai(6, { number: 12, tolerance: 0.1, unit: 'uur' }),
] };
async function withStorage(fn) {
  const mem = new Map();
  const had = globalThis.localStorage;
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  try { return await fn(globalThis.localStorage); } finally { globalThis.localStorage = had; }
}
const TOPIC = topicTestId(META.id, topicsOf(META)[0].id);
async function openExtra(store) {
  saveSet(store, setKey('nl', META.id, topicsOf(META)[0].id), SET);
  const state = { ...seed(), settings: { ...defaultState().settings, apiKey: 'sk-test' } };
  const s = await open(makeApp(state), TOPIC);
  s.root.querySelector('.test-extra-sets button').click();
  await tick(); await tick();
  return { ...s, state };
}

test('random runs of an extra test: the same answers and flags store the same as the old screen', () => frozen(() => withStorage(async (store) => {
  const rng = seededRng(24);
  for (let n = 0; n < 40; n++) {
    const s = await openExtra(store);
    const questions = SET.items.map((q) => shownOrder(q, `${SET.ts}|${q.id}`));
    const plan = questions.map((q) => { const x = rng(); return x < 0.2 ? null : x < 0.6 ? right(q) : wrong(q); });
    questions.forEach((q, i) => {
      assert.equal(s.asked(), q.q);
      if (plan[i] == null) s.top().querySelector('.quiz-flag').click(); else answer(s.top(), q, plan[i]);
    });
    s.hand();
    const flagged = new Set();
    const box = document.createElement('div');
    let want = null;
    renderQuiz(makeApp(s.state), { questions, onePass: true, onDone() {},
      flag: { canFlag: () => true, isFlagged: (q) => flagged.has(q.id), onFlag: (q) => flagged.add(q.id) },
      onScore: (results) => { want = { ...applyExtra(s.state, { subject: 'pm', moduleId: META.id, topicId: topicsOf(META)[0].id, questions, results, flagged: [...flagged], lang: 'nl', lessons: LESSONS }, TODAY, NOW), score: extraScore(questions, results, flagged) }; } }, box);
    questions.forEach((q, i) => { if (plan[i] == null) box.querySelector('.quiz-flag').click(); else answer(box, q, plan[i]); });
    assert.deepEqual(s.app.state, want.state, `run ${n}`);
    if (want.score.total) assert.equal(s.root.querySelector('.test-extra-done .check-score').textContent, translator('nl')('testScore', want.score.correct, want.score.total, want.score.pct));
    s.leave();
  }
})));

// ---- nothing gives the answer away
const MARKS = ['.fc-wrong', '.fc-right', '.fc-wrong-part', '.fc-wrong-label', '.fc-back', '.fc-buzz', '.ok-glow', '.fc-petrol', '.quiz-hint-btn', '.fc-reveal'];
test('silent: a right and a wrong answer look and sound the same, at the tap, after it and when he goes back; Controleer is not there', async () => {
  const state = seed();
  const testId = finalTestId(META.id);
  const questions = drawOf(state, testId, 'nl');
  for (const quietMotion of [true, false]) {
    still = quietMotion;
    try {
      const shots = [];
      for (const value of [right, wrong]) {
        const s = await open(makeApp(state), testId);
        const log = [];
        // what the tap leaves is in class names and text; the chosen option differs, so its place is taken out
        const look = () => { for (const m of MARKS) assert.equal(s.root.querySelector(m), null, m); log.push(s.root.querySelector('.fc-live') ? s.root.querySelector('.fc-live').textContent : ''); assert.doesNotMatch(s.root.textContent, /Niet goed|Controleer|Het antwoord/); };
        s.next();
        for (const q of questions.slice(0, quietMotion ? 99 : 7)) {
          assert.equal(s.asked(), q.q);
          answer(s.top(), q, value(q));
          look();
          if (!quietMotion) { await wait(170); look(); }
        }
        s.key('ArrowLeft'); look();
        shots.push(log);
        s.leave();
      }
      assert.deepEqual(shots[0], shots[1]);
    } finally { still = true; }
  }
});

test('he goes back and changes an answer; an answer he takes away is open again and holds him there', async () => {
  const testId = finalTestId(META.id);
  const questions = drawOf(seed(), testId, 'nl');
  const s = await open(makeApp(seed()), testId);
  s.next();
  s.key('ArrowRight');
  assert.equal(s.asked(), questions[0].q, 'no way past an open question');
  const all = questions.findIndex((q) => kindOf(q) === 'all');
  const mc = questions.findIndex((q) => taps(q));
  assert.ok(all >= 0 && mc >= 0);
  for (const q of questions) answer(s.top(), q, wrong(q));
  assert.ok(s.top().classList.contains('hand-in'));
  s.prev();
  while (s.asked() !== questions[all].q) s.prev();
  for (const b of s.top().querySelectorAll('.opt-tick')) if (b.classList.contains('chosen')) b.click();
  assert.equal(s.top().querySelector('.reel-next').hidden, true);
  s.key('ArrowRight');
  assert.equal(s.asked(), questions[all].q);
  s.cross();
  assert.equal(s.app.calls.length, 1, 'one answer is open: the cross leaves');
  fill(s.top(), questions[all], right(questions[all]));
  s.key('ArrowRight');
  while (s.asked() !== questions[mc].q) { if (questions.findIndex((q) => q.q === s.asked()) > mc) s.prev(); else s.next(); }
  assert.ok(pick(s.top(), '.opt', wrong(questions[mc])).classList.contains('chosen'), 'his answer is still marked');
  answer(s.top(), questions[mc], right(questions[mc]));
  while (!s.top().classList.contains('hand-in')) s.next();
  s.key('ArrowRight');
  assert.match(s.root.querySelector('.reel-hint').textContent, /Lever in/, 'a swipe does not hand in');
  assert.ok(s.top().classList.contains('hand-in'));
  s.hand();
  assert.equal(s.app.state.courses.pm.sessions[0].correct, 2);
  s.leave();
});

test('leaving: before the end and at the hand-in card nothing is stored; with every question answered the cross goes to that card first', async () => {
  const testId = finalTestId(META.id);
  const state = seed();
  const questions = drawOf(state, testId, 'nl');
  const s = await open(makeApp(state), testId);
  s.next();
  for (const q of questions) answer(s.top(), q, right(q));
  s.prev();
  assert.equal(s.root.querySelector('main').getAttribute('data-step'), '1', 'the back of the phone does the same');
  s.cross();
  assert.ok(s.top().classList.contains('hand-in'));
  assert.equal(s.root.querySelector('main').getAttribute('data-step'), null);
  assert.deepEqual(s.app.calls, []);
  s.cross();
  assert.deepEqual(s.app.calls.at(-1), ['module', { subject: 'pm', moduleId: 'pm.plan' }]);
  assert.equal(s.app.state, state);
  // handed in twice (a double tap): once
  const hand = s.top().querySelector('.test-hand');
  hand.click(); hand.click();
  assert.equal(s.app.state.courses.pm.tests[testId].attempts, 1);
  s.key('ArrowLeft');
  assert.ok(s.top().classList.contains('test-done'), 'no way back to the questions');
  s.leave();
});

test('the answer cards: the misses first; a tap turns one to the right answer and the why; nothing is stored', async () => {
  const testId = finalTestId(META.id);
  const questions = drawOf(seed(), testId, 'nl');
  const s = await open(makeApp(seed()), testId);
  s.next();
  questions.forEach((q, i) => answer(s.top(), q, i % 3 === 1 ? wrong(q) : right(q)));
  s.hand();
  const stored = s.app.state;
  assert.match(s.top().textContent, /de foute eerst/);
  const missed = questions.filter((q, i) => i % 3 === 1);
  for (const [k, q] of [...missed, ...questions.filter((x) => !missed.includes(x))].entries()) {
    s.next();
    const bad = k < missed.length;
    assert.equal(s.asked(), q.q);
    assert.match(s.top().querySelector('.fc-count').textContent, bad ? new RegExp(`^Fout, ${k + 1} van ${missed.length}$`) : /^Goed, /);
    assert.ok(s.top().querySelector('.fc-yours').textContent.startsWith('Jouw antwoord: '));
    assert.ok(!s.top().textContent.includes(q.why), 'the front keeps the why');
    if (k % 2) s.top().querySelector('.answer-turn').click(); else tap(s);
    const back = s.top().querySelector('.fc-back');
    assert.equal(back.querySelector('.fc-title').textContent, bad ? 'Niet goed' : 'Goed');
    assert.equal(back.querySelector('.fc-why').textContent, q.why);
    assert.equal(!!back.querySelector('.fc-yours'), bad);
    if (kindOf(q) === 'best') assert.match(back.textContent, /Ook verdedigbaar/);
  }
  assert.equal(s.top().querySelector('.reel-next'), null, 'the last card');
  assert.equal(s.app.state, stored);
  s.cross();
  assert.equal(s.app.calls.length, 1);
  s.leave();
});

test('an extra test: a flagged question says so when he comes back to it; flagged on an answer card it leaves the score on the result', () => withStorage(async (store) => {
  const s = await openExtra(store);
  const questions = SET.items.map((q) => shownOrder(q, `${SET.ts}|${q.id}`));
  s.top().querySelector('.quiz-flag').click();
  s.prev();
  assert.match(s.top().textContent, /Gemeld als onjuist/);
  assert.equal(s.top().querySelector('.opt'), null);
  s.next();
  for (const q of questions.slice(1)) answer(s.top(), q, q === questions[1] ? wrong(q) : right(q));
  s.hand();
  const score = () => s.root.querySelector('.test-extra-done .check-score').textContent;
  assert.match(score(), /^4 van 5 goed/);
  const stored = s.app.state;
  s.next();
  assert.equal(s.asked(), questions[1].q);
  tap(s);
  s.top().querySelector('.fc-back .quiz-flag').click();
  assert.match(s.top().textContent, /Gemeld als onjuist/);
  assert.match(score(), /^4 van 4 goed/);
  assert.equal(readFlags(store).length, 2);
  assert.equal(s.app.state, stored);
  for (let i = 0; i < 5; i++) s.next();
  assert.match(s.top().querySelector('.fc-count').textContent, /^Gemeld, 1 van 1$/);
  assert.equal(s.top().querySelector('.answer-turn'), null);
  s.leave();
}));

test('text from a set goes in as text, on the questions and on the answer cards', () => withStorage(async (store) => {
  const had = SET.items;
  SET.items = [ai(1, { options: ['<img src=x>', 'b', 'c', 'd'], answer: 'b', q: '<b>x</b>', why: '<i>w</i>' })];
  try {
    const s = await openExtra(store);
    answer(s.top(), SET.items[0], '<img src=x>');
    s.hand(); s.next(); s.top().querySelector('.answer-turn').click();
    assert.ok(s.top().textContent.includes('<img src=x>') && s.top().textContent.includes('<i>w</i>'));
    assert.equal(s.root.querySelectorAll('i').length + s.root.querySelectorAll('b').length, s.root.querySelectorAll('b').length);
    s.leave();
  } finally { SET.items = had; }
}));

// ---- the hand-in card, and a finished test that is not handed in
const finish = (s, questions, value = right) => { s.next(); for (const q of questions) answer(s.top(), q, value(q)); };
test('from an early question the cross comes to a whole hand-in card, never an empty one', async () => {
  const testId = finalTestId(META.id);
  const questions = drawOf(seed(), testId, 'nl');
  const s = await open(makeApp(seed()), testId);
  finish(s, questions);
  for (let i = 0; i < 6; i++) s.prev();
  assert.equal(s.asked(), questions[questions.length - 6].q);
  s.cross();
  assert.ok(s.top().classList.contains('hand-in'));
  assert.ok(s.top().querySelector('.test-hand'), 'the button is there');
  s.hand();
  assert.equal(s.app.state.courses.pm.tests[testId].last, 100);
  s.leave();
});

test('a number on the hand-in card goes to that question, and the way on from there comes back to the card', async () => {
  const testId = finalTestId(META.id);
  const questions = drawOf(seed(), testId, 'nl');
  const s = await open(makeApp(seed()), testId);
  finish(s, questions);
  const nr = (i) => s.top().querySelectorAll('.test-jump button')[i];
  assert.equal(s.top().querySelectorAll('.test-jump button').length, questions.length);
  assert.equal(nr(0).getAttribute('aria-label'), 'Vraag 1');
  const at = questions.findIndex((q, i) => i > 0 && i < questions.length - 2 && taps(q));
  nr(at).click();
  assert.equal(s.asked(), questions[at].q);
  s.key('ArrowRight');
  assert.ok(s.top().classList.contains('hand-in'), 'looked only');
  nr(at).click();
  answer(s.top(), questions[at], wrong(questions[at]));
  assert.ok(s.top().classList.contains('hand-in'), 'changed');
  nr(at).click();
  s.prev();
  assert.equal(s.asked(), questions[at - 1].q);
  s.next();
  assert.equal(s.asked(), questions[at].q);
  s.next();
  assert.equal(s.asked(), questions[at + 1].q, 'after a step back it is the plain row of questions again');
  s.cross();
  s.hand();
  assert.equal(s.app.state.courses.pm.sessions[0].correct, questions.length - 1);
  s.leave();
});

test('random runs: a finished test he left comes back at the hand-in card with every answer, and stores the same as handed in at once', () => frozen(() => withStorage(async (store) => {
  const rng = seededRng(31);
  const ids = [levelTestId(META.id, 2), finalTestId(META.id), topicTestId(META.id, topicsOf(META)[1].id)];
  for (let n = 0; n < 24; n++) {
    const lang = n % 2 ? 'en' : 'nl';
    const testId = ids[n % 3];
    const state = seed(n % 4 ? {} : { [testId]: { best: 60, last: 60, attempts: 1 + n, lastDay: '2026-12-20', byTopic: {}, items: [] } });
    const questions = drawOf(state, testId, lang);
    const values = questions.map((q) => (rng() < 0.6 ? right(q) : wrong(q)));
    const first = await open(makeApp(state, lang), testId);
    first.next();
    questions.forEach((q, i) => { answer(first.top(), q, values[i]); if (i === questions.length - 2) assert.equal(store.getItem('vp:test:kept'), null, 'not finished: not kept'); });
    first.leave(); // the app closed, or back twice
    assert.equal(first.app.state, state);
    const s = await open(makeApp(state, lang), testId);
    assert.ok(s.top().classList.contains('hand-in'));
    assert.match(s.top().textContent, /nog niet ingeleverd|not handed it in yet/);
    if (n % 3 === 1) { // one more change, on a card built from what was kept
      const i = Math.floor(rng() * questions.length);
      values[i] = judge(questions[i], values[i]) ? wrong(questions[i]) : right(questions[i]);
      s.top().querySelectorAll('.test-jump button')[i].click();
      answer(s.top(), questions[i], values[i]);
    } else if (n % 3 === 2) for (let i = questions.length - 1; i >= 0; i--) { s.prev(); assert.equal(s.asked(), questions[i].q); }
    if (n % 3 === 2) s.cross();
    s.hand();
    assert.deepEqual(s.app.state, oldTest(state, testId, lang, values).state, `run ${n}`);
    assert.equal(store.getItem('vp:test:kept'), null, 'handed in: gone');
    s.leave();
  }
})));

test('kept answers that do not fit are left alone: another attempt, another language, another test, damaged text', () => withStorage(async (store) => {
  const testId = finalTestId(META.id);
  const questions = drawOf(seed(), testId, 'nl');
  const s = await open(makeApp(seed()), testId);
  finish(s, questions);
  s.leave();
  const good = store.getItem('vp:test:kept');
  const fresh = async (app, id = testId) => { const x = await open(app, id); assert.ok(x.top().classList.contains('test-intro')); x.leave(); };
  await fresh(makeApp(seed(), 'en'));
  await fresh(makeApp(seed({ [testId]: { best: 50, last: 50, attempts: 1, lastDay: TODAY, byTopic: {}, items: [] } })));
  await fresh(makeApp(seed()), levelTestId(META.id, 1));
  const bad = (fn) => { const k = JSON.parse(good); fn(k); return JSON.stringify(k); };
  for (const text of ['', '{', 'null', '[]', bad((k) => { k.values = null; }), bad((k) => { k.values.pop(); }), bad((k) => { k.values[0] = { x: 1 }; }), bad((k) => { k.values = k.values.map(() => '<img src=x>'); }), bad((k) => { k.values = k.values.map(() => [[1]]); })]) {
    store.setItem('vp:test:kept', text);
    await fresh(makeApp(seed()));
  }
  store.setItem('vp:test:kept', good);
  const again = await open(makeApp(seed()), testId);
  assert.ok(again.top().classList.contains('hand-in'));
  again.leave();
}));

test('a double tap on an answer does not answer the next question or hand in', async () => {
  const testId = finalTestId(META.id);
  const s = await open(makeApp(seed()), testId);
  s.next();
  const stopped = (detail) => { let n = 0; s.root.querySelector('main').dispatch('click', { detail, stopPropagation() { n += 1; } }); return n > 0; };
  assert.ok(stopped(2), 'right after the card changed');
  assert.ok(!stopped(1), 'a tap of its own');
  assert.ok(!stopped(0), 'a key');
  s.leave();
});

test('the words to choose from for a gap do not start with the right one: a test shows them shuffled', () => {
  const at = [0, 0, 0, 0];
  for (let i = 0; i < 200; i++) {
    const q = { id: `b${i}`, kind: 'gap', text: 'a ___', q: 'x', choices: ['goed', 'fout', 'mis'], accept: ['goed'] };
    const shown = shownOrder(q, `t|${q.id}`);
    assert.deepEqual([...shown.choices].sort(), ['fout', 'goed', 'mis']);
    at[shown.choices.indexOf('goed')] += 1;
  }
  assert.ok(at[0] < 100 && at[1] > 40 && at[2] > 40, at.join());
});
