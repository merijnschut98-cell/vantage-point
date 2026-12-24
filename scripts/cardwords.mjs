// How many words a learner reads at once on the cards of a split lesson: each read card, each example card
// (front, and the back of a faded one) and each explanation after an answer. Every open module, nl and en.
// Usage: node scripts/cardwords.mjs [--over] [--top 40] [--json]
import { MODULES, loadModule, isComing } from '../src/content/courses/index.js';
import { reelCards, EXAMPLE_WORDS } from '../src/core/reel.js';
import { filmIsMain } from '../src/core/course.js';
import { pathToFileURL } from 'node:url';

export const LANGS = ['nl', 'en'];
// The most words of one text (this is the one place): a read card (teach), an example, the answer of a faded
// example (reveal) and an explanation (why).
export const LIMITS = { teach: 90, example: EXAMPLE_WORDS, reveal: 120, why: 60 };
export const words = (s) => (String(s || '').match(/\S+/g) || []).length;

// Not measured: world knowledge (not open yet) and speak.structure.
export const openModules = () => MODULES.filter((m) => !isComing(m) && m.subject !== 'world' && m.id !== 'speak.structure');

// The texts of one lesson. key is stable per text: <lessonId>/<partId>/teach<k>[.piece] | example | reveal,
// and <lessonId>#<r|p|c><n> for an explanation. words: the text itself; card: with what is on the same face.
export function textsOf(lesson) {
  const out = [];
  const parts = lesson.parts || [];
  // A lesson whose film is the main way shows the film instead of its text and example, so those are not read.
  const cards = reelCards(lesson, { filmMain: filmIsMain(lesson) });
  const extras = (i) => (cards[i + 1] && cards[i + 1].kind === 'quiz' && cards[i].part === parts.length - 1 ? words(lesson.said) : 0);
  cards.forEach((c, i) => {
    if (c.kind === 'teach') {
      const gist = c.part === 0 && c.k === 0 && c.piece === 0 ? words(lesson.gist) : 0;
      const key = `${lesson.id}/${parts[c.part].id}/teach${c.k}${c.pieces > 1 ? `.${c.piece}` : ''}`;
      out.push({ key, kind: 'teach', part: c.part, index: i, words: words(c.text), card: words(c.text) + gist + extras(i) });
    } else if (c.kind === 'example') {
      const ex = parts[c.part].example;
      const last = !c.pieces || c.piece === c.pieces - 1; // a split example: the ask and the answer are the second card's
      const front = words(c.pieces ? c.text : ex.text) + (last ? words(ex.ask) : 0);
      out.push({ key: `${lesson.id}/${parts[c.part].id}/example${c.pieces ? `.${c.piece}` : ''}`, kind: 'example', part: c.part, index: i, words: front, card: front + (c.faded ? 0 : extras(i)) });
      if (ex.reveal && last) out.push({ key: `${lesson.id}/${parts[c.part].id}/reveal`, kind: 'reveal', part: c.part, index: i, words: words(ex.reveal), card: words(ex.reveal) + extras(i) });
    }
  });
  for (const [list, tag] of [['pre', 'p'], ['recall', 'r'], ['practice', 'c']]) {
    (lesson[list] || []).forEach((q, n) => {
      if (!q.why) return;
      const shown = words(q.q) + words(Array.isArray(q.answer) ? q.answer.join(' ') : q.answer) + words(q.why);
      out.push({ key: `${lesson.id}#${tag}${n}`, kind: 'why', words: words(q.why), card: shown });
    });
  }
  return out;
}

export async function measure(langs = LANGS) {
  const rows = [];
  for (const m of openModules()) {
    for (const lang of langs) {
      const mod = await loadModule(m.subject, m.id, lang);
      for (const l of mod.lessons) {
        if (!Array.isArray(l.parts)) continue;
        for (const t of textsOf(l)) rows.push({ module: m.id, lesson: l.id, lang, ...t });
      }
    }
  }
  return rows;
}

export const overLimit = (rows) => rows.filter((r) => r.words > LIMITS[r.kind]);
export const idOf = (r) => `${r.lang} ${r.key}`;
export const PENDING = new URL('../tests/fixtures/long-cards-pending.json', import.meta.url);
// fresh: long texts that are not on the list of exceptions. done: listed ones that are within the limit now.
export function longCards(rows, pending) {
  const over = overLimit(rows);
  const known = new Set(pending);
  const now = new Set(over.map(idOf));
  return { over, fresh: over.filter((r) => !known.has(idOf(r))), done: pending.filter((id) => !now.has(id)) };
}

async function main(args) {
  const rows = await measure();
  if (args.includes('--json')) { console.log(JSON.stringify(rows)); return; }
  if (args.includes('--over')) { for (const r of overLimit(rows).sort((a, b) => b.words - a.words)) console.log(`${r.words}\t${r.card}\t${r.kind}\t${idOf(r)}`); return; }
  if (args.includes('--top')) {
    for (const r of [...rows].sort((a, b) => b.card - a.card).slice(0, Number(args[args.indexOf('--top') + 1]) || 40)) console.log(`${r.card}\t${r.words}\t${r.kind}\t${idOf(r)}`);
    return;
  }
  const bands = [0, 40, 60, 80, 90, 100, 120, 140, 160, 200, Infinity];
  for (const kind of Object.keys(LIMITS)) {
    const k = rows.filter((r) => r.kind === kind);
    const s = k.map((r) => r.words).sort((a, b) => a - b);
    const q = (p) => s[Math.floor(p * (s.length - 1))];
    console.log(`${kind.padEnd(8)} n=${k.length} p50=${q(0.5)} p90=${q(0.9)} p95=${q(0.95)} p99=${q(0.99)} max=${s.at(-1)} over ${LIMITS[kind]}: ${k.filter((r) => r.words > LIMITS[kind]).length}`);
    console.log(`         ${bands.slice(1).map((hi, i) => `${bands[i] + 1}-${hi === Infinity ? '' : hi}:${s.filter((w) => w > bands[i] && w <= hi).length}`).join(' ')}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
