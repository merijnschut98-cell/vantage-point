// Frozen copy of src/core/joins.js at 4e3c1815c, release v812: live when World knowledge opened, with the subject off its screen, so tests can
// play that client against state of the release that opened it. Only the import paths differ. Never edit.
// The join rules for synced state, in a leaf module: it imports only ./micro.js, so storage.js, sync.js
// and the perf fold can all use it without an import cycle. Pure.
import { cleanParts, mergeAgain } from '../../../src/core/micro.js';
import { isStamp, MARKS } from './known.js';

export const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
export const isDay = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isObj = isObject;
export const obj = (v) => (isObj(v) ? v : {});

// The 4-week programme as stored and synced, for load() and for a row from another device: its readers split
// `start` as a date and look the baseline prompt up by id.
export const validProgramme = (p) => isObj(p) && isDay(p.start) && isObj(p.baseline) && typeof p.baseline.promptId === 'string';

// An object with its own `toString` or `valueOf` (plain JSON can) throws as soon as it is compared, sorted or
// made a number, which would stop every start and every sync. It becomes null. The state and its direct fields are
// only read by name (a map such as days may hold any key), so this starts one level below them. A real state never
// has such a key and comes through as it was.
export function defuse(v, depth = 0) {
  if (v === null || typeof v !== 'object') return v;
  if (depth > 40) return null; // no real state is this deep
  if (depth > 1 && (Object.hasOwn(v, 'toString') || Object.hasOwn(v, 'valueOf'))) return null;
  if (Array.isArray(v)) return v.map((x) => defuse(x, depth + 1));
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, defuse(x, depth + 1)]));
}

export const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
export function perKey(a, b, pick) {
  const out = Object.fromEntries(Object.entries(obj(a)).filter(([k]) => !UNSAFE_KEYS.has(k)));
  for (const [k, v] of Object.entries(obj(b))) {
    if (UNSAFE_KEYS.has(k)) continue;
    out[k] = Object.hasOwn(out, k) ? pick(out[k], v) : v;
  }
  return out;
}

export const minDefined = (x, y) => (x == null ? y : y == null ? x : Math.min(x, y));
export const maxDefined = (x, y) => (x == null ? y : y == null ? x : Math.max(x, y));


// A lesson plan ("use it this week") as stored and synced; anything else is dropped.
export function validPlan(p) {
  if (!isObject(p) || typeof p.id !== 'string' || !p.id || typeof p.lessonId !== 'string' || typeof p.text !== 'string' || !p.text) return false;
  if (!isDay(p.day) || !isDay(p.due) || ![0, 1, 2].includes(p.asked)) return false;
  const o = p.outcome;
  return o === null || (isObject(o) && ['yes', 'partly', 'no'].includes(o.used) && typeof o.note === 'string' && typeof o.ts === 'number');
}
export const cleanPlans = (v) => (Array.isArray(v) ? v.filter(validPlan) : []);

export function mergeLesson(x, y) {
  const a = obj(x);
  const b = obj(y);
  const out = { ...b, ...a };
  for (const k of ['read', 'passed', 'perfect']) { const v = minDefined(a[k], b[k]); if (v != null) out[k] = v; }
  // "Dit ken ik al": the mark, its undo and the mark of its XP only ever go up (known.js).
  const stamp = (v) => (isStamp(v) ? v : null);
  for (const k of MARKS) {
    const v = maxDefined(stamp(a[k]), stamp(b[k]));
    if (v != null) out[k] = v; else delete out[k];
  }
  const say = maxDefined(a.sayIt, b.sayIt);
  if (say != null) out.sayIt = say;
  const opened = maxDefined(a.opened, b.opened);
  if (opened != null) out.opened = opened;
  const sa = isObj(a.situation) ? a.situation : null;
  const sb = isObj(b.situation) ? b.situation : null;
  if (sa || sb) out.situation = !sa ? sb : !sb ? sa : (sb.ts > sa.ts ? sb : sa);
  const pa = isObj(a.pushback) ? a.pushback : null;
  const pb = isObj(b.pushback) ? b.pushback : null;
  if (pa || pb) out.pushback = !pa ? pb : !pb ? pa : (pb.ts > pa.ts ? pb : pa);
  // Micro lessons (design 2.5): a union by part id. A part done on either device stays done,
  // with its earliest ts, and ok when it was perfect anywhere. A malformed entry is dropped.
  const ma = isObj(a.parts) ? cleanParts(a.parts) : null;
  const mb = isObj(b.parts) ? cleanParts(b.parts) : null;
  if (ma || mb) out.parts = perKey(ma, mb, (p, q) => ({ ts: Math.min(p.ts, q.ts), ok: !!(p.ok || q.ok) }));
  else delete out.parts;
  // Flashcards: the repeat series merges as a union; a malformed side is dropped.
  const ag = mergeAgain(a.again, b.again);
  if (ag) out.again = ag; else delete out.again;
  return out;
}

// Plans: union by id. An answered plan beats an open one; of two answers the
// later one wins; asked takes the maximum (with the due date that goes with it).
export const PLANS_CAP = 50;
function mergePlan(x, y) {
  // A real answer beats an automatic expiry, whichever came later.
  const real = (p) => !!p.outcome && !p.outcome.expired;
  if (real(x) !== real(y)) return { ...(real(x) ? x : y), asked: Math.max(x.asked, y.asked) };
  const ax = x.outcome ? x.outcome.ts : -1;
  const ay = y.outcome ? y.outcome.ts : -1;
  let win;
  if (ax !== ay) win = ax > ay ? x : y;
  else if (x.asked !== y.asked) win = x.asked > y.asked ? x : y;
  else win = x.due >= y.due ? x : y;
  return { ...win, asked: Math.max(x.asked, y.asked) };
}
export function mergePlans(a, b) {
  const byId = new Map();
  for (const p of [...cleanPlans(a), ...cleanPlans(b)]) byId.set(p.id, byId.has(p.id) ? mergePlan(byId.get(p.id), p) : p);
  const sorted = [...byId.values()].sort((x, y) => (x.day !== y.day ? (x.day < y.day ? 1 : -1) : x.id < y.id ? 1 : x.id > y.id ? -1 : 0));
  // One open plan per lesson, as on a single device: the newest stays.
  const openFor = new Set();
  return sorted.filter((p) => {
    if (p.outcome) return true;
    if (openFor.has(p.lessonId)) return false;
    openFor.add(p.lessonId);
    return true;
  }).slice(0, PLANS_CAP);
}

export const higher = (rank) => (x, y) => {
  if (rank(x) !== rank(y)) return rank(x) > rank(y) ? x : y;
  return (y.ts < x.ts ? y : x);
};

// Perf move (release 0): the title of a subject, the higher rank wins, on a tie the earlier ts.
export const higherTitle = (x, y) => (!x ? y : !y ? x : higher((t) => t.rank)(x, y));

const reviewStr = (v) => String(v ?? '');
const sureRank = (v) => (v === true ? 2 : v === false ? 1 : 0);
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
// One review entry out of two. A true maximum, so commutative and associative: due (missing counts as ''),
// then box, then lastSure (true wins), then lesson, subject, drill, lang as strings. A full tie returns x.
export function pickReview(x, y) {
  if (!isObj(x)) return y;
  if (!isObj(y)) return x;
  const box = (e) => (typeof e.box === 'number' ? e.box : 0);
  const order = [
    cmp(reviewStr(x.due), reviewStr(y.due)),
    cmp(box(x), box(y)),
    cmp(sureRank(x.lastSure), sureRank(y.lastSure)),
    ...['lesson', 'subject', 'drill', 'lang'].map((k) => cmp(reviewStr(x[k]), reviewStr(y[k]))),
  ];
  const first = order.find((c) => c !== 0) ?? 0;
  return first < 0 ? y : x;
}

// The signature of a review entry for the fold ledger: '<due or empty>|<box>', or null for a malformed entry.
export function sigOf(entry) {
  if (!isObj(entry) || !Number.isInteger(entry.box) || entry.box < 1 || entry.box > 6) return null;
  const due = entry.due;
  if (due !== undefined && due !== '' && !isDay(due)) return null;
  return `${due ?? ''}|${entry.box}`;
}
const SIG = /^(\d{4}-\d{2}-\d{2})?\|([1-6])$/;
const sigParts = (s) => { const m = typeof s === 'string' ? SIG.exec(s) : null; return m ? [m[1] ?? '', Number(m[2])] : null; };
// The larger signature: by due, then by box. A missing or malformed side loses.
export function sigMax(a, b) {
  const pa = sigParts(a);
  const pb = sigParts(b);
  if (!pa) return pb ? b : undefined;
  if (!pb) return a;
  return (cmp(pa[0], pb[0]) || cmp(pa[1], pb[1])) >= 0 ? a : b;
}
// Ledger merge: per key the larger signature, over the keys of both. Own keys only, built with Object.fromEntries
// so a stored key such as __proto__ becomes a plain own entry and never touches a prototype.
export function mergeFolded(a, b) {
  const out = new Map();
  for (const side of [obj(a), obj(b)]) {
    for (const [k, v] of Object.entries(side)) {
      const w = out.has(k) ? sigMax(out.get(k), v) : sigParts(v) ? v : undefined;
      if (w === undefined) out.delete(k); else out.set(k, w);
    }
  }
  return Object.fromEntries(out);
}
