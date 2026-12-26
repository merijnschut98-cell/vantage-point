// Wires a Speaking module into the app from its drafts. A build tool: not in SHELL, not imported by the app.
//
//   node scripts/speakwire.mjs speak.structure          the text: lessons and set piece, nl and en
//   node scripts/speakwire.mjs speak.structure --open   the text, the practice test, and the module opens
//
// The first command can be run as often as the drafts change. While the module is `coming` in the index nothing in the
// app reads the files it writes. Once the module is open it also renews the practice test and everything --open wrote.
// --open needs the three bank drafts (bank.nl.js, bank.en.js, bank.blueprint.js): a module without a test stays hidden.
// It stops, and writes nothing, when the drafts are not in order. The same drafts give the same bytes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assemble } from './perfwire.mjs';
import { MODULES, isComing } from '../src/content/courses/index.js';

const LANGS = ['nl', 'en'];
const BANK = [...LANGS, 'blueprint'];
const C = 'src/content/courses/';
export const SHARED = { index: `${C}index.js`, banks: `${C}banklist.js`, openers: `${C}openers.speak.js`, intro: `${C}introtext.js`, sw: 'sw.js', pins: 'tests/fixtures/micro-parts-pins.json' };

const stop = (message) => { throw new Error(`speakwire: ${message}`); };
const q = (x) => `'${String(x).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
const key = (k) => (/^[a-z][A-Za-z0-9]*$/.test(k) ? k : q(k));
// A value as the index writes it: on one line, single quotes.
export const literal = (v) => (Array.isArray(v) ? `[${v.map(literal).join(', ')}]`
  : v && typeof v === 'object' ? `{ ${Object.entries(v).map(([k, x]) => `${key(k)}: ${literal(x)}`).join(', ')} }`
    : typeof v === 'string' ? q(v) : String(v));

// The drafts of a module: { module (module.js), lessons: { nl, en }, bank: { nl, en, blueprint } as text, or null }.
export async function loadSpeakDrafts(dir) {
  const load = async (file) => (await import(pathToFileURL(path.join(dir, file)).href)).default;
  const module = await load('module.js');
  const lessons = {};
  for (const lang of LANGS) {
    lessons[lang] = [];
    for (const [file] of module.topics) for (const lesson of (await load(`${file}.${lang}.js`)).lessons) lessons[lang].push({ file, lesson });
  }
  const there = BANK.filter((f) => fs.existsSync(path.join(dir, `bank.${f}.js`)));
  if (there.length && there.length < BANK.length) stop(`the practice test is half there: only bank.${there.join('.js, bank.')}.js`);
  const bank = there.length ? Object.fromEntries(BANK.map((f) => [f, fs.readFileSync(path.join(dir, `bank.${f}.js`), 'utf8')])) : null;
  return { module, lessons, bank };
}

const DRAFT_WORD = /^(\/\/[^\n]*?), (?:DRAFT|CONCEPT)(?:: (?:not wired into the app|niet aangesloten op de app))?(?=[.:]|\n)/;

// Pure: { files: { lessons, bank }, entry }. meta: the module's present entry in the index (its title and blurb).
export function build(meta, { module, lessons, bank }) {
  const { id } = meta;
  const setPiece = Object.fromEntries(LANGS.map((lang) => [lang, { task: module.setPiece.task[lang], voice: module.setPiece.voice }]));
  const { files, report } = assemble(id, { track: module.track, level: module.level, topics: module.topics }, { lessons, pictures: [], bank: null, setPiece });
  for (const name of Object.keys(files)) files[name] = `// ${id}, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/${id}/: change it there and run the script.\n${files[name]}`;
  const { topics, lessons: ids, questions, parts } = report.entry;
  return {
    files: { lessons: files, bank: bank ? Object.fromEntries(BANK.map((f) => [`${C}banks/${id}.${f}.js`, bank[f].replace(DRAFT_WORD, '$1')])) : null },
    entry: { id, subject: meta.subject, track: module.track, level: module.level, spokenCheck: true, title: meta.title, blurb: meta.blurb, topics, lessons: ids, questions, parts },
  };
}

// The MODULES entry as text, laid out as the other entries.
export function entryText({ topics, lessons, questions, parts, ...head }) {
  return `  { ${literal(head).slice(2, -2)},\n    topics: [\n${topics.map((t) => `      ${literal(t)},\n`).join('')}    ],\n    lessons: ${literal(lessons)},\n    questions: ${literal(questions)},\n    parts: ${literal(parts)} },\n`;
}

const once = (text, find, make, what) => {
  const parts = text.split(find);
  if (parts.length !== 2) stop(`${what}: "${find.trim().slice(0, 60)}" is there ${parts.length - 1} times, not once`);
  return make(parts[0], parts[1]);
};
// Our own block between two marker lines, renewed when it is there, else put before `anchor`.
function block(text, id, body, anchor, what) {
  const [from, to] = [`  // ${id}: scripts/speakwire.mjs\n`, `  // end of ${id}\n`];
  const own = `${from}${body}${to}`;
  if (text.includes(from)) return once(text, from, (a, rest) => once(rest, to, (_, b) => a + own + b, what), what);
  return once(text, anchor, (a, b) => a + own + anchor + b, what);
}
const addFiles = (sw, names, anchor) => names.filter((n) => !sw.includes(`'${n}'`)).reduceRight((t, n) => once(t, anchor, (a, b) => `${a}${anchor} '${n}',${b}`, 'sw.js'), sw);

// The lesson files in the SHELL list of sw.js.
export const inShell = (sw, files) => addFiles(sw, Object.keys(files), `'${C}speak/words.nl.js',`);

// Pure: the shared files of an open module. texts: { index, banks, openers, intro, sw, pins } as they are now.
export function openTexts(texts, { module }, { files, entry }) {
  const { id } = entry;
  if (!files.bank) stop(`${id} has no practice test yet (bank.nl.js, bank.en.js, bank.blueprint.js), so it stays hidden`);
  const at = new RegExp(`^  \\{ id: ${q(id).replaceAll('.', '\\.')},[\\s\\S]*?(?=^  (?:\\{ id: |//))`, 'm');
  if (!at.test(texts.index)) stop(`${id} has no entry in the index`);
  const there = (x) => typeof x === 'string' && x.trim() !== '';
  for (const l of LANGS) {
    for (const [t] of module.topics) for (const n of [2, 3, 4]) if (!there(((((module.openers || {})[t] || {})[n]) || {})[l])) stop(`opener ${t} ${n} ${l} is missing`);
    const intro = (module.intro || {})[l];
    if (!Array.isArray(intro) || intro.length !== 2 || !intro.every(there)) stop(`introduction ${l} needs two paragraphs`);
  }
  const lang2 = (x) => `{ nl: ${q(x.nl)}, en: ${q(x.en)} }`;
  const openers = module.topics.map(([t]) => `  ${q(`${id}/${t}`)}: {\n${[2, 3, 4].map((n) => `    ${n}: ${lang2(module.openers[t][n])},\n`).join('')}  },\n`).join('');
  const intro = `  ${q(id)}: {\n${LANGS.map((l) => `    ${l}: ${literal(module.intro[l])},\n`).join('')}  },\n`;
  const pins = JSON.parse(texts.pins);
  for (const [lesson, ids] of Object.entries(entry.parts)) {
    const old = pins.lessons[lesson] || [];
    const gone = old.map((x) => (x.startsWith('-') || ids.includes(x) ? x : `-${x}`));
    pins.lessons[lesson] = [...gone, ...ids.filter((x) => !old.includes(x))];
  }
  return {
    index: texts.index.replace(at, () => entryText(entry)),
    banks: texts.banks.includes(q(id)) ? texts.banks : once(texts.banks, "'speak.words',", (a, b) => `${a}'speak.words', ${q(id)},${b}`, 'banklist.js'),
    openers: block(texts.openers, id, openers, "  'speak.voice/pace': {\n", 'openers.speak.js'),
    intro: block(texts.intro, id, intro, "  'speak.voice': {\n", 'introtext.js'),
    sw: addFiles(inShell(texts.sw, files.lessons), Object.keys(files.bank), `'${C}banks/speak.words.blueprint.js',`),
    pins: `${JSON.stringify(pins, null, 2)}\n`,
  };
}

// The whole run under `root`: what is written, in one go after everything has been worked out.
export async function run(id, { root, open = false, coming }) {
  const meta = MODULES.find((m) => m.id === id && m.subject === 'speak');
  if (!meta) stop(`unknown Speaking module "${id}"`);
  const dir = path.join(root, 'docs/superpowers/content/drafts', id);
  if (!fs.existsSync(path.join(dir, 'module.js'))) stop(`${id} has no drafts/${id}/module.js`);
  const drafts = await loadSpeakDrafts(dir);
  const built = build(meta, drafts);
  const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
  const out = { ...built.files.lessons };
  const full = open || !(coming === undefined ? isComing(meta) : coming);
  if (full) {
    const texts = openTexts(Object.fromEntries(Object.entries(SHARED).map(([k, name]) => [k, read(name)])), drafts, built);
    Object.assign(out, built.files.bank);
    for (const [k, name] of Object.entries(SHARED)) out[name] = texts[k];
  } else out[SHARED.sw] = inShell(read(SHARED.sw), built.files.lessons);
  for (const [name, text] of Object.entries(out)) fs.writeFileSync(path.join(root, name), text);
  return { open: full, bank: !!drafts.bank, lessons: built.entry.lessons.length, files: Object.keys(out) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [id, flag] = process.argv.slice(2);
  Promise.resolve().then(() => {
    if (!id || (flag && flag !== '--open')) stop('usage: node scripts/speakwire.mjs <module> [--open]');
    return run(id, { root: fileURLToPath(new URL('..', import.meta.url)), open: flag === '--open' });
  }).then((r) => console.log(`speakwire: ${id}, ${r.lessons} lessons; ${r.open ? 'open, with its practice test' : `hidden (coming), practice test ${r.bank ? 'drafted' : 'not written yet'}`}\n  ${r.files.join('\n  ')}`))
    .catch((e) => { console.error(e.message); process.exitCode = 1; });
}
