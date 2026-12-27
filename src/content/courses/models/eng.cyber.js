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
      P('Afgesloten kast', 'Locked cabinet', 'In een afgesloten kast kan niemand zomaar iets insteken.', 'Nobody can simply plug something into a locked cabinet.'),
      P('Zones en firewalls', 'Zones and firewalls', 'Ze bepalen welk verkeer door de fabriek mag.', 'They decide which traffic may pass through the plant.'),
      P('Accounts', 'Accounts', 'Met eigen accounts zie je later wie wat deed.', 'With personal accounts you can later see who did what.'),
      P('Hardening', 'Hardening', 'Je zet ongebruikte diensten en poorten uit.', 'You switch off unused services and ports.'),
    ],
    work: L('Loop bij een machine de ringen van buiten naar binnen af en vraag wie elke ring verzorgt. Vraag ook wie meekijkt en welke werkafspraken er zijn.', 'Walk the rings around a machine from outside in and ask who looks after each. Also ask who keeps watch and which ways of working exist.'),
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
      P('Zone', 'Zone', 'Een zone is een groep apparaten met dezelfde beveiligingseisen.', 'A zone is a group of devices with the same security requirements.'),
      P('Conduit', 'Conduit', 'Dit is de bewaakte verbinding tussen zones. Je noteert poorten, richting en eigenaar.', 'This is the guarded link between zones. You record ports, direction and owner.'),
      P('DMZ', 'DMZ', 'Dit tussennetwerk zorgt dat kantoor en fabriek elkaar niet rechtstreeks raken.', 'This in-between network keeps office and plant from connecting directly.'),
    ],
    work: L('Wil een leverancier op afstand een oven uitlezen? Teken die weg als conduit met poort, richting en eigenaar.', 'A supplier wants to read an oven remotely? Draw that route as a conduit with port, direction and owner.'),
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
      P('SL 1', 'SL 1', 'Het gaat per ongeluk, zoals bij een monteur met de verkeerde laptop.', 'It happens by accident, as with a technician using the wrong laptop.'),
      P('SL 2', 'SL 2', 'Iemand doet het met opzet, met eenvoudige middelen en algemene kennis.', 'Someone does it on purpose, with simple means and general skills.'),
      P('SL 3', 'SL 3', 'De aanvaller kent industriële systemen en heeft redelijke middelen.', 'The attacker knows industrial systems and has moderate resources.'),
      P('SL 4', 'SL 4', 'Deze aanvaller heeft ruime middelen en veel motivatie, zoals een staat.', 'This attacker has extensive resources and high motivation, like a state.'),
    ],
    work: L('Vraag het team over de zone van een mengtank: wie zou hier willen komen, en wat heeft die tot zijn beschikking?', 'Ask the team about the zone of a mixing tank: who would want to get in, and what do they have?'),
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
      P('Eindrapport', 'Final report', 'Hierin staan oorzaak, gevolgen en maatregelen. Loopt het nog, dan meld je eerst de voortgang.', 'It gives cause, impact and measures. If it is still running, you report progress first.'),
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
      P('Voorbereiding', 'Preparation', 'Je regelt vooraf een plan, rollen en oefeningen.', 'You arrange a plan, roles and drills in advance.'),
      P('Detectie', 'Detection', 'Je merkt de fout op en zoekt uit wat het is.', 'You notice trouble and work out what it is.'),
      P('Indamming en verder', 'Containment and on', 'Indamming, uitroeiing, herstel: je stopt de aanval, haalt de oorzaak weg en herstelt.', 'Containment, eradication, recovery: you stop the attack, remove the cause and restore.'),
      P('Evaluatie', 'Lessons learned', 'Je kijkt samen terug en geeft acties een eigenaar.', 'You look back together and give actions an owner.'),
    ],
    work: L('De receptie meldt vreemde mails uit jullie naam. Vraag in welke fase jullie zitten en wie de volgende stap beslist.', 'Reception reports odd emails in your name. Ask which phase you are in and who decides the next step.'),
  },
};
