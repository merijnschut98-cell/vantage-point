// The level opener (v17 Task 19): a few sentences that say what changes at a level of a topic. Before a lesson at level 2
// to 4 that he has not seen the opener of, Ken says it on card 0 of the lesson's deck (with the guide off the same card
// shows without him): a swipe or the small arrow begins. The module page reads the same texts again under "What you learn here" (pathmap.js).
import { h } from './dom.js';
import { guide, statusModel, statusLine } from './guide.js';
import { dueFor } from './flairui.js';

const levelName = (t, level) => t(`level_${level}`);

// What stands on the card: the heading and the text, with Ken when the guide is on.
export function openerCard(app, { subject, level, text, sober = false }) {
  const t = app.t;
  const status = statusModel({ due: dueFor(app, subject) });
  const figure = guide(app.state, { mood: 'idle', size: 72, sober });
  const title = h('h2', { class: 'opener-title', id: 'opener-title', tabindex: '-1' }, t('openerChanges', levelName(t, level)));
  return figure
    // Ken beside the title; his bubble holds the text.
    ? h('div', { class: 'guide-intro opener-guide', 'data-mood': 'idle', 'data-status': status.status },
      figure,
      h('div', { class: 'guide-intro-text' }, title, h('p', { class: 'bubble guide-say opener-text' }, text), h('span', { class: 'sr' }, statusLine(t, status))))
    : h('div', { class: 'opener-plain' }, title, h('p', { class: 'opener-text' }, text));
}
