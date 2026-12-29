// Model cards of perf.kpis: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// Where a maker is named, the source was opened on 29 December 2026; the others are our own way of drawing the lesson's words.
const L = (nl, en) => ({ nl, en });

export default {
  'perf.kpis.steer.leadlag': {
    shape: 'leadlag',
    own: true,
    name: L('Voorlopend en achterlopend', 'Leading and lagging'),
    alt: L('Boven een cijfer dat eerder beweegt, in het midden het resultaat, onder een cijfer dat achteraf meet.', 'On top a number that moves earlier, in the middle the result, below a number that measures afterwards.'),
    draw: { lead: L('voorlopend', 'leading'), first: [L('preventief onderhoud op tijd', 'preventive maintenance on time')], event: L('het resultaat', 'the result'), lag: L('achterlopend', 'lagging'), after: [L('verloren klantminuten', 'customer minutes lost')] },
    parts: [
      [L('Voorlopend', 'Leading'), L('Beweegt vóór het resultaat, zoals preventief onderhoud op tijd. Je kunt nog iets doen.', 'Moves before the result, like preventive maintenance on time. You can still act.')],
      [L('Het resultaat', 'The result'), L('Wat je uiteindelijk wilt. Beide soorten cijfers gaan hierover.', 'What you want in the end. Both kinds of number are about it.')],
      [L('Achterlopend', 'Lagging'), L('Meet achteraf, zoals verloren klantminuten. Het zegt of je gewonnen hebt.', 'Measures afterwards, like customer minutes lost. It says whether you won.')],
    ],
    work: L('Een garage telt aan het eind van de maand de terugkomers. Of elke monteur de checklist invulde, zie je al vandaag.', 'A garage counts comebacks at the end of the month. Whether every mechanic filled in the checklist you can see today.'),
  },

  'perf.kpis.steer.views': {
    shape: 'bsc',
    by: L('Robert Kaplan en David Norton, balanced scorecard, 1992', 'Robert Kaplan and David Norton, balanced scorecard, 1992'),
    source: 'https://en.wikipedia.org/wiki/Balanced_scorecard',
    name: L('Balanced scorecard', 'Balanced scorecard'),
    alt: L('De strategie in het midden met eromheen vier invalshoeken: financieel, klant, interne processen en leren en groeien, elk met een vraag.', 'Strategy in the middle with four views around it: financial, customer, internal processes and learning and growth, each with a question.'),
    draw: { core: L('strategie', 'strategy'), views: [
      { name: L('Financieel', 'Financial'), ask: L('hoe zien aandeelhouders ons?', 'how do shareholders see us?') },
      { name: L('Klant', 'Customer'), ask: L('hoe zien klanten ons?', 'how do customers see us?') },
      { name: L('Interne processen', 'Internal processes'), ask: L('waarin moeten we uitblinken?', 'what must we excel at?') },
      { name: L('Leren en groeien', 'Learning and growth'), ask: L('kunnen we blijven verbeteren?', 'can we keep improving?') },
    ] },
    parts: [
      [L('Vier invalshoeken', 'Four views'), L('Een manier van kijken, geen afdeling. De strategie staat in het midden.', 'A way of looking, not a department. The strategy sits in the middle.')],
      [L('Financieel en klant', 'Financial and customer'), L('Wat aandeelhouders en klanten van het resultaat zien.', 'What shareholders and customers see of the result.')],
      [L('Processen en leren', 'Processes and learning'), L('Waarin moeten we uitblinken, en kunnen we blijven verbeteren?', 'What must we excel at, and can we keep improving?')],
      [L('De vraag', 'The question'), L('Staat er onder elke invalshoek een cijfer? Dan zie je wat ontbreekt.', 'Is there a number under each view? Then you see what is missing.')],
    ],
    work: L('Een restaurant kijkt naar marge per gerecht, tevreden gasten, wachttijd in de keuken en koks die een tweede post beheersen.', 'A restaurant looks at margin per dish, happy guests, waiting time in the kitchen and cooks who can run a second station.'),
  },

  'perf.kpis.choose.tests': {
    shape: 'threetests',
    own: true,
    name: L('Drie toetsen per cijfer', 'Three tests per number'),
    alt: L('Drie vragen onder elkaar. Bij nee gaat het cijfer naar het rapport, weg of eerst naar een eigenaar. Drie keer ja: een stuurcijfer.', 'Three questions in a column. On no the number goes to the report, goes away or first needs an owner. Three times yes: steering number.'),
    draw: {
      ask: [L('Kan dit team het deze week bewegen?', 'Can this team move it this week?'), L('Verandert er een beslissing?', 'Does a decision change?'), L('Staat er een naam bij?', 'Does a name answer for it?')],
      out: [L('naar het rapport', 'to the report'), L('weg', 'can go'), L('zoek een eigenaar', 'find an owner'), L('stuurcijfer', 'steering number')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
    },
    parts: [
      [L('Bewegen', 'Move it'), L('Kan het team het niet bewegen, dan stuurt iemand anders erop: naar het rapport.', 'If the team cannot move it, someone else steers on it: to the report.')],
      [L('Beslissing', 'Decision'), L('Verandert er een beslissing? Zo niet, dan mist niemand het: weg.', 'Does a decision change? If not, nobody would miss it: it can go.')],
      [L('Naam', 'Name'), L('Staat er een naam bij? Zonder naam: zoek een eigenaar.', 'Does a name answer for it? Without one, find an owner.')],
      [L('Stuurcijfer', 'Steering number'), L('Drie keer ja, geen enkele nee: dit cijfer stuurt dit team.', 'Yes three times, no single no: this number steers this team.')],
    ],
    work: L('Een verhuisploeg kijkt naar de beschadigde dozen per rit. De ploeg kan er iets aan doen, er volgt actie, en de voorman antwoordt ervoor.', 'A moving crew looks at damaged boxes per trip. The crew can change it, action follows, and the foreman answers for it.'),
  },

  'perf.kpis.basket.guard': {
    shape: 'guardpair',
    own: true,
    name: L('Duwcijfer en bewaker', 'Push number and guard'),
    alt: L('Een wip met links het duwcijfer en rechts de bewaker. Daaronder drie vaste paren: output en kwaliteit, snelheid en veiligheid, kosten en service.', 'A seesaw with the push number on the left and the guard on the right. Below, three standard pairs: output and quality, speed and safety, cost and service.'),
    draw: { push: L('duwcijfer', 'push number'), guard: L('bewaker', 'guard'), pairs: [[L('output', 'output'), L('kwaliteit', 'quality')], [L('snelheid', 'speed'), L('veiligheid', 'safety')], [L('kosten', 'cost'), L('service', 'service')]] },
    parts: [
      [L('Duwcijfer', 'Push number'), L('Het cijfer waar het team op stuurt; het trekt het werk één kant op.', 'The number the team steers on; it pulls the work one way.')],
      [L('Bewaker', 'Guard'), L('Laat zien of het duwcijfer omhoogging zonder dat het werk beter werd.', 'Shows whether the push number rose without the work getting better.')],
      [L('Wie meet', 'Who measures'), L('Liefst iemand anders dan wie op het duwcijfer wordt beoordeeld.', 'Preferably someone other than the person judged on the push number.')],
      [L('Vooraf afspreken', 'Agree first'), L('Groen duwcijfer met rode bewaker telt niet als groen.', 'A green push number with a red guard does not count as green.')],
    ],
    work: L('Een helpdesk duwt op afgehandelde gesprekken per uur. De bewaker is het aantal bellers dat dezelfde dag terugbelt.', 'A helpdesk pushes calls handled per hour. The guard is the number of callers who ring back the same day.'),
  },

  'perf.kpis.basket.standard': {
    shape: 'blocks',
    own: true,
    name: L('Kern en lokaal', 'Core and local'),
    alt: L('Een gemeenschappelijke kern bovenaan met drie teams eronder, elk met eigen cijfers en bewakers.', 'A common core on top with three teams below, each with its own numbers and guards.'),
    draw: {
      note: L('standaard of lokaal', 'standard and local'), top: L('Gemeenschappelijke kern', 'Common core'),
      points: [L('Team A', 'Team A'), L('Team B', 'Team B'), L('Team C', 'Team C')],
      under: [L('eigen cijfers', 'own numbers'), L('eigen cijfers', 'own numbers'), L('eigen cijfers', 'own numbers')],
    },
    parts: [
      [L('Gemeenschappelijke kern', 'Common core'), L('Twee of drie cijfers die voor de vergelijking moeten optellen.', 'Two or three numbers that must add up for comparison.')],
      [L('Eigen cijfers', 'Own numbers'), L('Team A, Team B en Team C kiezen er een paar zelf, met bewakers.', 'Team A, Team B and Team C choose a few themselves, with guards.')],
      [L('De afweging', 'The trade-off'), L('Standaard of lokaal: vergelijkbaar tegenover van het team zelf.', 'Standard and local: comparable against owned by the team.')],
    ],
    work: L('Drie winkels delen twee cijfers: derving en klantoordeel. Daarnaast kiest elke winkel zelf een cijfer dat past bij haar drukste uren.', 'Three shops share two numbers: waste and customer rating. Each shop also picks its own number that fits its busiest hours.'),
  },

  'perf.kpis.basket.test': {
    shape: 'rings',
    by: L('Andy Neely, Mike Gregory en Ken Platts, 1995', 'Andy Neely, Mike Gregory and Ken Platts, 1995'),
    source: 'https://courses.ie.bilkent.edu.tr/ie102/wp-content/uploads/sites/11/2017/02/Neely-et-al-2005.pdf',
    name: L('Drie niveaus van meten', 'Three levels of measuring'),
    alt: L('Drie ringen: in het midden de losse maat, daaromheen de set als geheel, daarbuiten de omgeving.', 'Three rings: the single measure in the middle, the set as a whole around it, the environment outside.'),
    draw: { rings: [L('losse maat', 'single measure'), L('de set als geheel', 'the set as a whole'), L('de omgeving', 'the environment')] },
    parts: [
      [L('Losse maat', 'Single measure'), L('Is elk cijfer op zichzelf goed gekozen?', 'Is each number well chosen on its own?')],
      [L('De set als geheel', 'The set as a whole'), L('Kan alles groen zijn terwijl het doel niet beweegt? Mist er een bewaker?', 'Can all be green while the goal does not move? Is a guard missing?')],
      [L('De omgeving', 'The environment'), L('Past de set bij de plek waar hij werkt?', 'Does the set fit the place where it works?')],
    ],
    work: L('Een bibliotheek heeft vijf keurige cijfers, maar geen enkel cijfer zegt iets over de jeugd, terwijl de gemeente daar juist op let.', 'A library has five neat numbers, but none says anything about young readers, while the council watches exactly that.'),
  },

  'perf.kpis.chain.words': {
    shape: 'steps',
    by: L('Naar het logic model, onder meer W.K. Kellogg Foundation, 1998', 'After the logic model, among others W.K. Kellogg Foundation, 1998'),
    source: 'https://en.wikipedia.org/wiki/Logic_model',
    name: L('Van inzet tot effect', 'From effort to effect'),
    alt: L('Vier stappen omlaag: input, activiteit, output, outcome, elk met een korte uitleg.', 'Four steps down: input, activity, output, outcome, each with a short explanation.'),
    draw: { steps: [
      { label: L('Input', 'Input'), ask: L('wat je erin steekt', 'what you put in') },
      { label: L('Activiteit', 'Activity'), ask: L('wat mensen doen', 'what people do') },
      { label: L('Output', 'Output'), ask: L('wat eruit komt', 'what comes out') },
      { label: L('Outcome', 'Outcome'), ask: L('effect voor de klant', 'effect for the customer') },
    ] },
    parts: [
      [L('Input', 'Input'), L('Ingeplande ploegen, materiaal, een bezette lijn.', 'Scheduled crews, materials, a booked line.')],
      [L('Activiteit', 'Activity'), L('Klussen uitvoeren, de pers draait.', 'Carrying out jobs, the press runs.')],
      [L('Output', 'Output'), L('Wat klaar is: aansluitingen in bedrijf, goede onderdelen.', 'What is ready: live connections, good parts.')],
      [L('Outcome', 'Outcome'), L('Wat de klant eraan merkt: tevreden, op tijd, bestelt opnieuw.', 'What the customer notices: satisfied, on time, orders again.')],
    ],
    work: L('Een rijschool: ingeplande instructeurs, rijlessen geven, leerlingen die examen doen en mensen die veilig alleen rijden.', 'A driving school: scheduled instructors, giving lessons, learners who take the test and people who drive safely on their own.'),
  },

  'perf.kpis.predict.two': {
    shape: 'quad',
    own: true,
    name: L('Twee eisen aan een voorlopend cijfer', 'Two requirements for a leading number'),
    alt: L('Vier vakken: of het team het cijfer kan bewegen, tegen of het het resultaat voorspelt. Alleen beide samen is een voorlopend cijfer.', 'Four boxes: whether the team can move the number against whether it predicts the result. Only both together make a leading number.'),
    draw: {
      x: L('team kan het bewegen', 'team can move it'), y: L('voorspelt het resultaat', 'predicts the result'), on: 1,
      cells: [L('voorspelt, maar niet in handen van het team', 'predicts, but not in the team’s hands'), L('voorlopend cijfer', 'leading number'), L('geen van beide', 'neither'), L('te bewegen, voorspelt niets', 'movable, predicts nothing')],
    },
    parts: [
      [L('Beïnvloedbaar', 'Movable'), L('Het team kan het bewegen, deze week zelf.', 'The team can move it, itself, this week.')],
      [L('Voorspellend', 'Predictive'), L('Het voorspelt het resultaat: stijgt het, dan volgt dat later.', 'It predicts the result: if it rises, the result follows later.')],
      [L('Mist één eis', 'One missing'), L('Voorspelt, maar niet in handen van het team. Of: te bewegen, voorspelt niets.', 'It predicts, but not in the team’s hands. Or: movable, predicts nothing.')],
      [L('Geen van beide', 'Neither'), L('Ook dan houd je alleen een bordcijfer over.', 'Then too you are only left with a board number.')],
    ],
    work: L('Voor minder voedselverspilling in een kantine: het weer voorspelt de drukte maar ligt niet in handen van de koks; de bestelling per dag wel.', 'For less food waste in a canteen: the weather predicts how busy it gets but is not in the cooks’ hands; the daily order is.'),
  },

  'perf.kpis.activity.slow': {
    shape: 'dualcheck',
    by: L('HSE, gids HSG254 over procesveiligheid, 2006', 'HSE, guide HSG254 on process safety, 2006'),
    source: 'https://www.icheme.org/media/9785/xx-paper-91.pdf',
    name: L('Dubbele zekerheid', 'Dual assurance'),
    alt: L('Een maatregel in het midden, met boven een voorlopend cijfer dat kijkt of hij wordt uitgevoerd en onder een achterlopend cijfer dat telt waar hij faalde.', 'A control in the middle, with above it a leading number that checks it is carried out and below a lagging number that counts where it failed.'),
    draw: {
      control: L('risicobeheersing', 'risk control'),
      lead: { name: L('voorlopend', 'leading'), ask: L('wordt de maatregel uitgevoerd zoals bedoeld?', 'is the control carried out as intended?') },
      lag: { name: L('achterlopend', 'lagging'), ask: L('waar faalde de maatregel?', 'where did the control fail?') },
    },
    parts: [
      [L('Maatregel', 'Control'), L('Elk belangrijk risicobeheersingssysteem krijgt twee cijfers.', 'Each key risk control system gets two numbers.')],
      [L('Voorlopend', 'Leading'), L('Wordt de maatregel uitgevoerd zoals bedoeld? Zoals inspecties op tijd.', 'Is the control carried out as intended? Such as inspections on time.')],
      [L('Achterlopend', 'Lagging'), L('Waar faalde de maatregel? Ook bijna-ongevallen tellen mee.', 'Where did the control fail? Near misses count too.')],
    ],
    work: L('Een zwembad controleert het chloor: elke ochtend gemeten op tijd, en daarnaast het aantal keer dat de waarde buiten de grens kwam.', 'A pool watches its chlorine: measured on time each morning, and also the number of times the value went past the limit.'),
  },

  'perf.kpis.drivers.read': {
    shape: 'drivertree',
    own: true,
    name: L('Driverboom', 'Driver tree'),
    alt: L('Een boom: bovenaan de doorlooptijd van een aansluiting, daaronder drie takken met elk twee takjes.', 'A tree: at the top the lead time of a connection, below it three branches with two leaves each.'),
    draw: { top: L('doorlooptijd van een nieuwe aansluiting', 'lead time of a new connection'), branches: [
      { name: L('voorbereiding', 'preparation'), leaves: [L('intake', 'intake'), L('ontwerp en vergunningen', 'design and permits')] },
      { name: L('wachten op een ploeg', 'waiting for a crew'), leaves: [L('te weinig ploegen', 'too few crews'), L('klussen die niet klaar zijn', 'jobs that are not ready')] },
      { name: L('uitvoeren', 'execution'), leaves: [L('de klus zelf', 'the job itself'), L('meter plaatsen', 'fitting the meter')] },
    ] },
    parts: [
      [L('Bovenaan', 'At the top'), L('Een resultaat dat je wilt laten bewegen.', 'A result you want to move.')],
      [L('Omlaag lezen', 'Reading down'), L('Waar hangt dit van af? Zo ontstaan de takken.', 'What does this depend on? That gives the branches.')],
      [L('Omhoog lezen', 'Reading up'), L('Wat verandert er bovenaan als dit beter wordt?', 'What changes at the top if this gets better?')],
      [L('Onderste takken', 'Lowest branches'), L('Daar kan een team iets doen, met een eigenaar en een weekcijfer.', 'There a team can act, with an owner and a weekly number.')],
    ],
    work: L('Wachttijd in een kantine hangt af van de rij bij de kassa en de tijd aan het buffet. Onder het buffet: te weinig scheplepels.', 'Waiting time in a canteen depends on the queue at the till and the time at the buffet. Under the buffet: too few serving spoons.'),
  },

  'perf.kpis.tree.kinds': {
    shape: 'twotrees',
    own: true,
    name: L('Rekenboom of logische boom', 'Math tree or logic tree'),
    alt: L('Boven een rekenboom die stappen optelt tot de doorlooptijd, onder een logische boom die alleen drivers van tevredenheid noemt.', 'Above a math tree that adds steps into the lead time, below a logic tree that only names drivers of satisfaction.'),
    draw: {
      sum: { head: L('rekenboom', 'math tree'), top: L('doorlooptijd', 'lead time'), parts: [L('stap 1', 'step 1'), L('stap 2', 'step 2'), L('stap 3', 'step 3')] },
      logic: { head: L('logische boom', 'logic tree'), top: L('tevredenheid', 'satisfaction'), parts: [L('snelheid', 'speed'), L('kwaliteit', 'quality'), L('contact', 'contact')] },
    },
    parts: [
      [L('Rekenboom', 'Math tree'), L('De takken rekenen de top exact na, hier als som van stappen 1, 2 en 3.', 'The branches recompute the top exactly, here as the sum of steps 1, 2 and 3.')],
      [L('Logische boom', 'Logic tree'), L('Alleen de belangrijkste drivers, zonder formule.', 'Only the main drivers, without a formula.')],
      [L('Kiezen', 'Choosing'), L('Gebruik een formule alleen waar het resultaat echt zo ontstaat.', 'Use a formula only where it is how the result is made.')],
    ],
    work: L('Je reistijd is fietsen plus trein plus lopen: rekenboom. Woonplezier hangt af van rust, ruimte en buren: logische boom.', 'Your travel time is cycling plus train plus walking: math tree. Enjoying your home depends on quiet, space and neighbours: logic tree.'),
  },

  'perf.kpis.strategymap.arrow': {
    shape: 'stratmap',
    by: L('Robert Kaplan en David Norton, Harvard Business Review, 2000', 'Robert Kaplan and David Norton, Harvard Business Review, 2000'),
    source: 'https://store.hbr.org/product/having-trouble-with-your-strategy-then-map-it/R00509',
    name: L('Strategiekaart', 'Strategy map'),
    alt: L('Vier lagen van onder naar boven met pijlen omhoog: leren en groeien, interne processen, klant, financieel.', 'Four layers from bottom to top with arrows upwards: learning and growth, internal processes, customer, financial.'),
    draw: { floors: [L('leren en groeien', 'learning and growth'), L('interne processen', 'internal processes'), L('klant', 'customer'), L('financieel', 'financial')], note: L('elke pijl is een gok', 'each arrow is a bet') },
    parts: [
      [L('Van onder', 'From below'), L('Leren en groeien maakt betere processen mogelijk, die klanten iets geven.', 'Learning and growth enables better processes, which give customers something.')],
      [L('Naar boven', 'Upwards'), L('Dat drijft de financiële resultaten.', 'That drives the financial results.')],
      [L('Elke pijl', 'Each arrow'), L('Elke pijl is een gok: verbetert het vak eronder, dan volgt het vak erboven.', 'Each arrow is a bet: if the box below improves, the box above follows.')],
      [L('Kritiek', 'Criticism'), L('Nørreklit (2000): veel verbanden zijn logisch, niet bewezen, en de vertraging ontbreekt.', 'Nørreklit (2000): many links are logical, not proven, and the time lag is missing.')],
    ],
    work: L('Een sportschool: trainers bijscholen, dan betere lessen, dan leden die blijven, dan meer omzet. Elke stap moet je nog controleren.', 'A gym: train the coaches, then better classes, then members who stay, then more income. Each step still needs checking.'),
  },

  'perf.kpis.strategymap.gaps': {
    shape: 'orphans',
    own: true,
    name: L('Gat en weescijfer', 'Gap and orphan'),
    alt: L('Drie doelen en maatstaven naast elkaar. Doel drie heeft geen maatstaf, een gat. Maatstaf drie heeft geen doel, een weescijfer.', 'Three objectives and measures side by side. Objective three has no measure, a gap. Measure three has no objective, an orphan.'),
    draw: { goal: L('Doel', 'Objective'), measure: L('Maatstaf', 'Measure'), gap: L('gat: doel zonder maatstaf', 'gap: objective with no measure'), orphan: L('weescijfer: maatstaf zonder doel', 'orphan: measure with no objective') },
    parts: [
      [L('Weescijfer', 'Orphan'), L('Zoek per maatstaf het doel. Geen pijl? Weescijfer: maatstaf zonder doel.', 'Find the objective for each measure. No arrow? Orphan: measure with no objective.')],
      [L('Gat', 'Gap'), L('Loop dan andersom. Gat: doel zonder maatstaf.', 'Then go the other way. Gap: objective with no measure.')],
      [L('Waarom beide', 'Why both'), L('Een gat valt minder op: wat niet gemeten wordt, staat op geen lijst.', 'A gap is harder to notice: what is not measured is on no list.')],
    ],
    work: L('Een museum wil meer jongeren. Niemand telt ze: een gat. De kopjes koffie worden wel geteld, maar geen doel vraagt erom: een weescijfer.', 'A museum wants more young visitors. Nobody counts them: a gap. Cups of coffee are counted, but no objective asks for them: an orphan.'),
  },

  'perf.kpis.meaning.fourq': {
    shape: 'fourl',
    by: L('Naar W. Edwards Deming, Out of the Crisis, 1986, hoofdstuk 9', 'After W. Edwards Deming, Out of the Crisis, 1986, chapter 9'),
    source: 'https://kevin-little-r3ae.squarespace.com/blog/2018/6/27/what-are-operational-definitions-good-for',
    name: L('Operationele definitie', 'Operational definition'),
    alt: L('Vier vakken met de vier vragen: wat, hoe, wanneer en uit welke bron.', 'Four boxes with the four questions: what, how, when and from which source.'),
    draw: { boxes: [
      { word: L('Wat?', 'What?'), ask: L('wat telt mee en wat niet', 'what counts and what does not') },
      { word: L('Hoe?', 'How?'), ask: L('aantallen, uren, percentage van wat', 'numbers, hours, percentage of what') },
      { word: L('Wanneer?', 'When?'), ask: L('welke week, start en stop van de klok', 'which week, clock start and stop') },
      { word: L('Bron?', 'Source?'), ask: L('uit welke bron komen de gegevens', 'where the data comes from') },
    ] },
    parts: [
      [L('Wat?', 'What?'), L('Wat telt mee en wat niet.', 'What counts and what does not.')],
      [L('Hoe?', 'How?'), L('Aantallen, uren, percentage van wat.', 'Numbers, hours, percentage of what.')],
      [L('Wanneer?', 'When?'), L('Welke week, start en stop van de klok.', 'Which week, clock start and stop.')],
      [L('Bron?', 'Source?'), L('Uit welke bron komen de gegevens.', 'Where the data comes from.')],
      [L('De toets', 'The test'), L('Twee mensen rekenen los van elkaar dezelfde week uit: gelijk cijfer, klaar.', 'Two people work out the same week apart: same number, done.')],
    ],
    work: L('Een museum telt bezoekers. Schoolklassen wel, personeel niet; per persoon; per kalenderdag; uit de kaartscanner.', 'A museum counts visitors. School classes yes, staff no; per person; per calendar day; from the ticket scanner.'),
  },

  'perf.kpis.meaning.late': {
    shape: 'threedates',
    own: true,
    name: L('Drie datums voor “op tijd”', 'Three dates for “on time”'),
    alt: L('Een tijdlijn met de gevraagde en de eerst bevestigde datum, dan de aankomst, dan de nieuwe toezegging. Alleen tegen de laatste is de order op tijd.', 'A timeline with the asked and first confirmed date, then arrival, then the new promise. Only against the last one is the order on time.'),
    draw: { dates: [L('gevraagde datum', 'asked date'), L('eerst bevestigd', 'first confirmed'), L('nieuwe toezegging', 'new promise')], arrives: L('de order komt aan', 'the order arrives'), late: L('te laat', 'late'), ontime: L('op tijd', 'on time') },
    parts: [
      [L('Gevraagde datum', 'Asked date'), L('Krijgt de klant het wanneer hij het vroeg?', 'Does the customer get it when they asked?')],
      [L('Eerst bevestigd', 'First confirmed'), L('Komt het bedrijf zijn eigen belofte na?', 'Does the company keep its own promise?')],
      [L('Nieuwe toezegging', 'New promise'), L('Na opschuiven; vooral een planningsgegeven, ziet er het mooist uit.', 'After pushing back; mainly a planning figure, looks best.')],
      [L('Dezelfde order', 'Same order'), L('In de tekening: de order komt aan na twee datums. De regel bepaalt: te laat of op tijd.', 'Here the order arrives after two dates. The rule decides: late or on time.')],
    ],
    work: L('Een bakkerij belooft een taart voor vrijdag, schuift naar maandag en levert zaterdag. Volgens de laatste belofte keurig; de klant had vrijdag een feest.', 'A bakery promises a cake for Friday, moves it to Monday and delivers Saturday. Fine against the last promise; the customer had a party Friday.'),
  },

  'perf.kpis.kpicard.break': {
    shape: 'seriesbreak',
    own: true,
    name: L('Breuk in de reeks', 'Break in the series'),
    alt: L('Een lijn die omlaag springt op het punt waar de regel verandert, met daar een streep. De oude regel loopt nog een tijd gestippeld door.', 'A line that drops where the rule changes, with a mark there. The old rule runs on dashed for a while.'),
    draw: { old: L('oude regel', 'old rule'), fresh: L('nieuwe regel', 'new rule'), both: L('beide versies een tijd', 'both versions a while'), note: L('breuk: nieuwe regel en datum', 'break: new rule and date') },
    parts: [
      [L('Breuk', 'Break'), L('Breuk: nieuwe regel en datum, als notitie op de grafiek.', 'Break: new rule and date, as a note on the chart.')],
      [L('Op de kaart', 'On the card'), L('Schrijf ze ook op de KPI-kaart, met wie de keuze maakte.', 'Write them on the KPI card too, with who chose.')],
      [L('Twee versies', 'Two versions'), L('Beide versies een tijd: oude regel en nieuwe, zodat niemand de sprong verkeerd leest.', 'Both versions a while: old rule and new, so nobody misreads the jump.')],
    ],
    work: L('Een bibliotheek telt vanaf mei ook e-boeken als uitlening. Op de grafiek staat bij mei: nieuwe regel, met beide lijnen tot de zomer.', 'From May a library counts e-books as loans too. The chart notes at May: new rule, with both lines until summer.'),
  },

  'perf.kpis.change.parallel': {
    shape: 'sidebyside',
    own: true,
    name: L('Naast elkaar meten', 'Measuring side by side'),
    alt: L('Twee grafieken met oud en nieuw. In de eerste blijft de afstand gelijk, in de tweede wisselt hij sterk.', 'Two charts with old and new. In the first the gap stays the same, in the second it swings widely.'),
    draw: { panels: [
      { head: L('steeds hetzelfde verschil', 'the same difference each time'), then: L('verschuiving: te vertalen', 'shift: can translate') },
      { head: L('wisselend verschil', 'a swinging difference'), then: L('meet iets anders: riskant', 'measures something else: risky') },
    ] },
    parts: [
      [L('Beide elke week', 'Both every week'), L('Reken het oude en het nieuwe cijfer uit en zet ze in één grafiek.', 'Calculate the old and new number and put them in one chart.')],
      [L('Verschuiving', 'Shift'), L('Steeds hetzelfde verschil is een verschuiving: te vertalen.', 'The same difference each time is a shift: can translate.')],
      [L('Onrust', 'Swings'), L('Een wisselend verschil meet iets anders: riskant om te vertalen.', 'A swinging difference measures something else: risky to translate.')],
      [L('Lang genoeg', 'Long enough'), L('Een paar maanden, dan pas een nieuw doel.', 'A few months, then set a new target.')],
    ],
    work: L('Een sportclub telt leden voortaan alleen als ze betaald hebben. Twee maanden lang rekent de penningmeester beide tellingen uit.', 'A sports club now counts members only once they have paid. For two months the treasurer works out both counts.'),
  },

  'perf.kpis.change.restate': {
    shape: 'blocks',
    own: true,
    name: L('Drie manieren voor de reeks', 'Three ways for the series'),
    alt: L('De reeks leesbaar houden splitst in herberekenen, een nieuwe reeks en beide laten lopen.', 'Keeping the series readable splits into restating, a new series and running both.'),
    draw: {
      note: L('drie manieren', 'three ways'), top: L('De reeks leesbaar houden', 'Keep the series readable'),
      points: [L('Herberekenen', 'Restating'), L('Nieuwe reeks', 'New series'), L('Beide reeksen', 'Both series')],
      under: [L('ruwe gegevens nodig', 'needs raw data'), L('opnieuw beginnen', 'start over'), L('tot het oude doel af is', 'until the old target ends')],
    },
    parts: [
      [L('Herberekenen', 'Restating'), L('Ruwe gegevens nodig: de oude jaren opnieuw, met vermelding en datum.', 'Needs raw data: the old years again, labelled with the date.')],
      [L('Nieuwe reeks', 'New series'), L('Zeg eerlijk dat oud en nieuw niet te vergelijken zijn.', 'Say honestly that old and new cannot be compared.')],
      [L('Beide reeksen', 'Both series'), L('Ze lopen samen tot het oude doel af is.', 'They run together until the old target ends.')],
      [L('Kiezen', 'Choosing'), L('De reeks leesbaar houden: kies naar wat je nog hebt en wat je ermee wilt.', 'Keep the series readable: choose by what you have and want.')],
    ],
    work: L('Een loopclub meet rondes voortaan met een app. De oude klokken bewaarden alleen weekgemiddelden, dus er start een nieuwe reeks.', 'A running club now times laps with an app. The old watches kept only weekly averages, so a new series starts.'),
  },

  'perf.kpis.dictionary.book': {
    shape: 'entrysheet',
    own: true,
    name: L('Een regel in het KPI-woordenboek', 'An entry in the KPI dictionary'),
    alt: L('Een blad met de KPI-kaart en drie extra velden: versienummer, geldig vanaf en wat er veranderde, met de oude versie erachter.', 'A sheet with the KPI card and three extra fields: version number, valid from and what changed, with the old version behind.'),
    draw: { head: L('KPI-kaart', 'KPI card'), card: [L('naam, formule, wat telt', 'name, formula, what counts'), L('bron, eigenaar, doel', 'source, owner, target')], added: [L('versienummer', 'version number'), L('geldig vanaf', 'valid from'), L('wat er veranderde', 'what changed')] },
    parts: [
      [L('KPI-kaart', 'KPI card'), L('Naam, formule, wat telt, bron, eigenaar, doel en actiegrens.', 'Name, formula, what counts, source, owner, target and action limit.')],
      [L('Drie erbij', 'Three added'), L('Versienummer, ingangsdatum en wat er veranderde.', 'Version number, start date and what changed.')],
      [L('Oude versie', 'Old version'), L('Blijft staan: zo is het de kaart met geschiedenis.', 'Stays: that makes it the card with a history.')],
      [L('Welke cijfers', 'Which numbers'), L('Alleen die buiten één team worden gebruikt.', 'Only those used beyond one team.')],
    ],
    work: L('Versie 2 van “verzuim”, geldig vanaf 1 januari: stagiairs tellen nu mee. Versie 1 blijft staan voor wie oude rapporten leest.', 'Version 2 of “sickness absence”, valid from 1 January: interns now count. Version 1 stays for anyone reading old reports.'),
  },

  'perf.kpis.dictionary.who': {
    shape: 'steps',
    own: true,
    name: L('Een definitie wijzigen', 'Changing a definition'),
    alt: L('Vier vaste stappen omlaag: voorstel, naast elkaar meten, waarschuwen en een nieuwe versie.', 'Four fixed steps down: proposal, side by side, warn and new version.'),
    draw: { steps: [
      { label: L('Voorstel', 'Proposal'), ask: L('welk besluit gaat nu fout?', 'which decision goes wrong?') },
      { label: L('Naast elkaar', 'Side by side'), ask: L('oud en nieuw meten', 'measure old and new') },
      { label: L('Waarschuwen', 'Warn'), ask: L('gebruikers, vóór de ingangsdatum', 'users, before the start date') },
      { label: L('Nieuwe versie', 'New version'), ask: L('de oude blijft staan', 'the old one stays') },
    ] },
    parts: [
      [L('Voorstel', 'Proposal'), L('Welk besluit gaat nu fout? Dat noemt het voorstel.', 'Which decision goes wrong? The proposal names it.')],
      [L('Naast elkaar', 'Side by side'), L('De eigenaar van de definitie laat oud en nieuw meten.', 'The owner of the definition has them measure old and new.')],
      [L('Waarschuwen', 'Warn'), L('Gebruikers, vóór de ingangsdatum.', 'Users, before the start date.')],
      [L('Nieuwe versie', 'New version'), L('De oude blijft staan; niemand past een rapport stilletjes aan.', 'The old one stays; nobody quietly changes one report.')],
      [L('Twee eigenaars', 'Two owners'), L('De een laat het cijfer bewegen. Wie de definitie beheert, heeft niets aan een mooier cijfer.', 'One moves the number; the definition’s owner gains nothing from a nicer one.')],
    ],
    work: L('Een school wil ziekmeldingen anders tellen. De administratie beheert de definitie, meet een maand beide en mailt de mentoren vóór de start.', 'A school wants to count sick reports differently. The office owns the definition, measures both for a month and emails mentors before the start.'),
  },

  'perf.kpis.dictionary.model': {
    shape: 'blocks',
    own: true,
    name: L('Eén berekening op één plek', 'One calculation in one place'),
    alt: L('Eén measure in het semantisch model bovenaan, met drie rapporten die er alle drie op aansluiten.', 'One measure in the semantic model on top, with three reports that all connect to it.'),
    draw: {
      note: L('semantisch model', 'semantic model'), top: L('één measure', 'one measure'),
      points: [L('Rapport 1', 'Report 1'), L('Rapport 2', 'Report 2'), L('Rapport 3', 'Report 3')],
      under: [L('hetzelfde cijfer', 'same number'), L('hetzelfde cijfer', 'same number'), L('hetzelfde cijfer', 'same number')],
    },
    parts: [
      [L('Semantisch model', 'Semantic model'), L('De laag onder de rapporten.', 'The layer under the reports.')],
      [L('Eén measure', 'One measure'), L('In één measure staat de berekening één keer; wijzigen werkt overal door.', 'The calculation sits there once; a change carries through everywhere.')],
      [L('Rapporten', 'Reports'), L('Rapport 1, rapport 2 en rapport 3 tonen zo hetzelfde cijfer.', 'Report 1, report 2 and report 3 show the same number.')],
      [L('Wie wijzigt', 'Who changes'), L('Een wijziging loopt via de eigenaar van de definitie.', 'A change goes through the owner of the definition.')],
    ],
    work: L('Een keten met drie bakkerswinkels berekent derving eerst per winkel anders. Nu staat de formule één keer in het model en kloppen de rapporten met elkaar.', 'A chain of three bakeries first worked out waste differently per shop. Now the formula is in the model once and the reports agree.'),
  },
};
