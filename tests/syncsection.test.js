// The sync card in Settings: email, then a numeric code typed on this device
// (F1). Sending a code never confirms an address; only a verified code does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();
const { syncSection } = await import('../src/ui/sync.js');
const en = STRINGS.en;
const NOW = 1700000000000;
const tick = () => 0;
const one = (card, role) => card.querySelectorAll(`[data-role="${role}"]`).item(0);
const flush = () => new Promise((r) => setTimeout(r, 0));

function mkApp({ ui = {}, settings = {}, signedIn = 'same', kept = [], unclaimed = false, staying = '', verify = { ok: true, email: 'me@example.com' }, signIn = { ok: true }, sync = { ok: true } } = {}) {
  const base = defaultState();
  const rec = { verifyCalls: [], signInCalls: [], goCalls: [], startSyncCalls: 0, signedInCalls: [], turnOffCalls: 0, takeBackCalls: [], notMineCalls: 0, answers: { verify, signIn, sync } };
  const cloud = {
    signIn: async (email) => { rec.signInCalls.push(email); return rec.answers.signIn; },
    verify: async (email, code) => { rec.verifyCalls.push([email, code]); return rec.answers.verify; },
    signOut: async () => ({ ok: true }),
  };
  const app = {
    state: { ...base, settings: { ...base.settings, syncOn: false, syncEmail: '', ...settings }, ui: { ...ui } },
    t: (k, ...a) => (typeof en[k] === 'function' ? en[k](...a) : en[k]),
    lang: 'en',
    setState(s) { this.state = s; },
    updateSettings(p) { this.state = { ...this.state, settings: { ...this.state.settings, ...p } }; },
    go(screen) { rec.goCalls.push(screen); },
    startSync: async () => { rec.startSyncCalls += 1; return rec.answers.sync; },
    ensureCloud: () => cloud,
    toast() {},
    // What core/syncer.js does: 'same' makes the address the owner and forgets the code that was asked for.
    accounts: {
      signedIn: async (email) => {
        rec.signedInCalls.push(email);
        const { syncPending, ...rest } = app.state.ui;
        if (signedIn === 'same') app.state = { ...app.state, ui: rest, settings: { ...app.state.settings, syncEmail: email.trim().toLowerCase(), syncOwner: email.trim().toLowerCase() } };
        return signedIn;
      },
      turnOff: async () => { rec.turnOffCalls += 1; app.updateSettings({ syncOn: false }); },
      kept: () => kept,
      unclaimed: () => unclaimed, staying: () => staying, notMine: () => { rec.notMineCalls += 1; return true; },
      takeBack: (key) => { rec.takeBackCalls.push(key); return true; },
    },
  };
  return { app, rec };
}

test('with no code asked for, the card asks for an address and has no code field', () => {
  const { app } = mkApp();
  const card = syncSection(app, () => NOW, tick);
  assert.equal(card.querySelectorAll('[data-role="code"]').length, 0);
  assert.equal(card.querySelectorAll('[type="email"]').length, 1);
});

test('sending a code remembers the address on this device and does not confirm it', async () => {
  const { app, rec } = mkApp();
  const card = syncSection(app, () => NOW, tick);
  card.querySelectorAll('[type="email"]').item(0).value = ' Me@Example.com ';
  one(card, 'send').click();
  await flush();
  assert.deepEqual(rec.signInCalls, [' Me@Example.com ']);
  assert.deepEqual(app.state.ui.syncPending, { email: 'me@example.com', sentAt: NOW });
  assert.equal(app.state.settings.syncEmail, '');
  assert.equal(app.state.settings.syncOn, false);
  assert.deepEqual(rec.goCalls, ['settings']);
});

test('a refused send stores nothing and says why', async () => {
  const { app, rec } = mkApp({ signIn: { ok: false, error: 'rate' } });
  const card = syncSection(app, () => NOW, tick);
  card.querySelectorAll('[type="email"]').item(0).value = 'me@example.com';
  one(card, 'send').click();
  await flush();
  assert.equal('syncPending' in app.state.ui, false);
  assert.equal(card.querySelectorAll('[role="status"]').item(0).textContent, en.syncRateLimit);
  assert.deepEqual(rec.goCalls, []);
});

test('the code field is one a phone can fill from the message', () => {
  const { app } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  const card = syncSection(app, () => NOW, tick);
  const code = one(card, 'code');
  assert.equal(code.getAttribute('inputmode'), 'numeric');
  assert.equal(code.getAttribute('autocomplete'), 'one-time-code');
  assert.equal(code.getAttribute('type'), 'text');
  assert.equal(code.getAttribute('maxlength'), '20');
  assert.equal(code.getAttribute('pattern'), '[0-9 ]*');
  assert.equal(code.getAttribute('aria-label'), en.syncCodeLabel);
  assert.ok(card.textContent.includes(en.syncCodeSent('me@example.com')));
  assert.equal(card.querySelectorAll('[type="email"]').length, 0);
});

test('the address in the code line is text, never markup', () => {
  const evil = '<img src=x onerror=alert(1)>@example.com';
  const { app } = mkApp({ ui: { syncPending: { email: evil, sentAt: NOW } } });
  const card = syncSection(app, () => NOW, tick);
  assert.ok(card.textContent.includes(evil));
  assert.equal(card.querySelectorAll('img').length, 0);
});

test('the sign-in button waits for six digits, then verifies and starts sync', async () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, verify: { ok: true, email: 'Me@Example.com' } });
  const card = syncSection(app, () => NOW, tick);
  const code = one(card, 'code');
  const go = one(card, 'verify');
  code.value = '12345';
  code.dispatch('input');
  assert.equal(go.disabled, true);
  go.click();
  await flush();
  assert.deepEqual(rec.verifyCalls, []);
  code.value = '123 456';
  code.dispatch('input');
  assert.equal(go.disabled, false);
  go.click();
  await flush();
  assert.deepEqual(rec.verifyCalls, [['me@example.com', '123 456']]);
  assert.equal(app.state.settings.syncEmail, 'me@example.com');
  assert.equal('syncPending' in app.state.ui, false);
  assert.equal(rec.startSyncCalls, 1);
  assert.deepEqual(rec.goCalls, ['settings']);
});

test('Enter in the code field signs in too, once six digits are there', async () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  const card = syncSection(app, () => NOW, tick);
  const code = one(card, 'code');
  code.value = '123';
  code.dispatch('keydown', { key: 'Enter' });
  await flush();
  assert.deepEqual(rec.verifyCalls, []);
  code.value = '654321';
  code.dispatch('input');
  code.dispatch('keydown', { key: 'Enter' });
  await flush();
  assert.deepEqual(rec.verifyCalls, [['me@example.com', '654321']]);
});

test('a first sync that fails after a good code leaves the learner signed in, with a message', async () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, sync: { ok: false, error: 'network' } });
  const card = syncSection(app, () => NOW, tick);
  one(card, 'code').value = '123456';
  one(card, 'code').dispatch('input');
  one(card, 'verify').click();
  await flush();
  assert.equal(app.state.settings.syncOn, true);
  assert.equal(app.state.settings.syncEmail, 'me@example.com');
  assert.equal('syncPending' in app.state.ui, false);
  assert.deepEqual(rec.goCalls, ['settings']);
});

test('a wrong code says so, empties the field and changes nothing else', async () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, verify: { ok: false, error: 'code' } });
  const card = syncSection(app, () => NOW, tick);
  const code = one(card, 'code');
  let focused = 0;
  code.focus = () => { focused += 1; };
  code.value = '123456';
  code.dispatch('input');
  one(card, 'verify').click();
  await flush();
  const note = card.querySelectorAll('[role="status"]').item(0);
  assert.equal(note.textContent, en.syncCodeWrong);
  assert.equal(one(card, 'code').value, '');
  assert.equal(focused, 1);
  assert.equal(one(card, 'verify').disabled, true);
  assert.equal(app.state.settings.syncEmail, '');
  assert.equal(app.state.settings.syncOn, false);
  assert.equal(rec.startSyncCalls, 0);
  assert.deepEqual(rec.goCalls, []);
  assert.deepEqual(app.state.ui.syncPending, { email: 'me@example.com', sentAt: NOW });
});

test('a rate limit and a failure on verify each get their own note', async () => {
  for (const [error, key] of [['rate', 'syncRateLimit'], ['network', 'syncFailed']]) {
    const { app } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, verify: { ok: false, error } });
    const card = syncSection(app, () => NOW, tick);
    one(card, 'code').value = '123456';
    one(card, 'code').dispatch('input');
    one(card, 'verify').click();
    await flush();
    assert.equal(card.querySelectorAll('[role="status"]').item(0).textContent, en[key]);
    assert.equal(app.state.settings.syncEmail, '');
  }
});

test('a new code can be asked for only after the wait, and the wait starts again', async () => {
  let now = NOW + 10000;
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  let card = syncSection(app, () => now, tick);
  assert.equal(one(card, 'resend').disabled, true);
  assert.equal(one(card, 'resend').textContent, en.syncCodeResendIn(50));
  now = NOW + 60000;
  card = syncSection(app, () => now, tick);
  const resend = one(card, 'resend');
  assert.equal(resend.disabled, false);
  assert.equal(resend.textContent, en.syncCodeResend);
  resend.click();
  await flush();
  assert.deepEqual(rec.signInCalls, ['me@example.com']);
  assert.equal(app.state.ui.syncPending.sentAt, NOW + 60000);
  assert.equal(app.state.ui.syncPending.email, 'me@example.com');
  assert.equal(card.querySelectorAll('[role="status"]').item(0).textContent, en.syncCodeSentAgain);
  assert.equal(one(card, 'resend').disabled, true);
  assert.equal(one(card, 'resend').textContent, en.syncCodeResendIn(60));
  // A further resend, once the wait is over, that the mail service refuses.
  now = NOW + 130000;
  rec.answers.signIn = { ok: false, error: 'rate' };
  card = syncSection(app, () => now, tick);
  one(card, 'resend').click();
  await flush();
  assert.equal(card.querySelectorAll('[role="status"]').item(0).textContent, en.syncRateLimit);
  assert.equal(app.state.ui.syncPending.sentAt, NOW + 60000);
});

test('the resend label counts down once a second and stops when the card is gone', () => {
  let now = NOW + 58000;
  let fn = null;
  let cleared = null;
  const fakeTick = (f, ms) => { assert.equal(ms, 1000); fn = f; return 7; };
  const origClear = globalThis.clearInterval;
  globalThis.clearInterval = (id) => { cleared = id; };
  try {
    const { app } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
    const card = syncSection(app, () => now, fakeTick);
    const host = document.createElement('div');
    host.append(card);
    assert.equal(one(card, 'resend').textContent, en.syncCodeResendIn(2));
    now = NOW + 59000;
    fn();
    assert.equal(one(card, 'resend').textContent, en.syncCodeResendIn(1));
    now = NOW + 60000;
    fn();
    assert.equal(one(card, 'resend').textContent, en.syncCodeResend);
    assert.equal(one(card, 'resend').disabled, false);
    Object.defineProperty(card, 'isConnected', { value: false });
    fn();
    assert.equal(cleared, 7);
  } finally {
    globalThis.clearInterval = origClear;
  }
});

test('a code asked for more than an hour ago is forgotten', () => {
  const { app } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW - 3600001 } } });
  assert.equal(syncSection(app, () => NOW, tick).querySelectorAll('[data-role="code"]').length, 0);
});

test('another address goes back to the email field', () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  const card = syncSection(app, () => NOW, tick);
  one(card, 'other').click();
  assert.equal('syncPending' in app.state.ui, false);
  assert.deepEqual(rec.goCalls, ['settings']);
});

test('a signed-in device shows the signed-in card, even with a code pending', () => {
  const { app } = mkApp({ settings: { syncOn: true, syncEmail: 'me@example.com' }, ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  const card = syncSection(app, () => NOW, tick);
  assert.equal(card.querySelectorAll('[data-role="code"]').length, 0);
  assert.ok(card.textContent.includes(en.syncOnAs('me@example.com')));
});

test('turning sync off forgets a code asked for earlier, so the email form shows', async () => {
  const { app, rec } = mkApp({ settings: { syncOn: true, syncEmail: 'me@example.com' }, ui: { syncPending: { email: 'me@example.com', sentAt: NOW } } });
  one(syncSection(app, () => NOW, tick), 'off').click();
  await flush();
  assert.equal(app.state.settings.syncOn, false);
  assert.equal('syncPending' in app.state.ui, false);
  assert.deepEqual(rec.goCalls, ['settings']);
  assert.equal(syncSection(app, () => NOW, tick).querySelectorAll('[type="email"]').length, 1);
});

test('the line follows a sync that ran by itself, and leaves "busy" alone', async () => {
  const { app } = mkApp({ settings: { syncOn: true, syncEmail: 'me@example.com' } });
  let st = { error: 'network', lastSync: null };
  let turn = () => {};
  app.syncer = { status: () => st };
  const card = syncSection(app, () => NOW, (fn) => { turn = fn; return 0; });
  Object.defineProperty(card, 'isConnected', { value: true });
  const note = card.querySelectorAll('.sync-note').item(0);
  assert.equal(note.textContent, en.syncFailed);
  st = { error: null, lastSync: NOW };
  turn();
  assert.ok(note.textContent.startsWith('Last synced'), note.textContent);
  let done;
  app.startSync = () => new Promise((r) => { done = r; });
  card.querySelectorAll('button').item(0).click();
  st = { error: 'network', lastSync: NOW };
  turn();
  assert.equal(note.textContent, en.syncSending);
  done({ ok: false });
  await flush();
  assert.equal(note.textContent, en.syncFailed);
});

test('Sync now asks for a sync of its own, not one that started before the tap', async () => {
  const { app } = mkApp({ settings: { syncOn: true, syncEmail: 'me@example.com' } });
  const asked = [];
  app.startSync = async (opts) => { asked.push(opts); return { ok: true }; };
  const card = syncSection(app, () => NOW, tick);
  card.querySelectorAll('button').item(0).click();
  await flush();
  assert.deepEqual(asked, [{ fresh: true }]);
});

test("someone else's progress on the device: the card starts no sync of its own", async () => {
  const { app, rec } = mkApp({ ui: { syncPending: { email: 'me@example.com', sentAt: NOW } }, signedIn: 'no' });
  const card = syncSection(app, () => NOW, tick);
  const code = one(card, 'code');
  code.value = '123456';
  code.dispatch('input');
  one(card, 'verify').click();
  await flush(); await flush();
  assert.deepEqual(rec.signedInCalls, ['me@example.com']);
  assert.equal(rec.startSyncCalls, 0);
  assert.equal(app.state.settings.syncOn, false);
  assert.deepEqual(rec.goCalls, ['settings']);
});

test('progress that is set aside shows in the card; only a copy without a name can be claimed, after a yes', async () => {
  const kept = [{ key: 'k1', owner: '<b>a@example.com' }, { key: 'k2', owner: '' }];
  for (const settings of [{}, { syncOn: true, syncEmail: 'me@example.com' }]) {
    const { app, rec } = mkApp({ settings, kept });
    const card = syncSection(app, () => NOW, tick);
    assert.ok(card.textContent.includes(en.keptFor('<b>a@example.com')));
    assert.ok(card.textContent.includes(en.keptUnknown));
    assert.equal(card.querySelectorAll('[data-role="take"]').length, 1);
    let asked = '';
    globalThis.window.confirm = (text) => { asked = text; return false; };
    one(card, 'take').click(); await flush();
    assert.equal(asked, en.keptTakeConfirm(settings.syncEmail || ''));
    assert.equal(asked.includes('me@example.com'), !!settings.syncOn, 'it names the account the progress goes into');
    assert.deepEqual(rec.takeBackCalls, []);
    globalThis.window.confirm = () => true;
    one(card, 'take').click(); await flush();
    assert.deepEqual(rec.takeBackCalls, ['k2']);
    assert.equal(rec.startSyncCalls, settings.syncOn ? 1 : 0);
  }
});

test('progress from before any sign-in: the code card says where it goes, and offers a way out', () => {
  const ui = { syncPending: { email: 'me@example.com', sentAt: NOW } };
  assert.equal(one(syncSection(mkApp({ ui }).app, () => NOW, tick), 'not-mine'), null);
  const { app, rec } = mkApp({ ui, unclaimed: true });
  const card = syncSection(app, () => NOW, tick);
  assert.ok(card.textContent.includes(en.syncAlong));
  one(card, 'not-mine').click();
  assert.equal(rec.notMineCalls, 1);
  assert.ok(card.textContent.includes(en.syncAlongAsk));
  assert.equal(one(card, 'not-mine'), null);
});

test('the help says that progress goes along only when it is unclaimed; a copy says that it is not protected', () => {
  for (const [lang, along] of [['en', 'The progress on this device then goes into your account.'], ['nl', 'De voortgang op dit apparaat gaat dan naar jouw account.']]) {
    const s = STRINGS[lang];
    for (const [opts, says] of [[{ unclaimed: true }, true], [{ staying: 'a@example.com' }, false], [{}, false]]) {
      const { app } = mkApp(opts);
      app.t = (k, ...a) => (typeof s[k] === 'function' ? s[k](...a) : s[k]);
      assert.equal(syncSection(app, () => NOW, tick).textContent.includes(along), says);
    }
  }
  assert.match(en.keptFor('x'), /not protected/);
  assert.match(en.keptUnknown, /not protected/);
  assert.match(STRINGS.nl.keptFor('x'), /niet beveiligd/);
  assert.match(STRINGS.nl.keptUnknown, /niet beveiligd/);
});

test('what cannot come back is said to be gone for good, in the line and in the question', () => {
  for (const text of [en.syncStays('x'), en.whoseGone]) assert.match(text, /deleted for good/);
  for (const text of [STRINGS.nl.syncStays('x'), STRINGS.nl.whoseGone]) assert.match(text, /voorgoed gewist/);
  // The way to leave nothing behind, by the name of its group in Settings.
  for (const s of [en, STRINGS.nl]) assert.ok(s.syncStays('x').endsWith(` ${s.set_data}.`));
});

test('sync off: the card says whose progress stays on the device, and what goes when someone starts fresh', () => {
  assert.equal(one(syncSection(mkApp().app, () => NOW, tick), 'staying'), null);
  const card = syncSection(mkApp({ staying: '<b>a@example.com' }).app, () => NOW, tick);
  assert.equal(one(card, 'staying').textContent, en.syncStays('<b>a@example.com'));
});
