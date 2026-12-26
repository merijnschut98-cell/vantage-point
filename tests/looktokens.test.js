import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Look Task 2: light tokens copied from the look-and-feel spec, Figtree for reading, the 2 px line.
const raw = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
const firstRoot = css.match(/:root\s*\{([^}]*)\}/)[1];
const tok = (block, name) => (block.match(new RegExp(`${name}\\s*:\\s*([^;]+);`)) || [])[1]?.trim();
const rule = (sel) => rules.find((r) => r.sel === sel) || rules.find((r) => r.sel.split(',').map((x) => x.trim()).includes(sel));

test('the light block carries the spec values', () => {
  const want = {
    '--bg': '#F4F1EA', '--card': '#FBF9F4', '--ink': '#17231C', '--heading': '#17231C', '--muted': '#626C65',
    '--primary': '#17231C', '--on-primary': '#FFFFFF', '--accent': '#276F81', '--accent-dark': '#1C5563',
    '--ink-2': '#4F5B53', '--hairline': 'rgba(20,32,26,.10)',
  };
  for (const [k, v] of Object.entries(want)) assert.equal(tok(firstRoot, k), v, k);
  assert.match(tok(firstRoot, '--font-read'), /^'Figtree', var\(--font-body\)$/);
});

test('both dark blocks define --ink-2 and --hairline', () => {
  const darks = [...css.matchAll(/(:root:not\(\[data-theme="light"\]\)|:root\[data-theme="dark"\])\s*\{([^}]*)\}/g)].filter((m) => /--bg:/.test(m[2]));
  assert.equal(darks.length, 2);
  for (const m of darks) { assert.ok(tok(m[2], '--ink-2'), 'ink-2'); assert.ok(tok(m[2], '--hairline'), 'hairline'); }
});

test('Figtree is declared, body reads in it, the line is 2 px', () => {
  assert.match(css, /@font-face\s*\{[^}]*font-family:\s*'Figtree'[^}]*Figtree-Variable\.woff2/);
  assert.match(rule('body').body, /var\(--font-read\)/);
  assert.match(rule('.bar').body, /height:\s*2px/);
  assert.match(rule('.pbar').body, /height:\s*2px/);
  assert.match(rule('.btn').body, /border-radius:\s*10px/);
  assert.match(rule('.card').body, /border-radius:\s*14px/);
});

test('no rule sets text-transform uppercase', () => {
  assert.deepEqual(rules.filter((r) => /text-transform:\s*uppercase/.test(r.body)).map((r) => r.sel), []);
});

test('the font file exists and is in SHELL', () => {
  assert.ok(fs.existsSync(new URL('../fonts/Figtree-Variable.woff2', import.meta.url)));
  assert.match(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').split('const SHELL')[1].split('];')[0], /'fonts\/Figtree-Variable\.woff2'/);
});
