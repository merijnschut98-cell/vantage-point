// perf.goals (English, draft): topic G4 OKR (`okr`), four levels, evidence level C for the method: one objective with key results, writing a small set, committed or aspirational, linking to pay.
// Levels: Basis (okrbasics) teaches what an objective and a key result are and where OKR comes from. Werkkennis (okrwrite) writes, follows and scores one team's set. Gevorderd (okrstretch) decides which kind of key result, how OKRs sit next to KPIs and when not to use them. Expert (okrpay) weighs pay, ritual, slimming down and the evidence.
export default {
  lessons: [
    // Basis. Adds (from nothing): the words objective and key result, outcome against task, the quarter, the origin and an honest word on evidence.
    {
      id: 'perf.goals.okrbasics',
      gist: 'An objective says in words where you want to go; a few key results show in numbers whether you got there.',
      title: 'One objective and three key results',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team writes an OKR. Which of these is a key result?',
          options: ['Become the team that customers trust', 'A weekly complaint meeting', 'Repeat visits down from 12% to 8%', 'A new work instruction for repairs'],
          answer: 'Repeat visits down from 12% to 8%',
          why: 'A key result is an outcome you can measure. “Become the team that customers trust” is an objective; the meeting and the work instruction are tasks.',
        },
      ],
      parts: [
        {
          id: 'pair',
          title: 'Objective and key result',
          teach: [
            'OKR stands for objectives and key results. The objective says in plain words where you want to go: “Customers can count on our repair visit.” The key results say how you will know, with numbers: repairs finished in one visit from 70% to 85%.\n\nPeople often use about three key results per objective. Google’s guide gives that as its advice.',
          ],
          why: [
            'Words give direction and are easy to remember. Numbers stop everyone from deciding for themselves that it went well.',
          ],
          simpler: [
            'Think of wanting to get fit. That wish is the objective. Walking five kilometres without a rest, and sleeping seven hours, are how you would notice.',
          ],
          ask: ['r0'],
        },
        {
          id: 'outcome',
          model: { id: 'perf.goals.okrbasics.outcome', after: 0 },
          title: 'Outcome, not task',
          teach: [
            'A key result describes what is different, not what you did. “Train all technicians” is a task: you can finish it and nothing changes. “Repairs finished in one visit from 70% to 85%” is an outcome.\n\nThe tasks still matter. They go in the action plan under the key result, and you may swap them when they do not work.',
          ],
          why: [
            'If the task is the goal, the team is done when the task is done. With the outcome as goal, it keeps looking until something changes.',
          ],
          simpler: [
            'Think of a doctor. “Took the pills” is what you did. “Blood pressure is down” is what you wanted. Only the second tells you the treatment works.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cycle',
          title: 'Usually a quarter',
          teach: [
            'Many organisations set OKRs for a quarter, three months, and look back at the end: what did we reach, and what do we take into the next one? Google’s guide describes both yearly and quarterly OKRs.\n\nThe cascade topic applies here too: a team’s OKR should show what it does for the goal above.',
          ],
          why: [
            'A year is long to find out that a choice was wrong. Three months is short enough to correct and long enough to move something.',
          ],
          simpler: [
            'Think of a long walk with a few places to check the map. If you only look at the end, a wrong turn costs you the whole day.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'origin',
          title: 'Where it comes from',
          teach: [
            'The idea builds on Drucker’s management by objectives (MBO). At Intel, Andy Grove worked it into objectives with key results, described in High Output Management (1983). John Doerr learned it at Intel, took it to Google in 1999 and made it widely known with Measure What Matters (2018).',
            'What is it worth? The support for OKR as a package is mainly practitioner books and company accounts. Treat it as a way of working that clients ask for, not as a proven recipe. The research on goals, in the first topic of this module, says more.',
          ],
          why: [
            'Knowing the parent helps: much of what goes well or badly with MBO can happen with OKR too.',
            'A famous user such as Google tells you the method is known. It does not tell you the method caused the success.',
          ],
          simpler: [
            'Think of a family recipe passed on and renamed. Knowing who had it first tells you which mistakes have been made before.',
            'Think of a running shoe worn by a champion. It tells you champions can run in it, not that it will make you faster.',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up team of repair technicians at a grid operator, for one quarter.\n\nObjective: customers can count on our repair visit.\n\nKey result 1: repairs finished in one visit from 70% to 85%.\n\nKey result 2: visits started within the agreed time slot from 80% to 92%.\n\nKey result 3: complaints about repairs from 30 to 20 a month.\n\nAction, not a key result: check the parts in the van each morning.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Is that a result, or just something on your to-do list?”',
      recall: [
        {
          q: 'What is the role of the key results in an OKR?', hint: 'Ask how you would know, after three months, whether it worked.',
          options: ['They list the projects that the team will run this quarter', 'They tell you, by measuring, if the objective is getting closer', 'They say in inspiring words where the team will end up', 'They set out which person is paid for which part of the objective'],
          answer: 'They tell you, by measuring, if the objective is getting closer',
          why: 'The objective gives direction in words; the key results make it checkable.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Under a goal, the measurable result reads “introduce 5S in the warehouse”, a method for a tidy workplace. What is the best improvement?',
          kind: 'best',
          options: ['Add a date by which the 5S training must be complete', '“Time to find a part down from 6 to 3 minutes”', '“Introduce 5S in the warehouse and in the workshop”', '“Score at least 80% on the monthly 5S audit”'],
          answer: '“Time to find a part down from 6 to 3 minutes”',
          close: '“Score at least 80% on the monthly 5S audit”',
          why: 'It names what should be different for the work. An audit score shows that 5S is followed, not that it helps.',
        },
        {
          q: 'An OKR is a goal in words with a few measurable results. Why do many organisations set them for a quarter rather than only for a year?',
          options: ['So that the key results are small enough to finish in one go', 'Because an improvement ought to be done within three months', 'So that a wrong choice shows up early and can be corrected', 'So that managers can rate their people four times a year'],
          answer: 'So that a wrong choice shows up early and can be corrected',
          why: 'A shorter cycle gives more moments to learn and adjust. It does not promise that the work is finished.',
        },
        {
          q: 'A client says: “Google uses OKRs, so they are proven.” What is the best reply?',
          kind: 'best',
          options: ['“True, a company of that size would not use an untested method.”', '“It only tells you who uses it, not what made them successful.”', '“Google is a software firm, so OKRs cannot work in a factory.”', '“OKRs have been disproven, so we had better choose another one.”'],
          answer: '“It only tells you who uses it, not what made them successful.”',
          close: '“Google is a software firm, so OKRs cannot work in a factory.”',
          why: 'Use by a successful firm is not a test. Nor is there a reason to say it cannot work elsewhere.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Which of these are key results rather than tasks? Choose all correct answers.',
          kind: 'all',
          options: ['Changeover time from 50 to 30 minutes', 'Scrap from 4% to 3% of parts', 'Hold two improvement workshops', 'Buy a new label printer', 'Late orders from 40 to 15 a week'],
          answers: ['Changeover time from 50 to 30 minutes', 'Scrap from 4% to 3% of parts', 'Late orders from 40 to 15 a week'],
          why: 'The key results say what is different afterwards. Workshops and a printer are things you do or buy.',
        },
        {
          q: 'Match each line to its place in an OKR set.',
          kind: 'match',
          pairs: [
            ['“Night shift starts without surprises”', 'Objective'],
            ['“Unplanned stops in the first hour from 9 to 4”', 'Key result'],
            ['“Write a handover checklist”', 'Action underneath'],
          ],
          why: 'A direction in words, a measured outcome, and something you do to get there.',
        },
        {
          q: 'Goals with measurable results (OKRs) were not invented in one go. Put these events in the order in which they happened.',
          kind: 'order',
          items: ['Drucker writes about management by objectives', 'Grove describes objectives with key results', 'Doerr brings the approach to Google', 'Measure What Matters is published'],
          why: 'From 1954, to Intel and the 1983 book, to 1999, to 2018.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer, the maintenance manager shows you his first OKR. Objective: “Better maintenance.” Key results: “start a lubrication round”, “train two mechanics”, “buy a vibration meter”.',
        ask: 'What do you do with him?',
        model: 'I’d say these are good actions, and ask what should be different when they are done. Perhaps fewer unplanned stops on the two worst machines, or shorter repair times. We take the current level from the fault log, set a level to reach this quarter, and move his three items underneath as actions. The objective can then say for whom: “Production can rely on lines 1 and 2.”',
        rubric: [
          'Separates the actions from the outcomes without rejecting the actions',
          'Asks what should be different and where the current number comes from',
          'Makes the objective say something a person would recognise',
        ],
        pushback: {
          lines: [
            'I can promise the actions. I can’t promise fewer breakdowns.',
            'It’s just a different way of writing my to-do list, isn’t it?',
          ],
          model: 'I understand, a number feels like a promise. That is why we agree what you control, and you may change the actions if the stops do not come down. A to-do list is done when the boxes are ticked; this is done when production notices. Shall we look at last quarter’s fault log together for half an hour?',
          rubric: [
            'Takes the worry about promising a result seriously',
            'Explains the difference between a list and a result in plain words',
            'Offers a small next step with data',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what an objective and a key result are, with one example from a workshop.',
      terms: [
        { term: 'Objective', def: 'Where you want to go; in OGSM and OKR a short statement in words.' },
        { term: 'Key result', def: 'A measurable outcome that shows whether the objective is being reached.' },
        { term: 'OKR', def: 'Objectives and key results: a few objectives, each with a few measurable results, reviewed in a fixed cycle.' },
      ],
    },
    // Werkkennis. Adds: write one team's set: rewrite a weak key result, go from baseline to level, hold a weekly check-in, score at the end.
    {
      id: 'perf.goals.okrwrite',
      gist: 'Write few key results from a baseline to a level, look at them weekly, and score them to learn, not to judge.',
      title: 'Writing a small OKR set',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team wants a key result on late deliveries. Which wording is most useful?',
          options: ['Work much harder on delivering on time', 'Deliver far fewer orders too late than now', 'On time from 80% to 90% of orders by 31 March', 'Hold a weekly meeting about late deliveries'],
          answer: 'On time from 80% to 90% of orders by 31 March',
          why: 'It gives the level now, the level to reach and a date, so anyone can check it.',
        },
      ],
      parts: [
        {
          id: 'rewrite',
          title: 'Rewrite the task list',
          teach: [
            'First drafts often read like a to-do list. Ask of each line: “And when that is done, what is different?” Keep asking until you reach something you can count or measure.\n\n“Hold toolbox talks” becomes “near misses reported from 2 to 10 a month”. Then check the guard: more reports may be exactly what you want, so say which direction is good.',
          ],
          why: [
            'The question moves attention from effort to effect, and it often shows that nobody had named the effect yet.',
          ],
          simpler: [
            'Think of “clean the garage”. Ask what is different afterwards: the car fits in it. Now you know what to do first and when to stop.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'level',
          title: 'From baseline to level',
          teach: [
            'Write each key result as: figure, from the level now, to the level you want, by when. The level now is the baseline, taken from recent weeks, not from the best week.\n\nNo data yet? Then the first key result may be to have a baseline: “two weeks of stop times recorded on line 3”. This is our advice; strictly it is a delivery, so replace it as soon as you have the number.',
          ],
          why: [
            'Without a start, nobody can tell how big the step is, or later whether anything moved.',
          ],
          simpler: [
            'Think of losing weight. “Weigh less” says little. You first stand on the scales, then you name a number and a month.',
          ],
          ask: ['r1'],
        },
        {
          id: 'checkin',
          title: 'The weekly check-in',
          teach: [
            'A set that is written in January and read in April steers nothing. Agree a short check-in, for example weekly: where is each figure, what did we try, what do we do next, who needs help?\n\nUse the meeting the team already has. How such a meeting gets a fixed agenda and an action list is in the lesson A rhythm that keeps running in the module Rhythm and reviews. The check-in is not a report to the boss: it is where the team changes its actions.',
          ],
          why: [
            'Feedback is one of the conditions under which goals work, as level 2 of the first topic shows. The check-in is where the team gets it.',
          ],
          simpler: [
            'Think of cooking a soup. You taste it on the way, while you can still add something, not only when it is on the table.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'score',
          model: { id: 'perf.goals.okrwrite.score', after: 0 },
          title: 'Score at the end',
          teach: [
            'At the end of the quarter you score each key result. Google grades from 0.0 to 1.0, where 1.0 means fully achieved, and its guide says OKRs are not the same as performance evaluation.\n\nOne simple way is ours: how much of the distance from baseline to level did we cover? Then talk about why, and what goes into the next set. The talk is worth more than the score.',
          ],
          why: [
            'A score without a conversation teaches nothing. A score that counts for a rating teaches people to write safer goals.',
          ],
          simpler: [
            'Think of a team looking back at a match. The result takes a second to read; what they change next week comes from the talk.',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up maintenance team. Key result: average repair time on the filling line from 90 to 60 minutes.\n\nAt the end of the quarter it is 70 minutes. The distance to cover was 30 minutes; 20 are covered, so about 0.7.\n\nWhy: the spare parts cabinet at the line helped; the missing drawings did not get done. Next set: drawings first.\n\nWhether 0.7 is good depends on what was agreed beforehand, which is level 3 of this topic.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “And when you have done that, what is different?”',
      recall: [
        {
          q: 'A key result reads “give all operators the quality training”. Which question best helps you rewrite it?',
          kind: 'best',
          options: ['“Who is going to give the training, and in which week of the quarter?”', '“What should be different at work after the training?”', '“How many operators have already had the training?”', '“Can the training be finished before the quarter ends?”'],
          answer: '“What should be different at work after the training?”',
          close: '“How many operators have already had the training?”',
          why: 'It moves from the task to its effect. Counting trained people still measures the task.',
        },
        {
          q: 'A team has no figure yet for waiting time at the loading dock. What is the best first step?',
          kind: 'best',
          options: ['Pick a level that sounds right and correct it at the end', 'Time the waiting for a short period, then set the level', 'Leave the waiting time out until the company system can measure it', 'Copy the level that a dock at another site has already set'],
          answer: 'Time the waiting for a short period, then set the level',
          close: 'Copy the level that a dock at another site has already set',
          why: 'A short own measurement gives a usable start. Another site has other trucks, layout and hours.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team has quarterly goals with measurable results and holds a short weekly check-in. What is that check-in mainly for?', hint: 'Think of how it differs from a report to the boss.',
          options: ['Reporting to the managers which tasks have been ticked off', 'Giving the results a final score while they are fresh', 'Steering: checking the figures and changing course in time', 'Adding new objectives when the team finds spare hours'],
          answer: 'Steering: checking the figures and changing course in time',
          why: 'It is the moment to steer. A list of ticked tasks says nothing about the figures.',
        },
        {
          q: 'At the end of the quarter a team scores each measurable result from 0 to 1. One result gets 0.4. What is the best thing to do with that score?',
          kind: 'best',
          options: ['Put it in the team members’ appraisals as a partial result', 'Raise the score, since the team clearly worked very hard', 'Ask what got in the way and use that for the next set', 'Copy the same key result unchanged into the next quarter'],
          answer: 'Ask what got in the way and use that for the next set',
          close: 'Copy the same key result unchanged into the next quarter',
          why: 'The score is the start of a talk. Repeating the line without asking why repeats the result.',
        },
      ],
      practice: [
        {
          q: 'Match each draft key result to what is wrong with it.',
          kind: 'match',
          pairs: [
            ['“Run three 5S workshops this quarter”', 'A task, not an outcome'],
            ['“Scrap down to 2% by 30 June”', 'No level now'],
            ['“Changeover time from 70 to 45 minutes”', 'No date'],
            ['“Customers much happier with our deliveries”', 'Not measurable'],
          ],
          why: 'Each line misses at least one part: a figure, the level now, the level to reach or a date.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team with quarterly goals and measurable results holds a short check-in each week. What belongs in it? Select all that apply.',
          kind: 'all',
          options: ['What the team tried last week', 'A final grade per person', 'Where the figures stand now', 'Picking a new objective weekly', 'Who needs help, and from whom'],
          answers: ['What the team tried last week', 'Where the figures stand now', 'Who needs help, and from whom'],
          why: 'The check-in steers the work. Grading people and changing the objective weekly do not.',
        },
        {
          q: 'A team sets a goal with measurable results for one quarter (an OKR). Put the steps in order from start to end.',
          kind: 'order',
          items: ['Measure where the figure stands now', 'Agree the level to reach and a date', 'Check in and adjust actions', 'Score and talk about why'],
          why: 'You cannot set a level without a start, and you score only after following it.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer, a shipping team wrote five objectives with four key results each, on a sheet that lives in a shared folder. The team leader asks you to check the wording.',
        ask: 'What do you advise?',
        model: 'I’d look at the number before the wording. Twenty key results will not be followed in one quarter. I’d ask which one objective would make the biggest difference to the goal above, keep about three key results for it, each from a level now to a level to reach, and put a short weekly check-in in the meeting the team already has. The rest we watch as normal figures.',
        rubric: [
          'Cuts the set down before polishing the words',
          'Links the choice to the goal above the team',
          'Adds a check-in so that the set is actually used',
        ],
        pushback: {
          lines: [
            'But all five objectives are important. We can’t just drop four.',
            'Another meeting? We have enough meetings.',
          ],
          model: 'They can all matter, and they stay visible as figures you watch. The OKR is for what you want to change now, and a team has only a few hours a week for that. It needs no new meeting: ten minutes at the start of the Monday one. Shall we try one objective for this quarter and see?',
          rubric: [
            'Accepts that the other topics matter',
            'Gives a practical reason to choose',
            'Fits the check-in into an existing meeting',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you turn a task list into two or three key results.',
      terms: [
        { term: 'Check-in', def: 'A short regular talk on where the key results stand and what to do next.' },
        { term: 'Score', def: 'At the end of the cycle, a grade for how far a key result was reached; Google uses 0.0 to 1.0.' },
      ],
    },
    // Gevorderd. Adds: decide committed or aspirational using the goal research, place OKRs next to KPIs, say when not to use OKRs, and limit the number.
    {
      id: 'perf.goals.okrstretch',
      gist: 'Say beforehand which key results must be met and which are a reach; keep them few and leave the daily figures as KPIs.',
      title: 'Committed or aspirational',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team deliberately sets a goal far above what it can do today, to make itself look for new ways. What should the team agree beforehand?',
          options: ['That the members must reach the full number', 'That reaching only part of it can be a good outcome', 'That the number will be lowered in the last month', 'That the number is also promised to the customer'],
          answer: 'That reaching only part of it can be a good outcome',
          why: 'Without that agreement a reach is read as a promise, and people either give up or play safe.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          model: { id: 'perf.goals.okrstretch.kinds', after: 1 },
          title: 'Two kinds of key results',
          teach: [
            'Google’s playbook separates two kinds. A committed OKR is one everyone agrees will be achieved: the expected score is 1.0, resources and plans are moved to get there, and a miss must be explained. An aspirational OKR describes a wished-for state with no clear path yet: the playbook expects 0.7 on average, with large spread.\n\nLabel every line. The playbook names mixing them up as a trap.',
            'An aspirational line is a stretch goal. Use what level 3 of the first topic taught: ask about spare room, permission to miss and recent success. If the path is unknown, a learning goal may serve better, such as “find and test three causes of long changeovers”.\n\nThe research there is about stretch and learning goals, not about OKRs. Applying it is our step.',
          ],
          why: [
            'The same number means “we promise” to one person and “we try” to another. The label settles that before the work starts.',
            'A new name does not change what a very hard goal does to people. The conditions still apply.',
          ],
          simpler: [
            'Think of a week’s plan: pick up the children is a promise; finish the whole attic is a hope. Treat both alike and something goes wrong.',
            'Think of a climber. Trying a much harder route makes sense with a rope, time and a good season behind you, not after a fall last week.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'kpi',
          model: { id: 'perf.goals.okrstretch.kpi', after: 0 },
          title: 'OKRs next to KPIs',
          teach: [
            'A practical split, and our advice: KPIs keep watch on the work that must keep running; an OKR is for what you want to change. Delivery, safety and quality figures stay on the board whether or not they appear in an OKR.\n\nWhen a KPI drifts and needs a new way of working, it can become a key result for a while. When the new way holds, it goes back to being a KPI. Google’s playbook warns against OKRs that only describe business as usual.',
          ],
          why: [
            'If every daily figure is an OKR, nothing stands out. If a figure drops off the board because it is not in an OKR, it can slide unseen.',
          ],
          simpler: [
            'Think of a car. The dashboard is always on. “Drive to the coast this summer” is a plan you make on top of it, not instead of it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'whennot',
          title: 'When not to use OKRs',
          teach: [
            'Say no, or not yet, when the work only needs to stay at its standard: daily management does that. Say not yet when nobody has time or authority to change how the work is done. Deming argued that a stable process keeps giving much the same results until the system changes (level 4 of the first topic goes deeper); a new number alone does not change it.\n\nThis is our judgement from goal research and Deming, not a tested rule about OKRs.',
          ],
          why: [
            'OKRs ask for effort on change. Without room to change anything, the team only gets an extra form to fill in.',
          ],
          simpler: [
            'Think of a bus that keeps arriving late on the same crowded road. Writing a sharper arrival time on the timetable does not clear the road.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'toomany',
          title: 'Too much at once',
          teach: [
            'Google’s guide says to pick three to five objectives, because more can overstretch teams and spread effort. For one plant team we would start with one or two; that is our advice.\n\nOrdóñez and colleagues (2009) warned that with several goals people tend to focus on one. Count the key results, not only the objectives: three objectives with four each is twelve things to move.',
          ],
          why: [
            'Time and attention are limited. If the team does not choose, each person chooses alone, often the easiest to measure.',
          ],
          simpler: [
            'Think of juggling. Three balls look easy from outside. Hand someone twelve and they drop most and hold on to the one nearest.',
          ],
          example: {
            kind: 'faded',
            text: 'A made-up plastics plant. The moulding team proposes one objective, “changeovers no longer set our planning”, with three key results:\n\n1. Every planned changeover on press 2 done within 45 minutes by 1 April (now 70), needed for a customer contract.\n2. Average changeover on all presses under 10 minutes by the end of the year (now 70). Nobody has seen how.\n3. Scrap stays on the team board as before.',
            ask: 'Which would you label committed, which aspirational, and what would you change?',
            reveal: 'Line 1 is committed: the contract depends on it, so plan people and time, and explain any miss.\n\nLine 2 is aspirational at best. Ask the stretch questions first. If the path is unknown, make it a learning goal: find and test ways to move setup work outside the stop.\n\nLine 3 is not a key result: keep scrap as a KPI that is watched.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Is this one a promise, or a reach? Say it now, not in April.”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team has two kinds of quarterly goals: committed (must be met) and aspirational (reach far, partly met is fine). A customer contract depends on one result. How do you best treat it?',
          kind: 'best',
          options: ['As aspirational, so the team feels free to try new things', 'As committed, with people and time planned in order to meet it', 'As committed, but accepting that 0.7 would count as met', 'As a plain KPI, so that it is left out of this quarter’s review'],
          answer: 'As committed, with people and time planned in order to meet it',
          close: 'As committed, but accepting that 0.7 would count as met',
          why: 'A committed line is expected to be met in full. Accepting 0.7 turns it back into a reach.',
        },
        {
          q: 'A plant tracks safety figures on the board (KPIs). It also writes OKRs: goals in words with measurable results. What is the best split between the two?',
          kind: 'best',
          options: ['The figures move into the OKRs, so there is one list', 'Keep watch through KPIs; use OKRs for the change you picked', 'KPIs are for managers; OKRs are for the teams in the plant', 'OKRs replace the KPIs that were on target last quarter'],
          answer: 'Keep watch through KPIs; use OKRs for the change you picked',
          close: 'OKRs replace the KPIs that were on target last quarter',
          why: 'A figure on target still needs watching. The split is about keeping standard against changing it.',
        },
        {
          q: 'A packing process has been stable for a year. Management adds an OKR with a much higher output, with no time or money to change anything. What is most likely?',
          options: ['Output climbs, since a written objective focuses the operators', 'Output stays about the same, or the figures start to be bent', 'Output climbs for a few weeks and then holds at the new level', 'The team learns a new method during the weekly check-in'],
          answer: 'Output stays about the same, or the figures start to be bent',
          why: 'Without a change in the way of working there is little to move the result, and the pressure may go into the figures.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team has five objectives with four key results each. What is the main risk?',
          options: ['The weekly check-in becomes too short to read them aloud', 'People focus on a few of them and the others slide away', 'The score at the end of the quarter cannot be calculated', 'Management will think that the team is not ambitious enough'],
          answer: 'People focus on a few of them and the others slide away',
          why: 'Twenty results compete for the same hours, so people choose for themselves.',
        },
      ],
      practice: [
        {
          q: 'A team sets quarterly goals. Some must be met (committed), some may reach far (aspirational), and ordinary work you watch with a standing figure. How do you write each case?',
          kind: 'match',
          pairs: [
            ['An auditor requires all lifting gear checked by June', 'Committed'],
            ['A strong team with free time wants to halve lead time', 'Aspirational'],
            ['Daily deliveries that run well', 'Watch with a standing figure (KPI)'],
          ],
          why: 'A must is committed, a reach needs room, and steady work needs watching.',
        },
        {
          q: 'A result is “committed”: it must be met this quarter. Which signs say it is still being treated as an optional stretch? Select all that apply.',
          kind: 'all',
          options: ['It was called committed before the quarter began', 'No people or time were planned for it', 'The team reports on it weekly', 'No other work was moved to make room', 'Its date passed and nobody replanned', 'Resources were shifted to get it done'],
          answers: ['No people or time were planned for it', 'No other work was moved to make room', 'Its date passed and nobody replanned'],
          why: 'A committed line gets people, time and a new plan when it slips. Without these it is only a hope.',
        },
        {
          q: 'A director asks that every team scores 1.0 on every key result. What happens to the bold ones?',
          options: ['Teams stop proposing them and write safe ones now', 'Teams add more of them to impress the director', 'They are reached earlier because the bar is clear', 'They stay as bold, but the scoring changes'],
          answer: 'Teams stop proposing them and write safe ones now',
          why: 'If a miss counts against you, a reach is a risk nobody needs to take.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the operations director wants each maintenance team to set “ambitious OKRs, ten times better thinking”. The teams are short of people and missed last year’s inspection plan.',
        ask: 'What do you tell the director?',
        model: 'I’d say the inspection plan is a must, so it is a committed line with people and time planned, or openly renegotiated. A bold reach asks for spare room, permission to miss and a team that has been doing well, and these teams have little of that now. I’d offer one learning key result on why inspections slip, and come back to a reach once the plan is on track.',
        rubric: [
          'Separates what must be met from what may be a reach',
          'Uses the conditions for stretch goals on this team’s situation',
          'Offers a concrete alternative and a moment to revisit',
        ],
        pushback: {
          lines: [
            'Google sets moonshots. Why should we be timid?',
            'If I let them off now, they’ll never stretch.',
          ],
          model: 'Google’s own playbook keeps commitments, expected in full, apart from aspirations. I’m not asking you to lower the bar on inspections; that one stays firm. A reach on top of a missed plan mostly adds pressure. Let’s agree what has to be true before we add one, and look again in three months.',
          rubric: [
            'Answers with the distinction instead of dismissing ambition',
            'Keeps the committed work firm',
            'Names a condition and a date for trying a reach',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds the difference between a committed and an aspirational key result, and when you would refuse the second.',
      terms: [
        { term: 'Committed OKR', def: 'One that everyone agrees will be achieved; Google expects a score of 1.0.' },
        { term: 'Aspirational OKR', def: 'A wished-for state with no clear path yet; Google expects 0.7 on average.' },
        { term: 'Business as usual', def: 'The normal work that must keep running at its standard.' },
      ],
    },
    // Expert. Adds: what a senior weighs: pay and appraisal, Doerr's own advice, OKR as ritual, slimming or stopping, and what the evidence does and does not show.
    {
      id: 'perf.goals.okrpay',
      gist: 'Keep OKR scores out of the pay formula, watch for ritual, and be open that the evidence for OKR itself is thin.',
      title: 'Linking OKRs to pay',
      pre: [
        {
          q: 'A firm gives teams measurable results to hit each quarter and pays a bonus on the score. What is the likeliest effect on what teams write down next quarter?',
          options: ['People write bolder ones, hoping for a bigger bonus', 'People write safer ones that they are sure to reach', 'People write more of them, to spread their chances', 'People write the same ones, as pay plays no part'],
          answer: 'People write safer ones that they are sure to reach',
          why: 'When money hangs on the score, the person who sets the goal has a reason to set it low.',
        },
      ],
      parts: [
        {
          id: 'sandbag',
          model: { id: 'perf.goals.okrpay.sandbag', after: 1 },
          title: 'Aiming low on purpose',
          teach: [
            'Sandbagging means promising less than you can do, so that you are sure to beat it. When pay follows the score, it pays to sandbag, and to push the number once it is set.\n\nHow people play a number is in the lesson When the number becomes the goal in the module Behaviour and incentives. Goodhart: a figure used for control starts to behave differently. Campbell: the more a figure counts for decisions, the more it invites distortion. Kerr (1975): organisations often reward one thing while hoping for another.',
            'Do not overstate it. In lab work, Schweitzer and colleagues (2004) found more overstating of results by people with an unmet specific goal than by people told to do their best, with and without a money reward, most when they just missed. So taking pay away does not remove gaming. It removes one reason for it.',
          ],
          why: [
            'The person closest to the work knows best what is reachable. A bonus gives that person a reason to keep it quiet.',
            'A goal that is narrowly missed hurts in itself. Money is not the only thing people protect.',
          ],
          simpler: [
            'Think of a child who is paid for every book finished. Soon thin books become very popular, and the thick ones stay on the shelf.',
            'Think of someone with a step counter and a daily goal, with no prize at all. Just before bed a few steps are missing, and the phone gets a good shake.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'doerr',
          title: 'What Doerr says',
          teach: [
            'Doerr himself argues for keeping OKRs away from pay. His point, as What Matters, the site around his method, sums it up: when goals are tied to compensation, people start playing defence and stop stretching. In a course introduction he says Google’s are not used for bonuses or promotions.\n\nHe does not say results never come up in a review. The line to draw: a score may be input for a talk, not a formula for pay.',
          ],
          why: [
            'A talk can weigh how hard the goal was and what happened on the way. A formula cannot, so it rewards the modest goal.',
          ],
          simpler: [
            'Think of a teacher who sees a bold project that half failed. In a talk that can count in your favour; a fixed points table only sees the half.',
          ],
          ask: ['r1'],
        },
        {
          id: 'theatre',
          title: 'OKR as theatre',
          teach: [
            'OKR theatre is when the form is filled in and the work goes on as before. Signs: key results written after the quarter started, or after the result was known; check-ins that read out colours; every line green; nobody can name something that was stopped to make room.\n\nAsk the team what it did differently last week because of its OKR. Silence is an answer. These signs are our checklist, not a tested instrument.',
          ],
          why: [
            'A ritual costs hours and teaches people that goals are for show, which makes the next method harder to start.',
          ],
          simpler: [
            'Think of a gym card shown with pride and never used. The card is real, the training is not. Looking at the card tells you nothing about fitness.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'slim',
          title: 'Slim down or stop',
          teach: [
            'Before you scrap it, shrink it. Keep one objective where real change is wanted, cut the layers of copied OKRs, drop individual OKRs first, and use a meeting that already exists.\n\nIf the KPIs, the daily board and the yearly breakthroughs already do the job, stopping is a sound choice. Say what replaces the one useful part, a short list of changes, and end it openly. This is practitioner advice.',
          ],
          why: [
            'Each layer of goals adds writing, checking and scoring. That cost is only worth paying where it changes what people do.',
          ],
          simpler: [
            'Think of a shelf of kitchen gadgets. Keep the one you use every week; the rest only takes room and needs cleaning.',
          ],
          ask: ['r3'],
        },
        {
          id: 'evidence',
          title: 'Honest about evidence',
          teach: [
            'In our search we found no controlled study showing that OKR raises results. Butler, Zimmermann and Bird, researchers at Microsoft, studied software teams at a large software company with interviews and a survey. Theirs is a descriptive study: they report difficulties, such as setting and tracking goals. Their correlations come from what people reported and do not show what OKR causes.',
            'Goal research does support specific, difficult goals under conditions, as the first topic showed. That support is for goals, not for a brand of method. On pay and OKR we found no study that compares the two set-ups, so say that too: the advice rests on related research and experience.',
          ],
          why: [
            'A description tells you what people run into. Only a comparison can tell you whether the method made the difference.',
            'Clients remember a consultant who promised too much. Saying what is known and what is judgement protects you both.',
          ],
          simpler: [
            'Think of asking gym members how training goes. You learn what they find hard, not whether this gym makes them fitter than another.',
            'Think of a mechanic who says: replacing this part often helps, but I cannot promise it for your car. Then you know where you stand.',
          ],
          example: {
            kind: 'faded',
            text: 'A made-up parts manufacturer. HR proposes: from January, 30% of each team leader’s bonus follows the average OKR score. Teams now score about 0.6 on a mix of firm and bold lines, and the plant manager likes the bold ones.',
            ask: 'What do you expect, and what do you propose instead?',
            reveal: 'Expect bold lines to vanish, scores to rise and discussions about how to count. A higher average would then say little.\n\nPropose: keep the score out of the formula. Base pay decisions on a broader judgement of the role, in which OKR work can be discussed. Where a bonus must hang on figures, that is a pay design question with its own gaming risks; bring in HR and say what the evidence does not tell. What is and is not yours to say about that is in the lesson Having a say when pay is discussed in the module Behaviour and incentives.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “What would you write down if your bonus depended on it?”',
      recall: [
        {
          q: 'A team sets quarterly goals with measurable results. After complaints about gaming the scores, management removes the bonus on them. Why does that not end all gaming?',
          options: ['Because teams then hide their scores from management', 'Because missing a goal stings without money too', 'Because scores cannot be checked once pay is left out', 'Because people mostly game the results that must be met'],
          answer: 'Because missing a goal stings without money too',
          why: 'Lab work found that people just short of a goal overstate more often, with and without a reward. Pay is one pressure among several.',
        },
        {
          q: 'A manager says: “Quarterly goals with a score must never be mentioned in an appraisal talk.” What is the best reply?',
          kind: 'best',
          options: ['“Right, goals do not belong in that talk.”', '“Discuss what was done and learned; keep money off the score.”', '“They can set pay, if it is the bold ones that count.”', '“They can set pay, provided the team writes them itself.”'],
          answer: '“Discuss what was done and learned; keep money off the score.”',
          close: '“Right, goals do not belong in that talk.”',
          why: 'What someone did and learned is relevant. The risk is the automatic link between score and money.',
        },
        {
          q: 'A team set goals with measurable results (OKRs) each quarter. You look back. What is the best sign that it was only done for show?',
          kind: 'best',
          options: ['A key result ended at 0.5 and the team then openly discussed why', 'Key results were only written once the figures were known', 'A team changed its actions halfway through the quarter', 'An objective was dropped openly when the plan changed'],
          answer: 'Key results were only written once the figures were known',
          close: 'An objective was dropped openly when the plan changed',
          why: 'A goal written after the result steers nothing. The others show a set that is being used.',
        },
        {
          q: 'A site runs goals with measurable results (OKRs) on four layers, from plant to employee. The teams call it paperwork. What is the best first move?',
          kind: 'best',
          options: ['Add OKR coaches to the layers to improve how they are worded', 'Shrink to where real change is wanted, then judge again', 'Make the check-ins compulsory and report who is absent', 'Stop goal setting so that the teams can get on with work'],
          answer: 'Shrink to where real change is wanted, then judge again',
          close: 'Add OKR coaches to the layers to improve how they are worded',
          why: 'The load comes from the number of layers. Better wording does not remove it, and goals as such are still useful.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Microsoft researchers interviewed and surveyed software teams about their use of goals with measurable results (OKRs). What can you fairly conclude from it?',
          options: ['It shows that teams using OKRs deliver more than other teams', 'It describes practice and does not prove an OKR effect', 'It proves that middle managers are why OKRs tend to fail', 'It shows that OKRs work in software and not elsewhere'],
          answer: 'It describes practice and does not prove an OKR effect',
          why: 'Interviews and a survey give a picture of practice. Correlations in self-reports do not show a cause.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team gets a bonus that depends on the scores of its quarterly goals. What do you expect? Select all that apply.',
          kind: 'all',
          options: ['Lower levels proposed at the start', 'More open talk about misses', 'Arguments about what counts', 'Fewer bold key results', 'Teams helping one another more'],
          answers: ['Lower levels proposed at the start', 'Arguments about what counts', 'Fewer bold key results'],
          why: 'Money on the score rewards a safe goal and a generous count. It gives no reason to share a miss.',
        },
        {
          q: 'A team works with quarterly goals. You hear three remarks. What does each remark tell you about how those goals are going?',
          kind: 'match',
          pairs: [
            ['“Put 80, we did 85 last month anyway.”', 'Aiming low on purpose'],
            ['“All green again, next slide.”', 'A ritual without steering'],
            ['“We stopped the second report, which freed an afternoon.”', 'The goals are changing the work'],
          ],
          why: 'Listen for how the number was chosen and whether anything is done differently.',
        },
        {
          q: 'A client wants to start using goals with measurable results (OKRs) and asks you to confirm that the method is “scientifically proven”. What do you say?',
          options: ['“Yes, because goal setting research covers the method.”', '“Parts rest on goal research; the whole is untested.”', '“No, research shows that OKR does more harm than good.”', '“Yes, large firms that use it have shown that.”'],
          answer: '“Parts rest on goal research; the whole is untested.”',
          why: 'It separates what is supported from what is not. Saying it is harmful would also go beyond the evidence.',
        },
      ],
      situation: {
        scene: 'The HR manager of a plastics plant wants to tie the yearly bonus to OKR scores, “so that people finally take them seriously”. The plant manager asks what you think.',
        ask: 'What do you advise?',
        model: 'I’d advise against a formula. It gives people a reason to aim low and to argue about the count, and Doerr himself warns against the link. If they are not taken seriously, I’d look at why: too many, no check-in, or no time to act on them. Let the appraisal talk include what someone did and learned. I would add that this rests on related research and experience, not on a test of OKRs.',
        rubric: [
          'Names the likely effect of the formula on how goals are set',
          'Looks for the real reason OKRs are not taken seriously',
          'Says honestly how strong the basis for the advice is',
        ],
        pushback: {
          lines: [
            'Without money on it, nobody will care.',
            'You say yourself it isn’t proven. So why listen to you?',
          ],
          model: 'People care when the goal matters and they can do something about it; let’s check both. You are right that no study settles it. But the risk of low goals and bent figures is well described, and it is hard to reverse once pay depends on it. Could we run two quarters without the link and then look at what changed?',
          rubric: [
            'Responds to the motivation worry without lecturing',
            'Stays honest about the limits of the evidence',
            'Proposes a reversible next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to an HR manager why you would not tie bonuses to OKR scores, and how sure you are.',
      terms: [
        { term: 'Sandbagging', def: 'Promising less than you can do, so that you are sure to reach or beat it.' },
        { term: 'OKR theatre', def: 'Filling in and showing OKRs while the work goes on as before.' },
        { term: 'Descriptive study', def: 'Research that describes what happens, without a comparison that could show an effect.' },
      ],
    },
  ],
};
