// The pager of the lesson reel (plan 2026-12-16, Task 3): full-height cards, one at a time, moved by a
// vertical swipe, the wheel, the keys or the caller's buttons. A card can be locked (an unanswered
// question): forward then snaps back with a short hint; back always works. A card's own content
// scrolls first (Focus 5): a swipe, wheel tick or key only pages once that content is at its top (back)
// or its end (forward). The pager draws no buttons; each card keeps a bottom row for the caller.
// Touch uses touch events (they keep coming while the browser scrolls a card, pointer events do not);
// a mouse or pen uses pointer events. The CSS sets touch-action: pan-y and overscroll-behavior: contain.
import { h } from './dom.js';

export const SWIPE_PX = 48; // the distance of a swipe
export const FLICK_PX = 16; // a quick flick pages from this distance
export const FLICK_SPEED = 0.5; // px per ms
export const WHEEL_MS = 400; // one page per wheel gesture
export const BLOCK_MS = 600; // how long the blocked mark and the hint stay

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

export function reelPager(app, { onLeave, onEnter } = {}) {
  const t = app.t;
  const reduced = reducedMotion();
  const cards = [];
  const locked = new Set();
  let cur = 0;
  let dead = false;
  let blockTimer = null;
  let lastWheel = 0;
  let start = null; // { y, time, edgeUp, edgeDown }

  const track = h('div', { class: 'reel-track' });
  const hint = h('p', { class: 'reel-hint small', 'aria-live': 'polite' });
  const el = h('div', { class: `reel${reduced ? ' reel-still' : ''}` }, track, hint);

  const apply = (instant) => {
    if (instant && !reduced) el.classList.add('reel-instant');
    track.style.transform = `translateY(${cur * -100}%)`;
    cards.forEach((c, i) => {
      if (i === cur) { c.removeAttribute('aria-hidden'); c.removeAttribute('inert'); } else { c.setAttribute('aria-hidden', 'true'); c.setAttribute('inert', ''); }
    });
    if (instant && !reduced) {
      // let the jump paint without a slide, then the slide is back for the next change
      (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (f) => f())(() => el.classList.remove('reel-instant'));
    }
  };

  function go(i, { instant = false } = {}) {
    if (dead || !cards.length) return;
    const to = Math.max(0, Math.min(cards.length - 1, i));
    if (to === cur) return;
    const from = cur;
    if (onLeave) onLeave(from);
    cur = to;
    apply(instant);
    if (onEnter) onEnter(to);
  }

  function block() {
    const card = cards[cur];
    if (blockTimer) clearTimeout(blockTimer);
    card.classList.add('reel-blocked');
    hint.textContent = t('reelAnswerFirst');
    blockTimer = setTimeout(() => {
      blockTimer = null;
      card.classList.remove('reel-blocked');
      hint.textContent = '';
    }, BLOCK_MS);
  }

  function next() {
    if (dead || cur >= cards.length - 1) return;
    if (locked.has(cur)) { block(); return; }
    go(cur + 1);
  }
  function prev() {
    if (dead || cur <= 0) return;
    go(cur - 1);
  }
  const page = (dir) => (dir > 0 ? next() : prev());

  // ---- gestures
  const begin = (y) => {
    const card = cards[cur];
    start = card ? { y, time: now(), edgeUp: atEdge(card, -1), edgeDown: atEdge(card, 1) } : null;
  };
  const finish = (y) => {
    const s = start;
    start = null;
    if (!s || dead) return;
    const dy = s.y - y; // positive: the finger moved up, so forward
    const dt = Math.max(1, now() - s.time);
    const far = Math.abs(dy) >= SWIPE_PX;
    const flick = Math.abs(dy) >= FLICK_PX && Math.abs(dy) / dt >= FLICK_SPEED;
    if (!far && !flick) return;
    if (dy > 0 ? s.edgeDown : s.edgeUp) page(dy > 0 ? 1 : -1);
  };
  const onTouchStart = (e) => { const p = e.touches && e.touches[0]; if (p) begin(p.clientY); };
  const onTouchEnd = (e) => { const p = e.changedTouches && e.changedTouches[0]; if (p) finish(p.clientY); };
  const onTouchCancel = () => { start = null; };
  const onPointerDown = (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') begin(e.clientY); };
  const onPointerUp = (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') finish(e.clientY); };
  const onWheel = (e) => {
    if (dead || !e.deltaY || Math.abs(e.deltaY) < 4) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    const card = cards[cur];
    if (card && !atEdge(card, dir)) return; // the card's own text scrolls first
    if (e.preventDefault) e.preventDefault();
    const t0 = now();
    const quiet = t0 - lastWheel >= WHEEL_MS;
    lastWheel = t0; // inertia keeps the gesture going, so it stays one page
    if (quiet) page(dir);
  };
  const onKey = (e) => {
    if (dead || !el.isConnected || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const dir = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0;
    if (!dir || typing(document, e)) return;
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
  el.addEventListener('touchend', onTouchEnd, { passive: true });
  el.addEventListener('touchcancel', onTouchCancel, { passive: true });
  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointerup', onPointerUp);
  el.addEventListener('pointercancel', onTouchCancel);
  el.addEventListener('wheel', onWheel, { passive: false });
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
    lock(i, on = true) { if (on) locked.add(i); else locked.delete(i); },
    next,
    prev,
    destroy() {
      dead = true;
      if (blockTimer) { clearTimeout(blockTimer); blockTimer = null; }
      document.removeEventListener('keydown', onKey);
      for (const [type, fn] of [['touchstart', onTouchStart], ['touchend', onTouchEnd], ['touchcancel', onTouchCancel], ['pointerdown', onPointerDown], ['pointerup', onPointerUp], ['pointercancel', onTouchCancel], ['wheel', onWheel]]) el.removeEventListener(type, fn);
    },
  };
}
