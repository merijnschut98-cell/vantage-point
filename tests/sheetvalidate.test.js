// The cheat sheets (design docs/superpowers/specs/2026-12-24-cheat-sheet-design.md): the two real sheets pass, and
// every rule that keeps a line true fails when it is broken.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHEETS, hasSheet, loadSheet, metaOf } from '../src/content/courses/index.js';
import { LIMITS, sourceText, stamp, sheetProblems, allSheetProblems, lessonsFor } from '../src/content/courses/validatesheet.js';

const clone = (x) => JSON.parse(JSON.stringify(x));
const sheet = await loadSheet('pm.intake');
const meta = metaOf('pm.intake');
const lessonsBy = await lessonsFor('pm.intake');
const problems = (change, lessons = lessonsBy) => {
  const s = clone(sheet);
  if (change) change(s);
  return sheetProblems(s, meta, lessons);
};
const one = (errs, re) => assert.ok(errs.some((e) => re.test(e)), `${re} not in ${JSON.stringify(errs)}`);
const scope = (s) => s.topics.find((t) => t.id === 'scope');

test('the two sheets are listed, load and pass', async () => {
  assert.deepEqual(SHEETS, ['eng.flow', 'pm.intake']);
  assert.ok(hasSheet('eng.flow') && !hasSheet('pm.plan'));
  assert.equal(await loadSheet('pm.plan'), null);
  assert.equal((await loadSheet('eng.flow')).id, 'eng.flow');
  assert.deepEqual(await allSheetProblems(), []);
});

test('sourceText: a gist, the teaching text of a micro lesson, or nothing', () => {
  assert.ok(sourceText(lessonsBy.nl, 'pm.intake.ask'));
  assert.ok(sourceText(lessonsBy.nl, 'pm.intake.ask#cost'));
  assert.equal(sourceText(lessonsBy.nl, 'pm.intake.ask#nope'), null);
  assert.equal(sourceText(lessonsBy.nl, 'pm.intake.nope'), null);
  assert.match(stamp('a', 'b'), /^[0-9a-f]{8}$/);
  assert.notEqual(stamp('a', 'b'), stamp('a', 'c'));
});

test('a changed lesson text is named, with the stamp to set', () => {
  const changed = clone(lessonsBy);
  const lesson = changed.nl.find((l) => l.id === 'pm.intake.done');
  lesson.parts.find((p) => p.id === 'goal').teach.push('Nieuw.');
  one(problems(null, changed), /scope\.core.*changed.*at: '[0-9a-f]{8}'/);
});

test('a number that the source does not have', () => {
  one(problems((s) => { scope(s).num.t.nl = 'Laat accepteren op 9 weken.'; }), /scope\.num\.nl: the number 9/);
});

test('an altered quoted question', () => {
  one(problems((s) => { scope(s).ask.t.en = '“What do we drop to make a room?”'; }), /ask\.en: the quoted question/);
});

test('a term that differs from the lesson, or is not there', () => {
  one(problems((s) => { scope(s).terms[0].d.nl = 'Iets anders.'; }), /differs from the lesson/);
  one(problems((s) => { scope(s).terms[0].i = 40; }), /not found/);
  one(problems((s) => { scope(s).terms.length = 1; }), /1 terms/);
});

test('too many words', () => {
  one(problems((s) => { scope(s).core.t.nl = Array(LIMITS.core + 1).fill('woord').join(' '); }), /at most 14/);
});

test('a source from Gevorderd, or from another topic', () => {
  const s3 = meta.topics.find((t) => t.id === 'scope').levels[2];
  one(problems((s) => { scope(s).core.src = s3; }), /not Basis or Werkkennis/);
  one(problems((s) => { scope(s).terms[0].src = 'pm.intake.ask'; }), /not Basis or Werkkennis/);
});

test('a topic missing, a required line missing, a level without a source', () => {
  one(problems((s) => { s.topics.pop(); }), /topics differ/);
  one(problems((s) => { delete scope(s).warn; }), /scope\.warn is missing/);
  assert.deepEqual(problems((s) => { delete scope(s).num; }), []);
  one(problems((s) => { scope(s).core.src = 'pm.intake.done#nope'; }), /not found/);
});

test('angle brackets and a missing language', () => {
  one(problems((s) => { scope(s).core.t.nl = '<b>vet</b>'; }), /no angle brackets/);
  one(problems((s) => { delete scope(s).core.t.en; }), /no en text/);
});

test('the list and the files agree, and a file carries its own name', async () => {
  one(await allSheetProblems({ ids: ['eng.flow'], files: ['eng.flow', 'pm.intake'] }), /pm\.intake.*not listed/);
  one(await allSheetProblems({ ids: ['eng.flow', 'pm.intake', 'pm.plan'], files: ['eng.flow', 'pm.intake'] }), /pm\.plan.*no file/);
  one(await allSheetProblems({ ids: ['pm.plan'], files: ['pm.plan'], load: async () => clone(sheet) }), /its id is pm\.intake/);
});

test('a model card is one that a Basis or Werkkennis micro lesson of this topic shows', () => {
  assert.equal(scope(sheet).model, 'pm.intake.charter.layout');
  assert.deepEqual(problems((s) => { delete scope(s).model; }), [], 'may be left out');
  const re = /scope: model .* is not/;
  one(problems((s) => { scope(s).model = 'pm.intake.nope'; }), re);
  one(problems((s) => { scope(s).model = 'pm.intake.sipoc.whatis'; }), re); // Gevorderd
  one(problems((s) => { scope(s).model = 'pm.intake.ask.layers'; }), re); // another topic
  one(problems((s) => { scope(s).model = ''; }), re);
});
