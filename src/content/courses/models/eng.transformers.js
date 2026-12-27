// Model cards of eng.transformers: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.transformers.losses.balance': {
    shape: 'losscurve',
    name: L('Verlies tegen belasting', 'Losses against load'),
    own: true,
    alt: L('Het ijzerverlies is een vlakke lijn, het koperverlies loopt steeds steiler op. Bij zo’n 34% belasting zijn ze gelijk.', 'The iron loss is a flat line, the copper loss rises ever more steeply. At about 34% load they are equal.'),
    draw: {
      iron: 540, copper: 4600, to: 60, y: L('verlies', 'loss'), x: L('belasting', 'load'),
      ironName: L('ijzer', 'iron'), copperName: L('koper', 'copper'), best: L('gelijk bij', 'equal at'),
    },
    parts: [
      P('IJzer', 'Iron', 'Dit is het nullastverlies in de kern. Het is dag en nacht even groot, ook zonder klanten.', 'This is the no-load loss in the core. It is the same day and night, even without customers.'),
      P('Koper', 'Copper', 'Dit is het belastingverlies in de wikkelingen. Drie keer zoveel stroom geeft negen keer zoveel verlies.', 'This is the load loss in the windings. Three times the current gives nine times the loss.'),
      P('Gelijk bij 34%', 'Equal at 34%', 'Hier gaat van elke geleverde kilowattuur het kleinste deel verloren. Het rendement is dus het hoogst.', 'Here the smallest share of every delivered kilowatt-hour is lost. So the efficiency is highest.'),
      P('Getallen', 'Numbers', 'De lijnen tonen de grenzen van Tier 2, de Europese eis, voor een transformator van 630 kVA.', 'The lines show the limits of Tier 2, the European rule, for a transformer of 630 kVA.'),
    ],
    work: L('Een transformator draait gemiddeld op 15% van zijn vermogen, ver links van het snijpunt. Daar weegt het ijzer het zwaarst. Vraag de leverancier dus eerst naar het nullastverlies.', 'A transformer runs at 15% of its rating on average, far to the left of the crossing. There the iron weighs most. So ask the supplier about the no-load loss first.'),
  },

  'eng.transformers.dga.duval': {
    shape: 'duval',
    name: L('De Duvaldriehoek', 'The Duval triangle'),
    // Zone borders (triangle 1): figure 1 of Duval's own article, IEEE Electrical Insulation Magazine 18 (3), 2002,
    // https://pages.mtu.edu/%7Ebamork/EE5223/01014963.pdf, and the same corners in the table of IJEE vol. 4 no. 5,
    // http://irphouse.com/ijee/ijeev4n5_3.pdf.
    // No normal zone: https://www.reinhausen.com/the-duval-triangle-explained-in-3-minutes. Maker and date: source.
    source: 'https://iopscience.iop.org/article/10.1088/1757-899X/1228/1/012027/pdf',
    by: L('Michel Duval, begin jaren zeventig', 'Michel Duval, early 1970s'),
    alt: L('Driehoek met methaan, etheen en acetyleen in de hoeken en zeven foutzones. Een punt van een monster ligt in zone D2.', 'Triangle with methane, ethylene and acetylene at the corners and seven fault zones. A sample’s point lies in zone D2.'),
    draw: {
      point: [20, 30, 50], ch4: L('methaan', 'methane'), c2h4: L('etheen', 'ethylene'), c2h2: L('acetyleen', 'acetylene'),
      names: [
        ['PD', L('kleine vonkjes', 'tiny sparks')], ['D1', L('zwakke vlamboog', 'weak arc')], ['D2', L('zware vlamboog', 'heavy arc')], ['DT', L('warmte en boog', 'heat and arc')],
        ['T1', L('onder 300 °C', 'below 300 °C')], ['T2', L('300 tot 700 °C', '300 to 700 °C')], ['T3', L('boven 700 °C', 'above 700 °C')],
      ],
    },
    parts: [
      P('Het punt', 'The point', '20% methaan, 30% etheen, 50% acetyleen. Hoe dichter bij een hoek, hoe meer van dat gas.', '20% methane, 30% ethylene, 50% acetylene. The closer to a corner, the more of that gas.'),
      P('T1, T2 en T3', 'T1, T2 and T3', 'Hier wordt iets te heet. Hoe hoger het cijfer, hoe heter.', 'Here something is getting too hot. The higher the number, the hotter.'),
      P('PD, D1 en D2', 'PD, D1 and D2', 'Hier slaat stroom over: kleine vonkjes, een zwakke vlamboog of een zware vlamboog.', 'Here current jumps across: tiny sparks, a weak arc or a heavy arc.'),
      P('DT', 'DT', 'Dit is warmte en boog door elkaar.', 'This is heat and arc mixed.'),
      P('Altijd een zone', 'Always a zone', 'Elk punt valt in een foutzone, ook zonder fout. Kijk dus eerst of er veel gas is.', 'Each point falls in a fault zone, even without a fault. First check whether gas levels are high.'),
    ],
    work: L('Een lab meet 40, 60 en 100 ppm van deze drie gassen: samen 200, dus 20, 30 en 50%. Het punt valt in D2. Vraag de assetengineer hoe snel het gas stijgt.', 'A lab measures 40, 60 and 100 ppm of these three gases: 200 together, so 20, 30 and 50%. The point falls in D2. Ask the asset engineer how fast the gas is rising.'),
  },

  'eng.transformers.ageing.paper': {
    shape: 'ageing',
    name: L('Warmte en het papier', 'Heat and the paper'),
    // The formula V = 2^((hot spot - 98) / 6), the 98 and 110 °C references and table 2: IS 2026-7, the adoption of IEC 60076-7:2005.
    source: 'https://law.resource.org/pub/in/bis/S05/is.2026.7.2009.pdf',
    by: L('De vuistregel uit IEC 60076-7', 'The rule of thumb from IEC 60076-7'),
    alt: L('Zes staven van 86 tot 116 graden. Elke 6 graden warmer is de staaf twee keer zo hoog; bij 98 graden is het tempo 1.', 'Six bars from 86 to 116 degrees. Every 6 degrees warmer the bar is twice as high; at 98 degrees the pace is 1.'),
    draw: {
      temps: [86, 92, 98, 104, 110, 116], y: L('tempo', 'ageing rate'), x: L('hotspot', 'hot spot'),
      ref: L('normaal tempo bij 98 °C', 'normal pace at 98 °C'),
    },
    parts: [
      P('Hotspot', 'Hot spot', 'Dit is het heetste punt van de wikkeling. Daar slijt het papier het snelst.', 'This is the hottest point of the winding. The paper wears fastest there.'),
      P('Elke 6 graden', 'Every 6 degrees', 'Wordt gewoon papier zes graden warmer, dan slijt het dubbel zo snel. Zes graden koeler halveert dat.', 'If standard paper gets six degrees warmer, it wears twice as fast. Six degrees cooler halves that.'),
      P('98 °C', '98 °C', 'Gewoon papier heeft een normaal tempo bij 98 °C. Hittebestendiger papier heeft dat bij 110 °C.', 'Standard paper has its normal pace at 98 °C. Paper that stands heat better, at 110 °C.'),
      P('4×', '4×', 'Een dag op 110 °C kost gewoon papier evenveel levensduur als vier dagen op 98 °C.', 'A day at 110 °C costs standard paper as much life as four days at 98 °C.'),
    ],
    work: L('Vraag hoeveel uren per jaar de hotspot boven 98 °C zit. Uren op 104 °C tellen dubbel, koele nachten op 86 °C maar voor een kwart.', 'Ask how many hours a year the hot spot is above 98 °C. Hours at 104 °C count double, cool nights at 86 °C only a quarter.'),
  },

  'eng.transformers.wave.waves': {
    shape: 'stackline',
    name: L('Twee golven tegelijk', 'Two waves at once'),
    own: true,
    alt: L('Vier kolommen werk per jaar, vervanging en uitbreiding op elkaar. In de middelste twee komt het samen boven wat de ploegen kunnen.', 'Four columns of work a year, replacement and build-out stacked. In the middle two together they exceed what the crews can do.'),
    draw: {
      columns: ['2027', '2032', '2037', '2042'],
      layers: [{ name: L('vervangingsgolf', 'replacement wave'), values: [3, 6, 7, 3] }, { name: L('uitbreiding', 'build-out'), values: [3, 5, 6, 5] }],
      limit: 9, limitName: L('wat ploegen kunnen', 'what crews can do'), y: L('werk per jaar', 'work per year'),
    },
    parts: [
      P('Vervangingsgolf', 'Replacement wave', 'Veel stations en kabels zijn in de jaren zestig en zeventig gebouwd. Die zijn in dezelfde jaren versleten.', 'Many stations and cables were built in the 1960s and 1970s. They wear out in the same years.'),
      P('Uitbreiding', 'Build-out', 'Daarbovenop komen nieuwe stations en kabels, omdat de vraag naar stroom groeit.', 'On top of that come new stations and cables, because demand for power is growing.'),
      P('De streep', 'The line', 'Dit is wat ploegen kunnen. Beide golven vragen om dezelfde mensen en dezelfde straten.', 'This is what crews can do. Both waves need the same people and the same streets.'),
      P('Hoogte', 'Height', 'Het werk per jaar is bedacht om het idee te tonen. Vraag een planner naar de echte aantallen.', 'The work per year is made up to show the idea. Ask a planner for the real numbers.'),
    ],
    work: L('Je krijgt een vervangingsplan te zien. Vraag in welke jaren vervanging en uitbreiding samen boven de streep komen, en welk werk dan naar voren of naar achteren kan.', 'You are shown a replacement plan. Ask in which years replacement and build-out together cross the line, and which work can then move forward or back.'),
  },
};
