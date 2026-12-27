// The level opener (v17 Task 19): a few sentences that say what changes at a level of a topic. Before a lesson at level 2
// to 4 that he has not seen the opener of, Ken says it on card 0 of the lesson's deck (with the guide off the same card
// shows without him): a swipe or the small arrow begins. A lesson without micro lessons has no deck of its own, so it
// gets a deck of this one card. The module page reads the same texts again under "What you learn here" (pathmap.js).
import { h } from './dom.js';
import { ico } from './icons.js';
import { guide, statusModel, statusLine, swipeSeen, markSwipeSeen } from './guide.js';
import { dueFor } from './flairui.js';
import { reelPager } from './reelpager.js';

const levelName = (t, level) => t(`level_${level}`);

// What stands on the card: the heading and the text, with Ken when the guide is on.
export function openerCard(app, { subject, level, text }) {
  const t = app.t;
  const status = statusModel({ due: dueFor(app, subject) });
  const figure = guide(app.state, { mood: 'idle', size: 72 });
  const title = h('h2', { class: 'opener-title', id: 'opener-title', tabindex: '-1' }, t('openerChanges', levelName(t, level)));
  return figure
    // Ken beside the title; his bubble holds the text.
    ? h('div', { class: 'guide-intro opener-guide', 'data-mood': 'idle', 'data-status': status.status },
      figure,
      h('div', { class: 'guide-intro-text' }, title, h('p', { class: 'bubble guide-say opener-text' }, text), h('span', { class: 'sr' }, statusLine(t, status))))
    : h('div', { class: 'opener-plain' }, title, h('p', { class: 'opener-text' }, text));
}

// The deck of one card, for a lesson that is not a deck. onBegin() once, by a swipe, a key or the arrow.
export function openerDeck(app, { subject, level, text, surface, onBegin }) {
  const t = app.t;
  let gone = false;
  const begin = () => { if (gone) return; gone = true; pager.destroy(); onBegin(); };
  const pager = reelPager(app, {
    axis: 'x',
    surface,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    beforeNext: () => { begin(); return true; },
  });
  const card = h('section', { class: 'card opener-card', tabindex: '-1', 'aria-labelledby': 'opener-title' },
    openerCard(app, { subject, level, text }),
    h('div', { class: 'reel-row' }, h('button', { type: 'button', class: 'btn btn-quiet reel-next', 'aria-label': t('reelNextCard'), onclick: begin }, ico('chevron-right'))));
  pager.add(card);
  return { el: pager.el, card, stop: () => { gone = true; pager.destroy(); } };
}
