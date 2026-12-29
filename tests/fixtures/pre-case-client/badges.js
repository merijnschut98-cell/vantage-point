// Frozen copy of src/core/badges.js at v795, for the frozen sync.js beside it (it keeps only the badge ids it knows).
// Only the import paths differ. Never edit.
// Badges: fun rewards on one shelf. The catalogue (Ken's name, ten new open badges, two secret
// ones and the twelve Speaking milestones) and the pure rules that unlock them. Nothing here
// gates content and nothing earned is taken away. Imports nothing from flair.js (flair.js
// imports this file), so Ken's medal check lives here and flair.js re-exports it.
// Spec: docs/superpowers/specs/2026-12-14-badges-design.md.
import { MODULES, banked as isBanked } from '../../../src/content/courses/index.js';
import { MILESTONES } from '../../../src/core/milestones.js';
import { levelTests } from '../../../src/core/testrules.js';
import { dayKey } from '../../../src/core/progress.js';

export const FILMS_SEEN_CAP = 500;
export const KEN_TAPS = 5;
export const KEN_TAP_WINDOW_MS = 4000;
export const COMEBACK_DAYS = 14;
export const PACK_DAYS = 7;
export const FILM_BUFF_COUNT = 10;

export const hasKenMedal = (state) => !!(state && state.kenMedal && typeof state.kenMedal.ts === 'number');

const open = (id, source = 'badge') => ({ id, kind: 'open', source });
export const BADGES = [
  open('ken', 'ken'),
  open('earlyWolf'), open('nightHowl'), open('packRunner'), open('lookBack'), open('filmBuff'),
  open('flawless'), open('comeback'), open('summit'), open('fullMoon'),
  { id: 'bilingual', kind: 'secret', source: 'badge' },
  { id: 'curious', kind: 'secret', source: 'badge' },
  ...MILESTONES.map((m) => open(m.id, 'milestone')),
];
const IDS = new Set(BADGES.map((b) => b.id));
const MILESTONE_IDS = new Set(MILESTONES.map((m) => m.id));

const storedTs = (state, id) => {
  const v = state && state.badges && typeof state.badges === 'object' ? state.badges[id] : undefined;
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null;
};

// When the badge was earned: a ts, 0 for a milestone with no date, null when not earned.
export function badgeTs(state, id) {
  if (!IDS.has(id)) return null;
  if (id === 'ken' && hasKenMedal(state)) return state.kenMedal.ts;
  const own = storedTs(state, id);
  if (own !== null) return own;
  if (MILESTONE_IDS.has(id) && Array.isArray(state && state.milestones) && state.milestones.includes(id)) return 0;
  return null;
}

export const earnedCount = (state) => BADGES.filter((b) => badgeTs(state, b.id) !== null).length;

// Stores the badge with its first ts. The same object back when known to be earned or unknown.
export function unlockBadge(state, id, now) {
  if (!IDS.has(id) || badgeTs(state, id) !== null) return state;
  return { ...state, badges: { ...(state.badges && typeof state.badges === 'object' ? state.badges : {}), [id]: now } };
}

// ---- Films seen ----
// The film id of an app film URL: the <id> segment of /<id>/<nl|en>.mp4, on R2 or on the old
// Supabase films bucket. Anything else gives null.
export function filmIdOf(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:') return null;
    const path = u.pathname;
    const m = u.hostname.endsWith('.r2.dev') ? /^\/([a-z0-9_.-]+)\/(?:nl|en)\.mp4$/.exec(path)
      : u.hostname === 'ysybqtdzcutmyabfwijl.supabase.co' ? /^\/storage\/v1\/object\/public\/films\/([a-z0-9_.-]+)\/(?:nl|en)\.mp4$/.exec(path) : null;
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
}

const seenFilms = (state) => (Array.isArray(state && state.filmsSeen) ? state.filmsSeen.filter((x) => typeof x === 'string') : []);

export function markFilmSeen(state, filmId) {
  if (typeof filmId !== 'string' || !filmId) return state;
  const list = seenFilms(state);
  if (list.includes(filmId)) return state;
  return { ...state, filmsSeen: [...list, filmId].slice(-FILMS_SEEN_CAP) };
}

// Films watched to the end: filmsSeen plus the module intros seen that are not already in it.
function filmCount(state, modules = MODULES) {
  const seen = new Set(seenFilms(state));
  for (const c of Object.values((state && state.courses) || {})) {
    for (const id of (c && Array.isArray(c.seenIntros) ? c.seenIntros : [])) {
      const m = typeof id === 'string' && modules.find((x) => x.id === id);
      if (m && m.intro) seen.add(m.intro);
    }
  }
  return seen.size;
}

// ---- Curious ----
// Ken's taps on the Badges screen, device only (ui.kenTaps): five within 4 seconds.
export function noteKenTap(state, now) {
  const old = Array.isArray(state && state.ui && state.ui.kenTaps) ? state.ui.kenTaps : [];
  const taps = [...old.filter((t) => typeof t === 'number' && t <= now && now - t <= KEN_TAP_WINDOW_MS), now];
  const next = { ...state, ui: { ...((state && state.ui) || {}), kenTaps: taps } };
  return taps.length >= KEN_TAPS ? unlockBadge(next, 'curious', now) : next;
}

// ---- Rules ----
const dayGap = (a, b) => {
  const [ya, ma, da] = a.split('-').map(Number);
  const [yb, mb, db] = b.split('-').map(Number);
  return Math.round((Date.UTC(yb, mb - 1, db) - Date.UTC(ya, ma - 1, da)) / 86400000);
};

function cameBack(state, now) {
  const today = dayKey(new Date(now));
  // Any practice counts as "there": speaking days, and course sessions (lessons, parts, tests).
  const days = Object.keys((state && state.days) || {}).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && state.days[k] > 0);
  for (const c of Object.values((state && state.courses) || {})) {
    for (const s of (c && Array.isArray(c.sessions) ? c.sessions : [])) if (s && typeof s.ts === 'number') days.push(dayKey(new Date(s.ts)));
  }
  const before = days.filter((k) => k < today).sort();
  return before.length > 0 && dayGap(before[before.length - 1], today) >= COMEBACK_DAYS;
}

// A test record whose best is the full score: best is a percent rounded down (scoreTest), so
// 100 means every point.
const flawless = (state) => Object.values((state && state.courses) || {})
  .some((c) => Object.values((c && c.tests) || {}).some((r) => r && r.best >= 100));

const summit = (state, modules) => modules.some((m) => levelTests(state, m).some((s) => s.level === 4 && s.passed));

function fullMoon(state, modules) {
  return ['eng', 'pm'].some((subject) => {
    const banked = modules.filter((m) => m.subject === subject && isBanked(m));
    const medals = (((state && state.courses) || {})[subject] || {}).medals || {};
    return banked.length > 0 && banked.every((m) => medals[m.id] && medals[m.id].tier === 'gold');
  });
}

// The rule badges newly earned now. The time badges are judged only at the moment of
// finishing (a sync merge or a start must never unlock them).
export function newBadges(state, now, { finished = false, modules = MODULES } = {}) {
  const hour = new Date(now).getHours();
  const rules = [
    ['earlyWolf', () => finished && hour >= 4 && hour < 7],
    ['nightHowl', () => finished && (hour >= 23 || hour < 4)],
    ['comeback', () => finished && cameBack(state, now)],
    ['packRunner', () => ((state && state.streak && state.streak.count) || 0) >= PACK_DAYS],
    ['filmBuff', () => filmCount(state, modules) >= FILM_BUFF_COUNT],
    ['flawless', () => flawless(state)],
    ['summit', () => summit(state, modules)],
    ['fullMoon', () => fullMoon(state, modules)],
  ];
  return rules.filter(([id, test]) => badgeTs(state, id) === null && test()).map(([id]) => id);
}

// A badge's name in the learner's language: Ken's own, a milestone's old name, else badge_<id>.
export const badgeName = (t, id) => (id === 'ken' ? t('kenMedalName') : (BADGES.find((b) => b.id === id) || {}).source === 'milestone' ? t(`ms_${id}`) : t(`badge_${id}`));
