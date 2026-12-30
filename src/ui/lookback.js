// The look back sheet (Look Task 8, spec decision 12): shown once on the module screen when a
// level test opens. Ken from behind looks out, one line says where the learner stands, one
// primary button goes to the test and one quiet button puts it off. With the guide off there is
// no picture and nothing is left where he stood.
import { h } from './dom.js';
import { guide } from './guide.js';

export function lookBackSheet(app, { moduleId, level, onOpen, onLater }) {
  const t = app.t;
  const wolf = guide(app.state, { mood: 'view', size: 124 });
  return h('section', { class: 'look-back card', role: 'region', 'aria-label': t('lookBackSheet'), 'data-module': moduleId, 'data-level': String(level) },
    wolf ? h('div', { class: 'look-back-wolf' }, wolf) : null,
    h('div', { class: 'look-back-body' },
      h('p', { class: 'look-back-level' }, t(`level_${level}`)),
      h('p', { class: 'look-back-line' }, t('lookBackLine')),
      h('div', { class: 'look-back-actions' },
        h('button', { class: 'btn btn-primary look-back-open', onclick: () => onOpen() }, t('lookBackOpen')),
        h('button', { class: 'btn btn-quiet look-back-later', onclick: () => onLater() }, t('partLater')))));
}
