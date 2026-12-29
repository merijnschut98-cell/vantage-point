import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const tNl = translator('nl');
const fakeApp = () => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-21', go() {}, setState(s) { this.state = s; } });
const app = fakeApp;
const { h } = await import('../src/ui/dom.js');
const { flipTo, slideOff, slideBack, buzz, selectAll, markWrongOption, backFace, autoGrow, CONFIRM_MS, FLIP_MS } = await import('../src/ui/flashcard.js');
const { MOVE_MS } = await import('../src/ui/motion.js');
const setReduce = (on) => { globalThis.window.matchMedia = (q) => ({ matches: on && /reduce/.test(q) }); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('flipTo, normal motion: the front turns out, then the back replaces it and turns in', async () => {
  setReduce(false);
  const front = h('div', { class: 'fc-face' }); const back = h('div', { class: 'fc-face' }, h('h3', { class: 'fc-title', tabindex: '-1' }, 'Goed'));
  const host = h('div', { class: 'fc' }, front); let shown = 0;
  flipTo(host, back, { onShown: () => { shown += 1; } });
  assert.equal(host.children[0], front); assert.equal(shown, 0);
  await sleep(CONFIRM_MS + FLIP_MS + 40);
  assert.equal(host.children.length, 1); assert.equal(host.children[0], back);
  assert.ok(back.classList.contains('fc-in')); assert.equal(shown, 1);
});
test('flipTo in the deck: the whole card turns, and is unmarked at the end; a card that left the top turns no more', async () => {
  setReduce(false);
  const mk = () => { const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' })); return { host, card: h('div', { class: 'reel-card' }, host) }; };
  const a = mk(); const b = mk();
  flipTo(a.host, h('div', { class: 'fc-face' }), { confirm: false });
  flipTo(b.host, h('div', { class: 'fc-face' }), { confirm: false });
  await sleep(40);
  assert.ok(a.card.classList.contains('card-turn-out'));
  b.card.classList.add('card-off');
  await sleep(FLIP_MS);
  assert.ok(a.card.classList.contains('card-turn-in') && !a.card.classList.contains('card-turn-out'));
  assert.ok(!b.card.classList.contains('card-turn-in') && !b.card.classList.contains('card-turn-out'));
  await sleep(FLIP_MS + 40);
  assert.ok(!a.card.classList.contains('card-turn-in'));
  assert.ok(!a.host.children[0].classList.contains('fc-in'), 'the face does not turn once more on its own');
});
test('flipTo in the deck: a turn ends how the card came up, a second turn keeps its marks, a card under the finger is not marked', async () => {
  setReduce(false);
  const mk = (cls) => { const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' })); return { host, card: h('div', { class: `reel-card ${cls}` }, host) }; };
  const a = mk('card-rise deck-back'); const b = mk('');
  flipTo(a.host, h('div', { class: 'fc-face' }), { confirm: false });
  flipTo(b.host, h('div', { class: 'fc-face' }), { confirm: false });
  await sleep(40);
  assert.ok(!a.card.classList.contains('card-rise') && !a.card.classList.contains('deck-back'), 'they would win from the turn, or play again after it');
  b.card.classList.remove('card-turn-out'); b.card.classList.add('deck-drag'); // the pager takes the card over
  await sleep(FLIP_MS + 40); // the back is in: turned again at once
  assert.ok(!b.card.classList.contains('card-turn-in'));
  flipTo(a.host, h('div', { class: 'fc-face' }), { confirm: false });
  await sleep(FLIP_MS - 40);
  assert.ok(a.card.classList.contains('card-turn-out'), 'the end of the first turn leaves the second alone');
  await sleep(2 * FLIP_MS + 80);
  assert.ok(!/card-turn/.test(a.card.getAttribute('class') || a.card.className));
});
test('slideOff: a dead copy of the card goes off and the card comes up; nothing without a deck or with less motion', async () => {
  setReduce(false);
  const had = globalThis.getComputedStyle;
  globalThis.getComputedStyle = () => ({ transform: 'matrix(1, 0, 0, 1, -90, 0)' });
  try {
    const host = h('div', { class: 'fc' }); const card = h('section', { class: 'reel-card deck-top deck-back' }, host);
    const box = h('div', {}, card);
    let from = '';
    const copy = h('section', { class: 'reel-card deck-top deck-back' });
    copy.style.setProperty = (k, v) => { if (k === '--from') from = v; };
    card.cloneNode = () => copy;
    card.after = (n) => box.append(n);
    assert.equal(slideOff(host), true);
    assert.equal(copy.getAttribute('aria-hidden'), 'true'); assert.equal(copy.getAttribute('inert'), '');
    assert.ok(copy.classList.contains('card-off') && !copy.classList.contains('deck-top') && !copy.classList.contains('deck-back'));
    assert.equal(from, 'matrix(1, 0, 0, 1, -90, 0)', 'from where the finger let go');
    assert.ok(card.classList.contains('card-rise') && card.classList.contains('deck-top'));
    await sleep(MOVE_MS + 40);
    assert.equal(box.children.length, 1, 'the copy is gone');
    assert.equal(slideOff(h('div', { class: 'fc' })), false);
    setReduce(true);
    assert.equal(slideOff(host), false);
  } finally { globalThis.getComputedStyle = had; setReduce(false); }
});
test('slideBack: the card comes back from the side over a dead copy of the one he leaves', async () => {
  setReduce(false);
  const had = globalThis.getComputedStyle;
  globalThis.getComputedStyle = () => ({ transform: 'matrix(1, 0, 0, 1, 90, 0)' });
  try {
    const host = h('div', { class: 'fc' }); const card = h('section', { class: 'reel-card deck-top card-rise' }, host);
    const box = h('div', {}, card);
    const gone = []; card.style.removeProperty = (k) => gone.push(k);
    const copy = h('section', { class: 'reel-card deck-top card-rise' });
    const places = []; Object.defineProperty(copy.style, 'transform', { set: (v) => places.push(v) });
    card.cloneNode = () => copy;
    card.after = (n) => box.append(n);
    assert.equal(slideBack(host), true);
    assert.ok(copy.classList.contains('deck-under') && copy.classList.contains('card-copy') && !copy.classList.contains('deck-top'));
    assert.equal(copy.getAttribute('aria-hidden'), 'true'); assert.equal(copy.getAttribute('inert'), '');
    assert.deepEqual(places, ['matrix(1, 0, 0, 1, 90, 0)', ''], 'it sinks back from where the finger let go');
    assert.ok(card.classList.contains('deck-back') && !card.classList.contains('card-rise'));
    assert.deepEqual(gone, ['--from'], 'from the side, not from an older move');
    await sleep(MOVE_MS + 40);
    assert.equal(box.children.length, 1, 'the copy is gone');
    assert.equal(slideBack(h('div', { class: 'fc' })), false);
  } finally { globalThis.getComputedStyle = had; }
});
test('flipTo, reduced motion: the back is there at once with the fade, and no timer was set', () => {
  setReduce(true);
  const real = globalThis.setTimeout; let timers = 0; globalThis.setTimeout = (...a) => { timers += 1; return real(...a); };
  try {
    const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' })); const back = h('div', { class: 'fc-face' });
    let shown = 0; flipTo(host, back, { onShown: () => { shown += 1; } });
    assert.equal(host.children[0], back); assert.ok(back.classList.contains('fc-fade')); assert.ok(!back.classList.contains('fc-in'));
    assert.equal(shown, 1); assert.equal(timers, 0);
  } finally { globalThis.setTimeout = real; setReduce(false); }
});
test('flipTo moves focus to the heading only when focus was inside the card', () => {
  setReduce(true);
  const mk = () => { const f = h('button', {}, 'a'); const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' }, f)); const title = h('h3', { class: 'fc-title', tabindex: '-1' }, 'Goed'); let n = 0; title.focus = () => { n += 1; }; return { f, host, back: h('div', { class: 'fc-face' }, title), n: () => n }; };
  let got = null;
  const a = mk(); document.activeElement = a.f; flipTo(a.host, a.back, { onShown: (x) => { got = x; } }); assert.equal(a.n(), 1); assert.deepEqual(got, { focused: true });
  const b = mk(); document.activeElement = null; flipTo(b.host, b.back, { onShown: (x) => { got = x; } }); assert.equal(b.n(), 0, 'a touch: focus is not moved'); assert.deepEqual(got, { focused: false });
  document.activeElement = null; setReduce(false);
});
test('autoGrow and selectAll do not throw where CSS.supports, scrollIntoView and select are missing', () => {
  const ta = h('textarea', {}); autoGrow(ta); ta.dispatch('input'); ta.dispatch('focus');
  selectAll(h('input', {})); selectAll(null);
  let n = 0; selectAll({ select() { n += 1; } }); assert.equal(n, 1);
});
test('buzz adds the class under normal motion and never under reduced motion', () => {
  const el = h('div', {});
  setReduce(false); buzz(el); assert.ok(el.classList.contains('fc-buzz'));
  setReduce(true); buzz(el); assert.ok(!el.classList.contains('fc-buzz')); setReduce(false);
});
test('markWrongOption: class, aria-disabled, one visible label', () => {
  const b = h('button', { class: 'opt' }, 'fout');
  markWrongOption(tNl, b); markWrongOption(tNl, b);
  assert.ok(b.classList.contains('fc-wrong')); assert.equal(b.getAttribute('aria-disabled'), 'true'); assert.ok(!b.disabled);
  assert.equal(b.querySelectorAll('.fc-wrong-label').length, 1); assert.match(b.textContent, /Niet goed/);
});
test('backFace: a labelled group; Ken cheers on a first try, sits on a retry, is gone with the guide off; strings are text', () => {
  const first = backFace(app(), { result: 'first', count: 'Vraag 1 van 2', chip: '+2 XP', heading: 'Goed', question: 'Q?', answer: h('p', {}, 'A'), why: '<b>why</b>' });
  assert.equal(first.getAttribute('role'), 'group');
  assert.equal(first.getAttribute('aria-labelledby'), first.querySelector('.fc-title').getAttribute('id'));
  assert.match(first.querySelector('img.guide').getAttribute('src'), /cheer/);
  assert.equal(first.querySelector('.fc-xp').textContent, '+2 XP');
  assert.equal(first.querySelector('.fc-why').textContent, '<b>why</b>'); assert.equal(first.querySelector('.fc-why b'), null);
  const retry = backFace(app(), { result: 'retry', heading: 'Goed, in poging 2', note: 'komt terug' });
  assert.match(retry.querySelector('img.guide').getAttribute('src'), /sit/);
  assert.equal(retry.querySelector('.fc-xp'), null); assert.match(retry.querySelector('.fc-note').textContent, /komt terug/);
  const off = app(); off.state.settings.guide = false;
  assert.equal(backFace(off, { result: 'first', heading: 'Goed' }).querySelector('img.guide'), null);
});
test('flipTo resets the scroll of the reel card and of the reel around it, so the back opens at its top', () => {
  setReduce(true);
  const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' }));
  const card = h('section', { class: 'reel-card' }, host);
  const reel = h('div', { class: 'reel' }, card);
  card.scrollTop = 80; reel.scrollTop = 36;
  flipTo(host, h('div', { class: 'fc-face' }));
  assert.equal(card.scrollTop, 0); assert.equal(reel.scrollTop, 0);
  setReduce(false);
});
