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
  const sec = css.slice(from, Math.min(...['/* Deck ', '/* ---- v16 flair ----'].map((m) => css.indexOf(m, from)).filter((i) => i > 0)));
  assert.ok(sec.includes('.reel-card'));
  assert.match(sec, /touch-action/);
  assert.doesNotMatch(sec, /gradient|box-shadow: 0|#[0-9a-f]{3,6}\b/i);
});
