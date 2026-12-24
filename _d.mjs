import { loadModule, MODULES } from './src/content/courses/index.js';
const keys = process.argv.slice(2);
for (const k of keys) {
  const [lid, pid] = k.split('/');
  const mid = lid.split('.').slice(0,2).join('.');
  for (const lang of ['nl','en']) {
    const mod = await loadModule(lid.split('.')[0], mid, lang);
    const l = mod.lessons.find(x=>x.id===lid);
    if (!l) { console.log('NOLESSON', k); continue; }
    const e = l.parts.find(p=>p.id===pid).example;
    console.log(`=== ${k} ${lang} ${e.kind}\n${JSON.stringify(e.text)}${e.ask?'\n ASK '+JSON.stringify(e.ask)+'\n REVEAL '+JSON.stringify(e.reveal):''}`);
  }
}
