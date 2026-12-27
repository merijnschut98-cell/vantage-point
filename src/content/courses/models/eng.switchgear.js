// Model cards of eng.switchgear: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.switchgear.safety.rules': {
    shape: 'steps',
    name: L('De vijf veiligheidsregels', 'The five safety rules'),
    // The page lists the five rules in this order and names DIN EN 50110-1; the standard itself was not opened.
    source: 'https://www.dehn-international.com/en/work-according-five-safety-rules',
    by: L('Uit de Europese norm EN 50110', 'From the European standard EN 50110'),
    alt: L('Vijf stappen onder elkaar in vaste volgorde: vrijschakelen, beveiligen, meten, aarden en kortsluiten, afschermen.', 'Five steps in a fixed order: disconnect, secure, verify, earth and short-circuit, protect.'),
    draw: {
      steps: [
        { label: L('Vrijschakelen', 'Disconnect'), ask: L('aan alle kanten waar spanning vandaan kan komen', 'on all sides power can come from') },
        { label: L('Beveiligen', 'Secure'), ask: L('tegen herinschakelen, met een slot en een label', 'against reconnection, with a lock and a tag') },
        { label: L('Meten', 'Verify'), ask: L('spanningsloosheid vaststellen, met een spanningzoeker', 'that it is dead, with a tester') },
        { label: L('Aarden en kortsluiten', 'Earth and short-circuit'), ask: L('alle aders aan elkaar en aan de aarde', 'all phases to each other and to earth') },
        { label: L('Afschermen', 'Protect'), ask: L('delen in de buurt die nog onder spanning staan', 'against adjacent live parts') },
      ],
    },
    parts: [
      P('Wie', 'Who', 'Alleen opgeleide mensen met een schriftelijke aanwijzing van hun werkgever. De regels kennen is niet genoeg.', 'Only trained people whom their employer has appointed in writing. Knowing the rules is not enough.'),
      P('Meten', 'Verify', 'De monteur test zijn spanningzoeker vlak ervoor en erna. Een kapotte tester meldt ook geen spanning.', 'The technician tests his tester just before and after. A broken one shows no voltage either.'),
      P('Aarden en kortsluiten', 'Earth and short-circuit', 'De monteur legt alle aders aan elkaar en aan de aarde. Vóór het meten is dat levensgevaarlijk.', 'The technician joins all phases to each other and to earth. Before verifying, that is life-threatening.'),
      P('Jij', 'You', 'Als consultant ben je een leek. Je kijkt en je vraagt, en je raakt niets aan.', 'As a consultant you are a layperson. You look and you ask, and you touch nothing.'),
    ],
    work: L('Je loopt mee en ziet naast de werkplek een open kast zonder afscherming. Je blijft op afstand, raakt niets aan en meldt het direct aan de werkverantwoordelijke, die de klus leidt.', 'You walk along and see an open cubicle beside the work spot, without a screen. You keep your distance, touch nothing and tell the person in charge of the job at once.'),
  },

  'eng.switchgear.interruption.dc': {
    shape: 'offsetwave',
    name: L('Verschoven kortsluitstroom', 'Shifted fault current'),
    // Equations, the 45 ms time constant and the factor 2.5: Schneider Electric Cahier Technique 193 (S. Théoleyre), a copy.
    own: true,
    alt: L('Twee golven van 50 Hz. De verschoven golf heeft een hogere eerste piek en gaat later voor het eerst door nul.', 'Two waves of 50 Hz. The shifted wave has a higher first peak and crosses zero for the first time later.'),
    draw: {
      tau: 45, y: L('stroom', 'current'), peak: L('piek', 'peak'),
      steady: L('zonder verschuiving', 'without a shift'), shifted: L('met DC-component', 'with a DC component'),
      shift: L('DC-component', 'DC component'), zero: L('nuldoorgang', 'current zero'),
    },
    parts: [
      P('Zonder verschuiving', 'Without a shift', 'Begint de fout op een gunstig moment, dan zwaait de stroom even ver naar beide kanten.', 'If the fault starts at a lucky moment, the current swings equally far to both sides.'),
      P('Met DC-component', 'With a DC component', 'Op een ongunstig moment begint de hele golf verschoven. Binnen tientallen milliseconden trekt hij recht.', 'At an unlucky moment the whole wave starts out shifted. Within tens of milliseconds it straightens.'),
      P('2,5×', '2.5×', 'De eerste piek is zo’n 2,5 keer de foutstroom die een meter daarna aanwijst.', 'The first peak is about 2.5 times the fault current that a meter shows afterwards.'),
      P('Nuldoorgang', 'Current zero', 'De vlamboog kan alleen doven als de stroom nul is. Door de verschuiving komt dat moment later.', 'The arc can only go out when the current is zero. With the shift that moment comes later.'),
    ],
    work: L('Op de typeplaat van een schakelaar staat 16 kA, met een piek van 40 kA. Dat is die factor 2,5. Vraag de engineer of de berekende piek op deze plek daaronder blijft.', 'The nameplate of a breaker says 16 kA, with a peak of 40 kA. That is this factor 2.5. Ask the engineer whether the calculated peak at this spot stays below it.'),
  },

  'eng.switchgear.substation.tripcircuit': {
    shape: 'tripchain',
    name: L('Het uitschakelcircuit', 'The trip circuit'),
    own: true,
    alt: L('Kring van batterij, open relaiscontact en uitschakelspoel. Een bewaking laat een klein stroompje om het contact heen door de spoel lopen.', 'Loop of battery, open relay contact and trip coil. A supervision lets a small current pass around the contact through the coil.'),
    draw: {
      battery: L('stationsbatterij', 'station battery'), contact: L('relaiscontact', 'relay contact'),
      coil: L('uitschakelspoel', 'trip coil'), breaker: L('schakelaar', 'breaker'), watch: L('bewaking', 'supervision'), trips: L('opent', 'opens'),
      small: L('klein stroompje', 'small current'),
    },
    parts: [
      P('Relaiscontact', 'Relay contact', 'In rust staat het open. Bij een fout sluit het, en dan opent de spoel de schakelaar.', 'At rest it is open. At a fault it closes, and then the coil opens the breaker.'),
      P('Bewaking', 'Supervision', 'Zij stuurt dag en nacht een klein stroompje door de spoel, te klein om te schakelen.', 'Day and night it sends a small current through the coil, too small to switch anything.'),
      P('Wat zij ziet', 'What it sees', 'Stopt het stroompje, dan is er iets onderbroken of is de voeding weg. Er komt een alarm.', 'If the small current stops, something is broken or the supply is gone. An alarm is raised.'),
      P('Wat zij niet ziet', 'What it misses', 'Een schakelaar die mechanisch vastzit, of een relais dat de fout niet herkent. Dat moet je apart testen.', 'A breaker that is mechanically stuck, or a relay that misses the fault. Those need separate tests.'),
    ],
    work: L('Vraag wie het alarm van dit circuit ziet en hoe snel een bevoegde monteur gaat kijken. Tot die tijd gaat deze schakelaar bij een fout misschien niet open.', 'Ask who sees the alarm from this circuit and how soon an authorised technician goes to look. Until then this breaker may not open at a fault.'),
  },
};
