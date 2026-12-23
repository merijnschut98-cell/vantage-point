// The one question for a device whose session is for another address than the
// one it confirmed for sync (F1). The address is untrusted: text only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS } from '../src/i18n.js';

// fakedom has no document.body and no tag[attr] selector: make the body, select by attribute alone.
const { FakeElement } = installFakeDom();
document.body = new FakeElement('body');
const { confirmAccount, askWhose } = await import('../src/ui/accountconfirm.js');
const en = STRINGS.en;
const app = { t: (k, ...a) => (typeof en[k] === 'function' ? en[k](...a) : en[k]) };
const sheetNow = () => document.body.querySelectorAll('[role="dialog"]');
const EVIL = '<img src=x onerror=alert(1)>@example.com';

test('the sheet shows the address as text and no resolves false', async () => {
  const p = confirmAccount(app, EVIL);
  const sheet = sheetNow().item(0);
  assert.ok(sheet.textContent.includes(EVIL));
  assert.equal(sheet.querySelectorAll('img').length, 0);
  assert.equal(sheet.querySelectorAll('button').length, 2);
  assert.equal(sheet.getAttribute('aria-modal'), 'true');
  const titleId = sheet.getAttribute('aria-labelledby');
  assert.ok(titleId);
  assert.equal(sheet.querySelectorAll(`[id="${titleId}"]`).item(0).textContent, en.accountTitle);
  sheet.querySelectorAll('[data-answer="no"]').item(0).click();
  assert.equal(await p, false);
  assert.equal(sheetNow().length, 0);
});

test('yes resolves true and removes the sheet', async () => {
  const p = confirmAccount(app, 'me@example.com');
  sheetNow().item(0).querySelectorAll('[data-answer="yes"]').item(0).click();
  assert.equal(await p, true);
  assert.equal(sheetNow().length, 0);
});

test('Escape resolves false and removes the sheet', async () => {
  const p = confirmAccount(app, 'me@example.com');
  sheetNow().item(0).dispatch('keydown', { key: 'Escape', preventDefault() {} });   // the fixture's dispatch(type, extra), as tests/badgesui.test.js:126
  assert.equal(await p, false);
  assert.equal(sheetNow().length, 0);
});

test('focus starts on "no", and Tab and Shift+Tab stay on the two buttons', async () => {
  let focused = null;
  const orig = FakeElement.prototype.focus;
  FakeElement.prototype.focus = function () { focused = this; document.activeElement = this; };
  try {
    const p = confirmAccount(app, 'me@example.com');
    const sheet = sheetNow().item(0);
    const no = sheet.querySelectorAll('[data-answer="no"]').item(0);
    const yes = sheet.querySelectorAll('[data-answer="yes"]').item(0);
    assert.equal(focused, no);
    let prevented = 0;
    const tab = (shiftKey) => sheet.dispatch('keydown', { key: 'Tab', shiftKey, preventDefault() { prevented += 1; } });
    tab(false);
    assert.equal(focused, yes);
    tab(false);
    assert.equal(focused, no);
    tab(true);
    assert.equal(focused, yes);
    assert.equal(prevented, 3);
    sheet.dispatch('keydown', { key: 'a', preventDefault() { prevented += 1; } });
    assert.equal(sheetNow().length, 1);
    assert.equal(prevented, 3);
    no.click();
    assert.equal(await p, false);
  } finally {
    FakeElement.prototype.focus = orig;
    document.activeElement = null;
  }
});

const A = 'a@example.com';
const B = 'b@example.com';
test('whose progress: what happens to whom, per choice, and the answers', async () => {
  for (const [q, title, fresh, add] of [
    [{ email: B, owner: A, stored: true }, en.whoseTitle(A), en.whoseFreshStored(A), en.whoseAddNote(A, B)],
    [{ email: B, owner: A, stored: false }, en.whoseTitle(A), en.whoseFreshKept(A), en.whoseAddNote(A, B)],
    [{ email: B, owner: '', stored: false }, en.whoseTitleUnknown, en.whoseFreshUnknown, en.whoseAddUnknown(B)],
  ]) {
    for (const answer of ['fresh', 'add', 'no']) {
      const p = askWhose(app, q);
      const sheet = sheetNow().item(0);
      assert.equal(sheet.querySelectorAll('h2').item(0).textContent, title);
      for (const line of [en.whoseBody(B), fresh, en.whoseGone, add]) assert.ok(sheet.textContent.includes(line), line);
      assert.equal(sheet.querySelectorAll('button').length, 3);
      assert.equal(sheet.querySelectorAll('[data-answer="fresh"]').item(0).classList.contains('btn-primary'), q.owner !== '');
      assert.equal(sheet.querySelectorAll('[data-answer="add"]').item(0).classList.contains('btn-primary'), false);
      sheet.querySelectorAll(`[data-answer="${answer}"]`).item(0).click();
      assert.equal(await p, answer);
      assert.equal(sheetNow().length, 0);
    }
  }
});

test('whose progress: Escape is "no", and both addresses are text, never markup', async () => {
  const p = askWhose(app, { email: EVIL, owner: EVIL, stored: false });
  const sheet = sheetNow().item(0);
  assert.equal(sheet.querySelectorAll('img').length, 0);
  assert.ok(sheet.textContent.includes(EVIL));
  sheet.dispatch('keydown', { key: 'Escape', preventDefault() {} });
  assert.equal(await p, 'no');
});
