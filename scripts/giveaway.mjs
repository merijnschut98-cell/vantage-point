// Lesson questions that may give their own answer away: a list to read, not a judgement.
//   node scripts/giveaway.mjs [pm eng.spc ...] [--lang nl] [--level 3,4]   prints id, question and options, nothing else
//   node scripts/giveaway.mjs --count                                     how many per subject and level
//   node scripts/giveaway.mjs --reasons                                   ids with the reason (this shows the answer)
// Two signs, on questions with one right option (mc, best), in the modules that are open:
//   word    a content word of at least 5 letters stands in the question and in the right option, and in no wrong one
//   length  the right option is clearly (15 percent) the longest
// About three in ten of them really give themselves away (read cold, 26 December), so read the list without the reasons first.
// How to repair: docs/superpowers/content/briefs/clear-questions.md and short-banks.md ("Something to think about").
import { pathToFileURL } from 'node:url';
import { MODULES, loadModule, isComing } from '../src/content/courses/index.js';
import { isChoice } from '../src/core/questionkinds.js';
import { keyLength } from './apply-questions.mjs';
import { questionsOf } from './cold-questions.mjs';

// words of five letters or more that carry no subject
const STOP = new Set(('daarna daarom daardoor daarbij daarvan daarmee waarom waarmee waarvan waarbij waarin hierdoor hiervan welke wordt worden werden heeft hebben hebt kunnen moeten zullen zouden willen omdat zodat zodra terwijl voordat nadat ' +
  'tussen zonder tegen onder boven achter binnen buiten andere anders ander alleen altijd nooit steeds samen meest meeste minder eerst eerste laatste volgende tweede derde beide allebei iemand niemand iedereen jouw jullie deze zelf eigen ' +
  'vooral gewoon meteen opeens ineens straks morgen gisteren vandaag toch nieuwe nieuw grote groter klein kleine beste beter staat komen gaat krijgt krijgen maken maakt doen geven geeft staan blijft blijven precies ' +
  'about above after again against because before being below between could does doing during every first other their there these those through under until where which while whose would should shall might without within ' +
  'still since rather than each only just more most much many some such them then they what when with your yours have having make makes made does goes gets gives takes comes keep keeps right best better next last new').split(/\s+/));

const words = (s) => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').split(/[^\p{L}]+/u).filter((w) => w.length >= 5 && !STOP.has(w));
const stem = (w) => { const s = w.replace(/(?:ingen|ings|ing|en|ed|es|er|te|de|e|s|t|d|n)$/, ''); return (s.length >= 4 ? s : w).replace(/(.)\1$/, '$1'); };
const same = (a, b) => stem(a) === stem(b);

// The signs of one question: [{ sign: 'word', word } | { sign: 'length' }]; none for a question of another kind.
export function giveaway(q) {
  if (!isChoice(q) || !Array.isArray(q.options) || typeof q.answer !== 'string') return [];
  const wrong = q.options.filter((o) => o !== q.answer).flatMap(words);
  const asked = words(q.q);
  const word = words(q.answer).find((w) => asked.some((a) => same(a, w)) && !wrong.some((x) => same(x, w)));
  return [...(word ? [{ sign: 'word', word }] : []), ...(keyLength(q) === 'longest' ? [{ sign: 'length' }] : [])];
}

export const render = ({ id, q }) => [`${id}  ${q.q}`, ...q.options.map((o) => `   - ${o}`)].join('\n');

export async function find({ names = [], lang = 'nl', levels = null } = {}) {
  const unknown = names.filter((n) => !MODULES.some((m) => n === m.id || n === m.subject));
  if (unknown.length) throw new Error(`no module or subject ${unknown.join(', ')}`);
  const out = [];
  for (const meta of MODULES) {
    if (isComing(meta) || (names.length && !names.some((n) => n === meta.id || n === meta.subject))) continue;
    for (const x of questionsOf(meta, await loadModule(meta.subject, meta.id, lang))) {
      const signs = giveaway(x.q);
      if (signs.length && (!levels || levels.includes(x.level))) out.push({ ...x, signs });
    }
  }
  return out;
}

export async function main(argv) {
  const opt = { names: [] };
  for (let i = 0; i < argv.length; i++) {
    if (['--lang', '--level'].includes(argv[i]) && !argv[i + 1]) throw new Error(`${argv[i]} needs a value`);
    if (argv[i] === '--lang') opt.lang = argv[++i];
    else if (argv[i] === '--level') opt.levels = argv[++i].split(',').map(Number);
    else if (['--count', '--reasons'].includes(argv[i])) opt[argv[i].slice(2)] = true;
    else if (argv[i].startsWith('--')) throw new Error(`unknown option ${argv[i]}`);
    else opt.names.push(argv[i]);
  }
  const list = await find(opt);
  if (opt.reasons) { for (const x of list) console.log(`${x.id} L${x.level} ${x.signs.map((s) => s.word || s.sign).join(', ')}`); return; }
  if (!opt.count) { console.log(list.map(render).join('\n')); return; }
  const rows = {};
  for (const x of list) for (const name of [x.subject, 'all']) { const r = rows[name] ??= { total: 0, word: 0, length: 0, 1: 0, 2: 0, 3: 0, 4: 0 }; r.total++; r[x.level]++; for (const s of x.signs) r[s.sign]++; }
  console.log('subject  total  word  length  level 1  2  3  4');
  for (const [name, r] of Object.entries(rows)) console.log(`${name.padEnd(8)} ${[r.total, r.word, r.length, r[1], r[2], r[3], r[4]].join('  ')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
