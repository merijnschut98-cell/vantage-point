// Perf wiring D2: the assembler (scripts/perfwire.mjs) builds a module's app files from its drafts. Eight modules are
// wired with it, so every way it could lose or double content has to stop it. Run on a made-up draft folder.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { TABLE, loadDrafts, assemble, withoutDraftNote } from '../scripts/perfwire.mjs';
import { MODULES } from '../src/content/courses/index.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const ID = 'perf.demo';
const SPEC = {
  track: 'data', level: 1, files: ['one', 'two'], pictures: ['one.pictures', 'bank.pictures'],
  topics: [
    ['one', 'One', 'Een', ['a', 'b', 'c', 'd']],
    ['two', 'Two', 'Twee', ['e', 'f', 'g', 'h']],
  ],
};
const DRAFTS = await loadDrafts(SPEC, path.join(ROOT, 'tests/fixtures/perfwire', ID));
const IDS = 'abcdefgh'.split('').map((n) => `${ID}.${n}`);
const parse = (text) => JSON.parse(text.slice(text.indexOf('export default ') + 15).replace(/;\s*$/, ''));

// A deep copy of the loaded drafts with one thing changed.
const broken = (change) => { const d = structuredClone(DRAFTS); change(d); return d; };
const lessonIn = (d, lang, id) => d.lessons[lang].find((l) => l.lesson.id === id).lesson;
const stops = (change, re, spec = SPEC) => assert.throws(() => assemble(ID, spec, broken(change)), re);

test('perfwire: the lessons come out in topic order and inside a topic in level order', () => {
  const { files } = assemble(ID, SPEC, DRAFTS);
  for (const lang of ['nl', 'en']) {
    const got = parse(files[`src/content/courses/perf/demo.${lang}.js`]).lessons;
    assert.deepEqual(got.map((l) => l.id), IDS);
    assert.deepEqual(got[4], lessonIn(DRAFTS, lang, `${ID}.e`), 'a lesson is passed on unchanged');
  }
});

test('perfwire: the picture file holds every picture and the bank files are byte copies', () => {
  const { files } = assemble(ID, SPEC, DRAFTS);
  assert.deepEqual(Object.keys(parse(files['src/content/courses/pictures/perf.demo.js'])), ['perf.demo.a.table', 'perf.demo.test.dots']);
  for (const f of ['nl', 'en', 'blueprint']) {
    assert.equal(files[`src/content/courses/banks/perf.demo.${f}.js`], fs.readFileSync(path.join(ROOT, `tests/fixtures/perfwire/perf.demo/bank.${f}.js`), 'utf8'));
  }
});

test('perfwire: the shipped bank files drop the "not wired" note of the draft, and nothing else', () => {
  const rest = 'Ids are never reused.\n// DRAFT: not wired into the app stays where it is not the header.\nexport default { items: [] };\n';
  const { files } = assemble(ID, SPEC, broken((d) => {
    d.bank.en = `// Bank perf.demo (English), DRAFT: not wired into the app. ${rest}`;
    d.bank.nl = `// Toetsbank perf.demo (Nederlands), CONCEPT: niet aangesloten op de app. ${rest}`;
    d.bank.blueprint = '// Blueprint perf.demo, DRAFT: what each level tests.\nexport default {};\n';
  }));
  assert.equal(files['src/content/courses/banks/perf.demo.en.js'], `// Bank perf.demo (English). ${rest}`);
  assert.equal(files['src/content/courses/banks/perf.demo.nl.js'], `// Toetsbank perf.demo (Nederlands). ${rest}`);
  assert.equal(files['src/content/courses/banks/perf.demo.blueprint.js'], '// Blueprint perf.demo, DRAFT: what each level tests.\nexport default {};\n');
});

test('perfwire: every draft bank of the eight modules loses its note', () => {
  for (const id of Object.keys(TABLE)) for (const lang of ['nl', 'en']) {
    const text = fs.readFileSync(path.join(ROOT, 'docs/superpowers/content/drafts', id, `bank.${lang}.js`), 'utf8');
    const first = withoutDraftNote(text).split('\n')[0];
    assert.doesNotMatch(first, /DRAFT|CONCEPT|not wired|niet aangesloten/, `${id} ${lang}`);
  }
});

test('perfwire: the report holds the MODULES entry, the part ids, the SHELL lines and the sizes', () => {
  const { files, report } = assemble(ID, SPEC, DRAFTS);
  assert.deepEqual(report.entry, {
    id: ID, subject: 'perf', track: 'data', level: 1,
    topics: [
      { id: 'one', title: { en: 'One', nl: 'Een' }, levels: IDS.slice(0, 4) },
      { id: 'two', title: { en: 'Two', nl: 'Twee' }, levels: IDS.slice(4) },
    ],
    lessons: IDS,
    questions: Object.fromEntries(IDS.map((i) => [i, 2])),
    parts: { 'perf.demo.a': ['first', 'then'], 'perf.demo.h': ['first', 'then'] },
  });
  assert.deepEqual(report.parts, report.entry.parts);
  assert.deepEqual(report.shell, Object.keys(files));
  assert.equal(report.shell.length, 6);
  for (const [name, text] of Object.entries(files)) {
    assert.deepEqual(report.sizes[name], { raw: Buffer.byteLength(text), gzip: gzipSync(text, { level: 6 }).length });
  }
});

test('perfwire: a module without pictures gets no picture file and no SHELL line for one', () => {
  const spec = { ...SPEC, pictures: [] };
  const { files, report } = assemble(ID, spec, broken((d) => { d.pictures = []; }));
  assert.equal(Object.keys(files).some((f) => f.includes('/pictures/')), false);
  assert.equal(report.shell.length, 5);
});

test('perfwire: two runs give the same bytes', async () => {
  const again = await loadDrafts(SPEC, path.join(ROOT, 'tests/fixtures/perfwire', ID));
  assert.deepEqual(assemble(ID, SPEC, again), assemble(ID, SPEC, DRAFTS));
});

test('perfwire stops when nl and en differ', () => {
  stops((d) => { lessonIn(d, 'en', `${ID}.b`).id = `${ID}.z`; }, /nl and en.*lesson ids/);
  stops((d) => { d.lessons.en.reverse(); }, /nl and en.*order/);
  for (const list of ['recall', 'practice', 'pre']) {
    stops((d) => { lessonIn(d, 'en', `${ID}.c`)[list].push({ q: 'x', options: ['1'], answer: '1' }); }, new RegExp(`perf\\.demo\\.c.*number of ${list}`));
    stops((d) => { lessonIn(d, 'en', `${ID}.c`)[list][0].kind = 'gap'; }, new RegExp(`perf\\.demo\\.c.*${list} 0.*kind`));
  }
  stops((d) => { const q = lessonIn(d, 'nl', `${ID}.c`).recall[0]; q.number = 3; }, /perf\.demo\.c.*recall 0.*kind/);
  stops((d) => { lessonIn(d, 'en', `${ID}.a`).parts[1].id = 'later'; }, /perf\.demo\.a.*part ids/);
  stops((d) => { delete lessonIn(d, 'en', `${ID}.a`).parts; }, /perf\.demo\.a.*part ids/);
});

test('perfwire stops when a topic does not list exactly four ids', () => {
  const topics = (change) => ({ ...SPEC, topics: change(structuredClone(SPEC.topics)) });
  stops(() => {}, /topic one.*four/, topics((t) => { t[0][3].pop(); return t; }));
  stops(() => {}, /topic two.*four/, topics((t) => { t[1][3].push('a'); return t; }));
});

test('perfwire stops when a listed id is in no draft file, in two, or listed twice', () => {
  const both = (change) => (d) => { for (const lang of ['nl', 'en']) change(d.lessons[lang]); };
  stops(both((list) => { list.splice(list.findIndex((l) => l.lesson.id === `${ID}.f`), 1); }), /perf\.demo\.f.*no draft file/);
  stops(both((list) => { list.push({ file: 'two', lesson: list[0].lesson }); }), /perf\.demo\.a.*twice/);
  const spec = { ...SPEC, topics: [SPEC.topics[0], ['two', 'Two', 'Twee', ['e', 'f', 'g', 'a']]] };
  stops(() => {}, /perf\.demo\.a.*listed twice/, spec);
});

test('perfwire stops when a lesson in the draft files is in no topic', () => {
  stops((d) => { for (const lang of ['nl', 'en']) d.lessons[lang].push({ file: 'two', lesson: { ...d.lessons[lang][0].lesson, id: `${ID}.extra` } }); }, /perf\.demo\.extra.*no topic/);
});

test('perfwire stops on a picture id used twice', () => {
  stops((d) => { d.pictures.push({ ...d.pictures[0], file: 'bank.pictures' }); }, /perf\.demo\.a\.table.*twice/);
});

test('perfwire stops on a value that would change on the way into JSON', () => {
  stops((d) => { d.pictures[0].value.rows = [[Number.NaN]]; }, /perf\.demo\.a\.table/);
});

test('perfwire: the table holds all eight modules, in step with the index', () => {
  const perf = MODULES.filter((m) => m.subject === 'perf');
  assert.deepEqual(Object.keys(TABLE), perf.map((m) => m.id));
  for (const m of perf) {
    const spec = TABLE[m.id];
    assert.deepEqual([spec.track, spec.level], [m.track, m.level], m.id);
    const titles = (list) => list.map((t) => [t.id, t.title.en, t.title.nl]);
    assert.deepEqual(spec.topics.map(([t, en, nl]) => [t, en, nl]), titles(m.coming ? m.comingTopics : m.topics), m.id);
    for (const [, , , names] of spec.topics) assert.equal(names.length, 4, m.id);
    for (const f of [...spec.files.flatMap((n) => [`${n}.nl`, `${n}.en`]), ...spec.pictures, 'bank.nl', 'bank.en', 'bank.blueprint']) {
      assert.ok(fs.existsSync(path.join(ROOT, 'docs/superpowers/content/drafts', m.id, `${f}.js`)), `${m.id} ${f}.js`);
    }
  }
});
