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
      P('IJzer', 'Iron', 'Dit is het nullastverlies in de kern. Het is dag en nacht even groot.', 'This is the no-load loss in the core. It is the same day and night.'),
      P('Koper', 'Copper', 'Dit is het belastingverlies in de wikkelingen. Drie keer zoveel stroom geeft negen keer zoveel.', 'This is the load loss in the windings. Three times the current gives nine times as much.'),
      P('Gelijk', 'Equal', 'Ze zijn gelijk bij zo’n 34%. Daar gaat het kleinste deel van de geleverde energie verloren.', 'They are equal at about 34%. There the smallest share of the delivered energy is lost.'),
      P('Getallen', 'Numbers', 'De lijnen tonen de Europese grenzen voor een transformator van 630 kVA.', 'The lines show the European limits for a transformer of 630 kVA.'),
    ],
    work: L('Een trafo draait gemiddeld op 15% van zijn vermogen. Dan weegt het ijzer het zwaarst. Vraag de leverancier dus vooral naar het nullastverlies.', 'A transformer averages 15% of its rating. Then the iron weighs most. So ask the supplier above all about the no-load loss.'),
  },

  'eng.transformers.dga.duval': {
    shape: 'duval',
    name: L('De Duvaldriehoek', 'The Duval triangle'),
    // Zone borders (triangle 1): the table in IJEE vol. 4 no. 5, http://irphouse.com/ijee/ijeev4n5_3.pdf. Maker and date:
    // IOP Conf. Ser. Mater. Sci. Eng. 1228 012027 ("developed by Michel Duval in early 1970s").
    source: 'https://iopscience.iop.org/article/10.1088/1757-899X/1228/1/012027/pdf',
    by: L('Michel Duval, begin jaren zeventig', 'Michel Duval, early 1970s'),
    alt: L('Driehoek met methaan, etheen en acetyleen in de hoeken en zeven foutzones. Een punt van een monster ligt in zone T3.', 'Triangle with methane, ethylene and acetylene at the corners and seven fault zones. A sample’s point lies in zone T3.'),
    draw: {
      point: [30, 60, 10], ch4: L('methaan', 'methane'), c2h4: L('etheen', 'ethylene'), c2h2: L('acetyleen', 'acetylene'),
      names: [
        ['PD', L('kleine vonkjes', 'tiny sparks')], ['D1', L('zwakke vlamboog', 'weak arc')], ['D2', L('zware vlamboog', 'heavy arc')], ['DT', L('warmte en boog', 'heat and arc')],
        ['T1', L('onder 300 °C', 'below 300 °C')], ['T2', L('300 tot 700 °C', '300 to 700 °C')], ['T3', L('boven 700 °C', 'above 700 °C')],
      ],
    },
    parts: [
      P('Het punt', 'The point', 'Het monster had 150, 300 en 50 ppm: 30% methaan, 60% etheen en 10% acetyleen.', 'The sample had 150, 300 and 50 ppm: 30% methane, 60% ethylene and 10% acetylene.'),
      P('T1, T2 en T3', 'T1, T2 and T3', 'Hier wordt iets te heet. Hoe hoger het cijfer, hoe heter.', 'Here something is getting too hot. The higher the number, the hotter.'),
      P('PD, D1 en D2', 'PD, D1 and D2', 'Ontladingen: kleine vonkjes, een zwakke vlamboog of een zware vlamboog.', 'Discharges: tiny sparks, a weak arc or a heavy arc.'),
      P('DT en hoeveelheid', 'DT and amount', 'DT is warmte en boog door elkaar. Over de hoeveelheid gas zegt de driehoek niets.', 'DT is heat and arc mixed. The triangle says nothing about the amount of gas.'),
    ],
    work: L('Dit monster valt in T3. Vraag nu hoeveel gas het is, of het stijgt sinds het vorige monster en wat er sindsdien gebeurd is.', 'This sample falls in T3. Now ask how much gas it is, whether it has risen since the last sample and what happened since.'),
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
      P('Hotspot', 'Hot spot', 'Het heetste punt van de wikkeling. Daar slijt het papier het snelst.', 'The hottest point of the winding. The paper wears fastest there.'),
      P('Elke 6 graden', 'Every 6 degrees', 'Zes graden warmer verdubbelt het tempo, en zes graden koeler halveert het.', 'Six degrees warmer doubles the pace, and six degrees cooler halves it.'),
      P('98 °C', '98 °C', 'Gewoon papier heeft een normaal tempo bij 98 °C. Behandeld papier pas bij 110 °C.', 'Standard paper has its normal pace at 98 °C. Treated paper only at 110 °C.'),
      P('4×', '4×', 'Een dag op 110 °C kost evenveel levensduur als vier dagen op 98 °C.', 'A day at 110 °C costs as much life as four days at 98 °C.'),
    ],
    work: L('Vraag hoeveel uren per jaar de hotspot boven 98 °C zit. Uren op 104 °C tellen dubbel, koele nachten op 86 °C maar voor een kwart.', 'Ask how many hours a year the hot spot is above 98 °C. Hours at 104 °C count double, cool nights at 86 °C only a quarter.'),
  },

  'eng.transformers.wave.waves': {
    shape: 'stackline',
    name: L('Twee golven tegelijk', 'Two waves at once'),
    own: true,
    alt: L('Vier kolommen werk per jaar, vervanging en uitbreiding op elkaar. In de middelste twee komt het samen boven wat de ploegen kunnen.', 'Four columns of work a year, replacement and build-out stacked. In the middle two together they exceed what the crews can do.'),
    draw: {
      columns: [L('nu', 'now'), L('+5 jaar', '+5 years'), L('+10 jaar', '+10 years'), L('+15 jaar', '+15 years')],
      layers: [{ name: L('vervangingsgolf', 'replacement wave'), values: [3, 6, 7, 4] }, { name: L('uitbreiding', 'build-out'), values: [3, 5, 6, 6] }],
      limit: 9, limitName: L('wat ploegen kunnen', 'what crews can do'), y: L('werk per jaar', 'work per year'),
    },
    parts: [
      P('Vervangingsgolf', 'Replacement wave', 'Wat in de jaren zestig en zeventig is gebouwd, moet in een korte periode vervangen worden.', 'What was built in the 1960s and 1970s has to be replaced within a short period.'),
      P('Uitbreiding', 'Build-out', 'Daarbovenop komen nieuwe stations en kabels voor de groeiende vraag.', 'On top of that come new stations and cables for the growing demand.'),
      P('De streep', 'The line', 'De streep is wat ploegen kunnen. Beide golven vragen dezelfde mensen en straten.', 'The line is what crews can do. Both waves need the same people and streets.'),
      P('Schets', 'Sketch', 'Het werk per jaar is geschetst, niet gemeten: nu, +5 jaar, +10 jaar en +15 jaar.', 'The work per year is sketched, not measured, for now, +5 years, +10 years and +15 years.'),
    ],
    work: L('Vraag bij een vervangingsplan in welke jaren beide samen boven de streep komen. Dat werk moet eerder, later of slimmer.', 'Ask of a replacement plan in which years the two together cross the line. That work has to happen earlier, later or smarter.'),
  },
};
