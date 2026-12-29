// The view at the end of a lesson: the painted mountain with the lesson's parts as dots on the
// route to the summit, Ken large in the bottom right corner looking at the mountain, the gist,
// one primary button and one quiet way back. Everything else sits behind "More".
// Every dot comes from state (parts done of parts total); nothing is invented for effect.
import { h } from './dom.js';
import { guide } from './guide.js';

// The left ridge from the valley to the summit, as fractions of the picture's width and height.
export const ROUTE = [[0.104, 0.625], [0.240, 0.547], [0.345, 0.481], [0.425, 0.385], [0.513, 0.300], [0.633, 0.178]];

const MAX_DOTS = 8;
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const LENGTH = ROUTE.slice(1).reduce((sum, p, i) => sum + len(ROUTE[i], p), 0);

// The point at distance d along the route (0 to LENGTH).
function pointAt(d) {
  let left = d;
  for (let i = 1; i < ROUTE.length; i++) {
    const seg = len(ROUTE[i - 1], ROUTE[i]);
    if (left <= seg || i === ROUTE.length - 1) {
      const k = Math.max(0, Math.min(1, left / seg));
      return { x: ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * k, y: ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * k };
    }
    left -= seg;
  }
  return { x: ROUTE.at(-1)[0], y: ROUTE.at(-1)[1] };
}

// n points evenly spaced by length along the route, the last on the summit; n clamped to 1..8.
export function routeDots(n) {
  const c = Math.max(1, Math.min(MAX_DOTS, Math.floor(Number(n)) || 1));
  if (c === 1) return [pointAt(LENGTH)];
  return Array.from({ length: c }, (_, i) => pointAt((LENGTH * i) / (c - 1)));
}

const pct = (v) => `${(v * 100).toFixed(2)}%`;

// The dotted route as one SVG line in picture fractions (stretched, so the stroke does not scale).
function routeLine() {
  const pts = ROUTE.map(([x, y]) => `${x},${y}`).join(' ');
  return h('div', { class: 'view-route', 'aria-hidden': 'true', trustedSvg: `<svg viewBox="0 0 1 1" preserveAspectRatio="none" focusable="false"><polyline points="${pts}" fill="none" vector-effect="non-scaling-stroke"/></svg>` });
}

export function lessonView(app, { lesson, partsDone = 0, partsTotal = 1, place = '', celebration = [], next = null, onNext, onBack, more = [], minimal = false } = {}) {
  const t = app.t;
  const total = Math.max(1, Math.min(MAX_DOTS, Math.floor(partsTotal) || 1));
  const doneN = Math.max(0, Math.min(total, Math.floor(partsDone) || 0));
  const dots = routeDots(total).map((p, i) => h('i', {
    class: `route-dot${i < doneN ? ' done' : ''}${i === total - 1 ? ' summit' : ''}`,
    style: { left: pct(p.x), top: pct(p.y) },
  }));
  const wolf = guide(app.state, { mood: 'view', size: 124, flip: true, sober: !!lesson && lesson.sober === true });
  const hero = h('div', { class: 'view-hero' },
    h('img', { class: 'view-mountain', src: 'brand/mountain.webp', alt: '', width: 1248, height: 832, draggable: 'false' }),
    routeLine(), dots,
    wolf ? h('div', { class: 'view-wolf' }, wolf) : null);
  const quiet = celebration.filter(Boolean);
  const extra = (more || []).filter(Boolean);
  return h('section', { class: `lesson-done lesson-view${minimal ? ' minimal' : ''}` },
    hero,
    h('div', { class: 'view-body' },
      minimal ? null : h('p', { class: 'view-walked muted' }, t('viewWalked', doneN)),
      h('h2', { class: 'view-title' }, t('viewTitle')),
      !minimal && lesson.gist ? h('p', { class: 'view-gist' }, lesson.gist) : null,
      quiet.length ? h('div', { class: 'view-quiet' }, quiet) : null,
      !minimal && place ? h('p', { class: 'view-place muted' }, place) : null,
      next
        ? h('button', { class: 'btn btn-primary btn-big', onclick: onNext }, t('nextLesson', next.label))
        : h('button', { class: 'btn btn-primary btn-big', onclick: onBack }, t('backToCourse')),
      next ? h('button', { class: 'btn btn-quiet view-back', onclick: onBack }, t('backToCourse')) : null,
      extra.length ? h('details', { class: 'more' }, h('summary', {}, t('more')), h('div', { class: 'more-body' }, extra)) : null));
}
