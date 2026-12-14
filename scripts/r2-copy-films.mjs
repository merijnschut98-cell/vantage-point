// Copy every film the app uses from Supabase storage to a Cloudflare R2 bucket.
// Run on your own computer, after `npx wrangler login`:
//   node scripts/r2-copy-films.mjs --bucket vantage-films
//   node scripts/r2-copy-films.mjs --bucket vantage-films --check https://pub-xxxx.r2.dev
// The first form uploads (it skips nothing, so a rerun simply overwrites).
// The second form uploads nothing: it asks R2 for each film and compares the size
// with the manifest. It reads the film list from the manifest, so films that the
// app no longer uses are not copied. No key or password passes through this script:
// wrangler uses the login from `wrangler login`.
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const arg = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const bucket = arg('--bucket');
const check = arg('--check');
if (!bucket && !check) {
  console.error('Usage: node scripts/r2-copy-films.mjs --bucket <name>  |  --check <public R2 URL>');
  process.exit(1);
}

// The film list: the repository's manifest when this file sits in the repository,
// otherwise the live site's copy, so the script also works as a single file.
const LOCAL = new URL('../src/content/courses/films/manifest.json', import.meta.url);
const manifest = existsSync(LOCAL)
  ? JSON.parse(readFileSync(LOCAL, 'utf8'))
  : await (await fetch('https://www.vantagepoint-academy.nl/src/content/courses/films/manifest.json')).json();
const SOURCE = 'https://ysybqtdzcutmyabfwijl.supabase.co/storage/v1/object/public/films';
const jobs = [];
for (const [id, film] of Object.entries(manifest.films)) {
  for (const lang of ['nl', 'en']) if (film[lang]) jobs.push({ id, lang, bytes: film[lang].bytes });
}
console.log(`${jobs.length} files (${(jobs.reduce((s, j) => s + j.bytes, 0) / 1e6).toFixed(0)} MB)`);

if (check) {
  let bad = 0;
  for (const j of jobs) {
    const r = await fetch(`${check.replace(/\/$/, '')}/${j.id}/${j.lang}.mp4`, { method: 'HEAD' });
    const size = Number(r.headers.get('content-length'));
    const ok = r.ok && size === j.bytes;
    if (!ok) { bad++; console.log(`MISSING OR WRONG  ${j.id}/${j.lang}.mp4  status ${r.status}, ${size} bytes, expected ${j.bytes}`); }
  }
  console.log(bad ? `${bad} of ${jobs.length} not right` : `all ${jobs.length} films are in R2 with the right size`);
  process.exit(bad ? 1 : 0);
}

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const dir = mkdtempSync(join(tmpdir(), 'films-'));
let n = 0;
try {
  for (const j of jobs) {
    n++;
    const res = await fetch(`${SOURCE}/${j.id}/${j.lang}.mp4`);
    if (!res.ok) throw new Error(`download failed: ${j.id}/${j.lang}.mp4 (${res.status})`);
    const file = join(dir, `${j.id}.${j.lang}.mp4`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    execFileSync(npx, ['wrangler', 'r2', 'object', 'put', `${bucket}/${j.id}/${j.lang}.mp4`,
      '--file', file, '--content-type', 'video/mp4', '--cache-control', 'public,max-age=31536000', '--remote'],
      { stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32' });
    rmSync(file);
    console.log(`${n}/${jobs.length}  ${j.id}/${j.lang}.mp4`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log('done. Now run the --check form with the public URL of the bucket.');
