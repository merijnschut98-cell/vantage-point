// How the page takes a new version (src/core/swupdate.js; design: 2026-12-22-sw-update-design.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { updater } from '../src/core/swupdate.js';

const target = () => {
  const listeners = {};
  return { addEventListener: (type, fn) => { (listeners[type] ||= []).push(fn); }, fire: (type) => (listeners[type] || []).forEach((fn) => fn()) };
};
// A page with a controlling worker (or none), on the home screen (or not).
function page({ controller = {}, home = true } = {}) {
  const container = Object.assign(target(), { controller });
  const reg = Object.assign(target(), { installing: null, waiting: null });
  const posted = [];
  const at = { home };
  let reloads = 0;
  const worker = (state) => Object.assign(target(), { state, postMessage: (m) => posted.push(m) });
  const u = updater({ container, atHome: () => at.home, reload: () => { reloads += 1; } });
  return { container, reg, posted, at, worker, u, reloads: () => reloads };
}

test('a version that finishes installing while home shows is asked to take over, and the page reloads once', () => {
  const x = page();
  x.u.start(x.reg);
  assert.deepEqual(x.posted, []);
  const w = x.worker('installing');
  x.reg.installing = w;
  x.reg.fire('updatefound');
  w.fire('statechange');
  assert.deepEqual(x.posted, [], 'still installing');
  w.state = 'installed';
  x.reg.waiting = w;
  w.fire('statechange');
  assert.deepEqual(x.posted, [{ type: 'vp-activate' }]);
  x.container.fire('controllerchange');
  x.container.fire('controllerchange');
  assert.equal(x.reloads(), 1);
  assert.equal(x.u.state.ready, true);
});

test('in a lesson nothing is asked; the move to home asks', () => {
  const x = page({ home: false });
  x.u.start(x.reg);
  const w = x.worker('installed');
  x.reg.waiting = w;
  w.fire('statechange');
  assert.equal(x.u.offer(), false);
  assert.deepEqual(x.posted, []);
  x.at.home = true;
  assert.equal(x.u.offer(), true);
  assert.deepEqual(x.posted, [{ type: 'vp-activate' }]);
});

test('a worker that already waits at start is asked at once', () => {
  const x = page();
  x.reg.waiting = x.worker('installed');
  x.u.start(x.reg);
  assert.deepEqual(x.posted, [{ type: 'vp-activate' }]);
});

test('a first visit asks nothing and does not reload; the version after it does', () => {
  const x = page({ controller: null });
  x.reg.waiting = x.worker('installed');
  x.u.start(x.reg);
  assert.deepEqual(x.posted, []);
  x.container.controller = {};
  x.container.fire('controllerchange');
  assert.equal(x.reloads(), 0, 'the first worker took the page on');
  assert.equal(x.u.state.ready, false);
  x.container.fire('controllerchange');
  assert.equal(x.reloads(), 1, 'a later worker replaced it');
});

test('a takeover away from home only sets ready: the reload waits for home', () => {
  const x = page({ home: false });
  x.u.start(x.reg);
  x.container.fire('controllerchange');
  assert.equal(x.reloads(), 0);
  assert.equal(x.u.state.ready, true);
});

test('offer before start, and without a waiting worker, does nothing', () => {
  const x = page();
  assert.equal(x.u.offer(), false);
  x.u.start(x.reg);
  assert.equal(x.u.offer(), false);
});

test('app.js hands the registration to the updater and offers on every move to home', () => {
  const app = fs.readFileSync('src/app.js', 'utf8');
  // Under the worker before this one a new file is missing until the update is whole: with a static import a phone whose
  // update was cut short would not start offline.
  assert.match(app, /import\('\.\/core\/swupdate\.js'\)\.then\(/);
  assert.ok(!/^import .*swupdate/m.test(app), 'no static import');
  assert.ok(!app.includes('updateReady'), 'the old flag is gone');
  assert.ok(!app.includes("addEventListener('controllerchange'"), 'the listener lives in swupdate.js');
  assert.match(app, /if \(app\.update\) app\.update\.start\(reg\)/);
  assert.match(app, /if \(this\.update && this\.update\.state\.ready && screen === 'home'\) \{/);
  const go = app.slice(app.indexOf('  go(screen, params = {}) {'));
  const set = go.indexOf('root.dataset.screen = screen;');
  assert.ok(set > 0 && go.slice(set, set + 120).includes("if (screen === 'home' && this.update) this.update.offer();"), 'the offer comes right after the screen name is set');
});
