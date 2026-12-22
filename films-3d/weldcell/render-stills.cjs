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
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../..');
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

function overlay() {
  let h = fs.readFileSync(path.join(ROOT, 'src/content/courses/films/eng.joining.weldcell.html'), 'utf8');
  const hook = (a, b) => { if (h.split(a).length !== 2) throw new Error(`overlay hook not found once: ${a}`); h = h.replace(a, b); };
  hook('function draw(st, hud) {', 'function draw(st, hud) {window.__st3d=st;');
  hook('const STAGE = (() => {', 'window.__wc={C:C,P:P,iso:iso,towardViewer:towardViewer,introBeat:introBeat};const STAGE = (() => {');
  hook('const d = designed(si);', 'const d = designed(si);window.__kp={si:si,u:u,d:d};');
  const css = '<style id="films-3d">html{color-scheme:normal!important}html,body,.fp,.fp-stage,.fp-main,main{background:transparent!important}[data-k="world"]{display:none!important}.fp-stage svg{overflow:visible!important}.wf-scrim{transform-box:fill-box;transform-origin:center;transform:scale(1.6)}</style>';
  // the scrim behind a card covers the 16:10 drawing; the flat film's page around it had the same colour, the 3D frame
  // does not, so the scrim is widened to the whole 16:9 frame (same colour, same opacity).
  h = h.replace('</head>', `${css}</head>`); // the first one is the page's own head (a later one sits inside a script string)
  const dir = path.join(ROOT, 'films-out/films-3d');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'overlay.html'), h);
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.vtt': 'text/vtt' };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { rsp.writeHead(404); rsp.end(); return; }
      rsp.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(rsp);
    }).listen(0, '127.0.0.1', () => res(srv));
  });
}

(async () => {
  overlay();
  const srv = await serve();
  const port = srv.address().port;
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${port}/films-3d/weldcell/index.html?lang=${LANG}${process.env.STILL_QUERY || ''}`);
  await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 180000 }).catch((e) => { console.log(errors.join('\n')); throw e; });
  const perr = await page.evaluate(() => window.__error);
  if (perr) throw new Error(`page: ${perr}`);
  console.log(`page ready in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  // the film's timeline (designed timing; a video render would hand the narration timing to the overlay first)
  const total = await page.evaluate(() => document.getElementById('ov').contentWindow.__film.total);
  const find = async ([si, k, p]) => page.evaluate(({ si, k, p, total }) => {
    const OW = document.getElementById('ov').contentWindow; let best = null;
    for (let t = 0; t <= total; t += 0.05) { OW.__film.seek(t); const kp = OW.__kp; if (kp.si !== si) continue; const b = OW.__wc.introBeat(kp.u, kp.d); if (b.k !== k) continue; const e = Math.abs(b.p - p); if (!best || e < best.e) best = { t, e }; }
    return best && Math.round(best.t * 100) / 100;
  }, { si, k, p, total });
  // warm-up frame (shader compile, shadow map), then timed frames
  await page.evaluate(() => window.__frame(1));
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
  await browser.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
