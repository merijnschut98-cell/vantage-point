// Test bank perf.behaviour (English), DRAFT: not wired into the app. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'People do their jobs and follow what management seems to care about.'
      },
      q: 'A hotel has started counting rooms cleaned per shift. Room attendant Fatou no longer reports broken lamps. Her boss thinks she is playing the count. What do you say?',
      options: [
        '“She is playing with the number. Take it up with her privately, soon.”',
        '“She has had too little explanation of how the count works.”',
        '“She is doing what now seems to count. Reporting is outside the count.”',
        '“The count cannot be the cause, because it is not about lamps.”'
      ],
      answer: '“She is doing what now seems to count. Reporting is outside the count.”',
      why: 'The day got no longer, so Fatou picks what visibly counts. That is not cheating. Precisely because lamps are not in the count, reporting can fade.'
    },
    {
      id: 'b2',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'That a number without money pulls attention too is plausible, but less well proven.'
      },
      q: 'The boss of a laundry asks: “Is it proven that a number with no money on it changes behaviour too?” What is the honest answer?',
      options: [
        '“It is plausible. The strongest research is on work with money on it.”',
        '“Yes, much research shows it just as firmly as it does for money.”',
        '“No, without money little changes in what people actually do.”',
        '“No, a number has no effect until a penalty hangs on it.”'
      ],
      answer: '“It is plausible. The strongest research is on work with money on it.”',
      why: 'It can happen, but it need not. The strongest research is about work where money hangs on a result; without money the evidence is weaker.'
    },
    {
      id: 'b3',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'If you can do without it, fine. If you cannot, agree how you will keep an eye on it.'
      },
      q: 'A print shop is going to count print orders per day. What may be left undone is sorting the old proofs. The boss says: “That can easily wait a month.” What do you advise?',
      options: [
        'First bring in a second number for the old proofs',
        'Put off the counting until the old proofs have been sorted',
        'Ask the printers to keep the proofs in order in between',
        'Just start: if you can do without this, that is fine'
      ],
      answer: 'Just start: if you can do without this, that is fine',
      why: 'You ask beforehand what will get less time, and here it can be missed. Then you need not set anything against it.'
    },
    {
      id: 'b4',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'You walk along for a morning and also see what gets less time.'
      },
      q: 'A plant nursery has been counting potted cuttings per hour for three weeks, and the figure is up. You want to know what now gets less time. What do you do?',
      options: [
        'Put the number of pots per worker side by side and compare',
        'Walk along for a morning and see what is now left undone',
        'Ask the boss whether the rise is big enough for him',
        'Wait until a customer comes to complain about sick plants'
      ],
      answer: 'Walk along for a morning and see what is now left undone',
      why: 'What gets less time is not in the count. You see it by looking yourself. Comparing pots only tells you about the counted work.'
    },
    {
      id: 'b5',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'cherry-picking, doing the easy jobs to hit a count and leaving the hard ones'
      },
      q: 'A housing association wants 90% of repairs done within ten days. After a month it is 93%, yet tenants complain more. Fitters do the quick jobs first to meet the deadline. Which extra number shows what is left waiting?',
      options: [
        'The number of repair requests coming in per month',
        'The age of the oldest repair that is still open',
        'The average cost of a repair in that same month',
        'The share of repairs finished in a single visit'
      ],
      answer: 'The age of the oldest repair that is still open',
      why: 'When the quick jobs go first, the awkward ones keep waiting. The age of the oldest open repair makes them visible. What comes in and what it costs say nothing about waiting; done in one visit is about the work that was done.'
    },
    {
      id: 'b6',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'A perverse incentive is a reward that encourages the opposite of what you wanted.'
      },
      q: 'A hospital rewards wards for each patient who goes home before 10:00, to get better care and patient flow. Which finding points most strongly to a perverse incentive?',
      options: [
        'The number of discharges before 10:00 rose by a third',
        'Wards ask for the reward to be given at weekends too',
        'The number for average length of stay fell by half a day',
        'More patients are back on the ward again within a week'
      ],
      answer: 'More patients are back on the ward again within a week',
      why: 'A perverse incentive encourages the opposite of what you wanted. Patients who come back soon point to worse care. More early discharges shows that the reward works, and a shorter stay could be good or bad.'
    },
    {
      id: 'b7',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'Watch too for a pile-up just above the threshold, the line between red and green.'
      },
      chart: 'perf.behaviour.test.chats',
      q: 'A help desk has to answer 80% of chats in time each day. The chart counts the days per score over half a year. What do you say to the team leader?',
      options: [
        '“This is a warning sign. Ask how the crew gets to the 80.”',
        '“This proves the number is being faked. Report it to the owner.”',
        '“Most days reach the 80, so the crew is simply doing well.”',
        '“Move the threshold to 82 and that tall column will vanish.”'
      ],
      answer: '“This is a warning sign. Ask how the crew gets to the 80.”',
      why: 'There is hardly anything just below the threshold and a great deal on it: that points to steering on the line. It is not proof yet, so you ask without blame how the score comes about.'
    },
    {
      id: 'b8',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'change the measure and put a second number beside it that shows the side effect'
      },
      chart: 'perf.behaviour.test.returns',
      q: 'Four crews got a bonus on jobs per day in week 7, and that figure rose for all four. At which crew does the second number show a possible side effect of the bonus?',
      options: [ 'A', 'B', 'C', 'D' ],
      answer: 'C',
      why: 'At C return visits climb from week 7 on: more jobs, but more often going back. A was high already and stayed level, B falls, and the spike at D came before the bonus.'
    },
    {
      id: 'b9',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'Thank people for the count instead of punishing it.'
      },
      q: 'A builder wants foremen to report faults they find themselves at once. The director proposes a quarterly bonus for the site with the fewest reports. Which reaction fits best?',
      options: [
        '“Compare per 1,000 hours worked, and then the bonus is fair.”',
        '“Good idea, then foremen will watch their own work more closely.”',
        '“No bonus on few reports. Thank people and learn from the faults.”',
        '“No bonus, but a league table, so that sites can compare.”'
      ],
      answer: '“No bonus on few reports. Thank people and learn from the faults.”',
      why: 'A bonus for the fewest reports rewards silence, and then you lose what you could have learned. Comparing per hour leaves that incentive in place, and a league table turns reporting into a contest.'
    },
    {
      id: 'b10',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'the more a number is used for important decisions, the more it is open to corruption pressures'
      },
      q: 'A software firm uses the number of open bugs per developer in the half-year review. After three months it has halved, but customers see the same faults return. What does this most likely show?',
      options: [
        'Faults get fixed faster and the customer reports lag behind',
        'The number falls under pressure: bugs get closed without a fix',
        'The bug count runs ahead, so complaints will fall next quarter',
        'The developers lack training in how to repair faults properly'
      ],
      answer: 'The number falls under pressure: bugs get closed without a fix',
      why: 'When a review hangs on a number, it gets tempting to close bugs that are not solved. The number moves and the work behind it suffers. Faster fixing would lower the complaints too.'
    },
    {
      id: 'b11',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'and the more it distorts the very work it was meant to monitor'
      },
      kind: 'best',
      q: 'A school board gives teachers extra pay by the pass rate. It rises from 78% to 91%. What is the best evidence that the work itself got worse too?',
      options: [
        'Teachers say they give less time to topics outside the exam',
        'On an independent test of the whole subject they score higher',
        'The exam turned out a bit easier across the country this year',
        'On an independent test of the whole subject pupils score lower'
      ],
      answer: 'On an independent test of the whole subject pupils score lower',
      close: 'Teachers say they give less time to topics outside the exam',
      why: 'Campbell predicts that the work itself gets distorted too. Lower scores on the whole subject show that pupils learned less while the number rose. What teachers say points the same way, but does not yet show what it does to pupils.'
    },
    {
      id: 'b12',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'So ask what happens when someone reports something.'
      },
      chart: 'perf.behaviour.test.buses',
      q: 'A bus company now ranks drivers by the number of defects they report, the fewest on top. The garage boss shows you these figures. What do you say?',
      options: [
        '“There may be less reporting. Ask what a report now costs.”',
        '“The buses are probably better: there are fewer defects.”',
        '“The garage may be repairing worse. Start with the mechanics.”',
        '“A bonus for drivers who keep reporting may help here.”'
      ],
      answer: '“There may be less reporting. Ask what a report now costs.”',
      why: 'Fewer reports and more breakdowns together point to silence more than to better buses. The ranking makes reporting costly, so that is what you ask about. A bonus on reports turns it into a new contest.'
    },
    {
      id: 'b13',
      topic: 'target',
      level: 4,
      source: {
        lesson: 'perf.behaviour.redesign',
        quote: 'Make it something you can observe, known beforehand'
      },
      q: 'A linen rental firm is going to trial counting folded sets per hour, per crew. The fear is that stains get missed. Which stop rule can you best use?',
      options: [
        'If the team leader feels that stains are being missed, he stops it',
        'If more than 1 set in 20 comes back stained, the team leader stops it',
        'If the number of sets per hour is still too low after six weeks, he stops it',
        'After six weeks crew and leader look together at whether to go on'
      ],
      answer: 'If more than 1 set in 20 comes back stained, the team leader stops it',
      why: 'A stop rule names something you can observe, known beforehand, and who decides. A feeling can be argued over afterwards, a low count does not guard against stains, and the fixed date is the end date.'
    },
    {
      id: 'b14',
      topic: 'target',
      level: 4,
      source: {
        lesson: 'perf.behaviour.redesign',
        quote: 'Ask them before the start. They know the back doors you do not see'
      },
      kind: 'order',
      q: 'A cheese maker wants cheeses turned per hour on the board. You may guide the introduction. Put the steps in order.',
      items: [
        'Ask the cheese makers how the number could be got round',
        'Choose what to set against the worst ways round',
        'Put the plan on one page and let the crew argue back',
        'Run the trial with one crew up to the end date',
        'Choose together: keep, change or stop'
      ],
      why: 'The ways round decide what you put beside the number. That goes on the page, which the crew can challenge before the start. Only after the trial is there something to choose.'
    },
    {
      id: 'b15',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'With the fine it looked like an extra service with a price: you pay and it is allowed.'
      },
      q: 'A builder now charges €2 a day for tools brought back late. Which remark by a carpenter shows that the fine has started to feel like a price?',
      options: [
        '“Then I’ll bring it back on time, I’m not wasting money on that.”',
        '“What nonsense, I’ll stop putting tools on the list now.”',
        '“Fine, I’ll pay the two euros and keep the drill another day.”',
        '“Oh, that costs money now? Nobody had told me that yet.”'
      ],
      answer: '“Fine, I’ll pay the two euros and keep the drill another day.”',
      why: 'Whoever pays to keep something longer sees being late as a service he may buy. Bringing it on time is the hoped-for effect; the other two are resistance or not knowing.'
    },
    {
      id: 'b16',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'About half of that came from more able people joining and staying.'
      },
      q: 'A client read about the windscreen company: “Piece rate gave 44% more. So my present crew will soon do 44% more.” What do you say?',
      options: [
        '“Don’t count on it: about half came from different people.”',
        '“That holds, as long as you pick work that is easy to count.”',
        '“Count on more, as money works harder with a settled crew.”',
        '“That figure says nothing, as piece rate lowers quality.”'
      ],
      answer: '“Don’t count on it: about half came from different people.”',
      why: 'In that study about half of the rise came from more able people joining and staying. With the same crew you cannot expect that part.'
    },
    {
      id: 'b17',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'Whether the employer may collect money is a question for HR, the personnel department.'
      },
      q: 'A team leader wants latecomers at the morning stand-up to put a euro in a jar. He asks you whether that is allowed. What do you answer?',
      options: [
        '“Yes, for such a small sum you can decide that yourself.”',
        '“No, a fine backfires, so do not even start on it.”',
        '“If the crew agrees to the fine, you need not check anything.”',
        '“HR knows that. Ask them before you announce it.”'
      ],
      answer: '“HR knows that. Ask them before you announce it.”',
      why: 'Whether an employer may collect money is not for you or the team leader to say, not for a small sum and not when the crew joins in. HR knows what is allowed.'
    },
    {
      id: 'b18',
      topic: 'reward',
      level: 2,
      source: { lesson: 'perf.behaviour.bonusread', quote: 'For a crew well above it, it does not.' },
      q: 'An installation crew gets a fixed sum for 40 meters fitted in a month, all or nothing. On the 24th they stand at 46. What does the scheme still do now?',
      options: [
        'A lot: the crew wants to end the month as high as it can',
        'Little: one more meter brings no extra money this month',
        'Nothing gets done, as the crew will stop for the rest of the month',
        'It now makes the crew pick the quickest jobs first'
      ],
      answer: 'Little: one more meter brings no extra money this month',
      why: 'Above an all-or-nothing limit one more meter adds nothing to the money. That does not mean people stop working; only the scheme no longer pushes.'
    },
    {
      id: 'b19',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Ask the people themselves: “What decides this number in an ordinary week?”'
      },
      kind: 'best',
      q: 'A bakery pays the night crew a bonus if shops get their bread in time. A carrier delivers it. What is your best first step?',
      options: [
        'Ask the manager whether the crew can steer the delivery time',
        'Suggest that the manager raises the sum as a stronger push',
        'Ask the carrier whether it wants to share in the bonus too',
        'Ask the bakers what decides delivery time in an ordinary week'
      ],
      answer: 'Ask the bakers what decides delivery time in an ordinary week',
      close: 'Ask the manager whether the crew can steer the delivery time',
      why: 'First you hear what the bakers themselves can steer, such as having the load ready on time. If it turns out to come mostly from outside, you tell the manager. Asking the manager makes sense, but the bakers know better what decides the time.'
    },
    {
      id: 'b20',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'This follows from the rule itself. What people really do, you have to check on the floor.'
      },
      q: 'You predicted that a brewery crew just under the limit would push awkward kegs into next month. The manager says: “So they already do. I’ll have it out with them.” What do you say?',
      options: [
        '“It is a hunch from the rule. Let’s go and look first.”',
        '“Do it quickly, then it stops before the month is over.”',
        '“Take it up with one person first, that hurts people less.”',
        '“Wait until the quarter ends and you’ll see it in the figures.”'
      ],
      answer: '“It is a hunch from the rule. Let’s go and look first.”',
      why: 'Your prediction comes from the scheme, not from the floor. Confronting someone about something you have not seen is unfair. First you look at what really happens.'
    },
    {
      id: 'b21',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'If you solve something, say it happened because they reported it.'
      },
      q: 'A packing crew complained about a label printer that kept jamming. The manager has replaced it. What do you advise him to say with it?',
      options: [
        '“See how well I look after this department of mine?”',
        '“You reported it, and that is why there is a new one.”',
        '“Now we expect a higher number of boxes per hour as well.”',
        '“Nothing, a new printer speaks for itself well enough.”'
      ],
      answer: '“You reported it, and that is why there is a new one.”',
      why: 'This way people see that reporting gets results. The other lines turn it into self-praise or a demand, or leave the crew guessing why the printer came.'
    },
    {
      id: 'b22',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'A reward mostly predicts how much someone does.'
      },
      q: 'A clinic wants to pay cleaners per room cleaned, to get fewer infections. What does the pattern from the research predict?',
      options: [
        'It drives cleaner rooms, as money makes people more careful',
        'It does nothing, as cleaning is work without much enjoyment',
        'It mostly drives more rooms, not by itself cleaner rooms',
        'It lowers quality, as money and enjoyment must clash'
      ],
      answer: 'It mostly drives more rooms, not by itself cleaner rooms',
      why: 'In the overview of studies a reward mostly predicts how much someone does. The clinic wants quality, and that does not follow. Nor does it say that money and enjoyment have to clash.'
    },
    {
      id: 'b23',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Afterwards output after the cash even fell below the old level; after the compliment it did not.'
      },
      q: 'A sweet factory paid a cash bonus for a month. Since it stopped, output has been lower than before the bonus. The manager says: “They’ve got lazy.” What do you say?',
      options: [
        '“It may also be the stopping; that has been seen elsewhere.”',
        '“True, after a bonus people usually put in rather less effort.”',
        '“Perhaps the bonus was too low; a higher one brings it back.”',
        '“It can’t be the bonus, as that ended a while ago now.”'
      ],
      answer: '“It may also be the stopping; that has been seen elsewhere.”',
      why: 'In one factory output fell below the old level after a one-day cash reward. That fits here, though it proves nothing about this crew. “Lazy” is a verdict reached without asking anything.'
    },
    {
      id: 'b24',
      topic: 'reward',
      level: 4,
      source: {
        lesson: 'perf.behaviour.payround',
        quote: 'Pay is decided by the employer and HR. The collective agreement and the works council can set limits to that.'
      },
      kind: 'match',
      q: 'A dairy is thinking of a bonus on a number that you set up. Match each party with its part.',
      pairs: [
        [ 'The employer and HR', 'Decide on pay' ],
        [ 'Collective agreement and works council', 'Can set limits to what is allowed' ],
        [ 'You as the consultant', 'Say how sound the number is' ],
        [ 'Your own project lead', 'Is asked whether this is in your assignment' ]
      ],
      why: 'Pay belongs to the employer and HR, within limits. You bring knowledge of the number, and doubts about your assignment go to your project lead.'
    },
    {
      id: 'b25',
      topic: 'reward',
      level: 4,
      source: {
        lesson: 'perf.behaviour.payround',
        quote: 'Say it as an expectation, not as a certainty.'
      },
      kind: 'best',
      q: 'HR at a furniture maker is weighing a bonus on cabinets delivered without complaint. They ask: “Will they play the number?” What is your best answer?',
      options: [
        '“Nobody knows that beforehand. A trial without money first shows whether the number is right.”',
        '“I expect awkward orders to be left waiting. I cannot be sure.”',
        '“Yes, that is bound to happen once money hangs on the number.”',
        '“No, these are skilled people, and they will deal with it fairly.”'
      ],
      answer: '“I expect awkward orders to be left waiting. I cannot be sure.”',
      close: '“Nobody knows that beforehand. A trial without money first shows whether the number is right.”',
      why: 'You know the number, so your expectation helps HR choose, if you add that it is not certain. Only proposing a trial is sensible, but holds back what you already see.'
    },
    {
      id: 'b26',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'In a small interview study (Milliken and colleagues, 2003, 40 employees), the reason named most often'
      },
      q: 'A welder does not report a measurement that is off. Your colleague says: “Research shows people mostly stay silent out of fear, so he is afraid.” What do you say?',
      options: [
        '“Then we reassure him, as fear is usually the reason.”',
        '“A skilled worker is not afraid, so something else is behind it.”',
        '“Then his boss should promise that nobody will get angry.”',
        '“That says what is common, not what holds him back. Ask him.”'
      ],
      answer: '“That says what is common, not what holds him back. Ask him.”',
      why: 'A small study says what is common, not what holds this welder back. He may also have given up, want to spare someone, or want to put it right himself first.'
    },
    {
      id: 'b27',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'Giving up is only helped by something happening, and by you reporting that back.'
      },
      kind: 'best',
      q: 'A cheese maker says: “I’ve reported that cold store door so often, I won’t raise it again.” What is the best next step?',
      options: [
        'Find out what happened to his report and let him hear it',
        'Ask him what happened the last time that he raised it',
        'Assure him that nobody holds it against him to report it',
        'Ask him to put the door on the form one more time'
      ],
      answer: 'Find out what happened to his report and let him hear it',
      close: 'Ask him what happened the last time that he raised it',
      why: 'He has given up: only seeing that something happens helps. Asking about last time is a good start, but changes nothing by itself. Reassurance fits fear.'
    },
    {
      id: 'b28',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'Ask the person privately what makes it hard, and look together at what the team leader needs to know.'
      },
      kind: 'all',
      q: 'Draughtsman Ruud is keeping a late drawing to himself for now, to finish it first. What can you, as a consultant, do yourself? Choose every correct answer.',
      options: [
        'Ask him in private what makes it hard to say',
        'Decide yourself that the customer must be phoned now',
        'Look together at what the team leader needs to know',
        'Change the planning without going through the team leader',
        'Go along when he tells the team leader'
      ],
      answers: [
        'Ask him in private what makes it hard to say',
        'Look together at what the team leader needs to know',
        'Go along when he tells the team leader'
      ],
      why: 'You can ask, think along and go with him. The customer and the planning are not yours to decide; that takes over his work and the team leader’s.'
    },
    {
      id: 'b29',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: '“What could stop this?” Then wait. Silence is part of it.'
      },
      q: 'You ask a lift mechanic: “What could stop Friday’s inspection?” He looks ahead and says nothing. What do you do?',
      options: [
        'Say: “Good, then it is ready for Friday.”',
        'Wait a little longer and let him think in peace',
        'Ask: “But apart from that it is going well, isn’t it?”',
        'Guess for him: “Is it the planning of the work?”'
      ],
      answer: 'Wait a little longer and let him think in peace',
      why: 'Silence is part of an open question. If you fill it with a conclusion, a yes-question or your own guess, you do not hear his answer.'
    },
    {
      id: 'b30',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'When someone asked about something rare, the asker was liked less.'
      },
      q: 'At a meat processor a colleague wants to open with: “Do you ever fill in the temperature list afterwards?” He says: “Assume a problem, right?” What do you advise?',
      options: [
        'Keep the question, as a sharper one gets a more honest answer',
        'Better ask whether he thinks the list is being filled in well',
        'Ask about ordinary worries, such as what is awkward about that list',
        'Put that question to the whole crew at once, so it is less personal'
      ],
      answer: 'Ask about ordinary worries, such as what is awkward about that list',
      why: 'Assuming a problem helps, but a question that sounds like an accusation, or asks about something rare, makes you less welcome. So ask about ordinary worries.'
    },
    {
      id: 'b31',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'Then you say three things: what happens now, who will hear it from you and when he hears back.'
      },
      kind: 'all',
      q: 'A forklift driver tells you that a load for this afternoon is damaged. You have thanked him. Which lines belong now? Choose every correct answer.',
      options: [
        '“Why was this problem not reported sooner?”',
        '“I’m going to the dispatch supervisor now.”',
        '“It’ll be fine, don’t worry about it.”',
        '“At two you’ll hear from me how things stand.”',
        '“I’ll decide myself whether the load still goes.”'
      ],
      answers: [
        '“I’m going to the dispatch supervisor now.”',
        '“At two you’ll hear from me how things stand.”'
      ],
      why: 'He hears what happens, who is told and when you will be back. A reproach or a soothing word does not say that, and the load is not yours to decide on.'
    },
    {
      id: 'b32',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'Does it happen to you? Go to your project lead or your own firm’s confidential adviser.'
      },
      q: 'A department head at the client keeps making remarks about your appearance. You want to act on it. Where do you go?',
      options: [
        'To the supervisor on the floor, who needs to hear about this',
        'To the client’s director, because he is that man’s boss',
        'To nobody: as a guest at a client you sort it out yourself',
        'To your project lead or your own firm’s confidential adviser'
      ],
      answer: 'To your project lead or your own firm’s confidential adviser',
      why: 'If harassment happens to you, you have your own way in: your project lead or your own firm’s confidential adviser. You do not have to carry it alone.'
    },
    {
      id: 'b33',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'In an emergency, alert the company’s first-aiders.'
      },
      q: 'Acid is leaking from a drum across the floor. Operator Milan says: “I’ll throw a cloth on it, no need to tell anyone.” What do you do?',
      options: [
        'Help him to stop the leak first and then report it together',
        'Alert first aid and supervisor, clear the area and tell him',
        'First phone your own project lead and wait for what he says',
        'First ask him whether his name may go with the report'
      ],
      answer: 'Alert first aid and supervisor, clear the area and tell him',
      why: 'This is an emergency: someone can get hurt. Alerting and keeping people away come first, and you tell Milan you are doing it. Repairing, waiting or talking about his name first costs time.'
    },
    {
      id: 'b34',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'At the start of an assignment, ask four things'
      },
      kind: 'all',
      q: 'On Monday you start at a new client. Which questions do you ask beforehand, so you know where to take news you hear? Choose every correct answer.',
      options: [
        'Whom do I tell if I see danger?',
        'Who calls in sick most often here?',
        'Where does a suspicion of fraud go?',
        'Who is the confidential adviser at this client?',
        'Who in the team complains most about the boss?',
        'Who is the confidential adviser at my own firm?'
      ],
      answers: [
        'Whom do I tell if I see danger?',
        'Where does a suspicion of fraud go?',
        'Who is the confidential adviser at this client?',
        'Who is the confidential adviser at my own firm?'
      ],
      why: 'It is about the routes for danger, fraud and harassment, at the client and at your own firm. Who is off sick or complains is news about people that you do not collect.'
    },
    {
      id: 'b35',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'If you may, ask your project lead to raise it with the client, without the name.'
      },
      q: 'Team leader Sara gets told off at each red figure. She lets you pass on how her boss reacts, without her name. She is the only team leader there. What do you tell her first?',
      options: [
        '“Even without your name, he may guess it came from you.”',
        '“Without your name, he will not find out that it was you.”',
        '“I’ll take it up with him myself, so that you stay out of it.”',
        '“Go ahead and promise your crew that red has no more consequences.”'
      ],
      answer: '“Even without your name, he may guess it came from you.”',
      why: 'She has to be able to choose knowing what to expect. You do not confront the boss yourself, that goes through your project lead, and a promise her boss can break is one she had better not make.'
    },
    {
      id: 'b36',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'with no chart with limits, or fewer than about ten points in it, it is too early to tell'
      },
      q: 'A packing crew’s weekly figure is red. It is usually good enough, there is no action line and you have seven weeks of points. The boss wants a cause from each shift leader. What do you advise?',
      options: [
        'Let the shift leaders find the cause, so they learn from the red',
        'Start an improvement project, as red calls for a lasting fix',
        'Note that it is too early for a signal and arrange the chart',
        'Turn the week green with a note, so that calm is kept'
      ],
      answer: 'Note that it is too early for a signal and arrange the chart',
      why: 'With seven points you cannot say whether this is more than ordinary variation, and the level is good enough. Demanding a cause turns it into an interrogation; colouring red green hides it.'
    },
  ],
};
