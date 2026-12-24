// speak.structure ("Structuren"), the second Speaking module: written, wired, and hidden until its practice test is
// there and somebody opens it. The app files are the drafts (scripts/speakwire.mjs); nothing on screen shows them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MODULES, BANKS, metaOf, isComing, loadModule, loadBank, loadOpeners, loadIntroTexts, lessonTotal } from '../src/content/courses/index.js';
import { loadSpeakDrafts, build, entryText, openTexts, run, SHARED } from '../scripts/speakwire.mjs';
import { validateModule, checkOpeners, checkModulePictures, lessonCalcProblems, selectAllOrderProblems, danglingRefs } from '../src/content/courses/validate.js';
import { checkModuleBank } from '../src/content/courses/validatebank.js';
import { lintModule } from '../src/core/questionlint.js';
import { linkTerms } from '../src/core/course.js';
import { flatLesson } from '../src/core/micro.js';

const ID = 'speak.structure';
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const META = metaOf(ID);
const HIDDEN = isComing(META);
const DRAFTS = await loadSpeakDrafts(path.join(ROOT, 'docs/superpowers/content/drafts', ID));
const BUILT = build(META, DRAFTS);
const FILES = { nl: (await import('../src/content/courses/speak/structure.nl.js')).default, en: (await import('../src/content/courses/speak/structure.en.js')).default };
const RERUN = `run: node scripts/speakwire.mjs ${ID}`;

test('the app files are the drafts, byte for byte as the script writes them, and are in the SHELL list', () => {
  for (const [name, text] of Object.entries(BUILT.files.lessons)) {
    assert.ok(read(name) === text, `${name} is not what the drafts say; ${RERUN}`);
    assert.ok(read('sw.js').includes(`'${name}'`), `${name} missing from sw.js`);
  }
});

test('without a practice test the module stays hidden; with one it is hidden or open as a whole', () => {
  if (!BANKS.includes(ID)) assert.ok(HIDDEN, 'a module without a bank has no test, so it does not open');
  assert.equal(BANKS.includes(ID), !HIDDEN, 'the bank goes into the app when the module opens');
  if (HIDDEN) return;
  assert.deepEqual(META, BUILT.entry, `the index is not what the drafts say; ${RERUN}`);
  for (const [name, text] of Object.entries(BUILT.files.bank)) assert.ok(read(name) === text, `${name}: ${RERUN}`);
});

test('the hidden text passes the same checks as an open module', async () => {
  const json = (f) => JSON.parse(read(f));
  assert.deepEqual(validateModule(FILES.en, FILES.nl, BUILT.entry, { whyPending: json('tests/fixtures/why-pending.json').lessons }), []);
  assert.deepEqual(checkModulePictures(FILES.en, FILES.nl, null, ID), []);
  assert.deepEqual(selectAllOrderProblems(ID, FILES, null, json('tests/fixtures/selectall-order-pending.json').items), []);
  for (const lang of ['nl', 'en']) {
    assert.deepEqual(lessonCalcProblems(FILES[lang].lessons.map(flatLesson), BUILT.entry, lang, json('tests/fixtures/lesson-calc-pending.json').lessons), []);
    assert.deepEqual(FILES[lang].lessons.flatMap((l) => danglingRefs(l, lang)), []);
    assert.deepEqual(FILES[lang].lessons.map(flatLesson).flatMap((l) => { const on = new Set(l.teach.flatMap((b) => linkTerms(b, l.terms)).map((p) => p.term)); return l.terms.filter((x) => !on.has(x.term)).map((x) => `${l.id} ${x.term}`); }), [], `${lang}: every term can be tapped in its own lesson`);
    assert.deepEqual(lintModule({ lessons: FILES[lang].lessons.map(flatLesson) }, BUILT.entry, lang), []);
  }
  const openers = Object.fromEntries(DRAFTS.module.topics.map(([t]) => [`${ID}/${t}`, DRAFTS.module.openers[t]]));
  assert.deepEqual(checkOpeners([BUILT.entry], openers), []);
  assert.equal(BUILT.entry.lessons.length, 16);
});

test('a drafted practice test is checked before the module opens', { skip: !DRAFTS.bank }, async () => {
  const dir = path.join(ROOT, 'docs/superpowers/content/drafts', ID);
  const load = async (w) => (await import(pathToFileURL(path.join(dir, `bank.${w}.js`)).href)).default;
  const r = await checkModuleBank(BUILT.entry, load, async (lang) => FILES[lang].lessons.map(flatLesson), null);
  const bank = { nl: await load('nl'), en: await load('en') };
  const order = selectAllOrderProblems(ID, FILES, { nl: bank.nl.items, en: bank.en.items }, JSON.parse(read('tests/fixtures/selectall-order-pending.json')).items);
  assert.deepEqual([...r.errors, ...order], []);
});

// ---- the opening, rehearsed in a copy ----
const FAKE = { nl: '// Toetsbank speak.structure (Nederlands), CONCEPT: niet aangesloten op de app. Id’s.\nexport default { items: [] };\n', en: '// Bank speak.structure (English), DRAFT: not wired into the app. Ids.\nexport default { items: [] };\n', blueprint: '// Blueprint speak.structure, DRAFT: per topic.\nexport default {};\n' };
const texts = () => Object.fromEntries(Object.entries(SHARED).map(([k, f]) => [k, read(f)]));

test('it cannot be opened without its practice test, and then nothing is written', () => {
  assert.throws(() => openTexts(texts(), DRAFTS, build(META, { ...DRAFTS, bank: null })), /no practice test yet.*stays hidden/);
});

test('opened in a copy: one entry changes, everything that comes with it is there, and a second run changes nothing', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'speakwire-'));
  try {
    const drafts = `docs/superpowers/content/drafts/${ID}`;
    const small = (f) => fs.statSync(f).isDirectory() || /\.(js|json)$/.test(f); // no film pages, posters or subtitles
    for (const f of ['src/content', 'src/core', 'sw.js', SHARED.pins, drafts]) fs.cpSync(path.join(ROOT, f), path.join(root, f), { recursive: true, filter: small });
    fs.writeFileSync(path.join(root, 'package.json'), '{ "type": "module" }');
    if (!DRAFTS.bank) for (const [k, text] of Object.entries(FAKE)) fs.writeFileSync(path.join(root, drafts, `bank.${k}.js`), text);
    const hidden = await run(ID, { root, coming: true });
    assert.deepEqual([hidden.open, hidden.bank], [false, true]);
    if (HIDDEN) for (const f of [...Object.values(SHARED)]) assert.ok(fs.readFileSync(path.join(root, f), 'utf8') === read(f), `${f}: bringing the text in changes nothing on screen`);
    const opened = await run(ID, { root, open: true });
    const snap = () => opened.files.map((f) => fs.readFileSync(path.join(root, f), 'utf8'));
    const first = snap();
    await run(ID, { root, coming: false });
    assert.ok(snap().every((x, i) => x === first[i]), 'the same drafts give the same bytes');
    const app = await import(pathToFileURL(path.join(root, SHARED.index)).href);
    assert.deepEqual(app.metaOf(ID), build(META, DRAFTS).entry);
    assert.deepEqual(app.MODULES.filter((m) => m.id !== ID), MODULES.filter((m) => m.id !== ID), 'no other module moves');
    assert.deepEqual(app.MODULES.map((m) => m.id), MODULES.map((m) => m.id));
    assert.equal(app.isComing(app.metaOf(ID)), false);
    assert.ok(app.hasBank(ID));
    assert.equal((await app.loadModule('speak', ID, 'nl')).lessons.length, 16);
    const openers = await app.loadOpeners('speak');
    assert.deepEqual(checkOpeners(app.MODULES.filter((m) => m.subject === 'speak'), openers), []);
    const intro = (await app.loadIntroTexts())[ID];
    for (const lang of ['nl', 'en']) {
      assert.equal(intro[lang].length, 2);
      let at = -1;
      for (const t of app.metaOf(ID).topics) { const i = intro[lang][1].toLowerCase().indexOf(t.title[lang].toLowerCase(), at + 1); assert.ok(i > at, `${lang} ${t.id}`); at = i; }
      for (const p of intro[lang]) assert.ok(p.length >= 60 && p.length <= 520, `${lang}: ${p.length}`);
    }
    const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
    for (const f of ['speak/structure.nl.js', 'speak/structure.en.js', `banks/${ID}.nl.js`, `banks/${ID}.en.js`, `banks/${ID}.blueprint.js`]) assert.equal(sw.split(`'src/content/courses/${f}'`).length, 2, f);
    if (!DRAFTS.bank) for (const w of ['nl', 'en', 'blueprint']) assert.doesNotMatch(fs.readFileSync(path.join(root, `src/content/courses/banks/${ID}.${w}.js`), 'utf8').split('\n')[0], /DRAFT|CONCEPT|niet aangesloten|not wired/);
    const pins = JSON.parse(fs.readFileSync(path.join(root, SHARED.pins), 'utf8')).lessons;
    assert.deepEqual(pins['speak.structure.first'], BUILT.entry.parts['speak.structure.first']);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('a text that is missing stops the script instead of reaching the app as "undefined"', () => {
  const lose = (fn) => { const d = structuredClone(DRAFTS); fn(d.module); return d; };
  assert.throws(() => build(META, lose((m) => { delete m.setPiece.task.en; })), /speak\.structure en holds a value/);
  for (const [fn, what] of [[(m) => { delete m.openers.story[3].nl; }, /opener story 3 nl/], [(m) => { delete m.openers.answer; }, /opener answer 2 nl/], [(m) => { m.intro.en.pop(); }, /introduction en/]]) {
    const d = lose(fn);
    assert.throws(() => openTexts(texts(), d, build(META, d)), what);
  }
});

test('the entry reads back as it was, with quotes in a title', () => {
  const entry = { ...BUILT.entry, title: { en: "It's \\ here", nl: 'Zo’n' } };
  assert.deepEqual(new Function(`return [${entryText(entry)}][0];`)(), entry);
});

// ---- nothing leaks while it is hidden ----
const hiddenTest = (name, fn) => test(name, { skip: !HIDDEN && 'the module is open' }, fn);

hiddenTest('hidden: the index, the loaders and the lists know only the place on the map', async () => {
  assert.deepEqual([META.topics, META.lessons, META.questions, META.parts, META.spokenCheck], [[], [], {}, undefined, undefined]);
  assert.equal(lessonTotal(META), 16, 'the sixteen lessons to come counted already');
  for (const lang of ['nl', 'en']) assert.deepEqual(await loadModule('speak', ID, lang), { lessons: [] });
  assert.equal(await loadBank(ID, 'nl'), null);
  assert.ok(!Object.keys(await loadOpeners('speak')).some((k) => k.startsWith(`${ID}/`)));
  assert.equal((await loadIntroTexts())[ID], undefined);
  // no other file of the app names one of its lessons
  const own = new Set(Object.keys(BUILT.files.lessons));
  const files = fs.readdirSync(path.join(ROOT, 'src'), { recursive: true }).map((f) => `src/${f.replaceAll('\\', '/')}`).filter((f) => f.endsWith('.js') && !own.has(f));
  assert.deepEqual(files.filter((f) => /speak\.structure[.#/]/.test(read(f))), []);
});
