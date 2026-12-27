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
    by: L('ISA-95, ook uitgegeven als IEC 62264. Eerste deel uit 2000. De piramide is een gangbare manier om het te tekenen', 'ISA-95, also published as IEC 62264. First part in 2000. The pyramid is a common way to draw it'),
    alt: L('Een piramide met vijf niveaus, van 0 onderaan tot 4 bovenaan. Ernaast staat hoe snel elk niveau beslist: van maanden bovenaan tot seconden beneden.', 'A pyramid with five levels, 0 at the bottom and 4 at the top. Beside it is how fast each level decides, from months to seconds.'),
    draw: {
      levels: [L('ERP', 'ERP'), L('MES', 'MES'), L('PLC, SCADA', 'PLC, SCADA'), L('sensoren', 'sensors'), L('proces', 'process')],
      scale: L('tijdschaal', 'timescale'),
      times: [L('maanden tot dagen', 'months to days'), L('dagen tot seconden', 'days to seconds'), L('seconden en minder', 'seconds and less')],
    },
    parts: [
      P('Nummers', 'Numbers', 'Hoe lager het nummer, hoe dichter het niveau bij het echte maken van het product staat.', 'The lower the number, the closer the level is to the actual making of the product.'),
      P('PLC, SCADA', 'PLC, SCADA', 'Een PLC is de computer die een machine aanstuurt. Met SCADA volgt een operator de installatie.', 'A PLC is the computer that runs a machine. With SCADA an operator watches the whole installation.'),
      P('MES en ERP', 'MES and ERP', 'Het MES stuurt de orders op de lijnen. Het ERP plant klanten, inkoop en voorraad.', 'The MES runs the orders on the lines. The ERP plans customers, purchasing and stock.'),
      P('Tijdschaal', 'Timescale', 'Rechts gaat het van maanden tot dagen bovenaan, via dagen tot seconden, naar seconden en minder.', 'From top to bottom: months to days, then days to seconds, then seconds and less.'),
    ],
    work: L('Een leverancier biedt een programma aan dat elke dienst de orders over de lijnen verdeelt. Jij zet het bij niveau 3, want het rekent in diensten en uren.', 'A supplier offers a program that spreads the orders over the lines every shift. You put it at level 3, because it works in shifts and hours.'),
  },

  'eng.ot.purdue.meaning': {
    shape: 'netlayers',
    name: L('Het Purdue-model met DMZ', 'The Purdue model with a DMZ'),
    // https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture : Williams and the consortium, 1990s,
    // levels 0 to 4. The DMZ is not in it; practice added it (the lesson says the same).
    source: 'https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture',
    by: L('Theodore Williams en een consortium rond Purdue University, begin jaren negentig. De DMZ kwam later uit de praktijk', 'Theodore Williams and a consortium around Purdue University, early 1990s. The DMZ came later, from practice'),
    alt: L('Netwerklagen: boven 5 en 4 van kantoor, dan 3.5 de industriële DMZ, onder 3 tot 0 van de fabriek. De rechte weg van 4 naar 3 is doorgekruist.', 'Network layers: office layers 5 and 4, the industrial DMZ at 3.5, plant layers 3 to 0. The direct way from 4 to 3 is crossed out.'),
    draw: {
      office: [{ level: 5, name: L('bedrijfsnetwerk', 'enterprise network') }, { level: 4, name: L('kantoornetwerk', 'office network') }],
      dmz: { level: 3.5, name: L('industriële DMZ', 'industrial DMZ') },
      plant: [3, 2, 1, 0], plantName: L('fabrieksnetwerk', 'plant network'), no: L('niet direct', 'no direct line'),
    },
    parts: [
      P('Laag 5 en 4', 'Layers 5 and 4', 'Dit zijn de netwerken van het hele bedrijf en van het kantoor op de site.', 'These are the networks of the whole company and of the office at the site.'),
      P('Industriële DMZ', 'Industrial DMZ', 'DMZ betekent gedemilitariseerde zone. Het is een tussennetwerk waar het verkeer wordt gecontroleerd.', 'DMZ means demilitarized zone. It is an in-between network where the traffic is checked.'),
      P('Laag 3 tot 0', 'Layers 3 to 0', 'Dit is het fabrieksnetwerk, met de productiesystemen, de besturingen en de machines.', 'This is the plant network, with the production systems, the controllers and the machines.'),
      P('Het kruis', 'The cross', 'Kantoor en fabriek praten niet direct met elkaar. Beide kanten praten alleen met de DMZ.', 'There is no direct line between office and plant. Both sides talk only to the DMZ.'),
    ],
    work: L('Het lab op kantoor wil de meetwaarden van een oven hebben. Jij tekent de weg: de fabriek zet ze klaar in de DMZ, en het lab haalt ze daar op.', 'The lab in the office wants the readings of an oven. You draw the way: the plant puts them ready in the DMZ, and the lab collects them there.'),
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
      P('Onderneming en site', 'Enterprise and site', 'De onderneming is het hele bedrijf, hier de drankgroep. Een site is één vestiging.', 'The enterprise is the whole company, here the drinks group. A site is one location.'),
      P('Gebied', 'Area', 'Een gebied is een deel van die vestiging, zoals de afdeling waar de flessen worden gevuld.', 'An area is a part of that location, such as the department where the bottles are filled.'),
      P('Werkcentrum', 'Work center', 'Dit is een groep apparatuur die samen één soort werk doet, zoals een vullijn.', 'This is a group of equipment that together does one kind of work, such as a filling line.'),
      P('Werkeenheid', 'Work unit', 'Dit is de kleinste doos. In het voorbeeld is dat de vuller van lijn 2.', 'This is the smallest box. In the example it is the filler of line 2.'),
    ],
    work: L('Je wilt weten hoe warm de vuller is. Je noemt de meetwaarde van buiten naar binnen: drankgroep/zwolle/afvullen/lijn2/vuller/temperatuur.', 'You want to know how warm the filler is. You name the reading from the outside in: drinks group/zwolle/filling/line2/filler/temperature.'),
  },

  'eng.ot.hierarchy.case': {
    shape: 'lenses',
    name: L('De vier werkgebieden van MOM', 'The four operations areas of MOM'),
    // https://en.wikipedia.org/wiki/ANSI/ISA-95 : production, maintenance, quality and inventory operations
    source: 'https://en.wikipedia.org/wiki/ANSI/ISA-95',
    by: L('ISA-95, deel 3', 'ISA-95, part 3'),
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
      P('Productie en kwaliteit', 'Production and quality', 'Productie laat de potten vullen. Kwaliteit laat het gewicht controleren, zodat de inhoud klopt.', 'Production has to fill the jars. Quality has to check the weight, so that the content is right.'),
      P('Onderhoud en voorraad', 'Maintenance and inventory', 'Onderhoud moet de vuller smeren. Voorraad moet de deksels klaarleggen, anders staat de lijn stil.', 'Maintenance must grease the filler. Inventory must have lids ready, or the line stops.'),
    ],
    work: L('Voor een order van 500 potten jam vraag je de leverancier per vak: kan uw pakket de vuller smeren inplannen? Zo niet, dan weet je dat vóór de koop.', 'For an order of 500 jars of jam you ask the supplier box by box: can your package plan when to grease the filler? If not, you know before buying.'),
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
      P('PLC', 'PLC', 'Deze computer bij de machine stuurt haar aan. Wat binnen milliseconden moet gebeuren, hoort hier.', 'This computer at the machine runs it. What must happen within milliseconds belongs here.'),
      P('Edge-laag', 'Edge layer', 'Dit zijn computers in de fabriek. Wat daarop draait, werkt zonder internet door.', 'These are computers in the plant. What runs on them works without internet.'),
      P('Cloud', 'Cloud', 'Dit is bijvoorbeeld een datacenter ver weg van een leverancier. Wat daar draait, mag even wachten.', 'This is a data centre far away, run by a supplier. What runs there can wait a while.'),
      P('Het kruis', 'The cross', 'Als het internet wegvalt, werken de twee onderste plekken door. Hoe lang dat kan, heet site-autonomie.', 'With the internet down, the lower two places keep working. How long is called site autonomy.'),
    ],
    work: L('Een bottelarij drukt op elke doos een etiket. Jij vraagt waar de etiketteksten staan. Staan ze alleen in de cloud, dan zet je ze ook op de edge-laag.', 'A bottling plant prints a label on every box. You ask where the label texts are kept. If only in the cloud, you put them on the edge layer too.'),
  },

  'eng.ot.orderflow.backflush': {
    shape: 'twoway',
    name: L('Twee stromen tussen kantoor en vloer', 'Two flows between office and floor'),
    own: true,
    alt: L('ERP boven, MES in het midden, PLC onder. Links gaan productieorder en recept omlaag, rechts gaan tellingen en terugmelding omhoog.', 'ERP on top, MES in the middle, PLC below. On the left production order and recipe go down, on the right counts and confirmation go up.'),
    draw: {
      systems: [L('ERP', 'ERP'), L('MES', 'MES'), L('PLC', 'PLC')],
      down: [L('productieorder', 'production order'), L('recept', 'recipe')], up: [L('terugmelding', 'confirmation'), L('tellingen', 'counts')],
      downName: L('omlaag', 'down'), upName: L('omhoog', 'up'),
    },
    parts: [
      P('ERP', 'ERP', 'Dit is het bedrijfssysteem. Het zegt wat er gemaakt moet worden en houdt de voorraad bij.', 'This is the business system. It says what has to be made and keeps the stock.'),
      P('MES', 'MES', 'Dit systeem maakt van een order werk voor een lijn en verzamelt de resultaten.', 'This system turns an order into work for a line and collects the results.'),
      P('PLC', 'PLC', 'Dit is de besturing van de machine. Zij krijgt de instellingen en telt wat er gemaakt is.', 'This is the controller of the machine. It gets the settings and counts what has been made.'),
      P('Terugmelding', 'Confirmation', 'Dit bericht zegt hoeveel goed en afgekeurd is gemaakt en hoeveel uur dat kostte.', 'This message says how many good and rejected parts were made and how many hours it took.'),
    ],
    work: L('Een planner ziet in het ERP niet dat een order klaar is. Jij loopt rechts van onder naar boven: telt de PLC, heeft het MES de telling, is er teruggemeld?', 'A planner cannot see in the ERP that an order is done. You walk up the right side: does the PLC count, has the MES got it, was it confirmed?'),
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
      P('Band', 'Band', 'De drempel loopt een halve graad boven en onder de laatst bewaarde waarde.', 'The threshold runs half a degree above and below the last stored value.'),
      P('Grote stip', 'Large dot', 'Deze waarde viel buiten de band. Ze wordt bewaard en de band schuift mee.', 'This value fell outside the band. It is stored and the band moves with it.'),
      P('Kleine stip', 'Small dot', 'Deze waarde bleef binnen de band. Ze is wel gemeten, maar wordt niet bewaard.', 'This value stayed inside the band. It was measured, but it is not stored.'),
      P('Historian', 'Historian', 'Dit is de database die meetwaarden met hun tijdstip jarenlang bewaart.', 'This is the database that keeps readings with their time for years.'),
    ],
    work: L('Een beheerder zet de drempel voor een koelcel op 2 °C. Jij vraagt welke verandering de kwaliteitsdienst nog wil terugzien, en kiest de deadband daar ruim onder.', 'An administrator sets the threshold for a cold store to 2 °C. You ask which change the quality team still wants to see, and choose the deadband well below it.'),
  },

  'eng.ot.opcua.companion': {
    shape: 'nodetree',
    name: L('Het informatiemodel van OPC UA', 'The information model of OPC UA'),
    // https://en.wikipedia.org/wiki/OPC_Unified_Architecture : OPC Foundation, IEC 62541, information model
    source: 'https://en.wikipedia.org/wiki/OPC_Unified_Architecture',
    by: L('OPC Foundation, ook uitgegeven als IEC 62541', 'OPC Foundation, also published as IEC 62541'),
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
      P('OPC UA', 'OPC UA', 'Dit is een open standaard om data uit machines te lezen. De machine biedt deze boom aan.', 'This is an open standard for reading data from machines. The machine offers this tree.'),
      P('Boom', 'Tree', 'Elk onderdeel hangt onder een ander. Zo zie je bij welk deel van de machine een waarde hoort.', 'Each item hangs under another. That shows which part of the machine a value belongs to.'),
      P('Naam en eenheid', 'Name and unit', 'Bij Temperatuur zone 2 staat 220 °C, dus niemand hoeft te raden wat het getal betekent.', 'Temperature zone 2 reads 220 °C, so nobody has to guess what the number means.'),
      P('Kale lijst', 'Bare list', 'Een nummer als register 40001 zegt alleen waar iets staat, niet wat het betekent.', 'A number like register 40001 only says where something is kept, not what it means.'),
    ],
    work: L('Het MES-team zoekt de sluitkracht. Jij bladert met hen door de boom: Machine, Sluitunit, Sluitkracht. Staat ze er niet in, dan vraag je de bouwer haar toe te voegen.', 'The MES team looks for the clamping force. You browse the tree with them: Machine, Clamping unit, Clamping force. If it is missing, you ask the builder to add it.'),
  },

  'eng.ot.mqtt.case': {
    shape: 'pubsub',
    name: L('Publish en subscribe', 'Publish and subscribe'),
    // https://en.wikipedia.org/wiki/MQTT : Stanford-Clark and Nipper, 1999, broker, publish and subscribe
    source: 'https://en.wikipedia.org/wiki/MQTT',
    by: L('Het protocol MQTT: Andy Stanford-Clark (IBM) en Arlen Nipper, 1999', 'The MQTT protocol: Andy Stanford-Clark (IBM) and Arlen Nipper, 1999'),
    alt: L('Een zender stuurt een bericht naar de broker in het midden. De broker stuurt het door naar twee geabonneerde lezers, niet naar de derde.', 'A sender sends a message to the broker in the middle. The broker passes it to two subscribed readers, not to the third.'),
    draw: {
      sends: L('zender', 'sender'), reads: L('lezers', 'readers'), sender: L('oven 2', 'oven 2'), broker: L('broker', 'broker'),
      readers: [{ name: L('scherm', 'screen'), asked: true }, { name: L('rapport', 'report'), asked: true }, { name: L('planning', 'planning'), asked: false }],
      none: L('niet geabonneerd', 'not subscribed'), address: L('topic', 'topic'), topic: L('bakkerij/oven2/status', 'bakery/oven2/status'),
    },
    parts: [
      P('Zender', 'Sender', 'Hier publiceert oven 2 een bericht, zonder te weten wie het leest. Dat heet publish.', 'Here oven 2 publishes a message without knowing who reads it. That is called publish.'),
      P('Broker', 'Broker', 'Dit is de server in het midden. Hij ontvangt elk bericht en stuurt het door.', 'This is the server in the middle. It receives every message and passes it on.'),
      P('Lezers', 'Readers', 'Het scherm en het rapport zijn geabonneerd op dit topic. De planning is niet geabonneerd.', 'The screen and the report are subscribed to this topic. The planning is not subscribed.'),
      P('Topic', 'Topic', 'Dit is het adres van het bericht, met lagen die door schuine strepen gescheiden zijn.', 'This is the address of the message, with layers separated by slashes.'),
    ],
    work: L('Er komt een energiedashboard bij. Aan de oven verandert niets: je abonneert het nieuwe dashboard op bakkerij/oven2/status en het ontvangt de berichten.', 'An energy dashboard is added. Nothing changes at the oven: you subscribe the new dashboard to bakery/oven2/status and it receives the messages.'),
  },

  'eng.ot.uns.case': {
    shape: 'spaghetti',
    name: L('Punt-tot-punt of een hub', 'Point-to-point or a hub'),
    // https://www.hivemq.com/blog/bringing-clarity-to-unified-namespace-approach/ : the term is Walker Reynolds'
    source: 'https://www.hivemq.com/blog/bringing-clarity-to-unified-namespace-approach/',
    by: L('Het idee van de unified namespace wordt meestal toegeschreven aan Walker Reynolds. Het is geen norm', 'The idea of the unified namespace is usually credited to Walker Reynolds. It is not a standard'),
    alt: L('Boven zes systemen die elk met elk verbonden zijn, met 15 koppelingen. Onder dezelfde zes rond één hub, met 6 koppelingen.', 'Above, six systems each linked to each, with 15 links. Below, the same six around one hub, with 6 links.'),
    draw: { systems: 6, pair: L('punt-tot-punt', 'point-to-point'), star: L('met een hub', 'with a hub'), hub: L('hub', 'hub'), links: L('koppelingen', 'links') },
    parts: [
      P('Punt-tot-punt', 'Point-to-point', 'Elk paar systemen krijgt een eigen koppeling. Zes systemen kunnen er dan 15 hebben.', 'Every pair of systems gets its own link. Six systems can then have 15 of them.'),
      P('Hub', 'Hub', 'Alle systemen praten met één knooppunt. Elk systeem heeft daarvoor maar één koppeling nodig.', 'All systems talk to one node. Each system needs only one link for that.'),
      P('Unified namespace', 'Unified namespace', 'Volgens dit idee zet elk systeem zijn gegevens op die ene plek, in één gedeelde opbouw.', 'In this idea every system puts its data in that one place, in one shared structure.'),
    ],
    work: L('Een fabriek met zes systemen wil er een zevende bij. Zonder hub kunnen dat zes nieuwe koppelingen zijn, met een hub is het er één. Dat reken je voor.', 'A plant with six systems wants a seventh. Without a hub that can mean six new links, with a hub it is one. You show them that sum.'),
  },

  'eng.ot.change.online': {
    shape: 'moc',
    name: L('Wijzigingsbeheer (MOC)', 'Management of change (MOC)'),
    // https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119 : paragraph (l), management of change
    source: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119',
    by: L('Uit de procesveiligheid. In de VS eist de regel OSHA 1910.119 het voor processen met zeer gevaarlijke stoffen', 'From process safety. In the US the rule OSHA 1910.119 requires it for processes with highly hazardous chemicals'),
    alt: L('Vier stappen onder elkaar: aanvragen, beoordelen en goedkeuren, testen en uitvoeren, controleren en vastleggen. Ze komen uit bij de referentieversie.', 'Four steps from top to bottom: request, assess and approve, test and carry out, check and record. They end in the baseline.'),
    draw: {
      steps: [L('aanvragen', 'request'), L('beoordelen en goedkeuren', 'assess and approve'), L('testen en uitvoeren', 'test and carry out'), L('controleren en vastleggen', 'check and record')],
      base: L('referentieversie', 'baseline'), note: L('de laatst goedgekeurde versie', 'the last approved version'),
    },
    parts: [
      P('Aanvragen', 'Request', 'Met management of change, kort MOC, schrijf je eerst op wat je wilt veranderen en waarom.', 'With management of change, MOC for short, you first write down what you want to change and why.'),
      P('Beoordelen en goedkeuren', 'Assess and approve', 'Iemand weegt het risico voor veiligheid, kwaliteit en productie, en zegt ja of nee.', 'Someone weighs the risk to safety, quality and production, and says yes or no.'),
      P('Testen en uitvoeren', 'Test and carry out', 'Je probeert de wijziging eerst uit en voert haar daarna pas in.', 'You try the change out first and only then put it in.'),
      P('Controleren en vastleggen', 'Check and record', 'Je kijkt of het werkt en noteert wie wat wanneer veranderde. Dat wordt de nieuwe referentieversie.', 'You check that it works and note who changed what and when. That becomes the new baseline.'),
    ],
    work: L('Een operator wil de band sneller laten lopen. Jij schrijft de vraag op en zoekt wie het risico beoordeelt. Pas na akkoord past de monteur het programma aan.', 'An operator wants the belt to run faster. You write the request down and find who assesses the risk. Only after approval does the technician change the program.'),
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
      P('IT en OT', 'IT and OT', 'IT is de automatisering van kantoor. OT is de techniek die de machines bestuurt.', 'IT is the computing of the office. OT is the technology that controls the machines.'),
      P('OT onder IT', 'OT under IT', 'Er is één beleid voor netwerk en beveiliging. Het risico is te weinig gevoel voor productie.', 'There is one policy for network and security. The risk is too little feel for production.'),
      P('Bij engineering', 'With engineering', 'De techniek blijft dicht bij het werk en volgt de standaarden die IT stelt.', 'The technology stays close to the work and follows the standards that IT sets.'),
      P('Gezamenlijk team', 'Joint team', 'Mensen van IT en uit de fabriek zorgen samen voor de techniek op de vloer.', 'People from IT and from the plant look after the technology on the floor together.'),
    ],
    work: L('Een directeur vraagt welk model het beste is. Jij zegt dat vakmensen het daarover oneens zijn en vraagt eerst wie nu beslist over een update op een lijn-pc.', 'A director asks which model is best. You say that specialists disagree on this and first ask who decides now about an update on a line PC.'),
  },
};
