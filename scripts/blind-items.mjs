// The blind gate for practice tests: can someone answer the items without the lessons?
//   node scripts/blind-items.mjs <module> [--lang nl] [--per-level 5] [--draft] [--out dir]
//       prints the questions with shuffled options and nothing else; the key goes to a file (its place is
//       printed to stderr). Do not open that file before you have answered.
//   node scripts/blind-items.mjs <module> [--lang nl] [--out dir] --score answers.json
//       scores the answers per level and per reason, against the key file of the sheet you answered.
// <module>: a live bank, else a draft (docs/superpowers/content/drafts/<module>/bank.<lang>.js), or a path to a bank file.
// answers.json: { "b1": { "answer": "C", "reason": "K" }, "b3": { "answer": "ADE", "reason": "C" } }
//   several right: the letters in any order; put in order: the letters in the right order;
//   match: one letter for 1, 2, 3 ... in turn; no options: the word or the number itself.
// reason: C common sense, T a tell in the text, K knowledge of the subject, G a guess.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { kindOf, gapKey, judge } from '../src/core/questionkinds.js';
import { seededRng } from '../src/core/lesson.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LETTERS = 'ABCDEFGHIJKL';
export const REASONS = { C: 'common sense', T: 'a tell', K: 'knowledge', G: 'a guess' };
const ASK = {
  mc: 'one answer', best: 'the best answer', all: 'every right answer', order: 'put in order',
  match: 'match 1, 2, 3 ... with a letter', gap: 'fill the gap', num: 'a number',
};

const seedOf = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
function shuffled(list, seed) {
  const rng = seededRng(seedOf(seed));
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function findBank(name, lang, { draft = false } = {}) {
  const live = path.join(ROOT, 'src/content/courses/banks', `${name}.${lang}.js`);
  const drafted = path.join(ROOT, 'docs/superpowers/content/drafts', name, `bank.${lang}.js`);
  const file = [...(draft ? [drafted] : [live, drafted]), ...(/\.m?js$/.test(name) ? [path.resolve(name)] : [])].find((f) => fs.existsSync(f));
  if (!file) throw new Error(`no bank for ${name} (${lang})`);
  return file;
}

// shown: what the reader sees. key: what the scorer needs, per item the level and the right letters (or word, number).
export function sheet(bank, { module = '', lang = 'nl', perLevel = 0 } = {}) {
  let items = shuffled(bank.items, `${module}|items`);
  if (perLevel) items = items.filter((it) => items.filter((x) => x.level === it.level).indexOf(it) < perLevel);
  const shown = [];
  const key = { module, lang, items: {} };
  for (const it of items) {
    const kind = kindOf(it);
    const list = kind === 'match' ? it.pairs.map((p) => p[1]) : kind === 'order' ? it.items : kind === 'gap' ? it.choices : it.options;
    const options = list ? shuffled(list, `${module}|${it.id}`) : null;
    const letter = (o) => LETTERS[options.indexOf(o)];
    const row = { id: it.id, kind, q: it.q };
    if (it.text) row.text = it.text;
    if (kind === 'match') row.left = it.pairs.map((p) => p[0]);
    if (kind === 'num' && it.unit) row.unit = it.unit;
    if (it.chart || it.picture) row.picture = true;
    if (options) row.options = options;
    shown.push(row);
    const k = { level: it.level, kind };
    if (kind === 'num') Object.assign(k, { key: String(it.number), tolerance: it.tolerance || 0 });
    else if (kind === 'gap' && !options) Object.assign(k, { key: it.accept[0], accept: it.accept });
    else if (kind === 'match' || kind === 'order') k.key = list.map(letter).join('');
    else if (kind === 'gap') k.key = letter(options.find((o) => it.accept.some((a) => gapKey(a) === gapKey(o))));
    else k.key = (it.answers || [it.answer]).map(letter).sort().join('');
    key.items[it.id] = k;
  }
  return { shown, key };
}

export function renderSheet(shown, { module, lang }) {
  const out = [`# ${module} (${lang}), ${shown.length} questions`, `For each: your answer and one reason: ${Object.entries(REASONS).map(([k, v]) => `${k} ${v}`).join(', ')}.`];
  for (const s of shown) {
    out.push('', `## ${s.id} (${ASK[s.kind]})${s.picture ? ' [has a picture that is not shown here]' : ''}`, s.q);
    if (s.text) out.push(s.text);
    (s.left || []).forEach((l, i) => out.push(`${i + 1}. ${l}`));
    (s.options || []).forEach((o, i) => out.push(`${LETTERS[i]}. ${o}`));
    if (s.unit) out.push(`(${s.unit})`);
  }
  return out.join('\n');
}

const letters = (v) => String(v ?? '').toUpperCase().replace(/[^A-Z]/g, '');
function isRight(k, answer) {
  if (k.kind === 'num') return judge({ kind: 'num', number: Number(k.key), tolerance: k.tolerance }, answer);
  if (k.accept) return judge({ kind: 'gap', accept: k.accept }, answer);
  const said = k.kind === 'all' ? [...letters(answer)].sort().join('') : letters(answer);
  return said === k.key;
}

export function score(key, answers) {
  for (const [id, a] of Object.entries(answers)) {
    if (!key.items[id]) throw new Error(`${id} is not on the sheet`);
    if (!a || !(String(a.reason).toUpperCase() in REASONS)) throw new Error(`${id}: reason must be one of ${Object.keys(REASONS).join(', ')}`);
  }
  const r = { module: key.module, lang: key.lang, total: 0, right: 0, levels: {}, reasons: {}, wrong: [], missing: [], sendBack: [] };
  const byNumber = (a, b) => a[0].localeCompare(b[0], 'en', { numeric: true });
  for (const [id, k] of Object.entries(key.items).sort(byNumber)) {
    const a = answers[id];
    const lv = r.levels[k.level] ??= { total: 0, right: 0, C: 0, T: 0, K: 0, G: 0 };
    r.total++; lv.total++;
    if (!a) { r.missing.push(id); r.wrong.push(id); continue; }
    const why = String(a.reason).toUpperCase();
    const re = r.reasons[why] ??= { total: 0, right: 0 };
    re.total++;
    if (!isRight(k, a.answer)) { r.wrong.push(id); continue; }
    r.right++; lv.right++; lv[why]++; re.right++;
    if (why === 'C' || why === 'T') r.sendBack.push(id);
  }
  return r;
}

export function renderScore(r) {
  const out = [`${r.module} (${r.lang}): ${r.right} of ${r.total} right, ${r.sendBack.length} without the lessons (C or T)`, '', 'level  right      C   T   K   G'];
  for (const [l, v] of Object.entries(r.levels)) out.push(`${l.padEnd(6)} ${`${v.right}/${v.total}`.padEnd(8)}${['C', 'T', 'K', 'G'].map((k) => String(v[k]).padStart(4)).join('')}`);
  out.push('');
  for (const [k, name] of Object.entries(REASONS)) if (r.reasons[k]) out.push(`${k} (${name}): ${r.reasons[k].right} of ${r.reasons[k].total} right`);
  out.push(`wrong: ${r.wrong.join(', ') || 'none'}`);
  if (r.missing.length) out.push(`not answered (counted as wrong): ${r.missing.join(', ')}`);
  out.push(`send back: ${r.sendBack.join(', ') || 'none'}`);
  return out.join('\n');
}

export async function main(argv) {
  const opt = { lang: 'nl', out: path.join(os.tmpdir(), 'blind-items') };
  const names = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--draft') opt.draft = true;
    else if (['--lang', '--out', '--score', '--per-level'].includes(a) && argv[i + 1]) opt[a.slice(2)] = argv[++i];
    else if (a.startsWith('--')) throw new Error(`unknown or empty option ${a}`);
    else names.push(a);
  }
  if (names.length !== 1 || !['nl', 'en'].includes(opt.lang)) throw new Error('usage: node scripts/blind-items.mjs <module> [--lang nl|en] [--per-level 5] [--draft] [--out dir] [--score answers.json]');
  const module = /\.m?js$/.test(names[0]) ? path.basename(names[0]).replace(/\.m?js$/, '') : names[0];
  const file = path.join(opt.out, `${module}.${opt.lang}.key.json`);
  if (opt.score) {
    if (!fs.existsSync(file)) throw new Error(`no key at ${file}: print the sheet first, with the same --lang and --out`);
    console.log(renderScore(score(JSON.parse(fs.readFileSync(file, 'utf8')), JSON.parse(fs.readFileSync(opt.score, 'utf8')))));
    return;
  }
  const bank = (await import(pathToFileURL(findBank(names[0], opt.lang, opt)).href)).default;
  const { shown, key } = sheet(bank, { module, lang: opt.lang, perLevel: Number(opt['per-level']) || 0 });
  fs.mkdirSync(opt.out, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(key, null, 1));
  console.log(renderSheet(shown, { module, lang: opt.lang }));
  console.error(`key: ${file}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
