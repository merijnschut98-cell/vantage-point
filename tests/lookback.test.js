// Look Task 8: the look back at a level test, and Ken's medal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { meta } from './fixtures/bank/tiny.js';
import { defaultState } from '../src/core/storage.js';
import { BANKS } from '../src/content/courses/index.js';
import { newLookBacks, markLookBack, kenMedalEarned } from '../src/core/lookback.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { lookBackSheet } = await import('../src/ui/lookback.js');

BANKS.push('tiny.mod');
const M = { ...meta, questions: Object.fromEntries(meta.lessons.map((id) => [id, 4])), title: { nl: 'Tiny', en: 'Tiny' }, blurb: { nl: '', en: '' } };
const MODS = [M];
const withLessons = (ids, extra = {}) => ({ ...defaultState(), courses: { ...defaultState().courses, tiny: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: 1 }])), sessions: [], ...extra } } });
const basis = meta.topics.map((t) => t.levels[0]);

test('an empty state has no look backs and no medal', () => {
  assert.deepEqual(newLookBacks(defaultState(), MODS), []);
  assert.equal(kenMedalEarned(defaultState(), MODS), false);
});

test('every Basis lesson passed gives that module at level 1, once', () => {
  const s = withLessons(basis);
  assert.deepEqual(newLookBacks(s, MODS), [{ moduleId: 'tiny.mod', level: 1 }]);
  const after = markLookBack(s, 'tiny.mod', 1);
  assert.deepEqual(newLookBacks(after, MODS), []);
  assert.equal(markLookBack(after, 'tiny.mod', 1), after, 'marking twice changes nothing');
  assert.deepEqual(s.ui, {}, 'the old state is not changed');
});

test('a Basis lesson missing in one topic gives no look back', () => {
  assert.deepEqual(newLookBacks(withLessons([basis[0]]), MODS), []);
});

test('an old saved state without ui.lookBack works', () => {
  const s = withLessons(basis);
  delete s.ui;
  assert.equal(newLookBacks(s, MODS).length, 1);
  assert.deepEqual(markLookBack(s, 'tiny.mod', 1).ui.lookBack, ['tiny.mod:1']);
  const bad = { ...s, ui: { lookBack: 'x' } };
  assert.equal(newLookBacks(bad, MODS).length, 1);
});

test('a level test already tried needs no sheet', () => {
  const tests = { 'tiny.mod/level/1': { best: 50, last: 50, attempts: 1, lastDay: '2026-12-01', byTopic: {}, items: [] } };
  assert.deepEqual(newLookBacks(withLessons(basis, { tests }), MODS), []);
});

test('a module without a bank has no look back', () => {
  const m = { ...M, id: 'tiny.nobank' };
  assert.deepEqual(newLookBacks(withLessons(basis), [m]), []);
});

test('Ken\'s medal needs a passed level test', () => {
  const tests = (best) => ({ 'tiny.mod/level/1': { best, last: best, attempts: 1, lastDay: '2026-12-01', byTopic: {}, items: [] } });
  assert.equal(kenMedalEarned(withLessons(basis, { tests: tests(70) }), MODS), false);
  assert.equal(kenMedalEarned(withLessons(basis, { tests: tests(80) }), MODS), true);
});

test('the sheet: the line, the level, two buttons; with the guide off no picture', () => {
  const t = translator('en');
  const app = { t, lang: 'en', state: { settings: { guide: true } } };
  let opened = 0; let later = 0;
  const sheet = lookBackSheet(app, { moduleId: 'tiny.mod', level: 1, onOpen: () => { opened += 1; }, onLater: () => { later += 1; } });
  assert.ok(sheet.querySelector('img.guide'));
  assert.equal(sheet.querySelector('img.guide').getAttribute('src'), 'brand/ken/back.webp');
  assert.ok(sheet.textContent.includes(t('lookBackLine')));
  assert.ok(sheet.textContent.includes(t('level_1')));
  assert.equal(sheet.querySelectorAll('button').length, 2);
  const off = lookBackSheet({ ...app, state: { settings: { guide: false } } }, { moduleId: 'tiny.mod', level: 1, onOpen() {}, onLater() {} });
  assert.equal(off.querySelector('img.guide'), null);
  assert.ok(off.textContent.includes(t('lookBackLine')));
  assert.equal(off.querySelectorAll('button').length, 2);
  assert.equal(off.textContent.includes('!'), false);
});

test('nl and en carry the same new keys, calm and without exclamation marks', () => {
  for (const lang of ['nl', 'en']) {
    const t = translator(lang);
    for (const k of ['lookBackLine', 'lookBackOpen', 'kenMedal', 'kenMedalName']) assert.ok(String(t(k)).length >= 3 && !String(t(k)).includes('!'), `${lang} ${k}`);
    assert.ok(String(t('lookBackIntro', 'X')).includes('X'));
  }
});

test('the sheet keeps the room of its picture before that has loaded: the shape in the stylesheet is the shape of the file', async () => {
  const { readFileSync } = await import('node:fs');
  const [, w, h] = /\.look-back-wolf \.guide \{ aspect-ratio: (\d+) \/ (\d+); \}/.exec(readFileSync(new URL('../styles.css', import.meta.url), 'utf8'));
  const src = lookBackSheet({ t: translator('nl'), state: defaultState() }, { moduleId: 'x', level: 1 }).querySelector('.guide').getAttribute('src');
  const f = readFileSync(new URL(`../${src}`, import.meta.url));
  const at = f.indexOf('VP8');
  const kind = f.toString('latin1', at, at + 4);
  const size = kind === 'VP8X' ? [f.readUIntLE(at + 12, 3) + 1, f.readUIntLE(at + 15, 3) + 1]
    : kind === 'VP8L' ? [(f.readUInt32LE(at + 9) & 0x3fff) + 1, ((f.readUInt32LE(at + 9) >> 14) & 0x3fff) + 1]
      : [f.readUInt16LE(at + 14) & 0x3fff, f.readUInt16LE(at + 16) & 0x3fff];
  assert.deepEqual([Number(w), Number(h)], size);
});
