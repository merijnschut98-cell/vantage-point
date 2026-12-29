// Model cards of eng.improve: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'eng.improve.pdca.cycle': {
    shape: 'loop',
    name: L('PDCA', 'PDCA'),
    source: 'https://en.wikipedia.org/wiki/PDCA',
    by: L('Naar Walter Shewhart (1939) en W. Edwards Deming (vanaf 1950)', 'After Walter Shewhart (1939) and W. Edwards Deming (from 1950)'),
    alt: L('Kring van vier stappen: Plan, Do, Check, Act. Een stippellijn loopt van Plan naar Check: de voorspelling.', 'Ring of four steps: Plan, Do, Check, Act. A dashed line runs from Plan to Check: the prediction.'),
    draw: {
      steps: [L('Plan', 'Plan'), L('Do', 'Do'), L('Check', 'Check'), L('Act', 'Act')],
      link: { from: 0, to: 2, label: L('voorspelling', 'prediction') },
    },
    parts: [
      [L('Plan', 'Plan'), L('Zoek de oorzaak, kies een maatregel en voorspel het resultaat.', 'Find the cause, choose a countermeasure and predict the result.')],
      [L('Do', 'Do'), L('Probeer het klein uit.', 'Try it on a small scale.')],
      [L('Check', 'Check'), L('Leg het resultaat naast je voorspelling.', 'Put the result next to your prediction.')],
      [L('Act', 'Act'), L('Werkt het? Maak er de standaard van. Zo niet, pas aan en ga nog een ronde.', 'Does it work? Make it the standard. If not, adjust and go round again.')],
    ],
    work: L('“Als we de koelemulsie elke dag meten, zakken roestplekken binnen twee weken onder 1%.” Zonder zo’n zin valt er bij Check niets te vergelijken.', '“If we check the coolant every day, rust spots drop below 1% within two weeks.” Without a sentence like that, there is nothing to compare at Check.'),
  },

  // Also seen: https://sixsigmastudyguide.com/cause-effect-diagram-aka-ishikawa-fishbone-herringbone-fishikawa/ (1943, popular in the 1960s),
  // https://en.wikipedia.org/wiki/Ishikawa_diagram (popular in the 1960s, basic idea from the 1920s, 5M with extra groups).
  'eng.improve.fishbone.bones': {
    shape: 'fishbone',
    name: L('Visgraat (Ishikawa)', 'Fishbone (Ishikawa)'),
    by: L('Naar Kaoru Ishikawa, jaren veertig. Bekend sinds de jaren zestig.', 'After Kaoru Ishikawa, 1940s. Well known since the 1960s.'),
    source: 'https://www.12manage.com/methods_ishikawa_cause_effect_diagram.html',
    alt: L('Vis met het probleem in de kop en zes graten: mens, machine en methode boven, materiaal, meting en milieu onder.', 'Fish with the problem in its head and six bones: man, machine and method above, material, measurement and mother nature below.'),
    draw: {
      head: L('probleem', 'problem'),
      bones: [L('mens', 'man'), L('machine', 'machine'), L('methode', 'method'), L('materiaal', 'material'), L('meting', 'measurement'), L('milieu', 'mother nature')],
    },
    parts: [
      [L('De kop', 'The head'), L('Het probleem, met cijfers.', 'The problem, with numbers.')],
      [L('De graten', 'The bones'), L('Zes groepen waarin je zoekt: de 6M.', 'Six groups to search in: the 6M.')],
      [L('De zijtakjes', 'The twigs'), L('Kandidaat-oorzaken: ze kunnen waar zijn, maar zijn niet bewezen.', 'Candidate causes: they might be true, but are not proven.')],
      [L('Daarna', 'After that'), L('Feiten bepalen welke overblijven. Dan pas 5 keer waarom.', 'Facts decide which ones are left. Only then 5 whys.')],
    ],
    work: L('Stofinsluitingen in spuitcabine 2, sinds week 10. Cabine 1 gebruikt dezelfde grondlak en heeft geen stijging. Het briefje “nieuwe leverancier grondlak” valt dus af.', 'Dust inclusions in paint booth 2, since week 10. Booth 1 uses the same primer and shows no rise. So the note “new primer supplier” drops out.'),
  },

  // Icons checked on https://vsmstudio.app/vsm-symbols; year and maker on https://en.wikipedia.org/wiki/Value-stream_mapping.
  // The numbers are those of the bracket plant in the micro lesson "practice"; the drawing shows two of its four steps.
  'eng.improve.vsm.symbols': {
    shape: 'streammap',
    name: L('Waardestroomkaart', 'Value stream map'),
    by: L('Naar Mike Rother en John Shook, Learning to See, 1999', 'After Mike Rother and John Shook, Learning to See, 1999'),
    source: 'https://www.mmsonline.com/articles/picture-perfect-manufacturing',
    alt: L('Bovenaan klant, productieplanning en leverancier. In het midden procesblokken met voorraaddriehoeken ertussen. Onderaan de tijdlijn: dagen wachten, seconden werk.', 'Customer, production control and supplier on top. Process boxes in the middle with stock triangles between them. The timeline below: days of waiting, seconds of work.'),
    draw: {
      supplier: L('leverancier', 'supplier'), control: L('productieplanning', 'production control'), customer: L('klant', 'customer'),
      process: L('procesblok', 'process box'), data: L('datablok', 'data box'), stock: L('voorraad', 'stock'), push: L('duwen', 'push'), time: L('tijdlijn', 'timeline'),
      wait: ['10 d', '6 d', '3 d'], work: ['2 s', '45 s'],
    },
    parts: [
      [L('Bovenaan', 'At the top'), L('Wie bestelt, levert en plant.', 'Who orders, supplies and plans.')],
      [L('Procesblok en datablok', 'Process box and data box'), L('Eén stap, met de cijfers eronder.', 'One step, with its figures below.')],
      [L('Voorraad', 'Stock'), L('Driehoek met een I: delen die wachten.', 'Triangle with an I: parts that wait.')],
      [L('Duwen', 'Push'), L('Gestreepte pijl: gemaakt volgens planning, of het nu nodig is of niet.', 'Striped arrow: made to a schedule, whether it is needed now or not.')],
      [L('Tijdlijn', 'Timeline'), L('Boven wachten, onder werken. Deze fabriek heeft vier stappen; hier zie je er twee.', 'Waiting on top, working below. This plant has four steps; you see two of them here.')],
    ],
    work: L('Een beugel wacht 6 dagen op 45 seconden lassen. Vraag dus eerst waarom er zoveel ligt, voordat iemand een snellere lasmachine wil.', 'A bracket waits 6 days for 45 seconds of welding. So first ask why so much is lying there, before anyone wants a faster welder.'),
  },

  // Sakichi Toyoda as the origin and Ohno as the one who describes it: https://en.wikipedia.org/wiki/Five_whys (26 December 2026).
  'eng.improve.whys.chain': {
    shape: 'stairs',
    name: L('5 keer waarom', '5 whys'),
    by: L('Naar Sakichi Toyoda. Taiichi Ohno (Toyota) beschreef het.', 'After Sakichi Toyoda. Described by Taiichi Ohno (Toyota).'),
    source: 'https://en.wikipedia.org/wiki/Five_whys',
    alt: L('Trap die afdaalt van het probleem. Elke trede lager is het antwoord op weer een waarom. Bij de vijfde ligt de grondoorzaak.', 'Stairs going down from the problem. Each step lower answers one more why. At the fifth lies the root cause.'),
    draw: {
      note: L('vraag telkens: waarom?', 'keep asking: why?'),
      // from the bottom up
      steps: [
        { mark: '5', label: L('grondoorzaak', 'root cause'), on: true },
        { mark: '4', label: L('oorzaak', 'cause') },
        { mark: '3', label: L('oorzaak', 'cause') },
        { mark: '2', label: L('oorzaak', 'cause') },
        { mark: '1', label: L('oorzaak', 'cause') },
        { label: L('probleem', 'problem') },
      ],
    },
    parts: [
      [L('Probleem', 'Problem'), L('Wat je ziet gebeuren. Daar begin je.', 'What you see happening. You start there.')],
      [L('Elke trede', 'Each step'), L('Vraag telkens: waarom? Het antwoord staat een trede lager.', 'Keep asking: why? The answer stands one step lower.')],
      [L('Grondoorzaak', 'Root cause'), L('Hier kun je iets veranderen. Vijf is een vuistregel: soms drie, soms zeven.', 'Here you can change something. Five is a rule of thumb: sometimes three, sometimes seven.')],
    ],
    work: L('Facturen gaan te laat weg. Waarom? De getekende pakbon ontbreekt. Waarom? Chauffeurs leveren pakbonnen pas vrijdag in. Waarom? Aftekenen kan alleen op papier.', 'Invoices go out late. Why? The signed delivery note is missing. Why? Drivers hand in notes only on Friday. Why? Signing only works on paper.'),
  },
  // The four lines and the two columns: https://umbrex.com/resources/frameworks/problem-solving-frameworks/kepner-tregoe-problem-analysis/; the third column:
  // https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/kepner-tregoe-matrix (26 December 2026).
  'eng.improve.isisnot.distinction': {
    shape: 'contrast',
    name: L('Is / is niet', 'Is / is not'),
    by: L('Naar Charles Kepner en Benjamin Tregoe, The Rational Manager, 1965', 'After Charles Kepner and Benjamin Tregoe, The Rational Manager, 1965'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/kepner-tregoe-problem-analysis/',
    alt: L('Tabel met kolommen is, is niet en onderscheid, en regels wat, waar, wanneer, hoeveel. Bij waar: lijn 2, niet lijn 1, nieuwe droger.', 'Table with columns is, is not and distinction, and rows what, where, when, how much. At where: line 2, not line 1, new dryer.'),
    draw: {
      columns: [L('is', 'is'), L('is niet', 'is not'), L('onderscheid', 'distinction')],
      rows: [
        { label: L('wat', 'what') },
        { label: L('waar', 'where'), cells: [L('lijn 2', 'line 2'), L('lijn 1', 'line 1'), L('nieuwe droger', 'new dryer')] },
        { label: L('wanneer', 'when') },
        { label: L('hoeveel', 'how much') },
      ],
    },
    parts: [
      [L('Is', 'Is'), L('Waar het probleem zit, regel voor regel.', 'Where the problem is, row by row.')],
      [L('Is niet', 'Is not'), L('Waar het had kunnen zitten, maar niet zit.', 'Where it could be, but is not.')],
      [L('Onderscheid', 'Distinction'), L('Wat alleen aan de “is”-kant zo is. Vraag dan: wat veranderde daar?', 'What is true only on the “is” side. Then ask: what changed there?')],
    ],
    work: L('Etiketten laten los op lijn 2, niet op lijn 1. De lijm is dezelfde. Alleen lijn 2 kreeg in maart een nieuwe droger. Kijk daar eerst.', 'Labels come loose on line 2, not on line 1. The glue is the same. Only line 2 got a new dryer in March. Look there first.'),
  },
  // The funnel of practical problem solving, Liker’s figure as shown on https://priyankvex.com/2018/03/25/practical-problem-solving-framework-inspired-by-the-toyota-way/;
  // point of cause: https://www.ineak.com/practical-problem-solving-in-seven-steps/; the book: https://en.wikipedia.org/wiki/The_Toyota_Way (26 December 2026).
  'eng.improve.breakdown.gap': {
    shape: 'sieve',
    name: L('De probleemtrechter van Toyota', 'Toyota’s problem funnel'),
    by: L('Naar Jeffrey Liker, The Toyota Way, 2004', 'After Jeffrey Liker, The Toyota Way, 2004'),
    source: 'https://priyankvex.com/2018/03/25/practical-problem-solving-framework-inspired-by-the-toyota-way/',
    alt: L('Trechter van een groot, vaag probleem via verhelderen en opknippen naar het punt van ontstaan. Daaronder 5 keer waarom tot de grondoorzaak.', 'Funnel from a large, vague problem through clarify and break down to the point of cause. Below it 5 whys to the root cause.'),
    draw: {
      wide: L('groot, vaag probleem', 'large, vague problem'),
      steps: [L('verhelderen', 'clarify'), L('opknippen', 'break down')],
      place: L('punt van ontstaan', 'point of cause'), whys: L('5 keer waarom', '5 whys'), root: L('grondoorzaak', 'root cause'),
    },
    parts: [
      [L('Groot, vaag probleem', 'Large, vague problem'), L('Hier zoek je nog geen oorzaak: eerst verhelderen en opknippen.', 'No cause hunting yet: first clarify and break down.')],
      [L('Punt van ontstaan', 'Point of cause'), L('Eén probleem op één plek. Ga daar kijken.', 'One problem at one place. Go and see there.')],
      [L('5 keer waarom', '5 whys'), L('Pas hier begint het zoeken naar de grondoorzaak.', 'Only here does the search for the root cause start.')],
    ],
    work: L('“Te veel klachten” wordt “gedeukte dozen, nachtploeg, wikkelaar 3”. Daar kijk je mee. Dan pas: waarom drukt die wikkelaar te hard?', '“Too many complaints” becomes “dented boxes, night shift, wrapper 3”. You go and watch there. Only then: why does that wrapper press too hard?'),
  },
  // Sections and their order: https://www.montana.edu/dsobek/a3/report.html (26 December 2026); left and right on one landscape sheet:
  // https://www.sc.edu/about/offices_and_divisions/human_resources/docs/a3_fillable_nlw_landscape.pdf (26 December 2026).
  'eng.improve.a3.sheet': {
    shape: 'a3',
    name: L('Het A3-rapport', 'The A3 report'),
    by: L('Naar Toyota; beschreven door John Shook, Managing to Learn, 2008. Geen officiële indeling.', 'After Toyota; described by John Shook, Managing to Learn, 2008. No official layout.'),
    source: 'https://www.montana.edu/dsobek/a3/report.html',
    alt: L('Een liggend blad met zeven vakken. Links achtergrond, huidige situatie, doel en analyse. Rechts tegenmaatregelen, plan en opvolging.', 'A landscape sheet with seven boxes. Left: background, current condition, target and analysis. Right: countermeasures, plan and follow-up.'),
    draw: {
      // part: share of the height of its half
      halves: [
        { head: L('links', 'left'), boxes: [
          { label: L('achtergrond', 'background'), sketch: 'words', part: 19 },
          { label: L('huidige situatie', 'current condition'), sketch: 'bars', part: 30 },
          { label: L('doel', 'target'), sketch: 'goal', part: 18 },
          { label: L('analyse', 'analysis'), sketch: 'bones', part: 33 },
        ] },
        { head: L('rechts', 'right'), boxes: [
          { label: L('tegenmaatregelen', 'countermeasures'), sketch: 'words', part: 32 },
          { label: L('plan', 'plan'), sketch: 'gantt', part: 34 },
          { label: L('opvolging', 'follow-up'), sketch: 'trend', part: 34 },
        ] },
      ],
    },
    parts: [
      [L('Links', 'Left'), L('Het probleem begrijpen, voordat je iets verandert.', 'Understanding the problem before you change anything.')],
      [L('Doel', 'Target'), L('Een resultaat: wat, hoeveel en wanneer. Geen actie.', 'A result: what, how much and by when. Not an action.')],
      [L('Rechts', 'Right'), L('Wat je doet, wie wanneer, en hoe je het resultaat nakijkt.', 'What you do, who does it when, and how you check the result.')],
    ],
    work: L('Orders te laat. Links: nu 82% op tijd, doel 95% in juni, oorzaak: tekeningen komen laat. Rechts: vaste inleverdag, verkoop regelt het, na vier weken meten.', 'Orders are late. Left: 82% on time now, target 95% by June, cause: drawings arrive late. Right: fixed hand-in day, sales arranges it, measure after four weeks.'),
  },
  // D0 to D8 and Ford (manual of 1987): https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving; containment is temporary and goes once the
  // permanent action is in: https://quality-one.com/8d/ (26 December 2026).
  'eng.improve.8d.steps': {
    shape: 'ladder',
    name: L('8D: de acht disciplines', '8D: the eight disciplines'),
    by: L('Naar Ford, eind jaren tachtig', 'After Ford, late 1980s'),
    source: 'https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving',
    alt: L('Negen stappen van D0 tot D8 onder elkaar. Naast D3 tot en met D6 loopt een gestippeld vak: tijdelijk, de klant is beschermd.', 'Nine steps from D0 down to D8. Beside D3 to D6 runs a dashed box: temporary, the customer is protected.'),
    draw: {
      steps: [
        { mark: 'D0', label: L('8D nodig?', '8D needed?') },
        { mark: 'D1', label: L('team', 'team') },
        { mark: 'D2', label: L('beschrijven', 'describe') },
        { mark: 'D3', label: L('indammen', 'contain') },
        { mark: 'D4', label: L('grondoorzaak', 'root cause') },
        { mark: 'D5', label: L('blijvende maatregel', 'permanent action') },
        { mark: 'D6', label: L('invoeren', 'implement') },
        { mark: 'D7', label: L('herhaling voorkomen', 'prevent recurrence') },
        { mark: 'D8', label: L('afsluiten', 'close') },
      ],
      // from and to: numbers of steps, from 0
      aside: { from: 3, to: 6, label: L('tijdelijk: klant beschermd', 'temporary: customer protected') },
    },
    parts: [
      [L('D0 tot D2', 'D0 to D2'), L('Is een 8D nodig? Stel een team samen en beschrijf het in cijfers.', 'Is an 8D needed? Build a team and describe the problem in numbers.')],
      [L('D3 indammen', 'D3 contain'), L('Tijdelijk: klant beschermd terwijl je zoekt, tot D6 werkt.', 'Temporary: customer protected while you search, until D6 works.')],
      [L('D4 tot D6', 'D4 to D6'), L('Bewijs de oorzaak, kies de blijvende maatregel en voer die in.', 'Prove the cause, choose the permanent action and implement it.')],
      [L('D7 en D8', 'D7 and D8'), L('Zorg dat het niet terugkomt, sluit af en bedank het team.', 'Make sure it does not come back, close and thank the team.')],
    ],
    work: L('Klant meldt verkeerde etiketten. Vanaf D3 kijkt iemand elke doos met de hand na. Bij D6 komt er een camera die elk etiket leest. Werkt die, dan stopt het nakijken.', 'A customer reports wrong labels. From D3 someone checks every box by hand. At D6 a camera comes in that reads every label. Once it works, the checking stops.'),
  },
  // Before, during, after: https://blog.kainexus.com/improvement-disciplines/kaizen/kaizen-event/a-simple-kaizen-event-roadmap (26 December 2026); the days as the lesson has them.
  'eng.improve.kaizen.shape': {
    shape: 'timeline',
    name: L('Het kaizen-event', 'The kaizen event'),
    by: L('Naar de gangbare opzet in Lean. Dagindeling als voorbeeld van vijf dagen.', 'After the common set-up in Lean. The days are an example of five.'),
    source: 'https://blog.kainexus.com/improvement-disciplines/kaizen/kaizen-event/a-simple-kaizen-event-roadmap',
    alt: L('Tijdlijn van links naar rechts: weken vooraf voorbereiden, dan vijf dagen van kijken tot standaardiseren, daarna de 30-dagenactielijst.', 'A timeline from left to right: weeks of preparation, then five days from going to see to standardising, then the 30-day action list.'),
    draw: {
      zones: [{ label: L('weken vooraf', 'weeks before'), slots: 1 }, { label: L('het event', 'the event'), slots: 5 }, { label: L('daarna', 'after'), slots: 1 }],
      // from and to in slots: 0 to 1 the weeks before, 1 to 6 the five days, 6 to 7 after
      bars: [
        { from: 0, to: 1, label: L('voorbereiden', 'prepare') },
        { from: 1, to: 2, label: L('gaan kijken', 'going to see') },
        { from: 2, to: 3, label: L('analyse', 'analysis') },
        { from: 3, to: 5, label: L('proberen', 'trying') },
        { from: 5, to: 6, label: L('standaardiseren', 'standardising') },
        { from: 6, to: 7, label: L('30-dagenactielijst', '30-day action list') },
      ],
    },
    parts: [
      [L('Weken vooraf', 'Weeks before'), L('Voorbereiden: gebied, data, doel, team. Vaak 6 tot 10 mensen, operators erbij.', 'Prepare: area, data, target, team. Often 6 to 10 people, operators included.')],
      [L('Het event', 'The event'), L('Meestal drie tot vijf dagen achter elkaar in één gebied.', 'Most often three to five days in a row in one area.')],
      [L('30-dagenactielijst', '30-day action list'), L('Wat niet af kwam, met eigenaren en data.', 'What could not be finished, with owners and dates.')],
    ],
    work: L('Inkoop wil orders sneller verwerken. Vooraf: de tijd van 50 orders gemeten. In de week: meekijken en een nieuwe werkwijze proberen. Daarna wekelijks de open acties.', 'Purchasing wants faster order handling. Before: 50 orders timed. In the week: watch the work and try a new way. Afterwards: open actions checked weekly.'),
  },

  // All four rules as written by Spear and Bowen: https://montana.edu/dsobek/a3/ioc-grant/status/four-rules.html (26 December 2026). They draw no picture.
  'eng.improve.system.rules': {
    shape: 'scenes',
    name: L('De vier regels van Toyota', 'Spear and Bowen’s four rules'),
    by: L('Naar Steven Spear en Kent Bowen, 1999. De tekeningen zijn van ons.', 'After Steven Spear and Kent Bowen, 1999. The drawings are ours.'),
    source: 'https://montana.edu/dsobek/a3/ioc-grant/status/four-rules.html',
    alt: L('Vier tekeningen: werk dat vastligt, een directe overdracht met ja of nee, een rechte route, en verbeteren met een leraar.', 'Four drawings: specified work, a direct handover with yes or no, a straight path, and improvement with a teacher.'),
    draw: {
      panels: [
        { scene: 'work', label: L('werk', 'work') },
        { scene: 'link', label: L('overdracht', 'handover'), note: L('ja-of-nee', 'yes-or-no') },
        { scene: 'path', label: L('route', 'path') },
        { scene: 'teach', label: L('verbeteren', 'improvement'), note: L('leraar', 'teacher') },
      ],
    },
    parts: [
      [L('Werk', 'Work'), L('Inhoud, volgorde, tijd en uitkomst liggen vast.', 'Content, sequence, timing and outcome are specified.')],
      [L('Overdracht', 'Handover'), L('Direct van mens tot mens, met een ja-of-nee-antwoord.', 'Directly from person to person, with a yes-or-no response.')],
      [L('Route', 'Path'), L('Elk product volgt één eenvoudige, rechte weg.', 'Every product follows one simple, direct path.')],
      [L('Verbeteren', 'Improvement'), L('Als een experiment, met een leraar, zo dicht mogelijk bij het werk.', 'As an experiment, with a teacher, as close to the work as possible.')],
    ],
    work: L('Op een verpakkingsafdeling vraagt één kaart om dozen, één persoon levert ze, en binnen tien minuten is er antwoord.', 'In a packing department one card asks for boxes, one person delivers them, and there is an answer within ten minutes.'),
  },
};
