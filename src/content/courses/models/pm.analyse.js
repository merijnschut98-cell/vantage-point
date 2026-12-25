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
  // Bars in falling order with a cumulative line on a right-hand axis: https://en.wikipedia.org/wiki/Pareto_chart. Juran, the vital few and Pareto: https://en.wikipedia.org/wiki/Pareto_principle.
  // The counts are those of this lesson: 200 late requests, 34, 61, 76, 87, 93, 97 and 100%.
  'pm.analyse.pareto.vital': {
    shape: 'pareto',
    name: L('Paretodiagram', 'Pareto chart'),
    by: L('Naar Joseph Juran, die het principe naar Vilfredo Pareto noemde', 'After Joseph Juran, who named the principle after Vilfredo Pareto'),
    source: 'https://en.wikipedia.org/wiki/Pareto_principle',
    alt: L('Zeven staven van groot naar klein: 68, 54, 30, 22, 12, 8 en 6. De lijn telt op tot 100% en staat na drie staven op 76%.', 'Seven bars from large to small: 68, 54, 30, 22, 12, 8 and 6. The line adds up to 100% and is at 76% after three bars.'),
    draw: {
      y: L('aantal', 'count'),
      share: L('opgeteld', 'cumulative percentage'),
      bars: [68, 54, 30, 22, 12, 8, 6],
      few: 3,
      vital: L('de vitale weinigen', 'the vital few'),
      rest: L('de rest', 'the rest'),
    },
    parts: [
      [L('Staven', 'Bars'), L('Eén staaf per reden, met het aantal erbij. De grootste staat links.', 'One bar per reason, with its count. The largest stands on the left.')],
      [L('Lijn', 'Line'), L('Het aandeel van de staven, opgeteld van links naar rechts. Hij eindigt altijd op 100%.', 'The share of the bars, added up from left to right. It always ends at 100%.')],
      [L('Vitale weinigen', 'Vital few'), L('De paar redenen die samen het grootste deel geven. Hier zijn drie van de zeven samen 76%.', 'The few reasons that together give the largest part. Here three of the seven make 76%.')],
      [L('80/20', '80/20'), L('Dat is een vuistregel, geen wet. Kijk wat jouw data laten zien.', 'That is a rule of thumb, not a law. Look at what your own data show.')],
    ],
    work: L('Een inpaklijn staat vaak stil. Je telt de minuten per oorzaak en zet ze van groot naar klein. Twee van de negen oorzaken geven samen 70%. Daar begint het team.', 'A packing line stops often. You add up the minutes per cause and put them from large to small. Two of the nine causes make 70% together. That is where the team starts.'),
  },
  // A confounder causes both factors, so they move together: https://en.wikipedia.org/wiki/Confounding (its example: burglaries, ice cream and the temperature).
  'pm.analyse.traps.third': {
    shape: 'fork',
    name: L('De derde factor', 'The third factor'),
    by: L('Uit de statistiek, waar dit confounding heet', 'From statistics, where this is called confounding'),
    source: 'https://en.wikipedia.org/wiki/Confounding',
    alt: L('Bovenaan de drukte, met pijlen naar meer onvolledige formulieren en een langere wachttijd. Tussen die twee loopt alleen een stippellijn: geen oorzaak.', 'On top the busyness, with arrows to more incomplete forms and a longer wait. Between those two runs only a dashed line: not a cause.'),
    draw: {
      role: L('derde factor', 'third factor'),
      top: L('de drukte', 'the busyness'),
      pair: [L('meer onvolledige formulieren', 'more incomplete forms'), L('langere wachttijd', 'longer wait')],
      between: L('Een verband is geen oorzaak', 'A relation is not a cause'),
    },
    parts: [
      [L('Derde factor', 'Third factor'), L('De drukte. Meer aanvragen geven meer onvolledige formulieren, en ook een langere rij.', 'The busyness. More requests give more incomplete forms, and a longer queue as well.')],
      [L('Stippellijn', 'Dashed line'), L('Formulieren en wachttijd stijgen samen, maar het ene veroorzaakt het andere niet.', 'Forms and wait rise together, but one does not cause the other.')],
      [L('Zo kijk je het na', 'How to check'), L('Vergelijk weken die even druk zijn. Verdwijnt het verband dan, dan zat de drukte erachter.', 'Compare weeks that are equally busy. If the relation disappears, the busyness was behind it.')],
    ],
    work: L('In een fabriek stijgen op warme dagen de afkeur en het aantal invallers. Maken de invallers de afkeur? Vergelijk eerst warme dagen met veel en met weinig invallers.', 'In a factory both the scrap and the number of temps rise on hot days. Do the temps cause the scrap? First compare hot days with many temps and with few.'),
  },
  // Herschel (1833), Galton (1886), rising and null: https://en.wikipedia.org/wiki/Scatter_plot. The dots are made up and fixed: correlation 0.98 and 0.04.
  'pm.analyse.evidence.scatter': {
    shape: 'scatter',
    name: L('Spreidingsdiagram', 'Scatter plot'),
    by: L('Naar John Herschel (1833) en Francis Galton (1886)', 'After John Herschel (1833) and Francis Galton (1886)'),
    source: 'https://en.wikipedia.org/wiki/Scatter_plot',
    alt: L('Twee vlakken met stippen. Links liggen ze dicht langs een lijn schuin omhoog, rechts vormen ze een wolk zonder richting.', 'Two panels with dots. On the left they lie close along a rising line, on the right they form a cloud with no direction.'),
    draw: {
      x: L('oorzaak', 'cause'),
      y: L('effect', 'effect'),
      panels: [
        { title: L('sterk positief verband', 'strong positive relation'), note: L('dicht rond een lijn', 'close around a line'), line: [[4, 9], [96, 91]], dots: [[8, 17], [15, 14], [21, 27], [28, 38], [35, 33], [41, 46], [48, 43], [54, 60], [61, 55], [67, 69], [74, 66], [80, 81], [87, 78], [92, 91]] },
        { title: L('geen verband', 'no relation'), note: L('wolk zonder richting', 'cloud with no direction'), dots: [[9, 44], [16, 76], [20, 20], [29, 57], [34, 88], [39, 31], [46, 68], [51, 12], [57, 47], [63, 84], [68, 25], [76, 62], [84, 37], [91, 70]] },
      ],
    },
    parts: [
      [L('Stip', 'Dot'), L('Eén week, met twee getallen: naar rechts de vermoedelijke oorzaak, omhoog het effect.', 'One week, with two numbers: to the right the suspected cause, upwards the effect.')],
      [L('Sterk positief verband', 'Strong positive relation'), L('Meer van het ene gaat samen met meer van het andere. Hoe smaller de wolk, hoe sterker.', 'More of one goes with more of the other. The narrower the cloud, the stronger.')],
      [L('Geen verband', 'No relation'), L('Een wolk zonder richting. Het ene getal zegt niets over het andere.', 'A cloud with no direction. One number tells you nothing about the other.')],
    ],
    work: L('Je zet van dertig spuitgietdelen de temperatuur van de matrijs uit tegen de krimp. De stippen lopen dicht rond een lijn omhoog. Dat is een goede reden om het te toetsen, nog geen bewijs.', 'For thirty moulded parts you plot mould temperature against shrinkage. The dots rise close around a line. That is a good reason to test it, not yet proof.'),
  },
  // Weights 1 to 10, scores 0, 1, 3 and 9, multiply and add across the row: https://sixsigmastudyguide.com/cause-and-effect-matrix/. Causes and scores of this lesson; the drawing works out the totals.
  'pm.analyse.choose.matrix': {
    shape: 'sheet',
    name: L('Oorzaak-gevolgmatrix', 'Cause-and-effect matrix'),
    by: L('Een hulpmiddel uit Six Sigma', 'A Six Sigma tool'),
    source: 'https://sixsigmastudyguide.com/cause-and-effect-matrix/',
    alt: L('Tabel met drie oorzaken en twee uitkomsten, met gewicht 10 en 5. De totalen zijn 105 voor de formulieren, 95 voor het team en 25 voor de sjabloon.', 'Table with three causes and two outcomes, with weights 10 and 5. The totals are 105 for the forms, 95 for the team and 25 for the template.'),
    draw: {
      widths: [94, 86, 72, 47],
      weight: L('gewicht', 'weight'),
      weights: [10, 5],
      head: [null, L('doorlooptijd', 'lead time'), L('klachten', 'complaints'), L('totaal', 'total')],
      rows: [
        { cells: [L('papieren formulieren', 'paper forms'), 9, 3], on: true },
        { cells: [L('onderbezet ontwerpteam', 'understaffed design team'), 9, 1], on: true },
        { cells: [L('de sjabloon', 'the template'), 1, 3] },
      ],
    },
    parts: [
      [L('Gewicht', 'Weight'), L('Hoe belangrijk de uitkomst is voor de klant, van 1 tot 10.', 'How important the outcome is to the customer, from 1 to 10.')],
      [L('Score', 'Score'), L('Het grote cijfer: hoe sterk de oorzaak de uitkomst kan bewegen. Kies uit 0, 1, 3 en 9.', 'The large figure: how strongly the cause can move the outcome. Choose from 0, 1, 3 and 9.')],
      [L('Totaal', 'Total'), L('Score keer gewicht, opgeteld per rij. Voor de formulieren is dat 90 + 15 = 105.', 'Score times weight, added up per row. For the forms that is 90 + 15 = 105.')],
      [L('Kiezen', 'Choosing'), L('De hoogste totalen ga je toetsen. De matrix is een geordende mening.', 'You test the highest totals. The matrix is a structured opinion.')],
    ],
    work: L('Een lakstraat krijgt klachten over stofjes in de lak. Het team scoort acht oorzaken op uiterlijk en op hersteltijd. De filters en de werkkleding komen bovenaan. Die twee gaan ze meten.', 'A paint line gets complaints about dust in the paint. The team scores eight causes on looks and repair time. The filters and the work clothes come out on top. They measure those two.'),
  },
};
