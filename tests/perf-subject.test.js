// Perf id migration, release 0, Task 14: the fourth subject is wired in (shown since wiring F2).
import { test } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
const { defaultState, load, save } = await import('../src/core/storage.js');
const { shownSubjects, loadModule, lessonTotal, isComing, MODULES, FIELDS, SUBJECTS, TRACKS } = await import('../src/content/courses/index.js');
const { homeSubject, startCards } = await import('../src/core/today.js');
const { subjectBar, shownTabs } = await import('../src/ui/subjectbar.js');
const { tourModel } = await import('../src/core/tour.js');
const { translator, STRINGS } = await import('../src/i18n.js');
const { checkLesson } = await import('../src/content/courses/validate.js');
const { wavesAt, modulesAt } = await import('./fixtures/perf-waves-synthetic.js');
const { BEFORE, mem } = await import('./fixtures/perf-gen.js');
const nl = (await import('../src/content/prompts.nl.js')).default;
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const load1 = (s) => { const b = mem(); save(b, s); return load(b, modulesAt(1), wavesAt(1)); };
const TODAY = BEFORE.today, NOW = BEFORE.now;

test('Task 14: shown subjects come from course modules only', () => {
  assert.deepEqual(SUBJECTS, ['eng', 'pm', 'speak', 'perf']);
  assert.deepEqual(TRACKS.perf, ['direction', 'data', 'people']);
  assert.deepEqual(shownSubjects(), ['eng', 'pm', 'speak', 'perf']);
  assert.deepEqual(shownSubjects(modulesAt(1)), ['pm', 'perf']);
  assert.equal(homeSubject({ subject: 'perf' }), 'perf');
  assert.equal(homeSubject({ subject: 'perf' }, modulesAt(1)), 'perf');
  assert.equal(homeSubject({ subject: 'speak' }, modulesAt(1)), 'speak');
});

test('Task 14: start cards, tabs and tour show only what is shown', () => {
  assert.deepEqual(startCards(defaultState(), TODAY, nl, 'nl', NOW).map((c) => c.subject), ['speak', 'eng', 'pm', 'perf']);
  const four = startCards(load1(BEFORE.state), BEFORE.today, nl, 'nl', BEFORE.now, modulesAt(1));
  assert.deepEqual(four.map((c) => c.subject), ['speak', 'pm', 'perf']);
  assert.deepEqual(shownTabs().map(([id]) => id), ['speak', 'eng', 'pm', 'perf']);
  assert.deepEqual(shownTabs(modulesAt(1)).map(([id]) => id), ['speak', 'pm', 'perf']);
  const bar = subjectBar({ t: translator('nl'), subject: 'pm', setSubject() {} });
  assert.equal(Array.from(bar.querySelectorAll('.subject-tab')).length, 4);
  assert.deepEqual(tourModel(null).map((s) => s.id), ['speak', 'eng', 'pm', 'perf']);
  assert.deepEqual(tourModel(null, modulesAt(1)).map((s) => s.id), ['speak', 'eng', 'pm', 'perf']);
});

test('Task 14: strings, module folder and openers only for live modules', async () => {
  for (const lang of ['en', 'nl']) for (const key of ['subject_perf', 'welcomeSubject_perf', 'track_direction', 'track_data', 'track_people']) assert.equal(typeof STRINGS[lang][key], 'string');
  assert.equal(STRINGS.en.subject_perf, 'Performance'); assert.equal(STRINGS.nl.subject_perf, 'Prestaties');
  assert.ok((await loadModule('pm', 'eng.flow', 'nl')).lessons.length > 0);
  // Openers are keyed '<moduleId>/<topicId>'; a coming module has none.
  const live = MODULES.filter((m) => m.subject === 'perf' && !isComing(m)).map((m) => m.id);
  for (const key of Object.keys((await import('../src/content/courses/openers.perf.js')).default)) assert.ok(live.includes(key.split('/')[0]), key);
});

test('wiring F2: eight perf modules in three fields, 116 lessons of them from the first release', () => {
  const perf = MODULES.filter((m) => m.subject === 'perf');
  assert.deepEqual(perf.map((m) => [m.id.slice(5), m.track, m.level]), [
    ['goals', 'direction', 1], ['kpis', 'direction', 1], ['data', 'data', 1], ['variation', 'data', 2], ['dashboards', 'data', 2],
    ['rhythm', 'people', 2], ['behaviour', 'people', 3], ['conversation', 'people', 3]]);
  assert.deepEqual(perf.map((m) => (m.comingTopics || []).map((t) => t.id)), [
    [], [], [], [], [], [], [], // perf.data (D2), perf.kpis (W1), perf.goals (W2), perf.variation (W3), perf.dashboards (W4), perf.rhythm (W5) and perf.behaviour (W6) are wired: topics, no coming topics
    ['talk', 'feedback', 'hold']]);
  const data = perf.find((m) => m.id === 'perf.data');
  assert.equal(data.coming, undefined);
  assert.deepEqual(data.topics.map((t) => [t.id, t.levels.length]), [['collect', 4], ['trust', 4], ['source', 4], ['shape', 4]]);
  assert.equal(data.lessons.length, 16);
  const kpis = perf.find((m) => m.id === 'perf.kpis');
  assert.equal(kpis.coming, undefined);
  assert.deepEqual(kpis.topics.map((t) => [t.id, t.levels.length]), [['few', 4], ['lead', 4], ['tree', 4], ['define', 4]]);
  assert.equal(kpis.lessons.length, 16);
  const goals = perf.find((m) => m.id === 'perf.goals');
  assert.equal(goals.coming, undefined);
  assert.deepEqual(goals.topics.map((t) => [t.id, t.levels.length]), [['goal', 4], ['cascade', 4], ['ogsm', 4], ['okr', 4], ['execution', 4]]);
  assert.equal(goals.lessons.length, 20);
  const variation = perf.find((m) => m.id === 'perf.variation');
  assert.equal(variation.coming, undefined);
  assert.deepEqual(variation.topics.map((t) => [t.id, t.levels.length]), [['signal', 4], ['compare', 4], ['decide', 4]]);
  assert.equal(variation.lessons.length, 12);
  const dashboards = perf.find((m) => m.id === 'perf.dashboards');
  assert.equal(dashboards.coming, undefined);
  assert.deepEqual(dashboards.topics.map((t) => [t.id, t.levels.length]), [['decisions', 4], ['charts', 4], ['notation', 4], ['board', 4]]);
  assert.equal(dashboards.lessons.length, 16);
  const rhythm = perf.find((m) => m.id === 'perf.rhythm');
  assert.equal(rhythm.coming, undefined);
  assert.deepEqual(rhythm.topics.map((t) => [t.id, t.levels.length]), [['cadence', 4], ['daystart', 4], ['review', 4]]);
  assert.equal(rhythm.lessons.length, 12);
  const behaviour = perf.find((m) => m.id === 'perf.behaviour');
  assert.equal(behaviour.coming, undefined);
  assert.deepEqual(behaviour.topics.map((t) => [t.id, t.levels.length]), [['target', 4], ['reward', 4], ['red', 4]]);
  assert.equal(behaviour.lessons.length, 12);
  assert.equal(perf.reduce((n, m) => n + lessonTotal(m), 0), 116);
  const fields = FIELDS.filter((f) => f.subject === 'perf');
  assert.deepEqual(fields.map((f) => [f.id, f.title.en, f.title.nl, f.modules, 'film' in f]), [
    ['perf.field.direction', 'Direction', 'Richting', ['perf.goals', 'perf.kpis'], false],
    ['perf.field.data', 'Data and decisions', 'Data en besluiten', ['perf.data', 'perf.variation', 'perf.dashboards'], false],
    ['perf.field.people', 'People and rhythm', 'Mensen en ritme', ['perf.rhythm', 'perf.behaviour', 'perf.conversation'], false]]);
  for (const x of [...perf, ...fields]) for (const lang of ['en', 'nl']) assert.doesNotMatch(x.blurb[lang], /coming|komt nog|binnenkort| - /i, `${x.id} ${lang}`);
});

test('Task 14: the version module and the perf openers are in the SHELL list', () => {
  const shell = src('sw.js');
  assert.ok(shell.includes("'src/core/version.js'") && shell.includes("'src/content/courses/openers.perf.js'"));
});

test('Task 14: a perf lesson needs a pushback like a pm one', () => {
  const lesson = { id: 'perf.x.y', title: 'T', situation: { scene: 'a', ask: 'b', model: 'c', rubric: ['1', '2', '3'] } };
  const problems = (subject) => { const errs = []; checkLesson(lesson, { id: `${subject}.x`, subject, level: 1 }, 'nl', errs); return errs.filter((e) => e.includes('pushback')); };
  assert.ok(problems('pm').length > 0);
  assert.deepEqual(problems('perf'), problems('pm').map((e) => e));
  assert.equal(problems('eng').length, 0);
});

test('Task 14: realweek and the guide treat perf as a course subject', () => {
  assert.match(src('src/ui/realweek.js'), /shownSubjects/);
  assert.match(src('src/ui/flairui.js'), /subject === 'pm' \|\| subject === 'perf'/);
});
