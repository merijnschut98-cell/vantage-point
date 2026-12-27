// Model cards of pm.formats: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 26 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.formats.session.room': {
    shape: 'joins',
    name: L('1-2-4-All', '1-2-4-All'),
    by: L('Henri Lipmanowicz en Keith McCandless, Liberating Structures', 'Henri Lipmanowicz and Keith McCandless, Liberating Structures'),
    source: 'https://www.liberatingstructures.com/1-2-4-all',
    alt: L('Acht stippen in vier rijen: ieder apart, in tweetallen, in viertallen en allemaal samen.', 'Eight dots in four rows: each alone, in pairs, in foursomes and all together.'),
    draw: {
      steps: [L('alleen', 'alone'), L('tweetallen', 'pairs'), L('viertallen', 'foursomes'), L('hele groep', 'whole group')],
    },
    parts: [
      [L('Alleen', 'Alone'), L('Ieder denkt na en schrijft in stilte ideeën op.', 'Everyone thinks and writes ideas down in silence.')],
      [L('Tweetallen', 'Pairs'), L('Twee mensen vergelijken en bouwen op elkaars ideeën voort.', 'Two people compare and build on each other’s ideas.')],
      [L('Viertallen', 'Foursomes'), L('Twee tweetallen maken de ideeën scherper en zien wat verschilt.', 'Two pairs sharpen the ideas and notice what differs.')],
      [L('Hele groep', 'Whole group'), L('Een paar mensen vertellen iets wat iedereen moet horen.', 'A few people share something everyone should hear.')],
    ],
    work: L('Zestien medewerkers bedenken hoe de rij bij de kantine korter kan: eerst ieder zelf, dan per twee, per vier en samen.', 'Sixteen staff think about shortening the canteen queue: first each alone, then in twos, in fours and together.'),
  },

  'pm.formats.workshop.agenda': {
    shape: 'diamond',
    name: L('Divergeren en convergeren', 'Diverge and converge'),
    by: L('Naar Sam Kaner; openen en afsluiten zoals in deze les', 'After Sam Kaner; open and close as in this lesson'),
    source: 'https://www.newdemocracy.com.au/wp-content/uploads/2020/12/Kaner-handout.pdf',
    alt: L('Een ruit vol stippen. Bovenin worden het er steeds meer, onder de streepjeslijn vallen er steeds meer af.', 'A diamond full of dots. At the top there are more and more; below the dashed line more and more drop out.'),
    draw: {
      open: L('Openen', 'Open'),
      wide: L('Divergeren', 'Diverge'),
      narrow: L('Convergeren', 'Converge'),
      close: L('Afsluiten', 'Close'),
      gather: L('breed verzamelen', 'collect widely'),
      choose: L('ordenen, kiezen', 'order, choose'),
    },
    parts: [
      [L('Openen', 'Open'), L('Je begint met het doel, de regels en een korte check-in.', 'You begin with the purpose, the rules and a short check-in.')],
      [L('Divergeren', 'Diverge'), L('Steeds breder: de groep verzamelt zoveel mogelijk ideeën, nog zonder oordeel.', 'Wider and wider: the group collects as many ideas as possible, with no judging yet.')],
      [L('Convergeren', 'Converge'), L('Onder de streep wordt het smaller: ordenen, kiezen en uitwerken. De open rondjes zijn ideeën die afvallen.', 'Below the line it narrows: order, choose and work out. The open circles are ideas that drop out.')],
      [L('Afsluiten', 'Close'), L('Jullie spreken af wie wat doet, en voor wanneer.', 'You agree who does what, and by when.')],
    ],
    work: L('Een team wil de ploegoverdracht verbeteren. Eerst schrijft iedereen problemen op, daarna groeperen ze die en kiezen er twee met een eigenaar.', 'A team wants a better shift handover. First everyone writes down problems, then they group them and pick two, each with an owner.'),
  },

  'pm.formats.decide.weight': {
    shape: 'stairs',
    name: L('Vier besluitvormen', 'Four decision rules'),
    own: true,
    alt: L('Een trap met vier treden, van onder naar boven: adviesbesluit, meerderheid, consent, consensus.', 'Stairs with four steps, from bottom to top: advice process, majority, consent, consensus.'),
    draw: {
      steps: [
        { mark: '1', label: L('Adviesbesluit', 'Advice process'), sub: L('de eigenaar beslist', 'the owner decides') },
        { mark: '2', label: L('Meerderheid', 'Majority'), sub: L('meer dan de helft', 'more than half') },
        { mark: '3', label: L('Consent', 'Consent'), sub: L('niemand heeft bezwaar', 'nobody objects') },
        { mark: '4', label: L('Consensus', 'Consensus'), sub: L('steun van iedereen', 'support of everyone') },
      ],
      note: L('minder mensen nodig', 'fewer people needed'),
    },
    parts: [
      [L('De trap', 'The stairs'), L('Hoe lager, hoe minder mensen nodig zijn om door te gaan. Hoger is niet beter.', 'The lower the step, the fewer people needed to go ahead. Higher is not better.')],
      [L('Adviesbesluit', 'Advice process'), L('De eigenaar beslist, maar vraagt eerst advies. Luisteren moet, volgen niet.', 'The owner decides, but asks for advice first. They must listen, not follow.')],
      [L('Meerderheid', 'Majority'), L('Meer dan de helft kiest ervoor. De rest mag tegen zijn.', 'More than half choose it. The rest may be against.')],
      [L('Consent', 'Consent'), L('Niemand heeft bezwaar met een goede reden. Het beste vinden hoeft niet.', 'Nobody objects with a good reason. You need not find it the best choice.')],
      [L('Consensus', 'Consensus'), L('De steun van iedereen: ook wie liever iets anders had, kan ermee leven.', 'The support of everyone: even those who preferred something else can live with it.')],
    ],
    work: L('Twintig mensen kiezen een goed doel. Bij een meerderheid zijn elf stemmen genoeg. Bij consent houdt één goed bezwaar de keuze al tegen.', 'Twenty people pick a charity. With a majority eleven votes are enough. With consent one good objection already stops the choice.'),
  },
};
