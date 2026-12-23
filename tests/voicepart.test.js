// The voice part on a phone that cannot record: it falls back to "say it out loud" plus the self-check,
// never shows a pass or fail on a number, and never starts the microphone or any recognition.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();
const { voicePart, captureEnv, voiceTextNodes } = await import('../src/ui/voicepart.js');

const t = (k, ...a) => (typeof STRINGS.nl[k] === 'function' ? STRINGS.nl[k](...a) : STRINGS.nl[k]);
const part = { id: 'read', voice: { kind: 'read', text: 'Goedemorgen. | Drie punten, en **dit** is het punt.', seconds: 60, measure: ['pauses', 'pace'], check: ['pauseAtMarks', 'calmPace'], compare: 'previous' } };
const texts = (el) => el.textContent;
const buttons = (el) => el.querySelectorAll('button');

test('captureEnv reads what the browser offers, and a missing API is false rather than an error', () => {
  const e = captureEnv({ isSecureContext: true, MediaRecorder: function MR() {}, AudioContext: function AC() {} }, { mediaDevices: { getUserMedia() {} } });
  assert.deepEqual(e, { secure: true, getUserMedia: true, MediaRecorder: true, AudioContext: true });
  assert.deepEqual(captureEnv({}, {}), { secure: true, getUserMedia: false, MediaRecorder: false, AudioContext: false });
});

test('the text to read shows the pause bars and the key words', () => {
  const nodes = voiceTextNodes(part.voice.text);
  assert.equal(nodes.length, 5);
});

test('without recording: say it out loud, then the self-check, and only then is the part done', () => {
  const changes = [];
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; } };
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part, onChange: (ok) => changes.push(ok) });
  assert.equal(vp.isDone(), false);
  assert.ok(texts(vp.el).includes(t('voicePrivacy')));
  const said = [...buttons(vp.el)].find((b) => b.textContent === t('voiceSaidIt'));
  assert.ok(said, 'the fallback button is there');
  said.click();
  assert.deepEqual(changes, [false]);
  // both checks must be answered, with yes or not yet: neither blocks the part
  const answer = (label) => [...buttons(vp.el)].filter((b) => b.textContent === label);
  const yes = answer(t('voiceYes'));
  const notYet = answer(t('voiceNotYet'));
  assert.equal(yes.length, 2);
  yes[0].click();
  assert.equal(vp.isDone(), false);
  [...buttons(vp.el)].filter((b) => b.textContent === t('voiceNotYet'))[1].click();
  assert.equal(vp.isDone(), true);
  assert.equal(changes.at(-1), true);
  assert.equal(notYet.length, 2);
  assert.equal(app.state.voiceLog.length, 0, 'nothing is logged without a take');
  vp.cleanup();
});

test('the self-check items of the speaking modules have the contract texts in both languages', async () => {
  const { VOICE_CHECKS } = await import('../src/content/courses/validate.js');
  const want = {
    coreFirst: ['Zat je punt in je eerste zin?', 'Was your point in your first sentence?'],
    thenQuiet: ['Was je daarna stil, zonder uitleg of excuses?', 'Did you then stop, without explaining or apologising?'],
    noShrink: ['Lukte het zonder woorden die je boodschap kleiner maken?', 'Did you manage without words that shrink your message?'],
    heldLine: ['Bleef je bij je punt toen de ander aandrong?', 'Did you keep to your point when the other person pushed?'],
  };
  for (const [id, [nl, en]] of Object.entries(want)) {
    assert.ok(VOICE_CHECKS.includes(id), id);
    assert.equal(STRINGS.nl[`voice_check_${id}`], nl);
    assert.equal(STRINGS.en[`voice_check_${id}`], en);
  }
  for (const id of VOICE_CHECKS) for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang][`voice_check_${id}`], `${lang} ${id}`);
});
