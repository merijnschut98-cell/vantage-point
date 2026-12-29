// The level-up moment (deck Task 9): shown once per module, after the last lesson's done view and before the
// module screen. A painting, Ken rising, the XP counted up, the streak flame, one chunky button on.
import { h } from './dom.js';
import { isDone } from '../core/known.js';
import { guide } from './guide.js';
import { countUp, flame } from './motion.js';
import { sceneFor, SCENES } from '../core/scenes.js';
import { streakGrewToday } from './deckhome.js';
import { reelOn } from '../core/reel.js';
import { nextLesson } from '../core/course.js';
import { hasBank, metaOf, isRetiring } from '../content/courses/index.js';
import { finalTestId } from '../core/testrules.js';
import { specOf, testStatus } from '../core/practicetest.js';

export const levelUpSeen = (state, moduleId) => !!(state && state.ui && state.ui.levelUpSeen && state.ui.levelUpSeen[moduleId] === true);
// Pending: the module's level was reached and the moment has not been shown yet (device only, like levelUpSeen).
export const levelUpPending = (state, moduleId) => !!(state && state.ui && state.ui.levelUpPending && state.ui.levelUpPending[moduleId] === true);
const withoutPending = (ui, moduleId) => {
  const { [moduleId]: _gone, ...rest } = ui.levelUpPending || {};
  const { levelUpPending: _all, ...out } = ui;
  return Object.keys(rest).length ? { ...out, levelUpPending: rest } : out;
};
// Seen also ends pending: the moment shows once, wherever it shows.
export const markLevelUpSeen = (state, moduleId) => {
  const ui = withoutPending(state.ui || {}, moduleId);
  return { ...state, ui: { ...ui, levelUpSeen: { ...(ui.levelUpSeen || {}), [moduleId]: true } } };
};
export const markLevelUpPending = (state, moduleId) => ({ ...state, ui: { ...(state.ui || {}), levelUpPending: { ...((state.ui || {}).levelUpPending || {}), [moduleId]: true } } });

const recordOf = (state, subject, lessonId) => (((((state || {}).courses || {})[subject]) || {}).lessons || {})[lessonId];
const passedIn = (state, subject, lessonId) => !!(recordOf(state, subject, lessonId) || {}).passed;
// The state change that reaches the level: this answer passed the module's last open lesson. Then the level-up
// is pending; else `after` comes back unchanged. A retake (the lesson was passed before) never makes it pending.
export function noteLevelUp(before, after, { meta, moduleId, lessonId }) {
  if (!meta || !reelOn(moduleId) || levelUpSeen(after, moduleId) || levelUpPending(after, moduleId)) return after;
  // A lesson he had marked as known was already done: doing it later reaches nothing new.
  if (isDone(recordOf(before, meta.subject, lessonId)) || !passedIn(after, meta.subject, lessonId) || nextLesson(after, meta)) return after;
  return markLevelUpPending(after, moduleId);
}

// The same for a level check that finished the module's last open lessons.
export function noteLevelReached(before, after, meta) {
  if (!reelOn(meta.id) || isRetiring(meta) || levelUpSeen(after, meta.id) || levelUpPending(after, meta.id)) return after;
  return nextLesson(before, meta) && !nextLesson(after, meta) ? markLevelUpPending(after, meta.id) : after;
}

// The first module whose level-up is still pending (and still in the reel), or null.
export function pendingLevelUp(state) {
  const all = ((state || {}).ui || {}).levelUpPending || {};
  return Object.keys(all).find((id) => all[id] === true && reelOn(id) && metaOf(id)) || null;
}

export function levelUp(app, { moduleId, scene = sceneFor(moduleId), title = '', level = '', line = '', xp = 0, lessons = 0, streak = 0, streakGrew = false, sober = false, onNext, onTest } = {}) {
  const t = app.t;
  const wolf = guide(app.state, { mood: 'howl', size: 128, motion: 'rise', sober });
  const num = h('b', { class: 'levelup-xp-n mono' }, '0');
  countUp(num, lessons || xp);
  const heading = h('h2', { class: 'levelup-title', tabindex: '-1' }, title);
  const el = h('section', { class: 'levelup' },
    h('div', { class: 'levelup-hero' },
      h('img', { class: 'zoom levelup-scene', src: scene, alt: '', draggable: 'false' }),
      wolf ? h('div', { class: 'levelup-wolf' }, wolf) : null),
    h('div', { class: 'levelup-body' },
      h('p', { class: 'levelup-done muted' }, t('levelDone')),
      heading,
      level ? h('p', { class: 'levelup-level' }, level) : null,
      line ? h('p', { class: 'levelup-line' }, line) : null,
      h('div', { class: 'levelup-stats' },
        h('p', { class: 'levelup-xp' }, num, lessons ? ` ${t('levelLessons')}` : ' XP ', lessons ? null : h('span', { class: 'muted' }, t('levelXp'))),
        streak > 0 ? h('p', { class: 'levelup-streak' }, flame(streak, { grew: streakGrew && !sober }), ' ', h('span', { class: 'muted' }, t('levelStreak'))) : null),
      h('button', { class: 'btn btn-chunky', onclick: onNext }, t('reelNext')),
      onTest ? h('button', { class: 'btn btn-chunky btn-ghost levelup-test', onclick: onTest }, t('levelTest')) : null));
  el.focusTarget = heading;
  return el;
}

// The module's painting: the finishing lesson's own, else its last lesson with one (modules have no key of their own yet).
const has = (id) => typeof id === 'string' && Object.hasOwn(SCENES, id);
export const moduleScene = (meta, lessonId) => sceneFor(meta.id, has(lessonId) ? lessonId : [...meta.lessons].reverse().find(has));

// The moment for a module, built and marked seen (pending ends). onNext: where its Verder goes.
function levelUpFor(app, { meta, subject, moduleId, lessonId = null, line = '', params = {}, sober = false, onNext }) {
  const st = app.state;
  const n = meta.lessons.filter((id) => isDone(recordOf(st, subject, id))).length;
  const testId = finalTestId(moduleId);
  const testOpen = hasBank(moduleId) && testStatus(st, meta, specOf(meta, testId)).open;
  const s = st.streak || {};
  app.setState(markLevelUpSeen(app.state, moduleId));
  return levelUp(app, {
    moduleId, scene: moduleScene(meta, lessonId), title: meta.title[app.lang] || meta.title.en, line,
    lessons: n, streak: s.count || 0, streakGrew: streakGrewToday(app), sober,
    onNext,
    onTest: testOpen ? () => app.go('test', { subject, moduleId, testId, from: params.from }) : null,
  });
}

const focusView = (view) => { try { window.scrollTo(0, 0); view.focusTarget.focus(); } catch { /* no layout here */ } };

// For the lesson's done view: null unless this lesson visit reached the module's level (`reached`) and the moment
// is still pending; else { wrap(fn) } where wrap(fn) is what a button calls: it shows the level-up once, then runs fn.
// Left any other way (the cross, back, the app closed) it stays pending and the next home visit shows it.
export function levelUpStep(app, { meta, subject, moduleId, params = {}, lesson = {}, show, reached = false }) {
  if (!meta || isRetiring(meta) || !reached || !reelOn(moduleId) || !levelUpPending(app.state, moduleId)) return null;
  return {
    wrap: (fn) => () => {
      if (!levelUpPending(app.state, moduleId)) { fn(); return; }
      const view = levelUpFor(app, { meta, subject, moduleId, lessonId: lesson.id, line: lesson.gist || '', params, sober: lesson.sober === true, onNext: () => fn() });
      show(view);
      focusView(view);
    },
  };
}

// The module whose level-up came from a sober lesson (core/micro.js isSober) in this visit to the app: left by its
// cross, the moment on home stays calm too. Kept in memory only; nothing is stored for it.
let soberModule = null;
export const noteSoberLevel = (moduleId) => { soberModule = moduleId; };

// Home: a level-up left pending shows once, in place of the home; its Verder draws the home. True when shown.
export function levelUpAtHome(app, root) {
  const moduleId = pendingLevelUp(app.state);
  if (!moduleId) return false;
  const meta = metaOf(moduleId);
  const view = levelUpFor(app, { meta, subject: meta.subject, moduleId, sober: soberModule === moduleId, onNext: () => app.go('home') });
  root.append(h('main', { class: 'screen levelup-home' }, view));
  focusView(view);
  return true;
}
