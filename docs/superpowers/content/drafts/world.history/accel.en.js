// world.history (EN), topic accel: The great acceleration. Four levels as micro lessons. Draft; sources in README-accel.md.
export default {
  lessons: [
    {
      id: 'world.history.takeoff',
      gist: 'For centuries an ordinary person barely got richer, until the line bent upward, first in Britain and later elsewhere.',
      title: 'The bend in the line',
      noModel: 'The line itself shows the bend; a separate model card adds nothing.',
      pre: [
        {
          q: 'Take a guess: a time machine drops you in the fourteenth century. You may pick a village in England, China or India. How much does the choice matter for how richly you live?',
          hint: 'Think about the neighbours in your own village too.',
          options: ['A lot: pick China, as everyone there was much richer then', 'Little: your place in the village mattered far more than the country', 'A lot: pick England, as the first machines were already running there', 'A lot: pick India, as food was plentiful and farmers were rich there'],
          answer: 'Little: your place in the village mattered far more than the country',
          why: 'There was some difference between Italy, China and England on one side and Japan and India on the other. But the gap between rich and poor within one place was far bigger. Machines came centuries later.',
        },
      ],
      parts: [
        {
          id: 'flat',
          title: 'Centuries almost flat',
          teach: [
            'This module tells history from a western point of view. Where others tell it differently, it says so briefly, so you can make up your own mind.',
            'In the fourteenth century, people in Italy, China and England lived a little better on average than people in Japan or India. But those differences were small next to the gap between rich and poor in the same place.\n\nWhere you were born mattered far less then than now. Whether your parents were rich mattered a great deal.',
          ],
          why: ['If you know the big gaps between countries are young, you are more likely to ask what caused them, rather than assume they were always there.'],
          simpler: ['Picture two villages that are almost equally poor. Each has a rich lord. The distance between him and the farmers is bigger than between the villages.'],
          ask: ['r0'],
        },
        {
          id: 'bend',
          title: 'The bend',
          teach: [
            'Britain came first. In the most used reconstruction, an estimate made afterwards, a Briton earned about 2,400 dollars a year around 1700, 4,300 around 1850 and 7,600 around 1900 (dollars of 2011).\n\nThe bend is less sharp than a chart suggests: growth there began around 1650. The older the figure, the rougher the estimate.',
          ],
          why: ['A line on a slide looks exact. If you know old figures are estimates, you will not draw conclusions that are too sharp.'],
          simpler: ['Think of a road that is almost flat at first, then climbs gently and only later turns steep. Not a wall that appears all at once.'],
          example: {
            kind: 'worked',
            text: 'A slide shows a line that runs flat for centuries and then shoots up, with the caption “everything began in 1800”.\n\nStep 1: which country? Britain.\nStep 2: where does the rise begin? Already around 1650.\nStep 3: what are the old figures? Estimates made afterwards.\n\nYou say: “The line is right in outline, but the start was more gradual.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'steam',
          title: 'Steam and coal',
          teach: [
            'In the eighteenth century, machines arrived that made spinning and weaving much faster. At first they ran on water wheels, later on steam engines that burned coal.\n\nSo came the factory: many machines together that no longer depended on a river, a horse or an arm. How an engine turns heat into movement is in the energy lessons of How things work.',
          ],
          why: ['Power you make yourself can be used in more places and at any time of year. That makes large factories possible.'],
          simpler: ['A water wheel works where water flows. A steam engine works where you can bring coal.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'spread',
          title: 'Who followed',
          teach: [
            'Growth did not stay in Britain, but it arrived elsewhere much later. Japan made about 1,600 dollars per person around 1870 and about 21,400 around 1980. China stood at about 800 around 1950 and at 19,200 around 2022 (dollars of 2011, estimated).',
            'In China this is also told as a return. In 2019 the Chinese government wrote in an official report (a white paper) that China long stood at the front of the world, then became poor and weak, and is now closer to national revival than ever.',
          ],
          why: ['A latecomer can grow faster, because machines and knowledge can be taken over. That is one reason the lines run so differently.'],
          simpler: ['It is like a race where the runners do not start together. Whoever starts last still has a lot to make up.'],
          ask: ['r4'],
        },
        {
          id: 'words',
          title: 'Four words',
          teach: [
            'The industrial revolution is the change to making things with machines, coal and factories. Income per person is everything a country earns divided by the number of people; an average, not what each one gets. What GDP counts exactly is in the lesson What GDP measures.\n\nThe line that lies flat for a long time and then shoots up is called the hockey stick.',
          ],
          why: ['With these words you can follow a talk about growth without pretending to know everything about it.'],
          simpler: ['Say a pizza is shared by four friends. The average is a quarter each, even if one friend eats half.'],
          ask: ['r5', 'c1', 'c2'],
        },
      ],
      said: 'What you hear: “AI is the new industrial revolution.” Ask: what changed then, how fast did it go, and for whom?',
      recall: [
        {
          q: 'A friend thinks that around 1350 all of Europe was already far ahead of Asia. Which sentence fits the picture of that time better?',
          hint: 'Look at which countries were on top, and how big the difference was.',
          options: ['England and Italy were then far richer than China and India', 'Asia was then far richer than Europe, which caught up only later', 'England and China did a little better than India and Japan', 'Europe did better, and in Asia hardly anyone stayed alive'],
          answer: 'England and China did a little better than India and Japan',
          why: 'According to the textbook, people in Italy, China and England were on average a little better off than in Japan and India. There was no great gap between Europe and Asia. The big differences came later.',
        },
        {
          q: 'A slide says Britain stood still for centuries and suddenly began to grow around 1800. What does the most used reconstruction say about the start?',
          hint: 'Look up in the reconstruction when the first rise began.',
          options: ['Growth began around 1650, so the bend is gentler', 'Growth began only around 1900, with electricity', 'Growth began in India and came to Europe afterwards', 'Growth began only after 1950, with cars and planes'],
          answer: 'Growth began around 1650, so the bend is gentler',
          why: 'In Britain the bend is less sharp than elsewhere: growth began there around 1650. So take “suddenly in 1800” with a pinch of salt.',
        },
        {
          q: 'Play higher or lower. Around 1700 a Briton earned about 2,400 dollars a year (dollars of 2011). Was that closer to an Englishman of 1400 or to a Briton of 1900?',
          hint: 'Think about when the line is steepest.',
          options: ['To 1900, as the factories were almost there by then', 'About halfway, as the line climbed evenly all along', 'To 1900, as in 1400 there was almost nothing to earn', 'To 1400, as the great leap came only after 1700'],
          answer: 'To 1400, as the great leap came only after 1700',
          why: 'Around 1400 it was about 1,700 dollars, around 1700 about 2,400 and around 1900 already 7,600. The gap with 1400 is far smaller than the gap with 1900. Old figures are estimates.',
        },
        {
          q: 'A factory in 1800 can run on a water wheel or on a coal-fired steam engine. What can the factory with the steam engine do that the other cannot?',
          hint: 'Think about where you can put the factory.',
          options: ['Work without people keeping an eye on the machines', 'Stand somewhere without a river, as long as coal arrives', 'Make cloth without cotton having to come from far away', 'Run on horses, only stronger and without ever resting'],
          answer: 'Stand somewhere without a river, as long as coal arrives',
          why: 'A water wheel has to stand by flowing water. A steam engine can go wherever fuel can be delivered. People and raw materials are still needed.',
        },
        {
          q: 'A colleague says industrial growth came to the whole world at about the same time. Which pair of figures per person (dollars of 2011) best shows that this is wrong?',
          hint: 'Look for two countries in the same year.',
          options: ['Japan 1870: 1,600, and Japan 1980: 21,400', 'China 1950: 800, and China 2022: 19,200', 'Around 1950: China 800, and Britain 11,000', 'Britain 1700: 2,400, and Britain 1900: 7,600'],
          answer: 'Around 1950: China 800, and Britain 11,000',
          why: 'Two countries in the same year show that one was far ahead while the other was still near the start. Comparing a country with itself shows that it grew, not that others came later.',
        },
        {
          q: 'A colleague reads that income per person in a country is 10,000 dollars. He thinks: “So almost everyone there gets about that.” What does the figure really mean?',
          hint: 'Think about how the average is worked out.',
          options: ['The country’s total, shared out over all inhabitants', 'What most inhabitants themselves get on their account each year', 'What a working person there earns on average in a year', 'What the government spends on each inhabitant in a year'],
          answer: 'The country’s total, shared out over all inhabitants',
          why: 'Income per person is an average. A few very rich people can push it up while most inhabitants have less. It is also something other than pay.',
        },
      ],
      practice: [
        {
          q: 'You explain the old sources of power to an intern. Match each source with what it needs to work.',
          kind: 'match',
          hint: 'Start with the two that depend on the weather or the landscape.',
          pairs: [
            ['Water wheel', 'Water that flows or falls'],
            ['Windmill', 'A place where the wind blows'],
            ['Horse', 'Feed and time to rest'],
            ['Steam engine', 'Fuel that you can bring in'],
          ],
          why: 'A steam engine makes you less dependent on the weather and the place. It does need fuel, and that has to come from somewhere.',
        },
        {
          q: 'At the table someone uses words about economic history. Match each word with what it means.',
          kind: 'match',
          hint: 'Start with the word about the shape of a line.',
          pairs: [
            ['Industrial revolution', 'The change to making things with machines and coal'],
            ['Income per person', 'Everything a country earns, divided by the number of people'],
            ['Hockey stick', 'A line that stays flat for long and then shoots up'],
            ['Reconstruction', 'An estimate made afterwards from the data there is'],
          ],
          why: 'With these four words you can read a chart about growth and ask how solid the figures are.',
        },
        {
          q: 'A colleague sums up the bend in a few sentences. Which sentences match the reconstructions and the lesson? Choose all correct answers.',
          kind: 'all',
          hint: 'Test each sentence on its own: where, when and how certain.',
          options: ['The large countries all started growing together around 1800', 'Growth began in Britain and came elsewhere later', 'The figures from long ago were estimated afterwards', 'Around 1950 China was richer per person than Japan in 1980', 'Before the bend things moved very slowly for centuries'],
          answers: ['Growth began in Britain and came elsewhere later', 'The figures from long ago were estimated afterwards', 'Before the bend things moved very slowly for centuries'],
          why: 'Growth did not come everywhere at once, and China stood very low around 1950 (about 800 dollars against 21,400 for Japan in 1980).',
        },
      ],
      situation: {
        scene: 'At a client’s strategy day a slide reads: “AI is the new industrial revolution.”',
        ask: 'What do you say about that first revolution, in three sentences?',
        model: 'The first one began in Britain, with machines, coal and factories. Growth began there gradually, already around 1650, and reached other places much later, Japan mainly after 1870. So I would not expect everyone to notice at once.',
        rubric: ['Names where it began and what was new', 'Says growth started gradually', 'Says other countries followed much later'],
      },
      sayIt: 'What changed then, and how long did it take for others to notice?',
      terms: [
        { term: 'Industrial revolution', def: 'The change to making things with machines, coal and factories.' },
        { term: 'Income per person', def: 'Everything a country earns, divided by the number of inhabitants.' },
        { term: 'Hockey stick', def: 'A line that stays flat for long and then climbs steeply.' },
        { term: 'Reconstruction', def: 'An estimate made afterwards from the data there is.' },
      ],
    },
  ],
};
