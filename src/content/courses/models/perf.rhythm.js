// Model cards of perf.rhythm: the picture that belongs to a model or format a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form or the maker, opened on 29 December 2026, not shown in the app.
// The year of Shop Management (1903): https://en.wikipedia.org/wiki/Frederick_Winslow_Taylor, same day.
const L = (nl, en) => ({ nl, en });
const P = (nl, en, nlText, enText) => [L(nl, en), L(nlText, enText)];
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'perf.rhythm.meetings.wrong': {
    shape: 'rhythmmove', own: true, by: OWN,
    name: L('In het verkeerde overleg', 'In the wrong meeting'),
    alt: L('Vier kolommen: dag, week, maand en kwartaal. Het tekort van vandaag gaat van de maand naar de dag, een grote keuze van de dag naar het kwartaal.', 'Four columns: day, week, month and quarter. Today’s shortage moves from the month to the day, a big choice from the day to the quarter.'),
    draw: {
      rhythms: [L('Dag', 'Day'), L('Week', 'Week'), L('Maand', 'Month'), L('Kwartaal', 'Quarter')],
      cases: [
        { what: L('Het tekort van vandaag', 'Today’s shortage'), at: 2, to: 0, so: L('te laat', 'too late') },
        { what: L('Een grote keuze', 'A big choice'), at: 0, to: 3, so: L('niet te beslissen', 'cannot be decided') },
      ],
    },
    parts: [
      P('Het tekort van vandaag', 'Today’s shortage', 'In het maandoverleg komt dit te laat aan bod. Het hoort bij het overleg van de dag.', 'In the monthly review this comes up too late. It belongs in the meeting of the day.'),
      P('Een grote keuze', 'A big choice', 'Aan het bord is die niet te beslissen door de ploeg. Die hoort in het kwartaaloverleg.', 'At the board this cannot be decided by the team. It belongs in the quarterly review.'),
      P('Zo verplaats je het', 'How to move it', 'Zeg wie het meeneemt, naar welk overleg en op welke dag. Dan raakt het niet kwijt.', 'Say who takes it, to which meeting and on which day. Then it does not get lost.'),
    ],
    work: L('In een zwembad vraagt een badmeester aan het bord om een nieuwe glijbaan. Jij zegt: “Dit is groter dan vandaag. Ruud neemt het vrijdag mee naar de directie.”', 'At a swimming pool a lifeguard asks for a new slide at the board. You say: “This is bigger than today. Ruud takes it to senior management on Friday.”'),
  },

  'perf.rhythm.cadence.often': {
    shape: 'rhythmcascade', source: 'https://www.theleansuite.com/blogs/tier-boards-daily-management',
    by: L('Een gangbare vorm in Lean, ook getrapt overleg genoemd. Wij tekenen drie niveaus; veel fabrieken hebben er vier.', 'A common form in Lean, also called tiered meetings. We draw three levels; many plants have four.'),
    name: L('De overlegstructuur', 'The review cascade'),
    alt: L('Drie niveaus boven elkaar: team, afdeling, management. Een probleem gaat een niveau omhoog, het besluit komt terug.', 'Three levels on top of each other: team, department, management. A problem goes up one level, the decision comes back.'),
    draw: {
      levels: [
        { name: L('Management', 'Management'), when: L('elke maand', 'every month') },
        { name: L('Afdeling', 'Department'), when: L('elke week of twee weken', 'every week or two') },
        { name: L('Team', 'Team'), when: L('elke dag of elke week', 'every day or every week') },
      ],
      up: L('probleem gaat omhoog', 'problem goes up'),
      back: L('besluit komt terug', 'decision comes back'),
    },
    parts: [
      P('Team', 'Team', 'Het team staat elke dag of elke week zo’n 15 minuten bij het bord.', 'The team stands at the board for about 15 minutes, every day or every week.'),
      P('Afdeling en management', 'Department and management', 'De afdeling overlegt elke week of twee weken, het management elke maand.', 'The department meets every week or two, management every month.'),
      P('Een probleem gaat omhoog', 'A problem goes up', 'Kan het team het niet oplossen, dan legt het de vraag één niveau hoger neer.', 'If the team cannot solve it, it takes the question up one level.'),
      P('Het besluit komt terug', 'The decision comes back', 'Je spreekt meteen af op welke datum het team antwoord krijgt.', 'You agree at once on which date the team gets an answer.'),
    ],
    work: L('In een kinderdagverblijf lekt het dak. De leidster kan dat niet oplossen en vraagt het de locatiemanager. Die zegt: “Vrijdag hoor je wat we doen.”', 'At a day-care centre the roof leaks. The group leader cannot solve that and asks the site manager, who says: “On Friday you will hear what we do.”'),
  },

  'perf.rhythm.cadence.chair': {
    shape: 'rhythmfade', own: true, by: OWN,
    name: L('Overdragen vanaf dag één', 'Handing over from day one'),
    alt: L('De lijnmanager zit de hele tijd voor. Jouw deel wordt kleiner: eerst open je, dan coach je, daarna ben je weg.', 'The line manager chairs all the time. Your part gets smaller: first you open, then you coach, and then you are gone.'),
    draw: {
      times: [L('Eerste keren', 'First times'), L('Daarna', 'Later'), L('Na je vertrek', 'After you leave')],
      manager: L('Lijnmanager zit voor', 'Line manager chairs'),
      you: L('Jij', 'You'),
      mine: [L('opent', 'open'), L('coacht', 'coach'), L('bent weg', 'are gone')],
    },
    parts: [
      P('Lijnmanager zit voor', 'Line manager chairs', 'Dat doet hij of zij het liefst vanaf het allereerste overleg.', 'He or she preferably does so from the very first meeting.'),
      P('Eerste keren', 'First times', 'Jij opent hooguit de eerste paar overleggen.', 'You open the first few meetings at most.'),
      P('Daarna', 'Later', 'Je coacht: je kijkt mee en bespreekt na afloop wat beter kan.', 'You coach: you watch along and talk afterwards about what can go better.'),
      P('Na je vertrek', 'After you leave', 'Je bent weg, maar je vraagt nog wel na of het overleg doorgaat.', 'You are gone, but you still check whether the meeting carries on.'),
    ],
    work: L('In een museum leidt het hoofd van de suppoosten het weekoverleg vanaf week één. Jij geeft haar na afloop één tip. Na zes weken kom je niet meer.', 'At a museum the head attendant leads the weekly meeting from week one. You give her one tip afterwards. After six weeks you no longer come.'),
  },

  'perf.rhythm.cadence.stops': {
    shape: 'ordered', own: true, by: OWN,
    name: L('De vaste agenda', 'The fixed agenda'),
    alt: L('Vier stappen onder elkaar. Een pijl loopt van de nieuwe acties terug naar boven: volgende keer begin je daarmee.', 'Four steps in a column. An arrow runs from the new actions back to the top: next time you start with those.'),
    draw: {
      steps: [L('Acties van de vorige keer', 'Actions from last time'), L('Cijfers tegen het doel', 'Numbers against target'), L('Een of twee problemen in de diepte', 'One or two problems in depth'), L('Nieuwe acties', 'New actions')],
      back: { to: 0, label: L('volgende keer', 'next time') },
    },
    parts: [
      P('Acties van de vorige keer', 'Actions from last time', 'Je vraagt eerst of iedereen heeft gedaan wat is afgesproken.', 'You first ask whether everyone did what was agreed.'),
      P('Cijfers tegen het doel', 'Numbers against target', 'Je kijkt waar jullie staan en wat jullie wilden halen.', 'You look at where you stand and what you wanted to reach.'),
      P('Een of twee problemen in de diepte', 'One or two problems in depth', 'Je kiest er een of twee en praat die echt door.', 'You choose one or two and really talk them through.'),
      P('Nieuwe acties', 'New actions', 'Volgende keer begin je hiermee. Sla je dat over, dan blijven de acties liggen.', 'Next time you start with these. If you skip that, the actions do not get done.'),
    ],
    work: L('Het bestuur van een sportclub vraagt eerst of het hek gemaakt is. Dan kijkt het naar het ledental, praat het over lege bardiensten en verdeelt het de klussen.', 'The board of a sports club first asks whether the fence was mended. Then it looks at member numbers, discusses empty bar shifts and divides the jobs.'),
  },

  'perf.rhythm.followup.done': {
    shape: 'rhythmdone', own: true, by: OWN,
    name: L('Klaar of gelukt?', 'Done or worked?'),
    alt: L('Staven met klachten per week. Halverwege is de actie klaar. Pas in de weken daarna worden de staven lager: gelukt.', 'Bars with complaints per week. Halfway the action is done. Only in the weeks after that the bars get lower: it worked.'),
    draw: {
      y: L('Klachten per week', 'Complaints per week'), before: [6, 7, 5, 6], after: [5, 3, 2, 3],
      done: { name: L('Klaar', 'Done'), note: L('het werk is gedaan', 'the work is carried out') },
      wait: L('later kijken', 'look later'),
      worked: { name: L('Gelukt', 'Worked'), note: L('het probleem is kleiner', 'the problem is smaller') },
    },
    parts: [
      P('Klaar', 'Done', 'Klaar betekent dat het werk is gedaan. Of het helpt, weet je dan nog niet.', 'Done means that the work is carried out. You do not know yet whether it helps.'),
      P('Later kijken', 'Look later', 'Schrijf bij de actie welk cijfer moet veranderen, zoals de klachten per week, en wanneer je kijkt.', 'Write down which number should change, such as complaints per week, and when you will look.'),
      P('Gelukt', 'Worked', 'Gelukt betekent dat het probleem is kleiner geworden dan het gewoonlijk was.', 'Worked means that the problem is smaller than it usually was.'),
    ],
    work: L('Een tandarts stuurt patiënten nu een sms voor hun afspraak. De actie is klaar als de sms’jes weggaan. Hij is gelukt als er minder patiënten wegblijven.', 'A dentist now sends patients a text before their appointment. The action is done when the texts go out. It worked if fewer patients fail to turn up.'),
  },

  'perf.rhythm.followup.choose': {
    shape: 'rhythmlist', own: true, by: OWN,
    name: L('Wat doe je met een open actie?', 'What do you do with an open action?'),
    alt: L('Een lijst met vier acties. De eerste blijft staan, de tweede krijgt een nieuwe stap, de derde is doorgestreept en de vierde gaat naar een project.', 'A list of four actions. The first stays, the second gets a new step, the third is crossed out and the fourth goes to a project.'),
    draw: {
      title: L('Actielijst', 'Action list'),
      items: [
        { name: L('Houden', 'Keep'), note: L('nog nodig', 'still needed') },
        { name: L('Vernieuwen', 'Renew'), note: L('nieuwe stap', 'new step') },
        { name: L('Schrappen', 'Drop'), note: L('niet meer nodig', 'no longer needed') },
        { name: L('Overdragen', 'Hand over'), note: L('te groot voor de lijst', 'too big for the list') },
      ],
      away: L('project', 'project'),
    },
    parts: [
      P('Houden', 'Keep', 'De actie is nog nodig. Er staat een eigenaar bij en een datum.', 'The action is still needed. It has an owner and a date.'),
      P('Vernieuwen', 'Renew', 'Het probleem is er nog, maar deze stap werkt niet. Je kiest een nieuwe stap.', 'The problem is still there, but this step does not work. You choose a new step.'),
      P('Schrappen', 'Drop', 'De actie is niet meer nodig. Je schrijft erbij waarom.', 'The action is no longer needed. You write down why.'),
      P('Overdragen', 'Hand over', 'De actie is te groot voor de lijst. Ze wordt een project met een eigenaar.', 'The action is too big for the list. It becomes a project with an owner.'),
    ],
    work: L('Op een camping staat “nieuw reserveringssysteem” al weken op de actielijst. Dat is te groot om tussendoor te doen. De beheerder maakt er een project van.', 'At a campsite “new booking system” has been on the action list for weeks. That is too big to do in between. The manager turns it into a project.'),
  },

  'perf.rhythm.followup.hours': {
    shape: 'rhythmhours', own: true, by: OWN,
    name: L('Past het in de week?', 'Does it fit in the week?'),
    alt: L('Veertig uur aan open acties vult vier weken van tien uur. Een nieuwe actie komt pas in week vijf aan de beurt.', 'Forty hours of open actions fill four weeks of ten hours. A new action only gets its turn in week five.'),
    draw: { per: 10, open: 40, unit: L('uur', 'hours'), week: L('week', 'week'), openName: L('Open acties', 'Open actions'), newName: L('Nieuwe actie', 'New action') },
    parts: [
      P('Uren per week', 'Hours a week', 'Tel hoeveel uur mensen naast hun gewone werk hebben. Hier is dat samen tien uur per week.', 'Count the hours people have next to their normal work. Here that is ten a week together.'),
      P('Open acties', 'Open actions', 'Er staat al voor veertig uur werk op de lijst. Dat duurt vier weken.', 'There is already forty hours of work on the list. That takes four weeks.'),
      P('Nieuwe actie', 'New action', 'Die kan pas in week 5, tenzij de manager iets anders loslaat of opschuift.', 'It has to wait until week 5, unless the manager lets something else go or moves it back.'),
    ],
    work: L('Drie vrijwilligers van een buurthuis hebben elk één uur per week. Er staat al voor negen uur werk open. Een nieuwe poster maken kan dus pas na drie weken.', 'Three volunteers at a community centre each have one hour a week. Nine hours of work are already open. So making a new poster has to wait three weeks.'),
  },

  'perf.rhythm.calendar.proposal': {
    shape: 'rhythmwindow', own: true, by: OWN,
    name: L('Het besluit op tijd', 'The decision in time'),
    alt: L('Een maand als lijn. Tussen de dag van de cijfers en de uiterste dag ligt de ruimte om te beslissen, op twee manieren.', 'A month as a line. Between the day of the numbers and the latest day lies the room to decide, in two ways.'),
    draw: {
      ready: L('Cijfers klaar', 'Numbers ready'),
      last: L('Uiterste dag', 'Latest day'),
      early: L('te vroeg', 'too early'),
      here: L('Hier beslissen', 'Decide here'),
      late: L('te laat', 'too late'),
      ways: [L('Overleg verplaatsen', 'Move a meeting'), L('Bestaand overleg', 'Existing meeting')],
    },
    parts: [
      P('Hier beslissen', 'Decide here', 'Voordat de cijfers klaar zijn is het te vroeg. Na de uiterste dag is het te laat.', 'Before you have the numbers ready it is too early. After the latest day it is too late.'),
      P('Overleg verplaatsen', 'Move a meeting', 'Je schuift een overleg naar een dag die tussen die twee in ligt.', 'You move a meeting to a day that lies between those two.'),
      P('Bestaand overleg', 'Existing meeting', 'Je beslist in een overleg dat al op een goede dag valt. Dat kost meestal minder tijd.', 'You decide in a meeting that already falls on a good day. That usually takes less time.'),
    ],
    work: L('Een bioscoop moet elke maand vóór de 10e bestellen. De verkoopcijfers zijn er op de 3e, maar het teamoverleg is pas op de 15e. Dat schuift dus naar de 8e.', 'A cinema has to order before the 10th of each month. The sales figures are there on the 3rd, but the team meeting is only on the 15th. So it moves to the 8th.'),
  },

  'perf.rhythm.leadstart.first': {
    shape: 'rhythmopen', own: true, by: OWN,
    name: L('Je eerste zin', 'Your first sentence'),
    alt: L('Een tekstballon in drie stukken: de tijd, wat er nu gebeurt en een vraag. Bij het tweede stuk gaat je stem omlaag.', 'A speech bubble in three pieces: the time, what happens now and a question. At the second piece your voice goes down.'),
    draw: {
      pieces: [
        { name: L('De tijd', 'The time'), say: L('Goedemorgen, het is zeven uur', 'Good morning, it is seven') },
        { name: L('Wat er nu gebeurt', 'What happens now'), say: L('we beginnen met veiligheid', 'we start with safety') },
        { name: L('Een vraag', 'A question'), say: L('Is er iets gevaarlijk?', 'Is anything dangerous?') },
      ],
      voice: L('je stem omlaag', 'your voice down'),
    },
    parts: [
      P('De tijd', 'The time', 'Je noemt de tijd: “Goedemorgen, het is zeven uur”. Zo hoort iedereen dat het begonnen is.', 'You say the time: “Good morning, it is seven”. That way everyone hears that it has begun.'),
      P('Wat er nu gebeurt', 'What happens now', 'Breng je stem omlaag. Anders klinkt het alsof je om toestemming vraagt.', 'Bring your voice down. Otherwise it sounds as if you are asking permission.'),
      P('Een vraag', 'A question', 'Vraag meteen: “Is er iets gevaarlijk?” Dan praat het team en niet alleen jij.', 'Ask at once: “Is anything dangerous?” Then the team talks and not only you.'),
    ],
    work: L('Bij een hovenier zeg je tegen de late dienst: “Goedemiddag, het is kwart voor twee, we beginnen met veiligheid. Ligt er ergens iets in de weg?”', 'At a gardening firm you tell the late shift: “Good afternoon, it is quarter to two, we start with safety. Is anything lying in the way?”'),
  },

  'perf.rhythm.leadstart.silent': {
    shape: 'rhythmsilence', own: true, by: OWN,
    name: L('Als het stil blijft', 'When it stays silent'),
    alt: L('Een vraag aan de groep, dan vijf tellen stilte. Daarna vraag je één persoon iets kleins en ga je door.', 'A question to the group, then five counts of silence. After that you ask one person something small and move on.'),
    draw: {
      ask: L('Je stelt een vraag', 'You ask a question'),
      count: L('Tel rustig tot vijf', 'Count calmly to five'),
      one: L('Vraag één persoon bij naam iets kleins', 'Ask one person by name something small'),
      on: L('Bedank en ga door', 'Thank them and move on'),
    },
    parts: [
      P('Tel rustig tot vijf', 'Count calmly to five', 'Je stelt een vraag aan de groep en telt in je hoofd. Vaak begint er dan iemand.', 'You ask a question to the group and count in your head. Often someone starts then.'),
      P('Vraag één persoon bij naam iets kleins', 'Ask one person by name something small', 'Kies iets uit zijn of haar eigen werk. Vraag niet waarom iets nog niet af is.', 'Ask about their own work. Do not ask why something is not finished yet.'),
      P('Bedank en ga door', 'Thank them and move on', 'Doe dat ook als iemand “niks” zegt. Dat is een antwoord.', 'Do this even if someone says “nothing”. That is an answer.'),
    ],
    work: L('Bij een fietsverhuur vraag je wie er iets mist. Niemand zegt iets. Je telt tot vijf en vraagt dan: “Bo, hoe staat het met de kinderfietsen?”', 'At a bike rental shop you ask who is missing something. Nobody speaks. You count to five and then ask: “Bo, how are the children’s bikes coming along?”'),
  },

  'perf.rhythm.leadstart.long': {
    shape: 'rhythmpark', own: true, by: OWN,
    name: L('Een onderwerp parkeren', 'Parking a subject'),
    alt: L('Een onderwerp verlaat de kring en krijgt een eigen moment met twee mensen. Een dringend of gevaarlijk onderwerp gaat meteen naar twee mensen.', 'A subject leaves the circle and gets its own moment with two people. An urgent or dangerous one goes to two people at once.'),
    draw: {
      start: L('De start gaat door', 'The start goes on'),
      topic: L('onderwerp', 'subject'),
      moment: L('Een eigen moment', 'Its own moment'),
      urgent: L('Dringend of gevaarlijk', 'Urgent or dangerous'),
      now: L('Meteen', 'At once'),
    },
    parts: [
      P('Een eigen moment', 'Its own moment', 'Het onderwerp is belangrijk, maar niet voor iedereen. Je bespreekt het later met wie het aangaat.', 'The subject matters, but not to everyone. You discuss it later with the people it concerns.'),
      P('De start gaat door', 'The start goes on', 'De rest van de ploeg wacht niet en kan daarna aan het werk.', 'The rest of the team does not wait and can get to work afterwards.'),
      P('Dringend of gevaarlijk', 'Urgent or dangerous', 'Dit parkeer je niet. Wie nodig is, gaat er meteen heen.', 'You do not park this. Whoever is needed goes there at once.'),
    ],
    work: L('In een theater vertelt iemand uitgebreid over de kapotte koffiemachine. Hij en Sam praten daar om half tien over verder. De anderen gaan het decor opbouwen.', 'At a theatre someone tells a long story about the broken coffee machine. He and Sam will talk about it at half past nine. The others go and build the set.'),
  },

  'perf.rhythm.leadstart.close': {
    shape: 'rhythmaction', own: true, by: OWN,
    name: L('Wie, wat, wanneer', 'Who, what, when'),
    alt: L('Een goede actie vult drie vakken: wie, wat en wanneer. Bij “we kijken ernaar” blijft het derde vak leeg.', 'A good action fills three boxes: who, what and when. With “we will look into it” the third box stays empty.'),
    draw: {
      slots: [L('Wie', 'Who'), L('Wat', 'What'), L('Wanneer', 'When')],
      good: [L('Iris', 'Iris'), L('belt de eigenaar', 'calls the owner'), L('om twee uur', 'at two o’clock')],
      vague: [L('We', 'We'), L('kijken ernaar', 'will look into it')],
      no: L('dat is geen actie', 'that is not an action'),
    },
    parts: [
      P('Wie', 'Who', 'Je noemt één naam. Bij “we” voelt niemand zich aangesproken.', 'You say one name. With “we” nobody feels that it is up to them.'),
      P('Wat', 'What', 'Je noemt de klus zo dat je later kunt zien of hij gedaan is.', 'You name the job so that you can see later whether it was done.'),
      P('Wanneer', 'When', 'Je noemt een dag of een tijd. De volgende ochtend kom je erop terug.', 'You name a day or a time. The next morning you come back to it.'),
      P('We kijken ernaar', 'We will look into it', 'Er staat geen naam in en geen tijd, dus dat is geen actie.', 'It has no name and no time, so that is not an action.'),
    ],
    work: L('In een dierenkliniek sluit je de start af met: “Iris belt de eigenaar van de hond om twee uur.” Morgen vraag je of dat gelukt is.', 'At a vet clinic you close the start with: “Iris calls the owner of the dog at two o’clock.” Tomorrow you ask whether that worked out.'),
  },

  'perf.rhythm.triage.all': {
    shape: 'rhythmends', own: true, by: OWN,
    name: L('Niets omhoog, of alles', 'Nothing goes up, or everything'),
    alt: L('Twee teams met evenveel problemen. Bij het ene gaat niets naar de leidinggevende, bij het andere bijna alles.', 'Two teams with the same number of problems. In one nothing goes to the manager, in the other almost everything does.'),
    draw: {
      up: L('Leidinggevende', 'Manager'), team: L('Team', 'Team'),
      ends: [
        { head: L('Nooit iets omhoog', 'Nothing ever goes up'), maybe: L('Misschien hebben mensen het opgegeven', 'Maybe people have given up') },
        { head: L('Bijna alles omhoog', 'Almost everything'), maybe: L('Misschien mag het team te weinig', 'Maybe the team may do too little') },
      ],
    },
    parts: [
      P('Nooit iets omhoog', 'Nothing ever goes up', 'Misschien is er weinig aan de hand. Misschien hebben mensen het opgegeven of lossen ze het zelf op.', 'Maybe little is wrong. Maybe people have given up, or quietly solve things themselves.'),
      P('Bijna alles omhoog', 'Almost everything', 'Misschien mag het team te weinig zelf beslissen, of weet het niet wat het mag.', 'Maybe the team may do too little on its own, or does not know what it may decide.'),
      P('Wat je ermee doet', 'What you do with it', 'Je gaat kijken wat er speelt. Het is nog geen oordeel over het team of de leidinggevende.', 'You go and look what is going on. It is not yet a verdict on the team.'),
    ],
    work: L('Een ploeg in een theater meldt al weken niets. Toch houdt een bezem de nooddeur tegen. Je vraagt hoe lang dat al zo is.', 'A theatre crew has reported nothing for weeks. Yet a broom is holding the emergency door. You ask how long it has been like that.'),
  },

  'perf.rhythm.moreteams.same': {
    shape: 'rhythmspan', own: true, by: OWN,
    name: L('Wat gelijk is en wat eigen is', 'What is the same and what is not'),
    alt: L('Twee teams naast elkaar. Drie balken lopen over allebei: die zijn gelijk. De losse vakken vult elk team zelf in.', 'Two teams side by side. Three bars run across both: those are the same. Each team fills in the loose boxes itself.'),
    draw: {
      teams: [L('Keuken', 'Kitchen'), L('Bediening', 'Waiters')],
      same: [L('Vaste begintijd, 10 tot 15 minuten', 'Fixed start time, 10 to 15 minutes'), L('Dezelfde volgorde, veiligheid eerst', 'Same order, safety first'), L('Zo gaat een probleem omhoog', 'How a problem goes up')],
      own: [[L('telt borden', 'counts plates'), L('telt klachten', 'count complaints')], [L('de kok leidt', 'the cook leads'), L('de gastvrouw leidt', 'the hostess leads')]],
    },
    parts: [
      P('Vaste begintijd, 10 tot 15 minuten', 'Fixed start time, 10 to 15 minutes', 'Elk team kiest een eigen tijd en houdt zich daar elke dag aan.', 'Each team chooses its own time and keeps to it every day.'),
      P('Dezelfde volgorde, veiligheid eerst', 'Same order, safety first', 'Wie bij een ander team meekijkt, herkent de start meteen.', 'Whoever watches another team recognises the start at once.'),
      P('Zo gaat een probleem omhoog', 'How a problem goes up', 'Elk team brengt een probleem op dezelfde manier naar de leiding.', 'Each team takes a problem to management in the same way.'),
      P('De losse vakken', 'The loose boxes', 'Het team kiest zelf de cijfers, wie leidt en waar het bord hangt.', 'The team itself chooses the numbers, who leads and where the board hangs.'),
    ],
    work: L('In een restaurant beginnen beide teams met veiligheid. De keuken telt borden en de kok leidt. De bediening telt klachten en de gastvrouw leidt.', 'At a restaurant both teams start with safety. The kitchen counts plates and the cook leads. The waiters count complaints and the hostess leads.'),
  },

  'perf.rhythm.decidemonth.speeds': {
    shape: 'rhythmtrend', own: true, by: OWN,
    name: L('Op en neer, en toch omlaag', 'Up and down, yet falling'),
    alt: L('Een lijn van weekcijfers die op en neer gaat. De laatste week gaat omhoog, maar over maanden daalt het cijfer.', 'A line of weekly figures that goes up and down. The last week goes up, but over months the figure falls.'),
    draw: {
      values: [70, 78, 66, 74, 62, 72, 68, 60, 70, 56, 64, 58, 66, 52, 60, 48, 56],
      y: L('Opleveringen per week', 'Completions per week'),
      week: L('Deze week: omhoog', 'This week: up'),
      x: L('maanden', 'months'),
      trend: L('Over maanden: omlaag', 'Over months: down'),
    },
    parts: [
      P('Opleveringen per week', 'Completions per week', 'Elke stip is een week. De lijn gaat steeds op en neer.', 'Each dot is a week. The line keeps going up and down.'),
      P('Deze week: omhoog', 'This week: up', 'Wie alleen de laatste twee weken vergelijkt, denkt dat het beter gaat.', 'If you only compare the last two weeks, you think that things are getting better.'),
      P('Over maanden: omlaag', 'Over months: down', 'De stippellijn is de trend: de richting over meerdere maanden. Die loopt hier omlaag.', 'The dashed line is the trend: the direction over several months. Here it runs down.'),
    ],
    work: L('Een bibliotheek leent deze week meer boeken uit dan vorige week. Het team is blij. Pas over vijf maanden zie je dat het aantal langzaam zakt.', 'A library lends more books this week than last week. The team is pleased. Only over five months do you see that the number is slowly dropping.'),
  },

  'perf.rhythm.decidemonth.example': {
    shape: 'rhythmrun', own: true, by: OWN,
    name: L('Groene maand, rood jaar', 'Green month, red year'),
    alt: L('Boven elke maand apart: mei ligt twee boven plan. Onder alles sinds januari samen: na mei nog vier onder plan.', 'At the top each month on its own: May is two above plan. Below everything since January together: after May still four below.'),
    draw: {
      goal: L('Boven of onder een plan van 20', 'Above or below a plan of 20'), target: 20, actual: [17, 18, 21, 18, 22],
      month: L('Elke maand apart', 'Each month on its own'), year: L('Alles sinds januari', 'Everything since January'),
      green: L('groen', 'green'), red: L('rood', 'red'),
    },
    parts: [
      P('Elke maand apart', 'Each month on its own', 'Boven of onder een plan van 20: dat zie je aan de staaf. Mei is groen.', 'Above or below a plan of 20: the bar shows you which. May is green.'),
      P('Alles sinds januari', 'Everything since January', 'Hier tel je de maanden bij elkaar op. Het jaar tot nu toe is nog steeds rood.', 'Here you add up the months. The year to date is still red.'),
      P('Allebei waar', 'Both are true', 'Een goede maand haalt een achterstand niet altijd in. Kijk daarom naar allebei.', 'A good month does not always make up for falling behind. So look at both.'),
    ],
    work: L('Een schoenmaker wil 20 reparaties per maand doen. In mei waren het er 22, twee boven plan. Sinds januari zijn het er 96 van de 100: nog vier achter.', 'A shoe repairer wants to do 20 repairs a month. May had 22, two above plan. Since January it is 96 out of 100: still four behind.'),
  },

  'perf.rhythm.monthly.chart': {
    shape: 'rhythmbowl',
    name: L('De bowlingkaart', 'The bowling chart'),
    by: L('Uit hoshin kanri, genoemd naar het scoreblad bij bowlen. Wij tekenen één regel; een echte kaart heeft er meer.', 'From hoshin kanri, named after the bowling score sheet. We draw one row; a real chart has more.'),
    source: 'https://www.allaboutlean.com/bowler-chart-1/',
    alt: L('Twaalf maanden met plan en werkelijk. Januari en februari zijn rood, maart en april groen. Het jaar tot nu toe is rood.', 'Twelve months with plan and actual. January and February are red, March and April green. The year to date is red.'),
    draw: {
      goal: L('Doel: nieuwe leden per maand', 'Objective: new members a month'), target: 20, actual: [14, 17, 22, 23],
      plan: L('Plan', 'Plan'), real: L('Werkelijk', 'Actual'), ytd: L('Jaar tot nu toe', 'Year to date'), of: L('van', 'of'),
      red: L('rood: niet gehaald', 'red: missed'), green: L('groen: gehaald', 'green: met'),
    },
    parts: [
      P('Eén regel per doel', 'One row per objective', 'Doel: nieuwe leden per maand. Achter elk doel staan twaalf maanden.', 'Objective: new members a month. Behind each objective stand twelve months.'),
      P('Plan en werkelijk', 'Plan and actual', 'Per maand zie je wat je wilde halen en wat het werd.', 'For each month you see what you wanted to reach and what it became.'),
      P('Rood of groen', 'Red or green', 'Rood: niet gehaald. Groen: gehaald. Een leeg vak is een maand die nog komt.', 'Red: missed. Green: met. An empty box is a month still to come.'),
      P('Jaar tot nu toe', 'Year to date', 'Alles sinds januari samen, tegenover het plan tot nu toe.', 'Everything since January together, against the plan so far.'),
    ],
    work: L('Een sportschool wil 20 nieuwe leden per maand. April is groen met 23. Maar sinds januari zijn het er 76 van de 80, dus het jaar is nog rood.', 'A gym wants 20 new members a month. April is green with 23. But since January it is 76 of 80, so the year is still red.'),
  },

  'perf.rhythm.monthly.exceptions': {
    shape: 'rhythmsieve',
    name: L('Sturen op uitzonderingen', 'Management by exception'),
    by: L('Naar het uitzonderingsprincipe van Frederick Taylor (Shop Management, 1903). Hij wilde ook de opvallend goede uitzonderingen zien.', 'After Frederick Taylor’s exception principle (Shop Management, 1903). He wanted to see the especially good exceptions too.'),
    source: 'https://www.gutenberg.org/cache/epub/6464/pg6464.txt',
    alt: L('Vijf regels van een bord. De rode en de groene die te mooi lijkt worden besproken, de gewone groene slaat men over.', 'Five rows of a board. The red one and the green one that looks too good are discussed, the ordinary green ones are skipped.'),
    draw: {
      rows: ['green', 'red', 'green', 'odd', 'green'],
      red: L('rood', 'red'), green: L('groen', 'green'), odd: L('groen, maar te mooi', 'green, but too good'),
      talk: L('bespreken', 'discuss'), skip: L('overslaan', 'skip'),
    },
    parts: [
      P('Rood', 'Red', 'Het doel is niet gehaald. Deze regels ga je bespreken.', 'The target was missed. These are the rows you discuss.'),
      P('Groen, maar te mooi', 'Green, but too good', 'Het cijfer is ineens veel beter en niemand weet waarom. Misschien is er anders geteld.', 'The figure is suddenly much better and nobody knows why. Maybe it was counted differently.'),
      P('Groen', 'Green', 'Dit gaat zoals gepland. Je kunt het overslaan, zodat er tijd is voor de rest.', 'This is going as planned. You can skip it, so that there is time for the rest.'),
    ],
    work: L('Bij een fietsverhuur is de schoonmaaktijd ineens gehalveerd. Dat bespreek je toch. De nieuwe app blijkt de eerste fiets van de dag niet mee te tellen.', 'At a bike rental shop the cleaning time has suddenly halved. You discuss it anyway. It turns out that the new app leaves out the first bike of the day.'),
  },

  'perf.rhythm.monthly.signal': {
    shape: 'rhythmsignals', own: true, by: OWN,
    name: L('Wat zegt de grafiek?', 'What does the chart say?'),
    alt: L('Drie grafieken: vier punten is te weinig, twaalf punten binnen de grenzen is gewone schommeling, één punt erbuiten is een signaal.', 'Three charts: four points is too few, twelve points within the limits is normal variation, one point outside them is a signal.'),
    draw: {
      limits: [22, 80],
      charts: [
        { values: [56, 48, 60, 36], name: L('Nog te vroeg om te zeggen', 'Too early to tell'), note: L('te weinig punten', 'too few points') },
        { values: [48, 60, 41, 55, 37, 62, 50, 44, 66, 52, 38, 57], name: L('Gewone schommeling', 'Normal variation'), note: L('geen signaal', 'no signal') },
        { values: [52, 44, 58, 47, 61, 40, 55, 49, 63, 46, 90, 57], name: L('Een signaal', 'A signal'), note: L('zoek de oorzaak', 'find the cause') },
      ],
      limit: L('grenzen van de grafiek', 'limits of the chart'),
    },
    parts: [
      P('Nog te vroeg om te zeggen', 'Too early to tell', 'Er zijn te weinig punten. Spreek af wie blijft tellen en wanneer je weer kijkt.', 'There are too few points. Agree who keeps counting and when you look again.'),
      P('Gewone schommeling', 'Normal variation', 'Er is geen signaal. Zoek dus niet naar iets bijzonders in deze ene maand.', 'There is no signal. So do not look for something special in this one month.'),
      P('Een signaal', 'A signal', 'Een punt valt buiten de grenzen van de grafiek. Controleer eerst de telling en zoek de oorzaak.', 'A point lies outside the limits of the chart. Check the count and find the cause.'),
      P('Eerst nog dit', 'Before all this', 'Een ongeval zoek je altijd uit, ook zonder signaal in de grafiek.', 'An accident is always looked into, even without a signal in the chart.'),
    ],
    work: L('In een bouwmarkt is de wachttijd aan de kassa rood. In de grafiek liggen alle twintig weken binnen de grenzen. Het is dus gewone schommeling.', 'At a DIY store the waiting time at the till is red. In the chart all twenty weeks lie within the limits. So it is normal variation.'),
  },

  'perf.rhythm.monthly.counter': {
    shape: 'paperpage', own: true, source: 'https://www.lean.org/lexicon-terms/a3-report/',
    by: L('Verwant aan het A3-rapport van Toyota. Dit blad met zes vakken is onze eigen vereenvoudiging.', 'Related to Toyota’s A3 report. This page with six boxes is our own simplified version.'),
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
      P('Gat en oorzaak', 'Gap and cause', 'Je schrijft op hoe ver je van het plan zit en wat je al over de oorzaak weet.', 'You write down how far you are from the plan and what you already know about the cause.'),
      P('Actie', 'Action', 'Je noemt een klus die iemand echt kan doen, zoals elke week een herinnering sturen.', 'You name a job that someone can really do, such as sending a reminder every week.'),
      P('Eigenaar en datum', 'Owner and date', 'Er staat één naam bij en een dag waarop het klaar is.', 'It has one name and a day on which it is finished.'),
      P('Verwacht resultaat', 'Expected result', 'Je schrijft op welk cijfer je verwacht te zien als de actie werkt.', 'You write down which figure you expect to see if the action works.'),
    ],
    work: L('Een bibliotheek krijgt 30 boeken per week te laat terug, en wil er hooguit 10. Yara stuurt vanaf 1 mei een herinnering. Ze verwacht in juni onder de 10 te komen.', 'A library gets 30 books a week back late and wants 10 at most. Yara sends a reminder from 1 May. She expects to be below 10 in June.'),
  },

  'perf.rhythm.adjust.ways': {
    shape: 'rhythmways', own: true, by: OWN,
    name: L('Vier wegen halverwege het jaar', 'Four ways halfway through the year'),
    alt: L('Een lijn die in dit tempo onder het doel eindigt. Twee wegen tillen de lijn op, één noemt het lagere eindpunt, één verlaagt het doel.', 'A line that ends below the goal at this pace. Two ways lift the line, one names the lower end point, one lowers the goal.'),
    draw: {
      goal: L('Doel', 'Goal'), pace: L('In dit tempo', 'At this pace'), now: L('juni', 'June'),
      ways: [L('Anders werken', 'Work differently'), L('Mensen of geld', 'People or money'), L('Minder verwachten', 'Expect less'), L('Doel veranderen', 'Change the goal')],
    },
    parts: [
      P('Anders werken', 'Work differently', 'In dit tempo haal je het doel niet. Een andere aanpak kan de lijn omhoog brengen.', 'At this pace you do not reach the goal. Another approach can bring the line up.'),
      P('Mensen of geld', 'People or money', 'Ook extra mensen of geld van ander werk brengen de lijn omhoog.', 'Extra people or money from other work also bring the line up.'),
      P('Minder verwachten', 'Expect less', 'Het doel blijft staan. Je zegt openlijk dat je lager uitkomt.', 'The goal stays. You say openly that you will end up lower.'),
      P('Doel veranderen', 'Change the goal', 'Nu zakt het doel zelf. Dat gebeurt nooit stil.', 'Now the goal itself comes down. That never happens quietly.'),
    ],
    work: L('Een voetbalclub wil dit jaar 60 nieuwe jeugdleden en heeft er in juni 20. De club begint met proeflessen en zegt alvast dat ze op 45 rekent.', 'A football club wants 60 new junior members this year and has 20 in June. The club starts trial lessons and already says that it expects 45.'),
  },

  'perf.rhythm.adjust.change': {
    shape: 'rhythmrevise', own: true, by: OWN,
    name: L('Een doel openlijk wijzigen', 'Changing a goal openly'),
    alt: L('De lijn van het oude doel loopt gestippeld door. Halverwege begint het nieuwe doel, lager, met de reden en de datum erbij.', 'The line of the old goal runs on as a dashed line. Halfway the new goal begins, lower, with the reason and the date.'),
    draw: { oldName: L('Oud doel', 'Old goal'), was: 50, newName: L('Nieuw doel', 'New goal'), now: 40, why: L('Reden en datum', 'Reason and date'), x: L('het jaar', 'the year') },
    parts: [
      P('Oud doel', 'Old goal', 'Het oude getal blijft zichtbaar. Zo kan iedereen zien dat er iets is veranderd.', 'The old number stays visible. That way everyone can see that something changed.'),
      P('Reden en datum', 'Reason and date', 'Bijvoorbeeld: een leverancier is omgevallen. Dat het doel zwaar is, is geen goede reden.', 'For example: a supplier has gone bankrupt. That the goal is hard is not a good reason.'),
      P('Nieuw doel', 'New goal', 'Alleen wie het doel stelde, of er nu over gaat, wijzigt het. Jij dus niet.', 'Only whoever set the goal, or is in charge of it now, changes it. So you do not.'),
    ],
    work: L('Een camping wil dit jaar 50 nieuwe plaatsen. In juli verbiedt de gemeente bouwen bij het water. De eigenaar maakt er 40 van en schrijft erbij waarom.', 'A campsite wants 50 new pitches this year. In July the council bans building by the water. The owner makes it 40 and writes down why.'),
  },

  'perf.rhythm.adjust.shift': {
    shape: 'rhythmshift', own: true, by: OWN,
    name: L('Wat een verschuiving kost', 'What a move costs'),
    alt: L('Twee mensen gaan van de ene ploeg naar de andere. Links blijft werk liggen, rechts levert het iets op.', 'Two people go from one crew to another. On the left work is left undone, on the right it brings something.'),
    draw: { from: L('Hier gaan ze weg', 'They leave here'), to: L('Hier helpen ze', 'They help here'), lies: L('Wat blijft liggen', 'What is left undone'), until: L('en tot wanneer', 'and until when'), gain: L('Wat het oplevert', 'What it brings') },
    parts: [
      P('Hier helpen ze', 'They help here', 'Je schat eerlijk wat het oplevert, bijvoorbeeld dat het werk een week eerder klaar is.', 'You estimate honestly what it brings, for example that the work is finished a week earlier.'),
      P('Hier gaan ze weg', 'They leave here', 'Je zegt eerlijk wat blijft liggen en tot wanneer. Veiligheidskeuringen gaan altijd door.', 'You say what is left undone and until when. Safety inspections always go on.'),
      P('Wie gaat erover?', 'Who is in charge?', 'Je noemt wie over deze mensen of dit geld gaat. Die moet het ermee eens zijn.', 'You name who is in charge of these people or this money. That person has to agree.'),
    ],
    work: L('Een school laat de conciërge twee weken helpen bij de verhuizing. Die is dan een week eerder klaar. Het schilderwerk wacht tot mei. De directeur vindt het goed.', 'A school has the caretaker help with the move for two weeks. It is then finished a week earlier. The painting waits until May. The head agrees.'),
  },

  'perf.rhythm.quarter.again': {
    shape: 'rhythmback', own: true, by: OWN,
    name: L('Zouden we het weer doen?', 'Would we do it again?'),
    alt: L('De vraag wijst terug naar wat toen bekend was, niet naar hoe het afliep. Daaronder vier mogelijke antwoorden.', 'The question points back to what was known then, not to how it turned out. Below it are four possible answers.'),
    draw: {
      line: [L('Toen bekend', 'Known then'), L('Besluit', 'Decision'), L('Tot nu toe', 'So far')],
      ask: L('Zouden we dit weer zo besluiten?', 'Would we decide this again like this?'),
      answers: [L('Ja', 'Yes'), L('Nee', 'No'), L('Ja, maar anders', 'Yes, but differently'), L('Nog niet te zeggen', 'Too early to say')],
    },
    parts: [
      P('Toen bekend', 'Known then', '“Zouden we dit weer zo besluiten?” Kijk naar wat jullie op die dag wisten.', '“Would we decide this again like this?” Look at what you knew on the day itself.'),
      P('Tot nu toe', 'So far', 'Hoe het afliep, zegt weinig over het besluit. Ook een goed besluit kan slecht aflopen.', 'How it turned out says little about the decision. A good decision can turn out badly too.'),
      P('Ja, maar anders', 'Yes, but differently', 'De richting was goed, maar toen al had je iets anders moeten doen.', 'The direction was right, but even then you should have done something differently.'),
      P('Nog niet te zeggen', 'Too early to say', 'Dat mag, als je erbij zet op welke datum je weer kijkt.', 'That is fine, if you add the date on which you look again.'),
    ],
    work: L('Een strandtent kocht in april extra stoelen, omdat het elke zomer vol zat. Daarna regende het zes weken. Toch zegt de eigenaar: “Ja, dat doen we weer.”', 'A beach café bought extra chairs in April, because it was full every summer. Then it rained for six weeks. Still the owner says: “Yes, we would do that again.”'),
  },
};
