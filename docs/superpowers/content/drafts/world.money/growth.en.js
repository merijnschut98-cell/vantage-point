// world.money (EN), topic growth: Growth and work. Four levels as micro lessons. Draft; figures with sources in README-growth.md.
export default {
  lessons: [
    {
      id: 'world.money.gdp',
      gist: 'GDP counts what a country adds in a year, and only with price rises taken out can you see if there is more.',
      title: 'What GDP measures',
      pre: [
        {
          q: 'Take a guess: counted in euros, the Dutch economy was about 5 percent bigger in 2025 than in 2024. How much more was actually produced?',
          hint: 'Think of what happened to prices that year.',
          options: ['About as much, some 5 percent more', 'Far less, not even 2 percent more', 'Even more, well over 7 percent', 'Nothing, the whole rise came from prices'],
          answer: 'Far less, not even 2 percent more',
          why: 'On provisional figures from Statistics Netherlands (CBS), it went from about €1,115 billion to €1,171 billion. With price rises taken out, 1.6 percent growth remained.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'What gets added',
          teach: [
            'Gross domestic product, GDP, adds up the goods and services a country makes in a year.\n\nIt counts only what each business adds. A baker sells €100 of bread and bought €40 of flour and energy for it. His share is €60. What the miller added is counted at the mill.',
          ],
          why: ['If you added up all sales, the flour would count twice: once at the mill and again inside the price of the bread.'],
          simpler: ['Think of a relay race. You do not count each runner’s distance from the start, only the stretch that runner covered. Added up, that is exactly the track.'],
          ask: ['r0'],
        },
        {
          id: 'total',
          title: 'A very large number',
          teach: [
            'In 2025 Dutch GDP was about €1,171 billion. That is a provisional figure from CBS.\n\nGDP is used to put other amounts to scale. A country’s debt is usually given as a share of GDP. At the end of 2025 Dutch government debt was about 44 percent of it.',
          ],
          why: ['An amount says little without something to set it against. GDP shows how big the economy is that has to carry the debt.'],
          simpler: ['The same debt is heavy for a student and light for a large firm. So you set it next to what comes in. For a country, GDP does roughly that job.'],
          ask: ['r1'],
        },
        {
          id: 'real',
          title: 'More euros or more goods',
          teach: [
            'Say a country bakes exactly as many loaves a year later, but each loaf costs more. In euros the economy has grown, although there is nothing extra.\n\nSo CBS takes the price rise out. What remains is called volume growth, or real growth. When the news says the economy grew, this is the figure meant.',
          ],
          why: ['A higher price makes nobody richer in goods. Only more or better goods and services do that.'],
          simpler: ['Think of your payslip after a raise. You only know whether you are really better off once you check what the groceries cost by now.'],
          example: {
            kind: 'worked',
            text: 'Last year a client sold 1,000 pumps at €200: €200,000 of sales. This year 1,020 pumps at €210: €214,200.\n\nStep 1: in euros that is just over 7 percent more.\nStep 2: the number went from 1,000 to 1,020, so 2 percent more.\nStep 3: the rest comes from the higher price.\n\nVolume growth is that 2 percent.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'outside',
          title: 'What does not count',
          teach: [
            'If you cook at home, your work is not counted. If you eat in a restaurant, the cooking is. GDP mainly measures what goes through a market and has a price in money.\n\nThere are exceptions. If you own your home, a kind of rent that you pay to yourself is counted, just as with inflation.',
          ],
          why: ['Work that nobody sells has no price. Counting it would mostly mean guessing.'],
          simpler: ['Say two neighbours start doing each other’s gardens and pay each other for it. GDP goes up, although the gardens look no different from when each did their own.'],
          ask: ['r3', 'r4'],
        },
        {
          id: 'head',
          title: 'Per person',
          teach: [
            'An economy can grow simply because more people live there. So you also look at GDP per head: GDP divided by the number of people.\n\nIf GDP and the population both grow by 1 percent, nothing has been added per person. And per head it is still an average: it does not say who gets what.',
          ],
          why: ['A pie that grows while more people join the table does not automatically give you a bigger slice.'],
          simpler: ['Think of a team that handles more orders because just as many more people have joined. The pile is higher, but per person nothing has changed.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear: “The economy is growing, so everyone is better off.”',
      recall: [
        {
          q: 'A furniture maker buys wood, makes a table and sells it. Which part of that sale is his share of GDP?',
          hint: 'Keep in mind that the sawmill is in the total too.',
          options: ['The whole price he sells the finished table for', 'What he added on top of the wood he bought', 'The profit on the sale once his costs are paid', 'The amount he paid the supplier for the wood'],
          answer: 'What he added on top of the wood he bought',
          why: 'The wood is already counted at the sawmill. Added value is more than profit: his wages and the wear on his saw are in it too.',
        },
        {
          q: 'Why is government debt usually given as a share of GDP?',
          hint: 'What would you want to compare a debt with?',
          options: ['It shows how much interest the state pays this year', 'It shows what share of the debt is held abroad', 'It takes this year’s price rise out of the figure', 'It shows the debt next to the economy that carries it'],
          answer: 'It shows the debt next to the economy that carries it',
          why: 'A billion is a lot for a small country and little for a large one. Interest and lenders show up in other figures.',
        },
        {
          q: 'What raises a country’s volume growth? Choose all that apply.',
          kind: 'all',
          hint: 'Take the price change away in your head and see what is left.',
          options: ['More bikes come off the line at the same price', 'The same bikes get 10 percent more expensive', 'A hospital treats more patients', 'Petrol gets more expensive and the same amount is filled up', 'Barbers cut more customers’ hair for the same fee'],
          answers: ['More bikes come off the line at the same price', 'A hospital treats more patients', 'Barbers cut more customers’ hair for the same fee'],
          why: 'Volume means more goods and services. Pricier bikes or petrol make the amount bigger but deliver nothing extra.',
        },
        {
          q: 'Your father looks after your nephew every Wednesday for free. Your sister now takes him to paid childcare instead. What does that do to GDP?',
          hint: 'Compare how the care for the child is arranged before and after the change.',
          options: ['It rises, because the care is now a paid service', 'Nothing, because the child gets just as much care', 'It falls, because your father now does less work', 'Nothing, because childcare is outside the economy'],
          answer: 'It rises, because the care is now a paid service',
          why: 'The care itself is no different, but now it goes through the market and gets a price. Your father’s work was not counted.',
        },
        {
          q: 'Fill in the word.',
          kind: 'gap',
          hint: 'Think of the place where something gets a price.',
          text: 'GDP mainly measures what goes through a ___.',
          accept: ['market'],
          choices: ['market', 'family', 'club', 'law'],
          why: 'What is bought and sold has a price and can be counted. Work at home or for a club mostly cannot.',
        },
        {
          q: 'A country’s GDP grows 2 percent this year and its population 3 percent. What happened per head?',
          hint: 'Put the pie next to the number of people at the table.',
          options: ['Per head it rose by about 5 percent', 'Per head it rose by about 2 percent', 'Per head it stayed about the same', 'Per head it fell by about 1 percent'],
          answer: 'Per head it fell by about 1 percent',
          why: 'People were added faster than output. The total is bigger, but on average each gets a little less.',
        },
      ],
      practice: [
        {
          q: 'A client proudly reports 4 percent more sales. The prices of its products also went up 4 percent. What happened to output?',
          hint: 'Split sales into a number and a price.',
          options: ['It grew by about 4 percent', 'It grew by about 8 percent', 'Per head it stayed about the same', 'It shrank by about 4 percent'],
          answer: 'Per head it stayed about the same',
          why: 'The whole rise in sales comes from the price. The number of products stayed about the same, so there is no growth in volume.',
        },
        {
          q: 'A manager says: “Our region has the highest GDP, so people are best off there.” What is the best first question?',
          kind: 'best',
          hint: 'What do you need to know to get from a total to a person?',
          options: ['How many businesses are there in that region?', 'Has that GDP been corrected for price rises?', 'How many people live there, and who gets what?', 'Which industry brings in the most there?'],
          answer: 'How many people live there, and who gets what?',
          close: 'Has that GDP been corrected for price rises?',
          why: 'A big total can come from having many people, and an average does not say how it is shared. Correcting for prices matters when you compare years.',
        },
      ],
      situation: {
        scene: 'At lunch a colleague says: “GDP went up 5 percent in euros. So we are making 5 percent more stuff.”',
        ask: 'Explain in two or three sentences what is wrong with that step.',
        model: 'Part of that 5 percent is price rises. Only when you take those out do you see how much more was really made. In the Dutch figures for 2025 that was not even 2 percent.',
        rubric: ['You mention the price rise', 'You mention volume growth or really making more', 'You say it without shutting the other person down'],
      },
      sayIt: 'Explain in twenty seconds why GDP can go up when two neighbours start doing each other’s gardens.',
      terms: [
        { term: 'GDP', def: 'The value a country adds in goods and services in a year.' },
        { term: 'added value', def: 'What a business sells minus what it bought from others to make it.' },
        { term: 'volume growth', def: 'Growth of the economy without the effect of price rises.' },
        { term: 'GDP per head', def: 'GDP divided by the number of inhabitants.' },
      ],
    },
  ],
};
