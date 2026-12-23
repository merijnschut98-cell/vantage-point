// Back goes one step back in the app (design 2026-12-23-back-gesture.md). The fake history keeps Chrome's rule: an
// entry added without a user action is skipped by back, so none may ever be added that way.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { depthOf, stepBack, watchBack, DEPTH } = await import('../src/ui/backnav.js');
const { h } = await import('../src/ui/dom.js');

function world(screen = 'home', subject = 'start') {
  const root = h('div', {});
  root.dataset.screen = screen;
  const doc = h('div', {});
  doc.append(root);
  doc.body = doc;
  const listeners = {};
  const queue = [];
  const act = { isActive: false };
  const history = {
    entries: [null], i: 0, unasked: 0,
    get state() { return this.entries[this.i]; },
    pushState(s) { if (!act.isActive) this.unasked += 1; this.entries.splice(this.i + 1, Infinity, s); this.i += 1; },
    go(d) { queue.push(() => this.move(d)); },
    move(d) { const to = this.i + d; if (to < 0 || to >= this.entries.length) return; this.i = to; listeners.popstate({ state: this.state }); },
  };
  const win = {
    history, navigator: { userActivation: act },
    addEventListener: (type, fn) => { listeners[type] = fn; }, removeEventListener: () => {},
  };
  const app = {
    subject, lessonRound: null, calls: [],
    go(s) { this.calls.push(['go', s]); root.dataset.screen = s; },
    setSubject(id) { this.calls.push(['subject', id]); this.subject = id; root.dataset.screen = 'home'; },
  };
  const timers = [];
  const run = () => { while (queue.length || timers.length) { if (queue.length) queue.shift()(); else timers.shift()(); } };
  const start = () => watchBack(app, root, { win, doc, later: (fn, ms) => { if (!ms) timers.push(fn); } });
  // a tap that draws something
  const tap = (draw = () => {}) => { act.isActive = true; listeners.click({ isTrusted: true }); draw(); run(); act.isActive = false; };
  const back = () => { history.move(-1); run(); };
  const show = (s, ...nodes) => () => { root.dataset.screen = s; root.replaceChildren(...nodes); };
  return { root, doc, app, history, start, tap, back, run, show, listeners, act };
}
const cross = (fn) => h('header', { class: 'top round-top' }, h('button', { class: 'icon-btn', onclick: fn }, 'x'));

test('depth: home 0, subject 1, module 2, trail 3, card stack 4, a lesson’s drill round above the stack', () => {
  const w = world();
  assert.equal(depthOf(w.app, w.root, w.doc), 0);
  w.app.subject = 'eng';
  assert.equal(depthOf(w.app, w.root, w.doc), 1);
  for (const [s, n] of [['module', 2], ['lesson', 3], ['glossary', 2], ['test', 3], ['settings', 1], ['welcome', 0]]) {
    w.root.dataset.screen = s;
    assert.equal(depthOf(w.app, w.root, w.doc), n, s);
  }
  w.root.dataset.screen = 'lesson';
  w.root.append(h('main', { class: 'screen lesson reel-on' }));
  assert.equal(depthOf(w.app, w.root, w.doc), 4);
  w.app.lessonRound = { back: true };
  w.root.dataset.screen = 'round';
  assert.ok(depthOf(w.app, w.root, w.doc) > 4);
  assert.ok(DEPTH.badges > DEPTH.progress);
  w.doc.append(h('div', { role: 'dialog', 'aria-modal': 'true' }));
  assert.equal(depthOf(w.app, w.root, w.doc), 6);
});

test('from a card stack back goes to the trail, the module, the subject, the start screen, and then leaves', () => {
  const w = world();
  w.start();
  const subjectHome = () => { w.app.subject = 'eng'; w.show('home', h('button', { class: 'back-btn', onclick: () => w.app.setSubject('start') }))(); };
  const module_ = () => w.show('module', h('button', { class: 'lesson-back', 'data-back': '', onclick: subjectHome }))();
  let stack = true;
  const trail = () => { stack = false; w.show('lesson', cross(() => {}), h('main', { class: 'screen lesson' }))(); w.root.querySelector('.icon-btn').vpBack = module_; };
  const cards = () => { stack = true; w.show('lesson', cross(() => trail()), h('main', { class: 'screen lesson reel-on' }))(); };
  w.tap(cards); // one tap, four steps deep
  assert.equal(w.history.state.vp, 4);
  w.back(); assert.equal(stack, false);
  w.back(); assert.equal(w.root.dataset.screen, 'module');
  w.back(); assert.equal(w.app.subject, 'eng');
  w.back(); assert.equal(w.app.subject, 'start');
  assert.equal(w.history.i, 0, 'the next back leaves the app');
  assert.equal(w.history.unasked, 0);
});

test('a sheet on top closes first: its data-back, else Escape; the full figure next', () => {
  const w = world('progress');
  w.start();
  let closed = [];
  const sheet = h('div', { 'aria-modal': 'true' }, h('button', { 'data-back': '', onclick: () => { closed.push('sheet'); sheet.remove(); } }));
  w.tap(() => w.doc.append(sheet));
  w.back();
  assert.deepEqual(closed, ['sheet']);
  assert.equal(w.root.dataset.screen, 'progress');
  let key = null;
  const ask = h('div', { 'aria-modal': 'true', onkeydown: (e) => { key = e.key; ask.remove(); } });
  globalThis.KeyboardEvent = class { constructor(type, o) { this.type = type; Object.assign(this, o); } };
  ask.dispatchEvent = (e) => ask.dispatch(e.type, { key: e.key });
  w.doc.append(ask);
  stepBack(w.app, w.root, w.doc);
  assert.equal(key, 'Escape');
  const figure = h('figure', { class: 'figure-wrap figure-full' }, h('button', { class: 'figure-close', onclick: () => { closed.push('figure'); figure.className = 'figure-wrap'; } }));
  w.root.append(figure);
  stepBack(w.app, w.root, w.doc);
  assert.deepEqual(closed, ['sheet', 'figure']);
});

test('the app’s own back button keeps history in step', () => {
  const w = world();
  w.start();
  w.tap(w.show('module'));
  assert.equal(w.history.i, 2);
  w.tap(() => w.app.setSubject('start'));
  assert.equal(w.history.i, 0);
});

test('nothing is added without a tap: at boot, after a back, and forward does nothing', () => {
  const w = world('lesson');
  w.start();
  w.run();
  assert.equal(w.history.entries.length, 1, 'a resumed lesson waits for the first tap');
  w.tap();
  assert.equal(w.history.i, 3);
  w.back(); // lesson without a cross: home
  assert.equal(w.root.dataset.screen, 'home');
  assert.equal(w.history.i, 0);
  const calls = w.app.calls.length;
  w.history.move(1); w.run(); // forward
  assert.equal(w.history.i, 0);
  assert.equal(w.app.calls.length, calls);
  assert.equal(w.history.unasked, 0);
});

test('a back that changes nothing still uses up its entry: no trap', () => {
  const w = world();
  w.start();
  w.tap(w.show('lesson', cross(() => {})));
  for (let i = 0; i < 3; i++) w.back();
  assert.equal(w.history.i, 0);
  assert.equal(w.history.unasked, 0);
});
