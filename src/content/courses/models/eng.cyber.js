// Model cards of eng.cyber: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. All drawings are our own.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];
const corner = (nl, en, nlAsk, enAsk) => ({ name: L(nl, en), ask: L(nlAsk, enAsk) });
const role = (nl, en, nlDoes, enDoes) => ({ name: L(nl, en), does: L(nlDoes, enDoes) });

export default {
  // Saltzer and Schroeder, The Protection of Information in Computer Systems (1975), section I.A: unauthorized release, modification and
  // denial of use, with a reference to J.P. Anderson. Wikipedia gives the letters to Steve Lipner, around 1986; no original found, so not said.
  'eng.cyber.cia.priority': {
    shape: 'triad',
    name: L('De CIA-driehoek', 'The CIA triad'),
    by: L('Saltzer en Schroeder beschreven de drie in 1975, op basis van ouder werk. Wie de letters CIA koos, staat niet vast', 'Saltzer and Schroeder described the three in 1975, building on older work. Who chose the letters CIA is not certain'),
    source: 'https://web.mit.edu/Saltzer/www/publications/protection/Basic.html',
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

  // Defence in depth as a design principle of the series: ISA quick start guide, "Design Principles".
  // The NSA: https://en.wikipedia.org/wiki/Defense_in_depth_(computing)
  'eng.cyber.iec62443.depth': {
    shape: 'rings',
    name: L('Gelaagde verdediging', 'Defence in depth'),
    by: L('Een ontwerpprincipe van IEC 62443; voor informatiebeveiliging uitgewerkt door de Amerikaanse NSA', 'A design principle of IEC 62443; worked out for information security by the US NSA'),
    source: 'https://www.isa.org/documents/d/isa-public/isagca-quick-start-guide',
    alt: L('Ringen rond een machine, van binnen naar buiten: hardening, accounts, zones en firewalls, en een afgesloten kast.', 'Rings around a machine, from inside out: hardening, accounts, zones and firewalls, and a locked cabinet.'),
    draw: { rings: [L('machine', 'machine'), L('hardening', 'hardening'), L('accounts', 'accounts'), L('zones en firewalls', 'zones and firewalls'), L('afgesloten kast', 'locked cabinet')] },
    parts: [
      P('Afgesloten kast', 'Locked cabinet', 'De besturing zit achter slot. Zo kan niemand zomaar een laptop of usb-stick insteken.', 'The controls are behind a lock, so nobody can simply plug in a laptop or USB stick.'),
      P('Zones en firewalls', 'Zones and firewalls', 'Het netwerk is opgedeeld. Een firewall bepaalt welk verkeer van het ene naar het andere deel mag.', 'The network is split into parts. A firewall decides which traffic may pass from one to another.'),
      P('Accounts', 'Accounts', 'Iedereen logt in met een eigen account. Zo zie je later wie wat deed.', 'Everyone logs in with a personal account, so you can see later who did what.'),
      P('Hardening', 'Hardening', 'Je maakt de machine zelf moeilijker te misbruiken: ongebruikte diensten en usb-poorten gaan uit.', 'You make the machine itself harder to misuse: unused services and USB ports are switched off.'),
    ],
    work: L('Loop met de OT-engineer bij een machine de ringen van buiten naar binnen langs. Vraag per ring wie hem beheert, en wat een indringer nog tegenhoudt als die ring faalt.', 'With the OT engineer, walk the rings around a machine from outside in. For each ring ask who looks after it, and what still stops an intruder if that ring fails.'),
  },

  // The roles and the parts 2-1, 2-4, 4-1 and 4-2: ISA quick start guide.
  'eng.cyber.iec62443.purchase': {
    shape: 'threeroles',
    name: L('Drie rollen rond één installatie', 'Three roles around one installation'),
    by: L('De rollen komen uit de normenreeks IEC 62443; eigen tekening', 'The roles come from the IEC 62443 series; our own drawing'),
    source: 'https://www.isa.org/documents/d/isa-public/isagca-quick-start-guide',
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
      P('Asseteigenaar', 'Asset owner', 'De fabriek bezit de installatie, blijft eindverantwoordelijk en regelt een beveiligingsprogramma (deel 2-1 van de norm).', 'The plant owns the installation, remains accountable and runs a security programme (part 2-1 of the standard).'),
      P('Dienstverlener', 'Service provider', 'De integrator of het onderhoudsbedrijf bouwt en onderhoudt de installatie. Deel 2-4 zegt wat je mag eisen.', 'The integrator or maintenance firm builds and maintains the installation. Part 2-4 says what you may require.'),
      P('Productleverancier', 'Product supplier', 'Dit bedrijf maakt de PLC’s, schermen en software. Deel 4-1 en 4-2 stellen daar eisen aan.', 'This company makes the PLCs, screens and software. Parts 4-1 and 4-2 set the requirements for them.'),
    ],
    work: L('Een inkoper vraagt offertes voor een palletwikkelaar. Zet met de OT-engineer bij elke beveiligingseis een rol uit de tekening: fabriek, integrator of maker van de besturing. Zo blijft geen eis liggen.', 'A buyer asks for quotes for a pallet wrapper. With the OT engineer, put a role from the drawing next to each security requirement: plant, integrator or maker of the controls. So none is forgotten.'),
  },

  // Zones and conduits: https://en.wikipedia.org/wiki/IEC_62443
  'eng.cyber.zones.layout': {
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
      P('Zone', 'Zone', 'Een zone is een groep apparaten met dezelfde beveiligingseisen, zoals één productielijn (celzone).', 'A zone is a group of devices with the same security requirements, such as one line (cell zone).'),
      P('Conduit', 'Conduit', 'Dit is de bewaakte verbinding tussen twee zones. Per conduit leg je poorten, richting en eigenaar vast.', 'This is the guarded link between two zones. For each conduit you record ports, direction and owner.'),
      P('DMZ', 'DMZ', 'Dit tussennetwerk ligt tussen kantoor en fabriek, zodat die twee elkaar niet rechtstreeks raken.', 'This in-between network sits between office and plant, so that the two never connect directly.'),
      P('Veiligheidssysteem', 'Safety system', 'Het legt de installatie stil bij gevaar. Daarom krijgt het een eigen zone.', 'It stops the installation when there is danger. That is why it gets its own zone.'),
    ],
    work: L('Een leverancier wil op afstand een oven uitlezen. Volg met de OT-engineer in de tekening welke zones en conduits dat verkeer passeert, en vraag wie elke conduit beheert.', 'A supplier wants to read an oven remotely. With the OT engineer, follow in the drawing which zones and conduits that traffic passes, and ask who owns each conduit.'),
  },

  // The four levels: ISA quick start guide, table of security levels.
  'eng.cyber.seclevels.levels': {
    shape: 'stairs',
    name: L('Securitylevels SL 1 tot 4', 'Security levels SL 1 to 4'),
    by: L('IEC 62443', 'IEC 62443'),
    source: 'https://www.isa.org/documents/d/isa-public/isagca-quick-start-guide',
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
      P('SL 1', 'SL 1', 'Je houdt tegen wat per ongeluk gebeurt, zoals een monteur die de verkeerde laptop aansluit.', 'You stop what happens by accident, such as a technician plugging in the wrong laptop.'),
      P('SL 2', 'SL 2', 'Je houdt iemand tegen die met opzet komt, met eenvoudige middelen en algemene kennis.', 'You stop someone who comes on purpose, with simple means and general skills.'),
      P('SL 3', 'SL 3', 'Je houdt een aanvaller tegen die industriële systemen kent en redelijke middelen heeft, zoals een criminele groep.', 'You stop an attacker who knows industrial systems and has moderate resources, such as a criminal group.'),
      P('SL 4', 'SL 4', 'Deze aanvaller heeft bovendien ruime middelen en veel motivatie, zoals een staat.', 'This attacker also has extensive resources and high motivation, like a state.'),
    ],
    work: L('Het team bespreekt de zone van een mengtank. Vraag wie daar binnen zou willen komen, en met welke middelen. Een securityspecialist stelt daarna het niveau voor, op basis van een risicobeoordeling.', 'The team discusses the zone of a mixing tank. Ask who would want to get in, and with what means. A security specialist then proposes the level, based on a risk assessment.'),
  },

  // Read on 27 December 2026: Directive (EU) 2022/2555, art. 23(3) and (4), and the Cyberbeveiligingswet, Stb. 2026, 187, art. 26 to 29
  // (https://zoek.officielebekendmakingen.nl/stb-2026-187.xml): at once, at the latest after 24 and 72 hours; a month after the notification.
  // The example is a maker of electrical equipment: the directive covers that sector (Annex II, 5).
  'eng.cyber.reporting.progress': {
    shape: 'reportline',
    name: L('Drie meldingen op een tijdlijn', 'Three reports on a time line'),
    by: L('NIS2-richtlijn, artikel 23, en de Cyberbeveiligingswet; eigen tekening', 'NIS2 directive, article 23, and the Dutch Cybersecurity Act; our own drawing'),
    source: 'https://publications.europa.eu/resource/celex/32022L2555',
    alt: L('Een tijdlijn omlaag: je weet ervan, na 24 uur de waarschuwing, na 72 uur de incidentmelding en een maand later het eindrapport.', 'A time line downwards: you become aware, the warning after 24 hours, the notification after 72 hours, the final report a month later.'),
    draw: {
      early: 24, notify: 72, aware: L('ontdekking', 'discovery'), hours: L('uur', 'hours'),
      earlyName: L('vroegtijdige waarschuwing', 'early warning'), notifyName: L('incidentmelding', 'incident notification'),
      finalName: L('eindrapport', 'final report'), finalWhen: L('een maand na de incidentmelding', 'one month after the notification'),
    },
    parts: [
      P('Ontdekking', 'Discovery', 'Vanaf hier loopt de klok, ook in het weekend. Meld zo snel mogelijk; dit zijn uiterste termijnen.', 'The clock starts here, weekends included. Report as soon as you can; these are the latest times.'),
      P('Vroegtijdige waarschuwing', 'Early warning', 'Dit eerste bericht is kort: denk je aan opzet, en kan het incident andere landen raken?', 'This first message is short: do you suspect intent, and could the incident reach other countries?'),
      P('Incidentmelding', 'Incident notification', 'Je schat ernst en gevolgen in, en stuurt sporen van de aanval mee als je die hebt.', 'You assess severity and impact, and add traces of the attack if you have them.'),
      P('Eindrapport', 'Final report', 'Het beschrijft oorzaak, gevolgen en maatregelen. Loopt het incident nog, dan stuur je eerst een voortgangsrapport.', 'One month after the notification you report cause, impact and measures, or progress if it is still running.'),
    ],
    work: L('Een maker van elektromotoren ontdekt zaterdag om 10 uur een ernstig incident. De waarschuwing moet uiterlijk zondag om 10 uur weg, de incidentmelding dinsdag om 10 uur. Vraag vooraf wie dat in het weekend beslist.', 'A maker of electric motors discovers a serious incident on Saturday at 10:00. The warning is due by Sunday 10:00, the notification by Tuesday 10:00. Ask beforehand who decides that at the weekend.'),
  },

  // NIST SP 800-61 Rev. 2 (August 2012), withdrawn on 3 April 2025: https://csrc.nist.gov/pubs/sp/800/61/r2/final
  // Rev. 3 calls this cycle "the previous model" and works with the six functions of CSF 2.0: https://csrc.nist.gov/pubs/sp/800/61/r3/final
  'eng.cyber.ircycle.learn': {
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
      P('Voorbereiding', 'Preparation', 'Je regelt vooraf een plan, rollen en back-ups, en je oefent.', 'You arrange a plan, roles and backups in advance, and you practise.'),
      P('Detectie en analyse', 'Detection and analysis', 'Je merkt dat er iets mis is en zoekt uit wat er aan de hand is.', 'You notice that something is wrong and work out what is going on.'),
      P('Indamming, uitroeiing, herstel', 'Containment, eradication, recovery', 'Je stopt de verspreiding, haalt de oorzaak weg en zet de systemen schoon terug.', 'You stop the spread, remove the cause and restore the systems clean.'),
      P('Evaluatie', 'Lessons learned', 'Je kijkt met alle betrokkenen terug. Wat je leert, maakt de voorbereiding beter.', 'You look back with everyone involved. What you learn improves the preparation.'),
    ],
    work: L('De receptie meldt vreemde mails uit jullie naam. Dat is fase 2. Bel meteen IT; zij bepalen wat er wordt afgesloten. Vraag bij de evaluatie wat er in het plan verandert.', 'Reception reports odd emails in your name. That is phase 2. Call IT at once; they decide what gets disconnected. Afterwards, at lessons learned, ask what changes in the plan.'),
  },
};
