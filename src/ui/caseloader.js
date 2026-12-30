// The route to a hard case. The case screen, the core of the cases and the case files load when the first one is
// opened: none of them is part of the first screen.
import { h } from './dom.js';

let tries = 0;

export function loadCaseScreen(app, params, root) {
  const seq = app.navSeq;
  let cleanup = null;
  let left = false;
  import(`./casescreen.js${tries ? `?retry=${tries}` : ''}`).then((m) => {
    if (left || seq !== app.navSeq) return;
    cleanup = m.renderCase(app, params, root);
  }).catch(() => {
    tries += 1;
    if (seq !== app.navSeq) return;
    root.replaceChildren(h('main', { class: 'screen' }, h('section', { class: 'card' },
      h('p', {}, app.t('loadError')),
      h('button', { type: 'button', class: 'btn btn-primary', onclick: () => app.go('case', params) }, app.t('retry')),
      h('button', { type: 'button', class: 'btn btn-quiet', 'data-back': '', onclick: () => app.go('home') }, app.t('backToCourse')))));
  });
  return () => { left = true; if (cleanup) cleanup(); };
}
