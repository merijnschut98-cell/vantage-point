// Runs one e2e script in several processes at once. Every worker walks the same file from top to
// bottom; before each group of steps it tries to claim that group (an atomic mkdir), and only the
// worker that got it runs the steps. So a free worker always takes the next group, no group runs
// twice, and the steps inside a group keep their order and their shared page.
// The parent checks that every step the file holds was run by exactly one worker: a worker that
// dies halfway fails the run, it cannot make steps disappear.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// The line a worker prints when it is through: { seen: all step names in the file, ran: the ones it ran }.
export const REPORT = '@@e2e-report ';

export const isWorker = () => !!process.env.E2E_CLAIMS;

// true for the first worker that asks for this group (always true without workers).
export function claim(group) {
  if (!isWorker()) return true;
  try { fs.mkdirSync(path.join(process.env.E2E_CLAIMS, encodeURIComponent(group))); return true; } catch (e) {
    if (e.code === 'EEXIST') return false;
    throw e;
  }
}

// What is wrong with the reports of a run, as lines; empty when every step ran exactly once.
export function checkReports(reports, workers) {
  const bad = [];
  if (reports.length !== workers) bad.push(`${workers - reports.length} of ${workers} workers stopped before the end`);
  const times = new Map();
  for (const r of reports) for (const n of r.ran) times.set(n, (times.get(n) || 0) + 1);
  const seen = new Set(reports.flatMap((r) => r.seen));
  for (const n of seen) if (!times.has(n)) bad.push(`step never ran: ${n}`);
  for (const [n, k] of times) if (k > 1) bad.push(`step ran ${k} times: ${n}`);
  if (!seen.size) bad.push('no steps found');
  return bad;
}

// Starts the workers, passes their output on line by line, and resolves to the exit code.
export async function runWorkers(file, args, workers) {
  const claims = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-claims-'));
  const started = Date.now();
  const reports = [];
  const errors = [];
  const kids = [];
  let bugs = 0;
  for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => { for (const k of kids) k.kill(sig); });
  const codes = await Promise.all(Array.from({ length: workers }, (_, i) => new Promise((resolve) => {
    const kid = spawn(process.execPath, [file, ...args], { env: { ...process.env, E2E_CLAIMS: claims, E2E_WORKER: String(i) }, stdio: ['ignore', 'pipe', 'pipe'] });
    kids.push(kid);
    let inErrors = false;
    const lines = (stream, onLine) => {
      let rest = '';
      stream.setEncoding('utf8');
      stream.on('data', (d) => { const all = (rest + d).split('\n'); rest = all.pop(); all.forEach(onLine); });
      stream.on('end', () => { if (rest) onLine(rest); });
    };
    lines(kid.stdout, (l) => {
      if (l.startsWith(REPORT)) { reports.push(JSON.parse(l.slice(REPORT.length))); return; }
      if (l === 'ERRORS:') { inErrors = true; return; }
      if (inErrors) { if (l) errors.push(l); return; }
      if (l.startsWith('BUG ')) bugs += 1;
      if (l && l !== 'all good' && !l.startsWith('e2e server:')) console.log(l);
    });
    // Shown, not counted: a crash already fails the run through its exit code and missing report.
    lines(kid.stderr, (l) => { if (l) console.log(`[worker ${i}] ${l}`); });
    kid.on('close', (code) => resolve(code));
  })));
  fs.rmSync(claims, { recursive: true, force: true });
  errors.push(...checkReports(reports, workers));
  const ran = reports.reduce((n, r) => n + r.ran.length, 0);
  console.log(`\n${ran} steps in ${Math.round((Date.now() - started) / 1000)} s with ${workers} workers${bugs ? `, ${bugs} known app bugs still there (BUG above)` : ''}`);
  if (errors.length || codes.some((c) => c !== 0)) { console.log(`\nERRORS:\n${errors.join('\n') || `exit codes ${codes.join(', ')}`}`); return 1; }
  console.log('\nall good');
  return 0;
}
