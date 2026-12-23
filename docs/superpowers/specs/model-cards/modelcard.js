// One model card: the drawing on the front, the meaning on the back. A tap turns it, and turns it back.
// The turn is the one of the quiz cards (src/ui/flashcard.js): the front goes edge on, the back comes in, 225 ms each.
// Nothing waits for animationend, and nothing is stored.
import { modelSvg } from './shapes.js';

export const HALF_MS = 225;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const TXT = {
  turn: { nl: 'Draai om: wat betekent het?', en: 'Turn over: what does it mean?' },
  back: { nl: 'Terug naar de tekening', en: 'Back to the drawing' },
  work: { nl: 'Op je werk', en: 'At work' },
};
let seq = 0;

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text; // text never goes through innerHTML
  return node;
}

export function modelCard(model, lang) {
  const L = (l) => l[lang] || l.en;
  const host = el('div', 'fc mc');
  let side = 'front';
  let busy = false;
  seq += 1;
  const id = `mc-${seq}`;

  const button = (label) => {
    const b = el('button', 'fc-turn mc-turn');
    b.type = 'button';
    const ns = 'http://www.w3.org/2000/svg';
    const ico = document.createElementNS(ns, 'svg');
    ico.setAttribute('viewBox', '0 0 24 24');
    ico.setAttribute('class', 'mc-ico');
    ico.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M4 12c0-3 3.6-5 8-5s8 2 8 5-3.6 5-8 5M15 14l-3 3 3 3');
    ico.append(p);
    b.append(ico, document.createTextNode(label));
    b.addEventListener('click', (e) => { e.stopPropagation(); turn(true); });
    return b;
  };

  function face(which) {
    const f = el('div', `fc-face mc-face mc-${which}`);
    const title = el('h2', 'fc-title mc-title', L(model.name));
    title.id = `${id}-${which}`;
    title.tabIndex = -1;
    f.setAttribute('role', 'group');
    f.setAttribute('aria-labelledby', title.id);
    if (which === 'front') {
      const pic = el('div', 'mc-pic');
      pic.innerHTML = modelSvg(model, lang); // our own drawing from our own data; every label is escaped in shapes.js
      f.append(title, pic, button(L(TXT.turn)));
    } else {
      const dl = el('dl', 'mc-parts');
      for (const [term, means] of model.parts) dl.append(el('dt', '', L(term)), el('dd', '', L(means)));
      const work = el('div', 'mc-work');
      work.append(el('h3', 'mc-work-title', L(TXT.work)), el('p', '', L(model.work)));
      f.append(title, dl, work, el('p', 'mc-by', L(model.by)), button(L(TXT.back)));
    }
    return f;
  }

  function show(cls, focus) {
    const f = face(side);
    f.classList.add(cls);
    host.replaceChildren(f);
    const scroller = host.closest('.reel-card');
    if (scroller) scroller.scrollTop = 0;
    if (focus) f.querySelector('.mc-title').focus({ preventScroll: true });
    busy = false;
  }
  function turn(focus) {
    if (busy) return;
    busy = true;
    side = side === 'front' ? 'back' : 'front';
    if (reduced()) { show('fc-fade', focus); return; }
    host.firstChild.classList.add('fc-out');
    setTimeout(() => show('fc-in', focus), HALF_MS);
  }

  host.append(face('front'));
  // A tap anywhere on the card turns it too. The pager swallows the click that ends a swipe, and a text selection is no tap.
  host.addEventListener('click', () => { if (!String(getSelection())) turn(false); });
  return host;
}
