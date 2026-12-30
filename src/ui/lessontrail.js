// The lesson trail (deck design, Task 5): a path of stops shown before a split lesson's first card, so he
// sees where he is and can pick up where he left off. trailModel is pure; lessonTrail draws it.
import { h } from './dom.js';
import { ico } from './icons.js';
import { guide } from './guide.js';
import { partIdsOf, partsDone, partDone, nextPart } from '../core/micro.js';
import { reelCards, firstCardOf } from '../core/reel.js';
import { isDone } from '../core/known.js';
import { hasBank } from '../content/courses/index.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const ROW = 84; // px between stops
const XS = [64, 120]; // the gentle zigzag
const subjectOf = (lessonId) => String(lessonId).split('.')[0];

// stops: one per micro lesson ('done' | 'now' | 'todo'), plus a last 'test' stop when the module has a practice test.
// card = the stop's first card in the reel; cards = how many cards the whole lesson has.
// nowIndex = the part he continues with, or -1 when the lesson is done. start = the card "Verder" opens
// (0 for a fresh or finished lesson: a retake starts at the top, as today).
export function trailModel(state, meta, lesson, { filmMain = false, pending = 0 } = {}) {
  const parts = Array.isArray(lesson.parts) ? lesson.parts : [];
  const ids = partIdsOf(meta, lesson.id) || parts.map((p) => p.id);
  const lessons = (((state.courses || {})[subjectOf(lesson.id)]) || {}).lessons || {};
  const rec = lessons[lesson.id] || {};
  const cards = reelCards(lesson, { filmMain });
  const counted = cards.filter((c) => c.kind !== 'again').length; // the repeat card is not a card a learner counts
  const doneN = partsDone(lessons, lesson.id, ids);
  const finished = isDone(rec) || (ids.length > 0 && doneN >= ids.length);
  const now = finished ? -1 : nextPart(lessons, lesson.id, ids);
  const stops = parts.map((p, i) => ({
    title: p.title,
    state: finished ? 'done' : partDone(lessons, lesson.id, ids[i]) ? 'done' : i === now ? 'now' : 'todo',
    card: firstCardOf(cards, i),
    cards: counted,
  }));
  if (meta && hasBank(meta.id)) stops.push({ title: '', state: 'test', card: -1, cards: counted });
  // Finished by the level check, and he is doing it himself after all: on from the part he had reached.
  const own = finished ? nextPart(lessons, lesson.id, ids) : now;
  let start = own > 0 ? stops[own].card : 0;
  if (finished && pending > 0) {
    const card = cards.findIndex((c) => c.kind === 'again');
    if (card >= 0) {
      const at = stops.length - (stops.length && stops[stops.length - 1].state === 'test' ? 1 : 0);
      stops.splice(at, 0, { title: '', state: 'now', again: true, n: pending, card, cards: counted });
      start = card;
    }
  }
  return { stops, nowIndex: now, start, ...(finished && own > 0 && start === stops[own].card ? { goOn: own } : {}) };
}

const svg = (tag, attrs = {}) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n;
};
const pt = (i) => [XS[i % 2], ROW * i + ROW / 2];
// A smooth line through stops from..to.
const route = (from, to) => {
  let d = '';
  for (let i = from; i <= to; i++) {
    const [x, y] = pt(i);
    if (i === from) d += `M${x} ${y}`;
    else { const [px, py] = pt(i - 1); const m = (py + y) / 2; d += ` C${px} ${m} ${x} ${m} ${x} ${y}`; }
  }
  return d;
};

// The sub line wraps between its parts ("Hier was je ·" / "kaart 6 van 16"), never inside one: each part keeps together.
const subParts = (text) => text.split(' \u00b7 ').flatMap((part, i, all) => [h('span', { class: 'trail-sub-part' }, i < all.length - 1 ? `${part} \u00b7` : part), i < all.length - 1 ? ' ' : null]).filter(Boolean);

export function lessonTrail(app, { lesson, model, onStart }) {
  const t = app.t;
  const { stops, nowIndex, start, goOn } = model;
  const last = stops.length - 1;
  const doneTo = nowIndex < 0 ? stops.filter((x) => x.state !== 'test').length - 1 : nowIndex; // the drawn stretch ends at the stop he is on
  const w = XS[1] + 40;
  const lines = [];
  if (last >= 1) lines.push(svg('path', { class: 'trail-track', d: route(0, last), fill: 'none' }));
  if (doneTo >= 1) lines.push(svg('path', { class: 'trail-path draw', d: route(0, doneTo), fill: 'none', pathLength: 100, 'stroke-dasharray': 100, 'stroke-dashoffset': 0 }));
  const map = svg('svg', { class: 'trail-map', viewBox: `0 0 ${w} ${ROW * stops.length}`, width: w, height: ROW * stops.length, 'aria-hidden': 'true', focusable: 'false' });
  map.append(...lines);

  const started = stops.some((x) => x.state === 'done');
  const total = stops[0] ? stops[0].cards : 0;
  const items = stops.map((s, i) => {
    const title = s.again ? t('trailAgain') : s.state === 'test' ? t('testTitle') : s.title;
    const sub = s.again ? t('trailAgainSub', s.n) : s.state === 'done' ? t('trailDone')
      : s.state === 'now' && started ? t('trailHere', s.card + 1, total) : '';
    const inner = s.again ? ico('repeat') : s.state === 'done' ? ico('check') : s.state === 'test' ? ico('flag') : h('span', { class: 'trail-n' }, String(i + 1));
    const cls = `trail-stop ${s.state}`;
    const node = s.state === 'done' || s.state === 'now'
      ? h('button', { type: 'button', class: cls, 'aria-label': s.state === 'done' ? t('trailDoneLabel', title) : title, onclick: () => onStart(s.state === 'now' ? start : s.card) }, s.state === 'now' ? h('span', { class: 'trail-halo pulse2', 'aria-hidden': 'true' }) : null, inner)
      : h('span', { class: cls, 'aria-hidden': 'true' }, inner);
    const ken = s.state === 'now' ? guide(app.state, { mood: 'go', size: 72, motion: 'walk-in', sober: lesson.sober === true }) : null;
    return h('li', { class: `trail-row trail-x${i % 2}${s.state === 'now' ? ' trail-now' : ''}`, 'aria-current': s.state === 'now' ? 'step' : null },
      node, h('span', { class: 'trail-label' }, h('span', { class: 'trail-title' }, title), sub ? h('span', { class: 'trail-sub small muted' }, subParts(sub)) : null), ken);
  });

  const againStop = stops.some((x) => x.again);
  const goLabel = againStop ? t('trailAgainGo') : goOn ? t('trailGo', goOn + 1) : nowIndex < 0 || !started ? t('trailStart') : t('trailGo', nowIndex + 1);
  return h('section', { class: 'lesson-trail' },
    h('div', { class: 'trail' }, map, h('ol', { class: 'trail-stops' }, items)),
    h('button', { type: 'button', class: 'btn btn-chunky trail-go', onclick: () => onStart(start) }, goLabel));
}
