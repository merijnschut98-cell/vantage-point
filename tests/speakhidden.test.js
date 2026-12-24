// While a Speaking module is written but hidden (the first one that is `coming`; skipped when there is none) nobody
// notices it: every list that offers, counts, tests, searches or rewards lessons,
// for somebody who has done everything that is open, and for a phone that got progress on it from a newer version.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const C = await import('../src/content/courses/index.js');
const { defaultState, load, save } = await import('../src/core/storage.js');
const { translator } = await import('../src/i18n.js');
const course = await import('../src/core/course.js');
const rules = await import('../src/core/testrules.js');
const { newLookBacks } = await import('../src/core/lookback.js');
const { newMedals, medalFor, awardFlair, titleFor, titleNextNeeds } = await import('../src/core/flair.js');
const { checkOpen, eligibleCount } = await import('../src/core/levelcheck.js');
const { pickableModules, addEvent } = await import('../src/core/realweek.js');
const { tourModel } = await import('../src/core/tour.js');
const { setSpoken } = await import('../src/core/spoken.js');
const { setVisit, resumeTarget, lessonTarget } = await import('../src/core/lessondrill.js');
const { mapSvg } = await import('../src/ui/subjectmap.js');
const { mapFor } = await import('../src/content/courses/maps/index.js');
const { courseHome } = await import('../src/ui/subjectpage.js');
const { mapProgress } = await import('./fixtures/mapprogress.js');
const { renderModule } = await import('../src/ui/modulescreen.js');
const { renderPiece, spokenRow } = await import('../src/ui/spokencheck.js');
const { renderLesson } = await import('../src/ui/lesson.js');
const { standing } = await import('../src/ui/standing.js');
const { mem } = await import('./fixtures/perf-gen.js');

const META = C.MODULES.find((m) => m.subject === 'speak' && C.isComing(m)) || C.metaOf('speak.pressure');
const ID = META.id;
const text = (await import(`../src/content/courses/speak/${ID.split('.')[1]}.nl.js`)).default;
const DAY = '2026-12-24';
const NOW = Date.parse('2026-12-24T12:00:00Z');
const IDS = text.lessons.map((l) => l.id);
const open = C.MODULES.filter((m) => m.subject === 'speak' && !C.isComing(m));
const LESSONS = open.flatMap((m) => m.lessons);
const skip = !C.isComing(META) && 'the module is open';
const reload = (s) => { const b = mem(); save(b, s); return load(b); };

const withLessons = (ids) => { const s = defaultState(); s.courses.speak = { ...s.courses.speak, lessons: Object.fromEntries(ids.map((id) => [id, { read: 1, passed: 1, perfect: 1 }])) }; return s; };
const STATES = {
  'a new user': defaultState(),
  'everything open is done': withLessons(LESSONS),
  'progress from a newer version': (() => {
    const s = withLessons([...LESSONS, ...IDS]);
    s.courses.speak.tests = { [rules.finalTestId(ID)]: { best: 100, last: 100, attempts: 1, lastDay: DAY, byTopic: {}, items: [] } };
    s.courseReviews = Object.fromEntries(IDS.map((id) => [`nl|${id}#r0`, { box: 1, due: '2020-01-01', lesson: id, subject: 'speak', lang: 'nl' }]));
    return reload(setSpoken(s, ID, 5, 1));
  })(),
};
const clean = (x, what) => assert.ok(!new RegExp(`${ID.replace('.', '\\.')}[.#/]`).test(JSON.stringify(x) || ''), `${what}: ${JSON.stringify(x)}`);
const app = (state, calls = []) => ({ state, lang: 'nl', t: translator('nl'), today: () => DAY, go: (...a) => calls.push(['go', ...a]), setSubject: (s) => calls.push(['subject', s]), setState(s) { this.state = s; }, openModule: (s, m, l = 'nl') => C.loadModule(s, m, l), openModuleTerms: (s, m) => C.loadModule(s, m, 'nl'), startDrill() {}, dueReviews: () => [], toast() {} });

for (const [name, s] of Object.entries(STATES)) test(`hidden, ${name}: no lesson, test, count, medal or title of it`, { skip }, () => {
  clean(course.nextCourseLesson(s, 'speak'), 'next lesson');
  clean(course.nextLessonPick(s, 'speak', 'nl', DAY), 'next lesson pick');
  clean(course.courseTodayPick(s, 'speak', 'nl', DAY), 'today');
  clean(course.resumeLesson(s, 'speak'), 'resume');
  clean(course.recommendedModule(s, 'speak') || {}, 'recommended');
  assert.notEqual((course.recommendedModule(s, 'speak') || {}).id, ID);
  assert.equal(course.nextLesson(s, META), null);
  assert.equal(course.dueWaiting(s, 'speak', 'nl', DAY), 0, 'nothing to repeat that he cannot open');
  clean(rules.openTests(s, 'speak'), 'open tests');
  clean(rules.testPick(s, 'speak', DAY), 'test of the day');
  clean(newLookBacks(s), 'look back');
  assert.equal(medalFor(s, META), null);
  assert.ok(!newMedals(s, 'speak').some((m) => m.moduleId === ID));
  const won = awardFlair(s, NOW);
  assert.ok(!(won.medals || []).some((m) => m.moduleId === ID));
  assert.equal(((won.state.courses.speak.medals || {})[ID]), undefined);
  for (const level of [1, 2]) { assert.equal(checkOpen(s, META, level), false, 'Snel afronden'); assert.equal(eligibleCount(s, META, level, text), 0); }
  const model = standing(s, 'speak');
  assert.equal(model.lessonsTotal, C.MODULES.filter((m) => m.subject === 'speak').reduce((n, m) => n + C.lessonTotal(m), 0));
  assert.ok(model.lessonsDone <= LESSONS.length, 'lessons done counts what is open');
});

test('hidden: the total of the subject and the titles are what they were', { skip }, () => {
  assert.equal(C.MODULES.filter((m) => m.subject === 'speak').reduce((n, m) => n + C.lessonTotal(m), 0), 80);
  const [now, newer] = [STATES['everything open is done'], STATES['progress from a newer version']];
  assert.deepEqual(titleFor(newer, 'speak', NOW), titleFor(now, 'speak', NOW));
  assert.deepEqual(titleNextNeeds(newer, 'speak', NOW), titleNextNeeds(now, 'speak', NOW));
});

test('hidden: progress a newer version made on it is kept through a load, for when it opens here', { skip }, () => {
  const s = STATES['progress from a newer version'];
  assert.ok(s.courses.speak.lessons[IDS[0]].passed);
  assert.equal(s.courses.speak.spoken[ID].rating, 5);
});

test('hidden: tour, real week and the word list do not name it', { skip }, async () => {
  clean(tourModel(null), 'tour');
  assert.ok(!pickableModules('speak').some((m) => m.id === ID));
  assert.deepEqual(addEvent([], { type: 'teamtalk', date: DAY, text: 'MT', topics: [ID, 'speak.words'] }, 'e1')[0].topics, ['speak.words']);
  // the search in the word list reads every module of the subject the way the app loads it
  const mods = await Promise.all(C.MODULES.filter((m) => m.subject === 'speak').map((m) => C.loadModule('speak', m.id, 'nl')));
  const have = JSON.stringify(course.glossary(mods));
  for (const l of text.lessons) for (const x of l.terms) assert.ok(!have.includes(x.def), x.term);
});

test('hidden: the Speaking map and home show the place as still to come, nothing to tap', { skip }, () => {
  for (const s of Object.values(STATES)) {
    for (const layout of [null, 'phone']) {
      const svg = mapSvg(mapFor('speak'), { lang: 'nl', layout, interactive: true, progress: mapProgress(s, 'speak', mapFor('speak'), translator('nl')) });
      const place = svg.match(new RegExp(`<g class="map-place[^"]*"[^>]*data-module="${ID}"[^>]*>`))[0];
      assert.match(place, /map-place coming/);
      assert.doesNotMatch(place, /tabindex|role="button"/);
    }
    const root = document.createElement('div');
    root.append(...[courseHome(app(s), 'speak')].flat().filter((x) => x && typeof x === 'object'));
    assert.ok(root.textContent.includes(META.title.nl), 'the place itself is listed');
    for (const l of text.lessons) assert.ok(!root.textContent.includes(l.title), l.title);
  }
});

test('hidden: a remembered or typed way in ends at home, whatever is stored', { skip }, async () => {
  const s = STATES['progress from a newer version'];
  const visit = { subject: 'speak', moduleId: ID, lessonId: IDS[0], partId: 'say', guesses: [], pending: true, done: false, ts: NOW };
  assert.equal(lessonTarget(visit, C.MODULES), null);
  assert.equal(resumeTarget(setVisit(s, visit), NOW, C.MODULES), null);
  const module = []; renderModule(app(s, module), { subject: 'speak', moduleId: ID }, document.createElement('div'));
  assert.deepEqual(module, [['subject', 'speak']]);
  const piece = []; renderPiece(app(s, piece), { subject: 'speak', moduleId: ID }, document.createElement('div'));
  assert.deepEqual(piece, [['go', 'home']]);
  assert.equal(spokenRow(app(s), META), null);
  const root = document.createElement('div');
  renderLesson(app(s), { subject: 'speak', moduleId: ID, lessonId: IDS[0] }, root);
  await new Promise((r) => setTimeout(r, 5));
  assert.ok(!root.textContent.includes(text.lessons[0].title));
});
