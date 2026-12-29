// pm.perform (EN): Performance management: the performance conversation and behaviour, and rhythm and system. The indicator lessons are in perf.kpis, the goal lessons in perf.goals, the lesson on variation in perf.variation.
export default {
  lessons: [
    {
      id: 'pm.perform.dialogue',
      gist: 'A performance conversation has three steps: facts, cause, agreement; do not jump from a red number to “try harder”.',
      title: 'The performance conversation',
      pre: [
        {
          q: 'A team’s weekly number went red, below its target on the board. What should the first question in a good performance review be about?',
          options: ['Who is responsible for the number and why it was missed', 'How fast the team can get the number back to green', 'Why nobody saw the drop coming in the weeks before', 'What the data shows: a real change or a normal week'],
          answer: 'What the data shows: a real change or a normal week',
          why: 'Agree on the facts first. Discussing causes or blame before you know whether anything really changed wastes the meeting.',
        },
      ],
      teach: [
        'A performance conversation is a short, regular talk about the numbers between a manager and the team or person who owns them; at team level often weekly, 15 to 30 minutes. It has three steps: facts, cause, commitment.\n\nMost reviews skip the middle and jump from a red number, one below target, to “try harder”.',
        'Facts. What does the number show, against which target, over which period? Is it a real change or a normal week?\n\nLook at the trend, six to eight points rather than one. Agree on the facts before discussing why. If the data is disputed, fix the data first, or the meeting turns into an argument about the data.',
        'Cause. Ask an open question, one that can’t be answered with yes or no: “What happened in the weeks that went well?” “Where did the jobs get stuck?” Go and look if you can.\n\nSeparate a one-off, a cause that won’t come back, like a storm, from a pattern, a cause that keeps returning, like materials late every Monday. If the first explanation is outside the team’s control, accept that part and ask which part was inside it.',
        'A commitment closes the conversation: one or two actions, each with an owner, a date and a way to see whether it worked. Next time, start with those actions.\n\nThe tone: hard on the numbers, soft on the people. The goal is to learn what to do, not to find who to blame. The skills behind it are in Leading people (Feedback that lands).',
        'What you see go wrong: the meeting becomes a status round where everyone reads out numbers; actions pile up without an owner; the manager answers his own questions. A useful habit: the owner of the number speaks first, the manager last.\n\nPractitioners argue about public versus private: a red number on a team board is open, but one person’s performance belongs in a private talk.\n\nA sharp question: “What did we agree last time, and did it work?”',
      ],
      example: {
        kind: 'worked',
        text: 'A grid operator, weekly review with crew lead Mark. Target: 85% of jobs start on the planned day. The last four weeks: 84, 86, 83 and 70%. Last week 40 jobs were planned and 12 didn’t start on the planned day. Mark opens with: “It was the weather. Nothing we could do.”\n\nFacts: 70% (28 of 40) is clearly below the normal 83 to 86%, so it is worth discussing.\n\nCause: you ask how the 12 missed jobs split. Mark checks: 5 were due to the storm, 7 to materials not being ready. You accept the storm as a one-off and focus on the part inside the team’s control, the materials.\n\nCommitment: Mark checks materials for next week’s jobs with the warehouse every Thursday. The next review starts with how that check went.',
      },
      said: 'What you hear in projects: “Before we talk about why, are we agreed on what the numbers say?”',
      recall: [
        {
          q: 'A team leader has missed the target. In the conversation you discuss the facts, the cause and a commitment. Which order works best?',
          options: ['Cause, facts, commitment', 'Facts, cause, commitment', 'Commitment, facts, cause', 'Facts, commitment, cause'],
          answer: 'Facts, cause, commitment',
          why: 'You agree on what happened, then why, then what you will do. Skipping the cause gives actions that don’t fix anything.',
        },
        {
          q: 'Which of these is a good commitment at the end of a performance conversation?',
          options: ['“We’ll try harder next week and keep a close eye on the planning”', '“Mark checks materials with the warehouse on Thursdays; we review next week”', '“People pay more attention to the planning, starting with tomorrow’s shift”', '“We’ll discuss it again at next month’s review, with the whole team there”'],
          answer: '“Mark checks materials with the warehouse on Thursdays; we review next week”',
          why: 'You know who does something, what he does and when, and next week you see whether it helped. “Everyone pays more attention” sounds good, but nobody feels responsible. And “we will discuss it again next month” is not an action.',
        },
        {
          q: 'A team lead blames a missed target entirely on something outside the team’s control. What is the best response?',
          options: ['Accept it, because he cannot do anything about it himself', 'Ask whether the team can work harder next time', 'Accept the outside part, and ask which part the team could influence', 'Agree on a lower target together for the coming weeks'],
          answer: 'Accept the outside part, and ask which part the team could influence',
          why: 'If the material really came late, it is unfair to wave that away. But perhaps the team could have reported it sooner. That is what you talk about, because they can do that differently themselves. If you accept it all or lower the target, it happens again next week.',
        },
        {
          q: 'Last week 40 jobs were planned and 30 started on the planned day. Of the 10 jobs that didn’t, 4 were held up by the weather and 6 by missing materials. What share of the missed jobs was due to missing materials, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the jobs lost to missing materials by all missed jobs, not by all planned jobs.',
          why: '6 of the 10 missed jobs: 6 / 10 = 60%.',
        },
      ],
      situation: {
        scene: 'You facilitate the monthly performance review at a parts manufacturer. On-time delivery for one value stream (all the steps one product family goes through, from order to shipping) dropped from 92% to 81%. The plant manager turns to the team leader in front of everyone: “This is unacceptable. What are you going to do about it?” The team leader goes quiet.',
        ask: 'What do you say, as the facilitator?',
        model: 'I’d step in calmly: “Can we first look at what the data shows? Then we’ll get to actions.” I’d show the trend and ask whether the drop is spread over the month or in one week. Then ask the team leader open questions about where orders got stuck. And I’d close with one or two actions, each with an owner and date, which we check first next month.',
        rubric: [
          'Brings the meeting back to the facts without attacking the plant manager',
          'Asks open questions about the cause before actions',
          'Ends with concrete actions with owner and date',
        ],
        pushback: {
          lines: [
            'I don’t need a process lesson. I need to know who fixes this.',
            'We’ve been looking at data for months. It’s time for consequences.',
          ],
          model: 'Understood, you want an owner, and you’ll get one before we leave this room. Give us ten minutes to find where the orders got stuck, so the owner fixes the right thing. If we skip that, we’ll be here next month with the same number. I’ll write down the action, the owner and the date, and we open next month’s review with it.',
          rubric: [
            'Acknowledges his need for ownership and urgency',
            'Restates why ten minutes on the cause matters',
            'Commits to an action with an owner and date in this meeting',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how to run a good performance conversation when a number has gone red.',
      terms: [
        { term: 'Performance conversation', def: 'A short, regular talk about the numbers: facts, cause, commitment.' },
        { term: 'Open question', def: 'A question that can’t be answered with yes or no, such as “Where did the jobs get stuck?”' },
        { term: 'One-off', def: 'A cause that won’t repeat, like a storm, as opposed to a pattern.' },
        { term: 'Pattern', def: 'A cause that keeps coming back, like materials that are late every Monday.' },
        { term: 'Commitment', def: 'An action with an owner, a date and a way to check whether it worked.' },
      ],
    },
    {
      id: 'pm.perform.gaming',
      gist: 'Once a measure becomes a target it stops being a good measure: people move the number without improving what it shows.',
      title: 'Gaming and perverse incentives',
      pre: [
        {
          q: 'A customer service team is rewarded for short average call times. What is a likely side effect?',
          options: ['Agents hang up before the problem is solved, so customers call back', 'Customers get better help, because agents get to the point faster', 'Fewer customers call, because answers are quicker to get', 'Nothing much changes, because agents ignore the reward'],
          answer: 'Agents hang up before the problem is solved, so customers call back',
          why: 'The cheapest way to shorten calls is to end them early. The number improves while the service gets worse.',
        },
      ],
      teach: [
        'Goodhart’s law goes back to economist Charles Goodhart (1975), who warned that a statistic used for control starts to behave differently. The phrasing everyone quotes is anthropologist Marilyn Strathern’s (1997): “When a measure becomes a target, it ceases to be a good measure.”\n\nPut pressure on one number and people find the cheapest way to move it. That is gaming: moving the number without improving what it was meant to show.',
        'Typical forms: shifting work, cost or defects just outside the measured period or scope; cherry-picking, doing the easy jobs to hit a count and leaving the hard ones; redefining what counts; and plain fudging of the data.\n\nA perverse incentive is a reward that encourages the opposite of what you wanted. Steve Kerr named it in his 1975 article “On the Folly of Rewarding A, While Hoping for B”.',
        'The textbook case is Wells Fargo. Under aggressive cross-selling targets, staff opened accounts customers never asked for: about 1.5 million deposit accounts and 565,000 credit cards in the 2016 regulator findings, later estimated at up to 3.5 million accounts. The bank paid $185 million in fines in 2016, and $3 billion in 2020 to settle criminal and civil charges.\n\nNobody designed fraud; the targets and the pressure made it the easiest way to look good.',
        'How to spot it: the number improves but nothing around it does.\n\nSudden jumps right before the deadline. Results that cluster just above the threshold, the line between red and green. Paired numbers moving the wrong way, like on-time delivery up while complaints rise too. And ask the floor: “What do people do to make this number green?”',
        'Prevention: pair indicators, keep some numbers for learning only with no bonus attached, change the definition when you see gaming, and look at the work itself. Most gaming isn’t done by bad people; it is a reasonable answer to a badly designed system, so fix the system first.\n\nExperts argue whether bonuses should hang on single KPIs at all. A sharp question: “If you wanted to hit this number without improving anything, how would you do it?”',
      ],
      example: {
        kind: 'worked',
        text: 'A grid operator links a team bonus to “share of outages restored within 4 hours”. In one quarter it goes from 88% to 97%. In the same quarter, outages that return at the same address within 30 days go from 6 to 14 per 100 restored outages.\n\nThe suspicion: the clock is being stopped with temporary fixes. Power is back fast, but the real repair is left for later or not done.\n\nCheck, don’t accuse: you compare restored outages with follow-up work orders (the jobs created to finish a repair), and ask crews what they do to make the 4 hours.\n\nThen fix the system: pair the 4-hour number with repeat outages within 30 days, and propose taking the bonus off the single number. How the same pressure can damage the work itself is the next lesson.',
      },
      said: 'What you hear in projects: “That number got a lot better very fast. What did people have to do to make it green?”',
      recall: [
        {
          q: 'The British economist Goodhart warned about what happens when people are judged on one number. Which example fits his warning?',
          options: ['A team does not measure its mistakes, so nobody works on them', 'Salespeople visit just anyone, so that their number of visits rises', 'A few machines cause most of the breakdowns in the plant', 'A two-day job takes a week, because that much time is available'],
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
          hint: 'Subtract the old repeat rate from the new one; both are counted per hundred restored outages.',
          why: 'From 6% to 14% is a rise of 14 − 6 = 8 percentage points. (In relative terms that is a rise of about 133%, which is why you say “points” to be clear.)',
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
        { term: 'Goodhart’s law', def: 'Once you judge people by a number, that number says less and less about how things really are, because everyone starts to steer on the number.' },
        { term: 'Gaming', def: 'Moving a number in a way that doesn’t improve what it was meant to show.' },
        { term: 'Cherry-picking', def: 'Doing the easy cases to hit a count, and leaving the hard ones.' },
        { term: 'Perverse incentive', def: 'A reward that encourages behaviour opposite to what was intended.' },
        { term: 'Threshold', def: 'The line between red and green on a KPI; results piling up just above it are a warning sign.' },
      ],
    },
    {
      id: 'pm.perform.campbell',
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
      teach: [
        'Campbell’s law comes from social scientist Donald T. Campbell, in a paper from the mid-1970s, published in 1979: the more a number is used for important decisions, the more it is open to corruption pressures, and the more it distorts the very work it was meant to monitor.\n\nGoodhart’s law, from the previous lesson, says the number stops meaning what it did. Campbell adds that the work itself gets worse.',
        'Safety shows it clearly. A bonus for injury-free months can make people hide injuries or record them as first aid. In a 2012 memo, OSHA, the US workplace safety regulator, warned that incentives whose loss would stop a reasonable worker from reporting an injury can be unlawful discrimination under US law.\n\nWorse, near misses, events that could have hurt someone but didn’t, stop being reported too. The plant loses its early warnings exactly when it thinks it is safest.',
        'Robert Austin (Measuring and Managing Performance in Organizations, 1996) separates two uses of the same number. Informational measurement is for learning about and improving the process. Motivational measurement is for rewarding or punishing people.\n\nBecause almost no measure covers everything that matters, motivational use invites people to serve the measure instead of the work. Decide which use a number has, and say it out loud.',
        'Design for learning. Keep numbers you want more of away from pay: near misses reported, defects found by the team, problems escalated. Thank people for the count instead of punishing it.\n\nWatch pairs: if near misses fall together with injuries, suspect silence, not safety. And use leading safety numbers, such as safety walks done and actions closed, next to the lagging injury count.',
        'A reporting culture, where people raise problems early because it is safe and useful, takes years to build and one public blame session to break.\n\nExperts argue whether a number can serve both uses; many plants keep a few numbers for judging and many more for learning only.\n\nA sharp question: “If someone reported a problem tomorrow, would this number make him look bad?”',
      ],
      example: {
        kind: 'faded',
        text: 'A metal plant has a board at the gate counting days without a lost-time injury, and a team bonus at every 100 days. Over two years, recordable injuries fell from 9 to 2 a year. In the same period, first-aid cases in the logbook rose from 30 to 55, and reported near misses fell from 120 to 40 a year. Headcount and hours stayed the same.',
        ask: 'What do you read in these numbers, and what do you propose?',
        reveal: 'The pattern suggests silence rather than safety: first aid rising while recordables fall points to injuries being classified down, and the drop in near misses to people no longer reporting. Check a sample of first-aid cases with the safety officer, and ask people in confidence what happens when they report.\n\nPropose taking the bonus off the injury count, thanking teams for near misses reported, and putting leading numbers, like safety walks and actions closed, on the board next to the injuries.',
      },
      said: 'What you hear in projects: “Since the bonus came in, our safety numbers have never been better. Strange, the floor doesn’t feel any safer.”',
      recall: [
        {
          q: 'A police team is judged on its number of fines. Goodhart already said: then that number says less about how safe the area is. Campbell added a second kind of damage. Which one?',
          options: ['It takes too much time to count the fines', 'The numbers of two teams cannot be compared', 'The best officers move on to another team', 'The police work itself gets worse because of it'],
          answer: 'The police work itself gets worse because of it',
          why: 'Officers then stand where fines are easy to write, and a burglary has to wait. Then it is not just the number that is less true: the police work itself gets worse. That is worse than a number that says nothing, because the area suffers.',
        },
        {
          q: 'A plant reported 120 near misses last year and 40 this year, with the same people and hours. By what percentage did the number of reports fall? Round to one decimal place.',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the drop by last year’s count, not by this year’s.',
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
      situation: {
        scene: 'The group safety director of a packaging company wants “days without injury” on every tier 1 board, with a monthly league table of all plants. The plant manager of one plant asks you what you think before he answers her.',
        ask: 'What do you advise him?',
        model: 'I’d say the intention is right, but a league table on injuries invites silence: plants and teams will compete on not reporting. I’d suggest he agrees to report injuries honestly to the group, but proposes leading numbers on the tier 1 boards, like near misses reported and safety actions closed, with no ranking. And offer to compare near-miss reporting between plants as a sign of a healthy reporting culture.',
        rubric: [
          'Supports the aim while naming the risk of under-reporting',
          'Separates honest reporting to the group from steering on the floor',
          'Proposes leading safety numbers without ranking',
        ],
        pushback: {
          lines: [
            'She’s my boss’s peer. I can’t just tell her the group’s idea is wrong.',
            'Without a ranking, plants won’t take safety seriously.',
          ],
          model: 'You don’t have to call it wrong; you can offer to pilot a version in your plant. Rank on something you want more of, like near misses reported and actions closed, and keep the injury count honest and unranked. Then you show her after three months what the boards tell you. Shall I write the one-page pilot proposal for you?',
          rubric: [
            'Acknowledges the political position he is in',
            'Restates why ranking injuries backfires',
            'Offers a pilot as a face-saving, concrete next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds Campbell’s law with one example from plant safety.',
      terms: [
        { term: 'Campbell’s law', def: 'The more a number is used for important decisions, the more it is corrupted and the more it distorts the work it monitors (Campbell, 1979).' },
        { term: 'Near miss', def: 'An event that could have hurt someone but didn’t; an early warning you want reported.' },
        { term: 'Informational measurement', def: 'Using a number to learn about and improve the process (Austin, 1996).' },
        { term: 'Motivational measurement', def: 'Using a number to reward or punish people; invites distortion when the measure is incomplete (Austin, 1996).' },
        { term: 'Reporting culture', def: 'A workplace where people raise problems and near misses early because it is safe and useful.' },
      ],
    },
    {
      id: 'pm.perform.coach',
      gist: 'The leader’s first reaction to red decides whether people keep reporting; as a coach, observe first, then give feedback in private.',
      title: 'Coaching the leader in the review',
      pre: [
        {
          q: 'Two hospital wards have equally serious patients and equally experienced nurses. Ward A works together better, but reports far more medication errors than ward B. What is the most likely explanation, following researcher Amy Edmondson?',
          options: ['On A trust is greater, so people look less for errors', 'On A the management is stricter, so it counts more errors', 'On A it is busier, so more goes wrong as well', 'On A it is safer to speak, so you hear about more'],
          answer: 'On A it is safer to speak, so you hear about more',
          why: 'Probably B makes as many errors, but there they stay under the table. In Edmondson’s study it was the better teams that reported more. Strict management often works the other way: people report less. So do not be pleased too soon with a ward that reports nothing.',
        },
      ],
      teach: [
        'Psychological safety, in Amy Edmondson’s 1999 definition, is a shared belief that the team is safe for interpersonal risk-taking: speaking up, admitting a mistake, bringing a red number. Her earlier hospital study found that the better nursing teams reported more medication errors, apparently because they felt safe to.\n\nIn a performance review, the leader’s first reaction to red decides whether red keeps appearing.',
        'Observe before you coach. In a plant manager’s review, watch who talks most, how many questions he asks against statements he makes, his first words at a red number (“Who?” or “What happened?”), and whether anyone brings a problem that isn’t on the board yet.\n\nA simple observation sheet works: tally his questions and statements, and note his first words at each red.',
        'Give feedback privately and soon after, about specific behaviour and its effect: “When line 2 showed red, your first question was who was on shift. After that, nobody raised another problem.” Then ask what he wanted to achieve.\n\nThe basics are in Leading people (Feedback that lands); speaking up to someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior).',
        'Agree one behaviour to try, not five. For example: at every red number, his first question is “What do we know so far?” Agree a small signal you may give in the meeting, and review together after two weeks.\n\nModel it yourself when you facilitate. Leader standard work, in Land (Leader standard work and the gemba walk), puts him in these meetings; your coaching makes that time count.',
        'What goes wrong: the consultant becomes the leader’s bodyguard or his scold; feedback given in front of his team; only the juniors get coached.\n\nSome argue that safety means lower standards. Edmondson disagrees: she pairs high safety with high standards. Her four zones and her toolkit for leaders are in Leading people (Building psychological safety).\n\nA sharp question for the leader: “What did people stop telling you after the last review?”',
      ],
      example: {
        kind: 'faded',
        text: 'You sit in on a plastics plant manager’s weekly review with his department heads. In 30 minutes you tally 42 statements and 6 questions from him. At both red KPIs his first words are “Who was on that shift?” No department head brings up a problem that isn’t already on the board. Afterwards he asks you: “Good meeting, right?”',
        ask: 'How do you give him feedback, and what do you propose?',
        reveal: 'Ask first how he saw it, then give the facts privately: “I counted 42 statements and 6 questions from you. At both reds your first question was who was on shift. After that, nobody raised anything new.” Ask what he wants from the meeting; most leaders say they want to hear problems early.\n\nPropose one change: at each red, his first question is “What do we know so far?”, and you tally again next week.',
      },
      said: 'What you hear in projects: “My door is always open. Nobody ever comes in with problems, so things must be going fine.”',
      recall: [
        {
          q: 'In 30 minutes of a plant manager’s review you tally 42 statements and 6 questions from him. What share of his contributions were questions, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Add questions and statements to get all his contributions, then take the questions’ share.',
          why: '42 + 6 = 48 contributions; 6 / 48 = 0.125, so 12.5% were questions.',
        },
        {
          q: 'You visit four teams and want to know where it is “psychologically safe”: where people dare to say what goes wrong. In which meeting do you see that most clearly?',
          options: ['The meeting where people quickly agree with one another', 'The meeting where a mistake is forgiven and they move on', 'The meeting where someone brings up their own mistake', 'The meeting where the mood is good and people laugh a lot'],
          answer: 'The meeting where someone brings up their own mistake',
          why: 'Naming your own mistake takes courage, and you only do it if it is not held against you. A good mood or quick agreement may mean that nobody dares to say anything difficult. Forgiving a mistake is kind, but if you move on at once, you learn nothing from it. Safe is not the same as easy.',
        },
        {
          q: 'A plant manager cut off a team leader three times. After that nobody said anything, while he wants people to report problems. An hour later you talk to him in private. How do you begin?',
          options: ['“You cut Jan off three times. After that it went quiet.”', '“Your meeting did not feel safe for people today.”', '“A few team leaders think you are a poor listener.”', '“Next time, let your people finish what they are saying.”'],
          answer: '“You cut Jan off three times. After that it went quiet.”',
          why: 'This is what you saw and what happened next, and there is no arguing about that. Then ask what he wanted to achieve with the meeting. A tip can come after that: if it comes first, he does not know why. With a judgement, or what others think, he starts to defend himself.',
        },
        {
          q: 'You help a plant manager to start differently at a red number, so that people keep reporting problems. Which first question helps?',
          options: ['“Who was on that shift?”', '“Why didn’t anyone catch this?”', '“Who will fix this red number by Friday?”', '“What do we know so far?”'],
          answer: '“What do we know so far?”',
          why: 'A question about facts invites information. “Who?” and “why didn’t anyone?” teach people to hide the next red.',
        },
      ],
      situation: {
        scene: 'You facilitate the monthly review at a metal parts plant. When the scrap number of the press shop is red for the third month, the plant manager says to its team leader in front of everyone: “If this happens again, we’ll need to talk about your position.” After the meeting he asks you: “How did I do?”',
        ask: 'What do you answer?',
        model: 'I’d answer honestly, in private: “You made the urgency clear. And after that remark, nobody raised anything for the rest of the meeting, including the team leader, who probably knows why scrap is up.” Then ask what he wanted to happen. I’d propose that next month he opens the red row with “What have you found so far?”, and that he sees the team leader one-to-one this week about support.',
        rubric: [
          'Credits his intent and names the effect of the specific behaviour',
          'Asks what he wanted to achieve',
          'Proposes one concrete behaviour and a private follow-up',
        ],
        pushback: {
          lines: [
            'People here need pressure. Without it, nothing happens.',
            'You’re a junior consultant. I’ve been running plants for twenty years.',
          ],
          model: 'You know this plant far better than I do, and pressure has its place. What I saw is that after that remark the information stopped, and you need information to steer. Try one month: same standard, but open the red row with a question. If it doesn’t help, you’ve lost nothing. Shall I tally again next month?',
          rubric: [
            'Acknowledges his experience and the role of pressure',
            'Restates the effect on information, which he needs',
            'Proposes a low-risk one-month trial with a way to check it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a leader’s reaction to a red number shapes what people tell him next time.',
      terms: [
        { term: 'Psychological safety', def: 'A shared belief that the team is safe for interpersonal risk-taking, such as admitting a mistake (Edmondson, 1999).' },
        { term: 'Observation sheet', def: 'A simple tally of what a leader does in a meeting, such as questions against statements and first words at a red number.' },
        { term: 'Interpersonal risk-taking', def: 'Doing something in a team that could make you look ignorant, incompetent or negative, such as admitting a mistake or bringing a red number.' },
        { term: 'Leader standard work', def: 'A fixed list of what a leader does daily and weekly to check the process, such as attending reviews and walking the floor.' },
      ],
    },
  ],
};
