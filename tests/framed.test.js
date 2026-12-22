import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { isFramed, refuseFrame } from '../src/core/framed.js';

const { FakeElement } = installFakeDom();

test('a top-level page is not framed; a page inside another is', () => {
  const top = {}; top.top = top; top.self = top;
  assert.equal(isFramed(top), false);
  const inner = { top }; inner.self = inner;
  assert.equal(isFramed(inner), true);
});

test('a page that may not even look at its parent counts as framed', () => {
  const blind = { get top() { throw new Error('cross-origin'); } }; blind.self = blind;
  assert.equal(isFramed(blind), true);
});

test('the refusal is two text nodes and a link to the top window', () => {
  document.body = new FakeElement('body');
  const old = new FakeElement('div');
  old.setAttribute('id', 'app');
  document.body.append(old);
  refuseFrame(document, 'https://www.vantagepoint-academy.nl/');
  assert.equal(old.parentNode === document.body && document.body.childNodes.length > 0 && Array.from(document.body.children).includes(old), false);
  const links = document.body.querySelectorAll('a');
  assert.equal(links.length, 1);
  const a = links.item(0);
  assert.equal(a.getAttribute('href'), 'https://www.vantagepoint-academy.nl/');
  assert.equal(a.getAttribute('target'), '_top');
  assert.equal(a.getAttribute('rel'), 'noopener');
  assert.equal(a.textContent, 'Open Vantage Point');
  assert.equal(document.body.querySelectorAll('p').length, 1);
  assert.ok(document.body.textContent.includes('Vantage Point does not open inside another page.'));
  assert.ok(document.body.textContent.includes('Vantage Point opent niet binnen een andere pagina.'));
  assert.equal(a.innerHTML, '');
  assert.equal(document.body.querySelector('p').innerHTML, '');
});

test('the guard is the first thing the app loads', () => {
  const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.equal(app.match(/^import\b.*$/m)[0], "import './core/frameguard.js';");
});

test('only the app loads the guard, so film and figure frames are not touched', () => {
  const root = new URL('../src/', import.meta.url);
  const users = fs.readdirSync(root, { recursive: true })
    .filter((f) => /\.(js|mjs|html)$/.test(f) && !f.startsWith('vendor'))
    .filter((f) => /frameguard\.js|src\/app\.js/.test(fs.readFileSync(new URL(f, root), 'utf8').replace(/^\s*\/\/.*$/gm, '')));
  assert.deepEqual(users, ['app.js']);
});
