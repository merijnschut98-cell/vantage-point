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
      P('Volledig en uniek', 'Complete and unique', 'Is in één regel uit het stoplog alles ingevuld? En staat de stop er maar één keer in?', 'Is everything filled in on one line of the stop log? Is the stop there only once?'),
      P('Op tijd en valide', 'On time and valid', 'Zijn de gegevens er als je beslist? En kan de waarde bestaan? Een duur onder nul kan niet.', 'Are the data there when you decide? And can the value exist? A duration below zero cannot.'),
      P('Juist en consistent', 'Accurate and consistent', 'Klopt het met wat er echt gebeurde? En zeggen twee systemen er hetzelfde over?', 'Does it match what really happened? And do two systems say the same about it?'),
    ],
    work: L('Een regel zegt: palletwikkelaar, 12 minuten, folie op. Alles is ingevuld en het kan, dus volledig en valide. Maar de operator vertelt dat de motor vastliep. Dan is de regel niet juist.', 'A line says: pallet wrapper, 12 minutes, out of film. Everything is filled in and possible, so complete and valid. But the operator says the motor jammed. Then the line is not accurate.'),
  },

  'eng.industry40.pipeline.latency': {
    shape: 'chainclock',
    name: L('Van bron tot rapport', 'From source to report'),
    own: true,
    alt: L('Vijf lagen met een klok: bronnen 22:00 tot semantisch model 06:00. Bij het overleg om 07:30 zijn de cijfers 9,5 uur oud.', 'Five layers with a clock: sources 22:00 up to semantic model 06:00. At the 07:30 meeting the figures are 9.5 hours old.'),
    draw: {
      steps: [[L('bronnen', 'sources'), 22], [L('inname', 'ingestion'), 23], [L('opslag', 'storage'), 23.5], [L('transformatie', 'transformation'), 2], [L('semantisch model', 'semantic model'), 6]],
      meet: 7.5, meeting: L('overleg', 'meeting'), age: L('oud', 'old'), unit: L('uur', 'hours'),
    },
    parts: [
      P('Bronnen en inname', 'Sources and ingestion', 'In de bronnen ontstaan de gegevens. Inname kopieert ze naar het platform.', 'The data begin in the sources. Ingestion copies them into the platform.'),
      P('Opslag en transformatie', 'Storage and transformation', 'Het platform bewaart de ruwe kopie en schoont die daarna op.', 'The platform stores the raw copy and then cleans it.'),
      P('Semantisch model', 'Semantic model', 'Dit zijn de tabellen en berekeningen die het rapport leest, zoals in Power BI.', 'These are the tables and calculations the report reads, as in Power BI.'),
      P('De klok', 'The clock', 'Je telt de leeftijd vanaf de bron, niet vanaf de laatste laag.', 'You count the age from the source, not from the last layer.'),
    ],
    work: L('Het overleg om 07:30 ziet alles tot 22:00 gisteravond. Een storing om 03:00 ontbreekt. Vraag dus wanneer de bron de gegevens gaf, niet alleen wanneer het rapport is vernieuwd.', 'The 07:30 meeting sees everything until 22:00 last night. A breakdown at 03:00 is missing. So ask when the source gave the data, not only when the report was refreshed.'),
  },

  'eng.industry40.pipeline.elt': {
    shape: 'elt',
    name: L('ETL en ELT', 'ETL and ELT'),
    own: true,
    alt: L('Twee rijen. Bij ETL staan extract en transform voor het platform, bij ELT gebeurt de transform in het platform.', 'Two rows. With ETL, extract and transform come before the platform; with ELT the transform happens inside it.'),
    draw: { ways: [['ETL', 'etl'], ['ELT', 'elt']], platform: L('platform', 'platform'), raw: L('ruwe kopie blijft', 'the raw copy stays') },
    parts: [
      P('Drie stappen', 'Three steps', 'Extract is ophalen, transform is opschonen en combineren, load is wegschrijven in het platform, de centrale opslag.', 'Extract is fetching, transform is cleaning and combining, load is writing into the platform, the central store.'),
      P('ETL', 'ETL', 'Je schoont eerst op en slaat dan pas op. Alleen het opgeschoonde resultaat komt in het platform.', 'You clean first and only then store. Only the cleaned result reaches the platform.'),
      P('ELT', 'ELT', 'Je slaat eerst ruw op en schoont daarna op. De ruwe kopie blijft in het platform.', 'You store the raw data first and clean them afterwards. The raw copy stays in the platform.'),
    ],
    work: L('De fabriek telt omstellen voortaan niet meer als stilstand, ook niet voor vorig jaar. Met ELT reken je de ruwe kopie opnieuw door. Met ETL vraag je of de bron de oude gegevens nog heeft.', 'From now on the plant no longer counts changeovers as downtime, last year included. With ELT you recalculate the raw copy. With ETL you ask if the source still has the old data.'),
  },

  'eng.industry40.pipeline.store': {
    shape: 'stores',
    name: L('Warehouse, lake, lakehouse', 'Warehouse, lake, lakehouse'),
    own: true,
    alt: L('Een datawarehouse als kasten met dozen, een data lake als vijver met losse bestanden, en een lakehouse met kasten boven zo’n vijver.', 'A data warehouse as shelves with boxes, a data lake as a pool with loose files, and a lakehouse with shelves above such a pool.'),
    draw: { three: [[L('datawarehouse', 'data warehouse'), L('nette tabellen', 'tidy tables')], [L('data lake', 'data lake'), L('bestanden van elke soort', 'files of any kind')], [L('lakehouse', 'lakehouse'), L('met tabellen erbovenop', 'with tables on top')]] },
    parts: [
      P('Datawarehouse', 'Data warehouse', 'Hier staan opgeschoonde, nette tabellen met een vast ontwerp, klaar voor rapporten.', 'This holds cleaned, tidy tables with a fixed design, ready for reports.'),
      P('Data lake', 'Data lake', 'Hier staan ruwe bestanden, goedkoop bewaard. Pas als iemand ze leest, krijgen ze structuur.', 'This holds raw files, kept cheaply. They only get structure when someone reads them.'),
      P('Lakehouse', 'Lakehouse', 'Dit is de goedkope opslag van een data lake, met tabellen erbovenop die werken als in een warehouse.', 'This is the cheap storage of a data lake, with tables on top that work like a warehouse.'),
    ],
    work: L('Een fabriek heeft nette ordertabellen en een map vol trillingsmetingen van pompen. Wil ze die samen in één rapport, dan past een lakehouse. Vraag wel wie de tabellen erbovenop bijhoudt.', 'A plant has tidy order tables and a folder full of vibration readings from pumps. If it wants both in one report, a lakehouse fits. Do ask who maintains the tables on top.'),
  },

  'eng.industry40.ownership.roles': {
    shape: 'commits',
    name: L('Drie rollen rond data', 'Three roles around data'),
    // Owner, steward and custodian as data governance describes them.
    source: 'https://en.wikipedia.org/wiki/Data_steward',
    by: L('Gangbare rolverdeling in databeheer', 'A common division of roles in data management'),
    alt: L('Drie rollen met hun taak: de eigenaar beslist, de steward zorgt voor de definities, de beheerder voor de systemen.', 'Three roles with their task: the owner decides, the steward looks after definitions, the custodian after the systems.'),
    draw: {
      top: L('rol', 'role'), bottom: L('taak', 'task'),
      pairs: [[L('eigenaar', 'owner'), L('beslist', 'decides')], [L('steward', 'steward'), L('definities', 'definitions')], [L('beheerder', 'custodian'), L('systemen', 'systems')]],
    },
    parts: [
      P('Eigenaar', 'Owner', 'De eigenaar heeft als taak te beslissen wat een gegeven betekent. Meestal is dat een manager.', 'The task of the owner is to decide what the data mean. This is usually a business manager.'),
      P('Steward', 'Steward', 'De steward houdt dagelijks de definities en regels bij en herstelt fouten in de gegevens.', 'The steward keeps the definitions and rules up to date every day and corrects errors in the data.'),
      P('Beheerder', 'Custodian', 'De technisch beheerder is vaak IT. Die zorgt dat de systemen de gegevens bewaren en doorgeven.', 'The custodian is often IT, and makes sure the systems store the data and pass them on.'),
    ],
    work: L('Wat telt als “op tijd geleverd”? Dat beslist de eigenaar, hier de logistiek manager. De steward legt het vast, de beheerder zorgt voor het systeem. Bedenk dus aan wie je iets vraagt.', 'What counts as “delivered on time”? The owner decides, here the logistics manager. The steward records it, the custodian looks after the system. So think about whom you ask.'),
  },

  'eng.industry40.twin.kinds': {
    shape: 'feeds',
    name: L('Model, simulatie, twin', 'Model, simulation, twin'),
    own: true,
    alt: L('De echte lijn links en drie modellen rechts: een 3D-model krijgt geen data, een simulatie één keer, een live model steeds.', 'The real line on the left and three models on the right: a 3D model gets no data, a simulation once, a live model all the time.'),
    draw: {
      real: L('echte lijn', 'real line'),
      rows: [[L('3D-CAD-model', '3D CAD model'), 'none', L('geen data', 'no data')], [L('simulatie', 'simulation'), 'once', L('één keer', 'once')], [L('live model', 'live model'), 'live', L('steeds', 'all the time')]],
    },
    parts: [
      P('3D-CAD-model', '3D CAD model', 'Dit is het ontwerp, getekend op de computer (CAD). Het krijgt geen data van de echte lijn.', 'This is the design, drawn on the computer (CAD). It gets no data from the real line.'),
      P('Simulatie', 'Simulation', 'Die speelt het werk na met gegevens die je één keer invoert. Zo probeer je een verandering uit.', 'This acts out the work with data you enter once. That way you try out a change.'),
      P('Live model', 'Live model', 'Dit krijgt steeds nieuwe meetwaarden van de echte lijn. Strikt genomen is alleen dit een digital twin.', 'This gets new readings from the real line all the time. Strictly, only this is a digital twin.'),
    ],
    work: L('Een leverancier noemt zijn 3D-animatie van jullie vulmachine een digital twin. Vraag welke gegevens er van de echte machine binnenkomen. Zijn dat er geen, dan koop je een bewegende tekening.', 'A supplier calls the 3D animation of your filling machine a digital twin. Ask which data come in from the real machine. If there are none, you are buying a moving drawing.'),
  },

  'eng.industry40.powerbi.star': {
    shape: 'star',
    name: L('Het sterschema', 'The star schema'),
    source: 'https://en.wikipedia.org/wiki/Star_schema',
    by: L('Bekend door Ralph Kimball, The Data Warehouse Toolkit (1996)', 'Known from Ralph Kimball, The Data Warehouse Toolkit (1996)'),
    alt: L('Een feitentabel met stops in het midden, met lijnen naar vier dimensietabellen: machine, product, datum en dienst.', 'A fact table of stops in the middle, with lines to four dimension tables: machine, product, date and shift.'),
    draw: {
      fact: L('feitentabel', 'fact table'), events: L('stops', 'stops'), dim: L('dimensietabellen', 'dimension tables'),
      dims: [L('machine', 'machine'), L('product', 'product'), L('datum', 'date'), L('dienst', 'shift')],
    },
    parts: [
      P('Feitentabel', 'Fact table', 'De tabel in het midden heeft een rij per gebeurtenis, met de getallen die je optelt, zoals minuten.', 'The middle table has a row per event, with the numbers you add up, such as minutes.'),
      P('Dimensietabellen', 'Dimension tables', 'Daaromheen staan de beschrijvingen waarop je kiest of groepeert, zoals de machine en de dienst.', 'Around it are the descriptions you filter or group by, such as the machine and the shift.'),
      P('De ster', 'The star', 'Elke beschrijving hangt direct aan de feiten. Dat blijft overzichtelijk en snel.', 'Every description hangs directly on the facts. That stays clear and fast.'),
    ],
    work: L('Je wilt de stopminuten per dienst. De minuten komen uit de feitentabel, de dienst uit een dimensietabel. Wil je ook per ploegleider kijken, vraag dan om een tabel met ploegleiders.', 'You want stop minutes per shift. The minutes come from the fact table, the shift from a dimension table. To see them per team leader too, ask for a table of team leaders.'),
  },

  'eng.industry40.ml.overfit': {
    shape: 'overfit',
    name: L('Overfitting', 'Overfitting'),
    source: 'https://en.wikipedia.org/wiki/Overfitting',
    by: L('Begrip uit de statistiek en machine learning', 'A term from statistics and machine learning'),
    alt: L('Twee keer dezelfde stippen. Een rechte lijn mist ze een beetje; een kronkellijn raakt elke geziene stip maar zit bij nieuwe stippen verder mis.', 'The same dots twice. A straight line misses them slightly; a wiggly line hits every dot seen but misses new dots by more.'),
    draw: {
      seen: [[5, 22], [20, 48], [35, 34], [50, 66], [65, 56], [80, 86], [95, 78]], fresh: [[20, 28], [35, 55], [50, 46], [65, 77], [80, 64], [90, 90]],
      calm: L('rustige lijn', 'calm line'), chase: L('kronkellijn', 'wiggly line'),
      seenName: L('gezien', 'seen'), freshName: L('nieuw', 'new'), miss: L('gemiddeld ernaast', 'average miss'),
    },
    parts: [
      P('Stippen', 'Dots', 'Van de dichte stippen leert het model. De open stippen krijgt het pas later te zien.', 'The model learns from the filled dots. It only gets to see the open dots later.'),
      P('Rustige lijn', 'Calm line', 'Deze volgt de grote richting en trekt zich niets aan van toevallige uitschieters.', 'This follows the broad direction and does not chase chance bumps.'),
      P('Kronkellijn', 'Wiggly line', 'Deze raakt elke geziene stip en leert zo ook het toeval mee. Dat is overfitting.', 'This hits every dot seen and so learns the chance bumps too: overfitting.'),
      P('Toets', 'Check', 'Kijk naar het getal bij “nieuw”: hoe ver zit de lijn gemiddeld ernaast bij onbekende stippen?', 'Look at the number after “new”: the average miss of the line on dots it did not know.'),
    ],
    work: L('Een model voorspelt welke lagers stukgaan en heeft het bij bekende lagers steeds goed. Vraag hoe ver het ernaast zit bij lagers die het niet kende: het getal achter “nieuw”.', 'A model predicts which bearings will fail and is always right for the ones it knows. Ask how far it is off for bearings it did not know: the number after “new”.'),
  },
};
