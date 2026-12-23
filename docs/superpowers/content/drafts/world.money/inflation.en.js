// world.money (EN), topic inflation: Money and inflation. Four levels as micro lessons. Draft; figures with sources in README.md.
export default {
  lessons: [
    {
      id: 'world.money.money',
      gist: 'Money is whatever everyone accepts as payment, and inflation means that the same euro buys you less on average.',
      title: 'Money and prices',
      pre: [
        {
          q: 'Take a guess: in November 2026 inflation in the Netherlands was 3.4 percent. What did food prices do compared with a year earlier?',
          hint: 'The inflation figure is one average over many kinds of spending. Think of gas and petrol too.',
          options: ['They were about 3.4 percent higher', 'They were far more than 3.4 percent higher', 'They were slightly lower than a year earlier', 'They were about the same as a year earlier'],
          answer: 'They were slightly lower than a year earlier',
          why: 'According to Statistics Netherlands (CBS), food was 1.6 percent cheaper than a year earlier. Energy and motor fuels were much dearer. The inflation figure is an average.',
        },
      ],
      parts: [
        {
          id: 'use',
          title: 'What money does',
          teach: [
            'At the till you hold your card to the reader and the shop is happy. Money works because everyone accepts it.\n\nIt does three things. You pay with it. You compare prices with it, since everything is in euros. And you keep it to buy something later. That last one works less well when prices rise.',
          ],
          why: ['Without money you would have to find someone who wants exactly your goods. Something everyone accepts takes that search away.'],
          simpler: ['Think of the tokens at a festival. Every bar takes them, the signs show what things cost, and what you have left you can spend later in the day.'],
          ask: ['r0'],
        },
        {
          id: 'bank',
          title: 'Where your money sits',
          teach: [
            'Most money is not a coin or a note but a number on a bank account. This is called bank money.\n\nMuch of it comes into being when a bank lends. Your neighbour gets a car loan and the bank adds the sum to his account. That money is new. When he repays the loan, it disappears again. Banks cannot do this without limit: they must hold buffers.',
          ],
          why: ['The bank records the loan and the balance at the same moment. So money is added without anyone else having to hand it in first.'],
          simpler: ['Picture an agreement in a notebook. The bank writes that your neighbour has money and also that he must pay it back. Once everything is repaid, both lines are crossed out.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'basket',
          title: 'What inflation is',
          teach: [
            'If olive oil gets expensive after a poor harvest, that is not inflation yet. Inflation means prices rise across the board: food, rent, the hairdresser, energy.\n\nPicture a large shopping trolley with everything you buy in a year. If it cost €100 last year and €103 now, inflation is 3 percent. The same euro buys you a bit less.',
          ],
          why: ['Some prices rise while others fall. Only the average over everything together says something about what your euro is worth.'],
          whyMore: ['Spending that takes a lot of your money, such as housing, weighs more in that average than small spending such as stamps.'],
          simpler: ['It is like the average on a school report. One bad mark says little about the whole report. If nearly every subject drops, something is going on. Prices work the same way.'],
          ask: ['r2'],
        },
        {
          id: 'slower',
          title: 'Lower figure, still dearer',
          teach: [
            'If inflation falls from 5 to 2 percent, prices are still rising, only more slowly. This is called disinflation.\n\nIf prices really fall, it is called deflation: inflation is then below zero. So a lower inflation figure does not make your shopping cheaper.',
          ],
          why: ['The figure measures how fast prices change, not how high they are. Rising less quickly is still rising.'],
          simpler: ['Think of a car slowing down. The speedometer drops, but the car still moves forward and so gets further from home. Only in reverse does it go back.'],
          example: {
            kind: 'worked',
            text: 'Your usual shopping costs €80 this year.\n\nStep 1: in the first year inflation is 5 percent. You pay €80 × 1.05 = €84.\nStep 2: in the second year inflation is 2 percent. You pay €84 × 1.02 = €85.68.\nStep 3: compare. The inflation figure went from 5 to 2, but the trolley got dearer again.\n\nWith inflation of minus 1 percent you would have paid less than €84 in the second year.',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'power',
          title: 'Purchasing power',
          teach: [
            'What you can buy with your pay is your purchasing power. It depends on two things: how much you earn and how expensive everything is.\n\nIf your pay rises by 3 percent while prices rise by 5 percent, you get more euros and can still buy less. So always compare a pay rise with inflation.',
          ],
          why: ['You live on goods and services, not on the amount itself. So what counts is the relation between your pay and prices.'],
          simpler: ['Say you get a little more pocket money, but the sweet shop raises its prices even more. You hold more coins and still walk out with a smaller bag.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear: “Inflation is coming down, so everything will get cheaper again.”',
      recall: [
        {
          q: 'Match each situation to what money does there.',
          kind: 'match',
          hint: 'Ask of each line: is it about paying now, putting two amounts side by side, or later?',
          pairs: [
            ['You pay for your lunch with your card', 'Means of payment'],
            ['You put two quotes in euros side by side', 'Unit of account'],
            ['You set money aside for a summer holiday', 'Store of value'],
          ],
          why: 'Paying the bill is payment, comparing two quotes works because both are in euros, and setting aside is keeping value for later.',
        },
        {
          q: 'Your colleague gets a bank loan for a kitchen. The sum appears in his account. Where does that money mostly come from?',
          hint: 'Look at what the bank itself writes in its books at the moment of lending.',
          options: ['The bank adds it to the account, which creates new money', 'The central bank prints new banknotes for that loan', 'The bank takes it from another customer’s savings account', 'It comes from the vault, out of the stock of notes and coins'],
          answer: 'The bank adds it to the account, which creates new money',
          why: 'A bank does not first need to collect someone else’s savings: it records the loan and the balance at once. Savings and buffers are still required.',
        },
        {
          q: 'At a party someone says: “Coffee is a lot more expensive, so this is inflation.” What is the best reply?',
          hint: 'What is the word inflation about: what kind of price change?',
          options: ['Coffee does not count, because it comes from abroad', 'One price is not inflation yet, it is about the whole basket', 'True, as long as the coffee price stays high for a year', 'True, because you buy coffee more often than other things'],
          answer: 'One price is not inflation yet, it is about the whole basket',
          why: 'Inflation is a broad rise. Coffee does count, even though it comes from far away, but it is a small part of all spending.',
        },
        {
          q: 'Inflation averaged 10.0 percent in 2022 and 3.8 percent in 2023. What does that mean for prices in 2023?',
          hint: 'Read what the figure measures: a level or a change?',
          options: ['They fell by more than six percent compared with 2022', 'They came back to the level from before 2022', 'They stayed about the same, because the peak had passed', 'They rose further, but less quickly than the year before'],
          answer: 'They rose further, but less quickly than the year before',
          why: '3.8 percent is a rise too. It comes on top of the 10.0 percent of the year before. So prices did not go back.',
        },
        {
          q: 'Which statements are correct? Choose all that apply.',
          kind: 'all',
          hint: 'For each line, check whether it is about how high prices are or how fast they change.',
          options: ['With deflation prices fall on average', 'With inflation of 1 percent prices fall', 'With disinflation prices rise less quickly', 'After a year of high inflation prices return by themselves'],
          answers: ['With deflation prices fall on average', 'With disinflation prices rise less quickly'],
          why: 'Deflation is a fall in prices, disinflation only a slower rise. At 1 percent inflation prices still rise, and high prices do not sink back by themselves.',
        },
        {
          q: 'You get a 2 percent pay rise in a year with 3 percent inflation. Your spending is average. What happened to your purchasing power?',
          hint: 'Put the two percentages side by side.',
          options: ['It rose, because you get more euros', 'It stayed the same, because both went up', 'It fell by about 1 percent', 'It fell by about 5 percent'],
          answer: 'It fell by about 1 percent',
          why: 'Your pay rises less fast than prices, so you can buy a little less: roughly the gap of 1 percent. You do not add the percentages.',
        },
      ],
      practice: [
        {
          q: 'Your neighbour pays off the last part of his car loan. What happens to that money?',
          hint: 'Think of what happened when the loan started, and turn it around.',
          options: ['The bank puts it back in the vault as banknotes', 'It disappears, just as it arose with the loan', 'It goes to the central bank as a tax', 'It stays on the bank’s account as new money'],
          answer: 'It disappears, just as it arose with the loan',
          why: 'Repaying undoes the booking. The bank earns the interest, but the borrowed sum itself no longer exists afterwards.',
        },
        {
          q: 'A set of groceries costs €200. The next year inflation is 4 percent. What does the set cost if it rises exactly along?',
          hint: 'First work out how much 4 percent of the amount is.',
          kind: 'num',
          number: 208,
          tolerance: 0.5,
          unit: 'euros',
          why: '4 percent of €200 is €8, so €208 together. The year after, you calculate on from that new amount.',
        },
      ],
      situation: {
        scene: 'A birthday, an uncle says: “According to the news inflation is coming down. So the shops can put prices back.”',
        ask: 'Explain in two or three sentences what falling inflation does and does not mean.',
        model: 'A lower inflation figure means prices rise more slowly, not that they fall. What you saw getting dearer last year usually stays dear. Only with deflation, below zero, do prices go down on average.',
        rubric: ['You say that prices are still rising', 'You make the difference with a real price fall clear', 'You do it without making the other person feel stupid'],
      },
      sayIt: 'Explain in twenty seconds why falling inflation does not make your shopping cheaper, using your own trolley as an example.',
      terms: [
        { term: 'inflation', def: 'A broad rise in prices, so that the same euro buys less.' },
        { term: 'disinflation', def: 'Inflation getting lower: prices still rise, but less quickly.' },
        { term: 'deflation', def: 'A fall in the average price level, so inflation below zero.' },
        { term: 'purchasing power', def: 'What you can buy with your income, given prices.' },
        { term: 'bank money', def: 'Money as a balance on a bank account, not as a coin or note.' },
      ],
    },
  ],
};
