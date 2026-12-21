// The level-up moment (deck Task 9): shown once per module, after the last lesson's done view and before the
// module screen. A painting, Ken rising, the XP counted up, the streak flame, one chunky button on.
import { h } from './dom.js';
import { guide } from './guide.js';
import { countUp, flame } from './motion.js';
import { sceneFor } from '../core/scenes.js';
import { streakGrewToday } from './deckhome.js';
import { reelOn } from '../core/reel.js';
import { nextLesson } from '../core/course.js';
import { hasBank } from '../content/courses/index.js';
import { finalTestId } from '../core/testrules.js';
import { specOf, testStatus } from '../core/practicetest.js';

export const levelUpSeen = (state, moduleId) => !!(state && state.ui && state.ui.levelUpSeen && state.ui.levelUpSeen[moduleId] === true);
export const markLevelUpSeen = (state, moduleId) => ({ ...state, ui: { ...(state.ui || {}), levelUpSeen: { ...((state.ui || {}).levelUpSeen || {}), [moduleId]: true } } });

export function levelUp(app, { moduleId, title = '', level = '', line = '', xp = 0, lessons = 0, streak = 0, streakGrew = false, onNext, onTest } = {}) {
  const t = app.t;
  const wolf = guide(app.state, { mood: 'howl', size: 128, motion: 'rise' });
  const num = h('b', { class: 'levelup-xp-n mono' }, '0');
  countUp(num, lessons || xp);
  const heading = h('h2', { class: 'levelup-title', tabindex: '-1' }, title);
  const el = h('section', { class: 'levelup' },
    h('div', { class: 'levelup-hero' },
      h('img', { class: 'zoom levelup-scene', src: sceneFor(moduleId), alt: '', draggable: 'false' }),
      wolf ? h('div', { class: 'levelup-wolf' }, wolf) : null),
    h('div', { class: 'levelup-body' },
      h('p', { class: 'levelup-done muted' }, t('levelDone')),
      heading,
      level ? h('p', { class: 'levelup-level' }, level) : null,
      line ? h('p', { class: 'levelup-line' }, line) : null,
      h('div', { class: 'levelup-stats' },
        h('p', { class: 'levelup-xp' }, num, lessons ? ` ${t('levelLessons')}` : ' XP ', lessons ? null : h('span', { class: 'muted' }, t('levelXp'))),
        streak > 0 ? h('p', { class: 'levelup-streak' }, flame(streak, { grew: streakGrew }), ' ', h('span', { class: 'muted' }, t('levelStreak'))) : null),
      h('button', { class: 'btn btn-chunky', onclick: onNext }, t('reelNext')),
      onTest ? h('button', { class: 'btn btn-chunky btn-ghost levelup-test', onclick: onTest }, t('levelTest')) : null));
  el.focusTarget = heading;
  return el;
}

// For the lesson's done view: null when this finish is not the level-up (module not in the reel, lessons left,
// or seen before); else { wrap(fn) } where wrap(fn) is what a button calls: it shows the level-up once, then runs fn.
export function levelUpStep(app, { meta, subject, moduleId, params = {}, lesson = {}, show, exitFrom }) {
  if (!meta || !reelOn(moduleId) || nextLesson(app.state, meta) || levelUpSeen(app.state, moduleId)) return null;
  const lang = app.lang;
  return {
    wrap: (fn) => () => {
      const st = app.state;
      const passed = ((((st.courses || {})[subject]) || {}).lessons) || {};
      const n = meta.lessons.filter((id) => passed[id] && passed[id].passed).length;
      const testId = finalTestId(moduleId);
      const testOpen = hasBank(moduleId) && testStatus(st, meta, specOf(meta, testId)).open;
      const s = st.streak || {};
      app.setState(markLevelUpSeen(app.state, moduleId));
      const after = () => fn();
      const view = levelUp(app, {
        moduleId, title: meta.title[lang] || meta.title.en, line: lesson.gist || '',
        lessons: n, streak: s.count || 0, streakGrew: streakGrewToday(app, { peek: true }),
        onNext: after,
        onTest: testOpen ? () => app.go('test', { subject, moduleId, testId, from: params.from }) : null,
      });
      show(view);
      try { window.scrollTo(0, 0); view.focusTarget.focus(); } catch { /* no layout here */ }
    },
  };
}
