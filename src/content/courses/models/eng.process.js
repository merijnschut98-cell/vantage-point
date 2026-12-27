// Model cards of eng.process (process technology): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.process.types.continuous': {
    shape: 'panpipe',
    name: L('Batch en continu', 'Batch and continuous'),
    own: true,
    alt: L('Boven een vat dat gevuld, verwarmd en geleegd wordt. Onder een doorlopende leiding die om negen en om drie uur dezelfde temperaturen meet.', 'On top a vessel that is filled, heated and emptied. Below a pipe that flows on and reads the same temperatures at nine and at three.'),
    draw: {
      pan: L('batch', 'batch'), pipe: L('continu', 'continuous'),
      fill: L('vullen', 'filling'), work: L('verwarmen', 'heating'), empty: L('legen', 'emptying'),
      lot: L('één partij, met één batchnummer', 'one lot, with one batch number'), temps: [20, 45, 72], times: ['9:00', '15:00'],
      same: L('uur na uur', 'hour after hour'),
    },
    parts: [
      P('Batch', 'Batch', 'Het vat doet alles na elkaar: vullen, verwarmen en legen. Bij vullen en legen maakt het niets.', 'The vessel does it all in turn: filling, heating, emptying. While filling and emptying it produces nothing.'),
      P('Continu', 'Continuous', 'Alle stappen gebeuren tegelijk, elk op een eigen plek in de leiding.', 'All steps happen at the same time, each at its own place in the pipe.'),
      P('Stationair', 'Steady state', 'Op elke plek blijft de temperatuur gelijk. Dat heet de stationaire toestand.', 'At every place the temperature stays the same. This is called the steady state.'),
    ],
    work: L('Een sausfabriek kookt in een vat en vult de flessen aan één stuk door. Vraag waar die twee elkaar raken en wat daar wacht.', 'A sauce plant cooks in a vessel and fills bottles without stopping. Ask where the two meet and what waits there.'),
  },

  'eng.process.diagrams.streams': {
    shape: 'zoomthree',
    name: L('Drie schema’s van grof naar fijn', 'Three diagrams from coarse to fine'),
    // https://en.wikipedia.org/wiki/Process_flow_diagram (ISO 10628); https://en.wikipedia.org/wiki/Piping_and_instrumentation_diagram (ISA S5.1)
    source: 'https://en.wikipedia.org/wiki/Piping_and_instrumentation_diagram',
    by: L('Vakgebruik uit de procestechniek; symbolen onder meer in ISO 10628', 'Common practice in process engineering; symbols in ISO 10628 among others'),
    alt: L('Drie schema’s van dezelfde pomp: een blok in de rij, de pomp tussen tank en wisselaar, en de pomp met elke klep en meter.', 'Three diagrams of one pump: a block in a row, the pump between tank and exchanger, and the pump with every valve and meter.'),
    draw: {
      names: [L('Blokschema', 'Block diagram'), L('PFD', 'PFD'), L('P&ID', 'P&ID')],
      steps: [L('ontvangst', 'reception'), L('pasteuriseren', 'pasteurising'), L('vullen', 'filling')],
      pump: 'P-101', exchanger: 'E-101', flow: '20 m³/h', temp: '72 °C', valves: ['V-101', 'V-102', 'V-103'], meter: 'FT 101',
    },
    parts: [
      P('Blokschema', 'Block diagram', 'Hier zie je alleen de stappen. De pomp zit verstopt in het blok pasteuriseren.', 'Here you see only the steps. The pump is hidden inside the pasteurising block.'),
      P('PFD', 'PFD', 'Nu zie je de grote apparaten, met de temperatuur en het debiet waarvoor ze ontworpen zijn.', 'Now you see the main equipment, with the temperature and flow it was designed for.'),
      P('P&ID', 'P&ID', 'Hier staat alles: ook elke klep, een zijleiding met klep en de debietmeter FT 101.', 'Everything is here: every valve, a side branch with a valve and the flow meter FT 101.'),
    ],
    work: L('Een operator zegt dat er bij de sauspomp een kraan lekt. Pak de P&ID, zoek de pomp op en loop de leiding samen na.', 'An operator says a tap near the sauce pump leaks. Take the P&ID, find the pump and walk the line together.'),
  },

  'eng.process.strategies.cascade': {
    shape: 'cascade',
    name: L('Cascaderegeling', 'Cascade control'),
    // https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller (cascade control)
    source: 'https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller',
    by: L('Uit de regeltechniek, geen vaste bedenker', 'From control engineering, no single author'),
    alt: L('De buitenste kring meet het niveau in een tank en geeft een setpoint aan de binnenste kring, die het debiet meet en de klep stuurt.', 'The outer loop reads the level in a tank and gives a setpoint to the inner loop, which reads the flow and moves the valve.'),
    draw: {
      loops: [
        { name: L('buitenste kring', 'outer loop'), what: L('niveau', 'level') },
        { name: L('binnenste kring', 'inner loop'), what: L('debiet', 'flow') },
      ],
      setpoint: L('setpoint', 'setpoint'), valve: L('klep', 'valve'), tank: L('tank', 'tank'),
    },
    parts: [
      P('Buitenste', 'Outer', 'Deze kring kijkt naar het niveau en zegt hoeveel er per uur in moet.', 'This loop watches the level and says how much has to flow in per hour.'),
      P('Setpoint', 'Setpoint', 'Dat is de opdracht: de waarde die de binnenste kring moet halen.', 'This is the order: the value that the inner loop has to reach.'),
      P('Binnenste', 'Inner', 'Deze kring meet het debiet en stuurt de klep. Hij reageert veel sneller.', 'This loop measures the flow and moves the valve. It reacts much faster.'),
      P('Meters', 'Meters', 'FT meet het debiet, LT meet het niveau. Elke kring krijgt zijn eigen meting terug.', 'FT measures the flow, LT the level. Each loop gets its own reading back.'),
    ],
    work: L('De druk van de aanvoerpomp zakt even. De binnenste kring opent de klep verder, zodat de tank er weinig van merkt. Vraag welke verstoring hij opvangt.', 'The pressure of the feed pump dips. The inner loop opens the valve further, so the tank hardly notices. Ask which disturbance it catches.'),
  },

  'eng.process.variability.squeeze': {
    shape: 'squeeze',
    name: L('Eerst knijpen, dan schuiven', 'Squeeze, then shift'),
    // https://www.isa.org/web/acom/article/tip-64-improve-setpoints (McMillan: reduce variability, then move the setpoint closer to the constraint)
    source: 'https://www.isa.org/web/acom/article/tip-64-improve-setpoints',
    by: L('Een bekende aanpak uit de procesregeling, geen vaste bedenker', 'A well-known approach in process control, no single author'),
    alt: L('Drie heuvels water in boter onder de grens van 16%: breed rond 14,8%, smal rond 14,8%, en smal rond 15,4%.', 'Three hills of water in butter under the limit of 16%: wide around 14.8%, narrow around 14.8%, and narrow around 15.4%.'),
    draw: {
      limit: 16, sd: 0.4, narrow: 0.2, limitName: L('grens', 'limit'), x: L('water in de boter', 'water in the butter'),
      rows: [L('nu', 'now'), L('knijpen', 'squeeze'), L('schuiven', 'shift')],
    },
    parts: [
      P('Spreiding', 'Spread', 'Het water in de boter schommelt van pak tot pak. Smallere heuvel, minder schommeling.', 'The water in the butter varies from pack to pack. A narrower hill means less variation.'),
      P('Drie stappen', 'Three steps', 'Het setpoint ligt drie standaardafwijkingen onder de grens: een maat voor de spreiding.', 'The setpoint lies three standard deviations under the limit: a measure of the spread.'),
      P('Knijpen', 'Squeeze', 'De spreiding halveert, maar het gemiddelde blijft gelijk. Er is nog niets verdiend.', 'The spread halves, but the average stays the same. Nothing has been earned yet.'),
      P('Schuiven', 'Shift', 'Nu gaat het setpoint omhoog. In elk pak zit meer water en minder duur vet.', 'Now the setpoint goes up. Each pack holds more water and less costly fat.'),
    ],
    work: L('Een botermaker heeft de spreiding al gehalveerd. Vraag wie het setpoint verschuift en wanneer, want tot dan levert het niets op.', 'A butter maker has already halved the spread. Ask who moves the setpoint and when, because until then it earns nothing.'),
  },

  'eng.process.mass.balance': {
    shape: 'massbox',
    name: L('De massabalans', 'The mass balance'),
    // https://en.wikipedia.org/wiki/Mass_balance (input = output + accumulation)
    source: 'https://en.wikipedia.org/wiki/Mass_balance',
    by: L('Het behoud van massa, geen vaste bedenker', 'Conservation of mass, no single author'),
    alt: L('Een mengtank met 900 kg water en 100 kg suiker erin en 850 kg siroop eruit. Er blijft 150 kg achter.', 'A mixing tank with 900 kg of water and 100 kg of sugar in and 850 kg of syrup out. 150 kg stays behind.'),
    draw: {
      in: [{ name: L('water', 'water'), kg: 900 }, { name: L('suiker', 'sugar'), kg: 100 }],
      out: [{ name: L('siroop', 'syrup'), kg: 850 }],
      box: L('mengtank', 'mixing tank'), stays: L('ophoping', 'accumulation'), inName: L('in', 'in'), outName: L('uit', 'out'),
    },
    parts: [
      P('Het kader', 'The box', 'Jij kiest waar het begint en eindigt, hier rond de mengtank.', 'You choose where it starts and ends, here around the mixing tank.'),
      P('Ophoping', 'Accumulation', 'Wat er niet uitkomt, zit nog in de tank. Hier stijgt het peil.', 'What does not come out is still in the tank. Here the level rises.'),
      P('Stationair', 'Steady state', 'Draait alles gelijkmatig, dan hoopt niets op en is in gelijk aan uit.', 'When everything runs evenly, nothing builds up and in equals out.'),
    ],
    work: L('Teken een kader om de mengtank en vraag welke leidingen de rand kruisen, ook spoelwater. Elke leiding hoort in de som.', 'Draw a box around the mixing tank and ask which pipes cross its edge, rinse water too. Every pipe belongs in the sum.'),
  },

  'eng.process.blending.rework': {
    shape: 'recycle',
    name: L('Terugvoer en spuistroom', 'Recycle and purge'),
    // https://en.wikipedia.org/wiki/Mass_balance (recycle; the cooling tower draws off a little to stop solids building up)
    source: 'https://en.wikipedia.org/wiki/Mass_balance',
    by: L('Uit de procestechniek, geen vaste bedenker', 'From process engineering, no single author'),
    alt: L('Verse voeding van 1.000 kg per uur gaat met 200 kg terugvoer de unit in. Eruit komt 980 kg product en 20 kg spuistroom.', 'Fresh feed of 1,000 kg an hour enters the unit with 200 kg of recycle. Out come 980 kg of product and 20 kg of purge.'),
    draw: {
      fresh: 1000, back: 200, purge: 20, unit: L('kg per uur', 'kg per hour'),
      freshName: L('vers', 'fresh'), box: L('unit', 'unit'), outName: L('product', 'product'), feed: L('voeding unit', 'unit feed'),
      backName: L('terugvoer', 'recycle'), purgeName: L('spuistroom', 'purge'),
    },
    parts: [
      P('Voeding unit', 'Unit feed', 'De unit krijgt verse voeding plus terugvoer: 1.200 kg per uur, meer dan je inkoopt.', 'The unit gets fresh feed plus recycle: 1,200 kg per hour, more than you buy.'),
      P('Terugvoer', 'Recycle', 'Dit gaat terug naar het begin, bijvoorbeeld product dat opnieuw bewerkt moet worden.', 'This goes back to the start, for example product that has to be processed again.'),
      P('Spuistroom', 'Purge', 'Een klein kraantje laat vuil weg dat de lus zelf niet kwijtraakt.', 'A small tap lets out dirt that the loop cannot get rid of itself.'),
    ],
    work: L('Een unit maakt 1.000 kg verse voeding per uur, denkt de planning. Vraag de operator hoeveel er terugkomt: de machine verwerkt er 1.200.', 'Planning thinks a unit handles 1,000 kg of fresh feed an hour. Ask the operator how much comes back: the machine handles 1,200.'),
  },

  'eng.process.pinch.sankey': {
    shape: 'sankey',
    name: L('Het Sankey-diagram', 'The Sankey diagram'),
    // https://en.wikipedia.org/wiki/Sankey_diagram (Sankey 1898, steam engine; widths in proportion; earlier flow maps by Minard)
    source: 'https://en.wikipedia.org/wiki/Sankey_diagram',
    by: L('Genoemd naar kapitein Sankey, 1898; de vorm bestond al', 'Named after Captain Sankey, 1898; the form already existed'),
    alt: L('Gas 70 en elektriciteit 30 komen samen. Eruit gaan product 45, rookgas 25, warm water 20 en andere verliezen 10.', 'Gas 70 and electricity 30 come together. Out go product 45, flue gas 25, warm water 20 and other losses 10.'),
    draw: {
      in: [{ name: L('gas', 'gas'), value: 70 }, { name: L('stroom', 'power'), value: 30 }],
      out: [{ name: L('product', 'product'), value: 45 }, { name: L('rookgas', 'flue gas'), value: 25 }, { name: L('warm water', 'warm water'), value: 20 }, { name: L('andere verliezen', 'other losses'), value: 10 }],
      unit: L('GJ per week', 'GJ per week'),
    },
    parts: [
      P('Breedte', 'Width', 'Hoe breder de pijl, hoe meer energie. Links komt evenveel binnen als rechts weggaat.', 'A wider arrow means more energy. As much comes in on the left as leaves on the right.'),
      P('Eruit', 'Out', 'Van de 100 GJ per week gaat 45 naar product. Rookgas, warm water en andere verliezen: 55.', 'Of 100 GJ per week, 45 goes into product. Flue gas, warm water and other losses take 55.'),
      P('Rookgas', 'Flue gas', 'Dat is de hete lucht uit de schoorsteen van de ketel.', 'This is the hot gas that leaves through the chimney of the boiler.'),
      P('Let op', 'Note', 'Een breed verlies is niet vanzelf te winnen. Vraag hoe warm het is en wanneer.', 'A wide loss cannot always be recovered. Ask how hot it is and when.'),
    ],
    work: L('Een wasserij wil een zuiniger ketel. Jij wijst op de 20 aan warm water en vraagt eerst waar dat heen gaat.', 'A laundry wants a more efficient boiler. You point at the 20 of warm water and first ask where it goes.'),
  },

  'eng.process.pinch.target': {
    shape: 'pinchcurves',
    name: L('De lijnen van de pinch-analyse', 'The curves of pinch analysis'),
    // https://en.wikipedia.org/wiki/Pinch_analysis (Linnhoff, late 1977; composite curves; Hohmann 1971). The streams are a well-known textbook set.
    source: 'https://en.wikipedia.org/wiki/Pinch_analysis',
    by: L('Bodo Linnhoff en collega’s, vanaf eind jaren zeventig', 'Bodo Linnhoff and colleagues, from the late 1970s'),
    alt: L('Een lijn van alle hete en een van alle koude stromen. Ze komen op 20 K na bij elkaar; links blijft koelen over, rechts verwarmen.', 'One line of all hot and one of all cold streams. They come within 20 K; cooling is left over on the left, heating on the right.'),
    draw: {
      hot: [[170, 60, 3], [150, 30, 1.5]], cold: [[20, 135, 2], [80, 140, 4]], dt: 20,
      x: L('warmte', 'heat'), y: L('temperatuur', 'temperature'), hotName: L('heet', 'hot'), coldName: L('koud', 'cold'), pinch: L('pinch', 'pinch'),
      cool: L('nog koelen', 'still to cool'), reuse: L('hergebruik', 'reuse'), heat: L('nog verwarmen', 'still to heat'),
    },
    parts: [
      P('Twee lijnen', 'Two lines', 'Alle hete stromen samen geven de hete lijn, alle koude samen de koude.', 'All hot streams together make the hot line, all cold ones the cold line.'),
      P('Overlap', 'Overlap', 'Waar de lijnen boven elkaar liggen, is hergebruik mogelijk: de hete stroom verwarmt de koude.', 'Where the lines lie above each other, reuse is possible: the hot stream warms the cold.'),
      P('Pinch', 'Pinch', 'Hier komen de lijnen het dichtst bij elkaar. ΔTmin legt vast hoe dicht.', 'Here the lines come closest. ΔTmin fixes how close that is.'),
      P('Uiteinden', 'Ends', 'Links is nog koelen, met koelwater. Rechts is nog verwarmen, met stoom.', 'On the left is still to cool, with water. On the right, still to heat, with steam.'),
    ],
    work: L('Vraag de energiecoördinator om dit plaatje. Een grote overlap betekent veel te winnen, maar of het loont hangt ook van de wisselaars af.', 'Ask the energy manager for this picture. A large overlap means much to gain, but whether it pays also depends on the exchangers.'),
  },

  'eng.process.scaleup.cube': {
    shape: 'cubes',
    name: L('De kwadraat-derdemachtswet', 'The square-cube law'),
    // https://en.wikipedia.org/wiki/Square%E2%80%93cube_law (Galileo, Two New Sciences, 1638)
    source: 'https://en.wikipedia.org/wiki/Square%E2%80%93cube_law',
    by: L('Galileo Galilei beschreef dit in 1638', 'Galileo Galilei described this in 1638'),
    alt: L('Een kleine kubus van 1 m en een grote van 4 m. Het oppervlak wordt 16 keer groter, de inhoud 64 keer.', 'A small cube of 1 m and a large one of 4 m. The surface becomes 16 times larger, the content 64 times.'),
    draw: {
      edge: 1, factor: 4, area: L('oppervlak', 'surface'), content: L('inhoud', 'content'), per: L('oppervlak per m³', 'surface per m³'),
    },
    parts: [
      P('Oppervlak', 'Surface', 'Alle zes de vlakken samen. Langs dat oppervlak kun je warmte afvoeren.', 'All six faces together. Heat can leave through that surface.'),
      P('Inhoud', 'Content', 'Dit is het product. In een reactor maakt het product zelf soms warmte.', 'This is the product. In a reactor the product itself can give off heat.'),
      P('Per m³', 'Per m³', 'In de grote kubus is het oppervlak per m³ vier keer kleiner: minder wand per product.', 'In the large cube the surface per m³ is four times smaller: less wall per product.'),
    ],
    work: L('Een proefvat gaat naar een vat dat in elke richting vier keer zo groot is. Vraag de procesengineer of de koeling dan nog genoeg is.', 'A test vessel becomes a vessel four times as large in every direction. Ask the process engineer whether the cooling is still enough.'),
  },

  'eng.process.debottleneck.profile': {
    shape: 'capprofile',
    name: L('Het capaciteitsprofiel', 'The capacity profile'),
    own: true,
    alt: L('Vijf balken in ton per dag: mengen 60, reactor 52, filteren 38, drogen 44 en stoom 55. De vraag is 46.', 'Five bars in tonnes a day: mixing 60, reactor 52, filtering 38, drying 44 and steam 55. Demand is 46.'),
    draw: {
      stages: [{ name: L('mengen', 'mixing'), cap: 60 }, { name: L('reactor', 'reactor'), cap: 52 }, { name: L('filteren', 'filtering'), cap: 38 }, { name: L('drogen', 'drying'), cap: 44 }, { name: L('stoom', 'steam'), cap: 55 }],
      demand: 46, unit: L('ton per dag', 'tonnes a day'), demandName: L('vraag', 'demand'), neck: L('bottleneck', 'bottleneck'), next: L('daarna', 'after that'),
    },
    parts: [
      P('Balken', 'Bars', 'Mengen, reactor, filteren, drogen en stoom: elke balk is het maximum per dag.', 'Mixing, reactor, filtering, drying and steam: each bar is the most per day.'),
      P('Bottleneck', 'Bottleneck', 'De kortste balk bepaalt de productie van de hele fabriek: 38 ton per dag.', 'The shortest bar sets the output of the whole plant: 38 tonnes a day.'),
      P('Daarna', 'After that', 'Los je het filteren op, dan stopt de fabriek bij drogen op 44 ton.', 'When you fix the filtering, the plant stops at drying with 44 tonnes.'),
    ],
    work: L('Verkoop wil 46 ton per dag. Een beter filter alleen is dan niet genoeg, want de droger haalt maar 44. Vraag wat beide stappen kosten.', 'Sales wants 46 tonnes a day. A better filter alone is not enough, because the dryer reaches only 44. Ask what both steps cost.'),
  },
};
