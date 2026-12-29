// The questions to repair, with everything: node scripts/show-questions.mjs marks.json key.json, or question ids.
// Dutch and English under each other, options by letter in the order of the file (the letters of apply-questions.mjs), * = right.
import fs from 'node:fs';
import { MODULES, loadModule } from '../src/content/courses/index.js';
import { questionsOf } from './cold-questions.mjs';

const args = process.argv.slice(2);
let ids = args;
if (args[0]?.endsWith('.json')) {
  const [marks, key] = args.map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
  ids = key.filter((k, i) => marks[i + 1] !== 'C').map((k) => k.id);
}
const mods = [...new Set(ids.map((id) => id.split('.').slice(0, 2).join('.')))];
for (const m of mods) {
  const meta = MODULES.find((x) => x.id === m);
  const [nl, en] = [questionsOf(meta, await loadModule(meta.subject, m, 'nl')), questionsOf(meta, await loadModule(meta.subject, m, 'en'))];
  for (const x of nl) {
    if (!ids.includes(x.id)) continue;
    console.log(`\n## ${x.id} L${x.level} ${x.q.kind || ''}`);
    for (const q of [x.q, en.find((y) => y.id === x.id).q]) {
      const right = q.answers || [q.answer];
      console.log(`Q ${q.q}${q.text ? `\n  T ${q.text}` : ''}`);
      (q.items || q.options || q.choices || []).forEach((o, i) => console.log(`  ${'abcdefghij'[i]}${right.includes(o) ? '*' : q.close === o ? '~' : ''} ${o}`));
      (q.pairs || []).forEach((p, i) => console.log(`  ${'abcdefghij'[i]} ${p[0]} = ${p[1]}`));
      console.log(`  W ${q.why}${q.hint ? `\n  H ${q.hint}` : ''}`);
    }
  }
}
