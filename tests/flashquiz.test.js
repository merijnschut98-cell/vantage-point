import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderFlashQuiz } = await import('../src/ui/flashquiz.js');
const { CONFIRM_MS, FLIP_MS } = await import('../src/ui/flashcard.js');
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
