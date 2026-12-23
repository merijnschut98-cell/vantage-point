// node render.mjs <wired copy> <pictureId> : the picture as the app draws it, light and dark, nl and en, at 390 px.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const [R, id] = process.argv.slice(2);
const out = new URL('.', import.meta.url).pathname;
const { startServer } = await import(R + '/e2e/serve.mjs');
const require = createRequire(R + '/');
let pw; try { pw = require('playwright'); } catch { pw = require(execSync('npm root -g').toString().trim() + '/playwright'); }
process.chdir(R);
const server = await startServer(); const b = await pw.chromium.launch();
for (const scheme of ['light', 'dark']) {
  const c = await b.newContext({ viewport: { width: 390, height: 700 }, colorScheme: scheme, serviceWorkers: 'block' });
  const p = await c.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(server.base); await p.waitForFunction(() => window.__app);
  await p.evaluate(async (id) => {
    const { pictureSvg } = await import('/src/ui/picture.js');
    const P = (await import('/src/content/courses/pictures/perf.kpis.js')).default;
    const m = document.createElement('main'); m.className = 'screen';
    for (const lang of ['nl', 'en']) { const s = document.createElement('section'); s.className = 'card'; s.innerHTML = pictureSvg(P[id], lang, 'x'); m.append(s); }
    document.body.replaceChildren(m);
  }, id);
  await p.screenshot({ path: `${out}${id}-${scheme}.png`, fullPage: true }); await c.close();
}
await b.close(); server.close?.(); process.exit(0);
