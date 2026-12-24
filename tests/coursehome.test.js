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
  assert.deepEqual(homeOrder('pm', true), ['next', 'map', 'quick', 'due', 'tracks', 'cases']);
  assert.deepEqual(homeOrder('eng', false), ['next', 'quick', 'due', 'tracks', 'cases']);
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
const { DECK_OFF } = await import('../src/core/reel.js');
// The old next-step card and due card still serve whatever has no deck: these switch modules off to see them.
const withoutDeck = (ids, fn) => () => { DECK_OFF.push(...ids); try { fn(); } finally { DECK_OFF.length = 0; } };
const ENG = MODULES.filter((m) => m.subject === 'eng').map((m) => m.id);
const fakeApp = (state) => ({
  t: translator('en'), lang: 'en', state, today: () => '2026-12-14', go() {}, setState() {}, openModule: () => new Promise(() => {}),
});
test('course home: one .standing panel above the start card, which holds exactly one .bubble', withoutDeck(ENG, () => {
  const el = courseHome(fakeApp(defaultState()), 'eng');
  assert.equal(el.querySelectorAll('.standing').length, 1);
  const kids = [...el.children];
  const iStand = kids.findIndex((k) => k.classList.contains('standing'));
  const iCard = kids.findIndex((k) => k.classList.contains('course-today'));
  assert.ok(iStand >= 0 && iCard > iStand, 'panel above the card');
  assert.equal(el.querySelectorAll('.course-today .bubble').length, 1);
  assert.equal(el.querySelectorAll('.bubble').length, 1, 'one Ken bubble on the screen');
  assert.equal(el.querySelectorAll('.course-today .today-go').length, 1);
}));
test('course home with the guide off: no wolf, no bubble, the same sentence as text, the panel stays', withoutDeck(ENG, () => {
  const s = { ...defaultState(), settings: { ...defaultState().settings, guide: false } };
  const el = courseHome(fakeApp(s), 'eng');
  assert.equal(el.querySelectorAll('.bubble').length, 0);
  assert.equal(el.querySelectorAll('img.guide').length, 0);
  assert.equal(el.querySelectorAll('.standing').length, 1);
  assert.ok(el.querySelector('.course-today .today-why').textContent.length > 3);
}));
test('continueLine: reviews due say the status; a split lesson says what is left', () => {
  const t = translator('en');
  assert.match(continueLine(t, 'en', { reason: 'lesson' }, null, 3), /3 questions are waiting/);
  assert.match(continueLine(t, 'en', { reason: 'lesson', part: { index: 1, total: 4 } }, null, 0), /3 micro lessons are left/);
  assert.match(continueLine(t, 'en', { reason: 'lesson', part: { index: 3, total: 4 } }, null, 0), /One micro lesson is left/);
});
// Integration: the old due card counts only what the shelf does not, and says nothing made of shelf questions.
const rv = (lesson, due = '2026-12-13') => ({ box: 1, due, lesson, subject: 'eng', lastSure: true });
// Real slots of real lessons (readers hide a question that is no slot of a lesson): one box per grid lesson.
const GRID = MODULES.find((m) => m.id === 'eng.gridbasics').lessons;
const shelfRv = (n, due) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`en|${GRID[i]}#r0`, rv(GRID[i], due)]));
const otherRv = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`en|eng.flow.takt#r${i}`, rv('eng.flow.takt')]));
test('course home: the due card count and its waiting line leave out the questions on the shelf', withoutDeck(['eng.flow'], () => {
  const s = { ...defaultState(), courseReviews: { ...shelfRv(2), ...otherRv(3) } };
  const el = courseHome(fakeApp(s), 'eng');
  assert.equal(el.querySelectorAll('.shelf-stack').length, 1);
  const wrap = el.querySelector('.due-wrap');
  assert.ok(wrap, 'the old card shows for the other module');
  assert.match(wrap.textContent, /3 questions/);
  assert.doesNotMatch(wrap.textContent, /5 questions/);
  assert.equal(el.querySelectorAll('.due-more').length, 0, 'no "wait for tomorrow" line made of shelf questions');
  assert.doesNotMatch(wrap.textContent, /wait for tomorrow/);
}));
test('course home: only shelf questions due means no old card and no "enough for today" note', () => {
  const el = courseHome(fakeApp({ ...defaultState(), courseReviews: shelfRv(2) }), 'eng');
  assert.equal(el.querySelectorAll('.shelf-stack').length, 1);
  assert.equal(el.querySelectorAll('.due-wrap, .due-quiet, .due-card').length, 0);
});
test('course home: lapsed and over-the-limit shelf questions do not leak into the old card', withoutDeck(['eng.flow'], () => {
  const lapsed = shelfRv(6, '2026-09-01');
  const el = courseHome(fakeApp({ ...defaultState(), courseReviews: { ...lapsed, ...otherRv(2) } }), 'eng');
  const wrap = el.querySelector('.due-wrap');
  assert.match(wrap.textContent, /2 questions/);
  assert.equal(el.querySelectorAll('.due-more').length, 0);
  const capped = { ...defaultState(), settings: { ...defaultState().settings, reviewCap: 10 }, courseReviews: { ...shelfRv(12), ...otherRv(3) } };
  const el2 = courseHome(fakeApp(capped), 'eng');
  assert.match(el2.querySelector('.due-wrap').textContent, /3 questions/);
  assert.equal(el2.querySelectorAll('.due-more').length, 0);
}));

// Deck everywhere: the shelf stands in for the due card, so the daily limit and "skip today" stay on the home.
const used = (s, n) => ({ ...s, courses: { ...s.courses, eng: { ...s.courses.eng, sessions: [{ kind: 'due', day: '2026-12-14', total: n }] } } });
test('course home: at the daily limit no stacks are offered, only the quiet "waiting" line', () => {
  const s = used({ ...defaultState(), settings: { ...defaultState().settings, reviewCap: 10 }, courseReviews: shelfRv(3) }, 10);
  const el = courseHome(fakeApp(s), 'eng');
  assert.equal(el.querySelectorAll('.shelf-stack').length, 0, 'a stack would open an empty session');
  assert.ok(el.querySelector('.due-quiet'));
});
test('course home: under the shelf "skip today" stays, once', () => {
  for (const reviews of [shelfRv(2), { ...shelfRv(2), ...otherRv(2) }]) {
    const el = courseHome(fakeApp({ ...defaultState(), courseReviews: reviews }), 'eng');
    assert.equal(el.querySelectorAll('.due-skip').length + el.querySelectorAll('.today-skip').length, 1);
  }
});
test('course home with the deck: the next lesson is a stack without a Ken bubble, under the standing panel', () => {
  const el = courseHome(fakeApp(defaultState()), 'eng');
  const kids = [...el.children];
  const iStack = kids.findIndex((k) => k.classList.contains('deck-stack'));
  assert.ok(iStack > kids.findIndex((k) => k.classList.contains('standing')));
  assert.equal(el.querySelectorAll('.bubble').length, 0);
  assert.equal(el.querySelectorAll('.today-go').length, 1);
});
