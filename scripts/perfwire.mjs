// Wires one perf module into the app from its drafts (perf wiring plan, D2 and recipe 6.1). A build tool: not in
// SHELL, not imported by the app.
//
//   node scripts/perfwire.mjs perf.data
//
// Writes the lesson files (nl, en), the picture file (if the module has pictures), the three bank files and
// docs/superpowers/content/drafts/<module>/wiring.json: the MODULES entry to paste into the index, the part ids for
// tests/fixtures/micro-parts-pins.json, the SHELL lines and the file sizes. It stops, and writes nothing, when the
// drafts are not in order. The same drafts give the same bytes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { gzipSync } from 'node:zlib';

const LANGS = ['nl', 'en'];
const QUESTION_LISTS = ['pre', 'recall', 'practice'];

// Per module: the topics in path order as [id, title en, title nl, the four lessons Basis to Expert], and the draft
// files the lessons (<file>.nl.js, <file>.en.js) and pictures (<file>.js) are read from.
export const TABLE = {
  'perf.goals': {
    track: 'direction', level: 1, files: ['goal', 'cascade', 'ogsm', 'okr', 'execution'], pictures: [],
    topics: [
      ['goal', 'A goal people reach', 'Een doel dat mensen halen', ['smart', 'targets', 'stretch', 'deming']],
      ['cascade', 'Cascading goals', 'Doelen door de organisatie', ['linesight', 'translate', 'hoshin', 'ownership']],
      ['ogsm', 'OGSM: strategy on one page', 'OGSM: strategie op één pagina', ['onepage', 'ogsmrun', 'ogsmfit', 'ogsmtest']],
      ['okr', 'OKR: objectives and key results', 'OKR: objectives and key results', ['okrbasics', 'okrwrite', 'okrstretch', 'okrpay']],
      ['execution', '4DX: the four disciplines', '4DX: de vier disciplines', ['wig', 'wigrun', 'wigfit', 'wiglast']],
    ],
  },
  'perf.kpis': {
    track: 'direction', level: 1, files: ['few', 'lead', 'tree', 'define', 'old'],
    pictures: ['pictures.basis', 'pictures.few', 'pictures.lead', 'pictures.old', 'pictures.tree', 'bank.pictures'],
    topics: [
      ['few', 'The few that matter', 'De paar die tellen', ['steer', 'choose', 'basket', 'prune']],
      ['lead', 'Leading and lagging', 'Voorlopend en achterlopend', ['chain', 'findlead', 'predict', 'activity']],
      ['tree', 'From goal to indicators', 'Van doel naar indicatoren', ['drivers', 'tree', 'shape', 'strategymap']],
      ['define', 'Defining an indicator', 'Een indicator definiëren', ['meaning', 'kpicard', 'change', 'dictionary']],
    ],
  },
  'perf.data': {
    track: 'data', level: 1, files: ['collect', 'trust', 'source', 'shape'],
    pictures: ['collect.pictures', 'trust.pictures', 'source.pictures', 'shape.pictures', 'bank.pictures'],
    topics: [
      ['collect', 'Collecting data', 'Gegevens verzamelen', ['record', 'routine', 'method', 'burden']],
      ['trust', 'Can you trust the number?', 'Kun je het cijfer vertrouwen?', ['error', 'twoway', 'goodenough', 'ratings']],
      ['source', 'Where does the number come from?', 'Waar komt het cijfer vandaan?', ['path', 'extract', 'reconcile', 'corrections']],
      ['shape', 'What one number hides', 'Wat één cijfer verbergt', ['average', 'summary', 'mix', 'blindspot']],
    ],
  },
  'perf.variation': {
    track: 'data', level: 2, files: ['signal', 'compare', 'decide'],
    pictures: ['signal.pictures', 'compare.pictures', 'decide.pictures', 'bank.pictures'],
    topics: [
      ['signal', 'Signal and noise', 'Signaal en ruis', ['normal', 'readchart', 'signals', 'culture']],
      ['compare', 'Fair comparisons', 'Eerlijk vergelijken', ['fair', 'regress', 'smallcounts', 'boardcompare']],
      ['decide', 'From number to decision', 'Van cijfer naar besluit', ['react', 'nextdata', 'threshold', 'pressure']],
    ],
  },
  'perf.dashboards': {
    track: 'data', level: 2, files: ['decisions', 'charts', 'notation', 'board'],
    pictures: ['decisions.pictures', 'charts.pictures', 'notation.pictures', 'board.pictures', 'bank.pictures'],
    topics: [
      ['decisions', 'Decisions first', 'Eerst het besluit', ['decide', 'sketch', 'layers', 'owner']],
      ['charts', 'Choosing the chart', 'De juiste grafiek', ['question', 'clean', 'dense', 'mislead']],
      ['notation', 'One visual language', 'Eén beeldtaal', ['samelook', 'variance', 'standard', 'convert']],
      ['board', 'The board in use', 'Het bord in gebruik', ['readboard', 'board', 'alive', 'story']],
    ],
  },
  'perf.rhythm': {
    track: 'people', level: 2, files: ['cadence', 'daystart', 'review'],
    pictures: ['cadence.pictures', 'daystart.pictures', 'review.pictures', 'bank.pictures'],
    topics: [
      ['cadence', 'The rhythm of reviews', 'Het ritme van overleggen', ['meetings', 'cadence', 'followup', 'calendar']],
      ['daystart', 'The daily start', 'De dagstart', ['tenminutes', 'leadstart', 'triage', 'moreteams']],
      ['review', 'The monthly and quarterly review', 'De maand- en kwartaalreview', ['decidemonth', 'monthly', 'adjust', 'quarter']],
    ],
  },
  'perf.behaviour': {
    track: 'people', level: 3, files: ['target', 'reward', 'red'],
    pictures: ['target.pictures', 'reward.pictures', 'red.pictures', 'bank.pictures'],
    topics: [
      ['target', 'When a number becomes a target', 'Als een cijfer een target wordt', ['attention', 'gaming', 'campbell', 'redesign']],
      ['reward', 'Rewards and recognition', 'Belonen en waarderen', ['fine', 'bonusread', 'recognise', 'payround']],
      ['red', 'Getting red on the table', 'Rood boven tafel', ['hidden', 'askred', 'confidence', 'blame']],
    ],
  },
  'perf.conversation': {
    track: 'people', level: 3, files: ['talk', 'feedback', 'hold'],
    pictures: ['talk.pictures', 'feedback.pictures', 'hold.pictures'],
    topics: [
      ['talk', 'The performance conversation', 'Het prestatiegesprek', ['purpose', 'dialogue', 'stuck', 'person']],
      ['feedback', 'Feedback on results', 'Feedback op resultaat', ['task', 'teamnumbers', 'nohelp', 'coach']],
      ['hold', 'Agreements and holding people to them', 'Afspraken en aanspreken', ['owner', 'agree', 'promise', 'peers']],
    ],
  },
};

// The draft files of a module, loaded: { lessons: { nl, en }: [{ file, lesson }], pictures: [{ file, id, value }],
// bank: { nl, en, blueprint }: the file's text }.
export async function loadDrafts(spec, dir) {
  const load = async (file) => (await import(pathToFileURL(path.join(dir, `${file}.js`)).href)).default;
  const lessons = {};
  for (const lang of LANGS) {
    lessons[lang] = [];
    for (const file of spec.files) for (const lesson of (await load(`${file}.${lang}`)).lessons) lessons[lang].push({ file, lesson });
  }
  const pictures = [];
  for (const file of spec.pictures) for (const [id, value] of Object.entries(await load(file))) pictures.push({ file, id, value });
  const bank = Object.fromEntries([...LANGS, 'blueprint'].map((f) => [f, fs.readFileSync(path.join(dir, `bank.${f}.js`), 'utf8')]));
  return { lessons, pictures, bank };
}

const stop = (message) => { throw new Error(`perfwire: ${message}`); };
const kindOf = (q) => q.kind || ('number' in q ? 'num' : 'mc');
const partIds = (lesson) => (lesson.parts || []).map((p) => p.id).join(', ');

// nl and en must be the same module: the same lessons in the same order, with the same questions and parts.
function checkParity(lessons) {
  const [nl, en] = LANGS.map((lang) => lessons[lang].map((x) => x.lesson));
  const only = (a, b) => a.map((l) => l.id).filter((id) => !b.some((l) => l.id === id));
  if (only(nl, en).length || only(en, nl).length) stop(`nl and en differ in lesson ids (only nl: ${only(nl, en).join(', ')}; only en: ${only(en, nl).join(', ')})`);
  if (nl.map((l) => l.id).join() !== en.map((l) => l.id).join()) stop('nl and en differ in the order of the lessons');
  nl.forEach((a, i) => {
    const b = en[i];
    for (const list of QUESTION_LISTS) {
      const [qa, qb] = [a[list] || [], b[list] || []];
      if (qa.length !== qb.length) stop(`${a.id}: nl and en differ in the number of ${list} questions (${qa.length} and ${qb.length})`);
      qa.forEach((q, n) => { if (kindOf(q) !== kindOf(qb[n])) stop(`${a.id} ${list} ${n}: nl and en differ in question kind (${kindOf(q)} and ${kindOf(qb[n])})`); });
    }
    if (partIds(a) !== partIds(b)) stop(`${a.id}: nl and en differ in part ids ("${partIds(a)}" and "${partIds(b)}")`);
  });
}

// The first line of a draft bank says it is not wired into the app; the shipped copy leaves that note out, and only that.
const DRAFT_NOTE = /^(\/\/[^\n]*?), (?:DRAFT: not wired into the app|CONCEPT: niet aangesloten op de app)(?=\.)/;
export const withoutDraftNote = (text) => text.replace(DRAFT_NOTE, '$1');

// A value as a module file. JSON drops or changes some values without a word, so that is checked.
function moduleText(value, what) {
  const text = JSON.stringify(value, null, 1);
  if (!isDeepStrictEqual(JSON.parse(text), value)) stop(`${what} holds a value that JSON would change`);
  return `export default ${text};\n`;
}

// Pure: the files of the module and the report, from the loaded drafts.
// scripts/speakwire.mjs uses it too: a Speaking module has a setPiece, and its bank (null here) comes later.
export function assemble(id, spec, drafts) {
  const [subject, slug] = id.split('.');
  const topics = spec.topics.map(([topic, en, nl, names]) => {
    if (names.length !== 4) stop(`${id}: topic ${topic} lists ${names.length} ids, not four`);
    return { id: topic, title: { en, nl }, levels: names.map((n) => `${id}.${n}`) };
  });
  const ids = topics.flatMap((t) => t.levels);
  ids.forEach((i, n) => { if (ids.indexOf(i) !== n) stop(`${i} is listed twice in the table`); });

  checkParity(drafts.lessons);
  const byLang = {};
  for (const lang of LANGS) {
    const byId = new Map();
    for (const { file, lesson } of drafts.lessons[lang]) {
      if (byId.has(lesson.id)) stop(`${lesson.id} is in the draft files twice (${file}.${lang}.js)`);
      byId.set(lesson.id, lesson);
    }
    for (const i of ids) if (!byId.has(i)) stop(`${i} is in no draft file (${lang})`);
    for (const i of byId.keys()) if (!ids.includes(i)) stop(`${i} is in the draft files (${lang}) but in no topic`);
    byLang[lang] = ids.map((i) => byId.get(i));
  }

  const files = {};
  for (const lang of LANGS) files[`src/content/courses/${subject}/${slug}.${lang}.js`] = moduleText({ lessons: byLang[lang], ...(drafts.setPiece ? { setPiece: drafts.setPiece[lang] } : {}) }, `${id} ${lang}`);
  const pictures = {};
  for (const p of drafts.pictures) {
    if (Object.hasOwn(pictures, p.id)) stop(`picture ${p.id} is used twice (again in ${p.file}.js)`);
    moduleText(p.value, `picture ${p.id}`);
    pictures[p.id] = p.value;
  }
  if (Object.keys(pictures).length) files[`src/content/courses/pictures/${id}.js`] = moduleText(pictures, `${id} pictures`);
  if (drafts.bank) for (const f of [...LANGS, 'blueprint']) files[`src/content/courses/banks/${id}.${f}.js`] = withoutDraftNote(drafts.bank[f]);

  const parts = Object.fromEntries(byLang.nl.filter((l) => l.parts).map((l) => [l.id, l.parts.map((p) => p.id)]));
  const entry = {
    id, subject, track: spec.track, level: spec.level, topics, lessons: ids,
    questions: Object.fromEntries(byLang.nl.map((l) => [l.id, (l.recall || []).length])), parts,
  };
  const sizes = Object.fromEntries(Object.entries(files).map(([name, text]) => [name, { raw: Buffer.byteLength(text), gzip: gzipSync(text, { level: 6 }).length }]));
  const total = Object.values(sizes).reduce((a, s) => ({ raw: a.raw + s.raw, gzip: a.gzip + s.gzip }), { raw: 0, gzip: 0 });
  return { files, report: { entry, parts, shell: Object.keys(files), sizes, total } };
}

async function main(id) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  if (!Object.hasOwn(TABLE, id)) stop(`unknown module "${id}" (one of ${Object.keys(TABLE).join(', ')})`);
  const dir = path.join(root, 'docs/superpowers/content/drafts', id);
  const { files, report } = assemble(id, TABLE[id], await loadDrafts(TABLE[id], dir));
  for (const [name, text] of Object.entries(files)) {
    const to = path.join(root, name);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, text);
  }
  fs.writeFileSync(path.join(dir, 'wiring.json'), `${JSON.stringify(report, null, 1)}\n`);
  console.log(`perfwire: ${id}, ${report.entry.lessons.length} lessons, ${report.shell.length} files, ${report.total.raw} bytes (${report.total.gzip} gzip)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv[2]).catch((e) => { console.error(e.message); process.exitCode = 1; });
}
