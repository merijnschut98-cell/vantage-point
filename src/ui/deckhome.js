// Lesson paintings, the reviews per module and the streak flame. Every picture comes from sceneFor, so a missing painting never breaks the card.
import { h } from './dom.js';
import { flame } from './motion.js';
import { sceneFor, FALLBACK_SCENE } from '../core/scenes.js';
import { reelOn } from '../core/reel.js';
import { MODULES } from '../content/courses/index.js';
import { dueCourseQuestions, dueSession } from '../core/coursereview.js';
import { levelsDone, reviewsLeftToday } from '../core/course.js';
import { seededRng } from '../core/lesson.js';
import { isStreakAlive } from '../core/progress.js';

// A lesson's painting (the start screen, the strips and next cards): the lesson's, else the module's, else the mountain;
// when all fail the image goes (alt is empty).
export function sceneImg(cls, moduleId, lessonId, attrs = {}) {
  const chain = [...new Set([sceneFor(moduleId, lessonId), sceneFor(moduleId), FALLBACK_SCENE])];
  let n = 0;
  const img = h('img', { class: cls, src: chain[0], alt: '', width: 960, height: 640, ...attrs });
  img.addEventListener('error', () => { n += 1; if (n < chain.length) img.setAttribute('src', chain[n]); else img.hidden = true; });
  return img;
}

// Each reel module with reviews due (the back of a subject card offers them), from the review table and the index alone.
// Opening one starts a review session of that module alone, within the daily limit. `due` is the subject's due list, computed once per render.
export function shelfItems(app, subject, due = dueCourseQuestions(app.state.courseReviews || {}, app.today(), subject, app.lang)) {
  const counts = new Map();
  for (const q of due) {
    const id = moduleIdOf(q.lessonId || q.questionId);
    if (reelOn(id)) counts.set(id, (counts.get(id) || 0) + 1);
  }
  return [...counts].map(([moduleId, n]) => {
    const meta = MODULES.find((m) => m.id === moduleId);
    if (!meta) return null;
    const { done, total } = levelsDone(app.state, meta);
    return { moduleId, title: meta.title[app.lang] || meta.title.en, due: n, fraction: total ? done / total : 0, onOpen: () => app.go('due', { subject, questionIds: moduleSession(app, subject, moduleId) }) };
  }).filter(Boolean);
}

const moduleIdOf = (lessonId) => String(lessonId || '').split('.').slice(0, 2).join('.');
const seedOf = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
// The review session of one module: the subject's rules (ten at most, three lapsed, the daily limit) on its reviews.
export function moduleSession(app, subject, moduleId) {
  const own = Object.fromEntries(Object.entries(app.state.courseReviews || {}).filter(([, r]) => r && moduleIdOf(r.lesson) === moduleId));
  return dueSession(own, app.today(), subject, app.lang, seededRng(seedOf(`${app.today()}|${moduleId}`)), { left: reviewsLeftToday(app.state, subject, app.today()) });
}

// The streak with its flame; it grows once a day, the first time home draws on a day the streak went up
// (its last day is today). Nothing records the rise itself, so the day it grew is kept in localStorage.
const GREW_KEY = 'vp-flame-grew';
// True on the day the streak went up (its last day is today) and the rise has not been shown yet. `peek: true`
// reads without marking the day as shown. The level-up does not peek: it uses the day up, so home shows the flame grown.
export function streakGrewToday(app, { peek = false } = {}) {
  const s = app.state.streak || {};
  const today = app.today();
  if (!((isStreakAlive(s, today) ? s.count : 0) > 0 && s.lastDay === today)) return false;
  try {
    const ls = globalThis.localStorage;
    if (!ls) return true;
    if (ls.getItem(GREW_KEY) === today) return false;
    if (!peek) ls.setItem(GREW_KEY, today);
    return true;
  } catch { return true; }
}

export function streakFlame(app) {
  const s = app.state.streak;
  const count = isStreakAlive(s, app.today()) ? s.count : 0;
  return flame(count, { grew: streakGrewToday(app) });
}
