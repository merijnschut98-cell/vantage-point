// Where you stand in a subject: the lessons passed of all of them (the count in the head of the subject page) and the
// lowest level that still has one open.
import { MODULES, topicsOf, isComing, lessonTotal } from '../content/courses/index.js';
import { isDone } from '../core/known.js';

const passedOf = (state, subject) => (((state && state.courses) || {})[subject] || { lessons: {} }).lessons || {};

// Pure. level: 0 to 3, the lowest level (Basis to Expert) in which the subject still has an unpassed
// lesson, or 3 when everything is passed. Lessons of modules without topics count towards the totals only.
// Lessons still to be written count in the total, and a module still to come is open at every level.
export function standing(state, subject, modules = MODULES) {
  const lessons = passedOf(state, subject);
  const done = (id) => isDone(lessons[id]);
  const mine = modules.filter((m) => m.subject === subject);
  const all = mine.flatMap((m) => m.lessons);
  let level = 3;
  for (let i = 0; i < 4; i++) {
    const open = mine.some((m) => isComing(m) || (topicsOf(m) || []).some((tp) => tp.levels[i] && !done(tp.levels[i])));
    if (open) { level = i; break; }
  }
  return { level, lessonsDone: all.filter(done).length, lessonsTotal: mine.reduce((n, m) => n + lessonTotal(m), 0) };
}
