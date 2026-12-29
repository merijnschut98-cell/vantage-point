// Step 13 of the cards plan puts the last lessons without micro lessons (pm.perform, 16 of them) on the deck. What such a
// lesson stores must not move: fixtures/lessonstored.json was recorded with the step-by-step screen that was live before
// (RECORD=1 on commit e6fba8975), and the deck has to give the same states for the same answers. Only `step` below knows
// what the screens look like. The one meant difference: the lesson counts with his last answer, not after the list with
// the answers and the round of misses, which are gone.
process.env.TZ = 'Europe/Amsterdam'; // a badge looks at the hour on his clock
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { loadModule, loadOpeners, metaOf } from '../src/content/courses/index.js';
import { kindOf } from '../src/core/questionkinds.js';

installFakeDom();
window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
const { renderLesson, quizFor, earlierOf } = await import('../src/ui/lesson.js');

const FILE = new URL('./fixtures/lessonstored.json', import.meta.url);
const RECORD = process.env.RECORD === '1';
const golden = RECORD ? {} : JSON.parse(fs.readFileSync(FILE, 'utf8'));
const plain = (s) => JSON.parse(JSON.stringify(s));
const digest = (s) => createHash('sha256').update(JSON.stringify(sorted(plain(s)))).digest('hex').slice(0, 20);
const sorted = (v) => (Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v);
const same = (name, value) => { if (RECORD) { golden[name] = plain(value); fs.writeFileSync(FILE, `${JSON.stringify(golden, null, 1)}\n`); } else assert.deepEqual(plain(value), golden[name], name); };

const tick = () => new Promise((r) => setTimeout(r, 0));
const ticks = async (n = 8) => { for (let i = 0; i < n; i++) await tick(); };
const realNow = Date.now;
const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); Date.now = realNow; });
const at = (day, hour = 9) => { const ms = Date.UTC(2026, 11, day, hour); Date.now = () => ms; return `2026-12-${String(day).padStart(2, '0')}`; };

const MODULE = 'pm.perform';
const LESSONS = metaOf(MODULE).lessons;
async function open(state, lessonId, { lang = 'nl', today }) {
  await loadOpeners('pm');
  const mod = await loadModule('pm', MODULE, lang);
  const calls = [];
  const app = {
    t: translator(lang), lang, state, navSeq: 1, content: {}, today: () => today, toast() {}, startSayIt() {}, setSubject() {},
    setState(s) { this.state = s; }, go: (s, p) => calls.push([s, p]),
    openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod),
  };
  const root = document.createElement('div');
  const stop = renderLesson(app, { subject: 'pm', moduleId: MODULE, lessonId }, root);
  await ticks();
  const lesson = mod.lessons.find((l) => l.id === lessonId);
  const qs = [...quizFor(app.t, lesson, mod, mod.lessons.flatMap((l) => l.terms || [])), ...earlierOf(lesson, mod).flatMap((l) => l.recall)];
  return { app, root, stop, calls, lesson, qs, seen: new Set() };
}

// ---- the driver: one step on the screen he sees. how(q): 'right', 'wrong', 'hint' or 'hintwrong' for a first answer.
const key = (k) => document.dispatchEvent('keydown', { key: k });
const all = (el, sel) => [...el.querySelectorAll(sel)];
const wrongOf = (q) => (kindOf(q) === 'num' ? String(q.number + 1000) : null);
function give(card, w, q, right) {
  if (kindOf(q) === 'num') {
    card.querySelector('.quiz-num').value = right ? String(q.number) : wrongOf(q);
    card.querySelector('.btn-primary').click();
    return;
  }
  const open1 = (b) => !b.disabled && b.getAttribute('aria-disabled') !== 'true' && !b.classList.contains('struck');
  const b = all(card, '.opt').find((o) => open1(o) && (o.textContent === q.answer) === right);
  assert.ok(b, `no option for ${q.q}`);
  b.click();
}
// returns what the screen was: 'opener' | 'pre' | 'read' | 'ask' | 'review' | 'done'
async function step(w, how) {
  const { root } = w;
  if (root.querySelector('.lesson-done')) return 'done';
  const deck = root.querySelector('.deck-top');
  const card = deck || root;
  const go = () => key('ArrowRight');
  if (card.querySelector('.opener-title')) { go(); await ticks(3); return 'opener'; }
  if (!deck && root.querySelector('.quiz-review')) { root.querySelector('.quiz-review .btn-primary').click(); return 'review'; }
  const pre = deck ? card.classList.contains('pre-card') : root.querySelector('.pre-card');
  if (pre) {
    const o = card.querySelector('.opt');
    const n = card.querySelector('.quiz-num');
    if (o) o.click(); else if (n) { n.value = '3'; root.querySelector('.pre-next').click(); }
    if (deck) go(); else root.querySelector('.pre-next').click();
    return 'pre';
  }
  const face = deck ? card.querySelector('.fc-front.quiz-card') : root.querySelector('.quiz-card');
  if (face) {
    const text = face.querySelector('.quiz-q').textContent;
    const q = w.qs.find((x) => x.q === text) || w.lesson.pre.find((x) => x.q === text);
    assert.ok(q, `unknown question ${text}`);
    const first = !w.seen.has(text);
    w.seen.add(text);
    const plan = first ? how(q, w.seen.size) : 'right';
    if (plan.startsWith('hint')) { const b = face.querySelector('.quiz-hint-btn'); assert.ok(b, 'a hint'); b.click(); }
    give(face, w, q, !plan.endsWith('wrong'));
    if (deck && plan.endsWith('wrong')) give(face, w, q, true); // the card asks on until it is right
    if (deck) { if (!root.querySelector('.deck-top .fc-back')) await ticks(2); w.answered = (w.answered || 0) + 1; w.onAnswer?.(); go(); }
    return 'ask';
  }
  const reveal = all(card, 'button').find((b) => /reveal-btn|fc-turn/.test(b.className));
  if (reveal) { reveal.click(); if (deck) { go(); return 'read'; } }
  if (deck) go(); else { const b = all(root, '.btn-primary').at(-1); b.click(); }
  return 'read';
}

async function play(w, how, until = () => false) {
  const path = [];
  for (let i = 0; i < 60; i++) { const s = await step(w, how); path.push(s); if (s === 'done' || until(s, path)) return path; }
  throw new Error(`no end: ${path.join(' ')}`);
}
// ----

const right = () => 'right';
const PLANS = ['right', 'wrong', 'hint', 'right', 'hintwrong'];
const mixed = (seed) => (q, n) => PLANS[(n * 3 + seed) % PLANS.length];
const visit = async (state, lessonId, opts, how, until) => {
  const w = await open(state, lessonId, opts);
  const path = await play(w, how, until);
  w.stop();
  return { state: w.app.state, path, w };
};

test('the whole module, one lesson after the other: the same state after each of the 16', async () => {
  for (const lang of ['nl', 'en']) {
    let state = defaultState();
    const steps = [];
    for (const [i, id] of LESSONS.entries()) {
      const today = at(1 + Math.floor(i / 2), 9 + i);
      ({ state } = await visit(state, id, { lang, today }, i % 3 ? mixed(i) : right));
      assert.ok(state.courses.pm.lessons[id].passed, id);
      steps.push(`${id} ${digest(state)}`);
    }
    same(`module ${lang}`, steps);
    const { courses, courseReviews, xp, days, streak, badges, ui } = state;
    if (lang === 'nl') same('module nl, at the end', { courses, courseReviews, xp, days, streak, badges, ui });
  }
});

test('one lesson: all right, all wrong, with hints; passed and perfect', async () => {
  for (const [name, how] of [['right', right], ['wrong', () => 'wrong'], ['hints', () => 'hint'], ['mixed', mixed(1)]]) {
    const { state } = await visit(defaultState(), 'pm.perform.targets', { today: at(10) }, how);
    same(`one lesson, ${name}`, state);
    assert.equal(!!state.courses.pm.lessons['pm.perform.targets'].perfect, name === 'right');
  }
});

test('a retake before and after its questions are due', async () => {
  const id = 'pm.perform.kpis';
  const once = (await visit(defaultState(), id, { today: at(10) }, mixed(2))).state;
  same('retake, same day', (await visit(once, id, { today: at(10, 12) }, right)).state);
  same('retake, later, misses', (await visit(once, id, { today: at(20) }, () => 'wrong')).state);
  same('retake, later, right', (await visit(once, id, { today: at(20) }, right)).state);
});

test('left halfway, and gone on later: nothing counts before the last answer, and then once', async () => {
  const id = 'pm.perform.smart';
  for (const [name, stopAt] of [['the guess', (s) => s === 'pre'], ['the reading', (s, p) => p.filter((x) => x === 'read').length === 3], ['the questions', (s, p) => p.filter((x) => x === 'ask').length === 2]]) {
    const half = (await visit(defaultState(), id, { today: at(10) }, right, stopAt)).state;
    same(`left at ${name}`, half);
    assert.equal(half.xp, 0);
    same(`left at ${name}, then done`, (await visit(half, id, { today: at(12) }, mixed(3))).state);
  }
});

test('the opener is seen once, when he goes past it; leaving on it leaves it unseen', async () => {
  const id = 'pm.perform.tree';
  const w = await open(defaultState(), id, { today: at(10) });
  assert.ok(w.root.querySelector('.opener-title'));
  w.stop();
  same('left on the opener', w.app.state);
  same('past the opener', (await visit(defaultState(), id, { today: at(10) }, right, (s) => s === 'opener')).state);
});

test('the plan he types at the end is kept', async () => {
  const w = await open(defaultState(), 'pm.perform.board', { today: at(10) });
  await play(w, right);
  const ta = w.root.querySelector('.plan-input');
  ta.value = 'Als het maandag is, hang ik het bord op';
  ta.dispatch('input');
  await new Promise((r) => setTimeout(r, 750));
  w.stop();
  const plans = w.app.state.courses.pm.plans.map((p) => ({ ...p, id: 'x' }));
  same('the plan', plans);
});
