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
      q: 'A hotel has started counting rooms cleaned per shift. Since then Fatou, who cleans there, no longer reports broken lamps. Her boss thinks she is playing the count. What do you say?',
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
      q: 'A laundry wants folded sheets per hour on the board, with no money on it. The boss says: “So nothing will change, right?” What do you answer?',
      options: [
        '“Something may well shift, though that is less well proven.”',
        '“Right, without money nothing happens, so put it up if you like.”',
        '“Something is sure to shift, as that is proven without money too.”',
        '“Probably not, though this is less well studied without money.”'
      ],
      answer: '“Something may well shift, though that is less well proven.”',
      why: 'Attention can shift without money too, but it need not: the strongest research is on work with money on it. “Nothing” and “sure” both claim more than you know.'
    },
    {
      id: 'b3',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'If you can do without it, no problem. If you cannot, agree how you will keep an eye on it.'
      },
      q: 'A print shop is going to count orders per day. The printers expect less time for two things: sorting old proofs and reporting that ink is running low. The boss can do without the first, not the second. What do you advise?',
      options: [
        'Start, and agree how you will keep an eye on the ink reports',
        'Hold off counting orders until someone else has taken over those two tasks',
        'Start, and put a separate number on the board for those two tasks',
        'Start, as the printers know that reporting ink is part of the job'
      ],
      answer: 'Start, and agree how you will keep an eye on the ink reports',
      why: 'What you can do without, you let go. For what you cannot, you agree how to keep an eye on it. Sometimes looking yourself is enough.'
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
        'Check in the system whether the number of pots keeps rising',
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
      q: 'A housing association wants 90% of repairs done within ten days. It manages that, yet tenants complain more: fitters do the quick jobs first. Which extra number shows what is left waiting?',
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
        'Patients now stay on the ward half a day less on average',
        'More patients are back on the ward again within a week'
      ],
      answer: 'More patients are back on the ward again within a week',
      why: 'A perverse incentive encourages the opposite of what you wanted. Patients who come back soon point to worse care. More early discharges show that the reward works, and a shorter stay could be good or bad.'
    },
    {
      id: 'b7',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'Shifting work or faults just outside the measured period'
      },
      chart: 'perf.behaviour.test.chats',
      q: 'A help desk has to answer 80% of chats in time each day. The chart counts the days per score. Which explanation fits this picture best?',
      options: [
        'On busy days the chats are taken in order of arrival',
        'A new search tool has lately made every answer a bit quicker',
        'On quiet days there is usually a bit more time for a chat',
        'If a day falls just short, hard chats only count the next day'
      ],
      answer: 'If a day falls just short, hard chats only count the next day',
      why: 'There are few days just under 80 and many on it. That fits something that only happens when 80 is just out of reach. The other three do not explain a gap right under the line. It is still a hunch: go and ask.'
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
        '“Good idea, and thank the winning site in the meeting too.”',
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
        'Customers report faults more often now, so there seem to be more',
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
        'The pass rate here rose much faster than in the rest of the country',
        'The exam turned out a bit easier across the country this year',
        'On an independent test pupils now score lower than they used to'
      ],
      answer: 'On an independent test pupils now score lower than they used to',
      close: 'Teachers say they give less time to topics outside the exam',
      why: 'Lower scores on an independent test show that pupils learned less while the number rose: the work itself got distorted. What teachers say points the same way, but does not yet show what it does to pupils.'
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
        '“There may be less reporting. Ask what reporting is like now.”',
        '“The buses are probably better: there are fewer defects.”',
        '“The garage may be repairing worse. Start with the mechanics.”',
        '“A bonus for drivers who keep reporting may help here.”'
      ],
      answer: '“There may be less reporting. Ask what reporting is like now.”',
      why: 'Fewer reports and more breakdowns together point to silence more than to better buses. The ranking makes reporting costly, so that is what you ask about. A bonus on reports turns it into a new contest.'
    },
    {
      id: 'b37',
      topic: 'target',
      level: 3,
      source: { lesson: 'perf.behaviour.campbell', quote: 'Say it only if it is true' },
      q: 'A workshop boss asks you to tell the welders that the weld faults they find themselves are counted only to learn from. In January he wants them in the appraisal. What do you do?',
      options: [
        'Say it, and explain in January that the plans have changed',
        'Do not say it, and ask whether it can truly stay out of appraisals',
        'Say it, as the welders will then start on it more honestly',
        'Say nothing about the purpose and simply have faults counted'
      ],
      answer: 'Do not say it, and ask whether it can truly stay out of appraisals',
      why: 'You say “only to learn from” only if it is true. If the number ends up in the appraisal after all, nobody believes you next time. Saying nothing about the purpose hides the same thing.'
    },
    {
      id: 'b13',
      topic: 'target',
      level: 4,
      source: {
        lesson: 'perf.behaviour.redesign',
        quote: 'Make it something you can observe, known beforehand'
      },
      q: 'A linen rental firm is going to trial counting folded sets per hour, per crew. The fear is that stains get missed. You agree beforehand when the trial stops early. Which agreement is best?',
      options: [
        'If the team leader thinks too many stains are missed, he stops the trial',
        'If sets per hour have not risen after two weeks, the team leader stops the trial',
        'If more than 1 set in 20 comes back stained, the team leader stops the trial',
        'If complaints about stains come in, crew and leader discuss them after six weeks'
      ],
      answer: 'If more than 1 set in 20 comes back stained, the team leader stops the trial',
      why: 'A stop rule names something you can observe, known beforehand, and who decides. “Too many” can be argued over afterwards, the count per hour does not guard against stains, and talking only after six weeks is not stopping early.'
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
        'Ask the cheese makers which tricks could reach the number',
        'Choose which check to set against the worst tricks',
        'Put number and check on one page and let the crew argue back',
        'Run the trial with one crew up to the end date',
        'After the trial, choose together: keep, change or stop'
      ],
      why: 'The tricks decide which check you put beside the number. It goes on the page, which the crew can challenge before the start. Only after the trial is there something to choose.'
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
      q: 'At a windscreen company, paying per windscreen placed gave 44% more work per fitter. A client reads that and says: “So my present crew will soon do 44% more.” What do you say?',
      options: [
        '“Don’t count on it: about half came from a change in who worked.”',
        '“That holds, as long as you pick work that is easy to count.”',
        '“Count on more, as money works harder with a settled crew.”',
        '“That figure says nothing, as piece rate lowers quality.”'
      ],
      answer: '“Don’t count on it: about half came from a change in who worked.”',
      why: 'In that study about half of the rise came from more able people joining and staying. With the same crew you cannot expect that part.'
    },
    {
      id: 'b17',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'whoever fitted a windscreen badly had to redo it in his own time'
      },
      q: 'A windscreen company started paying per windscreen, and more work got done. So a builder wants to pay his carpenters per door fitted. Which question helps most to see whether that can work here too?',
      options: [
        'Who redoes a crooked door, and in whose time is that done?',
        'Do the carpenters think the sum per door is high enough?',
        'How many doors does the fastest carpenter now fit in a day?',
        'Do other builders in the area already pay per door as well?'
      ],
      answer: 'Who redoes a crooked door, and in whose time is that done?',
      why: 'With the windscreens the work was easy to count, and whoever fitted one badly redid it in their own time. Where quality is not guarded like that, you cannot expect the same result.'
    },
    {
      id: 'b18',
      topic: 'reward',
      level: 2,
      source: { lesson: 'perf.behaviour.bonusread', quote: 'For a crew well above it, it does not.' },
      q: 'An installation crew gets a fixed sum for 40 smart meters fitted in a month, else nothing. On the 24th they stand at 46. What does the scheme still do now?',
      options: [
        'A lot: the crew wants to end the month as high as it can',
        'Little: one more meter brings no extra money this month',
        'Nothing more, as the crew will stop for the rest of the month',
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
      q: 'A bakery pays the night crew a bonus if shops get their bread in time. A carrier delivers it. What is your best first step?',
      options: [
        'Explain to the manager that the crew cannot steer the delivery time',
        'Suggest that the manager raises the sum as a stronger push',
        'Ask the carrier whether it wants to share in the bonus too',
        'Ask the bakers what makes the bread arrive late at times'
      ],
      answer: 'Ask the bakers what makes the bread arrive late at times',
      why: 'First you hear what the bakers themselves can steer, such as having the load ready on time. If it turns out to come mostly from outside, you tell the manager. Saying so now would be a guess: the bakers know best what decides the time.'
    },
    {
      id: 'b20',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'This follows from the rule itself. What people really do, you have to check on the floor.'
      },
      q: 'A brewery crew gets a bonus for enough kegs per month. You predict they will push awkward kegs into next month when just under the limit. The manager says: “So they already do. I’ll have it out with them.” What do you say?',
      options: [
        '“It is a hunch based on the scheme. Let’s go and look first.”',
        '“Do it quickly, then it stops before the month is over.”',
        '“It is a hunch based on the scheme. Change the limit right away.”',
        '“Wait until the quarter ends and you’ll see it in the figures.”'
      ],
      answer: '“It is a hunch based on the scheme. Let’s go and look first.”',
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
      q: 'A packing crew often reported that the sealing machine kept jamming. The manager has had it replaced and asks you what he can best say about it. What do you advise?',
      options: [
        '“With this new machine the backlog can now go quickly.”',
        '“Management invests in you, and that may well be said.”',
        '“The maintenance team saw that the old one was worn out.”',
        '“You kept on reporting it, so now it has been replaced.”'
      ],
      answer: '“You kept on reporting it, so now it has been replaced.”',
      why: 'This way people see that reporting gets results. The other lines turn it into a demand or self-praise, or give the credit to someone else.'
    },
    {
      id: 'b22',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'A reward mostly predicts how much someone does.'
      },
      q: 'A clinic wants to start paying cleaners per room cleaned, to get fewer infections. What can you expect, based on research into rewards?',
      options: [
        'It drives cleaner rooms, as money makes people more careful',
        'It does little, as enjoyment of work weighs most in cleaning',
        'It mostly drives more rooms, not by itself cleaner rooms',
        'It lowers quality, as being paid makes the work less fun'
      ],
      answer: 'It mostly drives more rooms, not by itself cleaner rooms',
      why: 'Many studies together show that a reward mostly predicts how much someone does. The clinic wants quality, and that does not follow. Nor does it say that money and enjoyment have to clash.'
    },
    {
      id: 'b23',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Afterwards output after the money even fell below the old level; after the compliment it did not.'
      },
      q: 'A sweet factory paid a cash bonus for a month. Since it stopped, output has been lower than before the bonus. The manager says: “They’ve got lazy.” What do you say?',
      options: [
        '“It may also be the stopping. In one factory it was.”',
        '“True, after a bonus people usually put in rather less effort.”',
        '“Perhaps the bonus was too low; a higher one brings it back.”',
        '“It can’t be the bonus, as that ended a while ago now.”'
      ],
      answer: '“It may also be the stopping. In one factory it was.”',
      why: 'In one factory output fell below the old level after a one-day cash reward. Here the bonus ran for a month, so it may apply, but it is no proof. “Lazy” is a verdict reached without asking anything.'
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
        [ 'Your own project lead', 'Helps when you doubt your assignment' ]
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
        '“A skilled worker is not easily afraid, so he has given up.”',
        '“Then his boss should promise that nobody will get angry.”',
        '“That says what is common, not what holds him back. Ask him.”'
      ],
      answer: '“That says what is common, not what holds him back. Ask him.”',
      why: 'That research was a small set of interviews: it says what was named often there, not what holds this welder back. He may also have given up, want to spare someone, or want to put it right himself first.'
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
      q: 'A cheese maker says: “I’ve been reporting for months that the plan arrives late. I never hear anything back. I won’t raise it again.” What is the best next step?',
      options: [
        'Find out what happened to his reports and let him hear it',
        'Assure him that nobody holds it against him to report it',
        'Ask him to report it one more time, now on the form',
        'Ask him who he reported it to the last time that he did'
      ],
      answer: 'Find out what happened to his reports and let him hear it',
      close: 'Ask him who he reported it to the last time that he did',
      why: 'He has given up: only seeing that something happens, and hearing about it, helps. Reassurance fits fear, and reporting again without an answer changes nothing. Asking who he told helps you look, but changes nothing by itself.'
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
        'Tell the team leader yourself that the drawing will be late',
        'Look together at what the team leader needs to know',
        'Work on with him and report it when it is finished',
        'Go along when he tells the team leader'
      ],
      answers: [
        'Ask him in private what makes it hard to say',
        'Look together at what the team leader needs to know',
        'Go along when he tells the team leader'
      ],
      why: 'You can ask, think along and go with him. Reporting it yourself takes over his decision, and waiting until the drawing is done costs time in which the team leader could still have acted.'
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
        'Say nothing and wait for him to answer',
        'Ask: “But apart from that it is going well, isn’t it?”',
        'Guess for him: “Is it the planning of the work?”'
      ],
      answer: 'Say nothing and wait for him to answer',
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
      q: 'You are helping a meat processor with its temperature lists. A colleague wants to open with: “Do you ever fill in the temperature list afterwards?” He says: “That assumes a problem, which works, right?” What do you advise?',
      options: [
        'Keep the question, as a sharper one gets a more honest answer',
        'Better ask whether he thinks the list is being filled in well',
        'Ask about ordinary worries, such as what is awkward about that list',
        'Put that question to the whole crew at once, so it is less personal'
      ],
      answer: 'Ask about ordinary worries, such as what is awkward about that list',
      why: 'Assuming a problem helps, but this question is about what someone does wrong themselves and sounds like an accusation. So ask about ordinary worries.'
    },
    {
      id: 'b31',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'what happens now, who will hear it from you and when he hears back. And then you do it.'
      },
      q: 'You promised a forklift driver to tell him at eleven how things stand with his damaged load. It is nearly eleven and nothing has been decided. What do you do?',
      options: [
        'Wait until there is a decision, so he hears the full story',
        'Take the decision yourself, so you have something at eleven',
        'Ask him to go and check with the team leader himself',
        'Go to him at eleven and say that there is no decision yet'
      ],
      answer: 'Go to him at eleven and say that there is no decision yet',
      why: 'You said when he would hear something, so you come back then, news or not. Deciding is not yours, and handing the question back breaks your promise.'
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
        'To the client’s director, as the department head reports there',
        'To a colleague at the client, asking to keep it quiet',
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
        'Keep everyone back and alert the first-aiders and supervisor',
        'First phone your own project lead and wait for what he says',
        'First ask him whether his name may go with the report'
      ],
      answer: 'Keep everyone back and alert the first-aiders and supervisor',
      why: 'This is an emergency: someone can get hurt. You and Milan both keep clear, cloth or no cloth. Tell him you are raising the alarm. Stopping the leak yourself is dangerous, and waiting or talking about his name first costs time.'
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
        'Which figure is red most often here?',
        'Where does a suspicion of fraud go?',
        'Who is the confidential adviser at this client?',
        'Who at the client is in charge of my planning?',
        'Who is the confidential adviser at my own firm?'
      ],
      answers: [
        'Whom do I tell if I see danger?',
        'Where does a suspicion of fraud go?',
        'Who is the confidential adviser at this client?',
        'Who is the confidential adviser at my own firm?'
      ],
      why: 'It is about the routes for danger, fraud and harassment, at the client and at your own firm. Questions about red figures or your planning are fine, but they show no route for news you hear.'
    },
    {
      id: 'b35',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'start with one team and a leader who says beforehand what happens at red'
      },
      q: 'At a firm where red figures are punished, a team leader still wants to start a daily board with one crew. Each missed day gets the reason and who helps, and after six weeks they look back. What is mainly missing?',
      options: [
        'That a missed day is traced right down to its cause',
        'That he says first that nobody is taken to task in the group',
        'That the other crews see the board and can learn from it',
        'That a limit is set on the number of red days per week'
      ],
      answer: 'That he says first that nobody is taken to task in the group',
      why: 'Without that statement the crew does not know whether reporting is safe. One missed day starts no search, letting other crews watch makes it a pillory, and a limit on red mainly teaches people to write green.'
    },
    {
      id: 'b36',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'with no chart with limits, or fewer than about ten points in it, it is too early to tell'
      },
      q: 'A packing crew’s weekly figure is red. It is usually good enough. Only seven weeks have been measured and nobody has agreed at which level someone must act. The boss wants a cause from each shift leader. What do you advise?',
      options: [
        'Let the shift leaders find the cause, so they learn from the red',
        'Start an improvement project, as red calls for a lasting fix',
        'Note the week and seek no cause yet; too little has been measured',
        'Turn the week green with a note, so that calm is kept'
      ],
      answer: 'Note the week and seek no cause yet; too little has been measured',
      why: 'With seven weeks you cannot say whether this is more than ordinary variation, and the level is good enough. Demanding a cause turns it into an interrogation; colouring red green hides it.'
    },
  ],
};
