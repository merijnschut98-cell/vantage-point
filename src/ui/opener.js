// The level opener (v17 Task 19): a few sentences that say what changes at a
// level of a topic. Before a lesson at level 2 to 4 that he has not seen the
// opener of, Ken says it with one filled button that starts the lesson (with the
// guide off the same card shows without him). The module page reads the same
// texts again under "What you learn here" (pathmap.js).
import { h } from './dom.js';
import { guide, statusModel, statusLine } from './guide.js';
import { dueFor } from './flairui.js';

const levelName = (t, level) => t(`level_${level}`);

// Before the lesson's first step. `onBegin` marks it seen and starts the lesson.
export function openerCard(app, { subject, level, text, onBegin }) {
  const t = app.t;
  const status = statusModel({ due: dueFor(app, subject) });
  const figure = guide(app.state, { mood: 'idle', size: 72 });
  const title = h('h2', { class: 'opener-title', id: 'opener-title', tabindex: '-1' }, t('openerChanges', levelName(t, level)));
  const begin = h('button', { type: 'button', class: 'btn btn-primary btn-big opener-begin', onclick: onBegin }, t('openerBegin'));
  const body = figure
    // Ken beside the title; his bubble holds the text.
    ? h('div', { class: 'guide-intro opener-guide', 'data-mood': 'idle', 'data-status': status.status },
      figure,
      h('div', { class: 'guide-intro-text' }, title, h('p', { class: 'bubble guide-say opener-text' }, text), h('span', { class: 'sr' }, statusLine(t, status))))
    : h('div', { class: 'opener-plain' }, title, h('p', { class: 'opener-text' }, text));
  return [h('section', { class: 'card opener-card', 'aria-labelledby': 'opener-title' }, body), begin];
}
