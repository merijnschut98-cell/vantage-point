// Dev tool, not shipped. Renders the 3D weld-cell film as PNG frames, in chunks that can be resumed.
//
//   node films-3d/weldcell/render-frames.cjs --lang en [--start 0] [--end 999] [--out DIR]
//   node films-3d/weldcell/render-frames.cjs --poster [--lang nl] [--out DIR]
//
// Frame f shows the film at t = f / 30 s on the narration's clock (films-out/eng.joining.weldcell/<lang>.timing.json,
// from films/_kit/narrate.mjs), so the picture runs in step with the audio. --start and --end are frame numbers,
// both included; --end is clamped to the last frame of the film. A frame that already exists (non-empty) is skipped,
// and each frame is written to a temporary name and renamed, so a chunk that is stopped half-way leaves no broken
// frame: run the same command again and it carries on. Frames go to films-out (git-ignored), by default
// films-out/films-3d/eng.joining.weldcell/<lang>/frames/00000.png ...; assemble.sh turns them into the MP4.
//
// --poster renders the 3D poster: scene 1 at 80 % of its length (as films/_kit/render.mjs does for the flat poster),
// the title of both languages in the caption band, written as poster.jpg (1920 x 1080) and poster-640.jpg (the size
// the app uses) to films-out/films-3d/eng.joining.weldcell/. It does not touch src/: the integrator copies it in.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { ROOT, ID, openScene, timing } = require('./harness.cjs');

const FPS = 30;
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const POSTER = process.argv.includes('--poster');
const LANG = arg('--lang', POSTER ? 'nl' : 'en');
const BASE = path.join(ROOT, 'films-out/films-3d', ID);
const OUT = path.resolve(arg('--out', POSTER ? BASE : path.join(BASE, LANG, 'frames')));
const name = (f) => path.join(OUT, `${String(f).padStart(5, '0')}.png`);
const have = (f) => { try { return fs.statSync(name(f)).size > 0; } catch { return false; } };

(async () => {
  const atl = timing(LANG);
  const frames = Math.ceil(atl.total * FPS); // as films/_kit/render.mjs
  fs.mkdirSync(OUT, { recursive: true });
  if (POSTER) return poster(atl);
  const start = Math.max(0, Number(arg('--start', 0)));
  const end = Math.min(frames - 1, Number(arg('--end', frames - 1)));
  const todo = [];
  for (let f = start; f <= end; f++) if (!have(f)) todo.push(f);
  console.log(`${ID} ${LANG}: ${frames} frames in the film (${atl.total.toFixed(2)} s); chunk ${start}-${end}: ${end - start + 1 - todo.length} done, ${todo.length} to render → ${OUT}`);
  if (!todo.length) return;
  const { page, errors, close } = await openScene({ lang: LANG, atl });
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

async function poster(atl) {
  const s1 = atl.scenes[0];
  const t = s1.start + s1.dur * 0.8;
  const { page, close } = await openScene({ lang: LANG, atl });
  // the band is set after the frame is drawn (a seek rewrites the caption); it is set once before, to measure it
  const setBand = () => page.evaluate(() => {
    const OW = document.getElementById('ov').contentWindow; const D = OW.document;
    const { title } = JSON.parse(D.getElementById('film-data').textContent);
    D.querySelector('.fp').dataset.poster = '1'; // the band is shown for the poster only (as the flat poster)
    const cap = D.querySelector('.fp-cap');
    cap.style.background = 'var(--anatomy-card)'; // the band's own colour: the flat film's card behind it is see-through here
    const line = D.createElement('span'); const nl = D.createElement('b'); nl.className = 'fp-term'; nl.textContent = title.nl;
    const en = D.createElement('span'); en.className = 'fp-en'; en.textContent = ` · ${title.en}`;
    line.append(nl, en); cap.replaceChildren(line);
    return cap.getBoundingClientRect().height;
  });
  const band = await setBand();
  await page.evaluate((px) => window.__viewShift(px), Math.round(band / 2));
  const info = await page.evaluate((tt) => window.__frame(tt), t);
  await setBand();
  const big = path.join(OUT, 'poster.jpg');
  fs.writeFileSync(big, await page.screenshot({ type: 'jpeg', quality: 92 }));
  spawnSync(process.env.FFMPEG || 'ffmpeg', ['-y', '-loglevel', 'error', '-i', big, '-vf', 'scale=640:-2', '-q:v', '4', path.join(OUT, 'poster-640.jpg')], { stdio: 'inherit' });
  console.log(`poster: t ${t.toFixed(2)} s (${LANG} timing), scene ${info.si + 1} beat ${info.k + 1}, band ${band.toFixed(0)} px → ${big} and poster-640.jpg`);
  await close();
}
