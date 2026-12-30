// Blueprint perf.goals, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.goals',
  topics: {
    goal: {
      1: L(
        ['Het doel, de KPI, de streefwaarde en de deadline uit elkaar houden en een doel één met naam genoemde verantwoordelijke geven.', 'Weten dat niet elk doel een getal hoeft en niet naar de makkelijkste telling grijpen.'],
        ['Tell the goal, the KPI, the target and the deadline apart and give a goal one named person who answers for it.', 'Know that not every objective needs a number and do not reach for the easiest count.'],
        ['De streefwaarde en de KPI als hetzelfde zien', 'Denken dat eigenaarschap van het hele team genoeg is', 'Een telling van activiteiten zien als maat voor het doel', 'Een teamresultaat in persoonlijke plakjes snijden'],
        ['Treating the target and the KPI as the same thing', 'Thinking ownership by the whole team is enough', 'Seeing a count of activities as the measure of the goal', 'Cutting a team result into personal slices'],
      ),
      2: L(
        ['Een geloofwaardig doel bouwen uit de eigen beste weken en vragen waarom als een voorstel eronder ligt.', 'Een resultaat lezen tegen bandbreedte en actiegrens, en zien wie na een nipte misser het meest in de verleiding komt.'],
        ['Build a believable target from the team’s own best weeks and ask why when a proposal sits below them.', 'Read a result against a range and a trigger, and see who is most tempted after a narrow miss.'],
        ['Een laag voorstel aannemen omdat mensen verdedigen wat ze zelf stellen', 'Een hoge ambitie stellen zonder te vragen wat er verandert', 'Stoppen bij elke week buiten de bandbreedte', 'Het team verdenken dat het verst van het doel zit'],
        ['Accepting a low proposal because people defend what they set', 'Setting a high ambition without asking what would change', 'Stopping for every week outside the range', 'Suspecting the team that is furthest from the target'],
      ),
      3: L(
        ['Kiezen welk soort doel past: wanneer je van leren naar presteren gaat, en wat voorgaat bij botsende doelen.', 'Een persoonlijk doel kiezen dat de groep helpt.'],
        ['Choose which kind of goal fits: when to move from learning to performing, and what comes first when goals clash.', 'Pick a personal goal that helps the group.'],
        ['Een leerdoel houden nadat de aanpak gekozen is', 'Een stretchdoel stellen zodra er iets werkt', 'Beide botsende doelen hoger zetten', 'Denken dat elk persoonlijk doel het teamdoel helpt'],
        ['Keeping a learning goal after the approach has been chosen', 'Setting a stretch goal as soon as something works', 'Raising both of two clashing goals', 'Thinking any personal goal helps the team goal'],
      ),
      4: L(
        ['Een debat over doelen eerlijk weergeven en per doel wegen of mensen het in de hand hebben en de methode bekend is.', 'Een doel herkennen dat via de data wordt gehaald.'],
        ['Give a fair account of a debate about goals and weigh per goal whether people control it and the method is known.', 'Recognise a target that is met through the data.'],
        ['Eén kant van het debat als uitkomst nemen', 'Denken dat een specifiek en moeilijk doel geen bijwerkingen heeft', 'Een veranderde telling een verbetering noemen', 'Een methode genoeg vinden terwijl anderen de uitkomst bepalen'],
        ['Taking one side of the debate as the result', 'Thinking a specific and hard goal has no side effects', 'Calling a changed way of counting an improvement', 'Treating a method as enough while others decide the outcome'],
      ),
    },
    cascade: {
      1: L(
        ['Een teamdoel naar boven lezen en zien of een team kan zeggen wat het aan het fabrieksdoel doet, en omlaag zien of duidelijk is hoe je er komt.'],
        ['Read a team goal upwards and see whether a team can say what it does for the plant goal, and downwards see whether it is clear how to get there.'],
        ['De uitvoering geven als antwoord op waarom', 'Denken dat een doorgestuurd doel een zichtlijn is', 'Elk nuttig teamdoel als verbonden met het fabrieksdoel zien'],
        ['Giving the how as the answer to why', 'Thinking a goal that was sent down gives line of sight', 'Treating any useful team goal as linked to the plant goal'],
      ),
      2: L(
        ['Het teamdoel op de eigen greep leggen, hulp afspreken voor wat het team alleen beïnvloedt, en optellen of het doel erboven gehaald wordt.', 'Een conceptdoel op een fout herkennen.'],
        ['Put the team goal on what the team controls, agree help for what it only influences, and add up whether the goal above is met.', 'Spot what is wrong with a draft goal.'],
        ['Het hele probleem bij één team leggen zodat het de ernst voelt', 'Gelijke percentages of aantallen als toets gebruiken', 'Een doel stellen op wat het team niet kan veranderen', 'Borden en planning controleren in plaats van de som'],
        ['Laying the whole problem on one team so it feels the weight', 'Using equal percentages or counts as the test', 'Setting a goal on what the team cannot change', 'Checking boards and timing instead of the sum'],
      ),
      3: L(
        ['Doorbraakdoelen onderscheiden van dagelijkse sturing.', 'Een middel een doel van het niveau eronder laten worden, en het plan aanpassen als de maandelijkse check een gat laat zien.'],
        ['Tell breakthrough objectives from daily management.', 'Let a means become an objective of the level below, and adapt the plan when the monthly check shows a gap.'],
        ['Een huidig niveau vasthouden als doorbraak zien', 'Het middel houden bij de manager die het doel bezit', 'Middelen toevoegen als extra topdoelen', 'Inhalen met extra werk in plaats van het plan aanpassen', 'Een doel dat achterloopt verbergen of wachten'],
        ['Counting the upkeep of a current level as a breakthrough', 'Keeping the means with the manager who owns the objective', 'Adding means as extra top objectives', 'Catching up with extra work instead of changing the plan', 'Hiding an objective that is behind, or waiting'],
      ),
      4: L(
        ['Eerlijk zeggen wanneer iets een opdracht is, en laten zien dat de top er zelf tijd voor vrijmaakt.'],
        ['Say honestly when something is an instruction, and show that the top frees its own time for it.'],
        ['Een opdracht catchball noemen om teams gerust te stellen', 'Een video of bonus zien als betrokkenheid van de top', 'De sessie overslaan omdat niets open is', 'Catchball houden over een getal dat vaststaat'],
        ['Calling an instruction catchball to reassure the teams', 'Seeing a video or bonus as commitment from the top', 'Skipping the session because nothing is open', 'Running catchball on a number that is fixed'],
      ),
    },
    ogsm: {
      1: L(
        ['Weten wat op het dashboard hoort, en woorden in de Objective gelijk maken voor je Goals kiest.'],
        ['Know what belongs on the dashboard, and give the words in the Objective one meaning before choosing Goals.'],
        ['Een actie met naam en datum als dashboardcijfer zien', 'Een breed woord houden zodat iedereen erachter staat', 'Twee lezingen als twee Strategies opschrijven', 'Meteen een percentage kiezen'],
        ['Seeing an action with a name and date as a dashboard number', 'Keeping a broad word so everyone backs it', 'Writing two readings down as two Strategies', 'Picking a percentage at once'],
      ),
      2: L(
        ['Een actie met één naam en datum schrijven, een te vage Strategy herkennen en een afdeling laten antwoorden voor de pagina vaststaat.'],
        ['Write an action with one name and a date, spot a Strategy that is too vague and let a department answer before its page is fixed.'],
        ['Een afdeling als eigenaar van een actie noemen', 'Aannemen dat sommige strategieën niet te tellen zijn', 'Afgeronde acties als dashboardcijfer tellen', 'De pagina van boven kopiëren of laten tekenen'],
        ['Naming a department as the owner of an action', 'Assuming that some strategies cannot be counted', 'Counting finished actions as the dashboard number', 'Copying the page above or having it signed'],
      ),
      3: L(
        ['Zien wanneer een groter blad niets toevoegt, en bij een Goal nagaan welk punt uit het onderzoek zwak is.'],
        ['See when a bigger sheet adds nothing, and find which point from the research is weak for a Goal.'],
        ['Het blad van de baas kopiëren voor de herkenbaarheid', 'Een X-matrix zien als hulpmiddel voor een storing', 'Onduidelijkheid en niet aanvaarden door elkaar halen', 'Terugkoppeling en vaardigheid door elkaar halen'],
        ['Copying the boss’s sheet for the sake of recognition', 'Seeing an X-matrix as a tool for a fault', 'Mixing up unclear and not accepted', 'Mixing up feedback and ability'],
      ),
      4: L(
        ['Vooraf afspreken hoe een pagina levend blijft, en precies zeggen welk deel van OGSM onderzoek achter zich heeft.'],
        ['Agree beforehand how a page stays alive, and say precisely which part of OGSM has research behind it.'],
        ['De pagina bevriezen voor de rust', 'Een rood cijfer koppelen aan verantwoording naar boven', 'De opbouw van de pagina als onderzocht zien', 'Gebruik door grote bedrijven als bewijs nemen'],
        ['Freezing the page for the sake of calm', 'Tying a red figure to an account upwards', 'Seeing the layout of the page as tested', 'Taking use by large firms as proof'],
      ),
    },
    okr: {
      1: L(
        ['Een taak vervangen als het kernresultaat niet beweegt, en weten wat bij een kwartaalcyclus hoort.'],
        ['Swap a task when the key result does not move, and know what belongs to a quarterly cycle.'],
        ['Het kernresultaat vervangen door de taak', 'Volhouden tot het kwartaal om is', 'Taken als extra kernresultaten tellen', 'Elke week nieuwe kernresultaten schrijven'],
        ['Replacing the key result with the task', 'Carrying on until the quarter is over', 'Counting tasks as extra key results', 'Writing new key results every week'],
      ),
      2: L(
        ['Een kernresultaat vanaf de baseline schrijven, de richting van een meldcijfer controleren en een oplevering vervangen door een uitkomst.'],
        ['Write a key result from the baseline, check the direction of a count of reports and replace a delivery with an outcome.'],
        ['De beste week als startpunt nemen', 'Minder meldingen zonder meer als verbetering zien', 'Een opgeleverde baseline als eindresultaat houden', 'De grootte van de stap voor de richting aanzien'],
        ['Taking the best week as the start', 'Seeing fewer reports as better without question', 'Keeping a delivered baseline as the final result', 'Mistaking the size of the step for its direction'],
      ),
      3: L(
        ['Een cijfer na verbetering weer als KPI bewaken, en bij een toegezegd kernresultaat dat misgaat nu bijsturen.'],
        ['Watch a figure as a KPI again after it has improved, and steer now when a committed key result is going to miss.'],
        ['Een behaald cijfer van het bord halen', 'Het als kernresultaat blijven aanscherpen', 'Het etiket of niveau veranderen om de score te redden', 'Wachten tot het eind van het kwartaal met uitleg'],
        ['Taking a reached figure off the board', 'Tightening it as a key result for good', 'Changing the label or level to save the score', 'Waiting until the quarter ends to explain'],
      ),
      4: L(
        ['OKR kleiner maken in de juiste volgorde en het openlijk afsluiten als andere middelen het werk doen.'],
        ['Slim OKR down in the right order and end it openly when other tools already do the work.'],
        ['De check-in als eerste schrappen', 'De teamlaag eerder schrappen dan de persoonlijke', 'OKR stil laten uitdoven', 'De vorm blijven invullen voor de directie'],
        ['Dropping the check-in first', 'Dropping the team layer before the individual one', 'Letting OKR fade without saying so', 'Keeping the form filled in for the directors'],
      ),
    },
    execution: {
      1: L(
        ['Weten dat 4DX één verbetering naast het gewone werk beschermt en dat het bord ook laat zien wat het team nu kan doen.'],
        ['Know that 4DX protects one improvement next to the daily work and that the board also shows what the team can do now.'],
        ['Al het dagelijkse werk met de disciplines sturen', 'Het achterlopende cijfer genoeg vinden', 'Het bord gebruiken om namen te tonen', 'Het bord zien als actielijst'],
        ['Steering all daily work with the disciplines', 'Thinking the lag measure is enough', 'Using the board to show names', 'Seeing the board as an action list'],
      ),
      2: L(
        ['Een toezegging onderscheiden van dagelijks werk en van een goed voornemen, en het bord van het team houden met een naam en moment om bij te werken.'],
        ['Tell a promise from daily work and from a good intention, and keep the board the team’s own, with a name and a moment for updating.'],
        ['Werk dat de WIG niet beweegt als toezegging tellen', 'Een gewenst resultaat of een uitgedeelde taak als toezegging tellen', 'Het bord op een scherm van de leider zetten', 'Meer cijfers op het bord zetten'],
        ['Counting work that does not move the WIG as a promise', 'Counting a hoped-for result or a handed-out task as a promise', 'Putting the board on the leader’s screen', 'Putting more figures on the board'],
      ),
      3: L(
        ['De gewoontes met onderzoek erachter vasthouden en lead en lag lezen met de verwachte vertraging.'],
        ['Keep the habits with research behind them and read lead and lag with the expected delay.'],
        ['Een vergelijking per persoon zien als getoetste gewoonte', 'Een advies van de auteurs zien als getoetste gewoonte', 'Te vroeg besluiten dat de gok fout was', 'Alleen nog de acties volgen'],
        ['Seeing a comparison per person as a tested habit', 'Seeing advice from the authors as a tested habit', 'Deciding too soon that the bet was wrong', 'Following the actions and nothing else'],
      ),
      4: L(
        ['Een gevaar meteen melden en niet tot doel maken, en groene borden lezen naast een achterlopend cijfer dat niet beweegt.'],
        ['Report a danger at once and do not turn it into a goal, and read green boards next to a lag measure that does not move.'],
        ['Een veiligheidsprobleem als WIG oppakken', 'Wachten op de volgende sessie', 'Uitrollen omdat de borden groen zijn', 'Meer WIG’s of toezicht van boven als antwoord zien'],
        ['Handling a safety problem as a WIG', 'Waiting for the next session', 'Rolling out because the boards are green', 'Seeing more WIGs or checks from above as the answer'],
      ),
    },
  },
};
