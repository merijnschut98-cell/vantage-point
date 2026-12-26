// The checks of the cheat sheet design, as a working reference for src/content/courses/validatesheet.js (build step 1).
// Run: node docs/superpowers/specs/cheat-sheet/check.mjs            checks the two example sheets against the live lessons
//      node docs/superpowers/specs/cheat-sheet/check.mjs --stamps   prints the stamp every line should carry
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const load = async (f) => (await import(pathToFileURL(resolve(root, f)).href));

export const LIMITS = { core: 14, ask: 20, num: 14, warn: 22, def: 20 }; // words
export const TERMS = [2, 3]; // per topic
export const LANGS = ['nl', 'en'];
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
export const stamp = (nl, en) => createHash('sha256').update(`${nl}\n${en}`).digest('hex').slice(0, 8);

export function sheetProblems(sheet, meta, lessonsBy, { stamps = null } = {}) {
  const errs = [];
  const bad = (m) => errs.push(`${sheet.id}: ${m}`);
  if (!meta || !meta.topics) return [`${sheet.id}: no module with topics`];
  if (sheet.topics.map((t) => t.id).join() !== meta.topics.map((t) => t.id).join()) bad('topics differ from the index (same ids, same order)');
  for (const topic of sheet.topics) {
    const mt = meta.topics.find((t) => t.id === topic.id);
    if (!mt) continue;
    const early = mt.levels.slice(0, 2); // Basis and Werkkennis
    const line = (key, required) => {
      const x = topic[key];
      if (!x) { if (required) bad(`${topic.id}.${key} is missing`); return; }
      const lessonId = String(x.src).split('#')[0];
      if (!early.includes(lessonId)) bad(`${topic.id}.${key}: ${x.src} is not Basis or Werkkennis of this topic`);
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
    const terms = topic.terms || [];
    if (terms.length < TERMS[0] || terms.length > TERMS[1]) bad(`${topic.id}: ${terms.length} terms, ${TERMS[0]} to ${TERMS[1]} wanted`);
    for (const term of terms) {
      if (!early.includes(term.src)) bad(`${topic.id}: term from ${term.src}, not Basis or Werkkennis of this topic`);
      for (const l of LANGS) {
        const lesson = lessonsBy[l].find((x) => x.id === term.src);
        const real = lesson && (lesson.terms || [])[term.i];
        if (!real) { bad(`${topic.id}: term ${term.src}[${term.i}] not found (${l})`); continue; }
        if (real.term !== term.t[l] || real.def !== term.d[l]) bad(`${topic.id}: term “${term.t[l]}” (${l}) differs from the lesson: copy the lesson's term and definition`);
        if (words(term.d[l]) > LIMITS.def) bad(`${topic.id}: definition of “${term.t[l]}” (${l}) is ${words(term.d[l])} words, at most ${LIMITS.def}: pick a shorter term`);
      }
    }
  }
  return errs;
}

export async function checkFile(file, opts) {
  const sheet = (await import(pathToFileURL(file).href)).default;
  const { metaOf } = await load('src/content/courses/index.js');
  const meta = metaOf(sheet.id);
  const [subject, slug] = sheet.id.split('.');
  const lessonsBy = {};
  for (const l of LANGS) lessonsBy[l] = (await load(`src/content/courses/${subject}/${slug}.${l}.js`)).default.lessons;
  return { sheet, meta, lessonsBy, errs: sheetProblems(sheet, meta, lessonsBy, opts) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const stamps = process.argv.includes('--stamps') ? [] : null;
  let n = 0;
  for (const id of ['eng.flow', 'pm.intake']) {
    const { errs } = await checkFile(resolve(here, `${id}.js`), { stamps });
    if (!stamps) for (const e of errs) { console.error(e); n += 1; }
  }
  if (stamps) console.log(stamps.join('\n'));
  else { console.log(n ? `${n} problems` : 'sheets ok'); process.exit(n ? 1 : 0); }
}
