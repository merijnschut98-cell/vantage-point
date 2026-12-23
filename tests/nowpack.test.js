// "Wereld nu" (design 2026-12-18, section 3): the pack format and its validator. The pack in the fixture is made up.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { checkNowPack, checkNowIndex, packSourceProblems, nowWarnings } from '../src/content/courses/validatenow.js';
import { samplePack, sampleIndex } from './fixtures/nowpack-sample.js';

const today = '2026-12-28';
const errs = (change) => {
  const p = samplePack();
  delete p.fixture;
  change(p, p.items[0]);
  return checkNowPack(p, { today }).join('\n');
};
const words = (n) => ({ nl: 'woord '.repeat(n).trim(), en: 'word '.repeat(n).trim() });

test('the made-up sample pack passes every rule', () => {
  assert.deepEqual(checkNowPack(samplePack(), { today }), []);
});

test('both languages, and only plain text', () => {
  assert.match(errs((p, i) => { delete i.title.en; }), /i1: title needs nl and en/);
  assert.match(errs((p, i) => { i.ask[0].options[0] = { nl: 'ja' }; }), /option 0 needs nl and en/);
  assert.match(errs((p, i) => { i.why.nl += ' <b>nu</b>'; }), /markup/);
});

test('lengths fit a phone', () => {
  assert.match(errs((p, i) => { i.title = words(7); }), /title nl has 7 words \(1 to 6\)/);
  assert.match(errs((p, i) => { i.text = words(39); }), /text nl has 39 words \(40 to 90\)/);
  assert.match(errs((p, i) => { i.text = words(91); }), /text en has 91 words/);
  assert.match(errs((p, i) => { i.why = words(14); }), /why nl has 14 words \(15 to 40\)/);
  assert.match(errs((p, i) => { i.ask[0].options[0] = words(15); }), /option 0 nl has 15 words/);
  assert.match(errs((p, i) => { i.title = { nl: 'x'.repeat(49), en: 'ok' }; }), /title nl has 49 characters/);
});

test('8 to 12 items, unique ids, four modules, proportion per country and conflict', () => {
  assert.match(errs((p) => { p.items.pop(); }), /7 items \(8 to 12\)/);
  assert.match(errs((p) => { while (p.items.length < 13) p.items.push({ ...p.items[0], id: `i${p.items.length + 1}` }); }), /13 items/);
  assert.match(errs((p) => { p.items[1].id = 'i1'; }), /i1: id used twice/);
  assert.match(errs((p, i) => { i.id = 'first'; }), /id must be i1, i2/);
  assert.match(errs((p) => { p.items.forEach((i) => { i.module = 'world.money'; i.topic = 'inflation'; }); }), /1 modules covered \(at least 4\)/);
  assert.match(errs((p) => { p.items.slice(0, 4).forEach((i) => { i.place = 'us'; }); }), /4 items on us \(at most 3\)/);
  assert.equal(errs((p) => { p.items.slice(0, 5).forEach((i) => { i.place = 'nl'; }); }), '');
  assert.match(errs((p) => { p.items.slice(0, 6).forEach((i) => { i.place = 'nl'; }); }), /6 items on nl \(at most 5\)/);
  assert.match(errs((p) => { p.items.slice(0, 4).forEach((i) => { i.conflict = 'somewhere'; }); }), /4 items on somewhere/);
  assert.match(errs((p, i) => { delete i.place; }), /place/);
});

test('module, topic and lesson exist', () => {
  assert.match(errs((p, i) => { i.module = 'eng.flow'; }), /module eng.flow is not a World knowledge module/);
  assert.match(errs((p, i) => { i.topic = 'nope'; }), /topic nope is not in world.money/);
  assert.match(errs((p, i) => { i.lesson = 'world.money.nope'; }), /lesson world.money.nope does not exist/);
});

test('age of the pack and of each fact', () => {
  assert.match(errs((p, i) => { i.asOf = '2026-12-29'; }), /asOf is after published/);
  assert.match(errs((p, i) => { i.asOf = '2026-12-06'; }), /asOf is more than 21 days before published/);
  assert.match(errs((p, i) => { i.expires = '2027-03-23'; }), /expires is more than 12 weeks after published/);
  assert.match(errs((p, i) => { i.expires = '2026-12-27'; }), /expires before published/);
  assert.match(errs((p) => { p.expires = '2027-02-05'; }), /pack expires must be the latest item expiry \(2027-02-04\)/);
  assert.match(errs((p) => { p.published = '2027-01-05'; }), /published is in the future/);
  assert.match(errs((p) => { p.id = 'world.now.d20261221'; }), /id and published do not match/);
  assert.match(errs((p, i) => { i.asOf = '24-12-2026'; }), /asOf needs a date/);
});

test('two independent sources per item, each with a date, https and an allowed site', () => {
  const src = (url, tier = 'B', date = '2026-12-24') => ({ name: 'x', url, tier, date });
  const two = (a, b) => errs((p, i) => { i.sources = [a, b]; });
  assert.match(errs((p, i) => { i.sources = [i.sources[0]]; }), /two independent sources/);
  assert.match(two(src('https://nos.nl/a'), src('https://www.nos.nl/b')), /two independent sources/);
  assert.match(two(src('https://www.bbc.com/a'), src('https://www.bbc.co.uk/b')), /two independent sources/);
  assert.equal(two(src('https://nos.nl/a'), src('https://www.reuters.com/b')), '');
  assert.equal(two(src('https://www.cbs.nl/a', 'A'), src('https://nos.nl/b')), '');
  assert.match(two(src('https://nos.nl/a'), src('https://clingendael.org/b', 'C')), /two independent sources/);
  assert.match(errs((p, i) => { i.sources[0].url = 'http://www.cbs.nl/a'; }), /url must be https/);
  assert.match(errs((p, i) => { i.sources[0].url = 'https://cbs.nl.example.com/a'; }), /not on the list of allowed sites/);
  assert.match(errs((p, i) => { i.sources[0].url = 'https://user@www.cbs.nl/a'; }), /url must be https/);
  assert.match(errs((p, i) => { i.sources[0].url = 'javascript:alert(1)'; }), /url must be https/);
  assert.match(errs((p, i) => { i.sources[1].tier = 'A'; }), /tier A does not match the site \(B\)/);
  assert.match(errs((p, i) => { delete i.sources[0].date; }), /source 0 needs a date/);
  assert.match(errs((p, i) => { i.sources[0].date = '2026-12-25'; }), /dated after asOf/);
});

test('a party\'s own statement has its own tier and never counts for a contested fact', () => {
  const nos = { name: 'NOS', url: 'https://nos.nl/a', tier: 'B', date: '2026-12-24' };
  const own = { name: 'ASML', url: 'https://www.asml.com/a', tier: 'party', date: '2026-12-24' };
  const other = { name: 'FNV', url: 'https://www.fnv.nl/a', tier: 'party', date: '2026-12-24' };
  assert.equal(errs((p, i) => { i.sources = [own, nos]; }), '');
  assert.match(errs((p, i) => { i.sources = [own, other]; }), /two independent sources/);
  assert.match(errs((p) => { p.items[2].sources = [own, nos]; }), /i3: needs two independent sources .*contested/);
  assert.match(errs((p, i) => { i.sources = [{ ...own, tier: 'A' }, nos]; }), /tier A does not match the site \(party\)/);
});

test('background, what is not known yet and why he would care', () => {
  assert.match(errs((p, i) => { delete i.care; }), /care needs nl and en/);
  assert.match(errs((p, i) => { i.care = words(26); }), /care nl has 26 words \(5 to 25\)/);
  assert.match(errs((p, i) => { i.background = words(61); }), /background en has 61 words/);
  assert.equal(errs((p, i) => { i.unknown = { nl: '', en: '' }; }), '');
  assert.match(errs((p, i) => { i.unknown = { nl: '', en: 'Something is open.' }; }), /unknown needs nl and en/);
  assert.match(errs((p, i) => { delete i.unknown; }), /unknown needs nl and en/);
  assert.match(errs((p, i) => { i.unknown = words(31); }), /unknown nl has 31 words/);
});

test('the link to a lasting topic is optional, for at most three items', () => {
  const free = (n) => errs((p) => { p.items.slice(0, n).forEach((i) => { delete i.module; delete i.topic; }); });
  assert.equal(free(3), '');
  assert.match(free(4), /4 items without a link to a lasting topic \(at most 3\)/);
  assert.match(errs((p, i) => { delete i.module; }), /module undefined is not a World knowledge module/);
});

test('a running event carries the time, and is fresh at publication', () => {
  assert.equal(errs((p, i) => { i.running = true; i.asOf = '2026-12-27T22:00'; }), '');
  assert.equal(errs((p, i) => { i.asOf = '2026-12-24T09:30'; }), '');
  assert.match(errs((p, i) => { i.running = true; i.asOf = '2026-12-27'; }), /needs the time/);
  assert.match(errs((p, i) => { i.running = true; i.asOf = '2026-12-26T10:00'; }), /just before publishing/);
  assert.match(errs((p, i) => { i.asOf = '2026-12-24T25:00'; }), /asOf needs a date/);
  assert.match(errs((p, i) => { i.running = 'yes'; }), /running must be true or false/);
});

test('neutrality: views when contested, a hedge, no loaded words in the own voice', () => {
  assert.match(errs((p, i) => { delete i.contested; }), /contested must be true or false/);
  assert.match(errs((p, i) => { i.contested = true; }), /contested needs 2 to 4 views/);
  assert.match(errs((p, i) => { i.views = p.items[2].views; }), /views only when contested/);
  assert.match(errs((p, i) => { i.hedge = 'sure'; }), /hedge must be confirmed, reported, estimate or forecast/);
  assert.match(errs((p, i) => { i.why.nl = `${i.why.nl} Een radicaal plan.`; }), /loaded word "radicaal"/);
  assert.match(errs((p, i) => { i.title.en = 'A populist wins'; }), /loaded word "populist"/);
  assert.equal(errs((p, i) => { i.text.nl = `${i.text.nl} Een criticus noemt het "een radicaal plan".`; }), '');
});

test('questions are one tap with one right answer', () => {
  assert.match(errs((p, i) => { i.ask = []; }), /1 or 2 questions/);
  assert.match(errs((p, i) => { i.ask.push(i.ask[1]); }), /1 or 2 questions/);
  assert.match(errs((p, i) => { i.ask[0].options = [i.ask[0].options[0]]; }), /2 to 4 options/);
  assert.match(errs((p, i) => { i.ask[0].answer = 2; }), /answer must be the number of an option/);
  assert.match(errs((p, i) => { i.ask[0].kind = 'gap'; }), /only tap questions/);
  assert.match(errs((p, i) => { i.ask[1].first = true; }), /only the first question can be asked first/);
  assert.match(errs((p, i) => { delete i.ask[0].why; }), /why needs nl and en/);
});

test('the live index, the files and the service worker list agree', () => {
  const pack = () => { const p = samplePack(); delete p.fixture; return p; };
  const shell = ["'src/content/courses/world/now/d20261228.js'"];
  const run = (index, packs, day = today, sw = shell.join()) => checkNowIndex(index, packs, { today: day, shell: sw }).join('\n');
  assert.equal(run(sampleIndex(), { 'world.now.d20261228': pack() }), '');
  assert.equal(run([], {}), '');
  assert.match(run(sampleIndex(), {}), /file d20261228.js missing/);
  assert.match(run(sampleIndex(), { 'world.now.d20261228': pack() }, today, ''), /not in SHELL/);
  assert.match(run([{ ...sampleIndex()[0], expires: '2027-02-01' }], { 'world.now.d20261228': pack() }), /index and pack differ/);
  assert.match(run(sampleIndex(), { 'world.now.d20261228': samplePack() }), /a test fixture is never published/);
  assert.match(run(Array.from({ length: 7 }, () => sampleIndex()[0]), { 'world.now.d20261228': pack() }), /at most 6 packs/);
});

test('the shipped index passes, and no made-up pack is in the app', async () => {
  const index = (await import('../src/content/courses/world/now/index.js')).default;
  const packs = {};
  for (const e of index) packs[e.id] = (await import(`../src/content/courses/world/now/${e.id.slice(10)}.js`)).default;
  const shell = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  // the day of the oldest publication: expiry by the calendar is the validator's job before a push, not a test that goes red by itself
  const day = index.map((e) => e.published).sort().at(-1) || today;
  assert.deepEqual(checkNowIndex(index, packs, { today: day, shell }), []);
  for (const f of fs.readdirSync(new URL('../src/content/courses/world/now/', import.meta.url))) {
    assert.ok(!/VERZONNEN|MADE-UP|fixture: true/.test(fs.readFileSync(new URL(`../src/content/courses/world/now/${f}`, import.meta.url), 'utf8')), f);
  }
});

test('the sites the first source check asked for: five as press, a company status page as its own word', async () => {
  const { nowSite } = await import('../src/content/courses/nowsources.js');
  for (const d of ['abcnews.com', 'www.security.nl', 'kyivindependent.com', 'www.space.com', 'www.lcp.fr']) assert.equal(nowSite(`https://${d}/x`)?.tier, 'B', d);
  const status = nowSite('https://status.intersolve.com/');
  assert.equal(status.tier, 'party');
  assert.equal(status.org, nowSite('https://www.intersolve.nl/').org, 'one company is one source');
  assert.equal(nowSite('https://intersolve.com/'), null);
});

// ---- Review of 23 December ----

test('hidden, right-to-left and other odd characters, foreign letters, web addresses and endless words are refused', () => {
  for (const c of ['\u202E', '\u2066', '\u200B', '\u200F', '\u0007', '\n', '\u2028', '\uE000', '\uFEFF']) {
    assert.match(errs((p, i) => { i.title.nl = `Een${c} titel`; }), /hidden or control character/, JSON.stringify(c));
  }
  assert.match(errs((p, i) => { i.title.nl = 'e\u0301\u0301\u0301 titel'; }), /hidden or control character/);
  assert.match(errs((p, i) => { i.sources[0].name = 'N\u041ES'; }), /not a Latin letter/, 'a Cyrillic O in NOS');
  assert.match(errs((p, i) => { i.title.nl = 'שלום nu'; }), /not a Latin letter/);
  assert.match(errs((p, i) => { i.care.nl = `Dit is ${'a'.repeat(41)} voor jou.`; }), /longer than 40 characters/);
  assert.match(errs((p, i) => { i.care.nl = 'Kijk nu op www.example.com voor meer.'; }), /web address/);
  assert.match(errs((p, i) => { i.sources[0].name = 'x '.repeat(40).trim(); }), /source 0 name has 79 characters/);
  assert.equal(errs((p, i) => { i.title = { nl: 'Zelensky’s één café: 5 µm', en: 'Łódź, Köln and Élysée' }; }), '');
});

test('a field nobody knows is refused: a typing error would silently be left out', () => {
  assert.match(errs((p, i) => { i.runing = true; }), /i1: unknown field runing/);
  assert.match(errs((p) => { p.html = 'x'; }), /unknown field html/);
  assert.match(errs((p, i) => { i.sources[0].note = 'x'; }), /source 0: unknown field note/);
  assert.match(errs((p, i) => { i.ask[0].hint = 'x'; }), /question 0: unknown field hint/);
});

test('a pack file holds data only: no code, no import, no template, before anything runs it', () => {
  const ok = "// a note\nexport default {\n  id: 'x', n: 1, ok: true, items: [{ q: \"it's\", w: 'l\\'eau' }],\n};\n";
  assert.deepEqual(packSourceProblems(ok), []);
  assert.deepEqual(packSourceProblems('// none\nexport default [];\n'), []);
  for (const bad of [
    `import x from './y.js';\n${ok}`, `fetch('https://x');\n${ok}`, `${ok}fetch('x');`, 'export default { a: `x` };', 'export default { a: alert(1) };',
    "export default { a: 'x' + b };", 'export default { get a() { return 1; } };', "export default { ['a']: 1 };", "export default { '__proto__': {} };", 'export default { __proto__: {} };',
    '// note\u2028fetch(1)\nexport default {};', 'export default {}; export default {};', 'const a = 1;', '',
  ]) assert.notDeepEqual(packSourceProblems(bad), [], bad);
});

test('the first draft and the live folder are data only', () => {
  const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  assert.deepEqual(packSourceProblems(read('docs/superpowers/content/drafts/world.now/d20261224.js')), []);
  for (const f of fs.readdirSync(new URL('../src/content/courses/world/now/', import.meta.url))) assert.deepEqual(packSourceProblems(read(`src/content/courses/world/now/${f}`)), [], f);
});

test('a summary of a view is never written as if the party speaks itself', () => {
  const view = (nl, en = 'The government says an early date is better.') => errs((p) => { p.items[2].views[0].view = { nl, en }; });
  for (const s of ['Wij willen snel duidelijkheid.', 'Dit is goed voor ons land.', 'Ik bekijk het nog even.', 'Dat is onze keuze.']) assert.match(view(s), /view 0 nl speaks as "/, s);
  assert.match(view('De regering wil snel duidelijkheid.', 'We want clarity soon.'), /view 0 en speaks as "we"/i);
  assert.equal(view('De regering wil snel duidelijkheid.', 'The US government wants clarity soon.'), '', 'US is a country');
  assert.equal(view('De regering zegt: "Wij willen snel duidelijkheid."'), '', 'a real quote, in quotation marks');
});

test('an expired pack in the index is a warning and never blocks a push; the app hides it', () => {
  const pack = samplePack();
  delete pack.fixture;
  const at = (day) => [checkNowIndex(sampleIndex(), { 'world.now.d20261228': pack }, { today: day, shell: "'src/content/courses/world/now/d20261228.js'" }), nowWarnings(sampleIndex(), day)];
  assert.deepEqual(at('2027-02-04'), [[], []], 'the last day');
  const [problems, warnings] = at('2027-02-05');
  assert.deepEqual(problems, [], 'the day after');
  assert.match(warnings.join(), /world\.now\.d20261228: expired on 2027-02-04/);
  assert.deepEqual(at('2028-02-05')[0], []);
});

test('a correction says when and what; it may rest on news from after the pack came out', () => {
  const what = { nl: 'De datum klopte niet: het was 23 december.', en: 'The date was wrong: it was 23 December.' };
  const fix = (more, day = '2026-12-30') => { const p = samplePack(); delete p.fixture; Object.assign(p.items[0], more); return checkNowPack(p, { today: day }).join('\n'); };
  const later = { asOf: '2026-12-29', sources: samplePack().items[0].sources.map((s) => ({ ...s, date: '2026-12-29' })) };
  assert.equal(fix({ corrected: { on: '2026-12-29', what }, ...later }), '');
  assert.match(fix(later), /asOf is after published/);
  assert.match(fix({ corrected: { on: '2026-12-27', what } }), /corrected needs a date/);
  assert.match(fix({ corrected: { on: '2027-01-15', what } }), /corrected needs a date/);
  assert.match(fix({ corrected: { on: '2026-12-29' } }), /corrected needs nl and en/);
});

test('an item can be withdrawn at once, also when fewer than eight are left', () => {
  const why = { nl: 'De bron trok het bericht in.', en: 'The source withdrew the story.' };
  const without = (more) => { const p = samplePack(); delete p.fixture; p.items.splice(0, 2); Object.assign(p, more); return checkNowPack(p, { today: '2026-12-30' }).join('\n'); };
  const gone = (id) => ({ id, on: '2026-12-29', what: why });
  assert.match(without({}), /6 items/);
  assert.equal(without({ withdrawn: [gone('i1'), gone('i2')] }), '');
  assert.match(without({ withdrawn: [gone('i1'), gone('i3')] }), /withdrawn i3 is still in the pack/);
  assert.match(without({ withdrawn: [gone('i1'), { id: 'i2' }] }), /withdrawn i2 needs/);
});
