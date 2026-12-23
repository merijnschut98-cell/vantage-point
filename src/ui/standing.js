// Home: where you stand (Look Task 6). The mountain with the four levels as height.
//
// Step 1 answer. Where a lesson's level is stored: a topic module lists, per topic, its four lessons
// in `topic.levels` (Basis, Werkkennis, Gevorderd, Expert); the lesson's level is its index there,
// which is what `placeOf` returns (1 to 4) and `placeLabel` in coursehome.js shows. A lesson in a
// module without topics has no level. Passed lessons live in `state.courses[subject].lessons[id].passed`.
// The start card of the course home is `todayCard` in coursehome.js, built from `courseTodayPick`.
import { h } from './dom.js';
import { MODULES, topicsOf, isComing, lessonTotal } from '../content/courses/index.js';
import { ROUTE } from './lessonview.js';
import { isDone } from '../core/known.js';

const passedOf = (state, subject) => (((state && state.courses) || {})[subject] || { lessons: {} }).lessons || {};

// Pure. level: 0 to 3, the lowest level (Basis to Expert) in which the subject still has an unpassed
// lesson, or 3 when everything is passed. Lessons of modules without topics count towards the totals only.
// Lessons still to be written count in the total, and a module still to come is open at every level.
export function standing(state, subject, modules = MODULES) {
  const lessons = passedOf(state, subject);
  const done = (id) => isDone(lessons[id]);
  const mine = modules.filter((m) => m.subject === subject);
  const all = mine.flatMap((m) => m.lessons);
  let level = 3;
  for (let i = 0; i < 4; i++) {
    const open = mine.some((m) => isComing(m) || (topicsOf(m) || []).some((tp) => tp.levels[i] && !done(tp.levels[i])));
    if (open) { level = i; break; }
  }
  return { level, lessonsDone: all.filter(done).length, lessonsTotal: mine.reduce((n, m) => n + lessonTotal(m), 0) };
}

// The point at fraction f (0 to 1) of the way along the route, measured in picture pixels so the
// four dots are spread by distance, not by corner. [x, y] as fractions of the picture.
const W = 1248;
const H = 832;
export function routePoint(f, route = ROUTE) {
  const len = route.slice(1).map((p, i) => Math.hypot((p[0] - route[i][0]) * W, (p[1] - route[i][1]) * H));
  let want = Math.min(1, Math.max(0, f)) * len.reduce((a, b) => a + b, 0);
  for (let i = 0; i < len.length; i++) {
    if (want <= len[i] || i === len.length - 1) {
      const k = len[i] ? Math.min(1, want / len[i]) : 0;
      return [route[i][0] + (route[i + 1][0] - route[i][0]) * k, route[i][1] + (route[i + 1][1] - route[i][1]) * k];
    }
    want -= len[i];
  }
  return route[0];
}

const LABEL_AT = ['below', 'below', 'above', 'above'];

// The mountain with four dots on the route, a label at each, the current level as the petrol dot, and
// one line under the picture. The picture is decoration; the line carries the meaning.
export function standingPanel(app, subject) {
  const t = app.t;
  const st = standing(app.state, subject);
  const dots = [0, 1, 2, 3].map((i) => {
    const [x, y] = routePoint(i / 3);
    const cls = i === st.level ? 'now' : i < st.level ? 'past' : 'ahead';
    return h('span', { class: `stand-dot ${cls}`, style: { left: `${(x * 100).toFixed(2)}%`, top: `${(y * 100).toFixed(2)}%` } },
      h('i', { class: 'stand-pip' }),
      h('span', { class: `stand-label ${LABEL_AT[i]}` }, t(`level_${i + 1}`)));
  });
  const pts = [0, 1, 2, 3].map((i) => routePoint(i / 3));
  const line = pts.map(([x, y]) => `${(x * W).toFixed(0)},${(y * H).toFixed(0)}`).join(' ');
  return h('section', { class: 'standing', 'data-level': st.level },
    h('div', { class: 'stand-pic' },
      h('img', { class: 'stand-mountain', src: 'brand/mountain.webp', alt: '', draggable: 'false' }),
      h('div', { class: 'stand-route', 'aria-hidden': 'true', trustedSvg: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${line}"/></svg>` }),
      dots),
    h('p', { class: 'stand-line muted small' }, t('standLine', t(`level_${st.level + 1}`), t(`subject_${subject}`), st.lessonsDone, st.lessonsTotal)));
}
