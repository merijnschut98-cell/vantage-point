// The cheat sheet on screen (design docs/superpowers/specs/2026-12-24-cheat-sheet-design.md): a short stack of cards,
// the core of the module first and then one card per topic. A swipe goes to the next or previous card, a tap turns a
// topic card. A back may name a model card, which opens on a sheet from below. It only reads: nothing is stored, answered or counted. Every string goes in as text.
import { h } from './dom.js';
import { ico } from './icons.js';
import { reelPager } from './reelpager.js';
import { flipTo, FLIP_MS } from './flashcard.js';
import { swipeSeen } from './guide.js';
import { metaOf, loadSheet, loadModels } from '../content/courses/index.js';
import { sheetCards } from '../core/sheet.js';
import { FROM_MODULE } from '../core/moduleexit.js';

// A click on one of these is theirs, never a turn.
const OWN = ['button', 'a', 'summary', 'input'];

let tries = 0; // a sheet file that failed to load is asked for under another address

export function renderSheet(app, { subject, moduleId, topicId } = {}, root) {
  const t = app.t;
  const meta = metaOf(moduleId);
  let pager = null;
  let dead = false;
  let models = null; // { cards, ui }: the model cards and the code that draws them, when a card names one
  let modal = null; // the open model card: { el, close }
  let shownHint = false; // he has swiped here: the hint is not repeated (nothing is stored)
  const leave = () => app.go('module', { subject: meta.subject, moduleId: meta.id });
  const onKey = (e) => { if (e.key !== 'Escape' || e.defaultPrevented) return; if (modal) modal.close(); else leave(); };
  const stop = () => {
    dead = true;
    if (typeof window.removeEventListener === 'function') window.removeEventListener('resize', measure);
    document.removeEventListener('keydown', onKey);
    if (modal) modal.close();
    if (pager) pager.destroy();
    pager = null;
  };
  stop.ready = Promise.resolve();
  if (!meta) { app.go('home'); return stop; }

  const see = h('span', { class: 'sheet-count-see', 'aria-hidden': 'true' });
  const said = h('span', { class: 'sr' });
  const header = h('header', { class: 'sheet-head' },
    h('button', { type: 'button', class: 'icon-btn sheet-close', 'data-back': '', 'aria-label': t('close'), onclick: leave }, ico('x')),
    h('h1', { class: 'sheet-names', tabindex: '-1' }, h('span', { class: 'sheet-kind' }, t('sheet')), h('span', { class: 'sr' }, ': '), h('span', { class: 'sheet-module' }, meta.title[app.lang] || meta.title.en)),
    h('p', { class: 'sheet-count' }, see, said));
  const main = h('main', { class: 'screen sheet-screen' }, header);
  root.append(main);
  // This file loads after app.go has looked for a heading to focus.
  const name = header.querySelector('h1');
  if (name && typeof name.focus === 'function') name.focus({ preventScroll: true });
  document.addEventListener('keydown', onKey);

  // The card fills the screen under the header, also after the phone is turned (the name may wrap).
  function measure() {
    if (!pager || typeof pager.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0))}px`);
  }

  const failed = () => {
    main.append(h('p', { class: 'note' }, t('loadError')), h('button', { type: 'button', class: 'btn btn-primary', onclick: () => app.go('sheet', { subject, moduleId, topicId }) }, t('retry')));
  };

  stop.ready = Promise.resolve().then(() => (app.loadSheet || loadSheet)(meta.id, tries)).then(async (sheet) => {
    if (dead) return;
    if (!sheet) { leave(); return; } // no sheet for this module: an old or made-up link
    const cards = sheetCards(sheet, meta, app.state, app.lang);
    models = cards.some((c) => c.model) ? await modelCards() : null;
    if (dead) return;
    // A card this version cannot draw is not named; without the card files the sheet stands without the line.
    for (const c of cards) if (c.model && !(models && models.ui.canDraw(models.cards[c.model]))) c.model = null;
    const n = cards.length;
    const showCount = (i) => { see.textContent = `${i + 1} / ${n}`; said.textContent = t('sheetCount', i + 1, n); };
    main.className = 'screen lesson reel-on room sheet-screen';
    pager = reelPager(app, {
      axis: 'x', surface: root,
      tip: { text: t('deckSwipe'), due: () => !shownHint && !swipeSeen(app.state), done: () => { shownHint = true; } },
      onEnter: (i) => {
        showCount(i);
        const card = pager.el.querySelectorAll('.sheet-card').item(i);
        if (card && typeof card.focus === 'function') card.focus({ preventScroll: true });
      },
    });
    cards.forEach((c, i) => pager.add(c.kind === 'core' ? coreCard(c, i, n) : topicCard(c, i, n)));
    const at = Math.max(0, cards.findIndex((c) => c.topicId === topicId));
    pager.go(at, { instant: true });
    showCount(at);
    main.append(pager.el);
    measure();
    if (typeof window.addEventListener === 'function') window.addEventListener('resize', measure);
  }).catch(() => {
    tries += 1;
    if (!dead) failed();
  });
  return stop;

  async function modelCards() {
    try {
      const [cards, ui] = await Promise.all([(app.loadModels || loadModels)(meta.id), import('./modelcard.js')]);
      return { cards, ui };
    } catch { return null; }
  }

  // The model card on a sheet from below (design of the model cards, "a later lesson that uses the model"). It is a
  // modal: the phone's back presses its cross, and he is on the same card again. It lies outside the screen, so no
  // swipe or key on it reaches the stack behind.
  function openModel(modelId, opener) {
    if (modal) return;
    const close = () => {
      modal.el.remove();
      modal = null;
      if (!dead && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    };
    const cross = h('button', { type: 'button', class: 'icon-btn sheet-model-close', 'data-back': '', 'aria-label': t('close'), onclick: () => close() }, ico('x'));
    const box = h('div', { class: 'badge-sheet sheet-model-box', role: 'dialog', 'aria-modal': 'true', tabindex: '-1', 'aria-label': models.cards[modelId].name[app.lang] }, cross);
    box.append(models.ui.modelCard(app, models.cards[modelId], { surface: box, subject: meta.subject, onTurn: () => { box.scrollTop = 0; } }));
    const overlay = h('div', {
      class: 'badge-sheet-overlay',
      onclick: (e) => { if (e.target === e.currentTarget) close(); },
      onkeydown: (e) => {
        e.stopPropagation?.(); // the arrow keys would page the stack behind
        if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') {
          e.preventDefault();
          const stops = [...box.querySelectorAll('button')];
          stops[(stops.indexOf(document.activeElement) + (e.shiftKey ? stops.length - 1 : 1) + stops.length) % stops.length]?.focus();
        }
      },
    }, box);
    modal = { el: overlay, close };
    document.body.append(overlay);
    const title = box.querySelector('.fc-title');
    if (title && typeof title.focus === 'function') title.focus({ preventScroll: true });
  }

  // The row of the lesson cards: two small arrows; swiping is the main way.
  function arrows(i, n) {
    return h('div', { class: 'reel-row' },
      i > 0 ? h('button', { type: 'button', class: 'btn btn-quiet reel-prev', 'aria-label': t('reelPrevCard'), onclick: () => pager.prev() }, ico('chevron-left')) : null,
      i < n - 1 ? h('button', { type: 'button', class: 'btn btn-quiet reel-next', 'aria-label': t('reelNextCard'), onclick: () => pager.next() }, ico('chevron-right')) : null);
  }

  function coreCard(c, i, n) {
    return h('section', { class: 'card sheet-card sheet-core', tabindex: '-1', 'aria-label': t('sheetCore') },
      h('h2', { class: 'sheet-h sheet-h-core' }, t('sheetCore')),
      h('div', { class: 'sheet-lines' }, c.lines.map((line, k) => h('button', { type: 'button', class: 'sheet-line', onclick: () => pager.go(k + 1) },
        h('span', { class: 'sheet-lab' }, line.title),
        h('span', { class: line.open ? 'sheet-rule' : 'sheet-rule sheet-closed' }, line.open ? line.text : t('sheetAfter'))))),
      arrows(i, n));
  }

  function topicCard(c, i, n) {
    let side = 'front';
    let turned = 0; // when the last turn began
    const face = () => {
      const front = side === 'front';
      const sign = c.open ? h('button', { type: 'button', class: 'sheet-turn', 'aria-label': t(front ? 'sheetTurn' : 'sheetFront'), onclick: () => turn() }, ico('repeat')) : null;
      const head = h('div', { class: 'sheet-top' }, h('h2', { class: 'sheet-h fc-title', tabindex: '-1' }, c.title), sign);
      const label = (text, cls = '') => h('p', { class: `sheet-lab${cls}` }, text);
      const ask = () => [label(t('sheetAsk')), h('p', { class: 'sheet-ask' }, c.ask)];
      let body;
      if (!c.open) {
        body = [...ask(), h('p', { class: 'sheet-locked' }, t('sheetLocked')),
          h('button', { type: 'button', class: 'sheet-tolesson', onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: c.nextLesson, from: FROM_MODULE }) }, t('sheetToLesson'), ico('chevron-right'))];
      } else if (front) {
        body = [h('p', { class: 'sheet-rule sheet-lead' }, c.core), ...ask(), ...(c.num ? [label(t('sheetNum')), h('p', { class: 'sheet-num' }, c.num)] : [])];
      } else {
        body = [label(t('sheetWarn'), ' sheet-lab-warn'), h('p', { class: 'sheet-num' }, c.warn),
          label(t('sheetTerms')),
          h('dl', { class: 'sheet-terms' }, c.terms.map((x) => h('div', {},
            h('dt', {}, x.term, x.en ? [' ', h('span', { class: 'sheet-en', lang: 'en' }, `· ${x.en}`)] : null),
            h('dd', {}, x.def)))),
          c.model ? h('button', { type: 'button', class: 'sheet-model', onclick: (e) => openModel(c.model, e.currentTarget) }, t('sheetModel', models.cards[c.model].name[app.lang]), ico('chevron-right')) : null];
      }
      return h('div', { class: `fc-face sheet-face sheet-${side}` }, head, body);
    };
    function turn() {
      // One turn at a time. A quick double tap is one turn, also with less motion, where the other side is there at once.
      if (!c.open || Date.now() - turned < 2 * FLIP_MS) return;
      turned = Date.now();
      side = side === 'front' ? 'back' : 'front';
      const next = face();
      flipTo(host, next, { confirm: false, onShown: () => {
        const title = next.querySelector('.fc-title');
        if (title && typeof title.focus === 'function') title.focus({ preventScroll: true });
      } });
    }
    const host = h('div', { class: 'fc sheet-fc' }, face());
    const card = h('section', { class: `card sheet-card${c.open ? ' can-turn' : ''}`, tabindex: '-1', 'aria-label': c.title }, host, arrows(i, n));
    // click only: the pager eats the click that ends a drag, so a swipe never turns the card
    card.addEventListener('click', (e) => {
      if (OWN.some((sel) => e.target && typeof e.target.closest === 'function' && e.target.closest(sel))) return;
      if (typeof getSelection === 'function' && String(getSelection())) return; // the tap ended a text selection
      turn();
    });
    return card;
  }
}
