// The look back (Look Task 8, spec decisions 12 and 13): once every lesson of a level is
// passed in a module, its level test opens and a sheet says so once. Passing the first level
// test earns Ken's name medal. Pure. The list of shown sheets is device-only: state.ui.lookBack
// is a list of "<moduleId>:<level>"; an old state without it reads as an empty list.
import { MODULES, banked, topicsOf } from '../content/courses/index.js';
import { levelTests } from './testrules.js';

const keyOf = (moduleId, level) => `${moduleId}:${level}`;
const shownList = (state) => {
  const l = state && state.ui && state.ui.lookBack;
  return Array.isArray(l) ? l.filter((x) => typeof x === 'string') : [];
};

// Level tests that are open, never tried (an old learner who already took one has looked back
// without a sheet) and whose sheet has not been shown. A module without a bank has no test.
// The sheet looks back over work he did: a level he only marked as known ("Dit ken ik al") gives none.
const didLevel = (state, meta, level) => {
  const lessons = (((state && state.courses) || {})[meta.subject] || {}).lessons || {};
  return topicsOf(meta).every((t) => !!(lessons[t.levels[level - 1]] || {}).passed);
};

export function newLookBacks(state, modules = MODULES) {
  const shown = new Set(shownList(state));
  return modules.filter((m) => banked(m)).flatMap((m) => levelTests(state, m)
    .filter((s) => s.open && !s.record && !shown.has(keyOf(m.id, s.level)) && didLevel(state, m, s.level))
    .map((s) => ({ moduleId: m.id, level: s.level })));
}

export function markLookBack(state, moduleId, level) {
  const list = shownList(state);
  const key = keyOf(moduleId, level);
  if (list.includes(key)) return state;
  return { ...state, ui: { ...(state.ui || {}), lookBack: [...list, key].slice(-400) } };
}

// Ken's medal: true once any level test of any module is passed.
export const kenMedalEarned = (state, modules = MODULES) => modules.some((m) => levelTests(state, m).some((s) => s.passed));
