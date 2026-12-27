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
const { renderConversation, AUTO_MS, readMs } = await import('../src/ui/conversation.js');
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
  // hand: true for a real press; 'reader' for a screen reader that does send a press: the exact middle, no time in between.
  const tap = async (el, hand) => {
    if (hand) {
      if (hand === 'reader') el.getBoundingClientRect = () => ({ left: 10, top: 10, width: 100, height: 48 });
      el.dispatch('pointerdown');
      if (hand !== 'reader') await sleep(15);
      el.dispatch('pointerup', { pointerType: 'touch', clientX: 60, clientY: 34 });
    }
    if (el.onclick) await el.onclick(); else el.click(); };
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
  for (const how of ['key', 'reader', 'reduced', 'touched', 'header', 'anykey', 'stay', 'focus', 'selection', 'long']) {
    reduce = how === 'reduced';
    const w = await world();
    await w.start();
    await w.say('antwoord', how === 'reader' ? how : how !== 'key');
    await sleep(how === 'reduced' ? 20 : TURN_MS);
    const stay = () => w.button(t('convoStay'));
    if (['key', 'reader', 'reduced'].includes(how)) assert.equal(stay().hidden, true, how);
    else assert.equal(stay().hidden, false, `${how}: a quiet way to stop it`);
    if (how === 'touched') w.root.querySelector('.reel').dispatch('pointerdown');
    if (how === 'header') w.root.querySelector('.top').dispatch('touchstart');
    if (how === 'anykey') document.dispatchEvent('keydown', { key: 'Tab', target: document });
    if (how === 'stay') stay().click();
    if (how === 'long') w.card().scrollHeight = 900; // he has to scroll to read it all
    if (how === 'long') w.card().clientHeight = 500;
    if (how === 'focus') document.activeElement = w.card().querySelector('.fc-title');
    if (how === 'selection') window.getSelection = () => ({ isCollapsed: false });
    await after();
    assert.equal(w.top(), 1, how);
    assert.equal(stay().hidden, true, `${how}: nothing to stop any more`);
    assert.ok(w.card().textContent.includes(t('convoAnswered')), `${how}: it says to swipe`);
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
  open();
  await after();
  assert.equal(w.top(), 1);
  assert.ok(turned.textContent.includes(t('convoAnswered')));
  w.leave();
});

test('a long answer stays as long as reading it takes', async () => {
  assert.equal(readMs('kort antwoord'), AUTO_MS);
  assert.equal(readMs('woord '.repeat(20)), 6000);
  const w = await world();
  await w.start();
  await w.say('woord '.repeat(12));
  await sleep(TURN_MS + AUTO_MS + 600);
  assert.equal(w.top(), 1, 'twelve words are not read in two seconds');
  await until(() => w.top() === 2, 'the next card');
  w.leave();
});

test('an arrow back during a take closes the microphone and keeps his words; he talks on, sends them or starts again', async () => {
  for (const way of ['on', 'send', 'again', 'finish']) {
    const w = await world();
    await w.start();
    await w.say('een');
    await until(() => w.top() === 2 && w.mic(), 'his turn');
    await w.tap(w.mic(), true);
    recs.at(-1).hears('wat ik zei');
    assert.ok(w.card().hasAttribute('data-no-swipe'), 'a finger does not swipe a running take away');
    const old = recs.at(-1);
    w.card().querySelector('.reel-prev').click();
    assert.equal(running(), 0);
    assert.ok(!w.card(2).hasAttribute('data-no-swipe'));
    assert.ok(w.card(2).textContent.includes(t('convoKept')));
    assert.equal(w.card(2).querySelector('.live').textContent, 'wat ik zei');
    assert.equal(asked, 1, 'nothing is sent by itself');
    old.hears('te laat'); // an engine that goes on after its stop
    assert.ok(!w.card(2).textContent.includes('te laat'));
    w.card().querySelector('.reel-next').click();
    if (way === 'finish') {
      w.button(t('finishConvo')).click();
      assert.equal(w.calls[0][1].transcript, 'een\nwat ik zei');
      w.leave();
      continue;
    }
    if (way === 'send') w.button(t('send')).click();
    else {
      if (way === 'again') w.button(t('convoAgain')).click();
      await w.say('en verder');
    }
    await until(() => w.card(2).querySelector('.fc-back'), 'the turn');
    assert.equal(w.card(2).querySelector('.fc-wrote').textContent, { on: 'wat ik zei en verder', send: 'wat ik zei', again: 'en verder' }[way]);
    await until(() => asked === 2 && w.cards().length === 4, 'the reply');
    w.leave();
  }
});

test('a take without words that is cut off asks for the answer again', async () => {
  const w = await world();
  await w.start();
  await w.tap(w.mic(), true);
  w.card().querySelector('.reel-prev').click();
  assert.ok(w.card(1).textContent.includes(t('convoStopped')));
  assert.equal(w.button(t('send'), w.card(1)), undefined);
  w.leave();
});

test('a microphone that fails half way puts his words in the field', async () => {
  const w = await world();
  await w.start();
  await w.tap(w.mic(), true);
  recs.at(-1).hears('half gezegd');
  recs.at(-1).onerror({ error: 'network' });
  assert.equal(w.card().querySelector('.type-input').value, 'half gezegd');
  w.leave();
});

test('while he talks nothing is announced: a screen reader would talk into the microphone', async () => {
  const w = await world();
  await w.start();
  await w.tap(w.mic(), true);
  assert.equal(w.root.querySelector('.sr-only').textContent, '');
  w.leave();
});

test('typed words survive a look back', async () => {
  const w = await world({ mode: 'type' });
  w.button(t('start')).click();
  await until(() => w.card().querySelector('.type-input'), 'the field');
  w.card().querySelector('.type-input').value = 'half getypt';
  w.card().querySelector('.reel-prev').click();
  w.card().querySelector('.reel-next').click();
  assert.equal(w.card().querySelector('.type-input').value, 'half getypt');
  w.leave();
});

test('the second tap of a double one: not a second take, not a second try, not past the last line', async () => {
  const w = await world({ key: '' }); // without a key every call fails at once
  await w.start();
  await w.say('een', false);
  await until(() => w.button(t('coachRetry')), 'the error');
  const stops = w.card().querySelector('.fc').listeners.click;
  let stopped = 0;
  const press = (detail) => stops.forEach((fn) => fn({ detail, stopPropagation() { stopped += 1; }, preventDefault() {} }));
  press(1);
  assert.equal(stopped, 1, 'the error came under his thumb');
  press(0);
  assert.equal(stopped, 1, 'a key passes');
  w.leave();

  const v = await world();
  replies = [{ reply: 'Dag!', end: true }];
  await v.start();
  await v.say('ik ga', false);
  await until(() => v.cards().length === 3, 'the last card');
  v.card(1).querySelector('.reel-next').click();
  await until(() => v.button(t('finishConvo')), 'the way on');
  v.card().querySelector('.reel-next').dispatch('click', { detail: 1 });
  assert.deepEqual(v.calls, []);
  await sleep(800);
  v.card().querySelector('.reel-next').dispatch('click', { detail: 1 });
  assert.equal(v.calls.length, 1);
  v.leave();
});

test('Send or the microphone while it finishes opens no new take', async () => {
  const w = await world();
  await w.start();
  await w.say('een');
  await until(() => w.top() === 2 && w.mic(), 'his turn');
  await w.tap(w.mic(), true);
  flush = [];
  const n = recs.length;
  w.button(t('finishConvo')).click();
  await w.mic().onclick();
  assert.equal(recs.length, n);
  flush.forEach((f) => f());
  await until(() => w.calls.length, 'the way out');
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

test('the keyboard comes up: the field he types in is brought into sight, and nothing listens after he left', async () => {
  const on = new Set();
  window.visualViewport = { addEventListener: (_t, fn) => on.add(fn), removeEventListener: (_t, fn) => on.delete(fn) };
  const w = await world({ mode: 'type' });
  w.button(t('start')).click();
  await until(() => w.card().querySelector('.type-input'), 'the field');
  const field = w.card().querySelector('.type-input');
  let seen = 0;
  field.scrollIntoView = () => { seen += 1; };
  document.activeElement = field;
  on.forEach((fn) => fn());
  assert.equal(seen, 1);
  w.leave();
  assert.equal(on.size, 0);
  document.activeElement = null;
  delete window.visualViewport;
});

test('an error under the fold is brought into sight', async () => {
  const w = await world({ key: '' });
  await w.start();
  w.card().scrollHeight = 900;
  await w.say('een', false);
  await until(() => w.button(t('coachRetry')), 'the error');
  assert.equal(w.card().scrollTop, 900);
  w.leave();
});
