import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The install handler maps SHELL to Requests and hands them to cache.addAll. A
// hole in the array (a doubled comma, left by a merge) becomes `undefined`,
// addAll rejects and the new service worker never installs.
test('the service-worker SHELL list has no holes and no duplicates', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const body = sw.split('const SHELL')[1].split('];')[0].split('[').slice(1).join('[');
  assert.ok(!/'\s*,\s*,/.test(body), 'no doubled comma in SHELL');
  const items = [...body.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.equal(new Set(items).size, items.length, 'no duplicate SHELL entry');
});

// A file the app imports that is not in the list is missing offline, and then the whole app does not start. A merge by
// hand of this long list lost one (24 Dec).
test('every file the app loads at the start is in the SHELL list', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const list = new Set([...sw.split('const SHELL')[1].split('];')[0].matchAll(/'([^']+)'/g)].map((m) => m[1]));
  const root = new URL('../', import.meta.url).href;
  const seen = new Set();
  const visit = (href) => {
    if (seen.has(href)) return;
    seen.add(href);
    for (const m of readFileSync(new URL(href), 'utf8').matchAll(/^(?:import|export)\b[^'"`;]*?from\s*'(\.[^']+)'|^import\s*'(\.[^']+)'/gm)) visit(new URL(m[1] || m[2], href).href);
  };
  visit(`${root}src/app.js`);
  assert.ok(seen.size > 80, `${seen.size} files followed`);
  assert.deepEqual([...seen].map((x) => x.slice(root.length)).filter((x) => !list.has(x)), []);
});

// The cheat sheet loads on demand, so the walk above does not reach it; it has to work without a network.
test('the cheat sheet is in the SHELL list, every sheet with it', async () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const { SHEETS } = await import('../src/content/courses/sheetlist.js');
  for (const f of ['src/ui/sheetloader.js', 'src/ui/sheet.js', 'src/core/sheet.js', 'src/content/courses/sheetlist.js', ...SHEETS.map((id) => `src/content/courses/sheets/${id}.js`)]) assert.ok(sw.includes(`'${f}'`), f);
});
