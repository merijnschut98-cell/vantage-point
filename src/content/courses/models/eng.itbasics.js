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
      P('IaaS', 'IaaS', 'Infrastructure as a service: je huurt kale virtuele machines. Wat erop draait, installeer je zelf.', 'Infrastructure as a service: you rent bare virtual machines. You install whatever runs on them.'),
      P('PaaS', 'PaaS', 'Platform as a service: de aanbieder onderhoudt ook het besturingssysteem. Jij brengt je eigen applicatie mee.', 'Platform as a service: the provider also maintains the operating system. You bring your own application.'),
      P('SaaS', 'SaaS', 'Software as a service: je gebruikt de kant-en-klare software in de browser.', 'Software as a service: you use the ready-made software in your browser.'),
      P('Let op', 'Note', 'Het plaatje toont alleen de techniek. Niet elke verantwoordelijkheid verschuift mee naar de aanbieder.', 'The picture shows only the technology. Not every responsibility moves to the provider with it.'),
    ],
    work: L('Een sportclub houdt de ledenlijst bij in een online pakket: SaaS. Bouwt een vrijwilliger zelf een inschrijfpagina op een gehuurd platform, dan is dat PaaS.', 'A sports club keeps its member list in an online package: SaaS. If a volunteer builds a sign-up page on a rented platform, that is PaaS.'),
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
      gone: L('weg', 'lost'), still: L('stil', 'down'), rpoName: L('RPO', 'RPO'), rtoName: L('RTO', 'RTO'),
    },
    parts: [
      P('RPO', 'RPO', 'Recovery point objective: hoeveel werk je hoogstens kwijt mag zijn, terug vanaf de storing.', 'Recovery point objective: how much work you may lose at most, counted back from the failure.'),
      P('RTO', 'RTO', 'Recovery time objective: hoe lang het systeem hoogstens mag stilliggen, vooruit vanaf de storing.', 'Recovery time objective: how long the system may be down at most, counted forwards from the failure.'),
      P('Geld', 'Money', 'Vaker een back-up maakt de eerste grens kleiner, een klaarstaand reservesysteem de tweede. Beide kosten geld.', 'More frequent backups shrink the first limit, a standby system the second. Both cost money.'),
    ],
    work: L('In het plaatje is het werk van 5 uur sinds de laatste back-up weg. Na 3 uur stilstand is alles hersteld. Beide grenzen zijn gehaald.', 'In the picture, the work of 5 hours since the last backup is lost. After 3 hours down, everything is restored. Both limits are met.'),
  },

  'eng.itbasics.backup.limits': {
    shape: 'copies',
    name: L('De 3-2-1-regel', 'The 3-2-1 rule'),
    // Popularised by the photographer Peter Krogh, The DAM Book, 2005.
    source: 'https://www.barracuda.com/support/glossary/3-2-1-backup-rule',
    by: L('Bekend geworden door fotograaf Peter Krogh, in The DAM Book (2005)', 'Made popular by the photographer Peter Krogh, in The DAM Book (2005)'),
    alt: L('Een gebouw met het origineel en een kopie op tape, en daarbuiten nog een kopie. Samen 3 kopieën, 2 soorten opslag, 1 buiten.', 'A building with the original and a copy on tape, and another copy outside it. Together 3 copies, 2 kinds of storage, 1 outside.'),
    draw: {
      copies: [{ name: L('origineel', 'original'), on: 'disk' }, { name: L('kopie op tape', 'copy on tape'), on: 'tape' }, { name: L('kopie elders', 'copy elsewhere'), on: 'disk', away: true }],
      building: L('het gebouw', 'the building'), counts: [L('kopieën', 'copies'), L('soorten opslag', 'kinds of storage'), L('buiten het gebouw', 'outside the building')],
    },
    parts: [
      P('Drie', 'Three', 'Drie keer dezelfde gegevens: het origineel en twee kopieën.', 'The same data three times: the original and two copies.'),
      P('Twee', 'Two', 'Twee soorten opslag, zoals een schijf en tape. Eén soort fout treft dan niet alles.', 'Two kinds of storage, such as disk and tape. One kind of fault then does not hit everything.'),
      P('Eén', 'One', 'Eén kopie staat buiten het gebouw, zodat een brand niet alles meeneemt.', 'One copy stands outside the building, so a fire does not take everything.'),
      P('Erbij', 'Extra', 'Ransomware versleutelt ook back-ups. Daarom komt er vaak een kopie bij die niemand kan wijzigen.', 'Ransomware encrypts backups too. So a copy that nobody can change is often added.'),
    ],
    work: L('Een fotograaf bewaart foto’s op de laptop, zet een kopie op tape in de kast en bewaart nog een kopie elders, bij familie.', 'A photographer keeps photos on a laptop, puts one copy on tape in a cupboard and keeps another copy elsewhere, with family.'),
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
      P('Primaire sleutel', 'Primary key', 'De kolom die elke rij uniek maakt. Geen twee machines hebben hetzelfde nummer.', 'The column that makes each row unique. No two machines have the same number.'),
      P('Vreemde sleutel', 'Foreign key', 'Een kolom die naar de primaire sleutel van een andere tabel wijst.', 'A column that points to the primary key of another table.'),
      P('Waarom', 'Why', 'De naam van een machine staat zo op één plek. Een andere naam pas je één keer aan.', 'The name of a machine then sits in one place. A new name is changed once.'),
    ],
    work: L('Stilstand 501 wijst naar P-02. Zo weet je dat Robot 2 twaalf minuten stillag, zonder die naam bij de stilstand te typen.', 'Stop 501 points to P-02. So you know Robot 2 stood still for twelve minutes, without typing that name with the stop.'),
  },

  'eng.itbasics.sql.practice': {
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
      P('JOIN', 'JOIN', 'Koppelt twee tabellen via een sleutel, hier het machinenummer.', 'Links two tables through a key, here the machine number.'),
      P('Match', 'Match', 'Een gewone JOIN toont alleen rijen die in beide tabellen voorkomen. Een rij zonder match valt weg.', 'A plain JOIN only shows rows that occur in both tables. A row without a match drops out.'),
      P('Stil verlies', 'Silent loss', 'Er komt geen foutmelding. Het totaal na de JOIN is gewoon lager dan het echt was.', 'There is no error message. The total after the JOIN is simply lower than it really was.'),
    ],
    work: L('Stel dat een nieuwe machine C nog niet in de machinetabel staat. Haar stilstanden verdwijnen dan uit het overzicht: 45 minuten lijkt 35.', 'Say a new machine C is not yet in the machine table. Its stops then vanish from the overview: 45 minutes looks like 35.'),
  },

  'eng.itbasics.datamodel.star': {
    shape: 'fanout',
    name: L('Fan-out: dubbel tellen', 'Fan-out: counting twice'),
    own: true,
    alt: L('Drie stilstanden en twee operators. Elke stilstand staat na het koppelen bij beide operators, dus 35 minuten wordt 70.', 'Three stops and two operators. After the join every stop stands with both operators, so 35 minutes becomes 70.'),
    draw: {
      operators: ['Ali', 'Bo'], stops: [10, 20, 5], rowsName: L('rijen', 'rows'), stopName: L('stop', 'stop'), opName: L('operators', 'operators'),
      real: L('echt', 'real'), joined: L('na koppelen', 'after the join'), unit: L('min', 'min'),
    },
    parts: [
      P('Twee keer veel', 'Twice many', 'Bij één order horen meerdere stilstanden en ook meerdere operators.', 'One order has several stops and also several operators.'),
      P('Alle combinaties', 'Every combination', 'Koppel je beide op het ordernummer, dan krijgt elke stilstand een rij per operator.', 'Join both on the order number and every stop gets one row for each operator.'),
      P('Signaal', 'Signal', 'Geen foutmelding. Alleen het aantal rijen verraadt het: tel vóór en na het koppelen.', 'No error message. Only the number of rows gives it away: count before and after the join.'),
    ],
    work: L('Ali en Bo werkten aan dezelfde order. Echt was het 35 minuten stilstand. De optelling na koppelen geeft 70, want elke stop staat er twee keer.', 'Ali and Bo worked on the same order. The real downtime was 35 minutes. The sum after the join gives 70, because every stop appears twice.'),
  },

  'eng.itbasics.clientserver.practice': {
    shape: 'steps',
    name: L('Drie lagen van een applicatie', 'Three layers of an application'),
    source: 'https://en.wikipedia.org/wiki/Multitier_architecture',
    by: L('De drielagenarchitectuur, een gangbaar ontwerp van software', 'Three-tier architecture, a common software design'),
    alt: L('Drie lagen onder elkaar met pijlen omlaag: schermen, regels en gegevens.', 'Three layers one below the other with arrows down: screens, rules and data.'),
    draw: {
      steps: [
        { label: L('schermen', 'screens'), ask: L('presentatielaag', 'presentation layer') },
        { label: L('regels', 'rules'), ask: L('applicatielaag', 'application layer') },
        { label: L('gegevens', 'data'), ask: L('databaselaag', 'database layer') },
      ],
    },
    parts: [
      P('Schermen', 'Screens', 'Hier tik of klik je. Deze laag rekent en beslist zelf zo weinig mogelijk.', 'This is where you tap or click. This layer calculates and decides as little as possible.'),
      P('Regels', 'Rules', 'Hier staat wat het bedrijf wel en niet toestaat.', 'This holds what the company allows and does not allow.'),
      P('Gegevens', 'Data', 'De database onthoudt alles, ook als je het scherm sluit.', 'The database remembers everything, also after you close the screen.'),
      P('Op en neer', 'Down and up', 'Je vraag gaat omlaag en het antwoord komt omhoog. Elke laag kan op een andere server draaien.', 'Your request goes down and the answer comes up. Each layer can run on its own server.'),
    ],
    work: L('Je reserveert online een vergaderzaal. Het scherm toont de agenda, een regel weigert een dubbele boeking en de database onthoudt wie wanneer komt.', 'You book a meeting room online. The screen shows the calendar, a rule refuses a double booking and the database remembers who comes when.'),
  },

  'eng.itbasics.integration.errorq': {
    shape: 'mailtray',
    name: L('Wachten of een wachtrij', 'Waiting or a queue'),
    own: true,
    alt: L('Twee keer MES en ERP, met het ERP plat. Synchroon wacht het MES. Asynchroon staan berichten in een wachtrij en werkt het MES door.', 'MES and ERP twice, with the ERP down. Synchronous, the MES waits. Asynchronous, messages sit in a queue and the MES goes on.'),
    draw: {
      waiting: 3, sync: L('synchroon', 'synchronous'), async: L('asynchroon', 'asynchronous'), sender: 'MES', receiver: 'ERP',
      waits: L('wacht', 'waits'), goes: L('werkt door', 'goes on'), down: L('plat', 'down'), queue: L('wachtrij', 'queue'),
    },
    parts: [
      P('MES en ERP', 'MES and ERP', 'MES is het productiesysteem, ERP het bedrijfssysteem voor onder meer orders en voorraad.', 'MES is the production system, ERP the business system for orders, stock and more.'),
      P('Synchroon', 'Synchronous', 'De zender wacht op antwoord. Ligt de ontvanger plat, dan staat de zender ook stil.', 'The sender waits for an answer. If the receiver is down, the sender stands still too.'),
      P('Asynchroon', 'Asynchronous', 'De zender legt het bericht in een tussenopslag en werkt door. De ontvanger haalt het later op.', 'The sender puts the message in an in-between store and goes on. The receiver collects it later.'),
    ],
    work: L('De kantinekassa stuurt elke verkoop naar de boekhouding. Is die een uur onbereikbaar, dan wachten de verkopen in de wachtrij en rekent de kassa gewoon af.', 'The canteen till sends every sale to accounting. If that is unreachable for an hour, the sales wait in the queue and the till keeps serving.'),
  },

  'eng.itbasics.releases.support': {
    shape: 'semver',
    name: L('MAJOR.MINOR.PATCH', 'MAJOR.MINOR.PATCH'),
    // Semantic Versioning 2.0.0, originally authored by Tom Preston-Werner.
    source: 'https://semver.org/',
    by: L('Tom Preston-Werner, Semantic Versioning (semver.org)', 'Tom Preston-Werner, Semantic Versioning (semver.org)'),
    alt: L('Versie 2.5.1 in drie delen. Een grote wijziging geeft 3.0.0, een nieuwe functie 2.6.0, foutherstel 2.5.2.', 'Version 2.5.1 in three parts. A big change gives 3.0.0, a new feature 2.6.0, a bug fix 2.5.2.'),
    draw: {
      version: [2, 5, 1], names: ['MAJOR', 'MINOR', 'PATCH'], next: L('volgende', 'next one'),
      what: [L('niet meer compatibel', 'no longer compatible'), L('nieuwe functies', 'new features'), L('foutherstel', 'bug fixes')],
    },
    parts: [
      P('MAJOR', 'MAJOR', 'Het eerste getal. Niet meer compatibel: koppelingen of rapporten kunnen na deze sprong stoppen.', 'The first number. No longer compatible: interfaces or reports can stop after this jump.'),
      P('MINOR', 'MINOR', 'Het middelste getal. Er komen nieuwe functies bij, wat er al was blijft werken.', 'The middle number. New features are added, what existed keeps working.'),
      P('PATCH', 'PATCH', 'Het laatste getal. Alleen foutherstel: iets dat kapot was, is gerepareerd.', 'The last number. Only bug fixes: something that was broken is repaired.'),
      P('Let op', 'Note', 'Niet elke leverancier houdt zich er strikt aan. Lees altijd de lijst met wijzigingen.', 'Not every supplier sticks to it strictly. Always read the list of changes.'),
    ],
    work: L('Een app staat op 2.5.1. Is de volgende versie 2.5.2, dan is er alleen iets gerepareerd. Bij 3.0.0 lees je eerst goed wat er verandert.', 'An app is at 2.5.1. If the next one is 2.5.2, only something was repaired. At 3.0.0 you first read carefully what changes.'),
  },

  'eng.itbasics.releases.rollback': {
    shape: 'steps',
    name: L('De OTAP-straat', 'The DTAP street'),
    source: 'https://nl.wikipedia.org/wiki/OTAP',
    by: L('Gangbare opzet in de IT; in het Engels DTAP', 'A common set-up in IT; in Dutch called OTAP'),
    alt: L('Vier omgevingen onder elkaar met pijlen: ontwikkeling, test, acceptatie en productie.', 'Four environments one below the other with arrows: development, test, acceptance and production.'),
    draw: {
      steps: [
        { label: L('ontwikkeling', 'development'), ask: L('waar de software gebouwd wordt', 'where the software is built') },
        { label: L('test', 'test'), ask: L('waar IT de software test', 'where IT tests it') },
        { label: L('acceptatie', 'acceptance'), ask: L('waar gebruikers die controleren', 'where users check it') },
        { label: L('productie', 'production'), ask: L('waar de lijn op draait', 'what the line runs on') },
      ],
    },
    parts: [
      P('Vier omgevingen', 'Four environments', 'Elk is een aparte installatie. Wat in de ene misgaat, raakt de andere niet.', 'Each is a separate installation. What goes wrong in one does not touch another.'),
      P('Van boven naar onder', 'Top to bottom', 'Een nieuwe versie gaat pas een stap verder als deze stap goed ging.', 'A new version only moves on when this step went well.'),
      P('Acceptatie', 'Acceptance', 'Lijkt op productie, met echte voorbeelden. Zo zien gebruikers fouten voor de lijn er last van heeft.', 'It looks like production, with real examples. So users spot faults before the line suffers.'),
    ],
    work: L('De kantine krijgt een nieuwe kassaversie. De bouwer maakt haar, IT test haar, twee medewerkers spelen een lunch na, en dan pas komt zij op de echte kassa.', 'The canteen gets a new till version. The builder makes it, IT tests it, two staff act out a lunch, and only then it goes on the real till.'),
  },
};
