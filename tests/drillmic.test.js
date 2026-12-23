// A speaking round never keeps the microphone open behind the app, started from a lesson, from home or in the daily
// session: switching away during the round closes it, saves nothing and brings back the start of the round with a
// line that says why. A typed round, the start screen and a finished round stay as they are.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import nl from '../src/content/prompts.nl.js';
import { drillPrompt } from '../src/core/lessondrill.js';

installFakeDom();
Object.getPrototypeOf(document.createElement('div').constructor.prototype).scrollIntoView = () => {};
// The countdown ring is an svg made from a string, which the fake DOM does not read.
document.createElementNS = () => { const el = document.createElement('div'); el.querySelector = () => document.createElement('div'); return el; };
const kept = new Map();
globalThis.localStorage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)), removeItem: (k) => kept.delete(k) };
const recs = [];
globalThis.window.SpeechRecognition = class {
  constructor() { recs.push(this); this.on = false; }
  start() { this.on = true; }
  stop() { this.on = false; setTimeout(() => this.onend && this.onend(), 0); }
};
const locks = [];
Object.defineProperty(globalThis.navigator, 'wakeLock', { configurable: true, value: { request: async () => { const l = { held: true, release: async () => { l.held = false; } }; locks.push(l); return l; } } });
document.visibilityState = 'visible';
const taken = { live: 0 };
globalThis.navigator.mediaDevices = { getUserMedia: async () => { taken.live++; const tr = { readyState: 'live', stop() { if (this.readyState === 'live') { this.readyState = 'ended'; taken.live--; } } }; return { getTracks: () => [tr], getAudioTracks: () => [tr] }; } };
globalThis.window.MediaRecorder = globalThis.MediaRecorder = class { constructor() { this.state = 'inactive'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; setTimeout(() => this.onstop && this.onstop(), 0); } };
const { renderRound } = await import('../src/ui/round.js');
const { renderConversation } = await import('../src/ui/conversation.js');
const { renderSituation } = await import('../src/ui/situation.js');

const t = translator('nl');
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const flip = (to) => { document.visibilityState = to; document.dispatchEvent('visibilitychange'); };

async function start({ lessonRound, mode = 'speak', session = null, record = false }) {
  const calls = [];
  const base = defaultState();
  const app = {
    t, lang: 'nl', content: nl, session, lessonRound, state: { ...base, settings: { ...base.settings, mode, record, voiceStats: false } },
    setState(s) { this.state = s; }, updateSettings() {}, go: (s, p) => calls.push([s, p]),
  };
  const root = document.createElement('div');
  const leave = renderRound(app, { prompt: drillPrompt({ id: 'real', promptId: 'work:w01' }, nl), modifier: null }, root);
  const press = (label) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label).click();
  press(t('start'));
  await tick(5);
  if ([...root.querySelectorAll('button')].some((b) => b.textContent.trim() === t('goNow'))) press(t('goNow'));
  await tick(5);
  return { app, calls, leave, root };
}
const LESSON = { subject: 'speak', lessonId: 'speak.words.ask', back: true };

test('switching away during a drill of a lesson closes the microphone and starts the round again, with the reason', async () => {
  recs.length = 0; locks.length = 0;
  const { calls, leave } = await start({ lessonRound: LESSON });
  assert.equal(recs.at(-1).on, true, 'listening');
  assert.equal(locks.at(-1).held, true, 'the screen stays on, so a dark screen does not end the round');
  flip('hidden');
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'round');
  assert.equal(calls[0][1].prompt.id, 'work:w01');
  assert.equal(calls[0][1].notice, t('drillStopped'));
  leave(); // what app.go does with the old screen
  await tick(5);
  assert.ok(recs.every((r) => !r.on), 'nothing listens any more');
  assert.ok(locks.every((l) => !l.held), 'the screen may go dark again');
  flip('hidden');
  assert.equal(calls.length, 1, 'the left screen hears nothing');
  document.visibilityState = 'visible';
});

test('a round of its own and one of the daily session stop the same way, on the same round of the session', async () => {
  const session = { index: 1, prompts: [{}, {}, {}], xp: 12 };
  for (const x of [{ lessonRound: null }, { lessonRound: null, session }]) {
    recs.length = 0; locks.length = 0;
    const { app, calls, leave } = await start(x);
    assert.equal(recs.at(-1).on, true, 'listening');
    assert.equal(locks.at(-1).held, true);
    flip('hidden');
    assert.equal(calls.length, 1);
    assert.equal(calls[0][0], 'round');
    assert.equal(calls[0][1].notice, t('drillStopped'));
    leave();
    await tick(5);
    assert.ok(recs.every((r) => !r.on) && locks.every((l) => !l.held));
    assert.equal(app.session, x.session || null);
    if (x.session) assert.equal(app.session.index, 1);
    document.visibilityState = 'visible';
  }
});

test('a round that is already finished keeps its result', async () => {
  const { calls, leave, root } = await start({ lessonRound: null });
  [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === t('done')).click();
  flip('hidden');
  await tick(10);
  assert.deepEqual(calls.map((c) => c[0]), ['feedback']);
  leave();
  document.visibilityState = 'visible';
});

test('a typed round and the start of a round go on when the app is hidden', async () => {
  for (const x of [{ lessonRound: LESSON, mode: 'type' }, { lessonRound: null, mode: 'type' }]) {
    const { calls, leave } = await start(x);
    flip('hidden');
    assert.equal(calls.length, 0, JSON.stringify(x));
    leave();
    document.visibilityState = 'visible';
  }
  const app = { t, lang: 'nl', content: nl, session: null, lessonRound: null, state: defaultState(), setState(s) { this.state = s; }, go() { assert.fail('left the start screen'); } };
  const leave = renderRound(app, { prompt: drillPrompt({ id: 'real', promptId: 'work:w01' }, nl), modifier: null }, document.createElement('div'));
  flip('hidden');
  leave();
  document.visibilityState = 'visible';
});

test('what is said about the microphone and the speech recognition is true for both', () => {
  for (const lang of ['nl', 'en']) {
    const note = translator(lang)('drillSpeechNote');
    assert.match(note, lang === 'nl' ? /kan de audio naar de maker van de browser sturen/ : /may send the audio to the browser’s maker/);
    assert.match(note, lang === 'nl' ? /typen/i : /type/i);
  }
});

test('when the recognition fails he types on, and the recorder does not go on listening', async () => {
  recs.length = 0;
  const { leave } = await start({ lessonRound: null, record: true });
  assert.equal(taken.live, 1, 'the recorder holds the microphone');
  recs.at(-1).onerror({ error: 'network' });
  await tick(5);
  assert.equal(taken.live, 0, 'closed when he goes on typing');
  leave();
});

test('a round with a recording closes its microphone too when the app is hidden', async () => {
  const { calls, leave } = await start({ lessonRound: null, record: true });
  assert.equal(taken.live, 1);
  flip('hidden');
  assert.equal(calls.at(-1)[1].notice, t('drillStopped'));
  leave();
  await tick(5);
  assert.equal(taken.live, 0);
  document.visibilityState = 'visible';
});

test('the practice conversation: hidden while he talks closes the microphone, keeps the conversation and asks this answer again', async () => {
  recs.length = 0;
  const base = defaultState();
  const app = { t, lang: 'nl', content: nl, state: { ...base, settings: { ...base.settings, mode: 'speak' } }, setState(s) { this.state = s; }, go() { assert.fail('left the conversation'); } };
  const root = document.createElement('div');
  const leave = renderConversation(app, {}, root);
  const press = (label) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label).click();
  const talk = () => root.querySelector('.mic').onclick(); // set as a property, which the fake DOM's click() skips
  press(t('start'));
  await tick(20);
  flip('hidden'); // not listening yet: nothing changes
  assert.ok(!root.textContent.includes(t('answerStopped')));
  talk();
  assert.equal(recs.at(-1).on, true);
  flip('hidden');
  assert.equal(recs.at(-1).on, false);
  assert.ok(root.textContent.includes(t('answerStopped')));
  assert.equal(root.querySelectorAll('.msg-partner').length, 1, 'the conversation is still there');
  talk(); // and he can go on
  assert.equal(recs.at(-1).on, true);
  leave();
  assert.equal(recs.at(-1).on, false);
  document.visibilityState = 'visible';
});

test('the situation: hidden while he talks closes the microphone and keeps what he said', async () => {
  recs.length = 0;
  const { sampleModule } = await import('./fixtures/micro-sample.js');
  const { normaliseModule } = await import('../src/content/courses/index.js');
  const mod = normaliseModule(sampleModule('nl'));
  const app = { t, lang: 'nl', content: nl, navSeq: 1, state: defaultState(), openModule: async () => mod, go() { assert.fail('left the situation'); } };
  const root = document.createElement('div');
  const leave = renderSituation(app, { subject: 'eng', moduleId: 'eng.sample', lessonId: mod.lessons[0].id }, root);
  await tick(5);
  const mic = root.querySelector('.mic-btn');
  mic.click();
  assert.equal(recs.at(-1).on, true);
  root.querySelector('.sit-answer').value = 'Wat ik al zei';
  flip('hidden');
  assert.equal(recs.at(-1).on, false);
  assert.ok(mic.textContent.includes(t('sitSpeak')), 'the button offers to speak again');
  assert.equal(root.querySelector('.sit-answer').value, 'Wat ik al zei');
  mic.click();
  assert.equal(recs.at(-1).on, true);
  leave();
  assert.equal(recs.at(-1).on, false);
  document.visibilityState = 'visible';
});
