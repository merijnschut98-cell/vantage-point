// node speakcheck.mjs <repoRoot> <module> <topic> [topic...]
// Checks drafts of a Speaking module before they are wired in (docs/superpowers/content/drafts/<module>/<topic>.{nl,en}.js):
// the validator's lesson, part, voice and drill rules, the question lint, nl/en parity, key positions and
// lengths, long blocks, and terms used twice in the module or taken by another Speaking module.
// Also the reading load (cards 90 words, examples 120, explanations 60), an explanation that points to an option by its
// place, and terms that stand in no text of their own lesson. Self-check items, a `text` on a reply or free part and
// `frameKnown` that the app does not have yet are checked here and listed as waiting. Exit 1 on a problem.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [R, id, ...topics] = process.argv.slice(2);
if (!R || !id || !topics.length) { console.error('usage: node speakcheck.mjs <repoRoot> <module> <topic> [topic...]'); process.exit(2); }
const WAITING = ['endPoint', 'decisionSaid', 'calmerThanFelt', 'cameBack', 'namedAssumption', 'knowThink', 'gaveBack', 'noFix', 'oneOpen', 'hisWord'];
const at = (...p) => pathToFileURL(path.resolve(R, ...p));
const V = await import(at('src/content/courses/validate.js'));
const L = await import(at('src/core/questionlint.js'));
const { flatLesson } = await import(at('src/core/micro.js'));
const { MODULES, loadModule } = await import(at('src/content/courses/index.js'));
const D = path.resolve(R, 'docs/superpowers/content/drafts', id);
const load = async (t, lang) => (await import(pathToFileURL(path.join(D, `${t}.${lang}.js`)))).default.lessons;
let bad = 0;
const say = (label, list, counts = true) => { if (counts) bad += list.length; console.log(`${label}: ${list.length}`); list.forEach((x) => console.log(`  ${x}`)); };

const missing = WAITING.filter((c) => !V.VOICE_CHECKS.includes(c));
V.VOICE_CHECKS.push(...missing);
// What branch struct-app adds: where this app does not know it yet, check it here and hide it from the validator.
const textKnown = 'VOICE_TEXT_WORDS' in V;
const wordsIn = (x) => String(x).split(/\s+/).filter(Boolean).length;
const prepare = (lessons, lang, errs, wait) => lessons.map((l) => ({ ...l, parts: l.parts.map((p) => {
  const q = { ...p }; const w = `${lang} ${l.id} ${p.id}`;
  if (!textKnown && p.voice && 'text' in p.voice && ['reply', 'free'].includes(p.voice.kind)) {
    const { text, ...rest } = p.voice; q.voice = rest; wait.add(`text on ${l.id}.${p.id}`);
    if (typeof text !== 'string' || !text.trim() || wordsIn(text) > 40 || /[<>|\n]|\*\*/.test(text)) errs.push(`${w}: voice text is plain text of at most 40 words`);
  }
  if (!textKnown && p.drill && 'frameKnown' in p.drill) {
    const { frameKnown, ...rest } = p.drill; q.drill = rest; wait.add(`frameKnown on ${l.id}.${p.id}`);
    if (frameKnown !== true || p.drill.id !== 'frame') errs.push(`${w}: frameKnown is true, on a frame drill only`);
  }
  return q;
}) }));

for (const t of topics) {
  console.log(`\n=== ${id} ${t}`);
  const raw = { nl: await load(t, 'nl'), en: await load(t, 'en') };
  const errs = []; const wait = new Set();
  const f = { nl: prepare(raw.nl, 'nl', errs, wait), en: prepare(raw.en, 'en', errs, wait) };
  const ids = f.nl.map((l) => l.id);
  const meta = {
    id, subject: 'speak', level: 1, lessons: ids, topics: [{ id: t, levels: ids }],
    questions: Object.fromEntries(f.nl.map((l) => [l.id, l.recall.length])),
    parts: Object.fromEntries(f.nl.map((l) => [l.id, l.parts.map((p) => p.id)])),
  };
  if (ids.length !== 4) errs.push(`a topic has four lessons, found ${ids.length}`);
  for (const lang of ['nl', 'en']) {
    f[lang].forEach((l, i) => {
      V.checkParts(l, meta, lang, errs, []);
      V.checkLesson(flatLesson(l), meta, lang, errs, i + 1);
    });
    V.checkSelectAllSpread(f[lang], lang, errs);
  }
  errs.push(...V.checkVoiceModule({ lessons: f.en }, { lessons: f.nl }, meta));
  say('validator', [...new Set(errs)]);
  const lint = ['nl', 'en'].flatMap((lang) => L.lintModule({ lessons: f[lang].map((l) => ({ ...flatLesson(l), recall: l.recall, practice: l.practice })) }, meta, lang).map((x) => `${lang} ${x.id} ${x.rule} ${x.detail || ''}`));
  say('lint', lint);

  const q = (x) => [x.kind || 'mc', x.options?.length, x.options?.indexOf(x.answer), x.options?.indexOf(x.close), (x.answers || []).map((a) => x.options.indexOf(a)), x.items?.length, x.pairs?.length, !!x.hint];
  const shape = (l) => JSON.stringify([l.id, ['pre', 'recall', 'practice'].map((k) => (l[k] || []).map(q)), l.parts.map((p) => [p.id, p.ask, (p.teach || []).length, (p.why || []).length, !!p.whyMore, p.simpler?.length, p.voice && [p.voice.kind, p.voice.seconds, p.voice.check, (p.voice.text || '').split('|').length, 'text' in p.voice], p.drill, p.example?.kind]), l.terms.length]);
  say('nl and en differ in shape', raw.nl.flatMap((l, i) => (raw.en[i] && shape(l) === shape(raw.en[i]) ? [] : [`${l.id}\n    ${shape(l)}\n    ${raw.en[i] && shape(raw.en[i])}`])));

  const len = []; const long = []; const place = []; const untold = [];
  const PLACE = /\b(first|second|third|fourth|last) (one|option|answer|sentence)\b|\b(eerste|tweede|derde|vierde|laatste) (optie|antwoord|zin)\b|\b(de|het) (eerste|tweede|derde|vierde)[.,;:]/i;
  for (const lang of ['nl', 'en']) {
    const pos = [0, 0, 0, 0]; const rank = { longest: 0, shortest: 0, between: 0 };
    for (const l of f[lang]) {
      for (const [k, list] of [['pre', l.pre], ['r', l.recall], ['c', l.practice || []]]) list.forEach((x, i) => {
        if (wordsIn(x.why) > 60) long.push(`${lang} ${l.id} ${k}${i} why: ${wordsIn(x.why)} words`);
        if (x.options && PLACE.test(x.why)) place.push(`${lang} ${l.id} ${k}${i}: ${x.why.match(PLACE)[0]}`);
        if (!x.options || x.kind === 'all') return;
        const key = x.options.indexOf(x.answer); pos[key] += 1;
        const n = x.answer.length; const o = x.options.filter((_, j) => j !== key).map((s) => s.length);
        rank[n > Math.max(...o) ? 'longest' : n < Math.min(...o) ? 'shortest' : 'between'] += 1;
        if (n > Math.max(...o) * 1.15 || n < Math.min(...o) * 0.85) len.push(`${lang} ${l.id} ${k}${i}: key ${n}, others ${o.join(', ')}`);
      });
      for (const p of l.parts) for (const b of p.teach || []) { const n = b.split(/\s+/).filter(Boolean).length; if (n > 90) long.push(`${lang} ${l.id} ${p.id}: ${n} words`); }
      for (const p of l.parts) for (const k of ['text', 'ask', 'reveal']) if (p.example?.[k] && wordsIn(p.example[k]) > 120) long.push(`${lang} ${l.id} ${p.id} example ${k}: ${wordsIn(p.example[k])} words`);
      const told = l.parts.flatMap((p) => [...(p.teach || []), ...(p.why || []), p.example?.text, p.example?.reveal]).join(' ').toLowerCase();
      for (const x of l.terms) if (!told.includes(x.term.toLowerCase())) untold.push(`${lang} ${l.id}: ${x.term}`);
    }
    console.log(`${lang} key positions ${pos.join(' ')}; key length ${JSON.stringify(rank)}`);
  }
  say('key clearly longest or shortest', len);
  say('too long to read', long);
  say('read these: an explanation may point to an option by its place', place, false);
  say('terms in no text of their lesson', untold, false);
  const used = f.nl.flatMap((l) => l.parts.flatMap((p) => (p.voice?.check || []).filter((c) => missing.includes(c)).map((c) => `${l.id}.${p.id} ${c}`)));
  console.log(`waits for the app: ${[...used, ...wait].join(', ') || 'nothing'}`);
}

// Terms: once in the module (all drafts that exist), and not one that another Speaking module already explains.
console.log(`\n=== ${id} terms`);
for (const lang of ['nl', 'en']) {
  const seen = new Map(); const dup = [];
  for (const m of MODULES.filter((x) => x.subject === 'speak' && !x.coming && x.id !== id)) for (const l of (await loadModule('speak', m.id, lang)).lessons) for (const x of l.terms || []) seen.set(x.term.toLowerCase(), l.id);
  // Modules that are written but not wired in count too, except this one.
  for (const m of MODULES.filter((x) => x.subject === 'speak' && x.coming && x.id !== id)) {
    const dir = path.resolve(D, '..', m.id);
    for (const file of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith(`.${lang}.js`) && !x.startsWith('bank.')) : []) for (const l of (await import(pathToFileURL(path.join(dir, file)))).default.lessons) for (const x of l.terms) seen.set(x.term.toLowerCase(), l.id);
  }
  for (const file of fs.readdirSync(D).filter((x) => x.endsWith(`.${lang}.js`) && !x.startsWith('bank.'))) for (const l of await load(file.replace(`.${lang}.js`, ''), lang)) for (const x of l.terms) {
    const k = x.term.toLowerCase();
    if (seen.has(k)) dup.push(`${k}: ${seen.get(k)} and ${l.id}`);
    seen.set(k, l.id);
  }
  say(`${lang} terms used twice`, dup);
}
process.exit(bad ? 1 : 0);
