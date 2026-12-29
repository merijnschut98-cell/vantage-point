// Makes model-cards-15.html: the page as one file that opens anywhere, without a web server or an outside address.
// Run: node docs/superpowers/content/drafts/model-cards/build-standalone.mjs
// After docs/superpowers/specs/model-cards/build-standalone.mjs; this one also knows a default export (the data files).
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../../..');

// Every module becomes a function that returns its exports, in the order they need each other.
const done = new Map();
const out = [];
function add(file) {
  if (done.has(file)) return done.get(file);
  const id = `m${done.size}`;
  done.set(file, id);
  let src = readFileSync(file, 'utf8');
  src = src.replace(/^import \{([^}]*)\} from '([^']+)';$/gm, (_, names, from) => `const {${names.replace(/ as /g, ': ')}} = ${add(resolve(dirname(file), from))};`);
  src = src.replace(/^import (\w+) from '([^']+)';$/gm, (_, name, from) => `const ${name} = ${add(resolve(dirname(file), from))}.dflt;`);
  src = src.replace(/^export default /m, 'const dflt = ');
  const names = [...src.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
  if (/^const dflt = /m.test(src)) names.push('dflt');
  src = src.replace(/^export (?=const|function)/gm, '');
  if (/^(import|export)\b/m.test(src)) throw new Error(`${file}: an import or export this script does not know`);
  out.push(`// ${relative(root, file)}\nconst ${id} = (() => {\n${src}\nreturn { ${names.join(', ')} };\n})();`);
  return id;
}
add(resolve(here, 'deck.js'));
const js = `\n${out.join('\n')}\n`;
new Script(js); // a syntax error stops the build
if (js.includes('</script')) throw new Error('a closing script tag in the code');

// Of the fonts only the two that these cards use, inside the file.
const FONTS = ['Figtree-Variable.woff2', 'Fraunces-Variable.woff2'];
let css = ['brand/tokens.css', 'styles.css'].map((f) => readFileSync(resolve(root, f), 'utf8')).join('\n') + readFileSync(resolve(here, '../../../specs/model-cards/cards.css'), 'utf8') + readFileSync(resolve(here, 'extra.css'), 'utf8');
css = css.replace(/@font-face\s*\{[^}]*\}/g, (face) => {
  const f = FONTS.find((x) => face.includes(`/${x}`));
  return f ? face.replace(/url\([^)]*\)/, () => `url(data:font/woff2;base64,${readFileSync(resolve(root, 'fonts', f)).toString('base64')})`) : '';
});
css = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*\n+/g, '\n');
if (/@import|url\((?!data:)/.test(css)) throw new Error('an outside address in the styles');

const hash = (s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;
let html = readFileSync(resolve(here, 'index.html'), 'utf8');
html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, () => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${hash(js)}; style-src ${hash(css)}; font-src data:; base-uri 'none'; form-action 'none'">`);
html = html.replace(/ *<link rel="stylesheet"[^>]*>\n/g, '').replace('</head>', () => `<style>${css}</style>\n</head>`);
html = html.replace(/<script type="module" src="deck.js"><\/script>/, () => `<script>${js}</script>`);
writeFileSync(resolve(here, 'model-cards-15.html'), html);
console.log('model-cards-15.html', Math.round(Buffer.byteLength(html) / 1024), 'kB');
