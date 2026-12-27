// Model cards of pm.devops (DevOps and delivery): the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. All drawings are our own.
// No card for DTAP (shares eng.itbasics.releases) or the watermelon SLA (shares pm.run.status.melon).
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  // The loop is often attributed to Dustin Whittle (2013), unverified: https://launchdarkly.com/blog/modern-devops-operating-continuously/
  // Six steps in the lesson's words, not the usual eight: "release" after "deploy" would clash with pm.devops.flags.
  'pm.devops.pipeline.wall': {
    shape: 'devloop',
    name: L('De DevOps-lus', 'The DevOps loop'),
    by: L('Vaak toegeschreven aan Dustin Whittle, 2013. Meestal liggend, met meer stappen; wij tekenen er zes', 'Often attributed to Dustin Whittle, 2013. Usually lying down, with more steps; we draw six'),
    source: 'https://launchdarkly.com/blog/modern-devops-operating-continuously/',
    alt: L('Een staande acht: boven Dev met plannen, bouwen en testen, onder Ops met uitrollen, draaien en meekijken.', 'An upright figure of eight: Dev on top with plan, build and test, Ops below with install, run and watch.'),
    draw: {
      sides: [L('Dev', 'Dev'), L('Ops', 'Ops')],
      steps: [L('plannen', 'plan'), L('bouwen', 'build'), L('testen', 'test'), L('uitrollen', 'install'), L('draaien', 'run'), L('meekijken', 'watch')],
    },
    parts: [
      P('Dev', 'Dev', 'Dit is nieuwe software maken: eerst plannen, dan bouwen en testen.', 'This is making new software: first you plan, then you build and test.'),
      P('Ops', 'Ops', 'Dit is de zaak draaiend houden: uitrollen, laten draaien en meekijken of het goed gaat.', 'This is keeping things going: you install it, let it run and watch how it does.'),
      P('De lus', 'The loop', 'Wat je bij het meekijken ziet, gaat mee in het volgende plan. Zo begint de ronde opnieuw.', 'What you see while watching goes into the next plan. That starts the next round.'),
    ],
    work: L('Na een nieuwe versie van het etiketprogramma ziet het team dat printen trager gaat. Dat komt meteen op het plan voor de volgende ronde.', 'After a new version of the label program the team sees that printing has become slower. That goes straight onto the plan for the next round.'),
  },

  // Cohn and the layers: https://martinfowler.com/bliki/TestPyramid.html
  'pm.devops.tests.debate': {
    shape: 'funnel',
    name: L('De testpiramide', 'The test pyramid'),
    by: L('Mike Cohn, bekend uit zijn boek van 2009', 'Mike Cohn, known from his 2009 book'),
    source: 'https://martinfowler.com/bliki/TestPyramid.html',
    alt: L('Een piramide in drie lagen: onderaan breed de unittests, daarboven integratietests, in de smalle top end-to-end-tests.', 'A pyramid in three layers: wide at the bottom unit tests, above them integration tests, in the narrow top end-to-end tests.'),
    draw: { note: L('trager, dichter bij de praktijk', 'slower, closer to reality'), up: true, layers: [L('end-to-end', 'end-to-end'), L('integratietests', 'integration tests'), L('unittests', 'unit tests')] },
    parts: [
      P('Unittests', 'Unit tests', 'Onderaan en het breedst: heel veel kleine tests van één stukje code, klaar in milliseconden.', 'At the bottom and widest: very many small tests of one piece of code, done in milliseconds.'),
      P('Integratietests', 'Integration tests', 'In het midden: werken twee onderdelen goed samen, zoals het MES en zijn database?', 'In the middle: do two parts work together properly, such as the MES and its database?'),
      P('End-to-end', 'End-to-end', 'Bovenaan en het smalst: een paar tests die een hele handeling naspelen. Trager, dichter bij de praktijk.', 'At the top, narrowest: a few tests playing a whole task. Slower, closer to reality.'),
    ],
    work: L('Bij een programma dat pallets telt, controleren veel kleine tests de rekenregels. Een paar end-to-end-tests scannen een pallet en kijken of het magazijn hem ziet.', 'For a program that counts pallets, many small tests check the sums. A few end-to-end tests scan a pallet and see whether the warehouse gets it.'),
  },

  // Branches and short-lived branches: https://trunkbaseddevelopment.com/
  'pm.devops.trunk.trunk': {
    shape: 'branches',
    name: L('Lange of korte branches', 'Long or short branches'),
    by: L('Gewoonte in versiebeheer, onder meer beschreven door Paul Hammant. Eigen tekening', 'A habit in version control, described by Paul Hammant among others. Our own drawing'),
    source: 'https://trunkbaseddevelopment.com/',
    alt: L('De hoofdlijn over vier weken: boven één branch die al die tijd apart blijft, onder één week van dichtbij met vijf korte branches.', 'The main line over four weeks: above, one branch that stays apart all that time; below, one week from close by with five short branches.'),
    draw: {
      weeks: 4, unit: L('weken', 'weeks'), trunk: L('trunk', 'trunk'), long: L('lange branch', 'long branch'), clash: L('merge conflicts', 'merge conflicts'),
      brief: L('korte branches', 'short branches'), day: L('hooguit een dag', 'a day at most'), week: L('één week', 'one week'),
    },
    parts: [
      P('Trunk', 'Trunk', 'De rechte lijn is de hoofdlijn van de code, waar al het werk samenkomt.', 'The straight line is the main line of the code, where all work comes together.'),
      P('Lange branch', 'Long branch', 'Die blijft vier weken apart. Bij het samenvoegen is de kans op merge conflicts dan groot.', 'It stays apart for four weeks. By the time it is merged, merge conflicts are likely.'),
      P('Korte branches', 'Short branches', 'Dit is één week van dichtbij. Elke werkdag gaat er werk terug, dus er botst weinig.', 'This is one week from close by. Work goes back every working day, so little can clash.'),
    ],
    work: L('Een team bouwt een scherm voor storingsmeldingen. Maandag gaat alleen de knop de trunk in, dinsdag de lijst, woensdag het filter: elk een eigen korte branch.', 'A team builds a screen for fault reports. On Monday only the button goes into the trunk, on Tuesday the list, on Wednesday the filter: each a short branch of its own.'),
  },

  // Integration, delivery, deployment: https://martinfowler.com/bliki/ContinuousDelivery.html
  'pm.devops.cdflow.window': {
    shape: 'stops',
    name: L('Hoe ver gaat het vanzelf?', 'How far does it go by itself?'),
    by: L('Begrippen zoals Martin Fowler ze in 2013 beschreef. Eigen tekening', 'Terms as Martin Fowler described them in 2013. Our own drawing'),
    source: 'https://martinfowler.com/bliki/ContinuousDelivery.html',
    alt: L('Drie lijnen van samenvoegen naar live: de eerste stopt na testen, de tweede wacht vlak voor live op een mens, de derde gaat vanzelf.', 'Three lines from merging to live: the first stops after testing, the second waits just before live for a person, the third goes by itself.'),
    draw: {
      stages: [L('samenvoegen', 'merge'), L('testen', 'test'), L('live', 'live')],
      ways: [L('continuous integration', 'continuous integration'), L('continuous delivery', 'continuous delivery'), L('continuous deployment', 'continuous deployment')],
      person: L('mens kiest', 'a person picks'), auto: L('vanzelf', 'by itself'),
    },
    parts: [
      P('Continuous integration', 'Continuous integration', 'Vaak samenvoegen en dan testen. Over live gaan zegt dit woord niets.', 'Merge often and then test. This word says nothing about going live.'),
      P('Continuous delivery', 'Continuous delivery', 'De versie staat getest klaar. Een mens kiest wanneer die live gaat.', 'The version is tested and ready. A person picks when it goes live.'),
      P('Continuous deployment', 'Continuous deployment', 'Na de tests gaat de versie live zonder dat iemand op een knop drukt.', 'After the tests the version goes live without anyone pressing a button.'),
    ],
    work: L('De app met het kantinemenu is woensdag getest. Bij delivery zet iemand hem vrijdag live, bij deployment stond hij er woensdag al.', 'The canteen menu app is tested on Wednesday. With delivery someone puts it live on Friday; with deployment it was already there on Wednesday.'),
  },

  // The old groups: the book, https://itrevolution.com/product/accelerate/ ; the change in 2024: https://dora.dev/insights/dora-metrics-history/
  // Why recovery time moved (throughput = the speed of updates of any kind, also after a failure): page 12 of https://services.google.com/fh/files/misc/2024_final_dora_report.pdf
  'pm.devops.fourkeys.together': {
    shape: 'regroup',
    name: L('Van vier naar vijf cijfers', 'From four keys to five'),
    by: L('Forsgren, Humble en Kim, 2018 (boek Accelerate); DORA, 2024', 'Forsgren, Humble and Kim, 2018 (the book Accelerate); DORA, 2024'),
    source: 'https://dora.dev/insights/dora-metrics-history/',
    alt: L('Vijf cijfers onder elkaar. Links de groepen van 2018, snelheid en stabiliteit. Rechts die van 2024: hersteltijd hoort bij doorvoer, herwerkpercentage is nieuw.', 'Five metrics in a column. On the left the 2018 groups, speed and stability. On the right those of 2024: recovery time under throughput, rework rate new.'),
    draw: {
      metrics: [L('Deployfrequentie', 'Deployment frequency'), L('Doorlooptijd', 'Lead time'), L('Hersteltijd', 'Recovery time'), L('Faalpercentage', 'Change fail rate'), L('Herwerkpercentage', 'Rework rate')],
      changed: [2, 4],
      was: { year: 2018, groups: [{ name: L('Snelheid', 'Speed'), size: 2 }, { name: L('Stabiliteit', 'Stability'), size: 2 }] },
      now: { year: 2024, groups: [{ name: L('Doorvoer', 'Throughput'), size: 3 }, { name: L('Instabiliteit', 'Instability'), size: 2 }] },
    },
    parts: [
      P('Links: vier sleutels', 'Left: four keys', 'Twee cijfers zeggen hoe snel een team levert, twee hoe stabiel. Je komt dit nog tegen.', 'Two metrics say how fast a team delivers, two how stable. You still come across this.'),
      P('Hersteltijd', 'Recovery time', 'Dit cijfer verhuisde in 2024. Een reparatie is ook een wijziging, en telt dus mee bij doorvoer.', 'This metric moved in 2024. A repair is also a change, so it counts under throughput.'),
      P('Herwerkpercentage', 'Rework rate', 'Dit cijfer is nieuw. Het telt welk deel van de deploys ongepland was, om een fout te herstellen.', 'This metric is new. It counts which share of the deployments was unplanned, to fix a fault.'),
    ],
    work: L('Een magazijnteam toont vier cijfers, met hersteltijd onder stabiliteit. Dat is de linkerkant. Vraag ook hoeveel deploys alleen een fout herstelden.', 'A warehouse team shows four metrics, with recovery time under stability. That is the left side. Also ask how many deployments only fixed a fault.'),
  },

  // J-curve of transformation, page 30: https://dora.dev/publications/pdf/state-of-devops-2018.pdf
  'pm.devops.metricsuse.jcurve': {
    shape: 'curve',
    name: L('De J-curve', 'The J-curve'),
    by: L('DORA, State of DevOps-rapport 2018. Eigen tekening', 'DORA, State of DevOps report 2018. Our own drawing'),
    source: 'https://dora.dev/publications/pdf/state-of-devops-2018.pdf',
    alt: L('Een lijn over de tijd: eerst iets omhoog, dan een diep dal onder het begin, daarna ruim boven het begin uit.', 'A line over time: first slightly up, then a deep dip below the start, then well above the start.'),
    draw: {
      x: L('tijd', 'time'), y: L('de cijfers', 'the numbers'),
      line: [[0, 40], [20, 56], [48, 16], [70, 44], [100, 94]],
      zones: [{ to: 30, label: L('snelle winst', 'quick wins') }, { to: 66, label: L('het dal', 'the dip') }, { to: 100, label: L('daarna beter', 'then better') }],
    },
    parts: [
      P('Snelle winst', 'Quick wins', 'Hoger is beter. DORA tekent eerst een kleine stijging door makkelijke verbeteringen.', 'Higher is better. DORA first draws a small rise from the easy improvements.'),
      P('Het dal', 'The dip', 'Dan zakken de cijfers, hier tot onder het begin: er is veel te leren en op te ruimen.', 'Then the numbers fall, here below the start: there is much to learn and clear up.'),
      P('Daarna beter', 'Then better', 'Wie doorzet, komt een stuk hoger uit dan waar hij begon.', 'Teams that keep going end up well above where they started.'),
    ],
    work: L('Een onderhoudsteam stapt over op werkorders op de telefoon. Spreek vooraf met de chef af dat de eerste weken trager gaan, en wanneer jullie opnieuw kijken.', 'A maintenance team moves to work orders on the phone. Agree with the manager beforehand that the first weeks will be slower, and when you look again.'),
  },

  'pm.devops.flags.kinds': {
    shape: 'switchlamp',
    name: L('Deploy is nog geen release', 'A deploy is not yet a release'),
    own: true,
    alt: L('Twee keer dezelfde lamp in productie: links na de deploy, met de schakelaar uit en de lamp donker, rechts na de release, aan.', 'The same lamp twice in production: on the left after the deploy, switch off and lamp unlit; on the right after the release, on.'),
    draw: { prod: L('in productie', 'in production'), states: [{ name: L('deploy', 'deploy'), flag: L('flag uit', 'flag off') }, { name: L('release', 'release'), flag: L('flag aan', 'flag on') }] },
    parts: [
      P('Deploy', 'Deploy', 'De nieuwe versie is geïnstalleerd. De lamp hangt er, maar met flag uit ziet niemand iets.', 'The new version is installed. The lamp hangs there, but with the flag off nobody sees anything.'),
      P('Release', 'Release', 'Met flag aan zien gebruikers de functie. Je installeert daarvoor niets opnieuw.', 'With the flag on, users see the feature. Nothing has to be installed again for it.'),
      P('Schakelaar', 'Switch', 'Zo kies je het moment los van de installatie, en kun je de functie ook weer uitzetten.', 'So you pick the moment apart from the installing, and you can switch the feature off again.'),
    ],
    work: L('De knop ‘foto bij een storing’ staat sinds dinsdag in de onderhoudsapp. De flag gaat pas aan na de uitleg aan de monteurs.', 'The “photo with a fault” button has been in the maintenance app since Tuesday. The flag only goes on after the technicians have had the explanation.'),
  },

  // Blue-green: https://martinfowler.com/bliki/BlueGreenDeployment.html ; canary: https://martinfowler.com/bliki/CanaryRelease.html
  'pm.devops.strategies.pick': {
    shape: 'servers',
    name: L('Blue-green, canary en rolling', 'Blue-green, canary and rolling'),
    by: L('Gangbare releasepraktijk; Martin Fowler beschreef blue-green in 2010. Eigen tekening', 'Common release practice; Martin Fowler described blue-green in 2010. Our own drawing'),
    source: 'https://martinfowler.com/bliki/BlueGreenDeployment.html',
    alt: L('Drie manieren op acht servers: blue-green zet acht nieuwe naast de oude, canary begint met één, rolling vervangt om de beurt.', 'Three ways with eight servers: blue-green puts eight new ones beside the old, canary starts with one, rolling replaces them one after another.'),
    draw: {
      servers: 8, canary: 1, rolled: 3, names: [L('Blue-green', 'Blue-green'), L('Canary', 'Canary'), L('Rolling', 'Rolling')],
      old: L('oud', 'old'), fresh: L('nieuw', 'new'), of: L('van', 'of'), all: L('al het verkeer om', 'switch all traffic'), few: L('nieuw', 'new'), turn: L('om de beurt', 'one after another'),
    },
    parts: [
      P('Blue-green', 'Blue-green', 'Een tweede, gelijke set krijgt de nieuwe versie. Daarna gaat in één keer al het verkeer om.', 'A second, equal set gets the new version. Then you switch all traffic to it at once.'),
      P('Canary', 'Canary', 'Eerst krijgt een klein deel de nieuwe versie, hier één server. Gaat dat goed, dan volgt de rest.', 'First a small part gets the new version, here one server. If that goes well, the rest follows.'),
      P('Rolling', 'Rolling', 'Servers worden om de beurt vervangen. Even draaien oud en nieuw naast elkaar.', 'Servers are replaced one after another. For a while old and new run side by side.'),
    ],
    work: L('Een winkel heeft acht kassaservers. Blue-green zet er acht naast. Canary begint met één; rolling vervangt er telkens een paar, tot alle acht nieuw zijn.', 'A shop has eight till servers. Blue-green puts eight beside them. Canary starts with one; rolling replaces a couple each time until all eight are new.'),
  },

  // Impact and urgency; the levels in the boxes are each company's own choice: https://blog.invgate.com/itil-priority-matrix
  'pm.devops.sla.priority': {
    shape: 'quad',
    name: L('De prioriteitsmatrix', 'The priority matrix'),
    by: L('Gangbaar in IT-servicebeheer (ITIL); elk bedrijf vult de vakjes zelf in', 'Common in IT service management (ITIL); each company fills in the boxes itself'),
    source: 'https://blog.invgate.com/itil-priority-matrix',
    alt: L('Twee bij twee: impact omhoog, urgentie naar rechts. Rechtsboven prioriteit 1, linksonder 4, de andere twee 2 of 3.', 'Two by two: impact upwards, urgency to the right. Top right priority 1, bottom left 4, the other two 2 or 3.'),
    draw: {
      y: L('impact', 'impact'), x: L('urgentie', 'urgency'), on: 1,
      cells: [L('2 of 3', '2 or 3'), L('prioriteit 1', 'priority 1'), L('prioriteit 4', 'priority 4'), L('2 of 3', '2 or 3')],
    },
    parts: [
      P('Impact', 'Impact', 'Hoeveel mensen of lijnen last hebben van de storing. Hoe hoger, hoe meer.', 'How many people or lines suffer from the outage. The higher, the more.'),
      P('Urgentie', 'Urgency', 'Hoe snel de storing schade doet. Hoe verder naar rechts, hoe sneller.', 'How fast the outage does damage. The further right, the faster.'),
      P('1 en 4', '1 and 4', 'Allebei hoog is prioriteit 1, allebei laag is prioriteit 4.', 'Both high is priority 1, both low is priority 4.'),
      P('2 of 3', '2 or 3', 'Hoog en laag door elkaar? Spreek vooraf af of dat prioriteit 2 of 3 is.', 'One high, one low? Agree beforehand whether that is priority 2 or 3.'),
    ],
    work: L('De scanner in de verzendhal valt uit terwijl de vrachtwagen wacht: allebei hoog, dus prioriteit 1. Een kapot scherm in een lege vergaderruimte is prioriteit 4.', 'The scanner in the dispatch hall fails while the lorry waits: both high, so priority 1. A broken screen in an empty meeting room is priority 4.'),
  },

  'pm.devops.incident.change': {
    shape: 'fires',
    name: L('Incident, probleem, wijziging', 'Incident, problem, change'),
    own: true,
    alt: L('Drie keer een huis: een vlam die je blust, een vergrootglas dat de oorzaak zoekt en een hamer die iets verbouwt.', 'A house three times: a flame you put out, a magnifying glass looking for the cause and a hammer altering something.'),
    draw: {
      three: [
        { name: L('Incident', 'Incident'), goal: L('weer werken', 'working again') },
        { name: L('Probleem', 'Problem'), goal: L('oorzaak vinden', 'find the cause') },
        { name: L('Wijziging', 'Change'), goal: L('iets aanpassen', 'alter something') },
      ],
    },
    parts: [
      P('Incident', 'Incident', 'Dit is de brand: iets valt uit of werkt slecht. Eerst blussen, want het moet weer werken.', 'This is the fire: something fails or works badly. Put it out first, to get things working again.'),
      P('Probleem', 'Problem', 'Waardoor kwam de brand? Je wilt de oorzaak vinden, zodat het niet nog een keer gebeurt.', 'What started the fire? You want to find the cause, so that it does not happen again.'),
      P('Wijziging', 'Change', 'Dit is de verbouwing: je gaat iets aanpassen. Bekijk vooraf wat dat nog meer kan raken.', 'This is the building work: you alter something. Look beforehand at what else it could affect.'),
    ],
    work: L('De magazijndeur gaat niet open: een incident, dus je opent hem eerst met de hand. Waarom hapert de sensor? Dat uitzoeken hoort bij het probleem. Een ander type sensor plaatsen is een wijziging.', 'The warehouse door will not open: an incident, so first you open it by hand. Why does the sensor falter? Finding out belongs to the problem. Fitting another type of sensor is a change.'),
  },

  // Andon and the stop cord: https://global.toyota/en/company/vision-and-philosophy/production-system/index.html
  'pm.devops.leanops.andon': {
    shape: 'andon',
    name: L('Andon', 'Andon'),
    by: L('Productiesysteem van Toyota. Eigen tekening', 'From Toyota’s production system. Our own drawing'),
    source: 'https://global.toyota/en/company/vision-and-philosophy/production-system/index.html',
    alt: L('Van boven naar beneden: koord, lamp, teamleider en de vraag of het binnen de cyclus lukt. Ja: de lijn loopt door. Nee: stoppen.', 'From top to bottom: cord, light, team leader and whether it is solved within the cycle. Yes: the line runs on. No: it stops.'),
    draw: {
      cord: L('koord', 'cord'), lamp: L('lamp gaat branden', 'a light comes on'), leader: L('teamleider komt', 'the team leader comes'), ask: L('binnen de cyclus opgelost?', 'solved within the cycle?'),
      yes: L('ja', 'yes'), goes: L('lijn loopt door', 'line runs on'), no: L('nee', 'no'), stops: L('lijn stopt', 'line stops'),
    },
    parts: [
      P('Melden', 'Report', 'Wie een fout ziet, trekt aan het koord. Een lamp gaat branden en de teamleider komt.', 'Whoever sees a fault pulls the cord. Then a light comes on and the team leader comes.'),
      P('Op tijd', 'In time', 'De cyclus is de tijd voor één stuk. Binnen de cyclus opgelost? Ja: de lijn loopt door.', 'The cycle is the time for one piece. Solved within the cycle? Yes: the line runs on.'),
      P('Te laat', 'Too late', 'Nee? De lijn stopt dan, zodat de fout niet verder gaat.', 'No? Then the line stops, so the fault is not passed on.'),
      P('In IT', 'In IT', 'Daar is de lamp een automatisch alarm uit het systeem. Het team stopt en kijkt samen.', 'There the light is an automatic alert from the system. The team stops and looks together.'),
    ],
    work: L('Aan een inpaklijn loopt de etiketrol vast. De inpakker trekt aan het koord, de teamleider komt en samen hebben ze de rol op tijd vrij.', 'On a packing line the label roll jams. The packer pulls the cord, the team leader comes and together they free the roll in time.'),
  },
};
