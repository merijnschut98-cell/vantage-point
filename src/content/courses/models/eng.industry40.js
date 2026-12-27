// Model cards of eng.industry40: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with
// the lesson. source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The names and
// numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.industry40.dimensions.measure': {
    shape: 'sixchecks',
    name: L('Zes vragen over data', 'Six questions about data'),
    // DAMA UK working group, The six primary dimensions for data quality assessment, October 2013; the six also at
    // https://www.gov.uk/government/news/meet-the-data-quality-dimensions
    source: 'https://www.gov.uk/government/news/meet-the-data-quality-dimensions',
    by: L('DAMA UK (Britse vereniging voor datamanagement), 2013', 'DAMA UK (British data management association), 2013'),
    alt: L('Een regel uit een stoplog met zes vakken eronder: volledig, uniek, op tijd, valide, juist en consistent.', 'A line from a stop log with six boxes below it: complete, unique, on time, valid, accurate and consistent.'),
    draw: {
      record: L('één regel uit het stoplog', 'one line of the stop log'),
      checks: [['empty', L('volledig', 'complete')], ['twice', L('uniek', 'unique')], ['clock', L('op tijd', 'on time')], ['range', L('valide', 'valid')], ['target', L('juist', 'accurate')], ['differ', L('consistent', 'consistent')]],
    },
    parts: [
      P('Volledig en uniek', 'Complete and unique', 'Neem één regel uit het stoplog. Is alles ingevuld en staat de stop er maar eenmaal in?', 'Take one line of the stop log. Is everything filled in, and is the stop in there once?'),
      P('Op tijd en valide', 'On time and valid', 'Zijn de gegevens er als je beslist? Past de waarde binnen wat kan?', 'Are the data there when you decide? Does the value fit what is possible?'),
      P('Juist en consistent', 'Accurate and consistent', 'Klopt het met wat echt gebeurde? En zeggen twee systemen hetzelfde?', 'Does it match what really happened? And do two systems say the same?'),
    ],
    work: L('Een verjaardagslijst: een lege datum is niet volledig, een dubbele naam niet uniek, 31 februari niet valide. Een verkeerde dag die wel bestaat, is niet juist.', 'A birthday list: a missing date is not complete, a double name not unique, 31 February not valid. A wrong day that does exist is not accurate.'),
  },

  'eng.industry40.pipeline.latency': {
    shape: 'chainclock',
    name: L('Van bron tot rapport', 'From source to report'),
    own: true,
    alt: L('Vijf lagen met een klok: bronnen 22.00 uur tot semantisch model 06.00 uur. Bij het overleg om 07.30 uur zijn de cijfers 9,5 uur oud.', 'Five layers with a clock: sources 22:00 up to semantic model 06:00. At the 07:30 meeting the figures are 9.5 hours old.'),
    draw: {
      steps: [[L('bronnen', 'sources'), 22], [L('inname', 'ingestion'), 23], [L('opslag', 'storage'), 23.5], [L('transformatie', 'transformation'), 2], [L('semantisch model', 'semantic model'), 6]],
      meet: 7.5, meeting: L('overleg', 'meeting'), age: L('oud', 'old'), unit: L('uur', 'hours'),
    },
    parts: [
      P('Bronnen en inname', 'Sources and ingestion', 'De systemen waar data ontstaan, en het kopiëren daarvan naar het platform.', 'The systems where data are born, and copying them into the platform.'),
      P('Opslag en transformatie', 'Storage and transformation', 'Bewaren, daarna opschonen en combineren.', 'Keeping them, then cleaning and combining them.'),
      P('Semantisch model', 'Semantic model', 'De nette tabellen en berekeningen die een rapport leest, bijvoorbeeld in Power BI (het rapportageprogramma van Microsoft).', 'The tidy tables and calculations a report reads, for example in Power BI (Microsoft’s reporting tool).'),
      P('De klok', 'The clock', 'Elke laag wacht op de vorige. De vertraging telt op tot de gebruiker kijkt.', 'Each layer waits for the one before. The delay adds up until the user looks.'),
    ],
    work: L('In het plaatje ziet het overleg van 07.30 uur gegevens van 22.00 uur gisteravond. Wat daarna gebeurde, ontbreekt nog.', 'In the picture, the 07:30 meeting sees data from 22:00 last night. What happened after that is still missing.'),
  },

  'eng.industry40.pipeline.store': {
    shape: 'elt',
    name: L('ETL en ELT', 'ETL and ELT'),
    own: true,
    alt: L('Twee rijen. Bij ETL staan extract en transform voor het platform, bij ELT gebeurt de transform in het platform.', 'Two rows. With ETL, extract and transform come before the platform; with ELT the transform happens inside it.'),
    draw: { ways: [['ETL', 'etl'], ['ELT', 'elt']], platform: L('in het platform', 'inside the platform'), raw: L('ruwe kopie blijft', 'the raw copy stays') },
    parts: [
      P('Drie stappen', 'Three steps', 'Extract is ophalen, transform is opschonen en combineren, load is wegschrijven in het platform.', 'Extract is fetching, transform is cleaning and combining, load is writing into the platform.'),
      P('ETL', 'ETL', 'Eerst opschonen, dan pas opslaan. Alleen het opgeschoonde resultaat komt in het platform.', 'Clean first, then store. Only the cleaned result reaches the platform.'),
      P('ELT', 'ELT', 'Eerst de ruwe data opslaan, daarna pas omrekenen. De ruwe kopie blijft in het platform.', 'Store the raw data first, then convert. The raw copy stays in the platform.'),
    ],
    work: L('Stel dat stilstand volgend jaar anders telt. Bij ELT reken je de bewaarde ruwe kopie opnieuw door. Bij ETL moet de bron de oude gegevens nog hebben.', 'Say downtime is counted differently next year. With ELT you recalculate the stored raw copy. With ETL the source must still have the old data.'),
  },

  'eng.industry40.pipeline.lineage': {
    shape: 'stores',
    name: L('Warehouse, lake, lakehouse', 'Warehouse, lake, lakehouse'),
    own: true,
    alt: L('Een datawarehouse als kasten met dozen, een data lake als vijver met losse bestanden, en een lakehouse met kasten boven zo’n vijver.', 'A data warehouse as shelves with boxes, a data lake as a pool with loose files, and a lakehouse with shelves above such a pool.'),
    draw: { three: [['datawarehouse', L('nette tabellen', 'tidy tables')], ['data lake', L('bestanden van elke soort', 'files of any kind')], ['lakehouse', L('met tabellen erbovenop', 'with tables on top')]] },
    parts: [
      P('Datawarehouse', 'Data warehouse', 'Opgeschoonde tabellen met een vast ontwerp, klaar voor rapporten.', 'Cleaned tables with a fixed design, ready for reports.'),
      P('Data lake', 'Data lake', 'Ruwe bestanden goedkoop bewaard. Ze krijgen pas structuur als iemand ze leest.', 'Raw files kept cheaply. They only get structure when someone reads them.'),
      P('Lakehouse', 'Lakehouse', 'De goedkope opslag van het meer, met tabellen erbovenop die zich als een warehouse gedragen.', 'The cheap storage of the lake, with tables on top that behave like a warehouse.'),
    ],
    work: L('Een museum houdt de kassacijfers in nette tabellen en bewaart foto’s van de collectie als losse bestanden. In een lakehouse staat dat bij elkaar.', 'A museum keeps ticket sales in tidy tables and stores photos of its collection as loose files. A lakehouse holds both together.'),
  },

  'eng.industry40.ownership.contract': {
    shape: 'commits',
    name: L('Drie rollen rond data', 'Three roles around data'),
    // Owner, steward and custodian as data governance describes them.
    source: 'https://en.wikipedia.org/wiki/Data_steward',
    by: L('Gangbare rolverdeling in databeheer, geen vaste bedenker', 'A common division of roles in data management, no single author'),
    alt: L('Drie rollen met hun taak: de eigenaar beslist, de steward zorgt voor de definities, de beheerder voor de systemen.', 'Three roles with their task: the owner decides, the steward looks after definitions, the custodian after the systems.'),
    draw: {
      top: L('rol', 'role'), bottom: L('taak', 'task'),
      pairs: [[L('eigenaar', 'owner'), L('beslist', 'decides')], [L('steward', 'steward'), L('definities', 'definitions')], [L('beheerder', 'custodian'), L('systemen', 'systems')]],
    },
    parts: [
      P('Eigenaar', 'Owner', 'Meestal een manager uit de business. Die beslist wat de gegevens van een gebied betekenen.', 'Usually a business manager. Decides what the data in one area mean.'),
      P('Steward', 'Steward', 'Doet het dagelijkse werk: definities bijhouden, regels bewaken en fouten herstellen.', 'Does the daily work: keeping definitions, watching the rules and fixing errors.'),
      P('Beheerder', 'Custodian', 'Vaak IT. Zorgt dat de systemen de gegevens bewaren en doorgeven.', 'Often IT. Makes sure the systems store and move the data.'),
    ],
    work: L('Elke rol heeft een taak. Bij een sportclub beslist de penningmeester wat een betalend lid is, houdt een vrijwilliger de ledenlijst bij en draait de webbeheerder het systeem.', 'Each role has a task. At a sports club the treasurer decides what a paying member is, a volunteer keeps the member list up and the webmaster runs the system.'),
  },

  'eng.industry40.twin.des': {
    shape: 'feeds',
    name: L('Model, simulatie, twin', 'Model, simulation, twin'),
    own: true,
    alt: L('De echte lijn links en drie modellen rechts: een 3D-model krijgt geen data, een simulatie één keer, een live model steeds.', 'The real line on the left and three models on the right: a 3D model gets no data, a simulation once, a live model all the time.'),
    draw: {
      real: L('echte lijn', 'real line'),
      rows: [[L('3D-CAD-model', '3D CAD model'), 'none', L('geen data', 'no data')], [L('simulatie', 'simulation'), 'once', L('één keer', 'once')], [L('live model', 'live model'), 'live', L('steeds', 'all the time')]],
    },
    parts: [
      P('3D-CAD-model', '3D CAD model', 'Het ontwerp op het scherm. Er gaan geen data van de echte lijn naartoe.', 'The design on screen. It gets no data from the real line.'),
      P('Simulatie', 'Simulation', 'Speelt het werk na met gegevens die je één keer invoert. Zo probeer je een verandering uit.', 'Acts out the work with data you feed in once. That way you try out a change.'),
      P('Live twin', 'Live twin', 'Krijgt steeds nieuwe meetwaarden van de echte lijn. Strikt genomen is alleen dit een digital twin.', 'Gets new readings from the real line all the time. Strictly, only this is a digital twin.'),
    ],
    work: L('Een 3D-tekening van een brug is een model. Pas als sensoren op de brug dat model blijven bijwerken, is het een digital twin.', 'A 3D drawing of a bridge is a model. Only when sensors on the bridge keep updating it is it a digital twin.'),
  },

  'eng.industry40.powerbi.shared': {
    shape: 'star',
    name: L('Het sterschema', 'The star schema'),
    source: 'https://en.wikipedia.org/wiki/Star_schema',
    by: L('Bekend gemaakt door Ralph Kimball, in zijn boek over datawarehouses', 'Made well known by Ralph Kimball, in his book on data warehouses'),
    alt: L('Een feitentabel met stops in het midden, met lijnen naar vier dimensietabellen: machine, product, datum en dienst.', 'A fact table of stops in the middle, with lines to four dimension tables: machine, product, date and shift.'),
    draw: {
      fact: L('feitentabel', 'fact table'), events: L('stops', 'stops'), dim: L('dimensietabellen', 'dimension tables'),
      dims: [L('machine', 'machine'), L('product', 'product'), L('datum', 'date'), L('dienst', 'shift')],
    },
    parts: [
      P('Feitentabel', 'Fact table', 'Een rij per gebeurtenis, met de getallen die je optelt, zoals de minuten van een stop.', 'One row per event, with the numbers you add up, such as the minutes of a stop.'),
      P('Dimensietabellen', 'Dimension tables', 'De beschrijvingen waarop je kiest of groepeert: welke machine, welk product, welke dag, welke dienst.', 'The descriptions you filter or group by: which machine, product, day or shift.'),
      P('De ster', 'The star', 'Elke beschrijving hangt rechtstreeks aan de feiten. Zo blijft het model overzichtelijk en snel.', 'Every description hangs directly on the facts. That keeps the model clear and fast.'),
    ],
    work: L('Een bioscoop: de feitentabel heeft een rij per verkocht kaartje. Film, zaal en datum staan elk in een eigen tabel, dus een filmtitel staat op één plek.', 'A cinema: the fact table has one row per ticket sold. Film, room and date each have their own table, so a film title sits in one place.'),
  },

  'eng.industry40.ml.overfit': {
    shape: 'overfit',
    name: L('Overfitting', 'Overfitting'),
    source: 'https://en.wikipedia.org/wiki/Overfitting',
    by: L('Begrip uit de statistiek en machine learning', 'A term from statistics and machine learning'),
    alt: L('Twee keer dezelfde stippen. Een rechte lijn mist ze een beetje; een kronkellijn raakt elke geziene stip maar zit bij nieuwe stippen verder mis.', 'The same dots twice. A straight line misses them slightly; a wiggly line hits every dot seen but misses new dots by more.'),
    draw: {
      seen: [[5, 22], [20, 48], [35, 34], [50, 66], [65, 56], [80, 86], [95, 78]], fresh: [[20, 32], [35, 52], [50, 50], [65, 74], [80, 68], [90, 84]],
      calm: L('rustige lijn', 'calm line'), chase: L('kronkellijn', 'wiggly line'),
      seenName: L('gezien', 'seen'), freshName: L('nieuw', 'new'), miss: L('gemiddeld ernaast', 'average miss'),
    },
    parts: [
      P('Stippen', 'Dots', 'Dichte stippen zijn voorbeelden waarvan het model leert. Open stippen krijgt het pas later te zien.', 'Filled dots are examples the model learns from. Open dots it only meets later.'),
      P('Rustige lijn', 'Calm line', 'Volgt de grote richting en negeert toevallige uitschieters.', 'Follows the broad direction and ignores chance bumps.'),
      P('Kronkellijn', 'Wiggly line', 'Raakt elke geziene stip precies en leert zo ook het toeval mee.', 'Hits every dot it has seen exactly, and so learns the chance bumps too.'),
      P('Toets', 'Check', 'Kijk hoe ver de lijn er gemiddeld ernaast zit bij gegevens die het model niet heeft gezien.', 'Look at the average miss on data the model has not seen.'),
    ],
    work: L('Wie voor een examen alleen de oude vragen uit zijn hoofd leert, haalt die foutloos en struikelt bij nieuwe vragen.', 'Someone who only learns old exam questions by heart gets those perfect and stumbles on new ones.'),
  },
};
