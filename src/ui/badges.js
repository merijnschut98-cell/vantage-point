// The badge shelf: a card on Progress, the Badges screen (Ken on top, a 3-column grid of round
// badges) and the sheet that opens from the bottom. Earned badges show their painting in a thin
// ring; the rest are dark outlines. A badge without a painting yet shows a drawn seal in brand
// colours with the first letter. Spec: docs/superpowers/specs/2026-12-14-badges-design.md.
import { h } from './dom.js';
import { ico } from './icons.js';
import { guide } from './guide.js';
import { BADGES, badgeTs, earnedCount, noteKenTap } from '../core/badges.js';

// The badges that have a painting in brand/badges/. Listed so the rest never ask for a file that
// is not there (no 404s); a painting that still fails to load falls back to the seal as well.
export const PAINTED = ['ken', 'earlyWolf', 'nightHowl', 'packRunner', 'lookBack', 'curious'];

const def = (id) => BADGES.find((b) => b.id === id);
const nameOf = (t, id) => (id === 'ken' ? t('kenMedalName') : def(id).source === 'milestone' ? t(`ms_${id}`) : t(`badge_${id}`));
const hintOf = (t, id) => (id === 'ken' ? t('badgeHint_ken') : def(id).source === 'milestone' ? t(`msHow_${id}`) : t(`badgeHint_${id}`));
const storyOf = (t, id) => (id === 'ken' ? t('kenMedal') : t(`badgeStory_${id}`));
const secretLocked = (state, id) => def(id).kind === 'secret' && badgeTs(state, id) === null;

// The drawn seal: a circle in brand tokens with the first letter (or "?").
const seal = (letter) => h('span', { class: 'badge-seal', 'aria-hidden': 'true' }, letter);

// The round face of a badge. `art` says whether to try the painting (earned, or dimmed in the sheet).
function face(t, state, id, { art = true } = {}) {
  const earned = badgeTs(state, id) !== null;
  const secret = secretLocked(state, id);
  const letter = secret ? t('badgeSecretName') : nameOf(t, id).charAt(0).toUpperCase();
  const el = h('span', { class: `badge-face${earned ? ' earned' : ' locked'}${secret ? ' secret' : ''}`, 'aria-hidden': 'true' });
  if (art && !secret && PAINTED.includes(id)) {
    const img = h('img', { class: 'badge-art', src: `brand/badges/${id}.webp`, alt: '', draggable: 'false', width: 320, height: 320 });
    img.addEventListener('error', () => img.replaceWith(seal(letter)));
    el.append(img);
  } else el.append(seal(letter));
  return el;
}

const dateOf = (app, ts) => new Intl.DateTimeFormat(app.lang === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(ts);

// The bottom sheet. Returns the overlay; `onClose` is called for the close button, a tap on the
// backdrop and Escape (the caller removes it and gives focus back to the badge).
export function badgeSheet(app, id, { onClose = () => {} } = {}) {
  const t = app.t;
  const s = app.state;
  const ts = badgeTs(s, id);
  const earned = ts !== null;
  const secret = secretLocked(s, id);
  const name = secret ? t('badgeSecretName') : nameOf(t, id);
  const lines = [];
  if (earned) {
    lines.push(h('p', { class: 'badge-sheet-story' }, storyOf(t, id)));
    if (ts > 0) lines.push(h('p', { class: 'badge-sheet-date muted small' }, t('badgeUnlockedOn', dateOf(app, ts))));
  } else {
    lines.push(h('p', { class: 'badge-sheet-hint' }, hintOf(t, id)));
    if (id === 'ken') lines.push(h('p', { class: 'badge-sheet-story' }, storyOf(t, id)));
  }
  const close = h('button', { type: 'button', class: 'icon-btn badge-sheet-close', 'aria-label': t('close'), onclick: () => onClose() }, ico('x'));
  const titleId = `badge-sheet-${id}`;
  const sheet = h('div', { class: 'badge-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId },
    close,
    face(t, s, id),
    h('h2', { class: 'badge-sheet-name', id: titleId }, name),
    ...lines);
  const overlay = h('div', {
    class: 'badge-sheet-overlay',
    onclick: (e) => { if (e.target === e.currentTarget) onClose(); },
    onkeydown: (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); } else if (e.key === 'Tab') e.preventDefault(); // the close button is the only stop
    },
  }, sheet);
  return overlay;
}

// A card on Progress: the count and the last three badges earned. One tap opens the screen.
export function badgesCard(app) {
  const t = app.t;
  const s = app.state;
  const count = earnedCount(s);
  const last = BADGES.map((b, i) => ({ id: b.id, ts: badgeTs(s, b.id), i })).filter((x) => x.ts !== null)
    .sort((a, b) => (b.ts - a.ts) || (a.i - b.i)).slice(0, 3);
  return h('button', { type: 'button', class: 'card badges-card', onclick: () => app.go('badges'), 'aria-label': `${t('badgesTitle')}, ${t('badgesCount', count, BADGES.length)}` },
    h('span', { class: 'badges-card-text' },
      h('span', { class: 'card-title' }, t('badgesTitle')),
      h('span', { class: 'badges-card-count' }, t('badgesCount', count, BADGES.length))),
    h('span', { class: 'badges-minis' }, last.map((x) => h('span', { class: 'badges-mini', 'data-id': x.id }, face(t, s, x.id)))),
    h('span', { class: 'badges-card-go', 'aria-hidden': 'true' }, ico('chevron-right')));
}

export function renderBadges(app, _params, root) {
  const t = app.t;
  const open = (id, btn) => {
    const close = () => { sheet.remove(); btn.focus(); };
    const sheet = badgeSheet(app, id, { onClose: close });
    root.append(sheet);
    const c = sheet.querySelector('.badge-sheet-close');
    if (c) c.focus();
  };
  const cell = (b) => {
    const earned = badgeTs(app.state, b.id) !== null;
    const secret = secretLocked(app.state, b.id);
    const name = secret ? '' : nameOf(t, b.id);
    const btn = h('button', { type: 'button', class: `badge-btn${earned ? ' earned' : ''}`, 'data-id': b.id, 'aria-label': secret ? t('badgeSecret') : name },
      face(t, app.state, b.id, { art: earned }),
      h('span', { class: 'badge-name', 'aria-hidden': 'true' }, name));
    btn.addEventListener('click', () => open(b.id, btn));
    return btn;
  };
  const grid = () => h('div', { class: 'badges-grid' }, BADGES.map(cell));
  let gridEl = grid();
  const countEl = h('p', { class: 'badges-count muted' }, t('badgesCount', earnedCount(app.state), BADGES.length));
  const redraw = () => {
    const next = grid();
    gridEl.replaceWith(next);
    gridEl = next;
    countEl.textContent = t('badgesCount', earnedCount(app.state), BADGES.length);
  };
  // Ken, always, even with the guide off: the one tappable wolf (Curious).
  const wolf = guide(app.state, { mood: 'idle', size: 124 })
    || h('img', { class: 'guide guide-124', src: 'brand/ken/sit.webp', alt: '', draggable: 'false' });
  const ken = h('button', { type: 'button', class: 'badges-ken', 'aria-label': t('badgeKenTap'), onclick: () => {
    const before = badgeTs(app.state, 'curious');
    const next = noteKenTap(app.state, Date.now());
    app.setState(next);
    if (before === null && badgeTs(next, 'curious') !== null) {
      app.toast(t('badgeUnlocked', nameOf(t, 'curious')));
      redraw();
    }
  } }, wolf);
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: () => app.go('progress') }, ico('x')),
      h('h1', { class: 'round-title' }, t('badgesTitle')), h('div', {})),
    h('main', { class: 'screen badges' },
      h('div', { class: 'badges-top' }, ken, countEl),
      gridEl));
}
