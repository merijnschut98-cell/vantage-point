// The recorder of a round never leaves a microphone open that it opened itself.
import { test } from 'node:test';
import assert from 'node:assert/strict';

let live = 0;
const stream = () => { live += 1; let on = true; return { getTracks: () => [{ stop() { if (on) { on = false; live -= 1; } } }] }; };
let Recorder = class { constructor() { throw new Error('NotSupportedError'); } };
const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
set('window', { MediaRecorder: true });
set('navigator', { mediaDevices: { getUserMedia: async () => stream() } });
set('MediaRecorder', class { constructor(s) { return new Recorder(s); } });
const { createRecorder } = await import('../src/core/recorder.js');

test('a phone that gives the microphone but cannot record: the microphone closes at once', async () => {
  const r = createRecorder();
  assert.equal(await r.start(), false);
  assert.equal(live, 0);
  assert.equal(await r.stop(), null);
});

test('a recorder that stopped by itself: the microphone closes on stop', async () => {
  Recorder = class { constructor() { this.state = 'inactive'; } start() {} };
  const r = createRecorder();
  assert.equal(await r.start(), true);
  assert.equal(await r.stop(), null);
  assert.equal(live, 0);
});

test('the microphone is taken away halfway: what was recorded until then is kept', async () => {
  let made;
  const before = Recorder;
  Recorder = class { constructor() { made = this; this.state = 'inactive'; this.mimeType = 'audio/webm'; } start() { this.state = 'recording'; } };
  const r = createRecorder();
  await r.start();
  made.state = 'inactive'; // the browser stops it and hands over what it has
  made.ondataavailable({ data: new Blob(['half a take']) });
  const blob = await r.stop();
  Recorder = before;
  assert.equal(await blob.text(), 'half a take');
  assert.equal(live, 0);
});

test('a microphone the round holds stays open: its owner closes it', async () => {
  const shared = stream();
  const r = createRecorder();
  await r.start(shared);
  await r.stop();
  assert.equal(live, 1);
  shared.getTracks()[0].stop();
});
