// The prototype's own small card stack, so the turn can be tried next to a swipe. In the app this is src/ui/reelpager.js.
import { MODELS } from './models.js';
import { modelCard } from './modelcard.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
let lang = q.get('lang') === 'en' ? 'en' : 'nl';
let dark = q.get('theme') ? q.get('theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
let at = Math.min(MODELS.length - 1, Math.max(0, Number(q.get('card')) || 0));
let ate = 0;

function draw(dir = 0) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('lang').textContent = lang === 'nl' ? 'English' : 'Nederlands';
  $('theme').textContent = dark ? (lang === 'nl' ? 'Licht' : 'Light') : (lang === 'nl' ? 'Donker' : 'Dark');
  $('count').textContent = `${at + 1} / ${MODELS.length}`;
  const card = document.createElement('section');
  card.className = `reel-card mc-reel${dir > 0 ? ' mc-from-right' : dir < 0 ? ' mc-from-left' : ''}`;
  const row = document.createElement('div');
  row.className = 'reel-row';
  const nav = (label, step, cls) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    b.addEventListener('click', () => go(step));
    return b;
  };
  if (at > 0) row.append(nav(lang === 'nl' ? 'Vorige' : 'Back', -1, 'btn btn-ghost'));
  if (at < MODELS.length - 1) row.append(nav(lang === 'nl' ? 'Verder' : 'Next', 1, 'btn btn-primary reel-next'));
  card.append(modelCard(MODELS[at], lang), row);
  $('deck').replaceChildren(card);
}
function go(step) {
  const to = at + step;
  if (to < 0 || to >= MODELS.length) return;
  at = to;
  draw(step);
}

$('lang').addEventListener('click', () => { lang = lang === 'nl' ? 'en' : 'nl'; draw(); });
$('theme').addEventListener('click', () => { dark = !dark; draw(); });
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
});
let start = null;
const deck = $('deck');
deck.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY }; });
deck.addEventListener('pointerup', (e) => {
  if (!start) return;
  const dx = e.clientX - start.x;
  const dy = e.clientY - start.y;
  start = null;
  if (Math.abs(dx) > 8 || Math.abs(dy) > 8) ate = Date.now(); // a drag is not a tap
  if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
});
deck.addEventListener('pointercancel', () => { start = null; });
deck.addEventListener('click', (e) => { if (Date.now() - ate < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
draw();
