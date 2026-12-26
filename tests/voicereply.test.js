// Reply (speaking): the other person's lines, one recording for the whole exchange. With a fake microphone,
// recorder, decoder and phone voice: the voice is never in what is measured, the microphone and the voice
// stop when the part is left, the app goes to the background or the track ends, only numbers are stored,
// and without a microphone or a voice it works by reading.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS, translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { analyseTake } from '../src/core/voicestats.js';
import { cutWindows, replyTake } from '../src/core/voicelog.js';

const { FakeElement } = installFakeDom();
// Reduced motion: the card of the part turns at once (ui/voicepart.js).
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });

const SR = 16000;
const tone = (x, from, to, amp = 0.3) => { for (let i = Math.round(from * SR); i < to * SR && i < x.length; i++) x[i] = amp * Math.sin(2 * Math.PI * 200 * (i / SR)); };
const quiet = (seconds) => { const x = new Float32Array(Math.round(seconds * SR)); for (let i = 0; i < x.length; i++) x[i] = 0.0005 * Math.sin(i); return x; };

test('cutWindows takes the read stretches out and moves the moments after them', () => {
  const x = Float32Array.from({ length: 100 }, (_, i) => i);
  const cut = cutWindows(x, 10, [[5, 7], [1, 2], [6, 8]]);
  assert.equal(cut.samples.length, 100 - 10 - 30);
  assert.deepEqual([cut.samples[9], cut.samples[10], cut.samples[39], cut.samples[40]], [9, 20, 49, 80]);
  assert.equal(cut.at(0.5), 0.5);
  assert.equal(cut.at(1.5), 1);
  assert.equal(cut.at(9), 5);
  assert.deepEqual([...cutWindows(x, 10, []).samples], [...x]);
});

test('replyTake: seconds before each answer, and waiting for a new turn is not a pause of his', () => {
  const x = quiet(16);
  tone(x, 2, 3); tone(x, 3.5, 4.5); // answer 1: after 2 s, one pause of 0.5 s inside
  tone(x, 9, 11); // answer 2: the line appeared at 6 s
  const a = analyseTake(x, SR);
  const r = replyTake(a, [0, 6, 13]);
  assert.ok(Math.abs(r.delays[0] - 2) <= 0.15 && Math.abs(r.delays[1] - 3) <= 0.15, String(r.delays));
  assert.equal(r.delays[2], null, 'no answer after the third line');
  assert.equal(r.analysis.pauses.count, 1);
  assert.equal(a.pauses.count, 2, 'without the turns the waiting would count');
  // heard the line first (read at 8 s): counted from the end of the reading; a reading after he began changes nothing
  assert.ok(Math.abs(replyTake(a, [0, 6], [8]).delays[1] - 1) <= 0.15);
  assert.ok(Math.abs(replyTake(a, [0, 6], [10]).delays[1] - 3) <= 0.15);
});

// ---- the part itself ----
const env = {};
function reset() { Object.assign(env, { tracks: [], recorders: [], samples: null, gumDelay: 0, deny: false, synth: [], cancelled: 0, speaking: false, autoEnd: false, clock: 0 }); }
reset();
class FakeTrack {
  constructor() { this.enabled = true; this.readyState = 'live'; this.listeners = { ended: [], mute: [] }; }
  stop() { this.readyState = 'ended'; }
  addEventListener(type, fn) { this.listeners[type].push(fn); }
  lose() { this.readyState = 'ended'; for (const fn of this.listeners.ended) fn(); }
  silence() { this.muted = true; for (const fn of this.listeners.mute) fn(); }
}
class FakeRecorder {
  constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; env.recorders.push(this); }
  start() { this.state = 'recording'; this.enabledAtStart = env.tracks.at(-1).enabled; }
  stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob([new Uint8Array(8)]) }); this.onstop(); }, 1); }
}
class FakeCtx {
  async decodeAudioData() { const d = env.samples; return { sampleRate: SR, duration: d.length / SR, getChannelData: () => d }; }
  close() { return Promise.resolve(); }
}
Object.assign(globalThis.window, {
  isSecureContext: true, MediaRecorder: FakeRecorder, AudioContext: FakeCtx,
  speechSynthesis: {
    getVoices: () => [], get speaking() { return env.speaking; },
    speak(u) { env.synth.push(u); env.speaking = true; },
    cancel() { env.cancelled++; env.speaking = false; },
  },
});
globalThis.MediaRecorder = FakeRecorder;
globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: {
  getUserMedia: async () => {
    if (env.gumDelay) await new Promise((r) => setTimeout(r, env.gumDelay));
    if (env.deny) throw new Error('NotAllowedError');
    const tr = new FakeTrack(); env.tracks.push(tr);
    return { getTracks: () => [tr] };
  },
} });
URL.createObjectURL = () => 'blob:fake/1';
URL.revokeObjectURL = () => {};
document.visibilityState = 'visible';

const { voicePart, ECHO_TAIL_MS, TAP_GUARD_MS } = await import('../src/ui/voicepart.js');
const TAPS = TAP_GUARD_MS + 150; // a next tap that is no double tap; the guard counts from the start of the recording, which comes later on a busy machine
const t = translator('nl');
const LINES = ['Kun je dit vandaag nog doen?', 'Het moet echt vandaag.', 'En morgenochtend dan?'];
const part = (lines = LINES) => ({ id: 'reply', voice: { kind: 'reply', lines, seconds: 60, measure: ['pauses', 'pace'], check: ['heldLine'], compare: 'none' } });
const mkApp = () => ({ t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; } });
const mk = (app = mkApp(), lines) => voicePart(app, { lessonId: 'speak.words.ask', part: part(lines) });
const btn = (vp, label) => [...vp.el.querySelectorAll('button')].find((b) => b.textContent.trim().endsWith(label));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shown = (vp) => [...vp.el.querySelectorAll('.reply-text')].map((p) => p.textContent);
const state = (vp) => [...vp.el.querySelectorAll('.reply-state')].at(-1).textContent;
const hidden = () => { document.visibilityState = 'hidden'; document.dispatchEvent('visibilitychange'); document.visibilityState = 'visible'; };

test('the first line is there with a button to hear it; reading it before the start records nothing', async () => {
  reset();
  const vp = mk();
  assert.deepEqual(shown(vp), [LINES[0]]);
  btn(vp, t('replyHear')).click();
  assert.equal(env.synth.at(-1).text, LINES[0]);
  assert.equal(env.tracks.length, 0);
  vp.cleanup();
  assert.equal(env.speaking, false, 'leaving stops the voice');
});

test('a reply with a text: the facts are there from the start, while he records and after his first answer', async () => {
  reset();
  const p = part();
  p.voice.text = 'De lijnen: 247 en 253 gram.';
  const vp = voicePart(mkApp(), { lessonId: 'speak.structure.check', part: p });
  const facts = () => vp.el.querySelectorAll('.voice-notes').length === 1 && vp.el.querySelector('.voice-notes').textContent.endsWith(p.voice.text);
  assert.ok(facts());
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  assert.ok(facts(), 'recording');
  assert.equal(vp.el.querySelectorAll('.reply-live-controls').length, 1, 'the buttons of a running exchange stay in view (styles.css)');
  btn(vp, t('replyNext')).click();
  assert.equal(shown(vp).length, 2);
  assert.ok(facts(), 'after the first answer');
  const plain = mk();
  assert.equal(plain.el.querySelector('.voice-notes'), null);
  plain.cleanup(); vp.cleanup();
});

test('start while the line is being read: the voice is stopped and the microphone stays muted for the echo tail', async () => {
  reset();
  const vp = mk();
  btn(vp, t('replyHear')).click();
  btn(vp, t('replyStart')).click();
  await wait(20);
  assert.equal(env.speaking, false);
  assert.equal(env.recorders[0].enabledAtStart, false, 'not one sample of the voice');
  assert.equal(state(vp), t('replyWait'));
  await wait(ECHO_TAIL_MS - 200);
  assert.equal(env.tracks[0].enabled, false, 'still inside the tail');
  await wait(400);
  assert.equal(env.tracks[0].enabled, true);
  assert.equal(state(vp), t('replyNow'));
  vp.cleanup();
});

test('a whole exchange: one recording, the read line muted and cut out, delays shown, only numbers stored', async () => {
  reset();
  const app = mkApp();
  const vp = mk(app, LINES.slice(0, 2));
  btn(vp, t('replyStart')).click();
  await wait(1100);
  const t0 = Date.now();
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), LINES.slice(0, 2));
  assert.equal(vp.el.querySelector('.reply-live').textContent, `${t('replyThey')}: ${LINES[1]}`);
  btn(vp, t('replyHear')).click();
  assert.equal(env.tracks[0].enabled, false, 'muted before the phone speaks');
  await wait(400);
  env.speaking = false;
  env.synth.at(-1).onend();
  assert.equal(env.tracks[0].enabled, false, 'still muted when the voice has just ended');
  await wait(ECHO_TAIL_MS + 100);
  assert.equal(env.tracks[0].enabled, true);
  const readFor = (Date.now() - t0) / 1000;
  // What the recorder would hold: an answer, then (inside the muted stretch) a loud sound that must not be
  // measured, then the second answer.
  const x = quiet(1.1 + readFor + 4);
  tone(x, 0.3, 1.0);
  tone(x, 1.2, 1.1 + readFor - 0.15, 0.9);
  tone(x, 1.1 + readFor + 0.5, 1.1 + readFor + 3.5);
  env.samples = x;
  btn(vp, t('replyEnd')).click();
  await wait(40);
  assert.equal(env.recorders.length, 1);
  assert.equal(env.tracks[0].readyState, 'ended');
  assert.equal(app.state.voiceLog.length, 1);
  const take = app.state.voiceLog[0];
  assert.equal(take.kind, 'reply');
  assert.ok(Object.values(take.stats).every((n) => n === null || typeof n === 'number'));
  assert.ok(Math.abs(take.stats.voiced - 3.7) < 0.3, `only his own speech: ${take.stats.voiced}`);
  assert.equal(take.stats.pauses, 0, 'waiting for the second line is no pause');
  const json = JSON.stringify(app.state);
  assert.ok(!json.includes(LINES[0]) && !json.includes('blob:'), 'no line and no audio in the state');
  const text = vp.el.textContent;
  assert.match(text, /Antwoord 1: je begon na 0,3 seconden/);
  assert.match(text, /Antwoord 2: je begon na 0,[3-7] seconden/);
  assert.ok(vp.el.querySelector('.voice-audio'), 'listen back');
  [...vp.el.querySelectorAll('button')].find((b) => b.textContent === t('voiceYes')).click();
  assert.equal(vp.isDone(), true);
  btn(vp, t('voiceAgain')).click();
  assert.deepEqual(shown(vp), [LINES[0]]);
  assert.ok(btn(vp, t('replyStart')));
  vp.cleanup();
});

test('said aloud, the last line read out on the back, and "say it again": the voice stops and the first line is not taken for heard', async () => {
  reset();
  env.deny = true;
  const vp = mk(mkApp(), LINES.slice(0, 2));
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyNext')).click();
  await wait(TAPS);
  btn(vp, t('voiceSaidIt')).click();
  btn(vp, t('replyHear')).click();
  assert.equal(env.speaking, true);
  btn(vp, t('voiceSayAgain')).click();
  assert.equal(env.speaking, false);
  await wait(ECHO_TAIL_MS + 100);
  assert.deepEqual(shown(vp), [LINES[0]]);
  assert.equal(btn(vp, t('replyHear')).getAttribute('aria-disabled'), null);
  vp.cleanup();
});

test('"Done" while the phone is still reading stops the voice', async () => {
  reset();
  env.samples = quiet(3);
  const vp = mk(mkApp(), LINES.slice(0, 1));
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyHear')).click();
  btn(vp, t('replyEnd')).click();
  await wait(20);
  assert.equal(env.speaking, false);
  assert.equal(env.tracks[0].readyState, 'ended');
  vp.cleanup();
});

for (const [name, lose] of [['the app goes to the background', () => hidden()], ['the microphone track ends (a call)', () => env.tracks[0].lose()], ['the phone silences the microphone (a call)', () => env.tracks[0].silence()]]) {
  test(`${name}: microphone and voice stop, nothing is kept, he can start again`, async () => {
    reset();
    env.samples = quiet(3);
    const app = mkApp();
    const vp = mk(app);
    btn(vp, t('replyStart')).click();
    await wait(TAPS);
    btn(vp, t('replyNext')).click();
    btn(vp, t('replyHear')).click();
    lose();
    await wait(20);
    assert.equal(env.speaking, false);
    assert.equal(env.tracks[0].readyState, 'ended');
    assert.equal(env.recorders[0].state, 'inactive');
    assert.equal(app.state.voiceLog.length, 0);
    assert.ok(vp.el.textContent.includes(STRINGS.nl.voiceStopped));
    assert.deepEqual(shown(vp), [LINES[0]]);
    btn(vp, t('replyStart')).click();
    await wait(10);
    assert.equal(env.recorders.length, 2);
    vp.cleanup();
    assert.equal(env.tracks[1].readyState, 'ended');
  });
}

test('the app hidden while the microphone is still being asked for: the late stream is closed', async () => {
  reset();
  env.gumDelay = 20;
  const vp = mk();
  btn(vp, t('replyStart')).click();
  document.visibilityState = 'hidden';
  document.dispatchEvent('visibilitychange');
  await wait(60);
  document.visibilityState = 'visible';
  assert.equal(env.tracks[0].readyState, 'ended');
  assert.equal(env.recorders.length, 0);
  assert.ok(btn(vp, t('replyStart')));
  vp.cleanup();
});

test('permission refused: read the lines one by one and say it out loud', async () => {
  reset();
  env.deny = true;
  const app = mkApp();
  const vp = mk(app);
  btn(vp, t('replyStart')).click();
  await wait(10);
  assert.ok(vp.el.textContent.includes(STRINGS.nl.voiceNoMic));
  assert.equal(btn(vp, t('voiceSaidIt')), undefined, 'first all the lines');
  btn(vp, t('replyNext')).click();
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), LINES);
  btn(vp, t('voiceSaidIt')).click();
  [...vp.el.querySelectorAll('button')].find((b) => b.textContent === t('voiceYes')).click();
  assert.equal(vp.isDone(), true);
  assert.equal(app.state.voiceLog.length, 0);
  vp.cleanup();
});

test('a line is drawn as text, never as markup', () => {
  reset();
  const vp = mk(mkApp(), ['<img src=x onerror=alert(1)>']);
  assert.deepEqual(shown(vp), ['<img src=x onerror=alert(1)>']);
  assert.equal(vp.el.querySelector('img'), null);
  vp.cleanup();
});

test('a browser without a voice: no button to hear, the rest is the same', async () => {
  reset();
  // voiceSupported is read when core/voice.js loads, so this needs its own copy of the modules
  const { execFileSync } = await import('node:child_process');
  const code = `
    const { installFakeDom } = await import('./tests/fixtures/fakedom.js');
    installFakeDom();
    const { voicePart } = await import('./src/ui/voicepart.js');
    const vp = voicePart({ t: (k) => k, lang: 'nl', state: {} }, { lessonId: 'x', part: { id: 'r', voice: { kind: 'reply', lines: ['een', 'twee'], seconds: 30, measure: ['pauses'], check: ['heldLine'] } } });
    const labels = () => [...vp.el.querySelectorAll('button')].map((b) => b.textContent.trim());
    console.log(labels().join());
    [...vp.el.querySelectorAll('button')].at(-1).click();
    console.log(labels().join());
    vp.cleanup();`;
  const out = execFileSync(process.execPath, ['--input-type=module', '-e', code], { cwd: new URL('..', import.meta.url), encoding: 'utf8' }).trim().split('\n');
  assert.deepEqual(out, ['replyNext', 'voiceSaidIt']);
});

test('stopped before the last line: half an exchange is thrown away, also when he spoke enough', async () => {
  reset();
  env.samples = quiet(6); tone(env.samples, 0.5, 5);
  const app = mkApp();
  const vp = mk(app);
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  assert.equal(btn(vp, t('replyEnd')), undefined, 'no "Done" before the last line');
  btn(vp, t('voiceStop')).click();
  await wait(30);
  assert.equal(app.state.voiceLog.length, 0);
  assert.equal(env.tracks[0].readyState, 'ended');
  assert.ok(vp.el.textContent.includes(STRINGS.nl.replyNotAll));
  assert.equal(vp.el.querySelector('.voice-checks'), null);
  assert.ok(btn(vp, t('replyStart')));
  vp.cleanup();
});

test('the screen is kept on during a take and let go after it, after leaving and when the lock comes late', async () => {
  reset();
  const locks = [];
  let delay = 0;
  navigator.wakeLock = { request: async () => { if (delay) await wait(delay); const l = { held: true, async release() { this.held = false; } }; locks.push(l); return l; } };
  try {
    env.samples = quiet(3);
    const vp = mk(mkApp(), LINES.slice(0, 1));
    btn(vp, t('replyStart')).click();
    await wait(TAPS);
    assert.deepEqual(locks.map((l) => l.held), [true]);
    btn(vp, t('replyEnd')).click();
    await wait(30);
    assert.deepEqual(locks.map((l) => l.held), [false]);
    vp.cleanup();
    delay = 20;
    const vp2 = mk();
    btn(vp2, t('replyStart')).click();
    await wait(10);
    vp2.cleanup();
    await wait(40);
    assert.deepEqual(locks.map((l) => l.held), [false, false]);
    delay = 0;
    // every voice part, not only reply
    const plain = voicePart(mkApp(), { lessonId: 'l', part: { id: 'p', voice: { kind: 'free', seconds: 60, measure: ['pauses'], check: ['calmPace'] } } });
    btn(plain, t('voiceRecord')).click();
    await wait(10);
    assert.equal(locks[2].held, true);
    plain.cleanup();
    await wait(5);
    assert.equal(locks[2].held, false);
  } finally { delete navigator.wakeLock; }
});

test('a recorder that starts late: the read stretch is cut where it is in the sound', async () => {
  reset();
  const app = mkApp();
  const vp = mk(app, LINES.slice(0, 1));
  btn(vp, t('replyStart')).click();
  await wait(1000);
  const from = 1.0;
  btn(vp, t('replyHear')).click();
  await wait(400);
  env.speaking = false; env.synth.at(-1).onend();
  await wait(ECHO_TAIL_MS + 60);
  const to = 1.0 + 0.4 + ECHO_TAIL_MS / 1000;
  await wait(1000);
  // The sound lacks its first 0.5 s: everything sits 0.5 s earlier than the clock says.
  const late = 0.5;
  const x = quiet(to + 1.06 - late);
  tone(x, from - late + 0.05, to - late - 0.05, 0.9); // in the muted stretch: must be cut
  tone(x, to - late + 0.2, to - late + 0.9); // his answer, 0.2 s after the microphone came back
  env.samples = x;
  btn(vp, t('replyEnd')).click();
  await wait(40);
  const take = app.state.voiceLog[0];
  assert.ok(Math.abs(take.stats.voiced - 0.7) <= 0.1, `only his answer: ${take.stats.voiced}`);
  assert.match(vp.el.textContent, /Antwoord 1: je begon na 0,[1-3] seconden/);
  vp.cleanup();
});

test('a phone that cannot read the line says so; the lines are there to read', async () => {
  reset();
  const vp = mk();
  btn(vp, t('replyHear')).click();
  env.speaking = false;
  env.synth.at(-1).onerror();
  await wait(5);
  await wait(ECHO_TAIL_MS + 50);
  assert.ok(vp.el.textContent.includes(STRINGS.nl.replyNoVoice));
  btn(vp, t('replyHear')).click();
  assert.ok(!vp.el.textContent.includes(STRINGS.nl.replyNoVoice));
  vp.cleanup();
});

test('a voice this part did not start is stopped as well before the microphone listens', async () => {
  reset();
  const vp = mk();
  env.speaking = true;
  btn(vp, t('replyStart')).click();
  await wait(20);
  assert.equal(env.speaking, false);
  assert.equal(env.recorders[0].enabledAtStart, false);
  vp.cleanup();
});

test('while the take is being worked out there is no second Start', async () => {
  reset();
  env.samples = quiet(3);
  const decode = FakeCtx.prototype.decodeAudioData;
  FakeCtx.prototype.decodeAudioData = async function slow() { await wait(60); return decode.call(this); };
  try {
    const vp = mk(mkApp(), LINES.slice(0, 1));
    btn(vp, t('replyStart')).click();
    await wait(TAPS);
    btn(vp, t('replyEnd')).click();
    await wait(10);
    btn(vp, t('replyHear')).click(); // draws the card again
    assert.equal(btn(vp, t('replyStart')), undefined);
    await wait(400);
    assert.ok(vp.el.querySelector('.take-strip'));
    vp.cleanup();
  } finally { FakeCtx.prototype.decodeAudioData = decode; }
});

test('the keyboard keeps its place when the card is drawn again', async () => {
  reset();
  FakeElement.prototype.contains = function contains(n) { for (let x = n; x; x = x.parentNode) if (x === this) return true; return false; };
  FakeElement.prototype.focus = function focus() { document.activeElement = this; };
  try {
    const vp = mk();
    const press = (label) => { const b = btn(vp, label); b.focus(); b.click(); };
    const on = () => document.activeElement.textContent.trim();
    press(t('replyStart'));
    await wait(10);
    assert.equal(on(), t('voiceStop'), 'Start is gone: the main button');
    press(t('replyNext'));
    assert.equal(on(), t('replyNext'));
    press(t('replyHear'));
    assert.equal(on(), t('replyHear'));
    assert.ok(vp.el.contains(document.activeElement), 'the button on the page, not the old one');
    vp.cleanup();
  } finally { delete FakeElement.prototype.contains; FakeElement.prototype.focus = function focus() {}; document.activeElement = null; }
});

test('left while the microphone is still being asked for: the late stream is closed, nothing listens on', async () => {
  reset();
  env.gumDelay = 20;
  const before = (document.listeners.visibilitychange || []).length;
  const vp = mk();
  assert.equal(document.listeners.visibilitychange.length, before + 1);
  btn(vp, t('replyStart')).click();
  vp.cleanup();
  assert.equal(document.listeners.visibilitychange.length, before);
  await wait(50);
  assert.equal(env.tracks[0].readyState, 'ended');
  assert.equal(env.recorders.length, 0);
});

test('hidden, or the recorder stopping by itself on a lost track: a full exchange is still thrown away', async () => {
  for (const lose of [() => hidden(), () => { env.tracks[0].readyState = 'ended'; env.recorders[0].stop(); }]) {
    reset();
    env.samples = quiet(6); tone(env.samples, 0.5, 5);
    const app = mkApp();
    const vp = mk(app, LINES.slice(0, 1));
    btn(vp, t('replyStart')).click();
    await wait(10);
    lose();
    await wait(40);
    assert.equal(app.state.voiceLog.length, 0);
    assert.equal(vp.el.querySelector('.take-strip'), null);
    assert.ok(vp.el.textContent.includes(STRINGS.nl.voiceStopped));
    vp.cleanup();
  }
});

test('"Next line" while the phone reads: the voice stops, and the microphone waits for the new silence only', async () => {
  reset();
  const vp = mk();
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyHear')).click();
  env.speaking = false; env.synth.at(-1).onend(); // the silence after it runs
  await wait(ECHO_TAIL_MS - 200);
  btn(vp, t('replyNext')).click();
  await wait(300); // the first silence would be over by now
  assert.equal(env.tracks[0].enabled, false);
  await wait(ECHO_TAIL_MS - 200);
  assert.equal(env.tracks[0].enabled, true);
  btn(vp, t('replyHear')).click();
  assert.equal(env.speaking, true);
  btn(vp, t('replyNext')).click();
  assert.equal(env.speaking, false);
  assert.equal(env.tracks[0].enabled, false);
  vp.cleanup();
});

test('the time limit stops the take, and the time the phone reads does not count', async () => {
  reset();
  env.samples = quiet(3);
  const one = part(LINES.slice(0, 1));
  one.voice.seconds = 1;
  const vp = voicePart(mkApp(), { lessonId: 'speak.words.ask', part: one });
  btn(vp, t('replyStart')).click();
  await wait(10);
  btn(vp, t('replyHear')).click();
  await wait(1400);
  assert.equal(env.recorders[0].state, 'recording');
  env.speaking = false; env.synth.at(-1).onend();
  await wait(ECHO_TAIL_MS + 1400);
  assert.equal(env.recorders[0].state, 'inactive');
  assert.equal(env.tracks[0].readyState, 'ended');
  vp.cleanup();
});

// ---- hear it first (earFirst), what was in it (after), cut in (cutIn) ----
const withVoice = (over, lines = LINES.slice(0, 2), app = mkApp()) => { const p = part(lines); Object.assign(p.voice, over); return voicePart(app, { lessonId: 'speak.talk.summary', part: p }); };
const readOut = async () => { await wait(320); env.speaking = false; env.synth.at(-1).onend(); };
const has = (vp, key) => vp.el.textContent.includes(STRINGS.nl[key]);

test('earFirst: he hears the line, its text comes after his answer, and a screen reader has it at once', async () => {
  reset();
  const vp = withVoice({ earFirst: true });
  assert.deepEqual(shown(vp), []);
  assert.ok(has(vp, 'replyEarFirst'));
  assert.equal(vp.el.querySelector('.reply-line .sr-only').textContent, LINES[0]);
  assert.match(btn(vp, t('replyRead')).className, /btn-quiet/);
  btn(vp, t('replyHear')).click();
  assert.equal(env.synth.at(-1).text, LINES[0]);
  await readOut();
  await wait(ECHO_TAIL_MS + 50);
  assert.deepEqual(shown(vp), [], 'heard, still not on screen');
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  assert.equal(env.synth.length, 1, 'heard already: Start does not read it again');
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), [LINES[0]], 'the answered line can be read now');
  assert.equal(env.synth.at(-1).text, LINES[1], 'the next line is spoken at once');
  assert.equal(env.tracks[0].enabled, false, 'with the microphone muted');
  assert.equal(vp.el.querySelector('.reply-live').textContent, '', 'no screen reader talking through the voice');
  vp.cleanup();
  assert.equal(env.speaking, false);
});

test('earFirst: Start without having heard the line reads it first, muted from the beginning', async () => {
  for (const half of [false, true]) {
    reset();
    const vp = withVoice({ earFirst: true });
    if (half) btn(vp, t('replyHear')).click(); // and Start before it has ended
    btn(vp, t('replyStart')).click();
    await wait(20);
    assert.equal(env.synth.at(-1).text, LINES[0]);
    assert.equal(env.synth.length, half ? 2 : 1);
    assert.equal(env.speaking, true);
    assert.equal(env.tracks[0].enabled, false);
    await readOut();
    await wait(ECHO_TAIL_MS + 60);
    assert.equal(env.tracks[0].enabled, true);
    assert.equal(state(vp), t('replyNow'));
    vp.cleanup();
  }
});

test('earFirst: "Lees mee" before hearing anything means he reads: every line shows and the phone stays quiet', async () => {
  reset();
  const vp = withVoice({ earFirst: true });
  btn(vp, t('replyRead')).click();
  assert.deepEqual(shown(vp), [LINES[0]]);
  assert.equal(btn(vp, t('replyRead')), undefined);
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), LINES.slice(0, 2));
  assert.equal(env.synth.length, 0);
  assert.ok(vp.el.querySelector('.reply-live').textContent.includes(LINES[1]));
  vp.cleanup();
});

test('earFirst: "Lees mee" after hearing it shows this line only', async () => {
  reset();
  const vp = withVoice({ earFirst: true });
  btn(vp, t('replyHear')).click();
  btn(vp, t('replyRead')).click();
  assert.deepEqual(shown(vp), [LINES[0]]);
  await readOut();
  await wait(ECHO_TAIL_MS + 50);
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), [LINES[0]]);
  vp.cleanup();
});

test('earFirst: the voice fails, or this phone has no voice in his language: the text is there by itself', async () => {
  reset();
  const vp = withVoice({ earFirst: true });
  btn(vp, t('replyHear')).click();
  env.speaking = false; env.synth.at(-1).onerror();
  await wait(5);
  assert.deepEqual(shown(vp), [LINES[0]], 'at once, not after the echo');
  await wait(ECHO_TAIL_MS + 50);
  assert.ok(has(vp, 'replyNoVoice'));
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyNext')).click();
  assert.deepEqual(shown(vp), LINES.slice(0, 2), 'the later lines too');
  assert.equal(env.synth.length, 1, 'it does not try again by itself');
  vp.cleanup();
  const voices = window.speechSynthesis.getVoices;
  try {
    window.speechSynthesis.getVoices = () => [{ lang: 'en-US' }];
    const other = withVoice({ earFirst: true });
    assert.deepEqual(shown(other), [LINES[0]]);
    assert.equal(btn(other, t('replyRead')), undefined);
    other.cleanup();
    window.speechSynthesis.getVoices = () => [{ lang: 'nl-NL' }];
    const own = withVoice({ earFirst: true });
    assert.deepEqual(shown(own), []);
    own.cleanup();
  } finally { window.speechSynthesis.getVoices = voices; }
});

test('earFirst: "Record again" starts afresh: the line is hidden and Start reads it again', async () => {
  reset();
  env.samples = quiet(6); tone(env.samples, 0.5, 5);
  const vp = withVoice({ earFirst: true }, LINES.slice(0, 1));
  btn(vp, t('replyHear')).click();
  await readOut();
  await wait(ECHO_TAIL_MS + 50);
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  btn(vp, t('replyEnd')).click();
  await wait(40);
  assert.deepEqual(shown(vp), [LINES[0]], 'after the take he can read it');
  btn(vp, t('voiceAgain')).click();
  assert.deepEqual(shown(vp), []);
  btn(vp, t('replyStart')).click();
  await wait(20);
  assert.equal(env.synth.length, 2);
  assert.equal(env.tracks.at(-1).enabled, false);
  vp.cleanup();
});

test('earFirst without a microphone: hear, answer, hear; "Lees mee" is there; after the last answer all is on screen, with what was in it', async () => {
  reset();
  env.deny = true;
  const vp = withVoice({ earFirst: true, after: 'Een <b>feit</b> en een zorg.' });
  btn(vp, t('replyStart')).click();
  await wait(10);
  assert.ok(has(vp, 'voiceNoMic'));
  assert.ok(btn(vp, t('replyRead')));
  btn(vp, t('replyNext')).click();
  assert.equal(env.synth.at(-1).text, LINES[1]);
  assert.equal(vp.el.querySelector('.voice-after'), null, 'not before he has answered');
  btn(vp, t('voiceSaidIt')).click();
  assert.deepEqual(shown(vp), LINES.slice(0, 2));
  const box = vp.el.querySelector('.voice-after');
  assert.ok(box.textContent.includes(t('replyAfter')) && box.textContent.includes('Een <b>feit</b> en een zorg.'), 'as text, never as markup');
  assert.equal(box.querySelector('b'), null);
  vp.cleanup();
});

test('after: shown with the take, before the self-check, and gone when he records again', async () => {
  reset();
  env.samples = quiet(6); tone(env.samples, 0.5, 5);
  const app = mkApp();
  const vp = withVoice({ after: 'Een feit en een zorg.' }, LINES.slice(0, 1), app);
  btn(vp, t('replyStart')).click();
  await wait(TAPS);
  assert.equal(vp.el.querySelector('.voice-after'), null);
  btn(vp, t('replyEnd')).click();
  await wait(40);
  const kids = [...vp.el.querySelector('.fc-face').children].map((c) => c.className || '');
  assert.ok(kids.findIndex((c) => c.includes('voice-after')) < kids.findIndex((c) => c.includes('voice-checks')));
  assert.ok(kids.some((c) => c.includes('voice-after')));
  assert.ok(!JSON.stringify(app.state).includes('Een feit'), 'nothing of it is stored');
  btn(vp, t('voiceAgain')).click();
  assert.equal(vp.el.querySelector('.voice-after'), null);
  vp.cleanup();
});

test('cutIn: after his seconds the next line comes by itself, spoken, once; a tap on the old place at that moment does nothing', async () => {
  reset();
  const vp = withVoice({ cutIn: 1 }, LINES);
  btn(vp, t('replyStart')).click();
  await wait(700);
  assert.equal(shown(vp).length, 1);
  await wait(700);
  assert.deepEqual(shown(vp), LINES.slice(0, 2));
  assert.equal(env.synth.at(-1).text, LINES[1]);
  assert.equal(env.tracks[0].enabled, false, 'muted while it is spoken');
  btn(vp, t('replyNext')).click();
  assert.equal(shown(vp).length, 2, 'he meant the line before');
  await readOut();
  await wait(ECHO_TAIL_MS + 1500);
  assert.equal(shown(vp).length, 2, 'the third line waits for his tap');
  btn(vp, t('replyNext')).click();
  assert.equal(shown(vp).length, 3);
  assert.equal(env.synth.length, 1, 'and is read on a tap only, as before');
  vp.cleanup();
});

test('cutIn on the last line: "Klaar" does not end the take in the moment it appears under his thumb', async () => {
  reset();
  const vp = withVoice({ cutIn: 1 });
  btn(vp, t('replyStart')).click();
  await wait(1350);
  assert.equal(shown(vp).length, 2);
  btn(vp, t('replyEnd')).click();
  assert.equal(env.recorders[0].state, 'recording');
  await wait(800);
  btn(vp, t('replyEnd')).click();
  assert.equal(env.recorders[0].state, 'inactive');
  vp.cleanup();
});

test('cutIn: he taps on himself first, then nobody cuts in; time in which the phone reads does not count', async () => {
  reset();
  const vp = withVoice({ cutIn: 1 }, LINES);
  btn(vp, t('replyStart')).click();
  await wait(100);
  btn(vp, t('replyHear')).click();
  await wait(1400);
  assert.equal(shown(vp).length, 1, 'he has not had his second yet');
  env.speaking = false; env.synth.at(-1).onend();
  await wait(ECHO_TAIL_MS + 50);
  btn(vp, t('replyNext')).click();
  await wait(1500);
  assert.equal(shown(vp).length, 2);
  vp.cleanup();
});

for (const [name, stop, key] of [
  ['stopped before anybody cuts in', async (vp) => { await wait(400); btn(vp, t('voiceStop')).click(); }, 'replyNotAll'],
  ['stopped while the other cuts in, one line still to come', async (vp) => { await wait(2100); btn(vp, t('voiceStop')).click(); }, 'replyNotAll'],
  ['the app hidden while the other cuts in', async () => { await wait(1400); hidden(); }, 'voiceStopped'],
]) test(`cutIn, ${name}: voice and microphone off, nothing kept, no line comes later, he can start again`, async () => {
  reset();
  env.samples = quiet(6); tone(env.samples, 0.5, 5);
  const app = mkApp();
  const vp = withVoice({ cutIn: 1 }, LINES, app);
  btn(vp, t('replyStart')).click();
  await stop(vp);
  await wait(1300);
  assert.equal(env.speaking, false);
  assert.equal(env.tracks[0].readyState, 'ended');
  assert.equal(app.state.voiceLog.length, 0);
  assert.ok(has(vp, key));
  assert.deepEqual(shown(vp), [LINES[0]]);
  btn(vp, t('replyStart')).click();
  await wait(1400);
  assert.equal(shown(vp).length, 2, 'and is cut in on again');
  vp.cleanup();
});

test('cutIn: leaving the part halfway ends it all', async () => {
  reset();
  const vp = withVoice({ cutIn: 1 });
  btn(vp, t('replyStart')).click();
  await wait(300);
  vp.cleanup();
  await wait(1200);
  assert.equal(env.synth.length, 0);
  assert.equal(env.tracks[0].readyState, 'ended');
});

test('replyTake after a cut-in: who simply talks on answered after 0 seconds, not never', () => {
  const x = quiet(8);
  tone(x, 1, 6);
  const a = analyseTake(x, SR);
  assert.deepEqual(replyTake(a, [0, 3], [], true).delays.map((d) => Math.round(d)), [1, 0]);
  assert.equal(replyTake(a, [0, 3]).delays[1], null, 'a reply without a cut-in is measured as before');
  const y = quiet(8);
  tone(y, 1, 3.1); tone(y, 5, 7); // he stops as the other begins
  assert.ok(Math.abs(replyTake(analyseTake(y, SR), [0, 3], [], true).delays[1] - 2) <= 0.2);
});

test('a reply without the three fields is drawn as before', () => {
  reset();
  const vp = mk();
  assert.equal(btn(vp, t('replyRead')), undefined);
  assert.equal(vp.el.querySelector('.reply-line .sr-only'), null);
  assert.equal(vp.el.querySelector('.voice-after'), null);
  vp.cleanup();
});

test('a double tap: Start does not also skip the first line, "Volgende zin" does not also end the take', async () => {
  reset();
  const vp = mk(mkApp(), LINES.slice(0, 2));
  btn(vp, t('replyStart')).click();
  await wait(20);
  btn(vp, t('replyNext')).click();
  assert.equal(shown(vp).length, 1, 'the second tap of a double tap on Start');
  await wait(TAP_GUARD_MS);
  btn(vp, t('replyNext')).click();
  assert.equal(shown(vp).length, 2);
  btn(vp, t('replyEnd')).click();
  assert.equal(env.recorders[0].state, 'recording');
  await wait(TAP_GUARD_MS + 10);
  btn(vp, t('replyEnd')).click();
  assert.equal(env.recorders[0].state, 'inactive');
  vp.cleanup();
});

for (const [name, stop] of [['the app was hidden', async () => hidden()], ['he stopped too soon', async (vp) => { btn(vp, t('voiceStop')).click(); }]]) test(`earFirst: ${name}: starting again is afresh, the line is spoken and hidden again`, async () => {
  reset();
  env.samples = quiet(6);
  const vp = withVoice({ earFirst: true }, LINES);
  btn(vp, t('replyHear')).click();
  btn(vp, t('replyRead')).click();
  await readOut();
  await wait(ECHO_TAIL_MS + 50);
  btn(vp, t('replyStart')).click();
  await wait(TAP_GUARD_MS + 20);
  await stop(vp);
  await wait(30);
  assert.deepEqual(shown(vp), []);
  const before = env.synth.length;
  btn(vp, t('replyStart')).click();
  await wait(20);
  assert.equal(env.synth.length, before + 1);
  assert.equal(env.synth.at(-1).text, LINES[0]);
  vp.cleanup();
});

test('a phone that speaks unasked says so before he starts, and only then', async () => {
  reset();
  for (const over of [{ cutIn: 5 }, { earFirst: true }]) {
    const vp = withVoice(over);
    assert.ok(has(vp, 'replyAloudNote'), JSON.stringify(over));
    btn(vp, t('replyStart')).click();
    await wait(20);
    assert.ok(!has(vp, 'replyAloudNote'), 'not while he talks');
    vp.cleanup();
  }
  const plain = mk();
  assert.ok(!has(plain, 'replyAloudNote'));
  plain.cleanup();
  const reads = withVoice({ earFirst: true });
  btn(reads, t('replyRead')).click();
  assert.ok(!has(reads, 'replyAloudNote'), 'he reads, so it stays quiet');
  reads.cleanup();
  const voices = window.speechSynthesis.getVoices;
  try {
    window.speechSynthesis.getVoices = () => [{ lang: 'en-US' }];
    const mute = withVoice({ cutIn: 5 });
    assert.ok(!has(mute, 'replyAloudNote'), 'no voice in his language');
    mute.cleanup();
  } finally { window.speechSynthesis.getVoices = voices; }
});

test('cutIn: the screen reader does not talk through the voice, and has the line when the voice fails', async () => {
  reset();
  const vp = withVoice({ cutIn: 1 });
  btn(vp, t('replyStart')).click();
  await wait(1400);
  const live = () => vp.el.querySelector('.reply-live').textContent;
  assert.equal(env.synth.at(-1).text, LINES[1]);
  assert.ok(!live().includes(LINES[1]));
  env.speaking = false; env.synth.at(-1).onerror();
  await wait(5);
  assert.ok(live().includes(LINES[1]));
  vp.cleanup();
});
