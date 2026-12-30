// Dev tool, not shipped. Renders the stills of the 3D weld cell: start, middle and end of the film.
//
//   node films-3d/weldcell/render-stills.cjs [outDir] [--lang en] [--only start,middle,end]
//
// 1. Writes films-out/films-3d/overlay.html: the shipped page with two read-only hooks (the cell state the flat stage
//    draws, and the scene and beat it is in) and a style block that hides the flat world and the page background, so
//    only the cards, numbers and labels remain, exactly as shipped.
// 2. Serves the repo over http on a free port (ES modules and the iframe need one origin).
// 3. Opens films-3d/weldcell/index.html in the pre-installed Playwright Chromium (software WebGL2) at 1920 x 1080,
//    finds the moment of each still on the film's own timeline, renders it and saves a PNG. Prints the time per frame.
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, openScene } = require('./harness.cjs');

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(ROOT, 'films-3d/weldcell/stills'));
const LANG = arg('--lang', 'en');
const ONLY = arg('--only', 'start,middle,end').split(',');

// the stills: [scene index, beat index, how far through the beat]
const STILLS = {
  start: [0, 0, 0.6], // s1 beat 1: "A robot welding cell: a guarded space in which a robot welds." (wide, robot welding)
  middle: [1, 2, 0.55], // s2 beat 3: "Two stations: the operator loads one side while the robot welds on the other." (the table turns)
  end: [2, 3, 0.85], // s3 beat 4: "What a consultant measures: arc time, loading time, and who waits for whom." (the closing card)
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { page, errors, close } = await openScene({ lang: LANG, query: process.env.STILL_QUERY || '' });
  // the film's timeline (designed timing; a video render would hand the narration timing to the overlay first)
  const total = await page.evaluate(() => document.getElementById('ov').contentWindow.__film.total);
  const find = async ([si, k, p]) => page.evaluate(({ si, k, p, total }) => {
    const OW = document.getElementById('ov').contentWindow; let best = null;
    for (let t = 0; t <= total; t += 0.05) { OW.__film.seek(t); const kp = OW.__kp; if (kp.si !== si) continue; const b = OW.__wc.introBeat(kp.u, kp.d); if (b.k !== k) continue; const e = Math.abs(b.p - p); if (!best || e < best.e) best = { t, e }; }
    return best && Math.round(best.t * 100) / 100;
  }, { si, k, p, total });
  for (const name of ONLY) {
    const t = await find(STILLS[name]);
    if (t == null) throw new Error(`no moment for ${name}`);
    const s = Date.now();
    const info = await page.evaluate((tt) => window.__frame(tt), t);
    const shot = Date.now();
    await page.screenshot({ path: path.join(OUT, `${name}.png`) });
    const e = Date.now();
    console.log(`${name}: t=${t}s scene ${info.si + 1} beat ${info.k + 1} p=${info.p.toFixed(2)} cues=[${info.cues}] arc=${info.arc} | render ${((shot - s) / 1000).toFixed(2)} s, screenshot ${((e - shot) / 1000).toFixed(2)} s`);
  }
  if (errors.length) console.log('page messages:\n' + [...new Set(errors)].slice(0, 20).join('\n'));
  await close();
})().catch((e) => { console.error(e); process.exit(1); });
