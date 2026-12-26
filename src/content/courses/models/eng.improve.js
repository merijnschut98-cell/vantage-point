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
  // The four lines and the two columns: https://umbrex.com/resources/frameworks/problem-solving-frameworks/kepner-tregoe-problem-analysis/ (26 December 2026).
  'eng.improve.isisnot.lines': {
    shape: 'stack',
    name: L('Is / is niet', 'Is / is not'),
    by: L('Naar Charles Kepner en Benjamin Tregoe, The Rational Manager, 1965', 'After Charles Kepner and Benjamin Tregoe, The Rational Manager, 1965'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/kepner-tregoe-problem-analysis/',
    alt: L('Tabel met twee kolommen, is en is niet, en vier regels: wat, waar, wanneer en hoeveel.', 'Table with two columns, is and is not, and four rows: what, where, when and how much.'),
    draw: {
      split: true,
      groups: [
        { head: L('is', 'is'), items: [L('wat', 'what'), L('waar', 'where'), L('wanneer', 'when'), L('hoeveel', 'how much')] },
        { head: L('is niet', 'is not'), items: [L('wat', 'what'), L('waar', 'where'), L('wanneer', 'when'), L('hoeveel', 'how much')] },
      ],
    },
    parts: [
      [L('Wat en waar', 'What and where'), L('Welk deel en welk defect. Welke machine, welke plek.', 'Which part and which defect. Which machine, which place.')],
      [L('Wanneer en hoeveel', 'When and how much'), L('Sinds wanneer, welke dienst. Aantallen en trend.', 'Since when, which shift. Numbers and trend.')],
      [L('Is niet', 'Is not'), L('Waar het had kunnen gebeuren, maar niet gebeurt. Daar zit het inzicht.', 'Where it could happen but does not. That is where the learning is.')],
    ],
    work: L('Etiketten laten los. Is: flessen van lijn 2, sinds maart, vooral ’s ochtends. Is niet: lijn 1, met dezelfde lijm. De lijm alleen verklaart het dus niet.', 'Labels come loose. Is: bottles from line 2, since March, mostly mornings. Is not: line 1, with the same glue. So the glue alone does not explain it.'),
  },
  // The first three and the last five steps as the lesson names them; the order also on
  // https://umbrex.com/resources/frameworks/problem-solving-frameworks/toyota-8-step-practical-problem-solving/ (26 December 2026). The funnel shape is ours.
  'eng.improve.breakdown.tbp': {
    shape: 'funnel',
    name: L('De trechter van TBP', 'The TBP funnel'),
    by: L('Naar Toyota Business Practices. De trechtervorm is onze tekening.', 'After Toyota Business Practices. The funnel shape is our drawing.'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/toyota-8-step-practical-problem-solving/',
    alt: L('Trechter die versmalt: te vaag probleem, verhelderen, opknippen, doel stellen en onderaan de oorzaak.', 'A narrowing funnel: vague problem, clarify, break down, set a target and at the bottom the cause.'),
    draw: {
      note: L('van vaag naar scherp', 'from vague to sharp'),
      on: 4,
      layers: [L('te vaag', 'too vague'), L('verhelderen', 'clarify'), L('opknippen', 'break down'), L('doel stellen', 'set a target'), L('oorzaak', 'cause')],
    },
    parts: [
      [L('Verhelderen', 'Clarify'), L('Van vaag naar scherp: iedereen bedoelt hetzelfde probleem.', 'From vague to sharp: everyone means the same problem.')],
      [L('Opknippen en doel stellen', 'Break down, set a target'), L('Kies een specifiek stuk en spreek af waar dat heen moet.', 'Pick a specific piece and agree where it must go.')],
      [L('Oorzaak en verder', 'Cause and after'), L('Analyseren, maatregelen bedenken, doorvoeren, evalueren, standaardiseren.', 'Analyse, plan countermeasures, see them through, evaluate, standardise.')],
    ],
    work: L('“Te veel klachten” wordt “gedeukte dozen uit de nachtploeg”. Doel: van 30 naar 5 per maand vóór juni. Pas dan zoek je de oorzaak.', '“Too many complaints” becomes “dented boxes from the night shift”. Target: 30 down to 5 a month by June. Only then seek the cause.'),
  },
  // Sections and their order: https://www.montana.edu/dsobek/a3/report.html (26 December 2026); left and right as the lesson has them, after Shook.
  'eng.improve.a3.sheet': {
    shape: 'stack',
    name: L('Het A3-rapport', 'The A3 report'),
    by: L('Naar Toyota; beschreven door John Shook, Managing to Learn, 2008. Geen officiële indeling.', 'After Toyota; described by John Shook, Managing to Learn, 2008. No official layout.'),
    source: 'https://www.montana.edu/dsobek/a3/report.html',
    alt: L('Een blad met twee helften. Links achtergrond, huidige situatie, doel en analyse. Rechts tegenmaatregelen, plan en opvolging.', 'A sheet in two halves. Left: background, current condition, target and analysis. Right: countermeasures, plan and follow-up.'),
    draw: {
      split: true,
      groups: [
        { head: L('links', 'left'), items: [L('achtergrond', 'background'), L('huidige situatie', 'current condition'), L('doel', 'target'), L('analyse', 'analysis')] },
        { head: L('rechts', 'right'), items: [L('tegenmaatregelen', 'countermeasures'), L('plan', 'plan'), L('opvolging', 'follow-up')] },
      ],
    },
    parts: [
      [L('Links', 'Left'), L('Het probleem begrijpen, voordat je iets verandert.', 'Understanding the problem before you change anything.')],
      [L('Doel', 'Target'), L('Een resultaat: wat, hoeveel en wanneer. Geen actie.', 'A result: what, how much and by when. Not an action.')],
      [L('Rechts', 'Right'), L('Wat je doet, wie wanneer, en hoe je het resultaat nakijkt.', 'What you do, who does it when, and how you check the result.')],
    ],
    work: L('Orders te laat. Links: nu 82% op tijd, doel 95% in juni, oorzaak: tekeningen komen laat. Rechts: vaste inleverdag, verkoop regelt het, na vier weken meten.', 'Orders are late. Left: 82% on time now, target 95% by June, cause: drawings arrive late. Right: fixed hand-in day, sales arranges it, measure after four weeks.'),
  },
  // D0 to D8 and Ford (manual of 1987): https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving (26 December 2026).
  'eng.improve.8d.steps': {
    shape: 'stairs',
    name: L('8D: de acht disciplines', '8D: the eight disciplines'),
    by: L('Naar Ford, eind jaren tachtig', 'After Ford, late 1980s'),
    source: 'https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving',
    alt: L('Trap van D0 onderaan tot D8 bovenaan. De trede D3, indammen, springt eruit.', 'Stairs from D0 at the bottom to D8 at the top. Step D3, containment, stands out.'),
    draw: {
      steps: [
        { mark: 'D0', label: L('8D nodig?', '8D needed?') },
        { mark: 'D1', label: L('team', 'team') },
        { mark: 'D2', label: L('beschrijven', 'describe') },
        { mark: 'D3', label: L('indammen', 'contain'), on: true },
        { mark: 'D4', label: L('grondoorzaak', 'root cause') },
        { mark: 'D5', label: L('blijvende maatregel', 'permanent action') },
        { mark: 'D6', label: L('invoeren', 'implement') },
        { mark: 'D7', label: L('herhaling voorkomen', 'prevent recurrence') },
        { mark: 'D8', label: L('afsluiten', 'close') },
      ],
    },
    parts: [
      [L('D0 tot D2', 'D0 to D2'), L('Is een 8D nodig? Stel een team samen en beschrijf het in cijfers.', 'Is an 8D needed? Build a team and describe the problem in numbers.')],
      [L('D3 indammen', 'D3 contain'), L('Bescherm de klant terwijl je zoekt.', 'Protect the customer while you search.')],
      [L('D4 tot D6', 'D4 to D6'), L('Bewijs de oorzaak, kies de blijvende maatregel en voer die in.', 'Prove the cause, choose the permanent action and implement it.')],
      [L('D7 en D8', 'D7 and D8'), L('Zorg dat het niet terugkomt, sluit af en bedank het team.', 'Make sure it does not come back, close and thank the team.')],
    ],
    work: L('Klant meldt verkeerde etiketten. D2: 40 van 600 dozen. D3: voorraad blokkeren en nakijken, ook onderweg en bij de klant. Dan pas D4.', 'A customer reports wrong labels. D2: 40 of 600 boxes. D3: block and check stock, also in transit and at the customer. Then D4.'),
  },
  // Before, during, after: https://blog.kainexus.com/improvement-disciplines/kaizen/kaizen-event/a-simple-kaizen-event-roadmap (26 December 2026); the days as the lesson has them.
  'eng.improve.kaizen.shape': {
    shape: 'stack',
    name: L('Het kaizen-event', 'The kaizen event'),
    by: L('Naar de gangbare opzet in Lean. Dagindeling als voorbeeld van vijf dagen.', 'After the common set-up in Lean. The days are an example of five.'),
    source: 'https://blog.kainexus.com/improvement-disciplines/kaizen/kaizen-event/a-simple-kaizen-event-roadmap',
    alt: L('Tijdlijn van boven naar beneden: weken vooraf voorbereiden, dan vijf dagen van kijken tot standaardiseren, daarna de 30-dagenactielijst.', 'A timeline downwards: weeks of preparation, then five days from going to see to standardising, then the 30-day action list.'),
    draw: {
      groups: [
        { head: L('weken vooraf', 'weeks before'), items: [L('gebied, data, doel, team', 'area, data, target, team')] },
        { head: L('het event', 'the event'), items: [L('dag 1: training en gaan kijken', 'day 1: training and going to see'), L('dag 2: analyse', 'day 2: analysis'), L('dag 3 en 4: veranderingen op de vloer uitproberen', 'days 3 and 4: trying changes on the floor'), L('dag 5: standaardiseren', 'day 5: standardising')] },
        { head: L('daarna', 'after'), items: [L('30-dagenactielijst', '30-day action list')] },
      ],
    },
    parts: [
      [L('Weken vooraf', 'Weeks before'), L('Gebied, data, doel, team: vaak 6 tot 10 mensen, operators erbij.', 'Area, data, target, team: often 6 to 10 people, operators included.')],
      [L('Het event', 'The event'), L('Meestal drie tot vijf dagen achter elkaar in één gebied.', 'Most often three to five days in a row in one area.')],
      [L('30-dagenactielijst', '30-day action list'), L('Wat niet af kwam, met eigenaren en data.', 'What could not be finished, with owners and dates.')],
    ],
    work: L('Inkoop wil orders sneller verwerken. Vooraf: de tijd van 50 orders gemeten. In de week: meekijken en een nieuwe werkwijze proberen. Daarna wekelijks de open acties.', 'Purchasing wants faster order handling. Before: 50 orders timed. In the week: watch the work and try a new way. Afterwards: open actions checked weekly.'),
  },
};
