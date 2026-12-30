// Cheat sheet (Spiekkaart) of pm.intake: the worked example of docs/superpowers/specs/2026-12-24-cheat-sheet-design.md.
// Every line names the lesson text it stands on (src) and carries the stamp of that text (at); terms are copies of the
// lesson's own terms; model (may be left out) is the id of a model card of the topic. Checked by ../validatesheet.js.
const L = (nl, en) => ({ nl, en });

export default {
  id: 'pm.intake',
  topics: [
    {
      id: 'problem',
      model: 'pm.intake.ask.layers',
      core: { src: 'pm.intake.ask', at: '56653614', t: L('Klanten komen met een oplossing of een symptoom: zoek eerst de oorzaak eronder.', 'Clients arrive with a solution or a symptom: look first for the cause underneath.') },
      ask: { src: 'pm.intake.ask#cost', at: 'ad5343c3', t: L('“Wat gebeurt er als er een jaar niks verandert?”', '“What happens if nothing changes for a year?”') },
      num: { src: 'pm.intake.firsttalk#talk', at: '0f8b34d1', t: L('Mik op 70 tot 80% spreektijd voor de klant in het eerste gesprek.', 'In a first meeting, aim for 70 to 80% talking time for the client.') },
      warn: { src: 'pm.intake.ask#hypo', at: '45f8c751', t: L('Neem de oplossing van de klant niet zomaar over: het is een vermoeden dat je eerst met data checkt.', 'Do not simply adopt the client’s solution: it is a hunch that you check with data first.') },
      terms: [
        { src: 'pm.intake.ask', i: 0, t: L('Symptoom', 'Symptom'), d: L('Wat de klant ziet en waar hij over klaagt, zoals late orders.', 'What the client sees and complains about, such as late orders.') },
        { src: 'pm.intake.ask', i: 2, t: L('Doel', 'Goal'), d: L('Wat er meetbaar anders moet zijn als het probleem is opgelost.', 'What should be measurably different once the problem is solved.') },
        { src: 'pm.intake.firsttalk', i: 3, t: L('Parafraseren', 'Paraphrasing'), d: L('De kern van wat iemand zei in je eigen woorden teruggeven, zodat hij kan bevestigen of corrigeren.', 'Repeating the core of what someone said in your words so they can confirm or correct it.') },
      ],
    },
    {
      id: 'people',
      model: 'pm.intake.stakeholders.map',
      core: { src: 'pm.intake.stakeholders', at: '8e3fb017', t: L('Wie je project kan laten stranden, zie je zelden op het organogram.', 'The org chart rarely shows who can make your project fail.') },
      ask: { src: 'pm.intake.stakeholders#ask', at: '3c844973', t: L('“Wie kan het tegenhouden, ook zonder het hardop te zeggen?”', '“Who can hold it back, even without saying so out loud?”') },
      num: { src: 'pm.intake.start#twotracks', at: 'c7a13c54', t: L('Grofweg één of twee quick wins per week in de eerste vier projectweken.', 'Roughly one or two quick wins a week in the project’s first four weeks.') },
      warn: { src: 'pm.intake.start#resist', at: 'c9aee3b9', t: L('Zoveel quick wins najagen dat de nulmeting nooit gemeten wordt. Check in week 4: weten we het startgetal al?', 'Chasing so many quick wins that the baseline never gets measured. Check in week 4: do we know the starting number yet?') },
      terms: [
        { src: 'pm.intake.stakeholders', i: 1, t: L('Sponsor', 'Sponsor'), d: L('Eigenaar van budget en resultaat, en kan besluiten nemen.', 'Owns the budget and the result and can make decisions.') },
        { src: 'pm.intake.stakeholders', i: 2, t: L('Proceseigenaar', 'Process owner'), d: L('De manager die het proces dagelijks runt en met de verandering moet leven.', 'The manager who runs the process day to day and lives with the change.') },
        { src: 'pm.intake.stakeholders', i: 4, t: L('Blokkeerder', 'Blocker'), d: L('Iemand die het project kan vertragen of stoppen, vaak zonder nee te zeggen.', 'Someone who can slow or stop the project, often without saying no.') },
      ],
    },
    {
      id: 'scope',
      model: 'pm.intake.charter.layout',
      core: { src: 'pm.intake.done#goal', at: '5dca6b8f', t: L('Schrijf het doel in één zin: van X naar Y, voor wanneer, gemeten hoe.', 'Write the goal in one sentence: from X to Y, by when, measured how.') },
      ask: { src: 'pm.intake.done#creep', at: 'd051ef29', t: L('Als iemand werk toevoegt: “Wat laten we vallen om ruimte te maken?”', 'When someone adds work: “What do we drop to make room?”') },
      num: { src: 'pm.intake.done#accept', at: 'c9a343a8', t: L('Laat aftekenen op het gemiddelde van bijvoorbeeld vier weken, niet op één goede week.', 'Base sign-off on the average of, say, four weeks, not on one good week.') },
      warn: { src: 'pm.intake.charter#test', at: 'fbfbac66', t: L('De projectopdracht schrijven zonder de proceseigenaar. Test: laat hem de opdracht in eigen woorden navertellen.', 'Writing the charter without the process owner. Test: have them retell the charter in their own words.') },
      terms: [
        { src: 'pm.intake.done', i: 0, t: L('Nulmeting', 'Baseline'), d: L('De gemeten beginwaarde waartegen je de voortgang afzet.', 'The measured starting value that progress is compared against.') },
        { src: 'pm.intake.done', i: 2, t: L('Buiten scope', 'Out of scope'), d: L('De opgeschreven lijst van wat het project niet doet, om naar te wijzen als het opkomt.', 'The written list of things the project will not do, to point to when they come up.') },
        { src: 'pm.intake.done', i: 4, t: L('Acceptatiecriteria', 'Acceptance criteria'), d: L('Wie aftekent, op basis van welk bewijs, en wanneer het resultaat als af geldt.', 'Who signs off, on which evidence, and when the result counts as done.') },
      ],
    },
    {
      id: 'case',
      model: 'pm.intake.value.payback',
      core: { src: 'pm.intake.value', at: '565365a4', t: L('Terugverdientijd is eenmalige kosten gedeeld door de netto baten per maand.', 'Payback time is the one-off cost divided by net benefit per month.') },
      ask: { src: 'pm.intake.value#trap', at: '70a315fe', t: L('“Op welke regel in de resultatenrekening zie ik dit terug?”', '“On which line of the income statement will I see this?”') },
      num: { src: 'pm.intake.proposal#what', at: 'd562e1d3', t: L('Een goed voorstel is kort: vaak drie tot vijf pagina’s.', 'A good proposal is short: often three to five pages.') },
      warn: { src: 'pm.intake.value#trap', at: '70a315fe', t: L('Baten optellen die elkaar overlappen, zoals minder stilstand en meer output van dezelfde uren: dan tel je één uur twee keer.', 'Adding up benefits that overlap, such as less downtime and more output from the same hours: you count one hour twice.') },
      terms: [
        { src: 'pm.intake.value', i: 0, t: L('Businesscase', 'Business case'), d: L('De som die laat zien of een project het waard is: kosten, baten en hoe zeker die zijn.', 'The sum that shows whether a project is worth it: costs, benefits and how certain they are.') },
        { src: 'pm.intake.value', i: 2, t: L('Baten', 'Benefits'), d: L('De meetbare winst die het project de organisatie brengt, in geld uitgedrukt waar het kan.', 'The measurable gain the project brings the organisation, expressed in money where possible.') },
        { src: 'pm.intake.value', i: 3, t: L('Terugverdientijd', 'Payback period'), d: L('Eenmalige kosten gedeeld door de netto baten per maand of jaar: hoe lang het duurt voor het project zich terugbetaalt.', 'One-off costs divided by the net benefits per month or year: how long until the project pays for itself.') },
      ],
    },
  ],
};
