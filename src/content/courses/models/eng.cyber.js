// Model cards of eng.cyber: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. All drawings are our own.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];
const corner = (nl, en, nlAsk, enAsk) => ({ name: L(nl, en), ask: L(nlAsk, enAsk) });
const role = (nl, en, nlDoes, enDoes) => ({ name: L(nl, en), does: L(nlDoes, enDoes) });

export default {
  // Anderson report 1972, the letters CIA from Steve Lipner around 1986: https://en.wikipedia.org/wiki/Information_security
  'eng.cyber.cia.priority': {
    shape: 'triad',
    name: L('De CIA-driehoek', 'The CIA triad'),
    by: L('Het idee gaat terug tot 1972. De letters CIA worden toegeschreven aan Steve Lipner, rond 1986', 'The idea goes back to 1972. The letters CIA are attributed to Steve Lipner, around 1986'),
    source: 'https://en.wikipedia.org/wiki/Information_security',
    alt: L('Een driehoek met bovenaan beschikbaarheid, linksonder integriteit en rechtsonder vertrouwelijkheid, elk met één vraag.', 'A triangle with availability at the top, integrity bottom left and confidentiality bottom right, each with one question.'),
    draw: {
      top: corner('beschikbaarheid', 'availability', 'werkt het?', 'does it work?'),
      left: corner('integriteit', 'integrity', 'klopt het?', 'is it correct?'),
      right: corner('vertrouwelijkheid', 'confidentiality', 'wie ziet het?', 'who sees it?'),
    },
    parts: [
      P('Beschikbaarheid', 'Availability', 'De vraag is: werkt het? In de fabriek gaat dit, samen met de veiligheid, voor.', 'The question is: does it work? In the plant this comes first, together with safety.'),
      P('Integriteit', 'Integrity', 'De vraag is: klopt het? Niemand mag gegevens of instellingen ongemerkt kunnen veranderen.', 'The question is: is it correct? Nobody should be able to change data or settings unnoticed.'),
      P('Vertrouwelijkheid', 'Confidentiality', 'De vraag is: wie ziet het? Op kantoor staat dit vaak voorop.', 'The question is: who sees it? In the office this often comes first.'),
    ],
    work: L('Neem het programma dat etiketten print. Vraag de productiechef wat er gebeurt als het stilvalt, als het een verkeerde datum print en als een buitenstaander meeleest.', 'Take the program that prints labels. Ask the production manager what happens if it stops, if it prints a wrong date and if an outsider reads along.'),
  },

  // Layers: https://en.wikipedia.org/wiki/Defense_in_depth_(computing) (names the NSA for information security)
  'eng.cyber.iec62443.depth': {
    shape: 'rings',
    name: L('Gelaagde verdediging', 'Defence in depth'),
    by: L('Voor informatiebeveiliging uitgewerkt door de Amerikaanse NSA; ook de kern bij IEC 62443', 'Worked out for information security by the US NSA; also the core of IEC 62443'),
    source: 'https://en.wikipedia.org/wiki/Defense_in_depth_(computing)',
    alt: L('Ringen rond een machine, van binnen naar buiten: hardening, accounts, zones en firewalls, en een afgesloten kast.', 'Rings around a machine, from inside out: hardening, accounts, zones and firewalls, and a locked cabinet.'),
    draw: { rings: [L('machine', 'machine'), L('hardening', 'hardening'), L('accounts', 'accounts'), L('zones en firewalls', 'zones and firewalls'), L('afgesloten kast', 'locked cabinet')] },
    parts: [
      P('Afgesloten kast', 'Locked cabinet', 'Dit is de fysieke laag: wie niet bij de kast kan, kan er ook niets insteken.', 'This is the physical layer: whoever cannot reach the cabinet cannot plug anything into it.'),
      P('Zones en firewalls', 'Zones and firewalls', 'Deze ring zit in het netwerk en bepaalt welk verkeer tussen de delen van de fabriek mag.', 'This ring sits in the network and decides which traffic may pass between parts of the plant.'),
      P('Accounts', 'Accounts', 'Iedereen logt in met een eigen account, zodat je later ziet wie wat heeft gedaan.', 'Everyone logs in with an account of their own, so you can later see who did what.'),
      P('Hardening', 'Hardening', 'Je zet de diensten en usb-poorten uit die de machine niet gebruikt.', 'You switch off the services and USB ports that the machine does not use.'),
      P('Ook lagen', 'Also layers', 'Bewaking en procedures horen erbij: iemand kijkt mee, en er zijn vaste werkafspraken.', 'Monitoring and procedures count too: someone keeps watch, and there are fixed ways of working.'),
    ],
    work: L('Ga bij een verpakkingsmachine staan en loop de ringen van buiten naar binnen af. Vraag bij elke ring wie ervoor zorgt en hoe je kunt zien dat hij er echt is.', 'Stand at a packaging machine and walk the rings from outside in. Ask for each ring who looks after it and how you can see it is really there.'),
  },

  'eng.cyber.iec62443.purchase': {
    shape: 'threeroles',
    own: true,
    name: L('Drie rollen rond één installatie', 'Three roles around one installation'),
    alt: L('In het midden de installatie. Eromheen de asseteigenaar, de dienstverlener en de productleverancier, elk met wat die doet.', 'The installation in the middle. Around it the asset owner, the service provider and the product supplier, each with what it does.'),
    draw: {
      machine: L('installatie', 'installation'),
      roles: [
        role('asseteigenaar', 'asset owner', 'beveiligingsprogramma', 'security programme'),
        role('dienstverlener', 'service provider', 'bouwt en onderhoudt', 'builds and maintains'),
        role('productleverancier', 'product supplier', 'maakt componenten', 'makes components'),
      ],
    },
    parts: [
      P('Asseteigenaar', 'Asset owner', 'Dat is de fabriek zelf. Zij bezit de installatie en regelt een beveiligingsprogramma (deel 2-1).', 'That is the plant itself. It owns the installation and runs a security programme (part 2-1).'),
      P('Dienstverlener', 'Service provider', 'De integrator of het onderhoudsbedrijf bouwt en onderhoudt. Deel 2-4 zegt wat je mag eisen.', 'The integrator or maintenance firm builds and maintains. Part 2-4 says what you may require.'),
      P('Productleverancier', 'Product supplier', 'Hij maakt de PLC’s, schermen en software. De delen 4-1 en 4-2 gaan over hem.', 'This party makes the PLCs, screens and software. Parts 4-1 and 4-2 are about it.'),
    ],
    work: L('Een inkoper vraagt offertes voor een palletwikkelaar. Zet bij elke beveiligingseis een rol: doen wij dit, de integrator of de maker van de besturing?', 'A buyer asks for quotes for a pallet wrapper. Put a role next to each security requirement: is it for us, the integrator or the maker of the controls?'),
  },

  // Zones and conduits: https://en.wikipedia.org/wiki/IEC_62443
  'eng.cyber.zones.conduit': {
    shape: 'conduits',
    name: L('Zones en conduits', 'Zones and conduits'),
    by: L('Uit de normenreeks IEC 62443, begonnen bij de Amerikaanse ISA99-commissie', 'From the IEC 62443 series, begun in the US ISA99 committee'),
    source: 'https://en.wikipedia.org/wiki/IEC_62443',
    alt: L('Vakken onder elkaar: kantoor, DMZ, fabriekssystemen en een celzone, met ernaast het veiligheidssysteem. Bewaakte leidingen verbinden ze.', 'Boxes from top to bottom: office, DMZ, plant systems and a cell zone, the safety system beside it. Guarded pipes join them.'),
    draw: {
      office: L('kantoor', 'office'), dmz: L('DMZ', 'DMZ'), plant: L('fabriekssystemen', 'plant systems'),
      cell: L('celzone', 'cell zone'), safety: L('veiligheidssysteem', 'safety system'), conduit: L('conduit', 'conduit'),
    },
    parts: [
      P('Zone', 'Zone', 'Elk vak is een groep apparaten met dezelfde beveiligingseisen. Het veiligheidssysteem heeft een eigen vak.', 'Each box groups devices with the same security requirements. The safety system has its own box.'),
      P('Conduit', 'Conduit', 'Dat is de verbinding tussen twee zones. Het blokje erop staat voor de bewaking.', 'That is the connection between two zones. The small block on it stands for the guard.'),
      P('Per conduit', 'Per conduit', 'Je legt vast welke poorten en protocollen erdoor mogen, welke kant op en wie eigenaar is.', 'You record which ports and protocols may pass, in which direction and who the owner is.'),
      P('DMZ', 'DMZ', 'Dit is een tussennetwerk, zodat kantoor en fabriek elkaar niet rechtstreeks raken.', 'This is an in-between network, so that office and plant do not touch each other directly.'),
    ],
    work: L('Een leverancier wil op afstand de temperaturen van een oven uitlezen. Teken die weg als conduit en schrijf erbij welke poort, welke richting en wie de eigenaar is.', 'A supplier wants to read the temperatures of an oven remotely. Draw that route as a conduit and write down which port, which direction and who owns it.'),
  },

  // The four levels: https://en.wikipedia.org/wiki/IEC_62443
  'eng.cyber.seclevels.kinds': {
    shape: 'stairs',
    name: L('Securitylevels SL 1 tot 4', 'Security levels SL 1 to 4'),
    by: L('IEC 62443', 'IEC 62443'),
    source: 'https://en.wikipedia.org/wiki/IEC_62443',
    alt: L('Een trap van vier treden: per ongeluk, opzettelijk en eenvoudig, geavanceerd, en met ruime middelen.', 'A stair of four steps: by accident, deliberate and simple, sophisticated, and with extensive resources.'),
    draw: {
      steps: [
        { mark: '1', label: L('per ongeluk', 'by accident') },
        { mark: '2', label: L('eenvoudige middelen', 'simple means') },
        { mark: '3', label: L('geavanceerde methoden', 'sophisticated means') },
        { mark: '4', label: L('ruime middelen', 'extensive resources') },
      ],
    },
    parts: [
      P('SL 1', 'SL 1', 'Misbruik per ongeluk of toeval, zoals een monteur die de verkeerde laptop aansluit.', 'Misuse by accident or chance, such as a technician plugging in the wrong laptop.'),
      P('SL 2', 'SL 2', 'Iemand doet het met opzet, met eenvoudige middelen en algemene kennis.', 'Someone does it on purpose, with simple means and general skills.'),
      P('SL 3', 'SL 3', 'De aanvaller kent industriële systemen en heeft redelijke middelen, zoals een criminele groep.', 'The attacker knows industrial systems and has moderate resources, such as a criminal group.'),
      P('SL 4', 'SL 4', 'Dit is zo’n aanvaller met ruime middelen en hoge motivatie, zoals een staat.', 'This is such an attacker with extensive resources and high motivation, such as a state.'),
    ],
    work: L('Neem de zone van een mengtank en vraag het team: wie zou hier willen komen, en wat heeft die tot zijn beschikking? Zet het antwoord bij de tekening van de zones.', 'Take the zone of a mixing tank and ask the team: who would want to get in here, and what do they have at their disposal? Write the answer on the zone drawing.'),
  },

  // Deadlines checked in Directive (EU) 2022/2555 art. 23 and in the Cyberbeveiligingswet, Stb. 2026, 187, art. 26 to 29
  // (https://zoek.officielebekendmakingen.nl/stb-2026-187.html, 27 December 2026).
  'eng.cyber.reporting.others': {
    shape: 'reportline',
    own: true,
    name: L('Drie meldingen op een tijdlijn', 'Three reports on a time line'),
    alt: L('Een tijdlijn omlaag: je weet ervan, na 24 uur de waarschuwing, na 72 uur de incidentmelding en een maand later het eindrapport.', 'A time line downwards: you become aware, the warning after 24 hours, the notification after 72 hours, the final report a month later.'),
    draw: {
      early: 24, notify: 72, aware: L('ontdekking', 'discovery'), hours: L('uur', 'hours'),
      earlyName: L('vroegtijdige waarschuwing', 'early warning'), notifyName: L('incidentmelding', 'incident notification'),
      finalName: L('eindrapport', 'final report'), finalWhen: L('een maand na de incidentmelding', 'one month after the notification'),
    },
    parts: [
      P('Waarschuwing', 'Early warning', 'Een kort eerste sein na de ontdekking: is het opzet, en kan het andere landen raken?', 'A short first signal after discovery: is it deliberate, and could it reach other countries?'),
      P('Incidentmelding', 'Incident notification', 'Nu schat je ernst en gevolgen in, met sporen van de aanval als je die hebt.', 'Now you assess severity and impact, with traces of the attack if you have them.'),
      P('Eindrapport', 'Final report', 'Oorzaak, gevolgen en maatregelen. Loopt het incident nog, dan eerst een voortgangsrapport.', 'Cause, impact and measures. If the incident is still running, a progress report comes first.'),
    ],
    work: L('Een meubelfabriek ontdekt zaterdag om 10 uur iets ernstigs. Waarschuwen moet uiterlijk zondag 10 uur, melden uiterlijk dinsdag 10 uur, en het eindrapport volgt een maand na de incidentmelding.', 'A furniture maker finds something serious on Saturday at 10:00. Warn by Sunday 10:00, notify by Tuesday 10:00, and send the final report one month after the notification.'),
  },

  // NIST SP 800-61 Rev. 2 (August 2012), withdrawn April 2025: https://csrc.nist.gov/pubs/sp/800/61/r2/final ; Rev. 3: https://csrc.nist.gov/pubs/sp/800/61/r3/final
  'eng.cyber.ircycle.floor': {
    shape: 'cycleback',
    name: L('De cyclus van incidentrespons', 'The incident response cycle'),
    by: L('NIST, handleiding SP 800-61 uit 2012; die uitgave is in 2025 vervangen', 'NIST, guide SP 800-61 of 2012; that edition was replaced in 2025'),
    source: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final',
    alt: L('Vier fasen in een kring: voorbereiding, detectie en analyse, indamming tot herstel, en evaluatie. Een pijl gaat terug naar voorbereiding.', 'Four phases in a circle: preparation, detection and analysis, containment to recovery, and lessons learned. An arrow leads back to preparation.'),
    draw: {
      phases: [L('voorbereiding', 'preparation'), L('detectie en analyse', 'detection and analysis'), L('indamming, uitroeiing, herstel', 'containment, eradication, recovery'), L('evaluatie', 'lessons learned')],
      back: L('wat je leert', 'what you learn'),
    },
    parts: [
      P('Voorbereiding', 'Preparation', 'Alles wat je vooraf regelt: een plan, rollen, een contactlijst op papier en oefenen.', 'Everything you arrange in advance: a plan, roles, a contact list on paper and practice.'),
      P('Detectie', 'Detection', 'Je merkt dat er iets mis is en zoekt uit wat het is.', 'You notice that something is wrong and work out what it is.'),
      P('Indamming en verder', 'Containment and on', 'Indamming, uitroeiing, herstel: je stopt de verspreiding, haalt de oorzaak weg en zet alles terug.', 'Containment, eradication, recovery: you stop the spread, remove the cause and put everything back.'),
      P('Evaluatie', 'Lessons learned', 'Binnen een paar weken kijk je samen terug. Acties krijgen een eigenaar en een datum.', 'Within a few weeks you look back together. Actions get an owner and a date.'),
      P('Let op', 'Note', 'De uitgave van 2025 werkt met zes functies van NIST; veel mensen praten nog in deze fasen.', 'The 2025 edition works with six NIST functions; many people still talk in these phases.'),
    ],
    work: L('De receptie meldt dat klanten vreemde mails van jullie krijgen. Vraag hardop in welke fase jullie nu zitten en wie over de volgende stap beslist.', 'Reception reports that customers are getting odd emails from your company. Ask out loud which phase you are in now and who decides on the next step.'),
  },
};
