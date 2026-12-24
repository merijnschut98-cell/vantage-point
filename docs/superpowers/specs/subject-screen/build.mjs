// Five ideas for the subject page, as one file that opens anywhere. Run: node docs/superpowers/specs/subject-screen/build.mjs <folder with the small pictures>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const dir = process.argv[2];
const b64 = (f, t) => `data:${t};base64,${readFileSync(f).toString('base64')}`;
const pics = readdirSync(dir).filter((f) => f.endsWith('.webp')).map((f) => `.p-${f.slice(0, -5)}{background-image:url(${b64(`${dir}/${f}`, 'image/webp')})}`).join('\n');
const html = readFileSync(resolve(here, 'src.html'), 'utf8').replace('/*PICS*/', () => pics)
  .replace('{{FIG}}', () => b64(resolve(root, 'fonts/Figtree-Variable.woff2'), 'font/woff2')).replace('{{FRA}}', () => b64(resolve(root, 'fonts/Fraunces-Variable.woff2'), 'font/woff2'));
writeFileSync(resolve(here, 'subject-screen.html'), html);
