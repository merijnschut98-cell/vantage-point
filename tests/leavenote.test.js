// The question of the phone's back while he speaks stands at the foot, unless it would lie over a button of the card
// there (Stop, with large text): then it stands under the header for its five seconds.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { h, clearOfButtons } = await import('../src/ui/dom.js');

const box = (el, top, bottom, width = 100) => { el.getBoundingClientRect = () => ({ top, bottom, left: 16, right: 16 + width, width, height: bottom - top }); return el; };
// A phone 720 high: header to 70, the card 80 to 700, the note 200 high at the foot. buttons: [top, in the arrow row, width]
function place(...buttons) {
  const note = box(h('p', { class: 'note rec-leave' }), 500, 700);
  const set = {};
  note.style = { setProperty: (k, v) => { set[k] = v; } };
  const row = h('div', { class: 'reel-row' });
  const card = box(h('section', { class: 'reel-card' }, row), 80, 700, 300);
  for (const [top, arrow, width = 100] of buttons) (arrow ? row : card).append(box(h('button', {}, 'x'), top, top + 48, width));
  const away = box(h('section', { class: 'reel-card', 'aria-hidden': 'true' }, box(h('button', {}, 'x'), 600, 650)), 80, 700, 300);
  const main = h('main', {}, box(h('div', { class: 'reel' }, card, away), 70, 710, 328), note);
  clearOfButtons(note, main);
  return note.classList.contains('rec-leave-top') ? set['--rec-top'] : 'foot';
}

test('the note stays at the foot when no button of the top card is under it', () => {
  assert.equal(place([300]), 'foot');
  assert.equal(place([560, false, 0]), 'foot', 'a hidden button has no size');
  assert.equal(place([720]), 'foot', 'a button scrolled out of the card is not on screen');
});

test('the note goes under the header, never over it, when it would lie over a button', () => {
  assert.equal(place([560]), '78px');
  assert.equal(place([300], [640, true]), '78px');
});

test('no free place: it covers an arrow of the deck before Stop', () => {
  assert.equal(place([200], [640, true]), 'foot');
  assert.equal(place([560], [100, true]), '78px');
});

test('the top place is the one under the header, and each screen that asks uses it', () => {
  assert.match(fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8'), /\.rec-leave\.rec-leave-top \{[^}]*bottom: auto; top: var\(--rec-top\)/);
  for (const f of ['conversation', 'situation', 'spokencheck']) {
    assert.match(fs.readFileSync(new URL(`../src/ui/${f}.js`, import.meta.url), 'utf8'), /clearOfButtons\(leave, /, f);
  }
});

// About 16 letters fit on its one line at 360 px with text twice the size.
test('the hint of the swipe is short enough to stay on one line with large text', async () => {
  const { translator } = await import('../src/i18n.js');
  for (const lang of ['nl', 'en']) assert.ok(translator(lang)('deckSwipe').length <= 16, translator(lang)('deckSwipe'));
});
