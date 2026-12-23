// Merging progress from another device. Never an overwrite: anything done on
// either device survives. Device settings (API key, theme, language) and ui
// state never leave the device. Pure.
import { cleanVoiceLog } from './voicelog.js';
import { cleanSpoken, mergeSpoken } from './spoken.js';
import { mergeUnclear, cleanUnclear } from './unclear.js';
import { BADGES, FILMS_SEEN_CAP } from './badges.js';
import { cleanLessons, strings, cleanXpDays, cleanGoal, cleanMedals, cleanSpeakMedals, cleanTitles, cleanKenMedal, cleanChecks, cleanTests, cleanFolded, cleanCourseTitle, MEDAL_TIERS, mergesOnRestore } from './storage.js';
import { isObject as isObj, obj, UNSAFE_KEYS, perKey, minDefined, maxDefined, mergeLesson, mergePlans, higher, pickReview, mergeFolded, higherTitle, isDay, validProgramme } from './joins.js';
import { DRILLS } from './progress.js';
import { cleanLevelChecks, mergeLevelChecks } from './known.js';
import { cleanCases, mergeCases } from './caserecord.js';
import { foldAliases } from './idalias.js';
import { cleanEvents } from './realweek.js';
import { cleanFriendAsks, cleanFriendRatings } from './friend.js';
import { ALIAS_WAVES } from '../content/courses/aliases.js';

const HISTORY_CAP = 200;
const SESSIONS_CAP = 200;
const PREPPED_CAP = 50;
const SEEN_INTROS_CAP = 200;
const SEEN_LEVELS_CAP = 1200; // as in course.js (v17 level openers)
// Device-only: settings (API key, theme, language), ui state, and the reminder plan (cue and hour).
const LOCAL_ONLY = ['settings', 'ui', 'plan'];

const arr = (v) => (Array.isArray(v) ? v : []);

// A deep copy of plain JSON without the keys that reach a prototype. Deeper than 40 levels becomes null.
const DEPTH_MAX = 40;
export function stripUnsafeKeys(value, depth = 1) {
  if (value === null || typeof value !== 'object') return value;
  if (depth > DEPTH_MAX) return null;
  if (Array.isArray(value)) return value.map((v) => stripUnsafeKeys(v, depth + 1));
  return Object.fromEntries(Object.entries(value).filter(([k]) => !UNSAFE_KEYS.has(k)).map(([k, v]) => [k, stripUnsafeKeys(v, depth + 1)]));
}

// Badges: { id: ts } for known ids only, ts a finite number >= 0. The merge keeps the earlier ts, so an unlock never goes away.
const BADGE_IDS = new Set(BADGES.map((b) => b.id));
const cleanBadges = (v) => Object.fromEntries(Object.entries(obj(v)).filter(([k, t]) => BADGE_IDS.has(k) && typeof t === 'number' && Number.isFinite(t) && t >= 0));
const mergeBadges = (a, b) => {
  const out = cleanBadges(a);
  for (const [k, t] of Object.entries(cleanBadges(b))) out[k] = k in out ? Math.min(out[k], t) : t;
  return out;
};
const cleanFilmsSeen = (v) => [...new Set(strings(v))].sort().slice(0, FILMS_SEEN_CAP);

export function syncable(state) {
  const out = { ...state };
  for (const k of LOCAL_ONLY) delete out[k];
  return out;
}

// Union of two lists keyed by fn, first occurrence wins, newest ts first.
function unionBy(a, b, key, cap) {
  const seen = new Map();
  for (const x of [...arr(a), ...arr(b)]) if (x && !seen.has(key(x))) seen.set(key(x), x);
  return [...seen.values()].sort((x, y) => (y.ts || 0) - (x.ts || 0)).slice(0, cap);
}

// v16 flair. Medals and titles: the higher one wins, on a tie the earlier
// ts (when it was first earned). Checks: best max, perfect earliest, last
// latest. The daily goal: the later choice.
const tierRank = (m) => MEDAL_TIERS.indexOf(m && m.tier);
const mergeMedals = (a, b) => perKey(cleanMedals(a), cleanMedals(b), higher(tierRank));
const mergeTitles = (a, b) => perKey(cleanTitles(a), cleanTitles(b), higher((t) => t.rank));
function mergeCheck(x, y) {
  const best = x.best !== y.best ? (x.best > y.best ? x : y) : (x.total >= y.total ? x : y);
  return { last: x.last > y.last ? x.last : y.last, best: best.best, total: best.total, perfect: minDefined(x.perfect, y.perfect) ?? null };
}
const mergeChecks = (a, b) => perKey(cleanChecks(a), cleanChecks(b), mergeCheck);
// v18 T2, practice tests: nothing done on either device is lost. best is the higher,
// attempts the higher count (both devices count the shared history, so they are not
// added); the last attempt (its score, day, topics and items) is the one from the later
// day, on a tie from the record with more attempts, then the higher last score, then the
// items, so merging in either order gives the same record.
const testOrder = (x, y) => (x.lastDay !== y.lastDay ? (x.lastDay > y.lastDay ? 1 : -1)
  : x.attempts - y.attempts || x.last - y.last || (x.items.join() > y.items.join() ? 1 : x.items.join() < y.items.join() ? -1 : 0));
function mergeTest(x, y) {
  const later = testOrder(x, y) >= 0 ? x : y;
  return { best: Math.max(x.best, y.best), last: later.last, attempts: Math.max(x.attempts, y.attempts), lastDay: later.lastDay, byTopic: later.byTopic, items: later.items };
}
export const mergeTests = (a, b) => perKey(cleanTests(a), cleanTests(b), mergeTest);
const laterGoal = (a, b) => {
  const x = cleanGoal(a);
  const y = cleanGoal(b);
  if (x.ts !== y.ts) return x.ts > y.ts ? x : y;
  return x.xp >= y.xp ? x : y;
};

function mergeCourses(a, b) {
  return perKey(a, b, (x, y) => {
    const cx = obj(x);
    const cy = obj(y);
    const out = {
      ...cy, ...cx,
      lessons: perKey(cx.lessons, cy.lessons, mergeLesson),
      sessions: unionBy(cx.sessions, cy.sessions, (s) => `${s.ts}|${s.kind}|${s.lessonId || ''}`, SESSIONS_CAP),
      plans: mergePlans(cx.plans, cy.plans),
      medals: mergeMedals(cx.medals, cy.medals),
      checks: mergeChecks(cx.checks, cy.checks),
      tests: mergeTests(cx.tests, cy.tests),
      // Event ids grow with time: newest first, capped like on the device.
      prepped: [...new Set([...strings(cx.prepped), ...strings(cy.prepped)])].sort().reverse().slice(0, PREPPED_CAP),
      // v17: module ids whose intro he has watched; sorted so either order gives the same list.
      seenIntros: [...new Set([...strings(cx.seenIntros), ...strings(cy.seenIntros)])].sort().slice(0, SEEN_INTROS_CAP),
      // v17 Task 19: topic levels whose opener he has seen; the same union.
      seenLevels: [...new Set([...strings(cx.seenLevels), ...strings(cy.seenLevels)])].sort().slice(0, SEEN_LEVELS_CAP),
    };
    // The spoken check for gold (spoken.js): the higher rating wins.
    delete out.spoken;
    if ('spoken' in cx || 'spoken' in cy) out.spoken = mergeSpoken(cx.spoken, cy.spoken);
    // "Dit ken ik al": the attempts of the level checks (known.js).
    delete out.levelChecks;
    if ('levelChecks' in cx || 'levelChecks' in cy) out.levelChecks = mergeLevelChecks(cx.levelChecks, cy.levelChecks);
    // The hard cases: the records of both sides (caserecord.js).
    delete out.cases;
    if ('cases' in cx || 'cases' in cy) out.cases = mergeCases(cx.cases, cy.cases);
    // v18 F3: the day he skipped the reviews; the later day wins, a malformed one is dropped.
    delete out.dueSkip;
    const ds = [cx.dueSkip, cy.dueSkip].filter((v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)).sort().pop();
    if (ds) out.dueSkip = ds;
    const lm = [cx.lastMaintenance, cy.lastMaintenance].filter(Boolean).sort().pop();
    if (lm) out.lastMaintenance = lm;
    // Perf move: the ledger of copied boxes merges per pair (the larger signature); the course title by rank.
    delete out.folded;
    if ('folded' in cx || 'folded' in cy) out.folded = mergeFolded(cleanFolded(cx.folded), cleanFolded(cy.folded));
    delete out.title;
    const title = higherTitle(cleanCourseTitle(cx.title), cleanCourseTitle(cy.title));
    if (title) out.title = title;
    return out;
  });
}

function mergeBests(a, b) {
  const x = obj(a);
  const y = obj(b);
  const better = (p, q, lower) => {
    if (!isObj(p)) return q;
    if (!isObj(q)) return p;
    return lower ? (q.value < p.value ? q : p) : (q.value > p.value ? q : p);
  };
  const own = (o, k) => (Object.hasOwn(o, k) ? o[k] : undefined);
  const out = {};
  for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) {
    if (k === 'byDrill' || UNSAFE_KEYS.has(k)) continue;
    out[k] = better(own(x, k), own(y, k), k === 'fillerRate');
  }
  out.byDrill = perKey(x.byDrill, y.byDrill, (p, q) => ({ ...q, ...p, fillerRate: better(obj(p).fillerRate, obj(q).fillerRate, true) }));
  return out;
}

function laterStreak(a, b) {
  if (!isObj(a) || !a.lastDay) return isObj(b) ? b : a;
  if (!isObj(b) || !b.lastDay) return a;
  if (a.lastDay !== b.lastDay) return a.lastDay > b.lastDay ? a : b;
  return (a.count || 0) >= (b.count || 0) ? a : b;
}

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
const validEntry = (e) => isObj(e) && typeof e.ts === 'number' && isObj(e.metrics);

// An object with its own `toString` or `valueOf` (plain JSON can) throws as soon as it is compared, sorted or
// made a number, which would stop every sync. It becomes null. The row and its direct fields are only read by
// name (a map such as days may hold any key), so this starts one level below them.
function defuse(v, depth = 0) {
  if (v === null || typeof v !== 'object') return v;
  if (depth > 1 && (Object.hasOwn(v, 'toString') || Object.hasOwn(v, 'valueOf'))) return null;
  if (Array.isArray(v)) return v.map((x) => defuse(x, depth + 1));
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, defuse(x, depth + 1)]));
}

const finiteOnly = (v) => Object.fromEntries(Object.entries(obj(v)).filter(([, n]) => Number.isFinite(n)));

// The home screen reads these without looking: a wrong shape would crash it on every start, and the merge would
// push it on to every other device.
const validQuests = (q) => isObj(q) && (q.day === null || isDay(q.day)) && Array.isArray(q.items) && q.items.every((x) => isObj(x) && typeof x.id === 'string');
// null when the week is unreadable. A focus this version does not know (a newer app's drill) becomes null and the
// week stays, so he is not asked again.
function cleanWeekly(w) {
  if (!isObj(w) || !(w.week === null || typeof w.week === 'string')) return null;
  return { ...w, focus: w.focus === 'adaptive' || DRILLS.includes(w.focus) ? w.focus : null };
}

// A remote row is outside this device's control: keep only well-formed parts. A key this version does not
// know passes, so an older app never drops what a newer one syncs.
function clean(row, eventsCap) {
  const r = defuse(stripUnsafeKeys(row));
  const out = { ...r };
  out.events = cleanEvents(r.events, eventsCap);
  out.reviews = Object.fromEntries(Object.entries(obj(r.reviews)).filter(([, v]) => isObj(v)));
  out.friendAsks = cleanFriendAsks(r.friendAsks);
  out.friendRatings = cleanFriendRatings(r.friendRatings);
  out.seen = finiteOnly(r.seen);
  out.drillLevels = finiteOnly(r.drillLevels);
  if (!validProgramme(r.programme)) delete out.programme;
  if (!validQuests(r.quests)) delete out.quests;
  const weekly = cleanWeekly(r.weekly);
  if (weekly) out.weekly = weekly; else delete out.weekly;
  out.xp = num(r.xp);
  out.freezes = num(r.freezes);
  out.days = Object.fromEntries(Object.entries(obj(r.days)).filter(([, v]) => typeof v === 'number' && Number.isFinite(v)));
  out.streak = isObj(r.streak) && typeof r.streak.lastDay === 'string' ? { count: num(r.streak.count), lastDay: r.streak.lastDay } : null;
  out.history = arr(r.history).filter(validEntry);
  // Course review boxes run 1–6, as load() enforces locally.
  out.courseReviews = Object.fromEntries(Object.entries(obj(r.courseReviews)).filter(([, v]) => isObj(v)).map(([k, v]) => {
    const box = Math.round(Number(v.box));
    return [k, { ...v, box: Number.isFinite(box) ? Math.min(6, Math.max(1, box)) : 1 }];
  }));
  out.xpDays = cleanXpDays(r.xpDays);
  out.unclear = cleanUnclear(r.unclear);
  out.titles = cleanTitles(r.titles);
  out.speakMedals = cleanSpeakMedals(r.speakMedals);
  if (cleanKenMedal(r.kenMedal)) out.kenMedal = cleanKenMedal(r.kenMedal); else delete out.kenMedal;
  out.badges = cleanBadges(r.badges);
  out.filmsSeen = cleanFilmsSeen(r.filmsSeen);
  if (isObj(r.courses)) {
    out.courses = Object.fromEntries(Object.entries(r.courses).map(([k, c]) => {
      if (!isObj(c)) return [k, c];
      const { folded, title, levelChecks, cases, spoken, ...rest } = c;
      const ct = 'title' in c ? cleanCourseTitle(title) : null;
      return [k, { ...rest, ...(isObj(c.lessons) ? { lessons: cleanLessons(c.lessons) } : {}), medals: cleanMedals(c.medals), checks: cleanChecks(c.checks), tests: cleanTests(c.tests),
        ...('levelChecks' in c ? { levelChecks: cleanLevelChecks(levelChecks) } : {}),
        ...('cases' in c ? { cases: cleanCases(cases) } : {}),
        ...('folded' in c ? { folded: cleanFolded(folded) } : {}), ...('spoken' in c ? { spoken: cleanSpoken(spoken) } : {}), ...(ct ? { title: ct } : {}) }];
    }));
  }
  return out;
}

// Both returns go through the perf fold (design 4.1), so a merge never undoes a copy. No filter by table here.
export function mergeStates(local, remote, waves = ALIAS_WAVES) {
  if (!isObj(remote)) return foldAliases(local, waves);
  const l = local;
  const r = clean(remote);
  const m = { ...r, ...l };
  m.history = unionBy(l.history, r.history, (e) => e.ts, HISTORY_CAP);
  m.days = perKey(l.days, r.days, Math.max);
  m.xp = Math.max(l.xp || 0, r.xp || 0);
  m.streak = laterStreak(l.streak, r.streak);
  m.freezes = Math.max(l.freezes || 0, r.freezes || 0);
  m.freezeLog = [...new Set([...arr(l.freezeLog), ...arr(r.freezeLog)])].sort();
  // Each side is cleaned before the union and the cap, and a take is keyed by moment and part (voicelog.js).
  m.voiceLog = cleanVoiceLog([...cleanVoiceLog(l.voiceLog), ...cleanVoiceLog(r.voiceLog)]);
  m.unclear = mergeUnclear(l.unclear, r.unclear);
  // Review entries: the true maximum (joins.js), so the merge gives the same entry in either order.
  m.reviews = perKey(l.reviews, r.reviews, pickReview);
  m.courseReviews = perKey(l.courseReviews, r.courseReviews, pickReview);
  m.courses = mergeCourses(l.courses, r.courses);
  m.events = (() => {
    const byId = new Map();
    for (const e of [...arr(l.events), ...arr(r.events)]) {
      if (!e || !e.id) continue;
      const prev = byId.get(e.id);
      if (!prev || (!prev.reflection && e.reflection)) byId.set(e.id, e);
    }
    return [...byId.values()];
  })();
  m.bests = mergeBests(l.bests, r.bests);
  m.milestones = [...new Set([...arr(l.milestones), ...arr(r.milestones)])];
  m.xpDays = perKey(cleanXpDays(l.xpDays), r.xpDays, Math.max);
  m.dailyGoal = laterGoal(l.dailyGoal, r.dailyGoal);
  m.titles = mergeTitles(l.titles, r.titles);
  { const a = cleanKenMedal(l.kenMedal); const b = cleanKenMedal(r.kenMedal); const k = a && b ? (b.ts < a.ts ? b : a) : (a || b); if (k) m.kenMedal = k; else delete m.kenMedal; }
  m.badges = mergeBadges(l.badges, r.badges);
  m.filmsSeen = cleanFilmsSeen([...strings(l.filmsSeen), ...strings(r.filmsSeen)]);
  m.speakMedals = perKey(cleanSpeakMedals(l.speakMedals), r.speakMedals, higher(tierRank));
  m.seen = perKey(l.seen, r.seen, Math.max);
  m.drillLevels = perKey(l.drillLevels, r.drillLevels, Math.max);
  m.friendAsks = { ...obj(r.friendAsks), ...obj(l.friendAsks) };
  m.friendRatings = { ...obj(r.friendRatings), ...obj(l.friendRatings) };
  m.onboarded = !!(l.onboarded || r.onboarded);
  const startOf = (p) => (isObj(p) && p.start) || '';
  m.programme = startOf(r.programme) > startOf(l.programme) ? r.programme : (l.programme ?? r.programme ?? null);
  const weekOf = (w) => (isObj(w) && w.week) || '';
  m.weekly = weekOf(r.weekly) > weekOf(l.weekly) ? r.weekly : l.weekly;
  const dayOf = (q) => (isObj(q) && q.day) || '';
  m.quests = dayOf(r.quests) > dayOf(l.quests) ? r.quests : l.quests;
  for (const k of LOCAL_ONLY) { if (k in l) m[k] = l[k]; else delete m[k]; }
  return foldAliases(m, waves);
}

// What this tab holds, with what another tab of the same person stored since. Settings, ui and plan stay this tab's.
export const joinTabs = (mine, stored) => mergeStates(clean(mine, Infinity), stored);

// The state after a restore, from the phone's state and the parsed backup (both untrusted). The backup is cleaned
// like a cloud row, so its damaged parts never stop a later sync. With sync on, a backup of the same owner is merged
// with what is on the phone, which is cleaned too: nothing done here is dropped. A backup of somebody else, or of
// nobody we can name, replaces: nothing of this phone goes into it. Settings, ui and plan come from the backup.
export function restoreState(device, backup) {
  const { settings, ui, plan } = backup;
  return { ...(mergesOnRestore(device, backup) ? mergeStates(clean(device, Infinity), backup) : clean(backup, Infinity)), settings, ui, plan };
}
