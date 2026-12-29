// Model cards of pm.formats: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.formats.session.room': {
    shape: 'joins',
    name: L('1-2-4-All', '1-2-4-All'),
    by: L('Henri Lipmanowicz en Keith McCandless, Liberating Structures', 'Henri Lipmanowicz and Keith McCandless, Liberating Structures'),
    source: 'https://www.liberatingstructures.com/1-2-4-all',
    alt: L('Acht stippen in vier rijen: ieder apart, in tweetallen, in viertallen en allemaal samen.', 'Eight dots in four rows: each alone, in pairs, in foursomes and all together.'),
    draw: {
      steps: [L('alleen', 'alone'), L('tweetallen', 'pairs'), L('viertallen', 'foursomes'), L('hele groep', 'whole group')],
    },
    parts: [
      [L('Alleen', 'Alone'), L('Ieder denkt na en schrijft in stilte ideeën op.', 'Everyone thinks and writes ideas down in silence.')],
      [L('Tweetallen', 'Pairs'), L('Twee mensen vergelijken en bouwen op elkaars ideeën voort.', 'Two people compare and build on each other’s ideas.')],
      [L('Viertallen', 'Foursomes'), L('Twee tweetallen maken de ideeën scherper en zien wat verschilt.', 'Two pairs sharpen the ideas and notice what differs.')],
      [L('Hele groep', 'Whole group'), L('Een paar mensen vertellen iets wat iedereen moet horen.', 'A few people share something everyone should hear.')],
    ],
    work: L('Zestien medewerkers bedenken hoe de rij bij de kantine korter kan: eerst ieder zelf, dan per twee, per vier en samen.', 'Sixteen staff think about shortening the canteen queue: first each alone, then in twos, in fours and together.'),
  },

  'pm.formats.workshop.agenda': {
    shape: 'diamond',
    name: L('Divergeren en convergeren', 'Diverge and converge'),
    by: L('Naar Sam Kaner; openen en afsluiten zoals in deze les', 'After Sam Kaner; open and close as in this lesson'),
    source: 'https://www.newdemocracy.com.au/wp-content/uploads/2020/12/Kaner-handout.pdf',
    alt: L('Een ruit vol stippen. Bovenin worden het er steeds meer, onder de streepjeslijn vallen er steeds meer af.', 'A diamond full of dots. At the top there are more and more; below the dashed line more and more drop out.'),
    draw: {
      open: L('Openen', 'Open'),
      wide: L('Divergeren', 'Diverge'),
      narrow: L('Convergeren', 'Converge'),
      close: L('Afsluiten', 'Close'),
      gather: L('breed verzamelen', 'collect widely'),
      choose: L('ordenen, kiezen', 'order, choose'),
    },
    parts: [
      [L('Openen', 'Open'), L('Je begint met het doel, de regels en een korte check-in.', 'You begin with the purpose, the rules and a short check-in.')],
      [L('Divergeren', 'Diverge'), L('Steeds breder: de groep verzamelt zoveel mogelijk ideeën, nog zonder oordeel.', 'Wider and wider: the group collects as many ideas as possible, with no judging yet.')],
      [L('Convergeren', 'Converge'), L('Onder de streep wordt het smaller: ordenen, kiezen en uitwerken. De open rondjes zijn ideeën die afvallen.', 'Below the line it narrows: order, choose and work out. The open circles are ideas that drop out.')],
      [L('Afsluiten', 'Close'), L('Jullie spreken af wie wat wanneer doet.', 'You agree who does what, and by when.')],
    ],
    work: L('Een team wil de ploegoverdracht verbeteren. Eerst schrijft iedereen problemen op, daarna groeperen ze die en kiezen er twee met een eigenaar.', 'A team wants a better shift handover. First everyone writes down problems, then they group them and pick two, each with an owner.'),
  },

  'pm.formats.decide.weight': {
    shape: 'stairs',
    name: L('Vier besluitvormen', 'Four decision rules'),
    own: true,
    alt: L('Een trap met vier treden, van onder naar boven: adviesbesluit, meerderheid, consent, consensus.', 'Stairs with four steps, from bottom to top: advice process, majority, consent, consensus.'),
    draw: {
      steps: [
        { mark: '1', label: L('Adviesbesluit', 'Advice process'), sub: L('de eigenaar beslist', 'the owner decides') },
        { mark: '2', label: L('Meerderheid', 'Majority'), sub: L('meer dan de helft', 'more than half') },
        { mark: '3', label: L('Consent', 'Consent'), sub: L('niemand heeft bezwaar', 'nobody objects') },
        { mark: '4', label: L('Consensus', 'Consensus'), sub: L('steun van iedereen', 'support of everyone') },
      ],
      note: L('minder mensen nodig', 'fewer people needed'),
    },
    parts: [
      [L('De trap', 'The stairs'), L('Hoe lager, hoe minder mensen nodig zijn om door te gaan. Hoger is niet beter.', 'The lower the step, the fewer people needed to go ahead. Higher is not better.')],
      [L('Adviesbesluit', 'Advice process'), L('De eigenaar beslist, maar vraagt eerst advies. Luisteren moet, volgen niet.', 'The owner decides, but asks for advice first. They must listen, not follow.')],
      [L('Meerderheid', 'Majority'), L('Meer dan de helft kiest ervoor. De rest mag tegen zijn.', 'More than half choose it. The rest may be against.')],
      [L('Consent', 'Consent'), L('Niemand heeft bezwaar met een goede reden. Enthousiast zijn hoeft niet.', 'Nobody objects with a good reason. Enthusiasm is not needed.')],
      [L('Consensus', 'Consensus'), L('De steun van iedereen: ook wie liever iets anders had, kan ermee leven.', 'The support of everyone: even those who preferred something else can live with it.')],
    ],
    work: L('Twintig mensen kiezen een goed doel. Bij een meerderheid zijn elf stemmen genoeg. Bij consent houdt één goed bezwaar de keuze al tegen.', 'Twenty people pick a charity. With a majority eleven votes are enough. With consent one good objection already stops the choice.'),
  },

  // Added 29 December: the formats themselves, filled in sparsely so the layout shows. Sources opened on 29 December 2026.
  'pm.formats.catalogue.output': {
    shape: 'meetcal',
    name: L('De overlegkalender', 'The meeting calendar'),
    own: true,
    by: L('Eigen tekening; een voorbeeld, geen norm', 'Our own drawing; an example, not a standard'),
    alt: L('Zes maanden naast elkaar. Rijen voor kick-off, weekoverleg, sponsorgesprek en stuurgroep, met streepjes en ruiten op de momenten.', 'Six months side by side. Rows for kick-off, weekly, sponsor check-in and steering group, with strokes and diamonds at their moments.'),
    draw: {
      rows: [
        { name: L('kick-off', 'kick-off'), weeks: [1], big: true },
        { name: L('weekoverleg', 'weekly'), weeks: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] },
        { name: L('sponsorgesprek', 'sponsor check-in'), weeks: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24] },
        { name: L('stuurgroep', 'steering group'), weeks: [8, 16, 24], big: true },
      ],
    },
    parts: [
      [L('Kolommen', 'Columns'), L('De maanden 1 tot 6. Zo zie je wanneer het druk wordt.', 'Months 1 to 6. So you see when it gets busy.')],
      [L('Rijen', 'Rows'), L('Elk overleg met zijn opbrengst erachter. Lukt dat niet, schrap het dan.', 'Each meeting with its output after it. If you cannot name one, drop it.')],
      [L('Streep en ruit', 'Stroke and diamond'), L('Streepjes keren vaak terug; ruiten zijn de weinige grote momenten.', 'Strokes come back often; diamonds are the few big moments.')],
    ],
    work: L('Een project om de fietsenstalling van een school te vernieuwen zet alle overleggen op één vel en ziet: in maand 3 vallen er zeven in één week.', 'A project to renew a school’s bike shed puts all meetings on one page and sees: in month 3 seven of them fall in one week.'),
  },

  'pm.formats.kickoff.preread': {
    shape: 'paperpage',
    name: L('Het voorleesstuk', 'The pre-read'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een pagina met vier vakken: het doel in een zin, de scope met wat wel en niet, wie er komt en waarom, en de agenda als balk.', 'One page with four boxes: the goal in one sentence, the scope with in and out, who comes and why, and the agenda as a bar.'),
    draw: {
      title: L('Voorleesstuk', 'Pre-read'),
      blocks: [
        { head: L('doel in één zin', 'goal in one sentence'), sketch: 'one' },
        { head: L('scope', 'scope'), sketch: 'split', half: true },
        { head: L('wie en waarom', 'who and why'), sketch: 'people', half: true },
        { head: L('agenda', 'agenda'), sketch: 'blocks' },
      ],
    },
    parts: [
      [L('Een pagina', 'One page'), L('Kort genoeg om in de trein te lezen.', 'Short enough to read on the train.')],
      [L('Scope', 'Scope'), L('Wat erbij hoort en wat niet.', 'What belongs to it and what does not.')],
      [L('Twee dagen vooraf', 'Two days ahead'), L('Stuur het op tijd, dan kan iemand nog vragen stellen.', 'Send it in time, so someone can still ask questions.')],
    ],
    work: L('Voor een nieuwe kantineindeling staat erin: doel minder wachten, wel de rijen, niet het menu, de cateraar en twee medewerkers, en 45 minuten agenda.', 'For a new canteen layout it says: goal less waiting, queues yes, menu no, the caterer and two staff, and a 45-minute agenda.'),
  },

  'pm.formats.kickoff.result': {
    shape: 'paperpage',
    name: L('Het verslag van de kick-off', 'The kick-off report'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een pagina: een doelzin, rollen en ritme naast elkaar, werkafspraken als regels en drie acties met een naam en een datum.', 'One page: a goal sentence, roles and rhythm side by side, working agreements as lines and three actions with a name and a date.'),
    draw: {
      title: L('Verslag kick-off', 'Kick-off report'),
      blocks: [
        { head: L('doelzin', 'goal sentence'), sketch: 'one' },
        { head: L('rollen', 'roles'), sketch: 'people', half: true },
        { head: L('overlegritme', 'meeting rhythm'), sketch: 'beat', half: true },
        { head: L('werkafspraken', 'working agreements'), sketch: 'lines' },
        { head: L('eerste acties', 'first actions'), sketch: 'actions' },
      ],
    },
    parts: [
      [L('Vijf blokken', 'Five blocks'), L('Wat in de zaal is vastgelegd, in dezelfde woorden.', 'What was fixed in the room, in the same words.')],
      [L('Eerste acties', 'First actions'), L('Elk met een eigenaar en een datum, in de twee vakjes.', 'Each with an owner and a date, in the two small boxes.')],
      [L('Binnen 24 uur', 'Within 24 hours'), L('Zo snel verstuurd onthoudt niemand het anders.', 'Sent that fast, nobody remembers it differently.')],
    ],
    work: L('Na de start van een zwemgala krijgt iedereen dezelfde avond het verslag kick-off. Bij de actie “zwembad boeken” staan Noor en 3 februari.', 'After the start of a swimming gala everyone gets the kick-off report that evening. The action “book the pool” shows Noor and 3 February.'),
  },

  'pm.formats.system.cadence': {
    shape: 'rhythm',
    name: L('De cadans', 'The cadence'),
    own: true,
    by: L('Eigen tekening van de vuistregel in deze les', 'Our own drawing of the rule of thumb in this lesson'),
    alt: L('Vier tijdlijnen met verschillende tussenpozen: dagelijks dicht op elkaar, wekelijks ruimer, maandelijks nog ruimer en bij mijlpalen onregelmatig.', 'Four time lines with different gaps: daily close together, weekly wider, monthly wider still and at milestones irregular.'),
    draw: {
      rows: [
        { name: L('dagelijks', 'daily'), job: L('afstemmen', 'coordinate'), at: [2, 7, 12, 17, 22, 27, 32, 37, 42, 47, 52, 57, 62, 67, 72, 77, 82, 87, 92, 97] },
        { name: L('wekelijks', 'weekly'), job: L('afstemmen', 'coordinate'), at: [8, 30, 52, 74, 96] },
        { name: L('maandelijks', 'monthly'), job: L('besluiten', 'decide'), at: [18, 78] },
        { name: L('bij mijlpalen', 'at milestones'), job: L('leren', 'learn'), at: [40, 66], marks: true },
      ],
    },
    parts: [
      [L('Afstemmen', 'Coordinate'), L('Dagelijks of wekelijks: hoe sneller het werk verandert, hoe dichter op elkaar.', 'Daily or weekly: the faster the work changes, the closer together.')],
      [L('Besluiten', 'Decide'), L('Vaak maandelijks: keuzes hebben even nodig om te rijpen.', 'Often monthly: choices need some time to ripen.')],
      [L('Leren', 'Learn'), L('Bij een mijlpaal, zoals “pilot klaar”, is er iets om van te leren.', 'At a milestone, such as “pilot ready”, there is something to learn from.')],
    ],
    work: L('Een team dat een festival voorbereidt belt elke ochtend, ziet de wethouder eens per maand en kijkt terug na de kaartverkoop en na het eerste weekend.', 'A team preparing a festival calls every morning, sees the alderman once a month and looks back after ticket sales and after the first weekend.'),
  },

  'pm.formats.governance.invite': {
    shape: 'twocircles',
    name: L('Wie moet, wie zit er', 'Who must, who is there'),
    own: true,
    by: L('Eigen tekening van de drie vragen in deze les', 'Our own drawing of the three questions in this lesson'),
    alt: L('Twee cirkels die elkaar deels bedekken. Alleen links staan mensen die ontbreken, alleen rechts mensen zonder rol.', 'Two circles that partly overlap. Only on the left are people who are missing, only on the right people without a role.'),
    draw: {
      needed: L('moet erbij', 'must be there'),
      present: L('zit er nu', 'is there'),
      missing: L('ontbreekt', 'missing'),
      extra: L('zonder rol', 'without role'),
    },
    parts: [
      [L('Ontbreekt', 'Missing'), L('Wie had er moeten zitten? Die heeft niet meebeslist.', 'Who should have been there? That person had no say.')],
      [L('Midden', 'Middle'), L('Wie moet erbij zijn en is er: hier valt het besluit.', 'Who must be there and is: here the decision falls.')],
      [L('Zonder rol', 'Without role'), L('Wie zit er nu, maar hoeft niet? Die tijd kun je teruggeven.', 'Who is there now but need not be? You can give that time back.')],
    ],
    work: L('Een buurtcomité beslist over een speeltuin. Ouders zitten erbij, de beheerder die hem moet onderhouden niet. Jij nodigt haar uit voor de volgende keer.', 'A residents’ committee decides on a playground. Parents attend; the caretaker who must maintain it does not. You invite her next time.'),
  },

  'pm.formats.governance.audit': {
    shape: 'logsheet',
    name: L('De overlegaudit', 'The meeting audit'),
    own: true,
    by: L('Eigen tekening van de vragen in deze les', 'Our own drawing of the questions in this lesson'),
    alt: L('Een tabel met drie overleggen en kolommen voor uren per week, opbrengst en eigenaar. Het derde overleg heeft niets ingevuld.', 'A table with three meetings and columns for hours a week, output and owner. The third meeting has nothing filled in.'),
    draw: {
      widths: [128, 56, 56, 56],
      heads: [L('overleg', 'meeting'), L('uren', 'hours'), L('levert iets', 'output'), L('eigenaar', 'owner')],
      rows: [
        { name: L('ochtendstart', 'morning start'), marks: ['1', true, true] },
        { name: L('afdelingsoverleg', 'department meeting'), marks: ['2', true, true] },
        { name: L('vrijdagronde', 'Friday round'), marks: ['3', false, false], flag: true },
      ],
    },
    parts: [
      [L('Uren', 'Hours'), L('Hoeveel uur per week kost elk overleg?', 'How many hours a week does each meeting take?')],
      [L('Opbrengst en eigenaar', 'Output and owner'), L('Levert iets op? En wie is de eigenaar?', 'Does it have an output, and who owns it?')],
      [L('De proefvraag', 'The test question'), L('Vraag ook wie geen rol heeft, en wat er gebeurt als het vier weken stopt.', 'Also ask who has no role, and what happens if it stops for four weeks.')],
    ],
    work: L('Een kringloopwinkel zet de ochtendstart, het afdelingsoverleg en de vrijdagronde in de tabel. De vrijdagronde heeft niets: jullie zetten hem vier weken stil.', 'A second-hand shop puts the morning start, department meeting and Friday round in the table. The Friday round has nothing: you pause it for four weeks.'),
  },

  'pm.formats.workshop.design': {
    shape: 'paperpage',
    name: L('Vier vragen voor een sessie', 'Four questions for a session'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een ontwerpblad met vier genummerde vakken onder elkaar: doel, uitkomst, deelnemers en agenda in blokken.', 'A design sheet with four numbered boxes below each other: purpose, output, participants and agenda in blocks.'),
    draw: {
      title: L('Ontwerpblad', 'Design sheet'),
      blocks: [
        { head: L('doel', 'purpose'), sketch: 'one' },
        { head: L('uitkomst', 'output'), sketch: 'lines' },
        { head: L('deelnemers', 'participants'), sketch: 'people' },
        { head: L('agenda', 'agenda'), sketch: 'blocks' },
      ],
    },
    parts: [
      [L('Ontwerpblad', 'Design sheet'), L('Vul het van boven naar beneden in; de agenda komt als laatste.', 'Fill it in from top to bottom; the agenda comes last.')],
      [L('Uitkomst', 'Output'), L('Iets wat je kunt aanwijzen als de sessie klaar is.', 'Something you can point at when the session is over.')],
      [L('Deelnemers', 'Participants'), L('Wie de kennis heeft of het straks moet accepteren.', 'Who has the knowledge or has to accept it later.')],
    ],
    work: L('Een muziekschool wil haar lesrooster herzien. Doel: minder tussenuren. Uitkomst: een rooster op papier. Deelnemers: docenten en de planner. Daarna pas de blokken.', 'A music school wants a new timetable. Purpose: fewer free periods. Output: a timetable on paper. Participants: teachers and the planner. Then the blocks.'),
  },

  'pm.formats.workshop.roles': {
    shape: 'floorroom',
    name: L('Drie rollen in de zaal', 'Three roles in the room'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een zaal van boven: bij het papier op de muur de scribent, voor de groep de facilitator, tussen de deelnemers de eigenaar van de uitkomst.', 'A room seen from above: the scribe at the paper on the wall, the facilitator in front of the group, the outcome owner among the participants.'),
    draw: {
      scribe: L('scribent', 'scribe'),
      lead: L('facilitator', 'facilitator'),
      owner: L('eigenaar', 'owner'),
      group: L('deelnemers', 'participants'),
    },
    parts: [
      [L('Facilitator', 'Facilitator'), L('Leidt het proces en stuurt niet op de inhoud.', 'Leads the process and does not steer the content.')],
      [L('Eigenaar', 'Owner'), L('Gebruikt de uitkomst straks en beslist erover. Nooit dezelfde als de facilitator.', 'Uses the output later and decides about it. Never the same as the facilitator.')],
      [L('Scribent', 'Scribe'), L('Schrijft zichtbaar op en fotografeert het resultaat.', 'Writes visibly and photographs the result.')],
    ],
    work: L('Bij een sessie over de opslag van een toneelclub staat Iris voor de groep, tekent Sami het plan op de muur en is de penningmeester eigenaar.', 'In a session about a drama club’s storage Iris leads the group, Sami draws the plan on the wall and the treasurer owns the outcome.'),
  },

  'pm.formats.facilitation.contract': {
    shape: 'paperpage',
    name: L('Het sessiecontract', 'The session contract'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een pagina met vier vakken: wat vaststaat en wat open is naast elkaar, wat er met de uitkomst gebeurt en wie beslist.', 'One page with four boxes: what is fixed and what is open side by side, what happens to the output and who decides.'),
    draw: {
      title: L('Sessiecontract', 'Session contract'),
      blocks: [
        { head: L('staat vast', 'fixed'), sketch: 'lines', half: true },
        { head: L('is open', 'open'), sketch: 'lines', half: true },
        { head: L('de uitkomst gaat naar', 'the output goes to'), sketch: 'lines' },
        { head: L('wie beslist', 'who decides'), sketch: 'people' },
      ],
    },
    parts: [
      [L('Sessiecontract', 'Session contract'), L('Vul dit voor de sessie met de sponsor in, niet alleen.', 'Fill this session contract in with the sponsor before the session, not on your own.')],
      [L('Staat vast en is open', 'Fixed and open'), L('Alles vast? Dan is het een presentatie en noem je het zo.', 'Everything fixed? Then it is a presentation and you call it that.')],
      [L('Uitkomst en beslisser', 'Output and decider'), L('Vul in waar de uitkomst gaat naar en wie beslist. Dan weet de groep waar haar ideeën blijven.', 'Fill in where the output goes to and who decides, so the group knows what happens to it.')],
    ],
    work: L('Voor een sessie over nieuwe openingstijden van een buurtwinkel staat vast: zondag dicht. Open: de avonden. De eigenaar beslist en meldt het in maart.', 'For a session on a corner shop’s opening hours, Sunday closed is fixed. The evenings are open. The owner decides and reports in March.'),
  },

  'pm.formats.diverge.blocking': {
    shape: 'onevoice',
    name: L('Productieblokkade', 'Production blocking'),
    by: L('Michael Diehl en Wolfgang Stroebe, 1987', 'Michael Diehl and Wolfgang Stroebe, 1987'),
    source: 'https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/wintersemester2011-12/seminarthemenfelderdersozialpsychologie/08_diehl_stoebe_productivityloss-brainstorming_jpsp1987.pdf',
    alt: L('Boven praat een persoon en wachten zes anderen. Onder schrijft iedereen tegelijk op een eigen briefje.', 'On top one person talks and six others wait. Below everyone writes on a note of their own at once.'),
    draw: {
      turns: L('om de beurt', 'taking turns'),
      talks: L('de spreker', 'one talks'),
      wait: L('de rest wacht', 'the rest wait'),
      write: L('stil schrijven', 'silent writing'),
    },
    parts: [
      [L('Om de beurt', 'Taking turns'), L('De spreker praat en de rest wacht: er is maar één mond tegelijk.', 'One talks and the rest wait: there is only one mouth at a time.')],
      [L('Wat er misgaat', 'What goes wrong'), L('Ideeën worden vastgehouden, vergeten of niet meer gezegd.', 'Ideas are held on to, forgotten or no longer said.')],
      [L('Stil schrijven', 'Silent writing'), L('Niemand hoeft te wachten, dus er komt meer op tafel.', 'Nobody has to wait, so more comes onto the table.')],
    ],
    work: L('Zeven vrijwilligers bedenken in een kwartier ideeën voor een feestweek. Schrijven ze eerst alleen, dan komt ook de stille kok met vier voorstellen.', 'Seven volunteers think up ideas for a festival week in a quarter of an hour. Writing alone first, the quiet cook comes with four.'),
  },

  'pm.formats.diverge.silent': {
    shape: 'noteheaps',
    name: L('Affiniteitsdiagram', 'Affinity diagram'),
    by: L('Jiro Kawakita, jaren zestig (KJ-methode)', 'Jiro Kawakita, 1960s (KJ method)'),
    source: 'https://en.wikipedia.org/wiki/Affinity_diagram',
    alt: L('Boven losse briefjes door elkaar. Een pijl naar drie stapels met gelijke briefjes, elk met een naam.', 'On top loose notes in a jumble. An arrow to three piles of similar notes, each with a name.'),
    draw: {
      loose: L('losse briefjes', 'loose notes'),
      groups: [L('wachten', 'waiting'), L('zoeken', 'searching'), L('uitleg', 'explaining')],
    },
    parts: [
      [L('Losse briefjes', 'Loose notes'), L('Eén idee per briefje, stil geschreven.', 'One idea per note, written in silence.')],
      [L('Groeperen', 'Grouping'), L('Briefjes die op elkaar lijken gaan bij elkaar. Clusteren heet dat.', 'Notes that are alike go together. That is affinity grouping.')],
      [L('Naam', 'Name'), L('De naam komt pas na het groeperen, niet vooraf.', 'The name comes after the grouping, not before.')],
    ],
    work: L('Een sportschool plakt na een open avond briefjes op de muur. Het team schuift gelijke bij elkaar en noemt de stapels: wachten, zoeken en uitleg.', 'After an open evening a gym sticks notes on the wall. The team slides alike ones together and names the piles: waiting, searching and explaining.'),
  },

  'pm.formats.decide.crowd': {
    shape: 'paperpage',
    name: L('De besluitnotitie', 'The decision note'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een korte notitie met drie vakken: wat er is besloten, door wie en waarom.', 'A short note with three boxes: what was decided, by whom and why.'),
    draw: {
      title: L('Besluitnotitie', 'Decision note'),
      blocks: [
        { head: L('wat er is besloten', 'what was decided'), sketch: 'one' },
        { head: L('door wie', 'by whom'), sketch: 'people' },
        { head: L('waarom', 'why'), sketch: 'lines' },
      ],
    },
    parts: [
      [L('Wat', 'What'), L('Eén zin die niemand anders kan lezen.', 'One sentence that cannot be read two ways.')],
      [L('Door wie', 'By whom'), L('Met naam, zodat vragen bij de juiste persoon komen.', 'With a name, so questions reach the right person.')],
      [L('Waarom', 'Why'), L('Wie later twijfelt, leest de reden en hoeft niet te gissen.', 'Whoever doubts later reads the reason and need not guess.')],
    ],
    work: L('“Vanaf mei sluit de kantine om 15 uur. Besloten door Ruben, facilitair. Reden: na drie uur komen er per dag hooguit vier klanten.”', '“From May the canteen closes at 3 pm. Decided by Ruben, facilities. Reason: after three there are at most four customers a day.”'),
  },

  'pm.formats.legitimacy.loop': {
    shape: 'closing',
    name: L('Terugkoppeling', 'Closing the loop'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een kring: de groep stuurt de uitkomst naar de eigenaar, en de eigenaar stuurt een antwoord terug naar de groep.', 'A circle: the group sends the output to the owner, and the owner sends an answer back to the group.'),
    draw: {
      group: L('groep', 'group'),
      owner: L('eigenaar', 'owner'),
      out: L('uitkomst', 'output'),
      back: L('antwoord', 'answer'),
      both: L('wat wel, niet en waarom', 'what, what not and why'),
    },
    parts: [
      [L('Heen', 'There'), L('De uitkomst bereikt de eigenaar binnen de afgesproken tijd.', 'The output reaches the owner within the agreed time.')],
      [L('Terug', 'Back'), L('Het antwoord komt binnen ongeveer twee weken: wat wel, niet en waarom.', 'The answer comes within about two weeks: what, what not and why.')],
      [L('Open kring', 'Open loop'), L('Blijft het antwoord uit, dan is de tijd van de groep verspild.', 'Without an answer the group’s time is wasted.')],
    ],
    work: L('Ouders denken mee over een schoolplein. Twee weken later schrijft de directeur: de bomen komen er, de klimwand niet, omdat de verzekering die weigert.', 'Parents think along about a playground. Two weeks later the head writes: the trees will come, the climbing wall not, because the insurer refuses it.'),
  },

  'pm.formats.interviews.who': {
    shape: 'crosscut',
    name: L('Steekproef over lagen', 'Sample across levels'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Vier lagen onder elkaar, van manager tot uitvoerders, met in elke laag een paar gekozen mensen. Ernaast iemand van voor of na het proces.', 'Four layers from manager to operators, with a few chosen people in each. Beside them someone from before or after the process.'),
    draw: {
      rows: [
        { name: L('manager', 'manager'), all: 1, picked: 1 },
        { name: L('teamleider', 'team lead'), all: 2, picked: 1 },
        { name: L('planners', 'planners'), all: 4, picked: 2 },
        { name: L('uitvoerders', 'operators'), all: 7, picked: 4 },
      ],
      beside: L('ervoor of erna', 'before or after'),
    },
    parts: [
      [L('Lagen', 'Levels'), L('Uit elke laag iemand: ieder ziet een ander stuk.', 'Someone from each level: everyone sees a different part.')],
      [L('Ernaast', 'Beside'), L('Iemand uit het proces ervoor of erna ziet wat de groep niet ziet.', 'Someone before or after the process sees what the group does not.')],
      [L('Zelf toevoegen', 'Add your own'), L('De sponsor geeft een lijst, jij voegt er twee bij.', 'The sponsor gives a list, you add two.')],
    ],
    work: L('Voor de rij bij een zwembad spreek je kaartverkopers, de ploegleider, de manager en een schoolcoördinator die met groepen komt.', 'For the queue at a pool you speak to ticket sellers, the shift lead, the manager and a school coordinator who brings groups.'),
  },

  'pm.formats.interviews.guide': {
    shape: 'paperpage',
    name: L('De interviewleidraad', 'The interview guide'),
    own: true,
    by: L('Eigen tekening van het voorbeeld in deze les', 'Our own drawing of the example in this lesson'),
    alt: L('Een leidraad van een pagina met vijf vakken: een gewone week, knelpunten, wat blijven moet, wat veranderen en wie nog meer.', 'A one-page guide with five boxes: a normal week, snags, what should stay, what to change and whom else.'),
    draw: {
      title: L('Leidraad, 45 minuten', 'Guide, 45 minutes'),
      blocks: [
        { head: L('gewone week', 'normal week'), sketch: 'lines' },
        { head: L('knelpunten', 'snags'), sketch: 'lines' },
        { head: L('behouden', 'keep'), sketch: 'split', half: true },
        { head: L('veranderen', 'change'), sketch: 'split', half: true },
        { head: L('wie nog', 'who else'), sketch: 'people' },
      ],
    },
    parts: [
      [L('Vijf kopjes', 'Five headings'), L('Gewone week, knelpunten, behouden, veranderen en wie nog: de ander vertelt, jij vraagt door.', 'Normal week, snags, keep, change and who else: the other talks, you ask further.')],
      [L('Volgorde', 'Order'), L('Begin breed met de week, eindig met wie je nog moet spreken.', 'Start wide with the week, end with whom you should still see.')],
      [L('Geen oplossingen', 'No solutions'), L('Luisteren is het werk; jouw ideeën bewaar je voor later.', 'Listening is the work; keep your ideas for later.')],
    ],
    work: L('Een vrijwilligerscoördinator van een voedselbank houdt de leidraad, 45 minuten per gesprek, op schoot en schrijft onder elk kopje de woorden van de ander.', 'A food bank volunteer coordinator keeps the guide, 45 minutes per talk, on their lap and writes the other person’s words under each heading.'),
  },

  'pm.formats.interviews.theme': {
    shape: 'themebars',
    name: L('Thematiseren', 'Theming'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Vijf thema’s als balken met het aantal mensen dat ze noemde, en bij het grootste een citaat.', 'Five themes as bars with the number of people who named them, and a quote with the largest.'),
    draw: {
      head: L('thema’s', 'themes'),
      of: 10,
      themes: [
        { name: L('ruimte', 'room'), count: 8 },
        { name: L('rooster', 'rota'), count: 6 },
        { name: L('uitleg', 'briefing'), count: 5 },
        { name: L('materiaal', 'materials'), count: 3 },
        { name: L('contact', 'contact'), count: 2 },
      ],
      quote: L('“Ik weet pas om zes uur waar ik sta.”', '“I only know at six where I work.”'),
    },
    parts: [
      [L('Thema’s', 'Themes'), L('Ongeveer vijf groepen van punten die bij elkaar horen.', 'About five groups of points that belong together.')],
      [L('Aantal', 'Count'), L('Tel mensen, niet briefjes: wie iets drie keer zegt, telt één keer.', 'Count people, not notes: who says something three times counts once.')],
      [L('Citaat', 'Quote'), L('Eén zin per thema, zonder naam.', 'One sentence per theme, without a name.')],
    ],
    work: L('Bij een bioscoop: ruimte, rooster, uitleg, materiaal en contact. Bij de grootste staat: “Ik weet pas om zes uur waar ik sta.”', 'At a cinema: room, rota, briefing, materials and contact. With the largest stands: “I only know at six where I work.”'),
  },

  'pm.formats.kaizenevent.follow': {
    shape: 'logsheet',
    name: L('De opvolglijst', 'The follow-up list'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een actielijst met eigenaar en datum per regel; de derde actie mist er een. Daaronder vier wekelijkse momenten.', 'An action list with owner and date on each line; the third action misses one. Below it four weekly moments.'),
    draw: {
      widths: [156, 70, 70],
      heads: [L('actie', 'action'), L('eigenaar', 'owner'), L('datum', 'date')],
      rows: [
        { name: L('vloerlijnen trekken', 'paint floor lines'), marks: [true, true] },
        { name: L('rek labelen', 'label the rack'), marks: [true, true] },
        { name: L('werkinstructie maken', 'write instruction'), marks: ['', true], flag: true },
      ],
      weeks: L('30 dagen: elke week een kwartier', '30 days: 15 minutes each week'),
    },
    parts: [
      [L('Regel', 'Line'), L('Elke actie krijgt een eigenaar en een datum.', 'Every action gets an owner and a date.')],
      [L('Gat', 'Gap'), L('Een regel zonder naam blijft liggen; vul die het eerst.', 'A line without a name stays on the shelf; fill that first.')],
      [L('Lijsteigenaar', 'List owner'), L('Eén persoon houdt de lijst en plant het kwartier.', 'One person keeps the list and plans the quarter of an hour.')],
    ],
    work: L('Na een opruimweek bij een fietsenmaker: vloerlijnen trekken, rek labelen, werkinstructie maken. 30 dagen: elke week een kwartier met de monteurs erlangs.', 'After a tidy-up week at a bicycle shop: paint floor lines, label the rack, write instruction. 30 days: 15 minutes each week with the mechanics.'),
  },
};
