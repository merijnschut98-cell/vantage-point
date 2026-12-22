import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';

installFakeDom();
const { h } = await import('../src/ui/dom.js');

// A sink is a place where a string becomes markup or code. Every use is listed here with its count.
// To add one: name the source of every value in the commit message and show it is constant, numeric or escaped.
// Never a string that came from storage, sync or the user.
const ALLOWED = {
  'src/ui/dom.js': { innerHTML: 1, trustedSvg: 1 },
  'src/ui/icons.js': { innerHTML: 1 },
  'src/ui/subjectmap.js': { innerHTML: 1 },
  'src/ui/progress.js': { innerHTML: 2 },
  'src/ui/round.js': { innerHTML: 1 },
  'src/ui/film.js': { srcdoc: 2 },
  'src/ui/figure.js': { srcdoc: 1 },
  'src/ui/lesson.js': { trustedSvg: 1 },
  'src/ui/lessonview.js': { trustedSvg: 1 },
  'src/ui/flairui.js': { trustedSvg: 3 },
  'src/ui/partfinish.js': { trustedSvg: 1 },
  'src/ui/pathmap.js': { trustedSvg: 1 },
  'src/ui/standing.js': { trustedSvg: 1 },
};
// innerHTML and srcdoc also match the attribute forms: h() and setAttribute reach the same sinks.
const SINKS = {
  innerHTML: /\.innerHTML\b|[{,]\s*innerHTML\s*:|\[\s*['"`]innerHTML['"`]\s*\]|\bsetHTML(?:Unsafe)?\s*\(/g,
  outerHTML: /\.outerHTML\b|[{,]\s*outerHTML\s*:|\[\s*['"`]outerHTML['"`]\s*\]/g,
  srcdoc: /\.srcdoc\b|[{,]\s*srcdoc\s*:|\[\s*['"`]srcdoc['"`]\s*\]|setAttribute\(\s*['"`]srcdoc['"`]/g,
  insertAdjacentHTML: /insertAdjacentHTML/g, documentWrite: /document\.write/g,
  eval: /\beval\s*\(/g, newFunction: /new Function\b/g, domParser: /DOMParser|createContextualFragment/g,
  trustedSvg: /\btrustedSvg\b/g, html: /\bhtml\s*:/g,
};
// These two are attribute names of h(), so they count only where h() is called: a lesson text may say "html:".
const UI_ONLY = new Set(['trustedSvg', 'html']);

const root = new URL('../', import.meta.url);
const sources = () => [
  'sw.js',
  ...readdirSync(new URL('src/', root), { recursive: true })
    .map((f) => `src/${f.replaceAll('\\', '/')}`)
    .filter((f) => f.endsWith('.js') && !f.startsWith('src/vendor/')),
];

function sinksIn(file, code) {
  const ui = file.startsWith('src/ui/') || file === 'src/app.js';
  const found = {};
  for (const [name, re] of Object.entries(SINKS)) {
    if (UI_ONLY.has(name) && !ui) continue;
    const n = (code.match(re) || []).length;
    if (n) found[name] = n;
  }
  return found;
}

test('every DOM sink in the app is on the allowlist, with its count', () => {
  const found = {};
  for (const file of sources()) {
    const sinks = sinksIn(file, readFileSync(new URL(file, root), 'utf8'));
    if (Object.keys(sinks).length) found[file] = sinks;
  }
  assert.deepEqual(found, ALLOWED);
});

test('the attribute forms of a sink are counted too', () => {
  assert.deepEqual(sinksIn('src/ui/x.js', "h('iframe', { srcdoc: s }); f.setAttribute('srcdoc', s);"), { srcdoc: 2 });
  assert.deepEqual(sinksIn('src/ui/x.js', "h('div', { innerHTML: s }); el['innerHTML'] = s;"), { innerHTML: 2 });
});

test('h() no longer turns an html attribute into markup', () => {
  const el = h('div', { html: '<b>x</b>' });
  assert.equal(el.querySelectorAll('b').length, 0);
  assert.equal(el.innerHTML, '');
});
