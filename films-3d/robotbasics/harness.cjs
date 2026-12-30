// Dev tool, not shipped. The shared set-up of the 3D renders of eng.lines.robotbasics (stills, sheet, frames): the
// overlay page, a local http server and the WebGL page in the pre-installed Playwright Chromium.
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../..');
const ID = 'eng.lines.robotbasics';
const OUT = path.join(ROOT, 'films-out/films-3d', ID);

// The shipped page with read-only hooks (the stage's own state) and its flat world hidden: only cards stay.
function overlay() {
  let h = fs.readFileSync(path.join(ROOT, `src/content/courses/films/${ID}.html`), 'utf8');
  const hook = (a, b) => { if (h.split(a).length !== 2) throw new Error(`overlay hook not found once: ${a}`); h = h.replace(a, () => b); };
  hook('const CYCLE_T = CYCLE.reduce((a, s) => a + s[2], 0);', 'const CYCLE_T = CYCLE.reduce((a, s) => a + s[2], 0);window.__rb={C,P,PICK_UP,PICK_DN,PLACE_UP,PLACE_DN,HOME,BINC,CYCLE,CYCLE_T,cycleAt,cylOf,fromCyl,lerpCyl,iso};');
  hook('for (const key of HUD) show(E[key], hud.includes(key));', 'window.__st={sid,si,kb,p,t,st,opt,listKind,setter,handLamp,autoLamp};for (const key of HUD) show(E[key], hud.includes(key));');
  hook('function cycleAt(t) {', 'function cycleAt(t) {window.__ct=t;');
  hook('const n = Math.min(rows.length, Math.floor(span(p, 0.05, 0.85) * (rows.length + 0.99)));', 'const n = window.__rows ?? Math.min(rows.length, Math.floor(span(p, 0.05, 0.85) * (rows.length + 0.99)));');
  hook('const g = clamp(p / 0.85, 0, 1);', 'const g = window.__move ?? clamp(p / 0.85, 0, 1);');
  const css = '<style id="films-3d">html{color-scheme:normal!important}html,body,.fp,.fp-stage,.fp-main,main{background:transparent!important}[data-k="world"]{display:none!important}.fp-stage svg{overflow:visible!important}</style>';
  h = h.replace('</head>', () => `${css}</head>`);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'overlay.html'), h);
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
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

// the narration's audio timeline (narrate.mjs); the whole 3D film runs on it
function timing(lang) {
  const f = path.join(ROOT, 'films-out', ID, `${lang}.timing.json`);
  if (!fs.existsSync(f)) throw new Error(`${f} missing: run  node films/_kit/narrate.mjs ${ID} --lang ${lang} --local  first`);
  return JSON.parse(fs.readFileSync(f, 'utf8')).atl;
}

// When the narration says the words the picture must follow: the joints of the axis tour (beat 2.1) and the rows of the
// tools card (beat 2.3). Without this the card stays empty for five seconds and "the base" is said while axis 2 is lit.
const SAID = {
  en: { base: /^base/, shoulder: /^shoulder/, elbow: /^elbow/, rows: [/^suction/, /^torch/, /^glue$/] },
  nl: { base: /^voet/, shoulder: /^schouder/, elbow: /^elleboog/, rows: [/^zuignap/, /^lastoorts/, /^lijmpistool/] },
};
function spokenMarks(lang) {
  const { sentences, atl } = JSON.parse(fs.readFileSync(path.join(ROOT, 'films-out', ID, `${lang}.timing.json`), 'utf8'));
  const at = (beat, re) => {
    const w = sentences.filter((s) => s.beat === beat).flatMap((s) => s.words).find((x) => re.test(x.w.toLowerCase()));
    if (!w) throw new Error(`${lang} beat ${beat}: the narration has no word ${re}`);
    return w.start;
  };
  const S = SAID[lang];
  // the move of the worked example lasts its real 6 seconds, centred on the sentence that says it (the second of beat 3.3)
  const say = sentences.filter((s) => s.beat === '3.3')[1]; const mid = (say.start + say.end) / 2;
  const motors = sentences.filter((s) => s.beat === '1.4')[1]; // "each joint has a servo motor"
  return { move: [mid - 3, mid + 3], motors: [motors.start, motors.end], base: at('2.1', S.base) - 0.15, shoulder: at('2.1', S.shoulder) - 0.1, elbow: at('2.1', S.elbow) - 0.1, rows: [atl.scenes[1].beats[2].start, ...S.rows.map((re) => at('2.3', re) - 0.1)] };
}

async function openScene({ lang = 'en', query = '', width = 1920, log = console.log } = {}) {
  overlay();
  const srv = await serve();
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width, height: (width * 9) / 16 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${srv.address().port}/films-3d/robotbasics/index.html?lang=${lang}&w=${width}${query}`);
  await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 180000 }).catch((e) => { console.log(errors.join('\n')); throw e; });
  const perr = await page.evaluate(() => window.__error);
  if (perr) throw new Error(`page: ${perr}`);
  const atl = timing(lang);
  await page.evaluate(([a, m]) => window.__timing(a, m), [atl, spokenMarks(lang)]);
  await page.evaluate(() => window.__frame(1)); // warm-up (shader compile, shadow map)
  log(`page ready in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  const close = async () => { await browser.close(); srv.close(); };
  return { page, errors, close, atl };
}

module.exports = { ROOT, ID, OUT, openScene, timing };
