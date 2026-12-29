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
      P('IJzer', 'Iron', 'Dit is het nullastverlies in de kern, dag en nacht even groot.', 'This is the no-load loss in the core, the same day and night.'),
      P('Koper', 'Copper', 'Dit is het belastingverlies in de wikkelingen. Drie keer zoveel stroom geeft negen keer zoveel verlies.', 'This is the load loss in the windings. Three times the current gives nine times the loss.'),
      P('Gelijk bij 34%', 'Equal at 34%', 'Hier gaat van elke geleverde kilowattuur het kleinste deel verloren. Het rendement is dus het hoogst.', 'Here the smallest share of every delivered kilowatt-hour is lost. So the efficiency is highest.'),
      P('Getallen', 'Numbers', 'Dit zijn de Europese grenzen (Tier 2) voor een transformator van 630 kVA.', 'These are the European limits (Tier 2) for a transformer of 630 kVA.'),
    ],
    work: L('Een transformator draait gemiddeld op 15% van zijn vermogen, links van het snijpunt. Daar weegt het ijzer het zwaarst. Vraag dus eerst naar het nullastverlies.', 'A transformer runs at 15% of its rating on average, left of the crossing. There the iron weighs most. So ask about the no-load loss first.'),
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
    work: L('Een lab meet 40, 60 en 100 ppm: samen 200, dus 20, 30 en 50%. Het punt valt in D2. Vraag de assetengineer hoe snel het gas stijgt.', 'A lab measures 40, 60 and 100 ppm: 200 together, so 20, 30 and 50%. The point falls in D2. Ask the asset engineer how fast the gas is rising.'),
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
      P('4×', '4×', 'Op 110 °C slijt gewoon papier in één dag evenveel als in vier dagen op 98 °C.', 'At 110 °C one day costs standard paper as much life as four days at 98 °C.'),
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
      P('Uitbreiding', 'Build-out', 'Daarbovenop komen nieuwe stations en kabels voor de groeiende vraag.', 'On top of that come new stations and cables for the growing demand.'),
      P('De streep', 'The line', 'Dit is wat ploegen kunnen. Beide golven vragen om dezelfde mensen en dezelfde straten.', 'This is what crews can do. Both waves need the same people and the same streets.'),
      P('Hoogte', 'Height', 'Het werk per jaar is hier bedacht. Vraag een planner naar de echte aantallen.', 'The work per year is made up here. Ask a planner for the real numbers.'),
    ],
    work: L('Vraag bij een vervangingsplan in welke jaren vervanging en uitbreiding samen boven de streep komen, en welk werk dan eerder of later kan.', 'Ask of a replacement plan in which years replacement and build-out together cross the line, and which work can then be done earlier or later.'),
  },

  // Vector group clock notation: capital for the high-voltage winding, n for a brought-out neutral, the digit times 30
  // degrees. https://en.wikipedia.org/wiki/Vector_group opened 2026-12-29.
  'eng.transformers.station.vector': {
    shape: 'clockface',
    name: L('De kloknotatie van Dyn5', 'The clock notation of Dyn5'),
    by: L('IEC-kloknotatie', 'IEC clock notation'),
    source: 'https://en.wikipedia.org/wiki/Vector_group',
    alt: L('Een wijzerplaat met een wijzer op twaalf voor de hoogspanningskant en een wijzer op vijf voor de laagspanningskant.', 'A clock face with one hand at twelve for the high-voltage side and one at five for the low-voltage side.'),
    draw: { digit: 5, high: L('MS-kant op 12', 'MV side at 12'), low: L('LS-kant op 5', 'LV side at 5'), turn: L('5 × 30° = 150° achter', '5 × 30° = 150° behind') },
    parts: [
      P('D', 'D', 'De MS-kant is in driehoek geschakeld. Op de klok staat de MS-kant op 12.', 'The MV side is connected in delta. The clock always has the MV side at 12.'),
      P('y en n', 'y and n', 'De LS-kant is in ster geschakeld, en de nul is naar buiten gebracht.', 'The LV side is connected in star, and the neutral is brought out.'),
      P('5', '5', 'Hier staat de LS-kant op 5. Een uur is 30°, dus 5 × 30° = 150° achter.', 'That puts the LV side at 5. An hour is 30°, so 5 × 30° = 150° behind.'),
    ],
    work: L('Twee transformatoren moeten samen gaan draaien. Leg eerst hun twee codes en verhoudingen naast elkaar voordat je verder praat.', 'Two transformers are to run together. Put their two codes and ratios side by side before talking further.'),
  },

  // Oil time constant 180 minutes for a distribution transformer, winding 4 to 10 minutes: IS 2026-7 (IEC 60076-7),
  // https://law.resource.org/pub/in/bis/S05/is.2026.7.2009.pdf opened 2026-12-29. The peak lasts about an hour and a half; the dashed line is that exponential.
  'eng.transformers.ageing.inertia': {
    shape: 'duo',
    name: L('Warmte loopt achter', 'Heat lags behind'),
    own: true,
    alt: L('Een scherpe piek in de belasting en daaronder een gestippelde lijn van de olie, die traag stijgt en veel lager blijft.', 'A sharp load peak with a dashed oil line below it that rises slowly and stays much lower.'),
    draw: {
      x: L('uren', 'hours'), y: L('belasting en warmte', 'load and heat'),
      lines: [
        { name: L('belasting', 'load'), pts: [[0, 32], [30, 32], [30, 88], [46, 88], [46, 32], [100, 32]] },
        { name: L('warmte van de olie', 'heat of the oil'), pts: [[0, 32], [30, 32], [34, 39], [38, 45.1], [42, 50.5], [46, 55.1], [50, 52.3], [56, 48.6], [62, 45.6], [70, 42.4], [80, 39.5], [90, 37.3], [100, 35.8]] },
      ],
    },
    parts: [
      P('Belasting', 'Load', 'Kan in minuten omhoog en omlaag. Belasting en warmte zijn hier een schets.', 'Goes up and down within minutes. Load and heat are a sketch here.'),
      P('Warmte van de olie', 'Heat of the oil', 'Volgt traag. Olie en staal zijn zwaar en slaan warmte op, over uren.', 'Follows slowly. Oil and steel are heavy and store heat, over hours.'),
      P('Korte piek', 'Short peak', 'Is voorbij voordat de olie warm is. De wikkeling warmt wel binnen minuten op: de hoogte telt ook.', 'Is over before the oil is really warm. The winding does warm within minutes: height matters too.'),
    ],
    work: L('Een klant vraagt of een uur extra kan. Vraag hoe vaak dat uur per week terugkomt en hoe warm de dagen dan zijn.', 'A customer asks whether one hour of extra load is fine. Ask how often that hour returns each week and how warm those days are.'),
  },

  // GPLK and XLPE cable layers. https://en.wikipedia.org/wiki/High-voltage_cable (paper, lead sheath, screen, jacket)
  // opened 2026-12-29; armour as in the lesson text.
  'eng.transformers.cables.families': {
    shape: 'cablecut',
    name: L('Twee kabelfamilies', 'Two cable families'),
    own: true,
    alt: L('Twee doorgesneden kabels. GPLK heeft pantser, lood, papier met olie en de geleider. XLPE heeft mantel, scherm, kunststof en de geleider.', 'Two cables cut through. GPLK has armour, lead, oiled paper and the conductor. XLPE has jacket, screen, plastic and conductor.'),
    draw: { cables: [
      { name: L('GPLK', 'GPLK'), layers: [{ kind: 'armour', name: L('stalen pantser', 'steel armour') }, { kind: 'lead', name: L('loodmantel', 'lead sheath') }, { kind: 'paper', name: L('papier met olie', 'oiled paper') }, { kind: 'core', name: L('geleider', 'conductor') }] },
      { name: L('XLPE', 'XLPE'), layers: [{ kind: 'jacket', name: L('buitenmantel', 'outer jacket') }, { kind: 'screen', name: L('aardscherm', 'earth screen') }, { kind: 'plastic', name: L('kunststof isolatie', 'plastic insulation') }, { kind: 'core', name: L('geleider', 'conductor') }] },
    ] },
    parts: [
      P('GPLK', 'GPLK', 'De oude familie: in een stalen pantser en loodmantel, met om elke geleider papier met olie.', 'The old family: inside steel armour and a lead sheath, with oiled paper around each conductor.'),
      P('XLPE', 'XLPE', 'De nieuwe familie: kunststof isolatie, een aardscherm en een buitenmantel. Droog en lichter.', 'The new family: plastic insulation, an earth screen and an outer jacket. Dry and lighter.'),
      P('Schematisch', 'Schematic', 'Getekend met één geleider. Echte kabels hebben er vaak drie, en nog dunne tussenlagen.', 'Drawn with one conductor. Real cables often have three, and thin extra layers.'),
    ],
    work: L('Op een tekening staat een kabel van vijftig jaar oud met een loden mantel. Vraag of de moffen op dat tracé bekend zijn.', 'A drawing shows a fifty-year-old cable with a lead sheath. Ask whether the joints on that route are known.'),
  },

  // Pulse echo location: the echo time covers the distance twice (lesson text).
  // https://en.wikipedia.org/wiki/Time-domain_reflectometer opened 2026-12-29.
  'eng.transformers.faults.locate': {
    shape: 'echo',
    name: L('De echo in de kabel', 'The echo in the cable'),
    own: true,
    alt: L('Een meter stuurt een puls de kabel in. Bij de fout kaatst die terug. Eronder de afstand van de meter tot de fout.', 'A meter sends a pulse into the cable. At the fault it bounces back. Below, the distance from meter to fault.'),
    draw: { tool: L('reflectiemeter', 'reflectometer'), fault: L('fout', 'fault'), out: L('puls heen', 'pulse out'), back: L('echo terug', 'echo back'), distance: L('afstand tot de fout', 'distance to the fault'), rule: L('de klok loopt tot de echo weer binnen is', 'the clock runs until the echo is back') },
    parts: [
      P('Puls heen', 'Pulse out', 'De reflectiemeter stuurt een korte puls de kabel in.', 'The reflectometer sends a short pulse into the cable.'),
      P('Echo terug', 'Echo back', 'Bij de fout verandert de kabel, en daar kaatst een deel terug.', 'At the fault the cable changes, and part of the pulse bounces back.'),
      P('Afstand tot de fout', 'Distance to the fault', 'Volgt uit echotijd en snelheid. De klok loopt tot de echo weer binnen is.', 'Follows from echo time and speed. The clock runs until the echo is back.'),
      P('Daarna', 'Then', 'De meter geeft een schatting langs de kabel. Op straat zoek je de plek nog op.', 'The meter gives an estimate along the cable. In the street you still have to find the spot.'),
    ],
    work: L('De meter geeft 600 meter. Vraag hoe de kabel echt loopt: bochten en lussen maken de afstand over straat korter.', 'The meter says 600 metres. Ask how the cable really runs: bends and loops make the distance along the street shorter.'),
  },

  // Two sensors, one at each end, locate a discharge from the difference in arrival time (lesson text; the two-ended
  // method, Smart Cable Guard as the lesson describes it). Our own picture.
  'eng.transformers.diagnostics.online': {
    shape: 'twoends',
    name: L('Twee oren aan één kabel', 'Two ears on one cable'),
    own: true,
    alt: L('Een kabel met een sensor aan elk eind. Een vonkje dichter bij het rechtereind stuurt pulsen naar beide kanten.', 'A cable with a sensor at each end. A spark nearer the right end sends pulses both ways.'),
    draw: { at: 72, spark: L('vonkje in de isolatie', 'spark in the insulation'), first: L('hoort het eerst', 'hears it first'), later: L('hoort het later', 'hears it later'), rule: L('het tijdsverschil verraadt de plek', 'the time difference gives away the spot') },
    parts: [
      P('Twee sensoren', 'Two sensors', 'Aan elk eind van de kabelverbinding één, terwijl de kabel gewoon in bedrijf is.', 'One at each end of the cable link, while the cable simply stays in service.'),
      P('Vonkje', 'Spark', 'Een vonkje in de isolatie stuurt een puls beide kanten op.', 'A spark in the insulation sends a pulse both ways.'),
      P('Tijdsverschil', 'Time difference', 'De ene kant hoort het eerst, de andere hoort het later. Het tijdsverschil verraadt de plek.', 'One end hears it first, the other hears it later. The time difference gives away the spot.'),
    ],
    work: L('Het systeem meldt week na week vonkjes op dezelfde plek. Vraag of daar volgens de tekening een mof ligt.', 'Week after week the system reports sparks in the same spot. Ask whether the drawing shows a joint there.'),
  },

  // Drying out of the soil around a loaded cable and derating at crossings: lesson text. Our own picture.
  'eng.transformers.rating.drying': {
    shape: 'trench',
    name: L('Warmte moet door de grond', 'Heat has to pass the soil'),
    own: true,
    alt: L('Een kabel in de grond die warmte afgeeft, met een uitgedroogde rand eromheen en een tweede kabel ernaast.', 'A cable in the ground giving off heat, with a dried-out ring around it and a second cable nearby.'),
    draw: { ground: L('grond', 'soil'), dry: L('droge rand', 'dry ring'), heat: L('warmte', 'heat'), neighbour: L('andere kabel', 'other cable'), cable: L('kabel', 'cable') },
    parts: [
      P('Warmte', 'Heat', 'De stroom maakt de kabel warm, en die warmte moet door de grond weg.', 'The current warms the cable, and that heat has to leave through the soil.'),
      P('Droge rand', 'Dry ring', 'Droogt de grond vlak om de kabel uit, dan komt de warmte nog slechter weg. Dat versterkt zichzelf.', 'If the soil right around the cable dries, heat gets out even worse. It feeds itself.'),
      P('Andere kabel', 'Other cable', 'Een buur die ook warm is, neemt ruimte voor warmte in. Dan krijg je een reductiefactor.', 'A warm neighbour takes up room for heat. Then you get a derating factor.'),
    ],
    work: L('Een gemeente wil een warmteleiding dwars over jouw kabel leggen. Vraag om de kruising opnieuw te laten doorrekenen.', 'A council wants to lay a heat pipe across your cable. Ask to have the crossing calculated again.'),
  },

  'eng.transformers.health.index': {
    shape: 'quad',
    name: L('Conditie en gevolg samen', 'Condition and consequence together'),
    own: true,
    alt: L('Vier vakken: kans op falen omhoog, gevolg naar rechts. Rechtsboven is eerst aan de beurt.', 'Four boxes: chance of failure upwards, consequence to the right. Top right comes first.'),
    draw: {
      y: L('kans op falen', 'chance of failure'), x: L('gevolg', 'consequence'), on: 1,
      cells: [L('vaker kijken', 'look more often'), L('eerst aanpakken', 'deal with first'), L('laten draaien', 'leave running'), L('reserve regelen', 'arrange a spare')],
    },
    parts: [
      P('Kans op falen', 'Chance of failure', 'Dit is waar de health index over gaat.', 'This is what the health index is about.'),
      P('Gevolg', 'Consequence', 'Een apart gegeven: hoeveel klanten er zonder stroom zitten en wie dat zijn.', 'A separate input: how many customers lose power and who they are.'),
      P('Rechtsboven', 'Top right', 'Eerst aanpakken: grote kans en groot gevolg samen.', 'Deal with first: high chance and high consequence together.'),
      P('De andere vakken', 'The other boxes', 'Vaker kijken, reserve regelen of laten draaien. Het zijn voorbeelden, geen vaste regel.', 'Look more often, arrange a spare or leave running. These are examples, not a fixed rule.'),
    ],
    work: L('Een lijst zet de oudste transformator bovenaan. Vraag wat erop aangesloten is: een iets jongere bij een zorgcentrum kan vóórgaan.', 'A list puts the oldest transformer on top. Ask what is connected to it: a younger one at a care home may come first.'),
  },

  // Systeemcode elektriciteit 2026, article 8.3 (up to 1 kV): 95 percent of the ten-minute means of a week within 10 percent,
  // all of them between +10 and -15 percent. https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0052336/
  // opened 2026-12-29. Rise and fall along an LV cable: lesson text. Our own picture.
  'eng.transformers.voltage.band': {
    shape: 'duo',
    name: L('De spanningsband langs de straat', 'The voltage band along the street'),
    own: true,
    alt: L('Een band van 207 tot 253 volt. Langs de straat daalt de lijn van de winteravond en stijgt die van de zonnige middag.', 'A band from 207 to 253 volts. Along the street the winter evening line falls and the sunny afternoon line rises.'),
    draw: {
      x: L('straat', 'street'), y: L('spanning', 'voltage'),
      lines: [
        { name: L('winteravond', 'winter evening'), pts: [[0, 62], [25, 50], [50, 40], [75, 33], [100, 29]] },
        { name: L('zonnige middag', 'sunny afternoon'), pts: [[0, 62], [25, 70], [50, 76], [75, 80], [100, 82]] },
      ],
      level: { y: 90, label: L('253 V', '253 V'), right: true },
      floor: { y: 14, label: L('207 V', '207 V'), right: true, below: true },
    },
    parts: [
      P('Spanningsband', 'Voltage band', 'Van 207 V tot 253 V, voor gemiddelden van tien minuten. Hoogstens 5% van de week mag eronder.', 'From 207 V to 253 V, for ten-minute averages. At most 5% of the week may be below.'),
      P('Winteravond', 'Winter evening', 'Huizen nemen veel af, en onderweg gaat er spanning verloren.', 'Homes take a lot, and voltage is lost on the way.'),
      P('Zonnige middag', 'Sunny afternoon', 'Panelen leveren terug, en de lijn loopt de andere kant op.', 'Panels feed back, and the line runs the other way.'),
      P('Bij de transformator', 'At the transformer', 'Beide lijnen beginnen iets boven de 230 V. Die startwaarde kiest de netbeheerder. De lijnen zijn een schets.', 'Both lines start a little above 230 V. The operator chooses that value. The lines are a sketch.'),
    ],
    work: L('Een omvormer in de straat valt ’s middags uit. Vraag hoe hoog de spanning daar dan is, en waar het huis in de straat ligt.', 'An inverter in the street trips in the afternoon. Ask how high the voltage is there then, and where along the street the house is.'),
  },

  // The four reaches are the example of this lesson: 240 V at the station, 20 V fall (later 30 V), 14 V rise, a step of 6 V.
  'eng.transformers.voltage.tapfit': {
    shape: 'tapfit',
    name: L('Past de straat nog in de band?', 'Does the street still fit the band?'),
    own: true,
    alt: L('Vier balken van de laagste tot de hoogste spanning aan het eind van een straat. Alleen de tweede past helemaal tussen 207 en 253 volt.', 'Four bars from the lowest to the highest voltage at the end of a street. Only the second fits between 207 and 253 volts.'),
    draw: {
      lo: 207, hi: 253, top: L('zonnige middag', 'sunny afternoon'), bottom: L('winteravond', 'winter evening'),
      bars: [
        { lo: 220, hi: 254, name: L('nu', 'now') },
        { lo: 214, hi: 248, name: L('stap lager', 'step lower') },
        { lo: 204, hi: 248, name: L('later, stap lager', 'later, step lower') },
        { lo: 210, hi: 254, name: L('later, stap terug', 'later, step up') },
      ],
    },
    parts: [
      P('Elke balk', 'Each bar', 'Loopt van de laagste tot de hoogste spanning aan het eind: van een winteravond tot een zonnige middag.', 'Runs from the lowest to the highest voltage at the end: a winter evening to a sunny afternoon.'),
      P('Nu, en een stap lager', 'Now, and a step lower', 'Een stap lager schuift de hele balk omlaag. Vandaag past hij dan.', 'A step lower slides the whole bar down. Today it then fits.'),
      P('Later, stap lager', 'Later, step lower', 'Met warmtepompen is de balk langer, en steekt hij er aan de onderkant uit.', 'With heat pumps the bar is longer, and it sticks out at the bottom.'),
      P('Later, stap terug', 'Later, step up', 'Dan steekt hij er boven weer uit. Een vaste stand maakt de balk niet korter.', 'Then it sticks out at the top again. A fixed setting does not make the bar shorter.'),
    ],
    work: L('Iemand wil een klacht oplossen met de aftakschakelaar. Vraag hoe lang de balk in deze straat over vijf jaar is, en wat hem korter maakt.', 'Someone wants to solve a complaint with the tap changer. Ask how long the bar in this street will be in five years, and what makes it shorter.'),
  },
};
