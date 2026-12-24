// The roomy card (CARD_ROOM in src/core/reel.js): what stood around the text goes into the header and one row of folds.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson, whyBlock } = await import('../src/ui/lesson.js');
const { roomClass, CARD_ROOM } = await import('../src/core/reel.js');
const { panelScroll, roomHeader } = await import('../src/ui/reelpager.js');
const { h } = await import('../src/ui/dom.js');
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

const stops = [];
afterEach(() => { while (stops.length) stops.pop()(); });
const mod = normaliseModule(sampleModule('nl', (l) => { l.parts[0].why = l.parts[0].teach.map(() => 'Omdat het zo is.'); return l; }));
async function open() {
  const app = {
    t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-24', go() {}, setSubject() {},
    setState(s) { this.state = s; }, openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod), startSayIt() {},
  };
  const root = document.createElement('div');
  stops.push(renderLesson(app, { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: LESSON_ID }, root));
  await new Promise((r) => setTimeout(r, 0));
  root.querySelector('.trail-go').click();
  return root;
}

test('one constant picks the look', () => {
  assert.ok(['now', 'A', 'B'].includes(CARD_ROOM));
  assert.equal(roomClass('now'), '');
  assert.equal(roomClass('A'), 'room');
  assert.equal(roomClass('B'), 'room room-b');
});

test('an opened panel comes into view above the bottom row, its top first when it is taller than the card', () => {
  const view = { top: 100, bottom: 600 };
  assert.equal(panelScroll({ top: 300, bottom: 500 }, view), 0, 'already in view');
  assert.equal(panelScroll({ top: 560, bottom: 700 }, view), 100, 'just far enough');
  assert.equal(panelScroll({ top: 560, bottom: 1300 }, view), 460, 'a tall panel starts at the top');
  assert.equal(panelScroll({ top: 90, bottom: 700 }, view), 0, 'never back up');
});

test('the header takes the place and the progress, and gives the title back', () => {
  const title = h('div', { class: 'round-title' }, 'Titel');
  const header = h('header', { class: 'top round-top' }, h('button', {}), title, h('div', {}));
  const place = h('p', {}, 'Basis');
  const bar = h('div', { class: 'part-bar-wrap' });
  let folds = 0;
  const back = roomHeader(header, title, [place, bar], () => { folds += 1; });
  assert.ok(header.classList.contains('room-top'));
  assert.equal(header.querySelector('.round-head').textContent, 'TitelBasis');
  const tap = (target) => header.querySelector('.round-head').dispatch('click', { target });
  tap(title);
  assert.ok(header.querySelector('.round-head').classList.contains('open'), 'a tap shows a cut title in full');
  assert.equal(folds, 1, 'the card is measured again');
  tap(place);
  assert.ok(!header.querySelector('.round-head').classList.contains('open'), 'another tap folds it');
  tap(bar);
  assert.equal(folds, 2, 'the progress line is its own control');
  back();
  assert.ok(!header.classList.contains('room-top'));
  assert.equal(header.querySelector('.round-head'), null);
  assert.equal(header.children[1], title);
});

test('the lesson: title, place, count and bar in the header; the cross brings the plain header back', { skip: !roomClass() }, async () => {
  const root = await open();
  const head = root.querySelector('.round-head');
  assert.ok(head.querySelector('.round-title').textContent.length > 0, 'the title stays, also for a screen reader');
  assert.match(head.querySelector('.reel-place').textContent, /0 van 4$/);
  assert.ok(head.querySelector('.part-bar'));
  assert.equal(root.querySelector('main').querySelectorAll('.part-bar').length, 0);
  root.querySelector('.icon-btn').click();
  assert.equal(root.querySelector('.round-head'), null);
  assert.equal(root.querySelector('main').className, 'screen lesson');
});

test('a tap on the title or the place never jumps: the tap area of the progress line starts at the line', () => {
  assert.match(css, /\.round-head \.part-jump::before \{ inset: 0 0 -\d+px; \}/);
});

test("'now' keeps the plain why button; the folds of the roomy card have a label that says what they do", () => {
  const part = { id: 'p', why: ['Omdat.'] };
  for (const lang of ['nl', 'en']) {
    const t = translator(lang);
    const btn = whyBlock(t, part, 0).querySelector('.why-btn');
    assert.equal(btn.textContent, `${t('whyLabel')} `);
    assert.equal(btn.querySelector('span'), null);
    assert.match(t('whyDeck'), /\?$/);
    assert.match(t('whyShort'), /\?$/);
  }
});

test('the roomy header and card stay clear of the status bar, a camera hole and the gesture bar', () => {
  const room = css.slice(css.indexOf('/* The roomy card'), css.indexOf('/* ---- "Wereld nu"'));
  for (const side of ['top', 'right', 'left']) assert.match(room.match(/\.top\.room-top \{([^}]*)\}/)[1], new RegExp(`safe-area-inset-${side}`));
  assert.match(room.match(/\.room \.reel \{([^}]*)\}/)[1], /safe-area-inset-bottom/);
});

test('body text keeps its size and a line height of at least 1.45', () => {
  const room = css.slice(css.indexOf('/* The roomy card'), css.indexOf('/* ---- "Wereld nu"'));
  const rule = room.match(/\.room \.teach-text \{([^}]*)\}/)[1];
  assert.doesNotMatch(rule, /font-size/);
  assert.ok(Number(rule.match(/line-height: ([\d.]+)/)[1]) >= 1.45);
});
