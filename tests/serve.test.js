// e2e/serve.mjs serves the service worker as the deploy does (design: 2026-12-22-sw-update-design.md).
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { startServer } from '../e2e/serve.mjs';
import { shellOf } from '../scripts/shell.mjs';

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const server = await startServer();
after(() => server.stop());
const get = async (p) => { const res = await fetch(server.base + p); return { res, buf: Buffer.from(await res.arrayBuffer()) }; };
const pinOf = (sw) => (/^const LIST_SHA = '([0-9a-f]{64})';$/m.exec(sw) || [])[1];

test('sw.js is served with the hash of shell.json, and the list has the hash of every file as served', async () => {
  const sw = (await get('sw.js')).buf.toString('utf8');
  const list = await get('shell.json');
  assert.equal(list.res.headers.get('content-type'), 'application/json');
  assert.equal(pinOf(sw), sha(list.buf));
  const files = JSON.parse(list.buf.toString('utf8')).files;
  assert.deepEqual(Object.keys(files), shellOf(fs.readFileSync('sw.js', 'utf8')));
  for (const p of ['./', 'index.html', 'src/app.js', 'fonts/Inter-Variable.woff2']) assert.equal(files[p], sha((await get(`${p}?v=${files[p]}`)).buf), p);
});

test('a fake is part of the site: the list and the pin change with it', async () => {
  const before = pinOf((await get('sw.js')).buf.toString('utf8'));
  server.fake('/src/content/tips.js', 'export const fake = 1;\n');
  const sw = (await get('sw.js')).buf.toString('utf8');
  const list = await get('shell.json');
  assert.notEqual(pinOf(sw), before);
  assert.equal(pinOf(sw), sha(list.buf));
  assert.equal(JSON.parse(list.buf.toString('utf8')).files['src/content/tips.js'], sha(Buffer.from('export const fake = 1;\n')));
  server.unfake('/src/content/tips.js');
  assert.equal(pinOf((await get('sw.js')).buf.toString('utf8')), before);
});

test('a wire body is sent while the list keeps the real hash; a cut path fails; clear undoes both', async () => {
  const files = JSON.parse((await get('shell.json')).buf.toString('utf8')).files;
  server.wire('/src/content/tips.js', 'an old copy');
  assert.equal((await get('src/content/tips.js')).buf.toString('utf8'), 'an old copy');
  assert.equal(JSON.parse((await get('shell.json')).buf.toString('utf8')).files['src/content/tips.js'], files['src/content/tips.js']);
  server.cut('/src/content/tips.js');
  await assert.rejects(get('src/content/tips.js'));
  server.clear();
  assert.equal(sha((await get('src/content/tips.js')).buf), files['src/content/tips.js']);
});

test('every request is logged with its query', async () => {
  server.hits.length = 0;
  await get('styles.css?v=abc');
  assert.deepEqual(server.hits, ['/styles.css?v=abc']);
});

test('a worker without the pin line is served as it is', async () => {
  server.fake('/sw.js', "const CACHE = 'vantage-point-v1';\nconst SHELL = ['./'];\n");
  assert.equal((await get('sw.js')).buf.toString('utf8'), "const CACHE = 'vantage-point-v1';\nconst SHELL = ['./'];\n");
  assert.equal((await get('shell.json')).res.status, 404);
  server.unfake('/sw.js');
});
