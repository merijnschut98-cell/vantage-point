// Test bank pm.consult (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: "A proposal wins on its first page: start with the client's problem in their numbers" },
      kind: 'mc',
      q: 'The sales director of a brewery asks you for a proposal. Her bottling line stops about 22 times per shift, around 6 minutes each time. By October she wants fewer than 10 stops. Which opening works best on page one?',
      options: [
        'For twenty years we have helped breweries and bottlers in nine countries to run their operations more efficiently and more reliably.',
        'Your bottling line stops about 22 times per shift, for around 6 minutes a time. You want fewer than 10 stops per shift by October.',
        'Breweries are under pressure on their margins, and operational excellence has become a decisive lever for the sector.',
        'This proposal sets out our approach in three phases, the team that will carry out the work and the fees per phase.'
      ],
      answer: 'Your bottling line stops about 22 times per shift, for around 6 minutes a time. You want fewer than 10 stops per shift by October.',
      why: 'On page one the sponsor decides whether you understood her problem, so it should be told back in her own numbers. A sector trend, your track record and your method all matter, but they come later in the document.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.' },
      kind: 'mc',
      q: 'You are to help an airport with misrouted baggage. Its operations manager says: “We simply want fewer lost bags.” What do you settle before you put a target in the proposal?',
      options: [
        'That phase 1 will define the measure and the target, once the contract has been signed',
        'A target of halving the number of misrouted bags, so that the sponsor sees you are ambitious',
        'The sector average for misrouted baggage, as the level this airport improves from',
        'What counts as misrouted, how many bags per thousand that is now, and which level is success'
      ],
      answer: 'What counts as misrouted, how many bags per thousand that is now, and which level is success',
      why: 'A measure only works when both sides know how it is counted, where it stands today and which level is success. If you postpone that, the sponsor’s “fewer” becomes a dispute at the end, and a sector average says nothing about this airport.'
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
      q: 'A one-person consultancy receives four requests. Match each request to the way of pricing or working that fits it best.',
      pairs: [
        [
          'An IT manager wants a consultant on site for the coming quarter, and cannot yet say what the work will turn out to be',
          'Day rate'
        ],
        [ 'A client wants a clearly bounded audit of two warehouses with one written report', 'Fixed price that spells out what you deliver' ],
        [
          'A distributor you know well wants lower stock costs; its controller can measure the saving, and it depends mainly on your work',
          'Price based on what the client gains'
        ],
        [ 'Halfway through a fixed-price job the client asks you to add a third warehouse', 'Change request' ]
      ],
      why: 'If nobody knows what the work will be, a fixed price is a gamble: charge per day. If the work is clearly defined, a fixed price is possible. If the gain can be measured and comes from you, you can ask for a share of it. And whatever is added you agree separately, with days and price.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'The written list of what you will deliver, and what you won’t.' },
      kind: 'all',
      q: 'A fixed-price proposal for a food plant lists this scope: analysis of filling lines 1 and 2, 8 operator interviews, one written report and two workshops of three hours. Which later requests fall outside the agreed scope? Select all that apply.',
      options: [
        'Add filling line 3 to the analysis',
        'Make the chart labels in the report clearer, because the sponsor found them hard to read',
        'Hold four more operator interviews because the night shift started late',
        'Shorten the executive summary to one page',
        'Hold a third workshop, this time for the maintenance team'
      ],
      answers: [
        'Add filling line 3 to the analysis',
        'Hold four more operator interviews because the night shift started late',
        'Hold a third workshop, this time for the maintenance team'
      ],
      why: 'The scope names lines 1 and 2, eight interviews, one report and two workshops. A third line, four more interviews and a third workshop add work, so each needs a change request with its days and price. Clearer labels and a shorter summary only refine the report you already owe.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'An extra 15–25% on a fixed price to cover what you can’t yet know.' },
      kind: 'order',
      q: 'You estimate a job at 20 days of €1,000. It takes 26, 3 of them because the client delivered its data late. The proposal said that you counted on data in time. Put these four ways of being paid in order, from the lowest amount to the highest.',
      items: [
        'Fixed price without a risk margin, nothing added later',
        'Fixed price with a 20% risk margin, nothing added later',
        'Day rate for all 26 days worked',
        'Fixed price with a 20% risk margin, plus a change request for the 3 late days'
      ],
      why: 'Without a margin the fixed price pays €20,000 for 26 days of work. A 20% margin makes it €24,000. On a day rate you bill all 26 days, so €26,000. A margin plus a change request for the 3 days that fell on the client’s side gives €24,000 plus €3,000, so €27,000.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'A mix of a fixed fee for the work and a variable part for the result.' },
      kind: 'all',
      q: 'You offer an online shop a hybrid fee to bring down its return rate: a fixed fee for your work plus a bonus for the result. Which draft clauses for the bonus are likely to end in a dispute? Select all that apply.',
      options: [
        'The bonus is paid if the return rate is “clearly lower than before” once the work has been finished',
        'Returns are counted per hundred orders, so that a busy sale does not distort the figure',
        'The bonus follows the shop’s total revenue growth in the contract year, which you helped to raise',
        'The result is taken from the single best week of the final month of the contract',
        'The bonus is a modest part of the fee, paid if the return rate stays below an agreed level in the final quarter'
      ],
      answers: [
        'The bonus is paid if the return rate is “clearly lower than before” once the work has been finished',
        'The bonus follows the shop’s total revenue growth in the contract year, which you helped to raise',
        'The result is taken from the single best week of the final month of the contract'
      ],
      why: 'A bonus only runs without argument when both sides know what “lower” means. A vague wording leaves the starting level open, one best week hides the trend, and total revenue growth is moved by much more than your work. Counting per hundred orders and an agreed level over a full quarter leave little to dispute.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'The part of a fee that depends on a measured result.' },
      q: 'A consultant proposes a fee of which 40% is a success fee on savings that she helps to calculate. Which safeguard for her independence is best?',
      options: [
        'Agree in writing, before the work starts, that the client’s controller sets the method and does the calculation',
        'Add a sentence to the final report stating that part of her fee depends on the savings, so that readers can see the interest',
        'Have a colleague from her own firm review the savings calculation before it is invoiced',
        'Round savings figures down by a tenth, so that the client sees a cautious claim, however the project turns out'
      ],
      answer: 'Agree in writing, before the work starts, that the client’s controller sets the method and does the calculation',
      why: 'The risk is that your income depends on a number you help to measure. The cleanest safeguard takes the measuring out of your hands: the method is agreed before the work and the client’s controller does the calculation. Disclosure at the end, review by your own firm and a self-imposed discount all leave you in control of the number.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The chance of a risk times the extra days it would cost.' },
      kind: 'mc',
      q: 'A job can overrun. In your fixed price you include the average number of extra days per job. Job 1: a 30% chance of 12 days. Job 2: a 25% chance of 8 days, a 50% chance of 3 days and a 10% chance of 15 days. For which job do you include more days?',
      options: [
        'Job 1, 3.6 days more',
        'Job 2, 14 days more',
        'Job 2, 1.4 days more',
        'Job 1, 1.4 days more'
      ],
      answer: 'Job 2, 1.4 days more',
      why: 'Multiply each chance by the number of days. Job 1: 0.3 × 12 = 3.6. Job 2: 0.25 × 8 = 2, 0.5 × 3 = 1.5 and 0.1 × 15 = 1.5; together 5. That is 1.4 more. If you add up all days without the chance, you count on setbacks that usually do not all come.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The lowest bid you will accept; below it you decline.' },
      q: 'For December you already have certain work: 16 days at €1,300 a day. A new client also wants about 16 days of work in the same weeks, for a fixed price, and that work can easily overrun. How do you set the lowest price at which you swap?',
      options: [
        'At your usual day rate times 16 days, because a bid below your rate sets a precedent for later talks with this client',
        'At the budget that the new client mentions, minus a small discount to win the work',
        'At the price of your last fixed bid, because the market has already shown that it accepts that price',
        'At what the certain work pays for those weeks, plus a premium for the risk of overrun'
      ],
      answer: 'At what the certain work pays for those weeks, plus a premium for the risk of overrun',
      why: 'If you take the new work, you miss 16 × €1,300 = €20,800. So that is the least it has to bring in. If it overruns, you work extra days for nothing, so you charge something for that. What the client wants to pay or what you asked last time does not say whether the swap pays off.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'A time-and-materials contract with a ceiling above which you stop or agree more.' },
      kind: 'best',
      q: 'A hospital laboratory wants a study of its digital pathology workflow. Nobody can say whether it will take 20 or 55 days, but the finance director insists on a budget ceiling. Which contract form is best?',
      options: [
        'A fixed price for a first phase of 10 days, then time and materials with a not-to-exceed amount set from what you found',
        'A fixed price for the full 55 days of the upper estimate, so that the client has a certain bill and you carry the unknown',
        'A fixed price for 20 days, with any overrun absorbed by you if the estimate proves too low',
        'A day rate without a ceiling, so that the days you work get paid'
      ],
      answer: 'A fixed price for a first phase of 10 days, then time and materials with a not-to-exceed amount set from what you found',
      close: 'A fixed price for the full 55 days of the upper estimate, so that the client has a certain bill and you carry the unknown',
      why: 'With a range this wide, a flat price is a bet. A short fixed first phase, then time and materials against a ceiling based on what you learned, gives the finance director her ceiling without you carrying the whole unknown. A 55-day price is expensive, and wins only if she wants certainty above all.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Whether you do what you say, when you said it.' },
      kind: 'match',
      q: 'After your first month on a project, a manager gives you feedback in four remarks. Match each remark to the part of the trust equation it is about.',
      pairs: [
        [ '“The three interviews you promised for this week are done, and I got the notes at the end of each day, as you said.”', 'Reliability' ],
        [ '“You explained why the forecast is off every December, and your answers held up when my controller pushed back.”', 'Credibility' ],
        [ '“Can I ask you something I have not dared to ask my own team: do you think I am the right person to lead this?”', 'Intimacy' ],
        [ '“When I pointed out a gap in your analysis, you spent the meeting proving that you had seen it first.”', 'Self-orientation' ]
      ],
      why: 'The manager notices four things. You did what you promised: reliability. You knew what you were talking about, also under hard questions: credibility. They dare to ask you something they do not ask their team: intimacy. And you were busier being right than listening: self-orientation, and that lowers trust.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation' },
      kind: 'gap',
      q: 'Fill in the missing number.',
      text: 'The trust equation estimates how much a client trusts a consultant. A consultant scores 5 on credibility, 4 on reliability, 3 on intimacy and 2 on self-orientation: her score is 6. If her self-orientation becomes 4, her score is ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: 'Trust is the sum of the first three scores, divided by self-orientation. First (5 + 4 + 3) / 2 = 6, then 12 / 4 = 3. When self-orientation doubles, trust halves. So a client who notices that you mainly think of yourself can trust you much less, however good you are.'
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
      q: 'Three clients tell you what they want from you. Match each request to the role the client is asking you to take.',
      pairs: [
        [
          '“Our planner is on leave. Please build the schedule for the next four weeks; we will give you the rules.”',
          'Pair of hands'
        ],
        [ '“The board wants one recommendation from you on which of two sites to close. We will follow it.”', 'Expert role' ],
        [
          '“I want to find out with my team why returns keep rising. You bring the method, we bring the shop floor.”',
          'Collaborative role'
        ]
      ],
      why: 'A request to build to the client’s rules is a pair of hands: capacity, with the client in control. Asking for a recommendation to follow is the expert role. Working out a problem together, method from you and knowledge of the business from them, is the collaborative role.'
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
      q: 'Since an update a bakery chain’s ordering system has sent wrong quantities to its ovens. It must be solved before the weekend. Nobody at the chain knows how the system works; you do. Which way of advising is best here?',
      options: [
        'Collaborative: set up a working group with store managers and the IT team and build the solution together over several weeks',
        'Process consultant: ask the IT team to describe what they see and help them find the cause themselves',
        'Expert: take the problem, find the cause and deliver the fix yourself, and explain it afterwards',
        'Pair of hands: run the checks that the IT manager lists and leave the thinking to them'
      ],
      answer: 'Expert: take the problem, find the cause and deliver the fix yourself, and explain it afterwards',
      close: 'Collaborative: set up a working group with store managers and the IT team and build the solution together over several weeks',
      why: 'There is a rush and you are the one with the knowledge. Solving it yourself is then fastest, and afterwards you explain it, so the chain can do it itself. Building together wins when there are weeks to spare: they learn more. As a pair of hands you do what the IT manager says, who does not know the cause.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'A helper who helps the client see and solve his own problem (Schein).' },
      q: 'A hospital director asks you to look at why discharge takes so long. The ward nurses and the doctors describe the problem very differently. Which next step is best for a process consultant, who helps the client solve it themselves?',
      options: [
        'Study a week of discharge data on your own, and then present the director with your diagnosis of which group causes the delay',
        'Ask the nurses and the doctors to each draw the discharge steps as they see them, and compare the drawings together',
        'Send the director a benchmark of discharge times at comparable hospitals',
        'Offer to take over the discharge planning for a month, so that the wards can carry on with their own work undisturbed'
      ],
      answer: 'Ask the nurses and the doctors to each draw the discharge steps as they see them, and compare the drawings together',
      why: 'Let each group draw it themselves, and they see where their pictures differ. The problem is often there, and people carry out a solution they found themselves. With a diagnosis of your own or a comparison with other hospitals, you have the answer and they do not. Taking over the planning postpones the problem by a month.'
    },
    {
      id: 'b16',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Agreeing to everything without acting on it; a form of resistance that looks like support.' },
      q: 'Three weeks ago a finance director said about your advice: “Excellent, we agree with everything, let us start.” Since then nothing has changed and she answers your emails briefly. What is the best next step?',
      options: [
        'Send her a written reminder with the action list, the owners and the deadlines that were agreed in the meeting, and copy her assistant',
        'Present the benefits again, with more data on what waiting costs the hospital group',
        'Ask the CEO to remind the finance director of the actions that were agreed',
        'Ask for a short one-to-one and say: “We agreed on everything, but I see no change yet. What makes it hard to start?”'
      ],
      answer: 'Ask for a short one-to-one and say: “We agreed on everything, but I see no change yet. What makes it hard to start?”',
      why: 'Agreeing to everything and then changing nothing is nodding along, a form of resistance that looks like support. More logic or more pressure tends to make it worse. Name what you see in neutral words, ask what makes starting hard, and then let her answer.'
    },
    {
      id: 'b17',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'A real concern that goes away once you answer it.' },
      kind: 'all',
      q: 'You present an analysis of late deliveries to a logistics director. Which of these reactions are more likely resistance than a genuine objection? Select all that apply.',
      options: [
        'A dispatcher points out that the proposed cut-off time clashes with the last ferry to the island depot, and they are right',
        'The director asks for the same figures by weekday, then by customer, then by driver, while the conclusion does not change',
        'The finance controller says the saving is overstated because you counted overtime at the full rate, and she is right',
        'The director asks whether the new rule also applies to rush orders of the largest customer',
        'Shown the data, the director says: “That is a matter of attitude. If everyone wanted it, deliveries would be on time.”'
      ],
      answers: [
        'The director asks for the same figures by weekday, then by customer, then by driver, while the conclusion does not change',
        'Shown the data, the director says: “That is a matter of attitude. If everyone wanted it, deliveries would be on time.”'
      ],
      why: 'A genuine objection goes away once you answer it, and these come with a fact you can check: a ferry time, an overtime rate, a rule for rush orders. Asking for ever more cuts of data that cannot change the conclusion, and moralising about people, are forms of resistance. They return in another shape.'
    },
    {
      id: 'b18',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'A changing problem with many causes and no single fix (Schein).' },
      kind: 'all',
      q: 'Some client problems are a puzzle: the question is fixed and research will find the answer. Others are a mess: things keep shifting and people see the problem differently. Which of these are a mess? Select all that apply.',
      lintOk: 'a hard question that data can settle, so a puzzle; the forecast model is a new case for the difference',
      options: [
        'Why one packaging machine on a single line overheats in the afternoons, when sensor logs exist and one fault is suspected',
        'Merging the customer desks of two utilities, while systems, targets and managers keep changing and nobody agrees what success is',
        'Cutting a 12-step approval chain down to the steps the law actually requires, with the legal text at hand',
        'A university that wants “a better student experience”, while departments, funding rules and student expectations keep shifting',
        'Whether the forecast model underestimates winter demand, which you can test on the data of the last five winters'
      ],
      answers: [
        'Merging the customer desks of two utilities, while systems, targets and managers keep changing and nobody agrees what success is',
        'A university that wants “a better student experience”, while departments, funding rules and student expectations keep shifting'
      ],
      why: 'A puzzle has a bounded question and an answer you can test: a suspected fault, a legal minimum, a model checked on past data. A mess keeps changing, has many causes and no agreed definition of success, as with a merger of two desks or a vague wish for a better student experience.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: {
        lesson: 'pm.consult.humble',
        quote: 'A small step taken together, after which you watch the effect and decide the next one.'
      },
      q: 'The operations director of a retail chain asks you for a plan to “fix morale and performance in the stores”. Results vary by region, managers keep changing and nobody agrees what the problem actually is. Which proposal is best?',
      options: [
        'A programme of six months in four phases, with the plan fixed up front so that the COO can see the end state',
        'A survey of the 4,000 employees first, so that the diagnosis rests on complete, reliable data from the stores before anything is changed',
        'Two weeks in three very different stores, then one small trial that you choose together, and a review of what it did',
        'A leadership workshop to agree the target culture, followed by a rollout of the workshop results across the whole chain'
      ],
      answer: 'Two weeks in three very different stores, then one small trial that you choose together, and a review of what it did',
      why: 'Nobody knows what the problem is and everything keeps changing. A big plan is then a gamble. In three stores you see what is going on, and one small trial shows what helps; then you choose the next step. A survey of thousands of people takes long and mainly gives opinions, and a workshop skips the searching.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'build a personal level 2 relationship, ask humbly and take small adaptive moves' },
      q: 'You have built a warm, personal relationship with the CEO of a client. Now your analysis shows that their flagship project will miss its target by a wide margin. Which approach is best?',
      options: [
        'Tell them privately and plainly, with the facts, using the trust you have built, and then discuss what to do',
        'Put it in the next steering group report, with the full table of figures, and let the numbers speak for themselves in the meeting',
        'Hint at it in a casual chat about their project first, so that they can reach the conclusion on their own and keep their face',
        'Ask a colleague to bring the message, because you are too close to them to be objective'
      ],
      answer: 'Tell them privately and plainly, with the facts, using the trust you have built, and then discuss what to do',
      why: 'Because they trust you, they can hear this from you. In private they can be shocked and ask questions. In the steering group they lose face, and then the trust is gone. They may not understand a hint, and sending a colleague feels like walking away at the moment they need you.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Telling the client in writing, in advance, about any link that could affect your advice.' },
      kind: 'all',
      q: 'You advise a manufacturer on which of four suppliers to choose for a new packaging line. Which of these must you disclose to the client in writing before you give your advice? Select all that apply.',
      options: [
        'Your sister owns 30% of one of the four suppliers',
        'Until two years ago you were employed by one of the four suppliers',
        'You attended a public webinar hosted by one of the four suppliers',
        'Your firm holds shares in the parent company of one of the four suppliers',
        'You and the client’s purchasing manager studied at the same university'
      ],
      answers: [
        'Your sister owns 30% of one of the four suppliers',
        'Until two years ago you were employed by one of the four suppliers',
        'Your firm holds shares in the parent company of one of the four suppliers'
      ],
      why: 'Disclose any link that could bend your advice, or that the client would want to know about when weighing it: family ownership, a former employer and your firm’s shares in a supplier’s parent. A public webinar or a shared university gives you no stake in a supplier’s success.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Keeping what you learn at one client away from others: no names, numbers or documents.' },
      kind: 'mc',
      q: 'You finished a successful project at a cement works. A manager at the only other cement works in the country asks what you did there. What do you do?',
      options: [
        'Talk about what typically works and what goes wrong, with no figures or details of that works, and ask the first client before saying more',
        'Describe the project without the client’s name, but with the exact savings figures and the year it was carried out, since the name is what matters',
        'Tell them openly, since the project is finished and they are not your client',
        'Decline to talk about any earlier project, even in general terms'
      ],
      answer: 'Talk about what typically works and what goes wrong, with no figures or details of that works, and ask the first client before saying more',
      why: 'What you learn at one client stays there. With only two cement works in the country, even an unnamed project with figures is easy to recognise. General lessons are fine; anything more needs the first client’s permission.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Asking for and keeping only the data your question needs.' },
      kind: 'all',
      q: 'A parcel company wants you to find out why home deliveries are late. It offers you two years of GPS history per driver, with names and home addresses. Which data requests fit the question? Select all that apply.',
      options: [
        'Delay per day and depot over the last six months, from the depot’s planning system',
        'The full GPS history of the drivers, in case another question comes up',
        'Planned and actual arrival time per route, with the drivers replaced by codes',
        'The drivers’ home addresses, to see how far they drive to the depot',
        'The names of the drivers with the most late stops, to talk to them'
      ],
      answers: [
        'Delay per day and depot over the last six months, from the depot’s planning system',
        'Planned and actual arrival time per route, with the drivers replaced by codes'
      ],
      why: 'Ask only for what you need to answer the question. Delay per depot, or planned and real times per route, show you where and when it goes wrong. No names are needed for that. Home addresses, names and everything ‘just in case’ affect people’s privacy and get you no further.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'The agreement the GDPR requires when you process personal data on the client’s behalf.' },
      kind: 'all',
      q: 'For which of these tasks do you need a processor agreement with the client, because you handle personal data on its behalf? Select all that apply.',
      options: [
        'Analysing sickness absence per named employee for a retailer',
        'Reading the temperature logs of a cold store, with no link to any person',
        'Going through customer complaint emails that contain names and phone numbers',
        'Counting pallets per warehouse zone from the stock system, without any names',
        'Reviewing the published annual report of a competitor of the client'
      ],
      answers: [
        'Analysing sickness absence per named employee for a retailer',
        'Going through customer complaint emails that contain names and phone numbers'
      ],
      why: 'A processor agreement is needed when you process information about identifiable people on the client’s behalf: absence per named employee, and customers’ names and phone numbers in complaints. Temperature logs, pallet counts without names and a published report contain no personal data.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Replacing names with codes so people can’t be identified directly.' },
      q: 'Your project has ended. On your laptop are the client’s stop logs, pseudonymised with codes. The agreement says to delete data at the end, but you would like to keep them to test a forecasting model for another client. What is the best action?',
      options: [
        'Delete them as agreed, and ask the client in writing if you want to keep anything',
        'Keep them, since pseudonymised data is no longer personal data',
        'Keep them in an encrypted folder in your own cloud storage, where you hold the key',
        'Pass them on to the other client without the codes, so that it can compare its own stops with them'
      ],
      answer: 'Delete them as agreed, and ask the client in writing if you want to keep anything',
      why: 'The agreement says where data lives and when it goes, and what you learn at one client stays there. Pseudonymised data can still be traced back to people, and a private cloud is not where the agreement lets the data live. If you want to keep or reuse anything, ask the client in writing first.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'best',
      q: 'A director asks you to interview 30 planners about their workload. In confidence the director says the plan will cut ten jobs. You are to tell the planners that it is about “working better”. Which response is best?',
      options: [
        'Run the interviews as asked and use the director’s wording, so that you do not break the director’s confidence or trust in you',
        'Refuse the assignment, because the planners may not know what the interviews are really for',
        'Run them only if the director either tells the planners beforehand what the plan may mean for jobs, or holds the interviews until the director can',
        'Run the interviews with the director’s wording, but quietly tell a planner you trust what the plan will probably mean for the team'
      ],
      answer: 'Run them only if the director either tells the planners beforehand what the plan may mean for jobs, or holds the interviews until the director can',
      close: 'Refuse the assignment, because the planners may not know what the interviews are really for',
      why: 'With the director’s sentence you mislead the planners about something that may cost them their job. If you tell them secretly, you break the director’s trust. So you offer a choice: the director tells them, or the interviews wait. Refusing wins if the director wants neither.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'all',
      q: 'Sometimes two things that are both good clash, and sometimes one choice is simply wrong. In which of these situations do two good values clash? Select all that apply.',
      options: [
        'The sponsor asks you to remove the three worst-scoring departments from a chart before it goes to the board, so that the message stays clear',
        'A team lead tells you in confidence that she wants to leave, and later the sponsor asks you whether any key people are about to go',
        'You are asked to invoice five days that were not worked, so that the work stays within the client’s budget line for this quarter',
        'The rota that saves the most clashes with school hours for 15 operators; a gentler one saves a third less. The sponsor asks which you recommend'
      ],
      answers: [
        'A team lead tells you in confidence that she wants to leave, and later the sponsor asks you whether any key people are about to go',
        'The rota that saves the most clashes with school hours for 15 operators; a gentler one saves a third less. The sponsor asks which you recommend'
      ],
      why: 'With the team lead you want to keep her secret and also be honest with the sponsor. With the rota, money and the operators’ families both matter. There you have to weigh things up. The other two are not a trade-off: leaving out bad figures misleads the board, and charging days that were not worked is fraud.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Ending your part in an assignment because you can’t stand behind what is asked.' },
      q: 'Your final report says a new shift plan missed its target at three of the four pilot sites. The sponsor asks you to write “missed at most sites” in the summary. The table per site stays in the report. What is the best response?',
      options: [
        'Withdraw: once the sponsor touches your sentences, the report is no longer your own',
        'Agree: it still says that the target was mostly missed, and the table gives the rest',
        'Agree and take out the table, so that the summary and the appendix fit together',
        'Refuse and say you will stop working on the report unless “three of the four” stays'
      ],
      answer: 'Agree: it still says that the target was mostly missed, and the table gives the rest',
      why: 'Three of the four is most of them. So the bad outcome is still there, and anyone who wants the detail looks at the table. Save an ultimatum for a change that misleads the reader, such as “missed at some sites”. Taking out the table would do that: then the precise result can no longer be found anywhere.'
    },
    {
      id: 'b29',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'No public fight, no stories at the next networking event.' },
      q: 'You withdrew from an assignment after a disagreement over a report. Months later, a journalist writing about the consulting trade asks why you left that assignment. What is the best answer?',
      options: [
        'A short version of what happened with the names left out, since a reader cannot tell which client it was about',
        'That you do not discuss a former client’s affairs, and that the assignment was not the right fit in the end',
        'The full story, because you have left the assignment and are no longer bound by it, and the facts are on your side',
        'The story off the record, after they have promised that it will not be printed'
      ],
      answer: 'That you do not discuss a former client’s affairs, and that the assignment was not the right fit in the end',
      why: 'Confidentiality continues after you leave. Even without names, readers can often tell who is meant, and “off the record” protects nothing once you have said it. A short, neutral answer keeps your name and the client’s information safe.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.' },
      kind: 'best',
      q: 'A sponsor wants your name under a growth forecast for a lender. By your data the forecast is about 30% too high. Today he does not want to change anything. What is the best next step?',
      options: [
        'Withdraw today with a short letter, because you cannot stand behind the forecast and you do not want your name linked to it',
        'Ask their CFO to overrule them, since a lender is involved',
        'Meet them alone, show your data, offer a version of the forecast you can sign, and put your concern in a short note',
        'Sign with a footnote saying that your own estimate is lower, and leave it to the lender to read the footnote'
      ],
      answer: 'Meet them alone, show your data, offer a version of the forecast you can sign, and put your concern in a short note',
      close: 'Withdraw today with a short letter, because you cannot stand behind the forecast and you do not want your name linked to it',
      why: 'If your name stands under it, the lender trusts a number that you do not support. Talk to the sponsor first and give him a version you can sign. If he rejects that, stepping down is the best step. A footnote is easily missed, and bringing in his CFO feels like betrayal.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'A problem close to the one you solved, which you saw while doing the work.' },
      kind: 'all',
      q: 'During a project to cut changeover time at a dairy, you notice that the cold-store stock records are often wrong. That is outside your scope. Which of these are sound ways to bring it up? Select all that apply.',
      options: [
        'At the close-out meeting, in two sentences with what you saw, asking whether they want to talk about it',
        'Midway through the project, press the sponsor to widen the scope so that you can fix it too',
        'In your final report, in a short section of other observations, with the evidence',
        'Again and again in the weekly meetings, until the sponsor agrees to a second project',
        'Check the records yourself on a few evenings and hand over the findings as a free extra'
      ],
      answers: [
        'At the close-out meeting, in two sentences with what you saw, asking whether they want to talk about it',
        'In your final report, in a short section of other observations, with the evidence'
      ],
      why: 'You saw the problem during your work, so it is honest and useful to report it. Do so once, at a moment when the client looks ahead, and let them choose. If you keep coming back to it or want more work halfway, it looks like selling. Doing it for free gives your time away without being asked.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Unpaid contact after a project to check the result holds, without a pitch.' },
      q: 'Four months after you finished a project, the client’s finance controller e-mails you: could you “quickly” rebuild the savings tracker for two new production lines? You estimate it would take four days. What is the best way to handle it?',
      options: [
        'Build it over a few evenings and send it as a thank-you for a good relationship',
        'Give her half an hour of pointers by phone, and offer to build it properly as a short paid job',
        'Send a quote for four days at your usual day rate the same day, without first asking what she needs',
        'Explain that you do not take on work once a project has been closed'
      ],
      answer: 'Give her half an hour of pointers by phone, and offer to build it properly as a short paid job',
      why: 'Helping for half an hour costs little and keeps the relationship good. Four days for free teaches her that your time costs nothing. Sending a quote at once is too quick: she may need only a small part, and you only know that once you talk. Refusing is not needed, because a new job is perfectly fine.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The days a client pays for, usually 120–140 a year for an independent.' },
      q: 'You are a self-employed consultant and want €175,000 in revenue this year, at €1,400 a day. You have about 210 working days, but selling, admin and learning take 40% of them. Can you reach that target?',
      options: [
        'It is easy: the 210 days available leave plenty of room for the 125 billable days that you need',
        'It is not possible: just 40% of the 210 days is left to bill, which is 84 days, far too few',
        'It is not possible: at €1,400 a day you would need 175 billable days, and you have fewer than that',
        'It is just possible, with no slack: you need 125 billable days and can bill about 126 of them'
      ],
      answer: 'It is just possible, with no slack: you need 125 billable days and can bill about 126 of them',
      why: 'With 40% non-billable, 60% of 210 days is left: about 126 billable days. €175,000 divided by €1,400 is 125 days, which is just within your capacity, with no room for sickness, a late start or a quiet month. So the plan needs a higher rate, a lower target or more days.'
    },
    {
      id: 'b34',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'A one-page story of a project with numbers before and after, used with permission.' },
      q: 'You want to put a short case on your website about an earlier project in a warehouse, and the client agrees to it. Which text is the strongest?',
      options: [
        'Order picking at a 250-person warehouse: 4.8 to 3.1 minutes per order in five months by regrouping pick zones; “it stuck”, says the operations director',
        'Ran 14 workshops with 120 employees over a year, and handed the management team a 60-page report with 35 recommendations at the end',
        'Cut warehouse costs by a double-digit percentage at a leading retailer, to the great satisfaction of its whole management team',
        'Order picking at a 250-person warehouse now takes 3.1 minutes per order, the best in the group, since we introduced our own five-step method there in the spring'
      ],
      answer: 'Order picking at a 250-person warehouse: 4.8 to 3.1 minutes per order in five months by regrouping pick zones; “it stuck”, says the operations director',
      why: 'A strong case gives the situation and the result in numbers, before and after, what you did, and a sentence from the client. Activity figures say what you did, not what changed; a claim without a starting point cannot be checked; and an end figure alone, without a before or a client’s word, proves little.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The share of your proposals that turn into work, such as one in three.' },
      q: 'It is March. You have four proposals out and are not writing new ones. On average you win one in four. To stay fully booked you need a new project to start every month. What is the best conclusion?',
      options: [
        'Four proposals cover the next four months, so there is no need to write more now',
        'Wait for the four answers before you decide whether to write more proposals, so that no time goes into proposals you may not need',
        'Expect about one win, so a gap is likely around a quarter from now unless you write more proposals now',
        'Raise your day rate on the open proposals, so that the one you win pays for the empty months as well'
      ],
      answer: 'Expect about one win, so a gap is likely around a quarter from now unless you write more proposals now',
      why: 'If you win one in four, four proposals bring about one project, not four. Too few proposals now show up as empty months about a quarter later. So write now: waiting costs weeks, and at a higher rate you win even fewer.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'A claim about a problem that people could disagree with.' },
      kind: 'all',
      q: 'You are choosing titles for articles. Which of these state a point of view that clients could dispute? Select all that apply.',
      lintOk: 'a title that sounds like an opinion and that nobody can disagree with, which is the mistake the lesson warns about',
      options: [
        'Waiting times fall faster when the discharge planner reports to the ward, not to the bed office',
        'Why operational excellence matters more than ever in a sector under pressure',
        'Five trends in warehouse automation that a plant manager should know about in 2027',
        'Most safety stock is held to cover forecast politics, not demand variation',
        'What we learned from twenty years of improvement projects in industry and healthcare',
        'Stop reporting average lead time: it hides the orders that hurt your customer'
      ],
      answers: [
        'Waiting times fall faster when the discharge planner reports to the ward, not to the bed office',
        'Most safety stock is held to cover forecast politics, not demand variation',
        'Stop reporting average lead time: it hides the orders that hurt your customer'
      ],
      why: 'A point of view says something that people could disagree with, and could be wrong about. A general topic, a list of trends and a summary of your career give readers no position to accept or reject.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'built on your own anonymised cases and budgeted as time' },
      kind: 'all',
      q: 'You want to write an article about a project at a regional bus operator, the only one in its province with an electric depot. Which details in your draft would still make the client recognisable, even with its name left out? Select all that apply.',
      lintOk: 'the cause feels like the most private detail, but it points to nobody; the break rosters belong to the case',
      options: [
        'That it is the sole operator in its province with an electric depot',
        'That late departures fell by about a third in five months',
        'The name of the town where the depot stands',
        'That the main cause was the way break rosters were built',
        'The exact fleet size, 143 buses, and the date the depot opened'
      ],
      answers: [
        'That it is the sole operator in its province with an electric depot',
        'The name of the town where the depot stands',
        'The exact fleet size, 143 buses, and the date the depot opened'
      ],
      why: 'In a small group, a detail such as the only electric depot, the town or an exact fleet size makes a client recognisable without its name. The pattern you found and the size of the effect point to nobody. Remove what identifies the client, and ask it to read the text before it goes out.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Giving your ideas away freely, because clients hire you to apply them.' },
      q: 'A prospect says: “Why would I pay you for the assessment template? You give it away in your article.” What is the best reply?',
      options: [
        'You are right, I will take the template out of the article and offer it to clients',
        'The template in the article is a simplified version; the complete template is part of the paid method I use with clients',
        'The article is marketing, and the real value of my work lies in methods that I do not publish',
        'The template is the easy part; the work is filling it with your own data and getting your people to act on it'
      ],
      answer: 'The template is the easy part; the work is filling it with your own data and getting your people to act on it',
      why: 'A reader can use the model for free, but must still find the right figures and get people on board. That is what they pay you for. Say so honestly. If you pretend the real model is secret, you make your own article hard to believe, and if you remove it, nobody sees any more what you can do.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Known, repeatable problems where the client buys efficiency (Maister).' },
      kind: 'match',
      q: 'Three clients are looking for a consultant. What kind of work is each client buying?',
      pairs: [
        [
          'A utility must comply with new rules that nobody in the sector has applied yet, and wants someone to work out how',
          'Brains work'
        ],
        [ 'A manufacturer wants an adviser who has led three similar plant moves to guide its own', 'Grey-hair work' ],
        [ 'A retailer wants a standard stock-count audit done at the lowest possible cost per store', 'Procedure work' ]
      ],
      why: 'A new problem where the client pays for fresh thinking is brains work. A problem seen before, where experience is what is bought, is grey-hair work. Known, repeatable work where the client buys efficiency is procedure work, and prices tend to fall as work drifts that way.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'The share of your revenue that comes from your biggest client.' },
      q: 'You are a self-employed consultant with a yearly revenue of €210,000. Your biggest client pays €84,000 of it and your second client €60,000. What is the best conclusion about how much you depend on clients?',
      options: [
        'It is fine: the usual warning level is half of your revenue, and at 40% you are comfortably below that level of concern',
        'The threshold is that two clients together pass half of your revenue, and here they do, at 69%, so you must cut back at once',
        'It is a legal problem: above 25% the tax authority treats you as an employee',
        'At 40% you are above the one-third rule of thumb, so start bringing it down, because it makes saying no harder'
      ],
      answer: 'At 40% you are above the one-third rule of thumb, so start bringing it down, because it makes saying no harder',
      why: 'One client pays 84 of the 210, so 40%. If that client leaves, you lose almost half of your income in one go. That makes you less likely to contradict them, and that is just what they hire you for. The one-third rule of thumb looks at your biggest client, not at two clients together, and is not a law.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Ask early how the choice will be made, and by whom.' },
      kind: 'mc',
      q: 'A hospital’s procurement team has invited three firms to quote for a lean project, with a price table and a three-page limit. Before you write, which step is most useful?',
      options: [
        'Ask what the other two firms charge per day, so that you can stay just below them and win on price',
        'Ask who will score the quotes and on what, and whether you may take the sponsor through your outline',
        'Use the three pages for your method and models, since procurement will look at the approach before it looks at the price',
        'Offer a discount up front, so that procurement can see that your price is already sharp'
      ],
      answer: 'Ask who will score the quotes and on what, and whether you may take the sponsor through your outline',
      why: 'Purchasing departments often compare quotes on price alone, so find out before you write how the choice is made and by whom. Then the three pages can answer what the deciders look at, and the sponsor can carry your outline into the room. Rivals’ rates, a method-heavy document and an upfront discount do nothing for that.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'A situation where your own gain could bend the advice you give.' },
      q: 'A client asks you whether it should extend its contract with an IT supplier. Your own firm earns a fee from that same supplier for an unrelated project. What is the best way to handle this?',
      options: [
        'Give the advice that the data supports and mention nothing, since the other project has no bearing on this question',
        'Advise against the extension, so that nobody can say you favour the supplier',
        'Tell the client in writing about your firm’s project for the supplier before you advise, then give your advice with the reasoning',
        'Decline to advise the client on the extension, since your firm earns from the supplier and the client could not be sure of your motives'
      ],
      answer: 'Tell the client in writing about your firm’s project for the supplier before you advise, then give your advice with the reasoning',
      why: 'If the client hears later that your firm earns from the supplier, they will no longer believe your advice, even if it was right. So say it beforehand, and they can weigh it themselves. Advising against the supplier on purpose is just as coloured. Refusing is needed only if the tie is so big that you cannot judge fairly.'
    }
  ],
};
