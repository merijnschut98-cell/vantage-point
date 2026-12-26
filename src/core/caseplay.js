// What playing a hard case does to the state. Only the case screen imports this, and it loads on demand. Pure.
import { caseXp, scoreCase } from './cases.js';
import { recordOf } from './caserecord.js';
import { countPart } from './course.js';
import { awardFlair } from './flair.js';
import { unlockBadge, badgeTs } from './badges.js';
import { goalJustReached } from './xp.js';

const SESSIONS_CAP = 200; // as in course.js and sync.js

function withCourse(state, meta, fn) {
  const courses = state.courses || {};
  const c = courses[meta.subject] || { lessons: {}, sessions: [] };
  return { ...state, courses: { ...courses, [meta.subject]: fn(c) } };
}
const withRecord = (c, meta, rec) => ({ ...c, cases: { ...(c.cases || {}), [meta.id]: rec } });

// Keeps the half-finished run. A run of a play that is finished already (another tab, another device) changes nothing.
export function saveRun(state, meta, run) {
  const rec = recordOf(state, meta);
  if (run.n !== rec.plays + 1) return state;
  return withCourse(state, meta, (c) => withRecord(c, meta, { ...rec, progress: run }));
}

// The end of a run, once: only the run of the next play counts, so a second tap or a second tab gives nothing.
// XP and the two badges are for the first play only. Returns { state, xp, badges, goalReached }.
export function finishCase(state, c, meta, run, today, now) {
  const rec = recordOf(state, meta);
  const result = scoreCase(c, run);
  if (!result || run.n !== rec.plays + 1) return { state, xp: 0, badges: [], goalReached: false };
  const firstPlay = rec.plays === 0;
  const xp = caseXp(result, firstPlay);
  const { progress, ...kept } = rec;
  const record = { ...kept, plays: run.n, ...(firstPlay ? { first: result.percent, firstDay: today } : {}), done: run };
  let next = countPart(state, today, xp); // the day counts for the streak, as a micro lesson does
  next = withCourse(next, meta, (course) => ({
    ...withRecord(course, meta, record),
    sessions: [{ day: today, kind: 'case', caseId: meta.id, ts: now }, ...(course.sessions || [])].slice(0, SESSIONS_CAP),
  }));
  let badges = [];
  if (firstPlay) {
    const won = awardFlair(next, now, undefined, { finished: true });
    next = won.state;
    badges = [...won.badges];
    for (const id of ['caseFirst', ...(result.band === 'strong' ? ['caseStrong'] : [])]) {
      if (badgeTs(next, id) !== null) continue;
      next = unlockBadge(next, id, now);
      badges.push(id);
    }
  }
  return { state: next, xp, badges, goalReached: goalJustReached(state, next, today) };
}
