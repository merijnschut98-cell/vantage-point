// Static file server for the e2e scripts and for `npm run serve`, serving the worktree this file lives in.
// Port: E2E_PORT if set (override, fails loudly when taken), else a free port
// chosen by the OS (listen on 0), so parallel runs never collide. The server is
// in-process: nothing is spawned, so nothing else's process can be killed.
// It serves the service worker as the deploy does: /sw.js with LIST_SHA filled in and /shell.json, both built by
// scripts/shell.mjs from what this server would send (a fake counts, see below).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildShell, PIN } from '../scripts/shell.mjs';
import { MODULES } from '../src/content/courses/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = {
  html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json',
  webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  webp: 'image/webp', gif: 'image/gif', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm', vtt: 'text/vtt',
  txt: 'text/plain', md: 'text/markdown', woff: 'font/woff', woff2: 'font/woff2', mp3: 'audio/mpeg', wav: 'audio/wav',
};
const typeOf = (rel) => TYPES[path.extname(rel).slice(1).toLowerCase()];

export async function startServer() {
  // Paths served from memory instead of the file: how an e2e fakes a vendored
  // SDK when a service worker is on (a Playwright route does not see what the
  // worker answers from its cache). A fake is part of the site: the list in /shell.json has its hash.
  const fakes = new Map();
  // What goes over the wire instead, while the list keeps the hash of the fake or the file: an old copy from a CDN.
  const wires = new Map();
  // Paths whose connection is cut before an answer: a download that fails.
  const cuts = new Set();
  // Every request, as "/path?query", in the order they came.
  const hits = [];
  let built = null;
  // The file or its fake, by site path ('src/app.js'). Throws when there is none.
  const body = (p) => (fakes.has(`/${p}`) ? Buffer.from(fakes.get(`/${p}`)) : fs.readFileSync(path.join(ROOT, p)));
  // { sw, json } for a sw.js that has the pin line; null for a worker of the kind before it.
  const shell = () => {
    if (built) return built.out;
    const sw = body('sw.js').toString('utf8');
    built = { out: sw.includes(PIN) ? buildShell(sw, body) : null };
    return built.out;
  };
  const send = (res, rel, buf) => {
    const sent = wires.has(rel) ? Buffer.from(wires.get(rel)) : buf;
    res.writeHead(200, { 'Content-Type': typeOf(rel) || (fakes.has(rel) ? TYPES.js : 'application/octet-stream'), 'Content-Length': sent.length });
    res.end(sent);
  };
  const server = http.createServer((req, res) => {
    let rel;
    try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
    hits.push(req.url);
    if (cuts.has(rel)) { req.socket.destroy(); return; }
    if (rel === '/sw.js' || rel === '/shell.json') {
      let out;
      try { out = shell(); } catch (err) { res.writeHead(500).end(err.message); return; }
      if (out) { send(res, rel, Buffer.from(rel === '/sw.js' ? out.sw : out.json)); return; }
    }
    if (fakes.has(rel)) { send(res, rel, Buffer.from(fakes.get(rel))); return; }
    let file = path.join(ROOT, rel);
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
    try { if (fs.statSync(file).isDirectory()) { file = path.join(file, 'index.html'); rel = `${rel.replace(/\/$/, '')}/index.html`; } } catch { /* 404 below */ }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404).end('Not found'); return; }
      send(res, rel, buf);
    });
  });
  const want = process.env.E2E_PORT ? Number(process.env.E2E_PORT) : 0;
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(want, resolve); });
  const port = server.address().port;
  console.log(`e2e server: ${ROOT} on http://localhost:${port}/${process.env.E2E_PORT ? ' (E2E_PORT)' : ' (free port)'}`);
  let closed = false;
  const stop = () => { if (closed) return; closed = true; server.closeAllConnections?.(); server.close(); };
  process.on('exit', stop);
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { stop(); process.exit(130); });
  const fake = (pathname, text) => { fakes.set(pathname, text); built = null; };
  const unfake = (pathname) => { fakes.delete(pathname); built = null; };
  const wire = (pathname, text) => { wires.set(pathname, text); };
  const cut = (pathname) => { cuts.add(pathname); };
  const clear = () => { wires.clear(); cuts.clear(); };
  // The deck for `keep` only, through the app's own switch (DECK_OFF): for the steps that check the step-by-step
  // flow, which still serves lessons without parts and any module switched off. look.mjs looks at the deck everywhere.
  // deckOnly(null) puts the deck back everywhere.
  const deckOnly = (keep) => {
    if (!keep) { unfake('/src/core/reel.js'); return; }
    const off = MODULES.map((m) => m.id).filter((id) => !keep.includes(id));
    const src = fs.readFileSync(path.join(ROOT, 'src/core/reel.js'), 'utf8');
    if (!src.includes('export const DECK_OFF = [];')) throw new Error('reel.js: DECK_OFF not found');
    fake('/src/core/reel.js', src.replace('export const DECK_OFF = [];', `export const DECK_OFF = ${JSON.stringify(off)};`));
  };
  return { port, base: `http://localhost:${port}/`, stop, fake, unfake, wire, cut, clear, hits, deckOnly };
}

// `npm run serve`: node e2e/serve.mjs (port 8080 unless E2E_PORT is set)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.env.E2E_PORT ||= '8080';
  // rebuild the list every two seconds, so an edited file gets its new hash
  const s = await startServer(); setInterval(() => s.unfake('/__rebuild'), 2000);
}
