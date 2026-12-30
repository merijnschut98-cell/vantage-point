// perf.behaviour (English, draft): topic H1 When a number becomes a target, four levels.
// Basis (attention): a number pulls attention, and what gets less then. Werkkennis (gaming): spot people serving the number and repair it.
// Gevorderd (campbell): choose whether a number is for learning or for judging. Expert (redesign): introduce a number with a trial.
export default {
  lessons: [
    {
      id: 'perf.behaviour.attention',
      gist: 'A number on the board pulls attention, so ask beforehand what will get less time from now on.',
      title: 'What you measure gets attention',
      pre: [
        {
          q: 'From Monday, a team leader puts the number of finished work orders per week on the board. What will probably change first?',
          options: ['The crew starts working carelessly to score as high as possible', 'Little changes as long as no bonus is tied to the number', 'The crew pays more attention to getting orders finished', 'The rest of the crew’s work speeds up at the same pace too'],
          answer: 'The crew pays more attention to getting orders finished',
          why: 'What is counted in plain view stands out. Attention can move towards it, even without a bonus.',
        },
      ],
      parts: [
        {
          id: 'shift',
          title: 'Attention moves',
          teach: [
            'A working day holds more to do than there is attention, so people choose. A number on the board helps them: what is counted stands out.\n\nSo something can start moving: the score comes up in the daily stand-up and that work gets picked up sooner.\n\nThe strongest research on this is about work where money hangs on a result. That a number without money pulls attention too is plausible, but less well proven. So it can happen; it need not.',
          ],
          why: [
            'A number everyone can see is a message from management: we think this matters. People turn towards it.',
          ],
          simpler: [
            'Think of a step counter. Once you see your steps, you take the stairs more often. Nobody asked you to do anything different; you simply see what is being counted.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'intended',
          title: 'Often that is the point',
          teach: [
            'That attention moves is no mistake. It is often the very reason to put a number up. A crew that sees the count of late work orders every morning picks those orders up sooner. That is what you wanted.\n\nSo a number is not the problem. It only gets awkward when you forget that the attention comes from somewhere.',
          ],
          why: [
            'You want people to do something different from yesterday. If attention does not move, nothing about the work changes.',
          ],
          simpler: [
            'Think of a torch. You point it at something because you want to see it well. That works. It is only a nuisance when you forget that the rest of the room gets darker.',
          ],
          ask: ['r1'],
        },
        {
          id: 'less',
          title: 'What gets less?',
          model: { id: 'perf.behaviour.attention.less', after: 0 },
          teach: [
            'A new number does not make the working day longer. Time for the counted work comes from somewhere. Often from work nobody counts: helping a colleague, tidying up, reporting a small fault.\n\nThat is not cheating. People do their jobs and follow what management seems to care about.',
            'So ask one question before the start: “What will get less time because of this?” If you can do without it, no problem. If you cannot, agree how you will keep an eye on it. Sometimes looking on the floor yourself is enough.',
          ],
          why: [
            'Nobody asks after what is not on the board. It slowly fades without anyone deciding that it should.',
            'Beforehand you can still agree something. Afterwards you only notice once something has been left undone.',
          ],
          simpler: [
            'Think of a suitcase that is already full. Put something in and something has to come out. Better that you choose what comes out than find out when you arrive.',
            'Think of your diary. When you say yes to a new appointment, you ask yourself what has to move. You check before, not once you are already late.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'warehouse',
          title: 'An example: the warehouse',
          example: {
            kind: 'worked',
            text: 'This example is made up. Orders leave too late. So a warehouse manager puts up a new number: picks per hour. A pick is one order line you take from the rack.\n\nAfter three weeks the average has gone from 62 to 71. That was the aim.\n\nYou walk along for a morning and also see what gets less time. Empty pallets stay in the aisle. Nobody reports any more that a location was filled wrongly.\n\nYou suggest that the manager says out loud that reporting and tidying are part of the job, and keeps an eye on it daily.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Put it on the board and it will get better by itself.”',
      recall: [
        {
          q: 'A production leader asks why he should put changeover times on the board, since the crew already knows changeovers matter. What do you say?',
          options: ['With a number on the board, changeovers get much faster by themselves', 'Without a board the crew does not really know what a changeover involves', 'On the board you can later see which shift changed over too slowly', 'People who see the score daily will pick up changeovers sooner'],
          answer: 'People who see the score daily will pick up changeovers sooner',
          why: 'Knowing something matters differs from seeing it every day. The board directs attention; it only gets shorter once people act on it.',
        },
        {
          q: 'A team leader put up the number of late orders. Now he is alarmed: in the daily stand-up the crew talks of little else. What do you say?',
          options: ['Take the number down before the crew starts steering by nothing else', 'That is why you put it up; now see what has to give way for it', 'Just wait, it will fade once the novelty of the number wears off', 'Good, so the work is better now and there is nothing left to check'],
          answer: 'That is why you put it up; now see what has to give way for it',
          why: 'Attention to late orders was the goal. All you still need to know is what gets less time because of it.',
        },
        {
          q: 'From Monday a service desk will count the number of tickets closed per day. Which question do you ask beforehand to see what it will cost?',
          options: ['Which work will get less time than now because of this?', 'Who in the team closes the fewest tickets at the moment?', 'How much time per day will keeping the count itself take?', 'How often per week will we discuss the new number together?'],
          answer: 'Which work will get less time than now because of this?',
          why: 'The day does not get longer. The price of the number is in the work that gets less time. Who closes fewest says nothing about that.',
        },
        {
          kind: 'best',
          q: 'In a workshop, repairs per day go up, but used tools are now often left lying around. What is the best first step?',
          options: ['Take the number off the board, since it is clearly doing harm', 'Ask the fastest technicians why they in particular leave tools lying', 'Say with the manager that tidying is part of the job, and watch', 'Have the evening shift put the tools away from now on'],
          answer: 'Say with the manager that tidying is part of the job, and watch',
          close: 'Take the number off the board, since it is clearly doing harm',
          why: 'The number does what it had to do. First you name what must not drop away. Only if that fails does taking it down come up.',
        },
      ],
      practice: [
        {
          q: 'A company is going to count three things that were not counted before. Match each count to the work that will probably get less time because of it.',
          kind: 'match',
          pairs: [
            ['Phone calls per hour', 'Patiently drawing a customer out'],
            ['Parcels packed per hour', 'Reporting a damaged box'],
            ['New drawings per week', 'Answering questions about old drawings'],
          ],
          why: 'Each time it is work that falls in the same hours but not in the count.',
        },
        {
          q: 'A maintenance crew now counts finished work orders. Which work now risks getting less time? Choose all that apply.',
          kind: 'all',
          options: ['Picking up short jobs from the week plan', 'Training a new colleague', 'Reporting a leak on a machine you did not come for', 'Signing off the work order in the system', 'Finishing the planned work order for the day'],
          answers: ['Training a new colleague', 'Reporting a leak on a machine you did not come for'],
          why: 'Training and reporting do not count as an order. Short jobs, signing off and the planned work order each produce one.',
        },
        {
          q: 'A team leader wants to put up a new number. Put the steps in a logical order.',
          kind: 'order',
          items: ['Say what should get more attention', 'Ask which work will then get less time', 'Agree what must not drop away', 'Look on the floor after a few weeks'],
          why: 'First the aim of the attention, then its price, then the agreement, and only then do you check whether it holds.',
        },
      ],
      situation: {
        scene: 'The team leader of a maintenance crew wants to put the number of finished work orders per week on the board from next month. He asks whether you think it is a good idea.',
        ask: 'What do you tell him?',
        model: 'I would say: good idea if you want work finished sooner, because that is where the attention will go. One question first: what will get less time? Training, reporting, tidying? If any of that must not drop away, let’s agree now how we will see it.',
        rubric: [
          'Says what the number can do well',
          'Asks what gets less time, without distrusting anyone',
          'Proposes agreeing beforehand what must not drop away',
        ],
        pushback: {
          lines: [
            'My people are professionals. They won’t suddenly leave things lying.',
            'You’re making this complicated. It’s just a number on a board.',
          ],
          model: 'I believe that, and it isn’t about unwillingness. The day isn’t any longer, so good people choose what you visibly make important. That is why I want to know what may give way. Shall we write it down with two technicians? It takes a quarter of an hour.',
          rubric: [
            'Does not contradict him about the crew or blame anyone',
            'Explains that time is limited',
            'Proposes a small, concrete step',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds what a number on the board does to attention, and which question you ask first.',
      terms: [
        { term: 'Daily stand-up', def: 'A short team meeting at the start of the day, often by the board.' },
        { term: 'Work order', def: 'An instruction for a job, saying what has to be done and where.' },
      ],
    },
    {
      id: 'perf.behaviour.gaming',
      gist: 'Once a measure becomes a target it stops being a good measure: people move the number without improving what it shows.',
      title: 'When the number becomes the goal',
      pre: [
        {
          q: 'A customer service team is rewarded for short average call times. What is a likely side effect?',
          options: ['Agents hang up before the problem is solved, so customers call back', 'Customers get better help, because agents get to the point faster', 'Fewer customers call, because answers are quicker to get', 'Nothing much changes about call time: they ignore the reward'],
          answer: 'Agents hang up before the problem is solved, so customers call back',
          why: 'The cheapest way to shorten calls is to end them early. The number improves while the service gets worse.',
        },
      ],
      parts: [
        {
          id: 'goodhart',
          title: 'Goodhart’s law',
          model: { id: 'perf.behaviour.gaming.goodhart', after: 1 },
          teach: [
            'Ordinary attention is different from pressure. Put pressure on a number and people look for the easiest way to move it, even if the work gets no better. That is gaming: playing the number.\n\nAt the American bank Wells Fargo, staff were under heavy sales targets. To hit them and earn a bonus, they opened accounts without customers’ consent. In 2016 a regulator reported about two million accounts and credit card applications where that consent may have been missing.',
            'The economist Charles Goodhart warned in 1975 that a number you start steering by begins to behave differently. The familiar sentence comes from the anthropologist Marilyn Strathern (1997): “When a measure becomes a target, it ceases to be a good measure.” A measure is the number you use to measure something. This is called Goodhart’s law.',
          ],
          why: [
            'The number was a sign that something went well. Chase the sign and it can come loose from the work.',
            'Before the pressure, the number went along with good work. That link breaks when people work on the number by itself.',
          ],
          simpler: [
            'Think of a thermometer by a sickbed. Hold it against the radiator and it shows a fever, but you learn nothing about the patient. A number someone has to hit goes the same way.',
            'Think of a teacher who only prepares pupils for one test. The score then mostly says they know the test, not that they understand the subject.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'forms',
          title: 'How it goes, and why',
          model: { id: 'perf.behaviour.gaming.forms', after: 1 },
          teach: [
            'Gaming often looks like this. Shifting work or faults just outside the measured period. Or cherry-picking, doing the easy jobs to hit a count and leaving the hard ones. Or quietly changing what counts. Sometimes figures are simply made up.\n\nYou can hit a short call time, for instance, by hanging up sooner.',
            'Usually these are not bad people. Say you are judged on a number, you cannot change the work, and Friday is coming. Making the number come out is then an understandable way out.\n\nA perverse incentive is a reward that encourages the opposite of what you wanted. Steve Kerr described this in 1975: rewarding A while hoping for B.',
          ],
          why: [
            'Each of these is cheaper than really improving the work. So it is often the first way out that comes to mind.',
            'Blame the person and the goal stays as it is. The next one in that seat will probably do the same.',
          ],
          simpler: [
            'Think of tidying before visitors. Everything goes quickly into a cupboard. The room looks neat, but nothing is sorted. You have only moved what was in sight.',
            'Think of a child who gets ice cream for an empty plate. The sprouts go to the dog. The child is not mean; the deal asks for an empty plate, not for eating.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. A grid operator links a team bonus to the share of outages restored within 4 hours. In one quarter it goes from 88% to 97%. In the same quarter, outages that return at the same address within 30 days go from 6 to 14 per 100.\n\nThe suspicion: the clock is stopped with a temporary fix. Power is back, the real repair is left.\n\nThe grid operator with the team bonus: check first, do not accuse. You compare the outages with follow-up orders (jobs to finish a repair) and ask the crews what they do to make the 4 hours.\n\nOnly then change the goal: put returning outages beside the 4 hours and propose taking the bonus off that single number. The employer and HR, the personnel department, decide on that. That the work itself can suffer too is in the lesson Measuring to learn or to judge.',
            split: 'The grid operator with the team bonus:',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'signs',
          title: 'The warning signs',
          teach: [
            'You spot gaming because the number improves and little else does. Watch for jumps just before a deadline, and for a paired number going the wrong way: on-time delivery up, complaints up too.\n\nWatch too for a pile-up just above the threshold, the line between red and green. The made-up chart shows the number of team scores per band, with the threshold at 90%. The column 88 counts the scores from 88 to 90%. There is hardly anything just below the threshold and a lot just above the threshold.',
            'Then ask on the floor, without blame: “What do you have to do to get this green?” And ask yourself: “If I wanted to hit this number without improving anything, how would I do it?”',
          ],
          why: [
            'Ordinary results are spread out, around a line too. A gap below and a peak above points to steering by the line itself.',
            'The people who do the work know how the number comes about. Without blame they tell you sooner.',
          ],
          simpler: [
            'Think of a height limit at a roller coaster. If hardly anyone is just under it and very many are just over, people are standing on tiptoe.',
            'Think of a technician explaining how the repair time gets noted. Ask who is fiddling and he goes quiet. Ask how it goes and he explains.',
          ],
          pictures: [{ id: 'perf.behaviour.gaming.bands', alt: 'Columns with the number of team scores per band: very few just below the line of 90, a tall column just above.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'pair',
          title: 'A second number beside it',
          teach: [
            'If you see the number being played, change the measure and put a second number beside it that shows the side effect. Do you measure fast repairs? Then also count what comes back within 30 days. Do you measure on-time delivery? Then also count how often the promised date was moved.',
            'Such a pair is not watertight. So look at the work itself too, and change the definition when you see how it is being played. Also propose hanging no bonus on that single number.',
          ],
          why: [
            'Two numbers that pull against each other make it harder to hit one at the cost of the other.',
            'Someone who finds one way out will in time find the next. Watching is cheaper than months of a pretty number.',
          ],
          simpler: [
            'Think of scales and a belt. If you lose weight by not drinking, the belt says something else than the scales. Together they are harder to fool.',
            'Think of a new lock. It stops a lot, but not everything. So you check now and then that the door is still shut.',
          ],
          ask: ['r2', 'c3'],
        },
      ],
      said: 'What you hear in projects: “That number got a lot better very fast. What did people have to do to make it green?”',
      recall: [
        {
          q: 'The British economist Goodhart warned about what happens when people are judged on one number. Which example fits his warning?',
          options: ['A team does not measure its mistakes, so nobody works on them', 'Salespeople visit just anyone, so that their number of visits rises', 'A few machines need most of the repairs in the plant', 'A two-day job takes a week, because that much time is available'],
          answer: 'Salespeople visit just anyone, so that their number of visits rises',
          why: 'The number of visits was meant to show how well selling goes. Once it is a target it no longer says that: it rises while nothing extra is sold. In the other examples something goes wrong too, but the number still simply shows what is happening.',
        },
        {
          q: 'A team is judged on a figure for which a minimum has been set. Which pattern warns you that people are playing the figure?',
          options: ['Results vary randomly around the average', 'Results cluster just above the threshold', 'The number improves slowly over several months', 'Two paired numbers improve together'],
          answer: 'Results cluster just above the threshold',
          why: 'Real results are spread out: sometimes well above the limit, sometimes below. If a striking number of people only just make it, they may be moving work to the next week or rounding up. It is not proof, so first look at how the counting is done.',
        },
        {
          q: 'Technicians get a bonus per completed job. The number of jobs is rising, but the difficult jobs are left longer and longer. What addresses the cause?',
          options: ['Speaking to the technicians about the jobs that are left', 'Letting a difficult job count for more than an easy one', 'Raising the bonus, so that more jobs get done', 'Having the planner put the difficult jobs first'],
          answer: 'Letting a difficult job count for more than an easy one',
          why: 'The technicians do just what the bonus rewards. Speaking to them or a list helps for a while, but an easy job still brings in more. In Hanoi in 1902 you got money per rat tail, and soon rats without tails were running around. So change what you count, and track what is left behind.',
        },
        {
          q: 'Before a bonus was linked to restoration time, 6 of every 100 restored outages came back at the same address within 30 days. After the bonus, 14 of every 100 did. By how many percentage points did this repeat rate rise?',
          number: 8,
          tolerance: 0.1,
          unit: 'percentage points',
          hint: 'Look at what is asked: percentage points, not percent. Which two percentages do you set side by side?',
          why: 'From 6% to 14% is a rise of 14 − 6 = 8 percentage points. (In relative terms that is a rise of about 133%, which is why you say “points” to be clear.)',
        },
      ],
      practice: [
        {
          q: 'A supervisor gets a target of five safety walks a week, rounds in which you look for what is unsafe. What is gaming?',
          options: ['He walks four, because the fifth does not fit in a busy week', 'He walks five and finds more problems than he did before', 'He asks for a lower target, as he cannot manage the fifth', 'He walks five loops in a quarter of an hour and looks at nothing'],
          answer: 'He walks five loops in a quarter of an hour and looks at nothing',
          why: 'The count is right, but the point of the walk, seeing what is unsafe, is gone. Walking four or asking for less is open, not a game.',
        },
        {
          q: 'Which of these actions are gaming? Choose all that apply.',
          kind: 'all',
          options: ['Leaving a hard fault lying so as to hit the count', 'Planning an extra technician so that more work gets done', 'Booking a complaint as a “question” so it does not count', 'Moving an order from the 31st to the 1st so the month is green', 'Ordering a part that makes the repair faster'],
          answers: ['Leaving a hard fault lying so as to hit the count', 'Booking a complaint as a “question” so it does not count', 'Moving an order from the 31st to the 1st so the month is green'],
          why: 'In all three the number changes and the work does not. An extra technician and a better part improve the work itself.',
        },
        {
          q: 'A crew has to close tickets within 24 hours. Many are closed just before the 24 hours and almost none just after. What do you do first?',
          options: ['Ask on the floor what happens to make the 24 hours', 'Tell the team leader that the crew is fiddling the times', 'Move the line to 30 hours, so that the peak disappears', 'Wait three more months to see whether the number changes'],
          answer: 'Ask on the floor what happens to make the 24 hours',
          why: 'The peak is a clue, not yet proof of fiddling. First you hear how the time comes about.',
        },
        {
          q: 'A second number shows whether people reach the first one at the cost of something else. Which second number goes with which goal?',
          kind: 'match',
          pairs: [
            ['Repair faults fast', 'How often the fault returns'],
            ['Buying cheaply', 'Stoppages due to poorly delivered material'],
            ['Many orders per hour', 'Share of orders delivered wrongly'],
          ],
          why: 'Each second number looks at the easiest way to hit the first one without the work getting better.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer, the purchasing manager proudly reports that average purchase prices are down 8% this year, which is her bonus target. You have also seen that line stops caused by late or wrong parts from a new, cheaper supplier rose from 3 to 11 per month.',
        ask: 'How do you raise this in the management meeting?',
        model: 'I’d first credit the saving: 8% is real money. Then put the two numbers side by side: “In the same period, line stops from late or wrong parts went from 3 to 11 a month. I’d like to know what those stops cost, so we see the total.” And I’d suggest pairing purchase price with supplier on-time delivery for purchasing’s targets.',
        rubric: [
          'Credits the result without accusing anyone',
          'Puts the side effect next to the number with data',
          'Proposes pairing the indicator so the system changes',
        ],
        pushback: {
          lines: [
            'Line stops are production’s problem. Purchasing did exactly what it was asked to do.',
            'You’re making my department look bad in front of the whole management team.',
          ],
          model: 'You did what the target asked, and that’s the point: the target only looked at price. I’m not blaming purchasing; the system rewards one number. If we price the line stops, we see the total cost of the supplier choice. Can we sit down together before the next meeting and work out those costs, so you present the full picture?',
          rubric: [
            'Acknowledges she met her target and isn’t to blame',
            'Restates that the issue is the one-sided target',
            'Proposes working out the total cost together first',
          ],
        },
      },
      sayIt: 'Explain Goodhart’s law to a plant manager in 60 seconds, with one example of how a KPI can be gamed.',
      terms: [
        { term: 'Goodhart’s law', def: 'Once you judge people by a number, that number says less and less about how things really are, because everyone starts to steer by the number.' },
        { term: 'Gaming', def: 'Moving a number in a way that doesn’t improve what it was meant to show.' },
        { term: 'Cherry-picking', def: 'Doing the easy cases to hit a count, and leaving the hard ones.' },
        { term: 'Perverse incentive', def: 'A reward that encourages behaviour opposite to what was intended.' },
        { term: 'Threshold', def: 'The line between red and green on a KPI; results piling up just above it are a warning sign.' },
      ],
    },
    {
      id: 'perf.behaviour.campbell',
      gist: 'The more a number serves important decisions, the greater the pressure to corrupt it; keep numbers you want more of away from rewards.',
      title: 'Measuring to learn or to judge',
      pre: [
        {
          q: 'A plant pays a team bonus for every month without a recordable injury (one serious enough to be registered by law). What is the main risk?',
          options: ['People take fewer risks, so production slows down', 'The bonus becomes a fixed part of pay and loses its effect', 'Teams compete instead of helping one another', 'Injuries go unreported, so the number flatters safety'],
          answer: 'Injuries go unreported, so the number flatters safety',
          why: 'The cheapest way to keep the bonus is to keep injuries off the record. The number improves; the risks stay.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'What Campbell adds',
          teach: [
            'With gaming the number loses its meaning. Something worse can happen: the work itself gets worse. The social scientist Donald T. Campbell described this in a paper published in 1979: the more a number is used for important decisions, the more it is open to corruption pressures, and the more it distorts the very work it was meant to monitor. He wrote about government figures, such as test scores and crime figures. That it works the same way in a company is plausible.',
            'Say a supervisor is judged on the number of jobs closed. Jobs can then be half done and closed quickly. The number rises, and later the machine stops again. This is called Campbell’s law. It is a pattern he argued with examples, not a law of nature.',
          ],
          why: [
            'With an important decision much is at stake. Then it pays to bend the work to fit the count.',
            'A corrupted number you could still correct. Badly done work is already in the machine or with the customer.',
          ],
          simpler: [
            'Think of a cook judged on how fast plates go out. He can stop the clock too early, but he can also serve half-cooked meat. The first only spoils the figure, the second spoils the food.',
            'Think of a gardener paid per lawn mown. He mows fast and skips the edges. The number of lawns is right, the garden is not.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'safety',
          title: 'Safety as the example',
          model: { id: 'perf.behaviour.campbell.safety', after: 1 },
          teach: [
            'Safety shows it sharply. A bonus for months without injury can lead people to hide injuries or record them as first aid, that is, as minor injuries outside the accident register. The American regulator OSHA warned in a 2012 memo that incentives which stop people from reporting can be unlawful under American law. In 2018 OSHA added that rewarding a low injury count is allowed, as long as it does not discourage reporting.',
            'Near misses, events in which someone could have been hurt, then get reported less too. In the made-up chart, recordable injuries and reported near misses fall together. That may be safer work, but it may also be silence. So ask what happens when someone reports something. A workplace where people report problems and near misses early has a good reporting culture. More is in Safety on the floor and in the substation (Safety indicators: LTIF, leading indicators and Campbell’s law).',
          ],
          why: [
            'The bonus rewards a low count, not safe work. Not reporting is the quickest way to keep that count low.',
            'A near miss is your early warning. If it disappears, you only learn something once someone is really hurt.',
          ],
          simpler: [
            'Think of a smoke alarm you pull off the wall out of irritation. The house is quiet but no safer. You just no longer hear when something smoulders.',
            'Think of a house where nobody mentions the loose step any more, because grumbling follows. The step stays loose until someone falls.',
          ],
          pictures: [{ id: 'perf.behaviour.campbell.silence', alt: 'Two lines over three years: recordable injuries fall, and reported near misses fall with them.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'use',
          title: 'Learn or judge',
          model: { id: 'perf.behaviour.campbell.use', after: 0 },
          teach: [
            'You can use the same number in two ways; Robert Austin (1996) wrote about this. Informational measurement is for getting to know the process and improving it. Motivational measurement is meant to steer what the measured people do, for instance by rewarding or punishing them. If a number does not cover everything that matters and you steer by it anyway, people may start serving the number instead of the work.',
            'So choose before the start which use a number has, and say it out loud: “This is for learning; nobody is judged on it.” Say it only if it is true. If the number turns up in an appraisal later, nobody will believe you next time. Experts disagree on whether one number can serve both uses. If in doubt, keep it for learning.',
          ],
          why: [
            'The same number asks something different of people. To learn you want to see the bad news; to judge, they want to hide it.',
            'Otherwise people guess what it is for, and whoever is unsure assumes the worst.',
          ],
          simpler: [
            'Think of a driving lesson and a driving test. In the lesson you show your mistakes to learn from them. In the test you hide them. Same car, different behaviour.',
            'Think of a diary. If you know your boss reads it, you write differently. So say honestly who is reading along.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'away',
          title: 'What you do not reward',
          teach: [
            'Some numbers you want to see higher: near misses reported, faults the team found itself, problems someone raises. Hang a penalty or a bonus on them and you teach people something other than what you mean. Thank people for the count instead of punishing it. So: when there are many, say thank you and do not grumble.',
            'Do not put a league table on them either. Teams may then report for the score, or keep quiet. Let each team see its own trend.\n\nPut leading numbers beside the injury count too. They tell you something before anyone gets hurt, such as safety walks done and actions closed. The injury count is lagging: you only see it once things have gone wrong.',
          ],
          why: [
            'Such a number is news about problems. Make that news costly for whoever brings it and it stops coming.',
            'A league table turns a report into a performance against others. Then it is no longer about what happens on the floor.',
          ],
          simpler: [
            'Think of a family doctor. You want patients to come with complaints. If every visit brings a lecture, they stay home and you see the illness too late.',
            'Think of neighbours who keep score of who reports a gas smell most often. One calls to win, another no longer dares. Neither helps the house.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. A metal plant has a board at the gate counting days without a lost-time injury, and a team bonus at every 100 days. Over two years, recordable injuries fell from 9 to 2 a year. In the same period, first-aid cases in the logbook rose from 30 to 55, and reported near misses fell from 120 to 40 a year. Headcount and hours stayed the same.',
            ask: 'What do you read in these numbers, and what do you propose?',
            reveal: 'The pattern suggests silence rather than safety: first aid rising while recordables fall points to injuries being classified down, and the drop in near misses to people no longer reporting. Check a sample of first-aid cases with the safety officer, and ask people in confidence what happens when they report.\n\nPropose taking the bonus off the injury count, thanking teams for near misses reported, and putting leading numbers, like safety walks and actions closed, on the board next to the injuries. The employer and HR decide on the bonus.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'What you hear in projects: “Since the bonus came in, our safety numbers have never been better. Strange, the floor doesn’t feel any safer.”',
      recall: [
        {
          q: 'A police team is judged on its number of fines. That number then soon says less about how safe the area is. What else is likely to go wrong?',
          options: ['It takes too much time to count the fines', 'The numbers of two teams cannot be compared', 'The best officers move on to another team', 'The police work itself gets worse because of it'],
          answer: 'The police work itself gets worse because of it',
          why: 'Officers then stand where fines are easy to write, and a burglary has to wait. Then the police work itself gets worse, and the area suffers for it. The social scientist Campbell described this second kind of damage.',
        },
        {
          q: 'A plant reported 120 near misses last year and 40 this year, with the same people and hours. By what percentage did the number of reports fall? Round to one decimal place.',
          hint: 'Divide the drop by last year’s count, not by this year’s.',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          why: '120 − 40 = 80 fewer reports, and 80 ÷ 120 = 66.7%. You divide by last year’s number, because that is where you started. Do not cheer too soon: perhaps not less happens, but people no longer dare to report it.',
        },
        {
          q: 'The researcher Robert Austin says you can use a number to learn from, or to reward and punish people with. Which manager uses it to learn from?',
          options: ['He links a bonus to the number of breakdowns per shift', 'He makes a ranking that shows the number per shift', 'He uses the breakdowns to find where the machine jams', 'He calls in a shift that has many breakdowns'],
          answer: 'He uses the breakdowns to find where the machine jams',
          why: 'He finds out how the work runs, and nobody suffers when the number is bad. Then people stay honest. If a bonus, a ranking or a talk depends on it, they start making the number look better. Austin calls the first informational measurement.',
        },
        {
          q: 'A company gives teams a bonus on their numbers. With which number is that the most dangerous?',
          options: ['The number of parts a team makes per shift', 'The number of near misses in a team', 'The energy cost of a team per tonne of product', 'The share of orders a team ships on time'],
          answer: 'The number of near misses in a team',
          why: 'You only see a near miss if someone tells you. If that costs the team a bonus, everyone keeps quiet, and you only hear of it when someone really gets hurt. The other three numbers come from measurements, not from what someone reports.',
        },
      ],
      practice: [
        {
          q: 'A call centre judges agents on the number of calls handled. Which observation shows that the work itself has got worse too?',
          options: ['The number of calls per hour has risen sharply in three months', 'Agents say they do not think the number is a fair one', 'Customers call back more because their question was not solved', 'The team leader now discusses the number weekly, not monthly'],
          answer: 'Customers call back more because their question was not solved',
          why: 'A higher count can be better work too. Questions left unsolved show that the service itself is going backwards.',
        },
        {
          q: 'Injuries have fallen since the injury bonus. Which data help you see whether it is safer or merely quieter? Choose all that apply.',
          kind: 'all',
          options: ['The number of teams that got the bonus this year', 'The first-aid cases in the same period', 'The number of days the board has been green', 'The near misses reported in the same period', 'What people tell you in confidence about reporting'],
          answers: ['The first-aid cases in the same period', 'The near misses reported in the same period', 'What people tell you in confidence about reporting'],
          why: 'Those three show whether injuries and reports have shifted. Bonuses and green days follow from the very number you want to check.',
        },
        {
          kind: 'best',
          q: 'Teams log downtime minutes to find causes. HR wants to put the same number into appraisals. What is the best advice?',
          options: ['Use the number for both and say honestly beforehand that it counts', 'Leave the logging to the team leader, so that teams stay honest', 'Stop logging the minutes until HR has thought of something else', 'Keep the number for learning and pick something else to appraise'],
          answer: 'Keep the number for learning and pick something else to appraise',
          close: 'Use the number for both and say honestly beforehand that it counts',
          why: 'Being honest is good, but an appraisal makes the logging suspect. You then lose the minutes you needed for learning.',
        },
        {
          q: 'A company wants teams to report the faults they find themselves, and is going to count those reports. Put the steps in a logical order.',
          kind: 'order',
          items: ['Agree with management that the count stays out of rewards', 'Tell the teams what has been agreed: the counting is only for learning', 'Thank them for the reports that come in after that explanation and act on them', 'Check after a few weeks whether the teams keep reporting, now they see what happens'],
          why: 'First make sure your promise holds, then say it, then keep it, and only then can you see whether it works.',
        },
      ],
      situation: {
        scene: 'The group safety director of a packaging company wants “days without injury” on every team board on the floor, with a monthly league table of all plants. One plant manager asks what you think before he answers her.',
        ask: 'What do you advise him?',
        model: 'I’d say the intent is right but a league table on injuries rewards silence: plants and teams will compete on not reporting. I’d suggest he keep reporting injuries honestly to the group, but propose leading numbers on the team boards, like near misses reported and safety actions closed, with no ranking. And offer to show after three months what the boards are telling him.',
        rubric: [
          'Supports the aim and names the under-reporting risk',
          'Separates honest reporting to the group from steering on the floor',
          'Proposes leading safety numbers without ranking',
        ],
        pushback: {
          lines: [
            'She’s my boss’s peer. I can’t just tell her the group’s idea is wrong.',
            'Without a ranking, plants won’t take safety seriously.',
          ],
          model: 'You don’t have to call it wrong; you can offer to test a version in your plant. Reports and closed actions on the board, no league table, and injuries reported honestly to the group. After three months you show her what the boards are telling you. Shall I write you the one-page proposal?',
          rubric: [
            'Acknowledges the political position he is in',
            'Offers an alternative to the ranking that shows safety counts',
            'Offers a trial as a next step with no loss of face',
          ],
        },
      },
      sayIt: 'Explain Campbell’s law in 60 seconds, with one safety example from a plant.',
      terms: [
        { term: 'Campbell’s law', def: 'The more a number is used for important decisions, the more it is corrupted and the more it distorts the work it monitors (Campbell, 1979).' },
        { term: 'Near miss', def: 'An event that could have hurt someone but did not; an early warning you want reported.' },
        { term: 'Informational measurement', def: 'Using a number to learn about and improve the process.' },
        { term: 'Motivational measurement', def: 'Using a number to steer what people do, for instance with reward or punishment; can invite distortion when the measure is incomplete.' },
        { term: 'Reporting culture', def: 'A workplace where people raise problems and near misses early because it is safe and useful.' },
      ],
    },
    {
      id: 'perf.behaviour.redesign',
      gist: 'Ask beforehand how the number could be got round, then trial it with an end date and a stop rule.',
      title: 'Introducing a number that stays honest',
      pre: [
        {
          q: 'In two weeks planning gets a new number: orders ready on the promised day. Whom do you ask first how it could be got round?',
          options: ['The manager who thought up the goal and will discuss the number', 'The planners and technicians who work with the orders every day', 'The controller who will pull the number from the system every month', 'A fellow consultant who has seen such numbers at other companies'],
          answer: 'The planners and technicians who work with the orders every day',
          why: 'They know which fields you can move and what nobody checks in practice. The others only see that afterwards.',
        },
      ],
      parts: [
        {
          id: 'beat',
          title: 'How would you get round it?',
          teach: [
            'Working out yourself how to hit a number without improving anything helps. The people who do the work know it better. Ask them before the start. They know the back doors you do not see, such as a date you can move in the system.',
            'Ask without distrust: “Say this number has to be green on Friday and it will not work out. What can you do then?” Write the answers down, without names. This is common advice; that it prevents gaming is not proven. You do know beforehand where to look.',
          ],
          why: [
            'Afterwards you only see the way out once the number has misled for months. Beforehand you can still set something against it.',
            'Ask who means to fiddle and everyone goes quiet. Ask what could be done and it is a technical question.',
          ],
          simpler: [
            'Think of a new cloakroom at a party. Ask the guests how someone could walk off with a coat, and you know where to stand.',
            'Think of a fire drill. You do not ask who wants to set the place alight, but which door sticks. Everyone points to it at once.',
          ],
          ask: ['r0'],
        },
        {
          id: 'beside',
          title: 'What you put beside it',
          model: { id: 'perf.behaviour.redesign.beside', after: 1 },
          teach: [
            'From the back doors people name, pick the one or two that do the most harm and set something against them. A second number shows the side effect, such as the number of orders whose promised date was moved.',
            'Not everything fits in a number. So plan a spot check too: every week you look on the floor at a few orders to see whether they match what is recorded. Agree beforehand who does it and tell everyone. It is not a trap.',
          ],
          why: [
            'Every extra number costs time and attention. So you choose the ways out that really hurt and leave the rest.',
            'Half-done work marked as finished shows in no report. You only see it by going to look.',
          ],
          simpler: [
            'Think of a baker who counts loaves. He also tastes one now and then, because the counter does not know whether the bread is baked through.',
            'Think of ticket checks on a train. You announce that someone sometimes looks. That is no trap; it makes the agreement believable.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'trial',
          title: 'The trial and the stop rule',
          teach: [
            'Do not introduce a number for ever. Start with a trial in one team, with an end date on which you decide together: keep, change or stop. Then someone can say it does not work without losing face.',
            'Agree a stop rule too: when do you stop early? Make it something you can observe, known beforehand, such as: “If more than one order in ten changes date, we stop and adjust.” Also name who takes that decision.',
          ],
          why: [
            'Once a number is on the board, nobody likes taking it down. With a date it becomes an ordinary agreement.',
            'Without a limit set beforehand you will always find a reason afterwards to carry on a little longer.',
          ],
          simpler: [
            'Think of a new route to work. You try it for two weeks and agree when you will turn back sooner, say if you are late twice.',
            'Think of a trial period on a subscription. You know when you choose, and you can leave without a fuss.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bent',
          title: 'If figures do not add up',
          teach: [
            'If you see danger, tell the supervisor on the floor at once and say that you are doing so.\n\nIf figures do not add up, first check whether it is a mistake: a different definition, a wrong date, a double count. If you see signs of fraud, tell only your own project lead what you saw or heard. He follows the client’s rules. Do not dig and do not confront anyone. There is more on this in the lesson What do you do with what you hear?',
            'If those signs are not there, ask the person who recorded it what happened. Say beforehand that you cannot keep it to yourself. Then go to the owner of the number. Then agree what changes in the number. This order is craft, not a proven method. How you correct is covered in the lesson Who may change a number?',
          ],
          why: [
            'A difference is often harmless. Come with an accusation that turns out wrong and the trust is gone.',
            'That gives someone the chance to explain, and he knows beforehand where he stands. It is fairer than going behind his back.',
          ],
          simpler: [
            'Think of a till that does not add up. First you count again. Only then you ask your colleague what happened, and you say the manager will hear too.',
            'Think of a neighbour whose hedge hangs over your garden. You measure first, then ring the bell, and mention that you will discuss it with the landlord too.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'page',
          title: 'The plan on one page',
          model: { id: 'perf.behaviour.redesign.page', after: 0 },
          teach: [
            'Put the plan on one page, so the team sees what is coming and can argue back. Five lines, and for each line what goes in it:\n\nThe number: what you count.\nThe second number: which side effect it shows.\nThe spot check: who checks what.\nThe end date: when you decide.\nThe stop rule: when you stop early.\n\nOn the end date you take out the page and choose: keep, change or stop. If the second number got worse, you do not know whether the work is better.',
          ],
          why: [
            'What fits on one page, everyone reads. What sits in a report is mostly read by its writer.',
          ],
          simpler: [
            'Think of a recipe on a card. Whoever cooks sees at once what goes in, how long it takes and when it has to come off the heat.',
          ],
          pictures: [{ id: 'perf.behaviour.redesign.plan', alt: 'Table with the five lines of the trial plan: number, second number, spot check, end date and stop rule.' }],
          example: {
            kind: 'faded',
            text: 'This example is made up. A workshop wants the share of maintenance orders ready on the promised day on the board. Technicians named two back doors: moving the promised date, and reporting a job as ready while something still has to follow. One crew is willing to take part.',
            ask: 'Fill in the five lines of the plan.',
            reveal: '• The number: share of orders ready on the first promised day.\n• The second number: number of moved dates.\n• The spot check: every week the team leader walks through five jobs reported ready.\n• The end date: in six weeks, and the crew has a say.\n• The stop rule: stop and adjust if more than one date in ten moves; the workshop manager decides.\n\nWrite down what the technicians named, without names.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Before we put this up: how would you get it green if it wasn’t working out?”',
      recall: [
        {
          q: 'Before a trial starts, you ask planners how they could get round the new number, orders ready on the promised day. One says: “Then I just move that date a week later.” The team leader wants to tell him off. What do you do?',
          options: ['Explain to him that this is not allowed and that the system will record it', 'Call off the trial, since the number is clearly easy to get round', 'Write the answer down and keep track of date changes in the trial', 'Ask the team leader to collect the answers himself from now on, with names'],
          answer: 'Write the answer down and keep track of date changes in the trial',
          why: 'This is the answer you asked for. Tell him off and nobody will say again how the number can be got round.',
        },
        {
          q: 'Technicians are about to get a number for how many jobs they report ready. They tell you how to get round it: report a half finished job as ready anyway. Which check shows that soonest?',
          options: ['Checking a few orders reported ready on the floor every week', 'Comparing the monthly total of orders reported ready with last year', 'Having the crew itself report when an order is not finished yet', 'Setting the target for orders reported ready a good deal lower'],
          answer: 'Checking a few orders reported ready on the floor every week',
          why: 'Half work called ready cannot be seen in the system. Looking on the floor shows it; totals and self-reports do not.',
        },
        {
          kind: 'best',
          q: 'A manager wants to introduce the new number in five crews at once, as a trial takes time. What is the best proposal?',
          options: ['Five crews at once, with a stop rule in case it goes wrong', 'Five crews at once, and in a year look at what happened', 'Try one crew until the figures are good enough for the rest', 'One crew, six weeks, with an end date and a stop rule'],
          answer: 'One crew, six weeks, with an end date and a stop rule',
          close: 'Five crews at once, with a stop rule in case it goes wrong',
          why: 'A stop rule helps, but with five crews at once the ways out settle in everywhere. “Until it is good enough” has no moment of decision.',
        },
        {
          q: 'A team leader gave six orders an earlier ready date than the logbook shows. It is no system fault, it may still be a mistake, and no money or safety hangs on it. What do you do first?',
          options: ['Ask him what happened and say that you cannot keep it to yourself', 'Mail the plant manager the six orders before you speak to the team leader', 'Put the six dates right yourself and then not mention it to anyone again', 'Promise him it stays between you two if he stops doing it from now on'],
          answer: 'Ask him what happened and say that you cannot keep it to yourself',
          why: 'With no sign of fraud or danger the person who recorded it gets the first chance, and knows at once it will not stay between you.',
        },
        {
          kind: 'best',
          q: 'A crew tried a new number for six weeks, orders ready on the promised day. The number rose, but that date was moved twice as often as before. The trial has now ended. What is the best proposal?',
          options: ['Roll it out to the other crews, as the number is up as intended', 'Roll it out to the other crews and deal with the moved dates separately later', 'Adjust and run one more trial, with the moving sorted out first', 'Drop the numbers in planning, since people get round them anyway'],
          answer: 'Adjust and run one more trial, with the moving sorted out first',
          close: 'Roll it out to the other crews and deal with the moved dates separately later',
          why: 'The number rose partly through shifting, so you do not know whether the work is better. Rolling out makes that way out normal.',
        },
      ],
      practice: [
        {
          q: 'For three new numbers you already know how people can get round them. Match each trick to the check that shows it.',
          kind: 'match',
          pairs: [
            ['Moving a date later', 'Number of moved dates'],
            ['Reporting half work ready', 'Spot check on the floor'],
            ['Splitting one large order', 'Counting the order lines'],
          ],
          why: 'Each check looks at exactly the trick you expect.',
        },
        {
          q: 'You are trying out a new number and agree a stop rule, to stop early if it goes wrong. What has to be settled for you to be able to use that rule? Select all that apply.',
          kind: 'all',
          options: ['Who takes the decision', 'At which observation you stop', 'An appeal to record the number honestly', 'A higher number for the weeks after', 'That everyone knows it beforehand'],
          answers: ['Who takes the decision', 'At which observation you stop', 'That everyone knows it beforehand'],
          why: 'Without an observation, a decider and prior knowledge, stopping becomes an argument afterwards. An appeal or a higher number decides nothing.',
        },
        {
          q: 'You find figures that do not add up. Nothing points to fraud or danger. Put the steps in the right order.',
          kind: 'order',
          items: ['Check whether another definition or a double count explains it', 'If it is not a counting error, ask the person who filled it in what happened', 'Tell the owner of the number what the person who filled it in said', 'Agree with that owner what changes about the number'],
          why: 'First rule out that it is harmless, then hear whoever filled it in, then go to the owner of the number, and only then change it.',
        },
      ],
      situation: {
        scene: 'A plant manager wants a new number on the board on Monday: “first time right”, the share of products finished without rework. He asks whether he can just put it up.',
        ask: 'What do you answer?',
        model: 'I would say: yes, as a trial in one crew. First I ask the people on the line how it could be got round. Then we put a second number and a spot check beside it, agree an end date and a stop rule, and write it on one page. That takes an hour or two this week.',
        rubric: [
          'Says yes to the number, but as a trial with limits',
          'Asks the people doing the work beforehand how to get round it',
          'Names a second number or spot check, an end date and a stop rule',
        ],
        pushback: {
          lines: [
            'That takes too long. I want it on the board on Monday.',
            'If you ask the team how they could cheat, you give them ideas.',
          ],
          model: 'Monday is fine, as a trial in one crew. They know the back doors already, or will find them soon enough. If we ask, we hear them too and can set something against them. Give me half an hour with two operators before the start. If it yields nothing, you have lost half an hour.',
          rubric: [
            'Meets the date without giving up the trial',
            'Explains that the people doing the work already know the ways out',
            'Asks for a small, concrete slot',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you introduce a new number with a trial, an end date and a stop rule.',
      terms: [
        { term: 'Back door', def: 'A way to hit the number without the work getting better.' },
        { term: 'Spot check', def: 'A small number of cases you walk through yourself to see whether the figure is right.' },
        { term: 'Stop rule', def: 'An observation agreed beforehand at which you end the trial early.' },
        { term: 'Owner of the number', def: 'The person responsible for what the number counts and what is done with it.' },
      ],
    },
  ],
};
