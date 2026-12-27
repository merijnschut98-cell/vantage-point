// The microphone of the situation: leaving, going back, the turn and another app all stop it, and a late word or error
// of an old recording never frees the new one. The final recording: locked until its take, and closed when he has left.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { loadModule } from '../src/content/courses/index.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
document.visibilityState = 'visible';
const recs = [];
window.webkitSpeechRecognition = class {
  constructor() { this.on = false; recs.push(this); }
  start() { this.on = true; }
  stop() { this.on = false; }
  hears(text) { this.onresult({ results: [Object.assign([{ transcript: text }], { isFinal: true })] }); }
};
const running = () => recs.filter((r) => r.on).length;
const { renderSituation } = await import('../src/ui/situation.js');
const t = translator('nl');
const tick = () => new Promise((r) => setTimeout(r, 0));

async function world() {
  recs.length = 0;
  const app = {
    t, lang: 'nl', state: defaultState(), navSeq: 1, content: {}, setState(s) { this.state = s; }, go() {}, today: () => '2026-12-27',
    openModule: (s, m) => loadModule(s, m, 'nl'), startSayIt() {},
  };
  const root = document.createElement('div');
  const leave = renderSituation(app, { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask' }, root);
  await tick(); await tick();
  root.querySelector('.sit-scene-card').querySelector('.reel-next').click();
  const ask = root.querySelector('.sit-ask-card');
  return { root, leave, ask, mic: () => ask.querySelector('.mic-btn'), field: () => ask.querySelector('.sit-answer') };
}

test('leaving the screen, a card back and the turn each stop the microphone', async () => {
  let w = await world();
  w.mic().click();
  assert.equal(running(), 1);
  w.leave();
  assert.equal(running(), 0, 'leaving');

  w = await world();
  w.mic().click();
  w.ask.querySelector('.reel-prev').click();
  assert.equal(running(), 0, 'a card back');
  assert.ok(!w.ask.hasAttribute('data-no-swipe'));
  w.leave();

  w = await world();
  w.mic().click();
  recs[0].hears('Waar zit het verlies?');
  w.ask.querySelector('.sit-done').click(); await tick();
  assert.equal(running(), 0, 'the turn');
  assert.ok(w.ask.querySelector('.fc-back').textContent.includes('Waar zit het verlies?'));
  w.leave();
});

test('an error of the recording before does not cut the new one loose', async () => {
  const w = await world();
  w.mic().click();
  w.mic().click(); // stop
  w.mic().click(); // and again
  assert.equal(running(), 1);
  recs[0].onerror({ error: 'network' });
  assert.ok(w.ask.hasAttribute('data-no-swipe'), 'the new one still listens, and the card says so');
  w.leave();
  assert.equal(running(), 0);
});

test('the final recording: the card stays while the phone asks for the microphone, and one that comes late is closed', async () => {
  let give;
  const live = { on: 0 };
  Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: () => new Promise((r) => { give = r; }) } });
  window.isSecureContext = true;
  globalThis.MediaRecorder = window.MediaRecorder = class { start() { this.state = 'recording'; } stop() { this.state = 'inactive'; } };
  globalThis.AudioContext = window.AudioContext = class {};
  const { renderPiece } = await import('../src/ui/spokencheck.js');
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; }, go() {}, openModule: (s, m) => loadModule(s, m, 'nl') };
  const root = document.createElement('div');
  const leave = renderPiece(app, { moduleId: 'speak.words' }, root);
  await tick(); await tick();
  const card = root.querySelector('.spoken-card');
  const press = (label) => { const b = [...card.querySelectorAll('button')].find((x) => x.textContent.trim() === label); assert.ok(b, label); b.click(); };
  press(t('voiceRecord'));
  const track = { stop() { live.on--; }, addEventListener() {}, enabled: true, readyState: 'live' };
  card.querySelector('.reel-next').click();
  assert.ok(!card.hasAttribute('aria-hidden'));
  leave();
  live.on++;
  give({ getTracks: () => [track] }); await tick(); await tick();
  assert.equal(live.on, 0, 'a microphone that comes after he left is closed at once');
});
