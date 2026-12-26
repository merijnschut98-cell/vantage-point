// Look Task 5: the view at the end of a lesson (the mountain, the route, Ken in the corner).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { ROUTE, routeDots, lessonView } = await import('../src/ui/lessonview.js');
const { h } = await import('../src/ui/dom.js');

const t = translator('en');
const lesson = { id: 'l1', title: 'Kaizen', gist: 'Kaizen is small daily improvement.' };
const mk = (state, over = {}) => ({ t, lang: 'en', state, ...over });
const view = (state, over = {}) => lessonView(mk(state), {
  lesson, partsDone: 5, partsTotal: 5, place: 'Engineering, Werkkennis', celebration: [h('p', {}, '+20 XP')],
  next: { label: 'Poka-yoke' }, onNext() {}, onBack() {}, more: [h('p', { class: 'm1' }, 'one'), h('p', { class: 'm2' }, 'two')], ...over,
});
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('ROUTE is the ridge from the plan', () => {
  assert.deepEqual(ROUTE, [[0.104, 0.625], [0.240, 0.547], [0.345, 0.481], [0.425, 0.385], [0.513, 0.300], [0.633, 0.178]]);
});

test('routeDots: 5 points, the last on the summit, x rising', () => {
  const d = routeDots(5);
  assert.equal(d.length, 5);
  const last = ROUTE[ROUTE.length - 1];
  assert.ok(Math.abs(d[4].x - last[0]) < 1e-9 && Math.abs(d[4].y - last[1]) < 1e-9);
  for (let i = 1; i < d.length; i++) assert.ok(d[i].x > d[i - 1].x);
});

test('routeDots: 3 and 8 parts are evenly spread and never on top of each other', () => {
  for (const n of [2, 3, 4, 6, 8]) {
    const d = routeDots(n);
    assert.equal(d.length, n);
    for (let i = 1; i < n; i++) assert.ok(dist(d[i], d[i - 1]) > 0.03, `n=${n} gap ${i}`);
    const gaps = d.slice(1).map((p, i) => dist(p, d[i]));
    assert.ok(Math.max(...gaps) / Math.min(...gaps) < 1.6, `n=${n} even`);
  }
});

test('routeDots: clamped to 1 through 8', () => {
  assert.equal(routeDots(0).length, 1);
  assert.equal(routeDots(-3).length, 1);
  assert.equal(routeDots(20).length, 8);
  assert.deepEqual(routeDots(1)[0], { x: ROUTE[5][0], y: ROUTE[5][1] });
});

test('the view: mountain, dots from state, gist, one primary, closed More', () => {
  const el = view(defaultState(), { partsDone: 3, partsTotal: 5 });
  const imgs = [...el.querySelectorAll('img')].filter((i) => /mountain\.webp/.test(i.getAttribute('src')));
  assert.equal(imgs.length, 1);
  assert.equal(el.querySelectorAll('.route-dot').length, 5);
  assert.equal(el.querySelectorAll('.route-dot.done').length, 3);
  assert.match(el.textContent, /Kaizen is small daily improvement/);
  assert.match(el.textContent, /The view from here/);
  assert.match(el.textContent, /Engineering, Werkkennis/);
  assert.equal(el.querySelectorAll('.btn-primary').length, 1);
  const more = el.querySelector('details.more');
  assert.ok(more);
  assert.ok(!more.hasAttribute('open'));
  assert.ok(more.querySelector('.m1') && more.querySelector('.m2'));
  assert.equal(el.querySelectorAll('.bubble').length, 0, 'Ken in the corner speaks no bubble');
});

test('a 3 part and an 8 part lesson show exactly that many dots', () => {
  assert.equal(view(defaultState(), { partsDone: 3, partsTotal: 3 }).querySelectorAll('.route-dot').length, 3);
  assert.equal(view(defaultState(), { partsDone: 8, partsTotal: 8 }).querySelectorAll('.route-dot').length, 8);
});

test('without a next lesson the primary button is the way back, with no second link', () => {
  let back = 0;
  const el = view(defaultState(), { next: null, onBack: () => { back += 1; } });
  const prim = el.querySelectorAll('.btn-primary');
  assert.equal(prim.length, 1);
  assert.equal(prim[0].textContent, t('backToCourse'));
  prim[0].click();
  assert.equal(back, 1);
  assert.equal(el.querySelectorAll('.view-back').length, 0);
});

test('with a next lesson: the primary goes on, a quiet link goes back', () => {
  let next = 0; let back = 0;
  const el = view(defaultState(), { onNext: () => { next += 1; }, onBack: () => { back += 1; } });
  el.querySelector('.btn-primary').click();
  el.querySelector('.view-back').click();
  assert.deepEqual([next, back], [1, 1]);
  assert.match(el.querySelector('.btn-primary').textContent, /Poka-yoke/);
});

test('guide off: no wolf, the mountain and the dots remain', () => {
  const s = { ...defaultState(), settings: { ...defaultState().settings, guide: false } };
  const el = view(s);
  assert.equal(el.querySelectorAll('img.guide').length, 0);
  assert.equal(el.querySelectorAll('.route-dot').length, 5);
  assert.equal(el.querySelectorAll('.bubble').length, 0);
});

test('guide on: Ken sits in the hero, mirrored', () => {
  const el = view(defaultState());
  const wolf = el.querySelectorAll('img.guide');
  assert.equal(wolf.length, 1);
  assert.ok(/flip/.test(wolf[0].className));
});

test('minimal: the hero, the heading, the lines given, one primary button, the quiet link and More; no walked line, gist or place', () => {
  const v = lessonView(mk(defaultState()), { lesson: { gist: 'De kern.' }, partsDone: 5, partsTotal: 5, place: 'Het net · Gevorderd', minimal: true, celebration: [h('p', { class: 'xp-line' }, '+27 XP')], next: { label: 'X' }, onNext() {}, onBack() {}, more: [h('p', {}, 'm')] });
  for (const sel of ['.view-walked', '.view-gist', '.view-place']) assert.equal(v.querySelector(sel), null, sel);
  assert.ok(v.classList.contains('minimal'));
  assert.ok(v.querySelector('.view-hero')); assert.equal(v.querySelectorAll('.route-dot').length, 5);
  assert.equal(v.querySelector('.view-title').textContent, t('viewTitle'));
  assert.equal(v.querySelectorAll('.btn-primary').length, 1); assert.ok(v.querySelector('.view-back')); assert.ok(v.querySelector('details.more'));
});
test('without minimal the view is as before', () => {
  const v = view(defaultState());
  for (const sel of ['.view-walked', '.view-gist', '.view-place']) assert.ok(v.querySelector(sel), sel);
  assert.ok(!v.classList.contains('minimal'));
});
test('the minimal hero is capped at 40vh', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\n\.lesson-view\.minimal \.view-hero \{ max-height: 40vh; \}/);
});
