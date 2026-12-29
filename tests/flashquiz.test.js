import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const { CONFIRM_MS, FLIP_MS } = await import('../src/ui/flashcard.js');
const { sampleLesson } = await import('./fixtures/micro-sample.js');
const { againOrder } = await import('../src/core/cards.js');
const tNl = translator('nl');
const fakeApp = (over = {}) => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; }, ...over });
const qs = () => [
  { id: 'eng.fx.a#r0', q: 'Vraag een', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom een' },
  { id: 'eng.fx.b#r0', q: 'Vraag twee', options: ['juist', 'fout', 'x', 'y'], answer: 'juist', why: 'Waarom twee' },
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const still = (fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); try { return fn(); } finally { window.matchMedia = mm; } };
const opt = (box, text) => [...box.querySelectorAll('.opt')].find((o) => o.textContent.startsWith(text));
const run = (over = {}) => {
  const box = document.createElement('div');
  const seen = { cards: [], faces: [], done: [] };
  const ctl = renderFlashQuiz(fakeApp(over.app), { questions: qs(), onCard: (c) => seen.cards.push(c), onFace: (f) => seen.faces.push(f), onDone: (d) => seen.done.push(d), ...over }, box);
  return { box, ctl, seen };
};
const text = (box, sel) => box.querySelector(sel).textContent;

test('a wrong tap buzzes, outlines and locks that option; the others stay live', () => {
  const { box, seen } = run();
  opt(box, 'fout').click();
  const w = opt(box, 'fout');
  assert.ok(w.classList.contains('fc-wrong'));
  assert.equal(w.getAttribute('aria-disabled'), 'true');
  assert.equal(w.querySelectorAll('.fc-wrong-label').length, 1);
  assert.ok(box.querySelector('.fc').classList.contains('fc-buzz'));
  assert.equal(text(box, '.fc-live'), 'Niet goed. Kies een ander antwoord.');
  assert.equal(opt(box, 'x').getAttribute('aria-disabled'), null);
  w.click();
  assert.equal(seen.cards.length, 0);
  assert.equal(w.querySelectorAll('.fc-wrong-label').length, 1);
  assert.equal(box.querySelector('.fc-back'), null);
});

test('right on the first try: the card flips to Goed with +2 XP and Ken cheering', () => {
  const { box, seen } = run();
  still(() => opt(box, 'juist').click());
  const back = box.querySelector('.fc-back');
  assert.equal(back.getAttribute('data-result'), 'first');
  assert.equal(text(box, '.fc-title'), 'Goed');
  assert.equal(text(box, '.fc-xp'), '+2 XP');
  assert.ok(box.textContent.includes('Waarom een'));
  assert.equal(box.querySelectorAll('.opt').length, 0);
  assert.ok(box.querySelector('img.guide'));
  assert.equal(seen.cards[0].xp, 2);
  assert.deepEqual(seen.faces.at(-1), { face: 'back', first: true, index: 0, last: false });
  assert.equal(text(box, '.fc-live'), 'Goed. +2 XP');
});

test('when focus moves to the back\'s heading the live region stays empty: no double announcement', () => {
  const { box } = run();
  const b = opt(box, 'juist');
  document.activeElement = b;
  still(() => b.click());
  assert.ok(box.querySelector('.fc-back'));
  assert.equal(text(box, '.fc-live'), '');
  document.activeElement = null;
});

test('right after a wrong try: +1 XP, poging 2, and the comes-back line only when asked', () => {
  for (const comesBack of [true, false]) {
    const { box, seen } = run({ comesBack });
    opt(box, 'fout').click();
    still(() => opt(box, 'juist').click());
    assert.equal(box.querySelector('.fc-back').getAttribute('data-result'), 'retry');
    assert.equal(text(box, '.fc-title'), 'Goed, in poging 2');
    assert.equal(text(box, '.fc-xp'), '+1 XP');
    if (comesBack) assert.equal(text(box, '.fc-note'), tNl('fcComesBack'));
    else assert.equal(box.querySelector('.fc-note'), null);
    assert.equal(seen.cards[0].firstTry, false);
    assert.equal(seen.cards[0].xp, 1);
  }
});

test('next() brings the second front; onDone fires once, with firstTry, sure and the card XP', () => {
  const { box, ctl, seen } = run();
  assert.equal(ctl.next(), false);
  still(() => opt(box, 'juist').click());
  assert.equal(ctl.next(), true);
  assert.equal(text(box, '.quiz-q'), 'Vraag twee');
  assert.equal(text(box, '.fc-count'), 'Vraag 2 van 2');
  assert.deepEqual(seen.faces.at(-1), { face: 'front' });
  assert.equal(ctl.next(), false);
  opt(box, 'fout').click();
  still(() => opt(box, 'juist').click());
  assert.equal(seen.done.length, 1);
  assert.deepEqual(seen.done[0], {
    firstTry: { 'eng.fx.a#r0': true, 'eng.fx.b#r0': false },
    sure: { 'eng.fx.a#r0': true, 'eng.fx.b#r0': true },
    cards: [{ id: 'eng.fx.a#r0', xp: 2 }, { id: 'eng.fx.b#r0', xp: 1 }],
  });
  assert.equal(ctl.next(), false);
});

test('the result is reported before the flip timers', () => {
  const { box, seen } = run({ questions: qs().slice(0, 1) });
  opt(box, 'juist').click();
  assert.equal(seen.cards.length, 1);
  assert.equal(seen.done.length, 1);
  assert.equal(box.querySelector('.fc-back'), null);
});

test('taps during the flip are ignored', async () => {
  const { box, ctl, seen } = run();
  opt(box, 'juist').click();
  opt(box, 'juist').click();
  opt(box, 'fout').click();
  assert.equal(seen.cards.length, 1);
  assert.equal(opt(box, 'fout').classList.contains('fc-wrong'), false);
  assert.equal(ctl.next(), true);
  assert.equal(text(box, '.quiz-q'), 'Vraag een');
  await sleep(CONFIRM_MS + FLIP_MS + 60);
  assert.ok(box.querySelector('.fc-back'));
});

test('stake none: no chip and no note; stake topup: +1 XP erbij, or the no-extra line after a retry', () => {
  let r = run({ stakeOf: () => 'none', comesBack: true });
  opt(r.box, 'fout').click();
  still(() => opt(r.box, 'juist').click());
  assert.equal(r.box.querySelector('.fc-xp'), null);
  assert.equal(r.box.querySelector('.fc-note'), null);
  r = run({ stakeOf: () => 'topup' });
  still(() => opt(r.box, 'juist').click());
  assert.equal(text(r.box, '.fc-xp'), '+1 XP erbij');
  assert.equal(text(r.box, '.fc-title'), 'Goed');
  r = run({ stakeOf: () => 'topup' });
  opt(r.box, 'fout').click();
  still(() => opt(r.box, 'juist').click());
  assert.equal(r.box.querySelector('.fc-xp'), null);
  assert.equal(text(r.box, '.fc-note'), 'Deze keer geen extra XP.');
});

test('a single question shows no counter; a series always shows Herhaling and the intro on its first card only', () => {
  let r = run({ questions: qs().slice(0, 1) });
  assert.equal(r.box.querySelector('.fc-count'), null);
  r = run({ series: true, intro: 'Een intro' });
  assert.equal(text(r.box, '.fc-count'), 'Herhaling · kaart 1 van 2');
  assert.equal(text(r.box, '.fc-intro'), 'Een intro');
  still(() => opt(r.box, 'juist').click());
  assert.ok(text(r.box, '.fc-count').startsWith('Herhaling · kaart 1 van 2'));
  r.ctl.next();
  assert.equal(text(r.box, '.fc-count'), 'Herhaling · kaart 2 van 2');
  assert.equal(r.box.querySelector('.fc-intro'), null);
  r = run({ series: true, questions: qs().slice(0, 1) });
  assert.equal(text(r.box, '.fc-count'), 'Herhaling · kaart 1 van 1');
});

test('the hint strikes one option, marks the card not sure and leaves XP at 2', () => {
  const { box, seen } = run({ questions: qs().slice(0, 1) });
  box.querySelector('.quiz-hint-btn').click();
  const struck = [...box.querySelectorAll('.opt')].filter((o) => o.classList.contains('struck'));
  assert.equal(struck.length, 1);
  assert.equal(struck[0].getAttribute('aria-disabled'), 'true');
  assert.ok(box.querySelector('.quiz-hint').classList.contains('on'));
  struck[0].click();
  assert.equal(seen.cards.length, 0);
  still(() => opt(box, 'juist').click());
  assert.equal(seen.cards[0].xp, 2);
  assert.deepEqual(seen.done[0].sure, { 'eng.fx.a#r0': false });
});

test('guide off: the back has no Ken', () => {
  const state = defaultState();
  state.settings = { ...(state.settings || {}), guide: false };
  const { box } = run({ app: { state } });
  still(() => opt(box, 'juist').click());
  assert.ok(box.querySelector('.fc-back'));
  assert.equal(box.querySelector('img.guide'), null);
});

test('never an answer sheet, a done row or a chunky button', () => {
  const { box, ctl } = run();
  const check = () => {
    assert.equal(box.querySelector('.answer-sheet'), null);
    assert.equal(box.querySelector('.quiz-done-row'), null);
    assert.equal(box.querySelector('.btn-chunky'), null);
  };
  check();
  opt(box, 'fout').click(); check();
  still(() => opt(box, 'juist').click()); check();
  ctl.next(); check();
});

test('content strings are text, not markup', () => {
  const evil = '<img src=x>';
  const { box, ctl } = run({ questions: [{ id: 'eng.fx.e#r0', q: evil, options: [evil, 'b', 'c', 'd'], answer: evil, why: evil }, ...qs()] });
  const ok = () => assert.ok([...box.querySelectorAll('img')].every((i) => i.classList.contains('guide')));
  ok();
  still(() => opt(box, evil).click());
  ok();
  assert.ok(box.textContent.includes(evil));
  ctl.next(); ok();
});

test('no questions: onDone at once with empty maps, nothing drawn, next() false', () => {
  const { box, ctl, seen } = run({ questions: [] });
  assert.deepEqual(seen.done, [{ firstTry: {}, sure: {}, cards: [] }]);
  assert.equal(box.querySelector('.fc-front'), null);
  assert.equal(ctl.next(), false);
});

test('a flip that lands after the box was torn down does nothing', async () => {
  const { box, seen } = run();
  opt(box, 'juist').click();
  box.replaceChildren();
  await sleep(CONFIRM_MS + FLIP_MS + 60);
  assert.equal(seen.faces.length, 0);
});

// ---- Task 11: check kinds, numbers, reveal, the guess back, the series order ----
const L = sampleLesson('nl');
const withId = (q, n) => ({ ...q, id: `eng.fx.k#r${n}` });
const R1 = withId(L.recall[1], 1); // all
const R2 = withId(L.recall[2], 2); // order
const R3 = withId(L.recall[3], 3); // match
const C1 = withId(L.practice[1], 4); // gap with choices
const NUM = { id: 'eng.fx.n#r0', q: 'Hoeveel?', number: 4, tolerance: 0.01, unit: 'kV', why: 'w' };
const one = (q, over = {}) => run({ questions: [q], ...over });
const tick = (box, txt) => [...box.querySelectorAll('.opt')].find((o) => { const s = o.querySelector('.opt-text'); return s && s.textContent === txt; });
const byItem = (box, cls, txt) => [...box.querySelectorAll(cls)].find((o) => { const s = o.querySelector('.item'); return (s ? s.textContent : o.textContent) === txt; });
const checkBtn = (box) => box.querySelector('.quiz-check');
const answerOrder = (box, q) => { for (const it of q.items) { const b = [...box.querySelectorAll('.order-item')].find((x) => x.textContent === it); if (b) b.click(); } checkBtn(box).click(); };
const answerMatch = (box, q) => { for (const [l, r] of q.pairs) { byItem(box, '.match-item', l).click(); byItem(box, '.match-item', r).click(); } checkBtn(box).click(); };

test('a wrong check outlines the wrong parts, locks nothing and keeps the answer', () => {
  const { box, seen } = one(R1);
  tick(box, 'kWh').click();
  tick(box, 'Watt').click();
  checkBtn(box).click();
  assert.ok(tick(box, 'Watt').classList.contains('fc-wrong-part'));
  assert.equal(tick(box, 'kWh').classList.contains('fc-wrong-part'), false);
  for (const o of box.querySelectorAll('.opt')) {
    assert.notEqual(o.disabled, true);
    assert.equal(o.getAttribute('aria-disabled'), null);
  }
  assert.equal(tick(box, 'Watt').getAttribute('aria-pressed'), 'true');
  assert.equal(tick(box, 'kWh').getAttribute('aria-pressed'), 'true');
  assert.equal(text(box, '.fc-live'), tNl('fcWrongCheck'));
  assert.equal(box.querySelector('.fc-back'), null);
  assert.equal(seen.cards.length, 0);
});

test('the reveal link comes after the second wrong check, flips to Het antwoord with no chip, and reports 0 XP', () => {
  const { box, seen } = one(R1, { comesBack: true });
  tick(box, 'Watt').click();
  checkBtn(box).click();
  assert.equal(box.querySelector('.fc-reveal'), null);
  checkBtn(box).click();
  assert.equal(box.querySelectorAll('.fc-reveal').length, 1);
  assert.equal(text(box, '.fc-reveal'), 'Laat het antwoord zien');
  checkBtn(box).click();
  assert.equal(box.querySelectorAll('.fc-reveal').length, 1);
  still(() => box.querySelector('.fc-reveal').click());
  assert.equal(box.querySelector('.fc-back').getAttribute('data-result'), 'revealed');
  assert.equal(text(box, '.fc-title'), 'Het antwoord');
  assert.equal(box.querySelector('.fc-xp'), null);
  assert.equal(text(box, '.fc-note'), tNl('fcComesBack'));
  assert.equal(seen.cards[0].xp, 0);
  assert.equal(seen.cards[0].firstTry, false);
  assert.equal(seen.done[0].sure[R1.id], false);
});

test('reveal notes follow the stake', () => {
  for (const [stake, note] of [['topup', tNl('againNone')], ['none', null]]) {
    const { box } = one(R1, { stakeOf: () => stake, comesBack: true });
    tick(box, 'Watt').click(); checkBtn(box).click(); checkBtn(box).click();
    still(() => box.querySelector('.fc-reveal').click());
    if (note) assert.equal(text(box, '.fc-note'), note); else assert.equal(box.querySelector('.fc-note'), null);
    assert.equal(box.querySelector('.fc-xp'), null);
  }
});

test('a check kind right on the first check flips with +2 XP (order and match)', () => {
  for (const [q, answer] of [[R2, answerOrder], [R3, answerMatch]]) {
    const { box, seen } = one(q);
    still(() => answer(box, q));
    assert.equal(box.querySelector('.fc-back').getAttribute('data-result'), 'first');
    assert.equal(text(box, '.fc-xp'), '+2 XP');
    assert.equal(seen.cards[0].xp, 2);
  }
});

test('a number: an empty check does nothing, a wrong one outlines and selects the field, a right one flips; the button says Controleer', () => {
  const { box, seen } = one(NUM);
  const input = box.querySelector('.quiz-num');
  assert.equal(input.getAttribute('inputmode'), 'decimal');
  assert.equal(input.getAttribute('aria-label'), tNl('numericPh'));
  assert.equal(text(box, '.quiz-unit'), 'kV');
  assert.equal(text(box, '.quiz-actions .quiz-check'), 'Controleer');
  let selected = 0;
  input.select = () => { selected += 1; };
  checkBtn(box).click();
  input.dispatch('keydown', { key: 'Enter' });
  assert.equal(seen.cards.length, 0);
  assert.equal(input.classList.contains('fc-wrong-part'), false);
  assert.equal(text(box, '.fc-live'), '');
  input.value = '3';
  checkBtn(box).click();
  assert.ok(input.classList.contains('fc-wrong-part'));
  assert.equal(selected, 1);
  assert.equal(text(box, '.fc-live'), tNl('fcWrongCheck'));
  input.dispatch('input');
  assert.equal(input.classList.contains('fc-wrong-part'), false);
  input.value = '4';
  still(() => input.dispatch('keydown', { key: 'Enter' }));
  assert.ok(box.querySelector('.fc-back'));
  assert.equal(seen.cards[0].xp, 1);
});

test('number with no unit shows none; the number has no select on the fake DOM and does not throw', () => {
  const { box } = one({ ...NUM, unit: undefined });
  assert.equal(box.querySelector('.quiz-unit'), null);
  box.querySelector('.quiz-num').value = '1';
  checkBtn(box).click();
  assert.ok(box.querySelector('.quiz-num').classList.contains('fc-wrong-part'));
});

test('gap and number are ordinary cards (D11): wrong then right gives +1 XP and the comes-back line; in a series they pay the top-up', () => {
  const chip = (box, w) => [...box.querySelectorAll('.gap-chip')].find((c) => c.textContent === w);
  let r = one(C1, { comesBack: true });
  chip(r.box, 'joule').click(); checkBtn(r.box).click();
  chip(r.box, 'watt').click();
  still(() => checkBtn(r.box).click());
  assert.equal(text(r.box, '.fc-xp'), '+1 XP');
  assert.equal(text(r.box, '.fc-note'), tNl('fcComesBack'));
  assert.deepEqual([r.seen.cards[0].xp, r.seen.cards[0].firstTry], [1, false]);
  r = one(NUM, { comesBack: true });
  const input = r.box.querySelector('.quiz-num');
  input.value = '3'; checkBtn(r.box).click();
  input.value = '4';
  still(() => checkBtn(r.box).click());
  assert.equal(r.seen.cards[0].xp, 1);
  assert.equal(text(r.box, '.fc-note'), tNl('fcComesBack'));
  r = one(C1, { series: true, stakeOf: () => 'topup' });
  chip(r.box, 'watt').click();
  still(() => checkBtn(r.box).click());
  assert.equal(text(r.box, '.fc-xp'), '+1 XP erbij');
  assert.equal(r.seen.cards[0].firstTry, true);
  r = one(NUM, { series: true, stakeOf: () => 'topup' });
  r.box.querySelector('.quiz-num').value = '4';
  still(() => checkBtn(r.box).click());
  assert.equal(text(r.box, '.fc-xp'), '+1 XP erbij');
  assert.equal(r.seen.cards[0].firstTry, true);
});

test('the guess back shows the guess on the front and guess, now and right on the back', () => {
  const q = { ...qs()[0], guess: 'fout' };
  const { box } = one(q);
  assert.ok(text(box, '.quiz-guess').includes('fout'));
  assert.equal(opt(box, 'fout').getAttribute('aria-pressed'), 'true');
  assert.ok(opt(box, 'fout').classList.contains('chosen'));
  assert.equal(opt(box, 'juist').getAttribute('aria-pressed'), null);
  still(() => opt(box, 'juist').click());
  const steps = box.querySelector('.fc-back .guess-steps');
  assert.ok(steps);
  assert.ok(box.querySelector('.fc-answer').querySelector('.guess-steps'));
  assert.equal(steps.querySelectorAll('.guess-step').length, 3);
  // a number with a guess: the field starts on the guess
  const n = one({ ...NUM, guess: 7 });
  assert.equal(n.box.querySelector('.quiz-num').value, '7');
  assert.ok(n.box.querySelector('.quiz-guess'));
  const none = one({ ...qs()[0], guess: '?' });
  assert.equal(text(none.box, '.quiz-guess').trim(), tNl('quizGuessBack'));
});

test('in a series the options come in a different order than in the lesson, the same every time', () => {
  const names = (box) => [...box.querySelectorAll('.opt')].map((o) => o.textContent);
  const a = run({ series: true });
  const b = run({ series: true });
  assert.notDeepEqual(names(a.box), qs()[0].options);
  assert.deepEqual(names(a.box), names(b.box));
  assert.deepEqual(names(a.box), againOrder(qs()[0].options, qs()[0].options, qs()[0].id));
});

test('a single choice never offers the reveal link', () => {
  const { box } = one(qs()[0]);
  for (const w of ['fout', 'x', 'y']) opt(box, w).click();
  assert.equal(box.querySelector('.fc-reveal'), null);
});

test('the hint on an order question places and locks its first item; the card still earns 2 XP and reports sure false', () => {
  const { box, seen } = one(R2);
  box.querySelector('.quiz-hint-btn').click();
  const first = box.querySelector('.order-slot');
  assert.ok(first.classList.contains('filled'));
  assert.ok(first.classList.contains('locked'));
  assert.equal(first.querySelector('.item').textContent, R2.items[0]);
  assert.equal(box.querySelector('.quiz-hint-btn'), null);
  still(() => { for (const it of R2.items.slice(1)) [...box.querySelectorAll('.order-item')].find((x) => x.textContent === it).click(); checkBtn(box).click(); });
  assert.equal(seen.cards[0].xp, 2);
  assert.equal(seen.done[0].sure[R2.id], false);
});

test('a hint clears the stale wrong marks of an order question', () => {
  const { box } = one(R2);
  const pool = () => [...box.querySelectorAll('.order-item')];
  [...R2.items].reverse().forEach((it) => pool().find((x) => x.textContent === it).click());
  checkBtn(box).click();
  assert.ok([...box.querySelectorAll('.order-slot')].some((s) => s.classList.contains('fc-wrong-part')));
  box.querySelector('.quiz-hint-btn').click();
  assert.ok(![...box.querySelectorAll('.order-slot')].some((s) => s.classList.contains('fc-wrong-part')));
});

test('a typed gap: a wrong check outlines the input and does not throw on the fake DOM', () => {
  const { choices, ...typed } = C1;
  const { box, seen } = one(typed);
  const input = box.querySelector('.gap-input');
  input.value = 'joule';
  input.dispatch('input');
  assert.doesNotThrow(() => checkBtn(box).click());
  assert.ok(input.classList.contains('fc-wrong-part'));
  assert.equal(box.querySelector('.fc-back'), null);
  assert.equal(seen.cards.length, 0);
  input.dispatch('input');
  assert.equal(input.classList.contains('fc-wrong-part'), false);
});

test('in a series an all question shows its options in the againOrder order and is still judged on the original', () => {
  const { box, seen } = one(R1, { series: true });
  const texts = [...box.querySelectorAll('.opt-text')].map((o) => o.textContent);
  assert.deepEqual(texts, againOrder(R1.options, R1.options, R1.id));
  assert.notDeepEqual(texts, R1.options);
  tick(box, 'kWh').click();
  tick(box, 'Joule').click();
  still(() => checkBtn(box).click());
  assert.ok(box.querySelector('.fc-back'));
  assert.equal(seen.cards[0].firstTry, true);
});

test('an order and a match in a series are shuffled differently from the lesson', () => {
  const poolOf = (box, cls) => [...box.querySelectorAll(cls)].map((o) => o.textContent);
  const lessonOrder = poolOf(one(R2).box, '.order-item');
  const seriesOrder = poolOf(one(R2, { series: true }).box, '.order-item');
  assert.notDeepEqual(seriesOrder, lessonOrder);
  assert.deepEqual(seriesOrder, againOrder(R2.items, lessonOrder, R2.id));
  const right = (box) => [...box.querySelectorAll('.match-col')][1].querySelectorAll('.match-item');
  const l = [...right(one(R3).box)].map((o) => o.textContent);
  const s = [...right(one(R3, { series: true }).box)].map((o) => o.textContent);
  assert.notDeepEqual(s, l);
});

test('a flip after a check kind: taps during the flip change nothing', () => {
  const { box, seen } = one(R1);
  tick(box, 'kWh').click(); tick(box, 'Joule').click();
  checkBtn(box).click();
  checkBtn(box).click();
  tick(box, 'Watt').click();
  assert.equal(seen.cards.length, 1);
});

test('a repeated wrong check re-announces: the live text differs from the previous one', () => {
  const { box } = one(R1);
  tick(box, 'Watt').click();
  checkBtn(box).click();
  const first = text(box, '.fc-live');
  checkBtn(box).click();
  const second = text(box, '.fc-live');
  assert.notEqual(second, first);
  assert.equal(second.trim(), tNl('fcWrongCheck'));
  // a repeated wrong tap on a choice question says it again too
  const c = run({ questions: [{ ...qs()[0] }] });
  opt(c.box, 'fout').click();
  const a = text(c.box, '.fc-live');
  opt(c.box, 'x').click();
  assert.notEqual(text(c.box, '.fc-live'), a);
});

test('select all is graded in full: a wrong tick never grades right (partial would pay full XP for it)', async () => {
  const { SELECT_ALL_PROGRESS } = await import('../src/core/questionkinds.js');
  assert.equal(SELECT_ALL_PROGRESS, 'full');
});

test('a wrong option that was the preselected guess loses its pick', () => {
  const q = { ...qs()[0], guess: 'fout' };
  const { box } = one(q);
  opt(box, 'fout').click();
  const w = opt(box, 'fout');
  assert.ok(w.classList.contains('fc-wrong'));
  assert.equal(w.getAttribute('aria-disabled'), 'true');
  assert.equal(w.classList.contains('chosen'), false);
  assert.equal(w.getAttribute('aria-pressed'), null);
});

test('once: every kind turns on its first answer; wrong shows his answer and the right one, and nothing can be tried again', () => still(() => {
  const why = 'Daarom';
  const kinds = [
    { id: 'a#r0', q: 'Een?', options: ['juist', 'fout'], answer: 'juist', why },
    { id: 'a#r1', q: 'Beste?', kind: 'best', options: ['juist', 'fout'], answer: 'juist', why },
    { id: 'a#r2', q: 'Alle?', kind: 'all', options: ['juist', 'ook', 'fout'], answers: ['juist', 'ook'], why },
    { id: 'a#r3', q: 'Woord?', kind: 'gap', text: 'Een ___ woord', choices: ['juist', 'fout'], accept: ['juist'], why },
    { id: 'a#r4', q: 'Getal?', number: 5, tol: 0, unit: 'm', why },
    { id: 'a#r5', q: 'Volgorde?', kind: 'order', items: ['een', 'twee', 'drie'], why },
    { id: 'a#r6', q: 'Paren?', kind: 'match', pairs: [['a', 'x'], ['b', 'y']], why },
  ];
  for (const q of kinds) {
    const { box, ctl, seen } = run({ questions: [q], once: true, stakeOf: () => 'none' });
    assert.equal(box.querySelector('.quiz-hint-btn'), null, q.q);
    const tap = (s) => [...box.querySelectorAll('button')].find((b) => b.textContent.startsWith(s)).click();
    if (q.kind === 'order') { for (const x of ['drie', 'een', 'twee']) tap(x); } else if (q.kind === 'match') { tap('a'); tap('y'); tap('b'); tap('x'); } else if ('number' in q) { box.querySelector('input').value = '7'; } else tap('fout');
    const check = box.querySelector('.quiz-check');
    if (check) check.click();
    const back = box.querySelector('.fc-back');
    assert.equal(back.getAttribute('data-result'), 'wrong', q.q);
    assert.ok(back.querySelector('.fc-yours').textContent.length > 4, q.q);
    assert.ok(back.querySelector('.fc-answer').textContent.includes(q.answer || (q.answers || q.items || q.accept || ['5'])[0]) || q.kind === 'match', q.q);
    assert.ok(back.textContent.includes(why));
    assert.equal(box.querySelector('.fc-reveal'), null);
    assert.deepEqual(seen.done[0].firstTry, { [q.id]: false });
    assert.equal(seen.cards[0].xp, 0);
    assert.equal(ctl.next(), false);
  }
}));

test('from: the quiz starts at a later question and counts on', () => {
  const { box, seen } = run({ from: 1, once: true });
  assert.equal(text(box, '.fc-count'), 'Vraag 2 van 2');
  still(() => opt(box, 'juist').click());
  assert.deepEqual(Object.keys(seen.done[0].firstTry), ['eng.fx.b#r0']);
});

test('skippable: a quiet button until his first try; a skipped question is in no result', () => {
  const skipped = [];
  const { box, ctl, seen } = run({ skippable: true, onSkip: ({ q, last }) => skipped.push([q.id, last]) });
  const skip = box.querySelector('.quiet-row .quiz-skip');
  assert.ok(skip.classList.contains('btn-quiet'));
  skip.click();
  assert.equal(text(box, '.quiz-q'), 'Vraag twee');
  opt(box, 'fout').click();
  assert.equal(box.querySelector('.quiz-skip'), null, 'tried is not skipped');
  still(() => opt(box, 'juist').click());
  assert.equal(ctl.skip(), false, 'nothing to skip on the back');
  assert.deepEqual(skipped, [['eng.fx.a#r0', false]]);
  assert.deepEqual(seen.done[0].firstTry, { 'eng.fx.b#r0': false });
  assert.equal(run().box.querySelector('.quiz-skip'), null, 'only where it is asked for');
});

test('onFirst: his first try, once per question, at the moment he makes it; a hint after it changes nothing', () => {
  const firsts = [];
  const { box, ctl } = run({ onFirst: ({ q, ok, sure }) => firsts.push([q.id, ok, sure]), termsOf: () => [{ term: 'juist', def: 'wat klopt' }] });
  opt(box, 'fout').click();
  assert.deepEqual(firsts, [['eng.fx.a#r0', false, true]], 'before the card is done');
  box.querySelector('.quiz-hint-btn').click();
  still(() => opt(box, 'juist').click());
  ctl.next();
  box.querySelector('.quiz-hint-btn').click();
  still(() => opt(box, 'juist').click());
  assert.deepEqual(firsts, [['eng.fx.a#r0', false, true], ['eng.fx.b#r0', true, false]]);
});
