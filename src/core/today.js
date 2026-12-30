// "One next thing": the single round the home screen recommends now, with
// the reason. Stable for the whole day. Pure.
import { DRILLS } from './progress.js';
import { MODULES, ALL_SUBJECTS, SUBJECT_BAR, shownSubjects } from '../content/courses/index.js';
import { makePrompt, seededRng, weakestDrill } from './lesson.js';
import { dueReviews } from './spaced.js';
import { weekFocus } from './weekly.js';
import { ownedDrills, maintenanceDrill } from './mastery.js';
import { upcoming, rehearsalPrompts } from './realweek.js';
import { baselineDue } from './programme.js';
import { challengePrompt } from './share.js';
import { dayKey } from './progress.js';
import { nextLessonPick, nextCourseLesson, resumeLesson, lastWorkedIn, lessonStarted } from './course.js';
import { cleanLevelChecks } from './known.js';

function seedOf(s) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

const daysUntil = (from, to) => {
  const [a, b] = [from, to].map((d) => { const [y, m, dd] = d.split('-').map(Number); return Date.UTC(y, m - 1, dd); });
  return Math.round((b - a) / 86400000);
};

export function todayPick(state, today, content, lang, now = Date.now()) {
  const rng = seededRng(seedOf(`${today}|${lang}`));
  const seen = state.seen || {};
  // 1. A real moment within two days: rehearse it.
  const ev = upcoming(state.events || [], today).find((e) => daysUntil(today, e.date) <= 2);
  if (ev) return { reason: 'event', event: ev, prompt: rehearsalPrompts(ev, lang)[0] };
  // 1b. Programme week 4: re-take the baseline round.
  if (baselineDue(state, today) && state.programme.baseline.lang === lang) {
    const b = state.programme.baseline;
    const p = challengePrompt({ drill: b.drill, promptId: b.promptId }, content);
    if (p) return { reason: 'baseline', prompt: p };
  }
  // 2. A spaced re-attempt that is due.
  const due = dueReviews(state.reviews, today, content, lang)[0];
  if (due) return { reason: 'review', prompt: due };
  // 3. His focus for the week.
  const focus = weekFocus(state, new Date(now));
  if (focus) return { reason: 'focus', prompt: makePrompt(focus, content, rng, seen) };
  // 3b. Once a week, an owned drill to keep it sharp.
  const keep = maintenanceDrill(state.history || [], now);
  if (keep) return { reason: 'maintain', prompt: makePrompt(keep, content, rng, seen) };
  // 4. The weakest drill lately (not one he already owns).
  const weak = weakestDrill(state.history || [], ownedDrills(state.history || [], now));
  if (weak) return { reason: 'weak', prompt: makePrompt(weak, content, rng, seen) };
  // 5. The drill he played least recently (never played first, in a daily order).
  const order = DRILLS.map((d) => [d, rng()]).sort((a, b) => a[1] - b[1]).map(([d]) => d);
  const last = (d) => { const i = (state.history || []).findIndex((e) => e.drill === d); return i === -1 ? Infinity : i; };
  const fresh = order.sort((a, b) => last(b) - last(a))[0];
  return { reason: 'fresh', prompt: makePrompt(fresh, content, rng, seen) };
}

// The start screen: ui.subject absent or 'start' means the overview.
// The subjects of its cards, in their order: the bar's (content/courses/index.js).
export const SUBJECTS = SUBJECT_BAR;
// Speaking is always shown; a course subject only once it has a module.
const isShown = (subject, modules) => subject === 'speak' || shownSubjects(modules).includes(subject);
export const homeSubject = (ui, modules = MODULES) => (ui && ALL_SUBJECTS.includes(ui.subject) && isShown(ui.subject, modules) ? ui.subject : 'start');

// The speaking home's bands and drill groups live in layout.js.
export const MORE_GROUPS = [
  { id: 'drills', items: ['quick', 'drills'] },
  { id: 'again', items: ['reviews', 'boss', 'targeted'] },
  { id: 'real', items: ['realweek', 'conversation', 'finder'] },
  { id: 'plan', items: ['quests', 'programme'] },
];

// A round, or anything finished in its lessons: a lesson, a test, a level check (sessions, so the other device's too).
const practisedToday = (state, subject, today) => (subject === 'speak'
  && (state.history || []).some((e) => dayKey(new Date(e.ts)) === today))
  || ((((state.courses || {})[subject]) || {}).sessions || []).some((x) => x.day === today);

// The one next step of the start screen (design B, 23 Dec): { kind: 'lesson', subject, moduleId, lessonId,
// part?, started }, { kind: 'drill', subject: 'speak', drill, reason, prompt, event? } or { kind: 'done' }.
// Which subject: the one he worked in last, as long as it has a next lesson; else today's suggestion (the
// first subject not practised today that has one, else the first that has one). A course subject's next step
// is its next lesson, never a recall round or a test. Speaking's is the lesson he left, else today's drill;
// with every lesson passed and speaking done today there is nothing left to push; with one new subject left, its
// first lesson is next.
export function startNext(state, today, content, lang, now = Date.now(), modules = MODULES) {
  const subjects = SUBJECTS.filter((s) => isShown(s, modules));
  const lessons = Object.fromEntries(subjects.filter((s) => s !== 'speak').map((s) => [s, nextLessonPick(state, s, lang, today, modules)]));
  const spoken = resumeLesson(state, 'speak', modules);
  const speakLesson = spoken ? nextLessonPick(state, 'speak', lang, today, modules) : null;
  const spokeAt = Math.max(0, ...(state.history || []).map((e) => Number(e.ts) || 0));
  const worked = (s) => Math.max(lastWorkedIn(state, s, modules), s === 'speak' ? spokeAt : 0);
  // Every lesson passed, or all but those of one subject he never opened (a subject that has just come).
  const left = Object.keys(lessons).filter((s) => lessons[s]);
  const finished = !nextCourseLesson(state, 'speak', modules) && (!left.length || (left.length === 1 && !worked(left[0])));
  const drill = !speakLesson && !(finished && practisedToday(state, 'speak', today));
  const has = (s) => (s === 'speak' ? !!speakLesson || drill : !!lessons[s]);
  const open = subjects.filter(has);
  const last = subjects.filter((s) => worked(s) > 0).sort((a, b) => worked(b) - worked(a))[0];
  const subject = has(last) ? last : open.find((s) => !practisedToday(state, s, today)) || open[0];
  if (!subject) return { kind: 'done' };
  const pick = subject === 'speak' ? speakLesson : lessons[subject];
  if (pick) {
    const { moduleId, lessonId, part } = pick;
    return { kind: 'lesson', subject, moduleId, lessonId, part, started: lessonStarted(state, subject, lessonId) };
  }
  const p = todayPick(state, today, content, lang, now);
  return { kind: 'drill', subject, drill: p.prompt.drill, reason: p.reason, prompt: p.prompt, event: p.event };
}

// Has he done anything yet, anywhere? The tour is offered until then.
// A level check, passed or not, is a start too.
const checkedAnything = (state) => Object.values(state.courses || {}).some((c) => Object.keys(cleanLevelChecks(c && c.levelChecks)).length);
export const neverWorked = (state) => !(state.history || []).length && !checkedAnything(state) && SUBJECTS.every((s) => !lastWorkedIn(state, s));

// One-shot notices on home, decided once before the screen is drawn, with a
// single state update (nothing calls setState while rendering): the gentle
// broken-streak banner (once a day) and, on the start screen, the quiet line
// about what earlier work earned (v16 flair backfill, once).
export function homeNotices(state, today, { broke = false, onStart = false } = {}) {
  const ui = state.ui || {};
  const showBreak = !!broke && ui.seenBreak !== today && (state.streak || {}).count > 0;
  const owed = ui.flairNote;
  const note = onStart && owed && (owed.medals > 0 || (owed.known === true && owed.rank > 0)) ? owed : null;
  // A line that would say "0 medals" is dropped for good, not kept for a later open.
  const empty = onStart && !!ui.flairNote && !note;
  // Ken's medal stored by the backfill for earlier work: told once, on the next open of the start screen.
  const ken = onStart && ui.kenPending === true;
  if (!showBreak && !note && !ken && !empty) return { state, showBreak: false, note: null, ken: false };
  const { flairNote, kenPending, ...rest } = ui;
  const nextUi = { ...(note || ken || empty ? rest : ui), ...(showBreak ? { seenBreak: today } : {}) };
  return { state: { ...state, ui: nextUi }, showBreak, note, ken };
}
