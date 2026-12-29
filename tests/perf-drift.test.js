// Drift (perf wiring): a wired module's app files are built from its drafts by scripts/perfwire.mjs. A draft edited
// afterwards changes nothing in the app, and a file edited by hand is lost at the next run. So, for every module that
// is wired and in the script's table: assemble in memory and compare with what is committed.
//
// Retiring this check for a module. Once its drafts are no longer the source (the content is edited in
// src/content/courses/ from then on), add the module id to RETIRED below, in the same commit as the first such edit,
// and remove its row from TABLE only if nothing else needs it (tests/perfwire.test.js pins the table to the index).
// Never run perfwire for a retired module again: it would write the old drafts over the newer files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TABLE, loadDrafts, assemble } from '../scripts/perfwire.mjs';
import { MODULES } from '../src/content/courses/index.js';

// perf.data and perf.kpis: since the model cards, their lessons and pictures are edited in src/content/courses/.
const RETIRED = ['perf.data', 'perf.kpis'];

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (name) => (fs.existsSync(path.join(ROOT, name)) ? fs.readFileSync(path.join(ROOT, name), 'utf8') : null);
const wired = MODULES.filter((m) => !m.coming && Object.hasOwn(TABLE, m.id) && !RETIRED.includes(m.id));

// What differs between the drafts and the committed app, as a list of names (empty: in step).
function drift(meta, drafts) {
  const { files, report } = assemble(meta.id, TABLE[meta.id], drafts);
  const stale = Object.entries(files).filter(([name, text]) => read(name) !== text).map(([name]) => name);
  const wiring = `docs/superpowers/content/drafts/${meta.id}/wiring.json`;
  if (read(wiring) !== `${JSON.stringify(report, null, 1)}\n`) stale.push(wiring);
  for (const [key, value] of Object.entries(report.entry)) {
    try { assert.deepEqual(meta[key], value); } catch { stale.push(`MODULES ${meta.id}.${key} (src/content/courses/index.js)`); }
  }
  return stale;
}
const draftsOf = (id) => loadDrafts(TABLE[id], path.join(ROOT, 'docs/superpowers/content/drafts', id));

test('drift: the committed files of every wired module are what its drafts give', async () => {
  for (const meta of wired) {
    assert.deepEqual(drift(meta, await draftsOf(meta.id)), [],
      `${meta.id}: drafts and app differ. Run "node scripts/perfwire.mjs ${meta.id}" and commit (the MODULES entry is pasted by hand from wiring.json). If the drafts are no longer the source, add the id to RETIRED in tests/perf-drift.test.js instead.`);
  }
});

test('drift: a draft edited after wiring is noticed (lesson, bank and index entry)', async () => {
  const meta = wired[0];
  if (!meta) return; // every module retired
  const drafts = structuredClone(await draftsOf(meta.id));
  drafts.lessons.en[0].lesson.title += ' edited';
  drafts.bank.nl += '// edited\n';
  drafts.lessons.nl[0].lesson.recall.pop();
  drafts.lessons.en[0].lesson.recall.pop();
  const [subject, slug] = meta.id.split('.');
  const stale = drift(meta, drafts);
  for (const name of [`src/content/courses/${subject}/${slug}.en.js`, `src/content/courses/banks/${meta.id}.nl.js`, `MODULES ${meta.id}.questions (src/content/courses/index.js)`]) {
    assert.ok(stale.includes(name), name);
  }
});
