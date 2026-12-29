// Frozen copy of src/core/storage.js at 4e3c1815c, release v812: live when World knowledge opened, with the subject off its screen, so tests can
// play that client against state of the release that opened it. Only the import paths differ. Never edit.
// Versioned persistence on a localStorage-like backend ({getItem, setItem}).
import { DRILLS, dayKey } from '../../../src/core/progress.js';
import { cleanOpenGroups, cleanSpeakOpen } from '../../../src/core/layout.js';
import { cleanParts, cleanAgain, settleParts } from '../../../src/core/micro.js';
import { cleanUnclear } from '../../../src/core/unclear.js';
import { cleanVoiceLog } from '../../../src/core/voicelog.js';
import { cleanVisit } from '../../../src/core/lessondrill.js';
import { cleanKnown, cleanLevelChecks, cleanRuns } from './known.js';
import { cleanCases } from '../../../src/core/caserecord.js';
import { MODULES, ALL_SUBJECTS } from '../../../src/content/courses/index.js';
import { cleanSpoken } from './spoken.js';
import { isObject, isDay, validPlan, cleanPlans, validProgramme, defuse } from './joins.js';
import { foldAliases, foldPlanDraft } from './idalias.js';
import { ALIAS_WAVES } from '../../../src/content/courses/aliases.js';

export { validPlan, cleanPlans };

// The key keeps the app's old name on purpose: renaming it would lose everyone's progress.
export const KEY = 'spraakwater:v1';
export const THEMES = ['auto', 'light', 'dark'];
const HISTORY_CAP = 200;

export function defaultState() {
  return {
    version: 1,
    settings: { lang: 'nl', mode: 'speak', apiKey: '', model: 'claude-opus-5-5', record: false, remind: false, theme: 'auto', voiceStats: false, context: '', guide: true, cheer: false, reviewCap: 20 }, // reviewCap (v18): most reviews a course shows per day, 10/20/40 or 0 = no limit, device-only // guide: the Andon light (v16, device-only); cheer: a sound on a celebration, off by default (Q10) // context: his work, device-only, sent only on a coach tap
    xp: 0,
    streak: { count: 0, lastDay: null },
    days: {}, // 'YYYY-MM-DD' -> rounds completed that day
    drillLevels: Object.fromEntries(DRILLS.map((d) => [d, 1])),
    history: [],
    seen: {},
    onboarded: false,
    quests: { day: null, items: [] },
    freezes: 0,
    freezeLog: [],
    ui: {},
    plan: { cue: '', hour: null },
    bests: {},
    milestones: [],
    reviews: {},
    voiceLog: [], // small numbers per recorded take (speaking modules), never audio
    events: [],
    weekly: { week: null, focus: null },
    programme: null,
    friendAsks: {}, // nonce -> { promptId, drill, ts }: links sent to a friend
    friendRatings: {}, // nonce -> { clear, structured, confident, line, ts }
    courses: Object.fromEntries(ALL_SUBJECTS.map((s) => [s, { lessons: {}, sessions: [], plans: [], prepped: [], medals: {}, checks: {}, tests: {}, seenIntros: [], seenLevels: [] }])), // per subject: lessonId -> progress, session log, plans to use a lesson,
    xpDays: {}, // v16: 'YYYY-MM-DD' -> XP earned that day (last 60 days)
    dailyGoal: { xp: 30, ts: 0 }, // v16: daily goal in XP (20, 30 or 50), synced, later ts wins
    titles: {}, // v16: subject -> { rank 1..4, ts }, never lowered
    speakMedals: {}, // v16: drill group -> { tier, ts }, never lowered
    unclear: {}, // help ladder step 2: 'lang|lessonId|partId|block|version' -> { ts, s }, the blocks he tapped "Snap ik niet" on, synced as a union, no text
    courseReviews: {}, // 'lang|questionId' -> { box, due, lesson, subject }: course relearning queue
  };
}


// v16 flair: well-formed entries only, so a broken value never shows.
export const MEDAL_TIERS = ['bronze', 'silver', 'gold'];
const GOAL_XP = [20, 30, 50];
const SPEAK_GROUPS = ['basics', 'structure', 'conversation', 'pressure'];
// A moment a Date can hold: a larger number throws as soon as it is written as a date, and takes the screen down.
export const isMoment = (v) => typeof v === 'number' && v >= 0 && v <= 8.64e15;
const isTs = isMoment;
// Numbers and days the app counts with at every start. A damaged one would stop the app each time it opens: an XP
// total beyond counting never ends, a day that is no day throws. The caps are far above anything real.
const XP_MAX = 1e9;
const FREEZES_MAX = 100;
const count = (v, max) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0);
export const cleanXp = (v) => count(v, XP_MAX);
export const cleanFreezes = (v) => count(v, FREEZES_MAX);
export const cleanStreak = (v) => (isObject(v) && isDay(v.lastDay) ? { count: count(v.count, XP_MAX), lastDay: v.lastDay } : { count: 0, lastDay: null });
export const validRound = (e) => isObject(e) && isMoment(e.ts) && isObject(e.metrics) && (e.transcript == null || typeof e.transcript === 'string');
// The home screen reads the quests without looking: a wrong shape would crash it on every start, and a merge would
// push it on to every other device.
export const validQuests = (q) => isObject(q) && (q.day === null || isDay(q.day)) && Array.isArray(q.items) && q.items.every((x) => isObject(x) && typeof x.id === 'string');
export const cleanXpDays = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([d, n]) => isDay(d) && typeof n === 'number' && Number.isFinite(n) && n >= 0));
export const cleanGoal = (v) => (isObject(v) && GOAL_XP.includes(v.xp) && isTs(v.ts) ? { xp: v.xp, ts: v.ts } : { xp: 30, ts: 0 });
const validMedal = (m) => isObject(m) && MEDAL_TIERS.includes(m.tier) && isTs(m.ts);
export const cleanMedals = (v, keys = null) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([k, m]) => (!keys || keys.includes(k)) && validMedal(m)).map(([k, m]) => [k, { tier: m.tier, ts: m.ts }]));
export const cleanSpeakMedals = (v) => cleanMedals(v, SPEAK_GROUPS);
export const cleanTitles = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([k, t]) => ALL_SUBJECTS.includes(k) && isObject(t) && Number.isInteger(t.rank) && t.rank >= 1 && t.rank <= 4 && isTs(t.ts)).map(([k, t]) => [k, { rank: t.rank, ts: t.ts }]));
// Perf id move, release 0: the ledger of copied boxes (courses.<subject>.folded) and the course title copy.
// Both are untrusted input; only the shape is checked, never a table, and nothing is capped.
export const FOLDED_KEY = /^(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}>(nl|en)\|[a-z0-9._-]{1,80}#r\d{1,2}$/;
export const FOLDED_VALUE = /^(\d{4}-\d{2}-\d{2})?\|[1-6]$/;
export const cleanFolded = (v) => Object.fromEntries((isObject(v) ? Object.entries(v) : []).filter(([k, x]) => FOLDED_KEY.test(k) && typeof x === 'string' && FOLDED_VALUE.test(x)));
export const cleanCourseTitle = (v) => (isObject(v) && Number.isInteger(v.rank) && v.rank >= 1 && v.rank <= 4 && isTs(v.ts) ? { rank: v.rank, ts: v.ts } : null);
// Ken's name medal (Look T8): { ts } once earned, else null. Never lowered; the earlier ts wins in a sync.
export const cleanKenMedal = (v) => (isObject(v) && isTs(v.ts) ? { ts: v.ts } : null);
const validCheck = (c) => isObject(c) && isDay(c.last) && Number.isInteger(c.best) && c.best >= 0 && Number.isInteger(c.total) && c.total >= c.best && (c.perfect === null || c.perfect === undefined || isTs(c.perfect));
export const cleanChecks = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([, c]) => validCheck(c)).map(([k, c]) => [k, { last: c.last, best: c.best, total: c.total, perfect: c.perfect ?? null }]));

// v18 T2: practice-test records { best, last, attempts, lastDay, byTopic, items }; best and last are percents.
const isPct = (v) => Number.isInteger(v) && v >= 0 && v <= 100;
const validTest = (t) => isObject(t) && isPct(t.best) && isPct(t.last) && t.best >= t.last && Number.isInteger(t.attempts) && t.attempts >= 1 && isDay(t.lastDay);
const cleanByTopic = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([, e]) => isObject(e) && Number.isInteger(e.total) && e.total >= 0 && Number.isInteger(e.correct) && e.correct >= 0 && e.correct <= e.total).map(([k, e]) => [k, { correct: e.correct, total: e.total }]));
export const cleanTests = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([, t]) => validTest(t))
  .map(([k, t]) => [k, { best: t.best, last: t.last, attempts: t.attempts, lastDay: t.lastDay, byTopic: cleanByTopic(t.byTopic), items: strings(t.items).slice(0, 20) }]));

// A lesson record with its micro-lesson parts and its `again` field cleaned: malformed entries are dropped, a
// non-object `parts` or an empty/invalid `again` is removed. A record with neither comes back as the same object.
export function cleanLessonParts(input) {
  const rec = cleanKnown(input);
  if (!isObject(rec) || !('parts' in rec || 'again' in rec)) return rec;
  const { parts, again, ...rest } = rec;
  const out = { ...rest };
  if ('parts' in rec && isObject(parts)) out.parts = cleanParts(parts);
  const ag = 'again' in rec ? cleanAgain(again) : null;
  if (ag) out.again = ag;
  return out;
}
export const cleanLessons = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).map(([id, rec]) => [id, cleanLessonParts(rec)]));

export const strings = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

// The perf id move: after every load the fold copies old-id state onto the new ids of `waves` (design 4.1).
// No filter by table or by modules here: state this version cannot show is kept as it is.
export function load(backend, modules = MODULES, waves = ALIAS_WAVES) {
  const base = defaultState();
  let raw = null;
  try {
    raw = backend.getItem(KEY);
  } catch {
    return base;
  }
  if (raw == null) return base;
  let parsed;
  try {
    parsed = JSON.parse(raw);
    if (!isObject(parsed)) throw new Error('not an object');
    parsed = defuse(parsed);
  } catch {
    try {
      backend.setItem(`spraakwater:corrupt:${Date.now()}`, raw);
    } catch { /* nothing more we can do */ }
    return base;
  }
  const merged = { ...base, ...parsed };
  for (const k of ['settings', 'streak', 'drillLevels', 'days', 'seen', 'ui', 'plan']) {
    merged[k] = { ...base[k], ...(isObject(parsed[k]) ? parsed[k] : {}) };
  }
  // Retired colour themes (default, ocean, forest, night) follow the system now.
  if (!THEMES.includes(merged.settings.theme)) merged.settings.theme = 'auto';
  merged.settings.context = typeof merged.settings.context === 'string' ? merged.settings.context.slice(0, 400) : '';
  if (!['nl', 'en'].includes(merged.settings.lang)) merged.settings.lang = base.settings.lang;
  merged.xp = cleanXp(merged.xp);
  merged.freezes = cleanFreezes(merged.freezes);
  merged.streak = cleanStreak(merged.streak);
  if (!validQuests(merged.quests)) merged.quests = base.quests;
  if (typeof merged.plan.cue !== 'string') merged.plan.cue = '';
  merged.history = (Array.isArray(merged.history) ? merged.history : []).filter(validRound);
  merged.events = (Array.isArray(merged.events) ? merged.events : []).filter(isObject);
  // Course topics on an event (v9): a list of module ids; old events stay as they were.
  merged.events = merged.events.map((e) => (isObject(e) && 'topics' in e ? { ...e, topics: strings(e.topics) } : e));
  merged.reviews = Object.fromEntries(Object.entries(isObject(merged.reviews) ? merged.reviews : {}).filter(([, r]) => isObject(r)));
  merged.voiceLog = cleanVoiceLog(merged.voiceLog);
  if (!isObject(merged.friendAsks)) merged.friendAsks = {};
  if (!isObject(merged.friendRatings)) merged.friendRatings = {};
  const courses = isObject(parsed.courses) ? parsed.courses : {};
  merged.courses = Object.fromEntries(Object.keys(base.courses).map((k) => {
    const c = isObject(courses[k]) ? courses[k] : {};
    const { dueSkip, folded, title, levelChecks, cases, spoken, ...rest } = c;
    const ct = cleanCourseTitle(title);
    return [k, { ...rest, ...('levelChecks' in c ? { levelChecks: cleanLevelChecks(levelChecks) } : {}), ...('cases' in c ? { cases: cleanCases(cases) } : {}), ...('folded' in c ? { folded: cleanFolded(folded) } : {}), ...('spoken' in c ? { spoken: cleanSpoken(spoken) } : {}), ...(ct ? { title: ct } : {}), lessons: cleanLessons(c.lessons), sessions: (Array.isArray(c.sessions) ? c.sessions : []).filter(isObject), plans: cleanPlans(c.plans), prepped: strings(c.prepped), seenIntros: strings(c.seenIntros).slice(-200), seenLevels: strings(c.seenLevels).slice(-1200), medals: cleanMedals(c.medals), checks: cleanChecks(c.checks), tests: cleanTests(c.tests), ...(isDay(dueSkip) ? { dueSkip } : {}) }];
  }));
  merged.unclear = cleanUnclear(parsed.unclear);
  merged.xpDays = cleanXpDays(parsed.xpDays);
  merged.dailyGoal = cleanGoal(parsed.dailyGoal);
  merged.titles = cleanTitles(parsed.titles);
  merged.speakMedals = cleanSpeakMedals(parsed.speakMedals);
  if (cleanKenMedal(parsed.kenMedal)) merged.kenMedal = cleanKenMedal(parsed.kenMedal); else delete merged.kenMedal;
  if (typeof merged.settings.guide !== 'boolean') merged.settings.guide = true;
  if (typeof merged.settings.cheer !== 'boolean') merged.settings.cheer = false;
  if (![10, 20, 40, 0].includes(merged.settings.reviewCap)) merged.settings.reviewCap = 20;
  if (!isObject(merged.courseReviews)) merged.courseReviews = {};
  // Boxes run 1–6 since v9; a v8 queue (1–4) loads unchanged.
  for (const [k, r] of Object.entries(merged.courseReviews)) {
    if (!isObject(r)) continue;
    const box = Math.round(Number(r.box));
    const fixed = Number.isFinite(box) ? Math.min(6, Math.max(1, box)) : 1;
    if (fixed !== r.box) merged.courseReviews[k] = { ...r, box: fixed };
  }
  if ('subject' in merged.ui && !['start', ...ALL_SUBJECTS].includes(merged.ui.subject)) delete merged.ui.subject;
  // Andon has introduced himself on this device (device only: it is about this screen, not the learner).
  if ('andonIntro' in merged.ui && merged.ui.andonIntro !== true) delete merged.ui.andonIntro;
  // He has swiped a card of the deck on this device: the hint of the gesture is not shown again (device only).
  if ('swipeSeen' in merged.ui && merged.ui.swipeSeen !== true) delete merged.ui.swipeSeen;
  // He has turned a model card on this device: the hint to tap is not shown again (device only).
  if ('turnSeen' in merged.ui && merged.ui.turnSeen !== true) delete merged.ui.turnSeen;
  // The look-back sheets already shown on this device: a list of "<moduleId>:<level>" (device only).
  if ('lookBack' in merged.ui) merged.ui.lookBack = Array.isArray(merged.ui.lookBack) ? merged.ui.lookBack.filter((x) => typeof x === 'string').slice(-400) : [];
  // Modules whose level-up moment was shown on this device: { moduleId: true } (device only).
  if ('levelUpSeen' in merged.ui) {
    const seen = isObject(merged.ui.levelUpSeen) ? Object.fromEntries(Object.entries(merged.ui.levelUpSeen).filter(([k, v]) => v === true && typeof k === 'string').slice(-400)) : {};
    if (Object.keys(seen).length) merged.ui.levelUpSeen = seen; else delete merged.ui.levelUpSeen;
  }
  // Modules whose level was reached but whose level-up was not shown yet: { moduleId: true } (device only).
  if ('levelUpPending' in merged.ui) {
    const pend = isObject(merged.ui.levelUpPending) ? Object.fromEntries(Object.entries(merged.ui.levelUpPending).filter(([k, v]) => v === true && typeof k === 'string').slice(-400)) : {};
    if (Object.keys(pend).length) merged.ui.levelUpPending = pend; else delete merged.ui.levelUpPending;
  }
  if ('kenPending' in merged.ui && merged.ui.kenPending !== true) delete merged.ui.kenPending;
  if ('moreOpen' in merged.ui && typeof merged.ui.moreOpen !== 'boolean') delete merged.ui.moreOpen;
  // Which drill groups on the speaking home are open (device only).
  if ('drillGroups' in merged.ui) {
    const g = cleanOpenGroups(merged.ui.drillGroups);
    if (g) merged.ui.drillGroups = g; else delete merged.ui.drillGroups;
  }
  // Which folds on the speaking home are open: quests, practice (device only).
  if ('speakOpen' in merged.ui) {
    const o = cleanSpeakOpen(merged.ui.speakOpen);
    if (o) merged.ui.speakOpen = o; else delete merged.ui.speakOpen;
  }
  // The way back from a drill to the lesson that started it (device only).
  if ('drillVisit' in merged.ui) {
    const v = cleanVisit(merged.ui.drillVisit);
    if (v) merged.ui.drillVisit = v; else delete merged.ui.drillVisit;
  }
  // "Dit ken ik al", checks left halfway today (device only); those of an earlier day are void (known.js).
  if ('knownRuns' in merged.ui) {
    const runs = cleanRuns(merged.ui.knownRuns, dayKey(new Date()));
    if (Object.keys(runs).length) merged.ui.knownRuns = runs; else delete merged.ui.knownRuns;
  }
  // A plan typed on the lesson-done card, not yet turned into a plan (device only).
  const pd = merged.ui.planDraft;
  if ('planDraft' in merged.ui && !(isObject(pd) && ALL_SUBJECTS.includes(pd.subject) && typeof pd.lessonId === 'string' && typeof pd.text === 'string' && pd.text.trim())) delete merged.ui.planDraft;
  if (!validProgramme(merged.programme)) merged.programme = null;
  // Micro lessons: a lesson whose parts are all done on this device (or came together from two) is passed.
  return settleParts(foldPlanDraft(foldAliases(merged, waves), waves), modules);
}

export function save(backend, state) {
  try {
    backend.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

// The text of the backup file: everything, without the API key (Merijn, 24 Dec). A file gets mailed, shared or lost.
// raw is what is stored, which may hold fields of a newer version; damaged, the state in memory is used.
export function exportText(state, raw = null) {
  let all = state;
  try { const stored = JSON.parse(raw); if (isObject(stored)) all = stored; } catch { /* the state in memory */ }
  if (!isObject(all.settings)) return JSON.stringify(all);
  const { apiKey: _key, ...settings } = all.settings;
  return JSON.stringify({ ...all, settings });
}

// Checks an exported backup. Returns the state load() would make of it, folded with the same table.
export function parseBackup(text, modules = MODULES, waves = ALIAS_WAVES) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: 'json' };
  }
  if (!isObject(parsed) || !Array.isArray(parsed.history) || typeof parsed.xp !== 'number' || !Number.isFinite(parsed.xp)) {
    return { ok: false, error: 'shape' };
  }
  // Damage that load() cannot even read is refused.
  try {
    const loaded = load({ getItem: () => text, setItem() {} }, modules, waves);
    // load() keeps only rounds that look like rounds. A new object: the loaded state may be the fold's result,
    // which is never changed in place.
    const state = { ...loaded };
    const days = Object.values(state.days).filter((n) => n > 0).length;
    return { ok: true, state, summary: { rounds: state.history.length, days, xp: state.xp } };
  } catch {
    return { ok: false, error: 'shape' };
  }
}

// ---- Whose progress a state is (shared phones; the rules are in syncer.js) ----

// Progress is there, but whose is not certain. Never equal to an address.
export const UNKNOWN = '?';
export const address = (v) => (typeof v === 'string' ? v.trim().toLowerCase() : '');
const isAddress = (v) => /^[^\s@]+@[^\s@]+$/.test(v);

// An address, UNKNOWN, or '' (nobody signed in here yet). A state from before syncOwner: a device that syncs belongs
// to that address; with sync off the address proves nothing, older versions stored it when the mail was asked for.
export function ownerOf(state) {
  const s = state.settings || {};
  if (typeof s.syncOwner === 'string') { const v = address(s.syncOwner); return v === '' || isAddress(v) ? v : UNKNOWN; }
  const email = address(s.syncEmail);
  if (s.syncOn) return isAddress(email) ? email : UNKNOWN;
  return email ? UNKNOWN : '';
}

// Two states that are certainly of the same person: only then may a restored backup be merged with what is here.
export const sameOwner = (a, b) => ownerOf(a) !== UNKNOWN && ownerOf(a) === ownerOf(b);
export const mergesOnRestore = (device, backup) => !!device.settings.syncOn && sameOwner(device, backup);

// A backup file does not decide whether this device syncs or for which account: these stay as they are here. It does
// bring whose progress it holds. That is read from the file and written down first: an older backup has no owner, and
// with this device's sync switch on it ownerOf() would call the file this device's, and A's backup would land in B's
// row. The API key is this device's too: a file never brings one and never takes it away. A backup also never starts a clean-up here (leftovers), and never stops one that is not done yet.
function keepSyncChoice(state, device) {
  const keep = (from, to, keys) => {
    const out = { ...to };
    for (const k of keys) { if (k in from) out[k] = from[k]; else delete out[k]; }
    return out;
  };
  return { ...state, settings: keep(device.settings, { ...state.settings, syncOwner: ownerOf(state) }, ['syncOn', 'syncEmail', 'leftovers', 'leaving', 'apiKey']), ui: keep(device.ui || {}, state.ui, ['syncPending']) };
}

// Replaces the stored state with a backup, keeping the previous value aside. finish(backup) gives the state to
// store (restoreState in sync.js), so one write holds the end result. handed: the moment of this change of hands
// (syncer.js).
export function importBackup(backend, text, finish = (backup) => backup, handed) {
  const read = parseBackup(text);
  if (!read.ok) return read;
  const res = { ...read, state: finish(keepSyncChoice(read.state, load(backend))) };
  let prev = null;
  try { prev = backend.getItem(KEY); } catch { /* treat as nothing stored */ }
  if (prev != null) {
    try { backend.setItem(`${KEY}:backup`, prev); } catch { /* best effort */ }
  }
  const state = handed ? { ...res.state, settings: { ...res.state.settings, handed } } : res.state;
  if (!save(backend, state)) return { ok: false, error: 'save' };
  return res;
}

export function addHistory(state, entry) {
  return { ...state, history: [entry, ...state.history].slice(0, HISTORY_CAP) };
}

// The welcome is done: never show it again, and drop the challenge-link flag.
export function finishWelcome(state) {
  const { pendingWelcome, ...ui } = state.ui || {};
  return { ...state, onboarded: true, ui };
}

// First-run explainer: only for someone who has never practised.
export function needsWelcome(state) {
  if (state.onboarded) return false;
  // A fresh install that started with a challenge link still gets the welcome.
  return state.history.length === 0 || !!(state.ui && state.ui.pendingWelcome);
}
