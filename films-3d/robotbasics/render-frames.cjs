// Dev tool, not shipped. Renders the 3D film of eng.lines.robotbasics as PNG frames, in chunks that can be resumed.
//
//   node films-3d/robotbasics/render-frames.cjs --lang en [--start 0] [--end 999] [--out DIR]
//
// Frame f shows the film at t = f / 30 s on the narration's clock (films-out/eng.lines.robotbasics/<lang>.timing.json,
// from films/_kit/narrate.mjs), so the picture runs in step with the audio. --start and --end are frame numbers,
// both included; --end is clamped to the last frame of the film. A frame that already exists (non-empty) is skipped,
// and each frame is written to a temporary name and renamed, so a chunk that is stopped half-way leaves no broken
// frame: run the same command again and it carries on. Frames go to films-out (git-ignored), by default
// films-out/films-3d/eng.lines.robotbasics/<lang>/frames/00000.png ...; assemble.sh turns them into the MP4.
// The 3D poster is not made yet (the stills come first).
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, ID, openScene, timing } = require('./harness.cjs');

const FPS = 30;
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const LANG = arg('--lang', 'en');
const BASE = path.join(ROOT, 'films-out/films-3d', ID);
const OUT = path.resolve(arg('--out', path.join(BASE, LANG, 'frames')));
const name = (f) => path.join(OUT, `${String(f).padStart(5, '0')}.png`);
const have = (f) => { try { return fs.statSync(name(f)).size > 0; } catch { return false; } };

(async () => {
  const atl = timing(LANG);
  const frames = Math.ceil(atl.total * FPS); // as films/_kit/render.mjs
  fs.mkdirSync(OUT, { recursive: true });
  const start = Math.max(0, Number(arg('--start', 0)));
  const end = Math.min(frames - 1, Number(arg('--end', frames - 1)));
  const todo = [];
  for (let f = start; f <= end; f++) if (!have(f)) todo.push(f);
  console.log(`${ID} ${LANG}: ${frames} frames in the film (${atl.total.toFixed(2)} s); chunk ${start}-${end}: ${end - start + 1 - todo.length} done, ${todo.length} to render → ${OUT}`);
  if (!todo.length) return;
  const { page, errors, close } = await openScene({ lang: LANG });
  const t0 = Date.now();
  let n = 0;
  for (const f of todo) {
    const info = await page.evaluate((t) => window.__frame(t), f / FPS);
    const tmp = `${name(f)}.tmp`;
    fs.writeFileSync(tmp, await page.screenshot({ type: 'png' }));
    fs.renameSync(tmp, name(f));
    n++;
    if (n === 1 || n % 25 === 0 || f === todo[todo.length - 1]) {
      const per = (Date.now() - t0) / 1000 / n;
      console.log(`frame ${f} (t ${(f / FPS).toFixed(2)} s, scene ${info.si + 1} beat ${info.k + 1}${info.cues.length ? `, ${info.cues.join(' ')}` : ''}) · ${n}/${todo.length} · ${per.toFixed(2)} s/frame · about ${((todo.length - n) * per / 60).toFixed(0)} min left`);
    }
  }
  if (errors.length) console.log('page messages:\n' + [...new Set(errors)].slice(0, 20).join('\n'));
  await close();
})().catch((e) => { console.error(e); process.exit(1); });
