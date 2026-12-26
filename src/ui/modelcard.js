// A model card in a lesson (design 2026-12-23): the picture of a model with the names of its parts on the front, what they
// mean on the back. A tap turns it, and turns it back; the turn is the one of the quiz cards (flipTo).
// It listens to click only: the pager eats the click that ends a drag, so a swipe never turns the card.
// Loaded with the first lesson that has one (lesson.js), like the drawings and the cards themselves.
import { h } from './dom.js';
import { flipTo, FLIP_MS } from './flashcard.js';
import { modelSvg, turnSign, drawing } from './modelshapes.js';

// Drawn once to be sure: a card that this version cannot draw is left out, and the lesson runs without it.
export function canDraw(model) {
  try { return drawing(model, 'nl')[0].length > 0; } catch { return false; }
}

// A click on one of these is theirs, never a turn.
const OWN = ['button', 'a', 'summary', 'input'];

let seq = 0;

// surface: the whole card of the deck, so that a tap anywhere on it turns. onTurn: called at every turn.
// subject: names the example. In World knowledge it is about home or leisure as often as about work.
export function modelCard(app, model, { surface, subject = '', onTurn = () => {} }) {
  const { t, lang } = app;
  const L = (l) => l[lang];
  let side = 'front';
  let turned = 0; // when the last turn began
  seq += 1;
  const id = `mc-${seq}`;

  const face = () => {
    const front = side === 'front';
    // The name is the title of both sides; a screen reader also hears which side it is, on every turn (the title gets the focus).
    const title = h('h3', { class: 'fc-title mc-title', id: `${id}-${side}`, tabindex: '-1' }, L(model.name),
      h('span', { class: 'sr' }, `: ${t(front ? 'modelFrontName' : 'modelBackName')}`));
    const sign = h('button', { type: 'button', class: 'mc-turn', 'aria-label': t(front ? 'modelTurn' : 'modelBack'), onclick: () => turn() }, turnSign());
    return h('div', { class: `fc-face mc-face mc-${side}`, role: 'group', 'aria-labelledby': `${id}-${side}` },
      h('div', { class: 'mc-top' }, title, sign),
      front ? h('div', { class: 'mc-pic' }, modelSvg(model, lang)) : [
        h('dl', { class: 'mc-parts' }, model.parts.map(([term, means]) => [h('dt', {}, L(term)), h('dd', {}, L(means))])),
        h('div', { class: 'mc-work' }, h('h4', { class: 'mc-work-title' }, t(subject === 'world' ? 'modelExample' : 'modelWork')), h('p', {}, L(model.work))),
        model.by ? h('p', { class: 'mc-by' }, L(model.by)) : null,
      ]);
  };
  function turn() {
    // One turn at a time. A quick double tap is one turn, also with less motion, where the other side is there at once.
    if (Date.now() - turned < 2 * FLIP_MS) return;
    turned = Date.now();
    side = side === 'front' ? 'back' : 'front';
    onTurn();
    const next = face();
    flipTo(host, next, { confirm: false, onShown: ({ focused }) => {
      if (!focused) next.querySelector('.fc-title').focus({ preventScroll: true });
    } });
  }

  const host = h('div', { class: 'fc mc' }, face());
  surface.addEventListener('click', (e) => {
    if (OWN.some((sel) => e.target.closest(sel))) return;
    if (typeof getSelection === 'function' && String(getSelection())) return; // the tap ended a text selection
    turn();
  });
  return host;
}
