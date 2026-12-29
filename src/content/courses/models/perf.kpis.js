// Model cards of perf.kpis: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// Where a maker is named, the source was opened on 29 December 2026; the others are our own way of drawing the lesson's words.
const L = (nl, en) => ({ nl, en });

export default {
  'perf.kpis.steer.leadlag': {
    shape: 'leadlag',
    own: true,
    name: L('Voorlopend en achterlopend', 'Leading and lagging'),
    alt: L('Van boven naar beneden: een voorlopend cijfer, de ingevulde checklist, dan het resultaat, dan een achterlopend cijfer, de auto’s die terugkomen.', 'From top to bottom: a leading number, the checklist filled in, then the result, then a lagging number, the cars that come back.'),
    draw: { lead: L('voorlopend', 'leading'), first: [L('checklist ingevuld', 'checklist filled in')], event: L('het resultaat', 'the result'), lag: L('achterlopend', 'lagging'), after: [L('auto’s die terugkomen', 'cars that come back')] },
    parts: [
      [L('Voorlopend', 'Leading'), L('Dit cijfer beweegt vóór het resultaat. Je kunt dus nog iets doen.', 'This number moves before the result, so you can still do something.')],
      [L('Het resultaat', 'The result'), L('Dit is wat je uiteindelijk wilt. Beide cijfers zeggen er iets over, maar op een ander moment.', 'This is what you want in the end. Both numbers tell you about it, but at different moments.')],
      [L('Achterlopend', 'Lagging'), L('Dit cijfer meet achteraf. Het zegt of het gelukt is, maar bijsturen kan dan niet meer.', 'This number measures afterwards. It says whether it worked, but by then you can no longer adjust.')],
    ],
    work: L('Een garage ziet vandaag al of bij elke auto de checklist ingevuld is. De auto’s die terugkomen met hetzelfde probleem telt ze pas aan het eind van de maand.', 'A garage sees today whether every car has its checklist filled in. The cars that come back with the same problem are only counted at the end of the month.'),
  },

  'perf.kpis.steer.views': {
    shape: 'bsc',
    by: L('Robert Kaplan en David Norton, 1992. Zij noemden de vierde invalshoek toen nog “innovatie en leren”.', 'Robert Kaplan and David Norton, 1992. They then still called the fourth view “innovation and learning”.'),
    source: 'https://archive.org/download/bscinharvardbusinessreview/BSC%20in%20Harvard%20Business%20Review.pdf',
    name: L('Balanced scorecard', 'Balanced scorecard'),
    alt: L('De strategie in het midden met eromheen vier invalshoeken: financieel, klant, interne processen en leren en groeien, elk met een vraag.', 'Strategy in the middle with four views around it: financial, customer, internal processes and learning and growth, each with a question.'),
    draw: { core: L('strategie', 'strategy'), views: [
      { name: L('Financieel', 'Financial'), ask: L('hoe zien aandeelhouders ons?', 'how do shareholders see us?') },
      { name: L('Klant', 'Customer'), ask: L('hoe zien klanten ons?', 'how do customers see us?') },
      { name: L('Interne processen', 'Internal processes'), ask: L('waarin moeten we uitblinken?', 'what must we excel at?') },
      { name: L('Leren en groeien', 'Learning and growth'), ask: L('kunnen we blijven verbeteren?', 'can we keep improving?') },
    ] },
    parts: [
      [L('Strategie', 'Strategy'), L('De strategie staat in het midden: de cijfers laten samen zien of die lukt.', 'The strategy sits in the middle: together the numbers show whether it works.')],
      [L('Vier invalshoeken', 'Four views'), L('Elke invalshoek is een manier van kijken met een eigen vraag. Het is geen afdeling.', 'Each view is a way of looking, with a question of its own. It is not a department.')],
      [L('Zo gebruik je hem', 'How to use it'), L('Zet bij elke vraag een cijfer, ook bij “kunnen we blijven verbeteren?”. Zo vergeet je geen kant.', 'Put a number with every question, also with “can we keep improving?”. That way you forget no side.')],
    ],
    work: L('Een restaurant kijkt naar de marge per gerecht, het oordeel van gasten, de wachttijd in de keuken en het aantal koks dat ook een andere plek in de keuken aankan.', 'A restaurant looks at the margin per dish, what guests say, the waiting time in the kitchen and how many cooks can also run another station.'),
  },

  'perf.kpis.choose.tests': {
    shape: 'threetests',
    own: true,
    name: L('Drie toetsen per cijfer', 'Three tests for each number'),
    alt: L('Drie vragen onder elkaar. Bij nee gaat het cijfer naar het rapport, kan het weg of zoek je een eigenaar. Drie keer ja: een stuurcijfer.', 'Three questions in a column. On no the number goes to the report, can go, or needs an owner. Three times yes: a steering number.'),
    draw: {
      ask: [L('Kan dit team het deze week bewegen?', 'Can this team move it this week?'), L('Verandert er een beslissing?', 'Does a decision change?'), L('Staat er een naam bij?', 'Does someone answer for it?')],
      out: [L('naar het rapport', 'to the report'), L('kan weg', 'can go'), L('zoek een eigenaar', 'find an owner'), L('stuurcijfer', 'steering number')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      [L('Bewegen', 'Move it'), L('Is het antwoord nee, dan stuurt iemand anders op dit cijfer. Het gaat naar het rapport.', 'If the answer is no, someone else steers on this number. It goes to the report.')],
      [L('Beslissing', 'Decision'), L('Verandert er een beslissing? Als dat niet zo is, mist niemand het cijfer. Het kan weg.', 'Does a decision change? If not, nobody would miss the number and it can go.')],
      [L('Naam', 'Name'), L('Er hoort iemand bij die op het cijfer let. Is die er niet, zoek een eigenaar.', 'Does someone answer for it? If nobody does, find an owner before you use the number.')],
      [L('Stuurcijfer', 'Steering number'), L('Is het antwoord drie keer ja, dan kan dit team op het cijfer sturen.', 'If the answer is yes three times, this team can steer on the number.')],
    ],
    work: L('Een wasserij telt de hemden die nog een vlek hebben. De ploeg kan vlekken beter voorbehandelen, doet dat langer als het aantal stijgt, en de ploegleider let erop.', 'A laundry counts the shirts that still have a stain. The crew can treat stains better beforehand, does so for longer when the number rises, and the shift lead answers for it.'),
  },

  'perf.kpis.basket.guard': {
    shape: 'guardpair',
    own: true,
    name: L('Duwcijfer en bewaker', 'Push number and guard'),
    alt: L('Een wip met links het duwcijfer en rechts de bewaker. Daaronder drie vaste paren: output en kwaliteit, snelheid en veiligheid, kosten en service.', 'A seesaw with the push number on the left and the guard on the right. Below, three standard pairs: output and quality, speed and safety, cost and service.'),
    draw: { push: L('duwcijfer', 'push number'), guard: L('bewaker', 'guard'), pairs: [[L('output', 'output'), L('kwaliteit', 'quality')], [L('snelheid', 'speed'), L('veiligheid', 'safety')], [L('kosten', 'cost'), L('service', 'service')]] },
    parts: [
      [L('Duwcijfer', 'Push number'), L('Dit is het cijfer waar het team op stuurt. Het trekt het werk één kant op.', 'This is the number the team is steered on. It pulls the work one way.')],
      [L('Bewaker', 'Guard'), L('Dit controlecijfer laat zien of het duwcijfer steeg zonder dat het werk beter werd.', 'This check number shows whether the push number rose without the work getting better.')],
      [L('Wie meet', 'Who measures'), L('Laat de bewaker meten door iemand die niet op het duwcijfer wordt beoordeeld.', 'Have the guard measured by someone who is not judged on the push number.')],
      [L('Vooraf afspreken', 'Agree first'), L('Spreek vooraf af dat een groen duwcijfer met een rode bewaker niet als groen telt.', 'Agree beforehand that a green push number with a red guard does not count as green.')],
    ],
    work: L('Een schoonmaakploeg in een hotel wil meer kamers per uur doen. De bewaker is het aantal kamers dat de receptie afkeurt. De receptie telt dat zelf.', 'A cleaning crew in a hotel wants to do more rooms per hour. The guard is the number of rooms the front desk rejects, and the front desk does the counting.'),
  },

  'perf.kpis.basket.standard': {
    shape: 'sharedcore',
    own: true,
    name: L('Een kern en eigen cijfers', 'A core and own numbers'),
    alt: L('Drie teams naast elkaar. Eén balk loopt door alle drie: de gemeenschappelijke kern. Daaronder heeft elk team eigen cijfers met bewakers.', 'Three teams side by side. One bar runs through all three: the common core. Below it each team has its own numbers with guards.'),
    draw: {
      teams: [L('Team A', 'Team A'), L('Team B', 'Team B'), L('Team C', 'Team C')],
      core: L('gemeenschappelijke kern', 'common core'), compare: L('om te vergelijken', 'to compare'),
      own: L('eigen cijfers', 'own numbers'), guards: L('bewakers', 'guards'), steer: L('om zelf te sturen', 'to steer their own work'),
    },
    parts: [
      [L('Gemeenschappelijke kern', 'Common core'), L('Team A, Team B en Team C meten twee of drie cijfers precies hetzelfde, om te vergelijken.', 'Team A, Team B and Team C measure two or three numbers in the same way, to compare.')],
      [L('Eigen cijfers', 'Own numbers'), L('Daarnaast kiest elk team een paar cijfers, met bewakers, om zelf te sturen.', 'Each team also picks a few own numbers, with guards, to steer their own work.')],
      [L('De ruil', 'The trade-off'), L('Hoe groter de kern, hoe makkelijker je vergelijkt, maar hoe minder de cijfers van het team zelf zijn.', 'A larger core makes comparing easier, but the numbers belong less to the team itself.')],
    ],
    work: L('Drie winkels meten alle drie de derving en het oordeel van klanten. Daarnaast kiest elke winkel een eigen cijfer, zoals de rij bij de kassa op zaterdag.', 'Three shops all measure waste and what customers say. Each shop also picks a number of its own, such as the queue at the till on Saturday.'),
  },

  'perf.kpis.basket.test': {
    shape: 'rings',
    by: L('Andy Neely, Mike Gregory en Ken Platts, 1995', 'Andy Neely, Mike Gregory and Ken Platts, 1995'),
    source: 'https://courses.ie.bilkent.edu.tr/ie102/wp-content/uploads/sites/11/2017/02/Neely-et-al-2005.pdf',
    name: L('Drie niveaus van meten', 'Three levels of measuring'),
    alt: L('Drie ringen: in het midden de losse maat, daaromheen de set als geheel, daarbuiten de omgeving.', 'Three rings: the single measure in the middle, the set as a whole around it, the environment outside.'),
    draw: { rings: [L('losse maat', 'single measure'), L('de set als geheel', 'the set as a whole'), L('de omgeving', 'the environment')] },
    parts: [
      [L('Losse maat', 'Single measure'), L('Kijk eerst of elk cijfer op zichzelf goed gekozen is.', 'First check that each number is well chosen on its own.')],
      [L('De set als geheel', 'The set as a whole'), L('Kijk dan of de cijfers elkaar aanvullen. Goede losse cijfers kunnen samen nog een gat hebben.', 'Then check that the numbers complete each other. Good single numbers can still leave a gap together.')],
      [L('De omgeving', 'The environment'), L('Kijk ten slotte of de set past bij het bedrijf en bij wat de buitenwereld vraagt.', 'Finally, check that the set fits the company and what the outside world asks of it.')],
    ],
    work: L('Een bibliotheek heeft vijf goed gekozen cijfers. Toch zegt geen ervan iets over jonge lezers, terwijl de gemeente juist daarvoor betaalt. De set past dus niet bij zijn omgeving.', 'A library has five well-chosen numbers. Yet none says anything about young readers, while the council pays for exactly that. So the set does not fit its environment.'),
  },

  'perf.kpis.chain.words': {
    shape: 'steps',
    by: L('Naar het logic model, onder meer in het handboek van de W.K. Kellogg Foundation, 1998', 'After the logic model, among others in the handbook of the W.K. Kellogg Foundation, 1998'),
    source: 'https://19january2021snapshot.epa.gov/sites/static/files/2015-09/documents/logic-model-development-guide.pdf',
    name: L('Van inzet tot effect', 'From effort to effect'),
    alt: L('Vier stappen omlaag: input, activiteit, output, outcome, elk met een korte uitleg.', 'Four steps down: input, activity, output, outcome, each with a short explanation.'),
    draw: { steps: [
      { label: L('Input', 'Input'), ask: L('wat je erin steekt', 'what you put in') },
      { label: L('Activiteit', 'Activity'), ask: L('wat mensen doen', 'what people do') },
      { label: L('Output', 'Output'), ask: L('wat eruit komt', 'what comes out') },
      { label: L('Outcome', 'Outcome'), ask: L('effect voor de klant', 'effect for the customer') },
    ] },
    parts: [
      [L('Input', 'Input'), L('Dit zijn de mensen, de uren en het materiaal waarmee je begint.', 'These are the people, hours and materials you start with.')],
      [L('Activiteit', 'Activity'), L('Dit is het werk zelf. Dat er hard gewerkt wordt, zegt nog niet dat er iets klaar is.', 'This is the work itself. Working hard does not yet mean that something is finished.')],
      [L('Output', 'Output'), L('Dit is wat er klaar is als het werk gedaan is. Je kunt het zelf tellen.', 'This is what is finished when the work is done. You can count it yourself.')],
      [L('Outcome', 'Outcome'), L('Dit is wat de klant ervan merkt. Daar deed je het voor.', 'This is what the customer notices. It is why you did the work.')],
    ],
    work: L('Een rijschool plant instructeurs in (input) en geeft rijlessen (activiteit). Leerlingen halen hun rijbewijs (output). Een jaar later rijden ze veilig en met vertrouwen (outcome).', 'A driving school schedules instructors (input) and gives lessons (activity). Learners get their licence (output). A year later they drive safely and with confidence (outcome).'),
  },

  'perf.kpis.predict.two': {
    shape: 'quad',
    own: true,
    name: L('Twee eisen aan een voorlopend cijfer', 'Two requirements for a leading number'),
    alt: L('Vier vakken: of het team het cijfer kan bewegen, tegen of het het resultaat voorspelt. Alleen beide samen is een voorlopend cijfer.', 'Four boxes: whether the team can move the number against whether it predicts the result. Only both together make a leading number.'),
    draw: {
      x: L('team kan het bewegen', 'team can move it'), y: L('voorspelt het resultaat', 'predicts the result'), on: 1,
      cells: [L('niet in handen van het team', 'not in the team’s hands'), L('voorlopend cijfer', 'leading number'), L('geen van beide', 'neither'), L('voorspelt weinig', 'predicts little')],
    },
    parts: [
      [L('Beweegbaar', 'Movable'), L('Het team kan het bewegen: het kan er deze week zelf iets aan doen.', 'The team can move it: they can do something about it themselves this week.')],
      [L('Voorspellend', 'Predictive'), L('Het cijfer voorspelt het resultaat: als het verandert, verandert het resultaat later ook.', 'The number predicts the result: when it changes, the result changes later too.')],
      [L('Mist er een eis', 'One is missing'), L('Het cijfer voorspelt weinig, of het is niet in handen van het team. Het is alleen een bordcijfer.', 'A number that predicts little, or is not in the team’s hands, is only a board number.')],
      [L('Geen van beide', 'Neither'), L('Voldoet een cijfer aan geen van beide eisen, dan heeft het team er niets aan.', 'If a number meets neither requirement, it is of no use to the team.')],
    ],
    work: L('Een kantine wil minder eten weggooien. Het weer voorspelt hoe druk het wordt, maar daar gaan de koks niet over. Hoeveel ze per dag klaarmaken, bepalen ze wel zelf.', 'A canteen wants to throw away less food. The weather predicts how busy it gets, but the cooks do not control it. They do decide how much they prepare each day.'),
  },

  'perf.kpis.activity.slow': {
    shape: 'dualcheck',
    by: L('HSE, gids HSG254 over procesveiligheid, 2006', 'HSE, guide HSG254 on process safety, 2006'),
    source: 'https://www.hse.gov.uk/pubns/priced/hsg254.pdf',
    name: L('Dubbele zekerheid', 'Dual assurance'),
    alt: L('Een maatregel in het midden, met boven een voorlopend cijfer dat kijkt of hij wordt uitgevoerd en onder een achterlopend cijfer dat telt waar hij faalde.', 'A control in the middle, with above it a leading number that checks it is carried out and below a lagging number that counts where it failed.'),
    draw: {
      control: L('de maatregel', 'the control'),
      lead: { name: L('voorlopend', 'leading'), ask: L('wordt de maatregel uitgevoerd zoals bedoeld?', 'is the control carried out as intended?') },
      lag: { name: L('achterlopend', 'lagging'), ask: L('waar faalde de maatregel?', 'where did the control fail?') },
    },
    parts: [
      [L('De maatregel', 'The control'), L('Een belangrijke maatregel tegen een groot risico krijgt twee cijfers, die elkaar controleren.', 'An important control against a big risk gets two numbers, which check each other.')],
      [L('Voorlopend', 'Leading'), L('Wordt de maatregel uitgevoerd zoals bedoeld? Dat controleer je regelmatig, ook als er niets misgaat.', 'Is the control carried out as intended? You check that regularly, even when nothing goes wrong.')],
      [L('Achterlopend', 'Lagging'), L('Waar faalde de maatregel? Tel ook de keren dat het net goed afliep.', 'Where did the control fail? Also count the times when it only just ended well.')],
    ],
    work: L('Een zwembad meet elke ochtend het chloor. Het ene cijfer telt hoe vaak die meting op tijd is gedaan, het andere hoe vaak er te veel of te weinig chloor in zat.', 'A pool measures its chlorine every morning. One number counts how often that was done on time, the other how often there was too much or too little chlorine.'),
  },

  'perf.kpis.drivers.read': {
    shape: 'drivertree',
    own: true,
    name: L('Driverboom', 'Driver tree'),
    alt: L('Een boom: bovenaan de doorlooptijd van een nieuwe aansluiting, daaronder drie takken met elk twee kleinere takken.', 'A tree: at the top the lead time of a new connection, below it three branches with two smaller branches each.'),
    draw: { top: L('doorlooptijd van een nieuwe aansluiting', 'lead time of a new connection'), branches: [
      { name: L('voorbereiding', 'preparation'), leaves: [L('intake', 'intake'), L('ontwerp en vergunningen', 'design and permits')] },
      { name: L('wachten op een ploeg', 'waiting for a crew'), leaves: [L('te weinig ploegen', 'too few crews'), L('klussen die niet klaar zijn', 'jobs that are not ready')] },
      { name: L('uitvoeren', 'execution'), leaves: [L('de klus zelf', 'the job itself'), L('meter plaatsen', 'fitting the meter')] },
    ] },
    parts: [
      [L('Bovenaan', 'At the top'), L('Hier staat het resultaat dat je wilt verbeteren.', 'This is the result you want to improve.')],
      [L('Omlaag lezen', 'Reading down'), L('Vraag bij elk vak: “Waar hangt dit van af?” De antwoorden zijn de takken eronder.', 'Ask at every box: “What does this depend on?” The answers are the branches below it.')],
      [L('Omhoog lezen', 'Reading up'), L('Vraag bij een tak: “Wat verandert er bovenaan als dit beter wordt?”', 'Ask at a branch: “What changes at the top if this gets better?”')],
      [L('Onderste takken', 'Lowest branches'), L('Hier kan een team iets doen. Geef zo’n tak een eigenaar en een cijfer per week.', 'Here a team can do something. Give such a branch an owner and a number per week.')],
    ],
    work: L('De wachttijd in een kantine hangt af van het buffet en de kassa. De tijd aan het buffet hangt weer af van het aantal opscheplepels. Daar kun je morgen iets aan doen.', 'The waiting time in a canteen depends on the buffet and the till. The time at the buffet depends on the number of serving spoons. You can do something about that tomorrow.'),
  },

  'perf.kpis.tree.kinds': {
    shape: 'twotrees',
    own: true,
    name: L('Rekenboom of logische boom', 'Math tree or logic tree'),
    alt: L('Boven een rekenboom die drie stappen optelt tot de doorlooptijd, onder een logische boom die alleen drivers van tevredenheid noemt.', 'Above a math tree that adds three steps into the lead time, below a logic tree that only names drivers of satisfaction.'),
    draw: {
      sum: { head: L('rekenboom', 'math tree'), top: L('doorlooptijd', 'lead time'), parts: [L('stap 1', 'step 1'), L('stap 2', 'step 2'), L('stap 3', 'step 3')] },
      logic: { head: L('logische boom', 'logic tree'), top: L('tevredenheid', 'satisfaction'), parts: [L('snelheid', 'speed'), L('kwaliteit', 'quality'), L('contact', 'contact')] },
    },
    parts: [
      [L('Rekenboom', 'Math tree'), L('De takken geven samen precies het cijfer bovenaan. Hier tel je drie stappen op tot de doorlooptijd.', 'Together the branches give the top number exactly. Here three steps add up to the lead time.')],
      [L('Logische boom', 'Logic tree'), L('De takken noemen de belangrijkste drivers. Er is geen formule die ze optelt tot het cijfer bovenaan.', 'The branches name the main drivers. There is no formula that turns them into the top number.')],
      [L('Kiezen', 'Choosing'), L('Gebruik een formule alleen als het resultaat echt zo ontstaat.', 'Use a formula only if that is really how the result comes about.')],
    ],
    work: L('Het aantal stoelen in een theater is het aantal rijen maal de stoelen per rij: een rekenboom. Of de avond bevalt, hangt af van stuk, spel en gezelschap: een logische boom.', 'The number of seats in a theatre is the rows times the seats per row: a math tree. Whether you enjoy the evening depends on play, actors and company: a logic tree.'),
  },

  'perf.kpis.strategymap.arrow': {
    shape: 'stratmap',
    by: L('Robert Kaplan en David Norton, Harvard Business Review, 2000', 'Robert Kaplan and David Norton, Harvard Business Review, 2000'),
    // The criticism: Nørreklit's own summary of her 2000 article, in the appendix of her 2003 article:
    // https://typeset.io/pdf/the-balanced-scorecard-what-is-the-score-a-rhetorical-1krr03ek13.pdf
    source: 'https://store.hbr.org/product/having-trouble-with-your-strategy-then-map-it/R00509',
    name: L('Strategiekaart', 'Strategy map'),
    alt: L('Vier lagen van onder naar boven met pijlen omhoog: leren en groeien, interne processen, klant, financieel.', 'Four layers from bottom to top with arrows upwards: learning and growth, internal processes, customer, financial.'),
    draw: { floors: [L('leren en groeien', 'learning and growth'), L('interne processen', 'internal processes'), L('klant', 'customer'), L('financieel', 'financial')], note: L('elke pijl is een gok', 'each arrow is a bet') },
    parts: [
      [L('Van onder naar boven', 'From the bottom up'), L('Mensen leren, daardoor lopen processen beter. Klanten merken dat, en dat levert geld op.', 'People learn, so processes run better. Customers notice, and that brings in money.')],
      [L('De pijlen', 'The arrows'), L('Elke pijl is een gok: je verwacht dat het vak erboven volgt als het vak eronder verbetert.', 'Each arrow is a bet: you expect the box above to follow when the box below improves.')],
      [L('Toetsen', 'Testing'), L('Kijk in de cijfers of het vak erboven echt meebeweegt. Dat kan een tijd duren.', 'Look in the numbers whether the box above really changes too. That can take a while.')],
      [L('Kritiek', 'Criticism'), L('Volgens Hanne Nørreklit (2000) is niet elk verband in de scorecard erachter ook echt oorzaak en gevolg.', 'According to Hanne Nørreklit (2000), not every link in the scorecard behind it is really cause and effect.')],
    ],
    work: L('Een sportschool schoolt haar trainers bij. Ze verwacht dat de lessen daardoor beter worden, leden langer blijven en de omzet stijgt. Dat zijn drie pijlen, en elke pijl moet ze nog nakijken.', 'A gym trains its coaches. It expects better classes, members who stay longer and then more income. Those are three arrows, and it still has to check each one.'),
  },

  'perf.kpis.strategymap.gaps': {
    shape: 'orphans',
    own: true,
    name: L('Gat en weescijfer', 'Gap and orphan'),
    alt: L('Drie doelen en maatstaven naast elkaar. Doel drie heeft geen maatstaf, een gat. Maatstaf drie heeft geen doel, een weescijfer.', 'Three objectives and measures side by side. Objective three has no measure, a gap. Measure three has no objective, an orphan.'),
    draw: { goal: L('Doel', 'Objective'), measure: L('Maatstaf', 'Measure'), gap: L('een doel zonder maatstaf is een gat', 'an objective with no measure is a gap'), orphan: L('een maatstaf zonder doel is een weescijfer', 'a measure with no objective is an orphan') },
    parts: [
      [L('Gat', 'Gap'), L('Begin bij de doelen en zoek de maatstaf erbij. Een doel zonder maatstaf is een gat.', 'Start from the objectives and look for the measure. An objective with no measure is a gap.')],
      [L('Weescijfer', 'Orphan'), L('Begin bij de maatstaven en zoek het doel erbij. Een maatstaf zonder doel is een weescijfer.', 'Start from the measures and look for the objective. A measure with no objective is an orphan.')],
      [L('Waarom beide kanten', 'Why both ways'), L('Een weescijfer komt steeds langs in het overleg. Een gat zie je pas als je ernaar zoekt.', 'An orphan keeps coming up in the meeting. A gap you only see when you look for it.')],
    ],
    work: L('Een museum wil meer jonge bezoekers, maar niemand telt ze: dat is een gat. Het telt wel de verkochte koppen koffie, al hoort daar geen doel bij: dat is een weescijfer.', 'A museum wants more young visitors, but nobody counts them: that is a gap. It does count cups of coffee sold, though no objective needs that: an orphan.'),
  },

  'perf.kpis.meaning.fourq': {
    shape: 'fourl',
    by: L('Het begrip: naar W. Edwards Deming, Out of the Crisis, 1986. De indeling in vier vragen is van ons.', 'The idea: after W. Edwards Deming, Out of the Crisis, 1986. The split into four questions is ours.'),
    source: 'https://digestibledeming.substack.com/p/operational-definitions',
    name: L('Operationele definitie', 'Operational definition'),
    alt: L('Vier vakken met de vier vragen: wat, hoe, wanneer en uit welke bron.', 'Four boxes with the four questions: what, how, when and from which source.'),
    draw: { boxes: [
      { word: L('Wat?', 'What?'), ask: L('wat telt er mee en wat niet', 'what counts and what does not') },
      { word: L('Hoe?', 'How?'), ask: L('aantallen, uren, een percentage van wat', 'numbers, hours, a percentage of what') },
      { word: L('Wanneer?', 'When?'), ask: L('wanneer start en stopt de klok', 'when does the clock start and stop') },
      { word: L('Bron?', 'Source?'), ask: L('uit welke bron komen de gegevens', 'from which source does the data come') },
    ] },
    parts: [
      [L('Wat?', 'What?'), L('Telt een museum alleen betalende bezoekers, of ook kinderen die gratis naar binnen mogen?', 'Does a museum count only paying visitors, or also children who get in free?')],
      [L('Hoe?', 'How?'), L('Telt het elk bezoek, of telt iemand die twee keer komt maar één keer?', 'Does it count every visit, or does someone who comes twice count only once?')],
      [L('Wanneer?', 'When?'), L('Begint de week op maandag, en hoort een avondopening bij die dag?', 'Does the week start on Monday, and does an evening opening belong to that day?')],
      [L('Bron?', 'Source?'), L('Komt het aantal uit de kassa of van het poortje bij de ingang?', 'Does the number come from the till or from the gate at the entrance?')],
      [L('De toets', 'The test'), L('Twee mensen rekenen los van elkaar dezelfde week uit. De definitie is klaar als ze hetzelfde cijfer krijgen.', 'Two people calculate the same week separately. The definition is done when they get the same number.')],
    ],
    work: L('Twee medewerkers tellen de bezoekers van dezelfde week: 410 en 380. Het verschil is een schoolklas die gratis binnenkwam. Ze hadden dus nog niet afgesproken wat er meetelt.', 'Two employees count the visitors of the same week: 410 and 380. The difference is a school class that got in free. So they had not yet agreed what counts.'),
  },

  'perf.kpis.meaning.late': {
    shape: 'threedates',
    own: true,
    name: L('Drie datums voor “op tijd”', 'Three dates for “on time”'),
    alt: L('Een tijdlijn met de gevraagde en de eerst bevestigde datum, dan de aankomst, dan de nieuwe toezegging. Alleen tegen de laatste is de order op tijd.', 'A timeline with the asked and first confirmed date, then arrival, then the new promise. Only against the last one is the order on time.'),
    draw: { dates: [L('gevraagde datum', 'asked date'), L('eerst bevestigd', 'first confirmed'), L('nieuwe toezegging', 'new promise')], arrives: L('de order komt aan', 'the order arrives'), late: L('te laat', 'late'), ontime: L('op tijd', 'on time') },
    parts: [
      [L('Gevraagde datum', 'Asked date'), L('Op deze dag wilde de klant de order hebben.', 'This is the day the customer wanted the order.')],
      [L('Eerst bevestigd', 'First confirmed'), L('Deze dag beloofde het bedrijf als eerste.', 'This is the day the company promised first.')],
      [L('Nieuwe toezegging', 'New promise'), L('Deze dag beloofde het bedrijf na uitstel. Het cijfer wordt er mooier van, de levering niet.', 'The company promised this day after pushing the order back. That flatters the number, not the delivery.')],
      [L('Dezelfde order', 'The same order'), L('De order komt aan na twee datums. Je keuze bepaalt of dat te laat of op tijd is.', 'The order arrives after two dates. Your choice decides whether that is late or on time.')],
    ],
    work: L('Een timmerman belooft een podium voor vrijdag, verschuift dat naar maandag en levert op zaterdag. Volgens de laatste belofte is dat op tijd, maar het optreden was op vrijdag.', 'A carpenter promises a stage for Friday, moves that to Monday and delivers on Saturday. By the latest promise that is on time, but the show was on Friday.'),
  },

  'perf.kpis.kpicard.break': {
    shape: 'seriesbreak',
    own: true,
    name: L('Breuk in de reeks', 'Break in the series'),
    alt: L('Een lijn die omlaag springt op het punt waar de regel verandert, met daar een streep. De oude regel loopt nog een tijd gestippeld door.', 'A line that drops where the rule changes, with a mark there. The old rule runs on dashed for a while.'),
    draw: { old: L('oude regel', 'old rule'), fresh: L('nieuwe regel', 'new rule'), both: L('oude regel nog een tijd', 'old rule for a while'), note: L('breuk in de reeks', 'break in the series') },
    parts: [
      [L('De streep', 'The mark'), L('Zet een notitie op de plek waar de regel verandert, met de nieuwe regel en de datum.', 'Put a note where the rule changes, with the new rule and the date.')],
      [L('De sprong', 'The jump'), L('De lijn springt door de regel. Het werk is niet beter of slechter geworden.', 'The line jumps because of the rule. The work has not become better or worse.')],
      [L('Twee lijnen', 'Two lines'), L('Laat de oude regel nog een tijd zien naast de nieuwe. Dan ziet iedereen hoeveel de regel scheelt.', 'Show the old rule for a while next to the new one. Everyone then sees the difference.')],
    ],
    work: L('Een bibliotheek telt een verlengd boek vanaf mei niet meer als nieuwe uitlening. Het aantal zakt, maar er komen evenveel lezers. Bij mei staat daarom een streep met uitleg.', 'From May a library no longer counts a renewed book as a new loan. The number drops, but just as many readers come. So the chart has a mark at May, with an explanation.'),
  },

  'perf.kpis.change.parallel': {
    shape: 'sidebyside',
    own: true,
    name: L('Naast elkaar meten', 'Measuring side by side'),
    alt: L('Twee grafieken met een lijn voor de oude en een voor de nieuwe regel. In de eerste blijft de afstand gelijk, in de tweede wisselt hij sterk.', 'Two charts with a line for the old and one for the new rule. In the first the gap stays the same, in the second it swings widely.'),
    draw: { old: L('oud', 'old'), fresh: L('nieuw', 'new'), panels: [
      { head: L('steeds hetzelfde verschil', 'the same difference each week'), then: L('dan kun je oud en nieuw vertalen', 'then you can translate old and new') },
      { head: L('een wisselend verschil', 'a swinging difference'), then: L('dan is vertalen riskant', 'then translating is risky') },
    ] },
    parts: [
      [L('Zo meet je', 'How to measure'), L('Reken elke week het oude en het nieuwe cijfer uit en zet ze in één grafiek.', 'Calculate the old and the new number every week and put them in one chart.')],
      [L('Verschuiving', 'Shift'), L('Steeds hetzelfde verschil betekent een verschuiving. Dan kun je oud en nieuw vertalen.', 'With the same difference each week, it is a shift. Then you can translate old and new.')],
      [L('Iets anders', 'Something else'), L('Een wisselend verschil betekent dat de regels iets anders meten. Dan is vertalen riskant.', 'With a swinging difference, the rules measure something different. Then translating is risky.')],
      [L('Lang genoeg', 'Long enough'), L('Meet een paar maanden. Kies pas daarna een nieuw doel, op basis van de nieuwe regel.', 'Measure for a few months. Only then choose a new target, based on the new rule.')],
    ],
    work: L('Een sportclub telt voortaan alleen leden die betaald hebben. De penningmeester rekent drie maanden lang beide tellingen uit. Zo ziet hij of het verschil elke week ongeveer even groot is.', 'A sports club now counts only members who have paid. For three months the treasurer works out both counts, to see whether the difference is about the same every week.'),
  },

  'perf.kpis.change.restate': {
    shape: 'blocks',
    own: true,
    name: L('De reeks leesbaar houden', 'Keeping the series readable'),
    alt: L('Een nieuwe regel, met drie manieren eronder: herberekenen, een nieuwe reeks en beide reeksen laten lopen.', 'A new rule, with three ways below it: restating, a new series and letting both series run.'),
    draw: {
      note: L('drie manieren', 'three ways'), top: L('nieuwe regel', 'new rule'),
      points: [L('Herberekenen', 'Restating'), L('Nieuwe reeks', 'New series'), L('Beide reeksen', 'Both series')],
      under: [L('uit de ruwe gegevens', 'from the raw data'), L('opnieuw beginnen', 'start over'), L('tot het oude doel is afgerond', 'until the old target is finished')],
    },
    parts: [
      [L('Herberekenen', 'Restating'), L('Je rekent de oude jaren opnieuw uit met de nieuwe regel en zet de datum erbij.', 'You recalculate the old years with the new rule, and say so, with the date.')],
      [L('Nieuwe reeks', 'New series'), L('Je begint opnieuw en zegt eerlijk dat oud en nieuw niet te vergelijken zijn.', 'You start over and say honestly that old and new cannot be compared.')],
      [L('Beide reeksen', 'Both series'), L('Je laat ze naast elkaar lopen zolang het oude doel nog geldt.', 'You let them run side by side as long as the old target still applies.')],
    ],
    work: L('Een loopclub meet rondetijden voortaan met een app in plaats van met de hand. Het doel voor dit seizoen hoort nog bij de oude tijden. Tot de zomer lopen daarom beide reeksen.', 'A running club now times laps with an app instead of by hand. This season’s target still belongs to the old times. So both series run until summer.'),
  },

  'perf.kpis.dictionary.book': {
    shape: 'entrysheet',
    own: true,
    name: L('Een regel in het KPI-woordenboek', 'An entry in the KPI dictionary'),
    alt: L('Een blad met de KPI-kaart en drie extra velden: versienummer, ingangsdatum en wat er veranderde, met de oude versie erachter.', 'A sheet with the KPI card and three extra fields: version number, effective date and what changed, with the old version behind.'),
    draw: { head: L('KPI-kaart', 'KPI card'), card: [L('naam, formule, wat telt', 'name, formula, what counts'), L('bron, eigenaar, doel en actiegrens', 'source, owner, target and action limit')], added: [L('versienummer', 'version number'), L('ingangsdatum', 'effective date'), L('wat er veranderde', 'what changed')] },
    parts: [
      [L('De KPI-kaart', 'The KPI card'), L('Hierop staat hoe je het cijfer uitrekent en wie erover gaat.', 'It says how you calculate the number and who owns it.')],
      [L('Drie velden erbij', 'Three fields added'), L('Versienummer, ingangsdatum en wat er veranderde: zo weet je welke regel wanneer gold.', 'Version number, effective date and what changed: they tell you which rule applied when.')],
      [L('De oude versie', 'The old version'), L('Die blijft bewaard, achter de nieuwe. Zo kun je een oud rapport nog begrijpen.', 'It is kept, behind the new one. That way you can still understand an old report.')],
      [L('Welke cijfers', 'Which numbers'), L('Neem alleen cijfers op die buiten één team worden gebruikt. Anders houdt niemand het bij.', 'Include only numbers used beyond one team. Otherwise nobody keeps it up to date.')],
    ],
    work: L('Bij “ziekteverzuim” staat versie 2, vanaf 1 januari: stagiairs tellen nu ook mee. Wie een rapport van vorig jaar leest, zoekt versie 1 op.', 'The entry “sick leave” says version 2, from 1 January: interns now count too. Anyone reading last year’s report looks up version 1.'),
  },

  'perf.kpis.dictionary.who': {
    shape: 'steps',
    own: true,
    name: L('Een definitie wijzigen', 'Changing a definition'),
    alt: L('Vier vaste stappen omlaag: voorstel, naast elkaar meten, waarschuwen en een nieuwe versie.', 'Four fixed steps down: proposal, measuring side by side, warning and a new version.'),
    draw: { steps: [
      { label: L('Voorstel', 'Proposal'), ask: L('besluit dat nu fout gaat', 'decision that goes wrong') },
      { label: L('Naast elkaar', 'Side by side'), ask: L('beide regels meten', 'measure both rules') },
      { label: L('Waarschuwen', 'Warn'), ask: L('vóór de ingangsdatum', 'before the effective date') },
      { label: L('Nieuwe versie', 'New version'), ask: L('de oude blijft staan', 'the old one stays') },
    ] },
    parts: [
      [L('Voorstel', 'Proposal'), L('Het voorstel noemt een besluit dat nu fout gaat door de oude regel.', 'The proposal names a decision that goes wrong because of the old rule.')],
      [L('Naast elkaar', 'Side by side'), L('De eigenaar van de definitie laat een tijd beide regels meten, om het verschil te zien.', 'The owner of the definition has people measure both rules for a while, to see the difference.')],
      [L('Waarschuwen', 'Warn'), L('De gebruikers van het cijfer horen op tijd wat er verandert en wanneer.', 'The users of the number hear in time what will change and when.')],
      [L('Nieuwe versie', 'New version'), L('De nieuwe regel komt in het woordenboek. Niemand past alleen zijn eigen rapport aan.', 'The new rule goes into the dictionary. Nobody changes only their own report.')],
    ],
    work: L('Een school wil te laat komen anders tellen. De administratie beheert die regel, telt een maand lang op beide manieren en mailt de mentoren voordat de nieuwe regel ingaat.', 'A school wants to count late arrivals differently. The office manages that rule, counts both ways for a month and emails the mentors before the new rule starts.'),
  },

  'perf.kpis.dictionary.model': {
    shape: 'blocks',
    own: true,
    name: L('Eén berekening op één plek', 'One calculation in one place'),
    alt: L('Eén measure in het semantisch model bovenaan, met drie rapporten die er alle drie op aansluiten.', 'One measure in the semantic model on top, with three reports that all connect to it.'),
    draw: {
      note: L('semantisch model', 'semantic model'), top: L('één measure', 'one measure'),
      points: [L('Rapport 1', 'Report 1'), L('Rapport 2', 'Report 2'), L('Rapport 3', 'Report 3')],
      under: [L('hetzelfde cijfer', 'the same number'), L('hetzelfde cijfer', 'the same number'), L('hetzelfde cijfer', 'the same number')],
    },
    parts: [
      [L('Semantisch model', 'Semantic model'), L('Uit deze laag halen alle rapporten hun gegevens en hun berekeningen.', 'This is the layer all reports get their data and calculations from.')],
      [L('Eén measure', 'One measure'), L('Een measure is een berekening in dat model. Je maakt één measure per cijfer.', 'A measure is a calculation in that model. You make one measure per number.')],
      [L('De rapporten', 'The reports'), L('Rapport 1, Rapport 2 en Rapport 3 rekenen niet zelf. Daarom tonen ze hetzelfde cijfer.', 'Report 1, Report 2 and Report 3 do not calculate themselves. So they show the same number.')],
      [L('Wijzigen', 'Changing it'), L('De eigenaar van de definitie beslist over een wijziging. Die werkt meteen door in elk rapport.', 'The owner of the definition decides on a change. It then carries through to every report.')],
    ],
    work: L('Drie sportscholen rekenden elk op hun eigen manier uit hoeveel leden er opzegden. Nu staat die berekening één keer in het model en kun je de rapporten vergelijken.', 'Three gyms each had their own way of working out how many members left. Now that calculation is in the model once, and the reports can be compared.'),
  },
};
