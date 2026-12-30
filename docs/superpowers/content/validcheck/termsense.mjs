// node termsense.mjs <repoRoot> <module> [--missing]
// Lists every term that cannot be tapped in its own lesson, and every place (lesson.part.block, sentence)
// where each term of the module opens, nl and en, with the module glossary the lesson screen uses.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [R, id, flag] = process.argv.slice(2);
const load = async (f) => (await import(pathToFileURL(path.resolve(f)))).default;
const { linkTerms, glossary, paragraphs } = await import(pathToFileURL(path.resolve(R, 'src/core/course.js')));
const { flatLesson } = await import(pathToFileURL(path.resolve(R, 'src/core/micro.js')));
const D = path.resolve(R, 'docs/superpowers/content/drafts', id);
// Question stems also link the first term (the hint, src/core/hint.js termFor): check those by eye too (--stems).
for (const lang of ['nl', 'en']) {
  const lessons = [];
  for (const f of fs.readdirSync(D).filter((x) => x.endsWith(`.${lang}.js`) && !x.startsWith('bank.'))) lessons.push(...(await load(path.join(D, f))).lessons);
  const all = glossary([{ id, lessons: lessons.map(flatLesson) }]);
  console.log(`\n=== ${lang}: not tappable in own lesson`);
  for (const l of lessons) {
    const fl = flatLesson(l);
    const linked = new Set(fl.teach.flatMap((b) => linkTerms(b, fl.terms)).filter((p) => p.term).map((p) => p.term));
    const miss = (fl.terms || []).filter((t) => !linked.has(t.term));
    if (miss.length) console.log(l.id.replace(`${id}.`, ''), miss.map((t) => `${t.term} :: ${t.def}`).join(' | '));
  }
  if (flag === '--missing') continue;
  console.log(`\n=== ${lang}: where terms open`);
  const places = new Map(all.map((t) => [t.term, { def: t.def, at: [] }]));
  for (const l of lessons) {
    // every text the lesson screen prints through prose(): teach, worked example and reveal (lesson and part)
    const ex = (e, p) => (e ? [[`${p}example`, e.text], [`${p}reveal`, e.reveal]] : []);
    const blocks = l.parts
      ? l.parts.flatMap((p) => [...(p.teach || []).map((b, k) => [`${p.id}.${k}`, b]), ...ex(p.example, `${p.id}.`)])
      : [...l.teach.map((b, k) => [String(k), b]), ...ex(l.example, '')];
    for (const [at, b] of blocks) {
      if (typeof b !== 'string') continue;
      for (const para of paragraphs(b)) { const parts = linkTerms(para, all); parts.forEach((p, i) => {
        if (!p.term) return;
        const before = parts.slice(0, i).map((x) => x.text).join(''), after = parts.slice(i + 1).map((x) => x.text).join('');
        const ctx = `${before.split(/(?<=[.!?])\s/).pop()}[${p.text}]${after.split(/(?<=[.!?])\s/)[0]}`;
        places.get(p.term)?.at.push(`${l.id.replace(`${id}.`, '')} ${at}: ${ctx.replace(/\n/g, ' ')}`);
      }); }
    }
  }
  if (flag === '--stems') {
    console.log(`\n=== ${lang}: term a question hint would show`);
    for (const l of lessons) for (const [k, list] of [['pre', l.pre], ['r', l.recall], ['c', l.practice]]) (list || []).forEach((q, i) => {
      const hit = q.q && !q.hint && linkTerms(q.q, all).find((x) => x.term);
      if (hit) console.log(`${l.id.replace(`${id}.`, '')} ${k}${i}: [${hit.text} -> ${hit.term}] ${q.q}`);
    });
  }
  for (const [t, v] of places) console.log(`\n## ${t} :: ${v.def}\n${v.at.join('\n') || '(nowhere)'}`);
}
