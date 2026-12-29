// The Content Security Policy of index.html. Films and figures run as srcdoc frames that inherit it, so it lists
// the hash of every inline script of those pages.
//   node scripts/csp.mjs --write   rewrites the meta tag (run it after any change to a film or figure page)
//   node scripts/csp.mjs --check   exits 1 when the tag is out of date
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { inlineScripts } from '../src/core/framecsp.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SUPABASE = 'https://ysybqtdzcutmyabfwijl.supabase.co';
const CLAUDE = 'https://api.anthropic.com';
const FILMS = 'https://pub-11fcc989fdb04e8cb2f67d14e92da596.r2.dev';

export const inlineScriptHashes = (html) => inlineScripts(html).map((text) => `sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}`);

export function framePages() {
  return ['films', 'figures'].flatMap((dir) => {
    const rel = `src/content/courses/${dir}`;
    return fs.readdirSync(path.join(ROOT, rel), { recursive: true })
      .map((f) => `${rel}/${f.replaceAll('\\', '/')}`)
      .filter((f) => f.endsWith('.html'));
  }).sort().map((f) => path.join(ROOT, f));
}

export function policy(hashes) {
  const listed = [...new Set(hashes)].sort().map((h) => `'${h}'`);
  return [
    "default-src 'self'",
    ["script-src 'self'", ...listed].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    `media-src 'self' blob: ${FILMS}`,
    "font-src 'self'",
    `connect-src 'self' ${SUPABASE} ${CLAUDE} ${FILMS}`,
    "frame-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

export const metaTag = (content) => `<meta http-equiv="Content-Security-Policy" content="${content}">`;

const TAG = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;
const CHARSET = /^([ \t]*)<meta charset="utf-8">$/m;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2];
  if (mode !== '--write' && mode !== '--check') { console.error('usage: node scripts/csp.mjs --write | --check'); process.exit(2); }
  const file = path.join(ROOT, 'index.html');
  const index = fs.readFileSync(file, 'utf8');
  const tag = metaTag(policy(framePages().flatMap((f) => inlineScriptHashes(fs.readFileSync(f, 'utf8')))));
  const next = TAG.test(index) ? index.replace(TAG, () => tag) : index.replace(CHARSET, (line, indent) => `${line}\n${indent}${tag}`);
  if (!next.includes(tag)) { console.error('index.html has no <meta charset="utf-8"> line to put the policy after'); process.exit(1); }
  if (next === index) console.log('csp: index.html is up to date');
  else if (mode === '--write') { fs.writeFileSync(file, next); console.log('csp: index.html rewritten'); }
  else { console.error('csp: index.html is out of date: run `node scripts/csp.mjs --write`'); process.exit(1); }
}
