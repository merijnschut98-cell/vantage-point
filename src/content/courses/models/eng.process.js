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
      P('Batch', 'Batch', 'Het vat doet alles na elkaar: vullen, verwarmen en legen. Tijdens het vullen en legen maakt het niets.', 'The vessel does it all in turn: filling, heating, emptying. While filling and emptying it makes nothing.'),
      P('Continu', 'Continuous', 'Alle stappen gebeuren tegelijk, elk op een eigen plek in de leiding.', 'All steps happen at the same time, each at its own place in the pipe.'),
      P('Stationair', 'Steady state', 'Elke meter wijst om drie uur hetzelfde aan als om negen uur. Dat heet de stationaire toestand.', 'Every meter reads the same at three as it did at nine. This is called the steady state.'),
    ],
    work: L('Een sausfabriek kookt in een vat en vult de flessen aan één stuk door. Daartussen staat een tank met voorraad. Vraag hoelang de vuller nog doorgaat als een partij te laat klaar is.', 'A sauce plant cooks in a vessel and fills bottles without stopping. Between them stands a tank with stock. Ask how long the filler can go on when a lot is late.'),
  },

  'eng.process.diagrams.streams': {
    shape: 'zoomthree',
    name: L('Drie schema’s van grof naar fijn', 'Three diagrams from coarse to fine'),
    // https://en.wikipedia.org/wiki/Process_flow_diagram (ISO 10628); https://en.wikipedia.org/wiki/Piping_and_instrumentation_diagram (ISA S5.1)
    source: 'https://en.wikipedia.org/wiki/Piping_and_instrumentation_diagram',
    by: L('Vakgebruik uit de procestechniek; symbolen onder meer in ISO 10628', 'Common practice in process engineering; symbols in ISO 10628 among others'),
    alt: L('Drie schema’s van dezelfde pomp: een blok in de rij, de pomp tussen tank en warmtewisselaar, en de pomp met elke afsluiter en meter.', 'Three diagrams of one pump: a block in a row, the pump between tank and heat exchanger, and the pump with every valve and meter.'),
    draw: {
      names: [L('Blokschema', 'Block diagram'), L('PFD', 'PFD'), L('P&ID', 'P&ID')],
      steps: [L('ontvangst', 'reception'), L('pasteuriseren', 'pasteurising'), L('vullen', 'filling')],
      tank: L('tank', 'tank'), pump: 'P-301', exchanger: 'E-302', flow: '20 m³/h', temp: '72 °C', valves: ['V-303', 'V-304', 'V-305'], meter: 'FT 306',
    },
    parts: [
      P('Blokschema', 'Block diagram', 'Hier zie je alleen de stappen. De pomp zit verstopt in het blok pasteuriseren.', 'Here you see only the steps. The pump is hidden inside the pasteurising block.'),
      P('PFD', 'PFD', 'Dit processchema toont de hoofdapparatuur, met temperatuur en debiet van het ontwerp. E-302 is een warmtewisselaar.', 'This process flow diagram shows the main equipment, with design temperature and flow. E-302 is a heat exchanger.'),
      P('P&ID', 'P&ID', 'Hier staat elke leiding, elke afsluiter (V) en elke meter. FT 306 is een debietmeter.', 'Here you find every pipe, every valve (V) and every instrument. FT 306 is a flow meter.'),
    ],
    work: L('Een operator zegt dat er bij de sauspomp een afsluiter lekt. Pak de P&ID, zoek de pomp op en loop de leiding samen na. Zo weet de monteur precies welke afsluiter het is.', 'An operator says a valve near the sauce pump leaks. Take the P&ID, find the pump and walk the line together. Then the technician knows exactly which valve it is.'),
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
      P('Buitenste kring', 'Outer loop', 'Deze kring kijkt naar het niveau en bepaalt hoeveel er per uur in de tank moet.', 'This loop watches the level and decides how much has to flow into the tank per hour.'),
      P('Setpoint', 'Setpoint', 'Dat debiet geeft hij door als opdracht: de waarde die de binnenste kring moet halen.', 'It passes that flow on as an order: the value the inner loop has to reach.'),
      P('Binnenste kring', 'Inner loop', 'Deze kring meet het debiet en stuurt de klep. Hij reageert veel sneller.', 'This loop measures the flow and moves the valve. It reacts much faster.'),
      P('Lijnen', 'Lines', 'Dik is een leiding, streepjes een signaal. FT meet het debiet, LT het niveau.', 'Thick is a pipe, dashed a signal. FT measures the flow, LT the level.'),
    ],
    work: L('De druk vóór de klep zakt even. De binnenste kring opent de klep verder, zodat het niveau bijna gelijk blijft. Vraag de regeltechnicus hoeveel sneller deze kring reageert.', 'The pressure before the valve dips. The inner loop opens the valve further, so the level hardly moves. Ask the control engineer how much faster this loop reacts.'),
  },

  'eng.process.variability.squeeze': {
    shape: 'squeeze',
    name: L('Eerst knijpen, dan schuiven', 'Squeeze, then shift'),
    // https://www.isa.org/web/acom/article/tip-64-improve-setpoints (McMillan: reduce variability, then move the setpoint closer to the constraint)
    // Butter holds at most 16% water: Regulation (EU) 1308/2013, annex VII, https://www.legislation.gov.uk/eur/2013/1308/annex/VII
    source: 'https://www.isa.org/web/acom/article/tip-64-improve-setpoints',
    by: L('Een bekende aanpak uit de procesregeling, geen vaste bedenker', 'A well-known approach in process control, no single author'),
    alt: L('Drie heuvels water in boter onder de grens van 16%: breed rond 14,8%, smal rond 14,8%, en smal rond 15,4%.', 'Three hills of water in butter under the limit of 16%: wide around 14.8%, narrow around 14.8%, and narrow around 15.4%.'),
    draw: {
      limit: 16, sd: 0.4, narrow: 0.2, limitName: L('grens', 'limit'), x: L('water in de boter', 'water in the butter'),
      rows: [L('nu', 'now'), L('knijpen', 'squeeze'), L('schuiven', 'shift')],
    },
    parts: [
      P('Spreiding', 'Spread', 'Het water in de boter schommelt. Een smallere heuvel betekent minder schommeling.', 'The water in the butter varies. A narrower hill means less variation.'),
      P('Knijpen', 'Squeeze', 'De spreiding halveert, maar het gemiddelde blijft 14,8%. Er zit dus nog net zoveel water in de boter.', 'The spread halves, but the average stays 14.8%. The butter still holds just as much water.'),
      P('Schuiven', 'Shift', 'Nu gaat het gemiddelde naar 15,4%: drie standaardafwijkingen (maat voor spreiding) onder de grens van 16%.', 'Now the average goes to 15.4%: three standard deviations (a measure of spread) under the limit of 16%.'),
    ],
    work: L('Een botermaker is klaar met knijpen. Vraag wie mag besluiten om te schuiven, en wat kwaliteit eerst wil zien. Pas daarna zit er per kilo boter iets meer water in en minder duur vet.', 'A butter maker is done squeezing. Ask who may decide to shift, and what quality wants to see first. Only then does each kilo of butter hold a little more water and less costly fat.'),
  },

  'eng.process.mass.balance': {
    shape: 'massbox',
    name: L('De massabalans', 'The mass balance'),
    // https://en.wikipedia.org/wiki/Mass_balance (input = output + accumulation)
    source: 'https://en.wikipedia.org/wiki/Mass_balance',
    by: L('Het behoud van massa, geen vaste bedenker', 'Conservation of mass, no single author'),
    alt: L('Een mengtank met 400 kg water en 600 kg suiker erin en 850 kg siroop eruit. Er blijft 150 kg achter.', 'A mixing tank with 400 kg of water and 600 kg of sugar in and 850 kg of syrup out. 150 kg stays behind.'),
    draw: {
      in: [{ name: L('water', 'water'), kg: 400 }, { name: L('suiker', 'sugar'), kg: 600 }],
      out: [{ name: L('siroop', 'syrup'), kg: 850 }],
      box: L('mengtank', 'mixing tank'), stays: L('ophoping', 'accumulation'), inName: L('in', 'in'), outName: L('uit', 'out'),
    },
    parts: [
      P('Het kader', 'The box', 'Jij kiest waar het begint en eindigt, hier rond de mengtank.', 'You choose where it starts and ends, here around the mixing tank.'),
      P('Ophoping', 'Accumulation', 'Er blijft 150 kg achter in de tank. Het peil stijgt dus.', 'The tank keeps 150 kg. So its level rises.'),
      P('Stationair', 'Steady state', 'Draait alles gelijkmatig, dan hoopt niets op en is in gelijk aan uit.', 'When everything runs evenly, nothing builds up and in equals out.'),
    ],
    work: L('Teken hetzelfde kader om een broodoven: 1.000 kg deeg erin, 880 kg brood eruit. In de oven blijft niets achter. Vraag dus welke stroom je nog niet zag. Hier is dat waterdamp.', 'Draw the same box around a bread oven: 1,000 kg of dough in, 880 kg of bread out. Nothing stays behind in the oven. So ask which stream you missed. Here it is water vapour.'),
  },

  'eng.process.blending.purge': {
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
      P('Voeding unit', 'Unit feed', 'De unit is hier één processtap. Die krijgt vers plus terugvoer: 1.200 kg per uur.', 'The unit is one process step here. It gets fresh feed plus recycle: 1,200 kg per hour.'),
      P('Terugvoer', 'Recycle', 'Wat nog niet klaar is, gaat terug naar het begin en doet nog een ronde.', 'What is not finished yet goes back to the start for another round.'),
      P('Spuistroom', 'Purge', 'Een klein deel verlaat de lus steeds. Daarmee gaat ook vuil mee, dat er anders niet uit kan.', 'A small part keeps leaving the loop. It takes dirt along that has no other way out.'),
    ],
    work: L('Er gaat 1.000 kg per uur in en er komt 980 kg product uit. De andere 20 kg is geen lek maar de spuistroom. Vraag of daar nog iets bruikbaars in zit.', 'Each hour 1,000 kg goes in and 980 kg of product comes out. The other 20 kg is not a leak but the purge. Ask whether it still holds anything useful.'),
  },

  'eng.process.pinch.sankey': {
    shape: 'sankey',
    name: L('Het Sankey-diagram', 'The Sankey diagram'),
    // https://en.wikipedia.org/wiki/Sankey_diagram (Sankey 1898, steam engine; widths in proportion; earlier flow maps by Minard)
    source: 'https://en.wikipedia.org/wiki/Sankey_diagram',
    by: L('Genoemd naar kapitein Sankey, 1898; de vorm bestond al', 'Named after Captain Sankey, 1898; the form already existed'),
    alt: L('Gas 70 en elektriciteit 30 komen samen. Eruit gaan product 45, warm water 25, rookgas 16 en overig 14.', 'Gas 70 and electricity 30 come together. Out go product 45, warm water 25, flue gas 16 and other 14.'),
    draw: {
      in: [{ name: L('gas', 'gas'), value: 70 }, { name: L('elektriciteit', 'electricity'), value: 30 }],
      out: [{ name: L('product', 'product'), value: 45 }, { name: L('warm water', 'warm water'), value: 25 }, { name: L('rookgas', 'flue gas'), value: 16 }, { name: L('overig', 'other'), value: 14 }],
      unit: L('GJ per week', 'GJ per week'),
    },
    parts: [
      P('Breedte', 'Width', 'Breder is meer energie. Links komt evenveel binnen als er rechts uitgaat.', 'Wider means more energy. What comes in on the left leaves on the right.'),
      P('Eruit', 'Out', 'Van de 100 GJ per week gaat 45 naar het product. De andere 55 is verlies.', 'Of the 100 GJ per week, 45 goes into the product. The other 55 is loss.'),
      P('Rookgas', 'Flue gas', 'Dit hete gas gaat door de schoorsteen. Overig is bijvoorbeeld warmte die uit leidingen lekt.', 'This hot gas leaves through the chimney. Other is, for example, heat that escapes from pipes.'),
      P('Let op', 'Note', 'Een brede pijl is niet altijd te winnen. Vraag ook hoe warm die stroom is.', 'A wide arrow cannot always be recovered. Ask how hot that stream is too.'),
    ],
    work: L('Een wasserij wil een zuinigere ketel. Die maakt vooral het rookgas smaller. Vraag ook waar het warme water heen gaat, want die pijl is breder.', 'A laundry wants a more efficient boiler. That mostly narrows the flue gas. Ask where the warm water goes too, because that arrow is wider.'),
  },

  'eng.process.pinch.rules': {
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
      P('Twee lijnen', 'Two lines', 'De hete lijn telt op wat moet afkoelen, de koude wat warm moet worden.', 'The hot line adds up what must cool, the cold line what must warm up.'),
      P('Hergebruik', 'Reuse', 'Waar de lijnen boven elkaar liggen, kunnen hete stromen de koude verwarmen.', 'Where one line lies above the other, hot streams can warm the cold ones.'),
      P('Pinch', 'Pinch', 'Hier is het verschil het kleinst: ΔTmin, in dit plaatje 20 graden. Dat kies je vooraf.', 'Here the gap is smallest: ΔTmin, 20 degrees in this picture. You choose it beforehand.'),
      P('Uiteinden', 'Ends', 'Links is warmte over: nog koelen. Rechts is er te weinig: nog verwarmen.', 'On the left there is heat over: still to cool. The right has too little: still to heat.'),
    ],
    work: L('Vraag de energiecoördinator om dit plaatje van jullie fabriek. Zet ‘nog verwarmen’ naast wat de ketel nu levert: meer dan dat verschil is er niet te winnen.', 'Ask the energy manager for this picture of your own plant. Put ‘still to heat’ next to what the boiler supplies now: you cannot gain more than that difference.'),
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
      P('Oppervlak', 'Surface', 'Dit zijn alle zes de vlakken samen. Door dat oppervlak gaat de warmte eruit.', 'These are all six faces together. Heat leaves through that surface.'),
      P('Inhoud', 'Content', 'Hier zit het product. In een reactor maakt het product soms zelf warmte.', 'This is where the product is. In a reactor the product sometimes makes heat itself.'),
      P('Per m³', 'Per m³', 'In de grote kubus is het oppervlak per m³ vier keer kleiner: minder wand per product.', 'In the large cube the surface per m³ is four times smaller: less wall per product.'),
    ],
    work: L('Een proces gaat van een proefvat naar een vat dat in elke richting vier keer zo groot is. Vraag de procesengineer of de wand alleen nog genoeg koelt, of dat er een koelspiraal bij moet.', 'A process moves from a test vessel to one four times as large in every direction. Ask the process engineer whether the wall alone still cools enough, or whether a cooling coil is needed.'),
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
      P('Balken', 'Bars', 'Mengen, drogen, filteren: elke balk is wat een stap aankan. Er is stoom voor 55 ton product.', 'Mixing, filtering, drying: each bar is what a step can handle. There is steam for 55 tonnes.'),
      P('Bottleneck', 'Bottleneck', 'De kortste balk bepaalt de productie van de hele fabriek: 38 ton per dag.', 'The shortest bar sets the output of the whole plant: 38 tonnes a day.'),
      P('Daarna', 'After that', 'Maak je het filteren sneller, dan is drogen de grens: 44 ton per dag.', 'Make the filtering faster and drying becomes the limit: 44 tonnes a day.'),
    ],
    work: L('Verkoop wil 46 ton per dag. Een beter filter alleen is dan niet genoeg, want de droger haalt maar 44. Vraag dus wat het kost om beide stappen sneller te maken.', 'Sales wants 46 tonnes a day. A better filter alone is not enough, because the dryer reaches only 44. So ask what it costs to make both steps faster.'),
  },
};
