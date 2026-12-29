// Frozen copy of src/core/idalias.js at df7b7ec88, release v792: the first one that knows the World knowledge subject, with it off the
// screen, so tests can play that client against state of the release that opened it. Only the import paths differ. Never edit.
// The perf id move: the fold (design 4.1). It copies a learner's state under old lesson ids onto the new ids
// of the alias table, once per old version, and records each copied version in the ledger courses.perf.folded.
// Pure: never mutates its argument. Copy, never move: nothing under an old id is changed or removed.
// Stored state is untrusted: every value may have any type, and a stored key is only ever read, never used
// to assign on an object; keys the fold writes come from the table and from one anchored regex.
// Imports joins.js, aliases.js and the content index only, never storage.js or sync.js.
import { isObject, obj, mergeLesson, mergePlans, pickReview, higherTitle, sigOf } from '../../../src/core/joins.js';
import { ALIAS_WAVES, lessonAlias, slotTargets } from '../../../src/content/courses/aliases.js';
import { subjectOf, moduleOf, MODULES, TITLE_IN_COURSE } from '../../../src/content/courses/index.js';

const get = (o, k) => (isObject(o) && Object.hasOwn(o, k) ? o[k] : undefined);
const strings = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
const freshCourse = () => ({ lessons: {}, sessions: [], plans: [], prepped: [], medals: {}, checks: {}, tests: {}, seenIntros: [], seenLevels: [] });
// '<lang>|<lesson>#r<i>': lang nl or en, i one or two digits without a leading zero.
const REVIEW_KEY = /^(nl|en)\|(.+)#r(0|[1-9]\d?)$/;
const validTitle = (t) => (isObject(t) && Number.isInteger(t.rank) && t.rank >= 1 && t.rank <= 4 && typeof t.ts === 'number' && Number.isFinite(t.ts) ? t : undefined);
const sameTitle = (a, b) => !!a && !!b && a.rank === b.rank && a.ts === b.ts;
const PREPPED_CAP = 50;
// Equal as stored data (JSON values, keys in any order). A write is made only when the value changes,
// so a fold that changes nothing returns the object it received.
function same(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null || Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  return ka.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]));
}

export function foldAliases(state, waves = ALIAS_WAVES) {
  if (!isObject(state)) return state;
  const table = Array.isArray(waves) ? waves : [];
  const alias = lessonAlias(table);
  const sources = Object.keys(alias);
  const courses = obj(state.courses);

  // Courses written by this fold, by subject: a shallow copy of the stored course, made on the first write.
  const written = new Map();
  const stored = (sub) => (isObject(get(courses, sub)) ? courses[sub] : undefined);
  const read = (sub) => written.get(sub) || stored(sub);
  const write = (sub) => {
    if (!written.has(sub)) written.set(sub, stored(sub) ? { ...stored(sub) } : freshCourse());
    return written.get(sub);
  };

  // 1. Lesson records: the join of the new record with the old one.
  for (const [o, n] of Object.entries(alias)) {
    const old = get(obj(get(stored(subjectOf(o)), 'lessons')), o);
    if (!isObject(old)) continue;
    const sub = subjectOf(n);
    const current = get(get(read(sub), 'lessons'), n);
    const merged = mergeLesson(current, old);
    if (same(merged, current)) continue;
    const c = write(sub);
    c.lessons = { ...obj(c.lessons), [n]: merged };
  }

  // 2. Review boxes, through the ledger: each old version is copied once per pair of slots.
  const reviews = obj(state.courseReviews);
  let out = null;
  const ledgers = new Map();
  const ledger = (sub) => {
    if (!ledgers.has(sub)) ledgers.set(sub, { ...obj(get(read(sub), 'folded')) });
    return ledgers.get(sub);
  };
  for (const [K, old] of Object.entries(reviews)) {
    const m = REVIEW_KEY.exec(K);
    if (!m || !Object.hasOwn(alias, m[2])) continue;
    const sig = sigOf(old);
    if (sig === null) continue;
    const n = alias[m[2]];
    const sub = subjectOf(n);
    for (const t of slotTargets(table, `${m[2]}#r${m[3]}`)) {
      const T = `${m[1]}|${t.id}`;
      const P = `${K}>${T}`;
      if (get(ledger(sub), P) === sig) continue;
      const now = out || reviews;
      const before = get(now, T);
      let next;
      if (t.carry) next = pickReview(before, { ...old, lesson: n, subject: sub });
      else if (!isObject(before)) next = { box: 1, due: t.seed, lesson: n, subject: sub, lastSure: false };
      if (next !== undefined && next !== before) {
        if (!out) out = { ...reviews };
        out[T] = next;
      }
      ledger(sub)[P] = sig;
    }
  }
  for (const [sub, f] of ledgers) {
    const had = get(read(sub), 'folded');
    if (!isObject(had) && !Object.keys(f).length) continue;
    if (same(f, had)) continue;
    write(sub).folded = f;
  }

  // 3. Plans: each old plan, renamed, merged by plan id. Skipped when no plan belongs to a source.
  const renamed = new Map();
  for (const so of new Set(sources.map(subjectOf))) {
    const plans = get(stored(so), 'plans');
    if (!Array.isArray(plans)) continue;
    for (const p of plans) {
      if (!isObject(p) || typeof p.lessonId !== 'string' || !Object.hasOwn(alias, p.lessonId)) continue;
      const n = alias[p.lessonId];
      const sub = subjectOf(n);
      if (!renamed.has(sub)) renamed.set(sub, []);
      renamed.get(sub).push({ ...p, lessonId: n });
    }
  }
  for (const [sub, list] of renamed) {
    const current = get(read(sub), 'plans');
    const merged = mergePlans(current, list);
    if (!same(merged, current)) write(sub).plans = merged;
  }

  // 5. Prepped events: an event already refreshed under the old subject counts as refreshed under the new one.
  if (sources.length) {
    const events = Array.isArray(state.events) ? state.events : [];
    // old subject -> new subject -> the old modules whose lessons moved there
    const routes = new Map();
    for (const [o, n] of Object.entries(alias)) {
      const so = subjectOf(o);
      const sn = subjectOf(n);
      if (!routes.has(so)) routes.set(so, new Map());
      if (!routes.get(so).has(sn)) routes.get(so).set(sn, new Set());
      routes.get(so).get(sn).add(moduleOf(o));
    }
    for (const [so, targets] of routes) {
      const ids = new Set(strings(get(stored(so), 'prepped')));
      if (!ids.size) continue;
      for (const [sn, mods] of targets) {
        const about = events.filter((e) => isObject(e) && typeof e.id === 'string' && ids.has(e.id) && Array.isArray(e.topics) && e.topics.some((x) => mods.has(x))).map((e) => e.id);
        const have = strings(get(read(sn), 'prepped'));
        const missing = about.filter((id) => !have.includes(id));
        if (!missing.length) continue;
        const merged = [...new Set([...have, ...missing])].sort().reverse().slice(0, PREPPED_CAP);
        if (!same(merged, get(read(sn), 'prepped'))) write(sn).prepped = merged;
      }
    }
  }

  // 6. Title copy, with any table: the higher of the two places goes to both, for every subject an older app
  // cleans out of state.titles.
  let titles = null;
  for (const sub of TITLE_IN_COURSE) {
    const inTitles = validTitle(get(state.titles, sub));
    const inCourse = validTitle(get(read(sub), 'title'));
    const t = higherTitle(inTitles, inCourse);
    if (!t) continue;
    const clean = { rank: t.rank, ts: t.ts };
    if (!sameTitle(inTitles, t)) titles = { ...(titles || obj(state.titles)), [sub]: clean };
    if (!sameTitle(inCourse, t)) write(sub).title = clean;
  }

  if (!written.size && !out && !titles) return state;
  const next = { ...state };
  if (written.size) next.courses = { ...courses, ...Object.fromEntries(written) };
  if (out) next.courseReviews = out;
  if (titles) next.titles = titles;
  return next;
}

// Device only, for load(): a plan draft on a source lesson moves to the new id.
export function foldPlanDraft(state, waves = ALIAS_WAVES) {
  if (!isObject(state)) return state;
  const draft = get(state.ui, 'planDraft');
  if (!isObject(draft) || typeof draft.lessonId !== 'string') return state;
  const alias = lessonAlias(Array.isArray(waves) ? waves : []);
  if (!Object.hasOwn(alias, draft.lessonId)) return state;
  const n = alias[draft.lessonId];
  return { ...state, ui: { ...state.ui, planDraft: { ...draft, subject: subjectOf(n), lessonId: n } } };
}

// Readers (design 5.4): what this version can open. The lessons of every module of the subject that is not
// `coming`, with their question counts. A lesson with no count has none (nothing of it can be asked).
export function liveLessons(subject, modules = MODULES) {
  const out = new Map();
  for (const m of Array.isArray(modules) ? modules : []) {
    if (!m || m.subject !== subject || m.coming === true || !Array.isArray(m.lessons)) continue;
    for (const id of m.lessons) {
      const n = m.questions && Object.hasOwn(m.questions, id) ? m.questions[id] : 0;
      out.set(id, Number.isInteger(n) && n > 0 ? n : 0);
    }
  }
  return out;
}

// The lesson (and, with questionId, the slot) is one this version can open. An unknown lesson is not live.
export function isLive({ lessonId, questionId = null }, subject, modules = MODULES, lessons = liveLessons(subject, modules)) {
  if (typeof lessonId !== 'string' || !lessons.has(lessonId)) return false;
  if (questionId === null || questionId === undefined) return true;
  const m = /^(.+)#r(0|[1-9]\d?)$/.exec(String(questionId));
  return !!m && m[1] === lessonId && Number(m[2]) < lessons.get(lessonId);
}

// Event topics through a view (design 5.4). A stored topic that names a module whose lessons moved is read as
// the new modules (table order) that this version can open, then as the old module while it still exists.
// Other ids pass through. Never written back: events[].topics stays as the learner stored it.
export function topicsView(event, waves = ALIAS_WAVES, modules = MODULES) {
  const stored = strings(get(event, 'topics'));
  const table = (Array.isArray(waves) ? waves : []).filter((b) => isObject(b) && isObject(b.lessons) && typeof b.module === 'string');
  if (!table.length) return stored;
  const mods = Array.isArray(modules) ? modules : [];
  const open = (id) => mods.some((m) => m && m.id === id && m.coming !== true);
  const known = (id) => mods.some((m) => m && m.id === id);
  const out = [];
  const add = (id) => { if (!out.includes(id)) out.push(id); };
  for (const id of stored) {
    const moved = table.filter((b) => Object.keys(b.lessons).some((o) => moduleOf(o) === id));
    if (!moved.length) { add(id); continue; }
    for (const b of moved) if (open(b.module)) add(b.module);
    if (known(id)) add(id);
  }
  return out;
}
