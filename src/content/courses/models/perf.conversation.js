// Model cards of perf.conversation: the picture that belongs to a model or format a lesson explains (src/ui/modelcard.js).
// Loaded with the lesson. source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en = nl) => ({ nl, en });
const own = { own: true, by: L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing') };

export default {
  'perf.conversation.purpose.split': {
    shape: 'talktable',
    name: L('Feit, verklaring, oordeel', 'Fact, explanation, judgement'),
    ...own,
    alt: L('Jij en de ander kijken samen naar het feit op tafel. De verklaring en het oordeel zitten in een denkwolk, alleen in jouw hoofd.', 'You and the other person look together at the fact on the table. The explanation and the judgement sit in a thought cloud, only in your head.'),
    draw: { fact: L('het feit', 'the fact'), guess: L('verklaring', 'explanation'), view: L('oordeel', 'judgement'), you: L('jij', 'you'), other: L('de ander', 'the other') },
    parts: [
      [L('Het feit', 'The fact'), L('Wat het cijfer zegt. Jij en de ander kunnen het samen nakijken, dus daar begin je.', 'What the number says. You and the other person can check it together, so you start there.')],
      [L('Verklaring', 'Explanation'), L('Wat jij denkt dat erachter zit. Het is een vermoeden, dus vraag ernaar.', 'What you think is behind it. It is a guess, so ask about it.')],
      [L('Oordeel', 'Judgement'), L('Wat jij ervan vindt, goed of slecht. Dat is jouw mening en niet iets om na te kijken.', 'What you think of it, good or bad. That is your opinion and nothing you can check.')],
    ],
    work: L('Bij een garage: “Dinsdag stonden om vijf uur nog drie auto’s te wachten.” Dat er een monteur ziek was, is een verklaring. “Slecht geregeld” is een oordeel.', 'At a garage: “On Tuesday three cars were still waiting at five.” That a mechanic was ill is an explanation. “Badly run” is a judgement.'),
  },

  'perf.conversation.dialogue.agreement': {
    shape: 'talkround',
    name: L('Feiten, oorzaak, afspraak', 'Facts, cause, commitment'),
    ...own,
    alt: L('Kring van drie stappen: feiten, oorzaak en afspraak. Van de afspraak loopt een pijl terug: het volgende gesprek begint daarmee.', 'Ring of three steps: facts, cause and commitment. An arrow runs back from the commitment: the next talk starts with it.'),
    draw: {
      facts: L('Feiten', 'Facts'), factsAsk: L('wat laat het cijfer zien?', 'what does the number show?'),
      cause: L('Oorzaak', 'Cause'), causeAsk: L('de eigenaar praat eerst', 'the owner speaks first'),
      deal: L('Afspraak', 'Commitment'), dealAsk: L('wie doet wat, op welke dag?', 'who does what, on which day?'),
      next: L('volgende gesprek', 'next talk'),
    },
    parts: [
      [L('Feiten', 'Facts'), L('Wat laat het cijfer zien, over welke periode en tegen welk doel?', 'What does the number show, over which period and against which target?')],
      [L('Oorzaak', 'Cause'), L('De eigenaar praat eerst. Jij stelt open vragen en praat zelf als laatste.', 'The owner speaks first. You ask open questions and speak last yourself.')],
      [L('Afspraak', 'Commitment'), L('Een of twee acties, elk met naam, dag en een manier om te zien of het werkt.', 'One or two actions, each with a name, a day and a way to see it works.')],
      [L('Het volgende gesprek', 'The next talk'), L('Dat begint met de acties van de vorige keer. Zo blijft het een kring.', 'It starts with the actions from last time. That is what closes the ring.')],
    ],
    work: L('Een kapsalon praat over de wachttijd. Eerst: hoe lang was die? Dan vertelt de eigenaar waar het vastliep. Tot slot: wie doet wat, en op welke dag?', 'A hair salon talks about the waiting time. First: how long was it? Then the owner says where it got stuck. Finally: who does what, and on which day?'),
  },

  'perf.conversation.dialogue.cause': {
    shape: 'talkrepeat',
    name: L('Eenmalig of patroon', 'One-off or pattern'),
    ...own,
    alt: L('Twee rijen weken. Bij eenmalig is één week gekleurd, bij patroon alle weken.', 'Two rows of weeks. For a one-off a single week is coloured, for a pattern every week.'),
    draw: { once: L('Eenmalig', 'A one-off'), note: L('noteer je en laat je los', 'note it and let it go'), again: L('Patroon', 'A pattern'), agree: L('maak je een afspraak', 'make a commitment'), weeks: L('weken', 'weeks') },
    parts: [
      [L('Eenmalig', 'A one-off'), L('Een oorzaak die niet terugkomt. Dat noteer je en laat je los: daar maak je geen actie op.', 'A cause that will not come back. You note it and let it go: no action is needed.')],
      [L('Patroon', 'A pattern'), L('Een oorzaak die steeds terugkomt. Daarop maak je een afspraak.', 'A cause that keeps returning. On that you make a commitment.')],
      [L('In de tekening', 'In the drawing'), L('Elk vakje is een van de weken. Gekleurd is een week waarin de oorzaak speelde.', 'Each box is one of the weeks. Coloured is a week in which the cause was there.')],
    ],
    work: L('De bus van een chauffeur is te laat. Eén keer door een omgevallen boom: dat noteer je. Elke vrijdag bij dezelfde brug: daar spreek je iets over af.', 'A driver’s bus is late. Once because of a fallen tree: you note that. Every Friday at the same bridge: you agree something on that.'),
  },

  'perf.conversation.stuck.boss': {
    shape: 'talkfork',
    name: L('Vier uitwegen', 'Four ways out'),
    ...own,
    alt: L('Een vastgelopen gesprek in het midden, met vier pijlen naar vier keuzes: doorgaan, samen gaan kijken, stoppen met een tijd, of met z’n tweeën verder.', 'A stuck talk in the middle, with four arrows to four choices: go on, go and look together, stop and set a time, or carry on in private.'),
    draw: { stuck: L('vastgelopen gesprek', 'stuck conversation'), ways: [L('doorgaan', 'go on'), L('samen gaan kijken', 'go and look together'), L('stoppen, tijd prikken', 'stop, set a time'), L('met z’n tweeën', 'the two of you')] },
    parts: [
      [L('Doorgaan', 'Go on'), L('Er komt nog iets nieuws uit. Praat dan door over zijn eigen deel.', 'Something new is still coming out. Then talk on about his own part.')],
      [L('Samen gaan kijken', 'Go and look together'), L('Ga naar de plek waar het werk gebeurt en spreek af wat je wilt zien.', 'Go to where the work happens and agree what you want to see.')],
      [L('Stoppen, tijd prikken', 'Stop, set a time'), L('Zo blijft het onderwerp open zonder dat iemand een oorzaak verzint.', 'That keeps the subject open without anyone making up a cause.')],
      [L('Met z’n tweeën', 'The two of you'), L('Verder zonder publiek, als het gesprek waar anderen bij zijn niet meer lukt.', 'Carry on without an audience, when talking in front of others no longer works.')],
    ],
    work: L('Twee mensen praten al een kwartier in een kringetje over een verkeerde levering. Zeg hardop wat je kiest en waarom, zodat de ander weet wat er komt.', 'Two people have gone in circles for fifteen minutes about a wrong delivery. Say out loud what you choose and why, so the other knows what comes next.'),
  },

  'perf.conversation.person.handover': {
    shape: 'talkline',
    name: L('Werk of persoon', 'Work or person'),
    ...own,
    alt: L('Een streeplijn tussen jouw kant, het werk en de cijfers, en die van zijn leidinggevende en HR, de persoon. Gezondheid staat onder beide.', 'A dashed line between your side, the work and the numbers, and that of his manager and HR, the person. Health stands below both.'),
    draw: {
      you: L('jij', 'you'), them: L('leiding en HR', 'manager and HR'),
      work: L('het werk en de cijfers', 'the work and the numbers'), person: L('de persoon', 'the person'),
      asks: [L('Weet je hoe het moet?', 'Do you know how?'), L('Heb je wat je nodig hebt?', 'Do you have what you need?'), L('Wat zit er in de weg?', 'What is in the way?')],
      over: L('draag over', 'hand over'), health: L('gezondheid: nooit vragen', 'health: never ask'),
    },
    parts: [
      [L('Jij', 'You'), L('Het werk en de cijfers, onder gelijke omstandigheden vergeleken. Geen dossier.', 'The work and the numbers, compared under equal circumstances. No file.')],
      [L('Leiding en HR', 'Manager and HR'), L('De persoon. Zijn leidinggevende stelt hem die drie vragen zelf.', 'The person. His manager asks him those three questions herself.')],
      [L('Draag over', 'Hand over'), L('Zeg wat je gegevens laten zien en wat niet, en dat jij niet verder gaat.', 'Say what your data show and what they do not, and that you go no further.')],
      [L('Gezondheid', 'Health'), L('Gezondheid: nooit vragen. Vertelt hij het zelf, luister, maar schrijf niets op.', 'Health: never ask. If he tells you himself, listen, but write nothing down.')],
    ],
    work: L('Daans baas vindt dat hij te traag schildert. Jij kijkt of anderen dezelfde muren en verf hebben. Over Daan zelf praat zijn baas.', 'Daan’s boss finds he paints too slowly. You check whether others get the same walls and paint. About Daan himself, his boss talks.'),
  },

  'perf.conversation.task.work': {
    shape: 'talkfocus',
    name: L('Aandacht bij feedback', 'Where feedback points'),
    by: L('Naar Kluger en DeNisi, 1996', 'After Kluger and DeNisi, 1996'),
    source: 'https://mrbartonmaths.com/resourcesnew/8.%20Research/Marking%20and%20Feedback/The%20effects%20of%20feedback%20interventions.pdf',
    alt: L('Schets: hoe veel feedback helpt, daalt als de aandacht van de taak naar de persoon zelf gaat. Onder elk uiteinde staat een voorbeeldzin.', 'Sketch: how much feedback helps falls as attention moves from the task to the person. An example sentence stands under each end.'),
    draw: {
      help: L('hoe veel feedback helpt', 'how much feedback helps'), attention: L('aandacht', 'attention'), task: L('de taak', 'the task'), self: L('de persoon', 'the person'),
      taskSay: L('“Er ontbreken twee schroeven.”', '“Two screws are missing.”'), selfSay: L('“Jij bent een sloddervos.”', '“You are a sloppy one.”'),
    },
    parts: [
      [L('De taak', 'The task'), L('Zoals “Er ontbreken twee schroeven.” Dat kun je nakijken, en de aandacht blijft bij het werk.', 'Like “Two screws are missing.” You can check that, and attention stays on the work.')],
      [L('De persoon', 'The person'), L('Zoals “Jij bent een sloddervos.” Dan helpt feedback volgens de onderzoekers minder.', 'Like “You are a sloppy one.” Then feedback helps less, the researchers say.')],
      [L('Een schets', 'A sketch'), L('De lijn toont hoe veel feedback helpt als richting, niet in getallen. Gemiddeld hielp het.', 'The line shows how much feedback helps as a direction, not in numbers. On average it helped.')],
    ],
    work: L('Bij het schilderen: “Langs twee kozijnen zit verf op het glas. Hoe heb je afgeplakt?” Zo gaat het over het werk en kan de ander meteen iets doen.', 'On a painting job: “There is paint on the glass along two frames. How did you mask them?” That is about the work, and the other can act on it.'),
  },

  'perf.conversation.teamnumbers.past': {
    shape: 'talkpast',
    name: L('Hun eigen verleden', 'Their own past'),
    ...own,
    alt: L('Grafiek van twaalf weken van één ploeg: de zes weken ervoor liggen lager dan deze weken. Een andere ploeg is doorgestreept.', 'Chart of twelve weeks of one crew: the six weeks before lie lower than these weeks. Another crew is crossed out.'),
    draw: { title: L('dezelfde ploeg', 'the same crew'), before: L('de weken ervoor', 'the weeks before'), now: L('deze weken', 'these weeks'), other: L('andere ploeg', 'another crew'), values: [44, 52, 40, 48, 54, 46, 66, 74, 68, 78, 72, 70] },
    parts: [
      [L('Deze weken en ervoor', 'These weeks and before'), L('Je legt de weken van de ploeg naast haar eigen weken ervoor. Die kennen ze.', 'You put the crew’s weeks next to its own weeks before. Those they know.')],
      [L('Geen andere ploeg', 'No other crew'), L('Niemand hoeft van een andere ploeg te winnen. Dat is onze keuze, geen bewezen regel.', 'Nobody has to beat another crew. That is our choice, not a proven rule.')],
      [L('Eerst nakijken', 'Check first'), L('Is er echt iets veranderd, of is het een gewone week? Dat zoek je uit voor het gesprek.', 'Has something really changed, or is it a normal week? Find that out before the talk.')],
    ],
    work: L('Een keukenploeg bekijkt hoeveel bestellingen op tijd op tafel stonden, deze zes weken naast de zes ervoor. Er is echt iets veranderd, dus vraag je wat ze anders deden.', 'A kitchen crew looks at how many orders reached the table on time, these six weeks next to the six before. Something really changed, so you ask what they did differently.'),
  },

  'perf.conversation.nohelp.reasons': {
    shape: 'talkloop',
    name: L('Waar de kring breekt', 'Where the ring breaks'),
    ...own,
    alt: L('Kring van cijfer naar ploeg naar actie en terug, met vier genummerde plekken waar hij breekt: te laat, niet weten wat, geen invloed, ranglijst.', 'Ring from number to crew to action and back, with four numbered places where it breaks: too late, not knowing what, no influence, league table.'),
    draw: {
      number: L('het cijfer', 'the number'), crew: L('de ploeg', 'the crew'), act: L('actie', 'action'),
      breaks: [L('het komt te laat', 'it comes too late'), L('ze weten niet wat', 'they do not know what'), L('ze hebben geen invloed', 'they have no influence'), L('het voelt als een ranglijst', 'it feels like a league table')],
    },
    parts: [
      [L('1. Te laat', '1. Too late'), L('Het komt te laat: niemand weet nog wat er toen gebeurde.', 'It comes too late: nobody remembers what happened then.')],
      [L('2. Niet weten wat', '2. Not knowing what'), L('Ze weten niet wat ze anders moeten doen, dus er volgt geen actie.', 'They do not know what to do differently, so no action follows.')],
      [L('3. Geen invloed', '3. No influence'), L('De oorzaak ligt ergens anders. Wat de ploeg ook doet, het cijfer beweegt niet mee.', 'The cause lies elsewhere. Whatever the crew does, the number does not move with it.')],
      [L('4. Ranglijst', '4. League table'), L('Voelt het als een ranglijst, dan beschermt de ploeg zich.', 'If it feels like a league table, the crew protects itself.')],
    ],
    work: L('Een schoonmaakploeg ziet elke week hoeveel klachten er waren, maar niemand weet wat er bij het schoonmaken anders moet. Vaker tonen helpt dan niet.', 'A cleaning crew sees every week how many complaints there were, but nobody knows what to do differently while cleaning. Showing it more often will not help.'),
  },

  'perf.conversation.coach.look': {
    shape: 'talktally',
    name: L('Observatieformulier', 'Observation sheet'),
    ...own,
    alt: L('Een formulier op een klembord met drie regels: wie het meest praat, wat hij als eerste zegt bij rood en of iemand een nieuw probleem brengt.', 'A form on a clipboard with three lines: who talks most, what he says first at red and whether anyone brings a new problem.'),
    draw: { title: L('observatieformulier', 'observation sheet'), rows: [L('wie praat het meest', 'who talks most'), L('wat zegt hij als eerste bij rood', 'what he says first at a red number'), L('een probleem dat nog niet op het bord staat', 'a problem that is not on the board yet')] },
    parts: [
      [L('Eerst kijken', 'Watch first'), L('Zit een heel overleg uit en coach nog niet.', 'Sit through a whole review and do not coach yet.')],
      [L('Wie praat', 'Who talks'), L('Turf wie het meest aan het woord is, ook de leidinggevende zelf.', 'Tally who talks most, the leader himself included.')],
      [L('Bij rood', 'At red'), L('Noteer zijn eerste woorden letterlijk.', 'Note his first words exactly.')],
      [L('Iets nieuws', 'Something new'), L('Vink aan als iemand een probleem brengt dat nog niet op het bord staat.', 'Tick if someone brings a problem that is not on the board yet.')],
    ],
    work: L('In het weekoverleg van een hotel noteer je bij de rode regel: “Hoe kan dit nou weer?” Daarna brengt niemand meer iets nieuws in.', 'In a hotel’s weekly review you note at the red line: “How can this happen again?” After that nobody brings anything new.'),
  },

  'perf.conversation.owner.example': {
    shape: 'talkaction',
    name: L('Eén actie, drie dingen', 'One action, three things'),
    ...own,
    alt: L('Een vage actie zonder naam, dag of iets om te zien. Daaronder dezelfde actie met een naam, een dag en iets wat je kunt zien.', 'A vague action without a name, a day or something to see. Below it the same action with a name, a day and something you can see.'),
    draw: {
      vague: L('“We pakken het op”', '“We’ll look into it”'),
      fields: [L('één naam', 'one name'), L('één dag', 'one day'), L('iets wat je kunt zien', 'something you can see')],
      filled: [L('Noor', 'Noor'), L('woensdag', 'Wednesday'), L('afspraak in de agenda', 'a date in the diary')],
    },
    parts: [
      [L('Eén naam', 'One name'), L('Eén persoon zorgt dat het gebeurt. Bij twee namen wacht de een op de ander.', 'One person makes sure it happens. With two names each waits for the other.')],
      [L('Eén dag', 'One day'), L('Niet “snel”, maar een dag die iedereen kent.', 'Not “soon”, but a day that everyone knows.')],
      [L('Iets wat je kunt zien', 'Something you can see'), L('Daaraan zie je dat het af is. Een afspraak in de agenda is er zo een.', 'That is how you see it is done. A date in the diary is one of them.')],
    ],
    work: L('“Iemand moet iets aan de koffieautomaat doen” wordt: “Noor belt de leverancier, woensdag, en de afspraak staat in de agenda.”', '“Someone should do something about the coffee machine” becomes: “Noor calls the supplier on Wednesday, and the date is in the diary.”'),
  },

  'perf.conversation.agree.no': {
    shape: 'talkstool',
    name: L('Een ja op drie poten', 'A yes on three legs'),
    ...own,
    alt: L('Een kruk: het zitvlak is een ja, de drie poten zijn tijd, kunnen en mogen. Valt er één weg, dan valt de kruk.', 'A stool: the seat is a yes, the three legs are time, ability and permission. Take one away and the stool falls.'),
    draw: {
      seat: L('een ja', 'a yes'),
      legs: [[L('tijd', 'time'), L('heeft hij de tijd?', 'does he have the time?')], [L('kunnen', 'ability'), L('weet hij hoe?', 'does he know how?')], [L('mogen', 'permission'), L('mag hij het?', 'may he?')]],
    },
    parts: [
      [L('Tijd', 'Time'), L('Heeft hij de tijd? Past het naast zijn gewone werk?', 'Does he have the time? Does it fit next to his normal work?')],
      [L('Kunnen', 'Ability'), L('Weet hij hoe, en heeft hij wat hij nodig heeft?', 'Does he know how, and has he got what he needs?')],
      [L('Mogen', 'Permission'), L('Mag hij het? Moet iemand akkoord geven? Over zijn uren beslist zijn teamleider.', 'May he? Must someone approve? His team lead decides about his hours.')],
      [L('Ontbreekt er een', 'One is missing'), L('Dan is een nee nu winst: er is nog tijd voor een andere dag of weg.', 'Then a no now is a gain: there is still time for another day or way.')],
    ],
    work: L('Je vraagt een collega een poster te ontwerpen. Hij wil wel, maar kent het programma niet. Dan mist er een poot: beter dat je dat nu hoort.', 'You ask a colleague to design a poster. He is willing but does not know the program. One leg is missing: better to hear that now.'),
  },

  'perf.conversation.agree.if': {
    shape: 'talkdetour',
    name: L('Als-dan', 'If-then'),
    by: L('Implementatie-intenties van Peter Gollwitzer, 1999', 'Implementation intentions, Peter Gollwitzer, 1999'),
    source: 'https://www.socmot.uni-konstanz.de/sites/default/files/99_Gollwitzer_Implementation_Intentions.pdf',
    alt: L('Een weg naar de afgesproken dag met een blokkade. Eromheen loopt een stippelweg die vooraf is gekozen.', 'A road to the agreed day with a block on it. A dotted way round, chosen beforehand, runs past it.'),
    draw: { block: L('als het tegenzit', 'if it goes wrong'), detour: L('dan doe ik dit', 'then I do this'), now: L('nu', 'now'), goal: L('de dag', 'the day') },
    parts: [
      [L('Als het tegenzit', 'If it goes wrong'), L('Bedenk vooraf wat er mis kan gaan op weg naar de dag.', 'Think beforehand about what can go wrong on the way to the day.')],
      [L('Dan doe ik dit', 'Then I do this'), L('Hij kiest zelf de stap, bijvoorbeeld bellen of eerst ander werk doen.', 'He picks the step himself, for instance phoning or doing other work first.')],
      [L('Wat we weten', 'What we know'), L('Vooral bij persoonlijke doelen hielp zo’n plan. Bij werkafspraken is het onze eigen stap.', 'Such a plan helped mostly with personal goals. For work agreements it is our own step.')],
    ],
    work: L('“Als de drukker donderdag niet geleverd heeft, dan bel ik hem die middag en meld ik het jou.” Zo hoeft niemand op vrijdag nog iets te verzinnen.', '“If the printer has not delivered on Thursday, I call him that afternoon and tell you.” Then nobody has to invent something on Friday.'),
  },

  'perf.conversation.promise.older': {
    shape: 'stairs',
    name: L('Steeds een stap zwaarder', 'A heavier step each time'),
    ...own,
    alt: L('Trap van drie treden: de eerste keer vraag en help je, de tweede keer noem je het patroon, de derde keer escaleer je.', 'Stairs of three steps: the first time you ask and help, the second time you name the pattern, the third time you escalate.'),
    draw: { steps: [{ mark: '1', label: L('vraag en help', 'ask and help') }, { mark: '2', label: L('noem het patroon', 'name the pattern') }, { mark: '3', label: L('escaleer', 'escalate'), on: true }] },
    parts: [
      [L('Vraag en help', 'Ask and help'), L('Zoek wat in de weg zat en laat de ander een nieuwe dag noemen.', 'Find what got in the way and let the other person name a new day.')],
      [L('Noem het patroon', 'Name the pattern'), L('Zeg als feit dat het vaker gebeurt, en spreek iets kleiners of later af.', 'Say as a fact that it keeps happening, and agree something smaller or later.')],
      [L('Escaleer', 'Escalate'), L('Breng het bij wie kan beslissen, nadat de ander dat van jou hoorde.', 'Take it to someone who can decide, after the other person has heard so from you.')],
      [L('Een vuistregel', 'A rule of thumb'), L('Het tellen komt uit de praktijk, niet uit onderzoek. Bij gevaar tel je niet.', 'The counting comes from practice, not research. In danger you do not count.')],
    ],
    work: L('Noor zou je foto’s sturen. Blijven ze uit, dan vraag je eerst wat er speelde. Gebeurt het weer, dan zeg je dat het de tweede keer is.', 'Noor was to send you photos. When they do not come, you first ask what happened. If it happens again, you say that this is the second time.'),
  },

  'perf.conversation.peers.back': {
    shape: 'talknet',
    name: L('Wie spreekt wie aan?', 'Who holds whom to it?'),
    ...own,
    alt: L('Boven lopen alle lijnen van jou naar de teamleden. Onder spreken de teamleden elkaar aan en sta jij aan de kant.', 'Above, all the lines run from you to the team members. Below, the members hold each other to it and you stand aside.'),
    draw: { chase: L('jij zit iedereen achterna', 'you chase everyone'), each: L('het team spreekt elkaar aan', 'the team holds each other to it'), you: L('jij', 'you') },
    parts: [
      [L('Jij achterna', 'You chase'), L('Jij zit iedereen achterna. Dan hoeft niemand elkaar aan te spreken, en jij vertrekt.', 'You chase everyone. Then nobody has to hold anyone to it, and you leave.')],
      [L('Het team', 'The team'), L('Het team spreekt elkaar aan: elk stuk heeft een zichtbare eigenaar, de teamleider vraagt wat openstaat.', 'The team holds each other to it: every piece has a visible owner; the lead asks.')],
      [L('Stap terug', 'Step back'), L('Zeg vooraf dat je stopt met herinneren, en stop dan ook echt.', 'Say beforehand that you will stop reminding, and then really stop.')],
    ],
    work: L('In een bibliotheek stuurde jij elke week berichtjes. Nu vraagt de teamleider op dinsdag wat openstaat, en een collega vraagt zelf: “Hoe staat het met de kast?”', 'In a library you sent reminders every week. Now the team lead asks on Tuesdays what is open, and a colleague asks: “How is the bookcase going?”'),
  },
};
