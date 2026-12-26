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
        { name: L('Onduidelijk doel', 'Unclear goal'), ask: L('Eén doel?', 'One goal?') },
        { name: L('Onduidelijke weg', 'Unclear way'), ask: L('Drie stappen bekend?', 'Three steps known?') },
        { name: L('Mensenprobleem', 'People problem'), ask: L('Alle steun?', 'All support?') },
        { name: L('Capaciteitsprobleem', 'Capacity problem'), ask: L('Uren vrij?', 'Hours free?') },
      ],
      shut: 1,
      mark: L('hier begin je', 'you start here'),
    },
    parts: [
      [L('Onduidelijk doel', 'Unclear goal'), L('Eén doel? Zo niet: onenigheid over succes.', 'One goal? If not: success is disputed.')],
      [L('Onduidelijke weg', 'Unclear way'), L('Drie stappen bekend? Zo niet: niemand weet hoe.', 'Three steps known? If not: nobody knows how.')],
      [L('Mensenprobleem', 'People problem'), L('Alle steun? Zo niet: iemand zegt geen ja.', 'All support? If not: someone withholds a yes.')],
      [L('Capaciteitsprobleem', 'Capacity problem'), L('Uren vrij? Zo niet: eens, maar geen tijd.', 'Hours free? If not: agreed, but no time.')],
    ],
    work: L('Eerste nee: hier begin je. Vraag bij een papierfabriek sponsor en team apart, vóór een workshop.', 'First no: you start here. At a paper mill, ask sponsor and team apart, before any workshop.'),
  },

  'pm.stuck.facts.triangulate': {
    shape: 'triple',
    name: L('Triangulatie', 'Triangulation'),
    source: 'https://en.wikipedia.org/wiki/Triangulation_(social_science)',
    by: L('Uit sociaal onderzoek', 'From social research'),
    alt: L('Drie bronnen in een driehoek, elk met de andere twee verbonden: op papier, wat je ziet, wat mensen zeggen. In het midden: waar ze botsen.', 'Three sources in a triangle, each linked to the other two: on paper, what you see, what people say. In the middle: where they clash.'),
    draw: {
      sources: [L('op papier', 'on paper'), L('wat je ziet', 'what you see'), L('wat mensen zeggen', 'what people say')],
      middle: L('waar ze botsen', 'where they clash'),
      note: L('daar zit vaak het probleem', 'that is often where the problem sits'),
    },
    parts: [
      [L('Op papier', 'On paper'), L('Wat er gemeld is.', 'What has been recorded.')],
      [L('Wat je ziet', 'What you see'), L('Ga kijken waar het werk gebeurt.', 'Go and look at the work.')],
      [L('Wat mensen zeggen', 'What people say'), L('Praat met ze, liefst apart.', 'Talk to them one by one.')],
      [L('Vergelijken', 'Comparing'), L('Waar ze botsen, daar zit vaak het probleem.', 'Where they clash, that is often where the problem sits.')],
    ],
    work: L('Een drukkerijchef zegt dat omstellen een half uur duurt. Leg logboek en je eigen klok ernaast en vraag de drukker apart.', 'A print manager says a changeover takes half an hour. Check the logbook and your own stopwatch, and ask the printer alone.'),
  },

  'pm.stuck.rootcause.iceberg': {
    shape: 'iceberg',
    name: L('IJsbergmodel', 'Iceberg model'),
    source: 'https://umbrex.com/resources/frameworks/problem-solving-frameworks/systems-thinking-iceberg-model/',
    by: L('Vaak aan Senge toegeschreven; onzeker', 'Often credited to Senge; uncertain'),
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
      [L('Patroon', 'Pattern'), L('Onder water: het komt steeds terug.', 'Under water: it keeps coming back.')],
      [L('Structuur', 'Structure'), L('Hoe het is ingericht: regels en afspraken.', 'How it is set up: rules and agreements.')],
      [L('Mentaal model', 'Mental model'), L('Wat mensen geloven.', 'What people believe.')],
    ],
    work: L('Elke maandag gaat in een verffabriek de verkeerde kleur de ketel in. Wat vindt iedereen daar normaal?', 'Every Monday a paint factory puts the wrong colour in the vat. What counts as normal there?'),
  },

  'pm.stuck.cynefin.chaos': {
    shape: 'cynefin',
    name: L('Cynefin', 'Cynefin'),
    source: 'https://en.wikipedia.org/wiki/Cynefin_framework',
    by: L('Snowden, 1999; geen assen', 'Snowden, 1999; no axes'),
    alt: L('Vier vlakken met golvende grenzen: complex linksboven, gecompliceerd rechtsboven, chaotisch linksonder, eenvoudig rechtsonder, wanorde in het midden.', 'Four areas with wavy borders: complex top left, complicated top right, chaotic bottom left, simple bottom right, disorder in the middle.'),
    draw: {
      complex: { name: L('Complex', 'Complex'), act: L('aftasten, waarnemen, reageren', 'probe, sense, respond') },
      complicated: { name: L('Gecompliceerd', 'Complicated'), act: L('onderzoeken, analyseren, handelen', 'investigate, analyse, act') },
      chaotic: { name: L('Chaotisch', 'Chaotic'), act: L('eerst handelen, dan analyseren', 'act first, analyse later') },
      clear: { name: L('Eenvoudig', 'Simple'), act: L('herkennen, ordenen, toepassen', 'recognise, categorise, apply') },
      middle: L('Wanorde', 'Disorder'),
    },
    parts: [
      [L('Eenvoudig', 'Simple'), L('Herkennen, ordenen, toepassen.', 'Recognise, categorise, apply.')],
      [L('Gecompliceerd', 'Complicated'), L('Expert: onderzoeken, analyseren, handelen.', 'Expert: investigate, analyse, act.')],
      [L('Complex', 'Complex'), L('Doe kleine, veilige proeven.', 'Run small, safe trials.')],
      [L('Chaotisch', 'Chaotic'), L('Eerst handelen, dan analyseren.', 'Act first, analyse later.')],
      [L('Wanorde', 'Disorder'), L('Onbekend vak: knip het probleem op.', 'Area unknown: cut the problem up.')],
    ],
    work: L('Zet in een kick-off elk vraagstuk in een vak. Zijn jullie het oneens, praat daar eerst over.', 'In a kick-off, put each issue in an area. If you disagree, talk about that first.'),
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
      [L('Niveau 1', 'Level 1'), L('Informatie: ik snap het niet. Leg uit.', 'Information: I don’t get it. Explain.')],
      [L('Niveau 2', 'Level 2'), L('Gevoel: ik vind het niks. Vaak angst voor verlies.', 'Feeling: I don’t like it. Often fear of loss.')],
      [L('Niveau 3', 'Level 3'), L('Relatie: ik mag jou niet. Het gaat om jou.', 'Relationship: I don’t like you. It is about you.')],
    ],
    work: L('Een expeditiechef zegt niets tegen je nieuwe laadvolgorde, maar gebruikt hem niet. Zoek eerst uit op welke trede hij staat.', 'A dispatch lead says nothing against your new loading order but does not use it. First find out which step he is on.'),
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
    by: L('Amabile en Kramer, 2011; de kring is van ons', 'Amabile and Kramer, 2011; the loop is ours'),
    alt: L('Een kring van vier: klein succes, vooruitgang merken, energie, volgende stap.', 'A loop of four: small win, noticing progress, energy, next step.'),
    draw: { steps: [L('Klein succes', 'Small win'), L('Vooruitgang merken', 'Noticing progress'), L('Energie', 'Energy'), L('Volgende stap', 'Next step')] },
    parts: [
      [L('Klein succes', 'Small win'), L('Een zichtbare stap die mensen zelf vooruitgang vinden.', 'A visible step people see as progress.')],
      [L('Vooruitgang merken', 'Noticing progress'), L('In zinvol werk de sterkste opsteker.', 'In meaningful work, the strongest lift.')],
      [L('Tegenslag', 'Setback'), L('Weegt zwaarder dan even groot succes.', 'Weighs more than an equal success.')],
    ],
    work: L('Een ploeg in een glasfabriek zoekt al weken de oorzaak van uitval. Zet vrijdag op het bord welke oorzaken zijn uitgesloten.', 'A glass factory crew has hunted a cause of scrap for weeks. On Friday, put the ruled-out causes on the board.'),
  },
};
