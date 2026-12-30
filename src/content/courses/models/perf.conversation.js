// Model cards of perf.conversation: the picture that belongs to a model or format a lesson explains (src/ui/modelcard.js).
// Loaded with the lesson. source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en = nl) => ({ nl, en });
const own = { own: true, by: L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing') };
// Crucial Accountability, 2013: year from openlibrary.org (search on the title), same day.

export default {
  'perf.conversation.purpose.split': {
    shape: 'talktable',
    name: L('Feit, verklaring, oordeel', 'Fact, explanation, judgement'),
    ...own,
    alt: L('Jij en de ander kijken samen naar het feit op tafel. De verklaring en het oordeel staan in een denkwolk boven jouw hoofd.', 'You and the other person look together at the fact on the table. The explanation and the judgement stand in a thought cloud above your head.'),
    draw: {
      fact: L('het feit', 'the fact'),
      guess: L('verklaring', 'explanation'),
      view: L('oordeel', 'judgement'),
      you: L('jij', 'you'),
      other: L('de ander', 'the other person'),
    },
    parts: [
      [L('Het feit', 'The fact'), L('Het feit is wat het cijfer zegt. Jullie kunnen het samen nakijken, dus daar begin je mee.', 'The fact is what the number says. You and the other person can check it, so start there.')],
      [L('Verklaring', 'Explanation'), L('De verklaring is wat jij denkt dat erachter zit. Dat weet je niet zeker, dus vraag je ernaar.', 'The explanation is what you think is behind it. You are not sure of it, so you ask.')],
      [L('Oordeel', 'Judgement'), L('Het oordeel is wat jij ervan vindt. Dat is een mening, en die kun je niet nakijken.', 'The judgement is what you think of it. That is an opinion, and you cannot check an opinion.')],
    ],
    work: L('Bij een garage wachtten gisteren om vijf uur nog drie auto’s: dat is een feit. “Er zal wel een monteur ziek zijn” is een verklaring. “Het is daar slecht geregeld” is een oordeel.', 'At a garage three cars were still waiting at five yesterday: that is a fact. “A mechanic must be ill” is an explanation. “That place is badly run” is a judgement.'),
  },

  'perf.conversation.dialogue.agreement': {
    shape: 'talkround',
    name: L('Feiten, oorzaak, afspraak', 'Facts, cause, commitment'),
    ...own,
    alt: L('Kring van drie stappen: feiten, oorzaak en afspraak. Van de afspraak loopt een stippelpijl terug naar het begin van het volgende gesprek.', 'Ring of three steps: facts, cause and commitment. A dashed arrow runs back from the commitment to the start of the next talk.'),
    draw: {
      facts: L('Feiten', 'Facts'),
      factsAsk: L('wat laat het cijfer zien?', 'what does the number show?'),
      cause: L('Oorzaak', 'Cause'),
      causeAsk: L('hoe kwam dat?', 'how did that happen?'),
      deal: L('Afspraak', 'Commitment'),
      dealAsk: L('wat gaan we anders doen?', 'what will we do differently?'),
      next: L('volgende gesprek', 'next talk'),
    },
    parts: [
      [L('Feiten', 'Facts'), L('Jullie kijken eerst samen wat het cijfer laat zien, vergeleken met het doel.', 'First you look together at what the number shows, compared with the target.')],
      [L('Oorzaak', 'Cause'), L('Dan is de vraag: hoe kwam dat? De eigenaar van het cijfer praat eerst, en jij als laatste.', 'The question is: how did that happen? The owner of the number speaks first, and you last.')],
      [L('Afspraak', 'Commitment'), L('Pas als de oorzaak duidelijk is, komt de vraag: wat gaan we anders doen?', 'Only when the cause is clear comes the question: what will we do differently?')],
      [L('Het volgende gesprek', 'The next talk'), L('Dat begint met de vorige afspraak. Daarom is het een kring.', 'It starts with the last commitment. That is why it is a ring.')],
    ],
    work: L('In een kapsalon wachtten klanten in maart te lang. De eigenaar van dat cijfer vertelt hoe het kwam en ze spreken iets af. In april kijken ze eerst of dat gelukt is.', 'At a hair salon, customers waited too long in March. The owner of that number says why, and they agree on something. In April they first check whether it worked.'),
  },

  'perf.conversation.dialogue.cause': {
    shape: 'talkrepeat',
    name: L('Eenmalig of patroon', 'One-off or pattern'),
    ...own,
    alt: L('Twee rijen van acht weken. Bij eenmalig speelde de oorzaak in één week, bij een patroon in vijf van de acht weken.', 'Two rows of eight weeks. For a one-off the cause was there in one week, for a pattern in five of the eight weeks.'),
    draw: {
      once: L('Eenmalig', 'A one-off'),
      note: L('noteer je en laat je los', 'you note and let go'),
      again: L('Patroon', 'A pattern'),
      agree: L('maak je een afspraak', 'make a commitment'),
      weeks: L('weken', 'weeks'),
    },
    parts: [
      [L('Eenmalig', 'A one-off'), L('Deze oorzaak komt niet terug. Je schrijft hem op en doet er verder niets mee.', 'This cause will not come back. You write it down and do nothing more about it.')],
      [L('Patroon', 'A pattern'), L('Deze oorzaak komt steeds terug, al is het niet elke week. Daarover maak je een afspraak.', 'This cause keeps coming back, even if not every week. On this one you make a commitment.')],
      [L('De vakjes', 'The boxes'), L('De vakjes zijn weken. In een gekleurde week was de oorzaak er, in een lege week niet.', 'Each box is a week. In a filled one the cause was there, in an empty one not.')],
    ],
    work: L('Een buschauffeur komt één keer te laat door een omgevallen boom. Dat is eenmalig. Maar op vrijdag staat de brug vaak open, en dan is hij weer te laat. Dat is een patroon.', 'A bus driver is late once because of a fallen tree. That is a one-off. But on Fridays the bridge is often up, and then he is late again. That is a pattern.'),
  },

  'perf.conversation.stuck.boss': {
    shape: 'talkfork',
    name: L('Vier keuzes', 'Four choices'),
    ...own,
    alt: L('Een vastgelopen gesprek in het midden, met vier pijlen naar vier keuzes: doorgaan, samen gaan kijken, stoppen en een tijd prikken, of met z’n tweeën verder.', 'A stuck conversation in the middle, with four arrows to four choices: go on, go and look together, stop and set a time, or just the two of you.'),
    draw: {
      stuck: L('vastgelopen gesprek', 'stuck conversation'),
      ways: [L('doorgaan', 'go on'), L('samen gaan kijken', 'go and look together'), L('stoppen en een tijd prikken', 'stop and set a time'), L('met z’n tweeën', 'just the two of you')],
    },
    parts: [
      [L('Doorgaan', 'Go on'), L('Je praat door zolang er nog iets nieuws uit het gesprek komt.', 'You keep talking as long as something new still comes out of the talk.')],
      [L('Samen gaan kijken', 'Go and look together'), L('Jullie gaan naar de plek waar het werk gebeurt.', 'You go to the place where the work happens.')],
      [L('Stoppen en een tijd prikken', 'Stop and set a time'), L('Jullie gaan later verder, op een dag en een uur die nu al vaststaan.', 'You carry on later, on a day and at an hour that you fix now.')],
      [L('Met z’n tweeën', 'Just the two of you'), L('Jullie praten later verder, zonder anderen erbij.', 'You carry on later, without others around.')],
    ],
    work: L('In een restaurantkeuken bespreek je met de kok een mislukte avond, en iedereen luistert mee. Hij geeft alleen nog korte antwoorden. Je zegt: “Dit praat niet lekker zo. Zullen we straks met z’n tweeën verder?”', 'You talk with a cook about a bad evening while the whole kitchen listens. His answers get short. You say: “This isn’t the place. Shall we carry on later, just the two of us?”'),
  },

  'perf.conversation.person.handover': {
    shape: 'talksign',
    name: L('Bij wie hoort het?', 'Who deals with this?'),
    ...own,
    alt: L('Vijf wegwijzers. Het werk en de cijfers horen bij jou. Onder een stippellijn: zijn leidinggevende, HR, de bedrijfsarts en de vertrouwenspersoon.', 'Five signposts. The work and the numbers are yours. Below a dashed line: his manager, HR, the company doctor and the confidential adviser.'),
    draw: {
      signs: [
        [L('het werk en de cijfers', 'the work and the numbers'), L('jij', 'you')],
        [L('hoe iemand werkt', 'how someone works'), L('zijn leidinggevende', 'his manager')],
        [L('iemands baan', 'someone’s job'), L('HR', 'HR')],
        [L('ziekte', 'illness'), L('bedrijfsarts', 'company doctor')],
        [L('pesten of intimidatie', 'bullying or harassment'), L('vertrouwenspersoon', 'confidential adviser')],
      ],
    },
    parts: [
      [L('Zijn leidinggevende', 'His manager'), L('Hoe iemand werkt, is iets tussen hem en zijn leidinggevende.', 'How someone works is between him and his manager.')],
      [L('HR', 'HR'), L('Kan het om iemands baan gaan, dan gelden er regels. HR kent die.', 'As soon as someone’s job may be at stake, rules apply. HR knows them.')],
      [L('Bedrijfsarts', 'Company doctor'), L('Bij ziekte kan iemand daar zelf naartoe. Jij vraagt niet wat hij heeft.', 'With an illness, someone can go there himself. You do not ask what he has.')],
      [L('Vertrouwenspersoon', 'Confidential adviser'), L('Die helpt bij pesten of intimidatie. Is die er niet, dan kan iemand naar HR.', 'This is the person to see about bullying or harassment. If there is none, HR can help.')],
    ],
    work: L('Jij bekijkt de routes van een koerier. Een bezorger wordt elke dag uitgelachen door een collega. Je wijst hem op de vertrouwenspersoon. De routes blijven jouw werk.', 'You look at a courier’s routes. One driver is laughed at by a colleague every day. You point him to the confidential adviser. The routes remain your work.'),
  },

  'perf.conversation.task.work': {
    shape: 'talkfocus',
    name: L('Aandacht bij feedback', 'Where feedback points'),
    by: L('Naar Kluger en DeNisi, 1996', 'After Kluger and DeNisi, 1996'),
    source: 'https://mrbartonmaths.com/resourcesnew/8.%20Research/Marking%20and%20Feedback/The%20effects%20of%20feedback%20interventions.pdf',
    alt: L('Schets: hoe goed feedback werkt, daalt als de aandacht van de taak naar de persoon gaat. Onder elk uiteinde staat een voorbeeldzin.', 'Sketch: how well feedback works falls as attention moves from the task to the person. An example sentence stands under each end.'),
    draw: {
      help: L('hoe goed feedback werkt', 'how well feedback works'),
      note: L('een schets, geen meting', 'a sketch, not a measurement'),
      attention: L('aandacht', 'attention'),
      task: L('de taak', 'the task'),
      self: L('de persoon', 'the person'),
      taskSay: L('“Er ontbreken twee schroeven”', '“Two screws are missing”'),
      selfSay: L('“Jij bent een warhoofd”', '“You’re so scatterbrained”'),
    },
    parts: [
      [L('De taak', 'The task'), L('Bij “Er ontbreken twee schroeven” denkt iemand aan de schroeven.', 'With “Two screws are missing” someone thinks about the screws.')],
      [L('De persoon', 'The person'), L('Bij “Jij bent een warhoofd” denkt hij aan zichzelf. Volgens de onderzoekers helpt feedback dan minder.', 'With “You’re so scatterbrained” he thinks about himself. According to the researchers, feedback then helps less.')],
      [L('Wat ze vonden', 'What they found'), L('Gemiddeld hielp feedback. Maar in meer dan een derde van de metingen werd de prestatie slechter.', 'On average feedback helped. But in more than a third of the measurements performance got worse.')],
      [L('De lijn', 'The line'), L('De lijn laat zien hoe goed feedback werkt. Het is een schets, geen meting.', 'The line shows how well feedback works. It is a sketch, not a measurement.')],
    ],
    work: L('Een schilder hoort: “Er zit verf op het glas.” Hij pakt een krabber. Hoort hij: “Wat ben jij onhandig”, dan denkt hij vooral aan wat jij van hem vindt.', 'A painter hears: “There is paint on the glass.” He gets a scraper. If he hears “You’re so clumsy”, he mostly thinks about what you think of him.'),
  },

  'perf.conversation.teamnumbers.past': {
    shape: 'talkpast',
    name: L('Hun eigen verleden', 'Their own past'),
    ...own,
    alt: L('Grafiek van twaalf weken van één ploeg: de zes weken ervoor liggen lager dan deze zes weken. Een vakje met een andere ploeg heeft een kruis.', 'Chart of twelve weeks of one crew: the six weeks before lie lower than these six. A box with another crew has a cross.'),
    draw: { title: L('dezelfde ploeg', 'the same crew'), before: L('de weken ervoor', 'the weeks before'), now: L('deze weken', 'these weeks'), other: L('andere ploeg', 'another crew'), values: [44, 52, 40, 48, 54, 46, 66, 74, 68, 78, 72, 70] },
    parts: [
      [L('De punten', 'The dots'), L('Elke punt is een week van dezelfde ploeg. De streep laat zien waar die weken ongeveer liggen.', 'Each dot is a week of the same crew. The line shows roughly where those weeks lie.')],
      [L('Deze weken en ervoor', 'These weeks and before'), L('Je vergelijkt deze weken met de weken ervoor. Die kent de ploeg, want ze was er zelf bij.', 'You compare these weeks with the weeks before. The crew knows those, because they were there.')],
      [L('Geen andere ploeg', 'No other crew'), L('Een andere ploeg laat je weg, zodat niemand hoeft te winnen. Dat is onze keuze, geen bewezen regel.', 'You leave another crew out, so nobody has to win. That is our choice, not a proven rule.')],
    ],
    work: L('Een keukenploeg telt hoeveel gerechten op tijd op tafel stonden. Ze legt de laatste zes weken naast de zes weken ervoor. De cijfers van het andere restaurant blijven in de map.', 'A kitchen crew counts how many dishes reached the table on time. They put the last six weeks next to the six before. The numbers of the other restaurant stay in the folder.'),
  },

  'perf.conversation.nohelp.reasons': {
    shape: 'talkloop',
    name: L('Waar de kring breekt', 'Where the ring breaks'),
    ...own,
    alt: L('Kring van het cijfer naar de ploeg, naar actie en terug naar het cijfer, met vier genummerde plekken waar hij kan breken.', 'Ring from the number to the crew, to action and back to the number, with four numbered places where it can break.'),
    draw: {
      number: L('het cijfer', 'the number'),
      crew: L('de ploeg', 'the crew'),
      act: L('actie', 'action'),
      breaks: [L('het komt te laat', 'it comes too late'), L('het voelt als een ranglijst', 'it feels like a league table'), L('ze weten niet wat', 'they do not know what'), L('ze hebben geen invloed', 'they have no influence')],
    },
    parts: [
      [L('1. Te laat', '1. Too late'), L('Het cijfer komt pas als niemand meer weet wat er toen gebeurde.', 'The number only arrives when nobody remembers what happened then.')],
      [L('2. Ranglijst', '2. League table'), L('Als het cijfer voelt als een ranglijst, gaat de ploeg zich beschermen.', 'If the number feels like a league table, the crew protects itself.')],
      [L('3. Niet weten wat', '3. Not knowing what'), L('De ploeg wil wel, maar ze weten niet wat ze moeten doen. Dan volgt er geen actie.', 'The crew is willing, but they do not know what to do. So no action follows.')],
      [L('4. Geen invloed', '4. No influence'), L('Ze doen iets, maar hebben geen invloed op het cijfer: de oorzaak ligt ergens anders.', 'They do something, but they have no influence on the number. The cause lies elsewhere.')],
    ],
    work: L('Een schoolkantine hoort in maart hoeveel eten er in december is weggegooid. Niemand weet nog wat er toen op het menu stond. De kring breekt al bij 1.', 'A school canteen hears in March how much food was thrown away in December. Nobody remembers what was on the menu then. The ring already breaks at 1.'),
  },

  'perf.conversation.coach.look': {
    shape: 'talktally',
    name: L('Observatieformulier', 'Observation sheet'),
    ...own,
    alt: L('Een ingevuld formulier: streepjes voor wie het meest praat, de eerste woorden bij rood, en een kruisje bij nee voor een nieuw probleem.', 'A filled-in form: strokes for who talks most, the first words at red, and a cross at no for a new problem.'),
    draw: {
      title: L('observatieformulier', 'observation sheet'),
      rows: [L('wie praat het meest', 'who talks most'), L('wat zegt hij als eerste bij rood', 'what he says first at a red number'), L('een probleem dat nog niet op het bord staat', 'a problem that is not on the board yet')],
      who: [L('de leidinggevende', 'the leader'), L('de anderen', 'the others')],
      quote: L('“Hoe kan dit nou weer?”', '“How can this happen again?”'),
      yes: L('ja', 'yes'),
      no: L('nee', 'no'),
    },
    parts: [
      [L('Wie praat het meest', 'Who talks most'), L('Zet een streepje voor elke keer dat de leidinggevende iets zegt, en ook voor de anderen.', 'Make a stroke each time the leader says something, and also for the others.')],
      [L('Eerste woorden bij rood', 'First words at red'), L('Schrijf letterlijk op wat hij als eerste zegt als er een rood cijfer langskomt.', 'Write down exactly what he says first when a red number comes up.')],
      [L('Een nieuw probleem', 'A new problem'), L('Kruis ja of nee aan: noemt iemand een probleem dat nog niet op het bord staat?', 'Tick yes or no: does anyone raise a problem that is not on the board yet?')],
    ],
    work: L('Dit vulde je in bij het weekoverleg van een hotel. De leidinggevende praatte het meest. Bij rood zei hij: “Hoe kan dit nou weer?” Een nieuw probleem hoorde je niet.', 'You filled this in at a hotel’s weekly review. The leader talked most. At red he said: “How can this happen again?” You heard no new problem.'),
  },

  'perf.conversation.owner.arrange': {
    shape: 'talkaction',
    name: L('Eén actie, drie dingen', 'One action, three things'),
    ...own,
    alt: L('Bovenaan een vage actie met drie vraagtekens. Achter elk vraagteken staat wat erbij kwam: een naam, een dag en iets wat je kunt zien.', 'At the top a vague action with three question marks. Behind each stands what was added: a name, a day and something you can see.'),
    draw: {
      vague: L('“We pakken het op”', '“We’ll look into it”'),
      fields: [L('één naam', 'one name'), L('één dag', 'one day'), L('iets wat je kunt zien', 'something you can see')],
      filled: [L('Noor', 'Noor'), L('woensdag', 'Wednesday'), L('afspraak in de agenda', 'date in the diary')],
    },
    parts: [
      [L('Eén naam', 'One name'), L('Staan er twee namen bij, dan wacht de een op de ander.', 'With two names on it, each waits for the other.')],
      [L('Eén dag', 'One day'), L('Een dag staat vast. Bij “snel” denkt iedereen aan iets anders.', 'A day is fixed. With “soon” everyone thinks of something else.')],
      [L('Iets wat je kunt zien', 'Something you can see'), L('Daaraan ziet iedereen dat de actie af is, zonder ernaar te vragen.', 'It shows everyone that the action is done, without having to ask.')],
    ],
    work: L('Op kantoor hapert de koffieautomaat, en iemand zegt: “We pakken het op.” Dat wordt: “Noor regelt woensdag een monteur, en zijn bezoek staat als afspraak in de agenda.”', 'The coffee machine at the office is playing up, and someone says: “We’ll look into it.” That becomes: “Noor arranges a mechanic on Wednesday, with the date in the diary.”'),
  },

  'perf.conversation.agree.no': {
    shape: 'talkstool',
    name: L('Een ja op drie poten', 'A yes on three legs'),
    ...own,
    alt: L('Een kruk: het zitvlak is een ja, de drie poten zijn tijd, kunnen en mogen. Zonder een van de drie valt de kruk om.', 'A stool: the seat is a yes, the three legs are time, ability and permission. Without one of the three the stool falls over.'),
    draw: {
      seat: L('een ja', 'a yes'),
      legs: [[L('tijd', 'time'), L('heeft hij de tijd?', 'does he have the time?')], [L('kunnen', 'ability'), L('weet hij hoe?', 'does he know how?')], [L('mogen', 'permission'), L('mag hij het?', 'is he allowed to?')]],
    },
    parts: [
      [L('Tijd', 'Time'), L('Heeft hij de tijd? Het moet passen naast zijn gewone werk.', 'Does he have the time? It has to fit next to his normal work.')],
      [L('Kunnen', 'Ability'), L('Weet hij hoe het moet, en heeft hij de spullen of gegevens die hij nodig heeft?', 'Does he know how to do it, and has he got the things or data he needs?')],
      [L('Mogen', 'Permission'), L('Mag hij het? Soms moet iemand anders eerst akkoord geven.', 'Is he allowed to? Sometimes someone else has to approve first.')],
      [L('De kruk', 'The stool'), L('Ontbreekt er één poot, dan valt de kruk om. Dan houdt het ja ook niet.', 'If one leg is missing, the stool falls over. Then the yes does not hold either.')],
    ],
    work: L('Een camping vraagt een tuinman om zaterdag een boom te snoeien. Hij kan het goed en mag de ladder lenen, maar hij werkt die dag elders. Dan zegt hij misschien ja, maar hij komt niet.', 'A campsite asks a gardener to prune a tree on Saturday. He knows how and may borrow the ladder, but he works elsewhere that day. He may say yes, but he will not come.'),
  },

  'perf.conversation.agree.if': {
    shape: 'talkdetour',
    name: L('Als-dan', 'If-then'),
    by: L('Implementatie-intenties, Peter Gollwitzer, 1999', 'Implementation intentions, Peter Gollwitzer, 1999'),
    source: 'https://www.socmot.uni-konstanz.de/sites/default/files/99_Gollwitzer_Implementation_Intentions.pdf',
    alt: L('Een weg naar de afgesproken dag met een blokkade erop. Eromheen loopt een stippelweg die vooraf is gekozen.', 'A road to the agreed day with a block on it. A dotted way round it was chosen beforehand.'),
    draw: {
      block: L('als het tegenzit', 'if it goes wrong'),
      detour: L('dan doe ik dit', 'then I do this'),
      now: L('nu', 'now'),
      goal: L('de dag', 'the day'),
    },
    parts: [
      [L('Als het tegenzit', 'If it goes wrong'), L('Jullie bedenken nu al wat er mis kan gaan voordat de dag er is.', 'You think now about what can go wrong before the day comes.')],
      [L('Dan doe ik dit', 'Then I do this'), L('De ander kiest nu al wat hij in dat geval doet.', 'The other person chooses now what he will do in that case.')],
      [L('Wat onderzoek vond', 'What research found'), L('Zo’n plan hielp mensen te doen wat ze wilden, vooral bij persoonlijke doelen zoals sporten.', 'Such a plan helped people do what they meant to, mostly with personal goals such as exercise.')],
      [L('Bij werkafspraken', 'For work agreements'), L('Dat het daar ook helpt, is onze eigen stap. Dit onderzoek laat dat niet zien.', 'That it helps there too is our own step. This research does not show it.')],
    ],
    work: L('Lies wast dinsdag de ramen van een winkel. Ze bedenkt vooraf: “Als het stortregent, dan doe ik eerst de binnenkant.” Als het regent, hoeft ze niet meer te kiezen.', 'Lies washes a shop’s windows on Tuesday. She decides beforehand: “If it pours, then I do the inside first.” When it rains, she no longer has to choose.'),
  },

  'perf.conversation.promise.older': {
    shape: 'stairs',
    name: L('Steeds een stap zwaarder', 'A heavier step each time'),
    own: true,
    by: L('Stap 2 uit Crucial Accountability, Patterson e.a., 2013', 'Step 2 from Crucial Accountability, Patterson et al., 2013'),
    source: 'https://cruciallearning.com/blog/using-cpr/',
    alt: L('Trap van drie treden: de eerste keer vraag en help je, de tweede keer noem je het patroon, de derde keer escaleer je.', 'Stairs of three steps: the first time you ask and help, the second time you name the pattern, the third time you escalate.'),
    draw: { steps: [{ mark: '1', label: L('vraag en help', 'ask and help'), sub: L('de eerste keer', 'the first time') }, { mark: '2', label: L('noem het patroon', 'name the pattern'), sub: L('de tweede keer', 'the second time') }, { mark: '3', label: L('escaleer', 'escalate'), sub: L('de derde keer', 'the third time'), on: true }] },
    parts: [
      [L('Vraag en help', 'Ask and help'), L('Je vraagt wat er in de weg zat en helpt dat oplossen. De ander noemt een nieuwe dag.', 'You ask what got in the way and help solve it. The other person names a new day.')],
      [L('Noem het patroon', 'Name the pattern'), L('Je zegt als feit dat het vaker gebeurt. Jullie maken de afspraak kleiner of later.', 'You say as a fact that it keeps happening. You agree something smaller or later.')],
      [L('Escaleer', 'Escalate'), L('Je gaat naar iemand die kan beslissen, en dat hoort de ander eerst van jou.', 'You go to someone who can decide, and you tell the other person first.')],
      [L('Een vuistregel', 'A rule of thumb'), L('Dit tellen komt uit de praktijk, niet uit onderzoek. Bij gevaar tel je niet.', 'This counting comes from practice, not research. In danger you do not count.')],
    ],
    work: L('Een fotograaf zou je de foto’s van de open dag sturen. Eerst vraag je wat er tussenkwam. Blijven ze weer uit, dan zeg je dat het nu twee keer is misgegaan.', 'A photographer was to send you the open day photos. First you ask what came up. If they fail to come again, you say that it has now gone wrong twice.'),
  },

  'perf.conversation.peers.back': {
    shape: 'talknet',
    name: L('Wie spreekt wie aan?', 'Who holds whom to it?'),
    ...own,
    alt: L('Boven lopen alle lijnen van jou naar de teamleden. Onder lopen er lijnen tussen de teamleden, en sta jij ernaast.', 'Above, all lines run from you to the team members. Below, the lines run between the team members and you stand beside them.'),
    draw: {
      chase: L('jij zit iedereen achterna', 'you chase everyone'),
      each: L('het team spreekt elkaar aan', 'the team holds each other to it'),
      you: L('jij', 'you'),
    },
    parts: [
      [L('Jij zit iedereen achterna', 'You chase everyone'), L('Alle lijnen komen bij jou vandaan. Niemand in het team hoeft een ander aan te spreken.', 'All the lines start with you. Nobody in the team has to hold a colleague to anything.')],
      [L('Het team spreekt elkaar aan', 'The team holds each other to it'), L('De lijnen lopen tussen de teamleden. Jij staat ernaast en kijkt mee.', 'The lines run between the team members. You stand beside them and watch.')],
      [L('Als jij vertrekt', 'When you leave'), L('Haal jezelf eens weg uit beide tekeningen. Boven blijft er geen lijn over, onder blijven ze allemaal.', 'Take yourself out of both drawings. Above, no line is left; below, all of them stay.')],
    ],
    work: L('In een koor belde één vrouw iedereen die zijn bladmuziek niet terugbracht. Toen zij verhuisde, kwam er geen blad meer terug. Niemand was gewend om er zelf naar te vragen.', 'In a choir one woman rang everyone who had not returned their sheet music. When she moved away, no sheet came back. Nobody was used to asking about it themselves.'),
  },
};
