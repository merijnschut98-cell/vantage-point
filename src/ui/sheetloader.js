// The route to a cheat sheet. The screen, its core and the sheet file load when the first one is opened: none of them is
// part of the first screen.
import { h } from './dom.js';

let tries = 0;

export function loadSheetScreen(app, params, root) {
  const seq = app.navSeq;
  let cleanup = null;
  let left = false;
  import(`./sheet.js${tries ? `?retry=${tries}` : ''}`).then((m) => {
    if (left || seq !== app.navSeq) return;
    cleanup = m.renderSheet(app, params, root);
  }).catch(() => {
    tries += 1;
    if (left || seq !== app.navSeq) return;
    root.replaceChildren(h('main', { class: 'screen' }, h('section', { class: 'card' },
      h('p', {}, app.t('loadError')),
      h('button', { type: 'button', class: 'btn btn-primary', onclick: () => app.go('sheet', params) }, app.t('retry')),
      h('button', { type: 'button', class: 'btn btn-quiet', 'data-back': '', onclick: () => app.go('home') }, app.t('backToCourse')))));
  });
  return () => { left = true; if (cleanup) cleanup(); };
}
