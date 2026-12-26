// Model cards of pm.outside: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.outside.humility.trap': {
    shape: 'quartiles',
    name: L('Dunning-Kruger', 'Dunning-Kruger'),
    by: L('Kruger en Dunning, 1999; omstreden', 'Kruger and Dunning, 1999; disputed'),
    source: 'https://www.gwern.net/doc/psychology/1999-kruger.pdf',
    alt: L('Grafiek per kwart: de echte score stijgt van 12 naar 86, de eigen schatting blijft rond 50 tot 70. De zwakste schatten 62.', 'Chart by quarter: real score rises from 12 to 86, own estimate stays around 50 to 70. The weakest estimate 62.'),
    draw: {
      actual: [12, 32, 56, 86],
      guess: [62, 64, 52, 68],
      y: L('percentiel', 'percentile'),
      low: L('zwakste kwart', 'weakest quarter'),
      high: L('beste kwart', 'best quarter'),
      real: L('echte score', 'real score'),
      own: L('eigen schatting', 'own estimate'),
    },
    parts: [
      [L('Percentiel', 'Percentile'), L('50 is het midden van de groep.', '50 is the middle of the group.')],
      [L('Zwakste kwart', 'Weakest quarter'), L('Echte score 12, eigen schatting 62.', 'Real score 12, own estimate 62.')],
      [L('Beste kwart', 'Best quarter'), L('86 echt, 68 geschat: te laag.', 'Real 86, estimate 68: too low.')],
    ],
    work: L('Voelt een nieuw vak al bekend? Laat een vakman je uitleg nalopen.', 'Does a new field feel familiar? Have a specialist check you.'),
  },

  'pm.outside.fail.premortem': {
    shape: 'lookback',
    name: L('Premortem', 'Premortem'),
    by: L('Gary Klein, 2007', 'Gary Klein, 2007'),
    source: 'https://en.wikipedia.org/wiki/Pre-mortem',
    alt: L('Je staat aan het eind, waar het is mislukt, en kijkt terug naar nu. Ieder schrijft op waarom.', 'You stand at the end, where it failed, and look back to now. Everyone writes down why.'),
    draw: {
      notes: 3,
      failed: L('mislukt', 'failed'),
      now: L('nu', 'now'),
      back: L('kijk terug', 'look back'),
      why: L('waarom?', 'why?'),
      note: L('eerst schrijven', 'writing first'),
    },
    parts: [
      [L('Mislukt', 'Failed'), L('Stel: het project is gestrand.', 'Say the project has sunk.')],
      [L('Kijk terug', 'Look back'), L('Uitleggen voelt als een feit melden.', 'Explaining feels like reporting.')],
      [L('Waarom?', 'Why?'), L('Ieder apart, vóór het gesprek.', 'Each alone, before the talk.')],
    ],
    work: L('“Het is een maand later en de verhuizing liep vast. Waardoor?”', '“It is a month later and the move got stuck. Why?”'),
  },

  'pm.outside.estimates.reference': {
    shape: 'cloud',
    name: L('Buitenblik', 'Outside view'),
    by: L('Kahneman en Tversky; Flyvbjerg', 'Kahneman and Tversky; Flyvbjerg'),
    source: 'https://en.wikipedia.org/wiki/Reference_class_forecasting',
    alt: L('Stippen voor de doorlooptijd van eerdere projecten. Jouw plan staat als merkteken links van de meeste stippen.', 'Dots for the duration of earlier projects. Your plan is a mark to the left of most dots.'),
    draw: {
      x: L('doorlooptijd', 'duration'),
      plan: L('jouw plan', 'your plan'),
      group: L('eerdere, vergelijkbare projecten', 'similar past projects'),
      dots: [30, 40, 40, 50, 50, 50, 60, 60, 70, 80, 95],
      at: 14,
    },
    parts: [
      [L('Referentieklasse', 'Reference class'), L('Eerdere, vergelijkbare projecten.', 'Similar past projects.')],
      [L('Doorlooptijd', 'Duration'), L('Wat ze echt duurden.', 'What they really took.')],
      [L('Jouw plan', 'Your plan'), L('Links van de wolk? Vraag waarom.', 'Left of the cloud? Ask why.')],
    ],
    work: L('Zes weken gepland, eerder acht tot veertien? Leg dat op tafel.', 'Six weeks planned, but eight to fourteen before? Say so.'),
  },

  'pm.outside.decide.doors': {
    shape: 'doors',
    name: L('Eén of twee richtingen', 'One-way and two-way doors'),
    by: L('Jeff Bezos, brief over 2015', 'Jeff Bezos, letter for 2015'),
    source: 'https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm',
    alt: L('Links een klapdeur met pijlen heen en terug, rechts een deur zonder klink met maar één pijl.', 'On the left a swing door with arrows both ways, on the right a door without a handle with only one arrow.'),
    draw: {
      doors: [
        { name: L('Tweerichtingsdeur', 'Two-way door'), note: L('goedkoop terug', 'undo at low cost') },
        { name: L('Eenrichtingsdeur', 'One-way door'), note: L('niet terug', 'can’t come back') },
      ],
    },
    parts: [
      [L('Omkeerbaar', 'Reversible'), L('Terugdraaien kost weinig.', 'Undoing costs little.')],
      [L('Onomkeerbaar', 'Irreversible'), L('Eenmaal erdoor kun je niet terug.', 'Once through, no way back.')],
      [L('Eerst vragen', 'Ask first'), L('Welke deur is dit?', 'Which door is this?')],
    ],
    work: L('Een vergaderopzet proberen kan terug. Een archief wissen niet.', 'Trying a meeting format can be undone. Wiping an archive cannot.'),
  },

  'pm.outside.keep.three': {
    shape: 'stack',
    name: L('Wat je nooit uit handen geeft', 'What you never hand over'),
    own: true,
    alt: L('Links jij met het doel, de risico’s en de besluiten; rechts de experts met veel van de inhoud.', 'On the left you with the goal, the risks and the decisions; on the right the experts with much of the content.'),
    draw: {
      split: true,
      groups: [
        { icon: 'person', head: L('Bij jou', 'With you'), items: [L('het doel', 'the goal'), L('de risico’s', 'the risks'), L('de besluiten', 'the decisions')] },
        { icon: 'person', head: L('Experts', 'Experts'), items: [L('veel van de inhoud', 'a lot of the content')] },
      ],
    },
    parts: [
      [L('Doel', 'Goal'), L('Eén regel, met getal en datum.', 'One line, with number and date.')],
      [L('Risico’s', 'Risks'), L('Wat het kan kosten of stoppen.', 'What could cost or stop it.')],
      [L('Besluiten', 'Decisions'), L('Zonder die drie rapporteer je alleen.', 'Without these three you only report.')],
    ],
    work: L('De specialist ontwerpt; jij houdt datum, risico’s en keuzes.', 'The specialist designs; you keep the date, risks and choices.'),
  },

  'pm.outside.time.drivers': {
    shape: 'blocks',
    name: L('Drie drijfveren', 'Three drivers'),
    by: L('Daniel Pink, Drive, 2009', 'Daniel Pink, Drive, 2009'),
    source: 'https://www.mindtools.com/asmdp60/pinks-autonomy-mastery-and-purpose-framework/',
    alt: L('Motivatie boven, daaronder verbonden drie drijfveren: autonomie, meesterschap en zingeving.', 'Motivation on top, linked below to three drivers: autonomy, mastery and purpose.'),
    draw: {
      note: L('drijfveren', 'drivers'),
      top: L('motivatie', 'motivation'),
      points: [L('autonomie', 'autonomy'), L('meesterschap', 'mastery'), L('zingeving', 'purpose')],
      under: [L('zeggenschap', 'control'), L('beter worden', 'getting better'), L('zien waar het werk voor is', 'what the work is for')],
    },
    parts: [
      [L('Autonomie', 'Autonomy'), L('Zeggenschap over hoe je werkt.', 'Control over how you work.')],
      [L('Meesterschap', 'Mastery'), L('Beter worden in iets wat telt.', 'Getting better at what matters.')],
      [L('Zingeving', 'Purpose'), L('Zien waar het werk voor is.', 'Seeing what the work is for.')],
    ],
    work: L('Geef een expert een puzzel, de vrije hand en het doel.', 'Give an expert a puzzle, a free hand and the aim.'),
  },

  'pm.outside.learnfast.contribute': {
    shape: 'steps',
    name: L('30-60-90-plan', '30-60-90 plan'),
    by: L('Gangbare praktijk', 'Common practice'),
    source: 'https://asana.com/resources/30-60-90-day-plan',
    alt: L('Drie stappen omlaag: dag 1 tot 30 leren, dag 31 tot 60 het systeem snappen, dag 61 tot 90 bijdragen.', 'Three steps down: days 1 to 30 learn, days 31 to 60 understand the system, days 61 to 90 contribute.'),
    draw: {
      steps: [
        { label: L('Dag 1–30', 'Days 1–30'), ask: L('Leren', 'Learn') },
        { label: L('Dag 31–60', 'Days 31–60'), ask: L('Het systeem snappen', 'Understand the system') },
        { label: L('Dag 61–90', 'Days 61–90'), ask: L('Bijdragen', 'Contribute') },
      ],
    },
    parts: [
      [L('Leren', 'Learn'), L('De tien woorden die terugkomen.', 'The ten words that keep coming.')],
      [L('Snappen', 'Understand'), L('Teken het en laat corrigeren.', 'Draw it and get corrected.')],
      [L('Bijdragen', 'Contribute'), L('Uitleggen en risico’s noemen.', 'Explain and name the risks.')],
    ],
    work: L('Nieuw bij een brouwerij: eerst de proceswoorden, dan het schema, dan zelf de risico’s uitleggen.', 'New at a brewery: first the process words, then the flow, then explain the risks yourself.'),
  },
};
