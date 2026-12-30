// Back goes one step back in the app (design 2026-12-23-back-gesture.md). The fake history keeps Chrome's rule: an
// entry added without a user action is skipped by back, so none may ever be added that way.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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
    replaceState(s) { this.entries[this.i] = s; },
    move(d) { const to = this.i + d; if (to < 0 || to >= this.entries.length) return; this.i = to; listeners.popstate({ state: this.state }); },
  };
  const win = {
    history, navigator: { userActivation: act },
    addEventListener: (type, fn) => { listeners[type] = fn; }, removeEventListener: () => {},
  };
  const app = {
    subject, lessonRound: null, calls: [],
    go(s) { this.calls.push(['go', s]); root.replaceChildren(); root.dataset.screen = s; },
    setSubject(id) { this.calls.push(['subject', id]); this.subject = id; root.replaceChildren(); root.dataset.screen = 'home'; },
  };
  const timers = [];
  const slow = []; // the give-up timers
  const run = () => { while (queue.length || timers.length) { if (queue.length) queue.shift()(); else timers.shift()(); } };
  const start = () => watchBack(app, root, { win, doc, later: (fn, ms) => { if (ms) slow.push(fn); else timers.push(fn); } });
  // a tap that draws something
  const tap = (draw = () => {}) => { act.isActive = true; listeners.click({ isTrusted: true }); draw(); run(); act.isActive = false; };
  const back = () => { history.move(-1); run(); };
  const show = (s, ...nodes) => () => { root.dataset.screen = s; root.replaceChildren(...nodes); };
  return { root, doc, app, history, start, tap, back, run, show, listeners, act, giveUp: () => { while (slow.length) slow.shift()(); } };
}
const cross = (fn) => h('header', { class: 'top round-top' }, h('button', { class: 'icon-btn', onclick: fn }, 'x'));

test('depth: home 0, subject 1, module 2, trail 3, card stack 4, a lesson’s drill round above the stack', () => {
  const w = world();
  assert.equal(depthOf(w.app, w.root, w.doc), 0);
  w.app.subject = 'eng';
  assert.equal(depthOf(w.app, w.root, w.doc), 1);
  for (const [s, n] of [['module', 2], ['lesson', 3], ['glossary', 2], ['sheet', 3], ['test', 3], ['settings', 1], ['welcome', 0]]) {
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

// ---- the list: one place for a new screen
const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const appJs = read('src/app.js');
const SCREENS = [.../const SCREENS = \{([\s\S]*?)\n\};/.exec(appJs)[1].matchAll(/^\s*(\w+): (\w+),/gm)].map((m) => [m[1], m[2]]);

test('every screen of the app has a depth: a new one is added to DEPTH in src/ui/backnav.js', () => {
  assert.ok(SCREENS.length >= 24);
  assert.deepEqual(SCREENS.map(([s]) => s).filter((s) => !Object.hasOwn(DEPTH, s)), []);
});

test('every screen has a control for back, or is one that goes to the start screen or home without', () => {
  const WITHOUT = ['progress', 'settings', 'friendrate', 'done'];
  for (const [screen, fn] of SCREENS) {
    if (WITHOUT.includes(screen)) continue;
    const file = new RegExp(`import \\{[^}]*\\b${fn}\\b[^}]*\\} from '\\./(ui/[^']+)'`).exec(appJs);
    assert.ok(file, `${screen}: where is ${fn}?`);
    // a screen that loads its own file later (the hard cases) needs one in the loader's error card and in the file
    const later = /import\(`\.\/([\w-]+\.js)/.exec(read(`src/${file[1]}`));
    for (const f of [file[1], ...(later ? [`ui/${later[1]}`] : [])]) {
      assert.match(read(`src/${f}`), /round-top|data-back|back-btn/, `${screen}: ${f} has no cross, back button or data-back`);
    }
  }
});

test('every sheet says aria-modal, so back closes it first', () => {
  for (const f of fs.readdirSync(new URL('../src/ui/', import.meta.url)).filter((x) => x.endsWith('.js'))) {
    const src = read(`src/ui/${f}`);
    assert.equal((src.match(/role: '(alert)?dialog'/g) || []).length, (src.match(/'aria-modal': 'true'/g) || []).length, f);
  }
});

test('data-step: a step inside a screen is one deeper; a strange value counts for nothing', () => {
  const w = world('now');
  const main = h('main', { 'data-step': '1' });
  w.root.append(main);
  assert.equal(depthOf(w.app, w.root, w.doc), 3);
  for (const [v, n] of [['-4', 2], ['x', 2], ['', 2], ['1e9', 7]]) { main.setAttribute('data-step', v); assert.equal(depthOf(w.app, w.root, w.doc), n, v); }
});

test('the number in an entry is not trusted: junk counts as none, a number with nothing below it is put right', () => {
  for (const state of [{ vp: 1e9 }, { vp: -2 }, { vp: '3' }, { vp: 2.5 }, 'x', { other: 1 }]) {
    const w = world();
    w.history.entries[0] = state;
    w.start(); w.run();
    w.tap(w.show('settings'));
    assert.equal(w.history.i, 1, JSON.stringify(state));
  }
  const w = world();
  w.history.entries[0] = { vp: 4 }; // says four of ours are below: there are none
  w.start(); w.run();
  assert.equal(w.history.i, 0);
  w.giveUp(); w.run();
  assert.equal(w.history.state.vp, 0);
  w.tap(w.show('settings'));
  assert.equal(w.history.i, 1, 'and it goes on as normal');
});

test('two quick backs count as two, whichever lands first', () => {
  const w = world();
  w.start();
  w.tap(w.show('lesson', cross(() => w.app.go('home'))));
  w.app.subject = 'eng';
  w.history.move(-1); // the first: home of the subject; our own go(-1) is on its way
  w.history.move(-1); // the second lands before it
  w.run();
  assert.equal(w.root.dataset.screen, 'home');
  assert.equal(w.app.subject, 'start');
  assert.equal(w.history.i, 0);
  assert.equal(w.history.unasked, 0);
});

test('back while a round is being saved (its cross is off) does nothing, and nothing gets stuck', () => {
  const w = world();
  w.start();
  let left = 0;
  w.tap(w.show('round', h('header', { class: 'round-top' }, h('button', { class: 'icon-btn', disabled: true, onclick: () => { left += 1; } }))));
  const btn = w.root.querySelector('.icon-btn');
  const click = btn.click.bind(btn);
  btn.click = () => { if (!btn.disabled && btn.getAttribute('disabled') === null) click(); }; // as a browser does
  w.back();
  assert.equal(left, 0);
  assert.equal(w.root.dataset.screen, 'round');
  assert.equal(w.history.i, 1);
});

// ---- the screens themselves
const { renderWelcome } = await import('../src/ui/welcome.js');
const { renderFeedback } = await import('../src/ui/feedback.js');
const { translator } = await import('../src/i18n.js');
const { defaultState } = await import('../src/core/storage.js');

test('welcome: back is the slide before, and from the first slide it leaves the app', () => {
  const w = world('welcome');
  Object.assign(w.app, { t: translator('nl'), lang: 'nl', state: defaultState() });
  renderWelcome(w.app, {}, w.root);
  w.start();
  const count = () => w.root.querySelector('.welcome-count').textContent;
  const first = count();
  const next = () => w.tap(() => w.root.querySelector('.btn-primary').click());
  next(); const second = count(); next();
  assert.equal(w.history.i, 2);
  w.back(); assert.equal(count(), second);
  w.back(); assert.equal(count(), first);
  assert.equal(w.history.i, 0, 'the next back leaves');
  assert.deepEqual(w.app.calls, []);
});

test('feedback in a session: back saves the round once and goes on as the button does; the session stays', () => {
  for (const transcript of ['een twee drie vier vijf zes zeven acht', 'een']) {
    const w = world('feedback');
    const ended = [];
    const session = { index: 0, prompts: [{}, {}, {}], xp: 0 };
    Object.assign(w.app, {
      t: translator('nl'), lang: 'nl', state: defaultState(), session, content: {}, toast() {}, today: () => '2026-12-23',
      setState(s) { this.state = s; }, addToSession() {}, nextAfterRound(r) { ended.push(r); },
    });
    globalThis.window.speechSynthesis = undefined;
    renderFeedback(w.app, { prompt: { drill: 'minute', id: 'x', body: 'b', seenIds: ['x'] }, transcript, durationS: 20, targetS: 60, mode: 'type', audio: null }, w.root);
    stepBack(w.app, w.root, w.doc);
    assert.equal(ended.length, 1);
    assert.equal(w.app.state.history.length, transcript === 'een' ? 0 : 1);
    assert.equal(w.app.session, session);
    assert.deepEqual(w.app.calls, [], 'not home');
  }
});
