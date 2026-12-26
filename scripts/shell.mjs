import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PIN = "const LIST_SHA = '';";
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

export function shellOf(swText) {
  const body = swText.split('const SHELL = [')[1];
  if (body === undefined) throw new Error('shell: sw.js has no SHELL list');
  return [...body.split('];')[0].matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

export function cacheOf(swText) {
  const m = /^const CACHE = '(vantage-point-v\d{1,6})';$/m.exec(swText);
  if (!m) throw new Error('shell: sw.js has no CACHE name of the form vantage-point-vN');
  return m[1];
}

export function buildShell(swText, read) {
  if (swText.split(PIN).length !== 2) throw new Error(`shell: sw.js must hold the line ${PIN} exactly once`);
  const list = shellOf(swText);
  const files = {};
  const problems = [];
  for (const p of list) {
    if (p in files) { problems.push(`${p}: listed twice`); continue; }
    if (p !== './' && !/^[A-Za-z0-9_][A-Za-z0-9_.-]*(\/[A-Za-z0-9_][A-Za-z0-9_.-]*)*$/.test(p)) { problems.push(`${p}: not a plain relative path`); continue; }
    let buf;
    try { buf = read(p === './' ? 'index.html' : p); } catch { problems.push(`${p}: not in the site`); continue; }
    files[p] = sha(buf);
  }
  if (problems.length) throw new Error(`shell: ${problems.length} problem(s)\n${problems.join('\n')}`);
  const json = JSON.stringify({ v: 1, cache: cacheOf(swText), files });
  const listSha = sha(Buffer.from(json, 'utf8'));
  return { json, sha: listSha, sw: swText.replace(PIN, `const LIST_SHA = '${listSha}';`), count: list.length };
}

export function verifySite(dir) {
  const sw = fs.readFileSync(path.join(dir, 'sw.js'), 'utf8');
  const pin = /^const LIST_SHA = '([0-9a-f]{64})';$/m.exec(sw);
  if (!pin) throw new Error('shell: the site\'s sw.js has no filled LIST_SHA');
  const json = fs.readFileSync(path.join(dir, 'shell.json'));
  if (sha(json) !== pin[1]) throw new Error('shell: shell.json does not match LIST_SHA');
  const list = JSON.parse(json.toString('utf8'));
  if (list.cache !== cacheOf(sw)) throw new Error('shell: shell.json names another CACHE');
  const want = shellOf(sw);
  if (JSON.stringify(Object.keys(list.files)) !== JSON.stringify(want)) throw new Error('shell: shell.json and SHELL list differ');
  for (const p of want) {
    if (sha(fs.readFileSync(path.join(dir, p === './' ? 'index.html' : p))) !== list.files[p]) throw new Error(`shell: ${p} does not match its hash`);
  }
  return want.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [a, b] = process.argv.slice(2);
  try {
    if (a === '--check') {
      const out = buildShell(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), (p) => fs.readFileSync(path.join(ROOT, p)));
      console.log(`shell ok: ${out.count} files, list ${out.sha.slice(0, 12)}`);
    } else if (a === '--verify' && b) {
      console.log(`shell verified: ${verifySite(path.resolve(b))} files`);
    } else if (a && !a.startsWith('--')) {
      const dir = path.resolve(a);
      const out = buildShell(fs.readFileSync(path.join(dir, 'sw.js'), 'utf8'), (p) => fs.readFileSync(path.join(dir, p)));
      fs.writeFileSync(path.join(dir, 'shell.json'), out.json);
      fs.writeFileSync(path.join(dir, 'sw.js'), out.sw);
      console.log(`shell written: ${out.count} files, list ${out.sha.slice(0, 12)}`);
    } else { console.error('usage: node scripts/shell.mjs <site dir> | --check | --verify <site dir>'); process.exit(2); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
