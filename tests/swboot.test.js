// The app starts where service workers are there in name only: some private windows give no
// navigator.serviceWorker object, and a browser that blocks site storage throws on reading it.
// Boots src/app.js itself on the fake DOM, one fresh copy per case.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
const root = document.createElement('div');
document.getElementById = () => root;
document.querySelector = () => null;
document.querySelectorAll = () => [];
document.body = document.createElement('body');
set('window', { scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {} });
set('localStorage', { getItem: () => null, setItem() {}, removeItem() {} });
set('location', { protocol: 'https:', search: '', hash: '', pathname: '/' });
set('history', { replaceState() {} });

const boot = async (nav, tag) => {
  set('navigator', nav);
  delete window.__app;
  await import(`../src/app.js?${tag}`);
  assert.ok(window.__app, 'the last line of app.js ran: the app started');
};

test('a private window without a service worker object still starts', async () => {
  await boot({ language: 'nl', serviceWorker: undefined }, 'none');
});

test('a browser that throws on reading the service worker still starts', async () => {
  await boot({ language: 'nl', get serviceWorker() { throw Object.assign(new Error('blocked'), { name: 'SecurityError' }); } }, 'throws');
});

test('with a service worker it registers as before', async () => {
  const calls = [];
  const sw = { controller: null, register: (u) => { calls.push(u); return Promise.resolve({}); }, addEventListener: (type) => calls.push(type) };
  await boot({ language: 'nl', serviceWorker: sw }, 'there');
  for (let i = 0; i < 100 && !calls.includes('./sw.js'); i++) await new Promise((r) => setTimeout(r, 10)); // it may register after a lazy import
  assert.ok(calls.includes('./sw.js'), calls.join());
});
