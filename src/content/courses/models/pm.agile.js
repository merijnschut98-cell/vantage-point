// Model cards of pm.agile: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const GUIDE = 'https://scrumguides.org/scrum-guide.html';

export default {
  'pm.agile.whyagile.rounds': {
    shape: 'falls',
    name: L('Waterval en korte rondes', 'Waterfall and short rounds'),
    by: L('Royce tekende zulke stappen in 1970. Hij noemde ze zo uitgevoerd riskant en wilde de klant er eerder bij', 'Royce drew steps like these in 1970. Done like this he called them risky, and he wanted the customer involved earlier'),
    source: 'https://www.praxisframework.org/files/royce1970.pdf',
    alt: L('Boven vijf fases die als een trap naar beneden gaan, met één oog aan het eind. Onder drie korte rondes, elk met een oog.', 'On top five phases stepping down, with one eye at the end. Below, three short rounds, each with an eye.'),
    draw: {
      waterfall: L('Waterval', 'Waterfall'),
      phases: [L('eisen', 'requirements'), L('ontwerpen', 'design'), L('bouwen', 'build'), L('testen', 'test'), L('opleveren', 'deliver')],
      rounds: L('Korte rondes', 'Short rounds'),
      cycle: L('maken, laten zien en bijsturen', 'making, showing and adjusting'),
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
    name: L('De vier waarden van agile', 'The four values of agile'),
    by: L('Agile Manifesto, 2001', 'Agile Manifesto, 2001'),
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
      [L('Links', 'Left'), L('Dit gaat voor als je moet kiezen. Een scherm dat werkt telt zwaarder dan een dik verslag.', 'This comes first when you have to choose. A screen that works weighs more than a thick report.')],
      [L('Rechts', 'Right'), L('Dit telt ook mee. Processen, documenten, contracten en plannen blijven nodig.', 'This counts too. Processes, documents, contracts and plans are still needed.')],
      [L('Manifest', 'Manifesto'), L('Een korte tekst uit 2001, geschreven door zeventien softwareontwikkelaars.', 'A short text from 2001, written by seventeen software developers.')],
    ],
    work: L('Halverwege de inrichting van een magazijn verandert het orderpatroon. Jullie passen het plan aan: inspelen op verandering weegt zwaarder dan het oude plan volgen.', 'Halfway through fitting out a warehouse the order pattern changes. You adjust the plan: responding to change weighs more than following the old plan.'),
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
      [L('Product Owner', 'Product Owner'), L('Eén persoon die kiest wat eerst komt, en waarom.', 'One person who chooses what comes first, and why.')],
      [L('Developers', 'Developers'), L('De mensen die het werk maken, ook testers en analisten.', 'The people who do the work, testers and analysts too.')],
      [L('Scrum Master', 'Scrum Master'), L('Helpt het team om Scrum goed te gebruiken en haalt obstakels weg.', 'Helps the team to use Scrum well and removes obstacles.')],
      [L('Eén doel', 'One goal'), L('Het team werkt samen aan één doel. Er is geen baas en er zijn geen subteams.', 'The team works on one goal together. There is no boss and there are no sub-teams.')],
    ],
    work: L('Een team bouwt een app voor onderhoud. Het hoofd technische dienst kiest wat eerst komt, drie mensen bouwen en een procescoach helpt het team.', 'A team builds an app for maintenance. The head of maintenance picks what comes first, three people build and a process coach helps the team.'),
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
        { name: L('Sprint Retrospective', 'Sprint Retrospective'), time: L('3 uur', '3 hours'), hours: 3 },
      ],
      note: L('maxima bij een sprint van een maand', 'maximums for a one-month sprint'),
    },
    parts: [
      [L('Sprint', 'Sprint'), L('De ronde waarin de andere vier vallen. De tijden zijn maxima bij een sprint van een maand.', 'The round that holds the other four. The times are maximums for a one-month sprint.')],
      [L('Sprint Planning', 'Sprint Planning'), L('Aan het begin kiest het team een doel, het werk en de aanpak.', 'At the start the team chooses a goal, the work and the approach.')],
      [L('Daily Scrum', 'Daily Scrum'), L('Elke werkdag kijkt het team of het op weg is naar het sprintdoel.', 'Every working day the team checks whether it is heading for the sprint goal.')],
      [L('Review en Retrospective', 'Review and Retrospective'), L('Eerst bespreekt het team het resultaat met belanghebbenden, daarna de eigen manier van werken.', 'First the team discusses the result with stakeholders, then its own way of working.')],
    ],
    work: L('Een team sluit in een sprint etikettenprinters aan. Het plant op de eerste maandag, overlegt elke dag kort en eindigt de laatste vrijdag met review en retrospective.', 'A team connects label printers in one sprint. It plans on the first Monday, meets briefly every day and ends on the last Friday with review and retrospective.'),
  },

  'pm.agile.artefacts.increment': {
    shape: 'commits',
    name: L('Artefacten en toezeggingen', 'Artefacts and commitments'),
    by: L('Scrum Guide, Schwaber en Sutherland, 2020', 'Scrum Guide, Schwaber and Sutherland, 2020'),
    source: GUIDE,
    alt: L('Drie artefacten naast elkaar, elk met een pijl naar de toezegging die erbij hoort.', 'Three artefacts side by side, each with an arrow to the commitment that goes with it.'),
    draw: {
      top: L('artefact', 'artefact'),
      bottom: L('toezegging (commitment)', 'commitment'),
      pairs: [
        [L('Product Backlog', 'Product Backlog'), L('Product Goal', 'Product Goal')],
        [L('Sprint Backlog', 'Sprint Backlog'), L('Sprint Goal', 'Sprint Goal')],
        [L('Increment', 'Increment'), L('Definition of Done', 'Definition of Done')],
      ],
    },
    parts: [
      [L('Artefact en toezegging', 'Artefact and commitment'), L('Een artefact is een lijst of resultaat. De toezegging is het doel of de afspraak daarbij.', 'An artefact is a list or a result. The commitment is the goal or agreement behind it.')],
      [L('Product Backlog', 'Product Backlog'), L('De lijst met alles wat beter kan. Het Product Goal is het doel op langere termijn.', 'The list of everything that could be better. The Product Goal is the longer-term objective.')],
      [L('Sprint Backlog', 'Sprint Backlog'), L('Het plan voor deze sprint. Het Sprint Goal is het ene doel ervan.', 'The plan for this sprint. The Sprint Goal is its single objective.')],
      [L('Increment', 'Increment'), L('Een werkend stuk dat af is. De Definition of Done zegt wanneer iets af is.', 'A working piece that is done. The Definition of Done says when something is done.')],
    ],
    work: L('Een verpakker wil minder verkeerde dozen: het Product Goal. Na sprint 1 controleert lijn 2 de etiketten: het Sprint Goal. Af betekent getest met echte dozen: de Definition of Done.', 'A packaging firm wants fewer wrong boxes: the Product Goal. After sprint 1, line 2 checks the labels: the Sprint Goal. Done means tested with real boxes: the Definition of Done.'),
  },

  'pm.agile.refine.mistakes': {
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
      [L('Lagen', 'Layers'), L('Een app heeft lagen, zoals een taart: het scherm, de logica erachter en de database met gegevens.', 'An app has layers, like a cake: the screen, the logic behind it and the database.')],
      [L('Horizontaal', 'Horizontal'), L('Je maakt eerst de hele database. Er is dan nog niets om te proberen.', 'You build the whole database first. Then there is nothing to try yet.')],
      [L('Verticaal', 'Vertical'), L('Je maakt een smal stuk door alle lagen. Dan heb je iets dat al werkt.', 'You build a narrow piece through every layer. Then you have something that works.')],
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
      [L('Zodat', 'So that'), L('Het belangrijkste deel van de zin: het zegt waarom iemand dit wil.', 'The most important part of the sentence: it says why someone wants this.')],
      [L('Card', 'Card'), L('De story past op een kaartje. Het is een geheugensteun, geen volledige beschrijving.', 'The story fits on a card. It is a reminder, not a full description.')],
      [L('Conversation', 'Conversation'), L('De details komen uit een gesprek tussen gebruikers en bouwers.', 'The details come from a conversation between users and builders.')],
      [L('Confirmation', 'Confirmation'), L('Jullie spreken af hoe je controleert dat het werkt.', 'You agree how you will check that it works.')],
    ],
    work: L('Op het kaartje: “Als teamleider wil ik de overdracht op één bord zien, zodat de nachtploeg niets mist.” De rest bespreek je.', 'On the card: “As a team leader I want the handover on one board, so that the night shift misses nothing.” The rest you talk through.'),
  },

  'pm.agile.points.velocity': {
    shape: 'velocity',
    name: L('Velocity als bandbreedte', 'Velocity as a range'),
    own: true,
    alt: L('Zes staven met de punten per sprint. Een gekleurde band loopt van de laagste sprint, 11, tot de hoogste, 17.', 'Six bars with the points per sprint. A coloured band runs from the lowest sprint, 11, to the highest, 17.'),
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
