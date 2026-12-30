// Wire one perf module from its drafts into a scratch copy of the repo, then run the checks there.
// node wire.mjs <repoRoot> <module> <outDir>     Add the module to TABLE for the next one.
// Stand-ins (intro text, openers, field, map) are only there to make the checks run.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { execSync } from 'node:child_process';
const [repo, id, out] = process.argv.slice(2);
const TABLE = {
  'perf.kpis': { track: 'direction', level: 1, title: ['Indicators that steer', 'Indicatoren die sturen'], files: ['few', 'lead', 'tree', 'define', 'old'], pictures: ['basis', 'few', 'lead', 'old', 'tree'],
    topics: [
      ['few', 'The few that matter', 'De paar die tellen', ['steer', 'choose', 'basket', 'prune']],
      ['lead', 'Leading and lagging', 'Voorlopend en achterlopend', ['chain', 'findlead', 'predict', 'activity']],
      ['tree', 'From goal to indicators', 'Van doel naar indicatoren', ['drivers', 'tree', 'shape', 'strategymap']],
      ['define', 'Defining an indicator', 'Een indicator definiëren', ['meaning', 'kpicard', 'change', 'dictionary']]] },
  'perf.data': { track: 'data', level: 1, title: ['Data and measuring', 'Data en meten'], files: ['collect', 'trust', 'source', 'shape'], pictures: ['collect.pictures', 'trust.pictures', 'source.pictures', 'shape.pictures'],
    topics: [
      ['collect', 'Collecting data', 'Gegevens verzamelen', ['record', 'routine', 'method', 'burden']],
      ['trust', 'Can you trust it', 'Kun je het vertrouwen', ['error', 'twoway', 'goodenough', 'ratings']],
      ['source', 'One source', 'Eén bron', ['path', 'extract', 'reconcile', 'corrections']],
      ['shape', 'The shape of data', 'De vorm van data', ['average', 'summary', 'mix', 'blindspot']]] },
  'perf.goals': { track: 'direction', level: 1, title: ['Goals and targets', 'Doelen en targets'], files: ['goal', 'cascade', 'ogsm', 'okr', 'execution'], pictures: [],
    topics: [
      ['goal', 'A goal people reach', 'Een doel dat mensen halen', ['smart', 'targets', 'stretch', 'deming']],
      ['cascade', 'Cascading goals', 'Doelen door de organisatie', ['linesight', 'translate', 'hoshin', 'ownership']],
      ['ogsm', 'OGSM: strategy on one page', 'OGSM: strategie op één pagina', ['onepage', 'ogsmrun', 'ogsmfit', 'ogsmtest']],
      ['okr', 'OKR: objectives and key results', 'OKR: objectives and key results', ['okrbasics', 'okrwrite', 'okrstretch', 'okrpay']],
      ['execution', '4DX: the four disciplines', '4DX: de vier disciplines', ['wig', 'wigrun', 'wigfit', 'wiglast']]] },
  'perf.variation': { track: 'data', level: 2, title: ['Variation and decisions', 'Spreiding en besluiten'], files: ['signal', 'compare', 'decide'], pictures: ['signal.pictures', 'compare.pictures', 'decide.pictures'],
    topics: [
      ['signal', 'Signal and noise', 'Signaal en ruis', ['normal', 'readchart', 'signals', 'culture']],
      ['compare', 'Fair comparisons', 'Eerlijk vergelijken', ['fair', 'regress', 'smallcounts', 'boardcompare']],
      ['decide', 'From number to decision', 'Van cijfer naar besluit', ['react', 'nextdata', 'threshold', 'pressure']]] },
  'perf.dashboards': { track: 'data', level: 2, title: ['Dashboards and decisions', 'Dashboards en besluiten'], files: ['decisions', 'charts', 'notation', 'board'], pictures: ['decisions.pictures', 'charts.pictures', 'notation.pictures', 'board.pictures'],
    topics: [
      ['decisions', 'Decisions first', 'Eerst het besluit', ['decide', 'sketch', 'layers', 'owner']],
      ['charts', 'Choosing the chart', 'De juiste grafiek', ['question', 'clean', 'dense', 'mislead']],
      ['notation', 'One visual language', 'Eén beeldtaal', ['samelook', 'variance', 'standard', 'convert']],
      ['board', 'The board in use', 'Het bord in gebruik', ['readboard', 'board', 'alive', 'story']]] },
  'perf.rhythm': { track: 'people', level: 2, title: ['Rhythm and reviews', 'Ritme en overleg'], files: ['cadence', 'daystart', 'review'], pictures: ['cadence.pictures', 'daystart.pictures', 'review.pictures'],
    topics: [
      ['cadence', 'The rhythm of reviews', 'Het ritme van overleggen', ['meetings', 'cadence', 'followup', 'calendar']],
      ['daystart', 'The daily start', 'De dagstart', ['tenminutes', 'leadstart', 'triage', 'moreteams']],
      ['review', 'The monthly and quarterly review', 'De maand- en kwartaalreview', ['decidemonth', 'monthly', 'adjust', 'quarter']]] },
  'perf.behaviour': { track: 'people', level: 3, title: ['Behaviour and incentives', 'Gedrag en prikkels'], files: ['target', 'reward', 'red'], pictures: ['target.pictures', 'reward.pictures', 'red.pictures'],
    topics: [
      ['target', 'When a number becomes a target', 'Als een cijfer een target wordt', ['attention', 'gaming', 'campbell', 'redesign']],
      ['reward', 'Rewards and recognition', 'Belonen en waarderen', ['fine', 'bonusread', 'recognise', 'payround']],
      ['red', 'Getting red on the table', 'Rood boven tafel', ['hidden', 'askred', 'confidence', 'blame']]] },
  'perf.conversation': { track: 'people', level: 3, title: ['The conversations', 'Gesprekken over prestaties'], files: ['talk', 'feedback', 'hold'], pictures: ['talk.pictures', 'feedback.pictures', 'hold.pictures'],
    topics: [
      ['talk', 'The performance conversation', 'Het prestatiegesprek', ['purpose', 'dialogue', 'stuck', 'person']],
      ['feedback', 'Feedback on results', 'Feedback op resultaat', ['task', 'teamnumbers', 'nohelp', 'coach']],
      ['hold', 'Agreements and holding people to them', 'Afspraken en aanspreken', ['owner', 'agree', 'promise', 'peers']]] },
};
const T = TABLE[id];
const [subject, slug] = id.split('.');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
execSync(`tar -C "${repo}" --exclude=.git --exclude=node_modules --exclude=.claude/worktrees -cf - . | tar -C "${out}" -xf -`);
const C = path.join(out, 'src/content/courses');
const D = path.join(out, 'docs/superpowers/content/drafts', id);
const load = async (f) => (await import(pathToFileURL(path.join(D, f)))).default;
const j = JSON.stringify;
const ids = T.topics.flatMap((t) => t[3].map((x) => `${id}.${x}`));
const shell = [];
let nlById;
fs.mkdirSync(path.join(C, subject), { recursive: true });
for (const lang of ['nl', 'en']) {
  const byId = new Map();
  for (const f of T.files) for (const l of (await load(`${f}.${lang}.js`)).lessons) { if (byId.has(l.id)) throw new Error(`twice ${l.id}`); byId.set(l.id, l); }
  for (const i of ids) if (!byId.has(i)) throw new Error(`${lang} missing ${i}`);
  for (const i of byId.keys()) if (!ids.includes(i)) throw new Error(`${lang} ${i} in no topic`);
  if (lang === 'nl') nlById = byId;
  fs.writeFileSync(path.join(C, subject, `${slug}.${lang}.js`), `export default ${j({ lessons: ids.map((i) => byId.get(i)) }, null, 1)};\n`);
  fs.copyFileSync(path.join(D, `bank.${lang}.js`), path.join(C, 'banks', `${id}.${lang}.js`));
  shell.push(`src/content/courses/${subject}/${slug}.${lang}.js`, `src/content/courses/banks/${id}.${lang}.js`);
}
fs.copyFileSync(path.join(D, 'bank.blueprint.js'), path.join(C, 'banks', `${id}.blueprint.js`));
shell.push(`src/content/courses/banks/${id}.blueprint.js`);
const pics = {};
for (const f of [...T.pictures.map((p) => (p.includes('.') ? `${p}.js` : `pictures.${p}.js`)), 'bank.pictures.js'].filter((x) => x !== 'bank.pictures.js' || fs.existsSync(path.join(D, x)))) for (const [k, v] of Object.entries(await load(f))) { if (pics[k]) throw new Error(`picture twice ${k}`); pics[k] = v; }
if (Object.keys(pics).length) { fs.writeFileSync(path.join(C, 'pictures', `${id}.js`), `export default ${j(pics, null, 1)};\n`); shell.push(`src/content/courses/pictures/${id}.js`); }
shell.push(`src/content/courses/maps/${subject}.js`);
const sub = (file, a, b) => { const p = path.join(out, file); const s = fs.readFileSync(p, 'utf8'); const t = s.replace(a, b); if (t === s) throw new Error(`no match in ${file}: ${a}`); fs.writeFileSync(p, t); };
const questions = Object.fromEntries(ids.map((i) => [i, nlById.get(i).recall.length]));
const parts = Object.fromEntries(ids.filter((i) => nlById.get(i).parts).map((i) => [i, nlById.get(i).parts.map((p) => p.id)]));
const entry = `{ id: ${j(id)}, subject: ${j(subject)}, track: ${j(T.track)}, level: ${T.level}, title: { en: ${j(T.title[0])}, nl: ${j(T.title[1])} }, blurb: { en: 'Stand-in blurb.', nl: 'Tijdelijke tekst.' }, topics: ${j(T.topics.map(([t, en, nl, l]) => ({ id: t, title: { en, nl }, levels: l.map((x) => `${id}.${x}`) })))}, lessons: ${j(ids)}, questions: ${j(questions)}, parts: ${j(parts)} },`;
const F = `${subject}.field.${T.track}`;
sub('src/content/courses/index.js', '\n];\n\n// Speaking pilot: a module with `coming: true`', `\n  ${entry}\n];\n\n// Speaking pilot: a module with \`coming: true\``);
sub('src/content/courses/index.js', '];\nexport const fieldOf', `  { id: '${F}', subject: '${subject}', title: { en: 'Direction', nl: 'Richting' }, blurb: { en: 'Stand-in.', nl: 'Tijdelijk.' }, modules: ['${id}'] },\n];\nexport const fieldOf`);
sub('src/content/courses/banklist.js', /\];\s*$/, `, '${id}'];\n`);
fs.writeFileSync(path.join(C, `maps/${subject}.js`), `import { phoneLayout, wideLayout } from './layout.js';
const sec = (rows) => ({ field: '${F}', label: { en: 'Direction', nl: 'Richting' }, rows });
export default { ...wideLayout('${subject}', [sec([{ h: 104, items: [['${id}', 'dashboard']] }])]), phone: phoneLayout([sec([{ cols: 1, h: 58, items: [['${id}', 'dashboard']] }])]) };
`);
sub('src/content/courses/maps/index.js', "import speak from './speak.js';", `import speak from './speak.js';\nimport ${subject} from './${subject}.js';`);
sub('src/content/courses/maps/index.js', '{ pm, eng, speak }', `{ pm, eng, speak, ${subject} }`);
const route = (i) => T.topics.map((t) => t[i]).join(', ');
sub('src/content/courses/introtext.js', 'export default {', `export default {\n  '${id}': { nl: ['Tijdelijke tekst over deze module, lang genoeg om door de controle op introducties te komen en niets meer dan dat.', 'Eerst de onderwerpen in de volgorde van het pad, namelijk ${route(2)}.'], en: ['Stand-in text about this module, long enough to pass the check on introductions and nothing more than that at all.', 'First ${route(1)}.'] },`);
const op = {};
const W = { 2: ['Werkkennis', 'Working knowledge'], 3: ['Gevorderd', 'Advanced'], 4: ['Expert', 'Expert'] };
const START = [['Nu', 'Now'], ['Straks', 'Soon'], ['Hier', 'Here'], ['Vanaf nu', 'From now'], ['Deze keer', 'This time'], ['In dit deel', 'In this part'], ['Verderop', 'Further on'], ['Dan', 'Then'], ['Vandaag', 'Today'], ['Stap voor stap', 'Step by step'], ['Als vervolg', 'Next'], ['Tot slot', 'Finally']];
let k = 0;
for (const [t, en, nl] of T.topics) op[`${id}/${t}`] = Object.fromEntries([2, 3, 4].map((n) => { const [a, b] = START[k++ % 12]; return [n, { nl: `${a} werk je op ${W[n][0]} aan ${nl.split(':')[0]}. ${b} is tijdelijk, nummer ${START[k % 12][0]}.`, en: `${b} you work at ${W[n][1]} on ${en.split(':')[0]}. ${a} is stand-in text, ${START[k % 12][1]}.` }]; }));
fs.writeFileSync(path.join(C, `openers.${subject}.js`), `export default ${j(op)};\n`);
sub('sw.js', 'const SHELL = [', `const SHELL = [\n  ${shell.map((s) => `'${s}'`).join(', ')},`);
// the two ratchet files a new split module needs
const pins = path.join(out, 'tests/fixtures/micro-parts-pins.json');
const pj = JSON.parse(fs.readFileSync(pins, 'utf8'));
Object.assign(pj.lessons, parts);
fs.writeFileSync(pins, j(pj, null, 1));
sub('tests/simpler.test.js', "const SIMPLER_MODULES = [", `const SIMPLER_MODULES = ['${id}', `);
console.log('wired', id, ids.length, 'lessons');
