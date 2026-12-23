// Deck home (plan 2026-12-21, Task 4): the today stack, the shelf and the streak flame.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { sceneFor } from '../src/core/scenes.js';

installFakeDom();
const realLS = globalThis.localStorage;
after(() => { if (realLS === undefined) delete globalThis.localStorage; else globalThis.localStorage = realLS; });
const { stackCard, shelf, shelfItems, streakFlame, streakGrewToday } = await import('../src/ui/deckhome.js');
const t = translator('nl');
const app = { t, lang: 'nl', today: () => '2026-12-21', state: defaultState() };

test('stackCard shows the title, the 2/6 ring, the next micro lesson and the scene', () => {
  const opened = [];
  const el = stackCard(app, { moduleId: 'eng.gridbasics', lessonId: 'eng.gridbasics.basics', title: 'Vermogen', place: 'Vermogen · Basis', done: 2, total: 6, minutes: 8, onOpen: () => opened.push(1) });
  assert.match(el.textContent, /Vermogen/);
  assert.match(el.textContent, /Vermogen · Basis/);
  assert.match(el.textContent, /2\/6/);
  assert.match(el.textContent, /Microles 3 · nog 8 minuten/);
  assert.equal(el.querySelector('img').getAttribute('src'), sceneFor('eng.gridbasics', 'eng.gridbasics.basics'));
  assert.equal(el.querySelectorAll('.stack-back').length, 2, 'two back sheets');
  assert.ok(el.querySelector('.deck-ring'));
  el.querySelector('button').click();
  assert.equal(opened.length, 1);
});

test('shelf shows at most three stacks and a more line; none gives null', () => {
  const items = ['a', 'b', 'c', 'd'].map((x, i) => ({ moduleId: `eng.gridbasics`, title: x, due: i + 1, onOpen() {} }));
  const el = shelf(app, items);
  assert.equal(el.querySelectorAll('.shelf-stack').length, 3);
  assert.match(el.textContent, /Je plank/);
  assert.match(el.textContent, /\+1/);
  assert.equal(shelf(app, []), null);
});

test('shelfItems: one per reel module with reviews due', () => {
  const st = { ...defaultState(), courseReviews: { 'nl|eng.gridbasics.basics#r1': { box: 1, due: '2026-12-20', lesson: 'eng.gridbasics.basics', subject: 'eng', lastSure: true } } };
  const items = shelfItems({ ...app, state: st, go() {} }, 'eng');
  assert.equal(items.length, 1);
  assert.equal(items[0].moduleId, 'eng.gridbasics');
  assert.equal(items[0].due, 1);
  assert.equal(shelfItems({ ...app, go() {} }, 'eng').length, 0);
});

test('a failed open enables the stack and shelf buttons again', async () => {
  const el = stackCard(app, { moduleId: 'eng.gridbasics', lessonId: 'eng.gridbasics.basics', title: 'x', done: 0, total: 6, minutes: 12, onOpen: () => Promise.resolve(false) });
  const btn = el.querySelector('button');
  btn.click();
  assert.equal(btn.disabled, true);
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(btn.disabled, false);
  const sh = shelf(app, [{ moduleId: 'm', title: 'a', due: 2, onOpen: () => Promise.reject(new Error('no')) }]);
  const sb = sh.querySelector('button');
  sb.click();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(sb.disabled, false);
  assert.match(sb.getAttribute('aria-label'), /2 te herhalen/);
});

test('streak flame grows only on the day the streak went up', () => {
  const store = {};
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  const grew = (streak) => streakFlame({ ...app, state: { ...defaultState(), streak } }).classList.contains('flame-grow');
  assert.equal(grew({ count: 3, lastDay: '2026-12-21' }), true);
  assert.equal(grew({ count: 3, lastDay: '2026-12-21' }), false, 'once per day');
  assert.equal(grew({ count: 3, lastDay: '2026-12-20' }), false);
  assert.equal(streakFlame({ ...app, state: { ...defaultState(), streak: { count: 3, lastDay: '2026-12-20' } } }).querySelector('.flame-n').textContent, '3');
});

test('i18n keys exist in both languages; CSS block sits between deck motion and flair', () => {
  const en = translator('en');
  for (const k of ['deckToday', 'deckNext', 'deckShelf', 'deckShelfDue', 'deckShelfMore']) {
    assert.notEqual(t(k, 1, 2), k); assert.notEqual(en(k, 1, 2), k);
  }
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const a = css.indexOf('/* Deck motion */'); const b = css.indexOf('/* Deck home */'); const c = css.indexOf('/* ---- v16 flair');
  assert.ok(a > 0 && b > a && c > b);
});

test('streakGrewToday: peek reads without consuming, the plain call consumes once', () => {
  const store = {};
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  const a = (streak) => ({ ...app, state: { ...defaultState(), streak } });
  const up = a({ count: 2, lastDay: '2026-12-21' });
  assert.equal(streakGrewToday(up, { peek: true }), true);
  assert.equal(streakGrewToday(up, { peek: true }), true, 'peeking twice does not consume');
  assert.equal(store['vp-flame-grew'], undefined);
  assert.equal(streakGrewToday(up), true);
  assert.equal(streakGrewToday(up), false, 'consumed');
  assert.equal(streakGrewToday(up, { peek: true }), false);
  assert.equal(streakGrewToday(a({ count: 3, lastDay: '2026-12-20' }), { peek: true }), false);
  assert.equal(streakGrewToday(a({ count: 0, lastDay: '2026-12-21' }), { peek: true }), false);
});

// Final review M4: a listed painting that fails to load falls back to the module's, then the mountain, then goes.
test('stackCard: a painting that fails falls back to the subject painting, the mountain, then the image goes; never a broken icon', async () => {
  const { FALLBACK_SCENE } = await import('../src/core/scenes.js');
  const el = stackCard(app, { moduleId: 'eng.gridbasics', lessonId: 'eng.gridbasics.basics', title: 'x', done: 0, total: 6, minutes: 2 });
  const img = el.querySelector('.stack-scene');
  assert.equal(img.getAttribute('src'), sceneFor('eng.gridbasics', 'eng.gridbasics.basics'));
  img.dispatch('error');
  assert.equal(img.getAttribute('src'), sceneFor('eng.gridbasics'), 'the subject painting');
  img.dispatch('error');
  assert.equal(img.getAttribute('src'), FALLBACK_SCENE);
  assert.ok(!img.hidden);
  img.dispatch('error');
  assert.equal(img.hidden, true);
});

// Review 23 Dec: with the deck everywhere the shelf holds stacks of several modules. "Flow, 2" opens those two.
test('shelfItems: a stack opens the reviews of its own module, within the daily limit', () => {
  const rv = (lesson, n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`nl|${lesson}#r${i}`, { box: 1, due: '2026-12-20', lesson, subject: 'eng', lastSure: true }]));
  const st = { ...defaultState(), courseReviews: { ...rv('eng.gridbasics.basics', 3), ...rv('eng.flow.takt', 2) } };
  const went = [];
  const items = shelfItems({ ...app, state: st, go: (...a) => { went.push(a); } }, 'eng');
  assert.equal(items.length, 2);
  for (const it of items) it.onOpen();
  for (const [i, it] of items.entries()) {
    assert.equal(went[i][0], 'due');
    assert.equal(went[i][1].questionIds.length, it.due);
    assert.ok(went[i][1].questionIds.every((id) => id.startsWith(`${it.moduleId}.`)), it.moduleId);
  }
  const capped = { ...st, settings: { ...st.settings, reviewCap: 10 }, courses: { ...st.courses, eng: { ...st.courses.eng, sessions: [{ kind: 'due', day: app.today(), total: 9 }] } } };
  went.length = 0;
  shelfItems({ ...app, state: capped, go: (...a) => { went.push(a); } }, 'eng')[0].onOpen();
  assert.equal(went[0][1].questionIds.length, 1, 'one review is left today');
});

test('the shelf counts one stack as one', () => {
  assert.equal(translator('nl')('deckShelfDue', 1), '1 stapel te herhalen');
  assert.equal(translator('nl')('deckShelfDue', 3), '3 stapels te herhalen');
  assert.equal(translator('en')('deckShelfDue', 1), '1 stack to review');
});
