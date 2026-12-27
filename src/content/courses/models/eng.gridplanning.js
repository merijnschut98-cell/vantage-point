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
    alt: L('De gelijktijdigheidsfactor daalt van 1 bij één woning naar lager bij 10 en 100 woningen, en zakt nooit onder de ondergrens.', 'The coincidence factor falls from 1 at one home to lower values at 10 and 100 homes, and never drops below the floor.'),
    draw: {
      end: 0.15, single: 6, marks: [1, 10, 100], most: 1000,
      y: L('gelijktijdigheidsfactor', 'coincidence factor'), x: L('aantal woningen', 'number of homes'),
      home: L('woning', 'home'), homes: L('woningen', 'homes'), per: L('per woning', 'per home'), floor: L('komt nooit onder', 'never goes below'),
    },
    parts: [
      P('Gelijktijdigheidsfactor', 'Coincidence factor', 'De piek van de groep, gedeeld door alle losse pieken bij elkaar opgeteld.', 'The peak of the group, divided by all the single peaks added together.'),
      P('Grotere groep', 'Bigger group', 'Hoe hoger het aantal woningen, hoe vaker een piek in andermans rustige moment valt.', 'The higher the number of homes, the more often one home’s peak falls in another’s quiet moment.'),
      P('Ondergrens', 'Floor', 'De lijn komt nooit onder dit getal, omdat er altijd een deel is dat samenvalt.', 'The line never goes below this number, because some share always happens at the same time.'),
      P('De getallen', 'The numbers', 'Ze zijn een voorbeeld voor woningen op gas. Elke netbeheerder heeft zijn eigen waarden.', 'They are an example for homes on gas. Every grid operator has its own values.'),
    ],
    work: L('Iemand gebruikt het getal per woning van een heel station voor een kort kabeltje met 8 woningen. Jij vraagt voor hoeveel woningen dat getal gemeten is.', 'Someone uses a whole station’s figure per home for a short cable with 8 homes. You ask for how many homes that figure was measured.'),
  },

  'eng.gridplanning.forecast.layers': {
    shape: 'stackline',
    name: L('Stationsprognose in lagen', 'Station forecast in layers'),
    own: true,
    alt: L('Drie kolommen uit vier lagen, nu en over drie en zes jaar. De derde kolom komt boven de grens van het station.', 'Three columns of four layers, now and in three and six years. The third column goes above the station’s limit.'),
    draw: {
      columns: [L('2027', '2027'), L('2030', '2030'), L('2033', '2033')],
      layers: [
        { name: L('gemeten piek', 'measured peak'), values: [22, 22, 22] },
        { name: L('toegezegde capaciteit', 'promised capacity'), values: [0, 3, 4] },
        { name: L('autonome groei', 'autonomous growth'), values: [0, 1, 2] },
        { name: L('groei uit scenario’s', 'growth from scenarios'), values: [0, 2, 5] },
      ],
      limit: 30, limitName: L('grens', 'limit'), unit: 'MVA', y: L('piek van het station', 'peak of the station'),
    },
    parts: [
      P('Gemeten piek', 'Measured peak', 'De piek van het station zoals gemeten, gecorrigeerd voor temperatuur en omschakelingen na storingen.', 'The peak of the station as measured, corrected for temperature and switching after faults.'),
      P('Toegezegd', 'Promised', 'De toegezegde capaciteit is beloofd aan klanten die nog aan het bouwen zijn.', 'The promised capacity is for customers who are still building.'),
      P('Autonome groei', 'Autonomous growth', 'Bestaande klanten gebruiken elk jaar een beetje meer dan het jaar ervoor.', 'Existing customers use a little more every year than the year before.'),
      P('Scenario’s', 'Scenarios', 'Dit zijn verwachtingen over warmtepompen, laadpalen en zonnepanelen per wijk.', 'These are expectations about heat pumps, chargers and solar panels per district.'),
    ],
    work: L('Een planner noemt 33 MVA in 2033. Jij vraagt welk deel al op de meter stond. Hier is dat 22 MVA; de rest moet nog komen.', 'A planner quotes 33 MVA in 2033. You ask which part has already shown on the meter. Here that is 22 MVA; the rest still has to come.'),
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
      P('Thermisch', 'Thermal', 'Wordt de kabel te warm? De eerste meters dragen de stroom voor alle woningen.', 'Does the cable get too warm? The first metres carry the current for all homes.'),
      P('Spanning', 'Voltage', 'Onderweg gaat spanning verloren. Krijgt de laatste woning nog genoeg?', 'Voltage is lost on the way. Does the last home still get enough?'),
      P('Kortsluiting', 'Short circuit', 'Bij het station kan de stroom te groot zijn, aan het eind te klein voor de zekering.', 'At the station the current can be too large, at the end too small for the fuse.'),
      P('Reserve', 'Reserve', 'Is er bij uitval een andere weg, zoals de gestippelde? Niet elk net heeft die.', 'Is there another way if it fails, like the dashed one? Not every network has one.'),
    ],
    work: L('Iemand wil een zwaardere trafo in een oud station zetten. Jij vraagt of de oude schakelaars de grotere kortsluitstroom aankunnen.', 'Someone wants to put a bigger transformer in an old station. You ask whether the old switches can take the larger short-circuit current.'),
  },

  'eng.gridplanning.investment.noregret': {
    shape: 'roads',
    name: L('No-regretstap', 'No-regret step'),
    own: true,
    alt: L('Vanaf nu één gedeeld eerste stuk, de vergunning. Daarna drie wegen: snel, verwacht en traag groeiend. Alle drie komen bij het station.', 'From now one shared first stretch, the permit. Then three roads: fast, expected and slow growth. All three arrive at the station.'),
    draw: {
      now: L('nu', 'now'), first: L('eerst de vergunning', 'the permit first'), goal: L('het station', 'the station'),
      roads: [
        { when: L('groei snel', 'fast growth'), then: L('meteen bouwen', 'build at once') },
        { when: L('groei zoals verwacht', 'growth as expected'), then: L('later bouwen', 'build later') },
        { when: L('groei traag', 'slow growth'), then: L('veel later bouwen', 'build much later') },
      ],
    },
    parts: [
      P('Gedeeld stuk', 'Shared stretch', 'Je regelt eerst de vergunning. Die heb je op elke weg nodig, dus geen spijt.', 'You arrange the permit first. You need it on every road, so you will not regret it.'),
      P('Drie wegen', 'Three roads', 'Groei snel, groei zoals verwacht of groei traag: elke weg eindigt bij het station.', 'Fast growth, growth as expected or slow growth: every road ends at the station.'),
      P('Bouwen', 'Building', 'Je kiest later tussen meteen bouwen, later bouwen en veel later bouwen.', 'You decide later whether to build at once, build later or build much later.'),
      P('Voorwaarde', 'Condition', 'Een stap is pas no-regret als hij zich in elk scenario terugbetaalt.', 'A step is only no-regret if it pays off in every scenario.'),
    ],
    work: L('Iemand stelt voor nu al een derde trafo te bestellen. Jij vraagt of die trafo ook nodig is als de vraag traag groeit.', 'Someone proposes ordering a third transformer now. You ask whether that transformer is also needed if demand grows slowly.'),
  },

  'eng.gridplanning.deferral.cost': {
    shape: 'overload',
    name: L('Uitstel tegen flexkosten', 'Deferral against flex costs'),
    own: true,
    alt: L('Vijf jaar flexkosten die stijgen, met een streep op wat een jaar uitstel oplevert. Vanaf jaar 4 steken de staven erboven uit.', 'Five years of rising flex costs, with a line at what a year of deferral yields. From year 4 the bars rise above it.'),
    draw: {
      hours: [80, 130, 190, 270, 360], available: 200, unit: L('k€', 'k€'), week: L('jaar', 'year'),
      line: L('waarde van uitstel', 'deferral value'), over: L('meer dan uitstel', 'more than deferral'),
    },
    parts: [
      P('De streep', 'The line', 'Een verzwaring van 4 miljoen euro later doen: de waarde van uitstel is 200.000 euro per jaar.', 'Doing a 4 million euro reinforcement later: the deferral value is 200,000 euros a year.'),
      P('De staven', 'The bars', 'Het gekleurde deel kost meer dan uitstel oplevert. De k€ lopen elk jaar op.', 'The coloured part costs more than deferral yields. The k€ go up every year.'),
      P('Omslagjaar', 'Break-even year', 'In jaar 4 kost flex meer dan uitstel oplevert. Dan moet de verzwaring er zijn.', 'In year 4 flex costs more than deferral yields. By then the reinforcement must be there.'),
    ],
    work: L('Vraag in welk jaar de staven boven de streep komen en tel dan de bouwtijd terug. Duurt de aanleg twee jaar, dan start je begin jaar 2.', 'Ask in which year the bars pass the line, then count back the build time. If building takes two years, you start at the beginning of year 2.'),
  },
};
