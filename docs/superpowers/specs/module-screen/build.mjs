// Five ideas for the module screen, as one file that opens anywhere. Run: node docs/superpowers/specs/module-screen/build.mjs <folder with pm.webp mt.webp ken.webp>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const dir = process.argv[2];
const b64 = (f, t) => `data:${t};base64,${readFileSync(f).toString('base64')}`;
let html = readFileSync(resolve(here, 'src.html'), 'utf8');
const put = { PM: b64(`${dir}/pm.webp`, 'image/webp'), MT: b64(`${dir}/mt.webp`, 'image/webp'), KEN: b64(`${dir}/ken.webp`, 'image/webp'),
  FIG: b64(resolve(root, 'fonts/Figtree-Variable.woff2'), 'font/woff2'), FRA: b64(resolve(root, 'fonts/Fraunces-Variable.woff2'), 'font/woff2') };
for (const [k, v] of Object.entries(put)) html = html.replaceAll(`{{${k}}}`, v);
writeFileSync(resolve(here, 'module-screen.html'), html);
