// Flashcard DOM helpers: the flip, the buzz, the locked wrong option and the back face.
// Everything here runs on the fake DOM too: no contains(), no comma selectors, guarded select/scrollIntoView.
import { h } from './dom.js';
import { ico } from './icons.js';
import { guide } from './guide.js';
import { reducedMotion, MOVE_MS } from './motion.js';

export const CONFIRM_MS = 150;
export const FLIP_MS = 360; // half a turn: the front goes out, then the back comes in

let titleSeq = 0;
const turns = new WeakMap(); // deck card -> its latest turn: an older turn's timers leave the marks of a newer one alone

const later = (fn, ms) => {
  const id = setTimeout(fn, ms);
  if (id && typeof id.unref === 'function') id.unref();
  return id;
};

const inside = (host, node) => {
  for (let n = node; n; n = n.parentNode) if (n === host) return true;
  return false;
};

// Turn the card over: the front goes out, the back comes in. The host is the .fc element holding one .fc-face.
// inPlace: a small card inside a card of the deck: only its face turns, and nothing scrolls to the top.
export function flipTo(host, back, { confirm = true, onShown = null, inPlace = false } = {}) {
  const wasInside = inside(host, typeof document !== 'undefined' ? document.activeElement : null);
  const finish = (cls) => {
    host.replaceChildren(back);
    back.classList.add(cls);
    let focused = false;
    if (wasInside) {
      const title = back.querySelector('.fc-title');
      if (title && typeof title.focus === 'function') { title.focus({ preventScroll: true }); focused = true; }
    }
    // The back opens at its top: the card, and the reel around it (overflow hidden, but a tap or focus on a low option can scroll it).
    const up = (sel) => { const n = typeof host.closest === 'function' ? host.closest(sel) : null; if (n) n.scrollTop = 0; };
    if (!inPlace) { up('.reel-card'); up('.reel'); }
    if (typeof onShown === 'function') onShown({ focused });
  };
  if (reducedMotion()) { finish('fc-fade'); return; }
  const front = host.children[0];
  // In the deck the whole card turns, not only what is on it. Once it has left the top it turns no more.
  const card = !inPlace && typeof host.closest === 'function' ? host.closest('.reel-card') : null;
  const me = {};
  const mark = (cls) => {
    if (!card || turns.get(card) !== me) return;
    card.classList.remove('card-turn-out');
    card.classList.remove('card-turn-in');
    if (!cls || ['card-off', 'deck-under', 'deck-later', 'deck-drag'].some((k) => card.classList.contains(k))) return; // gone, back in the stack, or under his finger
    // how it came up is over: that animation would win from the turn, or start again after it
    card.classList.remove('card-rise');
    card.classList.remove('deck-back');
    card.classList.add(cls);
  };
  later(() => {
    if (front) front.classList.add('fc-out');
    if (card) turns.set(card, me);
    mark('card-turn-out');
    later(() => {
      finish('fc-in');
      mark('card-turn-in');
      if (card) later(() => { back.classList.remove('fc-in'); mark(''); }, FLIP_MS); // together, or the face would turn once more on its own
    }, FLIP_MS);
  }, confirm ? CONFIRM_MS : 0);
}

// An answered question as a card with two sides: the front with what he saw, the back with what came of it. answer()
// turns it over, once; from then on a tap on the card or the quiet "Draai om" turns it either way. `answered`: it was
// answered before, so it lies on its back from the start. `back` makes the back face, when it is first needed. `near`:
// focus inside it counts as focus on the card. onShown({ side, focused }) after every turn. `turnable`: a card with
// nothing to answer, which starts on its front and turns from the start.
export function twoSides(t, { host, front, back, answered = false, turnable = false, near = host, inPlace = false, onShown = null }) {
  let behind = null;
  let side = 'front';
  let open = false; // answered: it turns on a tap
  let busy = false;
  let landing = false; // the new side is there but still on its way in
  let shownAt = 0;
  const backOf = () => behind || (behind = withTurn(back()));
  function withTurn(face) {
    face.append(h('div', { class: 'quiet-row' }, h('button', { type: 'button', class: 'btn btn-quiet small answer-turn', onclick: () => turn() }, t('fcTurn'))));
    return face;
  }
  function start() {
    open = true;
    host.classList.add('can-turn');
    withTurn(front);
  }
  function turn(confirm = false) {
    if (busy || !open) return false;
    busy = true;
    const to = side === 'front' ? backOf() : front;
    for (const k of ['fc-out', 'fc-in', 'fc-fade']) to.classList.remove(k);
    const had = typeof document !== 'undefined' && inside(near, document.activeElement);
    flipTo(host, to, {
      confirm,
      inPlace,
      onShown: ({ focused }) => {
        busy = false;
        side = to === front ? 'front' : 'back';
        shownAt = Date.now();
        landing = !reducedMotion();
        later(() => { landing = false; to.classList.remove('fc-in'); }, FLIP_MS); // or it would turn once more when the card comes back
        let has = focused;
        const head = to.querySelector('.fc-title') || to.querySelector('.quiz-q');
        if (had && !has && head && typeof head.focus === 'function') {
          head.setAttribute('tabindex', '-1');
          head.focus({ preventScroll: true });
          has = true;
        }
        if (onShown) onShown({ side, focused: has });
      },
    });
    return true;
  }
  host.replaceChildren(front);
  if (answered) { start(); side = 'back'; host.replaceChildren(backOf()); }
  else if (turnable) start();
  // A tap anywhere on the card, but not on something that has its own (a button, a link, a fold), nor to select text.
  host.addEventListener('click', (e) => {
    for (let n = e.target; n && n !== host; n = n.parentNode) if (['BUTTON', 'A', 'SUMMARY', 'INPUT'].includes(n.tagName)) return;
    const sel = typeof window !== 'undefined' && typeof window.getSelection === 'function' ? window.getSelection() : null;
    if (sel && !sel.isCollapsed) return;
    turn();
  });
  dropEarlyTaps(host, () => shownAt); // the second tap of a double one was meant for what stood there before
  return {
    answer() {
      if (open) return false;
      start();
      return turn(true);
    },
    busy: () => busy || landing, // until the movement is over: what the card says has to be seen before he can go on
  };
}

// The next question comes on the same card of the deck, and has to look like the next card all the same: a copy of the
// card slides off with what was on it, from where the finger let go, and the card comes up from under it. Call it before
// the host gets its new face; false when there is no deck. The copy is a picture only: nobody can reach or hear it.
export function slideOff(host) {
  const made = copyCard(host);
  if (!made) return false;
  const { card, copy, at } = made;
  copy.classList.add('card-off');
  copy.style.setProperty('--from', at);
  card.after(copy);
  copy.scrollTop = card.scrollTop;
  void card.offsetWidth;
  card.classList.add('card-rise');
  later(() => copy.remove(), MOVE_MS);
  return true;
}

// The same for the way back: the card before comes in from the left over a copy of the one on screen, which sinks back
// into the stack from where the finger let go. Call it before the host gets its face back; false when there is no deck.
export function slideBack(host) {
  const made = copyCard(host);
  if (!made) return false;
  const { card, copy, at } = made;
  copy.classList.add('deck-under');
  copy.style.transform = at;
  card.after(copy);
  copy.scrollTop = card.scrollTop;
  if (card.style.removeProperty) card.style.removeProperty('--from'); // from the side, not from where another move began
  void copy.offsetWidth;
  card.classList.add('deck-back');
  copy.style.transform = '';
  later(() => copy.remove(), MOVE_MS);
  return true;
}

// A dead picture of the host's deck card, and where the card is now. The card itself is ready for its next move.
function copyCard(host) {
  const card = typeof host.closest === 'function' ? host.closest('.reel-card') : null;
  if (!card || reducedMotion() || typeof card.cloneNode !== 'function' || typeof getComputedStyle !== 'function') return null;
  const at = card.classList.contains('card-turn-in') ? 'none' : getComputedStyle(card).transform; // still turning: from its place, not on its side
  const copy = card.cloneNode(true);
  copy.setAttribute('inert', '');
  copy.setAttribute('aria-hidden', 'true');
  copy.classList.remove('deck-top');
  for (const k of ['card-rise', 'deck-back', 'card-turn-out', 'card-turn-in']) { copy.classList.remove(k); card.classList.remove(k); }
  copy.classList.add('card-copy');
  return { card, copy, at };
}

// Restart the buzz; under reduced motion only clear it (the brick outline and label carry the wrong try).
export function buzz(el) {
  el.classList.remove('fc-buzz');
  if (reducedMotion()) return;
  void el.offsetWidth;
  el.classList.add('fc-buzz');
}

// A button that has just taken the place of another takes no tap in its first half second: the second tap of a double
// one was meant for the old one. since(e): when they changed places. Only a pointer's click, never a key's.
export function dropEarlyTaps(el, since, ms = 500) {
  el.addEventListener('click', (e) => {
    if (!(e.detail > 0) || Date.now() - since(e) >= ms) return;
    e.stopPropagation();
    e.preventDefault();
  }, true);
}

export function selectAll(input) {
  if (input && typeof input.select === 'function') input.select();
}

export function markWrongOption(t, btn) {
  btn.classList.add('fc-wrong');
  btn.setAttribute('aria-disabled', 'true');
  if (!btn.querySelector('.fc-wrong-label')) btn.append(h('span', { class: 'fc-wrong-label' }, ico('x'), t('fcWrong')));
}

// The right one among closed options, said with a word and a sign beside the colour.
export function markRightOption(t, btn) {
  btn.classList.add('fc-right');
  btn.append(h('span', { class: 'fc-right-label' }, ico('check'), t('fcAnswer')));
}

export function backFace(app, { result, count = '', chip = '', heading, question = '', answer = null, why = '', note = '', ken = true }) {
  titleSeq += 1;
  const id = `fc-title-${titleSeq}`;
  const wolf = ken ? guide(app.state, { mood: result === 'first' ? 'cheer' : result === 'wrong' ? 'wrong' : 'idle', size: 72 }) : null;
  const t = app.t;
  return h('div', { class: 'fc-face fc-back', role: 'group', 'data-result': result, 'aria-labelledby': id },
    h('p', { class: 'fc-count' }, h('span', {}, count), chip ? h('span', { class: 'fc-xp' }, chip) : null),
    h('div', { class: 'fc-head' }, wolf, h('h3', { class: 'fc-title', id, tabindex: '-1' }, heading)),
    h('hr', { class: 'fc-rule' }),
    question ? h('p', { class: 'fc-q muted small' }, question) : null,
    answer ? h('div', { class: 'fc-answer' }, answer) : null,
    why ? h('p', { class: 'fc-label' }, t('fcWhy')) : null,
    why ? h('p', { class: 'fc-why' }, why) : null,
    note ? h('p', { class: 'fc-note muted small' }, ico('repeat'), note) : null);
}

export function autoGrow(textarea) {
  const native = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content');
  const scroll = () => { if (typeof textarea.scrollIntoView === 'function') textarea.scrollIntoView({ block: 'nearest' }); };
  textarea.addEventListener('input', () => {
    if (!native) { textarea.style.height = 'auto'; textarea.style.height = `${textarea.scrollHeight + 2}px`; }
    scroll();
  });
  textarea.addEventListener('focus', scroll);
}
