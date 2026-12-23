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

installFakeDom();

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
  constructor() { this.enabled = true; this.readyState = 'live'; this.listeners = []; }
  stop() { this.readyState = 'ended'; }
  addEventListener(type, fn) { if (type === 'ended') this.listeners.push(fn); }
  lose() { this.readyState = 'ended'; for (const fn of this.listeners) fn(); }
}
class FakeRecorder {
  constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; env.recorders.push(this); }
  start() { this.state = 'recording'; this.enabledAtStart = env.tracks.at(-1).enabled; }
  stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob([new Uint8Array(8)]) }); this.onstop(); }, 1); }
}
class FakeCtx {
  async decodeAudioData() { const d = env.samples; return { sampleRate: SR, getChannelData: () => d }; }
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

const { voicePart, ECHO_TAIL_MS } = await import('../src/ui/voicepart.js');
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

test('"Done" while the phone is still reading stops the voice', async () => {
  reset();
  env.samples = quiet(3);
  const vp = mk();
  btn(vp, t('replyStart')).click();
  await wait(10);
  btn(vp, t('replyHear')).click();
  btn(vp, t('replyEnd')).click();
  await wait(20);
  assert.equal(env.speaking, false);
  assert.equal(env.tracks[0].readyState, 'ended');
  vp.cleanup();
});

for (const [name, lose] of [['the app goes to the background', () => hidden()], ['the microphone track ends (a call)', () => env.tracks[0].lose()]]) {
  test(`${name}: microphone and voice stop, nothing is kept, he can start again`, async () => {
    reset();
    env.samples = quiet(3);
    const app = mkApp();
    const vp = mk(app);
    btn(vp, t('replyStart')).click();
    await wait(10);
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
