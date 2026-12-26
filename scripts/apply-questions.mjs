// Puts rewritten lesson questions into a module, in both languages, without touching anything else.
//   node scripts/apply-questions.mjs changes.mjs [--dry]
// changes.mjs: export default { 'pm.analyse.hypothesis#r1': { nl: { q, why, o: { a: '...', c: '...' } }, en: { ... } } }
//   q, why, hint, text: the new text. o: the changed options, by letter in the order of the file (a is the first);
//   an order question has its steps there. l and r: the left and right side of a match question, by letter.
//   Leave out what stays the same. The answer moves along with its option, so it can never point at nothing.
// It says "look again" when the right answer is clearly the longest or shortest, or the question passes 50 words.
// The place of a question and of its options never changes. The module is loaded again afterwards and compared with
// what it should be; when they differ, the file goes back to what it was.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SLOTS = { p: 'pre', r: 'recall', c: 'practice' };
const at = (letter) => 'abcdefghij'.indexOf(letter);

// A question with its change, and the list of [old, new] texts in it.
export function changed(q, c) {
  const next = structuredClone(q);
  const swaps = [];
  const put = (o, k, v) => { if (typeof o[k] !== 'string') throw new Error(`nothing at ${k}`); if (o[k] !== v) { swaps.push([o[k], v]); o[k] = v; } };
  for (const k of ['q', 'text', 'hint', 'why']) if (c[k] != null) put(next, k, c[k]);
  const list = next.items || next.options || next.choices;
  for (const [letter, v] of Object.entries(c.o || {})) {
    const old = list[at(letter)];
    put(list, at(letter), v);
    if (next.answer === old) next.answer = v;
    if (next.close === old) next.close = v;
    if (next.answers) next.answers = next.answers.map((x) => (x === old ? v : x));
  }
  for (const [side, i] of [['l', 0], ['r', 1]]) for (const [letter, v] of Object.entries(c[side] || {})) put(next.pairs[at(letter)], i, v);
  return { next, swaps };
}

// A right answer that is clearly (15 percent) the longest or the shortest option gives itself away.
export function keyLength(q) {
  if (typeof q.answer !== 'string' || !q.options) return '';
  const others = q.options.filter((o) => o !== q.answer).map((o) => o.length);
  const n = q.answer.length;
  if (n < 12 && Math.max(...others) < 12) return '';
  return n > 1.15 * Math.max(...others) ? 'longest' : n < 0.85 * Math.min(...others) ? 'shortest' : '';
}

const quoted = (s) => [JSON.stringify(s), `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`, `\`${s}\``];
const write = (s, quote) => (quote === '"' ? JSON.stringify(s) : quoted(s)[quote === "'" ? 1 : 2]);

// The question's own piece of the file: from its first text to its last, inside its lesson.
export function edit(src, lessonId, q, swaps) {
  const find = (s, from) => { const hits = quoted(s).map((x) => src.indexOf(x, from)).filter((i) => i >= 0); return hits.length ? Math.min(...hits) : -1; };
  const lesson = src.search(new RegExp(`["']?id["']?: ?["']${lessonId.replace(/\./g, '\\.')}["']`));
  if (lesson < 0) throw new Error('lesson not found');
  const start = find(q.q, lesson);
  if (start < 0) throw new Error('question not found');
  const texts = [q.why, q.answer, q.hint, q.close, ...(q.options || [])].filter((x) => typeof x === 'string');
  let end = Math.max(...texts.map((t) => find(t, start) + t.length + 40));
  // The answer (or close) can stand once more right after the options, as the last text of the question.
  for (const t of [q.answer, q.close]) if (typeof t === 'string') { const again = find(t, end - 60); if (again >= 0 && again < end + 40) end = Math.max(end, again + t.length + 2); }
  // Never into the next question: it may share a short option with this one.
  const next = src.slice(start + 1).search(/[{,\s]["']?q["']?: ?["'`]/);
  if (next >= 0) end = Math.min(end, start + 1 + next);
  let piece = src.slice(start, end);
  for (const [old, now] of swaps) {
    const form = quoted(old).find((x) => piece.includes(x));
    if (!form) throw new Error(`text not found: ${old}`);
    piece = piece.split(form).join(write(now, form[0]));
  }
  return src.slice(0, start) + piece + src.slice(end);
}

export async function main(argv) {
  const file = argv.find((a) => !a.startsWith('--'));
  if (!file) throw new Error('usage: node scripts/apply-questions.mjs changes.mjs [--dry]');
  const changes = (await import(pathToFileURL(path.resolve(file)).href)).default;
  const groups = {};
  for (const id of Object.keys(changes)) { const m = id.match(/^((\w+)\.\w+)\.\w+#([prc])(\d+)$/); if (!m) throw new Error(`no question id: ${id}`); (groups[`${m[2]}/${m[1].split('.')[1]}`] ??= []).push(id); }
  for (const [mod, ids] of Object.entries(groups)) for (const lang of ['nl', 'en']) {
    const target = path.join(ROOT, 'src/content/courses', `${mod}.${lang}.js`);
    const before = fs.readFileSync(target, 'utf8');
    const want = structuredClone((await import(pathToFileURL(target).href)).default);
    let src = before;
    let n = 0;
    for (const id of ids) {
      const c = changes[id][lang];
      if (!c) { console.error(`${id}: nothing for ${lang}`); continue; }
      const [lessonId, slot] = id.split('#');
      const list = want.lessons.find((l) => l.id === lessonId)[SLOTS[slot[0]]];
      const i = Number(slot.slice(1));
      try {
        const { next, swaps } = changed(list[i], c);
        src = edit(src, lessonId, list[i], swaps);
        list[i] = next;
        if (keyLength(next)) console.log(`look again: ${id} [${lang}] the right answer is clearly the ${keyLength(next)}`);
        if (next.q.split(/\s+/).length > 50) console.log(`look again: ${id} [${lang}] a question of ${next.q.split(/\s+/).length} words`);
        n++;
      } catch (e) { throw new Error(`${id} [${lang}]: ${e.message}`); }
    }
    if (argv.includes('--dry')) { console.log(`${mod}.${lang}: ${n} (not written)`); continue; }
    fs.writeFileSync(target, src);
    let got = null;
    try { got = (await import(`${pathToFileURL(target).href}?after`)).default; } catch (e) { console.error(e.message); }
    if (JSON.stringify(got) !== JSON.stringify(want)) { fs.writeFileSync(target, before); throw new Error(`${mod}.${lang}: the file did not come out as asked; nothing changed there`); }
    console.log(`${mod}.${lang}: ${n} questions`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
