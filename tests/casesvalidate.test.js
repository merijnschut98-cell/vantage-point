// The hard case checks (design 5.3): each rule has a fixture that breaks it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCase, checkCaseParity, checkCaseList, caseProblems } from '../src/content/courses/validatecases.js';
import { CASES, loadCase } from '../src/content/cases/index.js';
import { MODULES, FIELDS } from '../src/content/courses/index.js';

const nl = await loadCase('eng.case.pomphuis', 'nl');
const en = await loadCase('eng.case.pomphuis', 'en');
const lessons = new Set(nl.debrief.takeaways.flatMap((t) => t.lessons));
const app = { texts: new Set(['een vraag uit de les']), lessons };
const copy = (c) => structuredClone(c);

const errorsOf = (change, base = nl) => {
  const c = copy(base);
  change(c);
  const errs = [];
  const warns = [];
  checkCase(c, 'nl', app, errs, warns);
  return { errs, warns };
};
const breaks = (name, change, expected) => test(`rule: ${name}`, () => {
  const { errs } = errorsOf(change);
  assert.ok(errs.some((e) => expected.test(e)), `${expected} not in ${JSON.stringify(errs)}`);
});

test('the two cases pass, in both languages and against each other', async () => {
  const { errors, warnings } = await caseProblems();
  assert.deepEqual(errors, []);
  assert.deepEqual(warnings, []);
});

const s = (c, id) => c.steps.find((x) => x.id === id);
const o = (c, sid, oid) => s(c, sid).options.find((x) => x.id === oid);

breaks('4 to 6 steps', (c) => { c.steps.length = 3; }, /3 steps/);
breaks('no review questions', (c) => { c.review = []; }, /review questions/);
breaks('3 to 5 cast', (c) => { c.cast.length = 2; }, /cast/);
breaks('a quote by a known person', (c) => { s(c, 's1').said[0].who = 'nobody'; }, /eng\.case\.pomphuis nl s1: unknown cast id nobody/);
breaks('step ids are unique', (c) => { s(c, 's2').id = 's1'; }, /duplicate step id/);
breaks('option ids are unique', (c) => { o(c, 's1', 'a').id = 'b'; }, /s1: duplicate option ids/);
breaks('option ids are one letter', (c) => { o(c, 's1', 'a').id = '__proto__'; }, /s1: option id/);
breaks('a tier', (c) => { o(c, 's1', 'a').tier = 'great'; }, /s1\.a: tier great/);
breaks('a reason of 20 to 90 words', (c) => { o(c, 's1', 'a').why = 'Kort.'; }, /s1\.a: why has 1 words/);
breaks('a reaction', (c) => { delete o(c, 's1', 'a').then; }, /s1\.a: no then/);
breaks('an answer for ask', (c) => { delete o(c, 's2', 'a').answer; }, /s2\.a: no answer/);
breaks('an option text', (c) => { o(c, 's1', 'a').text = ' '; }, /s1\.a: no text/);
breaks('3 to 5 options', (c) => { s(c, 's1').options.length = 2; }, /s1: 2 options/);
breaks('a best', (c) => { o(c, 's1', 'a').tier = 'ok'; }, /s1: no best/);
breaks('two best or ok', (c) => { o(c, 's1', 'd').tier = 'risky'; }, /s1: fewer than two/);
breaks('a risky or harm', (c) => { o(c, 's1', 'b').tier = 'ok'; o(c, 's1', 'b').sets = []; o(c, 's1', 'c').tier = 'ok'; }, /s1: no risky or harm/);
breaks('ask has five options', (c) => { s(c, 's2').options.pop(); }, /s2: ask needs 5/);
breaks('ask picks 2 or 3', (c) => { s(c, 's2').pick = 4; }, /s2: ask needs 5/);
breaks('a known step kind', (c) => { s(c, 's2').kind = 'order'; }, /s2: unknown kind order/);
breaks('a step without harm', (c) => { for (const x of c.steps.filter((y) => y.kind === 'choose')) { if (!x.options.some((y) => y.tier === 'harm')) x.options.find((y) => y.tier === 'risky').tier = 'harm'; } }, /no choose step without a harmful/);
breaks('a set flag is used', (c) => { o(c, 's1', 'b').sets.push('los'); }, /flag los is set and never used/);
breaks('a used flag is set', (c) => { c.ending.variants.push({ flag: 'spook', text: 'x' }); }, /flag spook is used and never set/);
breaks('a flag name is safe', (c) => { o(c, 's1', 'b').sets = ['constructor']; }, /s1\.b: flag name constructor/);
breaks('a step line only for a flag set earlier', (c) => { s(c, 's1').if = { traag: 'x' }; }, /s1: line for flag traag, which no earlier step sets/);
breaks('an answer line only for a flag set earlier', (c) => { o(c, 's2', 'a').if = { traag: 'x' }; }, /s2\.a: line for flag traag/);
breaks('a good choice leads to no bad ending', (c) => { o(c, 's1', 'a').sets = ['herkeur']; }, /s1\.a: tier best leads to ending herkeur/);
breaks('harmful endings first', (c) => { c.ending.variants.reverse(); }, /milder ending variant/);
breaks('one ending per flag', (c) => { c.ending.variants.push({ ...c.ending.variants[0] }); }, /two endings for flag zwijg/);
breaks('a default ending', (c) => { c.ending.default = ''; }, /no default ending/);
breaks('a debrief per step', (c) => { delete c.debrief.steps.s2; }, /debrief steps/);
breaks('a debrief per person', (c) => { delete c.debrief.people.ruud; }, /debrief people/);
breaks('a real split', (c) => { c.debrief.split = []; }, /no real split/);
breaks('what was unknowable', (c) => { delete c.debrief.unknowable; }, /debrief\.unknowable/);
breaks('2 or 3 takeaways', (c) => { c.debrief.takeaways.length = 1; }, /takeaways/);
breaks('lessons that exist', (c) => { c.debrief.takeaways[0].lessons = ['eng.quality.nope']; }, /unknown lesson eng\.quality\.nope/);
breaks('sources', (c) => { c.sources = []; }, /no sources/);
breaks('no option equals a lesson or bank text', (c) => { o(c, 's1', 'a').text = 'Een vraag uit de les.'; }, /s1\.a: option equals a lesson or bank text/);
breaks('no step question equals one', (c) => { app.texts.add('wat zou jij hier nu voorstellen te doen'); s(c, 's1').q = 'Wat zou jij hier nu voorstellen te doen?'; }, /s1: question equals/);
breaks('no markup', (c) => { o(c, 's1', 'a').then = '<b>x</b>'; }, /< or >/);

test('warnings: a long step, and best the longest or first too often', () => {
  const long = errorsOf((c) => { s(c, 's1').scene = 'woord '.repeat(130); });
  assert.ok(long.warns.some((w) => /s1: step text \d+ words/.test(w)), JSON.stringify(long.warns));
  const lengthy = errorsOf((c) => { for (const x of c.steps) x.options.find((y) => y.tier === 'best').text += ' en nog veel meer woorden erbij die niemand nodig heeft om dit te begrijpen'; });
  assert.ok(lengthy.warns.some((w) => /best option is the longest/.test(w)));
});

test('nl and en: same ids, tiers, flags, structure and numbers', () => {
  const run = (change) => { const e = copy(en); change(e); const errs = []; checkCaseParity(nl, e, errs); return errs; };
  assert.deepEqual(run(() => {}), []);
  assert.match(run((c) => { o(c, 's1', 'a').tier = 'ok'; }).join(), /differ in ids, tiers, flags or structure/);
  assert.match(run((c) => { o(c, 's1', 'b').sets = []; }).join(), /differ in ids/);
  assert.match(run((c) => { o(c, 's1', 'b').then = o(nl, 's1', 'b').then; }).join(), /\.steps\.s1\.options\.b\.then is the same in nl and en/);
  assert.match(run((c) => { c.opening.scene = c.opening.scene.replace('900', '800'); }).join(), /opening\.scene has other numbers/);
  assert.match(run((c) => { delete c.debrief.work; }).join(), /debrief\.work is missing in en/);
  assert.match(run((c) => { o(c, 's1', 'a').text = o(c, 's1', 'b').text; }).join(), /s1\.a|s1\.b/);
});

test('the case list: field, anchor, subject and titles', () => {
  const titles = Object.fromEntries(CASES.map((c) => [c.id, { nl: c.title.nl, en: c.title.en }]));
  const run = (change) => { const list = structuredClone(CASES); change(list); const errs = []; checkCaseList(list, titles, errs, MODULES, FIELDS); return errs.join('\n'); };
  assert.equal(run(() => {}), '');
  assert.match(run((l) => { l[0].anchor = 'eng.nope'; }), /eng\.case\.pomphuis: unknown anchor module eng\.nope/);
  assert.match(run((l) => { l[0].field = 'eng.field.nope'; }), /unknown field/);
  assert.match(run((l) => { l[0].subject = 'pm'; }), /subject/);
  assert.match(run((l) => { l[0].title.en = 'Other'; }), /title differs/);
  assert.match(run((l) => { l.push({ ...l[0] }); }), /listed twice/);
});
