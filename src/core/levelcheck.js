// "Dit ken ik al" (23 Dec): eight questions from the lessons of one level of a module that he has not done;
// pass and those lessons count as finished (known.js says what that means). Pure.
//
// Only Basis (1) and Werkkennis (2). The questions are the lessons' own recall questions, never the bank: that
// stays fresh for the practice test.
import { countRound, scheduleRecall, recallQuestions } from './course.js';
import { shownOrder } from './practicetest.js';
import { shuffled } from './questionkinds.js';
import { isDone, showsKnown, isStamp, CHECK_SIZE, cleanLevelChecks } from './known.js';
import { anyPart } from './micro.js';
import { levelTestId } from './testrules.js';
import { SUBJECT_BAR, topicsOf, isComing, isRetiring, placeOf } from '../content/courses/index.js';

export { CHECK_SIZE };
export const CHECK_MIN = 5;
export const CHECK_LEVELS = [1, 2];
const SESSIONS_CAP = 200;

const courseOf = (state, subject) => (((state && state.courses) || {})[subject]) || {};
const lessonsOf = (state, subject) => courseOf(state, subject).lessons || {};
const keyOf = (moduleId, level) => `${moduleId}/${level}`;
// The lesson ids of one level, with their topic.
const atLevel = (meta, level) => (topicsOf(meta) || []).map((t) => ({ topicId: t.id, lessonId: t.levels[level - 1] })).filter((x) => x.lessonId && meta.lessons.includes(x.lessonId));

// ---- Which questions can be asked without the lesson ----
// A question that points at the lesson's own material (its example, the lesson, a film, its practice text or
// exercise) cannot be answered by someone who knows the subject but never read it. Neither can the
// questions on the list below. A chart question stays: its chart comes with it.
const NEEDS = [
  /\b(the|this|that)( [\p{L}\p{N}-]+){0,3} example\b/iu,
  /\b(this|the) lesson\b(?! (for|of)\b)/i,
  /\b(the|this) (film|video|clip)\b/i,
  /\bpractice text\b/i, /[’']s text\b/i, /\b(the|your) exercise\b/i,
  /\b(het|dit|dat)( [\p{L}\p{N}-]+){0,3}[ -]voorbeeld\b/iu,
  /\b(uit|in|volgens|waarin) de les\b/i, /\bde les (noemt|gebruikt|geeft)\b/i, /\bdeze les\b/i,
  /\b(de|deze) (film|video)\b/i, /\bhet filmpje\b/i,
  /\boefentekst\b/i, /[’']s tekst\b/i, /\b(de|je) oefening\b/i,
];
// Read one by one (review, 23 Dec). A story told in full in the question itself may stay.
export const STORY_QUESTIONS = new Set([
  // a person or a project from the lesson's story
  'speak.voice.stress#r4', 'speak.voice.volume#r5', 'speak.voice.finish#r5', 'speak.voice.pause#r4', 'speak.voice.breath#r5',
  'pm.scaled.backlog#r1', 'pm.scaled.stagegate#r3', 'pm.scaled.stagegate#r6', 'pm.scaled.piplanning#r5', 'pm.scaled.longlead#r6',
  'pm.consult.independence#r5', 'pm.consult.roles#r6', 'pm.formats.session#r5', 'eng.cyber.iec62443#r4', 'eng.lines.pokayoke#r4',
  // the lesson's own set of questions
  'speak.words.spot#r3', 'pm.outside.phasequestions#r0', 'pm.outside.phasequestions#r1',
  // the lesson's exercise, or what the app measures and shows in it
  'speak.words.tone#r3', 'speak.voice.pace#r3', 'speak.voice.pace#r4', 'speak.voice.pitch#r3', 'speak.voice.pitch#r4', 'speak.voice.breath#r4',
  'speak.voice.volume#r4', 'speak.voice.finish#r2', 'speak.voice.finish#r4',
]);
export function standsAlone(q) {
  if (!q || STORY_QUESTIONS.has(q.id)) return false;
  const text = String(q.q || q.text || '');
  return !NEEDS.some((re) => re.test(text));
}

// ---- When the check is offered ----
// Basis or Werkkennis of a topic module that is open (not to come, not retiring), while that level still has a
// lesson to finish; Werkkennis only once Basis is finished in every topic. Never for a subject that is not on
// screen: a written module of a hidden subject (World knowledge) stays closed until the bar has it.
export function checkOpen(state, meta, level, bar = SUBJECT_BAR) {
  if (!meta || !bar.includes(meta.subject) || !CHECK_LEVELS.includes(level) || !topicsOf(meta) || isComing(meta) || isRetiring(meta)) return false;
  const lessons = lessonsOf(state, meta.subject);
  if (level === 2 && !topicsOf(meta).every((t) => isDone(lessons[t.levels[0]]))) return false;
  return atLevel(meta, level).some((x) => !isDone(lessons[x.lessonId]));
}
const attemptOf = (state, meta, level) => cleanLevelChecks(courseOf(state, meta.subject).levelChecks)[keyOf(meta.id, level)] || null;
export const triedToday = (state, meta, level, today) => (attemptOf(state, meta, level) || {}).day === today;

// The eligible questions per topic, from the loaded module: the lessons of this level he has not finished.
export function eligible(state, meta, level, mod) {
  const lessons = lessonsOf(state, meta.subject);
  return atLevel(meta, level).filter((x) => !isDone(lessons[x.lessonId])).map((x) => {
    const lesson = ((mod && mod.lessons) || []).find((l) => l.id === x.lessonId);
    const questions = lesson ? recallQuestions(lesson).filter(standsAlone).map((q) => ({ ...q, topic: x.topicId, lessonId: x.lessonId })) : [];
    return { ...x, questions };
  }).filter((x) => x.questions.length);
}
export const eligibleCount = (state, meta, level, mod) => eligible(state, meta, level, mod).reduce((n, x) => n + x.questions.length, 0);

// Up to eight questions, a topic at a time in turn so they are spread as evenly as possible; the ones of the
// last attempt only when nothing else is left in that topic. The same attempt draws the same set.
export function composeCheck(state, meta, level, mod) {
  const last = attemptOf(state, meta, level);
  const seed = `${keyOf(meta.id, level)}|${last ? last.n : 0}`;
  const asked = new Set(last ? last.items : []);
  const queues = shuffled(eligible(state, meta, level, mod).map((x) => x.topicId), seed);
  const byTopic = new Map(eligible(state, meta, level, mod).map((x) => {
    const byId = new Map(x.questions.map((q) => [q.id, q]));
    const order = shuffled([...byId.keys()], `${seed}|${x.topicId}`);
    return [x.topicId, [...order.filter((id) => !asked.has(id)), ...order.filter((id) => asked.has(id))].map((id) => byId.get(id))];
  }));
  const out = [];
  while (out.length < CHECK_SIZE && queues.some((t) => byTopic.get(t).length)) {
    for (const t of queues) {
      if (out.length < CHECK_SIZE && byTopic.get(t).length) out.push(byTopic.get(t).shift());
    }
  }
  return shuffled(out.map((q) => q.id), `${seed}|order`).map((id) => shownOrder(out.find((q) => q.id === id), `${seed}|${id}`));
}

// At most one wrong: 7 of 8.
export const checkPassed = (correct, total) => total >= CHECK_MIN && correct >= total - 1;

// A finished check. It counts as one round for the day streak, with no XP; the answered questions go into
// spaced review as after a lesson; the attempt is kept (one a day). Passed: every unfinished lesson of this
// level is marked known. Nothing else moves: no `passed`, no `perfect`, no lesson session, no medal or title.
export function applyCheck(state, { subject, meta, level, questions, results, sure = {}, lang }, today, now) {
  if (!checkOpen(state, meta, level) || triedToday(state, meta, level, today)) return null;
  const correct = questions.filter((q) => results[q.id] === true).length;
  const passed = checkPassed(correct, questions.length);
  const missed = questions.filter((q) => results[q.id] !== true).map((q) => ({ topicId: q.topic, lessonId: q.lessonId }))
    .filter((x, i, all) => all.findIndex((y) => y.lessonId === x.lessonId) === i);
  const prev = attemptOf(state, meta, level);
  let next = countRound(state, today, 0);
  let reviews = next.courseReviews || {};
  for (const lessonId of new Set(questions.map((q) => q.lessonId))) {
    const firstTry = Object.fromEntries(questions.filter((q) => q.lessonId === lessonId && q.id in results).map((q) => [q.id, results[q.id]]));
    reviews = scheduleRecall(reviews, { firstTry, sure, lessonId, subject, lang }, today);
  }
  const c = courseOf(next, subject);
  const lessons = { ...(c.lessons || {}) };
  if (passed) {
    for (const { lessonId } of atLevel(meta, level)) {
      const rec = lessons[lessonId] || {};
      if (isDone(rec)) continue;
      lessons[lessonId] = { ...rec, known: Math.max(now, (isStamp(rec.unknown) ? rec.unknown : 0) + 1) };
    }
  }
  const record = { day: today, n: (prev ? prev.n : 0) + 1, items: questions.map((q) => q.id) };
  next = { ...next, courseReviews: reviews, courses: { ...(next.courses || {}), [subject]: {
    ...c,
    lessons,
    levelChecks: { ...(c.levelChecks || {}), [keyOf(meta.id, level)]: record },
    sessions: [{ day: today, kind: 'known', moduleId: meta.id, correct, total: questions.length, ts: now }, ...(c.sessions || [])].slice(0, SESSIONS_CAP),
  } } };
  return { state: next, passed, correct, total: questions.length, missed };
}

// ---- Undo ----
// Offered while something at this level is marked known and nothing is built on it: no lesson of a higher level
// in this module done, marked or started, and no level test of this level or higher taken.
export function canUndo(state, meta, level) {
  if (!meta || !CHECK_LEVELS.includes(level) || !topicsOf(meta)) return false;
  const lessons = lessonsOf(state, meta.subject);
  if (!atLevel(meta, level).some((x) => showsKnown(lessons[x.lessonId]))) return false;
  const tests = courseOf(state, meta.subject).tests || {};
  const builtOn = meta.lessons.some((id) => {
    const p = placeOf(id, [meta]);
    return p && p.level > level && (isDone(lessons[id]) || anyPart(lessons[id]));
  });
  return !builtOn && ![1, 2, 3, 4].some((n) => n >= level && tests[levelTestId(meta.id, n)]);
}

// Takes the marks of this level back. Lessons he did himself are not touched; the reviews stay.
export function undoCheck(state, meta, level, now) {
  if (!canUndo(state, meta, level)) return state;
  const c = courseOf(state, meta.subject);
  const lessons = { ...c.lessons };
  for (const { lessonId } of atLevel(meta, level)) {
    const rec = lessons[lessonId];
    if (showsKnown(rec)) lessons[lessonId] = { ...rec, unknown: Math.max(now, rec.known + 1) };
  }
  return { ...state, courses: { ...state.courses, [meta.subject]: { ...c, lessons } } };
}
