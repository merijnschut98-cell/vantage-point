import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { lintQuestion, lintModule, lintBank, lintAll, countsOf, hasAbsolute, RULES } from '../scripts/lintquestions.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';

const mc = (q, options, answer, extra = {}) => ({ q, options, answer, why: 'x', ...extra });
const rules = (qn, ctx = {}) => lintQuestion(qn, { lang: 'nl', tier: 1, kind: 'recall', ...ctx }).map((f) => f.rule);

test('absolute: only in wrong options is flagged, shared absolutes are not', () => {
  const bad = mc('Wanneer ga je door met de aanpak?', ['Als de data het ondersteunt', 'Nooit zonder akkoord', 'Alleen als de sponsor het wil', 'Pas na het eindrapport'], 'Als de data het ondersteunt');
  assert.ok(rules(bad).includes('absolute'));
  const ok = mc('Wanneer ga je door met de aanpak?', ['Altijd als de data het ondersteunt', 'Nooit zonder akkoord', 'Als de sponsor het wil', 'Pas na het eindrapport'], 'Altijd als de data het ondersteunt');
  assert.ok(!rules(ok).includes('absolute'));
  assert.ok(hasAbsolute('Dat is alleen zo bij storing', 'nl'));
  assert.ok(hasAbsolute('It is only true if', 'en'));
  assert.ok(!hasAbsolute('Het alleenrecht blijft', 'nl'), 'whole words only');
});

test('length: an option far longer or shorter than the others', () => {
  const long = mc('Wat doe je met de planning?', ['Je past de planning aan op basis van de nieuwe schatting van het team en meldt dat aan de sponsor', 'Je wacht', 'Je stopt', 'Je belt'], 'Je wacht');
  assert.ok(rules(long).includes('length'));
  const even = mc('Wat doe je met de planning?', ['Je past de planning aan', 'Je wacht op de sponsor', 'Je stopt het werk nu', 'Je belt het hele team'], 'Je wacht op de sponsor');
  assert.ok(!rules(even).includes('length'));
});

test('offtopic: a distractor sharing no content word with the topic', () => {
  const topicText = 'Een regelkaart toont het procesgemiddelde en de regelgrenzen van een proces over de tijd.';
  const qn = mc('Wat laat een regelkaart zien?', ['Het procesgemiddelde over tijd', 'De regelgrenzen van het proces', 'Het aantal slides in rapport', 'De tijd van het proces'], 'Het procesgemiddelde over tijd');
  const found = lintQuestion(qn, { lang: 'nl', tier: 1, kind: 'recall', topicText });
  assert.ok(found.some((f) => f.rule === 'offtopic' && /slides/.test(f.detail)));
  assert.ok(!lintQuestion(qn, { lang: 'nl', tier: 1, kind: 'recall' }).some((f) => f.rule === 'offtopic'), 'no topic text, no check');
});

test('duplicate: near-identical options, but reorderings and number variants are fine', () => {
  const dup = mc('Wat is een goede stap?', ['Je vraagt om bewijs van de claim', 'Je vraagt om het bewijs van deze claim', 'Je escaleert direct', 'Je wacht af'], 'Je escaleert direct');
  assert.ok(rules(dup).includes('duplicate'));
  const order = mc('Wat is de volgorde?', ['Oorzaak, feiten, afspraak', 'Feiten, oorzaak, afspraak', 'Afspraak, feiten, oorzaak', 'Feiten, afspraak, oorzaak'], 'Feiten, oorzaak, afspraak');
  assert.ok(!rules(order).includes('duplicate'));
  const neg = mc('Wat betekent een detectiescore van 1?', ['De fout wordt vrijwel zeker ontdekt', 'De fout wordt vrijwel zeker niet ontdekt', 'De fout komt één keer voor', 'De fout is onschadelijk'], 'De fout wordt vrijwel zeker ontdekt');
  assert.ok(!rules(neg).includes('duplicate'), 'a negation is the opposite, not a duplicate');
  const words = mc('Hoeveel alarmen per minuut zijn acceptabel?', ['Ongeveer één alarm per minuut', 'Ongeveer tien alarmen per minuut', 'Ongeveer twee alarmen per minuut', 'Ongeveer vijf alarmen per minuut'], 'Ongeveer één alarm per minuut');
  assert.ok(!rules(words).includes('duplicate'), 'spelled-out numbers are number variants');
  const nums = mc('Hoeveel weken heeft de netbeheerder?', ['Binnen 18 weken na de aanvraag', 'Binnen 26 weken na de aanvraag', 'Binnen 8 weken na de aanvraag', 'Binnen 4 weken na de aanvraag'], 'Binnen 18 weken na de aanvraag');
  assert.ok(!rules(nums).includes('duplicate'));
});

test('echo: only the key repeats words of the question', () => {
  const bad = mc('Waarom knip je een groot probleem op voordat je oorzaken zoekt?', ['Omdat een kleiner probleem meetbare oorzaken heeft', 'Omdat het sneller gaat', 'Omdat de baas dat wil', 'Omdat het rapport dan korter is'], 'Omdat een kleiner probleem meetbare oorzaken heeft');
  assert.ok(rules(bad).includes('echo'));
  const ok = mc('Waarom knip je een groot probleem op voordat je oorzaken zoekt?', ['Omdat een kleiner probleem meetbare oorzaken heeft', 'Omdat grote problemen minder oorzaken hebben', 'Omdat het sneller gaat', 'Omdat de baas dat wil'], 'Omdat een kleiner probleem meetbare oorzaken heeft');
  assert.ok(!rules(ok).includes('echo'));
});

test('definition and shortstem: only recall questions at level 3-4', () => {
  const qn = mc('Wat is technische schuld?', ['Werk dat blijft liggen en later extra kost', 'Een lening bij een bank', 'Een fout in de factuur', 'Een boete van de klant'], 'Werk dat blijft liggen en later extra kost');
  const lvl = (tier, kind = 'recall') => rules(qn, { tier, kind });
  assert.ok(lvl(3).includes('definition') && lvl(3).includes('shortstem'));
  assert.ok(lvl(4).includes('definition'));
  const step = mc('Wat is de eerste stap als je midden in een opdracht voor een dilemma staat?', ['Het dilemma in één zin benoemen', 'Een collega bellen', 'Het negeren', 'Wachten'], 'Het dilemma in één zin benoemen');
  assert.ok(!rules(step, { tier: 4 }).includes('definition'), 'a decision stem is not a definition stem');
  assert.ok(!lvl(2).includes('definition') && !lvl(2).includes('shortstem'));
  assert.ok(!lvl(3, 'pre').includes('definition'));
  const en = lintQuestion(mc('What is technical debt?', ['Work left undone that costs later', 'A bank loan', 'An invoice error', 'A client fine'], 'Work left undone that costs later'), { lang: 'en', tier: 4, kind: 'recall' }).map((f) => f.rule);
  assert.ok(en.includes('definition'));
  const long = mc('Een sponsor wil in week 6 een extra functie zonder extra budget terwijl het team al vol zit. Wat zeg je?', ['Je laat de impact zien en vraagt om een keuze', 'Je zegt ja en werkt over', 'Je zegt nee en stopt het gesprek', 'Je vraagt een ander team'], 'Je laat de impact zien en vraagt om een keuze');
  assert.ok(!rules(long, { tier: 4 }).includes('shortstem'));
});

test('echo: singular and plural count as the same word', () => {
  const qn = mc('Waar begin je met tien foutsoorten die samen 200 delen afkeuren?', ['Bij de paar foutsoorten met de meeste afkeur', 'Bij de foutsoort die het laatst voorkwam', 'Bij de foutsoort die het makkelijkst is', 'Bij de foutsoort met de laagste kosten'], 'Bij de paar foutsoorten met de meeste afkeur');
  assert.ok(!rules(qn).includes('echo'));
});

test('nobody: an option nobody would say, only at the start of the option', () => {
  const bad = mc('Wat is het verschil tussen een risico en een issue?', ['Een risico kan gebeuren; een issue speelt nu', 'Er is geen verschil, het zijn twee woorden', 'Een risico is groot; een issue is klein', 'Een issue is altijd een risico geworden'], 'Een risico kan gebeuren; een issue speelt nu');
  assert.ok(rules(bad).includes('nobody'));
  const ok = mc('Wat doe je met dit afwijkende getal?', ['Je meet opnieuw', 'Je past de grens aan', 'De grafiek negeert dit soort getallen niet', 'Niks, zolang de sensor is gekalibreerd'], 'Je meet opnieuw');
  assert.ok(!rules(ok).includes('nobody'), 'negeert / niks inside a real option is fine');
  assert.ok(rules(mc('Wat doe je?', ['Negeren tot het zichtbaar wordt', 'Je vraagt door', 'Je meldt het', 'Je schrijft het op'], 'Je vraagt door')).includes('nobody'));
  const en = lintQuestion(mc('What do you do?', ['Do nothing until the delivery arrives', 'Ask for the data', 'Report it', 'Write it down'], 'Ask for the data'), { lang: 'en', tier: 1, kind: 'recall' }).map((f) => f.rule);
  assert.ok(en.includes('nobody'));
});

test('lintOk skips a question; numeric questions have no findings', () => {
  const bad = mc('Wat is X?', ['Altijd dit hier', 'Nooit dat daar', 'Alleen zo wel', 'Het correcte antwoord'], 'Het correcte antwoord', { lintOk: 'bewust' });
  assert.deepEqual(rules(bad, { tier: 4 }), []);
  assert.deepEqual(lintQuestion({ q: 'Hoeveel?', number: 3, tolerance: 1, unit: '', why: 'x' }, { tier: 4, kind: 'recall' }), []);
});

test('lintModule names lesson id, question and rule', () => {
  const l = { id: 'm.x.a', title: 'T', teach: ['regelkaart'], pre: [], recall: [mc('Wat is X?', ['Altijd a', 'Nooit b', 'Alleen c', 'Het juiste'], 'Het juiste')] };
  const out = lintModule({ lessons: [l] }, { id: 'm.x', level: 3 }, 'nl');
  const f = out.find((x) => x.rule === 'absolute');
  assert.equal(f.lesson, 'm.x.a');
  assert.equal(f.id, 'm.x.a#r0');
  assert.equal(f.q, 'Wat is X?');
  assert.deepEqual(countsOf(out)['m.x'].shortstem, 1);
});

// The ratchet: the baseline only shrinks. A count that rises is a regression; a
// count that falls must be written into the baseline in the same commit.
test('ratchet: lint counts per module and rule equal the baseline', async () => {
  const baseline = JSON.parse(fs.readFileSync(new URL('./fixtures/v18-lint-baseline.json', import.meta.url), 'utf8'));
  const now = countsOf(await lintAll(MODULES, loadModule));
  const worse = [];
  const better = [];
  for (const m of new Set([...Object.keys(baseline), ...Object.keys(now)])) {
    for (const r of RULES) {
      const [a, b] = [(now[m] || {})[r] || 0, (baseline[m] || {})[r] || 0];
      if (a > b) worse.push(`${m} ${r}: ${b} -> ${a}`);
      if (a < b) better.push(`${m} ${r}: ${b} -> ${a}`);
    }
  }
  assert.deepEqual(worse, [], 'new lint findings: fix the questions (or add lintOk: reason)');
  assert.deepEqual(better, [], 'fewer findings: lower tests/fixtures/v18-lint-baseline.json (node scripts/lintquestions.js --json > tests/fixtures/v18-lint-baseline.json)');
});

// The bank ratchet (18 Dec): the same rules over the practice-test banks, counted apart from the
// lessons. It only shrinks; lower tests/fixtures/v18-bank-lint-baseline.json by hand when a count falls.
test('ratchet: bank lint counts per module and rule equal the bank baseline', async () => {
  const { loadBank } = await import('../src/content/courses/index.js');
  const baseline = JSON.parse(fs.readFileSync(new URL('./fixtures/v18-bank-lint-baseline.json', import.meta.url), 'utf8'));
  const findings = [];
  for (const m of MODULES) {
    for (const lang of ['nl', 'en']) {
      const bank = await loadBank(m.id, lang);
      if (bank) findings.push(...lintBank(bank, m, lang, (await loadModule(m.subject, m.id, lang)).lessons));
    }
  }
  const now = countsOf(findings);
  const worse = [];
  const better = [];
  for (const m of new Set([...Object.keys(baseline), ...Object.keys(now)])) {
    for (const r of RULES) {
      const [a, b] = [(now[m] || {})[r] || 0, (baseline[m] || {})[r] || 0];
      if (a > b) worse.push(`${m} ${r}: ${b} -> ${a}`);
      if (a < b) better.push(`${m} ${r}: ${b} -> ${a}`);
    }
  }
  assert.deepEqual(worse, [], 'new bank lint findings: fix the bank items');
  assert.deepEqual(better, [], 'fewer bank findings: lower tests/fixtures/v18-bank-lint-baseline.json');
});

// Per kind (23 Dec): the right answers are in `answers` (all), in `accept` (gap), or are the whole
// list (order, match). A rule must never read a right answer as a wrong option.
const all = (q, options, answers) => ({ kind: 'all', q, options, answers, why: 'x' });

test('all, absolute: an absolute word in a right option is no tell; in a wrong one alone it is', () => {
  const right = all('Welke horen bij een overdracht?', ['Alle open punten op een lijst', 'Een vaste eigenaar', 'Een nieuw logo', 'Een feestje'], ['Alle open punten op een lijst', 'Een vaste eigenaar']);
  assert.ok(!rules(right).includes('absolute'));
  const wrong = all('Welke horen bij een overdracht?', ['Een lijst met open punten', 'Een vaste eigenaar', 'Nooit meer overleg', 'Een feestje'], ['Een lijst met open punten', 'Een vaste eigenaar']);
  const found = lintQuestion(wrong, { lang: 'nl', tier: 1, kind: 'recall' }).find((f) => f.rule === 'absolute');
  assert.match(found.detail, /^1 wrong/);
});

test('all, offtopic and nobody: only the wrong options are judged', () => {
  const topicText = 'Een regelkaart toont het procesgemiddelde en de regelgrenzen.';
  const opts = ['Het procesgemiddelde', 'Negeren van losse uitschieters', 'De regelgrenzen', 'Kleurrijke feestelijke slingers'];
  const clean = lintQuestion(all('Wat zie je op de kaart?', opts, ['Negeren van losse uitschieters', 'Kleurrijke feestelijke slingers']), { lang: 'nl', tier: 1, kind: 'recall', topicText });
  assert.ok(!clean.some((f) => f.rule === 'offtopic' || f.rule === 'nobody'), 'right answers are not wrong options');
  const bad = lintQuestion(all('Wat zie je op de kaart?', opts, ['Het procesgemiddelde', 'De regelgrenzen']), { lang: 'nl', tier: 1, kind: 'recall', topicText }).map((f) => f.rule);
  assert.ok(bad.includes('offtopic') && bad.includes('nobody'));
});

test('all, echo: flagged when exactly the right options repeat words of the question', () => {
  const q = 'Wat hoort bij de overdracht van het onderhoudsrooster?';
  const keys = ['Het onderhoudsrooster met de eigenaar', 'De datum van de overdracht'];
  assert.ok(rules(all(q, [...keys, 'Een nieuw logo', 'Een feestje'], keys)).includes('echo'));
  assert.ok(!rules(all(q, [...keys, 'Een oud onderhoudsrooster', 'Een feestje'], keys)).includes('echo'), 'a wrong option repeats them too');
  const one = ['Het onderhoudsrooster met de eigenaar', 'De lijst met open punten'];
  assert.ok(!rules(all(q, [...one, 'Een nieuw logo', 'Een feestje'], one)).includes('echo'), 'picking by echo does not give the set');
});

test('length: the shortest option of five or six, not of the first four', () => {
  const opts = ['De lijst met open punten', 'De naam van de eigenaar', 'Het rooster van volgende week', 'De afspraak over de opvolging', 'Een logo'];
  assert.ok(rules(all('Wat hoort erbij?', opts, opts.slice(0, 2))).includes('length'));
});

test('all, length: the right set as a whole far longer or shorter than the wrong ones', () => {
  const long = ['De lijst met open punten en eigenaren', 'De afspraak over wie het werk overneemt', 'Een nieuw logo', 'Een feestje'];
  const f = lintQuestion(all('Wat hoort erbij?', long, long.slice(0, 2)), { lang: 'nl', tier: 1, kind: 'recall' }).find((x) => x.rule === 'length');
  assert.match(f.detail, /right option/);
  assert.match(rules(all('Wat hoort erbij?', long, long.slice(2))).join(), /length/, 'and the other way round');
  const mixed = ['De lijst met open punten en eigenaren', 'Een nieuwe eigenaar', 'De afspraak over wie het werk overneemt', 'Een groot feestje'];
  assert.ok(!rules(all('Wat hoort erbij?', mixed, mixed.slice(0, 2))).includes('length'));
});

test('best: the runner-up is a wrong option for the rules', () => {
  const qn = { kind: 'best', q: 'Wat is de beste stap?', options: ['Vraag wat er speelt', 'Nooit iets toezeggen', 'Stuur een mail', 'Wacht een week'], answer: 'Vraag wat er speelt', close: 'Nooit iets toezeggen', why: 'x' };
  assert.ok(rules(qn).includes('absolute'));
});

test('order and match: duplicates are found; no other rule reads the right items', () => {
  const twice = 'Meet het verschil op de lijn';
  const order = { kind: 'order', q: 'Zet in volgorde.', items: [twice, 'Kies de oorzaak', twice], why: 'x' };
  assert.deepEqual(rules(order, { tier: 4 }), ['duplicate']);
  const match = (l, r) => ({ kind: 'match', q: 'Koppel.', pairs: [['Nooit a', l], ['Negeren b', r], ['c', 'Alleen d']], why: 'x' });
  assert.deepEqual(rules(match(twice, twice), { tier: 4 }), ['duplicate']);
  assert.deepEqual(rules(match('e', 'f'), { tier: 4 }), []);
  const opposite = { kind: 'order', q: 'Zet in volgorde.', items: ['Het risico vóór de ingreep schatten', 'Het risico na de ingreep schatten', 'Vergelijken'], why: 'x' };
  assert.deepEqual(rules(opposite), [], 'one short word apart is another step');
  const signs = { kind: 'match', q: 'Koppel.', pairs: [['JR', 'Minstens 27 J bij +20 °C'], ['J2', 'Minstens 27 J bij −20 °C']], why: 'x' };
  assert.deepEqual(rules(signs), [], 'a sign is a difference');
});

test('gap with choices: the accepted words are right, the other choices are wrong options', () => {
  const gap = (choices, accept) => ({ kind: 'gap', q: 'Vul in.', text: 'Een kaart wijst ___ uit.', accept, choices, why: 'x' });
  assert.ok(rules(gap(['variatie', 'altijd', 'kosten'], ['variatie'])).includes('absolute'));
  assert.ok(!rules(gap(['altijd', 'soms', 'kosten'], ['altijd'])).includes('absolute'));
  const bank = lintQuestion(gap(['variatie', 'feestelijke slingers'], ['variatie']), { lang: 'nl', tier: 1, kind: 'recall', topicText: 'Een kaart.' });
  assert.ok(!bank.some((f) => f.rule === 'offtopic'), 'words in a word bank need not come from the lesson');
  assert.deepEqual(rules({ kind: 'gap', q: 'Vul in.', text: '___', accept: ['nooit'], why: 'x' }, { tier: 4 }), [], 'a typed gap has no options');
});

test('a malformed item gives findings or none, never a crash', () => {
  const odd = [
    { kind: 'match', q: 'x', pairs: [null, ['a', 'b'], 5] },
    { kind: 'gap', q: 'x', text: '___', choices: ['a', 'b', 'c', 'd'], accept: 5 },
    { kind: 'all', q: null, options: [null, undefined, {}, 3], answers: null },
    { kind: 'order', q: 'x', items: [null, null, ''] },
  ];
  for (const qn of odd) assert.doesNotThrow(() => rules(qn), JSON.stringify(qn));
});

test('order: the same step twice is found with another end mark or spacing', () => {
  const qn = (items) => ({ kind: 'order', q: 'Zet in volgorde.', items, why: 'x' });
  assert.deepEqual(rules(qn(['Meet het verschil', 'Kies de oorzaak', 'Meet  het verschil.'])), ['duplicate']);
  assert.deepEqual(rules(qn(['Meet het verschil', 'Kies de oorzaak', 'Meet het verschil opnieuw'])), []);
});

test('duplicate: "vóór de ingreep" and "na de ingreep" (before and after) are two options, not one', () => {
  const qn = (lang, a, b) => rules({ kind: 'mc', q: 'Wat meet je?', options: [a, b, 'De kosten', 'De planning'], answer: a, why: 'x' }, { lang });
  assert.ok(!qn('nl', 'Het risico vóór de ingreep schatten', 'Het risico na de ingreep schatten').includes('duplicate'));
  assert.ok(!qn('en', 'Estimate the risk before the intervention', 'Estimate the risk after the intervention').includes('duplicate'));
  assert.ok(qn('nl', 'Het risico na de ingreep schatten', 'Het risico na een ingreep schatten').includes('duplicate'), 'the same moment is still one option');
});

test('byplace: an explanation that names an option by its place, also beside a lintOk', () => {
  const qn = (why, extra = {}) => mc('Wat doe je nu?', ['Je belt', 'Je wacht', 'Je meet', 'Je stopt'], 'Je meet', { why, ...extra });
  assert.ok(rules(qn('Het derde antwoord meet niets.')).includes('byplace'));
  assert.ok(rules(qn('De eerste en vierde optie zijn goed.', { lintOk: 'om een andere reden' })).includes('byplace'));
  assert.ok(rules(qn('Meten komt eerst.', { hint: 'Kijk naar de laatste optie.' })).includes('byplace'));
  assert.ok(lintQuestion(qn('The last option only waits.'), { lang: 'en' }).some((f) => f.rule === 'byplace'));
  const hit = (lang, why, extra = {}) => lintQuestion(qn(why, extra), { lang }).some((f) => f.rule === 'byplace');
  const wrong = {
    nl: ['Het derde antwoord meet niets.', 'De eerste, tweede en vierde optie stellen uit.', 'De laatste twee opties stellen uit.', 'De eerste twee foute antwoorden wachten.',
      'De onderste optie wacht.', 'De 2e optie wacht.', 'Antwoord C is juist.', 'Bij optie 2 wacht je.', 'Het goede antwoord is de laatste optie.', 'De tweede optie van de lijst wacht.'],
    en: ['The last option only waits.', 'The second and third options wait.', 'The first two options wait.', 'The first, second and the fourth answers wait.',
      'The bottom option waits.', 'The 2nd option waits.', 'Answer C is right.', 'Option 2 defers the choice.', 'The third option in the list waits.', 'The last of these is right: the fourth option.'],
  };
  const fine = {
    nl: ['De eerste stap is meten. Een derde optie maakt het niet eerlijker.', 'Zijn eerste antwoord was vaag, dus vraag door.', 'Bel de directeur pas als laatste optie.', 'Neem niet de eerste optie die opkomt.',
      'Het eerste antwoord van de klant is zelden zijn echte zorg.', 'Meten is de tweede keuze.', 'De optie 2 weken later te beginnen kost niets.', 'Het antwoord 1,5 uur is te kort.', 'De derde verwijt.'],
    en: ['Waiting is the first choice of many.', 'A second option would not be fairer.', 'Her first answer was vague, so ask on.', 'Use it only as a last option.', 'Do not take the first option that comes up.',
      'The first answer of the client is seldom the real worry.', 'The option 2 weeks later costs nothing.', 'You answer a question with a question.', 'They have an option as well.'],
  };
  for (const lang of ['nl', 'en']) {
    for (const why of wrong[lang]) assert.ok(hit(lang, why), why);
    for (const why of fine[lang]) assert.ok(!hit(lang, why), why);
  }
  assert.ok(!hit('nl', 'De tweede optie haalt de grens niet.', { q: 'In het stuk staan drie opties. De tweede optie kost € 40k. Wat zeg je?' }), 'the question itself calls it that');
  assert.ok(!hit('en', 'Option B isolates the project.', { options: ['Option A', 'Option B', 'Option C', 'Option D'], answer: 'Option B' }), 'a name in the options');
  assert.ok(!hit('nl', 'Het antwoord 6 volgt uit 2 maal 3.', { options: ['4', '5', '6', '8'], answer: '6' }), 'the value itself');
  assert.ok(!lintQuestion({ q: 'Hoeveel?', number: 6, tolerance: 0, why: 'Het eerste antwoord is te hoog.' }, { lang: 'nl' }).length, 'no options, no place');
});
