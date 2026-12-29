// World knowledge, the fifth subject: on the subject bar since it opened, with How things work, Earth and map, Money, Power and politics and How we got here written and one module to come.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState, load, save, cleanTitles } = await import('../src/core/storage.js');
const { mergeStates, syncable } = await import('../src/core/sync.js');
const { ALL_SUBJECTS, SUBJECT_BAR, TRACKS, MODULES, FIELDS, shownSubjects, loadModule, loadOpeners, loadIntroTexts, lessonTotal, isComing, subjectOf, moduleOf } = await import('../src/content/courses/index.js');
const today = await import('../src/core/today.js');
const { homeSubject } = today;
const { shownTabs, SUBJECT_TABS } = await import('../src/ui/subjectbar.js');
const { tourModel } = await import('../src/core/tour.js');
const { awardFlair, newTitles, newMedals, SUBJECTS_TITLED } = await import('../src/core/flair.js');
const { dueFor } = await import('../src/ui/flairui.js');
const { STRINGS } = await import('../src/i18n.js');
const nl = (await import('../src/content/prompts.nl.js')).default;
const { mem } = await import('./fixtures/perf-gen.js');

const reload = (s) => { const b = mem(); save(b, s); return load(b); };
const world = MODULES.filter((m) => m.subject === 'world');
// The bar without it, for the rules that keep a subject off the screen (the next one to come starts that way).
const SHUT_BAR = SUBJECT_BAR.filter((s) => s !== 'world');

test('one list of subjects, and World knowledge is on the screen, last', () => {
  assert.deepEqual(ALL_SUBJECTS, ['eng', 'pm', 'speak', 'perf', 'world']);
  assert.deepEqual(SUBJECT_BAR, ['speak', 'eng', 'pm', 'perf', 'world']);
  assert.equal(SUBJECTS_TITLED, ALL_SUBJECTS);
  assert.deepEqual(Object.keys(defaultState().courses), ALL_SUBJECTS);
});

test('no other file in the app keeps its own list of the subjects', () => {
  const dir = new URL('../src/', import.meta.url);
  const files = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.js')).map((f) => [f.replaceAll('\\', '/'), fs.readFileSync(new URL(f, dir), 'utf8')]);
  // two subjects side by side is already a list; badges.js: the full-moon badge is about Engineering and Projects only
  const list = files.filter(([, s]) => /\[\s*'(speak|eng|pm|perf|world)'\s*,\s*'(speak|eng|pm|perf|world)'/.test(s)).map(([f]) => f);
  assert.deepEqual(list.sort(), ['content/courses/index.js', 'core/badges.js']);
  // a condition that names them one by one is a list too
  const chain = files.filter(([, s]) => /=== '(eng|pm|perf|world)' \|\| \w+(?:\.\w+)? === '(eng|pm|perf|world)'/.test(s)).map(([f]) => f);
  assert.deepEqual(chain.sort(), ['content/courses/validate.js', 'core/tour.js'], 'validate: which subjects need a pushback; tour: the two that are always listed');
});

const WRITTEN = ['world.how', 'world.earth', 'world.money', 'world.power', 'world.history'];
// Power and politics has a fifth topic (war then and now), the others four.
const TOPICS = { 'world.power': 5 };

test('How things work, Earth and map, Money, Power and History are written, the last one is coming, four lessons to each topic', () => {
  assert.deepEqual(world.map((m) => m.id), ['how', 'earth', 'money', 'power', 'history', 'business'].map((x) => `world.${x}`));
  for (const m of world) {
    if (WRITTEN.includes(m.id)) {
      assert.ok(!isComing(m) && !m.comingTopics);
      assert.equal(m.topics.length, TOPICS[m.id] || 4);
      assert.equal(m.lessons.length, 4 * m.topics.length);
      assert.match(m.checkBy, /^\d{4}-\d{2}-\d{2}$/);
    } else {
      assert.ok(isComing(m), m.id);
      assert.equal(m.comingTopics.length, 4, m.id);
      assert.deepEqual([m.topics, m.lessons, m.questions], [[], [], {}], m.id);
    }
    assert.ok(TRACKS.world.includes(m.track), m.id);
    for (const lang of ['nl', 'en']) assert.ok(m.title[lang] && m.blurb[lang] && STRINGS[lang][`track_${m.track}`], `${m.id} ${lang}`);
  }
  assert.equal(world.reduce((n, m) => n + lessonTotal(m), 0), 100);
  const fields = FIELDS.filter((f) => f.subject === 'world');
  assert.deepEqual(fields.flatMap((f) => f.modules).sort(), world.map((m) => m.id).sort());
  for (const lang of ['nl', 'en']) {
    assert.equal(STRINGS[lang].subject_world, lang === 'nl' ? 'Wereldkennis' : 'World knowledge');
    assert.ok(STRINGS[lang].welcomeSubject_world);
  }
});

// The order of design 2026-12-18 section 2.3.
test('Earth and map has its four topics in the order of the design', () => {
  const e = world.find((m) => m.id === 'world.earth');
  assert.deepEqual(e.topics.map((t) => [t.id, t.title.nl, t.title.en]), [
    ['map', 'De kaart', 'The map'],
    ['climate', 'Klimaat', 'Climate'],
    ['resources', 'Grondstoffen en water', 'Raw materials and water'],
    ['people', 'Mensen en steden', 'People and cities'],
  ]);
  assert.deepEqual(e.lessons, e.topics.flatMap((t) => t.levels));
});

test('Power and politics has its five topics in the order of the design, war then and now last', () => {
  const p = world.find((m) => m.id === 'world.power');
  assert.deepEqual(p.topics.map((t) => [t.id, t.title.nl, t.title.en]), [
    ['netherlands', 'Nederland bestuurd', 'Governing the Netherlands'],
    ['eu', 'De Europese Unie', 'The European Union'],
    ['systems', 'Staatsvormen en verkiezingen', 'Forms of government and elections'],
    ['order', 'Internationale orde en conflict', 'World order and conflict'],
    ['conflict', 'Oorlog toen en nu', 'War then and now'],
  ]);
  assert.deepEqual(p.lessons, p.topics.flatMap((t) => t.levels));
});

// Design 2026-12-23 (world history), written after Power and politics: it stands after that module, in the zone Money, power and business.
test('history has its four topics and stands after Power and politics, in the second zone', () => {
  const h = world.find((m) => m.id === 'world.history');
  assert.deepEqual(h.topics.map((t) => [t.id, t.title.nl, t.title.en]), [
    ['accel', 'De grote versnelling', 'The great acceleration'],
    ['empire', 'Rijken en hun einde', 'Empires and their end'],
    ['wars', 'Twee wereldoorlogen', 'Two world wars'],
    ['coldwar', 'Koude Oorlog en daarna', 'The Cold War and after'],
  ]);
  assert.deepEqual(h.lessons, h.topics.flatMap((t) => t.levels));
  assert.equal(h.track, 'society');
  assert.deepEqual(FIELDS.find((f) => f.id === 'world.field.society').modules, ['world.money', 'world.power', 'world.history', 'world.business']);
  assert.deepEqual(FIELDS.find((f) => f.id === 'world.field.works').modules, ['world.how', 'world.earth']);
});

test('a coming world module loads empty, the openers are of the written modules only, and each has an intro text', async () => {
  assert.deepEqual(await loadModule('world', 'world.business', 'nl'), { lessons: [] });
  for (const id of WRITTEN) for (const lang of ['nl', 'en']) assert.equal((await loadModule('world', id, lang)).lessons.length, 4 * (TOPICS[id] || 4), `${id} ${lang}`);
  assert.deepEqual(Object.keys(await loadOpeners('world')).sort(), [...['debt', 'growth', 'inflation', 'trade'].map((t) => `world.money/${t}`), ...['fire', 'weather', 'body', 'chips'].map((t) => `world.how/${t}`), ...['map', 'climate', 'resources', 'people'].map((t) => `world.earth/${t}`), ...['netherlands', 'eu', 'systems', 'order', 'conflict'].map((t) => `world.power/${t}`), ...['accel', 'empire', 'wars', 'coldwar'].map((t) => `world.history/${t}`)].sort());
  const texts = await loadIntroTexts();
  for (const m of world) for (const lang of ['nl', 'en']) assert.equal(texts[m.id][lang].length, 2, `${m.id} ${lang}`);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['maps/world.js', 'openers.world.js', 'world/money.nl.js', 'world/money.en.js', 'pictures/world.money.js', 'world/how.nl.js', 'world/how.en.js', 'models/world.how.js', 'banks/world.how.nl.js', 'banks/world.how.en.js', 'banks/world.how.blueprint.js', 'world/earth.nl.js', 'world/earth.en.js', 'world/power.nl.js', 'world/power.en.js', 'banks/world.power.nl.js', 'banks/world.power.en.js', 'banks/world.power.blueprint.js', 'world/history.nl.js', 'world/history.en.js', 'banks/world.history.nl.js', 'banks/world.history.en.js', 'banks/world.history.blueprint.js', 'pictures/world.history.js']) assert.ok(sw.includes(`'src/content/courses/${f}'`), f);
});

test('it is on screen: bar, start screen, tour, shown subjects and a remembered choice', () => {
  assert.deepEqual(shownSubjects(), ['eng', 'pm', 'speak', 'perf', 'world']);
  assert.deepEqual(shownTabs().at(-1), ['world', 'globe']);
  assert.deepEqual(SUBJECT_TABS.at(-1), ['world', 'globe']);
  assert.equal(today.SUBJECTS.at(-1), 'world');
  assert.deepEqual(tourModel(null).at(-1), { id: 'world', modules: 6, lessons: 84, films: null, drills: 0, hasMap: true, firstModule: 'world.how' });
  assert.equal(homeSubject({ subject: 'world' }), 'world');
});

test('what waits in a subject that is not on screen is not in the total of the start screen', () => {
  // a box of a lesson this version has, filed under a subject that is not on the bar: he could never open it
  const m = MODULES.find((x) => x.subject === 'perf' && x.lessons.length);
  const id = m.lessons[0];
  const box = (subject) => ({ box: 1, due: '2020-01-01', lesson: id, subject, lang: 'nl' });
  const own = MODULES.find((x) => x.id === 'world.money').lessons[0];
  const app = (subject, lesson = id) => ({ state: { ...defaultState(), courseReviews: { [`nl|${lesson}#r0`]: { ...box(subject), lesson } } }, lang: 'nl', t: (k) => k, today: () => '2026-12-23', dueReviews: () => [] });
  assert.equal(dueFor(app('perf'), 'start'), 1);
  assert.equal(dueFor(app('perf'), 'start', ['speak', 'eng', 'pm']), 0);
  assert.equal(dueFor(app('world', own), 'start'), 1);
  assert.equal(dueFor(app('world', own), 'start', SHUT_BAR), 0);
});

// No painting of World knowledge exists yet: it stands on the app's mountain, the header whole and a crop in the circle.
test('without its paintings the subject shows the mountain, and the round picture is stored offline', async () => {
  const scenes = await import('../src/core/scenes.js');
  assert.equal(scenes.sceneFor('world.money', 'world.money.burden'), scenes.FALLBACK_SCENE);
  assert.equal(scenes.sceneFor('world', null), scenes.FALLBACK_SCENE);
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of Object.values(scenes.SUBJECT_PICTURES)) {
    assert.ok(fs.statSync(new URL(`../${f}`, import.meta.url)).size < 12 * 1024, f);
    assert.ok(sw.includes(`'${f}'`), f);
  }
});

// The count of subjects is written out in two sentences.
test('the welcome and tour lines count as many subjects as the bar has', () => {
  const word = { en: ['Four', 'Five', 'Six'], nl: ['Vier', 'Vijf', 'Zes'] };
  for (const lang of ['nl', 'en']) for (const k of ['welcome1Title', 'tourIntro']) assert.ok(STRINGS[lang][k].startsWith(`${word[lang][SUBJECT_BAR.length - 4]} `), `${lang} ${k}`);
});

test('every zone of the World map has a colour, on the map and on the tour', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  for (const z of ['works', 'society']) {
    assert.match(css, new RegExp(`\\.course-world \\.z-${z} \\{ --zone:`), `map ${z}`);
    assert.match(css, new RegExp(`\\.zd-${z}\\b[^{]*\\{ --zone:`), `tour ${z}`);
  }
});

// While modules are still to come, the line under the name promises only what is open and says that more follows.
test('the line of World knowledge on the welcome and the tour names what is open and says more is coming', () => {
  if (!world.some(isComing)) return;
  assert.match(STRINGS.nl.welcomeSubject_world, /hoe dingen werken.*kaart.*klimaat.*geld.*macht, politiek en geschiedenis.*Er komt meer/i);
  assert.match(STRINGS.en.welcomeSubject_world, /how things work.*map.*climate.*money.*power, politics and history.*More is coming/i);
  for (const lang of ['nl', 'en']) assert.doesNotMatch(STRINGS[lang].welcomeSubject_world, /bedrijven|companies|plekken|places/i);
});

test('every subject on the bar has its icon, its name and its words; a picture where this version has pictures', async () => {
  const scenes = await import('../src/core/scenes.js');
  for (const [id, icon] of shownTabs()) {
    assert.ok(icon, id);
    for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang][`subject_${id}`] && STRINGS[lang][`welcomeSubject_${id}`], `${lang} ${id}`);
    for (const table of ['SUBJECT_PICTURES', 'SUBJECT_SCENES']) if (scenes[table]) assert.ok(Object.hasOwn(scenes[table], id), `${table} ${id}`);
  }
});

test('one switch decides it: the bar list says whether and where it shows', () => {
  assert.deepEqual(shownSubjects(MODULES, SHUT_BAR), ['eng', 'pm', 'speak', 'perf']);
  assert.ok(!shownTabs(MODULES, SHUT_BAR).some(([id]) => id === 'world'));
  assert.deepEqual(shownTabs(MODULES, ['world', ...SHUT_BAR])[0], ['world', 'globe']);
});

test('storage keeps the world record, title, remembered subject and plan draft, cleaned by shape', () => {
  const s = defaultState();
  s.courses.world = { ...s.courses.world, lessons: { 'world.money.inflation': { read: 1, passed: 2 } }, medals: { 'world.money': { tier: 'bronze', ts: 3 }, bad: 'x' }, sessions: 'junk', title: { rank: 2, ts: 4, extra: 1 } };
  s.ui = { subject: 'world', planDraft: { subject: 'world', lessonId: 'world.money.inflation', text: 'ask' } };
  const back = reload(s);
  assert.deepEqual(back.courses.world.lessons, s.courses.world.lessons);
  assert.deepEqual(back.courses.world.medals, { 'world.money': { tier: 'bronze', ts: 3 } });
  assert.deepEqual(back.courses.world.sessions, []);
  assert.deepEqual(back.courses.world.title, { rank: 2, ts: 4 });
  assert.equal(back.ui.subject, 'world');
  assert.equal(back.ui.planDraft.subject, 'world');
  assert.deepEqual(cleanTitles({ world: { rank: 1, ts: 1 } }), { world: { rank: 1, ts: 1 } });
  assert.deepEqual(cleanTitles({ world: { rank: 9, ts: 1 } }), {});
});

test('a world title is also kept inside courses.world, and comes back from there', () => {
  const s = defaultState();
  s.titles = { world: { rank: 2, ts: 7 } };
  const a = reload(s);
  assert.deepEqual(a.courses.world.title, { rank: 2, ts: 7 });
  // the titles entry gone (an app without World knowledge cleaned it away): the course copy restores it
  const cloud = syncable(a);
  delete cloud.titles.world;
  assert.deepEqual(mergeStates(reload(defaultState()), cloud).titles.world, { rank: 2, ts: 7 });
  // nothing is written for a subject without a title
  assert.equal('title' in reload(defaultState()).courses.world, false);
});

// What opening may and may not do by itself: the written modules can be picked for My real week; nothing is earned,
// and no module still to come appears in any list.
test('opening it adds the written modules to the lists and gives nothing away', async () => {
  const { pickableModules } = await import('../src/core/realweek.js');
  const { newBadges } = await import('../src/core/badges.js');
  const { newLookBacks } = await import('../src/core/lookback.js');
  const fresh = defaultState();
  assert.deepEqual(shownSubjects().flatMap((s) => pickableModules(s)).filter((m) => m.subject === 'world').map((m) => m.id), WRITTEN);
  assert.doesNotMatch(JSON.stringify(awardFlair(fresh, 1)), /"world\.|"tier"/);
  assert.deepEqual(newBadges(fresh, 1), []);
  assert.doesNotMatch(JSON.stringify(newLookBacks(fresh)), /world\./);
});

// "I know this already" writes to the record and to spaced review, so it is closed in the rules, not only on screen.
test('"I know this already" is open for the written modules, closed for a subject off the bar and for a module to come', async () => {
  const { checkOpen, applyCheck } = await import('../src/core/levelcheck.js');
  for (const id of WRITTEN) assert.equal(checkOpen(defaultState(), MODULES.find((m) => m.id === id), 1), true, id);
  const meta = MODULES.find((m) => m.id === 'world.money');
  assert.equal(checkOpen(defaultState(), meta, 1, SHUT_BAR), false);
  for (const m of world.filter(isComing)) assert.equal(checkOpen(defaultState(), m, 1), false, m.id);
  const lesson = (await loadModule('world', 'world.money', 'nl')).lessons[0];
  const questions = lesson.recall.map((q) => ({ ...q, topic: 'inflation', lessonId: lesson.id }));
  const results = Object.fromEntries(questions.map((q) => [q.id, true]));
  assert.ok(applyCheck(defaultState(), { subject: 'world', meta, level: 1, questions, results, lang: 'nl' }, '2026-12-23', 1));
});

// Opening changes nobody's next step: not for a new learner, and not for one in a running module of another subject.
// World knowledge is offered once it is the subject he worked in: the lesson he left, else the next by level, as in
// Engineering and Projects (the Basis of every module before any Werkkennis). Never a module still to come.
test('the start screen keeps the next step of an existing learner; World knowledge comes when he works there', async () => {
  const { startNext } = await import('../src/core/today.js');
  const now = Date.parse('2026-12-23T12:00:00Z');
  const run = (state) => { const { prompt, ...n } = startNext(state, '2026-12-23', nl, 'nl', now); return n; };
  const without = MODULES.filter((m) => m.subject !== 'world');
  const inCourse = (subject, id) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { lessons: { [id]: { read: now - 1000 } }, sessions: [{ day: '2026-12-23', kind: 'lesson', ts: now - 500 }] } } });
  const states = [defaultState(), inCourse('eng', 'eng.flow.takt'), inCourse('pm', 'pm.plan.wbs'), inCourse('perf', 'perf.data.record'),
    { ...defaultState(), history: [{ drill: 'minute', ts: now - 1000, metrics: {} }] }];
  for (const state of states) {
    const { prompt, ...before } = startNext(state, '2026-12-23', nl, 'nl', now, without);
    assert.deepEqual(run(state), before);
    assert.notEqual(before.subject, 'world');
  }
  const at = (n) => [n.subject, n.moduleId, n.lessonId];
  // halfway a lesson of Money: that lesson, also now a module stands before it
  const left = inCourse('world', 'world.money.money');
  left.courses.world.lessons['world.money.money'] = { opened: now - 1000, parts: { use: { ts: now - 900, ok: true } } };
  assert.deepEqual(at(run(left)), ['world', 'world.money', 'world.money.money']);
  // a lesson of Money done: the first Basis lesson of the subject
  const done = inCourse('world', 'world.money.money');
  done.courses.world.lessons['world.money.money'] = { opened: now - 2000, read: now - 1000, passed: now - 900 };
  assert.deepEqual(at(run(done)), ['world', 'world.how', 'world.how.burn']);
  // the Money module itself goes on where he was
  const { nextLesson } = await import('../src/core/course.js');
  assert.equal(nextLesson(done, MODULES.find((m) => m.id === 'world.money')), 'world.money.loan');
});

test('opening changes no level, medal, title, badge or streak of an existing learner', async () => {
  const { newBadges } = await import('../src/core/badges.js');
  const speakFx = JSON.parse(fs.readFileSync(new URL('./fixtures/v19-state-before-speak-modules.json', import.meta.url), 'utf8')).state;
  const { BEFORE } = await import('./fixtures/perf-gen.js');
  const without = MODULES.filter((m) => m.subject !== 'world');
  for (const st of [speakFx, BEFORE.state]) {
    const s = load({ getItem: () => JSON.stringify(st), setItem() {} });
    const strip = (r) => ({ ...r, state: undefined });
    assert.deepEqual(strip(awardFlair(s, 5)), strip(awardFlair(s, 5, without)));
    assert.deepEqual(awardFlair(s, 5).state, awardFlair(s, 5, without).state);
    assert.deepEqual(newBadges(s, 5), newBadges(s, 5, { modules: without }));
  }
});

// How things work, Earth and map, Power and politics and History came after Money: what somebody earned in Money stays as it is, to the last field.
for (const opened of ['world.how', 'world.earth', 'world.power', 'world.history']) test(`a learner who did Money keeps his record, medals, title, badges and reviews when ${opened} opens`, async () => {
  const { newBadges } = await import('../src/core/badges.js');
  const before = MODULES.map((m) => (m.id === opened ? { ...m, coming: true, topics: [], lessons: [], questions: {}, parts: undefined } : m));
  const money = MODULES.find((m) => m.id === 'world.money');
  for (const count of [1, 4, 8, 16]) {
    const s = defaultState();
    for (const id of money.lessons.slice(0, count)) {
      s.courses.world.lessons[id] = { opened: 1, read: 2, passed: 3, parts: Object.fromEntries(money.parts[id].map((p) => [p, { ts: 2, ok: true }])) };
      s.courseReviews[`nl|${id}#r0`] = { box: 5, due: '2027-01-01', lesson: id, subject: 'world', lang: 'nl' };
    }
    const earned = reload(awardFlair(s, 5, before).state);
    const after = awardFlair(earned, 6);
    assert.deepEqual(after.state.courses, earned.courses, `${count}: record and medals`);
    assert.deepEqual(after.state.titles, earned.titles, `${count}: title`);
    assert.deepEqual(after.state.courseReviews, earned.courseReviews, `${count}: reviews`);
    assert.deepEqual(newBadges(earned, 6), newBadges(earned, 6, { modules: before }), `${count}: badges`);
  }
});

test('a coming subject earns no title or medal, and a world id names its subject', () => {
  assert.deepEqual(newMedals(defaultState(), 'world'), []);
  assert.ok(!newTitles(defaultState(), 1).some((t) => t.subject === 'world'));
  assert.ok(!awardFlair(defaultState(), 1).titles.some((t) => t.subject === 'world'));
  assert.equal(subjectOf('world.now.d20261228#r2'), 'world');
  assert.equal(moduleOf('world.now.d20261228#r2'), 'world.now');
});

test('subject names that reach a prototype are never read as a subject', () => {
  const hostile = '{"xp":1,"history":[],"ui":{"subject":"constructor","planDraft":{"subject":"__proto__","lessonId":"a.b.c","text":"x"}},'
    + '"titles":{"__proto__":{"rank":2,"ts":1},"constructor":{"rank":2,"ts":1}},'
    + '"courses":{"__proto__":{"lessons":{"world.money.x":{"passed":1}},"title":{"rank":4,"ts":1}},"constructor":{"lessons":{}},"world":{"__proto__":{"title":{"rank":4,"ts":1}},"title":{"rank":"<b>","ts":1}}}}';
  const s = load({ getItem: () => hostile, setItem() {} });
  assert.deepEqual(Object.keys(s.courses), ALL_SUBJECTS);
  assert.deepEqual(s.titles, {});
  assert.deepEqual(s.courses.world.lessons, {});
  assert.equal('title' in s.courses.world, false);
  assert.equal('subject' in s.ui || 'planDraft' in s.ui, false);
  const m = mergeStates(defaultState(), JSON.parse(hostile));
  assert.deepEqual(Object.keys(m.courses).sort(), [...ALL_SUBJECTS].sort());
  assert.deepEqual(m.titles, {});
  assert.equal(m.courses.world.title, undefined);
  for (const x of [s, m]) for (const o of [x.courses, x.courses.world, x.titles]) assert.equal(Object.getPrototypeOf(o), Object.prototype);
  assert.equal(homeSubject({ subject: '__proto__' }), 'start');
  assert.equal(homeSubject({ subject: ['world'] }), 'start');
});
