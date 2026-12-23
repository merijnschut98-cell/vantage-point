// For each term that is not tappable: the term, its definition and the lesson's teach text.
const D = process.argv[2];
const R = D.replace(/docs\/superpowers.*$/, '');
const { linkTerms } = await import(R + 'src/core/course.js');
const { flatLesson } = await import(R + 'src/core/micro.js');
for (const lang of ['nl', 'en']) for (const f of ['few', 'lead', 'tree', 'define', 'old']) for (const l0 of (await import(`${D}/${f}.${lang}.js`)).default.lessons) {
  const l = flatLesson(l0);
  const linked = new Set(l.teach.flatMap((b) => linkTerms(b, l.terms)).filter((p) => p.term).map((p) => p.term));
  const miss = (l.terms || []).filter((t) => !linked.has(t.term));
  if (!miss.length || process.argv[3] !== undefined && !l.id.endsWith(process.argv[3])) continue;
  console.log(`\n### ${l.id} [${lang}] (${f})`);
  miss.forEach((t) => console.log(`MISSING ${t.term} :: ${t.def}`));
  l0.parts.forEach((p) => (p.teach || []).forEach((b, k) => console.log(`[${p.id}.${k}] ${b}`)));
}
