// Model cards of pm.agile: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const GUIDE = 'https://scrumguides.org/scrum-guide.html';

export default {
  'pm.agile.whyagile.rounds': {
    shape: 'falls',
    name: L('Waterval en korte rondes', 'Waterfall and short rounds'),
    by: L('Royce tekende de watervalstappen in 1970 en noemde ze, zo uitgevoerd, riskant', 'Royce drew the waterfall steps in 1970 and called them, done like that, risky'),
    source: 'https://www.praxisframework.org/files/royce1970.pdf',
    alt: L('Boven vijf fases die als een trap naar beneden gaan, met één oog aan het eind. Onder drie korte rondes, elk met een oog.', 'On top five phases stepping down, with one eye at the end. Below, three short rounds, each with an eye.'),
    draw: {
      waterfall: L('Waterval', 'Waterfall'),
      phases: [L('eisen', 'requirements'), L('ontwerpen', 'design'), L('bouwen', 'build'), L('testen', 'test'), L('opleveren', 'deliver')],
      rounds: L('Korte rondes', 'Short rounds'),
      cycle: [L('maken', 'make'), L('laten zien', 'show'), L('bijsturen', 'adjust')],
    },
    parts: [
      [L('Waterval', 'Waterfall'), L('De fases komen na elkaar. Gebruikers zien pas aan het eind iets dat werkt.', 'The phases follow one another. Users see something that works only at the end.')],
      [L('Korte ronde', 'Short round'), L('Eén tot vier weken, met aan het eind een klein stuk dat echt werkt.', 'One to four weeks, ending with a small piece that really works.')],
      [L('Het oog', 'The eye'), L('Hier proberen gebruikers het en zeggen wat er anders moet.', 'Here users try it and say what has to change.')],
    ],
    work: L('Een bureau vernieuwt de werkinstructies van een fabriek. Na een week proberen operators de eerste pagina, en de rest wordt daarop aangepast.', 'A consultancy rewrites a factory’s work instructions. After one week operators try the first page, and the rest is changed to suit.'),
  },

  'pm.agile.whyagile.lean': {
    shape: 'balance',
    name: L('De vier waarden', 'The four values'),
    by: L('Agile Manifesto, Kent Beck en zestien anderen, 2001', 'Agile Manifesto, Kent Beck and sixteen others, 2001'),
    source: 'https://agilemanifesto.org/',
    alt: L('Vier paren naast elkaar, de linker groter en donker, de rechter kleiner. Een schuine balk eronder zakt naar links.', 'Four pairs side by side, the left one larger and dark, the right one smaller. A tilted beam below dips to the left.'),
    draw: {
      more: L('weegt zwaarder', 'weighs more'),
      also: L('telt ook mee', 'counts too'),
      rows: [
        [L('mensen en samenwerking', 'individuals and interactions'), L('processen en tools', 'processes and tools')],
        [L('werkende software', 'working software'), L('uitgebreide documentatie', 'comprehensive documentation')],
        [L('samenwerking met de klant', 'customer collaboration'), L('contractonderhandelingen', 'contract negotiation')],
        [L('inspelen op verandering', 'responding to change'), L('het volgen van een plan', 'following a plan')],
      ],
    },
    parts: [
      [L('Links', 'Left'), L('Wat links staat, weegt zwaarder als je moet kiezen.', 'What is on the left weighs more when you have to choose.')],
      [L('Rechts', 'Right'), L('Dit telt ook mee. Processen, documenten, contracten en plannen blijven nodig.', 'This counts too. Processes, documents, contracts and plans are still needed.')],
      [L('Manifest', 'Manifesto'), L('Een korte tekst uit 2001, geschreven door zeventien softwareontwikkelaars.', 'A short text from 2001, written by seventeen software developers.')],
    ],
    work: L('Halverwege de inrichting van een magazijn verandert het orderpatroon. Jullie passen het plan aan, in plaats van af te maken wat was afgesproken.', 'Halfway through fitting out a warehouse the order pattern changes. You change the plan instead of finishing what was agreed.'),
  },

  'pm.agile.scrumbasics.sprint': {
    shape: 'scrum',
    name: L('Scrum op één blad', 'Scrum on one page'),
    by: L('Ken Schwaber en Jeff Sutherland, Scrum Guide, 2020', 'Ken Schwaber and Jeff Sutherland, Scrum Guide, 2020'),
    source: GUIDE,
    alt: L('Een lijst bovenaan, een pijl naar een grote ronde, de sprint, met een kleine dagronde erin, en onderaan het resultaat.', 'A list on top, an arrow to a large round, the sprint, with a small daily round inside, and the result below.'),
    draw: {
      backlog: L('Product Backlog', 'Product Backlog'),
      sprint: L('sprint', 'sprint'),
      daily: L('Daily Scrum', 'Daily Scrum'),
      increment: L('Increment', 'Increment'),
    },
    parts: [
      [L('Product Backlog', 'Product Backlog'), L('De lijst met alles wat het product beter kan maken, op volgorde.', 'The ordered list of everything that could make the product better.')],
      [L('Sprint', 'Sprint'), L('Een vaste periode van hooguit een maand waarin het team iets bruikbaars maakt.', 'A fixed period of at most a month in which the team makes something usable.')],
      [L('Daily Scrum', 'Daily Scrum'), L('Elke werkdag een kort overleg over hoe het werk loopt.', 'A short meeting every working day about how the work is going.')],
      [L('Increment', 'Increment'), L('Het stuk product dat af is en werkt.', 'The piece of product that is done and works.')],
    ],
    work: L('Een team maakt een scanstation voor een magazijn. Het haalt het bovenste werk van de lijst en heeft na de sprint één werkende scanplek.', 'A team builds a scanning station for a warehouse. It takes the top work from the list and after the sprint has one working scanning point.'),
  },

  'pm.agile.scrumbasics.factory': {
    shape: 'around',
    name: L('Het Scrum Team', 'The Scrum Team'),
    by: L('Naar de Scrum Guide, 2020; eigen tekening', 'After the Scrum Guide, 2020; own drawing'),
    own: true,
    alt: L('Een doel in het midden, met drie rollen eromheen op gelijke voet.', 'A goal in the middle, with three roles around it on the same footing.'),
    draw: {
      goal: L('één doel', 'one goal'),
      roles: [
        [L('Product Owner', 'Product Owner'), L('wat eerst komt', 'what comes first')],
        [L('Developers', 'Developers'), L('het werk maken', 'do the work')],
        [L('Scrum Master', 'Scrum Master'), L('hoe we werken', 'how we work')],
      ],
    },
    parts: [
      [L('Product Owner', 'Product Owner'), L('Eén persoon die de waarde bewaakt: wat het team eerst doet, en waarom.', 'One person who looks after the value: what the team does first, and why.')],
      [L('Developers', 'Developers'), L('De mensen die het werk maken, ook testers en analisten.', 'The people who do the work, testers and analysts included.')],
      [L('Scrum Master', 'Scrum Master'), L('Helpt team en organisatie Scrum goed te gebruiken en haalt obstakels weg.', 'Helps the team and organisation use Scrum well and removes obstacles.')],
      [L('Eén doel', 'One goal'), L('Alle drie werken samen aan één doel.', 'All three work towards one goal.')],
      [L('Geen baas', 'No boss'), L('Er is geen hiërarchie en geen subteams. Meestal hooguit tien mensen.', 'No hierarchy and no sub-teams. Usually ten people or fewer.')],
    ],
    work: L('Bij een onderhoudsplanner in een fabriek kiest het hoofd technische dienst wat eerst komt, bouwen drie mensen, en helpt een procescoach het team samenwerken.', 'On a maintenance planner for a factory, the head of maintenance picks what comes first, three people build, and a process coach helps them work together.'),
  },

  'pm.agile.events.planning': {
    shape: 'ruler',
    name: L('De vijf events', 'The five events'),
    by: L('Scrum Guide, Schwaber en Sutherland, 2020', 'Scrum Guide, Schwaber and Sutherland, 2020'),
    source: GUIDE,
    alt: L('De sprint als kader met daarin van boven naar beneden: planning, elke dag een kort overleg, review en retrospective, met hun maximale duur.', 'The sprint as a frame holding, top to bottom: planning, a short meeting every day, review and retrospective, with their maximum length.'),
    draw: {
      sprint: L('Sprint', 'Sprint'),
      events: [
        { name: L('Sprint Planning', 'Sprint Planning'), time: L('8 uur', '8 hours'), hours: 8 },
        { name: L('Daily Scrum', 'Daily Scrum'), time: L('15 min', '15 min'), hours: 0.25 },
        { name: L('Sprint Review', 'Sprint Review'), time: L('4 uur', '4 hours'), hours: 4 },
        { name: L('Retrospective', 'Retrospective'), time: L('3 uur', '3 hours'), hours: 3 },
      ],
      note: L('maxima bij een sprint van een maand', 'maximums for a one-month sprint'),
    },
    parts: [
      [L('Sprint', 'Sprint'), L('Bevat de andere vier. De tijden zijn maxima bij een sprint van een maand.', 'Holds the other four. The times are maximums for a one-month sprint.')],
      [L('Sprint Planning', 'Sprint Planning'), L('Aan het begin: waarom is deze sprint waardevol, wat kan er af, en hoe?', 'At the start: why is this sprint valuable, what can be done, and how?')],
      [L('Daily Scrum', 'Daily Scrum'), L('Elke werkdag kijken de Developers of ze op weg zijn naar het sprintdoel.', 'Every working day the Developers check they are heading for the sprint goal.')],
      [L('Sprint Review', 'Sprint Review'), L('Belanghebbenden zien wat af is en praten mee over wat nu komt.', 'Stakeholders see what is done and discuss what comes next.')],
      [L('Retrospective', 'Retrospective'), L('Het team kijkt hoe het werkte en kiest verbeteringen.', 'The team looks at how it worked and picks improvements.')],
    ],
    work: L('Een team dat etikettenprinters in een verpakkingshal aansluit, plant op de eerste maandag en bespreekt op de laatste vrijdag eerst het resultaat, dan de samenwerking.', 'A team connecting label printers in a packing hall plans on the first Monday, and on the last Friday discusses the result first, then how they worked.'),
  },

  'pm.agile.artefacts.increment': {
    shape: 'commits',
    name: L('Artefacten en toezeggingen', 'Artefacts and commitments'),
    by: L('Scrum Guide, Schwaber en Sutherland, 2020', 'Scrum Guide, Schwaber and Sutherland, 2020'),
    source: GUIDE,
    alt: L('Drie artefacten naast elkaar, elk met een pijl naar de toezegging die erbij hoort.', 'Three artefacts side by side, each with an arrow to the commitment that goes with it.'),
    draw: {
      top: L('artefact', 'artifact'),
      bottom: L('toezegging (commitment)', 'commitment'),
      pairs: [
        [L('Product Backlog', 'Product Backlog'), L('Product Goal', 'Product Goal')],
        [L('Sprint Backlog', 'Sprint Backlog'), L('Sprint Goal', 'Sprint Goal')],
        [L('Increment', 'Increment'), L('Definition of Done', 'Definition of Done')],
      ],
    },
    parts: [
      [L('Artefact', 'Artifact'), L('Een lijst of resultaat dat het werk zichtbaar maakt.', 'A list or a result that makes the work visible.')],
      [L('Product Backlog', 'Product Backlog'), L('Alles wat beter kan. Het Product Goal is het doel op langere termijn.', 'Everything that could be better. The Product Goal is the longer-term objective.')],
      [L('Sprint Backlog', 'Sprint Backlog'), L('Het plan voor deze sprint. Het Sprint Goal is het ene doel ervan.', 'The plan for this sprint. The Sprint Goal is its single objective.')],
      [L('Increment', 'Increment'), L('Een werkend stuk dat af is. De Definition of Done zegt wanneer iets af is.', 'A working piece that is done. The Definition of Done says when something is done.')],
    ],
    work: L('Bij een verpakker: het verre doel is minder verkeerde dozen, sprint 1 laat lijn 2 etiketten controleren, en af betekent getest met echte dozen.', 'At a packaging firm: the far goal is fewer wrong boxes, sprint 1 gets line 2 checking labels, and done means tested with real boxes.'),
  },

  'pm.agile.refine.ready': {
    shape: 'slice',
    name: L('De taart in plakken', 'Slicing the cake'),
    by: L('Het beeld van de taart: Bill Wake, 2003', 'The image of the cake: Bill Wake, 2003'),
    source: 'https://www.thoughtworks.com/en-us/insights/blog/slicing-your-development-work-multi-layer-cake',
    alt: L('Twee taarten met drie lagen. Boven is één laag uitgelicht, onder één plak die door alle lagen gaat.', 'Two cakes with three layers. On top one layer is highlighted, below one slice that runs through all layers.'),
    draw: {
      layers: [L('scherm', 'screen'), L('logica', 'logic'), L('database', 'database')],
      across: L('horizontaal', 'horizontal'),
      none: L('niets om te proberen', 'nothing to try yet'),
      down: L('verticaal', 'vertical'),
      works: L('iets dat al werkt', 'something that works'),
    },
    parts: [
      [L('Lagen', 'Layers'), L('Een app bestaat uit een scherm, logica erachter en een database met gegevens.', 'An app has a screen, logic behind it and a database with the data.')],
      [L('Horizontaal', 'Horizontal'), L('Eerst de hele database: er is nog niets om te proberen.', 'First the whole database: there is nothing to try yet.')],
      [L('Verticaal', 'Vertical'), L('Een smal stuk door alle lagen: iets dat al werkt.', 'A narrow piece through every layer: something that works.')],
    ],
    work: L('Een groothandel vernieuwt de goederenontvangst. Eerst werkt alles voor één leverancier, van pallet scannen tot wegzetten. Daarna volgt de volgende leverancier.', 'A wholesaler renews its goods receiving. First everything works for one supplier, from scanning the pallet to putting it away. The next supplier follows.'),
  },

  'pm.agile.stories.criteria': {
    shape: 'storycard',
    name: L('De storykaart', 'The story card'),
    by: L('Sjabloon: Connextra, rond 2001. De drie C’s: Ron Jeffries, 2001', 'Template: Connextra, around 2001. The three Cs: Ron Jeffries, 2001'),
    source: 'https://en.wikipedia.org/wiki/User_story',
    alt: L('Een kaartje met drie zinsdelen om in te vullen: als wie, wil ik wat, zodat waarom.', 'A card with three openings to fill in: as who, I want what, so that why.'),
    draw: {
      blanks: [
        [L('Als', 'As'), L('wie', 'who')],
        [L('wil ik', 'I want'), L('wat', 'what')],
        [L('zodat', 'so that'), L('waarom', 'why')],
      ],
    },
    parts: [
      [L('Card', 'Card'), L('De story past op een kaartje, als geheugensteun.', 'The story fits on a card, as a reminder.')],
      [L('Conversation', 'Conversation'), L('De details komen uit een gesprek tussen gebruikers en bouwers.', 'The details come from a conversation between users and builders.')],
      [L('Confirmation', 'Confirmation'), L('Jullie spreken af hoe je controleert dat het werkt.', 'You agree how you will check that it works.')],
      [L('Zodat', 'So that'), L('Het belangrijkste deel: het zegt waarom.', 'The most important part: it says why.')],
    ],
    work: L('Op het kaartje: “Als teamleider wil ik de overdracht op één bord zien, zodat de nachtploeg niets mist.” De rest bespreek je.', 'On the card: “As a team leader I want the handover on one board, so that the night shift misses nothing.” The rest you talk through.'),
  },

  'pm.agile.points.velocity': {
    shape: 'velocity',
    name: L('Velocity als bandbreedte', 'Velocity as a range'),
    by: L('Eigen tekening', 'Own drawing'),
    own: true,
    alt: L('Punten per sprint voor zes sprints, met een band van de laagste tot de hoogste.', 'Points per sprint for six sprints, with a band from the lowest to the highest.'),
    draw: {
      y: L('punten', 'points'),
      x: L('sprint', 'sprint'),
      band: L('bandbreedte', 'range'),
      values: [12, 15, 11, 17, 14, 13],
    },
    parts: [
      [L('Velocity', 'Velocity'), L('Het aantal punten dat een team per sprint afmaakt. Alleen wat af is, telt.', 'The number of points a team finishes per sprint. Only what is done counts.')],
      [L('Bandbreedte', 'Range'), L('Van de laagste tot de hoogste sprint. Plan daarmee, niet met één gemiddelde.', 'From the lowest sprint to the highest. Plan with that, not with one average.')],
      [L('Voorwaarde', 'Condition'), L('Het werkt alleen met hetzelfde team dat op dezelfde manier blijft schatten.', 'It only works with the same team that keeps estimating the same way.')],
    ],
    work: L('Een team voor een magazijnscanner haalde 11 tot 17 punten. Bij 60 punten werk zeg je de klant: vier tot zes sprints.', 'A team building a warehouse scanner made 11 to 17 points. For 60 points of work you tell the client: four to six sprints.'),
  },
};
