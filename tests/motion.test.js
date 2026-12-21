// The deck motion kit (plan 2026-12-21, Task 3): one helper, one CSS block, reduced motion handled in one place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { reducedMotion, ring, burst, countUp, flame } = await import('../src/ui/motion.js');
const { h } = await import('../src/ui/dom.js');

const setReduce = (on) => { globalThis.window.matchMedia = (q) => ({ matches: on && /reduce/.test(q) }); };
const dots = (host) => [...host.children].filter((c) => c.classList.contains('burst-dot'));

test('reduced motion: burst adds nothing and countUp lands at once', () => {
  setReduce(true);
  assert.equal(reducedMotion(), true);
  const host = h('div');
  burst(host);
  assert.equal(host.children.length, 0);
  const el = h('span', {}, '0');
  countUp(el, 120);
  assert.equal(el.textContent, '120');
});

test('normal motion: burst adds seven dots', () => {
  setReduce(false);
  globalThis.getComputedStyle = () => ({ position: 'static' });
  assert.equal(reducedMotion(), false);
  const host = h('div');
  burst(host);
  assert.equal(dots(host).length, 7);
  assert.equal(host.style.position, 'relative');
  delete globalThis.getComputedStyle;
});

test('countUp steps to the end value with requestAnimationFrame', () => {
  setReduce(false);
  const frames = [];
  globalThis.requestAnimationFrame = (fn) => { frames.push(fn); return frames.length; };
  const el = h('span', {}, '0');
  countUp(el, 100, 1000);
  let now = 0;
  while (frames.length && now < 5000) { now += 250; frames.shift()(now); }
  assert.equal(el.textContent, '100');
  delete globalThis.requestAnimationFrame;
});

test('countUp returns a cancel that stops the count at the end value', () => {
  setReduce(false);
  const frames = [];
  globalThis.requestAnimationFrame = (fn) => { frames.push(fn); return frames.length; };
  const el = h('span', {}, '0');
  const cancel = countUp(el, 80, 1000);
  assert.equal(typeof cancel, 'function');
  frames.shift()(0); frames.shift()(100);
  cancel();
  assert.equal(el.textContent, '80');
  if (frames.length) frames.shift()(900);
  assert.equal(el.textContent, '80');
  delete globalThis.requestAnimationFrame;
  setReduce(true);
  assert.equal(typeof countUp(h('span'), 5), 'function');
});

test('classes rest at their end state without any animation', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const rule = (sel) => css.match(new RegExp(`\\n${sel.replace(/\./g, '\\.')} \\{([^}]*)\\}`))[1];
  assert.match(rule('.card-off'), /opacity: 0/);
  assert.match(rule('.card-off'), /translateX\(-440px\)/);
  assert.match(rule('.flame-grow'), /scale\(1\.15\)/);
  assert.doesNotMatch(css.slice(css.indexOf('/* Deck motion */'), css.indexOf('/* ---- v16 flair')), /\b(forwards|both)\b/);
});

test('ring arc sets no transform-origin or transform-box (its rotate is an attribute)', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const body = css.match(/\.deck-ring \.ring-arc \{([^}]*)\}/)[1];
  assert.doesNotMatch(body, /transform-origin|transform-box|transform:/);
});

test('ring: arc offset is the unfilled part, label is shown', () => {
  setReduce(false);
  const r = ring(0.5, { label: '3/6' });
  assert.equal(r.getAttribute('aria-hidden'), 'true');
  const arc = r.querySelector('circle.ring-arc');
  assert.ok(arc, 'an arc circle');
  assert.equal(Number(arc.getAttribute('stroke-dashoffset')), Number(arc.getAttribute('stroke-dasharray')) / 2);
  assert.match(r.textContent, /3\/6/);
  const full = ring(2).querySelector('circle.ring-arc');
  assert.equal(Number(full.getAttribute('stroke-dashoffset')), 0);
});

test('flame: count shown, grow class only when it grew', () => {
  assert.ok(flame(12, { grew: true }).classList.contains('flame-grow'));
  assert.match(flame(12, { grew: true }).textContent, /12/);
  assert.ok(!flame(12).classList.contains('flame-grow'));
});

test('the Deck motion CSS block has the classes, one easing and nothing that loops', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const at = css.indexOf('/* Deck motion */');
  assert.ok(at > 0, 'the block is headed /* Deck motion */');
  const block = css.slice(at, css.indexOf('/* ---- v16 flair', at));
  assert.doesNotMatch(block, /infinite/);
  for (const c of ['.shake', '.ok-glow', '.sheet', '.sheet.up', '.card-off', '.card-rise', '.draw', '.pulse2', '.flame-grow', '.burst-dot']) {
    assert.ok(block.includes(c), c);
  }
  assert.doesNotMatch(block, /\.flip/);
  assert.match(block, /calc\(100% \+ 120px\)/);
  for (const m of block.matchAll(/cubic-bezier\([^)]*\)/g)) assert.equal(m[0], 'cubic-bezier(.2,.8,.2,1)');
});
