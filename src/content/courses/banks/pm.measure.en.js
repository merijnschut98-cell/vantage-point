// Test bank pm.measure (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      "id": "b1",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Look through the lens of waste, in Lean the word muda: work that takes time or money and adds nothing the customer pays for."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": 'A pallet goes to the warehouse, back to the packing hall and then to the lorry. The customer gains nothing from those trips and would not pay for them. In Lean such work is called ___.',
      "accept": [
        "waste",
        "muda"
      ],
      "choices": [
        "waste",
        "lead time",
        "throughput",
        "scope",
        "baseline"
      ],
      "why": 'The Japanese word is muda. Ask at every step: would the customer pay for this separately? That is how you find work that takes time or money and gives him nothing. Lead time and throughput are measures, not a kind of work.'
    },
    {
      "id": "b2",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "a file passed between five people (transport), a pile of open requests (inventory), searching for a document (motion)"
      },
      "kind": "match",
      "q": "Match each office example to the waste it shows.",
      "pairs": [
        [
          "A file passed between five people",
          "Transport"
        ],
        [
          "A pile of open requests",
          "Inventory"
        ],
        [
          "A request lying in an inbox",
          "Waiting"
        ],
        [
          "A form sent back for a missing field",
          "Defects"
        ]
      ],
      "why": "Moving a file around is transport, a pile of open requests is inventory, a request lying still is waiting and a form that comes back is a defect."
    },
    {
      "id": "b3",
      "topic": "current",
      "level": 1,
      "source": {
        "lesson": "pm.measure.walk",
        "quote": "Procedures show the process as it should run; the walk shows how it runs."
      },
      "q": "A colleague says the written procedure is enough to know how a request is handled. What does walking one real item show that the procedure does not?",
      "options": [
        "The responsibilities of the departments as the procedure describes them",
        "How it really runs, with the waits and rework the procedure leaves out",
        "The improvements the team will choose in the Improve phase, and their order",
        "The average lead time of the process over the last year"
      ],
      "answer": "How it really runs, with the waits and rework the procedure leaves out",
      "why": "A procedure shows how the process should run, the walk shows how it runs. The improvements come in Improve, and a yearly average says nothing about the waits behind it."
    },
    {
      "id": "b4",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "Lead time is the elapsed time from start to end, waiting included."
      },
      "q": "A claim passes four steps with process times of 10, 25, 5 and 20 minutes. It waits 30, 90 and 55 minutes between the steps. Which statement about its lead time is right?",
      "options": [
        "Lead time 235 minutes, of which 175 are work and 60 waiting",
        "Lead time 235 minutes, of which 60 are work and 175 waiting",
        "Lead time 60 minutes, because waiting is not part of the claim",
        "Lead time 175 minutes, because the steps overlap with the waits"
      ],
      "answer": "Lead time 235 minutes, of which 60 are work and 175 waiting",
      "why": "Lead time runs from start to end, waiting included: 60 minutes of work (10 + 25 + 5 + 20) plus 175 minutes of waiting (30 + 90 + 55) is 235 minutes. Only a quarter of it is work, which is typical."
    },
    {
      "id": "b5",
      "topic": "current",
      "level": 2,
      "source": {
        "lesson": "pm.measure.map",
        "quote": "one lane per person or department, a box per step and arrows for the hand-offs"
      },
      "kind": "order",
      "q": "You want to map a process, with the times for each step. Put the steps in the right order.",
      "items": [
        "Follow one real request yourself, from the first to the last step",
        "Draw what you saw together with the people who do the work: one box per step",
        "Put the work time and the waiting time under each box you drew",
        "Add those times up to the total work time and the total lead time"
      ],
      "why": "You first follow the work yourself, then draw the map with the people who do it, then put the figures under each box. The totals come last, because they are sums of those figures."
    },
    {
      id: 'b6',
      topic: 'current',
      level: 2,
      source: { lesson: 'pm.measure.map', quote: 'The number of hand-offs, because each hand-off is a chance to wait or to lose something.' },
      kind: 'all',
      q: 'You are drawing a map of how a request moves. Colleagues stick notes on the ‘intake’ step. Which do you put under that box as measured data? Tick all that apply.',
      options: ['“Someone works on one request here for about twenty minutes”', '“Lies for two days on average until the planner picks it up”', '“The file passes to someone else three times here”', '“Seven out of ten reach the next step in usable shape”', '“The work instruction says this should be done within a day”', '“Sanne takes the longest over this of everyone”'],
      answers: ['“Someone works on one request here for about twenty minutes”', '“Lies for two days on average until the planner picks it up”', '“The file passes to someone else three times here”', '“Seven out of ten reach the next step in usable shape”'],
      why: 'Under a step go work time, waiting time, how often something passes to someone else and how much is right first time. What the work instruction allows is not a measurement, and a name turns the map into a verdict on a person.',
    },
    {
      "id": "b7",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Pick the lightest map that answers the question of the charter: a VSM costs days, a swimlane map hours."
      },
      "kind": "best",
      "q": "In three days the steering group wants to see, for one kind of request, who does what, where the work passes from one to another and how long each step takes. Which map is the best choice?",
      "options": [
        "A SIPOC: the whole process from supplier to customer on one page",
        "A swimlane map: one lane per department with its steps, and the measured time per step",
        "A value stream map: the steps, the times and also how information moves through systems",
        "A list of the steps from the procedure, with the target time per step"
      ],
      "answer": "A swimlane map: one lane per department with its steps, and the measured time per step",
      "close": "A value stream map: the steps, the times and also how information moves through systems",
      "why": "A swimlane map shows who does what and where the work changes lanes, and takes hours to make. A SIPOC shows no times, and a procedure says how it should go. A value stream map takes days; it wins when you have those and the information between systems is part of the problem."
    },
    {
      "id": "b8",
      "topic": "current",
      "level": 3,
      "source": {
        "lesson": "pm.measure.vsm",
        "quote": "Take the family where customers wait the most: volume times lead time."
      },
      "q": "A team handles four types of request. The customer waits from making the request until the answer arrives. For which type do the customers together wait the most days per year?",
      "options": [
        "Type E: 40 requests a year, which take 150 working days each",
        "Type F: 1,500 requests a year, which take 4 working days each",
        "Type G: 90 requests a year, which take 70 working days each",
        "Type D: 520 requests a year, which take 14 working days each"
      ],
      "answer": "Type D: 520 requests a year, which take 14 working days each",
      "hint": "For each type, multiply the number of requests by the days per request.",
      "why": "For each type, multiply the number of requests by the days. D: 520 × 14 = 7,280. G: 90 × 70 = 6,300. E: 40 × 150 = 6,000. F: 1,500 × 4 = 6,000. If you look only at the longest wait (E) or the largest number (F), you pick the wrong one."
    },
    {
      "id": "b9",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Ask each owner: “Who works this step and has seen this map?” and “Whose number is this waiting time?” Corrections you accept make the map stronger."
      },
      "q": "Your process map shows that work waits a long time at the design department. The manager there calls the map unfair: his people are not slow. He brings no figures. What do you do, so that the map stays strong?",
      "options": [
        "Leave out the waiting at design until the analysis has found the cause",
        "Show the map to the sponsor first, because the sponsor makes the call",
        "Change what he can show with figures, and keep the rest",
        "Label his department ‘shared’ on the map, so that nobody stands out"
      ],
      "answer": "Change what he can show with figures, and keep the rest",
      "why": "A correction backed by figures makes the map stronger and gives the manager a say. Leaving out the wait hides the problem, going to the sponsor first removes his say and another label hides who is waiting."
    },
    {
      "id": "b10",
      "topic": "current",
      "level": 4,
      "source": {
        "lesson": "pm.measure.exposes",
        "quote": "Use the map as the tollgate agreement of Measure: sponsor and lane owners sign that this is how the process runs now."
      },
      "kind": "all",
      "q": "After measuring, the sponsor and the department heads sign one page: with it they agree that this is how the process runs now. What is on that page? Tick all that apply.",
      "options": [
        "The map of the current process",
        "What the map leaves out",
        "The signatures of the sponsor and the department heads",
        "The improvements the team will make",
        "A ranking of the departments by waiting time",
        "The solution the sponsor prefers"
      ],
      "answers": [
        "The map of the current process",
        "What the map leaves out",
        "The signatures of the sponsor and the department heads"
      ],
      "why": "The signature means everyone agrees on the starting point: the map, what it leaves out and who signed. Improvements come in later phases, and a ranking of departments turns the map into a question of blame."
    },
    {
      "id": "b11",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "Measure finds out what today’s value really is: the baseline, the current value of the project metric, measured before you change anything."
      },
      "kind": "gap",
      "q": "Fill in the missing word.",
      "text": "A quote now takes 12 working days on average. You measure that before you change anything, so you can compare with it later. Those 12 days are your ___.",
      "accept": [
        "baseline"
      ],
      "choices": [
        "baseline",
        "target",
        "median",
        "charter",
        "scope"
      ],
      "why": "The baseline is the value from before the change. Without it you cannot show later what your project has delivered. The target is where you want to get to, for example 8 days."
    },
    {
      id: 'b12',
      topic: 'baseline',
      level: 1,
      source: { lesson: 'pm.measure.baseline', quote: 'measure old and new side by side for a few weeks, so you can link the two lines' },
      q: 'Halfway through your project a new system arrives that records the start of a request differently. Your baseline was measured with the old one. What do you do?',
      options: ['Measure old and new side by side for a few weeks, to link the two', 'Throw away the baseline and start counting again with the new system', 'Carry on with the new system and count the difference as improvement', 'Stop measuring until everyone is used to the new system'],
      answer: 'Measure old and new side by side for a few weeks, to link the two',
      why: 'Measuring old and new side by side shows how much difference the other definition makes and keeps your baseline usable. Otherwise another way of counting looks like an improvement.',
    },
    {
      "id": "b13",
      "topic": "baseline",
      "level": 1,
      "source": {
        "lesson": "pm.measure.baseline",
        "quote": "A baseline is measured the way you will measure afterwards, over a period long enough to show the normal swing, not one good or bad week."
      },
      "q": "Your project has to get quotes out faster. Before you change anything, you record how long it takes now (the baseline). How do you measure that?",
      "options": [
        "As precisely as you possibly can, even if you measure differently later on",
        "By asking the process owner for an estimate at the start of the project",
        "Over the fastest week, so that the goal of the project looks reachable",
        "The same way as you will measure it later, after the change"
      ],
      "answer": "The same way as you will measure it later, after the change",
      "why": "Your result is the difference between before and after, so both must be measured the same way. An estimate or a chosen week cannot be repeated, and a better measurement only helps if you also use it at the end."
    },
    {
      "id": "b14",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "The columns: what exactly, with its definition; source; who collects it; how long and how many; and how it is recorded, on a check sheet by hand or as an extract."
      },
      "kind": "match",
      "q": "Match each column of the data collection plan to what it holds.",
      "pairs": [
        [
          "What exactly",
          "The definition of the measure"
        ],
        [
          "Source",
          "The system or form the data come from"
        ],
        [
          "Who collects it",
          "The person who records it"
        ],
        [
          "How recorded",
          "A check sheet by hand or an extract from a system"
        ]
      ],
      "why": "One row per measure, with its definition, its source, the collector and the way of recording. A plan that leaves one column out leaves collectors to guess."
    },
    {
      "id": "b15",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "20 working days with about 10 requests a day give 200 records, enough to split by two or three factors, not by ten."
      },
      "q": "You record requests for 20 working days: 9 a day, spread evenly over 3 types. Afterwards you want to compare the types and also look at each type by 4 regions. What do you tell the sponsor?",
      "options": [
        "180 requests is enough to split by as many features as you like",
        "60 per type is too few to compare the three types with one another",
        "Look at one type, so that the 180 requests can be compared properly",
        "60 per type is enough to compare, but 15 per region is too few"
      ],
      "answer": "60 per type is enough to compare, but 15 per region is too few",
      "why": "9 × 20 = 180 requests, so 60 per type: enough to compare the types. Split each type by 4 regions as well, and each group holds 15. A few chance outliers then decide what you see. Measure for longer, or split by fewer things."
    },
    {
      "id": "b16",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Run it for a day or two with the person who will collect."
      },
      "kind": "order",
      "q": "Put the steps before a four-week baseline starts in the right order.",
      "items": [
        "Write the plan on one page with a definition per measure",
        "Run it for a day or two with the person who will collect",
        "Fix the definition or the sheet where it does not work",
        "Start the four weeks of collection"
      ],
      "why": "You write the plan, test it on real items, repair what fails and only then start. Four weeks of data cannot be redone if the sheet was unclear."
    },
    {
      "id": "b17",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "A drift, a jump or a one-off week, such as an outage, a holiday or a storm, makes it two baselines instead of one."
      },
      "kind": "best",
      "q": "Your run chart of 24 weekly lead times shows a median of 8 days in weeks 1 to 12 and 5 days in weeks 13 to 24. A new quote template started in week 13 and the sponsor wants the baseline signed next week. What is the best way to set the baseline?",
      "options": [
        "Treat it as two baselines, and use the weeks since the change as the current state",
        "Average the 24 weeks into one baseline of 6.5 days, so that both periods are in it",
        "Use the first 12 weeks, because the project goal was set on those weeks",
        "Measure four more weeks first, to see whether the level of 5 days holds"
      ],
      "answer": "Treat it as two baselines, and use the weeks since the change as the current state",
      "close": "Measure four more weeks first, to see whether the level of 5 days holds",
      "why": "A jump makes two baselines, and the template explains it, so the current state is the weeks since. Measuring four more weeks is close and wins when you cannot tell whether the template or something else caused the jump."
    },
    {
      "id": "b18",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Many practitioners want at least 20 events in the baseline; it is a rule of thumb, not a law."
      },
      "q": "A defect occurs in about 1 of 250 items. You want at least 20 defects in the baseline, and the line makes 1,000 items a day. Which collection period do you plan?",
      "options": [
        "About 5 working days: 5,000 items give about 20 defects",
        "One working day: 1,000 items is a large enough sample to judge",
        "Half a working day: 20 defects need 500 items",
        "About 20 working days: one defect per working day"
      ],
      "answer": "About 5 working days: 5,000 items give about 20 defects",
      "why": "At 1 in 250, 20 defects need about 20 × 250 = 5,000 items, and at 1,000 a day that is 5 working days. One day gives only about 4 defects; rare events need far more items than common ones."
    },
    {
      "id": "b19",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "A one-page note with the definition, period, source, known issues and the signatures of sponsor and process owner protects the project and the people."
      },
      "kind": "all",
      "q": "Which belong on the one-page baseline note that sponsor and process owner sign? Tick all that apply.",
      "options": [
        "The definition of the metric",
        "Known issues and one-off weeks",
        "The signatures of sponsor and process owner",
        "A ranking of the planners by speed",
        "The changes the team will make first"
      ],
      "answers": [
        "The definition of the metric",
        "Known issues and one-off weeks",
        "The signatures of sponsor and process owner"
      ],
      "why": "The note holds the definition, the period, the source, the known issues and the signatures. It protects people, so a ranking of planners does not belong on it, and changes come after the baseline."
    },
    {
      "id": "b20",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "People change what they do when they know they are observed: the observer effect, known from the Hawthorne studies."
      },
      "q": "The sponsor wants to use two observed weeks, in which the team closed 17% more requests than its system average, as the baseline. What is the strongest objection?",
      "options": [
        "The observer did not know the work well enough to time the steps correctly",
        "People worked differently while watched, so the weeks overstate normal",
        "Two weeks is shorter than a measuring period needs to be to show the normal swing",
        "The stopwatch readings would first have to be checked against the system"
      ],
      "answer": "People worked differently while watched, so the weeks overstate normal",
      "why": "A watched week is often better than normal, so the later gain would look smaller or be disputed. The other points are weaker: the observer and the stopwatch can be fixed, and the length is not why these weeks are too good."
    },
    {
      "id": "b41",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "Put the number, the source and who measures it next to each measure."
      },
      "kind": "all",
      "q": "You are switching to a new system that must work at least as well as the old one. Sponsor and process owner sign in advance which measures they will check. What do you put next to each measure, so they can repeat the measurement later? Select all that apply.",
      "options": [
        "The number of the current state",
        "The source and the definition it was measured with",
        "Who measures it after the cut-over",
        "A target value that is better than now",
        "The expected saving of the new system"
      ],
      "answers": [
        "The number of the current state",
        "The source and the definition it was measured with",
        "Who measures it after the cut-over"
      ],
      "why": "Next to each measure goes how it is now, where that number comes from and how it was counted, and who will measure it later. Then you can repeat the measurement after the switch. A better target is an improvement goal, a saving belongs in the business case."
    },
    {
      "id": "b42",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "If something cannot be measured, say so at the tollgate: the project is then judged later on an agreed estimate, not on a number that never existed."
      },
      "q": "A new system must be at least as fast as the old way of working. That old way does not record when work is done, so you cannot measure how long it takes now. What do you say at the tollgate, the decision moment after measuring?",
      "options": [
        "That the project is later judged on a signed, agreed estimate",
        "That Measure has failed and the project must go back to Define to revisit the order",
        "That the first month of the new system becomes the baseline, so that there is a number anyway",
        "That the criterion lapses, because what cannot be measured need not be demonstrated either"
      ],
      "answer": "That the project is later judged on a signed, agreed estimate",
      "why": "Say honestly at the decision moment that it cannot be measured, with an estimate that sponsor and process owner sign. Then there is something to test against later. Measuring the new system says nothing about the old, and without a criterion “at least as good” means nothing."
    },
    {
      "id": "b43",
      "topic": "baseline",
      "level": 3,
      "source": {
        "lesson": "pm.measure.delivery",
        "quote": "If after the move 150 are open at the same throughput, the lead time is 5 weeks, and so worse."
      },
      "q": "The claims desk has 60 open claims and closes 20 a week. After the cut-over to a new system it still has 60 open, but closes only 15 a week. The acceptance criterion says the lead time may not get longer. What do you conclude?",
      "options": [
        "The lead time stays 3 weeks, because the open work did not grow",
        "Lead time goes from 3 to 4 weeks, so the criterion is missed",
        "The lead time falls, because fewer claims are closed per week",
        "Nothing yet: lead time changes when the open work changes, not before"
      ],
      "answer": "Lead time goes from 3 to 4 weeks, so the criterion is missed",
      "why": "By Little’s law lead time is open work divided by throughput: 60 ÷ 20 = 3 weeks before and 60 ÷ 15 = 4 weeks after. The pile stayed the same, but it drains more slowly, so the cut-over fails the criterion."
    },
    {
      "id": "b44",
      "topic": "baseline",
      "level": 2,
      "source": {
        "lesson": "pm.measure.plan",
        "quote": "Use system data when its definition matches yours and ten items you checked agree with it."
      },
      "kind": "best",
      "q": "The company system holds, for 18 months, when each quote was sent. But this is only entered when the quote is archived, often two days later. Recording it afresh would cost a planner three weeks of work. What is the best way to get figures?",
      "options": [
        "Record new figures by hand for four weeks, using your own definition",
        "Use the system figures as they are and mention the delay in the report to the sponsor",
        "Check ten quotes for late entry, and use the system figures with that delay applied",
        "Use the system figures and subtract two days from the dates in the system"
      ],
      "answer": "Check ten quotes for late entry, and use the system figures with that delay applied",
      "close": "Record new figures by hand for four weeks, using your own definition",
      "why": "Checking ten quotes costs little and shows whether the delay is about the same each time. Then 18 months of figures stay usable. Recording by hand wins when the delay varies a lot. Just subtracting two days assumes something nobody has checked."
    },
    {
      "id": "b45",
      "topic": "baseline",
      "level": 4,
      "source": {
        "lesson": "pm.measure.people",
        "quote": "Mark one-off weeks with their reason and decide with the process owner: leave them out with a note, show with and without, or measure longer."
      },
      "q": "Your run chart of 20 weekly points shows an even level, except week 7: a storm stopped field work for four days and lead time was three times higher. The process owner wants week 7 left out, the sponsor wants it kept, and the baseline is signed next week. What do you record?",
      "options": [
        "Leave week 7 out, because the process owner knows the work best",
        "Keep week 7, because the sponsor pays for the baseline and does not want to lose data",
        "Mark week 7 as a one-off with its reason and put both versions in the signed note",
        "Replace week 7 with the average of weeks 6 and 8, so that both get a smooth number"
      ],
      "answer": "Mark week 7 as a one-off with its reason and put both versions in the signed note",
      "why": "With both versions in the signed note nobody can say at the end that the baseline was smoothed, and the decision stays visible. Leaving it out or keeping it lets one party win, and smoothing hides a fact."
    },
    {
      id: 'b21',
      topic: 'flow',
      level: 1,
      source: { lesson: 'pm.measure.flowbasics', quote: 'Throughput is the number of items finished per period, such as 30 requests a week.' },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'Two teams spend the same time on each request, but one delivers forty a week and the other twenty-five. They differ in ___.',
      accept: ['throughput'],
      choices: ['throughput', 'lead time', 'work in progress', 'takt time', 'process time'],
      why: 'Throughput is what is finished per period. Work in progress is what is started and not yet finished, and lead time is how long an item takes.',
    },
    {
      id: 'b22',
      topic: 'flow',
      level: 1,
      source: { lesson: 'pm.measure.flowbasics', quote: 'Lead time is the elapsed time from the moment an item enters until it leaves.' },
      kind: 'match',
      q: 'You listen in at a mortgage department. Match each remark to the flow measure in it.',
      pairs: [
        ['“Applied on 2 May, answer sent on 30 May”', 'Lead time'],
        ['“On a file like that I am really working for three quarters of an hour”', 'Process time'],
        ['“This morning 64 of them are started but not finished”', 'Work in progress'],
        ['“Six out of every ten I can pass straight on, without chasing anything”', 'First pass yield'],
      ],
      why: 'Lead time runs from entering to leaving, waiting included; process time is only the real work. Work in progress counts the pile, and first pass yield counts how much is done right the first time.',
    },
    {
      "id": "b23",
      "topic": "flow",
      "level": 1,
      "variant": "pm.measure.flowbasics#r2",
      "source": {
        "lesson": "pm.measure.flowbasics",
        "quote": "If 90 of 100 requests pass the check at once, the FPY of that step is 90%."
      },
      "kind": "mc",
      "q": "Of 200 parcels at a packing desk, 146 leave right at once, 30 are corrected at the desk and sent on, and 24 come back from the courier and leave on their second go. What is the first pass yield of packing?",
      "options": [
        "27%",
        "58%",
        "73%",
        "88%"
      ],
      "answer": "73%",
      "why": "Only the 146 that are right at once count: 146 ÷ 200 = 73%. 27% is the share that needed rework, 58% subtracts the corrected ones a second time and 88% counts them as right first time."
    },
    {
      "id": "b24",
      "topic": "flow",
      "level": 2,
      "variant": "pm.measure.little#r0",
      "source": {
        "lesson": "pm.measure.little",
        "quote": "With 120 open requests and 30 finished per week, the lead time is 120 ÷ 30 = 4 weeks."
      },
      "kind": "mc",
      "q": "A team has 100 open requests of type A and finishes 4 of type A a week. It also has 80 of type B open and finishes 16 of type B a week. By Little’s law, how long does a type A request take on average?",
      "options": [
        "5 weeks",
        "9 weeks",
        "25 weeks",
        "45 weeks"
      ],
      "answer": "25 weeks",
      "why": "Open and finished must count the same items: 100 ÷ 4 = 25 weeks. 5 weeks is type B, 9 weeks mixes both types (180 ÷ 20) and 45 weeks divides all open requests by the type A rate."
    },
    {
      "id": "b25",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Steps of 95%, 90% and 98% give 0.95 × 0.90 × 0.98 = 0.838, so 83.8%: about 16 in 100 items need rework somewhere."
      },
      "q": "A team leader reports: “Our three steps pass 96%, 92% and 90% of their items first time, so about 93% of the items go through without any rework.” What do you reply?",
      "options": [
        "That is right: the rolled yield is the average of the steps",
        "Take the lowest step: 90% go through all three right first time",
        "That is the average; multiplied, only about 80% get through clean",
        "Take the highest step: 96% go through, since every item passes it"
      ],
      "answer": "That is the average; multiplied, only about 80% get through clean",
      "why": "Rolled throughput yield multiplies the first pass yields: 0.96 × 0.92 × 0.90 ≈ 0.79, so about 80%. Averaging hides that an item must pass every step; about 1 item in 5 needs rework somewhere."
    },
    {
      "id": "b26",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.measure.little",
        "quote": "Process cycle efficiency (PCE) is process time ÷ lead time."
      },
      "q": "A request type has a process cycle efficiency of 5%. What does the sponsor learn from that?",
      "options": [
        "That 5% of the items go through the steps right the first time",
        "That the team finishes 5% of its open requests per week",
        "That work happens in 5% of the time and the rest is waiting",
        "That 5% of the planners’ time is lost on rework"
      ],
      "answer": "That work happens in 5% of the time and the rest is waiting",
      "why": "Process cycle efficiency (PCE) is the time someone really works on a request, divided by the whole lead time. At 5%, a request that takes 20 days is worked on for just 1 day. So most of the gain lies in less waiting, not in working faster."
    },
    {
      "id": "b27",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "A balancing measure is what could get worse because of the change, such as the share of quotes revised after sending."
      },
      "kind": "all",
      "q": "Your project wants the service desk to call customers back sooner. You also want to check that the change does not make something else worse. Which figures do you watch for that? Tick all that apply.",
      "options": [
        "The share of customers who have to call again about the same problem",
        "The overtime hours of the service agents",
        "The share of customer complaints about the advice given",
        "The share of callbacks made within 4 working hours",
        "The share of customers who ask for a call through the website",
        "The number of callback requests received per day"
      ],
      "answers": [
        "The share of customers who have to call again about the same problem",
        "The overtime hours of the service agents",
        "The share of customer complaints about the advice given"
      ],
      "why": "People in a hurry may give poorer advice or have to work longer. You see that in customers calling again, complaints and overtime; such figures are called balancing measures. The share within 4 hours is the goal itself. How many customers ask for a call, and by which route, does not get worse because you call back sooner."
    },
    {
      "id": "b28",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.measure.metrics",
        "quote": "With 20 quotes sorted from low to high, the 85th percentile is the 17th value (0.85 × 20 = 17, the nearest-rank method)."
      },
      "q": "The sponsor wants to promise customers a quote time that is met in 85% of cases. You sort 60 measured quote times from short to long, no two are equal. The 85th percentile is the 51st: 14 working days. What can you tell the sponsor?",
      "options": [
        "51 of the 60 quotes took longer than 14 working days",
        "85% of the quotes took 14 working days to the day",
        "The average quote time of the 60 is 14 working days",
        "9 of the 60 quotes, 15%, took longer than 14 working days"
      ],
      "answer": "9 of the 60 quotes, 15%, took longer than 14 working days",
      "why": "After the 51st there are 9 more quotes, since 60 minus 51 is 9. Those are the 15% that took longer than 14 working days. A percentile says nothing about the average or about one exact duration."
    },
    {
      "id": "b29",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "At constant throughput Little’s law says that cutting the lead time cuts the work in progress by the same share, and the stock you no longer hold is cash freed once."
      },
      "q": "An invoice team finishes 40 invoices a day, and every invoice still open ties up 150 euro. A project cuts the lead time from 10 to 7 days, with the same number of invoices a day. Which gain do you agree with the controller?",
      "options": [
        "18,000 euro that is freed once, because 120 fewer invoices are open",
        "18,000 euro of savings per year, because 120 fewer invoices are open",
        "60,000 euro that is freed once, because the 400 open invoices get paid",
        "6,000 euro that is freed once: 40 invoices a day at 150 euro apiece"
      ],
      "answer": "18,000 euro that is freed once, because 120 fewer invoices are open",
      "why": "First 40 × 10 = 400 invoices are open, later 40 × 7 = 280. Those 120 fewer are worth 18,000 euro, and that money is freed once. Per year you only gain what that money would otherwise cost in interest."
    },
    {
      "id": "b30",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.measure.money",
        "quote": "Questions for finance and sponsor: “Which of these effects will you accept as a saving?”, “At what rate do you value tied-up capital?”, “Who signs the value of the stock?” and “Which department’s KPI could this number hurt?” Write the answers on the tollgate page next to the baseline, signed by the controller."
      },
      "q": "Your project will leave less stock lying around, and the sponsor wants to claim that as a saving. What do you ask the controller first, before you fix the baseline for good?",
      "options": [
        "How many extra planners the project may hire to meet the lead time",
        "Whether the project may keep the savings in its own budget",
        "Whether the promise to the customer can be extended by one day",
        "What you count as a saving, and what less stock is worth per year"
      ],
      "answer": "What you count as a saving, and what less stock is worth per year",
      "why": "The controller decides what counts as a saving and what money tied up in stock is worth. Agree that before the baseline is fixed, or the amount gets disputed later. The other questions come later or are for others."
    },
    {
      id: 'b31',
      topic: 'trust',
      level: 1,
      source: { lesson: 'pm.measure.trust', quote: 'Data can lie because of how and when people book; before you build on data, follow ten records back to what really happened.' },
      kind: 'gap',
      q: 'Fill in the missing word.',
      text: 'The waiting times in the system do not seem right. A colleague wants to spend a week cleaning them up. You first take out ten ___: ten requests as they were recorded. You then ask how those really went.',
      accept: ['records', 'items'],
      choices: ['records', 'suppliers', 'planners', 'systems', 'averages'],
      why: 'A record is everything a system has stored about one case. Ask the people who did the work about ten of them, and you see what goes wrong and how often. Only then do you know whether cleaning up helps, and what to repair.',
    },
    {
      "id": "b32",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "Typical ways data go wrong: manual bookings made later or in bulk; a status set at the end of the day or week instead of when the work was done; a definition that changed with a new system or a new manager; missing records, such as work done outside the system; a reason code chosen because it is first in the list."
      },
      "kind": "match",
      "q": "You check whether the figures from a system are right. Each kind of careless recording leaves its own trace. Which trace belongs to which cause?",
      "pairs": [
        [
          "Someone ticks everything off in one go at the end of the week",
          "Dozens of requests are marked as sent on Friday at 17:00"
        ],
        [
          "The new system starts counting at a different moment from the old one",
          "The numbers jump on the day of the switch"
        ],
        [
          "Colleagues do work outside the system",
          "Work is finished, but the system holds nothing about it"
        ],
        [
          "People keep choosing the top reason in the list",
          "One reason turns up far more often than in a check by hand"
        ]
      ],
      "why": "Whoever ticks everything off together gives it all the same time. If a system counts differently, the figure jumps while the work stayed the same. What nobody enters is missing. And whoever keeps choosing the top reason makes it look too big. Ask about a few cases and you see which error it is."
    },
    {
      "id": "b33",
      "topic": "trust",
      "level": 1,
      "source": {
        "lesson": "pm.measure.trust",
        "quote": "If they all lean one way, such as a close date set too late, correct for it or take another field."
      },
      "q": "You take ten requests from the system and ask when they were really finished. For all ten, the end date in the system is a few days too late. You want to use these figures to measure the lead time. What do you do?",
      "options": [
        "Take the shift out, or use a field that holds the real date",
        "Note the errors as chance and keep using the dates in the system",
        "Leave out the ten requests and use the rest as it is in the system",
        "Report the average from the system, with a footnote about the dates"
      ],
      "answer": "Take the shift out, or use a field that holds the real date",
      "why": "All ten are off in the same direction, so the rest probably are too. That is not chance but a fixed error, and you can correct for it. If you leave out the ten or add a footnote, you still measure too long a lead time for the other requests."
    },
    {
      "id": "b34",
      "topic": "trust",
      "level": 2,
      "variant": "pm.measure.agree#r1",
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Count the agreement: 17 of 20 the same is 85%."
      },
      "kind": "mc",
      "q": "Two inspectors grade photos of damaged parcels as minor or major. At first they give the same grade to 31 of 50 photos. After sharpening the definitions they agree on 44 of 50 new photos. By how many percentage points did the agreement rise?",
      "options": [
        "13 percentage points",
        "26 percentage points",
        "42 percentage points",
        "88 percentage points"
      ],
      "answer": "26 percentage points",
      "why": "31 ÷ 50 = 62% and 44 ÷ 50 = 88%, a rise of 26 percentage points. 13 counts the extra photos, 42 is the relative increase and 88 is the new level, not the rise."
    },
    {
      "id": "b35",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "Sharpen the definition with an example per code and a rule for border cases, drop codes nobody uses and add “other” with a note."
      },
      "kind": "order",
      "q": 'Planners give every late request a code for the cause. You want to know whether they use the codes in the same way. Put the steps in order.',
      "items": [
        "Let two or three people classify the same 20 requests without talking",
        "Count how often they give the same code",
        "Look at the requests where they differ and sharpen the descriptions",
        "Test again with new requests"
      ],
      "why": 'You can only count once each has given codes separately. The count points out the requests where they differ, and those show which description is vague. Whether the sharper description helps, you test with new requests, because they already know the old ones.'
    },
    {
      "id": "b36",
      "topic": "trust",
      "level": 2,
      "source": {
        "lesson": "pm.measure.agree",
        "quote": "If two people give different codes to the same item, the data say more about the people than about the process."
      },
      "q": "Two planners each choose a code for the reason why a request is late, without consulting each other. For 8 of the same 20 requests they choose a different code. You want to use those codes to find the biggest cause. What is the problem?",
      "options": [
        "The code depends on who chooses it, so it says little about the cause",
        "The planners need more time per request to choose a code",
        "Twenty requests are too few to say anything about delays",
        "The 8 differences are single errors, so they should check those together"
      ],
      "answer": "The code depends on who chooses it, so it says little about the cause",
      "why": "If one person gives the same request a different code from the other, you are counting people’s choices, not causes. You may then tackle the wrong thing. Checking just those 8 does not help: the codes are just as unclear for the next request."
    },
    {
      "id": "b37",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "With 40 quotes and 75% within, the true share could be anywhere from about 62% to 88%."
      },
      "kind": "best",
      "q": "Of 40 quotes, 34 were ready within 10 working days. The process is stable and the goal is that 95% are ready within 10 days. What is the best statement for the board?",
      "options": [
        "Most quotes are on time, so the process can meet the demand and there is little to gain",
        "The process capability (Cpk) is 1.0, so the process meets the demand of 10 days",
        "About 85% make it, against a goal of 95%; with 40 quotes that can differ by some points",
        "About 85% make it, against a goal of 95%, with the sigma level added as a translation"
      ],
      "answer": "About 85% make it, against a goal of 95%; with 40 quotes that can differ by some points",
      "close": "About 85% make it, against a goal of 95%, with the sigma level added as a translation",
      "why": "The board understands a percentage at once, and with 40 quotes you add that the true share may be higher or lower. Adding the sigma level wins when the board works with nothing else, but even then you mention that uncertainty."
    },
    {
      "id": "b38",
      "topic": "trust",
      "level": 3,
      "source": {
        "lesson": "pm.measure.capability",
        "quote": "If 30 of 40 quotes are within, that is 75%, so 25% are defects: 250,000 per million."
      },
      "q": "You look at 250 claim decisions. Each decision must be made within 5 working days. The report says 40,000 defects per million opportunities (DPMO). Each decision is one opportunity, and a late decision is a defect. What does that mean for these 250?",
      "options": [
        "40 of the 250 decisions were late, which is 16%",
        "4% of the decisions were late: 10 of the 250",
        "0.4% of the decisions were late: 1 of the 250",
        "96% of the decisions were late against the rule"
      ],
      "answer": "4% of the decisions were late: 10 of the 250",
      "why": "40,000 per million is 4%, and 4% of 250 is 10 late decisions. DPMO is the share that misses the requirement, scaled to a million; the other 96% were on time."
    },
    {
      "id": "b39",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Weigh what a wrong decision costs against the cost of the study."
      },
      "q": "Your project wants to invest 300,000 euro because a gauge shows a small difference. Checking whether the gauge can measure that difference reliably costs two days of the production line. What makes that check worth doing?",
      "options": [
        "The gauge has not been calibrated for more than twelve months, so it is overdue",
        "The figures come from a supplier outside the company, not from your own people",
        "The sponsor asks for a thorough approach before he agrees to the investment",
        "A wrong decision costs far more than the check, and the difference is small"
      ],
      "answer": "A wrong decision costs far more than the check, and the difference is small",
      "why": "You weigh what a wrong decision costs against what the check costs. With a large investment on a small difference, the check soon pays for itself. A late calibration, the source or the sponsor’s wish do not answer that."
    },
    {
      "id": "b40",
      "topic": "trust",
      "level": 4,
      "source": {
        "lesson": "pm.measure.challenge",
        "quote": "Keep an audit trail so that the final claim survives: where each number came from, who checked it, which version and what was corrected."
      },
      "kind": "all",
      "q": "Someone may later doubt a number from your baseline. So you keep an audit trail for it: a trace that lets someone else check the number. What goes into it? Select all that apply.",
      "options": [
        "Where the number came from",
        "Who checked it",
        "What was corrected",
        "A ranking of the people who made the numbers",
        "The solutions the project will test"
      ],
      "answers": [
        "Where the number came from",
        "Who checked it",
        "What was corrected"
      ],
      "why": "The trail shows where each number came from, who checked it, which version it is and what was corrected, so a sceptic can follow it. People rankings and solutions are not part of it."
    }
  ],
};
