// Model cards of pm.scaled (scaling): the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'pm.scaled.wsjf.scale': {
    shape: 'ratio',
    name: L('WSJF: wat gaat eerst?', 'WSJF: what goes first?'),
    // Cost of delay divided by job duration, after Reinertsen: https://framework.scaledagile.com/wsjf ; his book The Principles of
    // Product Development Flow, 2009: https://en.wikipedia.org/wiki/Cost_of_delay . No SAFe version is named: the page names none.
    source: 'https://framework.scaledagile.com/wsjf',
    by: L('Don Reinertsen, 2009, rekende met geld en tijd. SAFe schat met scores', 'Don Reinertsen, 2009, worked with money and time. SAFe estimates with scores'),
    alt: L('Twee features met een balk van drie scores en een balk voor de grootte. A scoort 4, B scoort 5 en gaat eerst.', 'Two features with a bar of three scores and a bar for size. A scores 4, B scores 5 and goes first.'),
    draw: {
      jobs: [{ name: L('Feature A', 'Feature A'), value: 8, time: 3, risk: 1, size: 3 }, { name: L('Feature B', 'Feature B'), value: 1, time: 1, risk: 3, size: 1 }],
      value: L('waarde', 'value'), time: L('tijdkritiek', 'time criticality'), risk: L('risico of kans', 'risk or opportunity'),
      cod: L('kosten van uitstel', 'cost of delay'), size: L('grootte', 'size'), first: L('eerst', 'first'),
    },
    parts: [
      P('Kosten van uitstel', 'Cost of delay', 'In elk vak telt de gekleurde balk drie scores op. Hoe langer de balk, hoe meer wachten kost.', 'In each box the coloured bar adds up three scores. The longer the bar, the more waiting costs.'),
      P('Grootte', 'Size', 'De balk daaronder zegt hoeveel werk het is, ook als score.', 'The bar below it says how much work it is, also as a score.'),
      P('Weighted shortest job first', 'Weighted shortest job first', 'Je deelt de kosten van uitstel door de grootte. De hoogste uitkomst doe je eerst.', 'You divide the cost of delay by the size. The highest result is done first.'),
    ],
    work: L('Wachten kost bij Feature A meer dan bij Feature B, maar A is drie keer zo groot. Daarom doe je B eerst.', 'Waiting costs more for Feature A than for Feature B, but A is three times as big. So you do B first.'),
  },

  'pm.scaled.stagegate.cost': {
    shape: 'curve',
    name: L('De kosten van verandering', 'The cost of change'),
    // Stecklein and others, Error Cost Escalation Through the Project Life Cycle, NASA, 2004: a hardware/software system like a large
    // spacecraft or military aircraft. Boehm, Software Engineering Economics, 1981, as reported in
    // https://ar5iv.arxiv.org/html/1609.04886 (Menzies and others), which found no such effect in 171 later software projects.
    source: 'https://ntrs.nasa.gov/citations/20100036670',
    by: L('NASA, 2004, voor ruimtevaart. Voor software (Barry Boehm, 1981) is de stijging omstreden', 'NASA, 2004, for space systems. For software (Barry Boehm, 1981) the rise is disputed'),
    alt: L('Een lijn die van ontwerp via typetest naar uitrol steeds steiler omhoog gaat.', 'A line that rises ever more steeply from design through type test to roll-out.'),
    draw: {
      x: L('hoe ver het werk is', 'how far the work is'), y: L('kosten van een wijziging', 'cost of a change'),
      zones: [{ to: 34, label: L('ontwerp', 'design') }, { to: 66, label: L('typetest', 'type test') }, { to: 100, label: L('uitrol', 'roll-out') }],
      line: [[2, 4], [34, 9], [66, 30], [96, 92]],
    },
    parts: [
      P('Ontwerp', 'Design', 'Hoe ver het werk is, bepaalt wat een wijziging kost. Nu is er alleen een tekening.', 'How far the work is sets what a change costs. Now there is only a drawing.'),
      P('Typetest', 'Type test', 'Er is één exemplaar gebouwd en beproefd. Na een wijziging moet een deel daarvan opnieuw.', 'One piece has been built and tested. After a change, part of that has to be done again.'),
      P('Uitrol', 'Roll-out', 'Het product staat op veel plekken. De kosten van een wijziging zijn hoog: je moet overal langs.', 'The product stands in many places. The cost of a change is high: you must visit them all.'),
    ],
    work: L('Een stopcontact verplaatsen op de tekening van een keuken is zo gedaan. In de proefkeuken moet de wand open. Staan er tien keukens, dan moet dat tien keer.', 'Moving a socket on the drawing of a kitchen is done in a moment. In the trial kitchen the wall has to be opened. Once there are ten kitchens, that happens ten times.'),
  },

  'pm.scaled.longlead.purchasing': {
    shape: 'setbased',
    name: L('Set-based design', 'Set-based design'),
    // Ward, Liker, Cristiano and Sobek, The Second Toyota Paradox, 1995, named in Sobek, Ward and Liker, 1999: https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering
    source: 'https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering',
    by: L('Allen Ward, Jeffrey Liker en anderen over Toyota, 1995', 'Allen Ward, Jeffrey Liker and others on Toyota, 1995'),
    alt: L('Drie opties lopen naast elkaar. Bij proef 1 valt optie A af, bij proef 2 optie C. Optie B gaat door.', 'Three options run side by side. At test 1 option A drops out, at test 2 option C. Option B goes on.'),
    draw: { option: L('optie', 'option'), out: [0, 2], test: L('proef', 'test'), drop: L('valt af', 'drops out'), pick: L('gekozen op bewijs', 'chosen on evidence') },
    parts: [
      P('Opties', 'Options', 'Je werkt een paar oplossingen naast elkaar uit in plaats van er meteen één te kiezen.', 'You work out a few solutions side by side instead of picking one at once.'),
      P('Proef', 'Test', 'Bij elke proef meet je, en de zwakste optie valt af. De laatste is gekozen op bewijs.', 'At each test you measure and the weakest drops out. The last option is chosen on evidence.'),
      P('Prijs', 'Price', 'Meer opties openhouden kost extra werk, en het kan alleen tot je moet bestellen.', 'Keeping more options open costs extra work, and you can only do it until you have to order.'),
    ],
    work: L('Voor een kantinekeuken houd je drie ovens open. Bij proef 1 bakt oven A ongelijk. Bij proef 2 vraagt oven C te veel stroom. Je bestelt oven B.', 'For a canteen kitchen you keep three ovens open. At test 1 oven A bakes unevenly. At test 2 oven C draws too much power. You order oven B.'),
  },

  'pm.scaled.hybridgov.ownership': {
    shape: 'waterfall',
    name: L('De valkuil Water-Scrum-Fall', 'The Water-Scrum-Fall trap'),
    // Dave West of Forrester, 2011: https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm
    source: 'https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm',
    by: L('Beschreven door Dave West van Forrester, 2011', 'Described by Dave West of Forrester, 2011'),
    alt: L('Drie blokken als een trap omlaag: Water met vaste eisen, Scrum met sprints, Fall met lang testen. Een pijl terug is doorgestreept.', 'Three blocks as a stair going down: Water with fixed requirements, Scrum with sprints, Fall with long testing. An arrow back is crossed out.'),
    draw: {
      water: L('Water', 'Water'), scrum: L('Scrum', 'Scrum'), fall: L('Fall', 'Fall'),
      waterNote: L('eisen en budget vooraf vast', 'requirements and budget fixed up front'), scrumNote: L('sprints', 'sprints'), fallNote: L('lange test- en opleverfase', 'long test and hand-over'),
      lost: L('wat het team leert, gaat niet terug', 'what the team learns does not go back'),
    },
    parts: [
      P('Water', 'Water', 'De leiding en IT leggen vooraf vast wat er moet komen en wat het mag kosten.', 'Management and IT fix in advance what must be built and what it may cost.'),
      P('Scrum', 'Scrum', 'Het team werkt in korte rondes, maar binnen dat vaste plan. Wat het team leert, gaat niet terug.', 'The team works in short rounds inside that fixed plan. What the team learns does not go back.'),
      P('Fall', 'Fall', 'Daarna volgt één lange fase van testen en opleveren, net als bij een gewone waterval.', 'Then comes one long stage of testing and handing over, just as in an ordinary waterfall.'),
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
      P('De organisatie', 'The organisation', 'Afdelingen die veel praten, stemmen hun werk goed op elkaar af. Als ze weinig praten, lukt dat slecht.', 'Departments that talk a lot line up their work well. If they talk little, that goes badly.'),
      P('Het systeem', 'The system', 'Elke afdeling bouwt haar eigen deel. Het systeem krijgt zo dezelfde indeling als de organisatie.', 'Each department builds its own part. So the system gets the same layout as the organisation.'),
      P('Naad', 'Seam', 'Hier sluiten twee delen slecht op elkaar aan. Wil je die naad weg, laat de makers dan samenwerken.', 'Here two parts fit together badly. If you want that seam gone, let the makers work together.'),
    ],
    work: L('Verkoop en planning zitten aan één tafel, het magazijn mailt alleen. Orders komen vlot in de planning. De voorraadstand klopt daar vaak niet, dus daar zit de naad.', 'Sales and planning share a table, the warehouse only emails. Orders reach planning smoothly. The stock figure there is often wrong, so that is where the seam is.'),
  },

  'pm.scaled.budgets.rails12': {
    shape: 'horizons',
    name: L('Investeringshorizons', 'Investment horizons'),
    // Baghai, Coley and White, The Alchemy of Growth, first edition 1999 (the publisher's page shows the paperback of 2000).
    // The fourth, retiring, is SAFe's guardrail, as the lesson has it; SAFe's own page stops at a login.
    source: 'https://www.hachettebookgroup.com/titles/mehrdad-baghai/the-alchemy-of-growth/9780738203096',
    by: L('Drie horizons van Baghai, Coley en White, 1999. SAFe voegt het afbouwen toe', 'Three horizons by Baghai, Coley and White, 1999. SAFe adds the retiring'),
    alt: L('Drie heuvels na elkaar in de tijd: wat nu draait, opkomende diensten en nieuwe kansen. Een dalende streepjeslijn voor oude systemen.', 'Three hills one after another in time: what runs now, emerging services and new opportunities. A falling dashed line for old systems.'),
    draw: {
      hills: [L('wat nu draait', 'what runs now'), L('opkomende diensten', 'emerging services'), L('nieuwe kansen', 'new opportunities')],
      old: L('oude systemen afbouwen', 'retiring old systems'), value: L('waarde', 'value'), now: L('nu', 'now'), time: L('later', 'later'),
    },
    parts: [
      P('Horizon 1', 'Horizon 1', 'Wat nu draait, levert vandaag de meeste waarde. Later wordt dat minder.', 'What runs now brings most value today. Later that becomes less.'),
      P('Horizon 2 en 3', 'Horizons 2 and 3', 'Opkomende diensten groeien al, nieuwe kansen verken je nog. Hun waarde komt pas later.', 'Emerging services are already growing, new opportunities you are still exploring. Their value comes later.'),
      P('Afbouwen', 'Retiring', 'Oude systemen leveren steeds minder op. Ze uitzetten is ook werk.', 'Old systems bring in less and less. Switching them off is work too.'),
    ],
    work: L('Een bakker verdient nu aan het brood in de winkel. Zijn bezorgdienst groeit, en een ontbijtabonnement probeert hij uit. De telefonische bestellijn zet hij uit.', 'A baker earns from bread in the shop now. His delivery service is growing, and he is trying a breakfast subscription. He is switching off the phone order line.'),
  },
};
