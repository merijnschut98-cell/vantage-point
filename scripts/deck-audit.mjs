// Usage: node scripts/deck-audit.mjs [moduleId=eng.flow] [--lang nl|en] [--verbose]
// Runs reelCards over every lesson of a module and reports, per micro lesson: read cards, longest read card (words),
// read cards that split badly (cut mid-sentence, list split from its lead-in, under 12 words) and typed question kinds.
import { reelCards } from '../src/core/reel.js';
import { kindOf } from '../src/core/questionkinds.js';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const langArg = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : null;
const moduleId = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--lang') || 'eng.flow';
const MIN_WORDS = 12;
const TYPED = ['gap', 'num'];
const wc = (s) => (String(s).match(/\S+/g) || []).length;

export async function auditModule(id, lang) {
  let mod;
  try {
    mod = (await import(`../src/content/courses/${id.split('.')[0]}/${id.split('.')[1]}.${lang}.js`)).default;
  } catch (e) {
    throw new Error(`No ${lang} content file for module "${id}" (expected src/content/courses/<subject>/<slug>.${lang}.js, for example eng.flow)`);
  }
  const rows = [];
  for (const lesson of mod.lessons) {
    const cards = reelCards(lesson);
    (lesson.parts || []).forEach((part, i) => {
      const reads = cards.filter((c) => c.kind === 'teach' && c.part === i);
      const words = reads.map((c) => wc(c.text));
      const bad = [];
      reads.forEach((c, n) => {
        const t = c.text.trim();
        const w = wc(t);
        if (w < MIN_WORDS) bad.push(`short(${w}w): ${t.slice(0, 50)}`);
        if (c.pieces > 1) {
          if (!/[.?!:)"”'’…]$/.test(t) || /^[a-z]/.test(t)) bad.push(`mid-sentence cut: ${t.slice(0, 40)}...`);
          if (/:$/.test(t) && n < reads.length - 1) bad.push(`list split from lead-in: ...${t.slice(-40)}`);
          if (/^\s*(?:[-*•]|\d+[.)])\s/.test(t) && c.piece > 0) bad.push(`list without lead-in: ${t.slice(0, 40)}`);
        }
      });
      const typed = [];
      for (const ref of part.ask || []) {
        const q = (lesson[ref[0] === 'r' ? 'recall' : 'practice'] || [])[Number(ref.slice(1))];
        if (q && TYPED.includes(kindOf(q))) typed.push(`${ref}:${kindOf(q)}`);
      }
      rows.push({ lesson: lesson.id.split('.').pop(), part: part.id, cards: reads.length + 1, longest: Math.max(0, ...words), bad, typed });
    });
  }
  return rows;
}

export function summary(rows) {
  const n = rows.length;
  if (!n) return { micro: 0, avgReadCards: 0, maxWords: 0, over90: 0, over70: 0, bad: 0, typed: 0 };
  return {
    micro: n,
    avgReadCards: +(rows.reduce((s, r) => s + r.cards - 1, 0) / n).toFixed(2),
    maxWords: Math.max(...rows.map((r) => r.longest)),
    over90: rows.filter((r) => r.longest > 90).length,
    over70: rows.filter((r) => r.longest > 70).length,
    bad: rows.reduce((s, r) => s + r.bad.length, 0),
    typed: rows.reduce((s, r) => s + r.typed.length, 0),
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  for (const lang of langArg ? [langArg] : ['nl', 'en']) {
    let rows;
    try { rows = await auditModule(moduleId, lang); } catch (e) { console.error(e.message); process.exit(1); }
    console.log(`\n== ${moduleId} ${lang} ==`);
    for (const r of rows) {
      if (!verbose && !r.bad.length && !r.typed.length && r.longest <= 90) continue;
      console.log(`${r.lesson}/${r.part}: cards ${r.cards}, longest ${r.longest}w${r.typed.length ? `, typed ${r.typed.join(',')}` : ''}`);
      for (const b of r.bad) console.log(`    ! ${b}`);
    }
    console.log('summary', JSON.stringify(summary(rows)));
  }
}
