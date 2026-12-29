// Test bank perf.goals (English), DRAFT: not wired into the app. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'goal',
      level: 1,
      source: {
        lesson: 'perf.goals.smart',
        quote: 'Doran himself wrote that not every objective has to be quantified at every level of management.'
      },
      q: 'A team leader in a care home wants residents to feel heard. Her boss says: “No number, so no goal.” What do you advise her?',
      options: [
        '“Count the talks with residents per week and make that number the goal.”',
        '“Keep the goal, and agree how you ask residents whether it works.”',
        '“Add a date and an owner to it, and then it becomes measurable as well.”',
        '“Call it a wish for now, until there is a number that goes with it.”'
      ],
      answer: '“Keep the goal, and agree how you ask residents whether it works.”',
      why: 'Doran himself wrote that not every objective has to be quantified at every level. So you can keep the goal and ask the residents whether it works. A count of talks does not say whether they feel heard, and a date or an owner does not make anything measurable.'
    },
    {
      id: 'b11',
      topic: 'goal',
      level: 1,
      source: { lesson: 'perf.goals.smart', quote: 'The target is the level you aim for: 3%.' },
      q: 'A team leader writes: “We want happy customers. We will measure the share of customers who give us a 9 or 10. It must be done before 1 March.” What is missing?',
      options: [
        'A goal: what she wants to achieve and why she wants it',
        'A target: the level on that number that she is aiming for',
        'A KPI: the number that shows her whether it has worked',
        'A deadline: the date by which the result has to be there'
      ],
      answer: 'A target: the level on that number that she is aiming for',
      why: 'The goal is there (happy customers), and so are the KPI (the share who give a 9 or 10) and the deadline (before 1 March). Nothing says what share should give a 9 or 10, and that is the target.'
    },
    {
      id: 'b12',
      topic: 'goal',
      level: 1,
      source: {
        lesson: 'perf.goals.smart',
        quote: 'Assignable (someone is named to do it), Realistic and Time-related'
      },
      q: 'A project lead writes: “The team cuts order handling time by 15% before 1 October.” The sponsor asks who answers for it. “The whole team,” says the lead. What do you advise?',
      options: [
        'Leave it with the whole team, as shared ownership keeps everyone sharp',
        'Name the sponsor as who answers for it, as they can clear the way',
        'Give the members a slice of the 15% apiece as personal targets',
        'Name one person who answers for it, and let the team share the work'
      ],
      answer: 'Name one person who answers for it, and let the team share the work',
      why: 'Doran’s A asks for a named person who answers for it. The team can share the work, but when everyone owns it, nobody answers for it. The sponsor supports the goal, which is a different role, and the result comes from joint work.'
    },
    {
      id: 'b13',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'You still own the ambition: if their proposal is below their own best weeks, ask why.'
      },
      q: 'A claims team settles 71% of claims within five days on average; its best weeks reached 78 to 80%. The team proposes 68% as its target. What do you do as manager?',
      options: [
        'Ask why, and what made the weeks of 78 to 80% different',
        'Set 85% yourself, because the ambition belongs to the manager',
        'Ask what the team needs in order to be sure of reaching 68%',
        'Ask whether the whole team backs it, then accept the 68%'
      ],
      answer: 'Ask why, and what made the weeks of 78 to 80% different',
      why: 'A proposal below the team’s own best weeks calls for a question. The best weeks show what is possible; asking what worked then gives a believable target and a method. People defend what they set, but the ambition stays yours.'
    },
    {
      id: 'b14',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'the level at which we stop and look for a cause'
      },
      q: 'A pharmacy wants 91 to 95% of prescriptions ready within 30 minutes, with a trigger at any week below 88%. The last four weeks: 93, 90, 87 and 94%. In which week do you stop to look for a cause?',
      options: [
        'Week 1, at 93%',
        'Week 2, at 90%',
        'Week 3, at 87%',
        'Week 4, at 94%'
      ],
      answer: 'Week 3, at 87%',
      why: 'Week 2 is below the range but above the trigger: ordinary variation. Only week 3 falls below 88%, the level at which you stop and look for a cause. Weeks 1 and 4 are inside the range.'
    },
    {
      id: 'b15',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'people who fell short of a specific goal, especially those who came close, overstated their results more often than people told to do their best'
      },
      q: 'Last month four warehouse teams aimed for 98% of orders without error. Your own sample of that month shows: A 99.1%, B 91%, C 98.2%, D 97.6%. Now each team reports its own figure for that month. At which team is an overstated figure most likely?',
      options: [
        'Team D, which at 97.6% is just below the target',
        'Team B, which at 91% is furthest from the target',
        'Team A, which at 99.1% has the highest figure',
        'Team C, which at 98.2% is just above the target'
      ],
      answer: 'Team D, which at 97.6% is just below the target',
      why: 'In experiments, people who fell short of a specific goal overstated their results more often, above all when they came close. A and C already meet it. B is so far below that nudging the figure would not help.'
    },
    {
      id: 'b2',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'Agree when you switch, for example once the best approach has been chosen.'
      },
      kind: 'order',
      q: 'A crew has to learn to change over faster and nobody knows how yet. First comes a goal to learn ways, later a goal on the changeover time. Put the steps in the right order.',
      items: [
        'Set a learning goal: find ways to shorten the changeover',
        'Try the ways that were found in the actual work',
        'Choose the way that works best',
        'Set a performance goal on changeover time, using that way'
      ],
      why: 'While the approach is unknown, a learning goal fits. Only once the best approach has been chosen do you switch to a performance goal on the outcome. Choosing without trying is guessing.'
    },
    {
      id: 'b3',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'Put a team’s goals side by side and look for the pairs that pull against each other. Choose what comes first, turn the rest into a floor, or drop it.'
      },
      q: 'A picking team must reach more lines per hour and make fewer picking errors. Since the start, speed is up and so are the errors. What do you propose to the team leader?',
      options: [
        'Keep both equally heavy and check daily which one is behind',
        'Count a week as good just when both targets have been met',
        'Agree which of the two gives way, and how far it may slip',
        'Give the pickers a personal error goal next to the speed goal'
      ],
      answer: 'Agree which of the two gives way, and how far it may slip',
      why: 'The two goals pull against each other, and then people choose for themselves, often what is easiest to count. Choose what comes first and turn the other into a floor. Looking more often, demanding both or adding a goal leaves the choice with the picker.'
    },
    {
      id: 'b4',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'personal goals aimed at one’s contribution to the group helped'
      },
      q: 'A kitchen crew has a team goal: meals leaving on time. The chef also wants personal goals. Which personal goal helps the team goal most?',
      options: [
        'Stepping in for a colleague more often than anyone else does',
        'Being the fastest of the whole crew at your own station',
        'Setting up your station so the next person can go on in time',
        'Making more plates per hour than you did last month'
      ],
      answer: 'Setting up your station so the next person can go on in time',
      why: 'A personal goal helps when it is aimed at your contribution to the group: the next person can go on in time. Stepping in most often sounds helpful but is again a score of your own, like being fastest or your own plate count.'
    },
    {
      id: 'b5',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Locke and Latham replied in the same issue, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, that the harm was overstated.'
      },
      q: 'A director read the paper “Goals gone wild” on the harm goals do and wants to scrap all targets in the plant. A scientific reply followed. What do you say?',
      options: [
        '“So keep the targets and watch closely for cheating.”',
        '“Test per goal whether people control it and know how.”',
        '“Both sides have a point: keep them, but set them lower.”',
        '“Drop them one by one and see whether results slip.”'
      ],
      answer: '“Test per goal whether people control it and know how.”',
      why: 'The paper names real side effects, and Locke and Latham held that the harm was overstated. Know both sides. Whether a goal helps depends on whether people control the result and know the method. Watching harder or aiming lower does not change that.'
    },
    {
      id: 'b19',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'That last one is a strong hint that someone is distorting the data.'
      },
      kind: 'all',
      q: 'For two years a parcel depot loaded about 93% of express parcels on time. Since the target of 97% it has reported exactly 97.0% six months running. What do you do before you hold the depot up as an example? Select all that apply.',
      options: [
        'Pass the depot’s way of working on to the other depots right away',
        'Go and see how and when the loading time is now counted',
        'Set the target at 98% to see whether there is any room left',
        'Ask what has changed in the work itself since the target came',
        'Tell the shift leader that such level figures cannot be true'
      ],
      answers: [
        'Go and see how and when the loading time is now counted',
        'Ask what has changed in the work itself since the target came'
      ],
      why: 'Meeting the target exactly month after month is a strong hint that someone is distorting the data: the counting changes, the work does not. See how it is counted and whether the work is different, without looking for a culprit. Copying or raising the target comes after that.'
    },
    {
      id: 'b20',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'They hurt when the result is mostly set by the system around them.'
      },
      q: 'A manager wants to try one hard, specific goal with one of four people. With whom does it have the best chance of helping?',
      options: [
        'A planner with a good method, where suppliers decide the outcome',
        'A packer who sets their own pace but does not know how to go faster',
        'A packer who sets their own pace and has a proven method',
        'A service agent with a set script, scored on the number of faulty products'
      ],
      answer: 'A packer who sets their own pace and has a proven method',
      why: 'A hard goal helps when someone controls the result and the method is known. The planner and the service agent do not control the outcome, and the packer who does not know how to go faster lacks the method.'
    },
    {
      id: 'b6',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Downwards it answers “how do we get there?”. Upwards it answers “why are we doing this?”.'
      },
      q: 'In a laundry everyone can say why sorting must start at ten: then the wards get their linen on time. How that ten o’clock start will be reached, nobody knows. What is missing?',
      options: [
        'A goal or action one level down: how sorting starts on time',
        'A reason one level up: what the wards gain from the sorting',
        'A target: the time at which sorting is supposed to start',
        'A view of their part: people do not know what they sort for'
      ],
      answer: 'A goal or action one level down: how sorting starts on time',
      why: 'A goal has two sides: why you do it, and how you get there. They can say the why here and the time is known. There is no goal or action that makes sure sorting really starts at ten.'
    },
    {
      id: 'b7',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Line of sight means that people understand the organisation’s goals and how their own work adds to them.'
      },
      kind: 'all',
      q: 'A plant wants less energy per tonne of product. For which team goals can the team say directly what they do for the plant goal? Select all that apply.',
      options: [
        'Discuss the plant’s energy figure at the team board weekly',
        'As a team, close the oven door within two minutes of loading',
        'Have the team take the energy training before June',
        'Hang posters about energy at the team’s machines',
        'Fix the air leaks in our own team’s area within a week'
      ],
      answers: [
        'As a team, close the oven door within two minutes of loading',
        'Fix the air leaks in our own team’s area within a week'
      ],
      why: 'A closed oven door and repaired leaks save energy, so the line upwards can be told. Discussing a figure, taking a training or hanging posters is doing something about energy. It does not yet say what uses less in the work.'
    },
    {
      id: 'b8',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'Now test it as its maker: if every team goal below is met, is the goal above met too?'
      },
      q: 'Three team goals hang under a plant goal. Each has a level, a date, an owner and means. What do you still check, as the one who divided the goal?',
      options: [
        'Whether the three goals together are enough for the plant goal',
        'Whether the three teams were given an equally large percentage',
        'Whether the three teams were given the same number of goals',
        'Whether the team goals are on the plant’s boards before Monday'
      ],
      answer: 'Whether the three goals together are enough for the plant goal',
      why: 'Each goal can be sound on its own while the sum falls short. Add up whether the team goals together reach the goal above; a shortfall means something is not covered. Equal percentages or counts tell you nothing about that.'
    },
    {
      id: 'b9',
      topic: 'cascade',
      level: 2,
      source: { lesson: 'perf.goals.translate', quote: 'The team goal goes on the first group.' },
      q: 'A bakery’s night team wants to throw away less dough. Much of it comes from late order changes by sales. How do you write this team goal?',
      options: [
        'A goal on the total dough thrown away, with a contact person in sales',
        'A goal on the dough the team itself wastes, with a contact person in sales',
        'A goal for the night team to halve the order changes that sales makes',
        'No goal for the night team, because sales is the one changing the orders'
      ],
      answer: 'A goal on the dough the team itself wastes, with a contact person in sales',
      why: 'The team goal goes on what the team can change itself. What it can only influence needs help: agree who in sales takes that up. A goal on all the dough leaves the team waiting and explaining.'
    },
    {
      id: 'b10',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'List what causes the plant figure, then mark what this team can change itself, what it can influence with help, and what it cannot touch.'
      },
      kind: 'match',
      q: 'A department sends you draft goals from four teams. Match each draft to what is wrong with it.',
      pairs: [
        [ '“From 9 to 5 hours in traffic a week, by June”', 'The team can do nothing about it' ],
        [ '“Every crew 10% fewer faults, by June”', 'It ignores where the problem sits' ],
        [ '“Nine goals, each with a level and a date”', 'Too many to really move any one' ],
        [ '“Scrap down to 3%”', 'No start level and no date given' ]
      ],
      why: 'A team goal goes on what the team can change, follows the source of the problem instead of an equal share, stays at one or two goals and names the level now, the level to reach and a date.'
    },
    {
      id: 'b16',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'a few breakthrough objectives that need a real change this year'
      },
      kind: 'all',
      q: 'A logistics company picks a few breakthrough objectives for next year: goals that call for a real change in the work. The rest is daily work. Which belong among the breakthroughs? Select all that apply.',
      options: [
        'Set up a new customer in half the time it takes now',
        'Get first-attempt delivery back to the usual 94%',
        'Service the new vans before summer, as the maintenance schedule says',
        'Use 12% less fuel per parcel than in the best year so far',
        'Bring refunds from ten working days down to two'
      ],
      answers: [
        'Set up a new customer in half the time it takes now',
        'Use 12% less fuel per parcel than in the best year so far',
        'Bring refunds from ten working days down to two'
      ],
      why: 'A breakthrough objective needs a real change in how the work is done this year: half the time, better than the best year or two days instead of ten will not come from working as today. Returning to the usual level or servicing by schedule is daily management, even when the vans are new.'
    },
    {
      id: 'b17',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'The means of one level become the objectives of the level below.'
      },
      q: 'Hoshin kanri is a Japanese method for dividing yearly goals level by level. A plant wants energy cost per tonne 10% lower, by recovering heat from the exhaust gas. What does that means become one level down?',
      options: [
        'It stays an action of the plant manager, who owns the objective',
        'It becomes a second objective of the plant, with measure and owner',
        'It becomes an objective of the utilities team, with measure and owner',
        'It goes to group engineering, which works outside this plant'
      ],
      answer: 'It becomes an objective of the utilities team, with measure and owner',
      why: 'The means of one level become the objectives of the level below. The utilities team gets the heat recovery as its own objective. It does not become a second plant objective, and nothing says it has to leave the plant.'
    },
    {
      id: 'b18',
      topic: 'cascade',
      level: 3,
      source: { lesson: 'perf.goals.hoshin', quote: 'and a new plan where it is off track' },
      kind: 'best',
      q: 'A plant has the yearly goal “halve shipping errors”, with handheld scanners as the agreed means. In May the goal is far behind: the scanners have not been delivered. What is the best step for the plant manager?',
      options: [
        'Add manual checks until they arrive and leave the plan as it is',
        'Change the means or the timing openly in the monthly review',
        'Openly take the goal off the year plan until the scanners arrive',
        'Leave the plan as it is and wait for the year-end review for proof'
      ],
      answer: 'Change the means or the timing openly in the monthly review',
      close: 'Add manual checks until they arrive and leave the plan as it is',
      why: 'The monthly check is there to set actual against plan and to make a new plan when they differ. Extra checks may help for a while, but the plan is still wrong: without a new means or date nobody knows where the objective stands. Removing it or waiting hides the problem.'
    },
    {
      id: 'b21',
      topic: 'cascade',
      level: 4,
      source: {
        lesson: 'perf.goals.ownership',
        quote: 'If even the means are fixed, say honestly that this is an instruction, and do not call it catchball.'
      },
      q: 'Catchball means a goal goes back and forth until both levels agree. Head office fixes both the goal and the way of working for a plant, yet the plant manager wants to call his team session that. What do you advise?',
      options: [
        'Call it catchball, and ask the teams how they feel about it',
        'Do not call it catchball, and so skip the session with the teams',
        'Call it catchball, and take the teams’ doubts up to head office',
        'Do not call it catchball; explain it and ask where it will pinch'
      ],
      answer: 'Do not call it catchball; explain it and ask where it will pinch',
      why: 'Catchball needs room: something has to be open. If goal and means are fixed, say honestly that it is an instruction, even if you take doubts upwards. There is no need to skip the session: where it will pinch is worth hearing.'
    },
    {
      id: 'b22',
      topic: 'cascade',
      level: 4,
      source: {
        lesson: 'perf.goals.ownership',
        quote: 'Who at the top will ask about it every month, and what will they give up for it?'
      },
      kind: 'all',
      q: 'A site’s goals are broken down step by step to the teams. The director asks how the teams will notice that this really comes first for him. What do you name? Select all that apply.',
      options: [
        'He has his assistant collect the team figures monthly',
        'He explains the goals in a video message to the site',
        'He discusses the goals himself monthly in his own meeting',
        'He postpones another project to free up time for this work',
        'He asks the teams to do this work next to the running projects'
      ],
      answers: [
        'He discusses the goals himself monthly in his own meeting',
        'He postpones another project to free up time for this work'
      ],
      why: 'The question is who at the top asks about it himself every month, and what he gives up for it. Sending an assistant, a video or piling the work on top does not show that this comes first.'
    },
    {
      id: 'b23',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'The dashboard holds numbers that show on the way whether each Strategy is on course.'
      },
      q: 'A bottling plant makes a year plan on one page, with a dashboard (figures to follow along the way) and an action plan (who does what). Which line belongs on the dashboard?',
      options: [
        'Hours of unplanned stops on the filling machine per week',
        'Sanne cleans the nozzles of both filling machines on Friday',
        'A spare pump for the filling machine arrives before May',
        'Two operators learn to set up both filling machines by June'
      ],
      answer: 'Hours of unplanned stops on the filling machine per week',
      why: 'The dashboard holds numbers that show on the way whether a Strategy is on course. The other lines say who does what or what will happen, and belong in the action plan.'
    },
    {
      id: 'b24',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'Check that the people involved mean the same by each word, such as “reliable”.'
      },
      q: 'A year plan on one page states its aim in words: “to be a reliable supplier”. One manager thinks of delivery dates, the other of product quality. What do you do first?',
      options: [
        'Keep the word broad, so both managers can back it',
        'Agree together that both readings become routes of their own',
        'Choose together a percentage and a date as the aim sentence',
        'Agree together what “reliable” will mean here'
      ],
      answer: 'Agree together what “reliable” will mean here',
      why: 'The Objective is written in words, and the people involved must mean the same by them. Otherwise they pick Goals for different aims. A broad word hides the difference, and you can choose a percentage only once you know of what.'
    },
    {
      id: 'b25',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'We advise one name per action, not a department.'
      },
      q: 'A year plan has chosen the route “check labels on the line”. An action has to go under it. Which line is ready for the action plan?',
      options: [
        'The planning department places the scanner by 1 May',
        'Femke and Omar look into the scanner before 1 May',
        'Femke makes sure of fewer wrong labels by 1 May',
        'Femke puts the scanner at the filling line by 1 May'
      ],
      answer: 'Femke puts the scanner at the filling line by 1 May',
      why: 'An action says what, who and by when, with one name. A department is not a name, two names are one too many and “look into” has no clear end. “Fewer wrong labels” does not say what happens.'
    },
    {
      id: 'b26',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'If no number can be found, the Strategy is probably still too vague.'
      },
      q: 'A year plan chooses the route “work together more smartly”. The team cannot find a single figure that shows along the way whether the route works. What does that tell you?',
      options: [
        'Some routes cannot be counted: steer by the action list',
        'Use the yearly goal figure for this route too',
        'The route is still too vague: ask what should change',
        'Count the finished actions under it as the figure'
      ],
      answer: 'The route is still too vague: ask what should change',
      why: 'A route that changes something shows somewhere, sooner than in the yearly figure. If you find nothing, the route is probably too vague. Finished actions only show that work was done, and the yearly figure reacts too late.'
    },
    {
      id: 'b27',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Let the department answer back, as in catchball, before the page is fixed.'
      },
      q: 'A plant has its year plan on one page. The plant manager filled in the maintenance department’s page himself, with figures and routes under the plant’s strategy. What is missing?',
      options: [
        'The goals of the plant page copied over word for word',
        'A chance for maintenance to react before the page is final',
        'The plant manager’s signature under the lines of the page',
        'As many routes as there are on the plant’s page'
      ],
      answer: 'A chance for maintenance to react before the page is final',
      why: 'A department takes a Strategy as its own Objective and writes its own page, and can answer back before it is final. That brings out what the level above could not see. Copying and signing give no such reaction.'
    },
    {
      id: 'b28',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'suits a plant that already cascades across several departments'
      },
      q: 'An X-matrix is a large sheet linking long-term goals, yearly goals and owners across departments. A separate team of eight mechanics wants one, because the plant manager has one. What do you say?',
      options: [
        '“It links goals across departments; your team can do with less.”',
        '“Fine, the same sheet as the plant manager keeps the line visible.”',
        '“Fine, but first fill in the long-term goals of the team on it.”',
        '“Don’t, an X-matrix is meant for teams that are hunting a fault.”'
      ],
      answer: '“It links goals across departments; your team can do with less.”',
      why: 'The X-matrix links long-term and yearly objectives, priorities, figures and owners, and suits a plant that already cascades across several departments. For one team it is mostly boxes to fill. An unknown fault calls for an A3.'
    },
    {
      id: 'b29',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'So ask of each Goal: is it clear, do its people accept it, can they reach it, do they see progress?'
      },
      kind: 'match',
      q: 'A hard goal works only if it is clear, people accept it, they can do it and they see progress. You test four goals in a year plan. Match each observation to the weak point.',
      pairs: [
        [ 'The shift leads each read “better service” differently', 'Is the goal clear?' ],
        [ 'The mechanics call the number “something from above”', 'Do the people accept it?' ],
        [ 'Nobody has been taught to run the new test bench', 'Can they reach it?' ],
        [ 'The figure arrives in March, about the year before', 'Do they see progress?' ]
      ],
      why: 'Goal-setting research finds that specific, hard goals help when people accept them, can reach them and get feedback. Any one of the four can be missing on its own, even on a neat page.'
    },
    {
      id: 'b30',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Agree before you start when the dashboard is reviewed, by whom, and what may change.'
      },
      kind: 'all',
      q: 'A team finishes its year plan on one page in January. What do you agree beforehand, so that it does not become a poster nobody uses? Select all that apply.',
      options: [
        'That the lines on the page stay unchanged until next January',
        'At which moments the team goes through its figures',
        'Who sits in on that review and brings the figures along',
        'That the page will hang where people see it in the team room',
        'That the team members sign the page in January',
        'What may be changed on the page at such a review'
      ],
      answers: [
        'At which moments the team goes through its figures',
        'Who sits in on that review and brings the figures along',
        'What may be changed on the page at such a review'
      ],
      why: 'Agree when the dashboard is reviewed, by whom and what may change. A frozen page cannot be steered. Hanging it up and signing it show the page, but plan no conversation at all.'
    },
    {
      id: 'b31',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Parts of it have better support: research on specific goals with commitment and feedback.'
      },
      q: 'A team has a year plan on one page (OGSM). A controller asks what of it is well founded. Match each part to what you can honestly say about it.',
      pairs: [
        [ 'Specific goals with feedback', 'There is research for this' ],
        [ 'The OGSM page as a whole', 'No reviewed study was found' ],
        [ 'At most five chosen routes', 'Advice from the authors' ],
        [ 'Large firms work with it', 'Says that it is popular' ]
      ],
      kind: 'match',
      why: 'Research supports specific goals with commitment and feedback, not the page as a whole. The limit of five is the authors’ advice, and many users make a method popular, not proven.'
    },
    {
      id: 'b32',
      topic: 'okr',
      level: 1,
      source: {
        lesson: 'perf.goals.okrbasics',
        quote: 'The tasks still matter. They go in the action plan under the key result, and you may swap them when they do not work.'
      },
      q: 'For six weeks a team fills in a daily checklist under the key result “fewer wrong labels”. The number of errors stays the same. What may the team do?',
      options: [
        'Swap the checklist and keep the key result',
        'Swap the key result for “fill in the checklist daily”',
        'Carry on with the checklist until the quarter ends',
        'Lower the key result until it fits the checklist'
      ],
      answer: 'Swap the checklist and keep the key result',
      why: 'The task is a means: it sits under the key result and may be swapped when it does not work. If the checklist itself becomes the result, the team is done once the task is done.'
    },
    {
      id: 'b33',
      topic: 'okr',
      level: 1,
      source: {
        lesson: 'perf.goals.okrbasics',
        quote: 'Many organisations set OKRs for a quarter, three months, and look back at the end: what did we reach, and what do we take into the next one?'
      },
      kind: 'all',
      q: 'A team starts with an OKR per quarter. What belongs to that cycle? Select all that apply.',
      options: [
        'Choosing a few key results at the start of the quarter',
        'Adding the tasks of the quarter as extra key results',
        'Writing the key results anew at the start of a week',
        'Looking back at the end on what was reached and what moves on',
        'Putting the key results into the appraisal of the team members'
      ],
      answers: [
        'Choosing a few key results at the start of the quarter',
        'Looking back at the end on what was reached and what moves on'
      ],
      why: 'You choose a few key results at the start and look back at the end: what did we reach and what do we take along. Tasks go in the action plan, rewriting weekly takes the target away, and the score is no appraisal of people.'
    },
    {
      id: 'b34',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'The level now is the baseline, taken from recent weeks, not from the best week.'
      },
      q: 'A team takes its best week ever, 95%, as the “level now”. Recent weeks were around 84%. What is the problem?',
      options: [
        'The step looks smaller than it is: start from recent weeks',
        'The step gets too big: average a year, not the recent weeks',
        'The best week is the right start, as it has proved possible',
        'A percentage does not suit this: count the errors instead'
      ],
      answer: 'The step looks smaller than it is: start from recent weeks',
      why: 'The level now is the baseline from recent weeks. Start from 95% and a level of 95% looks already met while you usually sit near 84%. The best week helps you choose the level to reach, not the start.'
    },
    {
      id: 'b35',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'This is our advice; strictly it is a delivery, so replace it as soon as you have the number.'
      },
      q: 'A team had “record stop times for two weeks” as a key result. The two weeks are over and the number is there. What happens to that line now?',
      options: [
        'Keep it and score the key result as fully reached',
        'Keep it and stretch it to a full quarter of records',
        'Drop it, since stop times are on the daily board already',
        'Replace it with a key result: from this number to a better one'
      ],
      answer: 'Replace it with a key result: from this number to a better one',
      why: 'Without a number, “have a baseline” may stand in as the key result for a while, but it is a delivery. Once you have the number, replace it with an outcome: from that level to the level you want.'
    },
    {
      id: 'b36',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'Then check the guard: more reports may be exactly what you want, so say which direction is good.'
      },
      q: 'A delivery service proposes as a measurable goal for the quarter: “damage reports by drivers from 12 to 3 a week”. What do you point out before this is agreed?',
      options: [
        'A drop from 12 to 3 is too big for one quarter: aim for 8 instead',
        'This rewards reporting less: with reports, more may be what you want',
        'A key result has to go up: turn it into “more trips per driver”',
        'Reports by drivers are a task: move them into the action plan'
      ],
      answer: 'This rewards reporting less: with reports, more may be what you want',
      why: 'A count of reports can fall because there is less damage or because less gets reported. More reports may be exactly what you want. Say whether you want higher or lower, or count the damage itself.'
    },
    {
      id: 'b37',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'When a KPI drifts and needs a new way of working, it can become a key result for a while.'
      },
      q: 'A packing team’s damage rate got worse and became a key result for a while. The new way of working has now held for a quarter. What do you do with the figure?',
      options: [
        'Keep it as a key result and tighten the level quarterly',
        'Take it off the board, since the goal has now been met',
        'Watch it as an ordinary KPI again, and pick the next change',
        'Keep it as a committed key result for the rest of the year'
      ],
      answer: 'Watch it as an ordinary KPI again, and pick the next change',
      why: 'An OKR is for what you want to change, a KPI for what must keep running. Once the new way holds, the figure is a KPI again: you keep watching it. Taking it off the board lets it slide unseen.'
    },
    {
      id: 'b38',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'the expected score is 1.0, resources and plans are moved to get there, and a miss must be explained'
      },
      q: 'A team had committed to a result that a customer is waiting for. In week 8 of the quarter it is clear that it will be missed this way. What is the best step now?',
      options: [
        'Relabel it as a stretch goal, so that the score reads fairly',
        'Leave the plan as it is and explain the miss at the end',
        'Move people or other work now and make a new plan',
        'Lower the level now, so that a full score is still possible'
      ],
      answer: 'Move people or other work now and make a new plan',
      why: 'For a committed key result, plans and resources are moved to get there, and a miss must be explained. Changing the label or the level does not change the work, and waiting until the end lets the time to steer run out.'
    },
    {
      id: 'b39',
      topic: 'okr',
      level: 4,
      source: {
        lesson: 'perf.goals.okrpay',
        quote: 'Keep one objective where real change is wanted, cut the layers of copied OKRs, drop individual OKRs first, and use a meeting that already exists.'
      },
      q: 'A site has OKRs for the plant, the teams and each employee, and wants less paperwork. What do you drop first?',
      options: [
        'The OKRs of the plant as a whole',
        'The OKRs of the teams on the floor',
        'The check-ins of the three layers',
        'The individual OKRs of the employees'
      ],
      answer: 'The individual OKRs of the employees',
      why: 'Shrink it before you scrap it, and drop individual OKRs first. The check-in is where the team steers; taking it away leaves the forms in place.'
    },
    {
      id: 'b40',
      topic: 'okr',
      level: 4,
      source: {
        lesson: 'perf.goals.okrpay',
        quote: 'Say what replaces the one useful part, a short list of changes, and end it openly.'
      },
      kind: 'order',
      q: 'A plant doubts whether to carry on with quarterly goals with measurable results (OKRs). In the end stopping turns out to be best. Put the steps in a sensible order.',
      items: [
        'First shrink it: one goal where change is needed',
        'After a quarter, check if standing figures and daily board do this',
        'Say which short list of changes takes the place of the method',
        'End the method openly'
      ],
      why: 'Shrink it before you scrap it. If the KPIs, the daily board and the breakthroughs already do the job, stopping is sound: say what replaces the useful part and end it openly.'
    },
    {
      id: 'b41',
      topic: 'execution',
      level: 1,
      source: {
        lesson: 'perf.goals.wig',
        quote: 'The disciplines are not for managing that. They protect one improvement in the middle of it.'
      },
      q: '4DX is a method for reaching one improvement goal. A manager wants to use it to organise all of his team’s daily work. What do you say?',
      options: [
        '“Good plan: the tasks of the team get lead measures of their own.”',
        '“4DX protects one improvement; daily work keeps its own follow-up.”',
        '“Better not: 4DX is meant for a goal whose cause nobody knows yet.”',
        '“4DX takes over the daily work, so the other meetings can be dropped.”'
      ],
      answer: '“4DX protects one improvement; daily work keeps its own follow-up.”',
      why: 'The whirlwind, the work that keeps the team running, is not what the disciplines steer. 4DX protects one improvement in the middle of it.'
    },
    {
      id: 'b42',
      topic: 'execution',
      level: 1,
      source: {
        lesson: 'perf.goals.wig',
        quote: 'The team keeps a scoreboard that shows the lead and lag measures, so it can see at a glance whether it is winning.'
      },
      q: 'A team uses 4DX, a method for reaching one goal. Its scoreboard only shows the number of late orders last month. What is missing?',
      options: [
        'The names of those who had a late order in the last month',
        'The full list of the team’s actions that are open now',
        'The goals of the other teams in the plant for comparison',
        'The figures on what the team itself can do this week'
      ],
      answer: 'The figures on what the team itself can do this week',
      why: 'The board also shows the lead measures: what the team does this week that predicts the result. The number of late orders only says what already happened, not whether you are winning or what you can do now. Names, action lists and other teams do not help with that.'
    },
    {
      id: 'b43',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'what one or two things can I do this week that will move the board most?'
      },
      kind: 'all',
      q: 'A packing team has one top goal: more shipments leave complete. Each week, in a short meeting, everyone promises what they will do themselves. Which promises belong there? Select all that apply.',
      options: [
        '“Before Friday I will draw up the new cleaning rota for the hall.”',
        '“On Tuesday Kim and I recount twenty boxes before they close.”',
        '“This week more of our shipments will leave the hall complete.”',
        '“This week I do what the team leader writes on my task note.”',
        '“On Thursday I ask purchasing why the manuals run out.”'
      ],
      answers: [
        '“On Tuesday Kim and I recount twenty boxes before they close.”',
        '“On Thursday I ask purchasing why the manuals run out.”'
      ],
      why: 'A promise is something you choose yourself, do this week and that brings the top goal closer. The cleaning rota does not. “More complete shipments” is the goal itself and does not say what you do. A task handed out is no promise of your own.'
    },
    {
      id: 'b44',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'Let the team draw it and name who updates it, and when.'
      },
      q: 'A crew drew a simple scoreboard itself. Two weeks later nothing has been filled in. What was probably skipped?',
      options: [
        'A larger screen that the leader fills for the team from his desk',
        'A weekly report about the board to the manager',
        'Agreeing who updates the board, and when',
        'An explanation to the crew of what lead measures are'
      ],
      answer: 'Agreeing who updates the board, and when',
      why: 'The team draws the board and names who updates it and when. Without that agreement nobody fills it in, not even after more explanation. A screen run by the leader or a report makes it a board for others.'
    },
    {
      id: 'b45',
      topic: 'execution',
      level: 3,
      source: {
        lesson: 'perf.goals.wigfit',
        quote: 'found that monitoring progress helped people reach goals, more so when it was recorded or made public'
      },
      kind: 'all',
      q: 'A client wants to trim 4DX, a method for reaching one goal. Which habits do you keep, based on research on goals and progress? Select all that apply.',
      options: [
        'A monthly comparison of the scores per person in the team',
        'A session of at most twenty minutes',
        'A score that the team can see',
        'Promises that people make aloud to one another',
        'The four disciplines for the team in the order of the book',
        'A fixed moment to look back'
      ],
      answers: [
        'A score that the team can see',
        'Promises that people make aloud to one another',
        'A fixed moment to look back'
      ],
      why: 'Following progress where all can see it, promising openly and regular review match tested findings. The length of the session and the order of the disciplines are the authors’ advice. Comparing scores per person turns attention to the person instead of the task.'
    },
    {
      id: 'b46',
      topic: 'execution',
      level: 3,
      source: {
        lesson: 'perf.goals.wigfit',
        quote: 'So read lead and lag side by side, with the delay you expect, and look at the work itself.'
      },
      kind: 'order',
      q: 'A crew starts a new check. Returns, the lag measure, arrive about five weeks later. Put these in the right order.',
      items: [
        'Start the check and count each week how often it was done',
        'Five weeks later, receive the returns from that first week',
        'Set the count from back then next to those returns',
        'If they did not fall: decide whether the bet on this check was wrong'
      ],
      why: 'Lead and lag are read side by side with the delay you expect. Comparing earlier says nothing. You look at the work itself along the way too; judging the bet comes only once the returns are in.'
    },
    {
      id: 'b47',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Urgent matters such as a safety problem are dealt with at once, in daily work.'
      },
      q: 'In the weekly meeting on the two top goals (WIGs) a mechanic reports that the guard on a saw is loose. The team leader wants to make it a third top goal. What do you say?',
      options: [
        '“No third goal for this: stop the saw and get the floor supervisor now.”',
        '“Put it on the board as a third goal, so it gets weekly attention.”',
        '“No third goal for this: note it for the daily meeting and carry on.”',
        '“Replace the weaker of the two goals with this guard problem.”'
      ],
      answer: '“No third goal for this: stop the saw and get the floor supervisor now.”',
      why: 'A loose guard can hurt someone. The saw stops and you tell the floor supervisor at once. It does not become an improvement goal, and it does not wait for the daily meeting either.'
    },
    {
      id: 'b48',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Look first at the lag measures behind the green boards.'
      },
      q: 'A distribution firm has worked with 4DX for a year. Everything on the team boards is green, but no fewer shipments leave late. The director wants to introduce the method in a second hall. What do you do first?',
      options: [
        'Introduce it, as green boards show that the teams do their actions',
        'Give the teams a third top goal, aimed at the late shipments',
        'Have the director go through the boards weekly for false greens',
        'Check that reporting red is safe and that the actions still work'
      ],
      answer: 'Check that reporting red is safe and that the actions still work',
      why: 'Green boards next to a lag measure that does not move say that something is off: the count, the safety of reporting red, or the bet itself. Find that out first. Rolling out copies it, and more WIGs or checks from above make it worse.'
    },
  ],
};
