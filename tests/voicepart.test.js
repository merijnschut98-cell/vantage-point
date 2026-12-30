// The voice part on a phone that cannot record: it falls back to "say it out loud" plus the self-check,
// never shows a pass or fail on a number, and never starts the microphone or any recognition.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();
// Reduced motion: the card of the part turns at once (ui/voicepart.js).
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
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
    endPoint: ['Kwam je punt aan het eind terug?', 'Did your point come back at the end?'],
    decisionSaid: ['Zei je welk besluit je nodig hebt?', 'Did you say which decision you need?'],
    calmerThanFelt: ['Klonk je rustiger dan je je voelde?', 'Did you sound calmer than you felt?'],
    cameBack: ['Vond je de draad terug zonder lang excuus?', 'Did you find the thread again without a long apology?'],
    namedAssumption: ['Noemde je wat de vraag ten onrechte aannam?', 'Did you name what the question wrongly took for granted?'],
    knowThink: ['Hoorde je het verschil tussen wat je weet en wat je denkt?', 'Could you hear the difference between what you know and what you think?'],
    gaveBack: ['Zei je terug wat de ander zei, voordat je met iets van jezelf kwam?', 'Did you say back what the other person said before you added anything of your own?'],
    noFix: ['Hield je je oplossing nog even voor je?', 'Did you keep your solution to yourself for now?'],
    oneOpen: ['Stelde je één vraag tegelijk, en was die open?', 'Did you ask one question at a time, and was it open?'],
    hisWord: ['Kwam er een woord van de ander terug in je zin?', 'Did one of the other person’s words come back in your sentence?'],
  };
  for (const [id, [nl, en]] of Object.entries(want)) {
    assert.ok(VOICE_CHECKS.includes(id), id);
    assert.equal(STRINGS.nl[`voice_check_${id}`], nl);
    assert.equal(STRINGS.en[`voice_check_${id}`], en);
  }
  for (const id of VOICE_CHECKS) for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang][`voice_check_${id}`], `${lang} ${id}`);
});

test('validator: reply takes 1 to 3 plain lines of at most 160 characters; other kinds take no lines', async () => {
  const { checkVoice, checkVoiceModule } = await import('../src/content/courses/validate.js');
  const reply = (over = {}) => ({ kind: 'reply', lines: ['Kun je dit vandaag nog doen?', 'Het moet echt vandaag.'], seconds: 60, measure: ['pauses', 'pace'], check: ['heldLine', 'thenQuiet'], compare: 'none', ...over });
  const errs = (v) => { const e = []; checkVoice(v, 'w', e); return e; };
  assert.deepEqual(errs(reply()), []);
  assert.deepEqual(errs(reply({ lines: ['a'.repeat(160)] })), []);
  assert.deepEqual(errs(reply({ lines: ['a', 'b', 'c'] })), []);
  for (const lines of [undefined, 'one', [], ['a', 'b', 'c', 'd'], ['a'.repeat(161)], [''], [3], ['<b>nee</b>'], ['twee\nregels'], ['**dik**'], ['pauze | hier']]) {
    assert.ok(errs(reply({ lines })).some((m) => m.includes('lines')), JSON.stringify(lines));
  }
  assert.ok(errs({ kind: 'free', lines: ['a'], seconds: 30, measure: ['pauses'], check: ['calmPace'] }).some((m) => m.includes('only reply takes lines')));
  const file = (n) => ({ lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: reply({ lines: Array(n).fill('a') }) }] }] });
  const meta = { id: 'speak.words', lessons: ['speak.words.ask'] };
  assert.deepEqual(checkVoiceModule(file(2), file(2), meta), []);
  assert.ok(checkVoiceModule(file(2), file(1), meta).some((m) => m.includes('differ in number')));
  const free = { lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: { kind: 'free', seconds: 60, measure: ['pauses'], check: ['heldLine'] } }] }] };
  assert.ok(checkVoiceModule(file(2), free, meta).some((m) => m.includes('kind differs')));
});

test('validator: reply and free may keep a short plain text on screen, the same in nl and en; the set piece may not', async () => {
  const { checkVoice, checkVoiceModule, checkSetPiece, VOICE_TEXT_WORDS } = await import('../src/content/courses/validate.js');
  assert.equal(VOICE_TEXT_WORDS, 40);
  const make = (kind, over = {}) => ({ kind, ...(kind === 'reply' ? { lines: ['Leg eens uit?'] } : {}), seconds: 60, measure: ['pauses'], check: ['calmPace'], compare: 'none', ...over });
  const errs = (v) => { const e = []; checkVoice(v, 'w', e); return e; };
  const many = (n) => Array(n).fill('woord').join(' ');
  for (const kind of ['reply', 'free']) {
    assert.deepEqual(errs(make(kind)), [], kind);
    assert.deepEqual(errs(make(kind, { text: many(40) })), [], kind);
    for (const text of [many(41), '', '  ', 7, null, ['a'], '<b>nee</b>', 'pauze | hier', '**dik**', 'twee\nregels']) assert.ok(errs(make(kind, { text })).some((m) => m.includes('text')), `${kind} ${JSON.stringify(text)}`);
  }
  for (const kind of ['hold', 'glide']) assert.ok(errs(make(kind, { text: 'feit' })).some((m) => m.includes('text')), kind);
  assert.deepEqual(errs(make('read', { text: many(60) })), [], 'a text to read aloud keeps its own rule');
  const file = (over) => ({ lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: make('reply', over) }] }] });
  const meta = { id: 'speak.words', subject: 'speak', lessons: ['speak.words.ask'] };
  assert.deepEqual(checkVoiceModule(file({ text: 'two lines' }), file({ text: 'twee lijnen' }), meta), []);
  assert.ok(checkVoiceModule(file({ text: 'two lines' }), file(), meta).some((m) => m.includes('voice parts differ')));
  const piece = { setPiece: { task: 'Praat het MT bij.', voice: make('free', { check: ['calmPace', 'clearEnd'], text: 'feit' }) } };
  assert.ok(checkSetPiece(piece, piece, { ...meta, spokenCheck: true }).some((m) => m.includes('no text')));
});

test('the text of a free part has its own heading, so it is not read as the lines to say; it is drawn as text', () => {
  const app = { t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; } };
  const free = (text) => voicePart(app, { lessonId: 'speak.structure.mt', part: { id: 'say', voice: { kind: 'free', ...(text ? { text } : {}), seconds: 60, measure: ['pauses'], check: ['calmPace'], compare: 'none' } } });
  const with_ = free('Twee <b>lijnen</b>: 247 en 253 gram.');
  const box = with_.el.querySelector('.voice-notes');
  assert.ok(box.textContent.includes(t('voiceNotes')));
  assert.ok(box.textContent.includes('Twee <b>lijnen</b>: 247 en 253 gram.'), 'as text, never as markup');
  assert.equal(box.querySelector('b'), null);
  assert.equal(with_.el.querySelector('.voice-text'), null);
  const without = free();
  assert.equal(without.el.querySelector('.voice-notes'), null);
  const read = voicePart(app, { lessonId: 'speak.voice.pause', part });
  assert.ok(read.el.querySelector('.voice-text'));
  assert.equal(read.el.querySelector('.voice-notes'), null);
  for (const v of [with_, without, read]) v.cleanup();
});

test('validator: earFirst, cutIn and after belong to a reply only, and are the same in nl and en', async () => {
  const { checkVoice, checkVoiceModule } = await import('../src/content/courses/validate.js');
  const make = (over = {}) => ({ kind: 'reply', lines: ['Leg eens uit?', 'Wacht even.'], seconds: 60, measure: ['pauses'], check: ['gaveBack'], compare: 'none', ...over });
  const errs = (v) => { const e = []; checkVoice(v, 'w', e); return e; };
  assert.deepEqual(errs(make({ earFirst: true, cutIn: 15, after: 'Een feit en een gevoel.' })), []);
  for (const earFirst of [false, 'ja', 1, null]) assert.ok(errs(make({ earFirst })).some((m) => m.includes('earFirst')), String(earFirst));
  for (const cutIn of [0, 4, 31, 12.5, '12', true, null]) assert.ok(errs(make({ cutIn })).some((m) => m.includes('cutIn')), String(cutIn));
  assert.ok(errs(make({ cutIn: 20, seconds: 20 })).some((m) => m.includes('cutIn')), 'the take is over by then');
  assert.ok(errs(make({ cutIn: 15, lines: ['Eén zin.'] })).some((m) => m.includes('cutIn')), 'nobody is left to cut in');
  for (const after of ['', '  ', 7, Array(41).fill('woord').join(' '), '<b>nee</b>', 'twee\nregels', '**dik**']) assert.ok(errs(make({ after })).some((m) => m.includes('after')), JSON.stringify(after));
  const free = { kind: 'free', seconds: 30, measure: ['pauses'], check: ['calmPace'] };
  for (const x of [{ earFirst: true }, { cutIn: 10 }, { after: 'feit' }]) assert.ok(errs({ ...free, ...x }).some((m) => m.includes(Object.keys(x)[0])), JSON.stringify(x));
  const file = (over) => ({ lessons: [{ id: 'speak.talk.summary', parts: [{ id: 'r', voice: make(over) }] }] });
  const meta = { id: 'speak.talk', subject: 'speak', lessons: ['speak.talk.summary'] };
  assert.deepEqual(checkVoiceModule(file({ after: 'one' }), file({ after: 'een' }), meta), []);
  for (const x of [{ earFirst: true }, { cutIn: 10 }, { after: 'feit' }]) assert.ok(checkVoiceModule(file(x), file(), meta).some((m) => m.includes('voice parts differ')), JSON.stringify(x));
});
