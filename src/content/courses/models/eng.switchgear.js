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
    alt: L('Vijf stappen onder elkaar in vaste volgorde: vrijschakelen, vergrendelen, meten, aarden en kortsluiten, afschermen.', 'Five steps in a fixed order: disconnect, secure, verify dead, earth and short-circuit, screen off.'),
    draw: {
      steps: [
        { label: L('Vrijschakelen', 'Disconnect'), ask: L('aan alle kanten waar spanning vandaan kan komen', 'on all sides power can come from') },
        { label: L('Beveiligen', 'Secure'), ask: L('met een slot en een label', 'with a lock and a tag') },
        { label: L('Vaststellen', 'Verify'), ask: L('met een spanningzoeker', 'with a tester') },
        { label: L('Aarden en kortsluiten', 'Earth and short-circuit'), ask: L('zodat spanning wegloopt', 'so voltage drains away') },
        { label: L('Afschermen', 'Protect'), ask: L('delen in de buurt die nog onder spanning staan', 'against adjacent live parts') },
      ],
    },
    parts: [
      P('Wie dit doet', 'Who does this', 'Alleen opgeleide mensen met een schriftelijke aanwijzing. De regels kennen is niet genoeg.', 'Only trained people appointed in writing. Knowing the rules does not make you allowed.'),
      P('Volgorde', 'Order', 'Eerst toon je aan dat er geen spanning is, en pas daarna mag de aarding erop.', 'First you prove there is no voltage, and only then may the earth go on.'),
      P('Aarden', 'Earthing', 'Je doet aan aarden en kortsluiten zodat spanning wegloopt als die toch terugkomt.', 'You earth and short-circuit so voltage drains away if it does come back.'),
      P('Waarom', 'Why', 'Elke regel sluit een ander gat. Sla je er een over, dan blijft dat gat open.', 'Each rule closes a different gap. If you skip one, that gap stays open.'),
      P('Jij', 'You', 'Als consultant ben je een leek: je kijkt en vraagt, en je raakt niets aan.', 'As a consultant you are a layperson: you look and ask, and you touch nothing.'),
    ],
    work: L('Op locatie zie je een uitgezette schakelaar zonder slot en label. Jij doet er zelf niets aan en meldt het direct bij wie het werk leidt.', 'On site you see a switch turned off without lock or tag. You do nothing to it yourself and report it at once to whoever leads the work.'),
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
      P('Met DC-component', 'With a DC component', 'Begint de fout ongunstig, dan schuift de golf omhoog en wordt de eerste piek veel hoger.', 'A fault at a bad moment pushes the wave up, so the first peak gets much higher.'),
      P('2,5 keer', '2.5 times', 'De eerste piek is zo’n 2,5 keer de stroom die de meter later blijft aanwijzen.', 'The first peak is about 2.5 times the current the meter goes on showing later.'),
      P('Nuldoorgang', 'Current zero', 'De boog kan alleen bij nul doven, en verschoven komt die eerste nul later.', 'The arc can only go out at zero, and with a shift that first zero comes later.'),
    ],
    work: L('Op de typeplaat staat 16 kA, met een piek van 40 kA: dat is de factor 2,5. Vraag of de berekende piek daaronder blijft.', 'The nameplate says 16 kA with a peak of 40 kA: that is the factor 2.5. Ask whether the calculated peak stays below it.'),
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
      P('Relaiscontact', 'Relay contact', 'Het staat open. Bij een fout sluit het, en de spoel opent de schakelaar.', 'It is open. At a fault it closes, and the coil opens the breaker.'),
      P('Bewaking', 'Supervision', 'Zij stuurt een stroompje door de spoel dat veel te klein is om te schakelen.', 'It sends a current through the coil that is far too small to switch anything.'),
      P('Onderbreking', 'Break', 'Breekt een draad of de spoel, dan stopt dat stroompje en komt er een alarm.', 'If a wire or the coil breaks, that current stops and an alarm is raised.'),
      P('Zonder alarm', 'Without an alarm', 'Dan merk je niets tot de kortsluiting, en schakelt de beveiliging hogerop veel meer af.', 'Then you notice nothing until the short circuit, and protection higher up switches off far more.'),
    ],
    work: L('Vraag wie een alarm van dit circuit ziet en hoe snel er een bevoegde monteur gaat kijken. Tot die tijd kan die schakelaar niet openen.', 'Ask who sees an alarm from this circuit and how soon a qualified technician goes to look. Until then that breaker may not open.'),
  },
};
