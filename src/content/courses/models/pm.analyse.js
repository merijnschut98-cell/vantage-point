// Model cards of pm.analyse: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // From many potential causes to a few, and testing until they are valid: https://en.wikipedia.org/wiki/DMAIC. That page does not call it a funnel; the three layers are the words of this lesson.
  'pm.analyse.funnel.funnel': {
    shape: 'funnel',
    name: L('De trechter van Analyse', 'The Analyse funnel'),
    by: L('Naar de Analyse-fase van DMAIC (Six Sigma)', 'After the Analyse phase of DMAIC (Six Sigma)'),
    source: 'https://en.wikipedia.org/wiki/DMAIC',
    alt: L('Een trechter met drie lagen, van breed naar smal: mogelijke, waarschijnlijke en aangetoonde oorzaken. De onderste laag valt op.', 'A funnel with three layers, from wide to narrow: possible, likely and verified causes. The bottom layer stands out.'),
    draw: {
      note: L('oorzaken', 'causes'),
      on: 2,
      layers: [L('Mogelijk', 'Possible'), L('Waarschijnlijk', 'Likely'), L('Aangetoond', 'Verified')],
    },
    parts: [
      [L('Mogelijk', 'Possible'), L('Alles wat het team als oorzaak bedenkt. Je schrijft het op en oordeelt nog niet.', 'Everything the team thinks of as a cause. You write it down and do not judge yet.')],
      [L('Waarschijnlijk', 'Likely'), L('De data uit Measure wijzen ernaar. Dat is een aanwijzing, nog geen bewijs.', 'The data from Measure point at it. That is a clue, not proof.')],
      [L('Aangetoond', 'Verified'), L('Je hebt laten zien dat het effect de oorzaak volgt. Pas dan kies je een tegenmaatregel.', 'You showed that the effect follows the cause. Only then do you choose a countermeasure.')],
    ],
    work: L('Een lijn maakt veel afkeur en het team noemt twintig oorzaken. De cijfers wijzen naar één matrijs. Daalt de afkeur met een andere matrijs en stijgt ze weer met de oude? Dan is dat aangetoond.', 'A line has too much scrap and the team names twenty causes. The figures point at one mould. Does scrap drop with another mould and rise again with the old one? Then it is verified.'),
  },
  // Kingman and 1961, single server: https://en.wikipedia.org/wiki/Kingman%27s_formula. The line is utilisation / (1 - utilisation): 1 at 50%, 4 at 80%, 9 at 90%, 19 at 95%.
  // x runs from 50% to 100% utilisation, y from factor 0 to 20.
  'pm.analyse.constraint.kingman': {
    shape: 'curve',
    name: L('Waarom een rij explodeert', 'Why a queue explodes'),
    by: L('Naar John Kingman, 1961', 'After John Kingman, 1961'),
    source: 'https://en.wikipedia.org/wiki/Kingman%27s_formula',
    alt: L('Een lijn die bij 50% bezetting laag ligt en na 80% steil omhoog gaat: wachtfactor 1, 4, 9 en 19 bij 50, 80, 90 en 95%.', 'A line that is low at 50% utilisation and climbs steeply after 80%: wait factor 1, 4, 9 and 19 at 50, 80, 90 and 95%.'),
    draw: {
      y: L('wachtfactor', 'wait factor'),
      x: L('bezetting', 'utilisation'),
      line: [[0, 5], [20, 7.5], [40, 11.7], [50, 15], [60, 20], [70, 28.3], [80, 45], [85, 61.7], [90, 95]],
      marks: [{ x: 0, y: 5, tick: '50%', value: '1' }, { x: 60, y: 20, tick: '80%', value: '4' }, { x: 80, y: 45, tick: '90%', value: '9' }, { x: 90, y: 95, tick: '95%', value: '19' }],
    },
    parts: [
      [L('Wachtfactor', 'Wait factor'), L('Bezetting gedeeld door wat vrij is. Bij 95% is dat 95 ÷ 5 = 19, bij 50% nog 1.', 'Utilisation divided by what is free. At 95% that is 95 ÷ 5 = 19, at 50% just 1.')],
      [L('Variatie en bewerkingstijd', 'Variation and process time'), L('Die vermenigvuldig je er nog mee. Komt het werk in golven, dan wacht het dus nog langer.', 'You multiply by these too. So if work comes in waves, it waits even longer.')],
      [L('Vuistregel', 'Rule of thumb'), L('Vanaf 80 tot 85% merken veel mensen het. De formule is een benadering voor één persoon of machine.', 'From 80 to 85% many people notice it. The formula is an approximation for one person or machine.')],
    ],
    work: L('Een meetkamer is voor 95% bezet en onderdelen wachten er dagen. Je haalt routinemetingen weg tot de bezetting 80% is. De wachtfactor zakt dan van 19 naar 4.', 'A measuring room is 95% busy and parts wait there for days. You move routine measurements away until utilisation is 80%. The wait factor then drops from 19 to 4.'),
  },
  // Value-added work, muda type I (necessary) and type II (unnecessary): https://en.wikipedia.org/wiki/Muda_(Japanese_term).
  'pm.analyse.valueadd.classes': {
    shape: 'blocks',
    name: L('Drie klassen voor elke stap', 'Three classes for every step'),
    by: L('Uit Lean, waar verspilling muda heet', 'From Lean, where waste is called muda'),
    source: 'https://en.wikipedia.org/wiki/Muda_(Japanese_term)',
    alt: L('Elke stap bovenaan, verdeeld in drie klassen: waarde toevoegend, noodzakelijk en verspilling, elk met waaraan je die herkent.', 'Every step on top, split into three classes: value-adding, necessary and waste, each with how you recognise it.'),
    draw: {
      note: L('zou de klant ervoor betalen', 'would the customer pay for it'),
      top: L('Elke stap', 'Each step'),
      points: [L('Waarde toevoegend', 'Value-adding'), L('Noodzakelijk', 'Necessary'), L('Verspilling', 'Waste')],
      under: [L('ja', 'yes'), L('nee, maar het moet', 'no, but it is required'), L('nee', 'no')],
    },
    parts: [
      [L('Waarde toevoegend', 'Value-adding'), L('Ja: de klant betaalt ervoor, de stap verandert het item en het gaat in één keer goed.', 'Yes: the customer pays for it, the step changes the item and it goes right first time.')],
      [L('Noodzakelijk', 'Necessary'), L('Nee, maar het moet: van de wet, voor de veiligheid of door een contract.', 'No, but it is required: by law, for safety or by a contract.')],
      [L('Verspilling', 'Waste'), L('Nee. Denk aan wachten of herwerk. Schrijf erbij welke van de acht verspillingen het is.', 'No. Think of waiting or rework. Write down which of the eight wastes it is.')],
    ],
    work: L('Bij een lasstraat deel je de stappen in met de lassers zelf. Lassen voegt waarde toe, de laskeuring uit het contract is noodzakelijk, en zoeken naar klemmen is verspilling.', 'At a welding line you sort the steps with the welders themselves. Welding adds value, the weld inspection in the contract is necessary, and searching for clamps is waste.'),
  },
};
