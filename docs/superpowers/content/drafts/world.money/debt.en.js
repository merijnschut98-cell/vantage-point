// world.money (EN), topic debt: Interest, debt and the state. Four levels as micro lessons. Draft; figures with source in README-debt.md.
export default {
  lessons: [
    {
      id: 'world.money.loan',
      gist: 'Interest is the price of borrowed money: the borrower pays it, the lender receives it, and time makes a big difference.',
      title: 'Interest and borrowing',
      pre: [
        {
          q: 'Have a guess: two people borrow the same amount, at the same rate, for the same number of years. One pays the same total every month, the other repays the same slice every month. Who pays more interest in total?',
          lintOk: 'offtopic false positive: the distractors are everyday ideas about the same question',
          hint: 'Interest is charged on what is still owed. Whose debt stays high for longer?',
          options: ['The one with the fixed monthly payment', 'The one with the fixed repayment slice', 'They pay exactly the same amount', 'That depends on which bank it is'],
          answer: 'The one with the fixed monthly payment',
          why: 'With a fixed monthly payment you repay little at the start. The debt stays high for longer, and a higher debt means more interest. This is called an annuity.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'The price of money',
          teach: [
            'Put your savings in an account and you get something back for it. Borrow money and you pay something for it. That is interest: the price of using someone else’s money, usually in per cent per year.\n\nBorrow €1,000 at 5 per cent and a year of borrowing costs €50. The amount you borrowed is paid back on top of that.',
          ],
          why: ['The lender cannot use the money in the meantime and runs the risk of not getting it back. Interest pays for both.'],
          simpler: ['Think of renting a drill. You pay rent while you have it, then you hand it back. With money the rent is called interest.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'compound',
          title: 'The snowball',
          teach: [
            'Leave the interest in your account and next year you earn interest on that interest too. This is compound interest, a snowball that picks up more snow as it rolls.\n\nAt 5 per cent a year an amount doubles in about fourteen years. With a debt you never repay, the same snowball works against you.',
          ],
          why: ['Each year the percentage is taken of a bigger amount. So the growth itself grows, and you notice it mostly after a long time.'],
          simpler: ['Leave it all in, and next year you earn interest on a bigger amount, including last year’s interest. So every round adds a bit more than the one before.'],
          ask: ['r1'],
        },
        {
          id: 'repay',
          title: 'Paying it back',
          teach: [
            'Paying back is called repaying. With an annuity your monthly sum of interest plus repayment stays the same. At first that is mostly interest, later mostly repayment.\n\nWith a linear loan you repay the same slice every month. The interest then falls with it, so your payment starts higher and keeps getting lower.',
          ],
          why: ['Interest is worked out on what is still owed. The sooner the debt shrinks, the less you pay in total.'],
          simpler: ['Think of emptying a bucket. Scoop a lot at the start and there is little water in it for most of the time, so it costs less.'],
          ask: ['r2'],
        },
        {
          id: 'mortgage',
          title: 'The mortgage',
          teach: [
            'A mortgage is a loan with your house as collateral: if you stop paying, the bank can have the house sold.\n\nYou often choose a fixed-rate period, for example ten years. During that time your rate does not change. Part of the interest can be deducted from your tax; with a new mortgage you must then repay it as an annuity or linear loan within 30 years.',
          ],
          why: ['With a house as security the bank runs less risk. That is why the rate is often lower than for a loan without collateral.'],
          whyMore: ['The fixed period is a trade: you get certainty about your monthly payment, and you miss out if rates fall afterwards.'],
          simpler: ['Say you lend a friend money and keep his bike until he pays. You feel safer than without it, so you ask for less in return.'],
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Comparing loans',
          teach: [
            'A low rate can turn out expensive because of fees. The annual percentage rate, APR (JKP in Dutch), adds rate and costs together. That is how you compare loans.\n\nOne for a party: DUO’s interest on student debt follows what the Dutch state itself pays to borrow. After your studies it is fixed for five years at a time. Under the 35-year repayment rules it was 2.57 per cent for 2025.',
          ],
          why: ['The government borrows the money first and then lends it on. Its own rate is therefore the base of what you pay.'],
          simpler: ['Two phone plans with the same monthly price can end up different if one of the two has a start-up fee. So you compare the whole picture, not just the monthly price.'],
          example: {
            kind: 'worked',
            text: 'You borrow €2,000 and pay it all back in one go after a year.\n\nStep 1: offer A charges 6 per cent interest, no fees. That is €120.\nStep 2: offer B charges 5 per cent, plus a €50 fee. That is €100 + €50 = €150.\nStep 3: compare. B has the lower rate, but A is €30 cheaper.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'What you hear: “It’s only a few per cent, so borrowing costs next to nothing.”',
      recall: [
        {
          q: 'One colleague puts money in a savings account, another takes out a loan. Which of the two receives interest, and for what?',
          hint: 'For each person, ask whose money is being used by the other side.',
          options: ['The saver, because he lends out his money', 'The borrower, as a discount on the loan', 'Both, because the bank works it out', 'Neither, as long as nothing is repaid'],
          answer: 'The saver, because he lends out his money',
          why: 'Interest is the price of someone else’s money. The saver lends to the bank and receives it; the borrower uses the bank’s money and pays.',
        },
        {
          q: 'You leave €1,000 at 5 per cent and the interest stays in the account. How does the second year’s interest compare with the first?',
          hint: 'What amount is the percentage taken of in the second year?',
          options: ['The same amount, because the rate is the same', 'Slightly less, because the bank has paid once', 'Slightly more, because the balance has grown', 'Twice as much, because it is the second year'],
          answer: 'Slightly more, because the balance has grown',
          why: 'After a year there is €1,050. 5 per cent of that is €52.50, a little more than the first €50.',
        },
        {
          q: 'You take a linear loan instead of an annuity, with the same rate and term. What will you notice?',
          hint: 'In a linear loan the repayment slice is fixed. What happens to the interest then?',
          options: ['Your payment stays equal, with less interest overall', 'You start lower and end higher, with more interest overall', 'Your payment rises yearly along with prices', 'You start higher and end lower, with less interest overall'],
          answer: 'You start higher and end lower, with less interest overall',
          why: 'You repay a lot straight away, so the interest falls every month. It does need room in your budget at the start.',
        },
        {
          q: 'A friend picks a ten-year fixed-rate period. After three years market rates fall sharply. What applies to her?',
          hint: 'Look at what the agreement fixes, and for how long.',
          options: ['The bank lowers her rate along with them', 'Her rate stays what was agreed', 'She pays no interest from now on', 'Her debt is made smaller'],
          answer: 'Her rate stays what was agreed',
          why: 'The fixed period gives certainty in both directions. Switching early is possible but often costs a fee.',
        },
        {
          q: 'Offer A: €2,000 at 6 per cent, no fees. Offer B: 5 per cent plus a €50 fee. You repay everything after a year. What do you choose, and why?',
          hint: 'Turn both offers into euros.',
          options: ['B, because the rate is one point lower', 'A, because it costs less in total', 'B, because the fee is a one-off', 'It makes no difference over one year'],
          answer: 'A, because it costs less in total',
          why: 'A costs €120, B €100 plus €50 is €150. Over more years B’s lower rate can earn back the fee.',
        },
        {
          q: 'Which statements about a mortgage are right? Pick all that apply.',
          kind: 'all',
          hint: 'For each one, ask what the bank and the borrower promise each other.',
          options: ['The house serves as collateral for the bank', 'The fixed period keeps your rate the same for a while', 'A fixed rate falls along with the market', 'You deduct the interest however you repay'],
          answers: ['The house serves as collateral for the bank', 'The fixed period keeps your rate the same for a while'],
          why: 'The house is the security and the fixed period keeps the rate the same. Tax relief comes with conditions on how you repay.',
        },
      ],
      practice: [
        {
          q: 'You borrow €2,000 at 6 per cent a year and repay everything only after one year. How much interest do you pay, in euros?',
          hint: 'First work out what 1 per cent of the amount is.',
          kind: 'num',
          number: 120,
          tolerance: 0.5,
          unit: 'euros',
          why: '1 per cent of €2,000 is €20, so 6 per cent is €120. The €2,000 itself is paid back on top.',
        },
        {
          q: 'Match each word to what it means.',
          kind: 'match',
          hint: 'For each word, ask whether it is about the price, the security or paying back.',
          pairs: [
            ['Interest', 'The price of someone else’s money'],
            ['Repaying', 'Paying back part of the debt'],
            ['Collateral', 'Something the bank can fall back on'],
            ['APR', 'Rate and costs together per year'],
          ],
          why: 'Interest is the price, repaying shrinks the debt, collateral is the security and the APR makes offers comparable.',
        },
      ],
      situation: {
        scene: 'Over lunch a colleague says: “I’m not repaying my loan, the rate is only a few per cent anyway.”',
        ask: 'React in two or three sentences without lecturing him.',
        model: 'A few per cent sounds small, but while you don’t repay you pay it again every year on the whole amount. If the interest gets added on top, the snowball starts rolling. Have you looked at what it costs over ten years?',
        rubric: ['You explain that interest comes back every year', 'You mention what not repaying does', 'You ask an open question instead of judging'],
      },
      sayIt: 'Explain in twenty seconds, with an example, why a linear loan costs less interest.',
      terms: [
        { term: 'interest', def: 'The price of using someone else’s money, usually in per cent per year.' },
        { term: 'repaying', def: 'Paying back part of the amount borrowed.' },
        { term: 'annuity', def: 'A fixed monthly sum of interest plus repayment.' },
        { term: 'collateral', def: 'Something of value the lender may have sold if you do not pay.' },
        { term: 'APR', def: 'Annual percentage rate: interest and costs together, used to compare loans.' },
      ],
    },
  ],
};
