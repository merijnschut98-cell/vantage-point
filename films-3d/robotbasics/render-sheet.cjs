// Dev tool, not shipped. A contact sheet of moments over the whole film at low resolution.
//   node films-3d/robotbasics/render-sheet.cjs [--lang en] [--at 3,10,..] [--width 640] [--name sheet]
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { OUT, openScene } = require('./harness.cjs');

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
// 12 moments: [scene, beat, how far through the beat]
const MOMENTS = [[0, 0, 0.6], [0, 1, 0.6], [0, 3, 0.6], [1, 0, 0.3], [1, 0, 0.6], [1, 1, 0.55], [1, 2, 0.8], [1, 3, 0.6], [1, 4, 0.8], [2, 1, 0.6], [2, 2, 0.6], [2, 3, 0.8]];

(async () => {
  const lang = arg('--lang', 'en'); const width = Number(arg('--width', '640')); const name = arg('--name', 'sheet');
  const dir = path.join(OUT, 'stills'); const tmp = path.join(OUT, 'tmp'); fs.mkdirSync(dir, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
  const { page, errors, close, atl } = await openScene({ lang, width });
  const times = arg('--at') ? arg('--at').split(',').map(Number) : MOMENTS.map(([s, b, p]) => atl.scenes[s].beats[b].start + atl.scenes[s].beats[b].dur * p);
  for (const [i, t] of times.entries()) {
    await page.evaluate((tt) => window.__frame(tt), t);
    await page.screenshot({ path: path.join(tmp, `${String(i).padStart(3, '0')}.png`) });
  }
  const rows = Math.ceil(times.length / 3);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(tmp, '%03d.png'), '-vf', `tile=3x${rows}:padding=4:color=white`, '-frames:v', '1', path.join(dir, `${lang}-${name}.png`)]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(times.map((t, i) => `${i + 1}: ${t.toFixed(1)} s`).join(' | '));
  if (errors.length) console.log('page messages:\n' + [...new Set(errors)].slice(0, 8).join('\n'));
  await close();
})().catch((e) => { console.error(e); process.exit(1); });
