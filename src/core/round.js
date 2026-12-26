// Applies a finished round to the app state. Pure: returns a new state.
import { dayKey, updateStreak, xpForRound, levelFromXp, adjustDrillLevel, reconcileStreak, DRILLS } from './progress.js';
import { addHistory, isMoment } from './storage.js';
import { isObject, isDay } from './joins.js';
import { markSayIt } from './course.js';
import { cleanVisit, setVisit } from './lessondrill.js';
import { ALL_SUBJECTS } from '../content/courses/index.js';
import { applyQuests } from './quests.js';
import { updateBests } from './bests.js';
import { newMilestones } from './milestones.js';
import { scheduleReview, wasImproved } from './spaced.js';
import { creditXp, goalJustReached } from './xp.js';
import { awardFlair } from './flair.js';

export function applyRound(state, round, today, now) {
  const { prompt, metrics, durationS, targetS, coach } = round;
  if (!metrics || metrics.words < 5) return { state, xp: 0, levelUp: false, completedQuests: [], newBests: [], newMilestones: [] };
  // The app may have stayed open past midnight: cover missed days with freezes first.
  state = reconcileStreak(state, today).state;
  const rating = round.rating ?? (coach && coach.overall) ?? 3;
  const xp = xpForRound({ metrics, durationS, targetS, rating, drill: prompt.drill, modifier: round.modifier });
  const drill = prompt.drill;
  // Shadow rounds repeat a model answer: practice, but not his own record.
  const shadow = !!(prompt.extra && prompt.extra.shadow);
  // His own earlier attempt (shadow rounds repeat the model; they are not his record).
  const earlier = state.history.find((e) => !e.shadow && e.promptId === prompt.id && e.drill === prompt.drill && e.lang === round.lang);
  let next = {
    ...creditXp(state, xp, today),
    streak: updateStreak(state.streak, today),
    days: { ...state.days, [today]: (state.days[today] || 0) + 1 },
    drillLevels: shadow ? state.drillLevels : { ...state.drillLevels, [drill]: adjustDrillLevel(state.drillLevels[drill] || 1, rating) },
    seen: { ...state.seen, ...Object.fromEntries(prompt.seenIds.map((id) => [id, now])) },
  };
  next = addHistory(next, {
    ts: now,
    drill,
    promptId: prompt.id,
    ...(prompt.extra && prompt.extra.shadow ? { shadow: true } : {}),
    ...(String(round.selfFix || '').trim() ? { selfFix: String(round.selfFix).trim().slice(0, 140) } : {}),
    body: prompt.body,
    extra: shadowExtra(prompt.extra),
    lang: round.lang,
    mode: round.mode,
    durationS: Math.round(durationS),
    transcript: round.transcript,
    metrics,
    rating: round.rating ?? null,
    coach: coach || null,
    cleanRun: round.cleanRun ?? null,
    modifier: round.modifier || null,
    xp,
  });
  // The programme baseline is re-taken in week 4, not reviewed in between.
  const baseline = state.programme && state.programme.baseline && state.programme.baseline.promptId === prompt.id;
  if (!shadow && !baseline) next = { ...next, reviews: scheduleReview(next.reviews || {}, { promptId: prompt.id, drill, lang: round.lang }, today, wasImproved(earlier, { metrics, rating: round.rating, coach })) };
  const b = shadow ? { bests: next.bests || {}, newBests: [] } : updateBests(next.bests || {}, next.history[0]);
  next = { ...next, bests: b.bests };
  // Another device was busy on a later day already: those quests stay, and the ones of today are not paid again.
  const past = !!(next.quests && next.quests.day > today);
  const q = past ? { state: next, completed: [] } : applyQuests(next, { ...round, ts: now }, today);
  next = q.state;
  const reached = newMilestones(next);
  if (reached.length) next = { ...next, milestones: [...(next.milestones || []), ...reached] };
  const won = awardFlair(next, now, undefined, { finished: true });
  next = won.state;
  return {
    state: next,
    xp: next.xp - state.xp, // round XP plus any quest XP
    levelUp: levelFromXp(next.xp).level > levelFromXp(state.xp).level,
    completedQuests: q.completed,
    newBests: b.newBests,
    newMilestones: reached,
    badges: won.badges,
    medals: won.medals,
    speakMedals: won.speakMedals,
    titles: won.titles,
    goalReached: goalJustReached(state, next, today),
  };
}

// ---- A finished round that is not counted yet ----
// The take is over and the cards of the feedback screen are being read. The round is kept on the device as
// ui.pendingRound (never synced) with everything counting it needs, and what he gives on the cards (rating, fix) is
// written into that same record. It is counted once, when he leaves the screen, or at the next start when the app was
// closed there. Both go through commitRound, so both count the same.
//   { ts, day, prompt, transcript, durationS, targetS, metrics, lang, mode, rating, coach, prepS, retry, cleanRun,
//     modifier, selfFix, fixUsed, fixChosen, course: {subject, lessonId} | null, lesson: {subject, lessonId, back} | null }
export function keepRound(state, pending) {
  const waiting = state.ui && state.ui.pendingRound;
  // Another round still waits there (a restored backup): it is counted first, never written over.
  const base = waiting && waiting.ts !== pending.ts ? recoverRound(state, pending.day) : state;
  return { ...base, ui: { ...(base.ui || {}), pendingRound: pending } };
}

function dropRound(state) {
  const { pendingRound, ...ui } = state.ui || {};
  return { ...state, ui };
}

const NOTHING = { xp: 0, levelUp: false, completedQuests: [], newBests: [], newMilestones: [] };

// Counted on the day he said it, also when he leaves the cards after midnight. today: the day on the clock now; a round
// is never counted on a later day than that (the clock was set back).
export function commitRound(state, p, today, sayItAt = Date.now()) {
  let base = dropRound(state);
  const day = p.day < today ? p.day : today;
  // Already counted (another tab of the app, or a start after a close): never twice.
  if (base.history.some((e) => e.ts === p.ts)) return { ...NOTHING, state: base };
  // The fix he chose last time has now been practised: clear it, unless he already picked a new one after this take.
  if (p.fixUsed && !p.fixChosen && base.ui.nextFix) base = { ...base, ui: { ...base.ui, nextFix: null } };
  const { prompt, transcript, durationS, targetS, metrics, lang, mode, rating, coach, prepS, retry, cleanRun, modifier, selfFix } = p;
  const res = applyRound(base, { prompt, transcript, durationS, targetS, metrics, lang, mode, rating, coach, prepS, retry, cleanRun, modifier, selfFix }, day, p.ts);
  // A say-it round from a course lesson also marks that lesson.
  let next = p.course ? markSayIt(res.state, p.course.subject, p.course.lessonId, sayItAt) : res.state;
  // A round a lesson part started: the part is done.
  const visit = p.lesson && p.lesson.back ? cleanVisit(next.ui && next.ui.drillVisit) : null;
  if (visit && visit.lessonId === p.lesson.lessonId) next = setVisit(next, { ...visit, done: true });
  return { ...res, state: next };
}

// The record as read back from the device: untrusted like everything stored there.
const amount = (v) => typeof v === 'number' && v >= 0 && v <= 1e6; // far above any real round
const DAY_MS = 86400000;
function cleanRound(p) {
  if (!isObject(p) || !isMoment(p.ts)) return null;
  const { prompt, metrics } = p;
  if (!isObject(prompt) || ![...DRILLS, 'boss'].includes(prompt.drill) || !Array.isArray(prompt.seenIds) || !prompt.seenIds.every((x) => typeof x === 'string')) return null;
  if (prompt.extra != null && !isObject(prompt.extra)) return null;
  if (!isObject(metrics) || !isObject(metrics.fillers) || !['words', 'fillerCount', 'fillerRate'].every((k) => amount(metrics[k]))) return null;
  if (!['wpm', 'pauses'].every((k) => metrics[k] == null || amount(metrics[k]))) return null;
  if (typeof p.transcript !== 'string' || !amount(p.durationS) || !['nl', 'en'].includes(p.lang)) return null;
  const place = (v) => (isObject(v) && ALL_SUBJECTS.includes(v.subject) && typeof v.lessonId === 'string' ? v : null);
  // The day belongs to the moment of the take (a time zone away at most); a day that does not is worked out again.
  const near = isDay(p.day) && Math.abs(Date.parse(`${p.day}T12:00:00Z`) - p.ts) <= 2 * DAY_MS;
  return {
    ...p,
    day: near ? p.day : dayKey(new Date(p.ts)),
    modifier: typeof p.modifier === 'string' ? p.modifier : null,
    rating: Number.isInteger(p.rating) && p.rating >= 1 && p.rating <= 5 ? p.rating : null,
    coach: isObject(p.coach) && (p.coach.overall == null || (amount(p.coach.overall) && p.coach.overall <= 5)) ? p.coach : null,
    targetS: amount(p.targetS) ? p.targetS : 0,
    course: place(p.course),
    lesson: place(p.lesson),
  };
}

// At a start: the round left on the cards when the app closed is counted on the day he spoke it.
export function recoverRound(state, today = dayKey()) {
  const stored = state.ui ? state.ui.pendingRound : undefined;
  if (stored === undefined) return state;
  const p = cleanRound(stored);
  if (!p) return dropRound(state);
  try {
    return commitRound(state, p, today, p.ts).state;
  } catch {
    return dropRound(state);
  }
}

// A shadow round keeps its model text but not the prompt it came from.
function shadowExtra(extra) {
  if (!extra || !extra.shadow) return extra;
  const { original, firstMetrics, firstDuration, ...rest } = extra;
  return rest;
}
