// The speaking round as one card that turns at the end of the take (design 2026-12-24-everything-in-cards-design.md, 3.4).
// Every drill runs through it, so most of this is about what may not happen: a take lost, or a round counted twice.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import nl from '../src/content/prompts.nl.js';
import { drillPrompt } from '../src/core/lessondrill.js';

installFakeDom();
Object.getPrototypeOf(document.createElement('div').constructor.prototype).scrollIntoView = () => {};
document.createElementNS = () => { const el = document.createElement('div'); el.querySelector = () => document.createElement('div'); return el; };
const kept = new Map();
globalThis.localStorage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)), removeItem: (k) => kept.delete(k) };
let still = false;
globalThis.window.matchMedia = (q) => ({ matches: still && /reduce/.test(q) });
const recs = [];
globalThis.window.SpeechRecognition = class {
  constructor() { recs.push(this); this.on = false; }
  start() { this.on = true; }
  stop() { this.on = false; setTimeout(() => this.onend && this.onend(), 0); }
  say(text) { this.onresult({ results: [Object.assign([{ transcript: text }], { isFinal: true })] }); }
};
document.visibilityState = 'visible';
const mic = { live: 0, refuse: false };
globalThis.navigator.mediaDevices = { getUserMedia: async () => {
  if (mic.refuse) throw new Error('NotAllowedError');
  mic.live++;
  const tr = { readyState: 'live', stop() { if (this.readyState === 'live') { this.readyState = 'ended'; mic.live--; } } };
  mic.track = tr;
  return { getTracks: () => [tr], getAudioTracks: () => [tr] };
} };
globalThis.window.MediaRecorder = globalThis.MediaRecorder = class {
  constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; }
  start() { this.state = 'recording'; }
  stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob(['sound']) }); this.onstop(); }, 0); }
};
URL.createObjectURL = () => 'blob:x';
URL.revokeObjectURL = () => {};
const { renderRound } = await import('../src/ui/round.js');
const { renderFeedback } = await import('../src/ui/feedback.js');
const { stepBack } = await import('../src/ui/backnav.js');

const t = translator('nl');
const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));
// On a busy computer 15 ms can be too short for the recorder to stop: wait for the thing itself, not for the clock.
const until = async (ok) => { for (let i = 0; i < 1000 && !ok(); i++) await tick(2); };
const TURN = 150 + 360 + 360 + 60;
const EIGHT = 'een twee drie vier vijf zes zeven acht';

// The app with its real way from the round to the feedback screen: the cleanup first, then the new screen.
function world({ mode = 'speak', record = false, session = null, lessonRound = null, level = 1, voiceStats = false } = {}) {
  recs.length = 0;
  document.visibilityState = 'visible';
  globalThis.window.speechSynthesis = undefined;
  const base = defaultState();
  const root = document.createElement('div');
  let cleanup = null;
  const app = {
    t, lang: 'nl', content: nl, session, lessonRound, calls: [], ended: [],
    state: { ...base, drillLevels: { ...base.drillLevels, frame: level }, settings: { ...base.settings, mode, record, voiceStats }, ui: { ...(base.ui || {}), recordAsked: true } },
    setState(s) { this.state = s; }, updateSettings() {}, toast() {}, today: () => '2026-12-25', addToSession() {},
    nextAfterRound(r) { this.ended.push(r); this.go('home'); },
    go(screen, params = {}) {
      this.calls.push([screen, params]);
      if (cleanup) cleanup();
      cleanup = null;
      root.replaceChildren();
      root.dataset.screen = screen;
      if (screen === 'round') cleanup = renderRound(app, params, root);
      if (screen === 'feedback') cleanup = renderFeedback(app, params, root);
    },
  };
  const find = (label) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
  const press = (label) => { const b = find(label); assert.ok(b, `no button ${label}`); if (!b.disabled) b.click(); };
  return { app, root, find, press, card: () => root.querySelector('.round-card'), back: () => stepBack(app, root, document), leave: () => app.go('home'), screens: () => app.calls.map((c) => c[0]) };
}
const PROMPT = drillPrompt({ id: 'real', promptId: 'work:w01' }, nl);
async function take(opts, prompt = PROMPT) {
  const w = world(opts);
  w.app.go('round', { prompt, modifier: null });
  w.press(t('start'));
  await tick();
  if (w.find(t('goNow'))) w.press(t('goNow'));
  await tick();
  return w;
}
const filled = (root) => [...root.querySelectorAll('.btn-primary')].map((b) => b.textContent.trim());

test('the round is one card, with one filled button in every state; speak or type and harder are quiet', async () => {
  const w = world();
  w.app.go('round', { prompt: PROMPT, modifier: null });
  assert.equal(w.root.querySelectorAll('.reel-card').length, 1);
  assert.deepEqual(filled(w.card()), [t('start')]);
  assert.ok(w.find(t('harderOn')).classList.contains('btn-quiet'));
  const type = [...w.root.querySelectorAll('.segmented button')][1];
  type.click();
  assert.equal([...w.root.querySelectorAll('.segmented button')][1].getAttribute('aria-checked'), 'true');
  w.leave();
  const run = await take();
  assert.equal(run.root.querySelectorAll('.reel-card').length, 1);
  assert.deepEqual(filled(run.card()), [t('done')]);
  assert.equal(run.card().getAttribute('aria-label'), t('roundRuns'));
  run.leave();
});

test('a running take locks the card: a swipe or a key goes nowhere, and the reel leaves the touch alone', async () => {
  const w = await take();
  const card = w.card();
  assert.notEqual(card.getAttribute('data-no-swipe'), null);
  for (const key of ['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp']) document.dispatchEvent('keydown', { key });
  card.click(); // a tap on the card turns nothing
  await tick(20);
  assert.deepEqual(w.screens(), ['round']);
  assert.ok(w.find(t('done')), 'still the take');
  assert.equal(recs.at(-1).on, true);
  w.leave();
});

test('the phone’s back during a take asks first, the second leaves; the cross leaves at once; before the take back leaves', async () => {
  for (const mode of ['speak', 'type']) {
    const w = await take({ mode });
    w.back();
    assert.deepEqual(w.screens(), ['round'], 'the take still runs');
    assert.equal(w.root.querySelector('.round-leave').textContent, t('roundLeave'));
    if (mode === 'speak') assert.equal(recs.at(-1).on, true);
    w.back();
    assert.deepEqual(w.screens(), ['round', 'home']);
    await tick();
    assert.ok(recs.every((r) => !r.on));
    assert.equal(w.app.state.history.length, 0);
  }
  const x = await take();
  x.root.querySelector('.icon-btn').click();
  assert.deepEqual(x.screens(), ['round', 'home']);
  const intro = world();
  intro.app.go('round', { prompt: PROMPT, modifier: null });
  intro.back();
  assert.deepEqual(intro.screens(), ['round', 'home']);
});

test('the end of the take turns the card: the front until it stands on its side, then what he said and the four numbers', async () => {
  const w = await take({ record: true });
  recs.at(-1).say(`ehm ${EIGHT} <b>x</b>`);
  const card = w.card();
  w.press(t('done'));
  await tick(15);
  assert.deepEqual(w.screens(), ['round', 'feedback']);
  assert.equal(w.card(), card, 'the same card');
  assert.ok(card.querySelector('.fc-front') && !card.querySelector('.fc-back'), 'no back before the turn');
  assert.equal(card.querySelector('.reel-row'), null, 'no arrow before the turn');
  assert.equal(mic.live, 0, 'the microphone is closed');
  await tick(TURN);
  const back = card.querySelector('.fc-back');
  assert.ok(back && !card.querySelector('.fc-front'));
  assert.equal(back.querySelector('.fc-title').textContent, t('yourAnswer'));
  assert.equal(back.querySelector('.transcript').textContent, `ehm ${EIGHT} <b>x</b>`, 'stored text goes in as text');
  assert.equal(back.querySelectorAll('.transcript b').length, 0);
  assert.equal(back.querySelectorAll('.stats .stat').length, 4);
  assert.ok(back.querySelector('audio'), 'and his recording');
  assert.equal(card.querySelectorAll('.reel-row .reel-next').length, 1, 'the way to the next card');
  assert.equal(card.getAttribute('data-no-swipe'), null);
  assert.equal(w.root.querySelectorAll('.transcript').length, 1);
  w.leave();
});

test('reduced motion: the back at once, without a timer', async () => {
  still = true;
  try {
    const w = await take();
    recs.at(-1).say(EIGHT);
    w.press(t('done'));
    await tick(15);
    assert.ok(w.card().querySelector('.fc-back'));
    assert.ok(!w.card().classList.contains('card-turn-out'));
    w.leave();
  } finally { still = false; }
});

test('counted once: Done pressed twice, back in the middle of the turn, and Next after it', async () => {
  const w = await take({ record: true });
  recs.at(-1).say(EIGHT);
  const done = w.find(t('done'));
  done.click(); done.click();
  document.visibilityState = 'hidden'; document.dispatchEvent('visibilitychange'); // a call in the very moment of the end
  document.visibilityState = 'visible';
  await until(() => w.screens().includes('feedback'));
  assert.deepEqual(w.screens(), ['round', 'feedback']);
  assert.equal(w.app.state.history.length, 0, 'not counted by the turn itself');
  const next = w.root.querySelector('[data-back]');
  w.back(); // the card is still turning
  next.click(); // and a late tap
  await tick(TURN);
  assert.equal(w.app.state.history.length, 1);
  assert.equal(w.app.state.history[0].transcript, EIGHT);

  const lesson = await take({ lessonRound: { subject: 'speak', lessonId: 'speak.words.ask', back: true } });
  recs.at(-1).say(EIGHT);
  lesson.press(t('done'));
  await until(() => lesson.screens().includes('feedback'));
  lesson.leave(); // a round of a lesson counts however he leaves, also halfway the turn
  await tick(TURN);
  assert.equal(lesson.app.state.history.length, 1);
});

test('too short: the card buzzes, does not turn, stores nothing, and offers again or on', async () => {
  for (const said of ['', 'ja hoor']) {
    const w = await take();
    if (said) recs.at(-1).say(said);
    const card = w.card();
    w.press(t('done'));
    await tick(TURN);
    assert.equal(w.card(), card);
    assert.ok(card.classList.contains('fc-buzz'));
    assert.ok(!card.classList.contains('card-turn-out') && !card.querySelector('.fc-back'));
    assert.ok(card.querySelector('.prompt-card'), 'the assignment is still there');
    assert.ok(card.textContent.includes(t('tooShort')));
    assert.deepEqual(filled(card), [t('retry')]);
    assert.equal(w.app.state.history.length, 0);
    w.press(t('retry'));
    assert.deepEqual(w.screens(), ['round', 'feedback', 'round']);
    assert.ok(w.find(t('start')));
    w.leave();
  }
  const w = await take();
  w.press(t('done'));
  await tick(15);
  w.back();
  assert.equal(w.app.ended.length, 1, 'back goes on without a result, as Skip does');
  assert.equal(w.app.ended[0], undefined);
});

test('the double tap on Start does not end the take', async () => {
  const w = await take();
  const btn = w.find(t('done'));
  let ended = false;
  const tap = { type: 'click', detail: 2, stopPropagation() { ended = true; }, preventDefault() {} };
  for (const fn of w.card().listeners.click) fn(tap);
  assert.ok(ended, 'the second tap is stopped on the card');
  assert.ok(!btn.disabled);
  assert.deepEqual(w.screens(), ['round']);
  w.leave();
});

test('the time runs out while he taps Done: one feedback screen, one round, microphone closed', async () => {
  const w = world({ record: true });
  w.app.go('round', { prompt: PROMPT, modifier: null, timing: { prepS: 0, answerS: 0.3, questions: 1 } });
  w.press(t('start'));
  await tick();
  recs.at(-1).say(EIGHT);
  const done = w.find(t('done'));
  for (let i = 0; i < 60 && w.screens().length < 2; i++) { await tick(10); if (i > 20) for (const fn of done.listeners.click) fn({}); }
  await tick(TURN);
  assert.deepEqual(w.screens(), ['round', 'feedback']);
  assert.equal(mic.live, 0);
  w.press(t('next'));
  assert.equal(w.app.state.history.length, 1);
});

test('every way out of a take closes the microphone, also when only the voice meter holds it', async () => {
  for (const opts of [{ record: true }, { voiceStats: true }, { record: true, voiceStats: true }]) {
    for (const out of [(w) => w.root.querySelector('.icon-btn').click(), (w) => { w.back(); w.back(); }, (w) => w.press(t('done'))]) {
      const w = await take(opts);
      assert.equal(mic.live, 1, 'one microphone for everything');
      out(w);
      await tick(30);
      assert.equal(mic.live, 0);
      assert.ok(recs.every((x) => !x.on));
      w.leave();
    }
  }
});

// A real tap (with its detail) as the card's own listener meets it. True when it is stopped there.
const stopped = (el, detail) => {
  let hit = false;
  for (const fn of el.listeners.click || []) fn({ type: 'click', detail, stopPropagation() { hit = true; }, preventDefault() {} });
  return hit;
};

test('too short: a tap meant for Done does not land on Again or Skip, which come in its place; a key does', async () => {
  const w = await take();
  w.press(t('done'));
  await tick(15);
  const front = w.card().querySelector('.fc-front');
  assert.ok(stopped(front, 2), 'the second tap of a double one');
  assert.ok(stopped(front, 1), 'a tap just after the time ran out');
  assert.ok(!stopped(front, 0), 'Enter and Space');
  await tick(520);
  assert.ok(!stopped(front, 1), 'and a real tap after it');
  w.leave();
});

test('the thinking time runs out under his thumb: the tap on "ready" does not end the take', async () => {
  const w = world();
  w.app.go('round', { prompt: PROMPT, modifier: null, timing: { prepS: 0.05, answerS: 30, questions: 1 } });
  w.press(t('start'));
  await tick();
  assert.ok(w.find(t('goNow')));
  await tick(220);
  assert.ok(w.find(t('done')), 'the take began by itself');
  assert.ok(stopped(w.card(), 1));
  await tick(520);
  assert.ok(!stopped(w.card(), 1));
  w.leave();
});

test('who hears the screen: the focus stays on the card after Start, the take is announced, and nothing talks through it', async (ctx) => {
  const w = world({ record: true });
  w.app.go('round', { prompt: PROMPT, modifier: null, timing: { prepS: 0, answerS: 30, questions: 1 } });
  const start = w.find(t('start'));
  const proto = Object.getPrototypeOf(start);
  const { focus } = proto;
  proto.focus = function real() { document.activeElement = this; };
  ctx.after(() => { proto.focus = focus; document.activeElement = null; });
  start.focus();
  start.click();
  assert.equal(document.activeElement, w.card(), 'not lost with the disabled button while the microphone opens');
  await tick();
  assert.equal(document.activeElement, w.card());
  assert.ok([...w.root.querySelectorAll('.sr-only')].some((p) => p.getAttribute('role') === 'status' && p.textContent === t('roundRuns')));
  assert.equal(w.root.querySelector('.live').getAttribute('aria-live'), null);
  w.leave();
});

// ---- the microphone goes wrong
test('no permission: he types on the same card, and the round counts as any other', async () => {
  for (const refuse of [true, false]) {
    mic.refuse = refuse; // the recorder's own request refused too, or only the recogniser's
    const w = await take({ record: true });
    recs.at(-1).onerror({ error: 'not-allowed' });
    await tick();
    assert.ok(w.card().textContent.includes(t('micDenied')));
    assert.equal(w.card().getAttribute('aria-label'), t('typeNow'));
    assert.equal(mic.live, 0);
    assert.ok(!w.card().classList.contains('card-turn-out'));
    w.root.querySelector('.type-input').value = EIGHT;
    w.press(t('done'));
    await tick(TURN);
    assert.equal(w.card().querySelector('.fc-back .transcript').textContent, EIGHT);
    w.press(t('next'));
    assert.equal(w.app.state.history.length, 1);
    assert.equal(w.app.state.history[0].mode, 'type');
  }
  mic.refuse = false;
});

test('the microphone lost halfway (a call takes it, or it is pulled out): what he said stays, and he types on', async () => {
  for (const error of ['audio-capture', 'network']) {
    const w = await take({ record: true });
    recs.at(-1).say('dit had ik al gezegd');
    if (mic.track) mic.track.stop();
    recs.at(-1).onerror({ error });
    await tick();
    const field = w.root.querySelector('.type-input');
    assert.equal(field.value, 'dit had ik al gezegd');
    assert.equal(mic.live, 0);
    field.value += ' en dit typ ik erbij';
    w.press(t('done'));
    await tick(TURN);
    assert.equal(w.card().querySelector('.transcript').textContent, 'dit had ik al gezegd en dit typ ik erbij');
    w.press(t('next'));
    assert.equal(w.app.state.history.length, 1);
  }
});

test('the recognition breaks off and comes back by itself (a short interruption): the take goes on and keeps every word', async () => {
  const w = await take();
  recs.at(-1).say('eerst zei ik dit');
  recs.at(-1).onerror({ error: 'aborted' });
  recs.at(-1).onend();
  await tick();
  assert.equal(recs.length, 2, 'it listens again');
  recs.at(-1).say('en daarna nog dat');
  w.press(t('done'));
  await tick(TURN);
  assert.equal(w.card().querySelector('.transcript').textContent, 'eerst zei ik dit en daarna nog dat');
  w.leave();
});

test('the app to the background or a call halfway: the start of the round on a fresh card, with the reason, nothing stored', async () => {
  const w = await take({ record: true });
  recs.at(-1).say(EIGHT);
  document.visibilityState = 'hidden'; document.dispatchEvent('visibilitychange');
  await tick();
  assert.deepEqual(w.screens(), ['round', 'round']);
  assert.equal(w.card().querySelector('.fc-face').children[0].textContent, t('drillStopped'), 'at the top, not under Start');
  assert.equal(w.card().getAttribute('data-no-swipe'), null);
  assert.ok(w.find(t('start')));
  assert.equal(mic.live, 0);
  assert.equal(w.app.state.history.length, 0);
  document.visibilityState = 'visible';
  w.press(t('start'));
  await tick();
  assert.ok(!w.card().textContent.includes(t('drillStopped')), 'the new take does not say that it stopped');
  w.leave();
});

test('the frames drill: the structure he picks turns the card to the right one, one choice counts and the clock does not wait', async () => {
  const w = world({ mode: 'type', level: 3 });
  w.app.go('round', { prompt: drillPrompt({ id: 'frame', promptId: 'frame:f02' }, nl), modifier: null });
  w.press(t('start'));
  await tick();
  const [one, two] = [...w.root.querySelectorAll('.frame-pick button')];
  one.click();
  assert.ok(two.disabled);
  assert.ok(w.card().querySelector('.frame-pick'), 'the question until the card has turned');
  await tick(TURN);
  assert.ok(!w.card().querySelector('.frame-pick'));
  assert.ok(w.card().querySelector('.frame-name'));
  assert.ok(w.card().querySelector('.ring-wrap'));
  w.leave();
});

test('feedback without the card of a round (the conversation): the back is there at once', () => {
  const w = world({ mode: 'type' });
  w.app.go('feedback', { prompt: PROMPT, transcript: EIGHT, durationS: 20, targetS: 60, mode: 'type', audio: null });
  assert.ok(w.card().querySelector('.fc-back .transcript'));
  assert.ok(w.card().classList.contains('deck-top'));
  w.leave();
});
