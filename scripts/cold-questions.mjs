// The cold reading of lesson questions: is a question clear to someone who has not just read the lesson?
//   node scripts/cold-questions.mjs pm.analyse [--lang nl] [--seed a] [--ids changed.json] [--out dir]
//   node scripts/cold-questions.mjs --sample eng:50,pm:50,speak:20 [--seed a] [--out dir]
//       prints the questions in a shuffled order, with shuffled options and nothing else: no lesson, no module, no
//       answer. The key goes to a file (its place is printed to stderr). Do not open it before you have marked all.
//       --ids: a JSON object or list with question ids; only those are printed.
//       --bank: the practice-test items of the module(s) instead of its lesson questions; ids like pm.measure#b7.
//   node scripts/cold-questions.mjs --score marks.json [--key file]
//       marks.json: { "1": "C", "2": "S", "3": "V" }: C clear at once, S clear on a second reading, V vague.
//       Counts per subject, module and level, and the ids to repair (S and V).
// There is no word check that finds these questions: one was tried on 262 marked questions (24 Dec) and found 22 of 129.
// How to mark, and how to repair: docs/superpowers/content/briefs/clear-questions.md.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MODULES, loadModule, loadBank, topicsOf } from '../src/content/courses/index.js';
import { kindOf } from '../src/core/questionkinds.js';
import { seededRng } from '../src/core/lesson.js';

const LETTERS = 'abcdefghij';
const MARKS = { C: 'clear at once', S: 'second reading', V: 'vague' };
const ASK = {
  nl: { best: 'beste antwoord', all: 'alle juiste', order: 'zet op volgorde', match: 'koppel', gap: 'vul in', num: 'getal', picture: 'met plaatje' },
  en: { best: 'best answer', all: 'all that are right', order: 'put in order', match: 'match', gap: 'fill in', num: 'number', picture: 'with picture' },
};
const SLOTS = { p: 'pre', r: 'recall', c: 'practice' };

const seedOf = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
function shuffled(list, seed) {
  const rng = seededRng(seedOf(seed));
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Every lesson question of a module: { id, slot, subject, module, level, q }.
export function questionsOf(meta, mod) {
  const levelOf = (id) => { for (const t of topicsOf(meta) || []) if (t.levels.includes(id)) return t.levels.indexOf(id) + 1; return 0; };
  return mod.lessons.flatMap((l) => Object.entries(SLOTS).flatMap(([letter, slot]) => (l[slot] || []).map((q, i) => ({
    id: `${l.id}#${letter}${i}`, slot, subject: meta.subject, module: meta.id, level: levelOf(l.id), q,
  }))));
}

// Every item of a module's test bank, in the same shape; the level is the item's own.
export const bankQuestionsOf = (meta, bank) => bank.items.map((q) => ({ id: `${meta.id}#${q.id}`, slot: 'bank', subject: meta.subject, module: meta.id, level: q.level, q }));

export function render(items, seed, lang = 'nl') {
  const ask = ASK[lang] || ASK.nl;
  return items.map(({ id, q }, i) => {
    const kind = kindOf(q);
    const out = [`${i + 1}. ${ask[kind] ? `[${ask[kind]}] ` : ''}${q.chart || q.picture ? `[${ask.picture}] ` : ''}${q.q}`];
    if (q.text) out.push(`   ${q.text}`);
    if (kind === 'match') {
      out.push(`   ${q.pairs.map((p) => p[0]).join(' | ')}`);
      shuffled(q.pairs.map((p) => p[1]), `${seed}|${id}`).forEach((o, n) => out.push(`   ${LETTERS[n]} ${o}`));
    } else shuffled(kind === 'order' ? q.items : q.options || q.choices || [], `${seed}|${id}`).forEach((o, n) => out.push(`   ${LETTERS[n]} ${o}`));
    return out.join('\n');
  }).join('\n');
}

export function score(key, marks) {
  const rows = {};
  const add = (name, m) => { const r = rows[name] ??= { total: 0, C: 0, S: 0, V: 0 }; r.total++; r[m]++; };
  const repair = [];
  const missing = [];
  key.forEach((k, i) => {
    const m = String(marks[i + 1] || '').toUpperCase();
    if (!(m in MARKS)) { missing.push(i + 1); return; }
    for (const name of ['all', `subject ${k.subject}`, `module ${k.module}`, `level ${k.level}`, `${k.subject} level ${k.level}`, `slot ${k.slot}`]) add(name, m);
    if (m !== 'C') repair.push(`${m} ${k.id}`);
  });
  return { rows, repair, missing };
}

async function load(id, lang, bank) {
  const meta = MODULES.find((m) => m.id === id);
  if (!meta) throw new Error(`no module ${id}`);
  if (bank) {
    const b = await loadBank(id, lang);
    if (!b) throw new Error(`no bank for ${id}`);
    return bankQuestionsOf(meta, b);
  }
  return questionsOf(meta, await loadModule(meta.subject, meta.id, lang));
}

export async function main(argv) {
  const opt = { lang: 'nl', seed: 'a', out: path.join(os.tmpdir(), 'cold-questions') };
  const names = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (['--lang', '--seed', '--ids', '--out', '--sample', '--score', '--key'].includes(a) && argv[i + 1]) opt[a.slice(2)] = argv[++i];
    else if (a === '--bank') opt.bank = true;
    else if (a.startsWith('--')) throw new Error(`unknown or empty option ${a}`);
    else names.push(a);
  }
  const file = opt.key || path.join(opt.out, 'key.json');
  if (opt.score) {
    const { rows, repair, missing } = score(JSON.parse(fs.readFileSync(file, 'utf8')), JSON.parse(fs.readFileSync(opt.score, 'utf8')));
    console.log(`${''.padEnd(24)}total  clear  second  vague`);
    for (const [name, r] of Object.entries(rows).sort((a, b) => a[0].localeCompare(b[0]))) console.log(`${name.padEnd(24)}${String(r.total).padStart(5)}${String(r.C).padStart(7)}${String(r.S).padStart(8)}${String(r.V).padStart(7)}`);
    if (missing.length) console.log(`no mark: ${missing.join(', ')}`);
    console.log(`\nto repair (${repair.length}):\n${repair.join('\n')}`);
    return;
  }
  let items = [];
  if (opt.sample) {
    for (const part of opt.sample.split(',')) {
      const [subject, n] = part.split(':');
      const pool = [];
      for (const m of MODULES.filter((x) => x.subject === subject && x.lessons.length)) pool.push(...await load(m.id, opt.lang));
      items.push(...shuffled(pool, `${opt.seed}|${subject}`).slice(0, Number(n)));
    }
  } else if (names.length) for (const n of names) items.push(...await load(n, opt.lang, opt.bank));
  else throw new Error('usage: node scripts/cold-questions.mjs <module> [--bank] | --sample eng:50,pm:50 | --score marks.json');
  if (opt.ids) {
    const v = JSON.parse(fs.readFileSync(opt.ids, 'utf8'));
    const ids = new Set(Array.isArray(v) ? v : Object.keys(v));
    items = items.filter((x) => ids.has(x.id));
  }
  items = shuffled(items, `${opt.seed}|order`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(items.map(({ q, ...x }) => ({ ...x, answer: q.answer ?? q.answers ?? q.number ?? q.items ?? q.pairs ?? q.accept })), null, 1));
  console.log(render(items, opt.seed, opt.lang));
  console.error(`key: ${file}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
