#!/usr/bin/env node
// The guessing test: can a reader pick the right answer from the options alone, without the question?
//   node scripts/guess-sheet.mjs make <outdir> <keydir> [--module world.how,pm.plan] [--level 4] [--ids file.json] [--max 160] [--seed 7]
//   node scripts/guess-sheet.mjs score <outdir> <keydir>
// make writes sheetN.txt (options only, shuffled) to outdir and keyN.json to keydir; keep keydir out of the reader's sight.
// The reader writes picksN.txt in outdir: one line per set, "number letter s|l|g" (sure, leaning, guess).
// Method and measured figures: docs/superpowers/content/question-standard.md, section 3a.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function shuffler(seed) {
  let s = seed;
  const next = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  return (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
}

// Entries are { id, level, q } with q.options (four) and q.answer as text; other kinds are left out.
export function makeSheets(entries, { max = 160, seed = 7 } = {}) {
  const shuffle = shuffler(seed);
  const list = shuffle(entries.filter((e) => e.q.options?.length === 4 && typeof e.q.answer === 'string'));
  const sheets = [];
  for (let from = 0; from < list.length; from += max) {
    const key = [];
    const text = list.slice(from, from + max).map((e, i) => {
      const options = shuffle(e.q.options);
      key.push({ i: i + 1, id: e.id, level: e.level, letter: 'abcd'[options.indexOf(e.q.answer)] });
      return `${i + 1}.\n${options.map((o, j) => `   ${'abcd'[j]} ${o}`).join('\n')}\n`;
    }).join('');
    sheets.push({ text, key });
  }
  return sheets;
}

export function scoreSheet(key, picksText) {
  const picks = new Map(picksText.trim().split('\n').map((l) => { const [i, letter, sure] = l.trim().split(/\s+/); return [Number(i), { letter, sure }]; }));
  const out = { n: 0, right: 0, sure: 0, sureRight: 0, missing: 0, givenAway: [] };
  for (const k of key) {
    const p = picks.get(k.i);
    if (!p) { out.missing++; continue; }
    const ok = p.letter === k.letter;
    out.n++;
    if (ok) out.right++;
    if (p.sure === 's') { out.sure++; if (ok) { out.sureRight++; out.givenAway.push(k.id); } }
  }
  return out;
}

async function main([mode, outdir, keydir, ...rest]) {
  const opt = (name) => { const i = rest.indexOf(`--${name}`); return i < 0 ? null : rest[i + 1]; };
  if (!['make', 'score'].includes(mode) || !outdir || !keydir) { console.error('usage: guess-sheet.mjs make|score <outdir> <keydir> [--module a,b] [--level 4] [--ids file.json]'); process.exit(2); }
  if (mode === 'score') {
    const all = [];
    for (const f of fs.readdirSync(keydir).filter((x) => /^key\d+\.json$/.test(x)).sort()) {
      const picks = path.join(outdir, f.replace('key', 'picks').replace('.json', '.txt'));
      if (!fs.existsSync(picks)) { console.log(`${f}: no picks yet`); continue; }
      const r = scoreSheet(JSON.parse(fs.readFileSync(path.join(keydir, f), 'utf8')), fs.readFileSync(picks, 'utf8'));
      all.push(...r.givenAway);
      console.log(`${f}: ${r.n} sets, right ${r.right}, sure ${r.sure}, sure and right ${r.sureRight}, missing ${r.missing}`);
    }
    fs.writeFileSync(path.join(keydir, 'given-away.json'), `${JSON.stringify(all.sort(), null, 1)}\n`);
    return;
  }
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const { questionsOf } = await import('./cold-questions.mjs');
  const mods = opt('module')?.split(',');
  const ids = opt('ids') ? new Set(JSON.parse(fs.readFileSync(opt('ids'), 'utf8'))) : null;
  const entries = [];
  for (const m of MODULES.filter((x) => x.lessons?.length && (!mods || mods.includes(x.id)))) {
    let content;
    try { content = await loadModule(m.subject, m.id, 'nl'); } catch { continue; } // not written yet
    for (const e of questionsOf(m, content)) if ((!ids || ids.has(e.id)) && (!opt('level') || e.level === Number(opt('level')))) entries.push(e);
  }
  for (const d of [outdir, keydir]) fs.mkdirSync(d, { recursive: true });
  makeSheets(entries, { max: Number(opt('max') || 160), seed: Number(opt('seed') || 7) }).forEach((s, i) => {
    fs.writeFileSync(path.join(outdir, `sheet${i + 1}.txt`), s.text);
    fs.writeFileSync(path.join(keydir, `key${i + 1}.json`), JSON.stringify(s.key));
    console.log(`sheet${i + 1}: ${s.key.length} sets`);
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
