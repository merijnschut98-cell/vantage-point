// The deck motion kit: rings, burst, count-up, flame. Every effect goes through here so reduced motion is
// handled in one place. Nothing here waits for animationend or transitionend.
import { h } from './dom.js';
import { ico } from './icons.js';

export const MOVE_MS = 600; // how long a card of the deck is on its way (styles.css: .card-off, .deck-back)

const SVGNS = 'http://www.w3.org/2000/svg';

export function reducedMotion() {
  const mm = typeof globalThis.window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia
    : typeof globalThis.matchMedia === 'function' ? globalThis.matchMedia : null;
  try { return !!(mm && mm.call(globalThis.window || globalThis, '(prefers-reduced-motion: reduce)').matches); } catch { return false; }
}

const svg = (tag, attrs = {}) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n;
};

// A progress ring: the arc fills from 0 to `fraction` once (CSS), and is drawn at its end state without it.
export function ring(fraction, { size = 40, label = '' } = {}) {
  const f = Math.max(0, Math.min(1, Number(fraction) || 0));
  const R = 15.9155; // circumference 100, so dash values are percentages
  const s = svg('svg', { viewBox: '0 0 40 40', width: size, height: size, class: 'deck-ring', 'aria-hidden': 'true', focusable: 'false' });
  s.append(svg('circle', { cx: 20, cy: 20, r: R, fill: 'none', 'stroke-width': 4, class: 'ring-track' }));
  s.append(svg('circle', {
    cx: 20, cy: 20, r: R, fill: 'none', 'stroke-width': 4, 'stroke-linecap': 'round', class: 'ring-arc',
    'stroke-dasharray': 100, 'stroke-dashoffset': 100 * (1 - f), transform: 'rotate(-90 20 20)',
  }));
  if (label) {
    const t = svg('text', { x: 20, y: 20, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'ring-label' });
    t.append(document.createTextNode(String(label)));
    s.append(t);
  }
  return s;
}

// Seven dots that fly out from the host and remove themselves after 1.2s. None under reduced motion.
export function burst(host) {
  if (!host || reducedMotion()) return;
  // The dots are absolutely placed, so the host must be a containing block.
  try {
    if (typeof getComputedStyle === 'function' && getComputedStyle(host).position === 'static') host.style.position = 'relative';
  } catch { /* no layout here: the host's own CSS decides */ }
  const dots = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const d = h('span', { class: 'burst-dot', 'aria-hidden': 'true' });
    d.style.setProperty?.('--bx', `${Math.round(Math.cos(a) * 36)}px`);
    d.style.setProperty?.('--by', `${Math.round(Math.sin(a) * 36)}px`);
    host.append(d);
    dots.push(d);
  }
  const timer = setTimeout(() => dots.forEach((d) => d.remove?.()), 1200);
  timer?.unref?.();
}

// Count el's text up to `to`. Under reduced motion (or with no frame timer) it is the end value at once.
// Returns a cancel function: it stops the count and leaves the end value in place.
export function countUp(el, to, ms = 1200) {
  const end = Math.round(Number(to) || 0);
  const raf = globalThis.requestAnimationFrame;
  if (reducedMotion() || typeof raf !== 'function' || ms <= 0) { el.textContent = String(end); return () => {}; }
  let t0 = null;
  let stopped = false;
  const step = (now) => {
    if (stopped) return;
    if (t0 == null) t0 = now;
    const p = Math.min(1, (now - t0) / ms);
    el.textContent = String(Math.round(end * (1 - (1 - p) ** 3)));
    if (p < 1) globalThis.requestAnimationFrame(step);
    else el.textContent = String(end);
  };
  el.textContent = '0';
  raf(step);
  return () => { stopped = true; el.textContent = String(end); };
}

// The streak flame with its count; it grows once when the streak just went up.
export function flame(count, { grew = false } = {}) {
  return h('span', { class: `flame${grew ? ' flame-grow' : ''}` }, ico('flame'), h('b', { class: 'flame-n' }, String(count)));
}
