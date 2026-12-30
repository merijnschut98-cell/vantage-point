// The cheat sheet's core (design 2026-12-24, section 3): what stands on each card, and what is open. A topic opens when
// its Basis and Werkkennis are finished (passed, or marked known); the question to ask is always there.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topicOpen, sheetCards } from '../src/core/sheet.js';
import { loadSheet, metaOf } from '../src/content/courses/index.js';
import { defaultState } from '../src/core/storage.js';

const sheet = await loadSheet('eng.flow');
const meta = metaOf('eng.flow');
const [takt, neck] = meta.topics;
const withLessons = (lessons) => { const s = defaultState(); return { ...s, courses: { ...s.courses, eng: { ...s.courses.eng, lessons } } }; };
const passed = (ids) => Object.fromEntries(ids.map((id) => [id, { passed: 5 }]));

test('nothing done: titles and the question only, and the next lesson', () => {
  const cards = sheetCards(sheet, meta, defaultState(), 'nl');
  assert.equal(cards.length, 5);
  assert.equal(cards[0].kind, 'core');
  assert.deepEqual(cards[0].lines.map((l) => [l.topicId, l.open, l.text]), meta.topics.map((t) => [t.id, false, null]));
  assert.equal(cards[0].lines[0].title, takt.title.nl);
  const c = cards[1];
  assert.deepEqual([c.kind, c.topicId, c.title, c.open], ['topic', 'takt', takt.title.nl, false]);
  assert.equal(c.ask, sheet.topics[0].ask.t.nl);
  assert.deepEqual([c.core, c.num, c.warn, c.terms], [null, null, null, null]);
  assert.equal(c.nextLesson, 'eng.flow.takt');
});

test('one level is not enough; the next lesson is Werkkennis', () => {
  const s = withLessons(passed([takt.levels[0]]));
  assert.equal(topicOpen(s, meta, takt), false);
  assert.equal(sheetCards(sheet, meta, s, 'nl')[1].nextLesson, takt.levels[1]);
});

test('one topic done: that topic opens, the others stay shut; Gevorderd is not needed', () => {
  const s = withLessons(passed(takt.levels.slice(0, 2)));
  assert.ok(topicOpen(s, meta, takt));
  assert.ok(!topicOpen(s, meta, neck));
  const cards = sheetCards(sheet, meta, s, 'nl');
  assert.equal(cards[0].lines[0].text, sheet.topics[0].core.t.nl);
  assert.equal(cards[0].lines[1].text, null);
  const c = cards[1];
  assert.equal(c.core, sheet.topics[0].core.t.nl);
  assert.equal(c.num, sheet.topics[0].num.t.nl);
  assert.equal(c.warn, sheet.topics[0].warn.t.nl);
  assert.equal(c.nextLesson, null);
  assert.deepEqual(c.terms[0], { term: 'Takttijd', en: 'Takt time', def: sheet.topics[0].terms[0].d.nl });
});

test('a lesson marked known counts as done; an undone mark does not', () => {
  const known = withLessons({ [takt.levels[0]]: { passed: 3 }, [takt.levels[1]]: { known: 7 } });
  assert.ok(topicOpen(known, meta, takt));
  const undone = withLessons({ [takt.levels[0]]: { passed: 3 }, [takt.levels[1]]: { known: 7, unknown: 9 } });
  assert.ok(!topicOpen(undone, meta, takt));
});

test('English: no second name beside a word; Dutch: none when the words are the same', () => {
  const s = withLessons(passed(meta.topics.flatMap((t) => t.levels.slice(0, 2))));
  const en = sheetCards(sheet, meta, s, 'en');
  assert.ok(en.slice(1).every((c) => c.open && c.terms.every((x) => x.en === null)));
  assert.equal(en[1].title, takt.title.en);
  const nl = sheetCards(sheet, meta, s, 'nl');
  assert.equal(nl[2].terms[0].en, null, 'Bottleneck is the same word in both');
  assert.ok(nl[0].lines.every((l) => l.open && l.text));
});

test('a topic without a number', () => {
  const bare = { ...sheet, topics: sheet.topics.map((t) => ({ ...t, num: undefined })) };
  const s = withLessons(passed(takt.levels.slice(0, 2)));
  assert.equal(sheetCards(bare, meta, s, 'nl')[1].num, null);
});

test('an unknown module or no sheet: no cards', () => {
  assert.deepEqual(sheetCards(sheet, undefined, defaultState(), 'nl'), []);
  assert.deepEqual(sheetCards(null, meta, defaultState(), 'nl'), []);
  assert.deepEqual(sheetCards(sheet, { id: 'x', subject: 'eng' }, defaultState(), 'nl'), []);
});

test('stored data of the wrong type never opens a topic or breaks', () => {
  for (const state of [null, 7, 'x', {}, { courses: 5 }, { courses: { eng: null } }, { courses: { eng: { lessons: 'no' } } }, withLessons({ [takt.levels[0]]: 'yes', [takt.levels[1]]: [1] }), withLessons({ [takt.levels[0]]: { known: '9' }, [takt.levels[1]]: { known: -1 } })]) {
    assert.equal(topicOpen(state, meta, takt), false, JSON.stringify(state)?.slice(0, 60));
    assert.equal(sheetCards(sheet, meta, state, 'nl').length, 5);
  }
});

test('the model card is named only when the topic is open, and only where the sheet has one', () => {
  assert.equal(sheetCards(sheet, meta, defaultState(), 'nl')[1].model, null);
  const open = sheetCards(sheet, meta, withLessons(passed([...takt.levels.slice(0, 2), ...neck.levels.slice(0, 2)])), 'nl');
  assert.equal(open[1].model, 'eng.flow.takt.lead');
  assert.equal(open[2].model, null, 'bottleneck has no Basis or Werkkennis model');
});
