// The lesson reel pager (plan 2026-12-16, Task 3): one card at a time, a lock for unanswered questions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { reelPager } = await import('../src/ui/reelpager.js');
const { h } = await import('../src/ui/dom.js');

const app = { t: translator('nl'), lang: 'nl' };
const make = () => {
  const log = [];
  const pager = reelPager(app, { onLeave: (i) => log.push(`leave${i}`), onEnter: (i) => log.push(`enter${i}`) });
  for (let i = 0; i < 3; i++) pager.add(h('section', { class: 'card' }, `card ${i}`));
  return { pager, log };
};
const key = (k, extra = {}) => document.dispatchEvent('keydown', { key: k, ...extra });

test('cards are added in order and only the first is visible to assistive tech', () => {
  const { pager } = make();
  assert.equal(pager.count(), 3);
  assert.equal(pager.index(), 0);
  assert.ok(pager.el.classList.contains('reel'));
  const cards = [...pager.el.querySelectorAll('.reel-card')];
  assert.equal(cards.length, 3);
  assert.deepEqual(cards.map((c) => c.getAttribute('aria-hidden')), [null, 'true', 'true']);
  assert.deepEqual(cards.map((c) => c.hasAttribute('inert')), [false, true, true]);
  pager.destroy();
});

test('next() moves on, calling onLeave before onEnter', () => {
  const { pager, log } = make();
  pager.next();
  assert.equal(pager.index(), 1);
  assert.deepEqual(log, ['leave0', 'enter1']);
  assert.equal(pager.el.querySelectorAll('.reel-card')[1].getAttribute('aria-hidden'), null);
  assert.equal(pager.el.querySelectorAll('.reel-card')[0].getAttribute('aria-hidden'), 'true');
  pager.destroy();
});

test('Focus 4: a locked card does not move, shows the hint and calls nothing else', () => {
  const { pager, log } = make();
  pager.next();
  log.length = 0;
  pager.lock(1, true);
  pager.next();
  assert.equal(pager.index(), 1);
  assert.deepEqual(log, []);
  assert.ok(pager.el.querySelectorAll('.reel-card')[1].classList.contains('reel-blocked'));
  const hint = pager.el.querySelector('.reel-hint');
  assert.equal(hint.getAttribute('aria-live'), 'polite');
  assert.equal(hint.textContent, 'Beantwoord eerst de vraag');
  pager.lock(1, false);
  assert.equal(hint.textContent, '', 'answered: the hint is gone at once, not over what the card says now');
  assert.ok(!pager.el.querySelectorAll('.reel-card')[1].classList.contains('reel-blocked'));
  pager.next();
  assert.equal(pager.index(), 2);
  pager.destroy();
});

test('the blocked mark and the hint go after 600 ms', async () => {
  const { pager } = make();
  pager.lock(0, true);
  pager.next();
  const card = pager.el.querySelectorAll('.reel-card')[0];
  assert.ok(card.classList.contains('reel-blocked'));
  await new Promise((r) => setTimeout(r, 700));
  assert.ok(!card.classList.contains('reel-blocked'));
  assert.equal(pager.el.querySelector('.reel-hint').textContent, '');
  pager.destroy();
});

test('prev() always moves back, also from a locked card, and stops at the first', () => {
  const { pager } = make();
  pager.go(1);
  pager.lock(1, true);
  pager.prev();
  assert.equal(pager.index(), 0);
  pager.prev();
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('go() jumps, also over a lock, and stays inside the cards', () => {
  const { pager, log } = make();
  pager.lock(1, true);
  pager.go(2);
  assert.equal(pager.index(), 2);
  assert.deepEqual(log, ['leave0', 'enter2']);
  pager.go(9);
  assert.equal(pager.index(), 2);
  pager.go(0, { instant: true });
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('keys: ArrowDown and PageDown go on, ArrowUp and PageUp go back', () => {
  const { pager } = make();
  key('ArrowDown');
  assert.equal(pager.index(), 1);
  key('PageDown');
  assert.equal(pager.index(), 2);
  key('ArrowUp');
  assert.equal(pager.index(), 1);
  key('PageUp');
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('Focus 4: a key on a locked card snaps back with the hint and never skips it', () => {
  const { pager } = make();
  pager.lock(0, true);
  key('ArrowDown');
  key('PageDown');
  assert.equal(pager.index(), 0);
  assert.ok(pager.el.querySelectorAll('.reel-card')[0].classList.contains('reel-blocked'));
  pager.destroy();
});

test('keys are ignored while focus is in an input or textarea', () => {
  const { pager } = make();
  document.activeElement = document.createElement('input');
  key('ArrowDown');
  assert.equal(pager.index(), 0);
  document.activeElement = document.createElement('textarea');
  key('PageDown');
  assert.equal(pager.index(), 0);
  document.activeElement = null;
  key('ArrowDown');
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('after destroy() a key does nothing', () => {
  const { pager } = make();
  pager.destroy();
  key('ArrowDown');
  assert.equal(pager.index(), 0);
});

test('wheel: one page per gesture, debounced', () => {
  const { pager } = make();
  pager.el.dispatch('wheel', { deltaY: 120 });
  pager.el.dispatch('wheel', { deltaY: 120 });
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('swipe: 48 px up pages forward, a short one does not, down pages back', () => {
  const { pager } = make();
  const swipe = (y0, y1) => {
    pager.el.dispatch('touchstart', { touches: [{ clientY: y0 }] });
    pager.el.dispatch('touchend', { changedTouches: [{ clientY: y1 }] });
  };
  swipe(400, 390);
  assert.equal(pager.index(), 0);
  swipe(400, 340);
  assert.equal(pager.index(), 1);
  swipe(300, 360);
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('Focus 4: a swipe forward on a locked card stays and shows the hint', () => {
  const { pager } = make();
  pager.lock(0, true);
  pager.el.dispatch('touchstart', { touches: [{ clientY: 400 }] });
  pager.el.dispatch('touchend', { changedTouches: [{ clientY: 300 }] });
  assert.equal(pager.index(), 0);
  assert.ok(pager.el.querySelectorAll('.reel-card')[0].classList.contains('reel-blocked'));
  pager.destroy();
});

test('Focus 5: a swipe that starts in text not yet scrolled to its end does not page', () => {
  const { pager } = make();
  const card = pager.el.querySelectorAll('.reel-card')[0];
  Object.assign(card, { scrollHeight: 900, clientHeight: 400, scrollTop: 100 });
  pager.el.dispatch('touchstart', { touches: [{ clientY: 400 }] });
  pager.el.dispatch('touchend', { changedTouches: [{ clientY: 300 }] });
  assert.equal(pager.index(), 0, 'forward waits for the end of the text');
  card.scrollTop = 500;
  pager.el.dispatch('touchstart', { touches: [{ clientY: 400 }] });
  pager.el.dispatch('touchend', { changedTouches: [{ clientY: 300 }] });
  assert.equal(pager.index(), 1, 'at the end it pages');
  const c1 = pager.el.querySelectorAll('.reel-card')[1];
  Object.assign(c1, { scrollHeight: 900, clientHeight: 400, scrollTop: 100 });
  pager.el.dispatch('touchstart', { touches: [{ clientY: 300 }] });
  pager.el.dispatch('touchend', { changedTouches: [{ clientY: 400 }] });
  assert.equal(pager.index(), 1, 'back waits for the top of the text');
  c1.scrollTop = 0;
  pager.el.dispatch('touchstart', { touches: [{ clientY: 300 }] });
  pager.el.dispatch('touchend', { changedTouches: [{ clientY: 400 }] });
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('reduced motion: no slide class and no timers on a card change', () => {
  const real = globalThis.window.matchMedia;
  globalThis.window.matchMedia = () => ({ matches: true });
  const set = globalThis.setTimeout;
  let timers = 0;
  globalThis.setTimeout = (...a) => { timers++; return set(...a); };
  const { pager } = make();
  assert.ok(pager.el.classList.contains('reel-still'));
  pager.next();
  pager.prev();
  globalThis.setTimeout = set;
  globalThis.window.matchMedia = real;
  assert.equal(timers, 0);
  pager.destroy();
});

test('the stylesheet has the reel section on the look tokens only', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const from = css.indexOf('/* Lesson reel');
  // the reel section only: it ends at the first Deck block (those have their own guards)
  const sec = css.slice(from, css.indexOf('/* Deck ', from));
  assert.ok(sec.includes('.reel-card'));
  assert.match(sec, /touch-action/);
  assert.doesNotMatch(sec, /gradient|box-shadow: 0|#[0-9a-f]{3,6}\b/i);
});

// ---- Deck (plan 2026-12-21, Task 6): axis 'x', a stack whose top card follows the finger sideways ----
const makeX = (opts = {}) => {
  const log = [];
  const pager = reelPager(app, { axis: 'x', onLeave: (i) => log.push(`leave${i}`), onEnter: (i) => log.push(`enter${i}`), ...opts });
  for (let i = 0; i < 3; i++) pager.add(h('section', { class: 'card' }, `card ${i}`));
  return { pager, log, cards: pager.el.querySelectorAll('.reel-card') };
};
// A horizontal touch: start, a move per step, end. ms: the time it takes (a slow drag is no flick).
function drag(pager, x0, x1, { ms = 300, steps = [], y = 300 } = {}) {
  const real = Date.now;
  let t = real();
  Date.now = () => t;
  try {
    pager.el.dispatch('touchstart', { touches: [{ clientX: x0, clientY: y }] });
    for (const x of steps) pager.el.dispatch('touchmove', { touches: [{ clientX: x, clientY: y }] });
    t += ms;
    pager.el.dispatch('touchend', { changedTouches: [{ clientX: x1, clientY: y }] });
  } finally { Date.now = real; }
}

test('axis x: the pager is a deck stack with one back sheet', () => {
  const { pager, cards } = makeX();
  assert.ok(pager.el.classList.contains('reel-x'));
  assert.ok(pager.el.querySelector('.deck-sheet'), 'one back sheet');
  assert.equal(pager.el.querySelectorAll('.deck-sheet').length, 1);
  assert.equal(pager.el.querySelector('.deck-sheet').getAttribute('aria-hidden'), 'true');
  assert.ok(cards[0].classList.contains('deck-top'));
  assert.ok(cards[1].classList.contains('deck-under'), 'the next card waits under the top one');
  assert.ok(!cards[2].classList.contains('deck-under'));
  pager.destroy();
});

test('axis x: 60 px left pages forward, 60 px right pages back, 30 px left snaps back', () => {
  const { pager, cards, log } = makeX();
  drag(pager, 300, 240);
  assert.equal(pager.index(), 1);
  assert.deepEqual(log, ['leave0', 'enter1']);
  assert.ok(cards[0].classList.contains('card-off'), 'the old top card goes off');
  assert.ok(cards[1].classList.contains('deck-top'));
  assert.ok(cards[1].classList.contains('card-rise'), 'the next one rises');
  assert.ok(cards[2].classList.contains('deck-under'));
  drag(pager, 240, 300);
  assert.equal(pager.index(), 0);
  assert.ok(!cards[0].classList.contains('card-off'), 'it comes back');
  assert.ok(cards[0].classList.contains('deck-top'));
  assert.ok(cards[1].classList.contains('deck-under'));
  drag(pager, 300, 270);
  assert.equal(pager.index(), 0, 'a short slow drag snaps back');
  pager.destroy();
});

test('axis x: a vertical drag (the card scrolling) never pages', () => {
  const { pager } = makeX();
  const real = Date.now;
  let t = real();
  Date.now = () => t;
  pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 400 }] });
  pager.el.dispatch('touchmove', { touches: [{ clientX: 290, clientY: 300 }] });
  t += 300;
  pager.el.dispatch('touchend', { changedTouches: [{ clientX: 250, clientY: 200 }] });
  Date.now = real;
  assert.equal(pager.index(), 0);
  pager.destroy();
});

test('axis x: the top card follows a 20 px drag and the transform is cleared on snap-back', () => {
  const { pager, cards } = makeX();
  const real = Date.now;
  let t = real();
  Date.now = () => t;
  pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
  pager.el.dispatch('touchmove', { touches: [{ clientX: 280, clientY: 300 }] });
  assert.match(cards[0].style.transform, /translateX\(-20px\)/);
  assert.ok(cards[0].classList.contains('deck-drag'), 'no transition while it follows the finger');
  t += 300;
  pager.el.dispatch('touchend', { changedTouches: [{ clientX: 280, clientY: 300 }] });
  Date.now = real;
  assert.equal(pager.index(), 0);
  assert.equal(cards[0].style.transform, '');
  assert.ok(!cards[0].classList.contains('deck-drag'), 'the spring back runs on the standard transition');
  pager.destroy();
});

test('axis x: a drag that pages flings the card from where the finger left it', () => {
  const { pager, cards } = makeX();
  drag(pager, 300, 200, { steps: [260, 200] });
  assert.equal(pager.index(), 1);
  assert.equal(cards[0].style.transform, '');
  assert.ok(cards[0].classList.contains('card-off'));
  assert.ok(cards[0].classList.contains('deck-flung'));
  pager.next();
  assert.ok(!cards[1].classList.contains('deck-flung'), 'a button press sends the card off with its own animation');
  pager.destroy();
});

test('axis x: swiping on at once, the card before is still seen going; a jump or a later change puts it away', () => {
  const { pager, cards } = makeX();
  const real = Date.now;
  let t = 5000000; Date.now = () => t;
  try {
    pager.next(); t += 200; pager.next();
    assert.ok(!cards[0].classList.contains('deck-gone') && !cards[1].classList.contains('deck-gone'));
    t += 700; pager.prev();
    assert.ok(cards[0].classList.contains('deck-gone'), 'it is out');
    pager.next(); pager.go(0, { instant: true }); pager.go(2, { instant: true });
    assert.ok(cards[0].classList.contains('deck-gone') && cards[1].classList.contains('deck-gone'), 'a jump shows no card leaving');
  } finally { Date.now = real; }
  pager.destroy();
});

test('axis x: a finger takes a card over halfway a move, from where the card is', () => {
  const { pager, cards } = makeX();
  const had = [globalThis.getComputedStyle, globalThis.DOMMatrixReadOnly];
  globalThis.getComputedStyle = () => ({ transform: 'matrix(1, 0, 0, 1, -90, 0)' });
  globalThis.DOMMatrixReadOnly = class { constructor(v) { this.m41 = v ? Number(v.split(',')[4]) : 0; } };
  try {
    pager.next(); pager.prev();
    assert.ok(cards[0].classList.contains('deck-back'));
    pager.el.dispatch('touchstart', { touches: [{ clientX: 100, clientY: 300 }] });
    pager.el.dispatch('touchmove', { touches: [{ clientX: 80, clientY: 300 }] });
    assert.ok(!cards[0].classList.contains('deck-back'), 'a running animation would hide the follow');
    assert.match(cards[0].style.transform, /translateX\(-110px\)/);
    pager.el.dispatch('touchend', { changedTouches: [{ clientX: 80, clientY: 300 }] });
    assert.equal(cards[0].style.transform, '');
  } finally { [globalThis.getComputedStyle, globalThis.DOMMatrixReadOnly] = had; }
  pager.destroy();
});

test('axis x: ArrowRight and PageDown go forward, ArrowLeft and PageUp go back, ArrowDown and ArrowUp are left to the card', () => {
  const { pager } = makeX();
  key('ArrowRight');
  assert.equal(pager.index(), 1);
  key('PageDown');
  assert.equal(pager.index(), 2);
  key('ArrowLeft');
  assert.equal(pager.index(), 1);
  key('PageUp');
  assert.equal(pager.index(), 0);
  key('ArrowDown');
  assert.equal(pager.index(), 0, 'ArrowDown scrolls the card, it does not page');
  pager.destroy();
});

test('axis x: on a locked card a left swipe snaps back and shows the hint once', () => {
  const { pager, cards } = makeX();
  pager.lock(0, true);
  let hints = 0;
  const hint = pager.el.querySelector('.reel-hint');
  let text = '';
  Object.defineProperty(hint, 'textContent', { get: () => text, set: (v) => { if (v) hints++; text = v; }, configurable: true });
  drag(pager, 300, 200, { steps: [280, 240, 200] });
  assert.equal(pager.index(), 0);
  assert.equal(cards[0].style.transform, '', 'it snaps back');
  assert.ok(!cards[0].classList.contains('card-off'));
  assert.equal(hints, 1);
  assert.equal(text, 'Beantwoord eerst de vraag');
  drag(pager, 200, 300);
  assert.equal(pager.index(), 0, 'back from the first card stays');
  pager.destroy();
});

test('axis x: beforeNext can take a forward gesture (the answer sheet), the card then stays', () => {
  let taken = 0;
  const { pager } = makeX({ beforeNext: (i) => { if (i === 0 && taken < 1) { taken += 1; return true; } return false; } });
  pager.lock(0, true);
  drag(pager, 300, 200);
  assert.equal(taken, 1);
  assert.equal(pager.index(), 0);
  assert.equal(pager.el.querySelector('.reel-hint').textContent, '', 'no hint: the gesture did what the sheet button does');
  pager.lock(0, false);
  key('ArrowRight');
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('axis x: a horizontal wheel pages once, a vertical wheel is left to the card', () => {
  const { pager } = makeX();
  pager.el.dispatch('wheel', { deltaY: 120 });
  assert.equal(pager.index(), 0);
  pager.el.dispatch('wheel', { deltaX: 120 });
  pager.el.dispatch('wheel', { deltaX: 120 });
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('axis x under reduced motion: no follow, no timers, the card still pages', () => {
  const real = globalThis.window.matchMedia;
  globalThis.window.matchMedia = () => ({ matches: true });
  const set = globalThis.setTimeout;
  let timers = 0;
  globalThis.setTimeout = (...a) => { timers++; return set(...a); };
  try {
    const { pager, cards } = makeX();
    pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
    pager.el.dispatch('touchmove', { touches: [{ clientX: 280, clientY: 300 }] });
    assert.ok(!cards[0].style.transform, 'the card does not slide under the finger');
    pager.el.dispatch('touchend', { changedTouches: [{ clientX: 200, clientY: 300 }] });
    assert.equal(pager.index(), 1);
    pager.prev();
    assert.equal(timers, 0);
    pager.destroy();
  } finally { globalThis.setTimeout = set; globalThis.window.matchMedia = real; }
});

test('the Deck pager CSS block: before the flair marker, deck-pg-* keyframes, the known easings, radius on a token', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const at = css.indexOf('/* Deck pager */');
  const flair = css.indexOf('/* ---- v16 flair');
  assert.ok(at > 0 && at < flair, 'the block sits before the flair marker');
  assert.ok(css.indexOf('/* Deck ', at + 1) === -1 || css.indexOf('/* Deck ', at + 1) > flair, 'it is the last Deck block');
  const block = css.slice(at, flair);
  for (const c of ['.reel-x', '.deck-top', '.deck-under', '.deck-sheet', '.deck-drag', '.deck-flung', '.deck-back']) assert.ok(block.includes(c), c);
  for (const m of block.matchAll(/@keyframes ([\w-]+)/g)) assert.match(m[1], /^deck-pg-/);
  for (const line of block.split('\n')) for (const m of line.matchAll(/cubic-bezier\([^)]*\)/g)) assert.equal(m[0], /\.deck-(flung|back) /.test(line) ? 'cubic-bezier(.25,.4,.3,1)' : 'cubic-bezier(.2,.8,.2,1)');
  assert.match(block, /rotate\(3deg\)/);
  assert.match(block, /touch-action: pan-y/);
  assert.doesNotMatch(block.match(/@keyframes deck-pg-back [^\n]*/)[0], /shadow/, 'only transform moves: a shadow would take the whole animation off the compositor');
  assert.doesNotMatch(block, /infinite|\b(forwards|both)\b|#[0-9a-f]{3,6}\b/i);
  for (const m of block.matchAll(/border-radius: ([^;]+);/g)) assert.match(m[1], /var\(--radius|50%/);
});

test('axis x: the click that ends a sideways mouse drag is not a tap; the next one is', () => {
  const { pager } = makeX();
  let real = 0;
  const ev = () => ({ detail: 1, stopped: false, stopPropagation() { this.stopped = true; }, preventDefault() {} });
  pager.el.dispatch('pointerdown', { pointerType: 'mouse', pointerId: 1, clientX: 300, clientY: 300, buttons: 1 });
  pager.el.dispatch('pointermove', { pointerType: 'mouse', pointerId: 1, clientX: 292, clientY: 300, buttons: 1 });
  pager.el.dispatch('pointerup', { pointerType: 'mouse', pointerId: 1, clientX: 290, clientY: 300, buttons: 0 });
  const e1 = ev();
  for (const fn of pager.el.listeners.click || []) fn(e1);
  if (!e1.stopped) real++;
  assert.equal(real, 0, 'the drag\'s click is eaten');
  pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
  const e2 = ev();
  for (const fn of pager.el.listeners.click || []) fn(e2);
  assert.equal(e2.stopped, false, 'a new touch starts clean');
  pager.destroy();
});

test('axis x: a click that beforeNext makes during the swipe (the sheet button) is not eaten', () => {
  let passed = null;
  const { pager } = makeX({ beforeNext: () => {
    const e = { stopped: false, stopPropagation() { this.stopped = true; }, preventDefault() {} };
    for (const fn of pager.el.listeners.click || []) fn(e);
    passed = !e.stopped;
    return true;
  } });
  drag(pager, 300, 200, { steps: [260, 200] });
  assert.equal(passed, true);
  pager.destroy();
});

test('axis x: a click long after the drag is a tap again', () => {
  const { pager } = makeX();
  drag(pager, 300, 280, { steps: [290, 280] });
  const real = Date.now;
  const t0 = real();
  Date.now = () => t0 + 5000;
  const e = { detail: 1, stopped: false, stopPropagation() { this.stopped = true; }, preventDefault() {} };
  try { for (const fn of pager.el.listeners.click || []) fn(e); } finally { Date.now = real; }
  assert.equal(e.stopped, false);
  pager.destroy();
});

// Fix round 1: a mouse drag let go outside the reel, keys after a drag, destroy.
const mouse = (pager, type, x, extra = {}) => pager.el.dispatch(type, { pointerType: 'mouse', pointerId: 1, clientX: x, clientY: 300, buttons: 1, ...extra });
const clickEv = (detail) => ({ detail, stopped: false, stopPropagation() { this.stopped = true; }, preventDefault() {} });
const clickOn = (pager, e) => { for (const fn of pager.el.listeners.click || []) fn(e); return e; };

test('axis x: a sideways mouse drag captures the pointer, so the up comes back to the reel; a click does not', () => {
  const { pager } = makeX();
  let captured = null;
  pager.el.setPointerCapture = (id) => { captured = id; };
  mouse(pager, 'pointerdown', 300);
  assert.equal(captured, null, 'a press alone is not captured: its click must reach the button');
  mouse(pager, 'pointermove', 302);
  assert.equal(captured, null, 'nor a jitter');
  mouse(pager, 'pointermove', 250);
  assert.equal(captured, 1);
  mouse(pager, 'pointerup', 200, { buttons: 0 });
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('axis x: a mouse drag whose up never arrives ends on the next move without a button; the card is back', () => {
  const { pager, cards } = makeX();
  mouse(pager, 'pointerdown', 300);
  mouse(pager, 'pointermove', 260);
  assert.match(cards[0].style.transform, /translateX/);
  // let go outside the reel: no pointerup; the mouse hovers back over it
  mouse(pager, 'pointermove', 250, { buttons: 0 });
  assert.equal(cards[0].style.transform, '');
  assert.ok(!cards[0].classList.contains('deck-drag'));
  mouse(pager, 'pointermove', 150, { buttons: 0 });
  assert.equal(cards[0].style.transform, '', 'hovering does not move the card');
  mouse(pager, 'pointerup', 100, { buttons: 0 });
  assert.equal(pager.index(), 0, 'nothing pages');
  pager.destroy();
});

test('axis x: pointercancel and lostpointercapture snap the card back', () => {
  const { pager, cards } = makeX();
  for (const type of ['pointercancel', 'lostpointercapture']) {
    mouse(pager, 'pointerdown', 300);
    mouse(pager, 'pointermove', 260);
    assert.match(cards[0].style.transform, /translateX/);
    pager.el.dispatch(type, { pointerType: 'mouse', pointerId: 1 });
    assert.equal(cards[0].style.transform, '', type);
    mouse(pager, 'pointerup', 100, { buttons: 0 });
    assert.equal(pager.index(), 0, `${type}: nothing pages`);
  }
  pager.destroy();
});

test('axis x: a touch swipe eats no click; after a mouse drag a keyboard click (detail 0) and a key are never eaten', () => {
  const { pager } = makeX();
  drag(pager, 300, 280, { steps: [290, 280], ms: 0 });
  assert.equal(clickOn(pager, clickEv(1)).stopped, false, 'a touch swipe makes no click to eat');
  mouse(pager, 'pointerdown', 300);
  mouse(pager, 'pointermove', 292);
  mouse(pager, 'pointerup', 290, { buttons: 0 });
  assert.equal(clickOn(pager, clickEv(0)).stopped, false, 'Enter or Space on a button');
  mouse(pager, 'pointerdown', 300);
  mouse(pager, 'pointermove', 292);
  mouse(pager, 'pointerup', 290, { buttons: 0 });
  key('Shift');
  assert.equal(clickOn(pager, clickEv(1)).stopped, false, 'a key in between clears it');
  mouse(pager, 'pointerdown', 300);
  mouse(pager, 'pointermove', 292);
  mouse(pager, 'pointerup', 290, { buttons: 0 });
  assert.equal(clickOn(pager, clickEv(1)).stopped, true, 'the drag\'s own click is eaten');
  pager.destroy();
});

test('axis x: after a mouse drag, a key or wheel forward still presses the sheet button through beforeNext', () => {
  let passed = [];
  const { pager } = makeX({ beforeNext: () => { passed.push(!clickOn(pager, clickEv(1)).stopped); return true; } });
  for (const go of [() => key('ArrowRight'), () => pager.el.dispatch('wheel', { deltaX: 120 })]) {
    mouse(pager, 'pointerdown', 300);
    mouse(pager, 'pointermove', 292);
    mouse(pager, 'pointerup', 290, { buttons: 0 });
    go();
  }
  assert.deepEqual(passed, [true, true]);
  pager.destroy();
});

test('axis x: destroy() removes the click and dragstart listeners too', () => {
  const { pager } = makeX();
  const gone = [];
  pager.el.removeEventListener = (type, fn) => gone.push([type, fn]);
  pager.destroy();
  for (const type of ['click', 'dragstart', 'pointercancel', 'lostpointercapture', 'touchmove', 'pointermove']) {
    for (const fn of pager.el.listeners[type] || []) assert.ok(gone.some(([t, f]) => t === type && f === fn), type);
    assert.ok((pager.el.listeners[type] || []).length > 0, `${type} was added`);
  }
});

test('axis x: a late lostpointercapture of an old mouse drag does not end a new touch swipe', () => {
  const { pager } = makeX();
  mouse(pager, 'pointerdown', 300);
  mouse(pager, 'pointermove', 295);
  mouse(pager, 'pointerup', 295, { buttons: 0 });
  const real = Date.now;
  let t = real();
  Date.now = () => t;
  try {
    pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
    pager.el.dispatch('lostpointercapture', { pointerType: 'mouse', pointerId: 1 });
    pager.el.dispatch('pointercancel', { pointerType: 'touch', pointerId: 2 });
    t += 300;
    pager.el.dispatch('touchend', { changedTouches: [{ clientX: 200, clientY: 300 }] });
  } finally { Date.now = real; }
  assert.equal(pager.index(), 1);
  pager.destroy();
});

test('the pager block adds no second chunky look', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const at = css.indexOf('/* Deck pager */');
  assert.ok(at > 0, 'the Deck pager marker exists');
  const pager = css.slice(at);
  assert.doesNotMatch(pager.slice(0, pager.indexOf('/* ---- v16')), /btn-chunky/);
  assert.equal((css.match(/\n\.btn-chunky \{/g) || []).length, 1);
});

test('the shared chunky button grows with its label', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const body = css.match(/\n\.btn-chunky \{([^}]*)\}/)[1];
  assert.match(body, /min-height: 56px/);
  assert.doesNotMatch(body, /[^-]height: 56px/);
});

// Final review I3: a drag that starts on a native video's controls (its seek bar) or inside [data-no-swipe] is that
// element's own: the card does not follow, nothing pages and the pointer is not captured.
test('axis x: a touch or mouse drag that starts inside a video or a data-no-swipe box neither drags, pages nor captures', () => {
  const { pager, cards, log } = makeX();
  const video = h('video', { controls: '' });
  const box = h('div', { 'data-no-swipe': '' }, h('span', { class: 'inner' }, 'x'));
  cards[0].append(h('div', { class: 'film-wrap' }, video), box);
  let captured = null;
  pager.el.setPointerCapture = (id) => { captured = id; };
  const real = Date.now;
  let t = real();
  Date.now = () => t;
  try {
    for (const target of [video, box.querySelector('.inner')]) {
      pager.el.dispatch('touchstart', { target, touches: [{ clientX: 300, clientY: 300 }] });
      pager.el.dispatch('touchmove', { target, touches: [{ clientX: 240, clientY: 300 }] });
      assert.equal(cards[0].classList.contains('deck-drag'), false, 'the card does not follow');
      assert.equal(cards[0].style.transform || '', '');
      t += 300;
      pager.el.dispatch('touchend', { target, changedTouches: [{ clientX: 180, clientY: 300 }] });
      assert.equal(pager.index(), 0, 'no page');
      mouse(pager, 'pointerdown', 300, { target });
      mouse(pager, 'pointermove', 240, { target });
      assert.equal(captured, null, 'no capture: the scrub stays with the video');
      mouse(pager, 'pointerup', 180, { target, buttons: 0 });
      assert.equal(pager.index(), 0);
    }
    assert.deepEqual(log, []);
    // the same drag on the card's text still swipes
    pager.el.dispatch('touchstart', { target: cards[0], touches: [{ clientX: 300, clientY: 300 }] });
    t += 300;
    pager.el.dispatch('touchend', { target: cards[0], changedTouches: [{ clientX: 180, clientY: 300 }] });
    assert.equal(pager.index(), 1);
  } finally { Date.now = real; }
  pager.destroy();
});

// ---- skip(i): a card the pager passes over ----
const makeSkip = (skip, opts = {}) => {
  const x = makeX({ skip, ...opts });
  x.pager.add(h('section', { class: 'card' }, 'card 3'));
  return x;
};

test('skip: next, a key and a swipe pass over a skipped card in both directions; go() does not', () => {
  const { pager } = makeSkip((i) => i === 2);
  pager.go(1);
  pager.next();
  assert.equal(pager.index(), 3);
  key('ArrowLeft');
  assert.equal(pager.index(), 1);
  drag(pager, 300, 240);
  assert.equal(pager.index(), 3);
  drag(pager, 240, 300);
  assert.equal(pager.index(), 1);
  pager.go(2);
  assert.equal(pager.index(), 2);
  pager.destroy();
});

test('skip: with the last card skipped, forward from the one before it stays put and calls no onLeave', () => {
  const { pager, log } = makeSkip((i) => i === 3);
  pager.go(2);
  log.length = 0;
  pager.next();
  key('ArrowRight');
  drag(pager, 300, 240);
  assert.equal(pager.index(), 2);
  assert.deepEqual(log, []);
  pager.destroy();
});

test('skip: a locked card still blocks before skip is looked at', () => {
  const { pager } = makeSkip((i) => i === 1);
  pager.lock(0);
  pager.next();
  key('ArrowRight');
  drag(pager, 300, 240);
  assert.equal(pager.index(), 0);
  pager.lock(0, false);
  pager.next();
  assert.equal(pager.index(), 2);
  pager.destroy();
});

test('skip turned off again: the card is reachable', () => {
  let on = true;
  const { pager } = makeSkip((i) => on && i === 2);
  pager.go(1);
  pager.next();
  assert.equal(pager.index(), 3);
  on = false;
  pager.go(1);
  pager.next();
  assert.equal(pager.index(), 2);
  pager.destroy();
});

test('skip: the stack shows the next card that is not skipped under the top one', () => {
  let on = true;
  const { pager, cards } = makeSkip((i) => on && i === 1);
  assert.ok(cards[0].classList.contains('deck-top'));
  assert.ok(!cards[1].classList.contains('deck-under'), 'the skipped card is not shown underneath');
  assert.ok(cards[2].classList.contains('deck-under'), 'the card after it waits under the top one');
  on = false;
  pager.go(1);
  pager.go(0);
  assert.ok(cards[1].classList.contains('deck-under'), 'reachable again: it waits under the top one');
  pager.destroy();
});

// Deck everywhere: a sideways drag that starts on a film or a figure is not a swipe to the next card; the rest of
// the card still is. A picture, a chart and an order question are only tapped: without word buttons (23 Dec) a swipe
// there turns the card, or a card full of picture would be a dead end.
test('axis x: a swipe on a picture, a chart or an order question turns the card', () => {
  for (const cls of ['picture chart', 'picture', 'kind-order']) {
    const { pager, cards } = makeX();
    const box = h('div', { class: cls }, h('span', { class: 'inner' }, 'x'));
    cards[0].append(box);
    const target = box.querySelector('.inner');
    pager.el.dispatch('touchstart', { target, touches: [{ clientX: 300, clientY: 300 }] });
    pager.el.dispatch('touchend', { target, changedTouches: [{ clientX: 100, clientY: 300 }] });
    assert.equal(pager.index(), 1, cls);
    pager.destroy();
  }
});
test('axis x: a drag on a film or a figure does not turn the card', () => {
  for (const cls of ['film-stage', 'figure-wrap']) {
    const { pager, cards } = makeX();
    const box = h('div', { class: cls }, h('span', { class: 'inner' }, 'x'));
    cards[0].append(box);
    const target = box.querySelector('.inner');
    pager.el.dispatch('touchstart', { target, touches: [{ clientX: 300, clientY: 300 }] });
    pager.el.dispatch('touchmove', { target, touches: [{ clientX: 200, clientY: 300 }] });
    pager.el.dispatch('touchend', { target, changedTouches: [{ clientX: 100, clientY: 300 }] });
    assert.equal(pager.index(), 0, cls);
    assert.equal(cards[0].classList.contains('deck-drag'), false, cls);
    pager.destroy();
  }
});

// Review 23 Dec: two fingers are a pinch, and a long press that selects text and then slides is a selection.
test('axis x: a second finger ends the drag: a pinch turns no card, whichever finger lifts first', () => {
  const { pager, cards } = makeX();
  const at = (x, id) => ({ identifier: id, clientX: x, clientY: 300 });
  pager.el.dispatch('touchstart', { touches: [at(300, 0)] });
  pager.el.dispatch('touchmove', { touches: [at(280, 0)] });
  assert.ok(cards[0].classList.contains('deck-drag'));
  pager.el.dispatch('touchstart', { touches: [at(280, 0), at(60, 1)] });
  assert.equal(cards[0].style.transform || '', '', 'the card is back');
  pager.el.dispatch('touchmove', { touches: [at(200, 0), at(140, 1)] });
  pager.el.dispatch('touchend', { touches: [at(140, 1)], changedTouches: [at(200, 0)] });
  pager.el.dispatch('touchend', { touches: [], changedTouches: [at(140, 1)] });
  assert.equal(pager.index(), 0);
  drag(pager, 300, 240);
  assert.equal(pager.index(), 1, 'the next one-finger swipe works again');
  pager.destroy();
});

test('axis x: a finger that made a text selection in this touch extends it, turns no card and keeps the selection', () => {
  const { pager } = makeX();
  const had = window.getSelection;
  const sel = { isCollapsed: true, removed: 0, removeAllRanges() { this.removed += 1; this.isCollapsed = true; }, toString: () => 'woord' };
  window.getSelection = () => sel;
  try {
    pager.el.dispatch('touchstart', { touches: [{ clientX: 300, clientY: 300 }] });
    sel.isCollapsed = false; // the long press
    pager.el.dispatch('touchmove', { touches: [{ clientX: 220, clientY: 300 }] });
    pager.el.dispatch('touchend', { changedTouches: [{ clientX: 200, clientY: 300 }] });
    assert.equal(pager.index(), 0);
    assert.equal(sel.removed, 0, 'his selection stays');
    drag(pager, 300, 240, { steps: [260] }); // the selection was there before this touch: a swipe is a swipe
    assert.equal(pager.index(), 1);
  } finally { window.getSelection = had; }
  pager.destroy();
});

test('axis x: a swipe may start at the very side of the screen; one the phone takes over for its back gesture turns nothing', () => {
  const { pager } = makeX();
  pager.el.dispatch('touchstart', { touches: [{ clientX: 356, clientY: 300 }] });
  pager.el.dispatch('touchmove', { touches: [{ clientX: 330, clientY: 300 }] });
  pager.el.dispatch('touchcancel', {});
  assert.equal(pager.index(), 0);
  drag(pager, 358, 200);
  assert.equal(pager.index(), 1);
  drag(pager, 2, 200);
  assert.equal(pager.index(), 0);
});

// A text box he is not writing in is card like any other for a finger that swipes it sideways. One with his cursor in
// it and words to select, one that scrolls sideways, a held finger and a mouse keep the box: there a drag selects.
function boxDrag(box, { ms = 200, focus = false, mouseToo = false, onHold = null } = {}) {
  const { pager, cards } = makeX();
  pager.go(1);
  cards[1].append(box);
  const real = Date.now;
  const was = document.activeElement;
  let t = real();
  Date.now = () => t;
  if (focus) document.activeElement = box;
  try {
    if (mouseToo) {
      mouse(pager, 'pointerdown', 100, { target: box });
      mouse(pager, 'pointermove', 200, { target: box });
      mouse(pager, 'pointerup', 260, { target: box, buttons: 0 });
    } else {
      pager.el.dispatch('touchstart', { target: box, touches: [{ clientX: 100, clientY: 300 }] });
      t += ms;
      if (onHold) onHold();
      pager.el.dispatch('touchmove', { target: box, touches: [{ clientX: 200, clientY: 300 }] });
      pager.el.dispatch('touchend', { target: box, changedTouches: [{ clientX: 260, clientY: 300 }] });
    }
    return pager.index();
  } finally { Date.now = real; document.activeElement = was; pager.destroy(); }
}
const textBox = (tag, value = '') => { const b = h(tag, tag === 'input' ? { type: 'text' } : {}); b.value = value; return b; };

test('axis x: a touch swipe that starts on a text box he is not writing in pages back', () => {
  assert.equal(boxDrag(textBox('textarea')), 0);
  assert.equal(boxDrag(textBox('textarea', 'mijn antwoord')), 0);
  assert.equal(boxDrag(textBox('input')), 0);
  assert.equal(boxDrag(textBox('textarea'), { focus: true }), 0, 'an empty box has nothing to select');
});

test('axis x: a box he writes in, a held finger, a mouse and other controls keep the drag', () => {
  assert.equal(boxDrag(textBox('textarea', 'mijn antwoord'), { focus: true }), 1);
  assert.equal(boxDrag(textBox('textarea'), { ms: 700 }), 1, 'a long press is a selection or a paste');
  assert.equal(boxDrag(textBox('textarea', 'mijn antwoord'), { ms: 420 }), 1, 'Android selects a word after 400 ms');
  const picked = textBox('textarea', 'mijn antwoord');
  assert.equal(boxDrag(picked, { ms: 280, onHold: () => { document.activeElement = picked; } }), 1, 'a phone set to a shorter press: the box took the cursor in this same touch');
  assert.equal(boxDrag(textBox('textarea'), { mouseToo: true }), 1);
  assert.equal(boxDrag(h('input', { type: 'range' })), 1);
  const long = textBox('input', 'a very long line');
  long.scrollWidth = 400; long.clientWidth = 200;
  assert.equal(boxDrag(long), 1, 'the swipe scrolls the line in the box');
});
