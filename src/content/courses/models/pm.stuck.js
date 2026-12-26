// Model cards of pm.stuck: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.stuck.diagnose.kinds': {
    shape: 'gates',
    name: L('Vier poorten', 'Four gates'),
    own: true,
    alt: L('Een weg met vier poorten: doel, weg, mensen, capaciteit. De eerste staat open, de tweede is dicht: daar begin je.', 'A road with four gates: goal, way, people, capacity. The first stands open, the second is shut: that is where you start.'),
    draw: {
      gates: [
        { name: L('Onduidelijk doel', 'Unclear goal'), ask: L('Schrijft iedereen hetzelfde doel op?', 'Does everyone write the same goal?') },
        { name: L('Onduidelijke weg', 'Unclear way'), ask: L('Weten we de volgende drie stappen?', 'Do we know the next three steps?') },
        { name: L('Mensenprobleem', 'People problem'), ask: L('Hebben we alle steun die nodig is?', 'Do we have all the support we need?') },
        { name: L('Capaciteitsprobleem', 'Capacity problem'), ask: L('Hebben mensen de uren?', 'Do people have the hours?') },
      ],
      shut: 1,
      mark: L('eerste nee: begin hier', 'first no: start here'),
    },
    parts: [
      [L('Onduidelijk doel', 'Unclear goal'), L('Schrijft iedereen hetzelfde doel op? Zo niet, dan is succes onduidelijk.', 'Does everyone write the same goal? If not, success is unclear.')],
      [L('Onduidelijke weg', 'Unclear way'), L('Weten we de volgende drie stappen? Zo niet, dan weet niemand hoe.', 'Do we know the next three steps? If not, nobody knows how.')],
      [L('Mensenprobleem', 'People problem'), L('Hebben we alle steun die nodig is? Zo niet, dan zegt iemand geen ja.', 'Do we have all the support we need? If not, someone is not saying yes.')],
      [L('Capaciteitsprobleem', 'Capacity problem'), L('Hebben mensen de uren? Zo niet, dan is iedereen het eens zonder tijd.', 'Do people have the hours? If not, everyone agrees but has no time.')],
      [L('De volgorde', 'The order'), L('Stel ze op een rij. Eerste nee: begin hier.', 'Ask them in turn. First no: start here.')],
    ],
    work: L('In een papierfabriek staat je project stil en je wilt een workshop plannen. Stel eerst de vier vragen apart aan de sponsor en twee teamleden.', 'At a paper mill your project stands still and you want to book a workshop. First ask the four questions separately to the sponsor and two team members.'),
  },

  'pm.stuck.facts.triangulate': {
    shape: 'triple',
    name: L('Triangulatie', 'Triangulation'),
    source: 'https://en.wikipedia.org/wiki/Triangulation_(social_science)',
    by: L('Gewoon in sociaal onderzoek; het woord komt uit de landmeting', 'Common in social research; the word comes from land surveying'),
    alt: L('Drie bronnen in een driehoek, elk met de andere twee verbonden: op papier, wat je ziet, wat mensen zeggen. In het midden: waar ze botsen.', 'Three sources in a triangle, each linked to the other two: on paper, what you see, what people say. In the middle: where they clash.'),
    draw: {
      sources: [L('op papier', 'on paper'), L('wat je ziet', 'what you see'), L('wat mensen zeggen', 'what people say')],
      middle: L('waar ze botsen', 'where they clash'),
      note: L('daar zit vaak het probleem', 'that is often where the problem sits'),
    },
    parts: [
      [L('Op papier', 'On paper'), L('Lijsten, planningen en rapporten: wat er gemeld is.', 'Lists, plans and reports: what has been recorded.')],
      [L('Wat je ziet', 'What you see'), L('Ga kijken waar het werk gebeurt.', 'Go and look where the work happens.')],
      [L('Wat mensen zeggen', 'What people say'), L('Praat met ze, liefst apart.', 'Talk to them, preferably one by one.')],
      [L('Vergelijken', 'Comparing'), L('Zijn ze het eens, dan staat je beeld. Waar ze botsen, daar zit vaak het probleem.', 'If they agree, your picture holds. Where they clash, that is often where the problem sits.')],
    ],
    work: L('In een drukkerij zegt de chef dat omstellen een half uur duurt. Leg het logboek en je eigen klok ernaast en vraag de drukker apart.', 'A print shop manager says a changeover takes half an hour. Put the logbook and your own stopwatch beside that and ask the printer alone.'),
  },

  'pm.stuck.rootcause.iceberg': {
    shape: 'iceberg',
    name: L('IJsbergmodel', 'Iceberg model'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/systems-thinking-iceberg-model/',
    by: L('Uit het systeemdenken; vaak aan Peter Senge toegeschreven, de herkomst is onzeker', 'From systems thinking; often attributed to Peter Senge, the origin is uncertain'),
    alt: L('IJsberg: boven water de gebeurtenis, eronder van boven naar beneden het patroon, de structuur en het mentale model.', 'Iceberg: above water the event, below it from top to bottom the pattern, the structure and the mental model.'),
    draw: {
      above: { label: L('Gebeurtenis', 'Event'), note: L('wat je ziet', 'what you see') },
      below: [
        { label: L('Patroon', 'Pattern'), note: L('komt steeds terug', 'keeps coming back') },
        { label: L('Structuur', 'Structure'), note: L('hoe het is ingericht', 'how it is set up') },
        { label: L('Mentaal model', 'Mental model'), note: L('wat mensen geloven', 'what people believe') },
      ],
      over: L('boven water', 'above water'), under: L('onder water', 'under water'),
    },
    parts: [
      [L('Gebeurtenis', 'Event'), L('Boven water, wat je ziet: een actie loopt uit.', 'Above water, what you see: an action slips.')],
      [L('Patroon', 'Pattern'), L('Onder water: het komt steeds terug, elke week weer.', 'Under water: it keeps coming back, week after week.')],
      [L('Structuur', 'Structure'), L('Hoe het is ingericht: regels en afspraken, zoals waarop iemand wordt afgerekend.', 'How it is set up: rules and agreements, such as what someone is judged on.')],
      [L('Mentaal model', 'Mental model'), L('Wat mensen geloven, zoals “projectwerk is extra”.', 'What people believe, such as “project work is extra”.')],
    ],
    work: L('In een verffabriek gaat elke maandag de verkeerde kleur de mengketel in. Vraag onder dat patroon door: hoe komt het recept bij de ketel, en wat vindt iedereen normaal?', 'Every Monday a paint factory puts the wrong colour in the mixing vat. Dig below the pattern: how does the recipe reach the vat, and what counts as normal?'),
  },

  'pm.stuck.cynefin.chaos': {
    shape: 'cynefin',
    name: L('Cynefin', 'Cynefin'),
    source: 'https://en.wikipedia.org/wiki/Cynefin_framework',
    by: L('Dave Snowden, 1999. Geen 2 bij 2 met assen: het zijn soorten situaties', 'Dave Snowden, 1999. Not a 2 by 2 with axes: these are kinds of situation'),
    alt: L('Vier vlakken met golvende grenzen: complex linksboven, gecompliceerd rechtsboven, chaotisch linksonder, eenvoudig rechtsonder, wanorde in het midden.', 'Four areas with wavy borders: complex top left, complicated top right, chaotic bottom left, simple bottom right, disorder in the middle.'),
    draw: {
      complex: { name: L('Complex', 'Complex'), act: L('aftasten, waarnemen, reageren', 'probe, sense, respond') },
      complicated: { name: L('Gecompliceerd', 'Complicated'), act: L('onderzoeken, analyseren, handelen', 'investigate, analyse, act') },
      chaotic: { name: L('Chaotisch', 'Chaotic'), act: L('eerst handelen, dan analyseren', 'act first, analyse later') },
      clear: { name: L('Eenvoudig', 'Simple'), act: L('herkennen, ordenen, toepassen', 'recognise, categorise, apply') },
      middle: L('Wanorde', 'Disorder'),
    },
    parts: [
      [L('Eenvoudig', 'Simple'), L('Duidelijk voor iedereen: herkennen, ordenen, toepassen.', 'Obvious to all: recognise, categorise, apply.')],
      [L('Gecompliceerd', 'Complicated'), L('Er is een antwoord, vaak bij een expert: onderzoeken, analyseren, handelen.', 'There is an answer, often with an expert: investigate, analyse, act.')],
      [L('Complex', 'Complex'), L('Pas achteraf te zien. Kleine, veilige proeven: aftasten, waarnemen, reageren.', 'Only seen in hindsight. Small safe trials: probe, sense, respond.')],
      [L('Chaotisch', 'Chaotic'), L('Geen tijd om te begrijpen: eerst handelen, dan analyseren.', 'No time to understand: act first, analyse later.')],
      [L('Wanorde', 'Disorder'), L('Je weet niet in welk vak je zit. Knip het probleem op.', 'You do not know which area you are in. Cut the problem up.')],
    ],
    work: L('Neem in een kick-off vijf minuten en zet elk open vraagstuk in een vak. Zegt de ploegchef “complex” waar de engineer “gecompliceerd” zegt, praat daar eerst over.', 'Take five minutes in a kick-off to put each open issue in an area. If the shift lead says “complex” where the engineer says “complicated”, talk about that first.'),
  },

  'pm.stuck.blocker.levels': {
    shape: 'stairs',
    name: L('Drie niveaus van weerstand', 'Three levels of resistance'),
    // Maker and levels: https://www.koji.so/visuals/three-levels-of-resistance-to-change-maurer (it words level 3 as "I don't trust you").
    source: 'https://www.koji.so/visuals/three-levels-of-resistance-to-change-maurer',
    by: L('Rick Maurer; niveau 3 heet ook wel “ik vertrouw je niet”', 'Rick Maurer; level 3 is also worded “I don’t trust you”'),
    alt: L('Drie treden omhoog: ik snap het niet, ik vind het niks, ik mag jou niet. Het gaat om informatie, gevoel en relatie.', 'Three steps up: I don’t get it, I don’t like it, I don’t like you. They are about information, feeling and relationship.'),
    draw: {
      steps: [
        { mark: '1', label: L('Informatie: ik snap het niet', 'Information: I don’t get it') },
        { mark: '2', label: L('Gevoel: ik vind het niks', 'Feeling: I don’t like it') },
        { mark: '3', label: L('Relatie: ik mag jou niet', 'Relationship: I don’t like you') },
      ],
    },
    parts: [
      [L('Niveau 1', 'Level 1'), L('Informatie: ik snap het niet. Leg uit, met voorbeelden.', 'Information: I don’t get it. Explain, with examples.')],
      [L('Niveau 2', 'Level 2'), L('Gevoel: ik vind het niks. Vaak angst voor verlies van status of werk.', 'Feeling: I don’t like it. Often fear of losing status or work.')],
      [L('Niveau 3', 'Level 3'), L('Relatie: ik mag jou niet. Het gaat om jou, of om wie je vertegenwoordigt.', 'Relationship: I don’t like you. It is about you, or whoever you represent.')],
    ],
    work: L('Een expeditiechef zegt niets tegen je nieuwe laadvolgorde, maar voert hem niet uit. Geef hem niet meteen meer uitleg: zoek eerst uit op welke trede hij staat.', 'A dispatch lead says nothing against your new loading order but does not use it. Do not rush to explain more: first find out which step he is on.'),
  },

  'pm.stuck.turf.clash': {
    shape: 'tug',
    name: L('Twee KPI’s, één conflict', 'Two KPIs, one conflict'),
    own: true,
    alt: L('Planning en verkoop trekken elk aan een kant van hetzelfde touw, naar hun eigen getal. In het midden lijdt het geheel.', 'Planning and sales pull one rope from two ends, each to their own number. In the middle, the whole suffers.'),
    draw: {
      sides: [
        { team: L('Planning', 'Planning'), goal: L('stabiele weken', 'stable weeks') },
        { team: L('Verkoop', 'Sales'), goal: L('spoed kunnen aannemen', 'accept rush orders') },
      ],
      suffer: L('het geheel lijdt', 'the whole suffers'),
      knot: L('elk stuurt op zijn eigen KPI', 'each steers by its own KPI'),
    },
    parts: [
      [L('Allebei gelijk', 'Both right'), L('Elk doel is op zich redelijk; het is geen karakterprobleem.', 'Each goal is reasonable on its own; it is not a character problem.')],
      [L('Eigen KPI', 'Own KPI'), L('Het getal waarop een afdeling wordt afgerekend.', 'The number a department is judged on.')],
      [L('Suboptimalisatie', 'Local optimisation'), L('Elk deel doet het beste voor zichzelf, en het geheel lijdt.', 'Each part does what is best for itself, and the whole suffers.')],
    ],
    work: L('In een verffabriek wil het lab elke partij testen en wil de expeditie direct laden. Vraag beide op welk getal ze worden afgerekend, voor je iemand overtuigt.', 'In a paint factory the lab wants to test every batch and dispatch wants to load at once. Ask both which number they are judged on before persuading anyone.'),
  },

  'pm.stuck.smallwins.principle': {
    shape: 'loop',
    name: L('Vooruitgangsprincipe', 'Progress principle'),
    source: 'https://www.mindtools.com/arzm8fy/amabile-and-kramers-progress-theory/',
    by: L('Teresa Amabile en Steven Kramer, The Progress Principle, 2011; de kring is onze tekening', 'Teresa Amabile and Steven Kramer, The Progress Principle, 2011; the loop is our drawing'),
    alt: L('Een kring van vier: klein succes, vooruitgang merken, energie, volgende stap.', 'A loop of four: small win, noticing progress, energy, next step.'),
    draw: { steps: [L('Klein succes', 'Small win'), L('Vooruitgang merken', 'Noticing progress'), L('Energie', 'Energy'), L('Volgende stap', 'Next step')] },
    parts: [
      [L('Klein succes', 'Small win'), L('Een concrete, zichtbare stap die mensen zelf als vooruitgang zien.', 'A concrete, visible step that people themselves see as progress.')],
      [L('Vooruitgang merken', 'Noticing progress'), L('In betekenisvol werk is dat het sterkste dat een werkdag goed maakt.', 'In meaningful work, the strongest thing that makes a workday good.')],
      [L('Tegenslag', 'Setback'), L('Weegt zwaarder dan een even groot succes.', 'Weighs more heavily than a success of the same size.')],
    ],
    work: L('Een ploeg in een glasfabriek zoekt al weken naar de oorzaak van uitval. Schrijf vrijdag op het bord welke twee oorzaken al zijn uitgesloten: ook dat is vooruit.', 'A glass factory crew has hunted a cause of scrap for weeks. On Friday, put on the board which two causes are now ruled out: that is progress too.'),
  },
};
