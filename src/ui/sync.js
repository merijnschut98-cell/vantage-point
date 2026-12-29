// Settings: sync this device's progress with the cloud. Sign-in is a numeric
// code from the email, typed on this device; only a verified code confirms
// the address (settings.syncEmail).
import { h } from './dom.js';
import { cleanCode } from '../core/cloud.js';
import { pendingCode, resendWait, ownerOf, UNKNOWN } from '../core/syncer.js';

const timeFmt = (lang, ts) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ts);

// The code asked for on this device (device only: ui never syncs, and
// fromSync true queues no push). null forgets it.
function setPending(app, syncPending) {
  const ui = { ...(app.state.ui || {}) };
  if (syncPending) ui.syncPending = syncPending; else delete ui.syncPending;
  app.setState({ ...app.state, ui }, true);
}

const sendError = (t, res) => (res.error === 'email' ? t('syncBadEmail') : res.error === 'rate' ? t('syncRateLimit') : t('syncFailed'));

function codeState(app, card, note, pending, now, tick) {
  const t = app.t;
  const email = pending.email;
  let sentAt = pending.sentAt;
  let busy = false;
  const code = h('input', {
    type: 'text', class: 'text-input', inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9 ]*', maxlength: '20',
    'aria-label': t('syncCodeLabel'), 'data-role': 'code',
  });
  const go = h('button', { type: 'button', class: 'btn btn-ghost', 'data-role': 'verify', disabled: true }, t('syncCodeGo'));
  const resend = h('button', { type: 'button', class: 'btn btn-quiet small', 'data-role': 'resend' });
  const other = h('button', { type: 'button', class: 'btn btn-quiet small', 'data-role': 'other' }, t('syncCodeOther'));
  const refresh = () => {
    go.disabled = busy || cleanCode(code.value) === null;
    const wait = resendWait(sentAt, now());
    resend.disabled = busy || wait > 0;
    resend.textContent = wait > 0 ? t('syncCodeResendIn', wait) : t('syncCodeResend');
  };

  const submit = async () => {
    if (busy || cleanCode(code.value) === null) return;
    busy = true;
    refresh();
    note.textContent = t('syncSending');
    const res = await app.ensureCloud().verify(email, code.value);
    busy = false;
    if (res.ok) {
      // Someone else's progress on this device: the app has asked, and done what was chosen.
      if (await app.accounts.signedIn(res.email) !== 'same') { app.go('settings'); return; }
      const r = await app.startSync();
      // A blip right after the code was used up: stay signed in, and let the
      // signed-in card say sync failed (with Sync now), not the email form.
      if (!r || r.ok !== true) app.updateSettings({ syncOn: true });
      app.go('settings');
      return;
    }
    if (res.error === 'code') {
      note.textContent = t('syncCodeWrong');
      code.value = '';
      code.focus();
    } else note.textContent = res.error === 'rate' ? t('syncRateLimit') : t('syncFailed');
    refresh();
  };

  code.addEventListener('input', refresh);
  code.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  go.addEventListener('click', submit);
  resend.addEventListener('click', async () => {
    if (busy || resendWait(sentAt, now()) > 0) return;
    busy = true;
    refresh();
    note.textContent = t('syncSending');
    const res = await app.ensureCloud().signIn(email);
    busy = false;
    if (res.ok) {
      sentAt = now();
      setPending(app, { email, sentAt });
      note.textContent = t('syncCodeSentAgain');
    } else note.textContent = sendError(t, res);
    refresh();
  });
  other.addEventListener('click', () => {
    setPending(app, null);
    app.go('settings');
  });

  refresh();
  // The wait on the resend button counts down; stop once the card is gone.
  const timer = tick(() => {
    if (!card.isConnected) { clearInterval(timer); return; }
    refresh();
  }, 1000);

  // Progress from before any sign-in goes along with this one. Someone else's: then the question follows after the code.
  const along = h('div', { class: 'kept-line' });
  if (app.accounts.unclaimed()) {
    along.append(h('p', { class: 'muted small' }, t('syncAlong')), h('button', {
      type: 'button', class: 'btn btn-quiet small', 'data-role': 'not-mine',
      onclick: () => { app.accounts.notMine(); along.replaceChildren(h('p', { class: 'muted small' }, t('syncAlongAsk'))); },
    }, t('syncNotMine')));
  }

  card.append(
    h('p', { class: 'small sync-code-sent' }, t('syncCodeSent', email)),
    along,
    code,
    go,
    note,
    h('div', { class: 'row sync-code-more' }, resend, other));
  return card;
}

// Progress set aside for someone else. Only a copy nobody's name is on can be claimed here.
const keptLines = (app) => app.accounts.kept().map(({ key, owner }) => h('div', { class: 'kept-line' },
  h('p', { class: 'muted small' }, owner ? app.t('keptFor', owner) : app.t('keptUnknown')),
  owner ? null : h('button', {
    type: 'button', class: 'btn btn-quiet small', 'data-role': 'take',
    onclick: async () => {
      const to = ownerOf(app.state); // it goes into this account, whoever holds the device
      if (!window.confirm(app.t('keptTakeConfirm', to === UNKNOWN ? '' : to))) return;
      if (!app.accounts.takeBack(key)) app.toast(app.t('whoseFailed'));
      else if (app.state.settings.syncOn) await app.startSync();
      app.go('settings');
    },
  }, app.t('keptTake'))));

export function syncSection(app, now = Date.now, tick = setInterval) {
  const t = app.t;
  const s = app.state.settings;
  const note = h('p', { class: 'muted small sync-note', role: 'status' });
  const card = h('section', { class: 'card sync-card', 'data-section': 'sync' }, h('label', { class: 'field-label' }, t('syncTitle')));

  if (!s.syncOn) {
    const pending = pendingCode(app.state.ui, now());
    if (pending) return codeState(app, card, note, pending, now, tick);

    const email = h('input', { type: 'email', class: 'text-input', autocomplete: 'email', placeholder: t('syncEmailPh'), 'aria-label': t('syncEmailPh'), value: s.syncEmail || '' });
    const send = h('button', {
      type: 'button',
      class: 'btn btn-ghost',
      'data-role': 'send',
      onclick: async () => {
        send.disabled = true;
        note.textContent = t('syncSending');
        const res = await app.ensureCloud().signIn(email.value);
        send.disabled = false;
        if (res.ok) {
          // Remembered on this device only; the address is confirmed by the code.
          setPending(app, { email: email.value.trim().toLowerCase(), sentAt: now() });
          app.go('settings');
        } else note.textContent = sendError(t, res);
      },
    }, t('syncSend'));
    const staying = app.accounts.staying();
    // Only progress that is nobody's yet goes along with a sign-in; with an owner the question comes first.
    card.append(h('p', { class: 'muted small' }, t('syncHelp', app.accounts.unclaimed())), email, send, note,
      ...(staying ? [h('p', { class: 'muted small', 'data-role': 'staying' }, t('syncStays', staying))] : []), ...keptLines(app));
    return card;
  }

  const line = () => {
    const st = app.syncer ? app.syncer.status() : {};
    return st.error ? t('syncFailed') : st.lastSync ? t('syncLast', timeFmt(app.lang, st.lastSync)) : t('syncOnNote');
  };
  let shown = line();
  note.textContent = shown;
  // Sync also runs without a tap here: the line follows it, and is left alone while a button is at work.
  let busy = false;
  const timer = tick(() => {
    if (!card.isConnected) { clearInterval(timer); return; }
    if (busy || line() === shown) return;
    shown = line();
    note.textContent = shown;
  }, 1000);
  card.append(
    h('p', {}, t('syncOnAs', s.syncEmail || '')),
    note,
    h('div', { class: 'row' },
      h('button', {
        class: 'btn btn-ghost small',
        onclick: async (e) => {
          e.currentTarget.disabled = true;
          busy = true;
          note.textContent = t('syncSending');
          const res = await app.startSync({ fresh: true });
          busy = false;
          shown = res.ok ? t('syncLast', timeFmt(app.lang, Date.now())) : t('syncFailed');
          note.textContent = shown;
        },
      }, t('syncNow')),
      h('button', {
        class: 'btn btn-ghost small',
        'data-role': 'off',
        onclick: async (e) => {
          e.currentTarget.disabled = true;
          busy = true;
          note.textContent = t('syncSending');
          await app.accounts.turnOff();
          // Off means the email form, not an old code field.
          setPending(app, null);
          app.go('settings');
        },
      }, t('syncOff'))),
    ...keptLines(app));
  return card;
}
