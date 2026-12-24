// The page with fifteen cards: the first batch and the value disciplines (six from the prototype and ten drafts), in the app's own card stack
// (src/ui/reelpager.js). After docs/superpowers/specs/model-cards/deck.js, plus a button for the drawing without names.
// Nothing is stored: the hints come back every time the page is opened, so that they can be seen.
import { reelPager } from '../../../../../src/ui/reelpager.js';
import { h } from '../../../../../src/ui/dom.js';
import { ico } from '../../../../../src/ui/icons.js';
import { MODELS } from './fifteen.js';
import { modelCard } from './modelcard.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const TXT = {
  nl: { tap: 'Tik om te draaien', swipe: 'Veeg voor de volgende kaart', prev: 'Vorige kaart', next: 'Volgende kaart', reelAnswerFirst: 'Beantwoord eerst de vraag' },
  en: { tap: 'Tap to turn', swipe: 'Swipe for the next card', prev: 'Previous card', next: 'Next card', reelAnswerFirst: 'Answer the question first' },
};
let lang = q.get('lang') === 'en' ? 'en' : 'nl';
let dark = q.get('theme') ? q.get('theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
let names = q.get('names') !== '0';
let pager = null;
const seen = { turn: false, swipe: false }; // in the app: two marks on this device, ui.turnSeen and ui.swipeSeen

function labels() {
  document.documentElement.lang = lang;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('lang').textContent = lang === 'nl' ? 'English' : 'Nederlands';
  $('names').textContent = names ? (lang === 'nl' ? 'Zonder namen' : 'No names') : (lang === 'nl' ? 'Met namen' : 'Names');
  $('theme').textContent = dark ? (lang === 'nl' ? 'Licht' : 'Light') : (lang === 'nl' ? 'Donker' : 'Dark');
}

function build(at) {
  const t = TXT[lang];
  if (pager) pager.destroy();
  const tips = [];
  // One hint at a time: first the tap, and once a card has turned, the swipe.
  const sync = () => { for (const tip of tips) tip.hidden = seen.turn; };
  pager = reelPager({ t: (k) => t[k] || k }, {
    axis: 'x',
    onEnter: (i) => { $('count').textContent = `${i + 1} / ${MODELS.length}`; },
    tip: { text: t.swipe, due: () => seen.turn && !seen.swipe, done: () => { seen.swipe = true; } },
  });
  MODELS.forEach((m, i) => {
    const onTurn = () => { if (seen.turn) return; seen.turn = true; sync(); pager.lock(i, false); /* the pager looks at its own hint again */ };
    const tip = h('p', { class: 'mc-tip', 'aria-hidden': 'true' }, t.tap); // the turn sign says it to a reader
    tips.push(tip);
    const arrow = (cls, label, icon, go) => h('button', { type: 'button', class: `btn btn-quiet ${cls}`, 'aria-label': label, onclick: go }, ico(icon));
    const none = () => h('span', { class: 'mc-gap-l' });
    const card = h('section', { class: 'mc-card' });
    card.append(modelCard(m, lang, { surface: card, onTurn, names }), h('div', { class: 'reel-row' },
      i > 0 ? arrow('reel-prev', t.prev, 'chevron-left', () => pager.prev()) : none(),
      tip,
      i < MODELS.length - 1 ? arrow('reel-next', t.next, 'chevron-right', () => pager.next()) : none()));
    pager.add(card);
  });
  $('deck').replaceChildren(pager.el);
  $('count').textContent = `${at + 1} / ${MODELS.length}`;
  if (at) pager.go(at, { instant: true });
  sync();
}

$('lang').addEventListener('click', () => { lang = lang === 'nl' ? 'en' : 'nl'; labels(); build(pager.index()); });
$('names').addEventListener('click', () => { names = !names; labels(); build(pager.index()); });
$('theme').addEventListener('click', () => { dark = !dark; labels(); });
labels();
build(Math.min(MODELS.length - 1, Math.max(0, Number(q.get('card')) || 0)));
