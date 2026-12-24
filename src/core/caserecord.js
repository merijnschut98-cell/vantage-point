// The saved record of the hard cases (state.courses.<subject>.cases.<caseId>), and when a case opens. Small and
// apart from cases.js, because storage, sync and the home screens use it: no case file is loaded here.
//
//   { plays, first, firstDay, done, progress }
// plays: finished plays. first and firstDay: the share (percent) and the day of the first one. done: the run of the
// latest finished play, for the review. progress: the half-finished run of the next play. A run is { s, v, n, p }
// (cases.js). Every part but plays is left out when there is none.
// A stored record is untrusted: cleanRecord() keeps well-formed parts only, and stored strings are only ever
// compared with option ids.
import { CASES } from '../content/cases/index.js';
import { unfinished } from '../content/courses/index.js';
import { isDone } from './known.js';

const MAX_SEED = 2 ** 32 - 1;
const MAX_COUNT = 9999;
const MAX_PLAYS = MAX_COUNT - 1; // the count stops here: one more would be no valid count, and read as never played
const PICKS_SHAPE = /^(?:[a-z]{1,5}(?:\.[a-z]{1,5}){0,5})?$/;
// A case of a newer app (the nine after the pilots) has an id of this shape. Its record is carried along, cleaned
// like the others, so that an older app never drops it in a sync. This app reads and shows only the ids in CASES.
const LATER_ID = /^(?:eng|pm|perf|speak|world)\.case\.[a-z][a-z0-9-]{0,30}$/;
const LATER_MAX = 40;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const isPlain = (v) => !!v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype;
const count = (x) => Number.isInteger(x) && x >= 1 && x <= MAX_COUNT;

export function cleanRun(raw) {
  if (!isPlain(raw)) return null;
  if (!['s', 'v', 'n', 'p'].every((k) => Object.hasOwn(raw, k))) return null;
  const { s, v, n, p } = raw;
  if (!Number.isInteger(s) || s < 0 || s > MAX_SEED || !count(v) || !count(n)) return null;
  if (typeof p !== 'string' || p.length > 40 || !PICKS_SHAPE.test(p)) return null;
  return { s, v, n, p };
}

// The half-finished run to keep when two devices meet. `plays` is the merged number of finished plays. Only the
// run of the next play counts: any other belongs to a play that is finished already, or to a damaged record. Of two,
// the one of the newer case version, then the one further on, then a fixed choice, so either order gives the same.
export function mergeRuns(a, b, plays) {
  const rank = (r) => [r.v, r.p ? r.p.split('.').length : 0, r.s, r.p];
  return [cleanRun(a), cleanRun(b)].filter((r) => r && r.n === plays + 1).sort((x, y) => {
    const [p, q] = [rank(x), rank(y)];
    const i = p.findIndex((v, k) => v !== q[k]);
    return i < 0 ? 0 : p[i] > q[i] ? -1 : 1;
  })[0] || null;
}

const hasFirst = (r) => Number.isInteger(r.first) && r.first >= 0 && r.first <= 100 && typeof r.firstDay === 'string' && DAY.test(r.firstDay);

// The record with its parts in one order, without the empty ones; null when nothing is left.
function pack({ plays, first, firstDay, done, progress }) {
  if (!plays && !progress) return null;
  return { plays, ...(first !== undefined ? { first, firstDay } : {}), ...(done ? { done } : {}), ...(progress ? { progress } : {}) };
}

export function cleanRecord(raw) {
  if (!isPlain(raw)) return null;
  const plays = Object.hasOwn(raw, 'plays') && count(raw.plays) ? Math.min(raw.plays, MAX_PLAYS) : 0;
  const done = cleanRun(raw.done);
  const progress = cleanRun(raw.progress);
  return pack({
    plays,
    ...(plays && hasFirst(raw) ? { first: raw.first, firstDay: raw.firstDay } : {}),
    done: done && done.n <= plays ? done : null,
    progress: progress && progress.n === plays + 1 ? progress : null,
  });
}

// The cap is only for ids this app does not know: a case in CASES is never pushed out. Among the unknown ones only a
// well-formed record takes a place, finished plays go first and then the id decides, so that a damaged row full of
// strange ids does not cost a real play and any order of merging gives the same.
const known = (id) => CASES.some((c) => c.id === id);
const finished = (rec) => (rec.done && rec.first !== undefined ? 1 : 0);
export function cleanCases(v) {
  const all = Object.entries(isPlain(v) ? v : {}).filter(([id]) => known(id) || LATER_ID.test(id))
    .map(([id, raw]) => [id, cleanRecord(raw)]).filter(([, rec]) => rec);
  const later = all.filter(([id]) => !known(id))
    .sort(([a, x], [b, y]) => finished(y) - finished(x) || (a < b ? -1 : 1)).slice(0, LATER_MAX);
  return Object.fromEntries([...all.filter(([id]) => known(id)), ...later]);
}

// Both are clean records. Nothing done on either device is lost, and either order gives the same record.
function mergeRecord(a, b) {
  const plays = Math.max(a.plays, b.plays);
  const firsts = [a, b].filter((r) => r.first !== undefined)
    .sort((x, y) => (x.firstDay !== y.firstDay ? (x.firstDay < y.firstDay ? -1 : 1) : x.first - y.first));
  const n = Math.max(a.done ? a.done.n : 0, b.done ? b.done.n : 0);
  return pack({
    plays,
    ...(firsts.length ? { first: firsts[0].first, firstDay: firsts[0].firstDay } : {}),
    done: n ? mergeRuns(a.done, b.done, n - 1) : null,
    progress: mergeRuns(a.progress, b.progress, plays),
  });
}

export function mergeCases(a, b) {
  const x = cleanCases(a);
  const out = { ...x };
  for (const [id, rec] of Object.entries(cleanCases(b))) out[id] = Object.hasOwn(x, id) ? mergeRecord(x[id], rec) : rec;
  return cleanCases(out);
}

// The record of one case, always with `plays`.
export function recordOf(state, meta) {
  const all = state?.courses?.[meta.subject]?.cases;
  return (isPlain(all) && Object.hasOwn(all, meta.id) && cleanRecord(all[meta.id])) || { plays: 0 };
}

// Open once the anchor module is finished: all four levels of every topic (D4), where a lesson marked "I know this
// already" counts. `meta` is the entry in CASES, `module` the MODULES entry of meta.anchor.
export function caseOpen(state, meta, module) {
  if (!module || module.id !== meta.anchor || !module.lessons.length || unfinished(module)) return false;
  const lessons = state?.courses?.[meta.subject]?.lessons || {};
  return module.lessons.every((id) => isDone(lessons[id]));
}
