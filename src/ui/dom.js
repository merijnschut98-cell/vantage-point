import { ico } from './icons.js';

// Minimal hyperscript helper: h('div', {class: 'x', onclick}, child, ...)
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'trustedSvg') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// A note fixed at the foot of the screen (the question of the phone's back) goes under the header when it would lie over
// a button of the card there: with large text it is high enough to cover Stop. Not over the header, which lies above it
// and holds the cross. No free place: where it covers least, an arrow of the deck before any other button.
// Called once its text is in.
export function clearOfButtons(note, screen) {
  note.classList.remove('rec-leave-top');
  const card = [...screen.querySelectorAll('.reel-card')].find((c) => !c.getAttribute('aria-hidden'));
  const reel = screen.querySelector('.reel');
  if (!card || !reel || typeof note.getBoundingClientRect !== 'function' || typeof reel.getBoundingClientRect !== 'function') return;
  const a = note.getBoundingClientRect();
  const seen = card.getBoundingClientRect(); // a button scrolled out of the card is not on screen
  const buttons = [...card.querySelectorAll('button')].map((b) => [b.getBoundingClientRect(), b.closest('.reel-row') ? 1 : 10])
    .filter(([r]) => r.width > 0 && r.top < seen.bottom && r.bottom > seen.top && r.left < a.right && r.right > a.left);
  const covers = (top, bottom) => buttons.reduce((sum, [r, weight]) => sum + (r.top < bottom && r.bottom > top ? weight : 0), 0);
  const under = Math.round(reel.getBoundingClientRect().top) + 8;
  if (covers(under, under + a.bottom - a.top) >= covers(a.top, a.bottom)) return;
  note.style.setProperty('--rec-top', `${under}px`);
  note.classList.add('rec-leave-top');
}

// A start button disables itself on tap; if what it started reports failure
// (resolves false or rejects), it can be tapped again.
export function enableOnFail(btn, started) {
  if (!started || typeof started.then !== 'function') return Promise.resolve();
  return started.then((ok) => { if (ok === false) btn.disabled = false; }, () => { btn.disabled = false; });
}

// Drill -> icon name in icons.js. Render with ico(DRILL_ICON[d]).
export const DRILL_ICON = {
  minute: 'timer', explain: 'presentation', prep: 'layers', bridge: 'link', smalltalk: 'coffee', rapid: 'zap', story: 'book-open', pause: 'pause',
  debate: 'scale', boss: 'crown', yesAnd: 'handshake', listen: 'ear', expert: 'graduation-cap', frame: 'compass', real: 'globe', followUp: 'message-circle-question', pressure: 'flame',
};

// "Fewest fillers/min: 1.2" etc. for a personal-best record.
export function bestLabel(t, b) {
  return b.drill ? t('pb_fillerRateDrill', t(`drill_${b.drill}`), b.value) : t(`pb_${b.key}`, b.value);
}

export function fmtTime(s) {
  const n = Math.max(0, Math.ceil(s));
  return n >= 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}` : String(n);
}

// Readable text for an AI call error {error, detail?}.
export function aiErrorText(t, res) {
  const table = t('coachErr');
  const base = table[res.error] || table.unknown;
  return res.detail && ['request', 'permission', 'unknown'].includes(res.error) ? `${base} ${res.detail}` : base;
}

// The two card types of a home screen (unslop phase 4). A row is one tap: icon,
// label, an optional line of meta and a chevron. An action card is a title, one
// line and one button. `cls` keeps the old class names the tests and e2e use.
export function rowCard({ cls = '', icon, label, meta = null, onclick, ...attrs }) {
  return h('button', { type: 'button', class: `row-card ${cls}`.trim(), onclick, ...attrs },
    h('span', { class: 'row-icon', 'aria-hidden': 'true' }, icon ? ico(icon) : null),
    h('span', { class: 'row-text' },
      h('span', { class: 'row-label' }, label),
      meta ? h('span', { class: 'row-meta' }, meta) : null),
    h('span', { class: 'row-chev', 'aria-hidden': 'true' }, ico('chevron-right')));
}

export function actionCard({ cls = '', tag = 'section', title, line = null, ...attrs }, ...rest) {
  return h(tag, { class: `card action-card ${cls}`.trim(), ...attrs },
    h('h3', { class: 'action-title' }, title),
    h('p', { class: 'action-line muted' }, line),
    ...rest);
}
