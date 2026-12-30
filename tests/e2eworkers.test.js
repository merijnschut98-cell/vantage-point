// The parallel runner of e2e/smoke.mjs: a worker that dies or a step nobody ran must fail the run.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkReports, claim, runWorkers } from '../e2e/workers.mjs';

test('checkReports: every step once is fine', () => {
  assert.deepEqual(checkReports([{ seen: ['a', 'b'], ran: ['a'] }, { seen: ['a', 'b'], ran: ['b'] }], 2), []);
});

test('checkReports: a dead worker, a step nobody ran, a step run twice and an empty file all fail', () => {
  assert.match(checkReports([{ seen: ['a'], ran: ['a'] }], 2).join(), /1 of 2 workers stopped/);
  assert.match(checkReports([{ seen: ['a', 'b'], ran: ['a'] }], 1).join(), /never ran: b/);
  assert.match(checkReports([{ seen: ['a'], ran: ['a'] }, { seen: ['a'], ran: ['a'] }], 2).join(), /ran 2 times: a/);
  assert.match(checkReports([{ seen: [], ran: [] }], 1).join(), /no steps/);
});

test('claim: the first worker gets a group, the next one does not; without workers always', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'claims-'));
  const old = process.env.E2E_CLAIMS;
  try {
    delete process.env.E2E_CLAIMS;
    assert.equal(claim('x'), true);
    assert.equal(claim('x'), true);
    process.env.E2E_CLAIMS = dir;
    assert.equal(claim('micro: 390/dark'), true);
    assert.equal(claim('micro: 390/dark'), false);
    assert.equal(claim('other'), true);
  } finally {
    if (old === undefined) delete process.env.E2E_CLAIMS; else process.env.E2E_CLAIMS = old;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('runWorkers: 0 when all is well, 1 when a worker reports an error or dies halfway', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'workers-'));
  const lib = new URL('../e2e/workers.mjs', import.meta.url).href;
  const file = path.join(dir, 'run.mjs');
  const log = console.log;
  fs.writeFileSync(file, `import { claim, REPORT } from ${JSON.stringify(lib)};
const mode = process.argv[2]; if (mode === 'warn') console.error('sh: ffmpeg: not found'); const seen = ['a', 'b', 'c']; const ran = [];
for (const g of seen) if (claim(g)) { ran.push(g); if (g === 'b' && mode === 'die') process.exit(0); }
console.log(REPORT + JSON.stringify({ seen, ran }));
if (mode === 'fail' && ran.includes('b')) { console.log('\\nERRORS:\\nb: broken'); process.exit(1); }`);
  try {
    console.log = () => {};
    assert.equal(await runWorkers(file, ['ok'], 2), 0);
    assert.equal(await runWorkers(file, ['warn'], 2), 0, 'a line on stderr is not a failure');
    assert.equal(await runWorkers(file, ['fail'], 2), 1);
    assert.equal(await runWorkers(file, ['die'], 2), 1, 'a silent exit is not a pass');
  } finally {
    console.log = log;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
