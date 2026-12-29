// The question of the phone's back while he speaks stands at the foot, unless it would lie over a button of the card
// there (Stop, with large text): then it stands at the top for its five seconds.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { h, clearOfButtons } = await import('../src/ui/dom.js');

const box = (el, top, bottom, width = 100) => { el.getBoundingClientRect = () => ({ top, bottom, left: 16, right: 16 + width, width, height: bottom - top }); return el; };
function screen(buttonTop, width) {
  const note = box(h('p', { class: 'note rec-leave' }), 500, 700);
  const stop = box(h('button', {}, 'Stop'), buttonTop, buttonTop + 48, width);
  const away = box(h('button', {}, 'x'), 600, 650); // on a card that is not the top one
  const main = h('main', {}, h('section', { class: 'reel-card' }, stop), h('section', { class: 'reel-card', 'aria-hidden': 'true' }, away), note);
  return { note, main };
}

test('the note stays at the foot when no button of the top card is under it', () => {
  const { note, main } = screen(300);
  clearOfButtons(note, main);
  assert.equal(note.classList.contains('rec-leave-top'), false);
});

test('the note goes to the top when it would lie over a button, and back when it no longer does', () => {
  const { note, main } = screen(560);
  clearOfButtons(note, main);
  assert.equal(note.classList.contains('rec-leave-top'), true);
  const free = screen(560, 0); // a hidden button has no size
  free.note.classList.add('rec-leave-top');
  clearOfButtons(free.note, free.main);
  assert.equal(free.note.classList.contains('rec-leave-top'), false);
});

test('the top place is below the edge of the screen, and each screen that asks uses it', () => {
  assert.match(fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8'), /\.rec-leave\.rec-leave-top \{[^}]*bottom: auto/);
  for (const f of ['conversation', 'situation', 'spokencheck']) {
    assert.match(fs.readFileSync(new URL(`../src/ui/${f}.js`, import.meta.url), 'utf8'), /clearOfButtons\(leave, /, f);
  }
});

// About 16 letters fit on its one line at 360 px with text twice the size.
test('the hint of the swipe is short enough to stay on one line with large text', async () => {
  const { translator } = await import('../src/i18n.js');
  for (const lang of ['nl', 'en']) assert.ok(translator(lang)('deckSwipe').length <= 16, translator(lang)('deckSwipe'));
});
