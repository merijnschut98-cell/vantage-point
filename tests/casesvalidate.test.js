// The hard case checks (design 5.3): each rule has a fixture that breaks it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCase, checkCaseParity, checkCaseList, checkVersion, LOCKS, caseProblems } from '../src/content/courses/validatecases.js';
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

test('every case passes, in both languages and against each other', async () => {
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

breaks('a version', (c) => { delete c.v; }, /v undefined/);
breaks('step ids that are safe', (c) => { s(c, 's1').id = 's.1'; }, /step id s\.1/);
breaks('a harmful choice has its own ending', (c) => { c.ending.variants = c.ending.variants.filter((v) => v.flag !== 'oring'); }, /s4\.b: harmful, but without an ending/);
breaks('a harmful question has its own ending too', (c) => { o(c, 's2', 'd').tier = 'harm'; }, /s2\.d: harmful, but without an ending/);
breaks('each ending has a month', (c) => { delete c.ending.variants[0].month; }, /ending zwijg: month/);
breaks('people have a name, a role and a wish', (c) => { delete c.cast[0].wants; }, /cast ruud: no wants/);
breaks('a quote has a line', (c) => { s(c, 's1').said[0] = { who: 'lisa' }; }, /s1: empty quote/);
breaks('a takeaway links to a lesson', (c) => { c.debrief.takeaways[0].lessons = []; }, /takeaway 1/);
breaks('ask has a best question', (c) => { for (const x of s(c, 's2').options) x.tier = 'ok'; }, /s2: no best/);
breaks('ask has a weak question', (c) => { for (const x of s(c, 's2').options) x.tier = 'best'; }, /s2: nothing risky/);
breaks('sets is a list', (c) => { o(c, 's3', 'b').sets = 'traag'; }, /s3\.b: sets/);
breaks('no unknown field, so a typing error is seen', (c) => { o(c, 's3', 'b').set = ['traag']; }, /s3\.b: unknown field set/);
breaks('no draft marks left', (c) => { s(c, 's1').scene += ' [check]'; }, /draft mark/);
breaks('no hidden characters', (c) => { o(c, 's1', 'a').then += '\u202e'; }, /hidden character/);
breaks('no letter of an option in a text, they are shuffled', (c) => { o(c, 's1', 'a').why += ' Beter dan optie B.'; }, /names an option by its letter/);
breaks('no reaction twice', (c) => { o(c, 's1', 'c').then = o(c, 's1', 'a').then; }, /s1\.a.*same|s1\.c.*same/);

test('a changed option must be judged: raise v or not, and lock it again', () => {
  const errs = [];
  checkVersion(nl, LOCKS, errs);
  assert.deepEqual(errs, []);
  const run = (change, locks = LOCKS) => { const c = copy(nl); change(c); const e = []; checkVersion(c, locks, e); return e.join(); };
  assert.match(run((c) => { o(c, 's1', 'a').text += ' Nu.'; }), /options changed.*raise v.*'1:[0-9a-z]+'/);
  assert.match(run((c) => { o(c, 's1', 'a').tier = 'ok'; }), /options changed/);
  assert.match(run((c) => { c.v = 2; }), /options changed|'2:/);
  assert.equal(run((c) => { o(c, 's1', 'a').why += ' Meer uitleg.'; }), '', 'a reason may change freely');
  assert.match(run(() => {}, {}), /no lock/);
});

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
  assert.match(run((l) => { l[0].anchor = 'eng.gridbasics'; }), /anchor eng\.gridbasics is not in field eng\.field\.run/);
  assert.match(run((l) => { delete l[0].minutes; }), /minutes/);
  const growing = MODULES.map((m) => (m.id === CASES[0].anchor ? { ...m, comingTopics: ['x'] } : m));
  const errs = [];
  checkCaseList(CASES, titles, errs, growing, FIELDS);
  assert.match(errs.join(), /anchor eng\.quality is not complete, so the case never opens/);
});

// Merijn: per subject, one case per field, open when its module is finished.
test('the nine after the pilots each stand on their own module', () => {
  const at = Object.fromEntries(CASES.map((c) => [c.id, c.anchor]));
  assert.deepEqual(at, {
    'eng.case.pomphuis': 'eng.quality', 'eng.case.ovenlager': 'eng.maintenance', 'eng.case.lasstroom': 'eng.joining',
    'eng.case.aansluiting': 'eng.gridops', 'eng.case.modem': 'eng.ot', 'eng.case.proefje': 'eng.improve',
    'pm.case.omstellen': 'pm.stuck', 'pm.case.golive': 'pm.itproject', 'pm.case.overdracht': 'pm.land',
    'pm.case.wiezei': 'pm.consult', 'pm.case.aanvoerder': 'pm.lead',
  });
  assert.equal(new Set(Object.values(at)).size, CASES.length, 'a module opens one case');
});

test('every case is stored for use without a network', async () => {
  const { readFileSync } = await import('node:fs');
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const c of CASES) for (const lang of ['nl', 'en']) assert.ok(sw.includes(`'src/content/cases/${c.id}.${lang}.js'`), `${c.id} ${lang}`);
});

test('the Dutch case speaks of the projectopdracht, as the lessons do', async () => {
  for (const meta of CASES) {
    const c = structuredClone(await loadCase(meta.id, 'nl'));
    const texts = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => !['flag', 'sets', 'sources'].includes(k)).flatMap(([, x]) => texts(x)) : []);
    assert.deepEqual(texts(c).filter((x) => /charter/i.test(x)), [], meta.id);
  }
});

// The two roads (optional): the same moments for what happened and for what would have happened.
const gn = await loadCase('pm.case.golive', 'nl');
const ge = await loadCase('pm.case.golive', 'en');
const roadErrs = (change) => {
  const c = copy(gn);
  change(c.debrief.roads, c);
  const errs = [];
  const warns = [];
  checkCase(c, 'nl', { texts: new Set(), lessons: new Set(c.debrief.takeaways.flatMap((t) => t.lessons)) }, errs, warns);
  return { errs, warns };
};

test('rule: the two roads of the go-live case pass, and a case without them too', () => {
  assert.ok(gn.debrief.roads, 'the go-live case has them');
  assert.equal(nl.debrief.roads, undefined);
  assert.deepEqual(roadErrs(() => {}), { errs: [], warns: [] });
  assert.deepEqual(roadErrs((r, c) => { delete c.debrief.roads; }).errs, []);
});

for (const [name, change, expected] of [
  ['a line that says it is one likely course', (r) => { r.note = ' '; }, /roads: no note/],
  ['two to four moments', (r) => { r.when.length = 1; }, /roads: 1 moments/],
  ['both roads', (r) => { delete r.other; }, /roads\.other: no title/],
  ['the same moments on both sides', (r) => { r.other.then.pop(); }, /roads\.other: 2 lines for 3 moments/],
  ['a text at every moment', (r) => { r.went.then[1] = ''; }, /roads\.went: an empty line/],
  ['what each road costs', (r) => { delete r.went.cost; }, /roads\.went: no cost/],
  ['known fields', (r) => { r.went.kost = 'x'; }, /roads\.went: unknown field kost/],
]) test(`rule: ${name}`, () => {
  const { errs } = roadErrs(change);
  assert.ok(errs.some((e) => expected.test(e)), `${expected} not in ${JSON.stringify(errs)}`);
});

test('the two roads are compared between the languages', () => {
  const e = copy(ge);
  delete e.debrief.roads;
  const errs = [];
  checkCaseParity(gn, e, errs);
  assert.ok(errs.some((x) => /differ in ids|roads/.test(x)), JSON.stringify(errs));
  const extra = copy(gn);
  delete extra.debrief.roads;
  const more = [];
  checkCaseParity(extra, ge, more);
  assert.ok(more.length, 'roads only in en');
});
