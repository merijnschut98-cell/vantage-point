// Model cards of eng.fluids: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.fluids.flow.laminar': {
    shape: 'regimes',
    name: L('Laminair en turbulent', 'Laminar and turbulent'),
    // Stokes introduced the number in 1851; Reynolds popularised it with his pipe experiments of 1883; named by Sommerfeld in 1908.
    source: 'https://en.wikipedia.org/wiki/Reynolds_number',
    by: L('Het getal werd bekend door de proeven van Osborne Reynolds, 1883', 'The number became known through Osborne Reynolds’ experiments, 1883'),
    alt: L('Twee buizen. Laminair: rechte pijlen, in het midden het langst. Turbulent: bijna even lange pijlen met wervels. Daaronder het getal van Reynolds.', 'Two pipes. Laminar: straight arrows, longest in the middle. Turbulent: arrows of nearly equal length with swirls. Below them the Reynolds number.'),
    draw: {
      low: 2300, high: 4000, max: 6000,
      laminar: L('laminair', 'laminar'), turbulent: L('turbulent', 'turbulent'), between: L('overgang', 'in between'), axis: L('getal van Reynolds', 'Reynolds number'),
    },
    parts: [
      P('De pijlen', 'The arrows', 'Elke pijl laat zien hoe snel de vloeistof op die hoogte in de buis beweegt.', 'Each arrow shows how fast the liquid moves at that height in the pipe.'),
      P('Laminair', 'Laminar', 'Elke laag schuift recht vooruit. Bij de wand gaat het langzaam en in het midden snel.', 'Each layer slides straight ahead. It goes slowly near the wall and fast in the middle.'),
      P('Turbulent', 'Turbulent', 'De vloeistof wervelt kriskras, waardoor de snelheid over bijna de hele buis ongeveer gelijk is.', 'The liquid swirls in all directions, so the speed is about equal across most of the pipe.'),
      P('Overgang', 'In between', 'Tussen de twee grenzen kan de stroming heen en weer springen, dus reken op geen van beide.', 'Between the two limits the flow can switch back and forth, so count on neither.'),
    ],
    work: L('Een leverancier zegt dat de olie in een leiding op Reynolds 800 zit. De stroming is dus laminair. Vraag bij welke temperatuur dat geldt, want warme olie is dunner.', 'A supplier says the oil in a line is at Reynolds 800. So the flow is laminar. Ask at which temperature that holds, because warm oil is thinner.'),
  },

  'eng.fluids.friction.rough': {
    shape: 'moody',
    name: L('Moody-diagram', 'Moody chart'),
    // Lewis F. Moody, 1944, building on Rouse, Pigott, Nikuradse, Colebrook and White. The curves are worked out with the Colebrook formula.
    source: 'https://en.wikipedia.org/wiki/Moody_chart',
    by: L('Lewis F. Moody, 1944, op werk van onder anderen Colebrook en Rouse', 'Lewis F. Moody, 1944, building on Colebrook, Rouse and others'),
    alt: L('Grafiek van de wrijvingsfactor tegen het getal van Reynolds. Links de laminaire lijn, rechts drie dalende lijnen: een gladde wand onderaan, ruwer daarboven.', 'Graph of friction factor against Reynolds number. On the left the laminar line, on the right three falling curves: smooth wall lowest, rougher above.'),
    draw: {
      rough: [{ k: 0, label: L('glad', 'smooth') }, { k: 0.001, label: L('0,001', '0.001') }, { k: 0.01, label: L('0,01', '0.01') }],
      head: L('relatieve ruwheid', 'relative roughness'), laminar: L('laminair', 'laminar'),
      x: L('getal van Reynolds', 'Reynolds number'), y: L('wrijvingsfactor f', 'friction factor f'), spot: { re: 100000, k: 0.001 },
    },
    parts: [
      P('Onderaan', 'Along the bottom', 'Je kiest het getal van Reynolds. De schaal springt steeds een factor tien verder.', 'You pick the Reynolds number. Each step along the scale is ten times bigger.'),
      P('De lijnen', 'The curves', 'De relatieve ruwheid is de ruwheid gedeeld door de diameter. Die kiest je lijn.', 'Relative roughness is roughness divided by diameter. It decides which curve you use.'),
      P('Links', 'On the left', 'Laminaire stroming heeft maar één lijn, die je uitrekent als 64 gedeeld door Reynolds.', 'Laminar flow has only one line, which you work out as 64 divided by Reynolds.'),
      P('Aflezen', 'Reading it', 'Ga vanaf je punt op de lijn naar links, en daar staat de wrijvingsfactor f.', 'Go left from your point on the curve, and there you find the friction factor f.'),
    ],
    work: L('Het punt is nieuw koolstofstaal van 45 mm bij Reynolds 100.000, met f ≈ 0,022. Vraag de engineer welke ruwheid hij heeft aangenomen en waarom.', 'The dot is new carbon steel of 45 mm at Reynolds 100,000, with f ≈ 0.022. Ask the engineer which roughness they assumed and why.'),
  },

  'eng.fluids.sizing.power': {
    shape: 'pipesizes',
    name: L('De economische leidingdiameter', 'The economic pipe diameter'),
    own: true,
    alt: L('Vier staven voor vier leidingmaten: aanschaf onder, pompstroom erboven. Aanschaf stijgt, pompstroom daalt. DN125 is samen het laagst.', 'Four bars for four pipe sizes: purchase below, pump power above. Purchase rises, pump power falls. DN125 is lowest in total.'),
    draw: {
      power: 120, sizes: [{ name: 'DN80', bore: 80, pipe: 30 }, { name: 'DN100', bore: 100, pipe: 40 }, { name: 'DN125', bore: 125, pipe: 52 }, { name: 'DN150', bore: 150, pipe: 66 }],
      unit: L('duizend euro, 20 jaar', 'thousand euros, 20 years'), pipe: L('aanschaf', 'purchase'), pump: L('pompstroom', 'pump power'), best: L('laagst', 'lowest'),
    },
    parts: [
      P('Aanschaf', 'Purchase', 'Het onderste stuk is wat de leiding kost om te kopen. Een dikkere leiding is duurder.', 'The lower piece is what the pipe costs to buy. A wider pipe is more expensive.'),
      P('Pompstroom', 'Pump power', 'Het bovenste stuk is de stroom om de wrijving te overwinnen. Die daalt heel snel.', 'The upper piece is the electricity needed to overcome friction. It drops very fast.'),
      P('Samen', 'Together', 'Het totaal staat erboven, in duizend euro, 20 jaar lang. Daar kies je de laagste.', 'The total stands on top, in thousand euros, 20 years long. You pick the lowest.'),
    ],
    work: L('Op een offerte staat DN100 omdat die goedkoper is. Vraag de engineer om dit plaatje voor jullie leiding, met de prijzen van nu.', 'A quote says DN100 because it is cheaper. Ask the engineer for this picture for your own line, with today’s prices.'),
  },

  'eng.fluids.pumps.bep': {
    shape: 'duty',
    name: L('Werkpunt van een pomp', 'The duty point of a pump'),
    // Pump curve, system curve and their crossing: DOE and Hydraulic Institute sourcebook, Improving Pumping System Performance.
    source: 'https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf',
    by: L('Standaard in de pomptechniek, geen vaste bedenker', 'Standard in pump engineering, no single author'),
    alt: L('Een dalende pompkarakteristiek en een stijgende leidingkarakteristiek. Ze kruisen in het werkpunt, links van een stippellijn bij het BEP.', 'A falling pump curve and a rising system curve. They cross at the duty point, left of a dashed line at the BEP.'),
    draw: {
      shutoff: 50, a: 0.002, static: 10, k: 0.004, bep: 100, max: 140,
      pump: L('pompkarakteristiek', 'pump curve'), system: L('leidingkarakteristiek', 'system curve'), staticName: L('statische opvoerhoogte', 'static head'),
      duty: L('werkpunt', 'duty point'), bepName: L('BEP', 'BEP'), x: L('debiet', 'flow'), y: L('opvoerhoogte', 'head'),
    },
    parts: [
      P('Pompkarakteristiek', 'Pump curve', 'Deze dikke lijn hoort bij de pomp: hoe meer debiet, hoe minder opvoerhoogte hij geeft.', 'This thick line belongs to the pump: the more flow, the less head it gives.'),
      P('Leidingkarakteristiek', 'System curve', 'Deze lijn hoort bij de leiding: die begint bij de statische hoogte en stijgt door wrijving.', 'This line belongs to the pipework: it starts at the static head and rises with friction.'),
      P('Werkpunt', 'Duty point', 'Waar de lijnen elkaar kruisen, komen het debiet en de opvoerhoogte echt uit.', 'Where the lines cross is the flow and head you really get.'),
      P('BEP', 'BEP', 'De stippellijn is het debiet dat de pomp het best ligt, en dat vergelijk je.', 'The dashed line is the flow that suits the pump best, and you compare with it.'),
    ],
    work: L('In de tekening ligt het werkpunt links van het BEP. Vraag de monteur om het echte debiet en de druk, en teken jullie punt op de karakteristiek.', 'In the drawing the duty point lies left of the BEP. Ask the fitter for the real flow and pressure, and mark your point on the curve.'),
  },

  'eng.fluids.speed.throttle': {
    shape: 'affinity',
    name: L('De affiniteitswetten', 'The affinity laws'),
    own: true,
    alt: L('Vier balken bij 80% toerental: toerental 80%, debiet 80%, opvoerhoogte 64% en vermogen 51%, elk naast de volle 100%.', 'Four bars at 80% speed: speed 80%, flow 80%, head 64% and power 51%, each beside the full 100%.'),
    draw: { speed: 80, speedName: L('toerental', 'speed'), flow: L('debiet', 'flow'), head: L('opvoerhoogte', 'head'), power: L('vermogen', 'power') },
    parts: [
      P('Toerental', 'Speed', 'De bovenste balk is wat je instelt op de regelaar, hier 80% van het volle toerental.', 'The top bar is what you set on the drive, here 80% of full speed.'),
      P('Debiet', 'Flow', 'Het debiet gaat gelijk op met het toerental, dus ook 80% blijft over.', 'Flow moves in step with the speed, so 80% is left as well.'),
      P('Opvoerhoogte', 'Head', 'De opvoerhoogte gaat met het toerental in het kwadraat: 0,8 keer 0,8 is 0,64.', 'Head goes with the speed squared: 0.8 times 0.8 is 0.64.'),
      P('Vermogen', 'Power', 'Het vermogen gaat met de derde macht, en daarom is de winst hier zo groot.', 'Power goes with the cube, which is why the gain is so large here.'),
    ],
    work: L('Op de regelaar van een circulatiepomp lees je 45 Hz, dus 90%. In een circuit met alleen wrijving verwacht je dan zo’n 73% vermogen.', 'The drive of a circulation pump reads 45 Hz, so 90%. In a loop with only friction you then expect about 73% power.'),
  },

  'eng.fluids.cavitation.fixes': {
    shape: 'npsh',
    name: L('Wat de leiding geeft en de pomp vraagt', 'What the pipe offers and the pump asks'),
    own: true,
    alt: L('Balken in meters: druk en hoogte tellen op, wrijving en dampspanning gaan eraf. Over blijft NPSHa van 4,5 m, boven NPSHr van 3 m.', 'Bars in metres: pressure and height add, friction and vapour pressure subtract. What is left is NPSHa of 4.5 m, above NPSHr of 3 m.'),
    draw: {
      surface: 10.7, height: 2, friction: 0.8, vapour: 7.4, required: 3, unit: L('m', 'm'),
      surfaceName: L('druk op het vloeistofoppervlak', 'pressure on the liquid surface'), heightName: L('hoogte boven de pompinlaat', 'height above the pump inlet'),
      frictionName: L('wrijving in de zuigleiding', 'friction in the suction line'), vapourName: L('dampspanning', 'vapour pressure'),
      have: L('NPSHa', 'NPSHa'), needName: L('NPSHr', 'NPSHr'), margin: L('marge', 'margin'),
    },
    parts: [
      P('Erbij', 'Added', 'De lucht drukt op het water in de open tank, en het water erboven drukt mee.', 'The air pushes on the water in the open tank, and the water above adds to it.'),
      P('Eraf', 'Taken off', 'Wrijving in de zuigleiding en de dampspanning van warm water eten een deel op.', 'Friction in the suction line and the vapour pressure of warm water eat part of it.'),
      P('NPSHa', 'NPSHa', 'Wat overblijft is wat de installatie biedt, hier 4,5 meter bij water van 90 °C.', 'What is left is what the installation offers, here 4.5 metres with water at 90 °C.'),
      P('NPSHr', 'NPSHr', 'Dit vraagt de pomp volgens de fabrikant, en het verschil is je marge.', 'This is what the pump asks according to its maker, and the difference is your margin.'),
    ],
    work: L('Wil iemand het water naar 95 °C brengen, dan groeit de dampspanning tot 9 meter. Reken dan in de tekening na wat er van NPSHa overblijft.', 'If someone wants the water at 95 °C, the vapour pressure grows to 9 metres. Then work out in the drawing what is left of NPSHa.'),
  },

  'eng.fluids.pumpsystem.specific': {
    shape: 'wirewater',
    name: L('Van net tot water', 'From wire to water'),
    own: true,
    alt: L('Vier balken: 100 uit het net, na de frequentieregelaar 97, na de motor 91, na de pomp 55. Rood is wat elke schakel verliest.', 'Four bars: 100 from the grid, 97 after the variable speed drive, 91 after the motor, 55 after the pump. Red is what each link loses.'),
    draw: {
      stages: [{ name: L('frequentieregelaar', 'variable speed drive'), eff: 97 }, { name: L('motor', 'motor'), eff: 94 }, { name: L('pomp', 'pump'), eff: 60 }],
      grid: L('stroom uit het net', 'electricity from the grid'), loss: L('verlies', 'loss'),
    },
    parts: [
      P('Bovenaan', 'At the top', 'Stel dat je 100 eenheden stroom uit het net haalt voor dit pompsysteem.', 'Suppose you take 100 units of electricity from the grid for this pump system.'),
      P('Schakels', 'Links', 'De regelaar, motor en pomp geven elk een deel door. Onderaan staat wat het water bereikt.', 'Variable speed drive, motor and pump each pass on part. The bottom bar reaches the water.'),
      P('Rood', 'Red', 'Het rode stuk is het verlies van die schakel, en hier is de pomp het grootst.', 'The red piece is that link’s loss, and here the pump loses the most.'),
    ],
    work: L('Een pompset haalt maar 55% van net tot water. Vraag eerst het rendement van de pomp in het werkpunt, want daar zit hier het grootste verlies.', 'A pump set manages only 55% from wire to water. First ask for the pump’s efficiency at the duty point, because here that is the biggest loss.'),
  },

  'eng.fluids.transfer.conduct': {
    shape: 'threeways',
    name: L('Drie manieren van warmtetransport', 'Three ways heat moves'),
    own: true,
    alt: L('Een hete stoomleiding van opzij gezien. Geleiding door de wand, convectie met opstijgende lucht en straling recht opzij.', 'A hot steam pipe seen end on. Conduction through the wall, convection with rising air and radiation straight sideways.'),
    draw: { conduction: L('geleiding', 'conduction'), convection: L('convectie', 'convection'), radiation: L('straling', 'radiation'), inside: L('stoom', 'steam') },
    parts: [
      P('Geleiding', 'Conduction', 'De warmte gaat van molecuul naar molecuul door de stalen wand van de leiding.', 'Heat passes from molecule to molecule through the steel wall of the pipe.'),
      P('Convectie', 'Convection', 'De lucht langs de buitenkant warmt op, stijgt en neemt de warmte mee.', 'Air along the outside warms up, rises and carries the heat away.'),
      P('Straling', 'Radiation', 'De hete buitenkant straalt warmte uit, ook naar dingen die de leiding niet raken.', 'The hot outside gives off heat, also to things that do not touch the pipe.'),
    ],
    work: L('Je voelt de warmte van een kale stoomleiding al op een halve meter. Vraag hoeveel meter leiding kaal is en hoeveel uur per jaar.', 'You feel the heat of a bare steam line from half a metre away. Ask how many metres are bare and for how many hours a year.'),
  },

  'eng.fluids.heat.approach': {
    shape: 'exchange',
    name: L('Tegenstroom en meestroom', 'Counterflow and parallel flow'),
    // Temperature profiles of co-current and counter-current exchange; no single inventor.
    source: 'https://en.wikipedia.org/wiki/Countercurrent_exchange',
    by: L('Uit de warmtewisselaartechniek, geen vaste bedenker', 'From heat exchanger engineering, no single author'),
    alt: L('Twee grafieken. Tegenstroom: warm van 80 naar 40 en koud van 20 naar 60 graden. Meestroom: beide naar ongeveer 50 graden.', 'Two graphs. Counterflow: warm from 80 to 40 and cold from 20 to 60 degrees. Parallel flow: both towards about 50 degrees.'),
    draw: {
      hot: 80, cold: 20, ntu: 2, counter: L('tegenstroom', 'counterflow'), parallel: L('meestroom', 'parallel flow'), hotName: L('warm', 'warm'), coldName: L('koud', 'cold'),
    },
    parts: [
      P('De lijnen', 'The lines', 'Ze tonen de temperatuur langs de wisselaar, en de pijl wijst in de stroomrichting.', 'They show the temperature along the exchanger, and the arrow points the way it flows.'),
      P('Tegenstroom', 'Counterflow', 'Het verschil blijft overal bestaan, waardoor de koude kant op 60 graden kan uitkomen.', 'A difference remains everywhere, so the cold side can come out at 60 degrees.'),
      P('Meestroom', 'Parallel flow', 'De lijnen kruipen naar elkaar toe, en aan het eind doet het oppervlak weinig meer.', 'The lines creep together, and near the end the surface does very little.'),
    ],
    work: L('Vraag bij een wisselaar de vier temperaturen op, aan beide kanten in en uit. Dan teken je dit plaatje en zie je of de koude kant achterblijft.', 'For any exchanger, ask for the four temperatures, in and out on both sides. Then you draw this picture and see whether the cold side lags.'),
  },
};
