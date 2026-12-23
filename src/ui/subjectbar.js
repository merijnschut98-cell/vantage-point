import { h } from './dom.js';
import { ico } from './icons.js';
import { MODULES, shownSubjects } from '../content/courses/index.js';

// Subject -> icon name in icons.js.
export const SUBJECT_TABS = [['speak', 'mic'], ['eng', 'cog'], ['pm', 'route'], ['perf', 'gauge']];

// Speaking always; a course subject once it has a module.
export const shownTabs = (modules = MODULES) => {
  const shown = shownSubjects(modules);
  return SUBJECT_TABS.filter(([id]) => id === 'speak' || shown.includes(id));
};

// Four subjects; the choice is remembered in ui.subject. On Progress the bar
// switches the view and stays on that screen (from the overview it shows speaking).
export function subjectBar(app, screen = 'home') {
  const t = app.t;
  const cur = app.subject === 'start' ? 'speak' : app.subject;
  const tabs = shownTabs().map(([id, icon]) => h('button', {
    class: `subject-tab${cur === id ? ' on' : ''}`,
    'aria-pressed': cur === id ? 'true' : 'false',
    onclick: () => { if (cur !== id) app.setSubject(id, screen); },
  }, ico(icon), h('span', {}, t(`subject_${id}`))));
  // In pairs: where the four words do not fit one row (large text), the bar breaks into two rows of two.
  return h('nav', { class: 'subject-bar', 'aria-label': t('subjectsLabel') },
    [tabs.slice(0, 2), tabs.slice(2)].map((pair) => h('div', { class: 'subject-pair' }, pair)));
}
