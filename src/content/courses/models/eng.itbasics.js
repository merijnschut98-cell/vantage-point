// Model cards of eng.itbasics: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the
// lesson. source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The names and
// numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.itbasics.saas.shared': {
    shape: 'whoruns',
    name: L('IaaS, PaaS en SaaS', 'IaaS, PaaS and SaaS'),
    // Mell and Grance, The NIST Definition of Cloud Computing, SP 800-145, September 2011.
    source: 'https://csrc.nist.gov/pubs/sp/800/145/final',
    by: L('Peter Mell en Tim Grance van NIST (Amerikaans instituut voor standaarden), 2011', 'Peter Mell and Tim Grance of NIST (the US standards institute), 2011'),
    alt: L('Drie kolommen en drie lagen. Bij IaaS doe je applicatie en besturingssysteem zelf, bij PaaS alleen de applicatie, bij SaaS niets van de drie.', 'Three columns and three layers. With IaaS you run the application and operating system, with PaaS only the application, with SaaS none of the three.'),
    draw: {
      layers: [L('applicatie', 'application'), L('besturingssysteem', 'operating system'), L('servers', 'servers')],
      columns: ['IaaS', 'PaaS', 'SaaS'], mine: [2, 1, 0], you: L('jij', 'you'), them: L('aanbieder', 'provider'),
    },
    parts: [
      P('IaaS', 'IaaS', 'Infrastructure as a service: je huurt virtuele computers. Het besturingssysteem, zoals Windows, en de programma’s installeer je zelf.', 'Infrastructure as a service: you rent virtual computers. You install the operating system (such as Windows) and programs.'),
      P('PaaS', 'PaaS', 'Platform as a service: de aanbieder houdt ook het besturingssysteem bij. Jij zorgt voor je eigen applicatie.', 'Platform as a service: the provider also maintains the operating system. You look after your own application.'),
      P('SaaS', 'SaaS', 'Software as a service: je gebruikt een kant-en-klaar programma in de browser. De aanbieder doet alleen de techniek.', 'Software as a service: you use a ready-made program in the browser. The provider does only the technology.'),
    ],
    work: L('Een leverancier biedt een onderhoudssysteem “in de cloud” aan. Vraag in welke kolom het past. Bij IaaS moet jullie eigen IT de bovenste twee lagen bijwerken.', 'A supplier offers a maintenance system “in the cloud”. Ask which column it fits. With IaaS your own IT must keep the top two layers up to date.'),
  },

  'eng.itbasics.backup.cost': {
    shape: 'recovery',
    name: L('RPO en RTO', 'RPO and RTO'),
    source: 'https://en.wikipedia.org/wiki/IT_disaster_recovery',
    by: L('Begrippen uit de continuïteitsplanning van IT, geen vaste bedenker', 'Terms from IT continuity planning, no single author'),
    alt: L('Een tijdlijn met de storing in het midden. Terug: 5 uur werk weg, binnen de RPO van 8 uur. Vooruit: 3 uur stil, binnen de RTO van 4 uur.', 'A timeline with the failure in the middle. Backwards: 5 hours of work lost, within the RPO of 8 hours. Forwards: 3 hours down, within the RTO of 4 hours.'),
    draw: {
      rpo: 8, rto: 4, lost: 5, down: 3, unit: L('uur', 'h'),
      last: L('back-up', 'backup'), fail: L('storing', 'failure'), up: L('hersteld', 'restored'),
      gone: L('werk weg', 'lost'), still: L('stil', 'down'), rpoName: L('RPO', 'RPO'), rtoName: L('RTO', 'RTO'),
    },
    parts: [
      P('RPO', 'RPO', 'Recovery point objective: de afspraak hoeveel uur werk je hoogstens kwijt mag zijn, terug vanaf de storing.', 'Recovery point objective: how many hours of work you agree to lose at most, back from the failure.'),
      P('RTO', 'RTO', 'Recovery time objective: de afspraak hoelang het systeem hoogstens mag stilliggen, vooruit vanaf de storing.', 'Recovery time objective: how long you agree it may be down at most, forward from the failure.'),
      P('Geld', 'Money', 'Voor een kortere RPO maak je vaker een back-up, voor een kortere RTO staat er een reservesysteem klaar.', 'For a shorter RPO you back up more often, for a shorter RTO a standby system is ready.'),
    ],
    work: L('Het productiesysteem valt uit en er is vijf uur werk weg: alles sinds de laatste back-up. Na drie uur is het hersteld. Beide afspraken zijn gehaald. Vraag productie of dat kort genoeg is.', 'The production system fails and five hours of work are lost: everything since the last backup. After three hours it is restored. Both agreements are met. Ask production if that is short enough.'),
  },

  'eng.itbasics.backup.rule': {
    shape: 'copies',
    name: L('De 3-2-1-regel', 'The 3-2-1 rule'),
    // Peter Krogh, The DAM Book: Barracuda gives 2005 (first edition); US-CERT, Data Backup Options (2012), cites the second,
    // 2009, and so does https://engadget.com/2280127/backing-up-data-3-2-1-rule-explained/
    source: 'https://www.barracuda.com/support/glossary/3-2-1-backup-rule',
    by: L('Peter Krogh, The DAM Book (2005 of 2009)', 'Peter Krogh, The DAM Book (2005 or 2009)'),
    alt: L('Een gebouw met het origineel en een kopie op tape, en daarbuiten nog een kopie. Samen 3 kopieën, 2 soorten opslag, 1 buiten.', 'A building with the original and a copy on tape, and another copy outside it. Together 3 copies, 2 kinds of storage, 1 outside.'),
    draw: {
      copies: [{ name: L('origineel', 'original'), on: 'disk' }, { name: L('kopie op tape', 'copy on tape'), on: 'tape' }, { name: L('kopie elders', 'copy elsewhere'), on: 'disk', away: true }],
      building: L('het gebouw', 'the building'), counts: [L('kopieën', 'copies'), L('soorten opslag', 'kinds of storage'), L('buiten het gebouw', 'outside the building')],
    },
    parts: [
      P('Drie', 'Three', 'Je bewaart de gegevens drie keer: het origineel en twee kopieën.', 'You keep the data three times: the original and two copies.'),
      P('Twee', 'Two', 'Gebruik een schijf én tape: één soort fout raakt dan niet alles.', 'Use both disk and tape: one kind of fault then does not hit everything.'),
      P('Eén', 'One', 'Er ligt één kopie elders, buiten het gebouw, voor als er brand is.', 'There is one copy elsewhere, outside the building, in case of fire.'),
      P('Erbij', 'Extra', 'Tegen ransomware (gijzelsoftware) komt er vaak een kopie bij die niemand kan wijzigen.', 'Against ransomware, software that locks your files, many add a copy that nobody can change.'),
    ],
    work: L('De programma’s van een machine staan op de server, met een kopie op tape (magneetband) in de kluis. Vraag waar de derde kopie ligt: die hoort buiten het gebouw.', 'The programs of a machine sit on the server, with a copy on tape (magnetic) in the safe. Ask where the third copy is: it belongs outside the building.'),
  },

  'eng.itbasics.tables.oneplace': {
    shape: 'keys',
    name: L('Twee tabellen, twee sleutels', 'Two tables, two keys'),
    // Codd, A relational model of data for large shared data banks, 1970, section 1.3: primary key and foreign key.
    source: 'https://web.eecs.umich.edu/~michjc/eecs584/Papers/codd_1970.pdf',
    by: L('E.F. Codd, 1970', 'E.F. Codd, 1970'),
    alt: L('Een tabel met machines en een tabel met stilstanden. Een lijn loopt van het machinenummer bij een stilstand naar de rij van die machine.', 'A table of machines and a table of stops. A line runs from the machine number of a stop to the row of that machine.'),
    draw: {
      one: { name: L('machines', 'machines'), heads: [L('machinenummer', 'machine number'), L('naam', 'name')], rows: [['P-01', 'Oven 1'], ['P-02', 'Robot 2']] },
      many: { name: L('stilstanden', 'stops'), heads: [L('stop', 'stop'), L('machinenummer', 'machine number'), L('minuten', 'minutes')], rows: [['501', 'P-02', '12'], ['502', 'P-01', '8'], ['503', 'P-02', '5']] },
      pk: L('primaire sleutel', 'primary key'), fk: L('vreemde sleutel', 'foreign key'),
    },
    parts: [
      P('Primaire sleutel', 'Primary key', 'Dit is de kolom die elke rij uniek maakt. Twee machines kunnen dus niet hetzelfde nummer hebben.', 'This is the column that makes each row unique. So two machines cannot have the same number.'),
      P('Vreemde sleutel', 'Foreign key', 'Deze kolom wijst naar de primaire sleutel van een andere tabel. Zo weet je welke machine stilstond.', 'This column points to the primary key of another table. That tells you which machine stood still.'),
      P('Waarom', 'Why', 'De naam van een machine staat zo op één plek. Een nieuwe naam typ je maar één keer.', 'The name of a machine then sits in one place. You type a new name only once.'),
    ],
    work: L('Stop 501 noemt alleen P-02. Volg de pijl en je ziet dat Robot 2 twaalf minuten stilstond. Krijg je een lijst met alleen stops, vraag dan ook de tabel met machines.', 'Stop 501 only names P-02. Follow the arrow and you see that Robot 2 stood still for twelve minutes. If you get a list of stops only, ask for the table of machines too.'),
  },

  'eng.itbasics.sql.join': {
    shape: 'joinrows',
    name: L('JOIN: wat wegvalt', 'JOIN: what drops out'),
    // An inner join drops rows without a match: https://en.wikipedia.org/wiki/Join_(SQL)
    own: true,
    alt: L('Een tabel stilstanden en een tabel machines. Machine C staat niet bij de machines, dus de 10 minuten van C ontbreken na de JOIN.', 'A table of stops and a table of machines. Machine C is not among the machines, so its 10 minutes are missing after the JOIN.'),
    draw: {
      left: { name: L('stilstanden', 'stops'), heads: [L('machine', 'machine'), L('minuten', 'minutes')], rows: [['A', 20], ['B', 15], ['C', 10]] },
      right: { name: L('machines', 'machines'), heads: [L('machine', 'machine'), L('naam', 'name')], rows: [['A', 'Oven'], ['B', 'Robot']] },
      result: L('na de JOIN', 'after the JOIN'), before: L('alle stilstanden', 'all stops'), gone: L('valt weg', 'drops out'), unit: L('min', 'min'),
    },
    parts: [
      P('JOIN', 'JOIN', 'Met deze opdracht koppelt de database twee tabellen via een sleutel, hier de kolom “machine”.', 'With this command the database links two tables through a key, here the column “machine”.'),
      P('Match', 'Match', 'Een match is een waarde die in beide tabellen staat. Een rij zonder match valt weg.', 'A match is a value in both tables. A row without a match drops out.'),
      P('Stil verlies', 'Silent loss', 'Je krijgt geen foutmelding. Het totaal na de JOIN is gewoon lager dan het echte totaal.', 'You get no error message. The total after the JOIN is simply lower than the real total.'),
    ],
    work: L('Machine C is nieuw en staat nog niet in de machinetabel. Het rapport toont daardoor 35 minuten in plaats van 45. Leg zo’n totaal dus eerst naast de lijst met stilstanden.', 'Machine C is new and not yet in the machine table. So the report shows 35 minutes instead of 45. Compare such a total with the list of stops first.'),
  },

  'eng.itbasics.datamodel.fanout': {
    shape: 'fanout',
    name: L('Fan-out: dubbel tellen', 'Fan-out: counting twice'),
    own: true,
    alt: L('Drie stilstanden en twee operators. Elke stilstand staat na het koppelen bij beide operators, dus 35 minuten wordt 70.', 'Three stops and two operators. After the join every stop stands with both operators, so 35 minutes becomes 70.'),
    draw: {
      operators: ['Ali', 'Bo'], stops: [10, 20, 5], rowsName: L('rijen', 'rows'), stopName: L('stop', 'stop'), opName: L('operators', 'operators'),
      real: L('echt', 'real'), joined: L('na koppelen', 'after the join'), unit: L('min', 'min'),
    },
    parts: [
      P('Eén order', 'One order', 'Bij deze order horen drie stops en ook twee operators: twee lijsten met meer dan één rij.', 'This order has three stops and also two operators: two lists with more than one row.'),
      P('Alle combinaties', 'Every combination', 'Koppel je de lijsten op ordernummer, dan krijgt elke stop een rij per operator. Dat zijn zes rijen.', 'Join the lists on the order number and every stop gets a row per operator: six rows.'),
      P('Dubbel geteld', 'Counted twice', 'Echt was het 35 minuten. Elke stop staat er na koppelen twee keer in: samen 70.', 'The real total was 35 minutes. After the join every stop is in there twice: 70.'),
    ],
    work: L('Het rapport zegt 70 minuten, het stoplog 35, en niemand kreeg een foutmelding. Dat is twee keer zoveel, en er waren twee operators. Vraag de analist dan welke tabellen hij heeft gekoppeld.', 'The report says 70 minutes, the stop log 35, and nobody got an error message. That is twice as much, and there were two operators. Then ask the analyst which tables were joined.'),
  },

  // The usual form (opened 29 Dec): https://en.wikipedia.org/wiki/Star_schema : a fact table with events and numbers,
  // dimension tables with descriptions around it. No maker confirmed there, so none is named.
  'eng.itbasics.datamodel.star': {
    shape: 'star',
    name: L('Het sterschema', 'The star schema'),
    own: true,
    alt: L('Een feitentabel met stilstanden in het midden, met vier dimensietabellen eromheen: machine, artikel, datum en dienst.', 'A fact table with stops in the middle, with four dimension tables around it: machine, item, date and shift.'),
    draw: {
      fact: L('feitentabel', 'fact table'), events: L('stilstanden', 'stops'),
      dims: [L('machine', 'machine'), L('artikel', 'item'), L('datum', 'date'), L('dienst', 'shift')],
      dim: L('dimensietabellen', 'dimension tables'),
    },
    parts: [
      P('Feitentabel', 'Fact table', 'In het midden staat wat er gebeurde, met de getallen: elke stilstand met de minuten.', 'In the middle is what happened, with the numbers: every stop with its minutes.'),
      P('Dimensietabel', 'Dimension table', 'Eromheen staan de beschrijvingen, voor elke soort een eigen tabel: machine, artikel, datum, dienst.', 'Around it are the descriptions, one table for each kind: machine, item, date, shift.'),
      P('Een rij per sleutel', 'One row per key', 'Heeft elke dimensie per sleutel maar één rij, dan telt een koppeling geen stilstand dubbel.', 'If each dimension has one row per key, a join counts no stop twice.'),
    ],
    work: L('Je wilt de minuten stilstand per dienst. Je telt de rijen van de feitentabel op en haalt de naam van de dienst uit de dimensietabel.', 'You want the stop minutes per shift. You add up the rows of the fact table and take the shift name from the dimension table.'),
  },

  'eng.itbasics.clientserver.practice': {
    shape: 'steps',
    name: L('Drie lagen van een applicatie', 'Three layers of an application'),
    source: 'https://en.wikipedia.org/wiki/Multitier_architecture',
    by: L('De drielagenarchitectuur, een gangbaar ontwerp van software', 'Three-tier architecture, a common design'),
    alt: L('Drie lagen onder elkaar met pijlen omlaag: schermen, regels en gegevens.', 'Three layers one below the other with arrows down: screens, rules and data.'),
    draw: {
      steps: [
        { label: L('schermen', 'screens'), ask: L('presentatielaag', 'presentation layer') },
        { label: L('regels', 'rules'), ask: L('applicatielaag', 'application layer') },
        { label: L('gegevens', 'data'), ask: L('databaselaag', 'database layer') },
      ],
    },
    parts: [
      P('Schermen', 'Screens', 'De presentatielaag is wat je ziet en aanklikt. Die stuurt je vraag omlaag en toont het antwoord.', 'The presentation layer is what you see and click. It passes your request on and shows the answer.'),
      P('Regels', 'Rules', 'De applicatielaag kent de regels van het bedrijf en controleert of iets mag.', 'The application layer knows the rules of the company and checks whether something is allowed.'),
      P('Gegevens', 'Data', 'De databaselaag bewaart alles en zoekt het weer op. De lagen draaien vaak op verschillende servers.', 'The database layer stores everything. The layers often run on different servers.'),
    ],
    work: L('Je vraagt een dag vrij aan in het personeelssysteem. Het scherm toont het formulier, een regel controleert je saldo en de database legt de dag vast. Klopt het saldo niet, laat dan de gegevens nakijken.', 'You ask for a day off in the staff system. The screen shows the form, a rule checks your balance, the database records the day. Is the balance wrong? Have the data checked.'),
  },

  'eng.itbasics.integration.queue': {
    shape: 'mailtray',
    name: L('Wachten of een wachtrij', 'Waiting or a queue'),
    own: true,
    alt: L('Twee keer MES en ERP, met het ERP plat. Synchroon wacht het MES. Asynchroon staan berichten in een wachtrij en werkt het MES door.', 'MES and ERP twice, with the ERP down. Synchronous, the MES waits. Asynchronous, messages sit in a queue and the MES goes on.'),
    draw: {
      waiting: 3, sync: L('synchroon', 'synchronous'), async: L('asynchroon', 'asynchronous'), sender: 'MES', receiver: 'ERP',
      waits: L('wacht', 'waits'), goes: L('werkt door', 'goes on'), down: L('plat', 'down'), queue: L('wachtrij', 'queue'),
    },
    parts: [
      P('MES en ERP', 'MES and ERP', 'MES is het productiesysteem, ERP het bedrijfssysteem voor onder meer orders en voorraad. Hier ligt het ERP plat.', 'MES is the production system, ERP the business system for orders and stock. Here the ERP is down.'),
      P('Synchroon', 'Synchronous', 'De zender wacht op antwoord. Ligt de ontvanger plat, dan staat de zender ook stil.', 'The sender waits for an answer. If the receiver is down, the sender stands still too.'),
      P('Asynchroon', 'Asynchronous', 'De zender zet het bericht in een wachtrij (tussenopslag) en werkt door. De ontvanger haalt het later op.', 'The sender puts the message in a queue (waiting place) and goes on. The receiver collects it later.'),
    ],
    work: L('Het ERP ligt een uur plat voor onderhoud. Onderaan wachten al drie berichten, die later alsnog aankomen. De ploeg merkt er niets van. Vraag bij een nieuwe koppeling welke van de twee het wordt.', 'The ERP is down for an hour of maintenance. Below, three messages already wait and will still arrive. The crew notices nothing. With a new interface, ask which of the two it will be.'),
  },

  'eng.itbasics.releases.version': {
    shape: 'semver',
    name: L('MAJOR.MINOR.PATCH', 'MAJOR.MINOR.PATCH'),
    // Semantic Versioning 2.0.0, originally authored by Tom Preston-Werner.
    source: 'https://semver.org/',
    by: L('Tom Preston-Werner, semver.org', 'Tom Preston-Werner, semver.org'),
    alt: L('Versie 2.5.1 in drie delen. Een grote wijziging geeft 3.0.0, een nieuwe functie 2.6.0, foutherstel 2.5.2.', 'Version 2.5.1 in three parts. A big change gives 3.0.0, a new feature 2.6.0, a bug fix 2.5.2.'),
    draw: {
      version: [2, 5, 1], names: ['MAJOR', 'MINOR', 'PATCH'], next: L('volgende', 'next one'),
      what: [L('niet meer compatibel', 'no longer compatible'), L('nieuwe functies', 'new features'), L('foutherstel', 'bug fixes')],
    },
    parts: [
      P('MAJOR', 'MAJOR', 'Het eerste getal gaat omhoog als iets niet meer compatibel is. Koppelingen of rapporten kunnen dan stoppen.', 'The first number goes up when something is no longer compatible. Interfaces or reports can then stop.'),
      P('MINOR', 'MINOR', 'Het middelste getal gaat omhoog bij nieuwe functies. Het oude blijft werken.', 'The middle number goes up with new features. The old ones keep working.'),
      P('PATCH', 'PATCH', 'Het laatste getal gaat omhoog als er alleen fouten zijn hersteld.', 'The last number goes up when only faults have been repaired.'),
      P('Let op', 'Note', 'Niet elke leverancier houdt zich hieraan. Lees dus de lijst met wijzigingen.', 'Not every supplier sticks to this. So read the list of changes.'),
    ],
    work: L('Jullie etiketteersoftware draait op 2.5.1. Is de volgende versie 2.6.0, dan komen er functies bij. Bij 3.0.0 vraag je eerst welke koppelingen moeten worden aangepast.', 'Your labelling software runs on 2.5.1. If the next one is 2.6.0, features are added. At 3.0.0 you first ask which interfaces must be changed.'),
  },

  'eng.itbasics.releases.otap': {
    shape: 'steps',
    name: L('OTAP: vier omgevingen', 'DTAP: four environments'),
    source: 'https://nl.wikipedia.org/wiki/OTAP',
    by: L('Gangbare opzet in de IT; in het Engels DTAP', 'A common set-up in IT; in Dutch called OTAP'),
    alt: L('Vier omgevingen onder elkaar met pijlen: ontwikkeling, test, acceptatie en productie.', 'Four environments one below the other with arrows: development, test, acceptance and production.'),
    draw: {
      steps: [
        { label: L('ontwikkeling', 'development'), ask: L('waar de software gebouwd wordt', 'where the software is built') },
        { label: L('test', 'test'), ask: L('waar IT de software test', 'where IT tests it') },
        { label: L('acceptatie', 'acceptance'), ask: L('waar gebruikers testen', 'where users test') },
        { label: L('productie', 'production'), ask: L('waar de lijn op draait', 'what the line runs on') },
      ],
    },
    parts: [
      P('Vier omgevingen', 'Four environments', 'Elke omgeving is een aparte installatie van hetzelfde programma. Een fout in de ene raakt de andere niet.', 'Each environment is a separate installation of the same program. A fault in one spares the others.'),
      P('Van boven naar onder', 'Top to bottom', 'Een nieuwe versie gaat pas een stap verder als de vorige stap goed ging.', 'A new version only moves on when the step before went well.'),
      P('Acceptatie', 'Acceptance', 'Deze omgeving, waar gebruikers testen, lijkt op productie. Zo zien zij fouten voordat de lijn ermee draait.', 'This environment, where users test, looks like production. So they spot faults before the line runs on it.'),
    ],
    work: L('Het magazijn krijgt nieuwe scannersoftware. Vraag wie er in acceptatie test. Twee medewerkers die daar een proefvracht boeken, vinden fouten die IT niet ziet. De echte scanners werken intussen gewoon door.', 'The warehouse gets new scanner software. Ask who tests in acceptance. Two staff who book a trial load there find faults that IT does not see. Meanwhile the real scanners just keep working.'),
  },
};
