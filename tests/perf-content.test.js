// Perf id move, release 0, Task 13: the pins, the content checks and the film id check.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { MODULES, loadModule, loadBank, bankQuestionId } from '../src/content/courses/index.js';
import { bankProblems } from '../src/content/courses/validatebank.js';
import { lessonAlias, ALIAS_WAVES } from '../src/content/courses/aliases.js';
import { checkLesson, retiringTier } from '../src/content/courses/validate.js';
import { ENTRY, pmPerformAt } from './fixtures/pm-perform-at.js';
import { filmDataOf } from '../src/ui/film.js';
import { aliasPinProblems } from './fixtures/perf-pins.js';
import { BEFORE } from './fixtures/perf-gen.js';

const read = (name) => fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const plan = JSON.parse(read('perf-alias-plan.json'));
const pins = JSON.parse(read('v13-pm.perform-recall-keys.json'));
const FILMS = new URL('../src/content/courses/films/', import.meta.url);
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));

// the six lessons pinned before release 0, and the hash of their pins as the file held them before Task 13
const SIX = ['pm.perform.kpis', 'pm.perform.tree', 'pm.perform.targets', 'pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.rhythm'];
const SIX_SHA = '170fc53abc6538abec591c68f01f87745be7959b119a1282476fd1a955ef2977';

// ---- perf.data, the first module of Prestaties (perf wiring D5) ----
const DATA = MODULES.find((m) => m.id === 'perf.data');

test('perf.data: its sixteen lessons carry the module id and load in nl and en', async () => {
  assert.equal(DATA.lessons.length, 16);
  for (const id of DATA.lessons) assert.ok(id.startsWith('perf.data.'), id);
  for (const lang of ['nl', 'en']) {
    const { lessons } = await loadModule('perf', 'perf.data', lang);
    assert.deepEqual(lessons.map((l) => l.id), DATA.lessons, lang);
  }
});

// A later wave folds old records onto new ids. An id of perf.data that is one of those ids, or the start of one,
// could have a fold write over or merge into a perf.data record.
const clashes = (mine, planned) => mine.flatMap((a) => planned.filter((b) => a.startsWith(b) || b.startsWith(a)).map((b) => `${a} ~ ${b}`));

test('perf.data: no lesson id, recall slot or bank id runs into an id of the alias plan', async () => {
  const planned = plan.rows.flatMap((r) => [r.old, r.new]);
  const slots = DATA.lessons.flatMap((id) => Array.from({ length: DATA.questions[id] }, (_, i) => `${id}#r${i}`));
  const bank = (await loadBank('perf.data', 'nl')).items.map(bankQuestionId);
  assert.equal(bank.length, 43);
  assert.deepEqual(clashes([...DATA.lessons, ...slots, ...bank], planned), []);
  // Failing cases: an equal id, a slot of a planned lesson and a start of a planned id are all reported.
  assert.equal(clashes(['perf.kpis.tree'], planned).length, 1);
  assert.equal(clashes(['perf.kpis.tree#r0'], planned).length, 1);
  assert.equal(clashes(['perf.kpis.tre'], planned).length, 1);
});

test('perf.data: the bank holds no lesson question and is otherwise in order', async () => {
  assert.deepEqual(await bankProblems(DATA), []);
});

test('pins: all sixteen old lessons are pinned, and the six existing pins are unchanged', () => {
  assert.equal(plan.rows.length, 16);
  assert.deepEqual(new Set(Object.keys(pins)), new Set(plan.rows.map((r) => r.old)));
  assert.equal(sha256(JSON.stringify(pick(pins, SIX))), SIX_SHA);
  for (const [id, p] of Object.entries(pins)) {
    for (const lang of ['en', 'nl']) assert.equal(p[lang].recall.length, p.questions, `${lang} ${id}: the pin lists every slot`);
  }
});

test('pins: the new pins match the live content of the old lessons', () => {
  // the last wave took pm.perform out: there is no old lesson left to check on its old id
  assert.equal(MODULES.some((m) => m.id === 'pm.perform'), false);
  // A moved lesson is pinned on its new id (test 21); its count there is the pin plus the slots its wave appended.
  const moved = lessonAlias();
  const APPENDED = { 'perf.kpis.steer': 1, 'perf.variation.signals': 4, 'perf.dashboards.board': 3, 'perf.rhythm.monthly': 1, 'perf.conversation.dialogue': 2 };
  for (const id of Object.keys(pins)) {
    const to = moved[id];
    assert.ok(to, `${id}: every old lesson has moved`);
    assert.equal(MODULES.find((m) => m.lessons.includes(to)).questions[to], pins[id].questions + (APPENDED[to] || 0), `${id} -> ${to}`);
  }
});

test('test 21: a pin is found through the alias, at the carried index', () => {
  const mc = (i) => ({ q: 'q', options: ['a', 'b', 'c', 'd'], answer: 'abcd'[i], why: 'w' });
  const num = (n) => ({ q: 'q', number: n, tolerance: 1, why: 'w' });
  const P = { 'pm.x.a': { questions: 3, en: { recall: [{ kind: 'mc', answerIndex: 2 }, { kind: 'num', number: 24 }, { kind: 'mc', answerIndex: 0 }] }, nl: { recall: [{ kind: 'mc', answerIndex: 2 }, { kind: 'num', number: 24 }, { kind: 'mc', answerIndex: 0 }] } } };
  const Wt = [{ wave: 1, module: 'perf.y', seedDue: '2027-01-15', lessons: { 'pm.x.a': 'perf.y.a' }, slots: { 'pm.x.a': { r0: 'r2', r2: 'r0', r1: { seed: 'r1' } } } }];
  const moved = (recall) => (lang, id) => (id === 'perf.y.a' ? recall : null);
  assert.deepEqual(aliasPinProblems(P, Wt, moved([mc(0), mc(3), mc(2)]), {}), []); // r0 and r2 swapped, r1 seeded so free
  assert.match(aliasPinProblems(P, Wt, moved([mc(1), mc(3), mc(2)]), {}).join(), /answer position changed/);
  assert.match(aliasPinProblems(P, [{ ...Wt[0], slots: {} }], moved([mc(2), mc(1), mc(0)]), {}).join(), /was numeric/); // a retype needs a listing or a seed (rule 8)
  assert.deepEqual(aliasPinProblems(P, [{ ...Wt[0], slots: {} }], moved([mc(2), mc(1), mc(0)]), { 'pm.x.a#r1': 'the same concept, asked as a choice' }), []);
  assert.match(aliasPinProblems(P, Wt, () => null, {}).join(), /perf\.y\.a.*missing/);
  // a carried slot beyond the new lesson's recall list is a problem, never skipped
  assert.match(aliasPinProblems(P, Wt, moved([mc(0)]), {}).join(), /perf\.y\.a#r2.*missing/);
  // the same pins, with no table: the old lesson itself is checked
  assert.deepEqual(aliasPinProblems(P, [], (l, id) => (id === 'pm.x.a' ? [mc(2), num(24), mc(0)] : null), {}), []);
  assert.match(aliasPinProblems(P, [], (l, id) => (id === 'pm.x.a' ? [mc(2), num(25), mc(0)] : null), {}).join(), /number changed/);
});

test('test 20: a lesson that still has to move has no micro parts, and no unclear tap sits under an old id', () => {
  const pm = MODULES.find((m) => m.id === 'pm.perform');
  const waiting = plan.rows.map((r) => r.old).filter((o) => !(o in lessonAlias()));
  const shipped = new Set(ALIAS_WAVES.map((b) => b.wave));
  assert.equal(waiting.length, 16 - plan.rows.filter((r) => shipped.has(r.wave)).length);
  for (const o of waiting) assert.equal(((pm || {}).parts || {})[o], undefined, o);
  assert.deepEqual(Object.keys(BEFORE.state.unclear || {}).filter((key) => key.includes('pm.perform.')), []);
});

// Text in a waiting pm.perform lesson that names a lesson which has moved says where it went (review W1, M1), and no
// live perf lesson says the answer "is in" a module that is not open yet (review W1, L2).
const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
// a title may end in a question mark: split only where a new sentence starts
const sentences = (lesson) => strings(lesson).flatMap((s) => s.split(/(?<=[.!?”])\s+(?=[\p{Lu}“(])|\n+/u));

// The sentences that name a moved lesson, and among them those that do not say it is in Performance.
const namesMoved = (lessons, titles, subject) => {
  const named = [], unplaced = [];
  for (const l of lessons) for (const s of sentences(l)) {
    const t = titles.find((x) => s.includes(x));
    if (!t) continue;
    named.push(s);
    if (!s.replace(t, '').includes(subject)) unplaced.push(`${l.id}: ${s}`);
  }
  return { named, unplaced };
};

test('a waiting lesson that names a moved lesson by its title says it is in Performance', () => {
  // no lesson waits since the last wave; the check itself stays, for a wave that is taken back
  assert.equal(namesMoved([{ id: 'x', teach: ['Zie de les Titel.'] }], ['Titel'], 'Prestaties').unplaced.length, 1);
  assert.deepEqual(namesMoved([{ id: 'x', teach: ['Zie de les Titel in Prestaties.'] }], ['Titel'], 'Prestaties').unplaced, []);
  assert.equal(pmPerformAt(new Set(ALIAS_WAVES.map((b) => b.wave))), null);
  for (const lang of ['nl', 'en']) assert.equal(fs.existsSync(new URL(`../src/content/courses/pm/perform.${lang}.js`, import.meta.url)), false, lang);
});

test('no live perf lesson says an answer is in a module that is not open', async () => {
  const live = MODULES.filter((m) => m.subject === 'perf' && !m.coming), coming = MODULES.filter((m) => m.subject === 'perf' && m.coming);
  // "belongs to" a module is fine; saying it is there, that the module shows or covers it, or only its name between brackets, sends the learner looking
  const looks = {
    nl: (t) => [`(staat|staan|kijk|meer|behandeld) in (de module )?${t}`, `[Mm]odule ${t} (laat|behandelt|gaat|geeft|leert|toont)`, `[(,] ?(de )?module ${t}\\)`],
    en: (t) => [`(is in|are in|check|[Ss]ee|covered in|[Mm]ore in) (the module )?${t}`, `[Mm]odule ${t} (shows|covers|gives|teaches)`, `[(,] ?(the )?module ${t}\\)`],
  };
  for (const lang of ['nl', 'en']) {
    for (const m of live) for (const l of (await loadModule('perf', m.id, lang)).lessons) {
      for (const s of sentences(l)) for (const c of coming) for (const re of looks[lang](c.title[lang])) assert.ok(!new RegExp(re).test(s), `${lang} ${l.id}: ${s}`);
    }
  }
});

// Where a lesson of an open module is meant, a sentence names it by its title; a title it quotes must exist.
test('links between the eight perf modules quote titles that exist', async () => {
  const open = ['perf.data', 'perf.kpis', 'perf.goals', 'perf.variation', 'perf.dashboards', 'perf.rhythm', 'perf.behaviour', 'perf.conversation'];
  for (const [lang, re] of [['nl', /de les (.+?) (?:van|in) de module (?:Data waarop je kunt sturen|Indicatoren die sturen|Doelen en targets|Spreiding en besluiten|Dashboards en besluiten|Ritme en overleg|Gedrag en prikkels|Gesprekken over prestaties)/g], ['en', /[Tt]he lesson (.+?) in the module (?:Data you can steer by|Indicators that steer|Goals and targets|Variation and decisions|Dashboards and decisions|Rhythm and reviews|Behaviour and incentives|The conversations)/g]]) {
    const lessons = (await Promise.all(open.map(async (id) => (await loadModule('perf', id, lang)).lessons))).flat();
    const titles = new Set(lessons.map((l) => l.title));
    let found = 0;
    for (const l of lessons) for (const s of sentences(l)) for (const x of s.matchAll(re)) { found++; assert.ok(titles.has(x[1]), `${lang} ${l.id}: no lesson "${x[1]}"`); }
    assert.ok(found >= 5, `${lang}: ${found}`);
  }
});

test('no open perf module only says something belongs to Spreiding en besluiten: it names the lesson', async () => {
  for (const [lang, name] of [['nl', 'Spreiding en besluiten'], ['en', 'Variation and decisions']]) {
    for (const id of ['perf.data', 'perf.kpis', 'perf.goals']) for (const l of (await loadModule('perf', id, lang)).lessons) {
      for (const s of sentences(l)) if (s.includes(name)) assert.match(s, lang === 'nl' ? /de les .+ van de module / : /[Tt]he lesson .+ in the module /, `${lang} ${l.id}: ${s}`);
    }
  }
});

// Since W5 the module Ritme en overleg is open: a pointer to it names the lesson.
test('no open perf module only says something belongs to Ritme en overleg: it names the lesson', async () => {
  for (const [lang, name] of [['nl', 'Ritme en overleg'], ['en', 'Rhythm and reviews']]) {
    for (const m of MODULES.filter((x) => x.subject === 'perf' && !x.coming && x.id !== 'perf.rhythm')) {
      for (const l of (await loadModule('perf', m.id, lang)).lessons) {
        for (const s of sentences(l)) if (s.includes(name)) assert.match(s, lang === 'nl' ? /de les .+ van de module / : /[Tt]he lesson .+ in the module /, `${lang} ${l.id}: ${s}`);
      }
    }
  }
});

// Since W6 the module Gedrag en prikkels is open: a pointer to it names the lesson.
test('no open perf module only says something belongs to Gedrag en prikkels: it names the lesson', async () => {
  for (const [lang, name] of [['nl', 'Gedrag en prikkels'], ['en', 'Behaviour and incentives']]) {
    let found = 0;
    for (const m of MODULES.filter((x) => x.subject === 'perf' && !x.coming && x.id !== 'perf.behaviour')) {
      for (const l of (await loadModule('perf', m.id, lang)).lessons) {
        for (const s of sentences(l)) if (s.includes(name)) { found++; assert.match(s, lang === 'nl' ? /de les .+ (van|in) de module / : /[Tt]he lesson .+ in the module /, `${lang} ${l.id}: ${s}`); }
      }
    }
    assert.ok(found >= 6, `${lang}: ${found} pointers`);
  }
});

// perf.behaviour names lessons between brackets after a module or course name, or by the title alone.
test('the lesson titles perf.behaviour points to are lessons of an open module, and it points to none that is closed', async () => {
  const open = MODULES.filter((m) => !m.coming);
  for (const [lang, pointed] of [['nl', ['Meten om te leren of om te oordelen', 'Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell', 'Wat doe je met wat je hoort?', 'Wie mag een cijfer aanpassen?', 'Wat je meet, krijgt aandacht', 'OKR’s aan beloning koppelen', 'Als het cijfer het doel wordt', 'Feedback die aankomt', 'Weer in beweging: kleine successen', 'Een cijfer invoeren dat niet ontspoort', 'Eerlijke status', 'Psychologische veiligheid opbouwen', 'Van wie is dit dashboard?', 'Een prestatiebord dat stuurt', 'De leidinggevende coachen in het overleg']],
    ['en', ['Measuring to learn or to judge', 'Safety indicators: LTIF, leading indicators and Campbell’s law', 'What do you do with what you hear?', 'Who may change a number?', 'What you measure gets attention', 'Linking OKRs to pay', 'When the number becomes the goal', 'Feedback that lands', 'Moving again: small wins', 'Introducing a number that stays honest', 'Honest status', 'Building psychological safety', 'Whose dashboard is it?', 'A performance board that steers', 'Coaching the leader in the review']]]) {
    const titles = new Set((await Promise.all(open.map(async (m) => (await loadModule(m.subject, m.id, lang)).lessons))).flat().map((l) => l.title));
    const text = JSON.stringify((await loadModule('perf', 'perf.behaviour', lang)).lessons);
    for (const t of pointed) {
      assert.ok(text.includes(t), `${lang}: no longer named: ${t}`);
      assert.ok(titles.has(t), `${lang}: no lesson "${t}"`);
    }
    for (const m of MODULES.filter((x) => x.coming && x.subject === 'perf')) assert.ok(!text.includes(m.title[lang]), `${lang}: points to ${m.id}`);
  }
});

// perf.rhythm names lessons of other modules between brackets after the module or course name, or in quotes.
test('the lesson titles perf.rhythm points to are lessons of an open module', async () => {
  const open = MODULES.filter((m) => !m.coming);
  for (const [lang, pointed] of [['nl', ['Na een slechte week komt een betere', 'Signaal en ruis in het overleg', 'Beslissen onder druk', 'Hoshin kanri en catchball', 'Een cijfer zonder definitie is een mening', 'Doelen waar mensen in geloven', 'Kiezen en schrappen', 'Als een afspraak niet is nagekomen']],
    ['en', ['After a bad week comes a better one', 'Signals and noise in the review', 'Deciding under pressure', 'Hoshin kanri and catchball', 'A number without a definition is an opinion', 'Targets people believe', 'Choosing and retiring numbers', 'When an agreement was not kept']]]) {
    const titles = new Set((await Promise.all(open.map(async (m) => (await loadModule(m.subject, m.id, lang)).lessons))).flat().map((l) => l.title));
    const text = JSON.stringify((await loadModule('perf', 'perf.rhythm', lang)).lessons);
    for (const t of pointed) {
      assert.ok(text.includes(t), `${lang}: no longer named: ${t}`);
      assert.ok(titles.has(t), `${lang}: no lesson "${t}"`);
    }
  }
});

// The sentence that keeps the handover in Formats from contradicting the rhythm lesson (perf wiring, W5).
test('handing over the chair in pm.formats.governance is scoped to a meeting you lead yourself', async () => {
  for (const [lang, sentence] of [['nl', 'een prestatieoverleg van de lijn zit de lijnmanager zo vroeg mogelijk voor, liefst vanaf de eerste keer.'], ['en', 'the line manager chairs a performance review of the line as early as possible, preferably from the first time.']]) {
    const l = (await loadModule('pm', 'pm.formats', lang)).lessons.find((x) => x.id === 'pm.formats.governance');
    assert.equal(strings(l.teach).join('\n').split(sentence).length, 2, lang);
  }
});

// The module calls the same meeting a daily meeting and a daily start, a monthly meeting and a monthly review: the first
// card says so, before a question of the first lesson uses the other name.
test('perf.rhythm says on its first card which meetings go by two names', async () => {
  for (const [lang, names] of [['nl', ['dagstart', 'maandreview', 'kwartaalreview']], ['en', ['daily start', 'monthly review', 'quarterly review']]]) {
    const l = (await loadModule('perf', 'perf.rhythm', lang)).lessons.find((x) => x.id === 'perf.rhythm.meetings');
    for (const n of names) assert.ok(l.parts[0].teach[0].includes(n), `${lang}: ${n}`);
  }
});

// Two monthly analyses together, one watched, and a check after you have left: that does not fit in a last month.
test('the handover in perf.rhythm.cadence fits in the time that is left', async () => {
  for (const [lang, left, after] of [['nl', 'drie maanden voor je vertrek', 'een maand na mijn vertrek'], ['en', 'three months before you leave', 'a month after I leave']]) {
    const { situation } = (await loadModule('perf', 'perf.rhythm', lang)).lessons.find((x) => x.id === 'perf.rhythm.cadence');
    assert.ok(situation.scene.includes(left), lang);
    assert.ok(situation.model.includes(after), lang);
  }
});

// perf.dashboards names lessons by their title alone, in quotes, also outside its own module.
test('the lesson titles perf.dashboards quotes are lessons of an open module', async () => {
  for (const [lang, quoted] of [['nl', ['Kiezen en schrappen', 'Een grafiek met grenzen lezen', 'Een prestatiebord dat stuurt', 'Van wie is dit dashboard?', 'Waar leg je de actiegrens?', 'Tien minuten aan het bord']], ['en', ['Choosing and retiring numbers', 'Reading a chart with limits', 'A performance board that steers', 'Whose dashboard is it?', 'Where do you set the action line?', 'Ten minutes at the board']]]) {
    const open = MODULES.filter((m) => !m.coming);
    const titles = new Set((await Promise.all(open.map(async (m) => (await loadModule(m.subject, m.id, lang)).lessons))).flat().map((l) => l.title));
    const text = JSON.stringify((await loadModule('perf', 'perf.dashboards', lang)).lessons);
    for (const t of quoted) {
      assert.ok(text.includes(`“${t}”`), `${lang}: no longer quoted: ${t}`);
      assert.ok(titles.has(t), `${lang}: no lesson "${t}"`);
    }
  }
});

// One word for one thing: the module defines "loos alarm" as a term, so no lesson, question or card calls it "vals alarm" (final review W3).
test('perf.variation says loos alarm, the word it explains, never vals alarm', async () => {
  const { lessons } = await loadModule('perf', 'perf.variation', 'nl');
  assert.ok(lessons.some((l) => (l.terms || []).some((x) => x.term === 'Loos alarm')));
  for (const l of lessons) assert.ok(!/\bvalse? alarm/i.test(JSON.stringify(l)), l.id);
});

test('test 22: every lesson id in every film\'s data is in the index', () => {
  const all = new Set(MODULES.flatMap((m) => m.lessons));
  const files = fs.readdirSync(FILMS).filter((x) => x.endsWith('.html'));
  assert.ok(files.length > 0, 'no films found');
  for (const f of files) {
    const d = filmDataOf(fs.readFileSync(new URL(f, FILMS), 'utf8'));
    for (const id of (d && d.lessons) || []) assert.ok(all.has(id), `${f}: ${id}`);
  }
  // the check bites: an id outside the index is found
  assert.ok(!all.has('perf.nowhere.gone'));
});

// The lint hint (design test 15, last line): no new hand-rolled id prefix outside the index.
// A ratchet per file, never a ban: a number may only go down.
const HAND = /split\('\.'\)\[0\]|split\('\.'\)\.slice\(0, 2\)|startsWith\(`\$\{[a-z.]+\}\.`\)/g;
const BASELINE = {
  'src/core/idalias.js': 0, 'src/core/course.js': 1, 'src/core/tour.js': 1,
  'src/ui/coursehome.js': 1, 'src/ui/deckhome.js': 1, 'src/ui/lessontrail.js': 1, 'src/ui/progress.js': 1,
};
test('lint hint: no new hand-rolled lesson id prefix in src/core and src/ui', () => {
  for (const [file, max] of Object.entries(BASELINE)) {
    assert.ok((src(file).match(HAND) || []).length <= max, `${file}: derive a module or subject with moduleOf / subjectOf from the index`);
  }
  // every file under src/core and src/ui with a match is in the baseline
  for (const dir of ['src/core', 'src/ui']) {
    for (const f of fs.readdirSync(new URL(`../${dir}/`, import.meta.url)).filter((x) => x.endsWith('.js'))) {
      const n = (src(`${dir}/${f}`).match(HAND) || []).length;
      assert.ok(n <= (BASELINE[`${dir}/${f}`] || 0), `${dir}/${f}: ${n} hand-rolled id prefixes, none allowed in a file outside the baseline`);
    }
  }
});

// W1: pm.perform retires and loses its topics. The lessons that wait in it keep the level of their old place.
test('a retiring module: each waiting lesson keeps the level it was written for', () => {
  const { topics, lessons } = ENTRY;
  const meta = pmPerformAt(new Set([1])); // the retiring entry, as an app of wave 1 has it
  const worked = (tier) => ({ worked: tier < 3, faded: tier >= 3 });
  for (const id of lessons) {
    const tier = topics.map((t) => t.levels.indexOf(id)).find((i) => i >= 0) + 1;
    for (const [kind, ok] of Object.entries(worked(tier))) {
      const errs = [];
      checkLesson({ id, example: { kind, text: 'x', ask: 'x', reveal: 'x' } }, meta, 'en', errs, retiringTier(meta, id));
      assert.equal(errs.some((e) => /faded example/.test(e)), !ok, `${id}: ${kind} at level ${tier}`);
    }
  }
});

// Since W7 all eight modules are open: a pointer to the last one names the lesson.
test('no open perf module only says something belongs to Gesprekken over prestaties: it names the lesson', async () => {
  for (const [lang, name] of [['nl', 'Gesprekken over prestaties'], ['en', 'The conversations']]) {
    let found = 0;
    for (const m of MODULES.filter((x) => x.subject === 'perf' && !x.coming && x.id !== 'perf.conversation')) {
      for (const l of (await loadModule('perf', m.id, lang)).lessons) {
        for (const s of sentences(l)) if (s.includes(name)) { found++; assert.match(s, lang === 'nl' ? /de les .+ van de module / : /[Tt]he lesson .+ in the module /, `${lang} ${l.id}: ${s}`); }
      }
    }
    assert.ok(found >= 2, `${lang}: ${found} pointers`);
  }
});
