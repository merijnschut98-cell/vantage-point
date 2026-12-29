// Model cards of perf.rhythm: the picture that belongs to a model or format a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form or the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const P = (nl, en, nlText, enText) => [L(nl, en), L(nlText, enText)];
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'perf.rhythm.meetings.wrong': {
    shape: 'rhythmmove', own: true, by: OWN,
    name: L('In het verkeerde overleg', 'In the wrong meeting'),
    alt: L('Het tekort van vandaag in het maandoverleg is te laat; een grote keuze aan het bord kan de ploeg niet maken. Verplaats met naam en moment.', 'Today’s shortage in the monthly meeting is too late; the crew cannot make a big choice at the board. Move it with a name and moment.'),
    draw: {
      cases: [
        { what: L('Het tekort van vandaag', 'Today’s shortage'), where: L('in het maandoverleg', 'in the monthly meeting'), so: L('te laat', 'too late') },
        { what: L('Een grote keuze', 'A big choice'), where: L('aan het bord', 'at the board'), so: L('niet te beslissen', 'cannot be decided') },
      ],
      move: L('Verplaats met naam en moment', 'Move it with a name and moment'),
    },
    parts: [
      P('Te laat', 'Too late', 'Wat vandaag dringend is, mag niet wachten tot de maand voorbij is.', 'What is urgent today must not sit in the monthly meeting until the month is over.'),
      P('Niet te beslissen', 'Cannot be decided', 'De ploeg aan het bord kan niet over een grote keuze beslissen.', 'The crew at the board cannot decide a big choice.'),
      P('Verplaats met naam en moment', 'Move it with a name and moment', 'Zeg wie het meeneemt, naar welk overleg en op welke dag.', 'Say who takes it, to which meeting and on which day.'),
    ],
    work: L('In een zwembad vraagt een badmeester aan het bord om een nieuwe glijbaan. Jij: “Dit is groter dan vandaag. Ruud neemt het vrijdag mee naar de directie.”', 'At a swimming pool a lifeguard asks at the board for a new slide. You: “This is bigger than today. Ruud takes it to management on Friday.”'),
  },

  'perf.rhythm.cadence.often': {
    shape: 'rhythmcascade', own: true, by: OWN,
    name: L('De overlegstructuur', 'The review cascade'),
    alt: L('Drie niveaus boven elkaar: team, afdeling, management. Een probleem gaat een niveau hoger, het besluit komt terug.', 'Three levels on top of each other: team, department, management. A problem goes one level up, the decision comes back.'),
    draw: {
      levels: [
        { name: L('Management', 'Management'), when: L('maandelijks', 'monthly') },
        { name: L('Afdeling', 'Department'), when: L('elke week of twee weken', 'every week or two') },
        { name: L('Team, aan het bord', 'Team, at the board'), when: L('elke dag of week, 15 minuten', 'daily or weekly, 15 minutes') },
      ],
      up: L('probleem een niveau hoger', 'problem goes a level up'),
      back: L('het besluit komt terug', 'the decision comes back'),
    },
    parts: [
      P('Team, aan het bord', 'Team, at the board', 'Kort en staand: elke dag of week, 15 minuten.', 'Short and standing: daily or weekly, 15 minutes.'),
      P('Afdeling en management', 'Department and management', 'Elke week of twee weken, en daarboven maandelijks.', 'Every week or two, and above that monthly.'),
      P('Omhoog', 'Upwards', 'Lukt het een team niet, dan gaat het probleem een niveau hoger.', 'If a team cannot solve it, the problem goes a level up.'),
      P('Terug', 'Back', 'Op een afgesproken datum: het besluit komt terug.', 'On an agreed date: the decision comes back.'),
    ],
    work: L('Bij een keten van kinderopvang meldt een locatie een lekkend dak bij het hoofd beheer. Het hoofd zegt: vrijdag hoor je wat we doen.', 'At a chain of day-care centres a site reports a leaking roof to the facility head. The head says: on Friday you hear what we do.'),
  },

  'perf.rhythm.cadence.agenda': {
    shape: 'ordered', own: true, by: OWN,
    name: L('De vaste agenda', 'The fixed agenda'),
    alt: L('Vier stappen onder elkaar: acties van de vorige keer, cijfers tegen het doel, problemen in de diepte, nieuwe acties. Volgende keer begint het opnieuw.', 'Four steps: actions from last time, numbers against the goal, problems in depth, new actions. Next time it starts again.'),
    draw: {
      steps: [L('Acties van de vorige keer', 'Actions from last time'), L('Cijfers tegen het doel', 'Numbers against the goal'), L('Een of twee problemen in de diepte', 'One or two problems in depth'), L('Nieuwe acties', 'New actions')],
      back: { to: 0, label: L('volgende keer', 'next time') },
    },
    parts: [
      P('Acties van de vorige keer', 'Actions from last time', 'Hiermee open je, zodat de actielijst niet blijft liggen.', 'You open with these, so that the action list does not gather dust.'),
      P('Cijfers tegen het doel', 'Numbers against the goal', 'Waar staan we, vergeleken met wat we wilden halen?', 'Where are we, compared with what we wanted to reach?'),
      P('Problemen in de diepte', 'Problems in depth', 'Kies er een of twee en praat die echt door.', 'Choose one or two and really talk them through.'),
      P('Nieuwe acties', 'New actions', 'Zet erbij wie wat voor wanneer doet, zichtbaar voor iedereen.', 'Add who does what by when, visible to everyone.'),
    ],
    work: L('Een sportvereniging vergadert elke eerste dinsdag: eerst de open klussen, dan het ledenaantal tegen het doel, dan de lege bardiensten, dan wie wat doet.', 'A sports club meets on the first Tuesday of the month: open jobs, members against the goal, empty bar shifts, then who does what.'),
  },

  'perf.rhythm.cadence.chair': {
    shape: 'rhythmfade', own: true, by: OWN,
    name: L('Je vertrek vanaf dag één', 'Your exit from day one'),
    alt: L('De lijnmanager zit de hele tijd voor. Jouw balk wordt kleiner: eerst open je, dan coach je, na je vertrek ben je weg.', 'The line manager chairs all the time. Your bar shrinks: first you open, then you coach, after leaving you are gone.'),
    draw: {
      times: [L('Eerste keren', 'First times'), L('Daarna', 'Later'), L('Na je vertrek', 'After you leave')],
      manager: L('Lijnmanager zit voor', 'Line manager chairs'),
      you: L('Jij', 'You'),
      mine: [L('opent', 'open'), L('coacht', 'coach'), L('bent weg', 'are gone')],
    },
    parts: [
      P('Lijnmanager zit voor', 'Line manager chairs', 'Zo vroeg mogelijk, liefst al vanaf het allereerste overleg.', 'As early as possible, ideally from the very first meeting.'),
      P('Eerste keren', 'First times', 'Je opent hooguit de eerste keren. Daarna coach je vanaf de zijlijn.', 'You open at most the first times. Later you coach from the sideline.'),
      P('Na je vertrek', 'After you leave', 'Je bent weg: de data ververst zonder jou en er ligt één pagina uitleg.', 'You are gone: the data refreshes without you and a one-page description is left behind.'),
      P('Controleren', 'Checking', 'Kijk ook na je vertrek of de overleggen nog plaatsvinden.', 'Also check after leaving that the meetings still happen.'),
    ],
    work: L('In een museum zit het hoofd suppoosten vanaf week één voor. Jij geeft haar na afloop één tip, en na zes weken kom je niet meer.', 'At a museum the head attendant chairs from week one. You give her one tip afterwards, and after six weeks you stop coming.'),
  },

  'perf.rhythm.followup.done': {
    shape: 'rhythmdone', own: true, by: OWN,
    name: L('Klaar of gelukt?', 'Done or worked?'),
    alt: L('Een actie is eerst klaar: het werk is gedaan. Pas later zie je of hij gelukt is: het probleem is kleiner.', 'An action is first done: the work is finished. Only later you see whether it worked: the problem is smaller.'),
    draw: {
      action: L('Een actie', 'An action'),
      done: { name: L('Klaar', 'Done'), note: L('het werk is gedaan', 'the work is finished') },
      wait: L('later kijken', 'look later'),
      worked: { name: L('Gelukt', 'Worked'), note: L('het probleem is kleiner', 'the problem is smaller') },
    },
    parts: [
      P('Klaar', 'Done', 'Klaar betekent: het werk is gedaan. Meer zegt dat nog niet.', 'Done means: the work is finished. That says nothing more yet.'),
      P('Later kijken', 'Look later', 'Schrijf bij elke actie welk cijfer of welke klacht moet veranderen en wanneer je kijkt.', 'For each action, write which number or complaint should change and when you look.'),
      P('Gelukt', 'Worked', 'Gelukt betekent: het probleem is kleiner. Dit is de controlestap van PDCA.', 'Worked means: the problem is smaller. This is the check step of PDCA.'),
    ],
    work: L('Een tandartspraktijk stuurt nu sms-herinneringen. Klaar: de sms gaat de deur uit. Gelukt: na twee maanden blijven minder patiënten weg.', 'A dental practice now sends text reminders. Done: the texts go out. Worked: after two months fewer patients miss their visit.'),
  },

  'perf.rhythm.followup.choose': {
    shape: 'fourway', own: true, by: OWN,
    name: L('Wat doe je met de actie?', 'What do you do with the action?'),
    alt: L('Een open actie krijgt één van vier: houden, vernieuwen, schrappen of overdragen.', 'An open action gets one of four: keep, renew, drop or hand over.'),
    draw: {
      top: L('Open actie', 'Open action'),
      ask: L('Kies per actie één van vier', 'Choose one of four for each action'),
      items: [
        { name: L('Houden', 'Keep'), note: L('nog nodig', 'still needed') },
        { name: L('Vernieuwen', 'Renew'), note: L('andere stap', 'a different step') },
        { name: L('Schrappen', 'Drop'), note: L('niet meer nodig', 'not needed any more') },
        { name: L('Overdragen', 'Hand over'), note: L('naar een project', 'to a project') },
      ],
    },
    parts: [
      P('Houden', 'Keep', 'Nog nodig, met een eigenaar en een datum.', 'Still needed, with an owner and a date.'),
      P('Vernieuwen', 'Renew', 'Probleem staat er nog: andere stap, nieuwe datum.', 'Problem still there: a different step, new date.'),
      P('Schrappen', 'Drop', 'Niet meer nodig. Schrijf op waarom.', 'Not needed any more. Write down why.'),
      P('Overdragen', 'Hand over', 'Te groot: een project met een eigenaar.', 'Too big: a project with an owner.'),
    ],
    work: L('Op een camping staat “nieuw reserveringssysteem” al weken open. Dat is te groot voor de lijst: het wordt een project van de beheerder.', 'At a campsite “new booking system” has been open for weeks. It is too big for the list: it becomes the manager’s project.'),
  },

  'perf.rhythm.followup.hours': {
    shape: 'rhythmhours', own: true, by: OWN,
    name: L('Past het in de week?', 'Does it fit in the week?'),
    alt: L('Veertig uur open acties bij tien uur per week vullen vier weken. Een nieuwe actie past er niet zomaar bij.', 'Forty hours of open actions at ten hours a week fill four weeks. A new action does not simply fit in.'),
    draw: { per: 10, open: 40, unit: L('uur', 'hours'), week: L('week', 'week'), openName: L('Open acties', 'Open actions'), newName: L('Nieuwe actie', 'New action'), ask: L('Wat laten we los of schuiven we op?', 'What do we drop or push back?') },
    parts: [
      P('Uren per week', 'Hours a week', 'Tel hoeveel uur mensen er naast hun gewone werk voor hebben.', 'Count how many hours people have for it next to their normal work.'),
      P('Open acties', 'Open actions', 'Veertig uur open bij tien uur per week duurt al vier weken.', 'Forty hours open at ten hours a week already takes four weeks.'),
      P('Nieuwe actie', 'New action', 'Past er niets meer bij, zeg dat dan hardop.', 'If nothing more fits, say so out loud.'),
      P('De manager kiest', 'The manager chooses', 'Vraag: wat laten we los of schuiven we op? Zo groeit de lijst niet stilletjes.', 'Ask: what do we drop or push back? Then the list does not grow quietly.'),
    ],
    work: L('Drie vrijwilligers van een buurthuis hebben elk een uur per week. Er staat al negen uur open: een nieuwe poster kan pas na drie weken.', 'Three volunteers at a community centre each have one hour a week. Nine hours are already open: a new poster can only follow after three weeks.'),
  },

  'perf.rhythm.calendar.proposal': {
    shape: 'rhythmwindow', own: true, by: OWN,
    name: L('Het besluit op tijd', 'The decision in time'),
    alt: L('Lijn van de maand: het besluit moet vallen tussen de dag dat de cijfers klaar zijn en de uiterste dag. Nu valt het daarna.', 'A month line: the decision must fall between the day the figures are ready and the last day. Now it falls after that.'),
    draw: {
      ready: L('Cijfers klaar', 'Figures ready'),
      last: L('Uiterste dag', 'Last day'),
      here: L('Hier beslissen', 'Decide here'),
      late: L('Te laat', 'Too late'),
      ways: [
        { name: L('Overleg verplaatsen', 'Move a meeting'), note: L('na de cijfers', 'after the figures') },
        { name: L('Bestaand overleg', 'Existing meeting'), note: L('op de goede dag', 'on the right day') },
      ],
    },
    parts: [
      P('Cijfers klaar', 'Figures ready', 'Vanaf die dag weet je genoeg om te kiezen.', 'From that day you know enough to choose.'),
      P('Uiterste dag', 'Last day', 'Daarna is het te laat: het besluit haalt dan niets meer uit.', 'After that it is too late: the decision no longer helps.'),
      P('Overleg verplaatsen', 'Move a meeting', 'Zet een overleg na de cijfers.', 'Move a meeting to after the figures.'),
      P('Bestaand overleg', 'Existing meeting', 'Neem het besluit daar, op de goede dag. Dat vraagt meestal de minste extra tijd.', 'Take the decision there, on the right day. That usually costs the least extra time.'),
    ],
    work: L('Een bioscoop bestelt voorraad te laat. Het teamoverleg valt op de 2e, de verkoopcijfers komen op de 3e. Het overleg schuift naar de 4e.', 'A cinema orders stock too late. The team meeting is on the 2nd, the sales figures arrive on the 3rd. The meeting moves to the 4th.'),
  },

  'perf.rhythm.leadstart.first': {
    shape: 'rhythmopen', own: true, by: OWN,
    name: L('Je eerste zin', 'Your opening line'),
    alt: L('Een tekstballon in drie stukken: de tijd, wat er nu gebeurt en een vraag.', 'A speech bubble in three pieces: the time, what happens now and a question.'),
    draw: {
      pieces: [
        { name: L('De tijd', 'The time'), say: L('Goedemorgen, het is zeven uur', 'Good morning, it is seven') },
        { name: L('Wat er nu gebeurt', 'What happens now'), say: L('we beginnen met veiligheid', 'we start with safety') },
        { name: L('Een vraag', 'A question'), say: L('Is er iets gevaarlijk?', 'Is anything dangerous?') },
      ],
      voice: L('stem omlaag', 'voice goes down'),
    },
    parts: [
      P('De tijd', 'The time', 'Begin op de afgesproken tijd en noem die: “Goedemorgen, het is zeven uur”.', 'Start at the agreed time and say it: “Good morning, it is seven”.'),
      P('Wat er nu gebeurt', 'What happens now', 'Zeg “we beginnen met veiligheid” met je stem omlaag, zodat het geen vraag om toestemming wordt.', 'Say “we start with safety”: your voice goes down, so it does not ask permission.'),
      P('Een vraag', 'A question', 'Vraag meteen iets, zoals: “Is er iets gevaarlijk?”', 'Ask something straight away, such as: “Is anything dangerous?”'),
      P('Elke stap', 'Every step', 'Open ook elke volgende stap met één zin.', 'Open every next step with one sentence too.'),
    ],
    work: L('Bij een hovenier: “Goedemiddag, kwart voor twee, de late dienst begint met veiligheid. Ligt er ergens iets in de weg?”', 'At a gardening firm: “Good afternoon, quarter to two, the late shift starts with safety. Is anything lying in the way?”'),
  },

  'perf.rhythm.leadstart.silent': {
    shape: 'ordered', own: true, by: OWN,
    name: L('Als het stil blijft', 'When nobody answers'),
    alt: L('Vier stappen: stel je vraag, tel tot vijf, vraag één persoon bij naam iets kleins, bedank en ga door.', 'Four steps: ask your question, count to five, ask one person by name something small, thank and move on.'),
    draw: {
      steps: [L('Stel je vraag', 'Ask your question'), L('Tel rustig tot vijf', 'Count slowly to five'), L('Vraag één persoon bij naam iets kleins', 'Ask one person something small by name'), L('Bedank en ga door', 'Thank them and move on')],
    },
    parts: [
      P('Stel je vraag', 'Ask your question', 'Stel hem aan de hele groep en wacht.', 'Put it to the whole group and wait.'),
      P('Tel rustig tot vijf', 'Count slowly to five', 'Doe dat in je hoofd. Vaak begint dan vanzelf iemand.', 'Do it in your head. Often somebody starts on their own.'),
      P('Vraag één persoon bij naam iets kleins', 'Ask one person something small by name', 'Over iemands eigen werk. Vraag niet waarom iets niet af is.', 'About their own work. Do not ask why something is unfinished.'),
      P('Bedank en ga door', 'Thank them and move on', 'Ook “niks” is een antwoord.', '“Nothing” is also an answer.'),
    ],
    work: L('Bij een fietsverhuur blijft het stil. Jij telt tot vijf en vraagt: “Bo, hoe staat het met de kinderfietsen?”', 'At a bike rental shop nobody answers. You count to five and ask: “Bo, how are the children’s bikes doing?”'),
  },

  'perf.rhythm.leadstart.long': {
    shape: 'ordered', own: true, by: OWN,
    name: L('Parkeren', 'Parking a topic'),
    alt: L('Vier stappen: wacht op een adempauze, erken het punt, zeg waar het heen gaat, ga door.', 'Four steps: wait for a breath, acknowledge the point, say where it goes, move on.'),
    draw: {
      steps: [L('Wacht op een adempauze', 'Wait for a breath'), L('Erken: “Goed punt.”', 'Acknowledge: “Good point.”'), L('Zeg waar het heen gaat', 'Say where it goes'), L('Ga door met de start', 'Carry on with the start')],
    },
    parts: [
      P('Wacht op een adempauze', 'Wait for a breath', 'Komt die niet, zeg rustig zijn naam en wacht tot hij je aankijkt.', 'If none comes, say the name calmly and wait for a look.'),
      P('Erken: “Goed punt.”', 'Acknowledge: “Good point.”', 'Laat horen dat het punt ertoe doet.', 'Let them hear that the point matters.'),
      P('Zeg waar het heen gaat', 'Say where it goes', 'Geef het onderwerp een eigen moment met de mensen die het aangaat.', 'Give the topic its own moment with the people it concerns.'),
      P('Ga door met de start', 'Carry on with the start', 'Zorg daarna dat dat gesprek er komt. Is het gevaarlijk, dan wacht het niet.', 'Afterwards, make sure that talk happens. If it is dangerous, it does not wait.'),
    ],
    work: L('Bij een theater praat iemand lang over de koffiemachine: “Dat moet geregeld worden. Jij en Sam om half tien erbij? Dan nu: wie mist er iets?”', 'At a theatre someone goes on about the coffee machine: “That needs sorting. You and Sam at half past nine? Now: who is missing something?”'),
  },

  'perf.rhythm.leadstart.close': {
    shape: 'rhythmaction', own: true, by: OWN,
    name: L('Wie, wat, wanneer', 'Who, what, when'),
    alt: L('Een actie heeft een naam, een klus en een tijd. “We kijken ernaar” is geen actie. De volgende ochtend kom je erop terug.', 'An action has a name, a job and a time. “We’ll look into it” is no action. The next morning you come back to it.'),
    draw: {
      slots: [L('Wie', 'Who'), L('Wat', 'What'), L('Wanneer', 'When')],
      vague: L('We kijken ernaar', 'We’ll look into it'),
      no: L('dat is geen actie', 'that is no action'),
      next: L('De volgende ochtend: erop terugkomen', 'Next morning: come back to it'),
    },
    parts: [
      P('Wie', 'Who', 'Eén naam, hardop genoemd.', 'One name, said out loud.'),
      P('Wat', 'What', 'De klus zelf, zo dat je later ziet of die gedaan is.', 'The job itself, clear enough to see later whether it is done.'),
      P('Wanneer', 'When', 'Een tijd of een dag.', 'A time or a day.'),
      P('We kijken ernaar', 'We’ll look into it', 'Dat is geen actie. Vraag wie kijkt en wanneer je iets hoort.', 'That is no action. Ask who looks and when you hear back.'),
      P('De volgende ochtend: erop terugkomen', 'Next morning: come back to it', 'Niet gedaan? Vraag wat in de weg zat en wanneer het wel kan.', 'Not done? Ask what got in the way and when it can.'),
    ],
    work: L('In een dierenkliniek sluit je af met: “Iris belt om twee uur de baas van de hond terug.” Morgen vraag je of dat gelukt is.', 'At a vet clinic you close with: “Iris calls the dog’s owner back at two o’clock.” Tomorrow you ask whether that worked out.'),
  },

  'perf.rhythm.triage.all': {
    shape: 'rhythmends', own: true, by: OWN,
    name: L('Twee patronen', 'Two patterns'),
    alt: L('Twee uitersten: nooit iets omhoog of bijna alles omhoog. Bij het ene vraag je waar mensen omheen werken, bij het andere spreek je af wat het team mag.', 'Two extremes: nothing goes up, or almost everything. For one you ask what people work around, for the other you agree what the team may decide.'),
    draw: {
      ends: [
        { head: L('Nooit iets omhoog', 'Nothing ever goes up'), maybe: L('Misschien opgegeven of zelf opgelost', 'Maybe given up, or fixed quietly'), act: L('Waar werk je omheen?', 'What do you work around?') },
        { head: L('Bijna alles omhoog', 'Almost all goes up'), maybe: L('Misschien mag het team te weinig beslissen', 'Maybe the team may decide too little'), act: L('Zet op het bord wat het team beslist', 'Write on the board what the team decides') },
      ],
    },
    parts: [
      P('Nooit iets omhoog', 'Nothing ever goes up', 'Misschien opgegeven of zelf opgelost.', 'Maybe given up, or fixed quietly.'),
      P('Waar werk je omheen?', 'What do you work around?', 'Vraag het, en kijk naar noodoplossingen zoals een emmer onder een lek.', 'Ask it, and look for stopgaps such as a bucket under a leak.'),
      P('Bijna alles omhoog', 'Almost all goes up', 'Misschien mag het team te weinig beslissen.', 'Maybe the team may decide too little.'),
      P('Zet op het bord wat het team beslist', 'Write on the board what the team decides', 'Spreek af tot welk bedrag of hoeveel tijd.', 'Agree up to what cost or time.'),
    ],
    work: L('Bij een theatertechniekploeg komt elk kapot snoer bij de chef. Ze spreken af: alles onder de vijftig euro regelt de ploeg zelf.', 'At a theatre tech crew every broken cable goes to the boss. They agree: the crew handles anything under fifty euros itself.'),
  },

  'perf.rhythm.moreteams.same': {
    shape: 'keepdrop', own: true, by: OWN,
    name: L('Gelijk en zelf invullen', 'Same and their own'),
    alt: L('Twee blokken: wat voor alle teams gelijk is, en wat elk team zelf invult.', 'Two blocks: what is the same for all teams and what each team fills in itself.'),
    draw: {
      keep: { head: L('Gelijk voor alle teams', 'Same for all teams'), items: [L('Vaste begintijd, 10 tot 15 minuten', 'Fixed start time, 10 to 15 minutes'), L('Dezelfde volgorde, veiligheid eerst', 'Same order, safety first'), L('Zo gaat een probleem hoger', 'How a problem goes up')] },
      drop: { head: L('Het team vult zelf in', 'The team fills in itself'), items: [L('Cijfers op het bord', 'Numbers on the board'), L('Wie leidt', 'Who leads'), L('Waar het bord hangt', 'Where the board hangs')] },
    },
    parts: [
      P('Vaste begintijd, 10 tot 15 minuten', 'Fixed start time, 10 to 15 minutes', 'Elk team heeft zijn eigen vaste tijd.', 'Each team has its own fixed time.'),
      P('Dezelfde volgorde, veiligheid eerst', 'Same order, safety first', 'Overal komen dezelfde onderdelen in dezelfde volgorde.', 'The same parts come in the same order everywhere.'),
      P('Zo gaat een probleem hoger', 'How a problem goes up', 'Iedereen brengt een probleem op dezelfde manier een laag hoger.', 'Everybody takes a problem one level up in the same way.'),
      P('Cijfers op het bord', 'Numbers on the board', 'Die kiest het team zelf, net als wie leidt en waar het bord hangt.', 'The team chooses these itself, as well as who leads and where the board hangs.'),
    ],
    work: L('In een restaurant start de keuken om half drie, de bediening om vijf. Allebei openen ze met veiligheid; de keuken telt borden, de bediening klachten.', 'At a restaurant the kitchen starts at half past two, the waiters at five. Both open with safety; the kitchen counts plates, the waiters complaints.'),
  },

  'perf.rhythm.decidemonth.speeds': {
    shape: 'rhythmtrend', own: true, by: OWN,
    name: L('Wat een week niet laat zien', 'What one week does not show'),
    alt: L('Weekcijfers die op en neer gaan, met een dalende stippellijn die pas over maanden zichtbaar is.', 'Weekly figures going up and down, with a falling dashed line that only shows over months.'),
    draw: {
      values: [70, 78, 66, 74, 62, 72, 68, 60, 70, 56, 64, 58, 66, 52, 60, 50],
      week: L('Eén week', 'One week'),
      x: L('maanden', 'months'),
      trend: L('De trend over maanden', 'The trend over months'),
      speeds: [L('Dag en week: wat nu moet', 'Day and week: what is needed now'), L('Maand: mensen of geld schuiven', 'Month: move people or money')],
    },
    parts: [
      P('Eén week', 'One week', 'Gaat op en neer. Daaraan zie je de richting niet.', 'Goes up and down. It does not show you the direction.'),
      P('De trend over maanden', 'The trend over months', 'De richting van een cijfer over meerdere maanden.', 'The direction of a number over several months.'),
      P('Dag en week: wat nu moet', 'Day and week: what is needed now', 'Wat vandaag dringend is, hoort aan het bord of in de week.', 'What is urgent today belongs at the board or in the week.'),
      P('Maand: mensen of geld schuiven', 'Month: move people or money', 'De plantmanager en de afdelingshoofden kunnen dat in de maandreview.', 'The plant manager and department heads can do that in the monthly review.'),
    ],
    work: L('In een sorteercentrum lijkt de ene week goed, de andere slecht. Over vijf maanden blijkt de verwerking langzaam te zakken: dat is voor de maandreview.', 'At a sorting centre one week looks good, the next bad. Over five months the throughput turns out to sink slowly: that is for the monthly review.'),
  },

  'perf.rhythm.decidemonth.example': {
    shape: 'ordered', own: true, by: OWN,
    name: L('Een rij voorlezen', 'Reading a row aloud'),
    alt: L('Vier stappen: wat we willen, de maand, het jaar tot nu toe en wat dat betekent.', 'Four steps: what we want, the month, the year so far and what that means.'),
    draw: {
      steps: [L('Wat we willen', 'What we want'), L('De maand', 'The month'), L('Het jaar tot nu toe', 'The year so far'), L('Wat dat betekent', 'What that means')],
    },
    parts: [
      P('Wat we willen', 'What we want', 'Noem eerst het doel: “Minstens 20 reparaties per maand”.', 'Name the goal first: “At least 20 repairs a month”.'),
      P('De maand', 'The month', 'Het getal van deze maand, met groen of rood erbij.', 'This month’s number, with green or red.'),
      P('Het jaar tot nu toe', 'The year so far', 'Alles sinds januari tegenover het plan tot nu toe, met groen of rood.', 'Everything since January against the plan so far, with green or red.'),
      P('Wat dat betekent', 'What that means', 'Zeg in gewone woorden hoeveel je voor of achter ligt.', 'Say in plain words how far you are ahead or behind.'),
    ],
    work: L('“We willen 20 reparaties per maand. Mei: 22, groen. Vanaf januari: 96 van 100, rood. We lopen vier reparaties achter.”', '“We want 20 repairs a month. May: 22, green. Since January: 96 of 100, red. We are four repairs behind.”'),
  },

  'perf.rhythm.monthly.chart': {
    shape: 'rhythmbowl',
    name: L('De bowlingkaart', 'The bowling chart'),
    by: L('Uit hoshin kanri, genoemd naar het scoreblad bij bowlen', 'From hoshin kanri, named after the bowling score sheet'),
    source: 'https://www.allaboutlean.com/bowler-chart-1/',
    alt: L('Tabel van twaalf maanden met plan en werkelijk. De gemiste maanden zijn gevuld; onderaan staat het jaar tot nu toe.', 'A table of twelve months with plan and actual. Missed months are filled; the year so far is at the bottom.'),
    draw: {
      goal: L('Doel: nieuwe leden per maand', 'Goal: new members a month'), target: 20, actual: [14, 17, 22, 23],
      plan: L('Plan', 'Plan'), real: L('Werkelijk', 'Actual'), ytd: L('Jaar tot nu toe', 'Year so far'), of: L('van', 'of'),
      red: L('rood: niet gehaald', 'red: missed'), green: L('groen: gehaald', 'green: met'),
    },
    parts: [
      P('Eén regel per doel', 'One line per goal', 'Elk doel of elke KPI krijgt een regel met twaalf maanden. Doel: nieuwe leden per maand.', 'Each goal or KPI gets a line with twelve months. Goal: new members a month.'),
      P('Plan en werkelijk', 'Plan and actual', 'Per maand staat er wat je wilde en wat het werd.', 'Each month shows what you wanted and what it became.'),
      P('Rood en groen', 'Red and green', 'Rood: niet gehaald. Groen: gehaald.', 'Red: missed. Green: met.'),
      P('Jaar tot nu toe', 'Year so far', 'Alles sinds januari tegenover het plan. Een groene maand kan een rood jaar verbergen.', 'Everything since January against the plan. A green month can hide a red year.'),
    ],
    work: L('Een zwembad wil 20 nieuwe leden per maand. April is groen met 23, maar sinds januari zijn het er 76 van 80: rood.', 'A swimming pool wants 20 new members a month. April is green with 23, but since January it is 76 of 80: red.'),
  },

  'perf.rhythm.monthly.exceptions': {
    shape: 'rhythmsieve',
    name: L('Sturen op uitzonderingen', 'Management by exception'),
    by: L('Het uitzonderingsprincipe van Frederick Taylor, 1903', 'Frederick Taylor’s exception principle, 1903'),
    source: 'https://en.wikipedia.org/wiki/Management_by_exception',
    alt: L('Vijf regels op een bord. De rode en de te mooie groene worden besproken, de gewone groene slaat men over.', 'Five lines on a board. The red one and the too good one are discussed, the ordinary green ones are skipped.'),
    draw: {
      rows: ['green', 'red', 'green', 'odd', 'green'],
      red: L('rood', 'red'), green: L('groen', 'green'), odd: L('te mooi om waar te zijn', 'too good to be true'),
      talk: L('bespreken', 'discuss'), skip: L('overslaan', 'skip'),
    },
    parts: [
      P('Rood', 'Red', 'Rode regels ga je bespreken.', 'Red lines are the ones you discuss.'),
      P('Te mooi om waar te zijn', 'Too good to be true', 'Ineens veel beter zonder verklaring? Kijk eerst of er anders geteld is.', 'Suddenly far better without a reason? First check whether it is counted differently.'),
      P('Gewoon groen', 'Ordinary green', 'Die kun je overslaan, zodat de tijd naar besluiten gaat.', 'You can skip these, so that the time goes on decisions.'),
    ],
    work: L('Bij een fietsverhuur is de schoonmaaktijd ineens gehalveerd. De nieuwe app blijkt pas bij de tweede fiets te beginnen met tellen.', 'At a bike rental the cleaning time has suddenly halved. It turns out the new app only starts counting at the second bike.'),
  },

  'perf.rhythm.monthly.signal': {
    shape: 'rhythmred', own: true, by: OWN,
    name: L('Een rode regel: wat nu?', 'A red line: what now?'),
    alt: L('Drie vragen onder elkaar: actiegrens over, genoeg punten voor een grafiek, is er een signaal. Daarnaast wat je doet, onderaan het niveau.', 'Three questions down: action line crossed, enough points for a chart, is there a signal. Beside each what you do, the level at the bottom.'),
    draw: {
      asks: [L('Actiegrens over?', 'Action line crossed?'), L('Grafiek met zo’n tien punten?', 'Chart with some ten points?'), L('Signaal?', 'A signal?')],
      does: [L('Doe wat is afgesproken', 'Do what was agreed'), L('Nog te vroeg om te zeggen', 'Too early to tell'), L('Tel na, zoek de oorzaak', 'Check the count, find the cause')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
      none: L('Gewone schommeling', 'Ordinary variation'),
      level: L('Niveau niet goed genoeg: verbeterproject', 'Level not good enough: improvement project'),
    },
    parts: [
      P('Actiegrens over?', 'Action line crossed?', 'De afgesproken waarde waarbij iemand iets doet.', 'The agreed value at which somebody acts.'),
      P('Grafiek met zo’n tien punten?', 'Chart with some ten points?', 'Nee: “nog te vroeg om te zeggen”, met wie hem maakt.', 'No: “too early to tell”, with who makes it.'),
      P('Signaal?', 'A signal?', 'Ja: tel na, zoek de oorzaak. Nee: gewone schommeling.', 'Yes: check the count, find the cause. No: ordinary variation.'),
      P('Niveau niet goed genoeg: verbeterproject', 'Level not good enough: improvement project', 'Ook zonder signaal. Een veiligheidsincident zoek je altijd uit.', 'Also without a signal. A safety incident is always looked into.'),
    ],
    work: L('Bij een bouwmarkt staat de wachttijd aan de kassa boven de afgesproken tien minuten. Dan gaat er een tweede kassa open, zoals afgesproken.', 'At a DIY store the queue at the till is over the agreed ten minutes. So a second till opens, as agreed.'),
  },

  'perf.rhythm.monthly.counter': {
    shape: 'paperpage', own: true, by: OWN,
    name: L('De tegenmaatregel op één pagina', 'The one-page countermeasure'),
    alt: L('Eén pagina met zes vakken: gat, oorzaak, actie, eigenaar, datum en verwacht resultaat.', 'One page with six boxes: gap, cause, action, owner, date and expected result.'),
    draw: {
      title: L('Tegenmaatregel', 'Countermeasure'),
      blocks: [
        { head: L('Gat', 'Gap'), sketch: 'one', half: true },
        { head: L('Oorzaak', 'Cause'), sketch: 'lines', half: true },
        { head: L('Actie', 'Action'), sketch: 'lines' },
        { head: L('Eigenaar', 'Owner'), sketch: 'person', half: true },
        { head: L('Datum', 'Date'), sketch: 'beat', half: true },
        { head: L('Verwacht resultaat', 'Expected result'), sketch: 'one' },
      ],
    },
    parts: [
      P('Gat en oorzaak', 'Gap and cause', 'Hoe ver zit je van het plan, en wat weet je al over de oorzaak?', 'How far are you from the plan, and what do you know about the cause?'),
      P('Actie', 'Action', 'Een concrete klus. “Nauwlettend volgen” is er geen.', 'A concrete job. “Watch closely” is not one.'),
      P('Eigenaar en datum', 'Owner and date', 'Eén naam en een echte datum.', 'One name and a real date.'),
      P('Verwacht resultaat', 'Expected result', 'Wat je denkt te zien als de actie werkt.', 'What you expect to see if the action works.'),
    ],
    work: L('Een bibliotheek heeft 30 in plaats van 10 te late boeken per week. Yara zet voor 1 mei een sorteerkar bij de balie; verwacht: weer onder de 10.', 'A library has 30 overdue books a week instead of 10. Yara puts a sorting cart by the desk before 1 May; expected: below 10 again.'),
  },

  'perf.rhythm.adjust.ways': {
    shape: 'fourway', own: true, by: OWN,
    name: L('Vier wegen halverwege', 'Four ways halfway'),
    alt: L('Een doel loopt achter. Vier wegen: anders werken, mensen of geld verschuiven, minder verwachten of het doel veranderen.', 'A goal is behind. Four ways: work differently, move people or money, expect less or change the goal.'),
    draw: {
      top: L('In dit tempo halen ze het niet', 'At this pace it won’t make it'),
      ask: L('Vier wegen', 'Four ways'),
      items: [
        { name: L('Anders werken', 'Work differently'), note: L('andere tegenmaatregel', 'another countermeasure') },
        { name: L('Mensen of geld', 'People or money'), note: L('verschuiven', 'move them') },
        { name: L('Minder verwachten', 'Expect less'), note: L('en dat openlijk zeggen', 'and say so openly') },
        { name: L('Doel veranderen', 'Change the goal'), note: L('niet stil', 'never quietly') },
      ],
    },
    parts: [
      P('Anders werken', 'Work differently', 'Probeer een andere tegenmaatregel.', 'Try another countermeasure.'),
      P('Mensen of geld', 'People or money', 'Je kunt ze verschuiven naar waar het nodig is.', 'You can move them to where they are needed.'),
      P('Minder verwachten', 'Expect less', 'Wat je wilt blijft staan; wat je verwacht daalt, en dat openlijk zeggen.', 'What you want stays; what you expect drops, and say so openly.'),
      P('Doel veranderen', 'Change the goal', 'Alleen openlijk, niet stil. De vier wegen kunnen ook samen.', 'Only openly, never quietly. The four ways can also be combined.'),
    ],
    work: L('Een voetbalclub wil 60 nieuwe jeugdleden en heeft er in juni 20. Ze organiseert proeflessen en meldt alvast dat ze op 45 rekent.', 'A football club wants 60 new junior members and has 20 in June. It runs trial lessons and already says it expects 45.'),
  },

  'perf.rhythm.adjust.change': {
    shape: 'rhythmrevise', own: true, by: OWN,
    name: L('Een doel openlijk wijzigen', 'Changing a goal openly'),
    alt: L('Het oude doel blijft staan naast het nieuwe, met reden en datum; wie het doel stelde, beslist.', 'The old goal stays beside the new one, with reason and date; whoever set the goal decides.'),
    draw: { oldName: L('Oud doel', 'Old goal'), was: 50, newName: L('Nieuw doel', 'New goal'), now: 40, reason: L('Reden', 'Reason'), date: L('Datum', 'Date'), who: L('Wie het doel stelde, beslist', 'Whoever set the goal decides') },
    parts: [
      P('Oud doel', 'Old goal', 'Het oude getal blijft zichtbaar, zodat je oud en nieuw doel samen ziet.', 'The old number stays visible, so you see the old and the new goal together.'),
      P('Reden en datum', 'Reason and date', 'Alleen als iets waar het doel op rustte niet meer klopt, niet omdat het zwaar is.', 'Only if something the goal rested on no longer holds, not because it is hard.'),
      P('Wie beslist', 'Who decides', 'Wie het doel stelde, beslist, of wie er nu over gaat.', 'Whoever set the goal decides, or whoever is in charge of it now.'),
      P('Jij', 'You', 'Je zegt wat je ziet, eerst tegen je projectleider. Je wijzigt niets zelf.', 'You say what you see, first to your project lead. You change nothing yourself.'),
    ],
    work: L('Een camping mikt op 50 nieuwe plaatsen. De gemeente verbiedt bouwen bij het water. De eigenaar maakt er openlijk 40 van, met reden en datum.', 'A campsite aims for 50 new pitches. The council bans building by the water. The owner openly makes it 40, with reason and date.'),
  },

  'perf.rhythm.adjust.shift': {
    shape: 'rhythmshift', own: true, by: OWN,
    name: L('Wat een verschuiving kost', 'What a move costs'),
    alt: L('Een weegschaal met wat een verschuiving oplevert aan de ene kant en wat blijft liggen aan de andere; wie erover gaat beslist.', 'A scale with what a move brings on one side and what it leaves lying on the other; whoever is in charge decides.'),
    draw: { gain: L('Wat het oplevert', 'What it brings'), lies: L('Wat blijft liggen', 'What is left undone'), until: L('en tot wanneer', 'and until when'), who: L('Wie gaat erover?', 'Who is in charge?') },
    parts: [
      P('Wat het oplevert', 'What it brings', 'Een eerlijke schatting van wat de verschuiving opbrengt.', 'An honest estimate of what the move will bring.'),
      P('Wat blijft liggen', 'What is left undone', 'Welk werk schuift op, en tot wanneer?', 'Which work moves back, and until when?'),
      P('Wie gaat erover?', 'Who is in charge?', 'Noem wie over die mensen of dat geld gaat.', 'Name who is in charge of those people or that money.'),
      P('Veiligheid', 'Safety', 'Veiligheidskeuringen gaan gewoon door.', 'Safety inspections simply continue.'),
    ],
    work: L('Een school zet de conciërge twee weken op de verhuizing: dat scheelt een week. Het schilderwerk wacht tot mei, en de directeur moet akkoord geven.', 'A school puts the caretaker on the move for two weeks: it saves a week. The painting waits until May, and the head must agree.'),
  },

  'perf.rhythm.quarter.again': {
    shape: 'fourway', own: true, by: OWN,
    name: L('Zouden we het weer doen?', 'Would we do it again?'),
    alt: L('Een eerder besluit en de vraag of je het weer zo zou nemen: ja, nee, ja maar anders, of nog niet te zeggen.', 'An earlier decision and the question whether you would take it again: yes, no, yes but differently, or too early to say.'),
    draw: {
      top: L('Per besluit', 'For each decision'),
      ask: L('Zouden we dit weer zo besluiten', 'Would we decide this again like this'),
      items: [
        { name: L('Ja', 'Yes'), note: L('zelfde keuze', 'the same choice') },
        { name: L('Nee', 'No'), note: L('andere keuze', 'another choice') },
        { name: L('Ja, maar anders', 'Yes, but differently'), note: L('met een aanpassing', 'with a change') },
        { name: L('Nog niet te zeggen', 'Too early to say'), note: L('met een datum', 'with a date') },
      ],
    },
    parts: [
      P('Ja', 'Yes', 'Met wat we toen wisten was het goed: we nemen dezelfde keuze.', 'With what we knew then it was right: we take the same choice.'),
      P('Nee', 'No', 'Ook toen hadden we al een andere keuze moeten maken.', 'Even then we should have made another choice.'),
      P('Ja, maar anders', 'Yes, but differently', 'De richting klopte, met een aanpassing.', 'The direction was right, with a change.'),
      P('Nog niet te zeggen', 'Too early to say', 'Mag, met een datum waarop je weer kijkt.', 'Fine, with a date to look again.'),
      P('Uitkomst', 'Outcome', 'Een goed besluit kan slecht aflopen. Oordeel op wat jullie toen wisten.', 'A good decision can turn out badly. Judge on what you knew then.'),
    ],
    work: L('Een museum nam voor de zomer een extra gids. Goed idee, maar ze wisten toen al dat de drukte in het weekend zat: nu alleen voor het weekend.', 'A museum hired an extra guide for the summer. Good idea, but they already knew the rush was at weekends: now for weekends only.'),
  },
};
