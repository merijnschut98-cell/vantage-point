// The pager of the lesson reel (plan 2026-12-16, Task 3): full-height cards, one at a time, moved by a
// vertical swipe, the wheel, the keys or the caller's buttons. A card can be locked (an unanswered
// question): forward then snaps back with a short hint; back always works. A card's own content
// scrolls first (Focus 5): a swipe, wheel tick or key only pages once that content is at its top (back)
// or its end (forward). The pager draws no buttons; each card keeps a bottom row for the caller.
// Touch uses touch events (they keep coming while the browser scrolls a card, pointer events do not);
// a mouse or pen uses pointer events. The CSS sets touch-action: pan-y and overscroll-behavior: contain.
// Deck (plan 2026-12-21, Task 6): with axis 'x' the cards are a stack. A left swipe sends the top card off
// (.card-off) and the next one rises (.card-rise); a right swipe brings the last one back (.deck-back). While
// a finger drags sideways the top card follows it (transform only); on release it leaves or springs back.
// Every class rests at its end state, so reduced motion needs no timer and nothing waits on an event.
// beforeNext(i) may take a forward gesture or key (the answer sheet: it acts as the sheet's button).
// beforePrev(i) the same for a gesture or key back (a card run: the question before this one).
// The deck's arrows are small: the gesture is the main way on. surface: the element around the reel where a finger may
// start a swipe too (the lesson's header). tip: { text, due(), done() }, the one-time hint of the gesture: the card
// moves a little and one line shows, on the first card that can turn, until his first swipe.
import { h } from './dom.js';
import { MOVE_MS } from './motion.js';

export const SWIPE_PX = 48; // the distance of a swipe
export const FLICK_PX = 16; // a quick flick pages from this distance
export const FLICK_SPEED = 0.5; // px per ms
export const WHEEL_MS = 400; // one page per wheel gesture
export const BLOCK_MS = 600; // how long the blocked mark and the hint stay
export const EAT_MS = 400; // how long after a sideways mouse drag its own click may still come
// Starts inside these belong to the element: a native film's seek bar, a field, a film, a figure he drags in, or a box
// marked data-no-swipe (a running take). A picture, a chart and an order question are only tapped, so a swipe there
// turns the card like anywhere else. A swipe on the header and the edges (surface) turns the card too.
export const NO_SWIPE = ['video', 'audio', 'input', 'select', 'textarea', '[data-no-swipe]', '.film-stage', '.figure-wrap'];
// Except for a finger on a text box he is not writing in: nothing to select there yet, so a sideways swipe pages. Held
// this long first, it is a long press (select, paste) and the box's again. Android's own long press begins at 400 ms, or
// sooner on a phone set so: then the box has taken the cursor by the first move.
export const HOLD_MS = 350;
const TEXT_TYPES = ['', 'text', 'search'];
export const FOLLOW_PX = 8; // a drag decides between sideways (the card follows) and up-down (the card scrolls)

const reducedMotion = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const now = () => Date.now();

// Is the card's own content at its end (dir 1) or its top (dir -1)? A card that does not overflow is at both.
function atEdge(card, dir) {
  const sh = card.scrollHeight;
  const ch = card.clientHeight;
  if (!(sh > ch + 1)) return true;
  const top = card.scrollTop || 0;
  return dir > 0 ? top + ch >= sh - 1 : top <= 0;
}

function typing(doc, e) {
  for (const n of [doc.activeElement, e && e.target]) {
    if (!n || !n.tagName) continue;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(n.tagName) || n.isContentEditable) return true;
  }
  return false;
}

// Where a card is at this moment, also halfway a move ('' where there is no layout, or while it turns).
const placeNow = (c) => (typeof getComputedStyle !== 'function' || c.classList.contains('card-turn-out') || c.classList.contains('card-turn-in') ? '' : getComputedStyle(c).transform || '');
// Restart a CSS animation class: off, a reflow, on again.
const restart = (c, cls) => { c.classList.remove(cls); void c.offsetWidth; c.classList.add(cls); };

// The header of a lesson card: the lines about where he is go into the header, under the title. A title or
// place too long for its line ends in an ellipsis: a tap on it shows all of it, another tap folds it. A screen reader
// always reads the whole text. onSize runs when the header's height changes (a title that unfolds, a status bar inset
// that comes late), so the card is measured again. Returns the way back.
export function roomHeader(header, title, nodes, onSize = () => {}) {
  const box = h('div', { class: 'round-head' });
  box.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('.part-bar-wrap')) return;
    box.classList.toggle('open');
  });
  title.replaceWith(box);
  box.append(title, ...nodes);
  header.classList.add('room-top');
  const watch = typeof ResizeObserver === 'function' ? new ResizeObserver(() => onSize()) : null;
  if (watch) watch.observe(header, { box: 'border-box' });
  return () => { if (watch) watch.disconnect(); header.classList.remove('room-top'); box.replaceWith(title); };
}

// How far a card scrolls to show a panel that just opened (p) above its bottom row: all of it, or its top when it is
// taller than the card. Both { top, bottom } in screen pixels.
export const panelScroll = (p, view) => (p.bottom <= view.bottom ? 0 : Math.max(0, Math.min(p.bottom - view.bottom, p.top - view.top)));
export function showPanel(panel) {
  const card = typeof panel.closest === 'function' ? panel.closest('.reel-card') : null;
  if (!card || typeof card.getBoundingClientRect !== 'function') return;
  const row = card.querySelector('.reel-row');
  const by = panelScroll(panel.getBoundingClientRect(), { top: card.getBoundingClientRect().top + 8, bottom: (row ? row.getBoundingClientRect().top : card.getBoundingClientRect().bottom) - 8 });
  if (by) card.scrollTop += by;
}

// lockText(i): what the hint of a locked card says, when it is not an open question.
export function reelPager(app, { onLeave, onEnter, beforeNext, beforePrev, axis = 'y', skip, surface = null, tip = null, lockText = null } = {}) {
  const t = app.t;
  const reduced = reducedMotion();
  const sideways = axis === 'x';
  const cards = [];
  const locked = new Set();
  let cur = 0;
  let dead = false;
  let blockTimer = null;
  let lastWheel = 0;
  const leaving = new Map(); // card -> when it went off: it is seen going to the end, also when he swipes on at once
  let start = null; // { x, y, time, edgeUp, edgeDown, lock: null | 'x' | 'y' }
  let eatUntil = 0; // a sideways mouse drag ends in a click on what is under it: that click (right after) is not a tap

  const track = h('div', { class: `reel-track${sideways ? ' deck-stack' : ''}` },
    sideways ? h('div', { class: 'deck-sheet', 'aria-hidden': 'true' }) : null);
  const hint = h('p', { class: 'reel-hint small', 'aria-live': 'polite' });
  const el = h('div', { class: `reel${sideways ? ' reel-x' : ''}${reduced ? ' reel-still' : ''}` }, track, hint);
  const tipEl = tip ? h('p', { class: 'swipe-tip small', hidden: true }, tip.text) : null;
  if (tipEl) el.append(tipEl);
  const coarse = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !!window.matchMedia('(pointer: coarse)').matches;
  // The hint shows while a swipe forward would work on the card on top; asked again at every change of card or lock.
  const showTip = () => {
    if (!tipEl) return;
    const on = coarse() && tip.due() && !locked.has(cur) && target(1) >= 0;
    if (tipEl.hidden === !on) return;
    tipEl.hidden = !on;
    for (const c of cards) c.classList.remove('deck-nudge');
    if (on) cards[cur].classList.add('deck-nudge');
  };
  const swiped = () => { if (tipEl && tip.due()) { tip.done(); showTip(); } };

  // The stack: the top card, the one under it, the cards gone off to the left and the ones still to come.
  // move: { from, dir, flung } for an animated change, null for a jump or the first draw.
  const stack = (move) => {
    const moved = move && !reduced ? cards[move.dir > 0 ? move.from : cur] : null; // it goes on from where it is, also halfway
    if (moved && moved.style.setProperty) moved.style.setProperty('--from', placeNow(moved) || (move.dir > 0 ? 'none' : 'translateX(-125%) rotate(-8deg)'));
    if (move && move.dir > 0) leaving.set(cards[move.from], now());
    let under = cur + 1; // the next card skip() does not pass over waits under the top one
    while (under < cards.length && skip && skip(under)) under += 1;
    cards.forEach((c, i) => {
      for (const k of ['deck-top', 'deck-under', 'deck-later', 'deck-gone']) c.classList.remove(k);
      if (i !== cur) for (const k of ['card-rise', 'deck-back', 'card-turn-out', 'card-turn-in']) c.classList.remove(k);
      if (i < cur) {
        c.classList.add('card-off');
        if (!leaving.has(c) || now() - leaving.get(c) >= MOVE_MS) c.classList.add('deck-gone'); // only a card that just left is seen leaving
      } else {
        leaving.delete(c);
        c.classList.remove('card-off');
        c.classList.remove('deck-flung');
        c.classList.add(i === cur ? 'deck-top' : i === under ? 'deck-under' : 'deck-later');
      }
    });
    if (!move) { const c = cards[cur]; if (c) { c.classList.remove('card-rise'); c.classList.remove('deck-back'); } return; }
    const top = cards[cur];
    if (move.dir > 0) {
      if (move.flung) cards[move.from].classList.add('deck-flung'); // it flies on from where the finger let go
      top.classList.remove('deck-back');
      restart(top, 'card-rise');
    } else {
      top.classList.remove('card-rise');
      restart(top, 'deck-back');
    }
  };

  const apply = (instant, move = null) => {
    if (instant) leaving.clear();
    if (sideways) stack(instant ? null : move);
    else {
      if (instant && !reduced) el.classList.add('reel-instant');
      track.style.transform = `translateY(${cur * -100}%)`;
    }
    cards.forEach((c, i) => {
      if (i === cur) { c.removeAttribute('aria-hidden'); c.removeAttribute('inert'); } else { c.setAttribute('aria-hidden', 'true'); c.setAttribute('inert', ''); }
    });
    if (!sideways && instant && !reduced) {
      // let the jump paint without a slide, then the slide is back for the next change
      (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => f())(() => el.classList.remove('reel-instant'));
    }
  };

  function go(i, { instant = false, flung = false } = {}) {
    if (dead || !cards.length) return;
    const to = Math.max(0, Math.min(cards.length - 1, i));
    if (to === cur) return;
    const from = cur;
    if (onLeave) onLeave(from);
    cur = to;
    apply(instant, { from, dir: to > from ? 1 : -1, flung });
    if (onEnter) onEnter(to);
    showTip();
  }

  function unblock() {
    if (!blockTimer) return;
    clearTimeout(blockTimer);
    blockTimer = null;
    for (const c of cards) c.classList.remove('reel-blocked');
    hint.textContent = '';
  }
  function block() {
    unblock();
    cards[cur].classList.add('reel-blocked');
    hint.textContent = (lockText && lockText(cur)) || t('reelAnswerFirst');
    blockTimer = setTimeout(unblock, BLOCK_MS);
  }

  // The button's way on (the caller's Verder): the lock holds, nothing else is asked.
  // The next card in a direction that skip() does not pass over; -1 when none is left.
  const target = (dir) => {
    let i = cur + dir;
    while (i >= 0 && i < cards.length && skip && skip(i)) i += dir;
    return i >= 0 && i < cards.length ? i : -1;
  };
  function next() {
    if (dead) return;
    const to = target(1);
    if (to < 0) return;
    if (locked.has(cur)) { block(); return; }
    go(to);
  }
  function prev() {
    if (dead) return;
    const to = target(-1);
    if (to < 0) return;
    go(to);
  }
  // A gesture, key or wheel forward: the caller may take it first (the answer sheet's button).
  function forward(flung = false) {
    if (dead) return;
    if (beforeNext && beforeNext(cur)) return;
    const to = target(1);
    if (to < 0) return;
    if (locked.has(cur)) { block(); return; }
    go(to, { flung });
  }
  const page = (dir, flung = false) => (dir > 0 ? forward(flung) : !(!dead && beforePrev && beforePrev(cur)) && prev());

  // ---- gestures
  const topCard = () => cards[cur];
  // The top card back in place: no inline transform, the standard transition springs it back.
  const settle = () => {
    const c = topCard();
    if (!c) return;
    c.classList.remove('deck-drag');
    if (c.style.transform) c.style.transform = '';
  };
  // mouse: a mouse or pen drag (only it ends in a click that has to be eaten; a touch swipe makes none)
  // A touch or press inside a native control (a film's seek bar, a field) or a [data-no-swipe] box is that control's:
  // it starts no drag and no capture. Each selector alone, so the test DOM's closest() can follow it.
  const ownGesture = (e, free = null) => {
    const t = e && e.target;
    return !!(t && typeof t.closest === 'function' && NO_SWIPE.some((sel) => { const own = t.closest(sel); return own && own !== free; }));
  };
  // The text box under a finger that a swipe may start on: null when the drag is the box's own (his cursor is in it and
  // there is text to select, or a long line in it scrolls sideways).
  const freeBox = (e) => {
    const t = e && e.target;
    if (!t || typeof t.closest !== 'function') return null;
    const area = t.closest('textarea');
    const box = area || t.closest('input');
    if (!box || (!area && !TEXT_TYPES.includes(box.getAttribute('type') || ''))) return null;
    if (writing(box)) return null;
    return !area && box.scrollWidth > box.clientWidth + 1 ? null : box;
  };
  // His cursor is in the box and there is text to select.
  const writing = (box) => document.activeElement === box && !!box.value;
  const selection = () => { const sel = typeof window !== 'undefined' && typeof window.getSelection === 'function' ? window.getSelection() : null; return sel && !sel.isCollapsed ? sel : null; };
  const begin = (x, y, mouse = false, box = null) => {
    eatUntil = 0;
    const card = topCard();
    if (card) card.classList.remove('deck-nudge'); // a running animation would hide the card following the finger
    start = card ? { x, y, time: now(), edgeUp: atEdge(card, -1), edgeDown: atEdge(card, 1), lock: null, mouse, box, selected: !!selection() } : null;
  };
  // A drag that ends without its up (released outside, cancelled, capture lost): the card goes back, nothing pages.
  const cancel = () => { start = null; settle(); };
  // Sideways: once the drag is clearly sideways the top card follows the finger (a little only where it cannot go).
  const follow = (x, y) => {
    const s = start;
    if (!s || dead || !sideways) return;
    const dx = x - s.x;
    const dy = y - s.y;
    const decided = !!s.lock;
    if (s.box && !decided && (now() - s.time >= HOLD_MS || writing(s.box))) { cancel(); return; }
    if (!s.lock && Math.max(Math.abs(dx), Math.abs(dy)) >= FOLLOW_PX) s.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (s.lock !== 'x') return;
    const sel = selection();
    // a long press selected a word in this same touch: the finger extends the selection, it turns no card
    if (sel && !s.mouse && !s.selected) { cancel(); return; }
    // a sideways mouse drag selects no text (a selection would turn the next drag into a native text drag)
    if (sel && sel.removeAllRanges) sel.removeAllRanges();
    if (reduced) return;
    const c = topCard();
    if (!c) return;
    const stuck = dx < 0 ? (locked.has(cur) || cur >= cards.length - 1) : cur <= 0;
    if (!decided) {
      // His finger takes the card over from a move or a turn that still runs, from where the card is now.
      s.at = Math.round(typeof DOMMatrixReadOnly === 'function' ? new DOMMatrixReadOnly(placeNow(c)).m41 : 0);
      for (const k of ['card-rise', 'deck-back', 'card-turn-out', 'card-turn-in']) c.classList.remove(k);
    }
    const d = (s.at || 0) + Math.round(stuck ? dx / 3 : dx);
    c.classList.add('deck-drag');
    c.style.transform = d ? `translateX(${d}px) rotate(${Math.round(d / 3) / 10}deg)` : '';
  };
  const finish = (x, y) => {
    const s = start;
    start = null;
    if (!s || dead) return;
    const dt = Math.max(1, now() - s.time);
    if (s.box && !s.lock && dt >= HOLD_MS) return;
    const swipe = (d) => Math.abs(d) >= SWIPE_PX || (Math.abs(d) >= FLICK_PX && Math.abs(d) / dt >= FLICK_SPEED);
    if (sideways) {
      const dx = x - s.x;
      const dy = y - s.y;
      const lock = s.lock || (Math.abs(dx) > Math.abs(dy) ? 'x' : 'y');
      const moved = !!(topCard() && topCard().classList.contains('deck-drag'));
      const eat = s.mouse && lock === 'x' && Math.abs(dx) >= FOLLOW_PX;
      settle();
      // a left swipe goes forward; the drag's own click is eaten after, so a click the page makes (the sheet) passes
      if (lock === 'x' && swipe(dx)) { const free = dx > 0 ? target(-1) >= 0 : !locked.has(cur) && target(1) >= 0; page(dx < 0 ? 1 : -1, moved); if (free) swiped(); }
      if (eat) eatUntil = now() + EAT_MS;
      return;
    }
    const dy = s.y - y; // positive: the finger moved up, so forward
    if (!swipe(dy)) return;
    if (dy > 0 ? s.edgeDown : s.edgeUp) page(dy > 0 ? 1 : -1);
  };
  const pt = (p) => [p.clientX || 0, p.clientY || 0];
  // A swipe may start at the very side. Where the phone's back gesture owns the side it takes the touch over and the
  // page gets a touchcancel, so one swipe never does both.
  // One finger swipes. A second finger (a pinch) ends the drag, and what is left of it starts none.
  const onTouchStart = (e) => { if (e.touches && e.touches.length > 1) { cancel(); return; } const box = sideways ? freeBox(e) : null; if (ownGesture(e, box)) { start = null; return; } const p = e.touches && e.touches[0]; if (p) begin(...pt(p), false, box); };
  const onTouchMove = (e) => { const p = e.touches && e.touches[0]; if (p) follow(...pt(p)); };
  const onTouchEnd = (e) => { const p = e.changedTouches && e.changedTouches[0]; if (p) finish(...pt(p)); };
  const onTouchCancel = () => cancel();
  const byPointer = (e) => e.pointerType === 'mouse' || e.pointerType === 'pen';
  const onPointerDown = (e) => { if (!byPointer(e)) return; if (ownGesture(e)) { start = null; return; } begin(...pt(e), true); if (start) start.pointerId = e.pointerId; };
  // Once a mouse drag is sideways the reel captures the pointer: its up comes back here even when the mouse is let go
  // outside. Not before: a plain click must still reach its button.
  const capture = (e) => {
    if (!sideways || !start || start.captured || start.lock !== 'x' || e.pointerId == null || typeof el.setPointerCapture !== 'function') return;
    start.captured = true;
    try { el.setPointerCapture(e.pointerId); } catch { /* no capture: a move without a button still ends it */ }
  };
  const onPointerMove = (e) => {
    if (!byPointer(e) || !start) return;
    if (e.buttons === 0) { cancel(); return; } // the button was let go where the reel could not hear it
    follow(...pt(e));
    capture(e);
  };
  const onPointerUp = (e) => { if (byPointer(e)) finish(...pt(e)); };
  // only the mouse drag that is live: a late lostpointercapture of an old drag must not end a new touch
  const ours = (e) => !!start && start.mouse && (e.pointerId == null || start.pointerId == null || e.pointerId === start.pointerId);
  const onPointerCancel = (e) => { if (ours(e)) cancel(); };
  const onLostCapture = (e) => { if (ours(e)) cancel(); };
  // a native drag of selected text would swallow the pointerup: on the deck a drag is a swipe
  const onDragStart = (e) => { if (e.preventDefault) e.preventDefault(); };
  // only a pointer's click (detail > 0) is eaten: Enter or Space on a button, and the sheet's own click(), never are
  const onClick = (e) => {
    if (!eatUntil || !(e.detail > 0)) return;
    const fresh = now() <= eatUntil;
    eatUntil = 0;
    if (!fresh) return;
    if (e.stopPropagation) e.stopPropagation();
    if (e.preventDefault) e.preventDefault();
  };
  const onWheel = (e) => {
    if (dead) return;
    eatUntil = 0;
    const dX = e.deltaX || 0;
    const dY = e.deltaY || 0;
    // sideways: only a sideways wheel pages, an up-down one scrolls the card
    const delta = sideways ? (Math.abs(dX) > Math.abs(dY) ? dX : 0) : dY;
    if (!delta || Math.abs(delta) < 4) return;
    const dir = delta > 0 ? 1 : -1;
    const card = cards[cur];
    if (!sideways && card && !atEdge(card, dir)) return; // the card's own text scrolls first
    if (e.preventDefault) e.preventDefault();
    const t0 = now();
    const quiet = t0 - lastWheel >= WHEEL_MS;
    lastWheel = t0; // inertia keeps the gesture going, so it stays one page
    if (quiet) page(dir);
  };
  const onKey = (e) => {
    if (dead || !el.isConnected || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    eatUntil = 0; // a key after a drag: its click (Enter, Space, the sheet's) is a real one
    const fwd = sideways ? ['ArrowRight', 'PageDown'] : ['ArrowDown', 'PageDown'];
    const bwd = sideways ? ['ArrowLeft', 'PageUp'] : ['ArrowUp', 'PageUp'];
    const dir = fwd.includes(e.key) ? 1 : bwd.includes(e.key) ? -1 : 0;
    if (!dir || typing(document, e)) return;
    if (sideways) { if (e.preventDefault) e.preventDefault(); page(dir); return; }
    const card = cards[cur];
    if (card && !atEdge(card, dir)) { // long text: the key scrolls it first
      if (e.preventDefault) e.preventDefault();
      card.scrollTop = (card.scrollTop || 0) + dir * Math.round(card.clientHeight * 0.8);
      return;
    }
    if (e.preventDefault) e.preventDefault();
    page(dir);
  };

  el.addEventListener('touchstart', onTouchStart, { passive: true });
  el.addEventListener('touchmove', onTouchMove, { passive: true });
  el.addEventListener('touchend', onTouchEnd, { passive: true });
  el.addEventListener('touchcancel', onTouchCancel, { passive: true });
  // The same touches when they start around the reel; those inside it were heard there already.
  const around = [['touchstart', onTouchStart], ['touchmove', onTouchMove], ['touchend', onTouchEnd], ['touchcancel', onTouchCancel]].map(([type, fn]) => [type, (e) => { for (let n = e.target; n; n = n.parentNode) if (n === el) return; fn(e); }]);
  if (sideways && surface) for (const [type, fn] of around) surface.addEventListener(type, fn, { passive: true });
  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerup', onPointerUp);
  el.addEventListener('pointercancel', onPointerCancel);
  el.addEventListener('lostpointercapture', onLostCapture);
  el.addEventListener('wheel', onWheel, { passive: false });
  if (sideways) { el.addEventListener('click', onClick, true); el.addEventListener('dragstart', onDragStart); }
  document.addEventListener('keydown', onKey);

  return {
    el,
    add(cardEl) {
      cardEl.classList.add('reel-card');
      track.append(cardEl);
      cards.push(cardEl);
      apply(false);
      return cards.length - 1;
    },
    go,
    index: () => cur,
    count: () => cards.length,
    lock(i, on = true) { if (on) locked.add(i); else { locked.delete(i); if (i === cur) unblock(); } if (i === cur && cards.length) showTip(); },
    next,
    prev,
    destroy() {
      dead = true;
      if (blockTimer) { clearTimeout(blockTimer); blockTimer = null; }
      document.removeEventListener('keydown', onKey);
      for (const [type, fn] of [['touchstart', onTouchStart], ['touchmove', onTouchMove], ['touchend', onTouchEnd], ['touchcancel', onTouchCancel], ['pointerdown', onPointerDown], ['pointermove', onPointerMove], ['pointerup', onPointerUp], ['pointercancel', onPointerCancel], ['lostpointercapture', onLostCapture], ['wheel', onWheel]]) el.removeEventListener(type, fn);
      if (sideways && surface) for (const [type, fn] of around) surface.removeEventListener(type, fn);
      if (sideways) { el.removeEventListener('click', onClick, true); el.removeEventListener('dragstart', onDragStart); }
    },
  };
}
