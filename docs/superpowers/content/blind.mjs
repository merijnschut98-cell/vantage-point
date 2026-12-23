// Writes a practice test without its key, so that a reviewer can answer it blind.
// Use: node docs/superpowers/content/blind.mjs <bank.nl.js> <output folder>
// Gives blind.md (items in another order, options shuffled) and blind-key.md. Do not open the key first.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [file, out] = process.argv.slice(2);
const { items } = (await import(pathToFileURL(path.resolve(file)).href)).default;
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const q = [], k = [];
for (const it of shuffle(items.filter((x) => x.options && ['mc', 'best', 'all'].includes(x.kind || 'mc')))) {
  const o = shuffle(it.options), key = it.answers || [it.answer];
  const letter = (t) => 'ABCDEFGH'[o.indexOf(t)];
  q.push(`## ${it.id} (${it.kind || 'mc'})${it.picture || it.chart ? ' [has a chart: see the pictures file]' : ''}\n${it.q}\n${o.map((t, i) => `- ${'ABCDEFGH'[i]}. ${t}`).join('\n')}\n`);
  k.push(`${it.id}: ${key.map(letter).sort().join('')}${it.close ? `, second best ${letter(it.close)}` : ''}`);
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'blind.md'), q.join('\n')); fs.writeFileSync(path.join(out, 'blind-key.md'), k.join('\n') + '\n');
console.log(`${q.length} items`);
