// Dev tool, not shipped. Stills of the 3D film, on the narration's clock.
//   node films-3d/robotbasics/render-stills.cjs [--lang en] [--only start,middle,end] [--at 12.5,80]
// Writes films-out/films-3d/eng.lines.robotbasics/stills/<lang>-<name>.png and prints the time per frame.
const fs = require('node:fs');
const path = require('node:path');
const { OUT, openScene } = require('./harness.cjs');

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const LANG = arg('--lang', 'en');
// [scene, beat, how far through the beat]
const STILLS = { start: [0, 0, 0.6], middle: [1, 3, 0.6], end: [2, 3, 0.8] };

(async () => {
  const dir = path.join(OUT, 'stills'); fs.mkdirSync(dir, { recursive: true });
  const { page, errors, close, atl } = await openScene({ lang: LANG, query: process.env.STILL_QUERY || '' });
  const list = arg('--at') ? arg('--at').split(',').map((t) => [`t${t}`, Number(t)]) : arg('--only', 'start,middle,end').split(',').map((n) => {
    const [si, bi, p] = STILLS[n]; const b = atl.scenes[si].beats[bi]; return [n, b.start + b.dur * p];
  });
  for (const [name, t] of list) {
    const s = Date.now();
    const info = await page.evaluate((tt) => window.__frame(tt), t);
    const shot = Date.now();
    await page.screenshot({ path: path.join(dir, `${LANG}-${name}.png`) });
    console.log(`${name}: t=${t.toFixed(2)} s scene ${info.si + 1} beat ${info.k + 1} cues=[${info.cues}] | render ${((shot - s) / 1000).toFixed(2)} s, screenshot ${((Date.now() - shot) / 1000).toFixed(2)} s`);
  }
  if (errors.length) console.log('page messages:\n' + [...new Set(errors)].slice(0, 20).join('\n'));
  await close();
})().catch((e) => { console.error(e); process.exit(1); });
