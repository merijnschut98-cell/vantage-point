// Model cards of pm.scaled (scaling): the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'pm.scaled.wsjf.scale': {
    shape: 'ratio',
    name: L('WSJF: uitstel gedeeld door grootte', 'WSJF: delay divided by size'),
    // Cost of delay divided by job duration, after Reinertsen: https://framework.scaledagile.com/wsjf
    source: 'https://framework.scaledagile.com/wsjf',
    by: L('Don Reinertsen over kosten van uitstel, 2009. SAFe schat ze met punten', 'Don Reinertsen on cost of delay, 2009. SAFe estimates them with points'),
    alt: L('Twee features met een balk van drie scores en een balk voor de grootte. A scoort 4, B scoort 5 en gaat eerst.', 'Two features with a bar of three scores and a bar for size. A scores 4, B scores 5 and goes first.'),
    draw: {
      jobs: [{ name: L('Feature A', 'Feature A'), value: 8, time: 3, risk: 1, size: 3 }, { name: L('Feature B', 'Feature B'), value: 1, time: 1, risk: 3, size: 1 }],
      value: L('waarde', 'value'), time: L('tijdkritiek', 'time criticality'), risk: L('risico of kans', 'risk or opportunity'),
      cod: L('kosten van uitstel', 'cost of delay'), size: L('grootte', 'size'), first: L('eerst', 'first'),
    },
    parts: [
      P('Kosten van uitstel', 'Cost of delay', 'De bovenste balk telt drie punten op. Hoe langer, hoe meer wachten kost.', 'The upper bar adds up three scores. The longer it is, the more waiting costs.'),
      P('Grootte', 'Size', 'De onderste balk is hoeveel werk het is, ook in punten.', 'The lower bar is how much work it is, also in points.'),
      P('De uitkomst', 'The result', 'Deel het eerste door het tweede. De hoogste uitkomst komt vooraan in de rij.', 'Divide the first by the second. The highest result goes to the front of the queue.'),
    ],
    work: L('Wachten kost bij Feature A meer dan bij Feature B, maar A is drie keer zo groot. Daarom doe je B eerst.', 'Waiting costs more for Feature A than for Feature B, but A is three times as big. So you do B first.'),
  },

  'pm.scaled.stagegate.cost': {
    shape: 'curve',
    name: L('De kosten van verandering', 'The cost of change'),
    // Boehm, Software Engineering Economics, 1981, as reported in https://ar5iv.arxiv.org/html/1609.04886 (Menzies and others),
    // which did not find the effect in later software projects.
    source: 'https://ar5iv.arxiv.org/html/1609.04886',
    by: L('Barry Boehm, voor software, 1981. Later onderzoek van andere softwareprojecten vond zo’n stijging niet', 'Barry Boehm, for software, 1981. A later study of other software projects did not find such a rise'),
    alt: L('Een lijn die van ontwerp via typetest naar uitrol steeds steiler omhoog gaat.', 'A line that rises ever more steeply from design through type test to roll-out.'),
    draw: {
      x: L('hoe ver het werk is', 'how far the work is'), y: L('kosten van een wijziging', 'cost of a change'),
      zones: [{ to: 34, label: L('ontwerp', 'design') }, { to: 66, label: L('typetest', 'type test') }, { to: 100, label: L('uitrol', 'roll-out') }],
      line: [[2, 4], [34, 9], [66, 30], [96, 92]],
    },
    parts: [
      P('Ontwerp', 'Design', 'Hoe ver het werk is, bepaalt de prijs. Nu is er alleen een tekening: een paar uur werk.', 'How far the work is sets the price. Now there is only a drawing: hours of work.'),
      P('Typetest', 'Type test', 'Er is al iets gebouwd en beproefd. Een deel van dat werk moet opnieuw.', 'Something has been built and tried. Part of that work has to be done again.'),
      P('Uitrol', 'Roll-out', 'De kosten van een wijziging zijn nu hoog: het ding staat op veel plekken.', 'The cost of a change is high now: the thing stands in many places.'),
    ],
    work: L('Een stopcontact verplaatsen op de tekening van een keuken is zo gedaan. Na het tegelen moet de wand open.', 'Moving a socket on the drawing of a kitchen is done in a moment. After tiling, the wall has to be opened.'),
  },

  'pm.scaled.longlead.purchasing': {
    shape: 'setbased',
    name: L('Set-based design', 'Set-based design'),
    // Sobek, Ward and Liker on Toyota, 1999: https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering
    source: 'https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering',
    by: L('Beschreven bij Toyota door onder anderen Sobek, Ward en Liker, 1999', 'Described at Toyota by Sobek, Ward and Liker among others, 1999'),
    alt: L('Drie opties lopen naast elkaar. Bij proef 1 valt optie A af, bij proef 2 optie C. Optie B gaat door.', 'Three options run side by side. At test 1 option A drops out, at test 2 option C. Option B goes on.'),
    draw: { option: L('optie', 'option'), out: [0, 2], test: L('proef', 'test'), drop: L('valt af', 'drops out'), pick: L('gekozen op bewijs', 'chosen on evidence') },
    parts: [
      P('Opties', 'Options', 'Je werkt een paar oplossingen naast elkaar uit in plaats van er meteen één te kiezen.', 'You work out a few solutions side by side instead of picking one at once.'),
      P('Proef', 'Test', 'Elke streep is een meetmoment. Wat overblijft, is gekozen op bewijs.', 'Each line is a moment to measure. What is left is chosen on evidence.'),
      P('Prijs', 'Price', 'Meer opties openhouden kost extra werk. Daar krijg je zekerheid voor terug.', 'Keeping more options open costs extra work. You get certainty in return.'),
    ],
    work: L('Voor een nieuwe kantinekeuken houd je drie ovens open. Eén bakt ongelijk en valt af. Eén vraagt te veel stroom en valt af.', 'For a new canteen kitchen you keep three ovens open. One bakes unevenly and drops out. One draws too much power and drops out.'),
  },

  'pm.scaled.hybridgov.ownership': {
    shape: 'waterfall',
    name: L('Water-Scrum-Fall', 'Water-Scrum-Fall'),
    // Dave West of Forrester, 2011: https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm
    source: 'https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm',
    by: L('Dave West, Forrester, 2011', 'Dave West, Forrester, 2011'),
    alt: L('Drie blokken als een trap omlaag: Water met vaste eisen, Scrum met sprints, Fall met lang testen. Een pijl terug is doorgestreept.', 'Three blocks as a stair going down: Water with fixed requirements, Scrum with sprints, Fall with long testing. An arrow back is crossed out.'),
    draw: {
      water: L('Water', 'Water'), scrum: L('Scrum', 'Scrum'), fall: L('Fall', 'Fall'),
      waterNote: L('eisen en budget vooraf vast', 'requirements and budget fixed up front'), scrumNote: L('sprints', 'sprints'), fallNote: L('lange test- en opleverfase', 'long test and hand-over'),
      lost: L('wat het team leert, gaat niet terug', 'what the team learns does not go back'),
    },
    parts: [
      P('Water', 'Water', 'Vooraf leggen de business en IT vast wat er moet komen en wat het mag kosten.', 'Up front, the business and IT fix what must be built and what it may cost.'),
      P('Scrum', 'Scrum', 'Korte rondes binnen dat vaste plan: wat het team leert, gaat niet terug.', 'Short rounds inside that fixed plan: what the team learns does not go back.'),
      P('Fall', 'Fall', 'Daarna volgt een lange fase van testen en uitrollen, zoals bij een waterval.', 'Then comes a long stage of testing and releasing, as in a waterfall.'),
    ],
    work: L('Een team bouwt een klantenportaal in sprints. In de demo blijkt dat klanten iets anders willen, maar de lijst van januari blijft gelden.', 'A team builds a customer portal in sprints. The demo shows that customers want something else, but the list from January still applies.'),
  },

  'pm.scaled.descale.links': {
    shape: 'mirror',
    name: L('De wet van Conway', 'Conway’s law'),
    // Melvin Conway, How Do Committees Invent?, Datamation, April 1968: https://www.melconway.com/Home/Committees_Paper.html
    source: 'https://www.melconway.com/Home/Committees_Paper.html',
    by: L('Melvin Conway, 1968', 'Melvin Conway, 1968'),
    alt: L('Boven drie afdelingen: A en B praten veel, B en C weinig. Onder drie delen van het systeem, met een naad tussen B en C.', 'Above, three departments: A and B talk a lot, B and C little. Below, three parts of the system, with a seam between B and C.'),
    draw: {
      org: L('De organisatie', 'The organisation'), system: L('Het systeem', 'The system'), dept: L('afdeling', 'department'), part: L('deel', 'part'),
      much: L('veel praten', 'talk a lot'), little: L('weinig praten', 'talk little'), seam: L('naad', 'seam'),
    },
    parts: [
      P('De organisatie', 'The organisation', 'Afdelingen die veel praten, stemmen goed af. Bij weinig praten gaat dat moeilijk.', 'Departments that talk a lot line up well. Where they talk little, that is hard.'),
      P('Het systeem', 'The system', 'Het systeem krijgt dezelfde indeling: per afdeling een deel, met dezelfde goede en zwakke verbindingen.', 'The system gets the same layout: a part for each department, with the same strong and weak connections.'),
      P('Naad', 'Seam', 'De plek waar twee delen slecht aansluiten. Daar moet de organisatie iets veranderen.', 'The place where two parts fit badly. That is where the organisation has to change something.'),
    ],
    work: L('Verkoop en planning zitten aan één tafel, het magazijn mailt alleen. Orders komen vlot in de planning, maar de voorraadstand klopt daar vaak niet.', 'Sales and planning share a table, the warehouse only emails. Orders reach planning smoothly, but the stock figure there is often wrong.'),
  },

  'pm.scaled.budgets.rails12': {
    shape: 'horizons',
    name: L('Investeringshorizons', 'Investment horizons'),
    // Baghai, Coley and White, The Alchemy of Growth, 1999: https://umbrex.com/resources/frameworks/strategy-frameworks/mckinsey-three-horizons-of-growth/
    source: 'https://umbrex.com/resources/frameworks/strategy-frameworks/mckinsey-three-horizons-of-growth/',
    by: L('Drie horizons van Baghai, Coley en White, 1999. Het afbouwen komt uit de les', 'Three horizons by Baghai, Coley and White, 1999. The retiring comes from the lesson'),
    alt: L('Drie heuvels na elkaar in de tijd: wat nu draait, opkomende diensten en nieuwe kansen. Een dalende streepjeslijn voor oude systemen.', 'Three hills one after another in time: what runs now, emerging services and new opportunities. A falling dashed line for old systems.'),
    draw: {
      hills: [L('wat nu draait', 'what runs now'), L('opkomende diensten', 'emerging services'), L('nieuwe kansen', 'new opportunities')],
      old: L('oude systemen afbouwen', 'retiring old systems'), now: L('nu', 'now'), time: L('later', 'later'),
    },
    parts: [
      P('Heuvel 1', 'Hill 1', 'Wat nu draait levert de meeste waarde en neemt later af.', 'What runs now brings most value and fades later.'),
      P('Heuvel 2 en 3', 'Hills 2 and 3', 'Wat groeit en wat je nog verkent. Zonder geld nu is er straks geen opvolger.', 'What is growing and what you are still exploring. Without money now there is no successor later.'),
      P('Afbouwen', 'Retiring', 'Iets uitzetten is ook werk, dus het heeft een eigen deel van het budget nodig.', 'Switching something off is work too, so it needs its own part of the budget.'),
    ],
    work: L('Een bakker verdient nu aan het brood in de winkel. De bezorgdienst groeit, een ontbijtabonnement probeert hij uit en de telefonische bestellijn gaat weg.', 'A baker earns from bread in the shop now. The delivery service is growing, he is trying a breakfast subscription, and the phone order line is going.'),
  },
};
