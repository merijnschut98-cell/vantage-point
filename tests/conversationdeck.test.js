// The live conversation as a deck (ui/conversation.js): when the next card comes by itself and when it must not, the
// microphone on every way off a card, the phone's back, and the way on from the last line.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
let reduce = false;
window.matchMedia = (q) => ({ matches: reduce && /reduce/.test(q) });
document.visibilityState = 'visible';
const recs = [];
let flush = null; // a recognizer that takes its time to stop
window.webkitSpeechRecognition = class {
  constructor() { this.on = false; recs.push(this); }
  start() { this.on = true; }
  stop() { this.on = false; const end = () => this.onend && this.onend(); if (flush) flush.push(end); else queueMicrotask(end); }
  hears(text) { this.onresult({ results: [Object.assign([{ transcript: text }], { isFinal: true })] }); }
};
const running = () => recs.filter((r) => r.on).length;

let replies = [];
let asked = 0;
globalThis.fetch = async () => {
  asked += 1;
  const r = replies.length ? replies.shift() : { reply: 'En toen?' };
  if (r.gate) await r.gate;
  return new Response(JSON.stringify({
    id: 'm', type: 'message', role: 'assistant', model: 'm', stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 },
    content: [{ type: 'text', text: JSON.stringify({ reply: r.reply, end_conversation: !!r.end }) }],
  }), { status: 200, headers: { 'content-type': 'application/json' } });
};

const { translator } = await import('../src/i18n.js');
const { defaultState } = await import('../src/core/storage.js');
const { default: nl } = await import('../src/content/prompts.nl.js');
const { renderConversation, AUTO_MS } = await import('../src/ui/conversation.js');
const t = translator('nl');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, what) {
  for (let i = 0; i < 600; i++) { if (fn()) return; await sleep(5); }
  assert.fail(`waited for ${what}`);
}
const TURN_MS = 900; // the card has turned
const after = () => sleep(TURN_MS + AUTO_MS + 300);

async function world({ mode = 'speak', key = 'sk-test' } = {}) {
  recs.length = 0;
  replies = [];
  asked = 0;
  flush = null;
  document.activeElement = null;
  const calls = [];
  const base = defaultState();
  const app = {
    t, lang: 'nl', content: nl, session: null,
    state: { ...base, settings: { ...base.settings, apiKey: key, mode }, ui: { ...base.ui, swipeSeen: true } },
    setState(s) { this.state = s; }, go: (s, p) => { calls.push([s, p]); },
  };
  const root = document.createElement('div');
  const leave = renderConversation(app, {}, root);
  const all = (sel, el = root) => [...el.querySelectorAll(sel)];
  const cards = () => all('.reel-card');
  const top = () => cards().findIndex((c) => c.getAttribute('aria-hidden') === null);
  const card = (i = top()) => cards()[i];
  const button = (label, el = card()) => all('button', el).find((b) => b.textContent.trim() === label);
  const mic = () => card().querySelector('.mic');
  const cross = root.querySelector('.icon-btn');
  const start = async () => { button(t('start')).click(); await until(mic, 'the microphone'); };
  // With a finger or a mouse the press starts with a pointerdown; a key or a screen reader sends only the click.
  const tap = async (el, hand) => { if (hand) el.dispatch('pointerdown'); if (el.onclick) await el.onclick(); else el.click(); };
  const say = async (text, hand = true) => {
    await tap(mic(), hand);
    if (text) recs.at(-1).hears(text);
    await tap(mic(), hand);
  };
  return { app, root, leave, calls, all, cards, top, card, button, mic, cross, start, tap, say };
}

test('by hand: the card turns to his words and the next line comes by itself after two seconds', async () => {
  const w = await world();
  await w.start();
  assert.equal(w.top(), 1);
  await w.say('mijn antwoord');
  await sleep(TURN_MS + 800);
  assert.equal(w.top(), 1, 'not before the two seconds');
  assert.ok(w.card().querySelector('.fc-back').textContent.includes('mijn antwoord'));
  await sleep(AUTO_MS);
  assert.equal(w.top(), 2);
  assert.equal(w.cards().length, 3);
  // and a swipe back reads the earlier turn
  w.card().querySelector('.reel-prev').click();
  assert.equal(w.top(), 1);
  assert.ok(w.card().querySelector('.fc-back').textContent.includes('mijn antwoord'));
  await sleep(AUTO_MS + 100);
  assert.equal(w.top(), 1, 'it does not throw him forward again');
  w.leave();
});

test('it does not go by itself: by key or screen reader, with reduced motion, or when he touched the card', async () => {
  for (const how of ['key', 'reduced', 'touched', 'focus', 'selection']) {
    reduce = how === 'reduced';
    const w = await world();
    await w.start();
    await w.say('antwoord', how !== 'key');
    await sleep(how === 'reduced' ? 20 : TURN_MS);
    if (how === 'touched') w.card().dispatch('pointerdown');
    if (how === 'focus') document.activeElement = w.card().querySelector('.fc-title');
    if (how === 'selection') window.getSelection = () => ({ isCollapsed: false });
    await after();
    assert.equal(w.top(), 1, how);
    assert.equal(w.cards().length, 3, `${how}: the next card is there for a swipe`);
    const next = w.card().querySelector('.reel-next');
    assert.equal(next.hidden, false, how);
    next.click();
    assert.equal(w.top(), 2, how);
    delete window.getSelection;
    document.activeElement = null;
    w.leave();
  }
  reduce = false;
});

test('the reply that comes later than two seconds brings the card when it comes', async () => {
  const w = await world();
  let open;
  replies = [{ reply: 'laat', gate: new Promise((r) => { open = r; }) }];
  await w.start();
  await w.say('antwoord');
  await after();
  assert.equal(w.top(), 1);
  assert.ok(w.card().textContent.includes(t('convoWaiting')));
  assert.equal(w.button(t('finishConvo')), undefined, 'nothing to finish while the other one thinks');
  open();
  await until(() => w.top() === 2, 'the next card');
  w.leave();
});

test('gone back and forth while the other one thinks: the reply does not move him on', async () => {
  const w = await world();
  let open;
  replies = [{ reply: 'laat', gate: new Promise((r) => { open = r; }) }];
  await w.start();
  await w.say('antwoord');
  await sleep(TURN_MS);
  const turned = w.card();
  turned.querySelector('.reel-prev').click();
  w.card().querySelector('.reel-next').click();
  assert.equal(w.top(), 1);
  turned.touched = false;
  open();
  await after();
  assert.equal(w.top(), 1);
  assert.ok(turned.textContent.includes(t('convoAnswered')));
  w.leave();
});

test('an arrow back during a take closes the microphone, drops the take and says so', async () => {
  const w = await world();
  await w.start();
  await w.say('een');
  await after();
  assert.equal(w.top(), 2);
  await w.tap(w.mic(), true);
  recs.at(-1).hears('half');
  assert.ok(w.card().hasAttribute('data-no-swipe'), 'a finger does not swipe a running take away');
  w.card().querySelector('.reel-prev').click();
  assert.equal(running(), 0);
  assert.ok(!w.card(2).hasAttribute('data-no-swipe'));
  assert.ok(w.card(2).textContent.includes(t('convoStopped')));
  assert.equal(asked, 1);
  w.leave();
});

test('the phone\'s back asks once during a take; the cross leaves at once', async () => {
  const w = await world();
  await w.start();
  await w.tap(w.mic(), true);
  w.cross.vpBack();
  assert.deepEqual(w.calls, []);
  assert.equal(w.root.querySelector('.rec-leave').hidden, false);
  assert.equal(w.root.querySelector('.rec-leave').textContent, t('recLeave'));
  w.cross.vpBack();
  assert.deepEqual(w.calls, [['home', undefined]]);
  w.leave();
  assert.equal(running(), 0);

  const v = await world();
  await v.start();
  v.cross.vpBack();
  assert.deepEqual(v.calls, [['home', undefined]], 'no take, no question');
  v.leave();
});

test('leaving while the engine flushes: nothing is sent, nothing turns; a late error does nothing', async () => {
  const w = await world();
  await w.start();
  await w.tap(w.mic(), true);
  const rec = recs.at(-1);
  rec.hears('woorden');
  flush = [];
  const sending = w.mic().onclick();
  w.leave();
  flush.forEach((f) => f());
  await sending;
  rec.onerror({ error: 'network' });
  await sleep(30);
  assert.equal(asked, 0);
  assert.equal(w.root.querySelectorAll('.fc-back').length, 0);
});

test('while the engine flushes there is no way to finish without this answer', async () => {
  const w = await world();
  await w.start();
  await w.say('een');
  await after();
  await w.tap(w.mic(), true);
  recs.at(-1).hears('twee');
  flush = [];
  const sending = w.mic().onclick();
  const done = w.button(t('finishConvo'));
  assert.equal(done.disabled, true);
  done.click();
  assert.deepEqual(w.calls, []);
  flush.forEach((f) => f());
  await sending;
  await until(() => asked === 2, 'the request, before the next test'); // or it would take that test's reply
  w.leave();
});

test('the last line: no microphone, the way on by its button or the arrow', async () => {
  for (const way of ['button', 'arrow']) {
    const w = await world();
    replies = [{ reply: 'Dag!', end: true }];
    await w.start();
    await w.say('ik ga');
    await until(() => w.top() === 2, 'the last card');
    await until(() => w.button(t('finishConvo')), 'the way on');
    assert.equal(w.mic(), null);
    assert.equal(w.card().querySelector('.reel-next').hidden, false);
    await sleep(800); // a second quick swipe does not leave
    if (way === 'button') w.button(t('finishConvo')).click();
    else w.card().querySelector('.reel-next').click();
    assert.equal(w.calls.length, 1, way);
    assert.equal(w.calls[0][0], 'feedback');
    w.leave();
  }
});

test('the last line by the arrow key, and two keys do not leave twice', async () => {
  const w = await world();
  // the keys need a pager that believes it is on screen
  replies = [{ reply: 'Dag!', end: true }];
  await w.start();
  await w.say('ik ga');
  await until(() => w.button(t('finishConvo')), 'the way on');
  const reel = w.root.querySelector('.reel');
  Object.defineProperty(reel, 'isConnected', { value: true });
  await sleep(800);
  document.dispatchEvent('keydown', { key: 'ArrowRight', target: w.card() });
  document.dispatchEvent('keydown', { key: 'ArrowRight', target: w.card() });
  assert.equal(w.calls.length, 1);
  assert.equal(w.calls[0][0], 'feedback');
  w.leave();
});

test('before Start there is one card; a swipe or a key does not start, Start does once', async () => {
  const w = await world();
  assert.equal(w.cards().length, 1);
  assert.equal(w.card().querySelector('.reel-next').hidden, true);
  const start = w.button(t('start'));
  start.click();
  start.click();
  await until(w.mic, 'the microphone');
  assert.equal(w.cards().length, 2);
  w.card().querySelector('.reel-prev').click();
  assert.equal(w.top(), 0);
  assert.equal(w.button(t('start')), undefined, 'no second start');
  w.leave();
});
