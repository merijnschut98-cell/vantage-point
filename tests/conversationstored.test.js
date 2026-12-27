// Step 10 of the cards plan turns the live conversation into a deck. What is stored and sent must not move: the requests
// to the coach, the dialogue, and the round handed to the feedback screen (which counts and stores it). These
// expectations ran green on the screen as it was before the change. Only the driver below knows what the screen looks like.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
Object.getPrototypeOf(document.createElement('div').constructor.prototype).scrollIntoView = () => {};
document.visibilityState = 'visible';

// The phone's recognizer: it hears what the test says.
const recs = [];
window.webkitSpeechRecognition = class {
  constructor() { this.on = false; recs.push(this); }
  start() { this.on = true; }
  stop() { this.on = false; queueMicrotask(() => this.onend && this.onend()); }
  hears(text) { this.onresult({ results: [Object.assign([{ transcript: text }], { isFinal: true })] }); }
};
const running = () => recs.filter((r) => r.on).length;

// A clock the test moves, so the seconds are exact.
let clock = 1000;
performance.now = () => clock;

// The network: what goes to the coach is read off the wire, under the real SDK.
const sent = [];
let replies = [];
globalThis.fetch = async (url, opts) => {
  sent.push({ url: String(url), body: JSON.parse(opts.body), key: new Headers(opts.headers).get('x-api-key') });
  const r = replies.length ? replies.shift() : { reply: 'Leuk! En toen?' };
  if (r.gate) await r.gate;
  if (r.status) return new Response(JSON.stringify({ type: 'error', error: { type: 'authentication_error', message: 'nee' } }), { status: r.status, headers: { 'content-type': 'application/json' } });
  return new Response(JSON.stringify({
    id: 'msg_1', type: 'message', role: 'assistant', model: 'm', stop_reason: r.refuse ? 'refusal' : 'end_turn', usage: { input_tokens: 1, output_tokens: 1 },
    content: [{ type: 'text', text: JSON.stringify({ reply: r.reply, end_conversation: !!r.end }) }],
  }), { status: 200, headers: { 'content-type': 'application/json' } });
};

const { translator } = await import('../src/i18n.js');
const { defaultState } = await import('../src/core/storage.js');
const { buildPartnerRequest } = await import('../src/core/partner.js');
const { makePrompt } = await import('../src/core/lesson.js');
const { default: nl } = await import('../src/content/prompts.nl.js');
const { renderConversation } = await import('../src/ui/conversation.js');
const t = translator('nl');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, what) {
  for (let i = 0; i < 400; i++) { if (fn()) return; await sleep(5); }
  assert.fail(`waited for ${what}`);
}

function world(mode = 'speak') {
  recs.length = 0;
  sent.length = 0;
  replies = [];
  clock = 1000;
  const writes = [];
  const calls = [];
  const base = defaultState();
  const app = {
    t, lang: 'nl', content: nl, session: null,
    state: { ...base, settings: { ...base.settings, apiKey: 'sk-test', mode }, ui: { ...base.ui, swipeSeen: true } },
    setState(s) { writes.push(s); this.state = s; },
    go: (s, p) => { calls.push([s, p]); },
  };
  const root = document.createElement('div');
  const random = Math.random;
  Math.random = () => 0.31;
  const leave = renderConversation(app, {}, root);
  const prompt = makePrompt('smalltalk', nl, () => 0.31, app.state.seen);
  Math.random = random;
  const w = { app, root, leave, writes, calls, prompt };
  return w;
}

// ---- the driver
const all = (el, sel) => [...el.querySelectorAll(sel)];
const button = (w, label) => all(w.root, 'button').filter((b) => b.textContent.trim() === label && !b.disabled).at(-1);
const has = (w, label) => !!button(w, label);
const press = (w, label) => { const b = button(w, label); assert.ok(b, `no button ${label}: ${w.root.textContent}`); if (b.onclick) b.onclick(); else b.click(); };
const field = (w) => all(w.root, '.type-input').at(-1);
// In the deck the next line is on the next card: on to it with the small arrow. A screen without cards has none.
function onward(w) {
  const top = all(w.root, '.reel-card').find((c) => c.getAttribute('aria-hidden') === null);
  const next = top && top.querySelector('.fc-back') && top.querySelector('.reel-next');
  if (next && !next.hidden) next.click();
}
const reach = (w, fn, what) => until(() => { onward(w); return fn(); }, what);
const ready = (w) => reach(w, () => has(w, t('tapToTalk')) || has(w, t('send')), 'his turn');
const start = async (w) => { press(w, t('start')); await ready(w); };
// He says it: tap, speak for so many seconds, tap. An empty text is silence.
async function speak(w, text, seconds = 3) {
  await ready(w);
  press(w, t('tapToTalk'));
  if (text) recs.at(-1).hears(text);
  clock += seconds * 1000;
  press(w, t('send'));
  await sleep(5);
}
async function typed(w, text, seconds = 5) {
  await reach(w, () => has(w, t('send')) && field(w), 'the field');
  clock += seconds * 1000;
  field(w).value = text;
  press(w, t('send'));
  await sleep(5);
}
const finish = async (w) => { await reach(w, () => has(w, t('finishConvo')), 'finish'); press(w, t('finishConvo')); await until(() => w.calls.length, 'the way out'); };
const retry = async (w) => { await until(() => has(w, t('coachRetry')), 'retry'); press(w, t('coachRetry')); await sleep(5); };
const close = (w) => w.root.querySelector('.icon-btn').click();
// ----

const partner = (text) => ({ role: 'partner', text });
const user = (text) => ({ role: 'user', text });
// What is on the wire for these turns: the core's own request, minus what the SDK moves into a header.
function wire(w, turns) {
  const { betas, ...body } = buildPartnerRequest({ setting: w.prompt.extra.setting, opener: w.prompt.body, turns, lang: 'nl', model: w.app.state.settings.model });
  return JSON.parse(JSON.stringify(body));
}
function handedOver(w, turns, { durationS, mode }) {
  assert.equal(w.calls.length, 1);
  assert.deepEqual(w.calls[0], ['feedback', {
    prompt: { ...w.prompt, extra: { ...w.prompt.extra, dialogue: turns } },
    transcript: turns.filter((x) => x.role === 'user').map((x) => x.text).join('\n'),
    durationS, targetS: 60, audio: null, mode,
  }]);
  assert.equal(w.app.session, null);
  assert.equal(w.writes.length, 0, 'the conversation stores nothing itself');
}

test('four turns spoken: four requests, the closing line, and the round handed over as before', async () => {
  const w = world();
  replies = [{ reply: 'R1' }, { reply: 'R2' }, { reply: 'R3' }, { reply: 'R4' }];
  await start(w);
  const turns = [partner(w.prompt.body)];
  for (let i = 1; i <= 4; i++) {
    await speak(w, `antwoord ${i}`, i);
    turns.push(user(`antwoord ${i}`));
    await until(() => sent.length === i, `request ${i}`);
    assert.deepEqual(sent[i - 1].body, wire(w, turns));
    assert.match(sent[i - 1].url, /^https:\/\/api\.anthropic\.com\/v1\/messages/);
    assert.equal(sent[i - 1].key, 'sk-test');
    turns.push(partner(`R${i}`));
    await until(() => w.root.textContent.includes(`R${i}`), `reply ${i}`);
  }
  await reach(w, () => has(w, t('finishConvo')), 'the end');
  assert.ok(!has(w, t('tapToTalk')), 'no fifth turn');
  await finish(w);
  handedOver(w, turns, { durationS: 10, mode: 'speak' });
  assert.equal(sent.length, 4);
  w.leave();
});

test('typed, and closed early after two turns: mode type, the typing time, no third request', async () => {
  const w = world('type');
  replies = [{ reply: 'R1' }, { reply: 'R2' }];
  press(w, t('start'));
  await typed(w, '  eerste  ', 7);
  await typed(w, 'tweede', 4);
  await reach(w, () => w.root.textContent.includes('R2') && has(w, t('send')), 'the third turn');
  await finish(w);
  handedOver(w, [partner(w.prompt.body), user('eerste'), partner('R1'), user('tweede'), partner('R2')], { durationS: 11, mode: 'type' });
  assert.equal(sent.length, 2);
  w.leave();
});

test('no way to finish before he has answered once', async () => {
  const w = world();
  await start(w);
  assert.ok(!has(w, t('finishConvo')));
  w.leave();
});

test('the coach says it is over: no more turns, only the way to the feedback', async () => {
  const w = world();
  replies = [{ reply: 'Dag!', end: true }];
  await start(w);
  await speak(w, 'ik ga zo', 2);
  await reach(w, () => has(w, t('finishConvo')), 'the end');
  assert.ok(!has(w, t('tapToTalk')));
  await finish(w);
  handedOver(w, [partner(w.prompt.body), user('ik ga zo'), partner('Dag!')], { durationS: 2, mode: 'speak' });
  w.leave();
});

test('finishing while the microphone is open keeps that answer; silence is not added', async () => {
  for (const [said, extra, durationS] of [['en nog dit', ['en nog dit'], 8], ['', [], 3]]) {
    const w = world();
    replies = [{ reply: 'R1' }];
    await start(w);
    await speak(w, 'eerste', 3);
    await ready(w);
    press(w, t('tapToTalk'));
    if (said) recs.at(-1).hears(said);
    clock += 5000;
    await finish(w);
    handedOver(w, [partner(w.prompt.body), user('eerste'), partner('R1'), ...extra.map(user)], { durationS, mode: 'speak' });
    assert.equal(running(), 0);
    w.leave();
  }
});

test('nothing heard is not sent and costs no turn', async () => {
  const w = world();
  await start(w);
  await speak(w, '', 2);
  await until(() => w.root.textContent.includes(t('nothingHeard')), 'the note');
  assert.equal(sent.length, 0);
  replies = [{ reply: 'R1' }];
  await speak(w, 'nu wel', 4);
  await until(() => sent.length === 1, 'the request');
  assert.deepEqual(sent[0].body, wire(w, [partner(w.prompt.body), user('nu wel')]));
  await ready(w);
  await finish(w);
  handedOver(w, [partner(w.prompt.body), user('nu wel'), partner('R1')], { durationS: 4, mode: 'speak' });
  w.leave();
});

test('a failed or refused coach call: a sentence, the same request again, and no text lost', async () => {
  for (const bad of [{ status: 401 }, { refuse: true, reply: 'x' }]) {
    const w = world();
    replies = [bad, bad, { reply: 'R1' }];
    await start(w);
    await speak(w, 'mijn antwoord', 3);
    await until(() => w.root.textContent.includes(t('partnerErr')), 'the error');
    assert.ok(has(w, t('finishConvo')), 'he can stop here too');
    await retry(w);
    await until(() => sent.length === 2 && has(w, t('coachRetry')), 'the second error');
    await retry(w);
    await ready(w);
    assert.equal(sent.length, 3);
    for (const s of sent) assert.deepEqual(s.body, wire(w, [partner(w.prompt.body), user('mijn antwoord')]));
    await finish(w);
    handedOver(w, [partner(w.prompt.body), user('mijn antwoord'), partner('R1')], { durationS: 3, mode: 'speak' });
    w.leave();
  }
});

test('finishing after a failed call hands over the unanswered turn too', async () => {
  const w = world();
  replies = [{ status: 401 }];
  await start(w);
  await speak(w, 'mijn antwoord', 3);
  await finish(w);
  handedOver(w, [partner(w.prompt.body), user('mijn antwoord')], { durationS: 3, mode: 'speak' });
  w.leave();
});

test('the cross stores nothing and closes the microphone; a late answer of the coach does nothing', async () => {
  const w = world();
  let open;
  replies = [{ reply: 'te laat', gate: new Promise((r) => { open = r; }) }];
  await start(w);
  await speak(w, 'eerste', 2);
  await until(() => sent.length === 1, 'the request');
  close(w);
  w.leave();
  assert.deepEqual(w.calls, [['home', undefined]]);
  open();
  await sleep(30);
  assert.ok(!w.root.textContent.includes('te laat'));
  assert.equal(w.writes.length, 0);

  const v = world();
  await start(v);
  press(v, t('tapToTalk'));
  assert.equal(running(), 1);
  v.leave();
  assert.equal(running(), 0);
});

// Before the review of step 10 that take was gone; since then his words stay, as on the situation screen.
test('another app during a take: the microphone closes, nothing is sent, and his words stay for the next take', async () => {
  const w = world();
  replies = [{ reply: 'R1' }];
  await start(w);
  press(w, t('tapToTalk'));
  recs.at(-1).hears('half');
  document.visibilityState = 'hidden';
  document.dispatchEvent('visibilitychange');
  document.visibilityState = 'visible';
  assert.equal(running(), 0);
  assert.ok(w.root.textContent.includes(t('convoKept')));
  await sleep(5);
  assert.equal(sent.length, 0);
  assert.ok(w.root.textContent.includes('half'));
  press(w, t('convoGoOn'));
  recs.at(-1).hears('heel');
  press(w, t('send'));
  await until(() => sent.length === 1, 'the request');
  assert.deepEqual(sent[0].body, wire(w, [partner(w.prompt.body), user('half heel')]));
  w.leave();
});

test('a recognizer that fails switches to typing; a late error of it does nothing later', async () => {
  const w = world();
  replies = [{ reply: 'R1' }];
  await start(w);
  press(w, t('tapToTalk'));
  recs.at(-1).onerror({ error: 'not-allowed' });
  await until(() => field(w), 'the field');
  assert.ok(w.root.textContent.includes(t('micDenied')));
  await typed(w, 'dan typ ik', 6);
  await reach(w, () => w.root.textContent.includes('R1') && has(w, t('send')), 'the next turn');
  recs[0].onerror({ error: 'network' });
  assert.ok(!w.root.textContent.includes(t('speechFailed')));
  await finish(w);
  handedOver(w, [partner(w.prompt.body), user('dan typ ik'), partner('R1')], { durationS: 6, mode: 'type' });
  w.leave();
});

test('what he said and what the coach returns are never markup', async () => {
  const w = world('type');
  replies = [{ reply: '<img src=x onerror=alert(1)>' }];
  press(w, t('start'));
  await typed(w, '<b>vet</b>');
  await until(() => w.root.textContent.includes('<img src=x'), 'the reply');
  assert.ok(w.root.textContent.includes('<b>vet</b>'));
  assert.equal(all(w.root, 'b').length, 0);
  assert.ok(!all(w.root, 'img').some((i) => i.getAttribute('src') === 'x'));
  w.leave();
});
