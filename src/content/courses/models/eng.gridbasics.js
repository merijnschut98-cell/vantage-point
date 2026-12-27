// Model cards of eng.gridbasics (the grid): the picture that belongs to a model a lesson explains (src/ui/modelcard.js).
// Loaded with the lesson. source: the page for the form or the figures, opened on 27 December 2026, not shown in the app.
// The numbers in the drawings are ours, except the voltage band of 207 to 253 V.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridbasics.basics.kwh': {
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
      P('De pomp', 'The pump', 'Hij geeft de druk, en dat is de spanning. In een stopcontact is die 230 volt.', 'It gives the pressure, which is the voltage. In a socket that is 230 volts.'),
      P('De buis', 'The pipe', 'Hoeveel er stroomt, is de stroom in ampère. Onderaan loopt de weg terug naar de pomp.', 'How much flows is the current, in amperes. Below runs the way back to the pump.'),
      P('Het rad', 'The wheel', 'Het laat zien hoe snel het rad werkt. Vermogen is spanning maal stroom, in watt.', 'It shows how fast the wheel works. Power is voltage times current, in watts.'),
      P('Waar het plaatje stopt', 'Where the picture stops', 'In het net gaat stroom heen en weer. Een kapotte draad lekt niets, maar is wel gevaarlijk.', 'On the grid current moves to and fro. A broken wire leaks nothing, yet it is dangerous.'),
    ],
    work: L('De stroom valt uit als een collega twee waterkokers tegelijk aanzet. Jij legt uit dat de buis te veel moet doorlaten, en vraagt wat er nog meer op die groep zit.', 'The power cuts out when a colleague switches on two kettles at once. You explain that the pipe has to carry too much, and ask what else is on that circuit.'),
  },

  'eng.gridbasics.load.heatpump': {
    shape: 'peaks',
    name: L('Pieken die elkaar missen', 'Peaks that miss each other'),
    // Our own picture. The word for it: https://en.wikipedia.org/wiki/Diversity_factor
    own: true,
    alt: L('Tien kleine pieken van woningen op verschillende tijden. De lijn van hun som blijft ver onder de stippellijn voor alle pieken tegelijk.', 'Ten small peaks of homes at different times. The line of their sum stays far below the dashed line for all peaks at once.'),
    draw: {
      times: [17.2, 17.7, 18.1, 18.4, 18.9, 19.4, 19.9, 20.6, 21.3, 22.2], peak: 4, spread: 0.35, from: 16, to: 24,
      all: L('alle tien tegelijk', 'all ten at once'), sum: L('samen', 'together'), each: L('tien woningen, elk met een eigen piek', 'ten homes, each with its own peak'),
    },
    parts: [
      P('Tien woningen', 'Ten homes', 'Het zijn tien woningen, elk met een eigen piek. De een kookt eerder dan de ander.', 'These are ten homes, each with its own peak. One cooks earlier than another.'),
      P('Samen', 'Together', 'Dit is wat de straatkabel voelt. Op zijn hoogst is het veel minder dan alle losse pieken opgeteld.', 'This is what the street cable feels. It stays far below all single peaks added up.'),
      P('De stippellijn', 'The dashed line', 'Zo hoog zou de lijn komen met alle tien tegelijk op hun top.', 'The line would climb this high with all ten at once at their top.'),
    ],
    work: L('Een garage wil drie laadpalen. Jij vraagt niet alleen wat elke paal kan, maar ook wanneer de auto’s er staan. Zo weet je welke pieken samenvallen.', 'A garage wants three charge points. You ask not only what each one can draw, but also when the cars are there. Then you know which peaks fall together.'),
  },

  'eng.gridbasics.contract.tariff': {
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
      P('De afrit', 'The slip road', 'Dit zijn kabel, schakelaars en meter. Samen kunnen ze in dit voorbeeld 2.000 kVA dragen.', 'This is cable, switchgear and meter. Together they can carry 2,000 kVA in this example.'),
      P('Het GTV', 'The CTC', 'De gekleurde baan is wat het bedrijf volgens contract mag gebruiken, hier 1.200 kW.', 'The coloured lane is what the company may use under its contract, here 1,200 kW.'),
      P('De rest', 'The rest', 'Naast de baan ligt wel kabel, maar daar heeft het bedrijf geen recht op.', 'Beside the lane there is cable, but the company has no right to use it.'),
    ],
    work: L('Een koelhuis plant een tweede hal en zegt dat de kabel dik genoeg is. Jij vraagt wat er in het contract staat, en of de netbeheerder meer wil toezeggen.', 'A cold store plans a second hall and says the cable is thick enough. You ask what the contract says, and whether the grid operator will promise more.'),
  },

  'eng.gridbasics.voltage.field': {
    shape: 'feeder',
    name: L('De spanning langs een straatkabel', 'The voltage along a feeder'),
    // https://www.enexis.nl/-/media/enexis-nl/pdf-documents/spanningskwaliteit/langzame-spanningsvariatie.pdf :
    // 230 V plus or minus 10 percent, 207 to 253 V, ten-minute means, the Netcode elektriciteit. The curve is ours:
    // homes spread evenly along the cable.
    source: 'https://www.enexis.nl/-/media/enexis-nl/pdf-documents/spanningskwaliteit/langzame-spanningsvariatie.pdf',
    by: L('De band komt uit de Netcode elektriciteit', 'The band comes from the Dutch grid code'),
    alt: L('Vanaf 234 volt bij het netstation loopt de ene lijn op tot 249 volt en zakt de andere tot 216 volt, binnen de spanningsband.', 'From 234 volts at the substation one line rises to 249 volts and the other falls to 216 volts, inside the voltage band.'),
    draw: {
      start: 234, rise: 15, drop: 18, low: 207, high: 253,
      summer: L('zonnige middag', 'sunny afternoon'), winter: L('winteravond', 'winter evening'), band: L('spanningsband', 'voltage band'),
      station: L('netstation', 'substation'), last: L('laatste woning', 'last home'),
    },
    parts: [
      P('Spanningsband', 'Voltage band', 'Bij elke klant hoort de spanning tussen 207 en 253 volt te blijven, gemeten over tien minuten.', 'At every customer the voltage should stay between 207 and 253 volts, measured over ten minutes.'),
      P('Winteravond', 'Winter evening', 'De huizen vragen veel stroom. Daardoor zakt de spanning, en aan het eind is ze het laagst.', 'The homes draw a lot of current. So the voltage falls, and at the end it is lowest.'),
      P('Zonnige middag', 'Sunny afternoon', 'De daken sturen stroom terug. Daardoor loopt de spanning op, en aan het eind is ze het hoogst.', 'The roofs send current back. So the voltage climbs, and at the end it is highest.'),
      P('De bocht', 'The bend', 'Bij het netstation loopt nog alle stroom samen. Daar verandert de spanning daarom het snelst.', 'Near the substation all the current still flows together. So the voltage changes fastest there.'),
    ],
    work: L('Een bewoner vooraan zegt dat bij hem niets uitvalt, dus zal het bij de buren achteraan wel aan hun omvormer liggen. Jij legt uit waarom de plek op de kabel uitmaakt.', 'A resident near the substation says nothing trips at his house, so the neighbours at the end must have a bad inverter. You explain why the place on the cable matters.'),
  },

  'eng.gridbasics.profile.traps': {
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
      P('Van hoog naar laag', 'High to low', 'Hier staan alle kwartieren, van hoog naar laag. Wanneer iets gebeurde, zie je niet meer.', 'Here are all quarter-hours, high to low. You no longer see when something happened.'),
      P('De grens', 'The limit', 'De liggende lijn is wat het station aankan. In het gekleurde stuk zat het te vol.', 'The flat line is what the station can handle. In the coloured part it was too full.'),
      P('Breed en hoog', 'Wide and high', 'De breedte van dat stuk is de tijd. De hoogte is hoe ver het erboven kwam.', 'The width of that part is the time. The height is how far the station went over.'),
      P('Steil begin', 'Steep start', 'Gaat de lijn links steil omlaag, dan geeft maar een klein deel van de tijd het probleem.', 'If the line falls steeply on the left, only a small share of the time causes the problem.'),
    ],
    work: L('Een collega zegt dat station West vol is. Jij vraagt om de kromme en kijkt hoe breed het gekleurde stuk is, want een smalle punt vraagt iets anders dan een breed blok.', 'A colleague says station West is full. You ask for the curve and look how wide the coloured part is, because a narrow tip needs something else than a wide block.'),
  },

  'eng.gridbasics.balance.reserves': {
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
      P('In balans', 'In balance', 'Elke seconde wordt er evenveel stroom gemaakt als gebruikt. Dan blijft het 50 hertz.', 'Every second as much power is made as is used. Then it stays at 50 hertz.'),
      P('Zakt', 'Falls', 'Er is meer verbruik dan productie. De generatoren worden zwaarder belast en draaien iets langzamer.', 'There is more use than production. The generators carry more and turn a little slower.'),
      P('Stijgt', 'Rises', 'Er is meer productie dan verbruik. De generatoren draaien dan iets sneller.', 'There is more production than use. The generators then turn a little faster.'),
    ],
    work: L('Op een scherm staat 49,95 hertz en een collega vraagt of er bij jullie een kabel kapot is. Jij zegt dat het getal over het hele Europese net gaat.', 'A screen shows 49.95 hertz and a colleague asks whether one of your cables is broken. You say that the number is about the whole European grid.'),
  },
};
