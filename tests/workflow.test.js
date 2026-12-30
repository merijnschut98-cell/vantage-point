import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), '.github', 'workflows');
const read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');
const pages = read('pages.yml');
const ci = read('ci.yml');
const smoke = read('smoke.yml');
const sweeps = read('sweeps.yml');
const GATE = ['npm test', 'node src/content/courses/validate.js', 'node e2e/micro.mjs', 'node e2e/look.mjs', 'node e2e/account.mjs', 'node e2e/sync.mjs', 'node e2e/framed.mjs', 'node e2e/csp.mjs', 'node e2e/swupdate.mjs', 'node e2e/chart.mjs', 'node e2e/sheet.mjs'];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// the text of one top-level job: from "  name:" to the next two-space key or the end
function job(text, name) {
  const m = text.match(new RegExp('^  ' + name + ':\\s*$', 'm'));
  assert.ok(m, 'job ' + name + ' exists');
  const rest = text.slice(m.index + m[0].length);
  const next = rest.search(/^  [\w-]+:\s*$/m);
  return next < 0 ? rest : rest.slice(0, next);
}

test('every action is pinned to a commit', () => {
  for (const [file, text] of [['pages.yml', pages], ['ci.yml', ci], ['smoke.yml', smoke], ['sweeps.yml', sweeps]]) {
    const lines = text.split('\n').filter((l) => /^\s*-?\s*uses:\s*(\S+)/.test(l));
    assert.equal(lines.length, (text.match(/uses:/g) || []).length, file + ': every uses: is on its own line');
    assert.ok(lines.length > 0, file + ' uses actions');
    for (const l of lines) {
      const v = l.match(/uses:\s*(\S+)/)[1];
      assert.match(v, /^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/, file + ': ' + v);
      assert.match(l, /@[0-9a-f]{40}\s+# v\d+\.\d+\.\d+\s*$/, file + ': tag comment on ' + v);
    }
  }
});

test('the deploy cannot run unless every gate command ran', () => {
  const tests = job(pages, 'unit') + job(pages, 'micro') + job(pages, 'e2e');
  for (const c of GATE) {
    assert.match(tests, new RegExp('^\\s*-?\\s*run: ' + esc(c) + '\\s*$', 'm'), c);
  }
  assert.match(job(pages, 'build'), /^    needs: \[unit, micro, e2e\]\s*$/m);
  assert.match(job(pages, 'deploy'), /^    needs: build\s*$/m);
  for (const name of ['unit', 'micro', 'e2e']) {
    assert.ok(!/upload-pages-artifact|deploy-pages/.test(job(pages, name)), name);
  }
  assert.equal((pages.match(/actions\/upload-pages-artifact/g) || []).length, 1);
  assert.equal((pages.match(/actions\/deploy-pages/g) || []).length, 1);
  assert.ok(/upload-pages-artifact/.test(job(pages, 'build')));
  assert.ok(/deploy-pages/.test(job(pages, 'deploy')));
});

test('a failing gate cannot be waved through', () => {
  assert.ok(!/continue-on-error/.test(pages));
  assert.ok(!/\|\| true/.test(pages));
  assert.ok(!/--passWithNoTests/.test(pages));
  assert.ok(!/^\s*-?\s*if:/m.test(pages));
});

test('the test jobs cannot publish', () => {
  for (const name of ['unit', 'micro', 'e2e']) {
    const t = job(pages, name);
    assert.match(t, /permissions:\s*\n\s+contents: read/, name);
    assert.ok(!/pages:/.test(t) && !/id-token:/.test(t), name);
  }
});

test('there is no second way to deploy, and the site still gets every folder', () => {
  assert.deepEqual(fs.readdirSync(DIR).sort(), ['ci.yml', 'pages.yml', 'smoke.yml', 'sweeps.yml']);
  for (const text of [ci, smoke, sweeps]) assert.ok(!/deploy-pages|upload-pages-artifact|pull_request_target|secrets\./.test(text));
  assert.ok(!/pull_request_target/.test(pages) && !/pull_request_target/.test(ci));
  assert.ok(pages.split('\n').includes('          cp -r index.html styles.css manifest.webmanifest sw.js src icons brand fonts LICENSES.md _site/'));
});

test('the deploy still starts from the same branches and nothing else', () => {
  const on = pages.slice(pages.indexOf('on:'), pages.indexOf('permissions:'));
  assert.equal(on.trim(), 'on:\n  push:\n    branches: [main, claude/improvisation-practice-game-voon91]\n  workflow_dispatch:');
});

// The list of shell files is made from the files that are uploaded, and read back, before the upload.
test('the deploy lists and verifies the shell files before it uploads them', () => {
  const build = job(pages, 'build');
  const at = (s) => build.indexOf(s);
  assert.ok(at('cp -r index.html') > 0);
  assert.ok(at('node scripts/shell.mjs _site') > at('cp -r index.html'), 'the list is built after the files are collected');
  assert.ok(at('node scripts/shell.mjs --verify _site') > at('node scripts/shell.mjs _site'), 'and then verified');
  assert.ok(at('actions/upload-pages-artifact') > at('node scripts/shell.mjs --verify _site'), 'before the upload');
  assert.ok(!fs.existsSync('shell.json'), 'shell.json is never committed');
});

test('the smoke test runs its app steps on every push, the sweeps when a film or figure changes; neither can publish', () => {
  assert.match(smoke, /^on:\n  push:\n  workflow_dispatch:\n/m);
  assert.match(job(smoke, 'smoke'), /^      - run: E2E_SET=app node e2e\/smoke\.mjs$/m);
  assert.match(job(sweeps, 'sweeps'), /^      - run: E2E_SET=sweeps node e2e\/smoke\.mjs$/m);
  // what is swept, and what the sweeps load to do it: the app they boot, its styles and the script's own files
  for (const p of ['src/content/courses/films/**', 'src/content/courses/figures/**', 'src/ui/**', 'src/core/**', 'src/app.js', 'index.html', 'styles.css', 'brand/tokens.css',
    'e2e/smoke.mjs', 'e2e/micro.mjs', 'e2e/serve.mjs', 'e2e/workers.mjs', 'e2e/fixtures/**']) assert.ok(sweeps.includes(`      - ${p}\n`), p);
  assert.ok(sweeps.indexOf("      - '!src/core/version.js'\n") > sweeps.indexOf('      - src/core/**\n'), 'a push that only bumps the version does not run the sweeps');
  for (const text of [smoke, sweeps]) {
    assert.match(text, /^permissions:\n  contents: read\n/m);
    assert.ok(!/write|continue-on-error|\|\| true/.test(text), 'read-only, and a failure shows as one');
  }
});
