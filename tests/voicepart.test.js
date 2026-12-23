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
    thenQuiet: ['Stopte je na je punt, zonder uitleg of excuses?', 'Did you stop after your point, without explaining or apologising?'],
    noShrink: ['Lukte het zonder woorden die je boodschap kleiner maken?', 'Did you manage without words that shrink your message?'],
    heldLine: ['Bleef je bij je punt toen de ander aandrong?', 'Did you keep to your point when the other person pushed?'],
    oneRequest: ['Eindigde je met één verzoek: wie, wat en wanneer?', 'Did you end with one request: who, what and when?'],
  };
  for (const [id, [nl, en]] of Object.entries(want)) {
    assert.ok(VOICE_CHECKS.includes(id), id);
    assert.equal(STRINGS.nl[`voice_check_${id}`], nl);
    assert.equal(STRINGS.en[`voice_check_${id}`], en);
  }
  for (const id of VOICE_CHECKS) for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang][`voice_check_${id}`], `${lang} ${id}`);
});

test('validator: reply takes 1 to 3 plain lines of at most 160 characters and no text; other kinds take no lines', async () => {
  const { checkVoice, checkVoiceModule } = await import('../src/content/courses/validate.js');
  const reply = (over = {}) => ({ kind: 'reply', lines: ['Kun je dit vandaag nog doen?', 'Het moet echt vandaag.'], seconds: 60, measure: ['pauses', 'pace'], check: ['heldLine', 'thenQuiet'], compare: 'none', ...over });
  const errs = (v) => { const e = []; checkVoice(v, 'w', e); return e; };
  assert.deepEqual(errs(reply()), []);
  assert.deepEqual(errs(reply({ lines: ['a'.repeat(160)] })), []);
  assert.deepEqual(errs(reply({ lines: ['a', 'b', 'c'] })), []);
  for (const lines of [undefined, 'one', [], ['a', 'b', 'c', 'd'], ['a'.repeat(161)], [''], [3], ['<b>nee</b>'], ['twee\nregels'], ['**dik**'], ['pauze | hier']]) {
    assert.ok(errs(reply({ lines })).some((m) => m.includes('lines')), JSON.stringify(lines));
  }
  assert.ok(errs(reply({ text: 'x' })).some((m) => m.includes('text')));
  assert.ok(errs({ kind: 'free', lines: ['a'], seconds: 30, measure: ['pauses'], check: ['calmPace'] }).some((m) => m.includes('only reply takes lines')));
  const file = (n) => ({ lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: reply({ lines: Array(n).fill('a') }) }] }] });
  const meta = { id: 'speak.words', lessons: ['speak.words.ask'] };
  assert.deepEqual(checkVoiceModule(file(2), file(2), meta), []);
  assert.ok(checkVoiceModule(file(2), file(1), meta).some((m) => m.includes('differ in number')));
  const free = { lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: { kind: 'free', seconds: 60, measure: ['pauses'], check: ['heldLine'] } }] }] };
  assert.ok(checkVoiceModule(file(2), free, meta).some((m) => m.includes('kind differs')));
});
