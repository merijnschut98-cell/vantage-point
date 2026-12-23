// Perf id migration, release 0, Task 14: the fourth subject is wired in (shown since wiring F2); the version line.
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
const { versionName } = await import('../src/core/version.js');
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
    ['goal', 'cascade', 'ogsm', 'okr', 'execution'], ['few', 'lead', 'tree', 'define'], ['collect', 'trust', 'source', 'shape'],
    ['signal', 'compare', 'decide'], ['decisions', 'charts', 'notation', 'board'], ['cadence', 'daystart', 'review'],
    ['target', 'reward', 'red'], ['talk', 'feedback', 'hold']]);
  assert.equal(perf.reduce((n, m) => n + lessonTotal(m), 0), 116);
  const fields = FIELDS.filter((f) => f.subject === 'perf');
  assert.deepEqual(fields.map((f) => [f.id, f.title.en, f.title.nl, f.modules, 'film' in f]), [
    ['perf.field.direction', 'Direction', 'Richting', ['perf.goals', 'perf.kpis'], false],
    ['perf.field.data', 'Data and decisions', 'Data en besluiten', ['perf.data', 'perf.variation', 'perf.dashboards'], false],
    ['perf.field.people', 'People and rhythm', 'Mensen en ritme', ['perf.rhythm', 'perf.behaviour', 'perf.conversation'], false]]);
  for (const x of [...perf, ...fields]) for (const lang of ['en', 'nl']) assert.doesNotMatch(x.blurb[lang], /coming|komt nog|binnenkort| - /i, `${x.id} ${lang}`);
});

test('Task 14: the version line shows the CACHE name and nothing else', () => {
  const CACHE = /const CACHE = '([^']+)'/.exec(src('sw.js'))[1];
  assert.equal(versionName([CACHE, 'spraakwater-meta', 'vantage-films']), CACHE);
  assert.equal(versionName(['vantage-point-v748', 'vantage-point-v747']), 'vantage-point-v747');
  for (const keys of [[], null, 'vantage-point-v747', ['<img src=x onerror=alert(1)>', 'vantage-point-v1<script>', 'user@example.com', 'vantage-point-v1234567']]) assert.equal(versionName(keys), '');
  const st = src('src/ui/settings.js');
  assert.match(st, /version-line/); assert.match(st, /textContent = versionName\(/); assert.doesNotMatch(st, /(html|trustedSvg):[^\n]*version/i);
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

// Smoke "changing a setting keeps the scroll position": a redraw of Settings keeps scrollY, so the line must hold
// its height from the first frame; filling it later may not grow the page (it did by one line: a 49 px jump).
test('Task 14: the version line holds its place before and after the async fill', async () => {
  const { renderSettings } = await import('../src/ui/settings.js');
  const t = translator('nl');
  const app = { t, lang: 'nl', state: defaultState(), today: () => TODAY, go() {}, toast() {}, setState(s) { this.state = s; }, updateSettings() {} };
  const had = Object.getOwnPropertyDescriptor(globalThis, 'caches');
  const draw = async (keys) => {
    globalThis.caches = { keys: async () => keys };
    const root = document.createElement('div');
    renderSettings(app, {}, root);
    const line = root.querySelector('.version-line');
    // Before the fill: in the layout, one line high (a no-break space), not shown.
    assert.ok(line && !line.hidden, 'the line is in the layout from the first frame');
    assert.equal(line.textContent, '\u00a0');
    assert.ok(line.classList.contains('version-empty'));
    for (let i = 0; i < 5; i++) await Promise.resolve();
    return line;
  };
  try {
    const shown = await draw(['vantage-point-v754', 'spraakwater-meta']);
    assert.equal(shown.textContent, 'vantage-point-v754'); assert.ok(!shown.hidden && !shown.classList.contains('version-empty'));
    const none = await draw(['spraakwater-meta']);
    assert.equal(none.textContent, '\u00a0'); assert.ok(!none.hidden && none.classList.contains('version-empty'));
  } finally {
    if (had) Object.defineProperty(globalThis, 'caches', had); else delete globalThis.caches;
  }
  assert.match(src('styles.css'), /\.version-line\.version-empty\s*\{\s*visibility:\s*hidden;?\s*\}/);
});
