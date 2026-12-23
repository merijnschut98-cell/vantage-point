// The questions about whose progress goes to which account. Nothing is read or written until the learner answers.
// confirmAccount: a device that holds a session for another address than
// the one it confirmed for sync (an old login link, or the attack before
// sign-in by code). askWhose: a shared device.
// The address comes from the session: it goes in as text, never as markup.
import { h } from './dom.js';

let seq = 0;
// How long a sheet has to stand still before a finger can choose: after it opens (it slides in) and after a scroll.
const SETTLE = 400;

// A long address breaks before its @ and not in the middle of a word. Text nodes and one <wbr>, never markup.
function breakBeforeAt(text) {
  const at = text.indexOf('@');
  return at < 0 ? text : [text.slice(0, at), h('wbr'), text.slice(at)];
}

// One sheet over the page. Focus starts on the last button; Escape is `cancel`. Tab stays on the buttons.
function sheetOf(title, body, choices, cancel) {
  const before = document.activeElement;
  const titleId = `account-sheet-${++seq}`;
  return new Promise((resolve) => {
    let overlay = null;
    const answer = (v) => {
      if (!overlay) return;
      window.removeEventListener?.('resize', more);
      overlay.remove();
      overlay = null;
      if (before && typeof before.focus === 'function' && before.isConnected) before.focus();
      resolve(v);
    };
    // A choice by finger counts only when the tap began on a sheet that stood still: not the tap that came with the
    // sheet (or the second of a double tap), and not the one that stops a scroll. A key press has no detail.
    let still = performance.now() + SETTLE;
    let began = false;
    const buttons = [];
    const actions = choices.map(({ value, data, label, kind, notes = [] }) => {
      const noteId = `${titleId}-${data}`;
      const b = h('button', { type: 'button', class: `btn ${kind}`, 'data-answer': data, ...(notes.length ? { 'aria-describedby': noteId } : {}), onclick: (e) => { if (!(e && e.detail > 0) || began) answer(value); } }, label);
      buttons.push(b);
      return notes.length ? h('div', { class: 'account-choice' }, b, h('p', { class: 'muted small', id: noteId }, notes.join(' '))) : b;
    });
    // 'more' while there is something below the edge: the sheet then ends in a strip with an arrow (styles.css).
    const more = () => sheet.classList.toggle('more', sheet.scrollTop + sheet.clientHeight < sheet.scrollHeight - 2);
    const sheet = h('div', {
      onscroll: () => { still = performance.now() + SETTLE; began = false; more(); },
      onpointerdown: () => { began = performance.now() >= still; },
      // The strip is part of the sheet, so a tap on it lands here: go on, and answer nothing.
      onclick: (e) => {
        if (e.target === sheet && sheet.classList.contains('more') && e.clientY >= sheet.getBoundingClientRect().bottom - 34) sheet.scrollTop += sheet.clientHeight / 2;
      },
      class: 'badge-sheet account-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId,
      onkeydown: (e) => {
        if (e.key === 'Escape') { e.preventDefault(); answer(cancel); } else if (e.key === 'Tab') {
          e.preventDefault();
          const at = buttons.indexOf(document.activeElement);
          buttons[(at + (e.shiftKey ? buttons.length - 1 : 1)) % buttons.length].focus();
        }
      },
    },
    h('h2', { class: 'badge-sheet-name', id: titleId }, breakBeforeAt(title)),
    h('p', { class: 'account-sheet-body' }, body),
    h('div', { class: 'account-sheet-actions' }, actions));
    overlay = h('div', { class: 'badge-sheet-overlay account-sheet-overlay' }, sheet);
    document.body.append(overlay);
    more();
    window.addEventListener?.('resize', more);
    // The sheet may be taller than the screen: it opens at its title.
    buttons[buttons.length - 1].focus({ preventScroll: true });
  });
}

// Resolves true on "yes", false on "no" and on Escape.
export function confirmAccount(app, email) {
  const t = app.t;
  return sheetOf(t('accountTitle'), t('accountBody', String(email == null ? '' : email)), [
    { value: true, data: 'yes', label: t('accountYes'), kind: 'btn-primary' },
    { value: false, data: 'no', label: t('accountNo'), kind: 'btn-ghost' },
  ], false);
}

// There is progress on the device and another account signs in. owner '' means nobody knows whose it is; stored: the
// owner's account has all of it. Resolves 'fresh', 'add' or 'no' (also on Escape).
export function askWhose(app, { email, owner, stored }) {
  const t = app.t;
  const fresh = !owner ? t('whoseFreshUnknown') : stored ? t('whoseFreshStored', owner) : t('whoseFreshKept', owner);
  return sheetOf(owner ? t('whoseTitle', owner) : t('whoseTitleUnknown'), t('whoseBody', email), [
    { value: 'fresh', data: 'fresh', label: t('whoseFresh'), kind: owner ? 'btn-primary' : 'btn-ghost', notes: [fresh, t('whoseGone')] },
    { value: 'add', data: 'add', label: t('whoseAdd'), kind: 'btn-ghost', notes: [owner ? t('whoseAddNote', owner, email) : t('whoseAddUnknown', email)] },
    { value: 'no', data: 'no', label: t('whoseCancel'), kind: 'btn-ghost' },
  ], 'no');
}
