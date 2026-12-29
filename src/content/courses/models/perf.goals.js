// Model cards of perf.goals: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en = nl) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');
const own = { own: true, by: OWN };
const GOALSET = { by: L('Naar de doelzettingstheorie van Edwin Locke en Gary Latham (overzicht 2002)', 'After the goal-setting theory of Edwin Locke and Gary Latham (review 2002)'), source: 'https://en.wikipedia.org/wiki/Goal_setting' };
const HOSHIN = 'https://moresteam.com/toolbox/hoshin-kanri';
const FOURDX = { by: L('Naar 4DX van McChesney, Covey en Huling (2012)', 'After 4DX by McChesney, Covey and Huling (2012)'), source: 'https://fisher.osu.edu/blogs/leadreadtoday/blog/staff-leadership-book-pick-of-the-month-the-4-disciplines-of-execution' };

export default {
  'perf.goals.smart.what': {
    shape: 'letterrows',
    name: L('SMART'),
    by: L('George Doran, 1981'),
    source: 'https://en.wikipedia.org/wiki/SMART_criteria',
    alt: L('Vijf rijen onder elkaar, een letter per rij: S, M, A, R en T, met het Engelse woord en de betekenis.', 'Five rows, one letter each: S, M, A, R and T, with the word and what it means.'),
    draw: {
      rows: [
        { letter: 'S', word: L('Specific'), means: L('specifiek', 'clear and precise') },
        { letter: 'M', word: L('Measurable'), means: L('meetbaar', 'you can measure it') },
        { letter: 'A', word: L('Assignable'), means: L('toewijsbaar', 'someone will do it') },
        { letter: 'R', word: L('Realistic'), means: L('realistisch', 'it can be done') },
        { letter: 'T', word: L('Time-related'), means: L('tijdgebonden', 'there is a date') },
      ],
    },
    parts: [
      [L('Waar het voor is', 'What it is for'), L('Met SMART schrijf je een doel zo op dat je later kunt zien of het gehaald is.', 'SMART helps you write a goal so that you can tell later whether you reached it.')],
      [L('Specifiek en meetbaar', 'Specific and measurable'), L('Iedereen leest hetzelfde doel, en je kunt meten hoe ver je bent.', 'The goal is clear and precise, and you can measure it.')],
      [L('Toewijsbaar, realistisch, tijdgebonden', 'Assignable, realistic, time-related'), L('Iemand gaat het doen, het kan echt lukken en er staat een datum bij.', 'Someone will do it, it can be done and there is a date.')],
      [L('Latere versies', 'Later versions'), L('Daarin staat de A vaak voor Achievable (haalbaar) en de R voor Relevant.', 'In those, the A often stands for Achievable and the R for Relevant.')],
    ],
    work: L('“De chef van de kantine verlaagt het weggegooide brood voor 1 mei van 12 naar 6 broden per week.” Vind je alle vijf de letters terug?', '“The canteen chef cuts the bread we throw away from 12 to 6 loaves a week by 1 May.” Can you find all five letters?'),
  },

  'perf.goals.smart.words': {
    shape: 'goalchart',
    name: L('Vier woorden in één grafiek', 'Four words in one chart'),
    ...own,
    alt: L('Grafiek: bovenaan het doel in woorden, een dalende lijn (de KPI), een streeplijn als streefwaarde en een vlag bij de deadline.', 'Chart: the goal in words on top, a falling line (the KPI), a dashed line as the target and a flag at the deadline.'),
    draw: { goal: L('minder klachten', 'fewer customer complaints'), kpi: L('KPI'), target: L('streefwaarde', 'target'), deadline: L('deadline'), values: [92, 80, 84, 70, 62], aim: 34 },
    parts: [
      [L('Doel', 'Goal'), L('Dit zegt in woorden wat je wilt en waarom.', 'This says in words what you want and why.')],
      [L('KPI'), L('Dit is het cijfer waaraan je ziet hoe het ervoor staat.', 'This is the number that shows how things stand.')],
      [L('Streefwaarde', 'Target'), L('Dit is het niveau waar je op mikt. Op een bord is het vaak de groene lijn.', 'This is the level you aim for. On a board it is often the green line.')],
      [L('Deadline'), L('Op deze dag wil je de streefwaarde gehaald hebben.', 'This is the day by which you want to reach the target.')],
    ],
    work: L('Je wilt thuis minder geld kwijt zijn aan stroom. Je leest elke week de meter af, mikt op 40 kWh per week en geeft jezelf tot Pasen de tijd.', 'You want to spend less on electricity at home. You read the meter every week, aim for 40 kWh a week and give yourself until Easter.'),
  },

  'perf.goals.smart.stronger': {
    shape: 'blocks',
    name: L('Een SMART-doel sterker maken', 'Making a SMART goal stronger'),
    ...own,
    alt: L('Bovenaan het SMART-doel, eronder drie toevoegingen: eerste acties, een bewaker en wat je niet doet.', 'The SMART goal on top, three additions below: first actions, a guard and what you will not do.'),
    draw: {
      note: L('in drie stappen', 'in three steps'),
      top: L('SMART-doel', 'SMART goal'),
      points: [L('Eerste acties', 'First actions'), L('Bewaker', 'Guard'), L('Niet doen', 'Not doing')],
      under: [L('voor morgen', 'for tomorrow'), L('mag niet slechter', 'must not get worse'), L('blijft liggen', 'has to wait')],
    },
    parts: [
      [L('Eerste acties', 'First actions'), L('Dit is het werk voor morgen, zodat het team weet waar het begint.', 'This is the work for tomorrow, so the team knows where to begin.')],
      [L('Bewaker', 'Guard'), L('Dit tweede cijfer mag niet slechter worden terwijl jullie aan het doel werken.', 'This second figure must not get worse while you work on the goal.')],
      [L('Niet doen', 'Not doing'), L('Spreek af welk werk blijft liggen, zodat het doel niet stilletjes alle tijd opslokt.', 'Agree which work has to wait, so that the goal does not quietly eat all the time.')],
    ],
    work: L('Een bakkerij wil minder mislukte broden. De bakker noteert vanaf morgen de deegtemperatuur en bewaakt hoeveel broden er per ochtend klaar zijn. Nieuwe recepten moeten wachten.', 'A bakery wants fewer failed loaves. From tomorrow the baker notes the dough temperature and keeps an eye on the number of loaves ready each morning. New recipes have to wait.'),
  },

  'perf.goals.targets.works': {
    shape: 'supports',
    name: L('Waar een moeilijk doel op rust', 'What a hard goal rests on'),
    ...GOALSET,
    alt: L('Een moeilijk doel op drie pijlers: acceptatie, vaardigheden en feedback. Erboven: betere prestaties.', 'A hard goal on three pillars: acceptance, skills and feedback. Above it: better performance.'),
    draw: {
      result: L('betere prestaties', 'better performance'),
      goal: L('moeilijk doel', 'hard goal'),
      pillars: [L('acceptatie', 'acceptance'), L('vaardigheden', 'skills'), L('feedback')],
      note: L('zolang drie dingen geregeld zijn', 'as long as three things are in place'),
    },
    parts: [
      [L('Acceptatie', 'Acceptance'), L('Mensen geloven dat het doel kan lukken en vinden het de moeite waard.', 'People believe the goal is possible and think it is worth the effort.')],
      [L('Vaardigheden', 'Skills'), L('Ze hebben geleerd wat ze voor dit doel moeten kunnen.', 'They have learned what they need for this goal.')],
      [L('Feedback'), L('Ze krijgen onderweg geregeld een tussenstand en kunnen dan bijsturen.', 'They hear along the way how it is going and can then adjust.')],
      [L('Te moeilijk', 'Too hard'), L('Als een doel buiten bereik ligt, haken mensen af of maken ze het resultaat mooier.', 'When a goal is out of reach, people give up or make the result look better.')],
    ],
    work: L('Een koorleider wil in zes weken een lastig stuk zingen. De zangers willen het ook, kunnen noten lezen en luisteren elke week een opname terug.', 'A choir leader wants to sing a hard piece in six weeks. The singers want it too, can read music and listen back to a recording every week.'),
  },

  'perf.goals.targets.baseline': {
    shape: 'weeks',
    name: L('Vanaf de baseline', 'From the baseline'),
    ...own,
    alt: L('Reistijd per week als punten, met de baseline als lijn, de drie beste weken gemarkeerd en een streeplijn ver daaronder.', 'Travel time per week as dots, the baseline as a line, the three best weeks marked and a dashed line far below.'),
    draw: {
      y: L('reistijd', 'travel time'), x: L('weken', 'weeks'), min: 0, max: 60, mark: 'best', low: true,
      values: [42, 38, 44, 33, 41, 35, 45, 32],
      lines: [{ at: 'mean', kind: 'mean' }, { at: 20, kind: 'aim' }],
      keys: [{ sign: 'line', label: L('baseline') }, { sign: 'dot', label: L('beste weken', 'best weeks') }, { sign: 'aim', label: L('nog nooit gehaald', 'never reached before') }],
    },
    parts: [
      [L('Baseline'), L('Dit is het huidige niveau, gemeten over de laatste weken.', 'This is the current level, measured over recent weeks.')],
      [L('Beste weken', 'Best weeks'), L('Vraag wat er toen anders ging. Een doel dicht bij deze weken is geloofwaardig.', 'Ask what was different then. A target close to these weeks is believable.')],
      [L('Nog nooit gehaald', 'Never reached before'), L('Wil je hier uitkomen, dan moet er iets aan de werkwijze veranderen.', 'If you want to end up here, the way of working has to change.')],
    ],
    work: L('Je reistijd naar de sportschool is gemiddeld 39 minuten. In je beste weken was het 32 tot 35 minuten, omdat je fiets toen al klaarstond.', 'Your travel time to the gym averages 39 minutes. In your best weeks it was 32 to 35 minutes, because your bike was ready at the door.'),
  },

  'perf.goals.targets.range': {
    shape: 'weeks',
    name: L('Bandbreedte en actiegrens', 'Range and action line'),
    ...own,
    alt: L('Weekcijfers die schommelen binnen een band met een mikpunt. Lager ligt de actiegrens, en één week valt daaronder.', 'Weekly figures that vary inside a band with an aim. The action line lies lower, and one week falls below it.'),
    draw: {
      y: L('procent', 'percent'), x: L('weken', 'weeks'), min: 60, max: 85, mark: 'none',
      values: [74, 76, 73, 77, 75, 74, 68, 76],
      band: { from: 73, to: 77 },
      lines: [{ at: 75, kind: 'aim' }, { at: 70, kind: 'stop' }],
      keys: [{ sign: 'band', label: L('bandbreedte', 'range') }, { sign: 'aim', label: L('mikpunt', 'aim') }, { sign: 'stop', label: L('actiegrens', 'action line') }],
    },
    parts: [
      [L('Bandbreedte', 'Range'), L('Ligt een week hierbinnen, dan is het een gewone week en hoef je niets te doen.', 'A week inside it is an ordinary week, and you need not do anything.')],
      [L('Mikpunt', 'Aim'), L('Hier werk je naartoe. Een week er iets naast is niet erg.', 'This is what you work towards. A week slightly off it is no problem.')],
      [L('Actiegrens', 'Action line'), L('Komt een week hieronder, dan stop je en zoek je een oorzaak.', 'If a week falls below it, you stop and look for a cause.')],
    ],
    work: L('Een bibliotheek zet elke week 73 tot 77 procent van de boeken dezelfde dag terug. In een week met 68 procent zoekt ze uit wat er haperde.', 'A library puts 73 to 77 percent of its books back the same day. In a week with 68 percent it finds out what got stuck.'),
  },

  'perf.goals.stretch.learning': {
    shape: 'yesno',
    name: L('Prestatiedoel of leerdoel', 'Performance or learning goal'),
    by: L('Naar het advies van Gerard Seijts en Gary Latham, 2005', 'After the advice of Gerard Seijts and Gary Latham, 2005'),
    source: 'https://wku.edu/cebs/doctorate/documents/readings/seijts_latham_2005_learning_vs_performance_goals.pdf',
    alt: L('Eén vraag: weet het team hoe het moet? Ja leidt naar een prestatiedoel, nee naar een leerdoel.', 'One question: does the team know how? Yes leads to a performance goal, no to a learning goal.'),
    draw: {
      question: L('Weet het team hoe het moet?', 'Does the team know how?'),
      ways: [
        { say: L('ja', 'yes'), name: L('Prestatiedoel', 'Performance goal'), example: L('noemt de uitkomst: 40 orders per uur', 'names the outcome: 40 orders an hour') },
        { say: L('nee', 'no'), name: L('Leerdoel', 'Learning goal'), example: L('noemt wat je wilt ontdekken', 'names what you want to find out') },
      ],
    },
    parts: [
      [L('Weet het team hoe het moet?', 'Does the team know how?'), L('Het antwoord bepaalt welk soort doel past.', 'The answer decides which kind of goal fits.')],
      [L('Prestatiedoel', 'Performance goal'), L('Dit past als het antwoord ja is en het team vooral aandacht en inzet nodig heeft.', 'This fits when the answer is yes and the team mainly needs attention and effort.')],
      [L('Leerdoel', 'Learning goal'), L('Dit past als de taak nieuw of ingewikkeld is. Het team zoekt dan eerst een goede aanpak.', 'This fits when the task is new or complex. The team first looks for a good approach.')],
      [L('Overschakelen', 'Switching'), L('Spreek vooraf af wanneer jullie van het leerdoel naar een prestatiedoel gaan.', 'Agree beforehand when you will move from the learning goal to a performance goal.')],
    ],
    work: L('Een kok leert een nieuw gerecht. Eerst zoekt hij uit hoe de saus niet schift. Pas daarna wil hij het binnen twintig minuten op tafel hebben.', 'A cook is learning a new dish. First he finds out how to keep the sauce from splitting. Only then does he try to serve it within twenty minutes.'),
  },

  'perf.goals.stretch.fit': {
    shape: 'quad',
    name: L('Wie een stretchdoel kan dragen', 'Who can carry a stretch goal'),
    by: L('Naar Sim Sitkin en collega’s, 2011; de indeling in vakken is van ons', 'After Sim Sitkin and colleagues, 2011; the four boxes are our arrangement'),
    source: 'https://scholars.duke.edu/publication/798525',
    alt: L('Vier vakken: recent succes omhoog, reserves naar rechts. Rechtsboven kan het dragen; linksonder grijpt er vaak naar.', 'Four boxes: recent success upwards, spare people and money to the right. Top right can carry it; bottom left often reaches for it.'),
    draw: {
      y: L('Recent succes', 'Recent success'), x: L('Reserves in mensen en geld', 'Spare people and money'), on: 1,
      cells: [L('gewoon doel', 'ordinary goal'), L('kan het dragen', 'can carry it'), L('grijpt er vaak naar', 'often reaches for it'), L('gewoon doel', 'ordinary goal')],
    },
    parts: [
      [L('Kan het dragen', 'Can carry it'), L('Het ging goed en er zijn mensen en geld over. Toch kiest zo’n organisatie het zelden.', 'Things went well and there are people and money to spare. Yet such an organisation rarely chooses it.')],
      [L('Grijpt er vaak naar', 'Often reaches for it'), L('Wie het moeilijk heeft, kiest het vaakst een stretchdoel en loopt het meeste risico.', 'Those who struggle choose a stretch goal most often and run the most risk.')],
      [L('Gewoon doel', 'Ordinary goal'), L('Ontbreekt een van de twee, stel dan een gewoon doel of een leerdoel voor.', 'If one of the two is missing, propose an ordinary goal or a learning goal.')],
      [L('Mogen missen', 'Room to miss'), L('Vraag ook of het team mag experimenteren en onderweg mag missen.', 'Also ask whether the team may experiment and miss along the way.')],
    ],
    work: L('Een sportclub met geld en een goed seizoen durft geen groot doel te stellen. Een club die bijna failliet is, roept dat ze kampioen wordt.', 'A sports club with money and a good season does not dare to set a big goal. A club that is nearly bankrupt shouts that it will win the league.'),
  },

  'perf.goals.stretch.team': {
    shape: 'aims',
    name: L('Eigen resultaat of eigen bijdrage', 'Own result or own contribution'),
    by: L('Naar onderzoek van Ad Kleingeld en collega’s, 2011', 'After research by Ad Kleingeld and colleagues, 2011'),
    source: 'https://repub.eur.nl/pub/71355',
    alt: L('Boven vier mensen met elk een eigen vlag, onder vier mensen die naar één vlag wijzen.', 'Above, four people each with their own flag; below, four people pointing at one flag.'),
    draw: { panels: [{ name: L('eigen resultaat', 'own result') }, { name: L('eigen bijdrage', 'own contribution') }] },
    parts: [
      [L('Eigen resultaat', 'Own result'), L('Ieder probeert zijn eigen cijfer te redden. In het onderzoek schaadde dat de groep.', 'Everyone tries to save their own number. In the research that hurt the group.')],
      [L('Eigen bijdrage', 'Own contribution'), L('Dit doel gaat over wat jij aan de groep toevoegt. In het onderzoek hielp dat juist.', 'This goal is about what you add to the group. In the research that helped.')],
      [L('Werk dat je alleen doet', 'Work you do alone'), L('Daarvoor kan een eigen doel wel, als het het teamdoel niet tegenwerkt.', 'An individual goal is fine for that, as long as it does not work against the team goal.')],
    ],
    work: L('In een bandje wil de gitarist de langste solo spelen. De drummer wil het tempo zo vast houden dat iedereen kan invallen. Met dat tweede doel klinkt de band beter.', 'In a band the guitarist wants to play the longest solo. The drummer wants to keep time so well that everyone can join in. That second goal makes the band sound better.'),
  },

  'perf.goals.deming.system': {
    shape: 'weeks',
    name: L('Stabiel proces, doel op het gemiddelde', 'Stable process, target at the average'),
    by: L('Naar de redenering van W. Edwards Deming, 1986', 'After the reasoning of W. Edwards Deming, 1986'),
    source: 'https://deming.org/explore/fourteen-points/',
    alt: L('Weekcijfers rond een gemiddelde. De punten onder het gemiddelde zijn gekleurd, ongeveer de helft.', 'Weekly figures around an average. The dots below it are coloured, about half.'),
    draw: {
      y: L('resultaat', 'result'), x: L('weken', 'weeks'), min: 0, max: 100, mark: 'below',
      values: [62, 48, 58, 45, 66, 47, 57, 44, 61, 52],
      lines: [{ at: 'mean', kind: 'aim' }],
      keys: [{ sign: 'aim', label: L('doel op het gemiddelde', 'target at the average') }, { sign: 'dot', label: L('rode week', 'red week') }],
    },
    parts: [
      [L('Stabiel proces', 'Stable process'), L('De resultaten schommelen rond een vast gemiddelde.', 'The results vary around a steady average.')],
      [L('Doel op het gemiddelde', 'Target at the average'), L('Ongeveer de helft van de weken valt er dan vanzelf onder.', 'About half of the weeks then fall below it by themselves.')],
      [L('Rode week', 'Red week'), L('Iedereen zoekt een verklaring, terwijl zo’n week gewoon bij het schommelen hoort.', 'Everyone looks for an explanation, while such a week is just part of the variation.')],
      [L('Met welke methode?', 'By what method?'), L('Dat vroeg Deming. Een doel zonder methode verandert de druk en niet het resultaat.', 'That was Deming’s question. A target without a method changes the pressure and not the result.')],
    ],
    work: L('Gooi twintig keer met twee dobbelstenen en leg de norm op 7. Een deel van de worpen valt eronder, hoe hard je ook je best doet.', 'Throw two dice twenty times and set the target at 7. Some of the throws fall below it, however hard you try.'),
  },

  'perf.goals.deming.ways': {
    shape: 'blocks',
    name: L('Drie manieren om een doel te halen', 'Three ways to meet a target'),
    by: L('Naar Brian Joiner, Fourth Generation Management (1994)', 'After Brian Joiner, Fourth Generation Management (1994)'),
    source: 'https://deming.org/distorting-the-system-distorting-the-data-or-improving-the-system/',
    alt: L('Een doel halen splitst in drie: het systeem verbeteren, het systeem vervormen of de data vervormen.', 'Meeting a target splits in three: improving the system, distorting the system or distorting the data.'),
    draw: {
      note: L('drie manieren', 'three ways'),
      top: L('een doel halen', 'meet a target'),
      points: [L('systeem verbeteren', 'improving the system'), L('systeem vervormen', 'distorting the system'), L('data vervormen', 'distorting the data')],
      under: [L('helpt', 'helps'), L('schade elders', 'harm elsewhere'), L('alleen het cijfer', 'only the number')],
    },
    parts: [
      [L('Systeem verbeteren', 'Improving the system'), L('Alleen deze manier helpt, en daar heb je een methode voor nodig.', 'Only this way helps, and you need a method for it.')],
      [L('Systeem vervormen', 'Distorting the system'), L('Het cijfer haalt het doel, maar je veroorzaakt schade elders.', 'The number meets the target, but you cause harm elsewhere.')],
      [L('Data vervormen', 'Distorting the data'), L('Hier verandert alleen het cijfer. Het werk blijft zoals het was.', 'Here only the number changes. The work stays as it was.')],
      [L('Waaraan je het merkt', 'How you notice it'), L('Een team dat maand na maand precies het doel haalt, vervormt waarschijnlijk de data.', 'A team that hits the target exactly, month after month, is probably distorting the data.')],
    ],
    work: L('Je wilt 8.000 stappen per dag zetten. Een wandeling in je pauze helpt. Rondjes lopen terwijl je hoort te slapen kost je nachtrust, en met de teller schudden verandert alleen de teller.', 'You want to walk 8,000 steps a day. A walk in your break helps. Laps when you should be asleep cost you your rest, and shaking the counter changes only the counter.'),
  },

  'perf.goals.linesight.example': {
    shape: 'whyhow',
    name: L('Een cascade in twee richtingen', 'A cascade in both directions'),
    ...own,
    alt: L('Vier niveaus onder elkaar: fabriek, afdeling, team en jouw werk. Links omlaag “hoe”, rechts omhoog “waarom”.', 'Four levels: plant, department, team and your work. Down on the left “how”, up on the right “why”.'),
    draw: { how: L('hoe?', 'how?'), why: L('waarom?', 'why?'), levels: [L('fabrieksdoel', 'plant goal'), L('afdelingsdoel', 'department goal'), L('teamdoel', 'team goal'), L('jouw werk', 'your work')] },
    parts: [
      [L('De niveaus', 'The levels'), L('Het fabrieksdoel wordt een afdelingsdoel, dan een teamdoel en ten slotte jouw werk.', 'The plant goal becomes a department goal, then a team goal and finally your work.')],
      [L('Omlaag: hoe?', 'Downwards: how?'), L('Als je omlaag leest, zie je hoe het doel erboven gehaald wordt.', 'Reading downwards, you see how the goal above will be reached.')],
      [L('Omhoog: waarom?', 'Upwards: why?'), L('Als je omhoog leest, zie je waarom dit werk nodig is.', 'Reading upwards, you see why this work is needed.')],
      [L('Zichtlijn', 'Line of sight'), L('Je hebt zichtlijn als je kunt zeggen wat jouw werk aan de doelen erboven bijdraagt.', 'You have line of sight when you can say what your work adds to the goals above.')],
    ],
    work: L('Een festival wil blije bezoekers. Daarom wil het barteam een korte rij, en daarom bestel jij op tijd ijs. Lees het ook omhoog: waarom bestel je dat ijs?', 'A festival wants happy visitors. So the bar team wants a short queue, and so you order ice in time. Read it upwards too: why do you order that ice?'),
  },

  'perf.goals.translate.control': {
    shape: 'rings',
    name: L('Grip, invloed, niet bij', 'Control, influence, cannot touch'),
    by: L('Naar de cirkels van Stephen Covey (1989), door ons aangepast', 'After Stephen Covey’s circles (1989), adapted by us'),
    source: 'https://en.wikipedia.org/wiki/The_7_Habits_of_Highly_Effective_People',
    alt: L('Drie ringen: in de kern waar het team grip op heeft, daaromheen wat het beïnvloedt, buiten waar het niet bij kan.', 'Three rings: at the core what the team controls, around it what it influences, outside what it cannot touch.'),
    draw: { rings: [L('grip', 'control'), L('invloed', 'influence'), L('niet bij', 'cannot touch')] },
    parts: [
      [L('Grip', 'Control'), L('Dit kan het team zelf veranderen. Kies hier het teamdoel.', 'The team can change this itself. Choose the team goal here.')],
      [L('Invloed', 'Influence'), L('Dit krijgt het team alleen met hulp van anderen in beweging.', 'The team can only move this with help from others.')],
      [L('Niet bij', 'Cannot touch'), L('Hier kan het team niets aan veranderen, dus een teamdoel hierop heeft geen zin.', 'The team cannot change this, so a team goal here makes no sense.')],
    ],
    work: L('Een voetbalteam bepaalt zelf hoe vaak het traint. Het kan de gemeente om een lamp bij het veld vragen. Aan het weer verandert het niets.', 'A football team decides for itself how often it trains. It can ask the council for a floodlight. It cannot change the weather.'),
  },

  'perf.goals.translate.means': {
    shape: 'rollup',
    name: L('Tellen de teamdoelen op?', 'Do the team goals add up?'),
    ...own,
    alt: L('Het doel erboven als balk, de teamdoelen eronder op dezelfde schaal en het ongedekte stuk gestreept.', 'The goal above as a bar, the team goals under it on the same scale and the uncovered piece dashed.'),
    draw: {
      unit: L('uur', 'hours'), goal: { name: L('doel erboven', 'goal above'), n: 10 }, teams: L('toegezegd', 'promised'),
      parts: [{ name: L('team 1'), n: 4 }, { name: L('team 2'), n: 3 }], gap: L('niet gedekt', 'not covered'),
    },
    parts: [
      [L('Optellen', 'Adding up'), L('Tel op wat de teams hebben toegezegd en leg dat naast het doel erboven.', 'Add up what the teams have promised and lay it next to the goal above.')],
      [L('Niet gedekt', 'Not covered'), L('Voor dit stuk heeft nog niemand iets beloofd. Zoek uit wie het op zich neemt.', 'Nobody has promised anything for this piece yet. Find out who will take it on.')],
      [L('Middelen', 'Means'), L('Vraag elk team hoe het er gaat komen. Zonder antwoord heb je alleen een wens.', 'Ask each team how it will get there. Without an answer you only have a wish.')],
    ],
    work: L('Een vereniging wil 10 uur minder werk per week. Team 1 belooft 4 uur en team 2 belooft 3 uur. Wie neemt de laatste 3 uur?', 'A club wants 10 hours less work a week. Team 1 promises 4 hours and team 2 promises 3 hours. Who takes the last 3 hours?'),
  },

  'perf.goals.hoshin.breakthrough': {
    shape: 'stepline',
    name: L('Doorbraak of dagelijkse sturing', 'Breakthrough or daily management'),
    by: L('Onderscheid uit hoshin kanri (Japan)', 'A distinction from hoshin kanri (Japan)'),
    source: HOSHIN,
    alt: L('Boven een lijn die rond de standaard blijft, onder een lijn die een trede omhoog gaat.', 'Above, a line staying around the standard; below, a line that takes a step up.'),
    draw: { hold: L('Dagelijkse sturing', 'Daily management'), holdNote: L('het gewone werk op standaard', 'the normal work at its standard'), leap: L('Doorbraak', 'Breakthrough'), leapNote: L('een echte verandering', 'a real change') },
    parts: [
      [L('Dagelijkse sturing', 'Daily management'), L('De werkwijze is goed, en je zorgt dat iedereen haar blijft volgen.', 'The way of working is good, and you make sure everyone keeps to it.')],
      [L('Doorbraak', 'Breakthrough'), L('Met de huidige werkwijze kom je er niet, dus er is een nieuwe nodig.', 'The current way of working will not get you there, so you need a new one.')],
      [L('Vraag je af', 'Ask yourself'), L('Vraagt dit doel een nieuwe werkwijze, of alleen een vaste?', 'Does this goal need a new way of working, or only a steady one?')],
    ],
    work: L('Een winkel elke dag netjes openen hoort bij de dagelijkse sturing. Dit jaar ook online gaan verkopen is een doorbraak.', 'Opening a tidy shop every day is daily management. Starting to sell online this year is a breakthrough.'),
  },

  'perf.goals.hoshin.means': {
    shape: 'handdown',
    name: L('Middel wordt doel', 'The means becomes a goal'),
    by: L('Naar de praktijk van hoshin kanri (Japan); het voorbeeld is van ons', 'After hoshin kanri practice (Japan); the example is ours'),
    source: 'https://www.leanproduction.com/hoshin-kanri/',
    alt: L('Drie niveaus: links het doel, rechts het middel. Het middel van een niveau wordt het doel van het niveau eronder.', 'Three levels: goal on the left, means on the right. One level’s means becomes the next level’s goal.'),
    draw: {
      levels: [
        { who: L('de vereniging', 'the club'), goal: L('meer leden', 'more members'), means: L('betere trainingen', 'better training') },
        { who: L('de trainers', 'the coaches'), goal: L('betere trainingen', 'better training'), means: L('een vaste opbouw', 'a fixed structure') },
        { who: L('het jeugdteam', 'the youth team'), goal: L('een vaste opbouw', 'a fixed structure'), means: L('een kaart per training', 'a card per session') },
      ],
    },
    parts: [
      [L('Doel, links', 'Goal, on the left'), L('Hier staat wat een niveau wil bereiken.', 'This is what a level wants to achieve.')],
      [L('Middel, rechts', 'Means, on the right'), L('Hier staat hoe het daar wil komen. Het niveau eronder maakt daar zijn doel van.', 'This is how it wants to get there. The level below makes that its goal.')],
      [L('De vraag', 'The question'), L('Elk niveau vraagt: wat betekent dit voor ons, en met welke middelen komen we er?', 'Each level asks: what does this mean for us, and by what means will we get there?')],
    ],
    work: L('De vereniging wil meer leden, door betere trainingen. Daarvoor kiezen de trainers een vaste opbouw. Het jeugdteam werkt die uit in een kaart per training.', 'The club wants more members, through better training. For that the coaches choose a fixed structure. The youth team works it out in a card per session.'),
  },

  'perf.goals.hoshin.catchball': {
    shape: 'catchball',
    name: L('Catchball'),
    by: L('Gewoonte uit hoshin kanri (Japan)', 'A habit from hoshin kanri (Japan)'),
    source: HOSHIN,
    alt: L('Een bal gaat omlaag als concept en weer omhoog als antwoord, tussen twee niveaus.', 'A ball goes down as a draft and comes back up as an answer, between two levels.'),
    draw: { top: L('niveau erboven', 'level above'), bottom: L('niveau eronder', 'level below'), down: L('concept', 'draft'), up: L('antwoord', 'answer'), again: L('heen en weer', 'back and forth') },
    parts: [
      [L('Concept', 'Draft'), L('Het niveau erboven stuurt een voorstel omlaag dat nog kan veranderen.', 'The level above sends down a proposal that can still change.')],
      [L('Antwoord', 'Answer'), L('Het niveau eronder zegt wat het kan, wat het nodig heeft en waar het aan twijfelt.', 'The level below says what it can do, what it needs and what it doubts.')],
      [L('Een twijfel', 'A doubt'), L('Een twijfel is informatie en geen weerstand. Je kunt er het concept mee verbeteren.', 'A doubt is information and not resistance. You can use it to improve the draft.')],
      [L('Waar het om gaat', 'The point'), L('Het concept gaat heen en weer tot er een plan ligt waar mensen in geloven.', 'The draft goes back and forth until there is a plan people believe in.')],
    ],
    work: L('“Zullen we in augustus naar Italië?” vraagt de een. “Graag, maar dan is het mij te heet en te duur,” zegt de ander. Samen maken ze er juni van.', '“Shall we go to Italy in August?” asks one. “I’d love to, but August is too hot and too expensive for me,” says the other. Together they make it June.'),
  },

  'perf.goals.hoshin.matrix': {
    shape: 'xmatrix',
    name: L('De X-matrix', 'The X-matrix'),
    by: L('Uit de praktijk van hoshin kanri, door ons vereenvoudigd; de bedenker is niet bekend', 'From hoshin kanri practice, simplified by us; the originator is unknown'),
    source: 'https://asana.com/resources/hoshin-kanri.md',
    alt: L('Een X verdeelt een vierkant in vier lijsten: doorbraakdoelen, jaardoelen, verbeterprioriteiten en maatstaven, met stippen en eigenaren.', 'An X splits a square into four lists: breakthrough objectives, annual objectives, improvement priorities and measures, with dots and owners.'),
    draw: {
      sides: [L('doorbraakdoelen', 'breakthrough objectives'), L('jaardoelen', 'annual objectives'), L('verbeterprioriteiten', 'improvement priorities'), L('maatstaven', 'measures')],
      owners: L('eigenaren', 'owners'), key: L('wat bij elkaar hoort', 'two lines belong together'),
    },
    parts: [
      [L('Zo lees je hem', 'How to read it'), L('Begin onderaan bij de doorbraakdoelen en ga met de klok mee.', 'Start at the bottom with the breakthrough objectives and go clockwise.')],
      [L('Jaardoelen en verbeterprioriteiten', 'Annual objectives and priorities'), L('Links staat wat dit jaar moet lukken en bovenaan welk verbeterwerk daarvoor nodig is.', 'The left shows what must work this year. The top shows the improvement work it takes.')],
      [L('Maatstaven en eigenaren', 'Measures and owners'), L('Rechts staat waaraan je het ziet en onder het vierkant wie ervoor zorgt.', 'The right shows how you will see it, and below the square is who takes care of it.')],
      [L('Stippen', 'Dots'), L('Een stip laat zien dat twee regels bij elkaar horen. Zonder stip hangt een regel los.', 'A dot shows that two lines belong together. A line without a dot hangs loose.')],
    ],
    work: L('Een vereniging wil meer leden. Dit jaar moeten er 40 bij komen, door open trainingen te houden. Ze telt de aanmeldingen, en Noor is de eigenaar.', 'A club wants more members. This year 40 should join, by holding open training sessions. It counts the sign-ups, and Noor is the owner.'),
  },

  'perf.goals.ownership.clash': {
    shape: 'tug',
    name: L('Doelconflict', 'Goal conflict'),
    ...own,
    alt: L('Twee mensen trekken aan hetzelfde touw, elk met een eigen doel; de knoop in het midden lijdt.', 'Two people pull the same rope, each with their own goal; the knot in the middle suffers.'),
    draw: { sides: [{ team: L('Verkoop', 'Sales'), goal: L('meer volume', 'more volume') }, { team: L('Fabriek', 'Plant'), goal: L('lage voorraad', 'low stock') }], knot: L('levertijd', 'delivery time'), suffer: L('botsing', 'clash') },
    parts: [
      [L('Doelconflict', 'Goal conflict'), L('Twee afdelingen hebben elk een logisch doel. Meer volume en een lage voorraad werken elkaar tegen.', 'Two departments each have a sensible goal. More volume and low stock work against each other.')],
      [L('Waarom je het niet ziet', 'Why you miss it'), L('Een cascade die alleen omlaag loopt, laat de botsing nooit zien.', 'A cascade that only runs downwards never shows the clash.')],
      [L('Zo vind je het', 'How to find it'), L('Leg de doelen van buurafdelingen naast elkaar en zoek waar ze aan elkaar trekken.', 'Lay the goals of neighbouring departments side by side and look for where they pull apart.')],
    ],
    work: L('In een restaurant wil de bediening alle tafels vol, en de keuken wil een rustige avond. De gast merkt het, want hij wacht een uur op zijn eten.', 'In a restaurant the waiters want every table full, and the kitchen wants a quiet evening. The guest notices, because he waits an hour for his food.'),
  },

  'perf.goals.onepage.page': {
    shape: 'ogsm',
    name: L('OGSM op één A4', 'OGSM on one page'),
    by: L('Herkomst onduidelijk: bronnen noemen MBO, Japanse autofabrikanten en Procter & Gamble', 'Origin unclear: sources name MBO, Japanese car makers and Procter & Gamble'),
    source: 'https://en.wikipedia.org/wiki/OGSM',
    alt: L('Eén vel: Objective bovenaan, dan Goals en Strategies, onderaan de Measures als dashboard en actieplan.', 'One sheet: Objective on top, then Goals and Strategies, the Measures at the bottom as dashboard and action plan.'),
    draw: { objective: L('Objective'), goals: L('Goals'), strategies: L('Strategies'), dash: L('dashboard'), action: L('actieplan', 'action plan') },
    parts: [
      [L('Objective'), L('Dit is de richting, opgeschreven in gewone woorden.', 'This is the direction, written in plain words.')],
      [L('Goals'), L('Aan deze cijfers zie je aan het eind of de Objective bereikt is.', 'These numbers tell you at the end whether the Objective was reached.')],
      [L('Strategies'), L('Dit zijn de routes die je kiest, terwijl je ook serieus anders had gekund.', 'These are the routes you choose, although you had serious alternatives.')],
      [L('Measures'), L('Het dashboard laat zien of elke route werkt. Het actieplan zegt wie wat wanneer doet.', 'The dashboard shows whether each route works. The action plan says who does what by when.')],
    ],
    work: L('Een zwemclub wil dat elk kind hier veilig leert zwemmen (O), met 60 diploma’s in juni (G). Ze kiest voor meer lesuren en niet voor een tweede bad (S).', 'A swimming club wants every child to learn to swim safely here (O), with 60 certificates by June (G). It chooses more lesson hours and not a second pool (S).'),
  },

  'perf.goals.ogsmrun.lower': {
    shape: 'handdown',
    name: L('Een pagina een niveau lager', 'A page one level down'),
    by: L('Naar het idee van hoshin kanri (Japan)', 'After the idea of hoshin kanri (Japan)'),
    source: 'https://www.leanproduction.com/hoshin-kanri/',
    alt: L('Twee pagina’s onder elkaar: de Strategy van de bovenste pagina wordt de Objective van de onderste.', 'Two pages: the Strategy of the upper page becomes the Objective of the lower one.'),
    draw: {
      levels: [
        { who: L('pagina erboven', 'page above'), goal: L('Objective'), means: L('Strategy') },
        { who: L('pagina van de afdeling', 'the department’s page'), goal: L('Objective'), means: L('Strategy') },
      ],
    },
    parts: [
      [L('De pijl', 'The arrow'), L('De afdeling neemt een Strategy van de pagina erboven als eigen Objective.', 'The department takes a Strategy from the page above as its own Objective.')],
      [L('Eigen keuzes', 'Its own choices'), L('Op de pagina van de afdeling staan eigen Goals, Strategies en Measures.', 'On the department’s page are its own Goals, Strategies and Measures.')],
      [L('Eerst antwoorden', 'Answering first'), L('Laat de afdeling reageren voordat haar pagina vaststaat, zoals bij catchball.', 'Let the department respond before its page is fixed, as in catchball.')],
    ],
    work: L('Een school kiest als Strategy: eerst goed leren lezen. De leerkrachten van groep 3 maken daar hun Objective van en bedenken zelf hoe ze dat aanpakken.', 'A school chooses as a Strategy: reading comes first. The Year 1 teachers make that their Objective and work out for themselves how to do it.'),
  },

  'perf.goals.ogsmfit.which': {
    shape: 'pages3',
    name: L('Welke pagina bij welke vraag', 'Which page for which question'),
    ...own,
    alt: L('Drie pagina’s met een schets: OGSM, strategy map en A3, elk met de vraag die ze beantwoorden.', 'Three page sketches: OGSM, strategy map and A3, each with the question it answers.'),
    draw: {
      pages: [
        { kind: 'grid', name: L('OGSM'), ask: L('Wat kiezen we en wie doet wat?', 'What do we choose, and who does what?') },
        { kind: 'map', name: L('Strategy map'), ask: L('Wat drijft wat aan?', 'What drives what?') },
        { kind: 'a3', name: L('A3'), ask: L('Waar komt dit ene probleem vandaan?', 'Where does this one problem come from?') },
      ],
    },
    parts: [
      [L('Wat kiezen we en wie doet wat?', 'What do we choose, and who does what?'), L('Pak een OGSM als een team een richting voor het jaar moet kiezen.', 'Use an OGSM when a team has to choose a direction for the year.')],
      [L('Wat drijft wat aan?', 'What drives what?'), L('Teken een strategy map als managers het oneens zijn over de verbanden.', 'Draw a strategy map when managers disagree about the links.')],
      [L('Waar komt dit ene probleem vandaan?', 'Where does this one problem come from?'), L('Werk een A3 uit als je de oorzaak nog niet kent.', 'Work out an A3 when you do not know the cause yet.')],
      [L('En de grootte van het team?', 'And the size of the team?'), L('Die beslist niet. Kijk naar de vraag waar de klant op vastzit.', 'That does not decide. Look at the question the client is stuck on.')],
    ],
    work: L('In een buurthuis vindt de een dat meer activiteiten vrijwilligers trekken. De ander denkt dat ze juist afhaken door de drukte. Teken dan samen eerst een strategy map.', 'In a community centre one person says that more activities attract volunteers. Another thinks the extra work drives them away. Then draw a strategy map together first.'),
  },

  'perf.goals.ogsmtest.proof': {
    shape: 'ogsm',
    name: L('Waar een pagina stukloopt', 'Where a page breaks'),
    ...own,
    alt: L('Een OGSM-pagina met vier genummerde zwakke plekken: activiteit als strategie, geen eigenaar, geen ritme en de claim “bewezen”.', 'An OGSM page with four numbered weak spots: activity as strategy, no owner, no rhythm and the claim “proven”.'),
    draw: {
      objective: L('Objective'), goals: L('Goals'), strategies: L('Strategies'), dash: L('dashboard'), action: L('actieplan', 'action plan'),
      marks: [L('activiteit', 'activity'), L('geen eigenaar', 'no owner'), L('geen ritme', 'no rhythm'), L('“bewezen”', '“proven”')],
    },
    parts: [
      [L('1. Activiteit als Strategy', '1. Activity as a Strategy'), L('Een activiteit kun je afronden zonder dat er iets beter wordt.', 'You can finish an activity without anything getting better.')],
      [L('2. Geen eigenaar', '2. No owner'), L('Als een Goal van “het team” is, slaat niemand alarm wanneer het misgaat.', 'When a Goal belongs to “the team”, nobody raises the alarm when it goes wrong.')],
      [L('3. Geen ritme', '3. No rhythm'), L('Wie het dashboard niet geregeld bespreekt, kan ook niet op tijd bijsturen.', 'If you do not discuss the dashboard regularly, you cannot adjust in time either.')],
      [L('4. “Bewezen”', '4. “Proven”'), L('Dat zeggen sommigen over de hele pagina. Vraag dan welk onderzoek ze bedoelen.', 'Some people say this about the whole page. Then ask which study they mean.')],
    ],
    work: L('Een roeivereniging heeft een mooie Objective. Als Strategy staat er “een nieuwe website”, achter de Goals staat “iedereen”, en sinds januari keek niemand meer op de pagina. Welke zwakke plekken zie je?', 'A rowing club has a fine Objective. As a Strategy it says “a new website”, the Goals belong to “everyone”, and nobody has opened the page since January. Which weak spots do you see?'),
  },

  'perf.goals.okrbasics.outcome': {
    shape: 'okr',
    name: L('Objective en kernresultaten', 'Objective and key results'),
    by: L('Andy Grove bij Intel, jaren zeventig; bekend geworden door John Doerr', 'Andy Grove at Intel, 1970s; made widely known by John Doerr'),
    source: 'https://en.wikipedia.org/wiki/Objectives_and_key_results',
    alt: L('Bovenaan de objective, eronder drie kernresultaten van een niveau naar een ander, onderaan een actie.', 'The objective on top, three key results from one level to another below, an action at the bottom.'),
    draw: {
      objective: L('thuis weer samen eten', 'eat together at home again'),
      results: [
        { name: L('avonden aan tafel per week', 'evenings at the table a week'), from: 2, to: 5 },
        { name: L('gezinsleden die meekoken', 'family members who cook'), from: 1, to: 3 },
        { name: L('afhaalmaaltijden per maand', 'takeaways a month'), from: 6, to: 2 },
      ],
      actions: L('actie: weekmenu ophangen', 'action: put up a weekly menu'),
    },
    parts: [
      [L('Objective'), L('Dit zegt in gewone woorden waar je heen wilt.', 'This says in plain words where you want to go.')],
      [L('Kernresultaten', 'Key results'), L('Aan deze cijfers zie je of er echt iets anders is, van het niveau nu naar straks.', 'These numbers show whether something is really different, from the level now to later.')],
      [L('Actie: weekmenu ophangen', 'Action: put up a weekly menu'), L('Dit is een taak om de cijfers te bewegen. Werkt hij niet, dan kies je een andere.', 'This is a task to move the numbers. If it does not work, you choose another one.')],
    ],
    work: L('Een gezin wil thuis weer samen eten. Het telt de avonden aan tafel per week, de gezinsleden die meekoken en de afhaalmaaltijden per maand.', 'A family wants to eat together at home again. It counts the evenings at the table a week, the family members who cook and the takeaways a month.'),
  },

  'perf.goals.okrwrite.score': {
    shape: 'scorebar',
    name: L('Een kernresultaat scoren', 'Scoring a key result'),
    by: L('De schaal van 0,0 tot 1,0 komt van Google; de rekenmanier is van ons', 'The scale from 0.0 to 1.0 is Google’s; the way of working it out is ours'),
    source: 'https://www.whatmatters.com/resources/google-okr-playbook',
    alt: L('Een lijn van de baseline naar het niveau dat je wilt, met de bereikte waarde en de score als aandeel van de afstand.', 'A line from the baseline to the level you want, with the level reached and the score as a share of the distance.'),
    draw: { unit: L('km'), from: 5, to: 25, reached: 17, start: L('baseline'), end: L('niveau', 'level'), now: L('bereikt', 'reached'), score: L('score') },
    parts: [
      [L('Afstand', 'Distance'), L('Dit is de weg van de baseline naar het niveau dat je wilt.', 'This is the way from the baseline to the level you want.')],
      [L('Score'), L('Dit is het deel van de afstand dat je hebt bereikt. Het is geen cijfer voor mensen.', 'This is the part of the distance you have reached. It is not a grade for people.')],
      [L('Gesprek', 'Talk'), L('Bespreek samen hoe het zo kwam. Daar leer je meer van dan van de score.', 'Discuss together how it came about. That teaches you more than the score.')],
    ],
    work: L('Je liep 5 km per week hard en wilde naar 25 km. Je haalt 17 km. Dat zijn 12 van de 20 extra kilometers, dus de score is 0,6.', 'You were running 5 km a week and wanted to reach 25 km. You get to 17 km. That is 12 of the 20 extra kilometres, so the score is 0.6.'),
  },

  'perf.goals.okrstretch.kinds': {
    shape: 'expect',
    name: L('Toegezegd of reikdoel', 'Committed or aspirational'),
    by: L('Uit het OKR-draaiboek van Google', 'From Google’s OKR playbook'),
    source: 'https://www.whatmatters.com/resources/google-okr-playbook',
    alt: L('Twee schalen van 0 tot 1: toegezegd wordt op 1,0 verwacht, een reikdoel rond 0,7 met veel spreiding.', 'Two scales from 0 to 1: committed is expected at 1.0, aspirational around 0.7 with wide spread.'),
    draw: {
      rows: [
        { name: L('Toegezegd', 'Committed'), note: L('dit gaan we halen', 'we will achieve this'), at: 1, low: 0.95, high: 1 },
        { name: L('Reikdoel', 'Aspirational'), note: L('zonder duidelijke route', 'with no clear path yet'), at: 0.7, low: 0.35, high: 0.95 },
      ],
    },
    parts: [
      [L('Toegezegd', 'Committed'), L('Iedereen is het eens: dit gaan we halen. Lukt het niet, dan leg je uit waarom.', 'Everyone agrees: we will achieve this. If it fails, you explain why.')],
      [L('Reikdoel', 'Aspirational'), L('Google verwacht hier gemiddeld 0,7. De ene keer haal je veel meer dan de andere.', 'Google expects 0.7 on average here. Some of these goals get much further than others.')],
      [L('Etiket', 'Label'), L('Zet bij elke regel welke soort het is, zodat niemand een poging voor een belofte aanziet.', 'Mark every line with its kind, so that nobody takes an attempt for a promise.')],
    ],
    work: L('Een bakker zegt toe dat hij voortaan ook op maandag open is. Zijn brood in vijf andere winkels verkopen is een reikdoel.', 'A baker commits to opening on Mondays from now on. Selling his bread in five other shops is an aspirational goal.'),
  },

  'perf.goals.okrstretch.kpi': {
    shape: 'cycleback',
    name: L('KPI wordt even kernresultaat', 'A KPI becomes a key result for a while'),
    ...own,
    alt: L('Een kring van vier stappen: KPI, zakt weg, kernresultaat, nieuwe werkwijze houdt stand, en terug naar KPI.', 'A ring of four steps: KPI, drifts, key result, the new way holds, and back to KPI.'),
    draw: { phases: [L('KPI'), L('zakt weg', 'drifts'), L('kernresultaat', 'key result'), L('werkwijze houdt stand', 'new way holds')], back: L('weer KPI', 'a KPI again') },
    parts: [
      [L('KPI'), L('Dit cijfer bewaakt werk dat moet blijven lopen.', 'This number keeps watch on work that must keep running.')],
      [L('Het cijfer zakt weg', 'The number drifts'), L('Er is een nieuwe werkwijze nodig. Daarom wordt het cijfer tijdelijk een kernresultaat.', 'A new way of working is needed. So the number becomes a key result for a while.')],
      [L('De nieuwe werkwijze houdt stand', 'The new way holds'), L('Het team hoeft er niet meer extra aan te trekken. Het cijfer is weer KPI.', 'The team no longer has to give it extra attention. The number is a KPI again.')],
    ],
    work: L('Bij een sportschool komen steeds minder mensen naar de les. Het team probeert een kwartaal lang een andere manier van inschrijven. Als dat goed blijft gaan, volgt het de opkomst weer gewoon.', 'At a gym fewer and fewer people come to class. For a quarter the team tries another way of booking. If that keeps working, it simply tracks attendance again.'),
  },

  'perf.goals.okrpay.sandbag': {
    shape: 'loop',
    name: L('Als de beloning de score volgt', 'When pay follows the score'),
    ...own,
    alt: L('Kring van vier: laag inzetten, doel gehaald, hoge score, bonus, en dan weer laag inzetten.', 'A ring of four: aim low, goal met, high score, bonus, and then aim low again.'),
    draw: { steps: [L('laag inzetten', 'aim low'), L('doel gehaald', 'goal met'), L('hoge score', 'high score'), L('bonus')] },
    parts: [
      [L('Laag inzetten', 'Aim low'), L('Je belooft minder dan je kunt, zodat je het zeker haalt. Dat heet sandbagging.', 'You promise less than you can do, so that you are sure to make it. That is sandbagging.')],
      [L('Doel gehaald, hoge score', 'Goal met, high score'), L('Dat ziet er goed uit, maar het zegt weinig over wat je had gekund.', 'That looks good, but it says little about what you could have done.')],
      [L('Bonus'), L('Laag inzetten leverde geld op, dus de volgende keer doe je het weer.', 'Aiming low earned you money, so you do it again next time.')],
      [L('De bonus weghalen', 'Taking the bonus away'), L('Dat haalt één reden weg, maar het spelen met cijfers stopt er niet helemaal door.', 'That removes one reason, but it does not fully stop people playing with the numbers.')],
    ],
    work: L('Een kind krijgt zakgeld voor elk gehaald doel. Het belooft één keer per week zijn kamer op te ruimen, want elke dag is riskant.', 'A child gets pocket money for every goal it meets. It promises to tidy its room once a week, because every day is risky.'),
  },

  'perf.goals.wig.board': {
    shape: 'fourdx',
    name: L('4DX: vier disciplines', '4DX: four disciplines'),
    by: L('McChesney, Covey en Huling (FranklinCovey), 2012', 'McChesney, Covey and Huling (FranklinCovey), 2012'),
    source: FOURDX.source,
    alt: L('Vier genummerde disciplines onder elkaar, omgeven door de wervelwind van het dagelijkse werk.', 'Four numbered disciplines, surrounded by the whirlwind of daily work.'),
    draw: { wind: L('de wervelwind', 'the whirlwind'), four: [L('het allerbelangrijkste', 'the wildly important'), L('voorlopende cijfers', 'lead measures'), L('scorebord', 'scoreboard'), L('vast ritme', 'fixed rhythm')] },
    parts: [
      [L('De wervelwind', 'The whirlwind'), L('Dit is al het dagelijkse werk. De vier disciplines beschermen daarin één verbetering.', 'This is all the daily work. The four disciplines protect one improvement inside it.')],
      [L('1. Het allerbelangrijkste', '1. The wildly important'), L('Kies een doel dat je met alleen het dagelijkse werk niet haalt.', 'Choose a goal that daily work alone will not reach.')],
      [L('2. Voorlopende cijfers', '2. Lead measures'), L('Werk aan cijfers die het resultaat voorspellen en die het team zelf kan beïnvloeden.', 'Work on numbers that predict the result and that the team can influence.')],
      [L('3. Scorebord', '3. Scoreboard'), L('Hierop ziet het team in één blik of het wint.', 'Here the team sees at a glance whether it is winning.')],
      [L('4. Vast ritme', '4. Fixed rhythm'), L('Elke week vertelt ieder hoe zijn toezegging uitpakte en doet hij een nieuwe.', 'Every week each person says how their promise turned out and makes a new one.')],
    ],
    work: L('Een voetbalclub heeft het druk en kiest toch één doel: elk team begint op tijd. Elke dinsdag kijkt het bestuur naar de stand.', 'A football club is busy and still picks one goal: every team starts on time. Every Tuesday the committee looks at the score.'),
  },

  'perf.goals.wigrun.scoreboard': {
    shape: 'wigboard',
    name: L('Een spelersbord', 'A players’ scoreboard'),
    ...FOURDX,
    alt: L('Een whiteboard: het doel bovenaan, een grafiek van het achterlopende cijfer met het doel als lijn, en twee voorlopende cijfers per week.', 'A whiteboard: the goal on top, a chart of the lag measure with the goal as a line, and two lead measures by week.'),
    draw: {
      goal: L('van 70% naar 90% opkomst', 'attendance from 70% to 90%'), lag: { name: L('achterlopend: opkomst', 'lag: attendance'), min: 60, aim: 90, values: [70, 72, 75, 74, 80, 83] }, aimName: L('doel', 'goal'),
      leads: [
        { name: L('voorlopend: herinnering', 'lead: reminder'), hits: [false, true, true, true, true, true] },
        { name: L('voorlopend: meerijlijst', 'lead: lift list'), hits: [false, false, true, false, true, true] },
      ],
    },
    parts: [
      [L('Achterlopend: opkomst', 'Lag: attendance'), L('Hieraan zie je of het doel dichterbij komt.', 'This shows whether the goal is getting closer.')],
      [L('Voorlopend: herinnering', 'Lead: reminder'), L('Een vinkje betekent dat het bestuur die week een bericht stuurde.', 'A tick means that the committee sent a message that week.')],
      [L('Voorlopend: meerijlijst', 'Lead: lift list'), L('Een vinkje betekent dat iedereen die week op tijd vervoer had.', 'A tick means that everyone had a lift in time that week.')],
      [L('De vijf seconden', 'The five seconds'), L('Moet je langer kijken om te zien of je wint, maak het bord dan eenvoudiger.', 'If it takes longer to see whether you are winning, make the board simpler.')],
    ],
    work: L('Een koor wil bij de repetities van 70% naar 90% opkomst. Het tekent dit bord zelf op een whiteboard. Na zes weken staat de opkomst op 83%.', 'A choir wants to raise attendance from 70% to 90% at rehearsals. It draws this board itself on a whiteboard. After six weeks attendance is at 83%.'),
  },

  'perf.goals.wigrun.session': {
    shape: 'steps',
    name: L('De wekelijkse WIG-sessie', 'The weekly WIG session'),
    ...FOURDX,
    alt: L('Drie stappen omlaag: melden, naar het bord kijken, nieuwe toezeggingen doen.', 'Three steps down: report, look at the board, make new promises.'),
    draw: {
      steps: [
        { label: L('melden', 'report'), ask: L('Hoe ging je toezegging?', 'How did your promise go?') },
        { label: L('bord', 'board'), ask: L('Zijn we aan het winnen?', 'Are we winning?') },
        { label: L('toezeggen', 'promise'), ask: L('Wat doe ik deze week?', 'What will I do this week?') },
      ],
    },
    parts: [
      [L('Hoe ging je toezegging?', 'How did your promise go?'), L('Ieder zegt kort wat er van vorige week gelukt is.', 'Each person says briefly what worked out of last week’s promise.')],
      [L('Zijn we aan het winnen?', 'Are we winning?'), L('Kijk samen naar het bord en zie of het doel dichterbij komt.', 'Look at the board together and see whether the goal is getting closer.')],
      [L('Wat doe ik deze week?', 'What will I do this week?'), L('Toezeggen doe je zelf: kies een of twee dingen die het bord het meest bewegen.', 'You make the promise yourself: choose one or two things that move the board most.')],
      [L('Vast moment', 'Fixed time'), L('Kom minstens elke week bij elkaar, hooguit 20 tot 30 minuten, en alleen voor de WIG.', 'Meet at least every week, for 20 to 30 minutes at most, and only about the WIG.')],
    ],
    work: L('“Ik heb de cateraar gebeld, en dat is geregeld,” zegt een vrijwilliger van het buurtfeest. “Deze week vraag ik twee ouders om achter de bar te staan.”', '“I rang the caterer, and that is arranged,” says a volunteer for the street party. “This week I will ask two parents to run the bar.”'),
  },

  'perf.goals.wigfit.fit': {
    shape: 'taskask',
    name: L('Past 4DX hier?', 'Does 4DX fit here?'),
    ...own,
    alt: L('Drie vragen onder elkaar met vier uitkomsten: eerst een A3, eerst een leerdoel, 4DX past slecht, of 4DX past.', 'Three questions with four outcomes: first an A3, first a learning goal, 4DX fits badly, or 4DX fits.'),
    draw: {
      ask: [L('Oorzaak bekend?', 'Cause known?'), L('Werkwijze nieuw?', 'Method new?'), L('Zit een ander aan de knoppen?', 'Does someone else hold the levers?')],
      out: [L('begin met een A3', 'start with an A3'), L('eerst een leerdoel', 'a learning goal first'), L('4DX past slecht', '4DX fits badly'), L('4DX past goed', '4DX fits well')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      [L('Oorzaak bekend?', 'Cause known?'), L('Zo ja, ga dan verder. Zo nee, begin met een A3.', 'If yes, go on. If no, start with an A3.')],
      [L('Werkwijze nieuw?', 'Method new?'), L('Moet het team de werkwijze nog uitvinden, stel dan eerst een leerdoel.', 'If the team still has to work out the method, set a learning goal first.')],
      [L('Zit een ander aan de knoppen?', 'Does someone else hold the levers?'), L('4DX past slecht als het team minder dan 80 procent in de hand heeft.', '4DX fits badly when the team controls less than 80 percent.')],
      [L('4DX past goed', '4DX fits well'), L('Het team weet welke acties helpen en kan ze zelf uitvoeren.', 'The team knows which actions help and can carry them out itself.')],
    ],
    work: L('Een kantine wil kortere rijen. Ze weet dat op tijd bijbakken het verschil maakt, doet dat al jaren en beslist er zelf over. Hier past 4DX goed.', 'A canteen wants shorter queues. It knows that baking extra in time makes the difference, has done so for years and decides on it itself. 4DX fits well here.'),
  },

  'perf.goals.wigfit.count': {
    shape: 'twolines',
    name: L('De tellerval', 'The activity-count trap'),
    ...own,
    alt: L('Twee grafieken: het voorlopende cijfer stijgt naar bijna 100, het achterlopende blijft vlak.', 'Two charts: the lead measure climbs to nearly 100, the lag measure stays flat.'),
    draw: {
      leadName: L('voorlopend cijfer', 'lead measure'), lagName: L('achterlopend cijfer', 'lag measure'),
      lead: [40, 62, 78, 90, 96, 98, 98, 97], lag: [48, 50, 47, 49, 48, 50, 49, 48], note: L('de telling stijgt, het resultaat niet', 'the count rises, the result does not'),
    },
    parts: [
      [L('De gok', 'The bet'), L('Bij een voorlopend cijfer gok je dat deze actie het resultaat verbetert.', 'With a lead measure you bet that this action improves the result.')],
      [L('De tellerval', 'The activity-count trap'), L('Mensen werken voor het getal: de telling stijgt, het resultaat niet.', 'People work for the number: the count rises, the result does not.')],
      [L('Zo merk je het', 'How you notice it'), L('Leg het achterlopend cijfer ernaast, houd rekening met vertraging en ga op de vloer kijken.', 'Put the lag measure next to it, allow for the delay and go and look on the floor.')],
    ],
    work: L('Een bewaker tekent elk uur af dat hij zijn ronde heeft gelopen, maar hij zit achter zijn bureau. Het aantal inbraken blijft gelijk.', 'A guard signs every hour that he has walked his round, but he is sitting at his desk. The number of break-ins stays the same.'),
  },
};
