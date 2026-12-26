// Test bank pm.consult (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: "A proposal wins on its first page: start with the client's problem in their numbers" },
      kind: 'mc',
      q: 'A brewery director wants a proposal. Her bottling line stops 22 times per shift; she wants under 10. Which opening sentence?',
      options: [
        'For twenty years we have made bottling lines in nine countries more reliable.',
        'Your line stops 22 times a shift; you want under 10.',
        'Our three-phase approach will bring your stops down.',
        'We first measure your bottling line for four weeks, then choose.'
      ],
      answer: 'Your line stops 22 times a shift; you want under 10.',
      why: 'On page one the sponsor checks whether you understood her problem: so her own numbers and her goal. Experience, approach and measurement matter too, but come later.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.' },
      kind: 'mc',
      q: 'An airport manager says: “We want fewer lost suitcases.” What do you pin down before putting a target in the proposal?',
      options: [
        'Nothing yet: phase 1 sets the measure, after signing',
        'A firm target: halve it, that shows ambition',
        'The industry average: the client improves from that level',
        'What counts as lost, today\'s level and what success is'
      ],
      answer: 'What counts as lost, today\'s level and what success is',
      why: 'A target only works if both sides know how you count, where it stands now and what success is. Postpone that and \'fewer\' becomes an argument later. The industry average says nothing about this airport.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: {
        lesson: 'pm.consult.pricing',
        quote: 'Price by day rate, value or fixed price, add a risk margin to fixed bids, put extra work in writing'
      },
      kind: 'match',
      q: 'You work alone and get four client requests. Match each request to the best way of pricing or agreeing.',
      pairs: [
        [
          'A quarter on site, work still unknown',
          'Day rate'
        ],
        [ 'A defined audit of two warehouses, one report', 'Fixed price for exactly that delivery' ],
        [
          'Lower stock costs: measurable, mostly your doing',
          'Price based on what it yields'
        ],
        [ 'Midway through fixed price: add a third warehouse', 'Agree extra work' ]
      ],
      why: 'Unknown work is billed by the day. Fixed work can take a fixed price. A measurable benefit that comes from you can earn a share of it. Whatever is added you agree separately, with days and price.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'The written list of what you will deliver, and what you won’t.' },
      kind: 'all',
      q: 'Fixed price: analysis of filling lines 1 and 2, 8 operator interviews, one report, two workshops. Which later requests are extra work? Pick all.',
      options: [
        'Also analyse filling line 3',
        'Make unreadable chart labels in the report clearer',
        'Four extra interviews: the night shift started late',
        'Shorten the report summary to one page',
        'A third workshop, for the maintenance department'
      ],
      answers: [
        'Also analyse filling line 3',
        'Four extra interviews: the night shift started late',
        'A third workshop, for the maintenance department'
      ],
      why: 'A third line, extra interviews and a third workshop are not in the agreement: ask for extra work with days and price. Clearer labels and a shorter summary belong to the report you already owe.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'An extra 15–25% on a fixed price to cover what you can’t yet know.' },
      kind: 'order',
      q: 'Estimate 20 days at €1,000; it takes 26, 3 due to late client data. Order the payment from low to high.',
      items: [
        'Fixed price without a risk premium',
        'Fixed price with 20% premium',
        'Day rate over 26 days',
        '20% premium plus extra work for 3 days'
      ],
      why: 'Without a premium you get €20,000, with 20% €24,000, by the day €26,000. Premium plus 3 days of extra work is €27,000: that delay was the client\'s, and the proposal assumed data on time.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'A mix of a fixed fee for the work and a variable part for the result.' },
      kind: 'all',
      q: 'For a web shop you want a fixed fee plus a bonus for fewer returns. Which bonus terms will likely cause a dispute? Pick all.',
      options: [
        'Bonus if returns are “clearly lower than before”',
        'Returns counted per hundred orders',
        'Bonus follows the shop\'s total revenue growth',
        'The best week of the final month counts',
        'Bonus if the last quarter stays below an agreed level'
      ],
      answers: [
        'Bonus if returns are “clearly lower than before”',
        'Bonus follows the shop\'s total revenue growth',
        'The best week of the final month counts'
      ],
      why: 'Vague wording, one best week and total revenue lead to disputes: no clear starting level, or a number that doesn\'t depend on your work. Counting per hundred orders and a fixed level over a quarter are clear.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'The part of a fee that depends on a measured result.' },
      q: '40% of an adviser\'s fee is a success fee on savings she helps calculate. What protects her independence best?',
      options: [
        'The client\'s controller calculates, method fixed upfront',
        'State in the final report that part of the fee depends on it',
        'A colleague at her firm checks the savings calculation',
        'Round savings down by 10%, as a cautious claim'
      ],
      answer: 'The client\'s controller calculates, method fixed upfront',
      why: 'The risk: her income hangs on a number she measures herself. Cleanest is that the client measures, with a method fixed before the work. Disclosing, internal checking and rounding leave the number with her.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The chance of a risk times the extra days it would cost.' },
      kind: 'mc',
      q: 'Per job you add the average extra days. Job 1: 30% chance of 12. Job 2: 25% of 8, 50% of 3, 10% of 15. Which gets more days?',
      options: [
        'Job 1: 3.6 days more',
        'Job 2: 14 days more',
        'Job 2: 1.4 days more',
        'Job 1: 1.4 days more'
      ],
      answer: 'Job 2: 1.4 days more',
      why: 'Chance times days. Job 1: 0.3 × 12 = 3.6. Job 2: 2 + 1.5 + 1.5 = 5. So job 2, by 1.4 days. Adding days without chances prices setbacks that usually do not all happen.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The lowest bid you will accept; below it you decline.' },
      q: 'December: 16 certain days at €1,300. A new client wants fixed-price work in those weeks that may overrun. What is your floor?',
      options: [
        'Just 16 × your day rate: lower sets a precedent',
        'The client\'s stated budget minus a small discount, to win',
        'Your last fixed-price quote: the market accepted it',
        'What the certain work earns, plus an overrun premium'
      ],
      answer: 'What the certain work earns, plus an overrun premium',
      why: 'Taking the new work costs you 16 × €1,300 = €20,800: that is the minimum, plus something for unpaid days if it overruns. The budget and the old quote do not tell you whether the swap pays.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'A time-and-materials contract with a ceiling above which you stop or agree more.' },
      kind: 'best',
      q: 'A hospital lab wants a study that may take 20 or 55 days. The finance director demands a ceiling. Which contract is best?',
      options: [
        'First 10 days fixed, then per day, capped',
        'Fixed price for 55 days: certainty for them',
        'Fixed price for 20 days: you carry overruns',
        'Day rate without cap: worked days are paid'
      ],
      answer: 'First 10 days fixed, then per day, capped',
      close: 'Fixed price for 55 days: certainty for them',
      why: 'With such a wide range one fixed price is a gamble. After a short fixed phase you know enough for a fair maximum. The 55-day price is expensive and only wins if she wants certainty above all.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Whether you do what you say, when you said it.' },
      kind: 'match',
      q: 'Trust has four parts. Match each remark from your manager to the right part.',
      pairs: [
        [ '“You did all three interviews, notes every evening.”', 'Reliability' ],
        [ '“Your answers held when the controller pushed.”', 'Credibility' ],
        [ '“Am I really the right person to lead this?”', 'Intimacy' ],
        [ '“You mainly wanted to prove you saw it already.”', 'Self-orientation' ]
      ],
      why: 'Promised and done: reliability. Knowing your subject: credibility. Daring to ask you what she asks nobody else: intimacy. Being busy with yourself: self-orientation, which lowers trust.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation' },
      kind: 'gap',
      q: 'Fill in the number.',
      text: 'Trust: credibility 5, reliability 4, intimacy 3, self-orientation 2 gives 6. If self-orientation becomes 4, the score is ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: 'Trust is the first three added, divided by self-orientation: 12 / 2 = 6, then 12 / 4 = 3. If a client notices you think mostly of yourself, being good counts far less.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'You solve the problem together, client and consultant each bringing what they know (Block).'
      },
      kind: 'match',
      q: 'Three clients ask you something. Match each request to the role the client asks of you.',
      pairs: [
        [
          '“Our planner is on leave: will you make the roster?”',
          'Extra pair of hands'
        ],
        [ '“Which site should close? We\'ll follow you.”', 'Expert role' ],
        [
          '“Find out with our team why returns are rising.”',
          'Collaborative role'
        ]
      ],
      why: 'Building to their rules is capacity: an extra pair of hands. Advice they follow: expert. Finding out together, you with the method and they with the shop floor: collaboration.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'As expert, pair of hands or collaborator you help differently, and each role has a price'
      },
      kind: 'best',
      q: 'Since an update a bakery chain sends wrong quantities to the ovens. Fix needed before the weekend; only you understand the system. Best role?',
      options: [
        'Collaborate: working group with branch managers and IT',
        'Process consultant: help IT find the cause itself',
        'Expert: fix it yourself and explain afterwards',
        'Extra hands: run the IT manager\'s checks'
      ],
      answer: 'Expert: fix it yourself and explain afterwards',
      close: 'Collaborate: working group with branch managers and IT',
      why: 'There is a rush and only you have the knowledge: fix it, then explain. Building together wins if there are weeks. As extra hands you follow an IT manager who does not know the cause.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'A helper who helps the client see and solve his own problem (Schein).' },
      q: 'Hospital discharge takes long; nurses and doctors see it very differently. You want them to solve it themselves. Next step?',
      options: [
        'Study the discharge data for a week and present the cause',
        'Have both groups draw their steps and compare',
        'Give the director figures from similar hospitals',
        'Run discharge planning yourself for a month'
      ],
      answer: 'Have both groups draw their steps and compare',
      why: 'When both groups draw it, they see where their pictures differ; often the problem sits there. What they find themselves they carry out. Your own diagnosis or a benchmark gives you the answer, not them.'
    },
    {
      id: 'b16',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Agreeing to everything without acting on it; a form of resistance that looks like support.' },
      q: 'Three weeks ago the finance director said: “Fully agreed, we start.” Nothing changed; her emails are short. What do you do?',
      options: [
        'Email the action list with deadlines, assistant copied',
        'Present the advice again, with more data on waiting',
        'Ask the CEO to remind her of the actions',
        'Ask one-to-one what makes starting hard'
      ],
      answer: 'Ask one-to-one what makes starting hard',
      why: 'Agreeing to everything and doing nothing is resistance that looks like support. More logic or pressure makes it worse. Calmly name what you see, ask what makes it hard, and let her answer.'
    },
    {
      id: 'b17',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'A real concern that goes away once you answer it.' },
      kind: 'all',
      q: 'You show a logistics director that deliveries are late. Which reactions are resistance, not a real objection? Pick all.',
      options: [
        '“That cut-off misses the last ferry to the island.”',
        '“Now by weekday. Now by customer. Now by driver.”',
        '“You priced overtime at full rate: the saving is too high.”',
        '“Does the new rule apply to rush orders too?”',
        '“It\'s attitude: if they wanted, it\'d be on time.”'
      ],
      answers: [
        '“Now by weekday. Now by customer. Now by driver.”',
        '“It\'s attitude: if they wanted, it\'d be on time.”'
      ],
      why: 'A real objection has a fact you can check and goes away once answered: ferry, rate, rush orders. Endless new cuts and moralising about people are resistance: they keep coming back.'
    },
    {
      id: 'b18',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'A changing problem with many causes and no single fix (Schein).' },
      kind: 'all',
      q: 'A puzzle has a fixed question and a findable answer; a mess keeps shifting. Which are a mess? Pick all.',
      lintOk: 'a hard question that data can settle, so a puzzle; the forecast model is a new case for the difference',
      options: [
        'One machine on a line overheats afternoons; sensor logs exist',
        'Merging two service desks; goals and managers change',
        'Cutting twelve approval steps to what law requires',
        'A university wants “a better student experience”',
        'Testing whether the model underestimates winter demand'
      ],
      answers: [
        'Merging two service desks; goals and managers change',
        'A university wants “a better student experience”'
      ],
      why: 'A puzzle can be tested: a fault, a legal minimum, a model against old data. A mess has many causes and no fixed measure of success: merging with shifting goals, or a vague wish.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: {
        lesson: 'pm.consult.humble',
        quote: 'A small step taken together, after which you watch the effect and decide the next one.'
      },
      q: 'A retail director wants to “restore morale and performance”. Regions differ, managers rotate, nobody knows the problem. Which proposal?',
      options: [
        'Six months in four phases, plan fixed upfront',
        'First survey 4,000 staff for reliable data',
        'Two weeks in three stores, then one trial together',
        'A workshop on the desired culture, then rollout'
      ],
      answer: 'Two weeks in three stores, then one trial together',
      why: 'Nobody knows the problem and everything shifts: a big plan is a gamble. In three very different stores you see what is going on, and a small trial shows what helps. A survey takes long and mostly gives opinions.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'build a personal level 2 relationship, ask humbly and take small adaptive moves' },
      q: 'A CEO you know well asks for extra budget for his pet project on Thursday. Your figures: it will badly miss target. He does not know. Best approach?',
      options: [
        'Tell him one-to-one before Thursday and discuss options',
        'Put the figures to the steering group Thursday: it decides',
        'Sound him out gently now and give the analysis after Thursday',
        'First spend two more weeks making the analysis stronger'
      ],
      answer: 'Tell him one-to-one before Thursday and discuss options',
      why: 'He asks for money Thursday, so he must know before then, and one-to-one he can be shocked and ask questions. In the steering group he loses face. Sounding out or two more weeks comes after the decision.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Telling the client in writing, in advance, about any link that could affect your advice.' },
      kind: 'all',
      q: 'You advise which of four suppliers delivers a packaging line. What do you disclose in writing upfront? Pick all.',
      options: [
        'Your sister owns 30% of one supplier',
        'Until two years ago you worked for a supplier',
        'You attended a public webinar by a supplier',
        'Your firm holds shares in a parent company',
        'The client\'s purchasing manager attended your university'
      ],
      answers: [
        'Your sister owns 30% of one supplier',
        'Until two years ago you worked for a supplier',
        'Your firm holds shares in a parent company'
      ],
      why: 'Disclose every tie that could bend your advice: family ownership, a former employer, your firm\'s shares in the parent company. A public webinar or the same university gives you no stake in a supplier.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Keeping what you learn at one client away from others: no names, numbers or documents.' },
      kind: 'mc',
      q: 'You finished a project at a cement plant. The country\'s only other cement plant asks what you did there. What do you do?',
      options: [
        'Share general lessons; more only with permission',
        'Tell it anonymously, with the exact savings figures',
        'Tell everything: the project is finished',
        'Say nothing about any earlier project'
      ],
      answer: 'Share general lessons; more only with permission',
      why: 'What you learn at one client stays there. With two cement plants even an unnamed story with figures is recognisable. General lessons are fine; more only with the first client\'s permission.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Asking for and keeping only the data your question needs.' },
      kind: 'all',
      q: 'A parcel firm asks why home delivery is late and offers all its data. Which data requests fit the question? Pick all.',
      options: [
        'Delay per day and depot, last six months',
        'The full GPS history, for later questions',
        'Planned and actual arrival per route, drivers coded',
        'Home addresses, to see commuting distance',
        'Names of the slowest drivers, to address them'
      ],
      answers: [
        'Delay per day and depot, last six months',
        'Planned and actual arrival per route, drivers coded'
      ],
      why: 'Ask only what the question needs. Delay per depot and times per route show where and when it goes wrong, without names. Addresses, names and \'just in case\' hurt privacy without helping.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'The agreement the GDPR requires when you process personal data on the client’s behalf.' },
      kind: 'all',
      q: 'A data processing agreement is needed when you process personal data for the client. So for which tasks? Pick all.',
      options: [
        'Analyse sick leave per employee, by name',
        'Read temperature logs of a cold store',
        'Work through complaint emails with names and phone numbers',
        'Count pallets per warehouse zone, without names',
        'Read a competitor\'s published annual report'
      ],
      answers: [
        'Analyse sick leave per employee, by name',
        'Work through complaint emails with names and phone numbers'
      ],
      why: 'It is about data on identifiable people: sick leave by name and complaints with name and number. Temperatures, pallet counts and a public report contain none.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Replacing names with codes so people can’t be identified directly.' },
      q: 'Project done. The agreement says: delete the data. You want to keep the coded stop logs to test a model for another client. What do you do?',
      options: [
        'Delete; to keep anything, ask in writing',
        'Keep them: coded data is not personal data',
        'Store them in your own encrypted cloud',
        'Give them, without codes, to the other client'
      ],
      answer: 'Delete; to keep anything, ask in writing',
      why: 'The agreement says when data must go, and client knowledge stays with that client. Coded data can still be traced, and your own cloud wasn\'t agreed. Ask in writing before any reuse.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'best',
      q: 'A director has you interview 30 planners. In confidence: his plan cuts ten jobs, but you must say “working better”. Best response?',
      options: [
        'Use his wording: his confidence counts',
        'Refuse: planners may not know the real aim',
        'Only do it if he is honest, else wait',
        'Do it, and quietly warn one planner'
      ],
      answer: 'Only do it if he is honest, else wait',
      close: 'Refuse: planners may not know the real aim',
      why: 'His sentence misleads people about their jobs; telling them secretly breaks his trust. Give him the choice: he says what it may mean, or the interviews wait. Refusing wins if he will do neither.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'all',
      q: 'Sometimes two good things clash, sometimes something is simply wrong. Where do two good values clash? Pick all.',
      options: [
        'Sponsor wants weak departments off the board chart, to spare people',
        'Team lead secretly plans to leave; sponsor asks who is leaving',
        'Bill days now that you will work unpaid later, for their budget',
        'Cheapest roster clashes with 15 operators\' school runs'
      ],
      answers: [
        'Team lead secretly plans to leave; sponsor asks who is leaving',
        'Cheapest roster clashes with 15 operators\' school runs'
      ],
      why: 'Keeping her secret and being honest with the sponsor; saving money and sparing families: there you must weigh. Leaving out figures misleads the board, and billing days not yet worked is false, even if you work them later.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Ending your part in an assignment because you can’t stand behind what is asked.' },
      q: 'The plan missed at 3 of 4 pilot sites. The sponsor wants “most sites” in the summary; the table stays. What do you do?',
      options: [
        'Withdraw: now it is no longer your report',
        'Agree: it\'s still true, the table shows all',
        'Agree, and drop the table for consistency',
        'Refuse: without “three of four” you quit'
      ],
      answer: 'Agree: it\'s still true, the table shows all',
      why: 'Three of four is most, and anyone wanting detail reads the table. Save an ultimatum for wording that misleads, such as “some sites”. Removing the table would mislead.'
    },
    {
      id: 'b29',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'No public fight, no stories at the next networking event.' },
      q: 'You left an assignment after a row over a report. Months later a journalist asks why. Best answer?',
      options: [
        'The story without names: nobody will recognise them',
        'You keep quiet on a former client; the work did not fit',
        'The whole story: you\'re gone and the facts hold',
        'Just say: “ask them, I had my reasons”'
      ],
      answer: 'You keep quiet on a former client; the work did not fit',
      why: 'Confidentiality does not end when you leave. Without names readers often guess who it is, and \'off the record\' protects nothing once said. A meaningful hint damages them too. Short and neutral keeps you and the client safe.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.' },
      kind: 'best',
      q: 'A sponsor wants your name on a forecast for the bank. Your data says 30% too high; today he refuses. Best next step?',
      options: [
        'Step down today: you don\'t back it',
        'Ask the client\'s CFO to overrule the sponsor',
        'Offer one-to-one a version you can sign',
        'Sign with a footnote giving your lower estimate'
      ],
      answer: 'Offer one-to-one a version you can sign',
      close: 'Step down today: you don\'t back it',
      why: 'Show your data, offer a version you can sign and briefly record your concern. If he rejects it, stepping down is the move. A footnote gets missed; going to the CFO feels like betrayal.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'A problem close to the one you solved, which you saw while doing the work.' },
      kind: 'all',
      q: 'On a changeover project at a dairy you notice the cold store stock data is wrong. Outside your scope. Sensible ways to raise it? Pick all.',
      options: [
        'Mention it briefly at close and offer to talk',
        'Press the sponsor for a wider scope halfway through',
        'A short observation with evidence in the final report',
        'Raise it week after week until there is a project',
        'Investigate it evenings and offer it free'
      ],
      answers: [
        'Mention it briefly at close and offer to talk',
        'A short observation with evidence in the final report'
      ],
      why: 'Say it once, when the client is looking ahead, and let them choose. Repeating or seeking more work midway looks like selling; doing it free gives away time they didn\'t ask for.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Unpaid contact after a project to check the result holds, without a pitch.' },
      q: 'Four months after your project the controller emails: can you “quickly” build the savings tracker for two new lines? About four days. What do you do?',
      options: [
        'Build it free over some evenings as goodwill',
        'Give half an hour of tips, sell the build',
        'Send a four-day quote the same day',
        'Explain the project is closed and you are done'
      ],
      answer: 'Give half an hour of tips, sell the build',
      why: 'Half an hour keeps the relationship good and shows what she really needs. Four free days teach her your time costs nothing. An instant quote is too early; refusing is unnecessary.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The days a client pays for, usually 120–140 a year for an independent.' },
      q: 'You want €175,000 revenue at €1,400 a day. You have 210 working days; 40% goes to sales and admin. Feasible?',
      options: [
        'Easily: 210 days fit 125 billable ones',
        'No: 40% stays billable, so 84 days',
        'No: you need 175 billable days',
        'Barely: 125 needed, about 126 available'
      ],
      answer: 'Barely: 125 needed, about 126 available',
      why: '40% is unbilled, so 60% of 210 = 126 days. €175,000 / €1,400 = 125. It just fits, with no room for illness or a quiet month: raise your rate or lower the target.'
    },
    {
      id: 'b34',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'A one-page story of a project with numbers before and after, used with permission.' },
      q: 'For your website you want a short warehouse case; the client agrees. Which text is strongest?',
      options: [
        'Picking from 4.8 to 3.1 minutes; “it stuck”, says the director',
        '14 workshops given and a report with 35 recommendations',
        'Warehouse costs down double digits; management was delighted',
        'Picking now 3.1 minutes, best in group, with our method'
      ],
      answer: 'Picking from 4.8 to 3.1 minutes; “it stuck”, says the director',
      why: 'Strong: a number before and after, plus a line from the client. Activities say what you did, not what changed. Without a starting point nothing can be checked.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The share of your proposals that turn into work, such as one in three.' },
      q: 'Four proposals are out; you win one in four on average, start takes three months. You want a project monthly. What now?',
      options: [
        'Nothing: four proposals cover four months',
        'First wait for the four answers',
        'Write more proposals: these yield one project',
        'Raise your rate so that one project is enough'
      ],
      answer: 'Write more proposals: these yield one project',
      why: 'One in four means these four yield about one project. What you do not write now shows up as a gap in three months. A higher rate lowers your odds.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'A claim about a problem that people could disagree with.' },
      kind: 'all',
      q: 'Which article titles take a position a client could disagree with? Pick all.',
      lintOk: 'a title that sounds like an opinion and that nobody can disagree with, which is the mistake the lesson warns about',
      options: [
        'Waiting times fall faster with discharge planners under the ward',
        'Why operational excellence matters more than ever',
        'Five warehouse automation trends for 2027',
        'Safety stock mainly covers forecast politics, not demand swings',
        'What twenty years of improvement projects taught us',
        'Stop reporting average lead time: it hides painful orders'
      ],
      answers: [
        'Waiting times fall faster with discharge planners under the ward',
        'Safety stock mainly covers forecast politics, not demand swings',
        'Stop reporting average lead time: it hides painful orders'
      ],
      why: 'A position can be disputed, and you can be wrong about it. A general topic, a trend list and a career retrospective give readers nothing to accept or reject.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'built on your own anonymised cases and budgeted as time' },
      kind: 'all',
      q: 'You write anonymously about a bus company with the only electric depot in its province. What still identifies them? Pick all.',
      lintOk: 'the cause feels like the most private detail, but it points to nobody; the break rosters belong to the case',
      options: [
        'The province\'s only electric depot',
        'Departure delays fell by about a third',
        'The depot\'s town',
        'The cause lay in the break rosters',
        '143 buses and the depot opening date'
      ],
      answers: [
        'The province\'s only electric depot',
        'The depot\'s town',
        '143 buses and the depot opening date'
      ],
      why: 'In a small group a unique feature, a town or an exact fleet points to the client. The pattern and effect size do not. Remove what identifies and let the client read it.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Simply publishing all you know, because clients will still hire you to apply it.' },
      q: 'A prospect: “Why pay for your assessment model? You give it away in your article.” Best answer?',
      options: [
        '“True, I\'ll take the model out of the article and keep it for clients.”',
        '“That is the simple version; paying clients get the real one.”',
        '“The article is marketing; my best methods I don\'t publish.”',
        '“The model is easy; filling it with your data and people is the work.”'
      ],
      answer: '“The model is easy; filling it with your data and people is the work.”',
      why: 'The model can be free: finding the right figures and getting people on board is what he pays for. Pretending a secret model exists undermines your article; removing it hides what you can do.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Known, repeatable problems where the client buys efficiency (Maister).' },
      kind: 'match',
      q: 'Three clients seek an adviser. What kind of work does each buy?',
      pairs: [
        [
          'Utility: new rules nobody has applied yet',
          'Brains work'
        ],
        [ 'Manufacturer: someone who led three plant moves', 'Grey-hair work' ],
        [ 'Retailer: standard stock audit, as cheap as possible', 'Procedure work' ]
      ],
      why: 'New problem: you pay for fresh thinking. Seen before: you buy experience. Repeatable work: you buy efficiency, and price usually falls as work shifts that way.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'The share of your revenue that comes from your biggest client.' },
      q: 'Of your €210,000 yearly revenue, €84,000 comes from your largest client, €60,000 from the second. Best conclusion?',
      options: [
        'Fine: the limit is half, you\'re at 40%',
        'Act: together 69%, two clients may not exceed half',
        'Legal problem: above 25% you are an employee',
        '40% exceeds the one-third rule of thumb: reduce'
      ],
      answer: '40% exceeds the one-third rule of thumb: reduce',
      why: '84 of 210 is 40%. Lose that client and nearly half your income goes, so you are slower to say no. The rule of thumb looks at your largest client and is not law.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Ask early how the choice will be made, and by whom.' },
      kind: 'mc',
      q: 'Purchasing asks three firms for a proposal: price table, three pages max. Before writing, what helps most?',
      options: [
        'Ask what the two other firms charge per day',
        'Ask who judges on what, and see the sponsor',
        'Plan your method and models into those pages',
        'Offer a discount upfront'
      ],
      answer: 'Ask who judges on what, and see the sponsor',
      why: 'First find out how and by whom the choice is made. Then your three pages answer what deciders look at, and the sponsor can defend your design. Rivals\' rates, method and discounts don\'t help with that.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'A situation where your own gain could bend the advice you give.' },
      q: 'Should the client renew its IT contract? Your own firm earns from that supplier on another project. What do you do?',
      options: [
        'Advise on the data and disclose nothing',
        'Advise against renewing, so nobody can suspect you of bias',
        'Disclose in writing first, then advise with reasons',
        'Refuse: the client can\'t check your motives'
      ],
      answer: 'Disclose in writing first, then advise with reasons',
      why: 'If the client hears it later, they stop believing you. Disclose upfront so they can weigh it. Advising against on purpose is biased too. Refusing fits only if you can\'t judge fairly.'
    }
  ],
};
