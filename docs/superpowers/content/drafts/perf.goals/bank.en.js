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
      q: 'A team leader in a care home wants residents to feel heard. Her boss says: “No number, so no goal.” What do you say?',
      options: [
        '“Turn it into the number of talks per week, then it is measurable.”',
        '“Not each goal needs a number, as the maker of SMART wrote too.”',
        '“Add a date and an owner to it, and then it is fully SMART.”',
        '“Drop the goal, as without a number you cannot follow it up.”'
      ],
      answer: '“Not each goal needs a number, as the maker of SMART wrote too.”',
      why: 'Doran himself wrote that not every objective has to be quantified at every level. A count of talks pulls attention to what is easy to count and does not say whether residents feel heard. A date and owner help, but they add no number.'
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
        'Name the sponsor, who can clear obstacles out of the way for the team',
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
        'Accept 68%, because people defend what they have proposed'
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
      options: [ 'Week 1, at 93%', 'Week 3, at 87%', 'Week 2, at 90%', 'Week 4, at 94%' ],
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
      q: 'Four warehouse teams aim for 98% of orders without error. Your own sample shows: A 99.1%, B 91%, C 98.2%, D 97.6%. Next week the teams report their own figure. Where is overstating most likely?',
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
      q: 'A crew has to learn to change over faster and nobody knows how yet. Put the steps of the goal in the right order.',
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
        'Raise both targets, so that the team stays alert to them',
        'Choose what comes first and make the other one a floor',
        'Give one half of the team speed and the other half errors',
        'Take errors off the board, since speed is easier to see'
      ],
      answer: 'Choose what comes first and make the other one a floor',
      why: 'The two goals pull against each other, and then people choose for themselves, often the one easiest to count. Choose what comes first and keep the other as a floor. Splitting the team or raising the bar does not end the clash.'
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
        'Making more plates per hour than you did last month',
        'Being the fastest of the crew at your own station',
        'Stepping in when a colleague’s station falls behind',
        'Getting your own station ready first, and then helping'
      ],
      answer: 'Stepping in when a colleague’s station falls behind',
      why: 'Personal goals aimed at one’s contribution to the group help the group result. Goals aimed at one’s own score hurt it: stepping in would then cost you points of your own.'
    },
    {
      id: 'b5',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Locke and Latham replied in the same issue, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, that the harm was overstated.'
      },
      q: 'A director has read “Goals gone wild” and wants to scrap the targets in the whole plant: “Goals do harm, it is shown.” What do you say?',
      options: [
        '“Agreed, the paper shows that goals mostly do damage in firms.”',
        '“A reply exists. Test each goal for control and a known method.”',
        '“That paper was refuted, so you can ignore what it warns about.”',
        '“Make them specific and hard, then those effects do not occur.”'
      ],
      answer: '“A reply exists. Test each goal for control and a known method.”',
      why: 'The paper names real side effects, and Locke and Latham held that the harm was overstated. Know both sides. Whether a goal helps depends on whether people control the result and the method is known. Making it hard and specific does not remove side effects.'
    },
    {
      id: 'b19',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'named three ways people meet a target: improving the system, distorting the system, or distorting the data'
      },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'A parcel depot must load 97% of express parcels within 60 minutes and has been around 93% for two years. After the target arrives, the night crew starts the clock when a parcel is sorted instead of when it comes in, and the figure jumps to 97%. In Joiner’s terms, the depot is distorting the ___.',
      accept: [ 'data' ],
      choices: [ 'data', 'system', 'goal', 'method' ],
      why: 'The work did not change; only the moment at which time is counted did. Changing how a number is counted or recorded is distorting the data. Improving the system would have changed the work itself.'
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
        'A buyer with a price target that hangs mostly on the world market',
        'A packer who sets their own pace and has a proven method',
        'A service agent with a set script, whose score hangs on product faults'
      ],
      answer: 'A packer who sets their own pace and has a proven method',
      why: 'A hard goal helps when someone controls the means and the method is known. In the other three the system around the person decides the outcome: suppliers, world prices, product faults. A method alone is then not enough.'
    },
    {
      id: 'b6',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Downwards it answers “how do we get there?”. Upwards it answers “why are we doing this?”.'
      },
      q: 'A new worker in a laundry asks why his team labels every laundry bag before nine. Which answer reads the cascade upwards?',
      options: [
        '“Then sorting starts on time, and more wards get their linen on time.”',
        '“Two people per shift do it, using the new label printer by the door.”',
        '“The department head sent that goal to our team some time last month.”',
        '“The teams in the laundry were given goals of their own this year.”'
      ],
      answer: '“Then sorting starts on time, and more wards get their linen on time.”',
      why: 'Reading upwards answers why you do it: which goal above it helps. Who does it and with which printer is the how. That the goal was sent down makes no link.'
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
        'As a team, close the oven door within two minutes of loading',
        'Answer customer emails on the day that they come in',
        'Fix the air leaks in our own team’s area within a week',
        'Hold the monthly toolbox talk on the planned day',
        'Get more colleagues to fill in the work survey'
      ],
      answers: [
        'As a team, close the oven door within two minutes of loading',
        'Fix the air leaks in our own team’s area within a week'
      ],
      why: 'A closed oven door and repaired air leaks save energy you can point to, so the line upwards can be told. Emails, the toolbox talk and the survey may be useful, but the team cannot use them to explain how energy per tonne goes down.'
    },
    {
      id: 'b8',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'Now test it as its maker: if every team goal below is met, is the goal above met too?'
      },
      q: 'Three team goals hang under a plant goal. Each has a level, a date, an owner and means. What do you still check as the maker of the cascade?',
      options: [
        'Whether the plant goal is met if these team goals are met',
        'Whether the three teams were given an equally large percentage',
        'Whether the three teams were given the same number of goals',
        'Whether the team goals are on the plant’s boards before Monday'
      ],
      answer: 'Whether the plant goal is met if these team goals are met',
      why: 'Each goal can be sound on its own while the sum falls short. Add up whether the team goals together reach the goal above; a shortfall means something is not covered. Equal percentages or counts tell you nothing about that.'
    },
    {
      id: 'b9',
      topic: 'cascade',
      level: 2,
      source: { lesson: 'perf.goals.translate', quote: 'The team goal goes on the first group.' },
      q: 'A bakery’s night team wants to throw away less dough. Much of it comes from late order changes by sales. How do you best write this team goal?',
      options: [
        'A goal on the total dough thrown away, so the team feels the problem',
        'A goal on the dough the team itself wastes, plus a named person in sales',
        'A goal for the night team to halve the order changes that sales makes',
        'No goal for the night team, because sales is the one changing the orders'
      ],
      answer: 'A goal on the dough the team itself wastes, plus a named person in sales',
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
        [ '“Less traffic on our delivery routes”', 'The team can do nothing about it' ],
        [ '“Every crew 10% fewer faults”', 'It ignores where the problem sits' ],
        [ '“Nine improvement goals this quarter”', 'Too many for any one to move' ],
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
      q: 'A logistics company works with hoshin kanri next year. Which of these belong among the breakthrough objectives? Select all that apply.',
      options: [
        'Set up a customer in half the time, with a real change to intake',
        'Keep first-attempt delivery at 94%, using the routes of today',
        'Cut fuel per parcel by 12% with a new way of planning routes',
        'Do the forklift check at shift start, following the checklist',
        'Pay refunds in two days, not ten: a real change to returns',
        'Settle claims within the five days that the team already manages'
      ],
      answers: [
        'Set up a customer in half the time, with a real change to intake',
        'Cut fuel per parcel by 12% with a new way of planning routes',
        'Pay refunds in two days, not ten: a real change to returns'
      ],
      why: 'A breakthrough objective needs a real change in how the work is done this year: a new intake process, a new planning method, a rebuilt returns process. Holding a current level is daily management.'
    },
    {
      id: 'b17',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'The means of one level become the objectives of the level below.'
      },
      q: 'A plant wants energy cost per tonne 10% lower this year. One agreed means is recovering heat from the exhaust gas. What does hoshin kanri do with it one level down?',
      options: [
        'It stays an action of the plant manager, who owns the objective',
        'It becomes a second breakthrough objective of the plant itself',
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
      q: 'In May “halve shipping errors” is far behind plan: the handheld scanners agreed as the means have not been delivered. What is the best step for the plant manager?',
      options: [
        'Add manual checks until they arrive and leave the plan as it is',
        'Change the means or the timing openly in the monthly review',
        'Take the objective off the X-matrix until the scanners arrive',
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
      q: 'Head office fixes both the goal and the way of working for a plant. The plant manager still wants to call the team session “catchball”. What do you advise?',
      options: [
        'Call it catchball, so that the teams feel they are taken seriously',
        'Skip the session, as there is nothing left for the teams to say',
        'Run catchball on the number, as the teams may still shift that',
        'Call it an instruction, and say how doubts can still go upwards'
      ],
      answer: 'Call it an instruction, and say how doubts can still go upwards',
      why: 'Catchball needs room: something has to be open. If goal and means are fixed, it is honestly an instruction. That way you raise no expectation you cannot meet, and the doubts are still worth hearing.'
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
      q: 'A site director wants to show that he stands behind the cascade. What does show it? Select all that apply.',
      options: [
        'Explaining the goals to the whole site in a video message',
        'Discussing the goals himself monthly in his own meeting',
        'Tying a bonus for the managers to the goals that were set',
        'Postponing another project to free up time for this work',
        'Sending round a quarterly reminder about the goals'
      ],
      answers: [
        'Discussing the goals himself monthly in his own meeting',
        'Postponing another project to free up time for this work'
      ],
      why: 'The lesson asks: who at the top will ask about it every month, and what will they give up for it? A video, a bonus or a mail costs him no attention or room of his own, so the teams do not yet see that this comes first.'
    },
    {
      id: 'b23',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'The dashboard holds numbers that show on the way whether each Strategy is on course.'
      },
      q: 'A bottling plant fills in its OGSM. Which line belongs on the dashboard and not in the action plan?',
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
      q: 'The Objective is “to be a reliable supplier”. One manager thinks of delivery dates, the other of product quality. What do you do first?',
      options: [
        'Keep the word broad, so both managers can back it',
        'Put both readings of “reliable” down as Strategies',
        'Replace the Objective with a percentage and a date',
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
      q: 'An action has to go under the Strategy “check labels on the line”. Which line is ready for the action plan?',
      options: [
        'The planning department places the scanner by 1 May',
        'Femke and her team look into the scanner this year',
        'Everyone pays closer attention to the labels from now',
        'Femke puts the scanner at the filling line by 1 May'
      ],
      answer: 'Femke puts the scanner at the filling line by 1 May',
      why: 'An action says what, who and by when, with one name. A department is not a name, “look into it this year” has no clear end, and “pay attention” cannot be ticked off.'
    },
    {
      id: 'b26',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'If no number can be found, the Strategy is probably still too vague.'
      },
      q: 'For the Strategy “work together more smartly” a team cannot find a single dashboard number. What does that tell you?',
      options: [
        'Some strategies cannot be counted: steer by the action list',
        'Use the yearly Goal as the number for this Strategy too',
        'The Strategy is still too vague: ask what should change',
        'Count the finished actions under it as the dashboard number'
      ],
      answer: 'The Strategy is still too vague: ask what should change',
      why: 'Give each Strategy a number of its own that moves before the Goal does. If you find none, the Strategy is probably too vague. Finished actions only show that work was done, and the yearly figure reacts too late.'
    },
    {
      id: 'b27',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Let the department answer back, as in catchball, before the page is fixed.'
      },
      q: 'The plant manager has already filled in maintenance’s OGSM, with Goals and Strategies, under a plant strategy. What is missing?',
      options: [
        'The Goals of the plant page copied over word for word',
        'A chance for maintenance to answer before it is fixed',
        'The plant manager’s signature under the lines of the page',
        'As many Strategies as there are on the plant’s page'
      ],
      answer: 'A chance for maintenance to answer before it is fixed',
      why: 'A department takes a Strategy as its own Objective and writes its own page, and can answer back before it is fixed. That brings out what the level above could not see. Copying and signing give no such reply.'
    },
    {
      id: 'b28',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'suits a plant that already cascades across several departments'
      },
      q: 'A separate team of eight mechanics wants an X-matrix, because the plant manager has one. What do you say?',
      options: [
        '“Its links serve several departments; a simpler page will do here.”',
        '“Fine, the same sheet as the plant manager keeps the line visible.”',
        '“Fine, but first fill in the long-term goals of the team on it.”',
        '“Don’t, an X-matrix is meant for teams that are hunting a fault.”'
      ],
      answer: '“Its links serve several departments; a simpler page will do here.”',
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
      q: 'You are testing four Goals on an OGSM page. Match each observation to the point that is weak.',
      pairs: [
        [ 'The shift leads each read “better service” differently', 'Is the goal clear?' ],
        [ 'The mechanics call the number “something from above”', 'Do the people accept it?' ],
        [ 'Nobody has been taught to run the new test bench', 'Can they reach it?' ],
        [ 'The figure arrives in March, about the year before', 'Do they see progress?' ]
      ],
      why: 'Goal-setting research finds that hard goals help when they are clear, when people accept them, are able and get feedback. Any one of the four can be missing on its own, even on a neat page.'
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
      q: 'A team finishes its OGSM in January. What do you agree beforehand, so that it does not become a poster? Select all that apply.',
      options: [
        'At which moments the team goes through the dashboard figures',
        'That the lines on the page stay unchanged until next January',
        'Who sits in on that review and brings the figures along',
        'That the owner of a red figure writes a letter to the directors',
        'What may be changed on the page at such a review',
        'Which colours and which typeface the page will be given'
      ],
      answers: [
        'At which moments the team goes through the dashboard figures',
        'Who sits in on that review and brings the figures along',
        'What may be changed on the page at such a review'
      ],
      why: 'Agree when the dashboard is reviewed, by whom and what may change. A frozen page cannot be steered, and a red figure that brings blame teaches people to report green.'
    },
    {
      id: 'b31',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Parts of it have better support: research on specific goals with commitment and feedback.'
      },
      q: 'A critical controller asks: “Which part of OGSM really has research behind it?” What is the best answer?',
      options: [
        '“The split into an action plan and a dashboard per Strategy.”',
        '“The limit of at most five strategies that the authors stick to.”',
        '“The whole page, since many large firms have worked with it for years.”',
        '“Specific goals that people accept and can follow, not the page.”'
      ],
      answer: '“Specific goals that people accept and can follow, not the page.”',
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
        'Looking back at the end on what was reached and what moves on',
        'Writing the key results anew at the start of the week',
        'Keeping the figures from the team until the end of the year'
      ],
      answers: [
        'Choosing a few key results at the start of the quarter',
        'Looking back at the end on what was reached and what moves on'
      ],
      why: 'You choose a few key results at the start and look back at the end: what did we reach and what do we take along. Tasks go in the action plan, and rewriting weekly takes the target away.'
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
        'Replace it with a key result from this number to a level'
      ],
      answer: 'Replace it with a key result from this number to a level',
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
      q: 'A delivery service writes: “damage reports by drivers from 12 to 3 a week”. What do you point out before this goes into the set?',
      options: [
        'A drop from 12 to 3 is too big for one quarter: aim for 8 instead',
        'A key result has to go up: turn it into “more trips per driver”',
        'Fewer reports may mean less reporting: say which direction is good',
        'Reports by drivers are a task: move them into the action plan'
      ],
      answer: 'Fewer reports may mean less reporting: say which direction is good',
      why: 'A count of reports can fall because there is less damage or because less gets reported. Say which direction is good, or count the damage itself. The size of the step is a separate question.'
    },
    {
      id: 'b37',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'When a KPI drifts and needs a new way of working, it can become a key result for a while.'
      },
      q: 'A packing team’s damage rate drifted and became a key result for a while. The new way of working has now held for a quarter. What do you do with the figure?',
      options: [
        'Keep it as a key result and tighten the level quarterly',
        'Take it off the board, since the goal has now been met',
        'Put it back on the board as a KPI, and pick the next change',
        'Keep it as a committed key result for the rest of the year'
      ],
      answer: 'Put it back on the board as a KPI, and pick the next change',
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
      q: 'In week 8 it is clear that a committed key result, which a customer is waiting for, will be missed. What is the best step now?',
      options: [
        'Relabel it as aspirational, so that the score reads fairly',
        'Leave the plan as it is and explain the miss at the end',
        'Move people or other work now and make a new plan',
        'Lower the level now, so that it can still score 1.0'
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
      q: 'A plant doubts whether to carry on with OKR. Put the steps in a sensible order, for the case where stopping turns out to be the choice.',
      items: [
        'First shrink OKR: one objective where change is needed',
        'Check whether KPIs, daily board and breakthroughs do this already',
        'Say which short list of changes takes the place of OKR',
        'End OKR openly'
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
      q: 'A manager wants to organise all of his team’s daily work with 4DX. What do you say?',
      options: [
        '“Good plan: the tasks of the team get lead measures of their own.”',
        '“4DX protects one improvement; daily work keeps its own follow-up.”',
        '“Good plan, but start with at most two parts of the daily work.”',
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
      q: 'A team’s 4DX board shows only the number of late orders last month. What is missing?',
      options: [
        'The names of those who had a late order in the last month',
        'The full list of the team’s actions that are open now',
        'The goals of the other teams in the plant for comparison',
        'The lead measures the team can act on during this week'
      ],
      answer: 'The lead measures the team can act on during this week',
      why: 'The board shows the lead and lag measures, so the team can see whether it is winning. The lag alone says what already happened, not what you can do now.'
    },
    {
      id: 'b43',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'Check that the team can do most of it itself and that it serves a goal one level up.'
      },
      kind: 'all',
      q: 'A team proposes a WIG. Which checks do you run before adopting it? Select all that apply.',
      options: [
        'Can the team achieve most of it by itself?',
        'Does it already take up most of the working day?',
        'Does it serve a goal one level up from the team?',
        'Can it be reached with the work as it is done now?',
        'Would a change here matter most if the rest stayed put?',
        'Do the other teams in the plant have the same goal?'
      ],
      answers: [
        'Can the team achieve most of it by itself?',
        'Does it serve a goal one level up from the team?',
        'Would a change here matter most if the rest stayed put?'
      ],
      why: 'Test the WIG on three things: where a change matters most, whether the team can do most of it, and whether it serves a goal above. Hours it takes now point to the whirlwind, and a goal that today’s work reaches needs no 4DX.'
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
        'A second board with the team’s other indicators'
      ],
      answer: 'Agreeing who updates the board, and when',
      why: 'The team draws the board and names who updates it and when. A screen run by the leader or a report makes it a board for others, and more figures make it slower to read.'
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
      q: 'A client wants to trim 4DX. Which habits do you keep, based on research on goals and progress? Select all that apply.',
      options: [
        'A score that the team can see',
        'A ranking of the people by their score',
        'Promises that people make for themselves',
        'A fixed moment to look back',
        'A prize for the highest number of checks',
        'The names of the method in large letters on the board'
      ],
      answers: [
        'A score that the team can see',
        'Promises that people make for themselves',
        'A fixed moment to look back'
      ],
      why: 'Following progress, saying your promise openly and regular review match tested findings. A ranking turns attention to the person, a prize to a count, and the names of the disciplines do nothing to behaviour.'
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
        'Do the check and count how many are done per week',
        'Wait out the five weeks of delay in the returns',
        'Set the count of checks next to the returns',
        'If returns do not fall, watch on the floor how checks are done'
      ],
      why: 'Lead and lag are read side by side with the delay you expect. Comparing earlier says nothing, and only when the returns do not fall is it time to look at the work itself.'
    },
    {
      id: 'b47',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Urgent matters such as a safety problem are dealt with at once, in daily work.'
      },
      q: 'In the WIG session a mechanic reports that the guard on a saw is loose. The team leader wants to make it a third WIG. What do you say?',
      options: [
        '“Tell the floor supervisor now and get it fixed straight away.”',
        '“Put it on the board as a third WIG, so it gets weekly attention.”',
        '“Note it and choose next session which of the WIGs it replaces.”',
        '“Replace the weaker of the two WIGs with this guard problem.”'
      ],
      answer: '“Tell the floor supervisor now and get it fixed straight away.”',
      why: 'A loose guard can hurt someone. You tell the floor supervisor at once and solve it in daily work. It does not become a WIG, and it does not wait for a next session.'
    },
    {
      id: 'b48',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'So, as our advice: let the leader chair from the second week, have a team member update the board, agree who coaches the leader, and set a date to decide whether to go on.'
      },
      kind: 'all',
      q: 'In a month you leave a 4DX team. Which arrangements help the team’s rhythm survive? Select all that apply.',
      options: [
        'Agreeing who coaches the team leader after you have left',
        'Chairing yourself until your last week, to show the standard',
        'Setting a date to decide whether the team will go on',
        'Sending the board to the director, who chases red figures',
        'Making the session monthly to save the leader some time'
      ],
      answers: [
        'Agreeing who coaches the team leader after you have left',
        'Setting a date to decide whether the team will go on'
      ],
      why: 'A coach for the leader and a date to decide carry the rhythm once you are gone. Chairing on keeps it yours, chasing red invites pretty figures, and monthly is too thin for a weekly promise.'
    },
  ],
};
