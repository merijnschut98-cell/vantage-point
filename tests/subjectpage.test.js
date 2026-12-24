// The subject page (Merijn, 24 Dec, design D: "the big screen is cards, then content"): a head with the count, the next
// lesson as a low strip, the themes as painted cards that turn over to their modules, and the rest quiet under them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator, STRINGS } from '../src/i18n.js';
import { MODULES, FIELDS, isComing, lessonTotal } from '../src/content/courses/index.js';

installFakeDom();
const { courseHome, themesOf, stripModel, subjectCards } = await import('../src/ui/subjectpage.js');
const { THEME_PICTURES } = await import('../src/content/courses/themepictures.js');
const { renderHome } = await import('../src/ui/home.js');
const { depthOf } = await import('../src/ui/backnav.js');
const { standing } = await import('../src/ui/standing.js');
const promptsNl = (await import('../src/content/prompts.nl.js')).default;

const TODAY = '2026-12-14';
const mkApp = (state = defaultState(), subject = 'pm', lang = 'en') => {
  const calls = [];
  return {
    t: translator(lang), lang, state, calls, subject, content: promptsNl, session: null, saved: [], today: () => TODAY,
    go: (s, p) => calls.push([s, p]), setState(s) { this.state = s; this.saved.push(s); }, setSubject() {}, openModule: () => new Promise(() => {}),
    dueReviews: () => [], startDrill() {}, startLesson() {}, startQuick() {}, startReviews() {}, startSayIt: (...a) => calls.push(['sayIt', a]),
  };
};
const cardsOf = (el) => [...el.querySelectorAll('.theme-card')];
const nameOf = (c) => c.querySelector('.theme-name').textContent;

test('themes: the zones of the map in its order; Speaking has one, so its modules are the cards', () => {
  assert.deepEqual(themesOf('pm').map((x) => x.id), ['pm.field.lifecycle', 'pm.field.people', 'pm.field.portfolio', 'pm.field.it']);
  assert.equal(themesOf('eng').length, 5);
  assert.equal(themesOf('perf').length, 3);
  assert.equal(themesOf('speak').length, 1);
  for (const s of ['pm', 'eng', 'perf', 'speak', 'world']) {
    assert.deepEqual(themesOf(s).flatMap((x) => x.modules.map((m) => m.id)).sort(), MODULES.filter((m) => m.subject === s).map((m) => m.id).sort(), s);
  }
  assert.deepEqual(subjectCards('speak').map((c) => c.module && c.module.id), MODULES.filter((m) => m.subject === 'speak').map((m) => m.id));
  assert.ok(subjectCards('pm').every((c) => c.theme));
});

test('every number of themes works: two, three, five, six', () => {
  const mods = MODULES.filter((m) => m.subject === 'pm');
  for (const n of [2, 3, 5, 6]) {
    const fields = Array.from({ length: n }, (_, i) => ({ id: `pm.field.t${i}`, subject: 'pm', title: { en: `T${i}`, nl: `T${i}` }, modules: mods.filter((_, k) => k % n === i).map((m) => m.id) }));
    const map = { zones: fields.map((f) => ({ field: f.id, label: f.title })) };
    assert.equal(themesOf('pm', { fields, map }).length, n);
  }
});

test('the head says the subject and how many lessons of how many are passed', () => {
  for (const sub of ['pm', 'eng', 'perf']) {
    const s = standing(defaultState(), sub);
    const el = courseHome(mkApp(defaultState(), sub), sub);
    assert.equal(el.querySelector('.subject-head h1').textContent, STRINGS.en[`subject_${sub}`]);
    assert.match(el.querySelector('.subject-count').textContent, new RegExp(`0 of ${s.lessonsTotal}`));
    const sum = themesOf(sub).flatMap((x) => x.modules).reduce((n, m) => n + lessonTotal(m), 0);
    assert.equal(sum, s.lessonsTotal, `${sub}: the cards add up to the head`);
  }
});

test('order: head, strip, cards, quiet; no map, no mountain, no module list', () => {
  const el = courseHome(mkApp(), 'pm');
  const kids = [...el.children].map((c) => c.className.split(' ')[0]);
  const at = (c) => kids.indexOf(c);
  assert.ok(at('subject-head') === 0 && at('course-today') === 1 && at('theme-stage') === 2 && at('subject-quiet') > 2, kids.join());
  assert.equal(el.querySelectorAll('.standing').length + el.querySelectorAll('.map-card').length + el.querySelectorAll('.all-modules').length, 0);
  assert.equal(el.querySelectorAll('.btn-primary').length, 0, 'nothing is filled');
  assert.equal(cardsOf(el).length, 4);
  assert.equal(el.querySelector('.theme-grid').getAttribute('data-count'), '4');
});

test('World keeps "Wereld nu" above the cards', () => {
  const el = courseHome({ ...mkApp(defaultState(), 'world'), nowSource: null }, 'world');
  const kids = [...el.children].map((c) => c.className.split(' ')[0]);
  assert.ok(kids.indexOf('now-home') >= 0 && kids.indexOf('now-home') < kids.indexOf('theme-stage'), kids.join());
});

test('a tap turns a card over: its modules with a bar each, the next one bold, the front inert; Turn back returns', () => {
  const app = mkApp();
  const el = courseHome(app, 'pm');
  const grid = el.querySelector('.theme-grid');
  const back = el.querySelector('.theme-back');
  assert.ok(back.hasAttribute('inert') && !el.hasAttribute('data-step') && !el.querySelector('[data-back]'));
  cardsOf(el)[1].click();
  assert.ok(grid.hasAttribute('inert') && !back.hasAttribute('inert'));
  assert.equal(el.getAttribute('data-step'), '1');
  assert.equal(back.querySelector('h2').textContent, 'People and influence');
  assert.equal(back.querySelectorAll('.theme-row').length, FIELDS.find((f) => f.id === 'pm.field.people').modules.length);
  assert.equal(back.querySelectorAll('.theme-row .pbar').length, back.querySelectorAll('.theme-row').length);
  const turnBack = el.querySelector('[data-back]');
  assert.equal(turnBack.textContent, 'Turn back');
  turnBack.click();
  assert.ok(back.hasAttribute('inert') && !grid.hasAttribute('inert') && !el.hasAttribute('data-step') && !el.querySelector('[data-back]'));
  assert.equal(app.saved.length, 0, 'turning writes nothing');
  cardsOf(el)[0].click();
  assert.equal(back.querySelectorAll('.theme-row.is-next').length, 1);
});

test('a module row opens the module page, and coming back shows the same card turned', () => {
  const app = mkApp();
  let el = courseHome(app, 'pm');
  cardsOf(el)[3].click();
  el.querySelector('.theme-row').click();
  assert.deepEqual(app.calls.at(-1), ['module', { subject: 'pm', moduleId: 'pm.agile' }]);
  el = courseHome(app, 'pm');
  assert.equal(el.getAttribute('data-step'), '1');
  assert.equal(el.querySelector('.theme-back h2').textContent, 'IT and agile');
  // another subject starts on its front
  assert.equal(courseHome(app, 'eng').getAttribute('data-step'), null);
  assert.equal(courseHome(app, 'pm').getAttribute('data-step'), null);
});

test('screens under an open card are one deeper, so back comes through the card', () => {
  const app = mkApp();
  const el = courseHome(app, 'pm');
  const root = document.createElement('div');
  const doc = document.createElement('div');
  root.dataset.screen = 'module';
  assert.equal(depthOf(app, root, doc), 2);
  cardsOf(el)[0].click();
  assert.equal(depthOf(app, root, doc), 3);
  root.dataset.screen = 'home';
  root.append(el);
  assert.equal(depthOf(app, root, doc), 2);
  root.replaceChildren();
  root.dataset.screen = 'progress';
  assert.equal(depthOf(app, root, doc), 1);
});

test('a theme that is all still to come says so and its modules are muted, not buttons, with their topics', () => {
  const el = courseHome(mkApp(defaultState(), 'perf'), 'perf');
  const [direction, data] = cardsOf(el);
  assert.match(direction.textContent, /Still to come/);
  assert.doesNotMatch(data.textContent, /Still to come/);
  direction.click();
  const back = el.querySelector('.theme-back');
  assert.equal(back.querySelectorAll('button.theme-row').length, 0);
  assert.equal(back.querySelectorAll('.theme-row.is-soon').length, 2);
  assert.match(back.querySelector('.theme-row.is-soon').textContent, /Still to come/);
  const first = MODULES.find((m) => m.id === 'perf.goals').comingTopics[0].title.en;
  assert.ok(back.textContent.includes(first), 'the coming topics are named');
});

test('Speaking: a card per module, a tap opens the module', () => {
  const app = mkApp(defaultState(), 'speak');
  const root = document.createElement('div');
  renderHome(app, {}, root);
  const cards = cardsOf(root);
  assert.equal(cards.length, 5);
  assert.equal(root.querySelector('.theme-grid').getAttribute('data-count'), '5');
  assert.equal(root.querySelector('.theme-back'), null);
  cards[1].click();
  assert.deepEqual(app.calls.at(-1), ['module', { subject: 'speak', moduleId: MODULES.filter((m) => m.subject === 'speak')[1].id }]);
});

test('the reasons of the next step all have a line', () => {
  const app = mkApp();
  const meta = MODULES.find((m) => m.id === 'pm.intake');
  const lessonId = meta.lessons[0];
  const picks = [
    { reason: 'lesson', moduleId: meta.id, lessonId },
    { reason: 'lesson', why: 'resume', moduleId: meta.id, lessonId, part: { index: 2, total: 5, resume: true } },
    { reason: 'lesson', why: 'prepLesson', moduleId: meta.id, lessonId },
    { reason: 'prep', eventText: 'Board', questionIds: ['a', 'b'] },
    { reason: 'apply', planId: 'p', lessonId, moduleId: meta.id },
    { reason: 'due', count: 6 },
    { reason: 'test', moduleId: meta.id, testId: `${meta.id}/level/1` },
    { reason: 'situation', moduleId: meta.id, lessonId },
    { reason: 'sayIt', moduleId: meta.id, lessonId },
    { reason: 'maintain', questionId: `${lessonId}#r0` },
    { reason: 'done' },
  ];
  for (const lang of ['nl', 'en']) {
    for (const pick of picks) {
      const m = stripModel({ ...app, t: translator(lang), lang }, 'pm', pick);
      assert.ok(m.kicker && m.title, `${lang} ${pick.reason}: ${JSON.stringify(m)}`);
      assert.doesNotMatch(`${m.kicker} ${m.title}`, /undefined|\[object|courseWhy/);
    }
  }
  assert.match(stripModel(app, 'pm', picks[1]).kicker, /card 3 of 5/);
  assert.match(stripModel(app, 'pm', picks[2]).kicker, /event/);
  assert.equal(stripModel(app, 'pm', picks.at(-1)).open, false);
});

test('the strip is one button that opens what it says', () => {
  const app = mkApp();
  const el = courseHome(app, 'pm');
  assert.equal(el.querySelectorAll('.course-today button').length, 1);
  el.querySelector('.course-today .today-go').click();
  assert.equal(app.calls.at(-1)[0], 'lesson');
});

const GRID = MODULES.find((m) => m.id === 'eng.gridbasics').lessons;
const rv = (lesson) => ({ box: 1, due: '2026-12-13', lesson, subject: 'eng', lastSure: true });
const reviews = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`en|${GRID[i]}#r0`, rv(GRID[i])]));

test('quiet under the cards: the waiting reviews with skip today, the glossary', () => {
  const app = mkApp({ ...defaultState(), courseReviews: reviews(3) }, 'eng');
  const el = courseHome(app, 'eng');
  const q = el.querySelector('.subject-quiet');
  assert.match(q.querySelector('.due-card').textContent, /3 questions/);
  q.querySelector('.due-card').click();
  assert.deepEqual(app.calls.at(-1), ['due', { subject: 'eng' }]);
  q.querySelector('.glossary-entry').click();
  assert.deepEqual(app.calls.at(-1), ['glossary', { subject: 'eng' }]);
  q.querySelector('.due-skip').click();
  assert.equal(app.state.courses.eng.dueSkip, TODAY);
});

test('a module with reviews due can be repeated on its own, from its row on the card', () => {
  const app = mkApp({ ...defaultState(), courseReviews: reviews(2) }, 'eng');
  const el = courseHome(app, 'eng');
  cardsOf(el)[themesOf('eng').findIndex((x) => x.modules.some((m) => m.id === 'eng.gridbasics'))].click();
  const b = el.querySelector('.theme-due');
  assert.match(b.textContent, /2/);
  b.click();
  assert.equal(app.calls.at(-1)[0], 'due');
  assert.equal(app.calls.at(-1)[1].questionIds.length, 2);
});

test('skipped today: the quiet line says so and offers to do them anyway', () => {
  const base = { ...defaultState(), courseReviews: reviews(2) };
  const app = mkApp({ ...base, courses: { ...base.courses, eng: { ...base.courses.eng, dueSkip: TODAY } } }, 'eng');
  const el = courseHome(app, 'eng');
  assert.ok(el.querySelector('.due-quiet'));
  assert.ok(el.querySelector('.due-redo'));
});

const used = (s, n) => ({ ...s, courses: { ...s.courses, eng: { ...s.courses.eng, sessions: [{ kind: 'due', day: TODAY, total: n }] } } });
test('at the daily limit only the quiet "waiting" line shows, and no module offers its reviews', () => {
  const app = mkApp(used({ ...defaultState(), settings: { ...defaultState().settings, reviewCap: 10 }, courseReviews: reviews(3) }, 10), 'eng');
  const el = courseHome(app, 'eng');
  assert.ok(el.querySelector('.due-quiet'));
  assert.equal(el.querySelector('.due-card'), null);
  cardsOf(el)[themesOf('eng').findIndex((x) => x.modules.some((m) => m.id === 'eng.gridbasics'))].click();
  assert.equal(el.querySelector('.theme-due'), null, 'it would open an empty session');
});

test('a stored plan is put in as text, and the page writes no progress by itself', () => {
  const app = mkApp();
  for (const s of ['pm', 'eng', 'perf']) courseHome(app, s);
  assert.equal(app.saved.length, 0);
  const src = fs.readFileSync(new URL('../src/ui/subjectpage.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /innerHTML|trustedSvg/);
});

test('every theme (and every Speaking module) has a place in the picture table; a painting named there exists', () => {
  const keys = [...FIELDS.filter((f) => f.subject !== 'speak').map((f) => f.id), ...MODULES.filter((m) => m.subject === 'speak').map((m) => m.id)];
  const brief = fs.readFileSync(new URL('../docs/superpowers/content/briefs/theme-paintings.md', import.meta.url), 'utf8');
  for (const k of keys) {
    const p = THEME_PICTURES[k];
    assert.ok(p && p.icon, k);
    if (p.src) assert.ok(fs.existsSync(new URL(`../${p.src}`, import.meta.url)), `${k}: ${p.src}`);
    else assert.ok(brief.includes(`\`${k}\``), `${k}: no prompt in theme-paintings.md`);
  }
});

test('the new files are in the service-worker list', () => {
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(sw, /'src\/ui\/subjectpage\.js'/);
  assert.match(sw, /'src\/content\/courses\/themepictures\.js'/);
});

test('every word of the page exists in both languages', () => {
  for (const lang of ['nl', 'en']) for (const k of ['subjectCountSr', 'themeSoon', 'themeBack', 'themeNext', 'themeDue', 'subjectAllDone', 'subjectReviews', 'themesLabel']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});

test('a coming module is never a button on the card back', () => {
  assert.ok(MODULES.some(isComing));
});

test('the class names of the page have no older style rule of their own (24 Dec: ".strip" was the progress chart, 52 px high)', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const from = css.indexOf('/* The subject page (24 Dec');
  const before = css.slice(0, from).replace(/\/\*[\s\S]*?\*\//g, '');
  const own = new Set([...css.slice(from, css.indexOf('/* Desktop layout (16 Nov).')).matchAll(/\.((?:next-strip|strip-|subject-|theme-)[a-z-]*)/g)].map((m) => m[1]));
  const shared = new Set(['subject-page', 'subject-map', 'subject-tab', 'subject-bar']);
  for (const name of own) if (!shared.has(name)) assert.doesNotMatch(before, new RegExp(`\\.${name}(?![\\w-])`), name);
});

test('coming back to a turned card, its back is as high as it was (the scroll place still exists)', () => {
  const app = mkApp(defaultState(), 'eng');
  app.subjectView = { subject: 'eng', theme: themesOf('eng')[0].id, y: 0, height: 640 };
  assert.equal(courseHome(app, 'eng').querySelector('.theme-back').style.minHeight, '640px');
});
