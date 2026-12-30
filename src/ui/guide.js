// Ken, the guide: a painted wolf (brand/ken/) who speaks in a bubble. He has no
// face to read: his posture and his words carry the meaning, and praise stays
// sparing. Three poses: sitting and reading along, walking ahead, and sitting
// with his back to us looking out. The picture is decoration (empty alt); what
// he says is text.
import { h } from './dom.js';

// How things stand, pure: the caller counts what is due.
export function statusModel({ due = 0, goalDone = false } = {}) {
  const waiting = due > 0;
  return {
    status: waiting ? 'due' : 'ok',
    due,
    goalDone,
    on: [...(waiting ? [] : ['g-low']), ...(goalDone ? ['g-top'] : [])],
    warn: waiting ? ['g-mid'] : [],
    key: waiting ? 'g-mid' : 'g-low',
  };
}

// The sentence for a status: what waits, else the goal reached, else that all is clear.
export function statusLine(t, model = {}) {
  if (model.due > 0) return t('andonDue', model.due);
  return t(model.goalDone ? 'andonGoal' : 'andonClear');
}

const POSE = { go: 'walk', view: 'back', celebrate: 'back', cheer: 'cheer', think: 'think', howl: 'howl', peek: 'peek', rest: 'rest' };
export const poseFor = (mood) => POSE[mood] || 'sit';

// The guide is on unless he turned it off in Settings (device-only).
export const guideOn = (state) => !(state && state.settings && state.settings.guide === false);

// Ken as a picture (48, 72, 96, 124 or 128 px high), or null when the guide is off.
// motion: '' | 'walk-in' | 'peek-up' | 'hop' | 'tilt' | 'rise' adds the class ken-<motion>.
// sober: null as well, for a sober lesson and its cards (core/micro.js isSober).
export function guide(state, { mood = 'idle', size = 48, flip = false, motion = '', sober = false } = {}) {
  if (sober || !guideOn(state)) return null;
  return h('img', { class: `guide guide-${size}${flip ? ' flip' : ''}${motion ? ` ken-${motion}` : ''}`, src: `brand/ken/${poseFor(mood)}.webp`, alt: '', draggable: 'false' });
}

// Ken with one bubble beside him. Null with the guide off or no line, so
// nothing is left where he stood (no bubble without a speaker).
export function guideSays(state, { mood = 'idle', size = 72, line = '', sober = false } = {}) {
  const wolf = line ? guide(state, { mood, size, sober }) : null;
  if (!wolf) return null;
  return h('div', { class: 'guide-says' }, wolf, h('p', { class: 'bubble guide-say' }, line));
}

// Has he introduced himself on this device? Device-only (state.ui), see storage.
export const andonIntroSeen = (state) => !!(state && state.ui && state.ui.andonIntro === true);
export const markAndonIntroSeen = (state) => (andonIntroSeen(state) ? state : { ...state, ui: { ...(state.ui || {}), andonIntro: true } });
// Has he swiped a card on this device? Until then the deck shows the gesture once. Device-only (state.ui).
export const swipeSeen = (state) => !!(state && state.ui && state.ui.swipeSeen === true);
export const markSwipeSeen = (state) => (swipeSeen(state) ? state : { ...state, ui: { ...(state.ui || {}), swipeSeen: true } });
// Has he turned a model card on this device? Until then the card shows "Tap to turn". Device-only (state.ui).
export const turnSeen = (state) => !!(state && state.ui && state.ui.turnSeen === true);
export const markTurnSeen = (state) => (turnSeen(state) ? state : { ...state, ui: { ...(state.ui || {}), turnSeen: true } });
// The introduction lasts the visit to the home it started on: a redraw of that
// home (sync after boot) keeps it; a subject switch or the next navigation away
// from home (app.go) ends it. Session memory on the app object, never stored.
export const leaveAndonIntro = (app) => { if (app) app.andonIntroLive = false; };

function hash(s) {
  let x = 7;
  for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0;
  return x;
}

// One line from a pool, seeded by the day; never the line shown last.
export function guideLine(t, key, day, last = null) {
  const pool = [].concat(t(key));
  if (!pool.length) return '';
  let i = hash(`${key}|${day}`) % pool.length;
  if (pool[i] === last && pool.length > 1) i = (i + 1) % pool.length;
  return pool[i];
}
