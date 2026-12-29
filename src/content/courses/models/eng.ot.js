// Model cards of eng.ot (plant automation, IT and OT): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The examples are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.ot.levels.case': {
    shape: 'pyramid',
    name: L('De piramide van ISA-95', 'The ISA-95 pyramid'),
    // https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard (levels, IEC 62264);
    // https://en.wikipedia.org/wiki/ANSI/ISA-95 (part 1 in 2000)
    source: 'https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard',
    by: L('ISA-95 (IEC 62264), eerste deel 2000. De piramide is de gangbare tekening', 'ISA-95 (IEC 62264), first part 2000. The pyramid is the usual drawing'),
    alt: L('Een piramide met vijf niveaus, van 0 onderaan tot 4 bovenaan. Ernaast staat hoe snel elk niveau beslist: van maanden bovenaan tot seconden beneden.', 'A pyramid with five levels, 0 at the bottom and 4 at the top. Beside it is how fast each level decides, from months to seconds.'),
    draw: {
      levels: [L('ERP', 'ERP'), L('MES', 'MES'), L('PLC, SCADA', 'PLC, SCADA'), L('sensoren', 'sensors'), L('proces', 'process')],
      scale: L('tijdschaal', 'timescale'),
      times: [L('maanden tot dagen', 'months to days'), L('dagen tot seconden', 'days to seconds'), L('seconden en minder', 'seconds and less')],
    },
    parts: [
      P('PLC, SCADA', 'PLC, SCADA', 'Een PLC is de computer die een machine aanstuurt. Met SCADA volgt een operator alles op schermen.', 'A PLC is the computer that runs a machine. With SCADA an operator watches everything on screens.'),
      P('MES en ERP', 'MES and ERP', 'Het MES verdeelt de orders over de lijnen. Het ERP plant klantorders, inkoop en voorraad.', 'The MES spreads the orders over the lines. The ERP plans customer orders, purchasing and stock.'),
      P('Tijdschaal', 'Timescale', 'ERP beslist over maanden tot dagen, MES over dagen tot seconden. Daaronder gaat het om seconden en minder.', 'ERP decides over months to days, MES over days to seconds. Below that it is seconds and less.'),
    ],
    work: L('Een leverancier verkoopt een programma dat elke dienst de orders verdeelt. Beslissen per dienst hoort bij niveau 3. Daar zit het MES al, dus vraag je eerst wat dit programma extra doet.', 'A supplier sells a program that spreads the orders every shift. Deciding per shift belongs to level 3. The MES already sits there, so first you ask what this program adds.'),
  },

  'eng.ot.purdue.meaning': {
    shape: 'netlayers',
    name: L('Het Purdue-model met DMZ', 'The Purdue model with a DMZ'),
    // The book of 1989 (chapter 3, figures 3-1 to 3-3): levels 1 to 4 above the process, and a level 5 for a company with
    // several plants. No DMZ. https://www.pera.net/Pera/Wha_PERA_Ref_Model.html : 3.5 is a later addition for firewalls.
    source: 'https://www.pera.net/Pera/PurdueReferenceModel/ReferenceModel.html',
    by: L('Williams, Purdue, 1989. De DMZ kwam later', 'Williams, Purdue, 1989. The DMZ came later'),
    alt: L('Netwerklagen: boven 5 en 4 van kantoor, dan 3.5 de industriële DMZ, onder 3 tot 0 van de fabriek. De rechte weg van 4 naar 3 is doorgekruist.', 'Network layers: office layers 5 and 4, the industrial DMZ at 3.5, plant layers 3 to 0. The direct way from 4 to 3 is crossed out.'),
    draw: {
      office: [{ level: 5, name: L('bedrijfsnetwerk', 'enterprise network') }, { level: 4, name: L('kantoornetwerk', 'office network') }],
      dmz: { level: 3.5, name: L('industriële DMZ', 'industrial DMZ') },
      plant: [3, 2, 1, 0], plantName: L('fabrieksnetwerk', 'plant network'), no: L('niet direct', 'no direct line'),
    },
    parts: [
      P('Industriële DMZ', 'Industrial DMZ', 'DMZ staat voor demilitarized zone: een tussennetwerk waar het verkeer tussen kantoor en fabriek wordt gecontroleerd.', 'DMZ stands for demilitarized zone: an in-between network where traffic between office and plant is checked.'),
      P('De lagen', 'The layers', 'Laag 5 en 4 horen bij kantoor. Laag 3 tot 0 is de fabriek, met onderin de machines.', 'Layers 5 and 4 are the office. Layers 3 to 0 are the plant, down to the machines.'),
      P('Het kruis', 'The cross', 'Kantoor en fabriek praten niet direct. Een virus op kantoor komt zo niet meteen bij de machines.', 'There is no direct line. So a virus in the office does not reach the machines at once.'),
    ],
    work: L('Het lab op kantoor wil de oventemperaturen zien. Jij tekent de weg: de fabriek zet ze in de DMZ en het lab haalt ze daar op.', 'The office lab wants to see the oven temperatures. You draw the way: the plant puts them in the DMZ and the lab collects them there.'),
  },

  'eng.ot.hierarchy.names': {
    shape: 'nested',
    name: L('De apparatuurhiërarchie', 'The equipment hierarchy'),
    // https://reference.opcfoundation.org/specs/OPC-10030/7.4.1 : the ISA-95 equipment levels
    source: 'https://reference.opcfoundation.org/specs/OPC-10030/7.4.1',
    by: L('ISA-95, ook uitgegeven als IEC 62264', 'ISA-95, also published as IEC 62264'),
    alt: L('Vijf dozen in elkaar, van groot naar klein: onderneming, site, gebied, werkcentrum en werkeenheid, elk met een voorbeeld uit een drankbedrijf.', 'Five boxes inside one another, from large to small: enterprise, site, area, work center and work unit, each with an example from a drinks company.'),
    draw: {
      levels: [
        { name: L('onderneming', 'enterprise'), example: L('drankgroep', 'drinks group') },
        { name: L('site', 'site'), example: L('Zwolle', 'Zwolle') },
        { name: L('gebied', 'area'), example: L('afvullen', 'filling') },
        { name: L('werkcentrum', 'work center'), example: L('lijn 2', 'line 2') },
        { name: L('werkeenheid', 'work unit'), example: L('vuller', 'filler') },
      ],
    },
    parts: [
      P('Onderneming en site', 'Enterprise and site', 'De onderneming is de hele drankgroep. Een site is één vestiging.', 'The enterprise is the whole drinks group. A site is one location.'),
      P('Gebied', 'Area', 'Dit is een afdeling van de site, hier de afdeling die flessen vult.', 'This is a department of the site, here the one that fills bottles.'),
      P('Werkcentrum', 'Work center', 'Dit is een groep apparatuur die samen één soort werk doet, hier lijn 2.', 'This is equipment that together does one kind of work, here line 2.'),
      P('Werkeenheid', 'Work unit', 'Dit is de kleinste doos: één machine, hier de vuller van lijn 2.', 'This is the smallest box: one machine, here the filler of line 2.'),
    ],
    work: L('Je zoekt cijfers van de vuller op. Lees de dozen van buiten naar binnen: drankgroep/zwolle/afvullen/lijn2/vuller is het adres. Elke machine krijgt er zo een.', 'You look up figures of the filler. Read the boxes from the outside in for its address: drinksgroup/zwolle/filling/line2/filler. Every machine gets one.'),
  },

  'eng.ot.hierarchy.case': {
    shape: 'lenses',
    name: L('De vier werkgebieden', 'The four operations areas'),
    // https://en.wikipedia.org/wiki/ANSI/ISA-95 : production, maintenance, quality and inventory operations
    source: 'https://en.wikipedia.org/wiki/ANSI/ISA-95',
    by: L('ISA-95, deel 3, 2005', 'ISA-95, part 3, 2005'),
    alt: L('Vier vakken rond één order: productie, kwaliteit, onderhoud en voorraad, elk met wat dat werkgebied voor die order doet.', 'Four boxes around one order: production, quality, maintenance and inventory, each with what that area does for the order.'),
    draw: {
      four: [
        { head: L('productie', 'production'), ask: L('potten vullen', 'fill the jars'), who: '' },
        { head: L('kwaliteit', 'quality'), ask: L('gewicht controleren', 'check the weight'), who: '' },
        { head: L('onderhoud', 'maintenance'), ask: L('vuller smeren', 'grease the filler'), who: '' },
        { head: L('voorraad', 'inventory'), ask: L('deksels klaarleggen', 'have lids ready'), who: '' },
      ],
      note: L('500 potten jam', '500 jars of jam'),
    },
    parts: [
      P('MOM', 'MOM', 'Dat betekent manufacturing operations management: al het werk op niveau 3 om de fabriek te laten draaien.', 'It stands for manufacturing operations management: all the level-3 work that keeps the plant running.'),
      P('Productie en kwaliteit', 'Production and quality', 'Productie moet de potten vullen. Kwaliteit moet het gewicht controleren, zodat er genoeg jam in zit.', 'Production has to fill the jars. Quality has to check the weight, so that they hold enough jam.'),
      P('Onderhoud en voorraad', 'Maintenance and inventory', 'Onderhoud moet de vuller smeren. Voorraad moet de deksels klaarleggen. Vergeet iemand dat, dan staat de lijn stil.', 'Maintenance has to grease the filler. Inventory must have lids ready. If someone forgets, the line stops.'),
    ],
    work: L('Een leverancier toont zijn MES. Loop met een order van 500 potten jam de vakken langs. Kan het pakket ook plannen wanneer de vuller gesmeerd wordt? Vraag dat vóór de koop.', 'A supplier shows its MES. Take an order of 500 jars of jam past the boxes. Can the package also plan when the filler is greased? Ask before you buy.'),
  },

  'eng.ot.beyond.case': {
    shape: 'tasksite',
    name: L('Waar een taak draait', 'Where a task runs'),
    own: true,
    alt: L('Drie plekken boven elkaar: cloud, edge-laag en PLC. De internetverbinding tussen de cloud en de fabriek is doorgekruist.', 'Three places above one another: cloud, edge layer and PLC. The internet connection between the cloud and the plant is crossed out.'),
    draw: {
      places: [
        { name: L('cloud', 'cloud'), where: L('datacenter ver weg', 'a data centre far away'), job: L('mag even wachten', 'can wait a while') },
        { name: L('edge-laag', 'edge layer'), where: L('in de fabriek', 'in the plant'), job: L('werkt zonder internet', 'works without internet') },
        { name: L('PLC', 'PLC'), where: L('bij de machine', 'at the machine'), job: L('binnen milliseconden', 'within milliseconds') },
      ],
      cut: L('internet weg', 'internet down'),
    },
    parts: [
      P('PLC', 'PLC', 'Deze computer bij de machine stuurt die aan. Hier hoort wat binnen milliseconden moet gebeuren.', 'This computer at the machine runs it. What must happen within milliseconds belongs here.'),
      P('Edge-laag', 'Edge layer', 'Dit zijn computers in de fabriek zelf. Wat daarop draait, werkt zonder internet door.', 'These computers are in the plant. What runs on them works without internet.'),
      P('Cloud', 'Cloud', 'Dit is een datacenter ver weg. Een maandrapport mag even wachten.', 'This is a data centre far away. A monthly report can wait a while and fits here.'),
      P('Het kruis', 'The cross', 'Is het internet weg, dan werken de onderste twee door. Hoe lang dat kan, heet site-autonomie.', 'With the internet down, the lower two keep working. How long that can last is called site autonomy.'),
    ],
    work: L('Een bottelarij print etiketten. Jij vraagt waar de teksten staan. Alleen in de cloud? Dan stopt het printen zonder internet, dus zet je ze ook op de edge-laag.', 'A bottling plant prints labels. You ask where the texts are kept. Only in the cloud? Then printing stops without internet, so you put them on the edge layer too.'),
  },

  'eng.ot.orderflow.backflush': {
    shape: 'twoway',
    name: L('Twee stromen in de fabriek', 'Two flows in the plant'),
    own: true,
    alt: L('ERP boven, MES in het midden, PLC onder. Links gaan productieorder en recept omlaag, rechts gaan tellingen en terugmelding omhoog.', 'ERP on top, MES in the middle, PLC below. On the left production order and recipe go down, on the right counts and confirmation go up.'),
    draw: {
      systems: [L('ERP', 'ERP'), L('MES', 'MES'), L('PLC', 'PLC')],
      down: [L('productieorder', 'production order'), L('recept', 'recipe')], up: [L('terugmelding', 'confirmation'), L('tellingen', 'counts')],
      downName: L('omlaag', 'down'), upName: L('omhoog', 'up'),
    },
    parts: [
      P('ERP', 'ERP', 'Dit bedrijfssysteem zegt met een productieorder wat er gemaakt moet worden.', 'This business system says with a production order what must be made.'),
      P('MES', 'MES', 'Dit productiesysteem geeft de order aan een lijn en verzamelt de tellingen.', 'This production system gives the order to a line and collects the counts.'),
      P('PLC', 'PLC', 'Deze computer stuurt de machine aan, met de instellingen uit het recept.', 'This computer runs the machine, with the settings from the recipe.'),
      P('Terugmelding', 'Confirmation', 'Dit bericht vertelt het ERP hoeveel er goed en afgekeurd is, en hoeveel uur het kostte.', 'This message tells the ERP how much is good and rejected, and how many hours it took.'),
    ],
    work: L('De pallets staan klaar, maar in het ERP loopt de order nog. Ga rechts van onder naar boven: telde de PLC, kreeg het MES dat, is er teruggemeld?', 'The pallets are ready, but in the ERP the order still runs. Go up the right side: did the PLC count, did the MES get it, was it confirmed?'),
  },

  'eng.ot.historian.spike': {
    shape: 'deadband',
    name: L('De deadband', 'The deadband'),
    own: true,
    alt: L('Temperaturen als stippen in de tijd met een band rond de laatst bewaarde waarde. Alleen de stippen die buiten de band vallen worden bewaard.', 'Temperatures as dots over time with a band around the last stored value. Only the dots that fall outside the band are stored.'),
    draw: {
      readings: [180, 180.2, 180.1, 180.4, 180.7, 180.6, 180.9, 181, 181.4, 181.3, 181.1, 180.7, 180.8, 180.6], band: 0.5, unit: '°C',
      value: L('temperatuur', 'temperature'), time: L('tijd', 'time'), stored: L('bewaard', 'stored'), skipped: L('niet bewaard', 'not stored'), name: L('deadband', 'deadband'),
    },
    parts: [
      P('Historian', 'Historian', 'Deze database bewaart meetwaarden met hun tijdstip, jarenlang.', 'This database keeps readings with their time, for years.'),
      P('Deadband', 'Deadband', 'Dit is een drempel. De band loopt hier een halve graad boven en onder de laatst bewaarde waarde.', 'This is a threshold. Here the band runs half a degree above and below the last stored value.'),
      P('Kleine stip', 'Small dot', 'Deze waarde bleef binnen de band. Ze is wel gemeten, maar wordt niet bewaard.', 'This value stayed inside the band. It was measured, but it is not stored.'),
      P('Grote stip', 'Large dot', 'Deze waarde viel buiten de band. Ze wordt bewaard en de band schuift mee.', 'This value fell outside the band. It is stored and the band moves with it.'),
    ],
    work: L('Bij een koelcel staat de deadband op 2 °C. Een stijging van 1,5 °C zie je later dus niet terug. Jij vraagt welke verandering kwaliteit wil zien en stelt een kleinere drempel voor.', 'For a cold store the deadband is 2 °C. So you will not see a rise of 1.5 °C afterwards. You ask which change quality wants to see and suggest a smaller threshold.'),
  },

  'eng.ot.opcua.companion': {
    shape: 'nodetree',
    name: L('Informatiemodel van OPC UA', 'OPC UA information model'),
    // The brochure of the OPC Foundation, chapter "The next OPC generation": released in 2008, later IEC 62541.
    // The first parts of the text were released in 2006: https://www.opcconnect.com/ua.php
    source: 'https://opcfoundation.org/opcua-en.pdf',
    by: L('OPC Foundation, 2008; ook IEC 62541', 'OPC Foundation, 2008; also IEC 62541'),
    alt: L('Een boom: een machine met een spuitunit en een sluitunit, met temperaturen en sluitkracht met eenheid. Daaronder één kale regel uit een registerlijst.', 'A tree: a machine with an injection unit and a clamping unit, with temperatures and clamping force with units. Below it, one bare line from a register list.'),
    draw: {
      root: L('Machine', 'Machine'),
      objects: [
        { name: L('Spuitunit', 'Injection unit'), values: [{ name: L('Temperatuur zone 1', 'Temperature zone 1'), value: '215 °C' }, { name: L('Temperatuur zone 2', 'Temperature zone 2'), value: '220 °C' }] },
        { name: L('Sluitunit', 'Clamping unit'), values: [{ name: L('Sluitkracht', 'Clamping force'), value: '800 kN' }] },
      ],
      bare: L('kale lijst', 'bare list'), register: L('register 40001', 'register 40001'), number: 215,
    },
    parts: [
      P('Boom', 'Tree', 'De machine toont haar gegevens als een boom. Zo zie je bij welk onderdeel een waarde hoort.', 'The machine shows its data as a tree. That way you see which part a value belongs to.'),
      P('Naam en eenheid', 'Name and unit', 'Temperatuur zone 2 is 220 °C en de sluitkracht 800 kN (kilonewton). Je hoeft niets te raden.', 'Temperature zone 2 is 220 °C and the clamping force 800 kN (kilonewtons). You need not guess.'),
      P('Kale lijst', 'Bare list', 'Register 40001 is een genummerd geheugenvakje in de besturing. Is 215 een temperatuur of een telling?', 'Register 40001 is a numbered memory slot in the controller. Is 215 a temperature or a count?'),
    ],
    work: L('Het MES moet de sluitkracht gaan bewaren. Jij loopt met de technicus de boom af: Machine, Sluitunit, Sluitkracht. Staat die er niet in, dan vraag je de machinebouwer om die toe te voegen.', 'The MES has to start keeping the clamping force. With the technician you walk down the tree: Machine, Clamping unit, Clamping force. If it is missing, you ask the machine builder to add it.'),
  },

  'eng.ot.mqtt.case': {
    shape: 'pubsub',
    name: L('Publish en subscribe', 'Publish and subscribe'),
    // https://en.wikipedia.org/wiki/MQTT : Stanford-Clark and Nipper, 1999, broker, publish and subscribe
    source: 'https://en.wikipedia.org/wiki/MQTT',
    by: L('MQTT: Stanford-Clark en Nipper, 1999', 'MQTT: Stanford-Clark and Nipper, 1999'),
    alt: L('Een zender stuurt een bericht naar de broker in het midden. De broker stuurt het door naar twee geabonneerde lezers, niet naar de derde.', 'A sender sends a message to the broker in the middle. The broker passes it to two subscribed readers, not to the third.'),
    draw: {
      sends: L('zender', 'sender'), reads: L('lezers', 'readers'), sender: L('oven 2', 'oven 2'), broker: L('broker', 'broker'),
      readers: [{ name: L('scherm', 'screen'), asked: true }, { name: L('rapport', 'report'), asked: true }, { name: L('planning', 'planning'), asked: false }],
      none: L('niet geabonneerd', 'not subscribed'), address: L('topic', 'topic'), topic: L('bakkerij/oven2/status', 'bakery/oven2/status'),
    },
    parts: [
      P('Zender', 'Sender', 'Oven 2 stuurt een bericht over zijn status. De oven hoeft niet te weten wie het leest.', 'Oven 2 sends a message about its status. The oven does not need to know who reads it.'),
      P('Broker', 'Broker', 'Deze server ontvangt elk bericht en stuurt het door naar wie geabonneerd is.', 'This server receives every message and passes it on to whoever is subscribed.'),
      P('Lezers', 'Readers', 'Het scherm en het rapport krijgen het bericht. De planning is niet geabonneerd.', 'The screen and the report get the message. The planning is not subscribed.'),
      P('Topic', 'Topic', 'Dit is het adres van het bericht, in lagen: bakkerij, oven, status.', 'This is the address of the message, in layers: bakery, oven, status.'),
    ],
    work: L('Er komt een energiedashboard bij. Aan de oven verandert niets: je abonneert het dashboard op bakkerij/oven2/status. Vraag wel wie er mag meelezen.', 'An energy dashboard is added. Nothing changes at the oven: you subscribe the dashboard to bakery/oven2/status. But ask who is allowed to read along.'),
  },

  'eng.ot.uns.case': {
    shape: 'spaghetti',
    name: L('Punt-tot-punt of een hub', 'Point-to-point or a hub'),
    // https://www.hivemq.com/blog/bringing-clarity-to-unified-namespace-approach/ : the term is Walker Reynolds'
    source: 'https://www.hivemq.com/blog/bringing-clarity-to-unified-namespace-approach/',
    by: L('Unified namespace: meestal toegeschreven aan Walker Reynolds', 'Unified namespace: usually credited to Walker Reynolds'),
    alt: L('Boven zes systemen die elk met elk verbonden zijn, met 15 koppelingen. Onder dezelfde zes rond één hub, met 6 koppelingen.', 'Above, six systems each linked to each, with 15 links. Below, the same six around one hub, with 6 links.'),
    draw: { systems: 6, pair: L('punt-tot-punt', 'point-to-point'), star: L('met een hub', 'with a hub'), hub: L('hub', 'hub'), links: L('koppelingen', 'links') },
    parts: [
      P('Punt-tot-punt', 'Point-to-point', 'Elk paar systemen krijgt een eigen koppeling. Praten alle zes met elkaar, dan zijn dat er 15.', 'Every pair of systems gets its own link. If all six talk to each other, that makes 15.'),
      P('Hub', 'Hub', 'Alle systemen praten met één knooppunt. Elk systeem heeft dan maar één koppeling nodig, samen 6.', 'All systems talk to one node. Each system then needs only one link, 6 in total.'),
      P('Unified namespace', 'Unified namespace', 'Dit idee gebruikt zo’n hub. Elk systeem zet daar zijn actuele gegevens neer, in één gedeelde structuur.', 'This idea uses such a hub. Every system puts its current data there, in one shared structure.'),
    ],
    work: L('Een fabriek met zes systemen wil er een zevende bij. Van punt tot punt zijn dat hooguit zes nieuwe koppelingen, met een hub is het er één. Leg die som naast de offerte.', 'A plant with six systems wants a seventh. Point-to-point that can take up to six new links, with a hub it takes one. Put that sum next to the quotation.'),
  },

  'eng.ot.change.online': {
    shape: 'steps',
    name: L('Wijzigingsbeheer (MOC)', 'Management of change (MOC)'),
    // https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119 : paragraph (l), management of change
    // Emergency changes (opened 29 Dec): CCPS Key Principles for MOC, updated January 2024, principle 4: a detailed review as
    // soon as possible after implementation. https://www.aiche.org/sites/default/files/html/ccps/3028311/V1/files/downloads/MOC%20final%20Jan%202024.pdf
    source: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119',
    by: L('Procesveiligheid, o.a. OSHA 1910.119 (VS)', 'Process safety, e.g. OSHA 1910.119 (US)'),
    alt: L('Vijf pijlen onder elkaar: aanvraag, beoordeling, test, uitvoering en documentatie, elk met wat er dan gebeurt.', 'Five arrows below each other: request, assessment, test, carry out and documentation, each with what happens then.'),
    draw: {
      steps: [
        { label: L('aanvraag', 'request'), ask: L('wat je wilt en waarom', 'what you want and why') },
        { label: L('beoordeling', 'assessment'), ask: L('risico’s wegen, dan akkoord', 'weigh the risks, then approve') },
        { label: L('test', 'test'), ask: L('eerst uitproberen', 'try it out first') },
        { label: L('uitvoering', 'carry out'), ask: L('daarna pas in de machine', 'into the machine') },
        { label: L('documentatie', 'documentation'), ask: L('de nieuwe referentieversie', 'the new baseline') },
      ],
    },
    parts: [
      P('Aanvraag en beoordeling', 'Request and assessment', 'Je schrijft op wat je wilt en waarom. Een bevoegd persoon moet de risico’s wegen, dan akkoord geven.', 'You write down what you want and why. An authorised person must weigh the risks, then approve.'),
      P('Test en uitvoering', 'Test and carry out', 'De programmeur moet de wijziging eerst uitproberen. Ze gaat daarna pas in de machine.', 'The programmer has to try it out first. If it works, the change goes into the machine.'),
      P('Documentatie', 'Documentation', 'Je noteert wie wat wanneer veranderde. Dit is de nieuwe referentieversie, om later mee te vergelijken.', 'You note who changed what and when. This is the new baseline, to compare with later.'),
      P('Spoed', 'Urgent', 'Spoed mag eerst, met akkoord van een bevoegd persoon. Beoordelen en documenteren volgen zo snel mogelijk.', 'Urgent changes may go first, with an authorised person’s approval. Assessment and documentation follow as soon as possible.'),
    ],
    work: L('Een operator wil de band sneller laten lopen. Jij schrijft de aanvraag op en zoekt wie de risico’s beoordeelt. Pas na akkoord en een test past de monteur het programma aan.', 'An operator wants the belt to run faster. You write the request down and find who assesses the risks. Only after approval and a test does the technician change the program.'),
  },

  'eng.ot.governance.models': {
    shape: 'itot',
    name: L('Drie modellen voor IT en OT', 'Three models for IT and OT'),
    own: true,
    alt: L('Drie tekeningen. OT zit binnen IT, of OT zit binnen engineering en volgt de standaarden van IT, of IT en de fabrieken vullen samen één team.', 'Three drawings. OT sits inside IT, or OT sits inside engineering and follows IT standards, or IT and the plants fill one joint team.'),
    draw: {
      names: [L('OT valt onder IT', 'OT sits under IT'), L('OT blijft bij engineering', 'OT stays with engineering'), L('Gezamenlijk team', 'Joint team')],
      it: L('IT', 'IT'), ot: L('OT', 'OT'), engineering: L('engineering', 'engineering'), standards: L('standaarden', 'standards'), plants: L('fabriek', 'plant'), team: L('OT-team', 'OT team'),
    },
    parts: [
      P('IT en OT', 'IT and OT', 'IT is de automatisering van kantoor. OT is de techniek die de machines bestuurt.', 'IT is the computing of the office. OT is the technology that runs machines.'),
      P('1. OT valt onder IT', '1. OT sits under IT', 'De IT-directeur leidt ook het OT-team. Dat geeft één beleid, maar soms te weinig gevoel voor productie.', 'The IT director also leads the OT team. That gives one policy, but perhaps little feel for production.'),
      P('2. OT blijft bij engineering', '2. OT stays with engineering', 'De mensen die de machines kennen, houden de techniek. Ze volgen wel de standaarden van IT.', 'The people who know the machines keep the technology. They do follow the standards of IT.'),
      P('3. Gezamenlijk team', '3. Joint team', 'IT en de fabriek leveren elk mensen voor één team. Spreek af wie beslist.', 'IT and the plant each supply people for one team. Agree who decides.'),
    ],
    work: L('Een directeur vraagt welk model het beste is. Jij zegt dat vakmensen het daarover oneens zijn. Vraag eerst wie nu beslist over een update op een lijn-pc: dat laat zien welk model er al is.', 'A director asks which model is best. You say that specialists disagree. First ask who now decides about an update on a line PC: that shows which model is already there.'),
  },
};
