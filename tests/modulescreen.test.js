import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import { introSeen, markIntroSeen } from '../src/core/course.js';
import { STRINGS } from '../src/i18n.js';

installFakeDom();
const { moduleModel, moduleFor } = await import('../src/ui/modulescreen.js');
const byId = (id) => MODULES.find((m) => m.id === id);
const withIntro = { ...MODULES.find((m) => m.id === 'eng.machining'), intro: 'eng.machining.intro' };
// a module as it is without its intro (pm.intake has one since the Intake intro film)
const { intro: _intro, ...noIntro } = MODULES.find((m) => m.id === 'pm.intake');

test('moduleModel: a module with an intro reports it and whether it was seen', () => {
  const s = defaultState();
  const m = moduleModel(s, withIntro, 'nl');
  assert.equal(m.hasIntro, true);
  assert.equal(m.introSeen, false);
  const after = moduleModel(markIntroSeen(s, withIntro.id), withIntro, 'nl');
  assert.equal(after.introSeen, true);
  assert.equal(after.hasIntro, true);
});

test('moduleModel: a module without an intro has hasIntro false and still lists its topics', () => {
  const m = moduleModel(defaultState(), noIntro, 'nl');
  assert.equal(m.hasIntro, false);
  assert.equal(m.introSeen, false);
  assert.equal(m.topics.length, noIntro.topics.length);
  assert.ok(m.next);
});

test('moduleModel: field for a pm and an eng module; titles in the asked language', () => {
  const pm = moduleModel(defaultState(), byId('pm.plan'), 'nl');
  assert.equal(pm.field.id, 'pm.field.lifecycle');
  assert.equal(moduleModel(defaultState(), byId('eng.machining'), 'nl').field.id, 'eng.field.making');
  assert.equal(pm.title, byId('pm.plan').title.nl);
  assert.equal(pm.titleEn, byId('pm.plan').title.en);
  assert.equal(pm.blurb, byId('pm.plan').blurb.nl);
  const en = moduleModel(defaultState(), byId('pm.plan'), 'en');
  assert.equal(en.titleEn, null);
  assert.equal(en.title, byId('pm.plan').title.en);
  assert.equal(en.blurb, byId('pm.plan').blurb.en);
});

test('moduleModel: no English line when both titles are the same', () => {
  const same = { ...byId('pm.intake'), title: { en: 'Intake', nl: 'Intake' } };
  assert.equal(moduleModel(defaultState(), same, 'nl').titleEn, null);
});

test('moduleFor: a known id gives the module, an unknown id null (the screen then goes home)', () => {
  assert.equal(moduleFor('pm.intake').id, 'pm.intake');
  assert.equal(moduleFor('pm.nope'), null);
  assert.equal(moduleFor(undefined), null);
  assert.equal(moduleFor(null), null);
});

test('markIntroSeen: idempotent, returns a new state, keeps the other course state', () => {
  const base = defaultState();
  const s0 = { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, lessons: { 'pm.intake.ask': { passed: 5 } }, sessions: [{ ts: 1, day: 'd', kind: 'lesson' }], medals: { 'pm.intake': { tier: 1 } } } } };
  const s1 = markIntroSeen(s0, 'pm.intake');
  assert.notEqual(s1, s0);
  assert.equal(introSeen(s0, 'pm.intake'), false, 'the old state is untouched');
  assert.equal(introSeen(s1, 'pm.intake'), true);
  assert.deepEqual(s1.courses.pm.lessons, s0.courses.pm.lessons);
  assert.deepEqual(s1.courses.pm.sessions, s0.courses.pm.sessions);
  assert.deepEqual(s1.courses.pm.medals, s0.courses.pm.medals);
  assert.deepEqual(s1.courses.eng, s0.courses.eng);
  assert.deepEqual(markIntroSeen(s1, 'pm.intake').courses.pm.seenIntros, ['pm.intake']);
  assert.equal(introSeen(s1, 'pm.plan'), false);
});

test('markIntroSeen: caps at 200, newest kept; a state without seenIntros works', () => {
  const s0 = defaultState();
  delete s0.courses.pm.seenIntros;
  assert.equal(introSeen(s0, 'pm.intake'), false);
  let s = s0;
  for (let i = 0; i < 205; i++) s = markIntroSeen(s, `pm.m${i}`);
  assert.equal(s.courses.pm.seenIntros.length, 200);
  assert.equal(introSeen(s, 'pm.m204'), true);
  assert.equal(introSeen(s, 'pm.m0'), false);
});

test('the module screen has words in both languages', () => {
  for (const lang of ['en', 'nl']) for (const k of ['moduleContinue', 'backToCourse']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});

// ---- renderModule: navigation (review) ----
const { renderModule } = await import('../src/ui/modulescreen.js');
const { translator } = await import('../src/i18n.js');
function fakeApp(state = defaultState()) {
  const calls = [];
  const app = {
    t: translator('nl'), lang: 'nl', state, today: () => '2026-11-14',
    go: (screen, params) => calls.push(['go', screen, params]),
    setSubject: (id, screen) => calls.push(['setSubject', id, screen]),
    setState(s) { this.state = s; },
  };
  return { app, calls };
}
const fakeRoot = () => document.createElement('div');

test('renderModule: the back control goes to the module\'s own subject, whatever subject the params name', () => {
  const { app, calls } = fakeApp();
  const root = fakeRoot();
  renderModule(app, { subject: 'eng', moduleId: 'pm.intake' }, root);
  root.querySelector('.lesson-back').click();
  assert.deepEqual(calls.at(-1).slice(0, 2), ['setSubject', 'pm']);
});

test('renderModule: an unknown module id opens the course home of the named subject, or home without one', () => {
  const a = fakeApp();
  renderModule(a.app, { subject: 'pm', moduleId: 'pm.gone' }, fakeRoot());
  assert.deepEqual(a.calls.map((c) => c.slice(0, 2)), [['setSubject', 'pm']]);
  const b = fakeApp();
  renderModule(b.app, { moduleId: 'pm.gone' }, fakeRoot());
  assert.deepEqual(b.calls.map((c) => c.slice(0, 2)), [['go', 'home']]);
  const c = fakeApp();
  renderModule(c.app, { subject: 'cooking', moduleId: 'x' }, fakeRoot());
  assert.deepEqual(c.calls.map((x) => x.slice(0, 2)), [['go', 'home']]);
});

// ---- the module page (24 Dec, design D) ----
const { loadModule } = await import('../src/content/courses/index.js');
const { SUBJECT_SCENES, SCENES } = await import('../src/core/scenes.js');
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const lessonsState = (subject, lessons, over = {}) => { const s = defaultState(); return { ...s, ...over, courses: { ...s.courses, [subject]: { ...s.courses[subject], lessons, ...(over.course || {}) } } }; };
const passedAll = (ids) => Object.fromEntries(ids.map((id, i) => [id, { passed: 10 + i }]));
async function page(id, state = defaultState(), lang = 'nl') {
  const { app, calls } = fakeApp(state);
  Object.assign(app, { lang, t: translator(lang), openModule: (s, m) => loadModule(s, m, lang) });
  const root = fakeRoot();
  const cleanup = renderModule(app, { subject: id.split('.')[0], moduleId: id }, root);
  await tick(20);
  const text = (sel) => root.querySelector(sel)?.textContent;
  return { app, calls, root, cleanup, text };
}

test('page: a new learner sees the count, the next lesson with its painting, and "About this module" on top; nothing filled', async () => {
  const intake = await loadModule('pm', 'pm.intake', 'nl');
  const { root, calls, text, cleanup } = await page('pm.intake');
  assert.equal(root.querySelector('.module-done').children[0].textContent, '0 van 16');
  assert.equal(text('.next-label'), 'Volgende les');
  assert.equal(text('.next-title'), intake.lessons[0].title);
  assert.match(text('.next-line'), / · Basis · 6 kaarten$/);
  assert.equal(root.querySelector('.next-scene').getAttribute('src'), SUBJECT_SCENES.pm, 'no painting of its own: the one of the subject');
  assert.ok(root.querySelector('.module-book').children[0].className.includes('module-about'));
  assert.equal(root.querySelectorAll('.btn-primary').length, 0);
  root.querySelector('.module-next').click();
  assert.deepEqual(calls.at(-1), ['go', 'lesson', { subject: 'pm', moduleId: 'pm.intake', lessonId: 'pm.intake.ask', from: 'module' }]);
  assert.equal(typeof cleanup, 'function', 'leaving closes an open film');
  assert.doesNotThrow(cleanup);
  const flow = await page('eng.flow', defaultState(), 'en');
  assert.equal(flow.root.querySelector('.next-scene').getAttribute('src'), SCENES['eng.flow.takt']);
  assert.match(flow.text('.next-line'), /5 cards$/);
});

test('page: a lesson he is halfway says the card he is at; the card and the count follow the state', async () => {
  const meta = byId('eng.flow');
  const ids = meta.parts['eng.flow.takt'];
  const { text } = await page('eng.flow', lessonsState('eng', { 'eng.flow.takt': { opened: 5, parts: { [ids[0]]: { ts: 5, ok: true }, [ids[1]]: { ts: 6, ok: true } } } }));
  assert.equal(text('.next-label'), `Ga verder, kaart 3 van ${ids.length}`);
  // a part done out of order (an older version, another device): the card it opens at, not a count
  const gap = await page('eng.flow', lessonsState('eng', { 'eng.flow.takt': { opened: 5, parts: { [ids[0]]: { ts: 5, ok: true }, [ids[2]]: { ts: 6, ok: true } } } }));
  assert.equal(gap.text('.next-label'), `Ga verder, kaart 2 van ${ids.length}`);
  const half = await page('eng.flow', lessonsState('eng', passedAll(meta.topics.flatMap((x) => x.levels.slice(0, 2)))));
  assert.equal(half.root.querySelector('.module-done').children[0].textContent, '8 van 16');
  assert.match(half.text('.next-line'), /Gevorderd/);
});

test('page: a finished module offers the open level test, then its due questions, then only says so', async () => {
  const meta = byId('eng.flow');
  const lessons = passedAll(meta.lessons);
  const due = { 'nl|eng.flow.takt#r0': { box: 1, due: '2026-11-13', lesson: 'eng.flow.takt', subject: 'eng' } };
  const a = await page('eng.flow', lessonsState('eng', lessons, { courseReviews: due }));
  assert.equal(a.text('.next-label'), 'Module klaar');
  assert.equal(a.text('.next-title'), 'Oefentoets: Basis');
  a.root.querySelector('.module-next').click();
  assert.deepEqual(a.calls.at(-1), ['go', 'test', { subject: 'eng', moduleId: 'eng.flow', testId: 'eng.flow/level/1', from: 'module' }]);
  a.root.querySelector('.next-review').click();
  assert.deepEqual(a.calls.at(-1), ['go', 'due', { subject: 'eng', questionIds: ['eng.flow.takt#r0'] }]);
  const tests = Object.fromEntries([1, 2, 3, 4].map((n) => [`eng.flow/level/${n}`, { best: 90, last: 90, attempts: 1, lastDay: '2026-11-01' }]));
  const b = await page('eng.flow', lessonsState('eng', lessons, { courseReviews: due, course: { tests } }));
  assert.equal(b.text('.next-title'), '1 vraag te herhalen');
  const c = await page('eng.flow', lessonsState('eng', lessons, { course: { tests } }));
  assert.equal(c.text('.next-title'), 'Alle lessen zijn klaar');
  assert.equal(c.root.querySelector('button.module-next'), null, 'nothing to open, so not a button');
});

test('page: "About this module" fills at the first opening with the phase, the text, the field and its film, and empties again', async () => {
  const { root, app } = await page('pm.plan');
  const body = root.querySelector('.about-body');
  assert.equal(body.childElementCount, 0, 'nothing loads before he asks');
  const head = root.querySelector('.module-about').querySelector('.ch-head');
  head.click();
  await tick(50);
  for (const sel of ['.module-phase', '.module-intro-start', '.module-field', '.field-film .film-btn']) assert.ok(body.querySelector(sel), sel);
  assert.equal(body.querySelectorAll('.module-intro-p').length, 3);
  assert.ok([...body.children].at(-1).className.includes('module-intro-text'), 'the text comes in later, so it stands under what he can tap');
  assert.equal(introSeen(app.state, 'pm.plan'), true, 'a text is seen once opened');
  assert.equal(root.querySelectorAll('.btn-primary').length, 0);
  head.click();
  assert.equal(body.childElementCount, 0, 'shut: a film in it is gone');
  const again = await page('pm.plan', app.state);
  const kids = [...again.root.querySelector('.module-book').children].map((c) => c.className);
  assert.ok(kids.findIndex((c) => c.includes('module-about')) > kids.findIndex((c) => c.includes('chapters')), 'seen: below the chapters');
});

test('page: a module with an intro film keeps the row on top until the film has played, also when it is opened', async () => {
  const { app, root } = await page('eng.machining', lessonsState('eng', { 'eng.machining.processes': { passed: 5 } }));
  assert.ok(root.querySelector('.module-book').children[0].className.includes('module-about'));
  root.querySelector('.module-about').querySelector('.ch-head').click();
  assert.ok(root.querySelector('.film-step'));
  assert.equal(introSeen(app.state, 'eng.machining'), false);
});

test('page: back from a lesson with nothing finished the chapter he left is open; after a finished lesson the next one is', () => {
  const { app } = fakeApp();
  const draw = (state = app.state) => { app.state = state; const root = fakeRoot(); const leave = renderModule(app, { subject: 'eng', moduleId: 'eng.flow' }, root); return { root, leave, open: [...root.querySelectorAll('.topic-row')].map((c) => c.classList.contains('is-open')).indexOf(true) }; };
  const a = draw();
  assert.equal(a.open, 0);
  assert.ok(!app.land, 'a first visit starts at the top');
  a.root.querySelectorAll('.topic-row')[2].querySelector('.ch-head').click();
  a.leave();
  const b = draw();
  assert.equal(b.open, 2);
  assert.equal(app.land.el.className, 'topics chapters');
  b.leave();
  app.land = null;
  assert.equal(draw(lessonsState('eng', { 'eng.flow.takt': { passed: 5 } })).open, 1, 'the chapter of the next lesson');
  assert.equal(app.land, null, 'and at the top');
});

test('page: a damaged stored course draws the page of a new learner', async () => {
  for (const bad of [{ 'eng.flow.takt': null }, { 'eng.flow.takt': 'x', 'eng.flow.nope': 3 }]) {
    const { text, root } = await page('eng.flow', lessonsState('eng', bad));
    assert.equal(root.querySelector('.module-done').children[0].textContent, '0 van 16');
    assert.equal(text('.next-label'), 'Volgende les');
  }
});

// v17 Task 12 part 2: a module's title is one line; the English name sits small
// under it (its own line), never inline after it.
const { modSummary } = await import('../src/ui/coursehome.js');
const { MODULES: ALL } = await import('../src/content/courses/index.js');
const pmPlan = ALL.find((m) => m.id === 'pm.plan');

test('module row (nl): title on its own line, English name on a second small line, not inline', () => {
  const row = modSummary({ lang: 'nl' }, pmPlan, 'button', {});
  const title = row.querySelector('.module-title');
  assert.equal(title.textContent, pmPlan.title.nl, 'the title line holds only the Dutch title');
  const en = row.querySelector('.module-en-line');
  assert.ok(en, 'an English line');
  assert.equal(en.textContent, pmPlan.title.en);
  assert.equal(en.getAttribute('lang'), 'en');
  assert.equal(en.getAttribute('aria-hidden'), 'true', 'screen readers get the Dutch title once, not both');
  assert.ok(!row.querySelector('.module-en'), 'no inline English span any more');
  const kids = [...row.children].map((c) => c.className);
  assert.ok(kids.indexOf('module-title') < kids.findIndex((c) => c.includes('module-en-line')), 'English line under the title');
});

test('module row (en): only the English title, no second line', () => {
  const row = modSummary({ lang: 'en' }, pmPlan, 'button', {});
  assert.equal(row.querySelector('.module-title').textContent, pmPlan.title.en);
  assert.equal(row.querySelector('.module-en-line'), null);
});

test('module row (nl): no English line when it equals the Dutch title', () => {
  const same = { ...pmPlan, title: { nl: 'Agile', en: 'Agile' } };
  assert.equal(modSummary({ lang: 'nl' }, same, 'button', {}).querySelector('.module-en-line'), null);
});

test('module screen: the English line is hidden from screen readers', async () => {
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../src/ui/modulescreen.js', import.meta.url), 'utf8');
  assert.match(src, /module-en-line[^)]*aria-hidden/);
});

test('styles: a module row title is one line with an ellipsis; the English line is small and muted', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const m = css.match(/\.module-row \.module-title, \.module-row \.module-en-line \{([^}]*)\}/);
  assert.ok(m, 'one rule for title and English line');
  assert.match(m[1], /white-space:\s*nowrap/);
  assert.match(m[1], /text-overflow:\s*ellipsis/);
  assert.match(m[1], /overflow:\s*hidden/);
  const en = css.match(/\n\.module-row \.module-en-line \{([^}]*)\}/);
  assert.ok(en && /font-size/.test(en[1]) && /var\(--muted/.test(en[1]), 'small and muted');
});

// Review of Task 12 part 2: a one-line ellipsis cut 8 of 26 Engineering titles at 320 px.
// Phones get a slightly smaller title (still above the small-text size) and below 375 px
// a title may take a second line (never more), so no title is ever cut off.
test('styles: narrow screens shrink the title a little, and below 375 px let it take two lines', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const small = css.match(/@media \(max-width: 479px\) \{[^@]*?\.module-row \.module-title \{([^}]*)\}/);
  assert.ok(small, 'a phone rule for the row title');
  // The phone title sits one step below the desktop one on the type scale: --text-sm (14 px), not below it.
  assert.match(small[1], /font-size:\s*var\(--text-sm\)/, 'phone title one step smaller (14 px), not below');
  const narrow = css.match(/@media \(max-width: 374px\) \{([\s\S]*?)\n\}/);
  assert.ok(narrow, 'a rule below 375 px');
  assert.match(narrow[1], /white-space:\s*normal/);
  assert.match(narrow[1], /-webkit-line-clamp:\s*2/, 'two lines at most');
  assert.match(narrow[1], /\.module-en-line/, 'the English line may wrap too');
});

test('module row: the title text is complete in the DOM (the ellipsis is only visual)', () => {
  const long = { ...pmPlan, title: { nl: 'Veilig werken op de vloer en in het station', en: 'Safety on the floor and in the substation' } };
  const row = modSummary({ lang: 'nl' }, long, 'button', {});
  assert.equal(row.querySelector('.module-title').textContent, long.title.nl);
});

// ---- the field film lives inside the field (12 Dec: the list of field films on the home is gone) ----
test('moduleModel: the field film of the module\'s field, or null for a field without one', () => {
  assert.equal(moduleModel(defaultState(), byId('pm.plan'), 'nl').fieldFilm, 'pm.field.lifecycle');
  assert.equal(moduleModel(defaultState(), byId('eng.machining'), 'nl').fieldFilm, 'eng.field.making');
  const none = { ...byId('pm.plan'), id: 'pm.nowhere' };
  assert.equal(moduleModel(defaultState(), none, 'nl').fieldFilm, null);
});


test('renderModule review: a module still to come never opens; it goes to the home of its subject', () => {
  const a = fakeApp();
  renderModule(a.app, { subject: 'perf', moduleId: 'perf.goals' }, fakeRoot());
  assert.deepEqual(a.calls.map((c) => c.slice(0, 2)), [['setSubject', 'perf']]);
});

// Badges (Task 3): opening the look back test unlocks lookBack and says so.
test('renderModule: the look back open button unlocks the lookBack badge and toasts it', () => {
  const meta = MODULES.find((m) => m.id === 'pm.intake');
  const basis = meta.topics.map((x) => x.levels[0]);
  const base = defaultState();
  const state = { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, lessons: Object.fromEntries(basis.map((id) => [id, { passed: 1 }])) } } };
  const { app, calls } = fakeApp(state);
  const toasts = [];
  app.toast = (x) => toasts.push(x);
  const root = fakeRoot();
  renderModule(app, { subject: 'pm', moduleId: 'pm.intake' }, root);
  const open = root.querySelector('.look-back-open');
  assert.ok(open, 'the sheet shows');
  assert.equal((app.state.badges || {}).lookBack, undefined, 'not before the button');
  open.click();
  assert.equal(typeof app.state.badges.lookBack, 'number');
  assert.deepEqual(toasts, [app.t('badgeUnlocked', app.t('badge_lookBack'))]);
  assert.equal(calls.at(-1)[1], 'test');
});
