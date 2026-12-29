// Step 8 of the cards plan turned the voice part into a card. What it stores and when the lesson may go on must not
// have moved: these expectations were recorded on the code before the change and passed there unchanged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { analyseTake, summarise } from '../src/core/voicestats.js';

installFakeDom();
const SR = 16000;
function speech(seconds = 5) {
  const x = new Float32Array(SR * seconds);
  for (let i = 0; i < x.length; i++) { const s = i / SR; x[i] = (s % 1.6) < 1.2 ? 0.3 * Math.sin(2 * Math.PI * 200 * s) : 0.0005 * Math.sin(i); }
  return x;
}
const env = { samples: speech(), deny: false };
class Rec {
  constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; }
  start() { this.state = 'recording'; }
  stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob([new Uint8Array(64)]) }); this.onstop(); }, 1); }
}
class Ctx {
  async decodeAudioData() { return { sampleRate: SR, duration: env.samples.length / SR, getChannelData: () => env.samples }; }
  close() { return Promise.resolve(); }
}
// Reduced motion: a card that turns is there at once.
Object.assign(globalThis.window, { isSecureContext: true, MediaRecorder: Rec, AudioContext: Ctx, matchMedia: (q) => ({ matches: /reduce/.test(q) }) });
globalThis.MediaRecorder = Rec;
Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => {
  if (env.deny) throw new Error('NotAllowedError');
  return { getTracks: () => [{ stop() {} }] };
} } });
URL.createObjectURL = () => 'blob:fake/1';
URL.revokeObjectURL = () => {};
document.visibilityState = 'visible';

const { voicePart } = await import('../src/ui/voicepart.js');
const t = translator('nl');
const wait = (ms = 20) => new Promise((r) => setTimeout(r, ms));
const part = (kind = 'read', over = {}) => ({ id: 'p1', voice: { kind, ...(kind === 'reply' ? { lines: ['Een?', 'Twee?'] } : { text: 'Hallo | wereld.' }), seconds: 60, measure: ['pauses', 'pace'], check: ['pauseAtMarks', 'calmPace'], compare: 'previous', ...over } });
function world(p = part(), opts = {}) {
  env.samples = speech(); env.deny = false;
  const writes = [];
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { writes.push(s); this.state = s; } };
  const changes = [];
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: p, onChange: (ok) => changes.push(ok), ...opts });
  const btn = (label) => [...vp.el.querySelectorAll('button')].find((b) => b.textContent.trim().endsWith(label));
  const all = (label) => [...vp.el.querySelectorAll('button')].filter((b) => b.textContent.trim() === label);
  const press = async (label, ms) => { const b = btn(label); assert.ok(b, `no button ${label}`); b.click(); await wait(ms); };
  const check = () => { for (const b of all(t('voiceYes'))) b.click(); };
  return { app, vp, writes, changes, btn, all, press, check };
}
const take = async (w) => { await w.press(t('voiceRecord')); await w.press(t('voiceStop'), 60); };
const entry = (p, stats) => ({ lessonId: 'speak.voice.pause', partId: p.id, kind: p.voice.kind, lang: 'nl', stats });
const logged = (w) => w.app.state.voiceLog.map(({ ts, ...rest }) => { assert.ok(Math.abs(Date.now() - ts) < 10000); return rest; });

test('a take: one write, the numbers of the take and nothing else; done when the self-check is in', async () => {
  const p = part();
  const w = world(p);
  await take(w);
  assert.equal(w.writes.length, 1);
  assert.deepEqual(logged(w), [entry(p, summarise(analyseTake(speech(), SR)))]);
  assert.deepEqual({ ...w.app.state, voiceLog: [] }, { ...defaultState(), voiceLog: [] }, 'nothing else moved: no XP, no progress');
  assert.deepEqual(w.changes, [false]);
  w.check();
  assert.deepEqual(w.changes, [false, false, true]);
  assert.equal(w.vp.isDone(), true);
  assert.equal(w.writes.length, 1, 'the self-check is not stored');
  await w.press(t('voiceAgain'));
  assert.equal(w.vp.isDone(), false, 'again: the take is gone and so is being done');
  assert.deepEqual(w.changes.at(-1), false);
  await take(w);
  assert.equal(w.vp.isDone(), true, 'the answers are kept');
  assert.equal(w.writes.length, 2);
  assert.equal(w.app.state.voiceLog.length, 2);
  w.vp.cleanup();
});

test('a too quiet take is stored and is not done until he says he said it; recording again keeps that', async () => {
  const p = part();
  const w = world(p);
  env.samples = speech(5).map((v, i) => (i < SR * 2 ? v : 0));
  await take(w);
  assert.equal(w.app.state.voiceLog.length, 1);
  assert.equal(w.all(t('voiceYes')).length, 0, 'no self-check yet');
  await w.press(t('voiceSaidIt'));
  w.check();
  assert.equal(w.vp.isDone(), true);
  await w.press(t('voiceAgain'));
  assert.equal(w.vp.isDone(), true, 'he had said it: still done');
  assert.equal(w.changes.at(-1), true);
  assert.equal(w.writes.length, 1);
  w.vp.cleanup();
});

test('a take too short to measure: nothing stored, not done', async () => {
  const w = world();
  env.samples = new Float32Array(SR / 4);
  await take(w);
  assert.equal(w.writes.length, 0);
  assert.equal(w.vp.isDone(), false);
  assert.ok(w.btn(t('voiceRecord')));
  w.vp.cleanup();
});

test('no microphone: "I said it out loud" and the self-check finish it, nothing is stored', async () => {
  const w = world();
  env.deny = true;
  await w.press(t('voiceRecord'));
  await w.press(t('voiceSaidIt'));
  assert.equal(w.vp.isDone(), false);
  w.check();
  assert.equal(w.vp.isDone(), true);
  assert.equal(w.changes.at(-1), true);
  assert.equal(w.writes.length, 0);
  w.vp.cleanup();
});

test('the module piece stores nothing, and recording again starts afresh', async () => {
  const w = world(part(), { piece: true });
  await take(w);
  w.check();
  assert.equal(w.vp.isDone(), true);
  await w.press(t('voiceAgain'));
  assert.equal(w.vp.isDone(), false);
  await take(w);
  assert.equal(w.vp.isDone(), false, 'the answers were thrown away too');
  assert.equal(w.writes.length, 0);
  w.vp.cleanup();
});

test('a whole reply: one entry for the exchange', async () => {
  const p = part('reply', { compare: 'none', check: ['heldLine'] });
  const w = world(p);
  await w.press(t('replyStart'), 450);
  await w.press(t('replyNext'), 450);
  await w.press(t('replyEnd'), 60);
  assert.equal(w.writes.length, 1);
  const [got] = logged(w);
  assert.deepEqual({ ...got, stats: Object.keys(got.stats) }, entry(p, Object.keys(summarise(analyseTake(speech(), SR)))));
  w.check();
  assert.equal(w.vp.isDone(), true);
  w.vp.cleanup();
});
