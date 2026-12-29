// Frozen copy of src/core/spoken.js at 4e3c1815c, release v812: live when World knowledge opened, with the subject off its screen, so tests can
// play that client against state of the release that opened it. Only the import paths differ. Never edit.
// The spoken check for gold (docs/superpowers/plans/2026-12-23-speak-gold-check.md): courses.speak.spoken keeps, per
// module, the highest rating he gave his own recording and when. Numbers only: no audio, no transcript, none of his
// words. Stored data is untrusted: everything goes through cleanSpoken. Pure.
import { MODULES } from '../../../src/content/courses/index.js';
import { isObject } from './joins.js';

export const SPOKEN_GOLD = 4; // the rating that counts for gold
export const SPOKEN_CAP = 20;
const ID = /^speak\.[a-z0-9-]{1,40}$/;
const valid = (x) => isObject(x) && Number.isInteger(x.rating) && x.rating >= 1 && x.rating <= 5 && Number.isFinite(x.ts);

// An id this version does not know is kept, so an older app never wipes a newer module. One fixed order, so that the
// cap and a merge give the same answer in any order: the modules that have the check first, so that a damaged row
// full of strange ids never pushes out a real rating.
const KNOWN = new Set(MODULES.filter((m) => m.spokenCheck).map((m) => m.id));
export const cleanSpoken = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {})
  .filter(([id, x]) => ID.test(id) && valid(x))
  .sort(([a], [b]) => KNOWN.has(b) - KNOWN.has(a) || (a < b ? -1 : 1))
  .slice(0, SPOKEN_CAP)
  .map(([id, x]) => [id, { ts: x.ts, rating: x.rating }]));

// Per module the higher rating; at the same rating the earlier moment.
export function mergeSpoken(a, b) {
  const out = cleanSpoken(a);
  for (const [id, y] of Object.entries(cleanSpoken(b))) {
    const x = out[id];
    if (!x || y.rating > x.rating || (y.rating === x.rating && y.ts < x.ts)) out[id] = y;
  }
  return cleanSpoken(out);
}

const spokenOf = (state) => (((state && state.courses) || {}).speak || {}).spoken;
export const spokenRating = (state, moduleId) => cleanSpoken(spokenOf(state))[moduleId]?.rating || 0;

// His rating of a recording just made. A lower one than he gave before changes nothing.
export function setSpoken(state, moduleId, rating, now) {
  const course = ((state && state.courses) || {}).speak || {};
  const spoken = mergeSpoken(course.spoken, { [moduleId]: { ts: now, rating } });
  return { ...state, courses: { ...(state.courses || {}), speak: { ...course, lessons: course.lessons || {}, sessions: course.sessions || [], spoken } } };
}
