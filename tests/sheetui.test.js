// The cheat sheet's screen (design 2026-12-24, sections 3 to 5), in the fake DOM: text stays text, a closed topic gives
// nothing away, a turn swaps the side and names its button, and the cross goes to the module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { loadSheet, loadModels, metaOf } from '../src/content/courses/index.js';
import { translator, STRINGS } from '../src/i18n.js';

installFakeDom();
const { renderSheet } = await import('../src/ui/sheet.js');
const { loadSheetScreen } = await import('../src/ui/sheetloader.js');

const real = await loadSheet('eng.flow');
const meta = metaOf('eng.flow');
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const doneState = (ids) => { const s = defaultState(); return { ...s, courses: { ...s.courses, eng: { ...s.courses.eng, lessons: Object.fromEntries(ids.map((id) => [id, { passed: 5 }])) } } }; };
const FIRST = meta.topics[0].levels.slice(0, 2);

async function open({ state = doneState(FIRST), lang = 'nl', sheet = real, params = {}, ...extra } = {}) {
  const calls = [];
  const app = {
    t: translator(lang), lang, state, navSeq: 0, loadSheet: async () => sheet, ...extra,
    go: (screen, p) => calls.push(['go', screen, p]),
    setState: () => { throw new Error('the sheet writes nothing'); },
    setSubject: (id) => calls.push(['subject', id]),
  };
  const root = document.createElement('div');
  const stop = renderSheet(app, { subject: 'eng', moduleId: 'eng.flow', ...params }, root);
  await stop.ready;
  const cards = () => [...root.querySelectorAll('.sheet-card')];
  return { app, calls, root, stop, cards };
}
const all = (node) => [node, ...[...node.children].flatMap(all)];

test('a card per topic after the core, the count beside the name, and a cross', async () => {
  const s = await open();
  assert.equal(s.cards().length, 5);
  assert.equal(s.root.querySelector('.sheet-module').textContent, meta.title.nl);
  assert.equal(s.root.querySelector('.sheet-count-see').textContent, '1 / 5');
  assert.equal(s.cards()[0].querySelector('h2').textContent, STRINGS.nl.sheetCore);
  assert.equal(s.root.querySelector('.btn-primary'), null, 'no filled button');
  s.stop();
});

test('the core card: a rule where the topic is open, "na Werkkennis" where not', async () => {
  const s = await open();
  const lines = [...s.cards()[0].querySelectorAll('.sheet-line')];
  assert.equal(lines.length, 4);
  assert.ok(lines[0].textContent.includes(real.topics[0].core.t.nl));
  assert.ok(lines[1].textContent.includes(STRINGS.nl.sheetAfter));
  assert.ok(!lines[1].textContent.includes(real.topics[1].core.t.nl));
  lines[1].click();
  assert.equal(s.root.querySelector('.sheet-count-see').textContent, '3 / 5');
  s.stop();
});

test('a closed topic has its question and a way to the lesson, no turn sign and no rule', async () => {
  const s = await open();
  const card = s.cards()[2];
  const text = card.textContent;
  assert.ok(text.includes(real.topics[1].ask.t.nl) && text.includes(STRINGS.nl.sheetLocked));
  for (const hidden of [real.topics[1].core.t.nl, real.topics[1].warn.t.nl, real.topics[1].num.t.nl]) assert.ok(!text.includes(hidden), hidden);
  assert.equal(card.querySelector('.sheet-turn'), null);
  card.dispatch('click', { target: card });
  await tick(20);
  assert.equal(card.querySelector('.sheet-back'), null);
  card.querySelector('.sheet-tolesson').click();
  assert.deepEqual(s.calls.at(-1), ['go', 'lesson', { subject: 'eng', moduleId: 'eng.flow', lessonId: meta.topics[1].levels[0], from: 'module' }]);
  s.stop();
});

test('a turn swaps the side and names the button; a tap on a button inside is not a turn', async () => {
  const s = await open({ params: { topicId: 'takt' } });
  assert.equal(s.root.querySelector('.sheet-count-see').textContent, '2 / 5');
  const card = s.cards()[1];
  const sign = () => card.querySelector('.sheet-turn');
  assert.equal(sign().getAttribute('aria-label'), STRINGS.nl.sheetTurn);
  assert.ok(card.textContent.includes(real.topics[0].ask.t.nl));
  assert.ok(!card.textContent.includes(real.topics[0].warn.t.nl), 'the side not showing is not in the page');
  card.dispatch('click', { target: card.querySelector('.reel-next') });
  await tick(20);
  assert.equal(card.querySelector('.sheet-back'), null);
  sign().click();
  await tick(800);
  assert.equal(sign().getAttribute('aria-label'), STRINGS.nl.sheetFront);
  assert.ok(card.textContent.includes(real.topics[0].warn.t.nl));
  assert.ok(card.querySelector('dl dt') && card.querySelector('dl dd'));
  assert.ok(!card.textContent.includes(real.topics[0].ask.t.nl));
  assert.equal(card.querySelector('dt .sheet-en').getAttribute('lang'), 'en');
  s.stop();
});

test('sheet text is set as text, never as HTML', async () => {
  const bad = JSON.parse(JSON.stringify(real));
  bad.topics[0].core.t.nl = '<b>vet</b> <img src=x>';
  const s = await open({ sheet: bad });
  assert.ok(s.cards()[1].textContent.includes('<b>vet</b>'));
  for (const n of all(s.root)) { if (n.tagName !== 'SVG') assert.equal(n.innerHTMLValue, '', n.tagName); // the icons are the app's own drawings
    assert.ok(!['B', 'IMG'].includes(n.tagName)); }
  assert.doesNotMatch(readFileSync(new URL('../src/ui/sheet.js', import.meta.url), 'utf8'), /innerHTML|trustedSvg|insertAdjacent/);
  s.stop();
});

test('the cross and Escape go to the module', async () => {
  const s = await open();
  const cross = s.root.querySelector('.sheet-close');
  assert.ok(cross.hasAttribute('data-back'));
  cross.click();
  assert.deepEqual(s.calls.at(-1), ['go', 'module', { subject: 'eng', moduleId: 'eng.flow' }]);
  s.calls.length = 0;
  document.dispatchEvent('keydown', { key: 'Escape' });
  assert.deepEqual(s.calls, [['go', 'module', { subject: 'eng', moduleId: 'eng.flow' }]]);
  s.stop();
  s.calls.length = 0;
  document.dispatchEvent('keydown', { key: 'Escape' });
  assert.deepEqual(s.calls, [], 'gone with the screen');
});

test('an unknown module goes home, a module without a sheet to its page, a failed load offers a retry', async () => {
  const a = await open({ params: { moduleId: 'eng.nope' } });
  assert.deepEqual(a.calls, [['go', 'home', undefined]]);
  const b = await open({ params: { moduleId: 'pm.plan' }, sheet: null });
  assert.equal(b.calls[0][1], 'module');
  const calls = [];
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 0, loadSheet: async () => { throw new Error('offline'); }, go: (...x) => calls.push(x) };
  const root = document.createElement('div');
  const stop = renderSheet(app, { subject: 'eng', moduleId: 'eng.flow' }, root);
  await stop.ready;
  assert.ok(root.textContent.includes(STRINGS.nl.loadError));
  assert.ok(root.querySelector('[data-back]'));
  stop();
});

test('the loader brings the screen on demand and its cleanup works before it has loaded', async () => {
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 0, loadSheet: async () => real, go: () => {} };
  const root = document.createElement('div');
  loadSheetScreen(app, { subject: 'eng', moduleId: 'eng.flow' }, root)();
  await tick(30);
  assert.equal(root.textContent, '');
});

test('the screen is there after the route has set the focus, so it takes the focus itself: the name first, then each card by its name', async () => {
  const proto = Object.getPrototypeOf(document.createElement('h1'));
  const was = proto.focus;
  const focused = [];
  proto.focus = function focus() { focused.push(this); };
  const s = await open().finally(() => { proto.focus = was; });
  assert.ok(focused.length === 1 && focused[0] === s.root.querySelector('h1'));
  assert.equal(s.root.querySelector('h1').getAttribute('tabindex'), '-1');
  assert.deepEqual(s.cards().map((c) => c.getAttribute('aria-label')), [STRINGS.nl.sheetCore, ...meta.topics.map((x) => x.title.nl)]);
  s.stop();
});

test('back while the screen is still loading goes to the module, not home', async () => {
  const calls = [];
  const app = { t: translator('nl'), lang: 'nl', state: defaultState(), navSeq: 0, loadSheet: async () => real, go: (...x) => calls.push(x) };
  const root = document.createElement('div');
  const stop = loadSheetScreen(app, { subject: 'eng', moduleId: 'eng.flow' }, root);
  const way = root.querySelector('[data-back]');
  assert.ok(way && way.hidden);
  way.click();
  assert.deepEqual(calls, [['module', { subject: 'eng', moduleId: 'eng.flow' }]]);
  await tick(30);
  assert.equal(root.querySelectorAll('[data-back]').length, 1, 'only the cross is left');
  assert.ok(root.querySelector('.sheet-close'));
  stop();
});

test('the words exist in both languages', () => {
  for (const lang of ['en', 'nl']) for (const k of ['sheet', 'sheetCore', 'sheetAsk', 'sheetNum', 'sheetWarn', 'sheetTerms', 'sheetTurn', 'sheetFront', 'sheetLocked', 'sheetAfter', 'sheetToLesson', 'sheetCount']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});

// The model card (step "Model: ..." of the design): a quiet line on the back, and the card itself on a sheet from below.
document.body = document.createElement('body');
const models = await loadModels('eng.flow');
const dialog = () => document.body.querySelector('[role="dialog"]');
async function turned(opts = {}) {
  const s = await open({ params: { topicId: 'takt' }, ...opts });
  const card = s.cards()[1];
  card.querySelector('.sheet-turn').click();
  await tick(800);
  return { ...s, card, line: card.querySelector('.sheet-model') };
}

test('the back names the model card; the front and a closed topic do not', async () => {
  const s = await open({ params: { topicId: 'takt' } });
  assert.equal(s.root.querySelector('.sheet-model'), null);
  s.stop();
  const b = await turned();
  assert.equal(b.line.textContent, `Model: ${models['eng.flow.takt.lead'].name.nl}`);
  assert.equal(b.line.tagName, 'BUTTON');
  assert.equal(b.cards()[2].querySelector('.sheet-model'), null);
  b.stop();
});

test('the line opens the model card as a dialog that turns; its cross returns to the same card', async () => {
  const s = await turned();
  s.line.click();
  const d = dialog();
  assert.equal(d.getAttribute('aria-modal'), 'true');
  assert.ok(d.querySelector('.mc-front .mc-svg'));
  d.querySelector('.mc-turn').click();
  await tick(800);
  assert.ok(d.querySelector('.mc-back dl'));
  s.line.click();
  assert.equal(document.body.querySelectorAll('[role="dialog"]').length, 1, 'once');
  const cross = d.querySelector('[data-back]');
  cross.click();
  assert.equal(dialog(), null);
  assert.ok(s.card.querySelector('.sheet-back'), 'still on its back');
  assert.deepEqual(s.calls, []);
  s.stop();
});

test('Escape closes the model card and not the sheet; leaving the screen takes it along', async () => {
  const s = await turned();
  s.line.click();
  document.dispatchEvent('keydown', { key: 'Escape' });
  assert.equal(dialog(), null);
  assert.deepEqual(s.calls, []);
  s.line.click();
  s.stop();
  assert.equal(dialog(), null);
});

test('without the model cards, or with an id they do not have, the sheet has no line', async () => {
  const gone = await turned({ loadModels: async () => { throw new Error('offline'); } });
  assert.ok(gone.card.querySelector('.sheet-back'));
  assert.equal(gone.line, null);
  gone.stop();
  const none = await turned({ loadModels: async () => ({}) });
  assert.equal(none.line, null);
  none.stop();
});
