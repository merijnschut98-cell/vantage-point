// Every chart a live module asks about is there to be drawn, and the picture file works offline (perf wiring, F7).
// The bank test and the validator read the same files; this one covers lessons and banks together for every
// module that is not coming, so a wired module with a missing picture file or SHELL line cannot pass.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODULES, loadModule, loadBank, loadPictures } from '../src/content/courses/index.js';
import { hasChart } from '../src/core/chart.js';
import { CHARTS } from './fixtures/charts.js';

const LANGS = ['nl', 'en'];
const swText = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const SHELL = new Set([...swText.split('const SHELL')[1].split('];')[0].matchAll(/'([^']+)'/g)].map((m) => m[1].replace(/^\.\//, '')));
const pictureFile = (id) => `src/content/courses/pictures/${id}.js`;

// lessons and items: everything of one module in both languages. pictures: its picture file, or null.
function chartProblems(id, lessons, items, pictures, shell = SHELL) {
  const questions = [
    ...lessons.flatMap((l) => ['pre', 'recall', 'practice'].flatMap((k) => (l[k] || []).map((q, i) => ({ q, at: `${l.id} ${k} ${i}` })))),
    ...items.map((q) => ({ q, at: `${id} bank ${q.id}` })),
  ];
  const charts = questions.filter(({ q }) => hasChart(q));
  const out = charts.filter(({ q }) => ((pictures || {})[q.chart] || {}).kind !== 'chart').map(({ q, at }) => `${at}: no chart ${q.chart}`);
  const uses = charts.length || lessons.some((l) => (l.pictures || []).length);
  if (uses && !shell.has(pictureFile(id))) out.push(`${id}: ${pictureFile(id)} is not in SHELL`);
  return out;
}

test('every chart of a live module is a chart in its picture file, and that file is in the shell', async () => {
  const problems = [];
  let pictured = 0;
  for (const m of MODULES.filter((x) => x.coming !== true)) {
    const lessons = (await Promise.all(LANGS.map(async (l) => (await loadModule(m.subject, m.id, l)).lessons))).flat();
    const items = (await Promise.all(LANGS.map(async (l) => ((await loadBank(m.id, l)) || { items: [] }).items))).flat();
    const pictures = fs.existsSync(new URL(`../${pictureFile(m.id)}`, import.meta.url)) ? await loadPictures(m.id) : null;
    if (lessons.some((l) => (l.pictures || []).length)) pictured += 1;
    problems.push(...chartProblems(m.id, lessons, items, pictures));
  }
  assert.ok(pictured > 0, 'the pictured modules were looked at');
  assert.deepEqual(problems, []);
});

test('a missing chart and a picture file outside the shell are reported', () => {
  const lesson = { id: 'm.x.a', practice: [{ q: 'x', chart: 'm.x.cut' }] };
  const shell = new Set([pictureFile('m.x')]);
  assert.deepEqual(chartProblems('m.x', [lesson], [], { 'm.x.cut': CHARTS.mislead }, shell), []);
  assert.deepEqual(chartProblems('m.x', [lesson], [], {}, shell), ['m.x.a practice 0: no chart m.x.cut']);
  assert.deepEqual(chartProblems('m.x', [], [{ id: 'b1', chart: 'm.x.t' }], { 'm.x.t': { kind: 'table' } }, shell), ['m.x bank b1: no chart m.x.t']);
  assert.deepEqual(chartProblems('m.x', [{ id: 'm.x.a', pictures: [{ id: 'm.x.p' }] }], [], {}, new Set()), [`m.x: ${pictureFile('m.x')} is not in SHELL`]);
});

test('perf.dashboards: English names of months start with a capital, in every chart and in the lesson texts', async () => {
  const low = /\b(jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)\b/;
  const found = [];
  const walk = (o, at) => {
    if (typeof o === 'string') { if (low.test(o)) found.push(`${at}: ${o.slice(0, 60)}`); } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'nl') walk(v, `${at}.${k}`);
  };
  walk((await import('../src/content/courses/pictures/perf.dashboards.js')).default, 'pictures');
  walk((await import('../src/content/courses/perf/dashboards.en.js')).default, 'lessons');
  walk((await import('../src/content/courses/banks/perf.dashboards.en.js')).default, 'bank');
  assert.deepEqual(found, []);
});
