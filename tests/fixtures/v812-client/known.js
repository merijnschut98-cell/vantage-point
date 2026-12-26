// Frozen copy of src/core/known.js at 4e3c1815c, release v812: live when World knowledge opened, with the subject off its screen, so tests can
// play that client against state of the release that opened it. Only the import paths differ. Never edit.
// "Dit ken ik al" (23 Dec): a lesson he finished by passing the level check instead of doing it. Pure, imports
// nothing, so storage, sync, the course engine and the test rules can all use it.
//
// Finished is finished (Merijn, 24 Dec): everywhere the app asks "is this lesson finished?" the answer is isDone:
// totals, the map, what opens, what is next, level and module complete, bronze and the titles. `passed` keeps one
// meaning, what he did himself, and is read only for his own records: the XP of doing a lesson, `perfect` (silver),
// the micro lessons he did, a lesson that grew since, the look back and the opener of a level.
// The record says how it was finished:
//   known:   ts of the check that finished it
//   unknown: ts of the undo
//   knownXp: ts of the check that gave its XP. The lessons it finished carry it, it is never removed, and the
//            30 XP come only while no lesson of the level has it. It sits here and not with the attempts because an
//            older version drops what it does not know there and carries a lesson record along whole.
// The mark holds while known > unknown. Both only ever go up (a merge takes the maximum of each), so phone and
// laptop, and an older app version that carries the fields along unread, agree in any order.

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
// A time in ms before the year 2100. A larger number (a damaged or made-up record) is no stamp: marks only go up,
// so it could never be passed by a real one, and past 2^53 even known + 1 is the same number.
const STAMP_END = 4102444800000;
export const isStamp = (v) => typeof v === 'number' && v > 0 && v < STAMP_END;

export const isKnown = (rec) => isObj(rec) && isStamp(rec.known) && rec.known > (isStamp(rec.unknown) ? rec.unknown : 0);
// Finished for what opens next: done by himself, or marked known.
export const isDone = (rec) => !!(rec && rec.passed) || isKnown(rec);
// Finished by the check and not (yet) by doing it: what an undo takes back.
export const byCheck = (rec) => isKnown(rec) && !rec.passed;

// The marks of a lesson record: numbers that only go up.
export const MARKS = ['known', 'unknown', 'knownXp'];

// A lesson record with malformed marks removed. The same object back when there is nothing to change.
export function cleanKnown(rec) {
  if (!isObj(rec)) return rec;
  const bad = MARKS.filter((k) => k in rec && !isStamp(rec[k]));
  if (!bad.length) return rec;
  const out = { ...rec };
  for (const k of bad) delete out[k];
  return out;
}

// ---- The attempts of a level check ----
// The attempt is written with the first answer, so leaving and starting over is no way around it.
// courses.<subject>.levelChecks['<moduleId>/<1-4>'] = { day, n, items }: the day of the last attempt (one a day),
// how many there were, and its question ids (not asked again next time where possible).
export const CHECK_SIZE = 8;
const KEY = /^[a-z][a-z0-9.-]{0,60}\/[1-4]$/;
const ITEM = /^[a-z][a-z0-9._-]{0,80}#r\d{1,3}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const validCheck = (c) => isObj(c) && typeof c.day === 'string' && DAY.test(c.day) && Number.isInteger(c.n) && c.n >= 1 && c.n <= 100000;
const cleanOne = (c) => ({ day: c.day, n: c.n, items: (Array.isArray(c.items) ? c.items : []).filter((x) => typeof x === 'string' && ITEM.test(x)).slice(0, CHECK_SIZE) });
export const cleanLevelChecks = (v) => Object.fromEntries(Object.entries(isObj(v) ? v : {}).filter(([k, c]) => KEY.test(k) && validCheck(c)).map(([k, c]) => [k, cleanOne(c)]));

// The same result in either order: the later day, then the higher count, then the items; n is the maximum.
export function mergeLevelChecks(a, b) {
  const x = cleanLevelChecks(a);
  const y = cleanLevelChecks(b);
  const order = (p, q) => (p.day !== q.day ? (p.day > q.day ? 1 : -1) : p.n - q.n || (p.items.join() > q.items.join() ? 1 : p.items.join() < q.items.join() ? -1 : 0));
  const out = { ...x };
  for (const [k, q] of Object.entries(y)) {
    const p = out[k];
    out[k] = !p ? q : { ...(order(p, q) >= 0 ? p : q), n: Math.max(p.n, q.n) };
  }
  return out;
}

// ---- A check left halfway ----
// ui.knownRuns['<moduleId>/<1-4>'] = { day, n, items, given }: the day it began, its attempt number (the order of
// the options hangs on it), its question ids and, per question answered, right or not. Device only (ui is never
// synced). It goes on at the first question not answered, on the same day; after that day it is void: it stays the
// attempt of its day, not passed, without XP, and nothing of it is scored.
export const RUNS_CAP = 12;
const cleanRun = (r) => {
  if (!isObj(r) || typeof r.day !== 'string' || !DAY.test(r.day) || !Number.isInteger(r.n) || r.n < 0 || r.n > 100000 || !Array.isArray(r.items)) return null;
  const items = [...new Set(r.items.filter((x) => typeof x === 'string' && ITEM.test(x)))];
  if (!items.length || items.length !== r.items.length || items.length > CHECK_SIZE) return null;
  const given = Object.fromEntries(items.filter((id) => isObj(r.given) && Object.hasOwn(r.given, id) && typeof r.given[id] === 'boolean').map((id) => [id, r.given[id]]));
  // Something is answered, and something is not: a run is written with its first answer and removed with its last.
  const n = Object.keys(given).length;
  return n > 0 && n < items.length ? { day: r.day, n: r.n, items, given } : null;
};
// day: only the runs of that day.
export const cleanRuns = (v, day = null) => Object.fromEntries(Object.entries(isObj(v) ? v : {})
  .filter(([k]) => KEY.test(k)).map(([k, r]) => [k, cleanRun(r)]).filter(([, r]) => r && (!day || r.day === day)).slice(-RUNS_CAP));
