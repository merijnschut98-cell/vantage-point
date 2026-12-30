// Dev tool, not shipped. Scans every frame of the film without rendering: reports where the arm, the tool, the nest or
// a part jumps (inside a scene; scenes cut, as the flat film does) and how low the tool comes.
//   node films-3d/robotbasics/probe.cjs [--lang en]
const { openScene } = require('./harness.cjs');
const LANG = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : 'en';
(async () => {
  const { page, close, atl } = await openScene({ lang: LANG, width: 320, log: () => {} });
  const out = await page.evaluate((total) => {
    const found = []; let a = null; let low = 1e9; const max = [0, 0, 0];
    for (let f = 0; f < Math.floor(total * 30); f++) {
      const t = f / 30; const b = window.__probe(t); low = Math.min(low, b.tcp[2]);
      if (a && a.si === b.si) {
        const q = Math.max(...b.q.map((v, i) => Math.abs(v - a.q[i]))); const d = Math.hypot(...b.tcp.map((v, i) => v - a.tcp[i])); const n = Math.abs(b.nest - a.nest);
        max[0] = Math.max(max[0], q); max[1] = Math.max(max[1], d); max[2] = Math.max(max[2], n);
        if (q > 0.25 || d > 8 || n > 6) found.push(`${t.toFixed(2)} s joint ${q.toFixed(2)} rad, tool ${d.toFixed(1)} cm, nest ${n.toFixed(1)}`);
        if (a.holding !== b.holding) found.push(`${t.toFixed(2)} s holding ${a.holding}>${b.holding} at tool ${b.tcp.map((v) => v.toFixed(0))} belt ${a.belt}>${b.belt} table ${a.table}>${b.table}`);
      }
      a = b;
    }
    return { found, low, max };
  }, atl.total);
  console.log(out.found.join('\n'));
  console.log(`lowest tool ${out.low.toFixed(1)} cm; largest step per frame: joint ${out.max[0].toFixed(2)} rad, tool ${out.max[1].toFixed(1)} cm, nest ${out.max[2].toFixed(1)} cm`);
  await close();
})().catch((e) => { console.error(e); process.exit(1); });
