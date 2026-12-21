// v17 Task 7: the map on the subject home. Pure parts only: the order of the
// blocks, the map registry and the fields that have a film.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { homeOrder, zoneGroups } from '../src/ui/coursehome.js';
import { mapFor } from '../src/content/courses/maps/index.js';
import engMap from '../src/content/courses/maps/eng.js';
import pmMap from '../src/content/courses/maps/pm.js';
import { FIELDS, MODULES } from '../src/content/courses/index.js';
import { STRINGS } from '../src/i18n.js';

test('homeOrder: "Your next step" is the first block, directly below the Andon, with or without a map (12 Dec)', () => {
  assert.deepEqual(homeOrder('pm', true), ['next', 'map', 'quick', 'due', 'tracks']);
  assert.deepEqual(homeOrder('eng', false), ['next', 'quick', 'due', 'tracks']);
});
test('homeOrder: no second list of fields below the due card; the field cards (tracks) are the only list', () => {
  for (const hasMap of [true, false]) {
    const order = homeOrder('eng', hasMap);
    assert.ok(!order.includes('fields'));
    assert.equal(order.filter((k) => k === 'tracks').length, 1);
  }
});

test('mapFor: Projects and Engineering have their maps', () => {
  assert.equal(mapFor('pm'), pmMap);
  assert.equal(mapFor('eng'), engMap);
  assert.equal(mapFor('nope'), null);
});

test('every field with a film names it by its own id, so the module screen can offer it', () => {
  const withFilm = FIELDS.filter((f) => f.film);
  assert.ok(withFilm.some((f) => f.subject === 'pm') && withFilm.some((f) => f.subject === 'eng'));
  for (const f of withFilm) assert.equal(f.film, f.id);
});

test('the map heading exists in both languages', () => {
  for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang].mapHeading, lang);
});

// Review (14 Nov): the marked next place kept its accent ring when focused, so a
// keyboard user could not see focus land on it. Both rules have the same
// specificity, so the focus rule has to come after the next-place rule.
test('a focused place shows the focus ring, the marked next place too', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const focus = css.indexOf('.subject-map .map-place:focus-visible .map-hit');
  const next = css.indexOf('.subject-map .map-place.is-next .map-hit');
  assert.ok(focus > 0 && next > 0, 'both rules exist');
  assert.ok(focus > next, 'the focus rule comes after the next-place rule');
});

// 15 Nov (Merijn): under a map the list shows the map's zones, not the old track groups.
test('zoneGroups: the zones of the map, same names and order, with their modules', () => {
  for (const [subject, map] of [['eng', engMap], ['pm', pmMap]]) {
    const groups = zoneGroups(subject, map);
    assert.deepEqual(groups.map((g) => g.field.id), map.zones.map((z) => z.field), `${subject} order`);
    assert.deepEqual(groups.map((g) => g.label), map.zones.map((z) => z.label), `${subject} names`);
    for (const g of groups) assert.deepEqual(g.modules.map((m) => m.id), FIELDS.find((f) => f.id === g.field.id).modules);
    assert.deepEqual(groups.flatMap((g) => g.modules.map((m) => m.id)).sort(), MODULES.filter((m) => m.subject === subject).map((m) => m.id).sort());
  }
  assert.equal(zoneGroups('eng', engMap).find((g) => g.field.id === 'eng.field.run').modules.length, 4);
  assert.deepEqual(zoneGroups('eng', null), null, 'no map, no zones: the tracks stay');
});

// Look Task 6: the home shows one standing panel above one Continue card with exactly one bubble.
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
installFakeDom();
const { courseHome, continueLine } = await import('../src/ui/coursehome.js');
const fakeApp = (state) => ({
  t: translator('en'), lang: 'en', state, today: () => '2026-12-14', go() {}, setState() {}, openModule: () => new Promise(() => {}),
});
test('course home: one .standing panel above the start card, which holds exactly one .bubble', () => {
  const el = courseHome(fakeApp(defaultState()), 'eng');
  assert.equal(el.querySelectorAll('.standing').length, 1);
  const kids = [...el.children];
  const iStand = kids.findIndex((k) => k.classList.contains('standing'));
  const iCard = kids.findIndex((k) => k.classList.contains('course-today'));
  assert.ok(iStand >= 0 && iCard > iStand, 'panel above the card');
  assert.equal(el.querySelectorAll('.course-today .bubble').length, 1);
  assert.equal(el.querySelectorAll('.bubble').length, 1, 'one Ken bubble on the screen');
  assert.equal(el.querySelectorAll('.course-today .today-go').length, 1);
});
test('course home with the guide off: no wolf, no bubble, the same sentence as text, the panel stays', () => {
  const s = { ...defaultState(), settings: { ...defaultState().settings, guide: false } };
  const el = courseHome(fakeApp(s), 'eng');
  assert.equal(el.querySelectorAll('.bubble').length, 0);
  assert.equal(el.querySelectorAll('img.guide').length, 0);
  assert.equal(el.querySelectorAll('.standing').length, 1);
  assert.ok(el.querySelector('.course-today .today-why').textContent.length > 3);
});
test('continueLine: reviews due say the status; a split lesson says what is left', () => {
  const t = translator('en');
  assert.match(continueLine(t, 'en', { reason: 'lesson' }, null, 3), /3 questions are waiting/);
  assert.match(continueLine(t, 'en', { reason: 'lesson', part: { index: 1, total: 4 } }, null, 0), /3 micro lessons are left/);
  assert.match(continueLine(t, 'en', { reason: 'lesson', part: { index: 3, total: 4 } }, null, 0), /One micro lesson is left/);
});
// Integration: the old due card counts only what the shelf does not show.
test('course home: the due card count excludes the questions on the shelf', () => {
  const rv = (lesson) => ({ box: 1, due: '2026-12-13', lesson, subject: 'eng', lastSure: true });
  const s = { ...defaultState(), courseReviews: {
    'en|eng.gridbasics.basics#b1': rv('eng.gridbasics.basics'), 'en|eng.gridbasics.basics#b2': rv('eng.gridbasics.basics'),
    'en|eng.flow.takt#a1': rv('eng.flow.takt'), 'en|eng.flow.takt#a2': rv('eng.flow.takt'), 'en|eng.flow.takt#a3': rv('eng.flow.takt'),
  } };
  const el = courseHome(fakeApp(s), 'eng');
  assert.equal(el.querySelectorAll('.shelf-stack').length, 1);
  const card = el.querySelector('.due-card');
  assert.ok(card, 'the old card shows for the other module');
  assert.match(card.textContent, /3 questions/);
  assert.doesNotMatch(card.textContent, /5 questions/);
});
