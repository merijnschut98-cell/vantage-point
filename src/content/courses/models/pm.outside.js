// Model cards of pm.outside: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.outside.humility.trap': {
    shape: 'quartiles',
    name: L('Dunning-Kruger', 'Dunning-Kruger'),
    by: L('Kruger en Dunning, 1999, onderzoek 2: 45 studenten, logisch redeneren', 'Kruger and Dunning, 1999, study 2: 45 students, logical reasoning'),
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
      [L('Percentiel', 'Percentile'), L('Percentiel 62 betekent: je scoort beter dan 62 procent van de groep.', 'The 62nd percentile means you score better than 62 percent of the group.')],
      [L('Zwakste kwart', 'Weakest quarter'), L('Hun eigen schatting was 62, hun echte score 12.', 'Their own estimate was 62, their real score 12.')],
      [L('Beste kwart', 'Best quarter'), L('Zij schatten zich juist te laag: 68 in plaats van 86.', 'They put themselves too low: 68 instead of 86.')],
      [L('Omstreden', 'Disputed'), L('Een deel kan statistiek zijn: wie heel laag scoort, schat zich vanzelf minder laag. Onderzoekers twisten over hoeveel.', 'Part may be statistics: anyone scoring very low will tend to guess less low. Researchers dispute how much.')],
    ],
    work: L('Voelt een nieuw vak na drie weken al bekend? Leg een vakman uit hoe jij denkt dat het werkt, en vraag wat er niet klopt.', 'Does a new field already feel familiar after three weeks? Explain to a specialist how you think it works, and ask what is wrong.'),
  },

  'pm.outside.fail.premortem': {
    shape: 'lookback',
    name: L('Premortem', 'Premortem'),
    by: L('Gary Klein, 2007', 'Gary Klein, 2007'),
    source: 'https://hbr.org/2007/09/performing-a-project-premortem',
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
      [L('Mislukt', 'Failed'), L('Doe alsof het project al is mislukt, ook al moet het nog beginnen.', 'Pretend the project has already failed, even though it has yet to start.')],
      [L('Kijk terug', 'Look back'), L('Uitleggen waarom iets misging voelt als een feit melden, niet als een risico toegeven.', 'Explaining why something went wrong feels like reporting a fact, not like admitting a risk.')],
      [L('Waarom?', 'Why?'), L('Ieder schrijft eerst zelf redenen op. Pas daarna praten jullie, zodat niemand de baas napraat.', 'Everyone writes down reasons alone first. Only then do you talk, so nobody just echoes the boss.')],
    ],
    work: L('Je vraagt het team: “Het is zes weken later en de verhuizing van het magazijn is vastgelopen. Schrijf in twee minuten op waardoor dat kwam.”', 'You ask the team: “It is six weeks later and the warehouse move has got stuck. Take two minutes to write down why.”'),
  },

  'pm.outside.estimates.reference': {
    shape: 'cloud',
    name: L('Referentieklasse', 'Reference class'),
    by: L('Kahneman en Tversky, 1977; Flyvbjerg, 2004', 'Kahneman and Tversky, 1977; Flyvbjerg, 2004'),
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
      [L('Referentieklasse', 'Reference class'), L('Een groep eerdere, vergelijkbare projecten. Elke stip is één project.', 'A group of similar past projects. Each dot is one project.')],
      [L('Doorlooptijd', 'Duration'), L('Hoelang ze echt duurden, met alle vertragingen en verrassingen erbij.', 'How long they really took, delays and surprises included.')],
      [L('Jouw plan', 'Your plan'), L('Staat het links van de stippen? Vraag dan waarom het deze keer sneller zou gaan.', 'Is it to the left of the dots? Then ask why it would go faster this time.')],
    ],
    work: L('Een leverancier plant zes weken voor een nieuwe module. De vorige vijf duurden acht tot veertien weken. Leg dat verschil op tafel voordat je een datum belooft.', 'A supplier plans six weeks for a new module. The last five took eight to fourteen weeks. Put that difference on the table before you promise a date.'),
  },

  'pm.outside.decide.doors': {
    shape: 'doors',
    name: L('Twee soorten deuren', 'Two kinds of doors'),
    by: L('Jeff Bezos, aandeelhoudersbrief over 2015', 'Jeff Bezos, shareholder letter for 2015'),
    source: 'https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm',
    alt: L('Links een klapdeur met pijlen heen en terug, rechts een deur zonder klink met maar één pijl.', 'On the left a swing door with arrows both ways, on the right a door without a handle with only one arrow.'),
    draw: {
      doors: [
        { name: L('Tweerichtingsdeur', 'Two-way door'), note: L('goedkoop terug', 'undo at low cost') },
        { name: L('Eenrichtingsdeur', 'One-way door'), note: L('niet terug', 'can’t come back') },
      ],
    },
    parts: [
      [L('Tweerichtingsdeur', 'Two-way door'), L('Een omkeerbaar besluit. Bevalt het niet, dan kun je goedkoop terug. Beslis dus vrij snel.', 'A reversible decision you can undo at low cost. So decide fairly quickly.')],
      [L('Eenrichtingsdeur', 'One-way door'), L('Je kunt niet terug, of alleen met veel moeite of geld. Neem dus tijd en zoek bewijs.', 'You can’t come back, or only at great cost. So take time and look for evidence.')],
      [L('Vraag eerst', 'Ask first'), L('Welke deur is dit? Niet elk besluit verdient evenveel tijd.', 'Which door is this? Not every decision deserves the same amount of time.')],
    ],
    work: L('Een andere opzet voor het weekoverleg probeer je gewoon uit. Een archief wissen doe je pas als zeker is dat niemand het nog nodig heeft.', 'You simply try out a new format for the weekly meeting. You only wipe an archive once it is certain that nobody needs it any more.'),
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
      [L('Doel', 'Goal'), L('Het resultaat in één regel, met een getal en een datum.', 'The result in one line, with a number and a date.')],
      [L('Risico’s', 'Risks'), L('Jij houdt bij wat er mis kan gaan en wie er wat aan doet.', 'You keep track of what can go wrong and who does something about it.')],
      [L('Besluiten', 'Decisions'), L('De expert adviseert. Jij zorgt dat het besluit genomen en vastgelegd wordt.', 'The expert advises. You make sure the decision is taken and written down.')],
      [L('Experts', 'Experts'), L('Zij doen veel van de inhoud. Geef je ook de andere drie weg, dan rapporteer je alleen nog.', 'They do a lot of the content. Hand over the other three too, and you only report.')],
    ],
    work: L('Een specialist ontwerpt de nieuwe opslag en kiest de techniek. Jij bewaakt de datum, houdt de risicolijst bij en zorgt dat de sponsor op tijd beslist.', 'A specialist designs the new storage and picks the technology. You guard the date, keep the risk list and make sure the sponsor decides in time.'),
  },

  'pm.outside.time.drivers': {
    shape: 'blocks',
    name: L('Drie drijfveren', 'Three drivers'),
    by: L('Daniel Pink, Drive, 2009', 'Daniel Pink, Drive, 2009'),
    source: 'https://en.wikipedia.org/wiki/Drive:_The_Surprising_Truth_About_What_Motivates_Us',
    alt: L('Motivatie boven, daaronder verbonden drie drijfveren: autonomie, meesterschap en zingeving.', 'Motivation on top, linked below to three drivers: autonomy, mastery and purpose.'),
    draw: {
      note: L('drijfveren', 'drivers'),
      top: L('motivatie', 'motivation'),
      points: [L('autonomie', 'autonomy'), L('meesterschap', 'mastery'), L('zingeving', 'purpose')],
      under: [L('zeggenschap', 'control'), L('beter worden', 'getting better'), L('zien waar het werk voor is', 'what the work is for')],
    },
    parts: [
      [L('Autonomie', 'Autonomy'), L('Je hebt zeggenschap over hoe je het werk doet.', 'You have control over how you do the work.')],
      [L('Meesterschap', 'Mastery'), L('Je wordt beter in iets wat je belangrijk vindt.', 'You are getting better at something that matters to you.')],
      [L('Zingeving', 'Purpose'), L('Je ziet waar het werk voor is.', 'You can see what the work is for.')],
      [L('Van binnenuit', 'From within'), L('Volgens Pink werken deze drie bij denkwerk beter dan een bonus.', 'According to Pink, these three work better than a bonus for knowledge work.')],
    ],
    work: L('Vraag een ervaren monteur om een storing uit te zoeken die niemand snapt. Laat hem zelf kiezen hoe, en vertel voor wie het belangrijk is.', 'Ask an experienced technician to work out a fault that nobody understands. Let them choose how, and tell them who it matters to.'),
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
      [L('Dag 1–30: leren', 'Days 1–30: learn'), L('Leer de tien woorden die steeds terugkomen in de overleggen.', 'Learn the ten words that keep coming up in the meetings.')],
      [L('Dag 31–60: snappen', 'Days 31–60: understand'), L('Teken hoe de delen samenhangen en laat een expert je tekening verbeteren.', 'Draw how the parts fit together and let an expert correct your drawing.')],
      [L('Dag 61–90: bijdragen', 'Days 61–90: contribute'), L('Leg het project in gewone woorden uit en noem de drie grootste risico’s.', 'Explain the project in plain words and name the three biggest risks.')],
    ],
    work: L('Je begint aan een project in een brouwerij. Eerst leer je woorden als gisten en afvullen. Dan teken je de weg van tank tot fles. Daarna leg je die aan een bezoeker uit.', 'You start on a project in a brewery. First you learn words like fermenting and filling. Then you draw the route from tank to bottle. After that you explain it to a visitor.'),
  },
};
