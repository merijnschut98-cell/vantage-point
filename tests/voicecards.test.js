// The voice part and the drill part of a lesson as cards that turn (design 2026-12-24-everything-in-cards, 3.5).
// What they store is guarded in voicestored.test.js; this is about the two sides and what may not happen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import nl from '../src/content/prompts.nl.js';

const { FakeElement } = installFakeDom();
const SR = 16000;
function speech(seconds = 5) {
  const x = new Float32Array(SR * seconds);
  for (let i = 0; i < x.length; i++) { const s = i / SR; x[i] = (s % 1.6) < 1.2 ? 0.3 * Math.sin(2 * Math.PI * 200 * s) : 0.0005 * Math.sin(i); }
  return x;
}
const env = { samples: speech(), deny: false, still: false };
class Rec {
  constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; }
  start() { this.state = 'recording'; }
  stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob([new Uint8Array(64)]) }); this.onstop(); }, 1); }
}
class Ctx {
  async decodeAudioData() { return { sampleRate: SR, duration: env.samples.length / SR, getChannelData: () => env.samples }; }
  close() { return Promise.resolve(); }
}
Object.assign(globalThis.window, { isSecureContext: true, MediaRecorder: Rec, AudioContext: Ctx, matchMedia: (q) => ({ matches: env.still && /reduce/.test(q) }) });
globalThis.MediaRecorder = Rec;
Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => {
  if (env.deny) throw new Error('NotAllowedError');
  return { getTracks: () => [{ stop() {} }] };
} } });
URL.createObjectURL = () => 'blob:fake/1';
URL.revokeObjectURL = () => {};
document.visibilityState = 'visible';

const { voicePart } = await import('../src/ui/voicepart.js');
const { drillCard } = await import('../src/ui/drillround.js');
const t = translator('nl');
const wait = (ms = 20) => new Promise((r) => setTimeout(r, ms));
const TURN = 150 + 360 + 60;
const part = (over = {}) => ({ id: 'p1', voice: { kind: 'read', text: 'Hallo | wereld.', seconds: 60, measure: ['pauses', 'pace'], check: ['calmPace'], compare: 'previous', ...over } });
function world(p = part()) {
  Object.assign(env, { samples: speech(), deny: false, still: false });
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; } };
  const changes = [];
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: p, onChange: (ok) => changes.push(ok) });
  const btn = (label) => [...vp.el.querySelectorAll('button')].find((b) => b.textContent.trim().endsWith(label));
  const press = async (label, ms) => { const b = btn(label); assert.ok(b, `no button ${label}`); b.click(); await wait(ms); };
  const face = () => vp.el.querySelector('.fc').children[0];
  return { app, vp, changes, btn, press, face, isBack: () => face().classList.contains('fc-back') };
}
const take = async (w) => { await w.press(t('voiceRecord')); await w.press(t('voiceStop'), 40); };
// A tap of a finger or mouse on the card: the listener on the root sees it before the button does.
const tap = (el, detail = 1) => { let stopped = false; el.dispatch('click', { detail, preventDefault() { stopped = true; }, stopPropagation() {} }); return stopped; };

test('the front holds the words and Record; the end of the take turns the card to the take and the self-check', async () => {
  const w = world();
  assert.ok(!w.isBack());
  assert.ok(w.face().querySelector('.voice-text'));
  assert.equal([...w.vp.el.querySelectorAll('.btn-primary')].length, 1);
  assert.equal(w.face().querySelector('.voice-checks'), null);
  await take(w);
  assert.ok(!w.isBack(), 'the turn takes a moment');
  assert.ok(w.face().hasAttribute('inert'), 'the side that goes takes no tap');
  await wait(TURN);
  assert.ok(w.isBack());
  assert.equal(w.face().querySelector('.fc-title').textContent, t('voiceBackTake'));
  assert.ok(w.face().querySelector('.take-strip'));
  assert.ok(w.face().querySelector('.voice-audio'));
  assert.ok(w.face().querySelector('.voice-text'), 'the words to check himself against');
  assert.ok(w.face().querySelector('.voice-checks'));
  assert.equal(w.vp.el.querySelectorAll('.btn-primary').length, 0, 'no filled button on the back');
  assert.ok(w.btn(t('voiceAgain')).classList.contains('btn-quiet'));
  w.vp.cleanup();
});

test('reduced motion: the back is there at once', async () => {
  const w = world();
  env.still = true;
  await take(w);
  assert.ok(w.isBack());
  w.vp.cleanup();
});

test('"Record again" turns the card back; a new take turns it again', async () => {
  const w = world();
  await take(w);
  await wait(TURN);
  await w.press(t('voiceAgain'), TURN);
  assert.ok(!w.isBack());
  assert.equal(w.face().querySelector('.take-strip'), null);
  assert.ok(w.btn(t('voiceRecord')));
  await take(w);
  await wait(TURN);
  assert.ok(w.isBack());
  w.vp.cleanup();
});

test('a take too short to measure does not turn the card: it buzzes and says why', async () => {
  const w = world();
  env.samples = new Float32Array(SR / 4);
  const make = URL.createObjectURL;
  let kept = 0;
  URL.createObjectURL = () => { kept++; return 'blob:fake/1'; };
  await take(w);
  URL.createObjectURL = make;
  assert.equal(kept, 0, 'nothing to listen back to, so nothing of the sound is kept');
  assert.ok(!w.isBack());
  assert.equal(w.face().querySelector('.notice').textContent, t('voiceTooShort'));
  assert.ok(w.vp.el.classList.contains('fc-buzz'));
  assert.ok(tap(w.vp.el), 'Record came where Stop was: not for this tap');
  await wait(520);
  assert.ok(!tap(w.vp.el));
  w.vp.cleanup();
});

test('the second tap of a double tap on Record does not stop the take; a key press is never dropped', async () => {
  const w = world();
  await w.press(t('voiceRecord'));
  assert.ok(tap(w.vp.el, 2));
  assert.ok(!tap(w.vp.el, 1), 'a first tap on Stop counts');
  await wait(520);
  assert.ok(!tap(w.vp.el, 2));
  await w.press(t('voiceStop'), 40);
  await wait(TURN);
  assert.ok(tap(w.vp.el), 'just turned: not for this tap');
  assert.ok(!tap(w.vp.el, 0), 'Enter or Space');
  await wait(520);
  assert.ok(!tap(w.vp.el));
  w.vp.cleanup();
});

test('while the take runs the card cannot be swiped; nothing is read out into the microphone but the button that has the focus', async () => {
  const w = world();
  const old = FakeElement.prototype.focus;
  FakeElement.prototype.focus = function focus() { document.activeElement = this; };
  w.btn(t('voiceRecord')).focus();
  await w.press(t('voiceRecord'));
  FakeElement.prototype.focus = old;
  assert.equal(w.vp.el.getAttribute('data-no-swipe'), '');
  assert.equal(document.activeElement, w.btn(t('voiceStop')), 'a screen reader hears "Stop": the take runs');
  document.activeElement = null;
  assert.equal(w.vp.el.querySelectorAll('[aria-live]').length, 0);
  await w.press(t('voiceStop'), 40);
  assert.equal(w.vp.el.getAttribute('data-no-swipe'), null);
  w.vp.cleanup();
});

test('too quiet, said aloud, recorded again: the front stays on the card, with Stop, while the take runs', async () => {
  const w = world();
  env.samples = speech(5).map((v, i) => (i < SR * 2 ? v : 0));
  await take(w);
  await wait(TURN);
  await w.press(t('voiceSaidIt'), 40);
  assert.ok(tap(w.vp.el), 'the self-check came where "I said it" was');
  await w.press(t('voiceAgain'), TURN);
  await w.press(t('voiceRecord'), TURN);
  assert.ok(!w.isBack(), 'he can still see what he says');
  assert.ok(w.btn(t('voiceStop')), 'and he can stop the microphone');
  env.samples = speech();
  await w.press(t('voiceStop'), 40);
  await wait(TURN);
  assert.ok(w.isBack());
  assert.ok(w.face().querySelector('.take-strip'));
  assert.equal(w.app.state.voiceLog.length, 2);
  w.vp.cleanup();
});

test('listening back stops at once when he turns the card back or leaves it', async () => {
  for (const leave of [(w) => w.btn(t('voiceAgain')).click(), (w) => w.vp.cleanup()]) {
    const w = world();
    await take(w);
    await wait(TURN);
    const audio = w.face().querySelector('.voice-audio');
    const did = [];
    audio.pause = () => did.push('pause');
    audio.load = () => did.push('load');
    leave(w);
    assert.deepEqual(did, ['pause', 'load'], 'the sound is off');
    assert.equal(audio.getAttribute('src'), null, 'and the element no longer holds the take');
    w.vp.cleanup();
  }
});

test('a refused or a taken microphone changes the button under his thumb: the second tap of a double tap is not for the new one', async () => {
  const w = world();
  env.deny = true;
  await w.press(t('voiceRecord'));
  assert.ok(tap(w.vp.el, 2), '"I said it" is a claim');
  await wait(520);
  assert.ok(!tap(w.vp.el, 1));
  w.vp.cleanup();
  const v = world();
  await v.press(t('voiceRecord'));
  document.visibilityState = 'hidden';
  document.dispatchEvent('visibilitychange');
  document.visibilityState = 'visible';
  assert.ok(v.btn(t('voiceRecord')), 'the take is thrown away');
  assert.ok(tap(v.vp.el), 'a tap on Stop does not open the microphone again');
  v.vp.cleanup();
});

test('no microphone: a quiet "I said it" turns to a back without a strip; "again" turns it to the front and nothing is taken back', async () => {
  const w = world();
  env.deny = true;
  await w.press(t('voiceRecord'));
  assert.ok(!w.isBack());
  assert.ok(w.btn(t('voiceSaidIt')).classList.contains('btn-quiet'));
  await w.press(t('voiceSaidIt'), TURN);
  assert.ok(w.isBack());
  assert.equal(w.face().querySelector('.fc-title').textContent, t('voiceBackSaid'));
  assert.equal(w.btn(t('voiceAgain')), undefined, 'nothing was recorded, so nothing is recorded again');
  assert.equal(w.face().querySelector('.take-strip'), null);
  w.btn(t('voiceYes')).click();
  assert.equal(w.vp.isDone(), true);
  await w.press(t('voiceSayAgain'), TURN);
  assert.ok(!w.isBack());
  assert.equal(w.vp.isDone(), true, 'the lock stays as it was');
  await w.press(t('voiceSaidIt'), TURN);
  assert.ok(w.isBack());
  assert.equal(w.btn(t('voiceYes')).getAttribute('aria-pressed'), 'true');
  w.vp.cleanup();
});

test('a reply without a microphone: line by line, turn, again from the first line', async () => {
  const w = world(part({ kind: 'reply', text: undefined, lines: ['Een?', 'Twee?'], check: ['heldLine'], compare: 'none' }));
  env.deny = true;
  await w.press(t('replyStart'));
  await w.press(t('replyNext'), 40);
  assert.ok(w.vp.el.querySelectorAll('.reply-line')[1].classList.contains('reply-rise'));
  await wait(420);
  await w.press(t('voiceSaidIt'), TURN);
  assert.ok(w.isBack());
  assert.equal(w.face().querySelectorAll('.reply-line').length, 2, 'the whole exchange');
  await w.press(t('voiceSayAgain'), TURN);
  assert.ok(!w.isBack());
  assert.equal(w.face().querySelectorAll('.reply-line').length, 1);
  await w.press(t('replyNext'), 40);
  await wait(720);
  await w.press(t('voiceSaidIt'), TURN);
  assert.ok(w.isBack());
  w.vp.cleanup();
});

test('a reply with facts keeps them on the back', async () => {
  const w = world(part({ kind: 'reply', text: 'De lijnen: 247 gram.', lines: ['Een?'], check: ['heldLine'], compare: 'none' }));
  env.deny = true;
  await w.press(t('replyStart'));
  await w.press(t('voiceSaidIt'), TURN);
  assert.ok(w.isBack());
  assert.ok(w.face().querySelector('.voice-notes').textContent.includes('247 gram'));
  w.vp.cleanup();
});

test('left during the turn or during the decode: nothing is drawn after', async () => {
  const w = world();
  await w.press(t('voiceRecord'));
  w.btn(t('voiceStop')).click();
  w.vp.cleanup();
  await wait(TURN);
  assert.ok(!w.isBack());
  assert.equal(w.app.state.voiceLog.length, 0);
});

const DRILL = { id: 'real', promptId: 'work:w01' };
const drillApp = () => ({ t, lang: 'nl', content: nl });
const card = (over = {}) => {
  const calls = { start: 0, said: 0 };
  env.still = false;
  const el = drillCard(drillApp(), { drill: DRILL, ready: false, onStart: () => calls.start++, onSaid: () => calls.said++, ...over });
  const btn = (label) => [...el.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
  return { el, calls, btn, face: () => el.querySelector('.fc').children[0] };
};

test('the drill card: Start in front; "I said it" turns it to Done with a quiet "again", once', async () => {
  const c = card();
  assert.ok(c.btn(t('drillStart')).classList.contains('btn-primary'));
  assert.ok(c.btn(t('drillSaid')).classList.contains('btn-quiet'));
  c.btn(t('drillSaid')).click();
  c.btn(t('drillSaid')).click();
  assert.equal(c.calls.said, 1);
  assert.ok(c.face().hasAttribute('inert'));
  await wait(TURN);
  assert.ok(c.face().classList.contains('fc-back'));
  assert.equal(c.face().querySelector('.fc-title').textContent.trim(), t('drillDone'));
  assert.ok(c.btn(t('drillAgain')).classList.contains('btn-quiet'));
  assert.equal(c.el.querySelectorAll('.btn-primary').length, 0);
  assert.ok(tap(c.el), '"again" stands where "I said it" stood');
  await wait(520);
  assert.ok(!tap(c.el));
  c.btn(t('drillAgain')).click();
  assert.equal(c.calls.start, 1);
});

test('back from the round, or said before: the card lies turned over and takes a tap at once', () => {
  const c = card({ ready: true });
  assert.ok(c.face().classList.contains('fc-back'));
  assert.ok(!tap(c.el));
  const gone = card({ ready: true, drill: { id: 'real', promptId: 'work:zz9' } });
  assert.equal(gone.el.querySelectorAll('button').length, 0);
  assert.ok(gone.el.textContent.includes(t('drillGone')));
});
