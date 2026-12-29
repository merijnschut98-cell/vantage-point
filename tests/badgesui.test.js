import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { BADGES } from '../src/core/badges.js';

installFakeDom();
const { badgesCard, renderBadges, badgeSheet, PAINTED } = await import('../src/ui/badges.js');
const { renderProgress } = await import('../src/ui/progress.js');

const t = translator('en');
const mkApp = (state, extra = {}) => {
  const app = {
    state, t, lang: 'en', subject: 'speak', toasts: [], went: [],
    today: () => '2026-12-14',
    go(s) { this.went.push(s); },
    setState(next) { this.state = next; },
    toast(x) { this.toasts.push(x); },
    ...extra,
  };
  return app;
};
const old = () => ({ ...defaultState(), milestones: ['firstWords'], kenMedal: { ts: new Date(2026, 10, 3, 12).getTime() } });
const screen = (app) => { const root = document.createElement('div'); renderBadges(app, {}, root); return root; };

test('the card says "2 of 26" for one milestone plus the Ken medal, and opens the screen', () => {
  const app = mkApp(old());
  const card = badgesCard(app);
  assert.match(card.textContent, /2 of 26/);
  assert.match(card.textContent, /Badges/);
  assert.equal(card.querySelectorAll('.badges-mini').length, 2);
  card.click();
  assert.deepEqual(app.went, ['badges']);
});

test('the card shows the last three earned, newest first, undated milestones last', () => {
  const s = { ...old(), badges: { earlyWolf: 1.8e12, nightHowl: 1.9e12, packRunner: 1.85e12 } };
  const minis = [...badgesCard(mkApp(s)).querySelectorAll('.badges-mini')];
  assert.deepEqual(minis.map((m) => m.getAttribute('data-id')), ['nightHowl', 'packRunner', 'earlyWolf']);
  assert.equal(badgesCard(mkApp(defaultState())).querySelectorAll('.badges-mini').length, 0);
});

test('the card is on the course Progress view as well as the speaking one', () => {
  const speak = document.createElement('div');
  renderProgress(mkApp(old(), { subject: 'speak' }), {}, speak);
  assert.equal(speak.querySelectorAll('.badges-card').length, 1);
  const eng = document.createElement('div');
  renderProgress(mkApp(old(), { subject: 'eng' }), {}, eng);
  assert.equal(eng.querySelectorAll('.badges-card').length, 1);
});

test('the screen renders 26 badge buttons with names; a locked secret one is "Secret badge"', () => {
  const root = screen(mkApp(old()));
  const btns = [...root.querySelectorAll('.badge-btn')];
  assert.equal(btns.length, BADGES.length);
  assert.equal(btns.length, 26);
  const label = (id) => btns.find((b) => b.getAttribute('data-id') === id).getAttribute('aria-label');
  assert.equal(label('curious'), 'Secret badge');
  assert.equal(label('bilingual'), 'Secret badge');
  assert.equal(label('earlyWolf'), 'Early wolf');
  assert.equal(label('firstWords'), 'First words');
  assert.equal(label('ken'), 'Ken');
  assert.equal(btns.find((b) => b.getAttribute('data-id') === 'curious').querySelector('.badge-name').textContent, '');
});

test('earned badges carry the earned class and a painting only where one exists', () => {
  const s = { ...old(), badges: { earlyWolf: 5000, firstWords: 6000 } };
  const btns = [...screen(mkApp(s)).querySelectorAll('.badge-btn')];
  const of = (id) => btns.find((b) => b.getAttribute('data-id') === id);
  assert.ok(of('earlyWolf').classList.contains('earned'));
  assert.equal(of('earlyWolf').querySelectorAll('img').length, 1);
  assert.match(of('earlyWolf').querySelector('img').getAttribute('src'), /^brand\/badges\/earlyWolf\.webp$/);
  assert.ok(PAINTED.includes('earlyWolf') && !PAINTED.includes('firstWords'));
  assert.equal(of('firstWords').querySelectorAll('img').length, 0);
  assert.equal(of('firstWords').querySelector('.badge-seal').textContent, 'F');
  assert.equal(of('nightHowl').querySelectorAll('img').length, 0, 'a locked painted badge is an outline on the shelf');
  assert.ok(!of('summit').classList.contains('earned'));
  assert.equal(of('summit').querySelectorAll('img').length, 0);
});

test('the sheet of a locked secret badge shows "?" and the riddle', () => {
  const sheet = badgeSheet(mkApp(old()), 'curious');
  assert.match(sheet.textContent, /The wolf likes attention/);
  assert.equal(sheet.querySelector('.badge-sheet-name').textContent, '?');
  assert.doesNotMatch(sheet.textContent, /Unlocked/);
  assert.equal(sheet.querySelectorAll('img').length, 0);
});

test('the sheet of a locked open badge shows its name and hint, no date', () => {
  const sheet = badgeSheet(mkApp(old()), 'earlyWolf');
  assert.equal(sheet.querySelector('.badge-sheet-name').textContent, 'Early wolf');
  assert.match(sheet.textContent, /Do a lesson before 7:00/);
  assert.doesNotMatch(sheet.textContent, /Unlocked/);
  assert.ok(sheet.querySelector('.badge-face').classList.contains('locked'));
});

test('the sheet of an earned badge shows the story and the date; an undated milestone has no date', () => {
  const s = { ...old(), badges: { earlyWolf: new Date(2026, 11, 3, 6, 30).getTime() } };
  const wolf = badgeSheet(mkApp(s), 'earlyWolf');
  assert.match(wolf.textContent, /The pack hunts at dawn/);
  assert.match(wolf.textContent, /Unlocked .*2026/);
  const ms = badgeSheet(mkApp(s), 'firstWords');
  assert.match(ms.textContent, /The first round is always the hardest to start/);
  assert.doesNotMatch(ms.textContent, /Unlocked/);
});

test('the sheet for ken carries the kenMedal line, earned or not', () => {
  assert.match(badgeSheet(mkApp(old()), 'ken').textContent, /Ken is an old word for the range/);
  const sheet = badgeSheet(mkApp(defaultState()), 'ken');
  assert.match(sheet.textContent, /Ken is an old word for the range/);
  assert.match(sheet.textContent, /Pass your first level test/);
});

test('the sheet closes with its button and with Escape, and focus goes back to the badge', () => {
  const root = screen(mkApp(old()));
  const btn = [...root.querySelectorAll('.badge-btn')].find((b) => b.getAttribute('data-id') === 'earlyWolf');
  let focused = 0;
  btn.focus = () => { focused += 1; };
  btn.click();
  assert.equal(root.querySelectorAll('.badge-sheet').length, 1);
  root.querySelector('.badge-sheet-close').click();
  assert.equal(root.querySelectorAll('.badge-sheet').length, 0);
  assert.equal(focused, 1);
  btn.click();
  root.querySelector('.badge-sheet-overlay').dispatch('keydown', { key: 'Escape' });
  assert.equal(root.querySelectorAll('.badge-sheet').length, 0);
  assert.equal(focused, 2);
  btn.click();
  root.querySelector('.badge-sheet-overlay').dispatch('keydown', { key: 'a' });
  assert.equal(root.querySelectorAll('.badge-sheet').length, 1);
});

test('with the guide off the screen still has a tappable Ken (Curious stays reachable)', () => {
  const s = { ...defaultState(), settings: { ...defaultState().settings, guide: false } };
  const root = screen(mkApp(s));
  const ken = root.querySelector('.badges-ken');
  assert.ok(ken);
  assert.equal(ken.tagName, 'BUTTON');
  assert.equal(ken.getAttribute('aria-label'), 'Ken');
  assert.match(ken.querySelector('img').getAttribute('src'), /brand\/ken\/sit\.webp/);
  const withGuide = screen(mkApp(defaultState())).querySelector('.badges-ken');
  assert.match(withGuide.querySelector('img').getAttribute('src'), /brand\/ken\//);
});

test('five quick taps on Ken unlock Curious, with a toast, and the grid updates', () => {
  const app = mkApp(defaultState());
  const root = screen(app);
  const ken = root.querySelector('.badges-ken');
  const realNow = Date.now;
  let clock = 1_000_000;
  Date.now = () => clock;
  try {
    for (let i = 0; i < 4; i += 1) { clock += 300; ken.click(); }
    assert.equal(app.toasts.length, 0);
    clock += 300; ken.click();
  } finally { Date.now = realNow; }
  assert.deepEqual(app.toasts, ['Badge unlocked: Curious']);
  assert.ok(app.state.badges.curious > 0);
  const cur = [...root.querySelectorAll('.badge-btn')].find((b) => b.getAttribute('data-id') === 'curious');
  assert.ok(cur.classList.contains('earned'));
  assert.equal(cur.getAttribute('aria-label'), 'Curious');
});

test('the screen has a close button back to Progress and the count', () => {
  const app = mkApp(old());
  const root = screen(app);
  assert.match(root.textContent, /2 of 26/);
  root.querySelector('.icon-btn').click();
  assert.deepEqual(app.went, ['progress']);
});

test('no raw colours in the markup', () => {
  const html = screen(mkApp(old())).innerHTML + badgeSheet(mkApp(old()), 'ken').innerHTML;
  assert.doesNotMatch(html, /#[0-9a-f]{3,6}\b/i);
});
