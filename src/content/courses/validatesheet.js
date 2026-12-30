// The checks of the cheat sheets (design docs/superpowers/specs/2026-12-24-cheat-sheet-design.md, section 2): every line
// stands on a lesson text of Basis or Werkkennis of its own topic, carries the stamp of that text, and repeats its
// numbers, quoted questions and terms exactly. validate.js runs allSheetProblems; node is only used inside functions.
//   node src/content/courses/validatesheet.js --stamps <moduleId>   prints the stamp every line should carry
import { metaOf } from './index.js';
import { SHEETS } from './sheetlist.js';

export const LIMITS = { core: 14, ask: 20, num: 14, warn: 22, def: 20 }; // words
export const TERMS = [2, 3]; // per topic
const LANGS = ['nl', 'en'];
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const numbers = (s) => String(s).match(/\d+(?:[.,]\d+)?/g) || [];
const quoted = (s) => [...String(s).matchAll(/“([^”]+)”/g)].map((m) => m[1]);

// The text a line stands on: the gist of a lesson ('eng.flow.takt') or the teaching text of one micro lesson ('eng.flow.takt#which').
export function sourceText(lessons, src) {
  const [lessonId, partId] = String(src).split('#');
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  if (!partId) return lesson.gist || null;
  const part = (lesson.parts || []).find((p) => p.id === partId);
  return part ? (part.teach || []).join('\n') : null;
}

// Eight hex digits over the source in both languages: it changes when the lesson text changes.
export const stamp = (nl, en) => process.getBuiltinModule('node:crypto').createHash('sha256').update(`${nl}\n${en}`).digest('hex').slice(0, 8);

// The lessons of a module as written, per language.
export async function lessonsFor(moduleId) {
  const [subject, slug] = moduleId.split('.');
  const out = {};
  for (const l of LANGS) out[l] = (await import(`./${subject}/${slug}.${l}.js`)).default.lessons;
  return out;
}

export function sheetProblems(sheet, meta, lessonsBy, { stamps = null } = {}) {
  const errs = [];
  const bad = (m) => errs.push(`${sheet.id}: ${m}`);
  if (!meta || !meta.topics) return [`${sheet.id}: no module with topics`];
  const topics = Array.isArray(sheet.topics) ? sheet.topics : [];
  if (topics.map((t) => t.id).join() !== meta.topics.map((t) => t.id).join()) bad('topics differ from the index (same ids, same order)');
  for (const topic of topics) {
    const mt = meta.topics.find((t) => t.id === topic.id);
    if (!mt) continue;
    const early = mt.levels.slice(0, 2); // Basis and Werkkennis
    const line = (key, required) => {
      const x = topic[key];
      if (!x) { if (required) bad(`${topic.id}.${key} is missing`); return; }
      if (!early.includes(String(x.src).split('#')[0])) bad(`${topic.id}.${key}: ${x.src} is not Basis or Werkkennis of this topic`);
      const text = Object.fromEntries(LANGS.map((l) => [l, sourceText(lessonsBy[l], x.src)]));
      if (LANGS.some((l) => !text[l])) { bad(`${topic.id}.${key}: source ${x.src} not found`); return; }
      const want = stamp(text.nl, text.en);
      if (stamps) stamps.push(`${sheet.id} ${topic.id}.${key} ${x.src} at: '${want}'`);
      if (x.at !== want) bad(`${topic.id}.${key}: the lesson text of ${x.src} changed since this line was checked. Read it again, correct the line if needed, then set at: '${want}'`);
      for (const l of LANGS) {
        const s = (x.t || {})[l];
        if (!s) { bad(`${topic.id}.${key}: no ${l} text`); continue; }
        if (/[<>]/.test(s)) bad(`${topic.id}.${key}.${l}: no angle brackets in sheet text`);
        if (words(s) > LIMITS[key]) bad(`${topic.id}.${key}.${l}: ${words(s)} words, at most ${LIMITS[key]}`);
        for (const n of numbers(s)) if (!numbers(text[l]).includes(n)) bad(`${topic.id}.${key}.${l}: the number ${n} is not in ${x.src}`);
        if (key === 'ask') for (const q of quoted(s)) if (!text[l].includes(q)) bad(`${topic.id}.ask.${l}: the quoted question is not word for word in ${x.src}`);
      }
    };
    line('core', true); line('ask', true); line('num', false); line('warn', true);
    // The model card the back names: one that a Basis or Werkkennis micro lesson of this topic shows (that it is in the
    // card file, validatemodels.js checks).
    const shows = (l) => lessonsBy[l].some((x) => early.includes(x.id) && (x.parts || []).some((p) => p.model && p.model.id === topic.model));
    if ('model' in topic && !LANGS.every(shows)) bad(`${topic.id}: model ${topic.model} is not a card of a Basis or Werkkennis micro lesson of this topic`);
    const terms = topic.terms || [];
    if (terms.length < TERMS[0] || terms.length > TERMS[1]) bad(`${topic.id}: ${terms.length} terms, ${TERMS[0]} to ${TERMS[1]} wanted`);
    for (const term of terms) {
      if (!early.includes(term.src)) bad(`${topic.id}: term from ${term.src}, not Basis or Werkkennis of this topic`);
      for (const l of LANGS) {
        const lesson = lessonsBy[l].find((x) => x.id === term.src);
        const real = lesson && (lesson.terms || [])[term.i];
        if (!real) { bad(`${topic.id}: term ${term.src}[${term.i}] not found (${l})`); continue; }
        const name = (term.t || {})[l], def = (term.d || {})[l];
        if (real.term !== name || real.def !== def) bad(`${topic.id}: term “${name}” (${l}) differs from the lesson: copy the lesson's term and definition`);
        if (/[<>]/.test(`${name}${def}`)) bad(`${topic.id}: no angle brackets in sheet text`);
        if (words(def) > LIMITS.def) bad(`${topic.id}: definition of “${name}” (${l}) is ${words(def)} words, at most ${LIMITS.def}: pick a shorter term`);
      }
    }
  }
  return errs;
}

// Every listed sheet, and the list against the files on disk. The options are for the tests.
export async function allSheetProblems({ ids = SHEETS, files = null, load = null, stamps = null } = {}) {
  let names = files;
  if (!names) {
    const fs = await import('node:fs');
    names = fs.readdirSync(new URL('./sheets/', import.meta.url)).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
  }
  const errs = names.filter((f) => !ids.includes(f)).map((f) => `sheets/${f}.js: ${f} is not listed in sheetlist.js`);
  for (const id of ids) {
    if (!names.includes(id)) { errs.push(`${id}: listed in sheetlist.js but has no file`); continue; }
    const sheet = load ? await load(id) : (await import(`./sheets/${id}.js`)).default;
    if (sheet.id !== id) { errs.push(`sheets/${id}.js: its id is ${sheet.id}`); continue; }
    const meta = metaOf(id);
    errs.push(...sheetProblems(sheet, meta, await lessonsFor(id), { stamps }));
  }
  return errs;
}

if (typeof process !== 'undefined' && process.argv && process.argv[1]) {
  // no top-level await, as in validate.js
  import('node:url').then(async ({ pathToFileURL }) => {
    if (import.meta.url !== pathToFileURL(process.argv[1]).href) return;
    const i = process.argv.indexOf('--stamps');
    const stamps = i >= 0 ? [] : null;
    const id = i >= 0 ? process.argv[i + 1] : null;
    const errs = await allSheetProblems({ ...(id ? { ids: [id], files: [id] } : {}), stamps });
    console.log(stamps ? stamps.join('\n') : errs.length ? errs.join('\n') : 'sheets ok');
    process.exitCode = !stamps && errs.length ? 1 : 0;
  });
}
