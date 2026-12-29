// Model cards of perf.goals: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');
const own = { own: true, by: OWN };
const SMART = 'https://en.wikipedia.org/wiki/SMART_criteria';
const GOALSET = { by: L('Naar de doelzettingstheorie van Edwin Locke en Gary Latham (overzicht 2002)', 'After the goal-setting theory of Edwin Locke and Gary Latham (review 2002)'), source: 'https://en.wikipedia.org/wiki/Goal_setting' };

export default {
  'perf.goals.smart.what': {
    shape: 'letterrows',
    name: L('SMART', 'SMART'),
    by: L('George Doran, 1981', 'George Doran, 1981'),
    source: SMART,
    alt: L('Vijf rijen onder elkaar, een letter per rij: S, M, A, R en T, met het Engelse woord en de betekenis.', 'Five rows, one letter each: S, M, A, R and T, with the word and what it means.'),
    draw: {
      rows: [
        { letter: 'S', word: L('Specific', 'Specific'), means: L('specifiek', 'clear and precise') },
        { letter: 'M', word: L('Measurable', 'Measurable'), means: L('meetbaar', 'you can measure it') },
        { letter: 'A', word: L('Assignable', 'Assignable'), means: L('toewijsbaar', 'someone will do it') },
        { letter: 'R', word: L('Realistic', 'Realistic'), means: L('realistisch', 'it can be done') },
        { letter: 'T', word: L('Time-related', 'Time-related'), means: L('tijdgebonden', 'there is a date') },
      ],
    },
    parts: [
      [L('Wat je ermee toetst', 'What it checks'), L('Of je later kunt nakijken of het gelukt is.', 'Whether you can later check that it worked.')],
      [L('Specifiek en meetbaar', 'Clear and measurable'), L('S en M: specifiek en meetbaar.', 'S and M: clear and precise, and you can measure it.')],
      [L('De A, R en T', 'A, R and T'), L('Toewijsbaar, realistisch en tijdgebonden.', 'A: someone will do it. R: it can be done. T: there is a date.')],
      [L('Latere versies', 'Later versions'), L('Achievable (haalbaar) in plaats van Assignable, en vaak Relevant.', 'Achievable instead of Assignable, and often Relevant.')],
    ],
    work: L('“De chef van de kantine verlaagt het weggegooide brood voor 1 mei van 12 naar 6 broden per week.” Loop de vijf letters na.', '“The canteen chef cuts the bread thrown away from 12 to 6 loaves a week before 1 May.” Check the five letters.'),
  },

  'perf.goals.smart.words': {
    shape: 'goalchart',
    name: L('Vier woorden in één grafiek', 'Four words in one chart'),
    ...own,
    alt: L('Grafiek: bovenaan het doel in woorden, een dalende lijn (de KPI), een streeplijn als streefwaarde en een vlag bij de deadline.', 'Chart: the goal in words on top, a falling line (the KPI), a dashed line as the target and a flag at the deadline.'),
    draw: { goal: L('minder klachten', 'fewer complaints'), kpi: L('KPI', 'KPI'), target: L('streefwaarde', 'target'), deadline: L('deadline', 'deadline'), values: [92, 80, 84, 70, 62], aim: 34 },
    parts: [
      [L('Doel', 'Goal'), L('Wat je wilt en waarom, in woorden.', 'What you want and why, in words.')],
      [L('KPI', 'KPI'), L('Het cijfer dat het laat zien.', 'The figure that shows it.')],
      [L('Streefwaarde', 'Target'), L('Het niveau waar je op mikt, vaak de groene lijn op een bord.', 'The level you aim at, often the green line on a board.')],
      [L('Deadline', 'Deadline'), L('Wanneer het er moet zijn.', 'When it has to be there.')],
    ],
    work: L('Bij een bezorgdienst: minder klachten (doel), pakjes te laat (KPI), 2 procent (streefwaarde), 1 oktober (deadline).', 'At a parcel service: fewer complaints (goal), late parcels (KPI), 2 percent (target), 1 October (deadline).'),
  },

  'perf.goals.smart.stronger': {
    shape: 'blocks',
    name: L('Een SMART-doel sterker maken', 'Making a SMART goal stronger'),
    ...own,
    alt: L('Bovenaan de streefwaarde, eronder drie toevoegingen: eerste acties, een bewaker en wat je niet doet.', 'The target on top, three additions below: first actions, a guard and what you will not do.'),
    draw: {
      note: L('voeg drie toe', 'add three'),
      top: L('SMART-doel', 'SMART goal'),
      points: [L('Eerste acties', 'First actions'), L('Bewaker', 'Guard'), L('Niet doen', 'Not doing')],
      under: [L('wat morgen begint', 'starts tomorrow'), L('mag niet zakken', 'may not drop'), L('tijd vrij', 'time free')],
    },
    parts: [
      [L('Eerste acties', 'First actions'), L('Wat morgen begint. Zonder acties verandert er maandag niets.', 'What starts tomorrow. Without actions nothing changes on Monday.')],
      [L('Bewaker', 'Guard'), L('Een gekoppelde indicator: die mag niet zakken. Voeg drie toe: acties, bewaker, niet doen.', 'A linked indicator that may not drop. Add three: actions, guard, not doing.')],
      [L('Niet doen', 'Not doing'), L('Zo houd je tijd vrij voor wat ook moet gebeuren.', 'That keeps time free for what else must happen.')],
    ],
    work: L('Bakkerij: minder mislukte broden. Eerste actie: deegtemperatuur noteren. Bewaker: het aantal broden per ochtend. Niet doen: nieuwe recepten.', 'Bakery: fewer failed loaves. First action: note the dough temperature. Guard: loaves baked each morning. Not doing: new recipes.'),
  },

  'perf.goals.targets.works': {
    shape: 'supports',
    name: L('Waar een moeilijk doel op rust', 'What a hard goal rests on'),
    ...GOALSET,
    alt: L('Een specifiek, moeilijk doel op drie pijlers: acceptatie, vaardigheden en feedback. Erboven: betere prestaties.', 'A specific, hard goal on three pillars: acceptance, skills and feedback. Above it: better performance.'),
    draw: {
      result: L('betere prestaties', 'better performance'),
      goal: L('moeilijk doel', 'hard goal'),
      pillars: [L('acceptatie', 'acceptance'), L('vaardigheden', 'skills'), L('feedback', 'feedback')],
      note: L('alle drie nodig', 'all three needed'),
    },
    parts: [
      [L('Acceptatie', 'Acceptance'), L('Mensen vinden het moeilijk doel de moeite waard en haalbaar.', 'People find the hard goal worth it and within reach.')],
      [L('Vaardigheden', 'Skills'), L('Ze kunnen wat het doel vraagt.', 'They can do what the goal asks.')],
      [L('Feedback', 'Feedback'), L('Ze zien hoe ver ze zijn. Alle drie nodig.', 'They see how far they are. All three needed.')],
      [L('Te moeilijk', 'Too hard'), L('Mensen haken af, of maken het resultaat mooier dan het is.', 'People give up, or make the result look better than it is.')],
    ],
    work: L('Een koorleider wil een lastig stuk in zes weken. De zangers willen het, kunnen noten lezen en horen elke week een opname.', 'A choir leader wants a hard piece in six weeks. The singers want it, can read music and hear a recording every week.'),
  },

  'perf.goals.targets.baseline': {
    shape: 'weeks',
    name: L('Vanaf de baseline', 'From the baseline'),
    ...own,
    alt: L('Weekcijfers als punten met de baseline als lijn en de drie beste weken gemarkeerd.', 'Weekly figures as dots, the baseline as a line and the three best weeks marked.'),
    draw: {
      y: L('reistijd', 'travel time'), x: L('weken', 'weeks'), min: 0, max: 60, mark: 'best', low: true,
      values: [42, 38, 44, 33, 41, 35, 45, 32],
      lines: [{ at: 'mean', kind: 'mean' }, { at: 27, kind: 'aim' }],
      keys: [{ sign: 'line', label: L('baseline', 'baseline') }, { sign: 'dot', label: L('beste weken', 'best weeks') }, { sign: 'aim', label: L('voorbij alles', 'beyond all') }],
    },
    parts: [
      [L('Baseline', 'Baseline'), L('Het huidige niveau, gemeten over de laatste weken.', 'The current level, measured over recent weeks.')],
      [L('Beste weken', 'Best weeks'), L('Vraag wat toen anders ging. Daar ligt een geloofwaardig doel.', 'Ask what was different then. A credible goal lies there.')],
      [L('Voorbij alles', 'Beyond all'), L('Een niveau dat nooit gehaald is, vraagt om een andere werkwijze.', 'A level never reached asks for a new way of working.')],
    ],
    work: L('Je reistijd naar de sportschool is gemiddeld 39 minuten. Je beste weken: 33, met de fiets klaar bij de deur.', 'Your travel time to the gym averages 39 minutes. Your best weeks: 33, with the bike ready at the door.'),
  },

  'perf.goals.targets.range': {
    shape: 'weeks',
    name: L('Bandbreedte en actiegrens', 'Range and action limit'),
    ...own,
    alt: L('Weekcijfers die schommelen binnen een band met een mikpunt; lager ligt de actiegrens.', 'Weekly figures varying inside a band with an aim; lower down the action limit.'),
    draw: {
      y: L('procent', 'percent'), x: L('weken', 'weeks'), min: 70, max: 95, mark: 'none',
      values: [84, 86, 83, 87, 85, 84, 78, 86],
      band: { from: 83, to: 87 },
      lines: [{ at: 85, kind: 'aim' }, { at: 80, kind: 'stop' }],
      keys: [{ sign: 'band', label: L('bandbreedte', 'range') }, { sign: 'aim', label: L('mikpunt', 'aim') }, { sign: 'stop', label: L('actiegrens', 'action limit') }],
    },
    parts: [
      [L('Bandbreedte', 'Range'), L('Binnen de band is het een gewone week: niet vieren, niet zuchten.', 'Inside the band it is an ordinary week: no cheering, no sighing.')],
      [L('Mikpunt', 'Aim'), L('Het midden waar je naartoe werkt.', 'The middle you work towards.')],
      [L('Actiegrens', 'Action limit'), L('Daaronder stop je en zoek je een oorzaak.', 'Below it you stop and look for a cause.')],
    ],
    work: L('Een bibliotheek zet boeken terug: tussen 83 en 87 procent dezelfde dag is prima. Onder 80 kijkt ze wat er haperde.', 'A library reshelves books: between 83 and 87 percent the same day is fine. Below 80 it looks at what got stuck.'),
  },

  'perf.goals.stretch.learning': {
    shape: 'yesno',
    name: L('Prestatiedoel of leerdoel', 'Performance or learning goal'),
    by: L('Advies naar Gerard Seijts en Gary Latham, 2005', 'Advice after Gerard Seijts and Gary Latham, 2005'),
    source: 'https://wku.edu/cebs/doctorate/documents/readings/seijts_latham_2005_learning_vs_performance_goals.pdf',
    alt: L('Eén vraag: weet het team hoe het moet? Ja leidt naar een prestatiedoel, nee naar een leerdoel.', 'One question: does the team know how? Yes leads to a performance goal, no to a learning goal.'),
    draw: {
      question: L('aanpak bekend?', 'method known?'),
      ways: [
        { say: L('ja', 'yes'), name: L('Prestatiedoel', 'Performance goal'), example: L('noemt de uitkomst: 40 orders per uur', 'names the outcome: 40 orders an hour') },
        { say: L('nee', 'no'), name: L('Leerdoel', 'Learning goal'), example: L('noemt wat je wilt ontdekken', 'names what to find out') },
      ],
    },
    parts: [
      [L('Prestatiedoel', 'Performance goal'), L('Aanpak bekend? Ja: past als het om inzet en aandacht gaat.', 'Method known? Yes: fits when it is about effort and attention.')],
      [L('Leerdoel', 'Learning goal'), L('Past bij een nieuwe of ingewikkelde taak; zegt wat je wilt ontdekken.', 'A new or complex task: it names what to find out.')],
      [L('Overschakelen', 'Switching'), L('Spreek af wanneer je overgaat, bijvoorbeeld als de aanpak gekozen is.', 'Agree when you switch, for instance once the method is chosen.')],
    ],
    work: L('Een kok leert een nieuw gerecht: eerst uitzoeken hoe de saus niet schift. Daarna pas: binnen twintig minuten op tafel.', 'A cook learns a new dish: first find out how the sauce does not split. Only then: on the table within twenty minutes.'),
  },

  'perf.goals.stretch.fit': {
    shape: 'quad',
    name: L('Wie een stretchdoel kan dragen', 'Who can carry a stretch goal'),
    by: L('Naar Sim Sitkin en collega’s, 2011', 'After Sim Sitkin and colleagues, 2011'),
    source: 'https://scholars.duke.edu/publication/798525',
    alt: L('Vier vakken: recent succes omhoog, reserve naar rechts. Rechtsboven kan het dragen; linksonder grijpt er vaak naar.', 'Four boxes: recent success upwards, spare capacity to the right. Top right can carry it; bottom left often grabs for it.'),
    draw: {
      y: L('Recent succes', 'Recent success'), x: L('Reserve', 'Spare capacity'), on: 1,
      cells: [L('gewoon doel', 'ordinary goal'), L('kan het dragen', 'can carry it'), L('grijpt ernaar', 'grabs for it'), L('gewoon doel', 'ordinary goal')],
    },
    parts: [
      [L('Kan het dragen', 'Can carry it'), L('Recent succes en reserve in mensen en geld. Toch kiest zo’n organisatie het weinig.', 'Recent success and spare capacity: people and money. Yet such an organisation rarely picks it.')],
      [L('Grijpt ernaar', 'Grabs for it'), L('Wie het moeilijk heeft, kiest het het vaakst en loopt het meeste risico.', 'Whoever is struggling picks it most often and runs the most risk.')],
      [L('Gewoon doel', 'Ordinary goal'), L('Ook bij één keer nee: stel een gewoon doel of een leerdoel voor.', 'With even one no, propose an ordinary goal or a learning goal.')],
      [L('Mogen missen', 'Room to miss'), L('Vraag ook of het team mag experimenteren en onderweg mag missen.', 'Also ask whether the team may experiment and miss along the way.')],
    ],
    work: L('Een sportclub met volle kas en goed seizoen durft het niet. Een club die bijna omvalt, roept: kampioen worden.', 'A club with money and a good season does not dare. A club about to fold shouts: win the league.'),
  },

  'perf.goals.stretch.team': {
    shape: 'aims',
    name: L('Eigen cijfer of eigen bijdrage', 'Own figure or own contribution'),
    by: L('Naar onderzoek van Ad Kleingeld en collega’s, 2011', 'After research by Ad Kleingeld and colleagues, 2011'),
    source: 'https://doi.org/10.1037/a0024315',
    alt: L('Boven vier mensen met elk een eigen vlag, onder vier mensen die naar één vlag wijzen.', 'Above, four people each with their own flag; below, four people pointing at one flag.'),
    draw: { panels: [{ name: L('eigen resultaat', 'own result') }, { name: L('eigen bijdrage', 'own contribution') }] },
    parts: [
      [L('Eigen resultaat', 'Own result'), L('Ieder redt zijn eigen cijfer; dat schaadde het groepsresultaat.', 'Each saves their own figure; that hurt the group’s result.')],
      [L('Eigen bijdrage', 'Own contribution'), L('Gericht op wat je aan de groep toevoegt: dat hielp juist.', 'Aimed at what you add to the group: that helped.')],
      [L('Alleen werk', 'Solo work'), L('Dan kan een eigen doel, zolang het het teamdoel niet tegenwerkt.', 'Then an own goal is fine, if it does not work against the team goal.')],
    ],
    work: L('In een keuken: “mijn gerechten eerst” laat de afwas liggen. “Ik houd de doorgang vrij” helpt iedereen.', 'In a kitchen: “my dishes first” leaves the washing up. “I keep the pass clear” helps everyone.'),
  },

  'perf.goals.deming.system': {
    shape: 'weeks',
    name: L('Stabiel proces, doel op het gemiddelde', 'Stable process, goal at the average'),
    by: L('Naar de redenering van W. Edwards Deming, 1986', 'After the reasoning of W. Edwards Deming, 1986'),
    source: 'https://en.wikipedia.org/wiki/W._Edwards_Deming',
    alt: L('Weekcijfers rond een gemiddelde; de punten onder het gemiddelde zijn gekleurd, ongeveer de helft.', 'Weekly figures around an average; the dots below it are coloured, about half.'),
    draw: {
      y: L('resultaat', 'result'), x: L('weken', 'weeks'), min: 0, max: 100, mark: 'below',
      values: [62, 48, 58, 45, 66, 47, 57, 44, 61, 52],
      lines: [{ at: 'mean', kind: 'aim' }],
      keys: [{ sign: 'aim', label: L('doel op het gemiddelde', 'target at the average') }, { sign: 'dot', label: L('rode week', 'red week') }],
    },
    parts: [
      [L('Stabiel proces', 'Stable process'), L('Resultaten schommelen rond een vast gemiddelde.', 'Results vary around a fixed average.')],
      [L('Doel op het gemiddelde', 'Target at the average'), L('Dan valt ongeveer de helft van de weken er vanzelf onder.', 'Then about half of the weeks fall below it by themselves.')],
      [L('Rode week', 'Red week'), L('Elke rode week leidt tot uitleg van ruis.', 'Every red week brings an explanation of noise.')],
      [L('Met welke methode?', 'By what method?'), L('Een doel zonder methode verandert de druk, niet het resultaat.', 'A goal without a method changes the pressure, not the result.')],
    ],
    work: L('Gooi twintig keer twee dobbelstenen en leg de norm op 7. Een deel valt eronder, hoe hard je ook je best doet.', 'Throw two dice twenty times and set the bar at 7. Some throws fall below it, however hard you try.'),
  },

  'perf.goals.deming.ways': {
    shape: 'blocks',
    name: L('Drie manieren om een doel te halen', 'Three ways to hit a goal'),
    by: L('Brian Joiner, Fourth Generation Management (1994)', 'Brian Joiner, Fourth Generation Management (1994)'),
    source: 'https://deming.org/distorting-the-system-distorting-the-data-or-improving-the-system/',
    alt: L('Een doel halen splitst in drie: het systeem verbeteren, het systeem vervormen of de data vervormen.', 'Hitting a goal splits in three: improve the system, distort the system or distort the data.'),
    draw: {
      note: L('drie manieren', 'three ways'),
      top: L('het doel halen', 'hitting the goal'),
      points: [L('systeem verbeteren', 'improve the system'), L('systeem vervormen', 'distort the system'), L('data vervormen', 'distort the data')],
      under: [L('helpt', 'helps'), L('schade elders', 'harm elsewhere'), L('alleen cijfer', 'figure only')],
    },
    parts: [
      [L('Systeem verbeteren', 'Improve the system'), L('Alleen dit helpt, en het vraagt een methode. Drie manieren, één goede.', 'Only this helps, and it needs a method. Three ways, one good one.')],
      [L('Systeem vervormen', 'Distort the system'), L('Het cijfer klopt, maar er ontstaat schade elders.', 'The figure looks right, but it does harm elsewhere.')],
      [L('Data vervormen', 'Distort the data'), L('Alleen cijfer verandert: de telling verschuift, het werk niet.', 'Figure only: the counting shifts, the work does not.')],
      [L('Teken', 'Sign'), L('Maand na maand precies het doel halen wijst sterk op vervormde data.', 'Hitting the goal exactly month after month strongly suggests distorted data.')],
    ],
    work: L('Je wilt elke week 30 kilometer op de teller. Meer fietsen helpt. Rondjes voor de deur, of de teller bijstellen, niet.', 'You want 30 kilometres a week on the counter. Riding more helps. Loops at your door, or editing the counter, do not.'),
  },

  'perf.goals.linesight.example': {
    shape: 'whyhow',
    name: L('Een cascade in twee richtingen', 'A cascade both ways'),
    ...own,
    alt: L('Vier niveaus onder elkaar: fabriek, afdeling, team en teamlid. Links omlaag “hoe”, rechts omhoog “waarom”.', 'Four levels: plant, department, team and member. Down on the left “how”, up on the right “why”.'),
    draw: { how: L('hoe?', 'how?'), why: L('waarom?', 'why?'), levels: [L('fabrieksdoel', 'plant goal'), L('afdelingsdoel', 'department goal'), L('teamdoel', 'team goal'), L('jouw werk', 'your work')] },
    parts: [
      [L('Omlaag: hoe?', 'Down: how?'), L('Hoe komen we aan het doel erboven?', 'How do we reach the goal above?')],
      [L('Omhoog: waarom?', 'Up: why?'), L('Waarom doen we dit?', 'Why are we doing this?')],
      [L('Zichtlijn', 'Line of sight'), L('Je kunt zeggen wat jouw werk met het teamdoel en het fabrieksdoel doet.', 'You can say what your work does to the team goal and the plant goal.')],
      [L('Niveaus', 'Levels'), L('Fabrieksdoel, afdelingsdoel, teamdoel, jouw werk.', 'Plant goal, department goal, team goal, your work.')],
    ],
    work: L('Festival: meer bezoekers blij (festival), korte rij (barteam), op tijd ijs bestellen (jij). Lees het ook omhoog.', 'Festival: happier visitors (festival), short queue (bar team), order ice in time (you). Read it upwards too.'),
  },

  'perf.goals.translate.control': {
    shape: 'rings',
    name: L('Grip, invloed, niet bij', 'Control, influence, out of reach'),
    by: L('Naar de cirkels van Stephen Covey (1989)', 'After Stephen Covey’s circles (1989)'),
    source: 'https://en.wikipedia.org/wiki/The_7_Habits_of_Highly_Effective_People',
    alt: L('Drie ringen: in de kern wat het team zelf verandert, daaromheen wat het beïnvloedt, buiten wat het niet kan.', 'Three rings: at the core what the team changes itself, around it what it influences, outside what it cannot.'),
    draw: { rings: [L('zelf doen', 'our own'), L('beïnvloeden', 'influence'), L('niet bij', 'out of reach')] },
    parts: [
      [L('Zelf doen', 'Our own'), L('Wat het team zelf verandert. Hier komt het teamdoel op.', 'What the team changes itself. The team goal goes here.')],
      [L('Beïnvloeden', 'Influence'), L('Wat met hulp van anderen kan.', 'What it can shift with help from others.')],
      [L('Niet bij', 'Out of reach'), L('Waar het team niets aan kan doen.', 'What the team can do nothing about.')],
    ],
    work: L('Een wedstrijdteam: zelf trainen, met de gemeente praten over een lamp bij het veld, niets doen aan het weer.', 'A football side: train itself, talk to the council about a floodlight, do nothing about the weather.'),
  },

  'perf.goals.translate.means': {
    shape: 'rollup',
    name: L('Optellen: dekt het?', 'Add it up: is it covered?'),
    ...own,
    alt: L('Het doel erboven als balk, de teamdoelen eronder op dezelfde schaal en het ongedekte stuk gestreept.', 'The goal above as a bar, the team goals under it on the same scale and the uncovered piece dashed.'),
    draw: {
      unit: L('uur', 'hours'), goal: { name: L('doel erboven', 'goal above'), n: 10 },
      teams: L('toegezegd', 'promised'),
      parts: [{ name: L('team 1', 'team 1'), n: 4 }, { name: L('team 2', 'team 2'), n: 3 }],
      gap: L('niet gedekt', 'not covered'),
    },
    parts: [
      [L('Optellen', 'Add up'), L('Zijn alle teamdoelen gehaald, dan ook het doel erboven? Tel wat is toegezegd.', 'If all team goals are met, is the goal above too? Add what was promised.')],
      [L('Niet gedekt', 'Not covered'), L('Een tekort betekent dat iets niet belegd is. Noem wie dat stuk zet.', 'A shortfall means something has no owner. Name who takes it on.')],
      [L('Middelen', 'Means'), L('Vraag ook: hoe ga je er komen? Zonder antwoord is het een wens.', 'Also ask: how will you get there? Without an answer it is a wish.')],
    ],
    work: L('Een vereniging wil 10 uur minder werk per week. Team 1 belooft 4, team 2 belooft 3. Wie neemt de laatste 3?', 'A club wants 10 hours less work a week. Team 1 promises 4, team 2 promises 3. Who takes the last 3?'),
  },

  'perf.goals.hoshin.breakthrough': {
    shape: 'stepline',
    name: L('Doorbraak of dagelijks werk', 'Breakthrough or daily work'),
    by: L('Onderscheid uit hoshin kanri (Japan)', 'A split from hoshin kanri (Japan)'),
    source: 'https://en.wikipedia.org/wiki/Hoshin_Kanri',
    alt: L('Boven een lijn die rond de standaard blijft, onder een lijn die een trede omhoog gaat.', 'Above, a line staying around the standard; below, a line that takes a step up.'),
    draw: {
      hold: L('Dagelijkse sturing', 'Daily management'), holdNote: L('standaard houden', 'keep at standard'),
      leap: L('Doorbraak', 'Breakthrough'), leapNote: L('dit jaar echt anders', 'a real change'),
    },
    parts: [
      [L('Dagelijkse sturing', 'Daily management'), L('Gewoon werk: standaard houden. Vraagt een vaste werkwijze.', 'Ordinary work: keep at standard. Needs a fixed way of working.')],
      [L('Doorbraak', 'Breakthrough'), L('Iets dat dit jaar echt anders moet: een real change, een nieuwe werkwijze.', 'Something that must be a real change this year: a new way of working.')],
      [L('De vraag', 'The question'), L('Vraagt dit doel een nieuwe werkwijze, of alleen een vaste?', 'Does this goal need a new way of working, or only a fixed one?')],
    ],
    work: L('Elke dag de winkel schoon: dagelijkse sturing. Dit jaar ook online gaan verkopen: een doorbraak.', 'A clean shop every day: daily management. Starting to sell online this year: a breakthrough.'),
  },

  'perf.goals.hoshin.means': {
    shape: 'handdown',
    name: L('Middel wordt doel', 'The means becomes a goal'),
    by: L('Uit hoshin kanri (Japan)', 'From hoshin kanri (Japan)'),
    source: 'https://en.wikipedia.org/wiki/Hoshin_Kanri',
    alt: L('Drie niveaus: links het doel, rechts het middel. Het middel van een niveau wordt het doel van het niveau eronder.', 'Three levels: goal on the left, means on the right. One level’s means becomes the next level’s goal.'),
    draw: {
      levels: [
        { who: L('de vereniging', 'the club'), goal: L('meer leden', 'more members'), means: L('betere trainingen', 'better training') },
        { who: L('de trainersgroep', 'the coaches'), goal: L('betere trainingen', 'better training'), means: L('vaste opbouw', 'fixed warm-up') },
        { who: L('jeugdteam', 'youth side'), goal: L('vaste opbouw', 'fixed warm-up'), means: L('kaart per training', 'card per session') },
      ],
    },
    parts: [
      [L('Doel', 'Goal'), L('De vereniging: meer leden. De trainersgroep: betere trainingen. Jeugdteam: vaste opbouw.', 'The club: more members. The coaches: better training. Youth side: fixed warm-up.')],
      [L('Middel', 'Means'), L('Betere trainingen, vaste opbouw, kaart per training: elk wordt een doel lager.', 'Better training, fixed warm-up, card per session: each becomes a goal below.')],
      [L('De vraag', 'The question'), L('Wat betekent dit voor ons, en met welke middelen komen we er?', 'What does this mean for us, and by what means do we get there?')],
    ],
    work: L('Lees van boven naar beneden: elk niveau vraagt wat het aan het middel erboven kan bijdragen.', 'Read from top to bottom: each level asks what it can add to the means above.'),
  },

  'perf.goals.hoshin.catchball': {
    shape: 'catchball',
    name: L('Catchball', 'Catchball'),
    by: L('Gewoonte uit hoshin kanri (Japan)', 'A habit from hoshin kanri (Japan)'),
    source: 'https://en.wikipedia.org/wiki/Hoshin_Kanri',
    alt: L('Een bal gaat omlaag als concept en weer omhoog als antwoord, tussen twee niveaus.', 'A ball goes down as a draft and comes back up as an answer, between two levels.'),
    draw: { top: L('niveau erboven', 'level above'), bottom: L('niveau eronder', 'level below'), down: L('concept', 'draft'), up: L('antwoord', 'reply'), again: L('weer omhoog', 'and back') },
    parts: [
      [L('Concept', 'Draft'), L('Gaat van het niveau erboven omlaag, nog niet vast.', 'Goes down from the level above, not fixed yet.')],
      [L('Antwoord', 'Reply'), L('Wat we kunnen, wat we nodig hebben en waar we aan twijfelen.', 'What we can do, what we need and what we doubt, and back it goes.')],
      [L('Een twijfel', 'A doubt'), L('Is informatie, niet weerstand. Dan gaat het concept weer omhoog.', 'Is information, not resistance. Then the draft goes up again.')],
      [L('Doel van het spel', 'The point'), L('Een plan waar mensen in geloven en dat zij als het hunne zien.', 'A plan people believe in and see as their own.')],
    ],
    work: L('Thuis: “Zomer in Italië?” Antwoord: kan, als we niet rijden in augustus, en twijfel over de kosten. Plan gaat terug.', 'At home: “Summer in Italy?” Reply: yes, if we avoid August, and doubts about cost. The plan goes back up.'),
  },

  'perf.goals.hoshin.matrix': {
    shape: 'xmatrix',
    name: L('De X-matrix', 'The X-matrix'),
    by: L('Uit de hoshin-kanripraktijk; bedenker niet bekend', 'From hoshin kanri practice; originator unknown'),
    source: 'https://asana.com/resources/hoshin-kanri.md',
    alt: L('Een X verdeelt een vierkant in vier lijsten: doorbraakdoelen, jaardoelen, prioriteiten en maatstaven, met stippen en eigenaren.', 'An X splits a square into four lists: breakthroughs, annual goals, priorities and measures, with dots and owners.'),
    draw: {
      sides: [L('doorbraakdoelen', 'breakthrough goals'), L('jaardoelen', 'annual goals'), L('prioriteiten', 'priorities'), L('maatstaven', 'measures')],
      owners: L('eigenaren', 'owners'), key: L('stip: hoort bij elkaar', 'dot: belong together'),
    },
    parts: [
      [L('Doorbraakdoelen', 'Breakthrough goals'), L('De paar echte veranderingen. Onderaan, je leest met de klok mee.', 'The few real changes. At the bottom, you read clockwise.')],
      [L('Jaardoelen en prioriteiten', 'Annual goals and priorities'), L('Wat dit jaar moet, en welk verbeterwerk eerst.', 'What this year requires, and which improvement work first.')],
      [L('Maatstaven en eigenaren', 'Measures and owners'), L('Hoe je het ziet en wie erachter staat.', 'How you see it and who stands behind it.')],
      [L('Stippen', 'Dots'), L('Een stip: hoort bij elkaar. Geen stip: dit hoort nergens bij.', 'A dot: belong together. No dot: this belongs nowhere.')],
    ],
    work: L('Volg bij een vereniging één stip: meer leden, dit jaar 40 erbij, open training, aantal aanmeldingen, eigenaar Noor.', 'At a club follow one dot: more members, 40 this year, open training, sign-ups, owner Noor.'),
  },

  'perf.goals.ownership.clash': {
    shape: 'tug',
    name: L('Doelconflict', 'Goal conflict'),
    ...own,
    alt: L('Twee mensen trekken aan hetzelfde touw, elk met een eigen doel; de knoop in het midden lijdt.', 'Two people pull the same rope, each with their own goal; the knot in the middle suffers.'),
    draw: {
      sides: [{ team: L('Verkoop', 'Sales'), goal: L('meer volume', 'more volume') }, { team: L('Fabriek', 'Plant'), goal: L('lage voorraad', 'low stock') }],
      suffer: L('levertijd', 'delivery time'), knot: L('botsing', 'clash'),
    },
    parts: [
      [L('Doelconflict', 'Goal conflict'), L('Een logisch doel van de ene afdeling werkt de andere tegen.', 'A sensible goal of one department works against another.')],
      [L('Alleen omlaag', 'Only downwards'), L('Zo’n cascade laat de botsing nooit zien: leg buurdoelen naast elkaar.', 'Such a cascade never shows the clash: put neighbouring goals side by side.')],
      [L('Wie beslist', 'Who decides'), L('De manager boven beide bepaalt de volgorde of de ondergrens.', 'The manager above both sets the order or the floor.')],
    ],
    work: L('In een restaurant: de bediening wil veel tafels, de keuken rustige avonden. De eigenaar kiest welke ondergrens geldt.', 'In a restaurant: the floor wants many tables, the kitchen calm evenings. The owner chooses which floor applies.'),
  },

  'perf.goals.onepage.page': {
    shape: 'ogsm',
    name: L('OGSM op één A4', 'OGSM on one page'),
    by: L('Herkomst onduidelijk; genoemd worden MBO, Japan en Procter & Gamble', 'Origin unclear; MBO, Japan and Procter & Gamble are named'),
    source: 'https://en.wikipedia.org/wiki/OGSM',
    alt: L('Eén vel: Objective bovenaan, dan Goals en Strategies, onderaan de Measures als dashboard en actieplan.', 'One sheet: Objective on top, then Goals and Strategies, the Measures at the bottom as dashboard and action plan.'),
    draw: { objective: L('Objective', 'Objective'), goals: L('Goals', 'Goals'), strategies: L('Strategies', 'Strategies'), dash: L('dashboard', 'dashboard'), action: L('actieplan', 'action plan') },
    parts: [
      [L('Objective', 'Objective'), L('Waar je wilt staan, in woorden.', 'Where you want to be, in words.')],
      [L('Goals', 'Goals'), L('De Objective in cijfers.', 'The Objective in figures.')],
      [L('Strategies', 'Strategies'), L('Gekozen routes, met een serieus alternatief.', 'Chosen routes, with a serious alternative.')],
      [L('Measures', 'Measures'), L('Actieplan (wie, wat, wanneer) en dashboard (ligt elke Strategy op koers).', 'Action plan (who, what, when) and dashboard (is each Strategy on course).')],
    ],
    work: L('Verzonnen zwemclub: O: kinderen leren hier veilig zwemmen. G: 60 diploma’s in juni. S: eerst meer lesuren, dan pas een tweede bad.', 'A made-up swimming club: O: children learn to swim safely here. G: 60 diplomas by June. S: more lesson hours before a second pool.'),
  },

  'perf.goals.ogsmrun.lower': {
    shape: 'handdown',
    name: L('Een pagina een niveau lager', 'A page one level down'),
    by: L('Idee uit hoshin kanri (Japan)', 'An idea from hoshin kanri (Japan)'),
    source: 'https://en.wikipedia.org/wiki/Hoshin_Kanri',
    alt: L('Twee pagina’s onder elkaar: de Strategy van de bovenste pagina wordt de Objective van de onderste.', 'Two pages: the Strategy of the upper page becomes the Objective of the lower one.'),
    draw: {
      levels: [
        { who: L('pagina erboven', 'page above'), goal: L('Objective', 'Objective'), means: L('Strategy', 'Strategy') },
        { who: L('pagina afdeling', 'department page'), goal: L('Objective', 'Objective'), means: L('Strategy', 'Strategy') },
      ],
    },
    parts: [
      [L('Strategy boven', 'Strategy above'), L('De Strategy van de pagina erboven wordt de Objective van de afdeling.', 'The Strategy of the page above becomes the department’s Objective.')],
      [L('Eigen pagina', 'Own page'), L('De pagina afdeling krijgt eigen Goals, Strategies en Measures.', 'The department page gets its own Goals, Strategies and Measures.')],
      [L('Antwoorden', 'Answering'), L('Laat de afdeling antwoorden, zoals bij catchball, voor de pagina vaststaat.', 'Let the department answer, as in catchball, before the page is fixed.')],
    ],
    work: L('Een school: Strategy “eerst goed lezen”. De groep 3-leerkrachten maken dat tot hun Objective en kiezen zelf hoe.', 'A school: Strategy “reading first”. The year 1 teachers make it their Objective and choose their own way.'),
  },

  'perf.goals.ogsmfit.which': {
    shape: 'pages3',
    name: L('Welke pagina bij welke vraag', 'Which page for which question'),
    ...own,
    alt: L('Drie pagina’s met een schets: OGSM, strategy map en A3, elk met de vraag die ze beantwoorden.', 'Three page sketches: OGSM, strategy map and A3, each with the question it answers.'),
    draw: {
      pages: [
        { kind: 'grid', name: L('OGSM', 'OGSM'), ask: L('Wat kiezen we en wie doet wat?', 'What do we choose and who does what?') },
        { kind: 'map', name: L('Strategy map', 'Strategy map'), ask: L('Wat drijft wat aan?', 'What drives what?') },
        { kind: 'a3', name: L('A3', 'A3'), ask: L('Wat is de oorzaak van dit ene probleem?', 'What causes this one problem?') },
      ],
    },
    parts: [
      [L('OGSM', 'OGSM'), L('Wat kiezen we en wie doet wat? Een team of unit dat een richting voor het jaar kiest.', 'What do we choose and who does what? A team or unit choosing a direction.')],
      [L('Strategy map', 'Strategy map'), L('Wat drijft wat aan? Voor een managementteam dat het daarover oneens is.', 'What drives what? For a management team that disagrees about it.')],
      [L('A3', 'A3'), L('Wat is de oorzaak van dit ene probleem? Voor een probleem met onbekende oorzaak.', 'What causes this one problem? For a problem with an unknown cause.')],
      [L('Grootte', 'Size'), L('Beslist niet: een team van 50 kan een A3 nodig hebben.', 'Does not decide: a team of 50 may need an A3.')],
    ],
    work: L('Een buurthuis ruziet of meer activiteiten meer vrijwilligers trekt: eerst de verbanden tekenen.', 'A community centre argues whether more activities bring more volunteers: draw the links first.'),
  },

  'perf.goals.ogsmtest.proof': {
    shape: 'ogsm',
    name: L('Waar een pagina stukloopt', 'Where a page breaks'),
    ...own,
    alt: L('Een OGSM-pagina met vier genummerde zwakke plekken: activiteit als strategie, geen eigenaar, geen ritme, weinig bewijs.', 'An OGSM page with four numbered weak spots: activity as strategy, no owner, no rhythm, thin evidence.'),
    draw: {
      objective: L('Objective', 'Objective'), goals: L('Goals', 'Goals'), strategies: L('Strategies', 'Strategies'), dash: L('dashboard', 'dashboard'), action: L('actieplan', 'action plan'),
      marks: [L('activiteit', 'activity'), L('geen eigenaar', 'no owner'), L('geen ritme', 'no rhythm'), L('“bewezen”', '“proven”')],
    },
    parts: [
      [L('Activiteit', 'Activity'), L('Als Strategy: vraag wat het moet veranderen en wat je nog meer had kunnen doen.', 'As a Strategy: ask what it should change and what else you could have done.')],
      [L('Geen eigenaar', 'No owner'), L('Zet bij elk Goal en elke Strategy één naam die anderen om hulp kan vragen.', 'Put one name at every Goal and Strategy who can ask others for help.')],
      [L('Geen ritme', 'No rhythm'), L('Spreek af wanneer je het dashboard bespreekt; anders is het een poster.', 'Agree when you discuss the dashboard; otherwise it is a poster.')],
      [L('“Bewezen”', '“Proven”'), L('Wij vonden geen collegiaal getoetst onderzoek naar OGSM. Vraag welk onderzoek.', 'We found no peer-reviewed research on OGSM. Ask which research.')],
    ],
    work: L('Loop bij de Objective en de Goals van een roeivereniging deze vier na, met actieplan en dashboard erbij.', 'Run these four over a rowing club’s Objective and Goals, with its action plan and dashboard.'),
  },

  'perf.goals.okrbasics.outcome': {
    shape: 'okr',
    name: L('Objective en key results', 'Objective and key results'),
    by: L('Andy Grove bij Intel, jaren zeventig; bekend door John Doerr', 'Andy Grove at Intel, 1970s; made known by John Doerr'),
    source: 'https://en.wikipedia.org/wiki/Objectives_and_key_results',
    alt: L('Bovenaan de objective, eronder drie kernresultaten van een niveau naar een ander, onderaan de acties.', 'The objective on top, three key results from one level to another below, the actions at the bottom.'),
    draw: {
      objective: L('thuis weer samen eten', 'eat together again'),
      results: [{ name: L('avonden aan tafel', 'evenings at the table'), from: 2, to: 5 }, { name: L('gezinsleden die meekoken', 'family members who cook'), from: 1, to: 3 }, { name: L('afhaalmaaltijden per maand', 'takeaways a month'), from: 6, to: 2 }],
      actions: L('acties: weekmenu ophangen', 'actions: hang a week menu'),
    },
    parts: [
      [L('Objective', 'Objective'), L('Waar je heen wilt, in gewone woorden: thuis weer samen eten.', 'Where you want to go, in plain words: eat together again.')],
      [L('Kernresultaat', 'Key result'), L('Avonden aan tafel, gezinsleden die meekoken, afhaalmaaltijden per maand: wat er anders is.', 'Evenings at the table, family members who cook, takeaways a month: what is different.')],
      [L('Acties', 'Actions'), L('Acties: weekmenu ophangen. Ze staan eronder en mag je vervangen als ze niet werken.', 'Actions: hang a week menu. They sit underneath and may be replaced if they fail.')],
    ],
    work: L('Het weekmenu ophangen is een actie. Vaker samen aan tafel zitten is het kernresultaat.', 'Hanging up the week menu is an action. Eating together more often is the key result.'),
  },

  'perf.goals.okrwrite.score': {
    shape: 'scorebar',
    name: L('Een kernresultaat scoren', 'Scoring a key result'),
    by: L('Schaal 0,0 tot 1,0 zoals Google die gebruikt', 'The 0.0 to 1.0 scale as Google uses it'),
    source: 'https://www.whatmatters.com/resources/google-okr-playbook',
    alt: L('Een lijn van de beginwaarde naar het doel, met de bereikte waarde en de score als aandeel van de afstand.', 'A line from the starting level to the aim, with the level reached and the score as a share of the distance.'),
    draw: { unit: L('km', 'km'), from: 5, to: 25, reached: 17, start: L('baseline', 'baseline'), end: L('niveau', 'target level'), now: L('bereikt', 'reached'), score: L('score', 'score') },
    parts: [
      [L('Afstand', 'Distance'), L('Van baseline naar niveau (in km): welk deel is afgelegd?', 'From baseline to target level (in km): what share is covered?')],
      [L('Score', 'Score'), L('Het bereikt deel, van 0,0 tot 1,0. Geen rapportcijfer van mensen.', 'The share reached, 0.0 to 1.0. Not a grade for people.')],
      [L('Gesprek', 'Talk'), L('Waarom, en wat gaat naar de volgende set? Dat is meer waard.', 'Why, and what goes into the next set? That is worth more.')],
    ],
    work: L('Hardlopen: van 5 naar 25 kilometer per week. Je haalt 17: 12 van de 20 kilometer, dus 0,6.', 'Running: from 5 to 25 kilometres a week. You reach 17: 12 of the 20 kilometres, so 0.6.'),
  },

  'perf.goals.okrstretch.kinds': {
    shape: 'expect',
    name: L('Toegezegd of reiken', 'Committed or aspirational'),
    by: L('Uit het OKR-draaiboek van Google', 'From Google’s OKR playbook'),
    source: 'https://www.whatmatters.com/resources/google-okr-playbook',
    alt: L('Twee schalen van 0 tot 1: toegezegd wordt op 1,0 verwacht, een reikdoel rond 0,7 met veel spreiding.', 'Two scales from 0 to 1: committed is expected at 1.0, aspirational around 0.7 with wide spread.'),
    draw: { rows: [
      { name: L('Toegezegd', 'Committed'), note: L('iedereen verwacht dat het lukt', 'everyone expects it to happen'), at: 1, low: 0.95, high: 1 },
      { name: L('Reikdoel', 'Aspirational'), note: L('geen duidelijke route', 'no clear route'), at: 0.7, low: 0.35, high: 0.95 },
    ] },
    parts: [
      [L('Toegezegd', 'Committed'), L('Iedereen verwacht dat het lukt. Planning en middelen schuiven mee; een misser vraagt uitleg.', 'Everyone expects it to happen. Plans and means shift to fit; a miss needs explaining.')],
      [L('Reikdoel', 'Aspirational'), L('Geen duidelijke route. Gemiddeld 0,7 verwacht, met grote spreiding.', 'No clear route. On average 0.7 expected, with wide spread.')],
      [L('Etiket', 'Label'), L('Zet bij elke regel welke soort het is, anders ontstaat verwarring.', 'Mark every line with its kind, or confusion follows.')],
    ],
    work: L('Een bakker: “op maandag open” is toegezegd. “Ons brood in vijf andere winkels” is een reikdoel.', 'A baker: “open on Mondays” is committed. “Our bread in five other shops” is aspirational.'),
  },

  'perf.goals.okrstretch.kpi': {
    shape: 'cycleback',
    name: L('KPI wordt even kernresultaat', 'A KPI turns key result for a while'),
    ...own,
    alt: L('Een kring van vier stappen: KPI, zakt weg, kernresultaat met nieuwe werkwijze, houdt stand, en terug naar KPI.', 'A ring of four steps: KPI, slips, key result with a new way, holds, and back to KPI.'),
    draw: { phases: [L('KPI', 'KPI'), L('zakt weg', 'slips'), L('kernresultaat', 'key result'), L('houdt stand', 'new way holds')], back: L('weer KPI', 'KPI again') },
    parts: [
      [L('KPI', 'KPI'), L('Bewaakt het werk dat moet blijven lopen. Zakt weg? Dan is er iets nieuws nodig.', 'Guards the work that has to keep running. Slips? Then something new is needed.')],
      [L('Kernresultaat', 'Key result'), L('Voor wat je wilt veranderen; tijdelijk.', 'For what you want to change; temporary.')],
      [L('Weer KPI', 'KPI again'), L('De nieuwe werkwijze houdt stand? Dan is het weer KPI.', 'When the new way holds, it is a KPI again.')],
    ],
    work: L('Een sportschool: opkomst bij de les zakt, de inschrijving verandert, opkomst herstelt en wordt weer een gewoon cijfer.', 'A gym: class attendance slips, booking changes, attendance recovers and becomes an ordinary figure again.'),
  },

  'perf.goals.okrpay.sandbag': {
    shape: 'loop',
    name: L('Als de score de beloning stuurt', 'When the score drives pay'),
    ...own,
    alt: L('Kring van vier: beloning volgt de score, laag inzetten, hoge score, score zegt weinig.', 'A ring of four: pay follows score, aim low, high score, the score says little.'),
    draw: { steps: [L('loon volgt score', 'pay follows score'), L('laag inzetten', 'aim low'), L('hoge score', 'high score'), L('zegt weinig', 'says little')] },
    parts: [
      [L('Loon volgt score', 'Pay follows score'), L('Dan loont het om minder te beloven dan je kunt.', 'Then it pays to promise less than you can.')],
      [L('Laag inzetten', 'Aim low'), L('Ook wel sandbagging. Daarna duwen aan het getal.', 'Also called sandbagging. Then pushing at the number.')],
      [L('Hoge score', 'High score'), L('Ziet goed uit, maar zegt weinig over wat je had kunnen halen.', 'Looks good, but says little about what you could have reached.')],
      [L('Geld weghalen', 'Removing money'), L('Stopt het spelen niet, maar haalt één reden weg.', 'Does not stop the games, but removes one reason.')],
    ],
    work: L('Wordt je zakgeld uitbetaald per gehaald doel, dan beloof je “één keer per week opruimen”, niet “elke dag”.', 'If pocket money is paid per goal met, you promise “tidy once a week”, not “every day”.'),
  },

  'perf.goals.wig.board': {
    shape: 'fourdx',
    name: L('4DX: vier disciplines', '4DX: four disciplines'),
    by: L('McChesney, Covey en Huling (FranklinCovey), 2012', 'McChesney, Covey and Huling (FranklinCovey), 2012'),
    source: 'https://fisher.osu.edu/blogs/leadreadtoday/blog/staff-leadership-book-pick-of-the-month-the-4-disciplines-of-execution',
    alt: L('Vier genummerde disciplines onder elkaar, omgeven door de wervelwind van het dagelijkse werk.', 'Four numbered disciplines, surrounded by the whirlwind of daily work.'),
    draw: { wind: L('de wervelwind', 'the whirlwind'), four: [L('belangrijkste doel', 'wildly important goal'), L('voorlopende cijfers', 'lead measures'), L('scorebord', 'scoreboard'), L('vast ritme', 'fixed rhythm')] },
    parts: [
      [L('Wervelwind', 'Whirlwind'), L('Al het dagelijkse werk. De vier beschermen één verbetering erin.', 'All the daily work. The four protect one improvement inside it.')],
      [L('Doel en cijfers', 'Goal and measures'), L('Kies het belangrijkste doel (hooguit twee); werk aan de voorlopende cijfers.', 'Pick the wildly important goal (at most two); work on the lead measures.')],
      [L('Bord en ritme', 'Board and rhythm'), L('Scorebord dat motiveert, vast ritme van verantwoording.', 'A scoreboard that motivates, a fixed rhythm of accountability.')],
    ],
    work: L('Verzonnen: een voetbalclub met drukke weken kiest één doel, “op tijd op het veld”, telt wekelijks en bespreekt het dinsdag.', 'Made up: a football club with busy weeks picks one goal, “on the pitch on time”, counts weekly and reviews on Tuesdays.'),
  },

  'perf.goals.wigrun.scoreboard': {
    shape: 'wigboard',
    name: L('Een spelersbord', 'A players’ scoreboard'),
    by: L('Naar 4DX van McChesney, Covey en Huling', 'After 4DX by McChesney, Covey and Huling'),
    source: 'https://fisher.osu.edu/blogs/leadreadtoday/blog/staff-leadership-book-pick-of-the-month-the-4-disciplines-of-execution',
    alt: L('Een whiteboard: het doel bovenaan, een grafiek van het achterlopende cijfer met het doel als lijn, en twee voorlopende cijfers per week.', 'A whiteboard: the goal on top, a chart of the lag measure with the aim line, and two lead measures by week.'),
    draw: {
      goal: L('70% naar 90% aanwezig', 'attendance 70% to 90%'),
      lag: { name: L('achterlopend', 'lag measure'), min: 60, aim: 90, values: [70, 72, 75, 74, 80, 83] },
      aimName: L('doel', 'goal'),
      leads: [{ name: L('voorlopend 1', 'lead 1'), hits: [false, true, true, true, true, true] }, { name: L('voorlopend 2', 'lead 2'), hits: [false, false, true, false, true, true] }],
    },
    parts: [
      [L('Simpel en zichtbaar', 'Simple and visible'), L('Ziet het team het makkelijk? Een whiteboard is genoeg.', 'Can the team see it easily? A whiteboard is enough.')],
      [L('Achterlopend', 'Lag measure'), L('Zegt of het doel gehaald is.', 'Says whether the goal was reached.')],
      [L('Voorlopend 1 en 2', 'Lead 1 and 2'), L('Voorlopend 1 en voorlopend 2: wat het team doet, per week bijgehouden.', 'Lead 1 and lead 2: what the team does, kept up weekly.')],
      [L('Win ik?', 'Am I winning?'), L('Binnen zo’n vijf seconden te zien.', 'Visible within about five seconds.')],
    ],
    work: L('Een koorbestuur: “70% naar 90% aanwezig”. Voorlopend: herinnering op maandag, en de meerijlijst rond op woensdag.', 'A choir committee: “attendance 70% to 90%”. Leads: Monday reminder, and the lift list done by Wednesday.'),
  },

  'perf.goals.wigrun.session': {
    shape: 'steps',
    name: L('De wekelijkse WIG-sessie', 'The weekly WIG session'),
    by: L('Naar 4DX van McChesney, Covey en Huling', 'After 4DX by McChesney, Covey and Huling'),
    source: 'https://fisher.osu.edu/blogs/leadreadtoday/blog/staff-leadership-book-pick-of-the-month-the-4-disciplines-of-execution',
    alt: L('Drie stappen omlaag: melden, naar het bord kijken, nieuwe toezeggingen doen.', 'Three steps down: report, look at the board, make new promises.'),
    draw: { steps: [{ label: L('melden', 'report'), ask: L('ging de toezegging door?', 'did the promise happen?') }, { label: L('bord', 'board'), ask: L('wint het team?', 'is the team winning?') }, { label: L('toezeggen', 'promise'), ask: L('wat doe ik deze week?', 'what do I do this week?') }] },
    parts: [
      [L('Vast', 'Fixed'), L('Zelfde tijd, minstens wekelijks, hooguit 20 tot 30 minuten.', 'Same time, at least weekly, at most 20 to 30 minutes.')],
      [L('Alleen de WIG', 'Only the WIG'), L('Ging de toezegging door? Wint het team? Andere onderwerpen horen elders.', 'Did the promise happen? Is the team winning? Other topics go elsewhere.')],
      [L('Toezegging', 'Promise'), L('Ieder antwoordt: wat doe ik deze week? Een of twee dingen.', 'Each answers: what do I do this week? One or two things.')],
    ],
    work: L('Vrijwilliger: “Gedaan: ik belde de cateraar. Deze week vraag ik twee ouders voor de bar.”', 'Volunteer: “Done: I rang the caterer. This week I ask two parents for the bar.”'),
  },

  'perf.goals.wigfit.fit': {
    shape: 'taskask',
    name: L('Past 4DX hier?', 'Does 4DX fit here?'),
    ...own,
    alt: L('Drie vragen onder elkaar met vier uitkomsten: eerst een A3, eerst een leerdoel, niet 4DX, of 4DX past.', 'Three questions with four outcomes: first an A3, first a learning goal, not 4DX, or 4DX fits.'),
    draw: {
      ask: [L('Oorzaak bekend?', 'Cause known?'), L('Werkwijze nieuw?', 'Method new?'), L('Zit een ander aan de knoppen?', 'Another team decides?')],
      out: [L('begin met een A3', 'start with an A3'), L('eerst een leerdoel', 'first a learning goal'), L('niet 4DX', 'not 4DX'), L('4DX past', '4DX fits')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      [L('Oorzaak bekend?', 'Cause known?'), L('Nee: begin met een A3. Ja: ga naar de volgende vraag.', 'No: start with an A3. Yes: go to the next question.')],
      [L('Werkwijze nieuw?', 'Method new?'), L('Ja: eerst een leerdoel. Nee: ga verder.', 'Yes: first a learning goal. No: go on.')],
      [L('Zit een ander aan de knoppen?', 'Another team decides?'), L('Dan niet 4DX. De auteurs vragen minstens 80 procent zeggenschap.', 'Then not 4DX. The authors ask at least 80 percent say.')],
      [L('4DX past', '4DX fits'), L('Bekend gat, bekende acties en het team beheerst ze.', 'A known gap, known actions, and the team controls them.')],
    ],
    work: L('Een kantine wil kortere rijen. Ze weet: bijbakken bepaalt het, ze bakt al jaren en beslist zelf. Dan past 4DX.', 'A canteen wants shorter queues. It knows baking drives it, has baked for years and decides itself. Then 4DX fits.'),
  },

  'perf.goals.wigfit.count': {
    shape: 'twolines',
    name: L('De tellerval', 'The counting trap'),
    ...own,
    alt: L('Twee grafieken: het voorlopende cijfer stijgt naar bijna 100, het achterlopende blijft vlak.', 'Two charts: the lead measure climbs to nearly 100, the lag measure stays flat.'),
    draw: {
      leadName: L('voorlopend cijfer', 'lead measure'), lagName: L('achterlopend cijfer', 'lag measure'),
      lead: [40, 62, 78, 90, 96, 98, 98, 97], lag: [48, 50, 47, 49, 48, 50, 49, 48],
      note: L('telling omhoog, effect niet', 'count up, effect not'),
    },
    parts: [
      [L('Gok', 'Bet'), L('Een voorlopend cijfer is een gok dat deze actie dat resultaat aandrijft.', 'A lead measure is a bet that this action drives that result.')],
      [L('Tellerval', 'Counting trap'), L('Telling omhoog, effect niet: de telling werd de norm.', 'Count up, effect not: the count became the standard.')],
      [L('Kijk naar het werk', 'Watch the work'), L('Lees achterlopend cijfer ernaast, met vertraging, en ga kijken.', 'Read the lag measure beside it, with the delay, and go and look.')],
    ],
    work: L('Een bewaker tekent elk uur dat hij zijn ronde liep, vanachter zijn bureau. Het aantal inbraken blijft gelijk.', 'A guard signs off every hourly round from his desk. The number of break-ins stays the same.'),
  },
};
