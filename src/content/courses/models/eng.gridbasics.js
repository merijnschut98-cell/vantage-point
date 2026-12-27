// Model cards of eng.gridbasics (the grid): the picture that belongs to a model a lesson explains (src/ui/modelcard.js).
// Loaded with the lesson. source: the page for the form or the figures, opened on 27 December 2026, not shown in the app.
// The numbers in the drawings are ours, except the voltage band of 207 to 253 V.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridbasics.basics.push': {
    shape: 'water',
    name: L('Het waterplaatje', 'The water picture'),
    // https://en.wikipedia.org/wiki/Hydraulic_analogy : pressure and voltage, flow and current, and where it fails
    source: 'https://en.wikipedia.org/wiki/Hydraulic_analogy',
    by: L('Een oude schoolvergelijking, zonder vaste bedenker', 'An old school comparison, no single author'),
    alt: L('Water in een rondje: een pomp duwt, water stroomt door de buis en draait een rad. Zo horen spanning, stroom en vermogen bij elkaar.', 'Water going round: a pump pushes, water flows through the pipe and turns a wheel. That is how voltage, current and power belong together.'),
    draw: {
      voltage: { name: L('spanning', 'voltage'), note: L('de druk', 'the pressure') },
      current: { name: L('stroom', 'current'), note: L('hoeveel er stroomt', 'how much flows') },
      power: { name: L('vermogen', 'power'), note: L('hoe snel het rad werkt', 'how fast the wheel works') },
      loop: L('de weg terug', 'the way back'),
      formula: L('vermogen is spanning maal stroom', 'power is voltage times current'),
    },
    parts: [
      P('Pomp en buis', 'Pump and pipe', 'De pomp geeft de druk: dat is de spanning. Hoeveel er stroomt, is de stroom.', 'The pump gives the pressure: that is the voltage. How much flows is the current.'),
      P('Het rad', 'The wheel', 'Hoe snel het rad werkt, is het vermogen. Vermogen is spanning maal stroom.', 'How fast the wheel works is the power. Power is voltage times current.'),
      P('Weg terug', 'Way back', 'Zonder de weg terug stroomt er niets. Daarom zitten er in elk snoer minstens twee draden.', 'Without the way back nothing flows. That is why every power cord holds at least two wires.'),
      P('Waar het niet klopt', 'Where it fails', 'Een kapotte buis lekt water. Een kapotte draad ziet er rustig uit, maar aanraken is levensgevaarlijk.', 'A broken pipe leaks water. A broken wire looks calm, but touching it can kill you.'),
    ],
    work: L('In een kantoor valt de stroom uit zodra twee waterkokers aan staan. Jij legt uit: de druk is gelijk gebleven, maar er stroomt twee keer zoveel, en daarom schakelt de zekering uit.', 'In an office the power goes off as soon as two kettles are on. You explain: the pressure stayed the same, but twice as much flows, and that is why the fuse switches off.'),
  },

  'eng.gridbasics.load.simul': {
    shape: 'peaks',
    name: L('Pieken die elkaar missen', 'Peaks that miss each other'),
    // Our own picture. The word for it: https://en.wikipedia.org/wiki/Diversity_factor
    own: true,
    alt: L('Tien kleine pieken van woningen op verschillende tijden. De lijn van hun som blijft ver onder de stippellijn voor alle pieken tegelijk.', 'Ten small peaks of homes at different times. The line of their sum stays far below the dashed line for all peaks at once.'),
    draw: {
      times: [17.3, 17.7, 18, 18.2, 18.5, 18.8, 19.2, 19.8, 20.6, 21.7], peak: 4, spread: 0.4, from: 16, to: 24,
      all: L('alle tien tegelijk', 'all ten at once'), sum: L('samen', 'together'), each: L('tien woningen, elk met een eigen piek', 'ten homes, each with its own peak'),
    },
    parts: [
      P('Tien woningen', 'Ten homes', 'Dit zijn tien woningen, elk met een eigen piek. De een kookt eerder dan de ander.', 'These are ten homes, each with its own peak. One household cooks earlier than another.'),
      P('Samen', 'Together', 'De dikke lijn telt op elk tijdstip alles op. Dit moet de straatkabel echt dragen.', 'The thick line adds everything up at each time. The street cable really has to carry this.'),
      P('Alle tien tegelijk', 'All ten at once', 'Zo hoog wordt het met alle tien tegelijk. “Samen” gedeeld door deze lijn is de gelijktijdigheid.', 'It gets this high with all ten at once. “Together” divided by this line is the simultaneity.'),
    ],
    work: L('Een garage wil drie laadpalen. Jij vraagt niet alleen wat elke paal kan, maar ook wanneer de auto’s er staan. Zo weet je welke pieken samenvallen.', 'A garage wants three charge points. You ask not only what each one can draw, but also when the cars are there. Then you know which peaks fall together.'),
  },

  'eng.gridbasics.contract.link': {
    shape: 'link',
    name: L('Aansluiting en transportrecht', 'Connection and transport right'),
    // Our own picture: the slip road and the motorway of the lesson.
    own: true,
    alt: L('Een brede afrit van een bedrijf naar de snelweg. Binnen die afrit ligt een smallere gekleurde baan: het GTV.', 'A wide slip road from a company to the motorway. Inside it lies a narrower coloured lane: the CTC.'),
    draw: {
      connection: 2000, contract: 1200,
      grid: L('snelweg', 'motorway'), lane: L('GTV', 'CTC'), site: L('het bedrijf', 'the company'), road: L('aansluiting', 'connection'),
    },
    parts: [
      P('Aansluiting', 'Connection', 'De hele breedte is de afrit: kabel, schakelaars en meter. Die kunnen hier samen 2.000 kVA dragen.', 'The full width is the slip road: cable, switchgear and meter. Here they can carry 2,000 kVA together.'),
      P('Het GTV', 'The CTC', 'Het gecontracteerd transportvermogen: zoveel mag het bedrijf tegelijk gebruiken, hier 1.200 kW.', 'The contracted transport capacity: this much the company may use at once, here 1,200 kW.'),
      P('De rest', 'The rest', 'De kabel kan meer, maar het bedrijf mag dat stuk niet gebruiken. Het net erachter is misschien vol.', 'The cable can carry more, but the company may not use it. The grid behind may be full.'),
    ],
    work: L('Bij een kick-off zegt iemand: “Wij hebben 2.000.” Jij vraagt welk getal dat is: de kVA van de aansluiting of de kW van het GTV. Beide staan in het contract met de netbeheerder.', 'At a kick-off someone says: “We have 2,000.” You ask which number that is: the kVA of the connection or the kW of the CTC. Both are in the contract with the grid operator.'),
  },

  'eng.gridbasics.voltage.rise': {
    shape: 'feeder',
    name: L('De spanning langs een straatkabel', 'The voltage along a feeder'),
    // https://www.enexis.nl/-/media/enexis-nl/pdf-documents/spanningskwaliteit/langzame-spanningsvariatie.pdf :
    // 230 V plus or minus 10 percent, 207 to 253 V, ten-minute means, the Netcode elektriciteit. The curve is ours:
    // homes spread evenly along the cable.
    source: 'https://www.enexis.nl/-/media/enexis-nl/pdf-documents/spanningskwaliteit/langzame-spanningsvariatie.pdf',
    by: L('De band volgt uit de Nederlandse netregels', 'The band follows from the Dutch grid rules'),
    alt: L('Vanaf 234 volt bij het netstation loopt de ene lijn op tot 249 volt en zakt de andere tot 216 volt, binnen de spanningsband.', 'From 234 volts at the substation one line rises to 249 volts and the other falls to 216 volts, inside the voltage band.'),
    draw: {
      start: 234, rise: 15, drop: 18, low: 207, high: 253,
      summer: L('zonnige middag', 'sunny afternoon'), winter: L('winteravond', 'winter evening'), band: L('spanningsband', 'voltage band'),
      station: L('netstation', 'substation'), last: L('laatste woning', 'last home'),
    },
    parts: [
      P('Spanningsband', 'Voltage band', 'Bij de klant hoort de spanning tussen 207 en 253 volt te blijven.', 'At the customer the voltage should stay between 207 and 253 volts.'),
      P('Winteravond', 'Winter evening', 'Huizen vragen veel stroom, dus de spanning zakt onderweg. Bij de laatste woning is ze het laagst.', 'Homes draw a lot of current, so the voltage falls. At the last home it is lowest.'),
      P('Zonnige middag', 'Sunny afternoon', 'Zonnedaken sturen stroom terug, dus de spanning loopt op. Bij de laatste woning is ze het hoogst.', 'Solar roofs send current back, so the voltage climbs. At the last home it is highest.'),
    ],
    work: L('Een netontwerper wil de spanning bij het netstation 5 volt lager zetten. Jij wijst op de onderste lijn en vraagt: houdt de laatste woning op een winteravond dan nog 207 volt over?', 'A grid designer wants to set the voltage at the substation 5 volts lower. You point at the bottom line and ask: does the last home still keep 207 volts on a winter evening?'),
  },

  'eng.gridbasics.profile.curve': {
    shape: 'duration',
    name: L('De belastingduurkromme', 'The load duration curve'),
    // https://en.wikipedia.org/wiki/Load_duration_curve
    source: 'https://en.wikipedia.org/wiki/Load_duration_curve',
    by: L('Uit de elektriciteitswereld, zonder vaste bedenker', 'From the power industry, no single author'),
    alt: L('Een lijn die alle kwartieren van een jaar van hoog naar laag toont. Het stuk boven de grens van het station is gekleurd.', 'A line showing all quarter-hours of a year from high to low. The part above the limit of the station is coloured.'),
    draw: {
      values: [36, 33.5, 31.5, 30.5, 28, 26.5, 25, 24, 23, 22.5, 21.5, 21, 20, 19.5, 19, 18, 17.5, 17, 16, 15, 14, 13, 11.5, 10],
      limit: 30,
      y: L('belasting', 'load'), x: L('alle kwartieren, van hoog naar laag', 'all quarter-hours, high to low'), limitName: L('grens', 'limit'),
      far: L('hoe ver', 'how far over'), long: L('hoeveel uur', 'how many hours'),
    },
    parts: [
      P('Van hoog naar laag', 'High to low', 'Hier staan alle kwartieren, van hoog naar laag: links het drukste van het jaar, rechts het rustigste.', 'Here are all quarter-hours, high to low: the busiest on the left, the quietest on the right.'),
      P('De grens', 'The limit', 'De liggende lijn is wat het station aankan. In het gekleurde stuk zat het te vol.', 'The flat line is what the station can handle. In the coloured part it was too full.'),
      P('Breed en hoog', 'Wide and high', 'De breedte van dat stuk is de tijd. De hoogte is hoe ver het erboven kwam.', 'The width of that part is the time. The height is how far it went over.'),
    ],
    work: L('Een collega zegt dat station West vol is. Jij vraagt om de kromme, want een smalle punt vraagt iets anders dan een breed blok.', 'A colleague says station West is full. You ask for the curve, because a narrow tip needs something else than a wide block.'),
  },

  'eng.gridbasics.balance.frequency': {
    shape: 'hertz',
    name: L('Balans en 50 hertz', 'Balance and 50 hertz'),
    // https://en.wikipedia.org/wiki/Utility_frequency : too much load and the frequency falls, too much power and it rises
    source: 'https://en.wikipedia.org/wiki/Utility_frequency',
    by: L('Natuurkunde van het elektriciteitsnet', 'Physics of the power grid'),
    alt: L('Drie weegschalen. Meer verbruik dan productie geeft 49,95 hertz, gelijk geeft 50 hertz, meer productie geeft 50,05 hertz.', 'Three balances. More use than production gives 49.95 hertz, equal gives 50 hertz, more production gives 50.05 hertz.'),
    draw: {
      use: L('verbruik', 'use'), make: L('productie', 'production'),
      states: [
        { use: 105, make: 100, hz: 49.95, note: L('zakt', 'falls') },
        { use: 100, make: 100, hz: 50, note: L('in balans', 'in balance') },
        { use: 95, make: 100, hz: 50.05, note: L('stijgt', 'rises') },
      ],
    },
    parts: [
      P('In balans', 'In balance', 'Er wordt evenveel stroom gemaakt als gebruikt. Dan blijft de frequentie 50 hertz.', 'As much power is made as is used. Then the frequency stays at 50 hertz.'),
      P('Zakt', 'Falls', 'Het verbruik weegt zwaarder. De generatoren in de centrales krijgen het zwaar en draaien iets langzamer.', 'Use weighs more. The generators in the power plants have to work harder and turn a little slower.'),
      P('Stijgt', 'Rises', 'De productie weegt zwaarder. De generatoren hebben het lichter en draaien iets sneller.', 'Production weighs more. The generators have it easier and turn a little faster.'),
    ],
    work: L('Een leverancier zegt dat zijn batterij op de frequentie reageert. Jij vraagt wat hij bij 50,05 hertz doet. Hij hoort dan te laden, want er is te veel productie.', 'A supplier says his battery responds to the frequency. You ask what it does at 50.05 hertz. It should then charge, because there is too much production.'),
  },
};
