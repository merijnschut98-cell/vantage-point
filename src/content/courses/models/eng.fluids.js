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
      P('Getal van Reynolds', 'Reynolds number', 'Dit getal weegt snelheid en buismaat af tegen de dikte van de vloeistof. Hoger betekent meer wervels.', 'This number weighs speed and pipe size against how thick the liquid is. Higher means more swirls.'),
      P('Laminair', 'Laminar', 'De pijlen tonen de snelheid. De rechte lagen gaan bij de wand traag en middenin snel.', 'The arrows show speed. The straight layers go slowly near the wall and fast in the middle.'),
      P('Turbulent', 'Turbulent', 'De vloeistof wervelt kriskras, waardoor de snelheid over bijna de hele buis ongeveer gelijk is.', 'The liquid swirls in all directions, so the speed is about equal across most of the pipe.'),
      P('Overgang', 'In between', 'Tussen de twee grenzen kan de stroming heen en weer springen tussen rustig en wervelend.', 'Between the two limits the flow can switch back and forth between calm and swirling.'),
    ],
    work: L('Een leverancier zegt dat de olie in een leiding op Reynolds 800 zit. De stroming is dus laminair. Vraag bij welke temperatuur dat geldt, want warme olie is dunner.', 'A supplier says the oil in a line is at Reynolds 800. So the flow is laminar. Ask at which temperature that holds, because warm oil is thinner.'),
  },

  'eng.fluids.friction.rough': {
    shape: 'moody',
    name: L('Moody-diagram', 'Moody chart'),
    // Lewis F. Moody, 1944, building on Rouse, Pigott, Nikuradse, Colebrook and White. The curves are worked out with the Colebrook formula.
    source: 'https://en.wikipedia.org/wiki/Moody_chart',
    by: L('Lewis F. Moody, 1944, met werk van anderen', 'Lewis F. Moody, 1944, building on others'),
    alt: L('Grafiek van de wrijvingsfactor tegen het getal van Reynolds. Links de laminaire lijn, rechts drie dalende lijnen: een gladde wand onderaan, ruwer daarboven.', 'Graph of friction factor against Reynolds number. On the left the laminar line, on the right three falling curves: smooth wall lowest, rougher above.'),
    draw: {
      rough: [{ k: 0, label: L('glad', 'smooth') }, { k: 0.001, label: L('0,001', '0.001') }, { k: 0.01, label: L('0,01', '0.01') }],
      head: L('relatieve ruwheid', 'relative roughness'), laminar: L('laminair', 'laminar'),
      x: L('getal van Reynolds', 'Reynolds number'), y: L('wrijvingsfactor f', 'friction factor f'), spot: { re: 100000, k: 0.001 },
    },
    parts: [
      P('Onderaan', 'Along the bottom', 'Zoek hier het getal van Reynolds op. Elk streepje is tien keer zoveel als het vorige.', 'Find the Reynolds number of your flow here. Each tick is ten times the one before.'),
      P('De lijnen', 'The curves', 'Elke lijn hoort bij een relatieve ruwheid: de ruwheid gedeeld door de diameter. Een ruwere wand ligt hoger.', 'Each curve belongs to one relative roughness: roughness divided by diameter. A rougher wall lies higher.'),
      P('Links', 'On the left', 'Laminaire stroming heeft één lijn: ruwheid telt daar niet mee. De strook ernaast is de overgang.', 'Laminar flow has one line: roughness does not count there. The strip beside it is the transition.'),
      P('Aflezen', 'Reading it', 'Ga omhoog tot je lijn en dan naar links. Een hogere wrijvingsfactor f geeft meer drukval.', 'Go up to your curve, then left. A higher friction factor f gives more pressure drop.'),
    ],
    work: L('De stip is een nieuwe stalen leiding van 45 mm: 0,045 mm ruwheid gedeeld door 45 is 0,001. Krijg je een berekende drukval, vraag dan welke ruwheid is aangenomen.', 'The dot is a new steel pipe of 45 mm: 0.045 mm of roughness divided by 45 is 0.001. If you get a calculated pressure drop, ask which roughness was assumed.'),
  },

  'eng.fluids.sizing.power': {
    shape: 'pipesizes',
    name: L('De economische leidingdiameter', 'The economic pipe diameter'),
    own: true,
    alt: L('Vier staven voor vier leidingmaten: aanschaf onder, pompstroom erboven. Aanschaf stijgt, pompstroom daalt. DN125 is samen het laagst.', 'Four bars for four pipe sizes: purchase below, pump power above. Purchase rises, pump power falls. DN125 is lowest in total.'),
    draw: {
      power: 120, sizes: [{ name: 'DN80', bore: 80, pipe: 30 }, { name: 'DN100', bore: 100, pipe: 40 }, { name: 'DN125', bore: 125, pipe: 52 }, { name: 'DN150', bore: 150, pipe: 66 }],
      unit: L('duizend euro over 20 jaar', 'thousand euros over 20 years'), pipe: L('aanschaf', 'purchase'), pump: L('pompstroom', 'pump power'), best: L('laagst', 'lowest'),
    },
    parts: [
      P('Aanschaf', 'Purchase', 'Het onderste stuk is wat de leiding kost om te kopen. Een dikkere leiding is duurder.', 'The lower piece is what the pipe costs to buy. A wider pipe is more expensive.'),
      P('Pompstroom', 'Pump power', 'Het bovenste stuk is de stroom waarmee de pomp de wrijving overwint. Eén maat groter scheelt meteen veel.', 'The upper piece is the electricity that friction costs the pump. One size up saves a lot.'),
      P('Samen', 'Together', 'Boven elke staaf staat het totaal, in duizend euro over 20 jaar. Het laagste is de economische diameter.', 'Above each bar is the total, in thousand euros over 20 years. The lowest is the economic diameter.'),
    ],
    work: L('DN125 kost hier 12 duizend euro meer dan DN100, maar scheelt 27 duizend aan pompstroom. Vraag de engineer om deze staven voor jullie leiding, met de stroomprijs van nu.', 'DN125 costs 12 thousand euros more than DN100 here, but saves 27 thousand on pump power. Ask the engineer for these bars for your own line, with today’s power price.'),
  },

  'eng.fluids.pumps.bep': {
    shape: 'duty',
    name: L('Werkpunt van een pomp', 'The duty point of a pump'),
    // Pump curve, system curve and their crossing: DOE and Hydraulic Institute sourcebook, Improving Pumping System Performance.
    source: 'https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf',
    by: L('Uit de pomptechniek, geen vaste bedenker', 'From pump engineering, no single author'),
    alt: L('Een dalende pompkarakteristiek en een stijgende leidingkarakteristiek. Ze kruisen in het werkpunt, links van een stippellijn bij het BEP.', 'A falling pump curve and a rising system curve. They cross at the duty point, left of a dashed line at the BEP.'),
    draw: {
      shutoff: 50, a: 0.002, static: 10, k: 0.004, bep: 100, max: 140,
      pump: L('pompkarakteristiek', 'pump curve'), system: L('leidingkarakteristiek', 'system curve'), staticName: L('statische opvoerhoogte', 'static head'),
      duty: L('werkpunt', 'duty point'), bepName: L('BEP', 'BEP'), x: L('debiet', 'flow'), y: L('opvoerhoogte', 'head'),
    },
    parts: [
      P('Pompkarakteristiek', 'Pump curve', 'De dikke lijn toont wat de pomp kan: hoe meer debiet hij geeft, hoe minder opvoerhoogte.', 'The thick line shows what the pump can do: the more flow it gives, the less head.'),
      P('Leidingkarakteristiek', 'System curve', 'De dunne lijn toont wat de leiding vraagt: eerst de statische opvoerhoogte, daarna steeds meer wrijving.', 'The thin line shows what the pipework asks: first the static head, then more and more friction.'),
      P('Werkpunt', 'Duty point', 'Op de kruising geeft de pomp precies wat de leiding vraagt. Dit debiet krijg je echt.', 'At the crossing the pump gives exactly what the pipework asks. This is the flow you really get.'),
      P('BEP', 'BEP', 'De stippellijn is het debiet waarbij de pomp het zuinigst en rustigst draait.', 'The dashed line is the flow at which the pump runs most efficiently and smoothly.'),
    ],
    work: L('Hier geeft de pomp ongeveer 80% van zijn BEP-debiet. Dat is dichtbij genoeg. Vraag bij jullie pomp naar het gemeten debiet en zet dat punt op zijn karakteristiek.', 'Here the pump gives about 80% of its BEP flow. That is close enough. For your own pump, ask for the measured flow and mark that point on its curve.'),
  },

  'eng.fluids.speed.laws': {
    shape: 'affinity',
    name: L('De affiniteitswetten', 'The affinity laws'),
    own: true,
    alt: L('Vier balken bij 80% toerental: toerental 80%, debiet 80%, opvoerhoogte 64% en vermogen 51%, elk naast de volle 100%.', 'Four bars at 80% speed: speed 80%, flow 80%, head 64% and power 51%, each beside the full 100%.'),
    draw: { speed: 80, speedName: L('toerental', 'speed'), flow: L('debiet', 'flow'), head: L('opvoerhoogte', 'head'), power: L('vermogen', 'power') },
    parts: [
      P('Toerental', 'Speed', 'De bovenste balk is wat je instelt op de regelaar, hier 80% van het volle toerental.', 'The top bar is what you set on the drive, here 80% of full speed.'),
      P('Debiet', 'Flow', 'Het debiet gaat gelijk op met het toerental, dus ook 80% blijft over.', 'Flow moves in step with the speed, so 80% is left as well.'),
      P('Opvoerhoogte', 'Head', 'De opvoerhoogte gaat met het toerental in het kwadraat: 0,8 keer 0,8 is 0,64.', 'Head goes with the speed squared: 0.8 times 0.8 is 0.64.'),
      P('Vermogen', 'Power', 'Vermogen volgt uit debiet maal opvoerhoogte: 0,8 keer 0,64 is 0,51. Een beetje langzamer scheelt dus veel stroom.', 'Power follows flow times head: 0.8 times 0.64 is 0.51. A little slower saves a lot.'),
    ],
    work: L('Op de regelaar van een circulatiepomp lees je 45 Hz, dus 90%. In een circuit met alleen wrijving verwacht je dan zo’n 73% van het volle vermogen. Vraag of de vermogensmeter dat ook laat zien.', 'The drive of a circulation pump reads 45 Hz, so 90%. In a loop with only friction you then expect about 73% of full power. Ask whether the power meter shows that too.'),
  },

  'eng.fluids.cavitation.fixes': {
    shape: 'npsh',
    name: L('NPSH: genoeg zuigdruk voor de pomp', 'NPSH: enough suction for the pump'),
    own: true,
    alt: L('Balken in meters: druk en hoogte tellen op, wrijving en dampspanning gaan eraf. Over blijft NPSHa van 5,5 m, boven NPSHr van 4 m.', 'Bars in metres: pressure and height add, friction and vapour pressure subtract. What is left is NPSHa of 5.5 m, above NPSHr of 4 m.'),
    draw: {
      surface: 10.7, height: 3, friction: 0.8, vapour: 7.4, required: 4, unit: L('m', 'm'),
      surfaceName: L('druk op het vloeistofoppervlak', 'pressure on the liquid surface'), heightName: L('hoogte boven de pompinlaat', 'height above the pump inlet'),
      frictionName: L('wrijving in de zuigleiding', 'friction in the suction line'), vapourName: L('dampspanning', 'vapour pressure'),
      have: L('NPSHa (available, beschikbaar)', 'NPSHa (available)'), needName: L('NPSHr (required, benodigd)', 'NPSHr (required)'), margin: L('marge', 'margin'),
    },
    parts: [
      P('Erbij', 'Added', 'De buitenlucht drukt op de open tank. De 3 meter water boven de pompinlaat drukt mee.', 'Outside air pushes on the open tank. The 3 metres of water above the inlet add to it.'),
      P('Eraf', 'Taken off', 'Wrijving in de zuigleiding kost druk. De dampspanning gaat eraf omdat het water daaronder kookt.', 'Friction in the suction line costs pressure. The vapour pressure comes off because below it the water boils.'),
      P('NPSHa', 'NPSHa', 'Dit blijft over bij water van 90 °C: 5,5 meter. Zoveel geeft de installatie de pomp.', 'This is what is left with water at 90 °C: 5.5 metres. The installation gives this much.'),
      P('NPSHr', 'NPSHr', 'Zoveel heeft de pomp nodig volgens de fabrikant: 4 meter. Het verschil met NPSHa is je marge.', 'The pump needs this much according to its maker: 4 metres. The difference with NPSHa is your margin.'),
    ],
    work: L('Het water in de tank zakt 2 meter. NPSHa wordt dan 3,5 meter, minder dan de 4 die de pomp nodig heeft. Vraag dus hoe laag de tank in de praktijk komt.', 'The water in the tank drops by 2 metres. NPSHa becomes 3.5 metres, less than the 4 the pump needs. So ask how low the tank gets in practice.'),
  },

  'eng.fluids.pumpsystem.efficiency': {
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
      P('Schakels', 'Links', 'Na de frequentieregelaar zijn er 97 over, na de motor 91. Het water krijgt er 55.', 'After the variable speed drive, 97 are left, after the motor 91. The water gets 55.'),
      P('Rood', 'Red', 'Het rode stuk is het verlies van die schakel. Bij de pomp is dat het grootst.', 'The red piece is that link’s loss. It is largest at the pump.'),
    ],
    work: L('Iemand stelt een zuinigere motor voor. Die kan hier hooguit 6 van de 100 eenheden redden, terwijl de pomp er 36 verliest. Vraag dus eerst hoe goed de pomp nog is.', 'Someone suggests a more efficient motor. Here it can save at most 6 of the 100 units, while the pump loses 36. So first ask how good the pump still is.'),
  },

  'eng.fluids.transfer.modes': {
    shape: 'threeways',
    name: L('Drie manieren van warmtetransport', 'Three ways heat moves'),
    own: true,
    alt: L('Een hete stoomleiding in doorsnede. Geleiding door de wand, convectie met opstijgende lucht en straling recht opzij.', 'A hot steam pipe in cross section. Conduction through the wall, convection with rising air and radiation straight sideways.'),
    draw: { conduction: L('geleiding', 'conduction'), convection: L('convectie', 'convection'), radiation: L('straling', 'radiation'), inside: L('stoom', 'steam') },
    parts: [
      P('Geleiding', 'Conduction', 'De stoom maakt de binnenkant heet. De warmte gaat dan van molecuul naar molecuul door de stalen wand.', 'The steam heats the inside. The heat then passes from molecule to molecule through the steel wall.'),
      P('Convectie', 'Convection', 'De lucht langs de buitenkant warmt op, stijgt en neemt de warmte mee.', 'Air along the outside warms up, rises and carries the heat away.'),
      P('Straling', 'Radiation', 'De hete buitenkant straalt warmte uit, ook naar dingen die de leiding niet raken.', 'The hot outside gives off heat, also to things that do not touch the pipe.'),
    ],
    work: L('Je loopt langs een kale stoomleiding en voelt hem al op een halve meter. Dat is vooral straling. Vraag hoeveel meter er zo kaal bij ligt.', 'You walk past a bare steam line and feel it from half a metre away. That is mostly radiation. Ask how many metres are bare like this.'),
  },

  'eng.fluids.heat.flow': {
    shape: 'exchange',
    name: L('Tegenstroom en meestroom', 'Counterflow and parallel flow'),
    // Temperature profiles of co-current and counter-current exchange; no single inventor.
    source: 'https://en.wikipedia.org/wiki/Countercurrent_exchange',
    by: L('Uit de warmtewisselaartechniek, geen vaste bedenker', 'From heat exchanger engineering, no single author'),
    alt: L('Twee grafieken. Tegenstroom: warm van 80 naar 40 en koud van 20 naar 60 graden. Meestroom: beide naar ongeveer 50 graden.', 'Two graphs. Counterflow: warm from 80 to 40 and cold from 20 to 60 degrees. Parallel flow: both towards about 50 degrees.'),
    draw: {
      hot: 80, cold: 20, ntu: 2, counter: L('tegenstroom', 'counterflow'), parallel: L('meestroom', 'parallel flow'), hotName: L('warm', 'warm'), coldName: L('koud', 'cold'), x: L('lengte van de wisselaar', 'length of the exchanger'),
    },
    parts: [
      P('De lijnen', 'The lines', 'Ze tonen hoe warm elke stroom is over de lengte van de wisselaar. Pijlen wijzen de stroomrichting.', 'They show how warm each stream is over the length of the exchanger. Arrows show its direction.'),
      P('Tegenstroom', 'Counterflow', 'Er blijft overal verschil. Koud gaat eruit met 60 graden, warmer dan de 40 waarmee warm eruit gaat.', 'There is a difference everywhere. Cold leaves at 60 degrees, warmer than the 40 at which warm leaves.'),
      P('Meestroom', 'Parallel flow', 'De lijnen kruipen naar elkaar toe. Koud komt nooit boven warm uit, en het laatste stuk doet weinig.', 'The lines creep together. Cold never ends above warm, and the last part does little.'),
    ],
    work: L('Vraag bij een wisselaar de vier temperaturen: warm in en uit, koud in en uit. Gaat koud er warmer uit dan warm, dan weet je dat het geen meestroom is.', 'For any exchanger, ask for the four temperatures: warm in and out, cold in and out. If cold leaves warmer than warm does, you know it is not parallel flow.'),
  },
};
