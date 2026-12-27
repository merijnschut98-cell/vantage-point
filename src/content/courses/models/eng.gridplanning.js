// Model cards of eng.gridplanning: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridplanning.demand.group': {
    shape: 'coincidence',
    name: L('Gelijktijdigheidscurve', 'Coincidence curve'),
    // Gust et al. (2023) give the form end + (1 - end) / sqrt(n) and name Rusck (1956); Rusck's own article was not opened.
    source: 'https://arxiv.org/pdf/2312.14971',
    by: L('Vorm toegeschreven aan Rusck, 1956', 'Form credited to Rusck, 1956'),
    alt: L('De gelijktijdigheidsfactor daalt van 1 bij één woning naar lager bij 20 en 200 woningen, en zakt nooit onder de ondergrens.', 'The coincidence factor falls from 1 at one home to lower values at 20 and 200 homes, and never drops below the floor.'),
    draw: {
      end: 0.15, single: 6, marks: [1, 20, 200], most: 1000,
      y: L('gelijktijdigheidsfactor', 'coincidence factor'), x: L('aantal woningen', 'number of homes'),
      home: L('woning', 'home'), homes: L('woningen', 'homes'), per: L('per woning', 'per home'), floor: L('komt nooit onder', 'never goes below'),
    },
    parts: [
      P('Gelijktijdigheidsfactor', 'Coincidence factor', 'De piek van de groep, gedeeld door alle losse pieken opgeteld. Bij één woning is dat 1.', 'The peak of the group, divided by all single peaks added together. For one home that is 1.'),
      P('Per woning', 'Per home', 'Eén woning piekt hier op 6 kVA. In een groep van 200 reken je 1,3 kVA per woning.', 'One home peaks at 6 kVA here. In a group of 200 you count 1.3 kVA per home.'),
      P('Ondergrens', 'Floor', 'Hoe groot het aantal woningen ook is, de lijn komt nooit onder dit getal. Iets valt altijd samen.', 'However high the number of homes, the line never goes below this. Some share always coincides.'),
      P('Getallen', 'Numbers', 'Dit is een voorbeeld voor woningen op gas. Elke netbeheerder heeft eigen waarden.', 'This is an example for homes on gas. Every grid operator has its own values.'),
    ],
    work: L('Iemand rekent een kabeltje voor 8 woningen uit met het getal van een heel station. Dat is te laag. Jij vraagt voor hoeveel woningen dat getal gemeten is.', 'Someone sizes a small cable for 8 homes with the figure of a whole station. That is too low. You ask for how many homes that figure was measured.'),
  },

  'eng.gridplanning.forecast.layers': {
    shape: 'stackline',
    name: L('Stationsprognose in lagen', 'Station forecast in layers'),
    own: true,
    alt: L('Drie kolommen uit vier lagen, nu en over drie en zes jaar. De derde kolom komt boven de grens van het station.', 'Three columns of four layers, now and in three and six years. The third column goes above the station’s limit.'),
    draw: {
      columns: ['2027', '2030', '2033'],
      layers: [
        { name: L('gemeten piek', 'measured peak'), values: [22, 22, 22] },
        { name: L('toegezegde capaciteit', 'promised capacity'), values: [0, 3, 4] },
        { name: L('autonome groei', 'autonomous growth'), values: [0, 1, 2] },
        { name: L('groei uit scenario’s', 'growth from scenarios'), values: [0, 2, 5] },
      ],
      limit: 30, limitName: L('grens', 'limit'), unit: 'MVA', y: L('piek van het station', 'peak of the station'),
    },
    parts: [
      P('Gemeten piek', 'Measured peak', 'De hoogste piek van het station die echt gemeten is, omgerekend naar een normale winter.', 'The highest peak of the station that was really measured, converted to a normal winter.'),
      P('Toegezegde capaciteit', 'Promised capacity', 'Dit is beloofd aan klanten die nog aan het bouwen zijn. Zij gebruiken het pas later.', 'This was promised to customers who are still building. They will use it only later.'),
      P('Autonome groei', 'Autonomous growth', 'Bestaande klanten gebruiken elk jaar een beetje meer dan het jaar ervoor.', 'Existing customers use a little more every year than the year before.'),
      P('Groei uit scenario’s', 'Growth from scenarios', 'Een verwachting: hoeveel warmtepompen, laadpalen en zonnepanelen er per wijk bij komen.', 'An expectation: how many heat pumps, chargers and solar panels each district will add.'),
    ],
    work: L('Een planner zegt dat het station in 2033 op 33 MVA komt, boven de grens van 30. Jij vraagt welk deel gemeten is. Hier is dat 22 MVA; de rest is belofte of verwachting.', 'A planner says the station reaches 33 MVA in 2033, above the limit of 30. You ask which part was measured. Here that is 22 MVA; the rest is promise or expectation.'),
  },

  'eng.gridplanning.criteria.checks': {
    shape: 'cablechecks',
    name: L('Vier toetsen op één kabel', 'Four checks on one cable'),
    own: true,
    alt: L('Een kabel van station naar de laatste woning, met genummerd waar elke toets kijkt. Een gestippelde tweede weg is de reserve.', 'A cable from station to the last home, numbered where each check looks. A dashed second route is the reserve.'),
    draw: {
      station: L('station', 'station'), far: L('laatste woning', 'last home'),
      thermal: L('Thermisch', 'Thermal'), voltage: L('Spanning', 'Voltage'),
      short: L('Kortsluiting', 'Short circuit'), reserve: L('Reserve', 'Reserve'),
    },
    parts: [
      P('1. Thermisch', '1. Thermal', 'Aan het begin loopt de stroom voor alle woningen. Daar wordt de kabel het warmst.', 'At the start runs the current for all the homes. That is where the cable gets warmest.'),
      P('2. Spanning', '2. Voltage', 'Elke meter kabel kost een beetje spanning. De laatste woning krijgt dus de laagste.', 'Every metre of cable costs a little voltage. So the last home gets the lowest.'),
      P('3. Kortsluiting', '3. Short circuit', 'Bij het station moet de apparatuur die enorme stroom aankunnen. Achteraan kan hij juist te klein zijn.', 'At the station the equipment must withstand that huge current. At the end it may be too small.'),
      P('4. Reserve', '4. Reserve', 'Valt de kabel uit, dan neemt de gestippelde lijn het over. De meeste straatkabels hebben die niet.', 'If the cable fails, the dashed line takes over. Most street cables do not have one.'),
    ],
    work: L('Iemand wil een zwaardere trafo in een oud station zetten. Jij vraagt of de oude schakelaars de grotere kortsluitstroom aankunnen.', 'Someone wants to put a bigger transformer in an old station. You ask whether the old switches can take the larger short-circuit current.'),
  },

  'eng.gridplanning.investment.noregret': {
    shape: 'roads',
    name: L('No-regretstap', 'No-regret step'),
    // Empty ducts laid for later power cables while the street is open: Greater London Authority, Byng Street case study,
    // https://www.london.gov.uk/sites/default/files/2023-01/Future%20proofing%20streetwork%20-%20Byng%20Street%20case%20study.pdf
    own: true,
    alt: L('Vanaf nu één gedeeld eerste stuk: een lege buis leggen. Daarna drie wegen: snelle, verwachte en trage groei. Alle drie komen bij de extra kabel.', 'From now one shared first stretch: laying an empty duct. Then three roads: fast, expected and slow growth. All three arrive at the extra cable.'),
    draw: {
      now: L('nu', 'now'), first: L('een lege buis', 'an empty duct'), goal: L('de extra kabel', 'the extra cable'),
      roads: [
        { when: L('snelle groei', 'fast growth'), then: L('volgend jaar', 'next year') },
        { when: L('verwachte groei', 'expected growth'), then: L('over 5 jaar', 'in 5 years') },
        { when: L('trage groei', 'slow growth'), then: L('over 15 jaar', 'in 15 years') },
      ],
    },
    parts: [
      P('Nu', 'Now', 'De straat ligt toch open. Je legt er meteen een lege buis in voor de extra kabel.', 'The street is open anyway. You lay an empty duct in it at once for the extra cable.'),
      P('Drie wegen', 'Three roads', 'Bij snelle groei is de kabel volgend jaar nodig, bij verwachte groei over 5 jaar.', 'With fast growth the cable is needed next year, with expected growth in 5 years.'),
      P('Geen spijt', 'No regret', 'Ook bij trage groei, over 15 jaar, komt de buis van pas. De straat hoeft niet opnieuw open.', 'With slow growth, in 15 years, the duct is still useful. No digging up the street again.'),
      P('Voorwaarde', 'Condition', 'Een stap is pas no-regret als hij zich in elk scenario terugbetaalt, ook bij trage groei.', 'A step is only no-regret if it pays off in every scenario, slow growth included.'),
    ],
    work: L('Iemand stelt voor nu al een derde trafo te bestellen. Jij vraagt of die trafo ook nodig is als de vraag traag groeit.', 'Someone proposes ordering a third transformer now. You ask whether that transformer is also needed if demand grows slowly.'),
  },

  'eng.gridplanning.deferral.cost': {
    shape: 'overload',
    name: L('Uitstel tegen flexkosten', 'Deferral against flex costs'),
    own: true,
    alt: L('Vijf jaar flexkosten die stijgen, met een streep op wat een jaar uitstel oplevert. Vanaf jaar 4 steken de staven erboven uit.', 'Five years of rising flex costs, with a line at what a year of deferral yields. From year 4 the bars rise above it.'),
    draw: {
      hours: [60, 100, 150, 270, 360], available: 200, unit: L('k€', 'k€'), week: L('jaar', 'year'),
      line: L('waarde van uitstel', 'deferral value'), over: L('meer dan uitstel', 'more than deferral'),
    },
    parts: [
      P('De streep', 'The line', 'De waarde van uitstel: 4 miljoen euro een jaar later uitgeven scheelt bij 5% rente 200.000 euro.', 'The deferral value: spending 4 million euros a year later saves 200,000 euros at 5% interest.'),
      P('De staven', 'The bars', 'Zoveel kost flex in dat jaar, in duizenden euro’s (k€). Gekleurd is meer dan uitstel oplevert.', 'What flex costs in that year, in thousands of euros (k€). Coloured is more than deferral yields.'),
      P('Omslagjaar', 'Break-even year', 'Hier is dat jaar 4. Voordat dat jaar begint, moet de verzwaring klaar zijn.', 'Here that is year 4. The reinforcement must be ready before that year begins.'),
    ],
    work: L('Vraag in welk jaar de staven boven de streep komen en tel de bouwtijd terug. Duurt de aanleg twee jaar en is jaar 4 de omslag, dan start je begin jaar 2.', 'Ask in which year the bars pass the line, and count back the build time. If building takes two years and year 4 is break-even, you start at the beginning of year 2.'),
  },
};
