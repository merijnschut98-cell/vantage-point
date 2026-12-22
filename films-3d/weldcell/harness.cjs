// Dev tool, not shipped. The shared set-up of the 3D weld-cell renders (stills, frames, poster):
// the overlay page, a local http server and the WebGL page in the pre-installed Playwright Chromium.
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../..');
const ID = 'eng.joining.weldcell';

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

// Opens the 3D page at 1920 x 1080 and waits until the scene is built. With `atl` (the narration timing from
// films-out/<id>/<lang>.timing.json) the overlay runs on the narration's clock, as films/_kit/render.mjs does.
async function openScene({ lang = 'en', query = '', atl = null, log = console.log } = {}) {
  overlay();
  const srv = await serve();
  const port = srv.address().port;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${port}/films-3d/weldcell/index.html?lang=${lang}${query}`);
  await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 180000 }).catch((e) => { console.log(errors.join('\n')); throw e; });
  const perr = await page.evaluate(() => window.__error);
  if (perr) throw new Error(`page: ${perr}`);
  log(`page ready in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (atl) await page.evaluate((a) => document.getElementById('ov').contentWindow.__film.setTiming(a), atl);
  await page.evaluate(() => window.__frame(1)); // warm-up (shader compile, shadow map)
  const close = async () => { await browser.close(); srv.close(); };
  return { page, errors, close };
}

function timing(lang) {
  const f = path.join(ROOT, 'films-out', ID, `${lang}.timing.json`);
  if (!fs.existsSync(f)) throw new Error(`${f} missing: run  node films/_kit/narrate.mjs ${ID} --lang ${lang} --local  first`);
  return JSON.parse(fs.readFileSync(f, 'utf8')).atl;
}

module.exports = { ROOT, ID, openScene, timing };
