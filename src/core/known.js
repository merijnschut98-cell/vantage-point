// "Dit ken ik al" (23 Dec): a lesson he finished by passing the level check instead of doing it. Pure, imports
// nothing, so storage, sync, the course engine and the test rules can all use it.
//
// Such a lesson is NOT `passed`: `passed` stays what he did himself, so XP, perfect, medals, titles and his own
// records never move. The record says how it was finished:
//   known:   ts of the check that finished it
//   unknown: ts of the undo
// The mark holds while known > unknown. Both only ever go up (a merge takes the maximum of each), so phone and
// laptop, and an older app version that carries the fields along unread, agree in any order. An older version
// simply shows such a lesson as not done yet: nothing is lost and nothing is claimed.

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
// A time in ms before the year 2100. A larger number (a damaged or made-up record) is no stamp: marks only go up,
// so it could never be passed by a real one, and past 2^53 even known + 1 is the same number.
const STAMP_END = 4102444800000;
export const isStamp = (v) => typeof v === 'number' && v > 0 && v < STAMP_END;

export const isKnown = (rec) => isObj(rec) && isStamp(rec.known) && rec.known > (isStamp(rec.unknown) ? rec.unknown : 0);
// Finished for what opens next: done by himself, or marked known.
export const isDone = (rec) => !!(rec && rec.passed) || isKnown(rec);
// The label "known": marked and not (yet) done by himself.
export const showsKnown = (rec) => isKnown(rec) && !rec.passed;

// A lesson record with malformed marks removed. The same object back when there is nothing to change.
export function cleanKnown(rec) {
  if (!isObj(rec)) return rec;
  const bad = ['known', 'unknown'].filter((k) => k in rec && !isStamp(rec[k]));
  if (!bad.length) return rec;
  const out = { ...rec };
  for (const k of bad) delete out[k];
  return out;
}

// ---- The attempts of a level check ----
// courses.<subject>.levelChecks['<moduleId>/<1|2>'] = { day, n, items }: the day of the last attempt (one a day),
// how many there were, and its question ids (not asked again next time where possible).
export const CHECK_SIZE = 8;
const KEY = /^[a-z][a-z0-9.-]{0,60}\/[12]$/;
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
