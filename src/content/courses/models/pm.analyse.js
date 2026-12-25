// Model cards of pm.analyse: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Narrowing many causes to a few and testing them: https://en.wikipedia.org/wiki/DMAIC. That page does not call it a funnel; the three layers are the words of this lesson.
  'pm.analyse.funnel.layers': {
    shape: 'funnel',
    name: L('De trechter van Analyse', 'The Analyse funnel'),
    by: L('Uit de Analyse-fase van DMAIC (Six Sigma)', 'From the Analyse phase of DMAIC (Six Sigma)'),
    source: 'https://en.wikipedia.org/wiki/DMAIC',
    alt: L('Een trechter met drie lagen, breed naar smal: mogelijke, waarschijnlijke en aangetoonde oorzaken.', 'A funnel with three layers, wide to narrow: possible, likely and verified causes.'),
    draw: {
      note: L('data uit Measure', 'data from Measure'),
      layers: [L('Mogelijk', 'Possible'), L('Waarschijnlijk', 'Likely'), L('Aangetoond', 'Verified')],
    },
    parts: [
      [L('Mogelijk', 'Possible'), L('Alles wat het team als oorzaak bedenkt, zonder te oordelen.', 'Everything the team thinks of as a cause, without judging.')],
      [L('Waarschijnlijk', 'Likely'), L('De data uit Measure wijzen ernaar, maar het verband is nog niet getoond.', 'The data from Measure point at it, but the link is not yet shown.')],
      [L('Aangetoond', 'Verified'), L('Je hebt laten zien dat het effect de oorzaak volgt. Dan pas kies je een tegenmaatregel.', 'You showed that the effect follows the cause. Only then do you choose a countermeasure.')],
    ],
    work: L('Een lijn heeft te veel afkeur en het team noemt twintig oorzaken. De cijfers wijzen naar één matrijs. Pas na een proef met een andere matrijs noem je die aangetoond.', 'A line has too much scrap and the team names twenty causes. The figures point at one mould. Only after a trial with another mould do you call it verified.'),
  },
  // Kingman and 1961, single server: https://en.wikipedia.org/wiki/Kingman%27s_formula. The line is utilisation / (1 - utilisation): 1 at 50%, 4 at 80%, 9 at 90%, 19 at 95%.
  // x runs from 50% to 100% utilisation, y from factor 0 to 20.
  'pm.analyse.constraint.queue': {
    shape: 'curve',
    name: L('Waarom een rij explodeert', 'Why a queue explodes'),
    by: L('John Kingman, 1961', 'John Kingman, 1961'),
    source: 'https://en.wikipedia.org/wiki/Kingman%27s_formula',
    alt: L('Een lijn die bij 50% bezetting laag ligt en na 80% steil omhoog gaat: wachtfactor 1, 4, 9 en 19 bij 50, 80, 90 en 95%.', 'A line that is low at 50% utilisation and climbs steeply after 80%: wait factor 1, 4, 9 and 19 at 50, 80, 90 and 95%.'),
    draw: {
      y: L('wachtfactor', 'wait factor'),
      x: L('bezetting', 'utilisation'),
      zones: [
        { to: 60, label: L('50%: 1, 80%: 4', '50%: 1, 80%: 4') },
        { to: 100, label: L('90%:\u00a09, 95%:\u00a019', '90%:\u00a09, 95%:\u00a019') },
      ],
      line: [[0, 5], [20, 7.5], [40, 11.7], [50, 15], [60, 20], [70, 28.3], [80, 45], [85, 61.7], [90, 95]],
    },
    parts: [
      [L('Wachtfactor', 'Wait factor'), L('Bezetting gedeeld door (1 − bezetting). 50%: 1, 80%: 4. 90%:\u00a09, 95%:\u00a019.', 'Utilisation divided by (1 − utilisation). 50%: 1, 80%: 4. 90%:\u00a09, 95%:\u00a019.')],
      [L('Variatie en bewerkingstijd', 'Variation and process time'), L('De wachttijd gaat ook keer de variatie en de bewerkingstijd.', 'The wait is also multiplied by variation and process time.')],
      [L('Let op', 'Note'), L('Een benadering voor één behandelaar. Knelpunten vanaf 80 tot 85% is een vuistregel.', 'An approximation for a single server. Trouble from 80 to 85% is a rule of thumb.')],
    ],
    work: L('Een meetkamer is voor 95% bezet en onderdelen wachten dagen. De consultant haalt routinemetingen weg tot 80%: de wachtfactor zakt van 19 naar 4.', 'A measuring room is 95% busy and parts wait for days. The consultant moves routine measurements away until it is at 80%: the wait factor drops from 19 to 4.'),
  },
  // Value-adding, necessary but not value-adding, and waste: https://en.wikipedia.org/wiki/Muda_(Japanese_term) (type one and type two muda).
  'pm.analyse.valueadd.classes': {
    shape: 'blocks',
    name: L('Drie klassen voor elke stap', 'Three classes for every step'),
    by: L('Uit Lean, rond het Japanse woord muda (verspilling)', 'From Lean, around the Japanese word muda (waste)'),
    source: 'https://en.wikipedia.org/wiki/Muda_(Japanese_term)',
    alt: L('Elke stap bovenaan, verdeeld in drie klassen: waarde toevoegend, noodzakelijk en verspilling, elk met waaraan je die herkent.', 'Every step on top, split into three classes: value-adding, necessary and waste, each with how you recognise it.'),
    draw: {
      note: L('sorteer elke stap', 'take each step'),
      top: L('Elke stap', 'Each step'),
      points: [L('Waarde toevoegend', 'Value-adding'), L('Noodzakelijk', 'Necessary'), L('Verspilling', 'Waste')],
      under: [L('de klant zou ervoor betalen', 'the customer would pay for it'), L('vereist door wet, veiligheid of contract', 'required by law, safety or contract'), L('de rest, zoals wachten', 'the rest, such as waiting')],
    },
    parts: [
      [L('Waarde toevoegend', 'Value-adding'), L('De klant zou ervoor betalen, de stap verandert het item en het gaat in één keer goed.', 'The customer would pay for it, the step changes the item and it goes right first time.')],
      [L('Noodzakelijk', 'Necessary'), L('De klant zou niet betalen, maar het is vereist door wet, veiligheid of contract.', 'The customer would not pay, but it is required by law, safety or contract.')],
      [L('Verspilling', 'Waste'), L('De rest, zoals wachten of herwerk. Sorteer elke stap en benoem welke van de acht.', 'The rest, such as waiting or rework. Take each step and name which of the eight.')],
    ],
    work: L('Bij een lasstraat sorteer je met de lassers: lassen is waarde, de lasnaadkeuring uit het contract noodzakelijk, zoeken naar klemmen verspilling.', 'At a welding line you sort with the welders: welding is value, the weld inspection in the contract is necessary, searching for clamps is waste.'),
  },
};
