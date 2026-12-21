// The one question for a device that holds a session for another address than
// the one it confirmed for sync (an old login link, or the attack before
// sign-in by code). Nothing is read or written until the learner answers.
// The address comes from the session: it goes in as text, never as markup.
import { h } from './dom.js';

let seq = 0;

// Resolves true on "yes", false on "no" and on Escape. Focus starts on "no".
export function confirmAccount(app, email) {
  const t = app.t;
  const before = document.activeElement;
  const titleId = `account-sheet-${++seq}`;
  return new Promise((resolve) => {
    let overlay = null;
    const answer = (ok) => {
      if (!overlay) return;
      overlay.remove();
      overlay = null;
      if (before && typeof before.focus === 'function' && before.isConnected) before.focus();
      resolve(ok);
    };
    const yes = h('button', { type: 'button', class: 'btn btn-primary', 'data-answer': 'yes', onclick: () => answer(true) }, t('accountYes'));
    const no = h('button', { type: 'button', class: 'btn btn-ghost', 'data-answer': 'no', onclick: () => answer(false) }, t('accountNo'));
    const sheet = h('div', {
      class: 'badge-sheet account-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId,
      onkeydown: (e) => {
        if (e.key === 'Escape') { e.preventDefault(); answer(false); } else if (e.key === 'Tab') {
          // Two stops, both ways: the focus stays in the sheet.
          e.preventDefault();
          (document.activeElement === no ? yes : no).focus();
        }
      },
    },
    h('h2', { class: 'badge-sheet-name', id: titleId }, t('accountTitle')),
    h('p', { class: 'account-sheet-body' }, t('accountBody', String(email == null ? '' : email))),
    h('div', { class: 'account-sheet-actions' }, yes, no));
    overlay = h('div', { class: 'badge-sheet-overlay account-sheet-overlay' }, sheet);
    document.body.append(overlay);
    no.focus();
  });
}
