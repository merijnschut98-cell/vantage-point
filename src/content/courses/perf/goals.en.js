export default {
 "lessons": [
  {
   "id": "perf.goals.smart",
   "gist": "SMART tests the form of a goal, not whether it is the right goal; write down goal, KPI, target and deadline separately.",
   "title": "SMART goals and their limits",
   "pre": [
    {
     "q": "With SMART you write a goal so that you can check later exactly whether it worked. Which of these goals is SMART?",
     "options": [
      "Improve quality on press line 2 this year, together with the whole team",
      "Make press line 2 the best line in the group by the end of the year",
      "The line leader cuts scrap on press line 2 from 4% to 3% by 30 June",
      "Reduce scrap on press line 2 as much as possible, starting this month"
     ],
     "answer": "The line leader cuts scrap on press line 2 from 4% to 3% by 30 June",
     "why": "On 30 June you can check whether it worked, and you know who is working on it. With “improve”, “reduce as far as possible” and “the best line” you can keep arguing afterwards whether the goal was met, because there is no number."
    }
   ],
   "parts": [
    {
     "id": "what",
     "model": {
      "id": "perf.goals.smart.what",
      "after": 0
     },
     "title": "What SMART is",
     "teach": [
      "SMART comes from a short 1981 article by George Doran in Management Review. His letters: Specific, Measurable, Assignable (someone is named to do it), Realistic and Time-related. Later versions often read Achievable and Relevant instead.\n\nA SMART goal on the floor: “Cut scrap on press line 2 from 4% to 3% of parts made by 30 June; owner: the line leader.”"
     ],
     "why": [
      "Doran wanted objectives that can be followed up. Without a number, a name and a date, nobody can say whether it worked."
     ],
     "simpler": [
      "Think of a dentist appointment. “I’ll drop by some time” helps nobody. Only with a day, a time and a name does everyone know what happens and whether you showed up."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "words",
     "model": {
      "id": "perf.goals.smart.words",
      "after": 0
     },
     "title": "Four words kept apart",
     "teach": [
      "Four words that get mixed up. The goal says what you want and why: fewer customer complaints, lower cost. The KPI is the number that shows it: scrap in %. The target is the level you aim for: 3%. The deadline is when.\n\nOn a plant board, “target” usually means the green line on the chart. Write all four down, or people will argue about which one was agreed."
     ],
     "why": [
      "Each word answers a different question. Mix them up and one person means the direction while another means the number."
     ],
     "simpler": [
      "Think of a bike ride. Getting fit is why you go. The odometer shows how far you get. The distance you want to reach is your aim, and Sunday evening is the latest moment."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "limit",
     "title": "What SMART does not check",
     "teach": [
      "The limit of SMART: it checks the form of a goal, not whether it is the right goal. A perfectly SMART goal can push the wrong thing, and “measurable” pulls attention towards what is easy to count. Doran himself wrote that not every objective has to be quantified at every level of management.\n\nAnd “realistic” says nothing about the method. How will you get there? That question returns at level 4 of this topic."
     ],
     "why": [
      "All the letters are about how the goal is written. None of them asks whether the customer gains or how you get there."
     ],
     "simpler": [
      "Think of a spelling checker. A letter can be flawless and still go to the wrong person. SMART looks at the sentence, not at whether you want the right thing."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "stronger",
     "model": {
      "id": "perf.goals.smart.stronger",
      "after": 0
     },
     "title": "Stronger goals and what goes wrong",
     "teach": [
      "Make a SMART goal stronger in three steps. Add the first actions: “by fixing the two biggest defect causes on the Pareto” (a chart of causes ranked from biggest to smallest). Add a guard: a paired indicator, such as output per shift, that must not drop. And say what you won’t do, so the goal doesn’t quietly eat all the team’s time.",
      "What goes wrong: SMART turns into form-filling in the yearly appraisal; goals set in January and forgotten by March; team leaders writing goals they know they will hit.\n\nExperts disagree on whether individual numerical goals belong in appraisals at all; Deming argued against managing by numerical goals, as level 4 explains.\n\nA sharp question: “If we hit this target and nothing else changed, would the customer notice?”"
     ],
     "why": [
      "A number alone gives a team nothing to do tomorrow. Actions give the path, and the guard stops something else from quietly getting worse.",
      "Filling in a form costs little and earns a tick. So people pick goals that are safe instead of goals that count."
     ],
     "simpler": [
      "Think of losing weight. Naming a weight is the start. Saying you stop the evening snacks and keep sleeping as you do now makes it a plan that won’t make you unhealthy.",
      "Think of New Year’s resolutions written because someone asked. You choose what will happen anyway, the paper goes in a drawer, and after a few weeks nobody looks at it."
     ],
     "example": {
      "kind": "worked",
      "text": "A team leader on a packaging line writes as his goal: “Improve OEE on line 4.” You rewrite it with him in four steps.\n\nThe KPI and its baseline: OEE (overall equipment effectiveness, the share of planned time that became good packs at full speed), last eight weeks averaging 58%. The target and deadline: 63% as a four-week average by the end of September. The owner: the team leader. The method: halve the changeover time on the labeller, the largest loss on the downtime list.\n\nThe guard next to the OEE target: the share of packs rejected at the checkweigher must not rise. The final line on the board reads: “OEE line 4 from 58% to 63% by end of September, by halving labeller changeovers; rejects must not rise. Owner: Joris.”",
      "split": "The guard next to"
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “That’s SMART, fine. But how are we going to get there?”",
   "recall": [
    {
     "q": "In SMART the A now often stands for “achievable”. Doran, who came up with SMART in 1981, meant something else. He wanted to prevent a goal from being left undone because nobody feels responsible. What did his A stand for?",
     "hint": "Read again what he wanted to prevent.",
     "options": [
      "Achievable: it can be reached with effort",
      "Agreed: the team has signed off on it",
      "Ambitious: it stretches the team a little",
      "Assignable: someone is named to do it"
     ],
     "answer": "Assignable: someone is named to do it",
     "why": "If there is a name next to a goal, everyone knows who will work on it. “Achievable” and “ambitious” are about how hard it is, and even a goal the team agrees with can be left undone. Those meanings came later."
    },
    {
     "q": "A factory writes down: “Line 3 makes 10% more parts by 1 July, and the team leader arranges it.” That goal is SMART: clear, measurable and with a name and a date. What do you still need to check?",
     "options": [
      "Whether the goal is also written in money or hours",
      "Whether the goal runs long enough, such as a full year",
      "Whether the factory can sell those extra parts",
      "Whether there is software to count the parts on line 3"
     ],
     "answer": "Whether the factory can sell those extra parts",
     "why": "SMART looks at how you write a goal, not at whether it is any use to you. If nobody wants to buy those extra parts, they sit in the warehouse and cost money. So first ask why you want something, and make it SMART afterwards. “10% more complaints by 1 July” is perfectly SMART too."
    },
    {
     "q": "Scrap on a press line is 4.0% of parts made. The target is 3.0% by the end of June. The line makes 50,000 parts a month. How many fewer scrapped parts per month does reaching the target mean?",
     "number": 500,
     "tolerance": 1,
     "unit": "parts per month",
     "hint": "Take the difference between the two scrap percentages and apply it to the monthly volume.",
     "why": "4.0% − 3.0% = 1 percentage point; 1% × 50,000 = 500 fewer scrapped parts per month."
    },
    {
     "q": "A team has a SMART target: scrap from 4% to 2% by 1 July. Everyone nods, but nothing changes. What is still missing?",
     "options": [
      "A second deadline halfway through the period",
      "A stricter rule about who owns the target",
      "The first actions that will move the number",
      "A sharper number, so the team really stretches"
     ],
     "answer": "The first actions that will move the number",
     "why": "A target says where you want to end up, but not what will be different on Monday. Without actions, everyone just carries on and the same number comes out. A sharper number or an extra deadline adds pressure, but still doesn’t say how to do it."
    }
   ],
   "practice": [
    {
     "q": "Which of these belong to Doran’s original SMART? Choose all correct answers.",
     "kind": "all",
     "options": [
      "Measurable",
      "Assignable",
      "Ambitious",
      "Time-related",
      "Approved by the team"
     ],
     "answers": [
      "Measurable",
      "Assignable",
      "Time-related"
     ],
     "why": "Doran’s letters are specific, measurable, assignable, realistic and time-related. Ambition and agreement are not among them."
    },
    {
     "q": "A warehouse wants to deliver faster. Match each word to the right line.",
     "kind": "match",
     "pairs": [
      [
       "Goal",
       "Fewer customers waiting for their order"
      ],
      [
       "KPI",
       "Share of orders that leave the same day"
      ],
      [
       "Target",
       "95% of orders"
      ],
      [
       "Deadline",
       "Before 1 October"
      ]
     ],
     "why": "The goal says why, the KPI is the number, the target is the level and the deadline is the moment."
    },
    {
     "q": "A team leader writes only “Fewer missed logbook entries” as a goal. Put the steps to make it a strong goal in a logical order.",
     "kind": "order",
     "items": [
      "Choose the number and measure today’s level",
      "Add the target, the date and the owner",
      "Add the first actions",
      "Decide what those actions must not make worse"
     ],
     "why": "Without a number and a baseline you cannot pick a level. Only when you know where to go do you pick the actions and what must not get worse."
    }
   ],
   "situation": {
    "scene": "At a metal parts plant, HR has asked every team leader to write five SMART goals for the year. One shift leader shows you his: attend four training days, hold a team meeting every week, fill in the shift log every day, do two safety walks a month, and read the new work instructions. All are SMART, and he will hit every one.",
    "ask": "What do you say to him?",
    "model": "I’d say they are neatly SMART, but they describe activities, not results. Then ask: what would you want to be different on your shift a year from now? Say he answers fewer stops at the start of the shift. We turn that into one result goal with a baseline, a target, a date and the first actions, and keep two of his activity goals as the method.",
    "rubric": [
     "Acknowledges that the goals meet the form",
     "Points out that they describe activities, not results",
     "Helps him write one result goal with method and baseline"
    ],
    "pushback": {
     "lines": [
      "HR asked for SMART goals, and these are SMART. Why make it harder for myself?",
      "If I put a result in there and miss it, it’s in my appraisal."
     ],
     "model": "You’re right, they meet the form HR asked for. But they won’t tell you or your manager whether your shift got better. One result goal makes your year visible. And we set it from your own baseline with a range, so a normal bad week doesn’t count against you. Shall we look at your start-of-shift data together tomorrow?",
     "rubric": [
      "Acknowledges the HR request and his worry about the appraisal",
      "Restates the value of one result goal",
      "Offers a fair target based on his data and a concrete next step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what SMART checks and what it doesn’t, with one goal from a production floor.",
   "terms": [
    {
     "term": "SMART",
     "def": "Doran’s five criteria (1981) for a well-written goal: it is clear, you can measure it, someone owns it, it can be reached and it has a date."
    },
    {
     "term": "Assignable",
     "def": "The A in Doran’s original SMART: a named person is responsible for the goal."
    },
    {
     "term": "Goal",
     "def": "What you want to achieve and why, such as fewer customer complaints. In OGSM, the Goals are the Objective in numbers."
    },
    {
     "term": "Target",
     "def": "The level of a KPI you aim for by a set date, often shown as the green line on a board."
    }
   ]
  },
  {
   "id": "perf.goals.targets",
   "gist": "A hard, specific goal works only if people accept it, can do it and get feedback; base it on data, with a range.",
   "title": "Targets people believe",
   "pre": [
    {
     "q": "A team finishes 78% of its jobs on time. The team leader wants it to go better and is looking for a target. Which target usually works best, according to research?",
     "options": [
      "“Do your best”, because a number puts people under pressure",
      "79%, because they will surely make it and that builds trust",
      "85%: hard but feasible, and the team stands behind it",
      "99%, because the higher the target, the harder people work"
     ],
     "answer": "85%: hard but feasible, and the team stands behind it",
     "why": "With “do your best” nobody knows when it is good enough, and you reach 79% without changing anything. At 99% people often give up, because it feels out of reach. A clear and difficult target that the team supports makes people look for what can be better."
    }
   ],
   "parts": [
    {
     "id": "works",
     "model": {
      "id": "perf.goals.targets.works",
      "after": 1
     },
     "title": "Specific and difficult",
     "teach": [
      "Goal-setting theory, built by Edwin Locke and Gary Latham from some 400 studies (summed up in their 2002 review), finds that specific, difficult goals lead to better performance than “do your best”.\n\nThat holds as long as three things are in place: goal acceptance (people agree the goal is worth it and possible), the skills to do it, and feedback on progress. A target nobody believes is not a target, it’s a wish.",
      "Make it too hard and two things happen. People give up once the goal feels out of reach.\n\nAnd unmet goals can push people to cut corners: in experiments by Schweitzer, Ordóñez and Douma (2004), people who fell short of a specific goal, especially those who came close, overstated their results more often than people told to do their best. So a hard goal needs a believable path, not only pressure."
     ],
     "why": [
      "A vague goal lets everyone decide for themselves when it is enough. A clear, hard level focuses attention and effort.",
      "A goal out of reach leaves people two ways out: stop trying, or make the result look better than it is."
     ],
     "simpler": [
      "Think of running. “Run as fast as you can” lets you feel done early. A time that is just hard, that you believe in and follow on your watch, pulls you further.",
      "Think of a high jump bar far above anything someone ever cleared. One walks away, another counts a touched bar as a success. A reachable bar with training keeps people honestly busy."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "baseline",
     "model": {
      "id": "perf.goals.targets.baseline",
      "after": 0
     },
     "title": "Start from the baseline",
     "teach": [
      "Base a target on data, not on last year plus ten percent. Start from the baseline: the current level, measured over recent weeks. Then look at the spread: which weeks were best, and what made them work?\n\nA target close to the best weeks you have actually achieved is believable. A target beyond anything you’ve ever seen needs a changed method behind it. Say what changes."
     ],
     "why": [
      "Last year plus a percentage says nothing about what the work can do. A team’s own weeks show what has already worked once."
     ],
     "simpler": [
      "Think of your commute. You look at what it took lately and what your fastest trips were. A time close to your fastest trip is possible; much faster needs another route."
     ],
     "example": {
      "kind": "worked",
      "text": "A parts manufacturer. Scrap (parts thrown away because they are out of spec) on one machining cell, in % of parts made, over the last eight weeks: 4.1, 3.6, 5.2, 3.9, 4.4, 3.3, 4.8, 3.7. The average is about 4.1%. Management wants a target of 1% from next month.\n\nStep 1: compare with the data. 1% is far below any week ever seen, so nobody will believe it.\n\nStep 2: find out what was different on the machining cell in the best weeks (3.3 and 3.6% scrap). The tool was replaced on time then. Do that every week from now on, with a first target of 3.0 to 4.0%, aiming for 3.5. Look again after eight weeks. A week above 5% is the trigger to look into it.\n\nStep 3: keep the ambition visible. Finding the cause of the biggest defect could make 1% realistic later.",
      "split": "Step 2: find out what"
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "range",
     "model": {
      "id": "perf.goals.targets.range",
      "after": 0
     },
     "title": "Range and action line",
     "teach": [
      "Use a target range, because results vary from week to week. “Between 83 and 87%, aiming for 85” lets a team tell a normal week from a real change. A single point turns every normal dip into a failure.\n\nSeparate the target (where we want to be) from the action line (trigger): the level at which we stop and look for a cause, such as any week below 80%. To choose that line, see the lesson Where do you set the action line? in the module Variation and decisions."
     ],
     "why": [
      "No two weeks are alike. A band with a separate lower limit tells you when to leave things alone and when to act."
     ],
     "simpler": [
      "Think of the heating at home. You want it roughly comfortable and a small difference is fine. Only when it gets properly cold do you look for what is wrong with the boiler."
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "team",
     "title": "Bring in the team",
     "teach": [
      "Involve the people who have to hit it: what is realistic in three months, and what would have to change to get more? People defend targets they helped set. You still own the ambition: if their proposal is below their own best weeks, ask why.\n\nA sharp question: “What would we have to change to make our best week a normal week?”"
     ],
     "why": [
      "The people doing the work know what gets in the way. And a target they helped shape feels like their own."
     ],
     "simpler": [
      "Think of planning a holiday together. Whoever helped choose works harder to make it happen. You still make sure it doesn’t turn into a week in the back garden."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear in projects: “Your best weeks were at 86. What would we need to change to make that a normal week?”",
   "recall": [
    {
     "q": "You give a team a difficult target. According to the researchers Locke and Latham, people only work better because of it when three things are in place. Which three?",
     "options": [
      "There is a big bonus, a tight deadline and a clear goal",
      "They support it, are able to do it and see how far they are",
      "HR, the works council and the board have approved it",
      "There is a range, a trigger for action and an owner"
     ],
     "answer": "They support it, are able to do it and see how far they are",
     "why": "If they do not want it, they will not try. If they are not able to, trying does not help. And if they cannot see how it is going, they do not know whether to change anything. A bonus or signature solves none of those three."
    },
    {
     "q": "You agree a target with a team: 83 to 87% of the jobs on time each week. Why is a range like this more useful than exactly 85%?",
     "hint": "Think of what a number does when nothing about the work changes.",
     "options": [
      "So normal variation isn’t read as failure or success",
      "Because a range is easier to reach than a single point",
      "So the team can choose its own number inside it from week to week",
      "Because a single point can’t be measured precisely enough"
     ],
     "answer": "So normal variation isn’t read as failure or success",
     "why": "A week of 84% and a week of 86% may have been worked equally well. With a single target of 85% one week is then wrong and the other right. With a range you react only when the number really falls outside it."
    },
    {
     "q": "A team’s on-time completion (the share of its jobs finished by the planned date) over its last 10 weeks was, week by week: 78, 81, 84, 79, 86, 80, 83, 85, 82 and 82%. What is the average over those 10 weeks, in %?",
     "number": 82,
     "tolerance": 0.1,
     "unit": "%",
     "hint": "Add up the ten weekly values, then divide by the number of weeks.",
     "why": "The ten values add up to 820; 820 / 10 = 82%."
    },
    {
     "q": "Over the last ten weeks a team finished 78 to 86% of its work on time, 82% on average. In the best weeks the material was ready a day early. The team will now do that each week. Which target for next quarter can you defend best?",
     "options": [
      "95%",
      "Between 83 and 87%, aiming for 85%",
      "“Do your best”",
      "Equal to the current average, 82%"
     ],
     "answer": "Between 83 and 87%, aiming for 85%",
     "why": "The team will work each week as it did in its best weeks, so 85% is believable. Without that change it would simply be about 82% again. 95% has never been reached, not even with the material on time. And with “do your best” nobody knows when it is good enough."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team gets a hard goal. Which things need to be in place for it to work? Choose all correct answers.",
     "kind": "all",
     "options": [
      "A bonus is attached to it",
      "The team finds the goal possible and worth it",
      "The team has the skills the work needs",
      "The board announces it in person",
      "The team sees along the way where it stands"
     ],
     "answers": [
      "The team finds the goal possible and worth it",
      "The team has the skills the work needs",
      "The team sees along the way where it stands"
     ],
     "why": "Acceptance, skills and feedback are the conditions. A bonus or an announcement does not replace them."
    },
    {
     "q": "A customer service desk wants a target for the time it takes to handle a call. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Measure today’s level over recent weeks",
      "Find the best weeks and what made them different",
      "Agree an upper and lower limit with the team",
      "Agree when to review it"
     ],
     "why": "First the starting point, then what has proved possible, then the target with the team, then check whether it works."
    },
    {
     "q": "A team agrees its goal as a range, for example 83 to 87% on time. Match each term to what it does.",
     "kind": "match",
     "pairs": [
      [
       "Baseline",
       "Shows where you stand now"
      ],
      [
       "Target range",
       "Stops a normal week counting as a failure"
      ],
      [
       "Action line",
       "Says when you stop and look for a cause"
      ],
      [
       "Aim",
       "Gives the direction inside the range"
      ]
     ],
     "why": "Without a baseline you cannot tell if things improve. The range absorbs ordinary variation and the aim keeps the direction. The action line says when waiting is over; confuse it with the aim and you step in at every weak week."
    }
   ],
   "situation": {
    "scene": "At a grid operator, the sponsor (the manager who owns the improvement programme) tells the planning team: “Zero late jobs by June.” Today about 18% of jobs start later than planned, and the best week this year was 11%. The planning lead looks at you after the meeting and sighs.",
    "ask": "What do you propose to the sponsor?",
    "model": "I’d tell the sponsor I share the ambition, but zero by June is below anything the team has ever done, so they won’t believe it. I’d propose a range for June of 10 to 14% late, aiming for 12, close to their best week, with a review every month. And I’d name what has to change for a bigger step, like a readiness check two days before the start, so the next target can be lower.",
    "rubric": [
     "Supports the ambition while showing the target is beyond anything achieved",
     "Proposes a range based on the team’s own best weeks",
     "Names the change in method needed for a bigger step"
    ],
    "pushback": {
     "lines": [
      "If I say 12%, they’ll relax. People need a stretch, otherwise nothing moves.",
      "The board already heard “zero”. I can’t come back with something softer."
     ],
     "model": "I agree they need a stretch: 12% means a week close to their best becomes a normal week, which is a real step. A target they think is impossible usually gets ignored or gamed. You can keep zero as the direction and tell the board the June milestone and what we change to get there. Shall I draft that one slide for you before Thursday?",
     "rubric": [
      "Acknowledges the need for a stretch and the board’s expectation",
      "Restates why a believable target moves more than an impossible one",
      "Offers a concrete way to present it to the board"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how to set a target a team believes in, using their own data.",
   "terms": [
    {
     "term": "Goal-setting theory",
     "def": "Locke and Latham’s finding that specific, difficult goals beat “do your best”, given acceptance, skills and feedback."
    },
    {
     "term": "Goal acceptance",
     "def": "People agreeing that a target is worth pursuing and possible; needed for a hard goal to work."
    },
    {
     "term": "Baseline",
     "def": "The current level of a number, measured over recent weeks, before anything changes."
    },
    {
     "term": "Target range",
     "def": "A band with an aim in the middle, so normal variation isn’t read as success or failure."
    },
    {
     "term": "Action line",
     "def": "The agreed value at which someone does something, separate from the target."
    }
   ]
  },
  {
   "id": "perf.goals.stretch",
   "gist": "Fit the kind of goal to the task: learning goals for new work, stretch only with spare room, few goals, team goals for shared work.",
   "title": "Which kind of goal?",
   "pre": [
    {
     "q": "A team gets a new machine nobody knows yet. Which goal usually fits best in the first weeks?",
     "options": [
      "Reach the old machine’s output as fast as possible",
      "Find three ways to make the changeovers reliable",
      "Hit the experienced line’s hourly target from day one",
      "No goal yet, until the crew knows the machine"
     ],
     "answer": "Find three ways to make the changeovers reliable",
     "why": "When nobody yet knows how to do it, a goal to learn helps more than a goal on the outcome."
    }
   ],
   "parts": [
    {
     "id": "learning",
     "model": {
      "id": "perf.goals.stretch.learning",
      "after": 1
     },
     "title": "Performance or learning goal",
     "teach": [
      "A performance goal names the outcome: 40 orders an hour. A learning goal names what you want to find out: find three ways to shorten the searching in the warehouse.\n\nSeijts and Latham (2005) advise a learning goal when the task is new or complex and the approach is still unknown. A hard outcome goal then makes people try all sorts of things in a hurry.",
      "This is how you choose. If the team knows how to do the work and it is about effort and attention, a performance goal fits. If the team first has to work out how, a learning goal fits. Agree when you switch, for example once the best approach has been chosen."
     ],
     "why": [
      "Attention is limited. Whoever watches the end number while the approach is unknown has little room left to discover what works.",
      "The goal has to match what the team still lacks: knowledge of the approach, or effort to keep up a known one."
     ],
     "simpler": [
      "Think of learning to cook. Told to serve a course you never made within half an hour, you panic. “Try out how to stop the sauce splitting” teaches you something.",
      "Think of driving. If you know the road, you can watch your arrival time. The first time in a strange city, you first work out how the traffic runs."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "fit",
     "model": {
      "id": "perf.goals.stretch.fit",
      "after": 1
     },
     "title": "When a stretch goal fits",
     "teach": [
      "A stretch goal lies far beyond anything ever achieved, such as halving lead time when nobody knows how. Sitkin and colleagues (2011) described a paradox: organisations with recent success and spare people and money can best carry such a goal, yet choose it least. Struggling organisations reach for it most and run the most risk.",
      "So ask three things before you support a stretch goal. Are there free people, time and money? May the team experiment and miss along the way? And has it gone well enough lately to carry that? If any answer is no, propose an ordinary goal or a learning goal."
     ],
     "why": [
      "A leap needs trying and failing, and that costs capacity. An organisation in trouble lacks it and then loses sight of the daily work too.",
      "Without reserves and permission to miss, the goal becomes pressure only, and pressure does not change the way of working."
     ],
     "simpler": [
      "Think of a big renovation. Someone with savings and time can manage it. Someone already overdrawn often starts one hoping to be rescued, and ends up with a house without a kitchen.",
      "Think of a new walker who wants a mountain route. First you ask whether he is rested, has a spare day and may turn back. Without that, a smaller walk is wiser."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "many",
     "title": "Too many goals at once",
     "teach": [
      "Every goal asks for attention. Ordóñez and colleagues (2009) point out that people with many goals choose which one to serve, often the one that is easiest to count. In one experiment with a hard quantity goal and a hard quality goal, people let quality slip.\n\nPut a team’s goals side by side and look for the pairs that pull against each other. Choose what comes first, turn the rest into a floor, or drop it."
     ],
     "why": [
      "Hours and attention are limited. Without a chosen order, each person picks for themselves, and every shift does something else."
     ],
     "simpler": [
      "Think of juggling. With a few balls you keep everything in the air. With a whole basket you hold on to a few and drop the rest, without really choosing which."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "team",
     "model": {
      "id": "perf.goals.stretch.team",
      "after": 0
     },
     "title": "Team or individual",
     "teach": [
      "If the result depends on working together, a team goal fits. Individual goals can then mean someone saves their own number at a colleague’s expense. In research on group goals (Kleingeld and colleagues, 2011), personal goals aimed at one’s own result hurt the group result, while personal goals aimed at one’s contribution to the group helped.\n\nFor work someone does alone, an individual goal is fine. Then check that it does not work against the team goal."
     ],
     "why": [
      "A personal number rewards what shows inside your own piece. Helping someone else falls outside it and then disappears."
     ],
     "simpler": [
      "Think of a rowing boat. If every rower chases their own stroke rate, the boat goes in circles. One shared time over the course makes everyone watch each other."
     ],
     "example": {
      "kind": "faded",
      "text": "A maintenance crew of six technicians gets a new work order system. Management wants 25% more closed orders from the first month, with a personal target for each technician. Some jobs are done by two technicians together. The crew has a backlog and no spare hours.",
      "ask": "What kind of goal do you propose, and why not management’s proposal?",
      "reveal": "The way of working is new, so start with a learning goal: work out how to record orders well and quickly. There is no reserve, so no stretch goal. Part of the work is shared, so one goal for the crew rather than one per technician. Agree when you move to a performance goal, and which quality must not drop meanwhile."
     },
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "What you hear in projects: “Do they already know how to do it, or do they still have to work that out?”",
   "recall": [
    {
     "kind": "best",
     "q": "A planning team is moving to new software. The manager wants more orders per person from week one. What is the best proposal?",
     "options": [
      "The same target as before, so the bar doesn’t drop",
      "First a learning goal: find how best to plan with it",
      "A higher target, so people learn the software fast",
      "No goal and no agreement until the numbers rise by themselves"
     ],
     "answer": "First a learning goal: find how best to plan with it",
     "close": "The same target as before, so the bar doesn’t drop",
     "why": "The approach is still unknown, so learn first. The old target looks safe, but it pulls attention to the number before anyone knows how."
    },
    {
     "q": "A stretch goal lies so far above today’s level that you do not know how to reach it. According to researchers, which organisation can best carry such a goal?",
     "options": [
      "One that did well lately and has slack to spare",
      "One that is losing money and needs a quick turnaround",
      "One where the departments are already fully booked",
      "One that has just seen a series of projects fail"
     ],
     "answer": "One that did well lately and has slack to spare",
     "why": "It can try and miss without falling over. Organisations in trouble reach for stretch goals more often, and that is the paradox."
    },
    {
     "q": "A team leader has nine goals for his crew. What is the most likely result?",
     "options": [
      "The goals get equal attention, because they are on the same board",
      "People pick a few goals and let the rest slide",
      "The crew works harder, because there is more to reach",
      "Quality rises, because more gets checked"
     ],
     "answer": "People pick a few goals and let the rest slide",
     "why": "Attention is limited. Without a chosen priority, everyone decides alone, often for what is easiest to count."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Four order pickers help each other with heavy orders. Each gets a personal target for lines per hour. What is the biggest risk?",
     "options": [
      "The numbers can no longer be measured per day",
      "Nobody helps the others with heavy orders",
      "The fastest picker loses heart because others lag",
      "Lines per hour stop showing who works hardest"
     ],
     "answer": "Nobody helps the others with heavy orders",
     "why": "Helping costs you your own lines. For work that depends on each other, a team goal fits better."
    }
   ],
   "practice": [
    {
     "q": "A manager wants to give four teams a goal, but not every kind fits everywhere. Match each situation to the kind of goal that fits best.",
     "kind": "match",
     "pairs": [
      [
       "The team knows the work well, but attention is slipping",
       "Performance goal (on the outcome)"
      ],
      [
       "The team gets a new task and does not know the approach",
       "Learning goal (find ways)"
      ],
      [
       "The team has time and people to spare for trying",
       "Stretch goal (far above today)"
      ],
      [
       "The members depend on each other for their work",
       "Team goal (together)"
      ]
     ],
     "why": "With known work people know how, so a number on the outcome helps. With an unknown approach you must find it first. Reaching far above today needs room to miss. And people who depend on each other help less when each has a goal of their own."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A manager wants to give a team a goal far above what it can do today, a stretch goal. Which facts speak for doing so? Select all that apply.",
     "kind": "all",
     "options": [
      "Two people can be freed one day a week",
      "The goal is already on a poster in the hall",
      "The team may try things and miss without blame",
      "Results were solid over the past year",
      "There is a bonus for the fastest person"
     ],
     "answers": [
      "Two people can be freed one day a week",
      "The team may try things and miss without blame",
      "Results were solid over the past year"
     ],
     "why": "Reserves, room to learn and a solid base decide whether a leap is possible. Posters and bonuses do not change that."
    }
   ],
   "situation": {
    "scene": "A regional manager at a grid operator wants the fault crews to halve the time to repair within a year. Last year they already missed their ordinary target, the crews are understaffed and nobody knows how halving could work.",
    "ask": "What do you advise the regional manager?",
    "model": "I’d say I understand why he wants a leap, but the conditions are missing: no reserve, no known approach and a hard year behind them. I’d keep halving as the direction and propose a learning goal for the coming quarter: find out where the repair time goes, with a small group and freed hours. Then we set a performance goal on what proves possible.",
    "rubric": [
     "Names the missing conditions for a stretch goal",
     "Proposes a learning goal while the approach is unknown",
     "Asks for room and says when a performance goal follows"
    ],
    "pushback": {
     "lines": [
      "Precisely because it’s going badly, we have to think big.",
      "Finding out is not a goal. I want a number I can report."
     ],
     "model": "Think big, and halving stays the direction. But your crews have no room to fail right now. You will have something to report: within six weeks the three biggest time sinks, with numbers, and then a target that fits them. Can we free two people one day a week for that?",
     "rubric": [
      "Takes the ambition seriously",
      "Explains why room and an approach come first",
      "Offers something concrete to report and asks for resources"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when you choose a learning goal and when a performance goal, with an example.",
   "terms": [
    {
     "term": "Performance goal",
     "def": "A goal on the outcome, such as a count or a percentage."
    },
    {
     "term": "Learning goal",
     "def": "A goal to work out how the job can be done, such as finding a number of ways that work."
    },
    {
     "term": "Stretch goal",
     "def": "A target far beyond anything achieved so far; it needs resources and room to learn."
    },
    {
     "term": "Team goal",
     "def": "A goal a group reaches together, suited to work that depends on each other."
    }
   ]
  },
  {
   "id": "perf.goals.deming",
   "gist": "A goal without a method changes the pressure, not the result: in a stable process the system decides the outcome.",
   "title": "Targets and variation: Deming’s challenge",
   "pre": [
    {
     "q": "A supervisor gives his operators a target: 2 percent scrap at most. It has been around 4 percent for a year, in all shifts, because of play in an old machine. What would quality thinker Deming have advised him?",
     "options": [
      "“Set the target at 3 percent, then it is achievable.”",
      "“Take the target away and have the machine repaired.”",
      "“Link the target to a bonus, then it comes alive.”",
      "“Discuss the target daily, then it will drop by itself.”"
     ],
     "answer": "“Take the target away and have the machine repaired.”",
     "why": "The operators can do nothing about the play, so a target only adds pressure. Then people start to rush or shift the figures. A more achievable target does not change the machine either. Deming kept asking: by what method? In his 14 points he wanted to abolish numerical targets on the floor."
    }
   ],
   "parts": [
    {
     "id": "system",
     "model": {
      "id": "perf.goals.deming.system",
      "after": 1
     },
     "title": "Point 11 and the system",
     "teach": [
      "W. Edwards Deming, the statistician who taught quality in Japan after the war, listed 14 points for management in Out of the Crisis (1986). Point 11: eliminate quotas on the floor, and eliminate management by objective, managing by numerical goals; substitute leadership.\n\nHis reasoning: in a stable process, one whose results vary only around a steady average, the system sets the result. A target without a method changes the pressure, not the result. His question was: by what method?",
      "The arithmetic behind it: in a stable process about half the weeks fall below the average, by nature. Set the target at the average and about half the weeks turn red, each one triggering explanations of noise. The background is in the lesson Signals and noise in the review in the module Variation and decisions."
     ],
     "why": [
      "If the work does not change, the same work gives the same pattern. Shouting louder adds nothing to how the process runs.",
      "An average sits in the middle of the values, so some always fall below it. Such a red week has no cause of its own to find."
     ],
     "simpler": [
      "Think of an old boiler that always gets the house about equally warm. A note on the wall saying it must be warmer changes nothing. Doing something about the boiler or the windows does.",
      "Think of your bike time to school. Some days you are faster, some slower. Make the average time the rule and you are often “late” without doing anything differently."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "ways",
     "model": {
      "id": "perf.goals.deming.ways",
      "after": 1
     },
     "title": "Three ways to hit it",
     "teach": [
      "Brian Joiner, who worked with Deming, named three ways people meet a target: improving the system, distorting the system, or distorting the data. Only the first helps, and it needs a method.",
      "This is how you spot distortion. “Last year minus ten percent” for every plant, a manager who bans red from the board, teams that hit the target exactly, month after month. That last one is a strong hint that someone is distorting the data. Then go and see how the number is counted, without looking for a culprit first."
     ],
     "why": [
      "A target beyond the process still has to come from somewhere. Without a better way of working, only shifting and redefining are left.",
      "Real processes vary. A series that lands exactly every time does not fit work that differs from week to week."
     ],
     "simpler": [
      "Think of a pupil who must get a higher mark. He can learn to study better, pick only the easy subjects, or edit his report. Of those three, only the first leaves him knowing more.",
      "Think of bathroom scales that show the goal weight exactly every morning. You would sooner believe someone is fiddling with the scales than that a body is that tidy."
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "debate",
     "title": "The debate about goals",
     "teach": [
      "This seems to clash with level 2 of this topic. In “Goals gone wild” (2009), the paper from level 3, Ordóñez and colleagues listed side effects of goals: narrow focus, more risk-taking, cheating. Locke and Latham replied in the same issue, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, that the harm was overstated."
     ],
     "why": [
      "The two sides look at different situations and weigh side effects differently. Know both, because a client often quotes only one."
     ],
     "simpler": [
      "Think of two doctors arguing about a medicine. One points to the side effects, the other says it works fine when used well. The patient wants to know when each applies."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "method",
     "title": "By what method?",
     "teach": [
      "A workable reconciliation: specific, hard goals help when people control the means and the method is known. They hurt when the result is mostly set by the system around them.",
      "Experts still argue about Deming and targets; many lean practitioners keep targets, but only with a method attached. Before you support a target, weigh three things: do people control the result, is the method known, and what happens to them when it turns red?\n\nA sharp question for any new target: “By what method?”"
     ],
     "why": [
      "Effort can only turn into results where people can change something. Otherwise the pressure finds a way out through the number.",
      "Asking for the method moves the talk from the number to the work, and that is where something can change."
     ],
     "simpler": [
      "Think of a cook and a busy restaurant. How fast he chops is in his hands. How many guests turn up is not. A goal on the first can work, on the second mostly frustrates.",
      "Think of someone promising to spend less money. “How much?” is the easy question. “What will you do differently?” shows whether anything will happen."
     ],
     "example": {
      "kind": "faded",
      "text": "A machining plant’s monthly on-time delivery over the past 12 months ran between 84% and 92%, averaging 88%, with no trend and no change in the way of working. For next year the group sets a target of 90%, with a bonus for the plant management if the year average reaches it. Nothing else changes.",
      "ask": "What do you predict, and what do you propose?",
      "reveal": "Predict that most months come out red: with the same system, results keep varying around 88%. Expect explanations each month, and maybe creative counting, such as measuring against re-promised dates.\n\nPropose to name the method first, for example a material readiness check and a fixed sequence at the bottleneck, and set the target once its effect is known. Show the natural range of the number (the lesson Reading a chart with limits in the module Variation and decisions), and take the bonus off this single KPI."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Fine, ninety percent. By what method?”",
   "recall": [
    {
     "q": "A team delivers 85% of orders on time; the target is 95%. With most late orders the work stood still halfway because material was missing. Which measure still helps in three months?",
     "options": [
      "Put on an extra shift until the late orders are gone",
      "Keep giving priority to the orders that are nearly late",
      "Fine the suppliers when they deliver late",
      "Start an order only once its material is lying ready"
     ],
     "answer": "Start an order only once its material is lying ready",
     "why": "The order then does not sit half done, waiting, and that still works in three months. An extra shift clears a backlog, but it comes back. Giving priority makes other orders late. Why the material is late, at the supplier or in your own warehouse, you find out next."
    },
    {
     "q": "Monthly on-time delivery is stable: it varies around 88% with no trend and no change in method. The target is set at exactly 88%. Over the next 12 months, about how many months do you expect below the target?",
     "number": 6,
     "tolerance": 1,
     "unit": "months",
     "hint": "In a stable process, the average sits in the middle of the monthly values.",
     "why": "In a stable process about half the values fall below the average: half of 12 is about 6 months."
    },
    {
     "q": "A warehouse gets one goal: pack 500 orders a day. After a month it manages 510. Researcher Lisa Ordóñez warns that such a goal can also do harm. So what do you check?",
     "lintOk": "De opties zijn vier dingen om na te kijken; 500 en 510 komen uit de vraag, een extra vakwoord maakt ze niet duidelijker",
     "options": [
      "Whether 500 is still high enough for this team",
      "Whether the team expects a reward for reaching 510",
      "Whether the shifts find the goal equally important",
      "Whether more wrongly packed orders are coming back"
     ],
     "answer": "Whether more wrongly packed orders are coming back",
     "why": "With one number in mind people watch less for what is not counted, such as mistakes. Sometimes they even cheat with the count. A higher goal seems logical after 510, but first you must know where that gain comes from. Put a second figure next to it, such as the number of mistakes."
    },
    {
     "q": "A director wants to give one team a hard, precise target, to see whether that works. He chooses from four teams. With which team is it most likely to help?",
     "options": [
      "A team that had a bad year and wants to prove itself",
      "A team that often waits for work from another department",
      "A team that has just started with a new machine",
      "A team that has its own schedule and a fixed way of working"
     ],
     "answer": "A team that has its own schedule and a fixed way of working",
     "why": "A hard target helps when people know how to do it and control the means themselves. The team that wants to prove itself is motivated, but after a bad year there is little room for misses. Waiting for others or a new machine is not something you solve by trying harder."
    }
   ],
   "practice": [
    {
     "q": "Quality expert Joiner says an organisation can respond to a target in three ways: improve the work, distort the work or distort the figures. Which is each case?",
     "kind": "match",
     "pairs": [
      [
       "A new material check before the start",
       "Improving the work"
      ],
      [
       "Pushing hard jobs into next month",
       "Distorting the work to fit the figure"
      ],
      [
       "Counting late orders differently",
       "Distorting the figures"
      ]
     ],
     "why": "A material check makes the work itself better. Pushing jobs on changes what happens when, to save the figure, not the performance. Counting differently only changes what is on paper."
    },
    {
     "lintOk": "select-all: the absolute word is in a right answer, there is no single key",
     "q": "Which signals point to possible distortion around a target? Choose all correct answers.",
     "kind": "all",
     "options": [
      "The team tested and wrote down a new way of working",
      "The number equals the target exactly every month",
      "The number varies from week to week around an average",
      "The definition of “late” changed shortly after the new target",
      "Jobs are pushed on at the end of the month"
     ],
     "answers": [
      "The number equals the target exactly every month",
      "The definition of “late” changed shortly after the new target",
      "Jobs are pushed on at the end of the month"
     ],
     "why": "Ordinary variation belongs to real work, and a tested new way of working is improvement. The other three change the number without improving the work."
    },
    {
     "q": "A client asks you to pick next year’s number for their scrap rate. First you ask four questions. Put them in a logical order.",
     "kind": "order",
     "items": [
      "Does the figure just vary around a steady level, and which one?",
      "Who controls what determines that figure?",
      "By what method can those people improve it?",
      "Which number fits what that method delivers?"
     ],
     "why": "First know what the process does now, then who can influence it, then by what method those people can improve it. Only then can you pick a number that fits that method; a number chosen first is a wish."
    }
   ],
   "situation": {
    "scene": "The plant manager of a food plant wants “zero customer complaints” as the target on every tier 2 board, the department-level board, with red for any complaint. Complaints have averaged 6 a month for two years, with no trend.",
    "ask": "What do you advise him?",
    "model": "I’d support zero as the direction, but not as a red-green line: with a stable 6 a month, every board would be red every month, and people would learn to explain rather than improve. I’d propose showing complaints against their normal range, picking the biggest complaint category as a breakthrough objective with a method, and setting a target once that method is running.",
    "rubric": [
     "Supports the ambition while showing what a target at zero will do",
     "Uses the stable history to predict the effect",
     "Proposes a method on the biggest cause before a number"
    ],
    "pushback": {
     "lines": [
      "Zero is the only acceptable number for quality. Are you saying six complaints is fine?",
      "Deming is from the eighties. Our group works with targets, and it works."
     ],
     "model": "Six is not fine, and zero stays the direction. My point is that a red board every month won’t change the six; a method on the biggest cause will. Targets work fine when the method comes with them, and that’s what I’m proposing. Shall we pull the complaint categories from last year and pick the first one this week?",
     "rubric": [
      "Acknowledges that six is not acceptable",
      "Restates that the method, not the red line, changes the result",
      "Proposes a concrete first step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds Deming’s objection to numerical targets, and when targets do help.",
   "terms": [
    {
     "term": "Management by objective",
     "def": "Leading with a number that each department or person has to reach; Deming (point 11) wanted to get rid of it."
    },
    {
     "term": "Stable process",
     "def": "A process whose results vary only around a steady average, so the system, not the week, sets the result."
    },
    {
     "term": "Distorting the data",
     "def": "Meeting a target by changing how the number is counted or recorded, not by changing the work."
    }
   ]
  },
  {
   "id": "perf.goals.linesight",
   "gist": "A cascade turns a plant goal into goals closer to the work, and each team can say how its number moves the plant’s.",
   "title": "From plant goal to team goal",
   "pre": [
    {
     "q": "A plant wants to deliver more orders on time. When does an assembly team have line of sight?",
     "hint": "Imagine asking a team member why their work matters to the plant.",
     "options": [
      "It can recite the plant’s goal for this year by heart",
      "It can say how its own number moves the plant’s number",
      "It sees the plant’s results once a month on a screen",
      "It has been given the same percentage as the plant has"
     ],
     "answer": "It can say how its own number moves the plant’s number",
     "why": "Line of sight is about knowing how your own work adds to the goal above you, not about knowing the goal."
    }
   ],
   "parts": [
    {
     "id": "down",
     "title": "A goal that travels down",
     "teach": [
      "A plant goal such as “95% of orders delivered on time” is too big for one team to work on. So it is translated, step by step, into goals closer to the work: for a department, then for a team.\n\nThat translation is called a cascade, after water falling from step to step. Each level asks: which part of the goal above can we move, and with what?"
     ],
     "why": [
      "People can only act on what is within their reach. A plant figure is the sum of many teams’ work, so no single team can steer it directly."
     ],
     "simpler": [
      "Think of a family that wants a tidy house before guests arrive. “Tidy house” gets nobody moving. One person takes the kitchen, another the hall, and everyone knows which part is theirs."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "sight",
     "title": "Line of sight",
     "teach": [
      "Line of sight means that people understand the organisation’s goals and how their own work adds to them. Boswell and Boudreau (2001) used the term this way.\n\nThe test on the floor is simple. Ask a team member: what is your team’s number, and what happens to the plant’s number when yours gets better? If the answer is a shrug, the cascade stops on paper."
     ],
     "why": [
      "A number without a link upwards feels like an arbitrary demand. With the link, a team can also see when its number helps nobody."
     ],
     "simpler": [
      "Think of a relay race. A runner who knows the team wins on total time runs the handover carefully. A runner who only hears “run your leg fast” may drop the baton."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "family",
     "title": "Five names you will hear",
     "teach": [
      "MBO (management by objectives, Peter Drucker, 1954): each manager has goals that serve the whole. Hoshin kanri (from Japan): a few big goals travel down and back up. OGSM: one page with an objective, goals, strategies and measures.\n\nOKR (objectives and key results, from Intel, made widely known by John Doerr): an objective with a few measurable results. 4DX (the four disciplines of execution): one or two very important goals, a few measures that drive them, a scoreboard and a weekly meeting.",
      "This choice of five is ours, picked because clients ask for them by name. They overlap, and each has its own lesson or topic in this module, except MBO, which returns at level 4 of this topic.\n\nFor OGSM, OKR and 4DX the support is mainly practitioner books, so treat them as ways of working, not as proven recipes."
     ],
     "why": [
      "Clients use these words loosely. Knowing what each one is lets you ask what they actually mean before you agree to anything.",
      "A method with a well-known name sounds proven. Saying what the support is keeps you honest and keeps the client’s hopes realistic."
     ],
     "simpler": [
      "Think of recipes for bread. They differ in steps and names, but all try to get from flour to a loaf. Knowing which one someone means saves a lot of confusion.",
      "Think of a diet with a famous name. Many people follow it, which tells you it is popular. Whether it works better than others is a different question."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "example",
     "model": {
      "id": "perf.goals.linesight.example",
      "after": "example"
     },
     "title": "From top to bottom",
     "teach": [
      "A cascade is good when you can read it in both directions. Downwards it answers “how do we get there?”. Upwards it answers “why are we doing this?”.\n\nThe example below follows one plant goal to one assembly team."
     ],
     "why": [
      "Reading it both ways exposes gaps: a goal above that nobody below carries, or a team goal that helps nothing above."
     ],
     "simpler": [
      "Think of a route on a map. You can follow it from home to the destination, and you should be able to trace it back without finding a missing stretch of road."
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up pump factory. Plant goal: orders delivered on the promised day from 82% to 90% by December.\n\nStep 1: find where it goes wrong. Most late orders wait for assembly, often because parts are missing at the start.\n\nStep 2: assembly department goal: orders started with a complete set of parts from 70% to 90%.\n\nStep 3: assembly team 2 goal: every order checked for parts two days before its planned start, and shortages reported the same day.\n\nStep 4: read it upwards. Checked early, fewer orders start incomplete, so assembly finishes on time, so more orders leave on the promised day."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “If this number goes up, what happens to the plant’s number?”",
   "recall": [
    {
     "q": "What is a cascade of goals?",
     "hint": "Think of a waterfall and which way the water goes.",
     "options": [
      "A yearly speech in which the director presents the plant goal",
      "Translating a goal step by step into goals closer to the work",
      "Giving the departments the same percentage to improve by",
      "Reporting the team figures upwards into one plant dashboard"
     ],
     "answer": "Translating a goal step by step into goals closer to the work",
     "why": "Each level works out which part of the goal above it can move, and with what."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Which answer from an operator shows line of sight best?",
     "kind": "best",
     "options": [
      "“The plant wants 90% on time this year, it is on the poster.”",
      "“If we check parts early, fewer orders leave the plant late.”",
      "“Our team number is on the board and it was green last week.”",
      "“My team leader knows how our goal fits in with the rest.”"
     ],
     "answer": "“If we check parts early, fewer orders leave the plant late.”",
     "close": "“The plant wants 90% on time this year, it is on the poster.”",
     "why": "It links the team’s own work to the plant result. Knowing the plant goal is a start, but it does not say what this team adds."
    },
    {
     "q": "Four methods link a company’s goal to the work on the floor. Match each name to what you see of it.",
     "kind": "match",
     "pairs": [
      [
       "MBO",
       "Each manager has goals that serve the whole"
      ],
      [
       "OGSM",
       "One page with strategies and measures"
      ],
      [
       "OKR",
       "A goal plus a few results you can count"
      ],
      [
       "4DX",
       "A top goal or two and a scoreboard"
      ]
     ],
     "why": "The difference is in what you see: with MBO each manager has goals of their own, OGSM fits it all on one page, OKR puts countable results under a goal, and 4DX keeps to very few goals with a visible score."
    },
    {
     "q": "A team’s figure gets better every month, but nobody can say what it does for the whole plant’s goal. What is the best next step?",
     "kind": "best",
     "options": [
      "Keep the goal, since a rising number motivates the team",
      "Check how it affects the plant goal, and if it does not, change it",
      "Add the plant goal to the team board next to their number",
      "Raise the team goal so that its effect shows up more clearly"
     ],
     "answer": "Check how it affects the plant goal, and if it does not, change it",
     "close": "Add the plant goal to the team board next to their number",
     "why": "A figure that does not act on the goal above may cost effort and help nothing. So find the link, and change the goal if there is none. Putting two figures side by side on a board does not create a link."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Which signs show that a team has line of sight? Choose all correct answers.",
     "kind": "all",
     "options": [
      "Members can name their team’s number",
      "The goal is printed in large type",
      "Members can say what it does for the plant",
      "Members received the plant plan by email",
      "Members can tell what they can change about it"
     ],
     "answers": [
      "Members can name their team’s number",
      "Members can say what it does for the plant",
      "Members can tell what they can change about it"
     ],
     "why": "Line of sight is understanding and being able to act. Sending or printing a plan shows neither."
    },
    {
     "q": "Which of these is an example of 4DX, not of OKR or OGSM?",
     "options": [
      "A page that lists the strategies under the measurable goals",
      "A team with a top goal, a scoreboard and a weekly meeting",
      "A quarter with an objective and three results to reach",
      "A manager who agrees yearly goals with the team leaders"
     ],
     "answer": "A team with a top goal, a scoreboard and a weekly meeting",
     "why": "One or two very important goals, a scoreboard and a weekly rhythm are marks of 4DX."
    },
    {
     "q": "Put this cascade in order from top to bottom.",
     "kind": "order",
     "items": [
      "Plant: more orders delivered on the promised day",
      "Assembly: more orders started with all parts",
      "Team 2: check parts two days before the start",
      "Operator: report a missing part the same day"
     ],
     "why": "Each step says how the one above it is reached. Read from the bottom, each says why the work is done."
    }
   ],
   "situation": {
    "scene": "At a parts plant, a team leader shows you the board: “rework below 3%”. You ask an operator how this helps the plant. He says: “No idea. It came from above.” The plant goal this year is to deliver more orders on time.",
    "ask": "What do you do with the team leader?",
    "model": "I’d say the number may well be useful, but the team cannot see why. Together we trace it upwards: does rework delay orders, and by how much? If it does, I’d put that one sentence on the board and let the team say what they can change. If it does not, I’d take that to the department manager and look for a number that does help delivery.",
    "rubric": [
     "Traces the team number up to the plant goal before judging it",
     "Makes the link something the team can say in its own words",
     "Is willing to change the goal if the link is missing"
    ],
    "pushback": {
     "lines": [
      "They don’t need to know why. They need to hit the number.",
      "I didn’t choose this goal either. It was in my inbox."
     ],
     "model": "I get that, it was handed to you. A team that sees the link can spot when the number stops helping, and tell you before the orders are late. It is a short conversation: rework delays orders, this is how, what can we change? Shall we try it at tomorrow’s stand-up, the two of us?",
     "rubric": [
      "Acknowledges that the goal was handed down to him too",
      "Gives a practical reason for explaining the link",
      "Offers a small, concrete next step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what line of sight is, using one goal from a plant and one team.",
   "terms": [
    {
     "term": "Cascade",
     "def": "Translating a goal step by step into goals for departments and teams."
    },
    {
     "term": "Line of sight",
     "def": "People understanding the organisation’s goals and how their own work adds to them."
    },
    {
     "term": "MBO",
     "def": "Management by objectives: Drucker’s idea that each manager has goals that serve the whole and steers by them."
    }
   ]
  },
  {
   "id": "perf.goals.translate",
   "gist": "Give a team a goal on what it controls, keep it to one or two, and ask by what means it will get there.",
   "title": "Translating a goal for one team",
   "pre": [
    {
     "q": "A plant wants 20% less scrap. Should every team get “20% less scrap” as its goal?",
     "options": [
      "Yes, because an equal share is fair to the teams",
      "No, because teams differ in how much they cause and control",
      "Yes, because the plant figure then adds up to 20%",
      "No, because teams should set whatever goal they like best"
     ],
     "answer": "No, because teams differ in how much they cause and control",
     "why": "One team may cause most of the scrap and another hardly any. The same percentage asks the impossible from one and nothing from the other."
    }
   ],
   "parts": [
    {
     "id": "control",
     "model": {
      "id": "perf.goals.translate.control",
      "after": 0
     },
     "title": "What this team controls",
     "teach": [
      "Start with the team, not with the percentage. Look at control and influence: list what causes the plant figure, then mark what this team can change itself, what it can influence with help, and what it cannot touch.\n\nThe team goal goes on the first group. Take late deliveries: a packing team controls how fast it packs, influences when parts arrive, and cannot touch the customer’s order date."
     ],
     "why": [
      "A goal on something outside the team’s hands gives it nothing to do on Monday morning. It can only wait and explain."
     ],
     "simpler": [
      "Think of arriving on time for a train. You control when you leave home. You can influence the traffic a little by picking a route. The timetable is not yours to change."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "split",
     "title": "No equal split",
     "teach": [
      "“Everyone minus 20%” looks fair and is easy to send. But a plant’s scrap rarely comes from all teams equally.\n\nLook at where it comes from, for example with a pareto chart (causes ranked from large to small). The team that causes most of it gets the heavier goal, with the help it needs. A team that causes hardly any gets no goal on this, or one to hold its level."
     ],
     "why": [
      "An equal cut ignores where the problem sits. Effort then goes to places with little to gain, and the biggest source gets too little help."
     ],
     "simpler": [
      "Think of saving water at home. Asking everyone to use a bit less sounds fair. But if one long shower uses most of it, that is where the saving is."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "few",
     "title": "One or two goals",
     "teach": [
      "Give a team one or two goals from the cascade, on top of the figures it keeps watching every day. This is practical advice, not a research finding.\n\nA third goal usually means the team picks for itself which one counts. Write each goal with a baseline (the level now), a level to reach and a date, and name who does the first action."
     ],
     "why": [
      "A team has a few hours a week to improve something. Spread over many goals, none gets enough to move."
     ],
     "simpler": [
      "Think of carrying shopping bags up the stairs. With one or two you walk on. With an armful you stop, rearrange, and something ends up on the floor."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "means",
     "model": {
      "id": "perf.goals.translate.means",
      "after": 0
     },
     "title": "Add it up, ask how",
     "teach": [
      "Level 1 read a cascade both ways. Now test it as its maker: if every team goal below is met, is the goal above met too? Add it up; a shortfall means something is not covered.\n\nThen ask the means question: “How will you get there?” If nobody has an answer, you have a wish. Agree a first step or a short study before you agree the number."
     ],
     "why": [
      "Each link can look sensible on its own while the whole does not add up. Only adding the team goals up shows that."
     ],
     "simpler": [
      "Think of planning a meal with friends. If everyone brings what they promised, is there a whole dinner? And if not, which dish is still missing and who will take it on?"
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up parts plant wants scrap down from 5% to 4% of parts made.\n\nStep 1: ranked by source, the grinding cell causes about 70% of the scrap, mostly wrong dimensions after a wheel change.\n\nStep 2: the cell controls the setup after a wheel change. It can influence wheel quality through purchasing.\n\nStep 3: one team goal: scrap in grinding from 8% to 6% by June. Means: a setup sheet and a check of the first five parts after each wheel change.\n\nStep 4: read upwards: less grinding scrap moves the plant figure. Read downwards: the plant goal also needs a smaller step elsewhere, so the manager names who takes it."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Which part of that number is really yours, and how will you move it?”",
   "recall": [
    {
     "q": "A plant goal is fewer late deliveries. Which is the best goal for the packing team?",
     "kind": "best",
     "options": [
      "Deliver each customer order of the whole plant on time this year",
      "Pack each order on the day it arrives at packing, from now on",
      "Cut the plant’s late deliveries by the same share as others",
      "Make sure suppliers bring all parts to the plant on time"
     ],
     "answer": "Pack each order on the day it arrives at packing, from now on",
     "close": "Cut the plant’s late deliveries by the same share as others",
     "why": "The team controls its own packing day. A share of the plant figure sounds linked, but much of it lies outside the team’s hands."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A plant wants 20% less scrap. So every team gets “20% less scrap” as its own goal too. Why does that usually fail?",
     "options": [
      "Percentages are too hard for operators to follow each week",
      "The scrap does not come from all teams in equal measure",
      "A goal of 20% is always too high to be reached in one year",
      "Teams will add their figures up to more than the plant’s"
     ],
     "answer": "The scrap does not come from all teams in equal measure",
     "why": "An equal cut asks a lot of teams with little to gain and too little help for the biggest source."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "The plant’s goals have been broken down step by step to the teams, and one team leader ends up with six. What is the best advice?",
     "kind": "best",
     "options": [
      "Keep the six, but review them two at a time in the weekly meeting",
      "Pick one or two that move the goal above, and watch the rest",
      "Split the six goals between the team members for this year",
      "Ask the plant manager to merge the six into one total score"
     ],
     "answer": "Pick one or two that move the goal above, and watch the rest",
     "close": "Keep the six, but review them two at a time in the weekly meeting",
     "why": "Choosing puts the hours where they count. Rotating the review still leaves six goals competing for the same hours."
    },
    {
     "q": "A team agrees to “20 fewer complaints” but cannot say how. What is the best next step?",
     "kind": "best",
     "options": [
      "Accept it, since the team has now committed to the number",
      "Agree a first step to find causes before fixing the number",
      "Lower the number until the team feels sure it can reach it",
      "Set the steps yourself so the team can start on Monday"
     ],
     "answer": "Agree a first step to find causes before fixing the number",
     "close": "Lower the number until the team feels sure it can reach it",
     "why": "Without means the number is a wish. A lower number still has no method behind it."
    }
   ],
   "practice": [
    {
     "q": "A call desk wants shorter waiting times. Match each factor to the desk’s grip on it.",
     "kind": "match",
     "pairs": [
      [
       "Who takes a break when",
       "The desk controls it"
      ],
      [
       "Unclear invoices that make people call",
       "The desk can influence it with help"
      ],
      [
       "A nationwide network outage",
       "The desk cannot touch it"
      ]
     ],
     "why": "The team goal goes on what the desk controls. What it only influences needs a named partner."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A plant goal has been translated into a goal for one team. What belongs in that team goal? Select all that apply.",
     "kind": "all",
     "options": [
      "The bonus of the plant manager",
      "The level now",
      "The same percentage as the other teams",
      "The level to reach and a date",
      "Who does the first action"
     ],
     "answers": [
      "The level now",
      "The level to reach and a date",
      "Who does the first action"
     ],
     "why": "A start, an end, a date and an owner make it workable. Bonuses and equal percentages add nothing to that."
    },
    {
     "q": "The plant has a goal to cut scrap. Together with one team you turn it into a team goal. Put the steps in a logical order.",
     "kind": "order",
     "items": [
      "Find where the plant figure comes from",
      "Mark what this team controls",
      "Agree one or two goals and how the team will reach them",
      "Add up whether the goal above is met"
     ],
     "why": "First the source of the problem, then the team’s grip on it, then the goal, then the test of the whole."
    }
   ],
   "situation": {
    "scene": "At a grid operator, the plant goal is “20% fewer repeat visits” (jobs where a technician has to go back). The area manager has sent each of four teams “20% fewer repeat visits”. One team works mostly on new connections and hardly ever has to go back.",
    "ask": "What do you propose to the area manager?",
    "model": "I’d propose looking first at where the repeat visits come from. The team with almost none gets a goal to hold its level. The teams that cause most get the larger step, on what they control, such as checking materials in the van before leaving, with help from planning where the job description is wrong. Then we add it up and see whether it still reaches the 20%.",
    "rubric": [
     "Looks at the source of the problem before splitting the goal",
     "Gives goals on what each team controls, with help where needed",
     "Checks that the team goals together reach the goal above"
    ],
    "pushback": {
     "lines": [
      "Different goals per team? They will say it isn’t fair.",
      "I don’t have time to analyse. The same number is clear."
     ],
     "model": "Fair can mean each team gets a goal it can actually work on. The same number is clear, but the connections team has nothing to do with it. A first look at last quarter’s repeat visits, sorted by team and cause, is a short job. Shall I do it with your planner this week?",
     "rubric": [
      "Takes the worry about fairness and time seriously",
      "Explains what an equal number asks of a team with little to gain",
      "Offers to do a small first analysis"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you turn a plant goal into one team goal, with your own example.",
   "terms": [
    {
     "term": "Control and influence",
     "def": "What a team can change itself, against what it can only affect with help from others."
    },
    {
     "term": "Pareto chart",
     "def": "A chart that ranks causes from large to small, so you see where most of the problem comes from."
    },
    {
     "term": "The means",
     "def": "What a team will reach its goal with: actions or changes, and sometimes people and money."
    }
   ]
  },
  {
   "id": "perf.goals.hoshin",
   "gist": "Pick about three to five breakthrough objectives per plant and let them travel up and down in catchball, so people become owners of them.",
   "title": "Hoshin kanri and catchball",
   "pre": [
    {
     "q": "A plant divides its yearly objectives over the departments with a Japanese method, hoshin kanri. A fixed step in it is called “catchball”, after throwing a ball back and forth. What happens in that step?",
     "hint": "Think of the name: what do you do with a ball after you catch it?",
     "options": [
      "Management presents the objectives at a yearly meeting",
      "The departments are scored on their targets on a monthly basis",
      "The plant’s target is divided equally over the departments",
      "A proposal goes back and forth until management and department agree"
     ],
     "answer": "A proposal goes back and forth until management and department agree",
     "why": "Management makes a proposal, and the department says what it can do and what it needs for that. Then it goes back to management. That way you hear early that a target is impossible. If you only present or divide, you notice when it goes wrong."
    }
   ],
   "parts": [
    {
     "id": "breakthrough",
     "model": {
      "id": "perf.goals.hoshin.breakthrough",
      "after": 1
     },
     "title": "Breakthrough or daily work",
     "teach": [
      "Hoshin kanri, Japanese for roughly “direction management” and in English often called policy deployment, grew in Japanese companies in the 1960s as part of total quality control (TQC). The book Hoshin Kanri, edited by Yoji Akao (English edition 1991), is a standard reference.",
      "It separates two kinds of work: a few breakthrough objectives that need a real change this year, and daily management, keeping the normal work at its standard. Some books plan breakthroughs over several years; this year’s objectives are then a slice of them.\n\nThe daily side starts with the daily start: see the lesson Ten minutes at the board in the module Rhythm and reviews. Your decision: does this goal need a new way of working, or only a steady one?"
     ],
     "why": [
      "Companies wanted the few changes that mattered to get attention without the daily work slipping. A method with two tracks does that.",
      "A goal that only needs the current method to be followed does not need a project. Calling it a breakthrough takes attention from one that does."
     ],
     "simpler": [
      "Think of a household. Cooking and washing go on every week. Moving the kitchen is a different sort of job: you plan it, and the meals still have to happen.",
      "Think of a sports club. Training each week keeps the team at its level. Switching to a new way of playing is a season’s project that needs its own plan."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "means",
     "model": {
      "id": "perf.goals.hoshin.means",
      "after": 1
     },
     "title": "A few, and their means",
     "teach": [
      "Keep it to a few. Practitioners often advise about three to five breakthrough objectives for a plant; more, and attention spreads too thin.",
      "At each level the question is: what does this mean for us, and by what means will we get there? The means of one level become the objectives of the level below. A plant’s “20% less cost of poor quality” becomes the assembly hall’s “camera check on line A” and maintenance’s “fix the three worst fixtures”."
     ],
     "why": [
      "Each breakthrough asks for engineers, money and management time. Those are limited, so every extra objective takes some from the others.",
      "This keeps every goal tied to an action. A level below receives something it can do, not a smaller copy of the number above."
     ],
     "simpler": [
      "Think of renovating a house. Doing the roof, the kitchen and the bathroom at once with one builder means all three drag. Choosing gets one of them finished.",
      "Think of a parent who wants calmer mornings. That wish becomes a plan: bags packed the evening before. For the child, packing the bag is now the goal."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "catchball",
     "model": {
      "id": "perf.goals.hoshin.catchball",
      "after": 0
     },
     "title": "Catchball",
     "teach": [
      "Catchball is how the objectives travel. A draft goes down; the level below answers with what it can do, what it needs and what it doubts; the draft goes back up. It takes weeks, often in the autumn before the plan year.\n\nThe point is a plan people believe and own. It builds goal acceptance, from level 2 of the first topic, into the planning itself. Treat a doubt as information, not as resistance."
     ],
     "why": [
      "The level below knows what gets in the way. Asking before the plan is fixed is the cheapest moment to hear it."
     ],
     "simpler": [
      "Think of planning a family holiday. One person proposes a trip, the others say what works and what it would cost, and the plan changes before anyone books."
     ],
     "example": {
      "kind": "faded",
      "text": "An automotive supplier’s plant must cut its cost of poor quality (the cost of scrap, rework and complaints) by 20% next year. The plant manager drafts three breakthrough objectives and sends them down.\n\nThe assembly hall manager answers in catchball: “On line A we can cut scrap by 15% with a camera check, if maintenance gives us 200 hours. On line B I don’t see how this year: the main defect comes from a supplier part.”",
      "ask": "What do you advise the plant manager to do with this answer?",
      "reveal": "Treat it as information, not resistance. For line A: find the 200 maintenance hours, perhaps by dropping something smaller, and write the agreement down. For line B: move the means to where the cause is, a supplier quality objective for purchasing, instead of pushing the hall.\n\nThen add up what is committed against the 20%. If it falls short, say so openly to the group, with what would close the gap."
     },
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "matrix",
     "model": {
      "id": "perf.goals.hoshin.matrix",
      "after": 1
     },
     "title": "One page and follow-up",
     "teach": [
      "Many practitioners put the result on one page, the X-matrix: a grid that links the breakthrough objectives, the annual objectives, the improvement priorities, the measures and the owners, with dots showing which belong together.\n\nAdd up what the departments commit to against the goal, and name any gap. Then comes the check: each month, actual against plan per objective, and a new plan where it is off track. Plan, do, check, act.",
      "What goes wrong: fifteen “breakthrough” objectives, which means none; catchball as a ritual where the answer was fixed beforehand; an X-matrix filled in for its own sake and never opened again.\n\nPractitioners disagree about the X-matrix: some call it the heart of the method, others extra paperwork that a simple list does just as well.\n\nA sharp question: “Which of these objectives would we drop if a new one came in tomorrow?”"
     ],
     "why": [
      "A plan that does not add up fails quietly until year end. Adding it up in the autumn leaves time to change means or goal.",
      "A method can be carried out on paper while nothing changes. Knowing the usual ways it goes hollow lets you spot them early."
     ],
     "simpler": [
      "Think of a group paying for a present. One sheet shows who promised what. If the sum is short of the price, you want to know before you are at the till.",
      "Think of a chore chart on the fridge. It helps when people agreed to it and look at it. Filled in once and forgotten, it is only decoration."
     ],
     "ask": [
      "r0",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “That’s the target. Now tell me by what means you’ll get there.”",
   "recall": [
    {
     "q": "A plant loses €2.5 million a year on scrap, rework and complaints, and the group wants that 20% lower. Three departments commit to savings of €220,000, €150,000 and €80,000. How many thousands of euros are still uncovered?",
     "hint": "First work out the requested saving in euros, then subtract what the departments committed.",
     "number": 50,
     "tolerance": 0.5,
     "unit": "thousand euros",
     "why": "20% × €2,500,000 = €500,000 requested; 220 + 150 + 80 = €450,000 committed; €50,000 still uncovered."
    },
    {
     "q": "A factory picks one breakthrough objective for this year: deliver orders in 5 days instead of 15. The team also discusses the normal work at the board each morning. What is different about the breakthrough objective?",
     "hint": "Think of what daily management does, and what does not fit in it.",
     "options": [
      "The plant manager is in charge of it, not the team leaders",
      "It is measured in money, the normal work in quantities",
      "The team really has to start working differently for it",
      "It is discussed daily, the normal work once a month"
     ],
     "answer": "The team really has to start working differently for it",
     "why": "Fifteen days don’t become five by doing the same work a bit better. For that you have to work in smaller batches, for example, and that takes time and people. At the board you do something else: there you fix what deviates, so the normal work keeps going well."
    },
    {
     "q": "The plant manager discusses the annual targets back and forth with the departments. One department says a target cannot be reached with its current people. What is the best response?",
     "options": [
      "Keep the target, as it belongs to the target of the plant",
      "Divide the shortfall over the other departments",
      "Have the department try it for a quarter first",
      "Look together: more means, or a different target after all"
     ],
     "answer": "Look together: more means, or a different target after all",
     "why": "This back and forth (catchball) is there to hear this now, and not in December. So something changes: the means or the target, and people can see it. Trying for a quarter first sounds reasonable, but the department has already said it cannot be done with these people."
    },
    {
     "q": "A breakthrough objective calls for a real change in how work is done this year. A plant picks fifteen for next year. What is the most likely result?",
     "options": [
      "The departments find an objective they feel responsible for",
      "Attention spreads so thin that few of them really change",
      "The plant improves faster because more topics are covered",
      "The overview of objectives and owners becomes the board’s main report"
     ],
     "answer": "Attention spreads so thin that few of them really change",
     "why": "A breakthrough takes people, time and attention from the leaders. With fifteen at once each goal gets a little, and at the end of the year you have started everything and finished nothing. Better to pick a few."
    }
   ],
   "practice": [
    {
     "q": "A bottling plant wants 10% more output and picks three ways to get there. Each way becomes an objective for the team below. Which team objective goes with which way?",
     "kind": "match",
     "pairs": [
      [
       "Less time lost when switching products",
       "Changeovers done within 30 minutes by June"
      ],
      [
       "Fewer sudden breakdowns",
       "Planned servicing of the filler never skipped"
      ],
      [
       "No waiting for empty bottles",
       "A day of glass stock ready each morning"
      ]
     ],
     "why": "What the level above means to do becomes what the level below has to achieve."
    },
    {
     "q": "In the Japanese method hoshin kanri an objective goes back and forth between two levels until both agree (catchball). Put one round in order.",
     "kind": "order",
     "items": [
      "A draft objective goes down",
      "The level below says what it can do and needs",
      "The draft goes back up and is adjusted",
      "Both levels agree the objective and the means"
     ],
     "why": "The answer from below comes before the agreement. Agreeing first and asking afterwards is not catchball."
    },
    {
     "lintOk": "select-all: the absolute word is in a right answer, there is no single key",
     "q": "Hoshin kanri shares yearly goals over departments, back and forth (catchball), with an overview of goals and owners (the X-matrix). Which signs show it has become an empty form? Select all that apply.",
     "kind": "all",
     "options": [
      "The monthly check leads to a changed plan",
      "The X-matrix is never opened after January",
      "A department states what it cannot do",
      "What the department answers was fixed beforehand",
      "There are fifteen big yearly goals at once",
      "The X-matrix links the objectives to owners"
     ],
     "answers": [
      "The X-matrix is never opened after January",
      "What the department answers was fixed beforehand",
      "There are fifteen big yearly goals at once"
     ],
     "why": "A stated limit, a changed plan and a named owner are the method working. The other three leave it on paper."
    }
   ],
   "situation": {
    "scene": "In December the group’s vice president mails each plant its targets for next year, with the line “not for discussion”. The plant manager of a plastics plant asks you: “How am I supposed to do catchball if the numbers are already fixed?”",
    "ask": "What do you advise him?",
    "model": "I’d say the group’s number may be fixed, but the means are not. Run catchball on the means: ask each department what it can deliver, what it needs and what it doubts. Add up the commitments against the group target. If there is a gap, go back to the vice president in January with the gap, the cause and the options, such as an investment or more time.",
    "rubric": [
     "Separates the fixed target from the open question of means",
     "Runs catchball inside the plant on what each department can deliver",
     "Takes any gap back to the group with options, not complaints"
    ],
    "pushback": {
     "lines": [
      "If I go back with a gap, he’ll think I can’t handle my plant.",
      "My department heads will just say everything is impossible. They always do."
     ],
     "model": "Going back in January with a gap and options looks like control; missing in October without warning looks like the opposite. And catchball isn’t a request for opinions: each department brings what it can deliver and what it needs, with numbers. Shall I draft the one-page template for your department heads this week?",
     "rubric": [
      "Acknowledges his worry about how it looks and about his department heads",
      "Restates why an early, reasoned gap is better than a late miss",
      "Offers a concrete tool and timing"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how hoshin kanri turns a plant goal into objectives that each department believes in.",
   "terms": [
    {
     "term": "Hoshin kanri",
     "def": "Policy deployment: a planning method that cascades a few breakthrough objectives through the organisation, agreeing means at each level."
    },
    {
     "term": "Breakthrough objective",
     "def": "One of a few objectives that needs a real change in how work is done."
    },
    {
     "term": "Catchball",
     "def": "Passing draft objectives back and forth between levels until both agree they are ambitious and doable."
    },
    {
     "term": "X-matrix",
     "def": "A one-page grid linking breakthrough objectives, annual objectives, improvement priorities, measures and owners."
    }
   ]
  },
  {
   "id": "perf.goals.ownership",
   "gist": "A cascade can hand out numbers and take away ownership; weigh clashes, choice and management commitment before you start.",
   "title": "When a cascade removes ownership",
   "pre": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Researchers compared 70 studies of managing by objectives (MBO). Under which condition were the productivity gains clearly larger?",
     "options": [
      "Goals were linked to a yearly bonus per manager",
      "Top management was strongly committed to the approach",
      "Employees received individual written targets",
      "The goals were cascaded to the bottom within one month"
     ],
     "answer": "Top management was strongly committed to the approach",
     "why": "Rodgers and Hunter (1991) found clearly larger gains where top management was committed."
    }
   ],
   "parts": [
    {
     "id": "choice",
     "title": "Goals from above, owners below",
     "teach": [
      "A cascade can work so neatly that nothing is left to choose. Every team receives a number and a method, and has no ownership of either. People then report on the goal instead of working on it.\n\nDecide per level what is fixed and what is open. Often the direction and the group’s number are fixed, while the team chooses the measure it watches, the means and the order of work. Say out loud which is which."
     ],
     "why": [
      "People look after what they helped shape. Where nothing is open, a missed goal is the fault of whoever wrote it."
     ],
     "simpler": [
      "Think of being asked to cook. If the guest and the time are given but you choose the dish, it is your dinner. Handed a recipe and a clock, you are following orders."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "clash",
     "model": {
      "id": "perf.goals.ownership.clash",
      "after": 0
     },
     "title": "Departments against each other",
     "teach": [
      "Each function can get a sensible goal that works against another: a goal conflict. Sales is pushed on volume and offers short delivery times; the plant is pushed on low stock and cannot keep them. Purchasing saves on price and production gets the scrap.\n\nA cascade that only runs downwards never shows this. Lay the goals of neighbouring departments side by side, find the clashes, and have the manager above both decide the order or the floor."
     ],
     "why": [
      "Each manager is judged on their own number, so each does the sensible thing for it. Only the level above can see both and choose."
     ],
     "simpler": [
      "Think of two people sharing one car. One wants to spend less on petrol, the other wants to visit more friends. Someone has to say which comes first, or they argue every weekend."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "evidence",
     "title": "What the MBO research says",
     "teach": [
      "MBO is the best studied relative of today’s cascades. A meta-analysis (a study that pools many studies) by Rodgers and Hunter (1991) reports productivity gains in 68 of 70 studies, clearly larger where top management was strongly committed.",
      "Read it with care. Successes tend to get published more often than failures, the studies are old, and a link with commitment does not prove it causes the gain. It says nothing about OGSM or OKR by name.\n\nDeming argued against managing by numerical goals, as level 4 of the first topic explains. Both views are worth knowing before you advise a client."
     ],
     "why": [
      "A likely reason: a cascade competes with daily work for time. When the top stops asking, people below see that it can wait.",
      "A client may quote one impressive figure as proof. A senior adviser can say what it rests on and how far it reaches."
     ],
     "simpler": [
      "One likely explanation, as a picture: a new house rule. When the parents keep it themselves and ask about it, it tends to stick. When they announce it once and forget, so does everyone else.",
      "Think of holiday stories. People tell you about the trips that went well. From those alone you cannot tell how often a trip like that goes wrong."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "questions",
     "title": "Questions before you cascade",
     "teach": [
      "Ask these before anything is split up. What is fixed, and what may the level below decide? Which departments will feel this goal pull against theirs? Who at the top will ask about it every month, and what will they give up for it? What will happen to the person who reports a gap?\n\nLevel 3 ran catchball on the means of a fixed target. If even the means are fixed, say honestly that this is an instruction, and do not call it catchball."
     ],
     "why": [
      "These answers decide whether people will tell the truth about progress. Once the numbers are out, they are much harder to change."
     ],
     "simpler": [
      "Think of agreeing to help a friend move. You first ask what day, what you decide yourself, who else is carrying and what happens if something breaks. Afterwards is too late."
     ],
     "example": {
      "kind": "faded",
      "text": "A group tells its plastics plant: stock down by 30%, not for discussion. The same year, the group tells sales: 15% more volume, with delivery within five days. Nobody has put the two side by side. The plant manager wants to cascade the stock goal to his teams next week.",
      "ask": "What do you advise him to do first?",
      "reveal": "Put the two goals next to each other and show where they clash: short delivery times usually need stock somewhere. Take that to the level above both, with options, and ask which comes first or what floor each gets, such as a delivery level that may not drop.\n\nCascade only after that, and tell the teams what is fixed and what they may choose."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Before we split this up: which part may they decide themselves?”",
   "recall": [
    {
     "q": "A director wants every team to get its number and method from head office. What is the best reply?",
     "kind": "best",
     "options": [
      "Agree, because identical methods will make the results easy to compare",
      "Fix the direction and number, and leave the teams room in the means",
      "Let the teams choose their own direction, number and method freely",
      "Send out the numbers first, then ask the teams for their comments"
     ],
     "answer": "Fix the direction and number, and leave the teams room in the means",
     "close": "Send out the numbers first, then ask the teams for their comments",
     "why": "It keeps the line to the group goal and gives the team something to own. Comments after the fact change little."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Sales is judged on volume, the plant on low stock, and the two keep clashing. Who should settle it, and how?",
     "options": [
      "The two team leaders, by splitting the difference weekly",
      "The manager above both, by setting which goal comes first",
      "The planner, by changing the schedule whenever one complains",
      "Sales, because the customer’s order has priority"
     ],
     "answer": "The manager above both, by setting which goal comes first",
     "why": "Neither side can give up its own number alone. The level above can order the goals or set a floor."
    },
    {
     "q": "A client says: “Research proves that breaking goals down to teams works, 68 out of 70 studies.” You know that research. What is the best reply?",
     "kind": "best",
     "options": [
      "“That settles it, so we can roll the cascade out this month.”",
      "“That was about managing by goals; a committed top gained more.”",
      "“That research is rather old, so we can simply ignore its result.”",
      "“Deming showed that goals do harm, so drop the cascade.”"
     ],
     "answer": "“That was about managing by goals; a committed top gained more.”",
     "close": "“That research is rather old, so we can simply ignore its result.”",
     "why": "The studies were about managing by objectives (MBO). It says what was studied and what went with larger gains, without claiming cause. Age is a fair caution, but no reason to throw the finding away."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Head office gives a target that must be broken down step by step to the teams. What is the best question to ask first?",
     "kind": "best",
     "options": [
      "Which template shall we use so the pages look alike?",
      "What is fixed here, and what may the level below decide?",
      "How soon can the teams have their numbers on the board?",
      "Which team leader is most likely to object to the number?"
     ],
     "answer": "What is fixed here, and what may the level below decide?",
     "close": "Which team leader is most likely to object to the number?",
     "why": "It sets out where ownership can exist. Knowing who objects helps, but the reason for the objection matters more."
    }
   ],
   "practice": [
    {
     "q": "Company goals have been broken down step by step to the teams. Which signs suggest the teams no longer see them as their own? Select all that apply.",
     "kind": "all",
     "options": [
      "A team asks for help to close a gap",
      "Teams report the number but do not act on it",
      "A missed goal is blamed on whoever set it",
      "A team proposes another way to measure",
      "No team chose any part of its means"
     ],
     "answers": [
      "Teams report the number but do not act on it",
      "A missed goal is blamed on whoever set it",
      "No team chose any part of its means"
     ],
     "why": "Asking for help and proposing a better measure are what owners do."
    },
    {
     "q": "A review of 70 studies on managing by goals (MBO): 68 found productivity gains, more where top management was committed. A colleague says three things. How do you treat each?",
     "kind": "match",
     "pairs": [
      [
       "“Most studies showed gains”",
       "Reported finding"
      ],
      [
       "“Top commitment causes the larger gains”",
       "Not proven by a link alone"
      ],
      [
       "“So OKR, a newer goal method, works”",
       "Not what was studied"
      ]
     ],
     "why": "Keep the finding, the explanation and the leap to another method apart."
    },
    {
     "q": "Group head office imposes a target on a plant that is “not for discussion”. You are going to translate it with the teams. Put the steps in order.",
     "kind": "order",
     "items": [
      "Say which part is fixed and which is open",
      "Compare the open part with neighbouring departments’ goals",
      "Go back and forth on means to resolve the clashes",
      "Report upwards what still cannot be done, with options"
     ],
     "why": "First be honest about the room there is, then look for clashes, then work on the means, and bring back what does not fit."
    }
   ],
   "situation": {
    "scene": "A regional manager at a grid operator has cascaded eight targets to each maintenance team, with the method prescribed for every one. Six months later the figures arrive on time, but no team has proposed a single improvement. He asks you: “Why don’t they take ownership?”",
    "ask": "What do you tell him, and what do you propose?",
    "model": "I’d say the teams have nothing of their own to take: the numbers and the methods are all set. I’d propose keeping the direction and one or two targets fixed, moving the rest to figures we only watch, and letting each team choose how to reach its targets. I’d also ask what happened the last time a team said something would not work.",
    "rubric": [
     "Links the lack of ownership to the way the goals were set",
     "Proposes what stays fixed and what the teams may choose",
     "Asks how doubts and gaps are received"
    ],
    "pushback": {
     "lines": [
      "If I let them choose, every team will do it differently.",
      "Head office expects all eight. I can’t just drop six."
     ],
     "model": "Some difference is the point: their work differs. The figures stay comparable if the measure is the same and only the means differ. You don’t need to drop any of the eight: six can be watched, two worked on. Shall we pick those two with one team first, and see what they come up with?",
     "rubric": [
      "Takes comparability and head office seriously",
      "Separates figures to watch from goals to work on",
      "Proposes a small trial with one team"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what you check before cascading a group target into a plant.",
   "terms": [
    {
     "term": "Ownership",
     "def": "People treating a goal as theirs: they act on it and speak up about it."
    },
    {
     "term": "Goal conflict",
     "def": "Two goals where doing better on one makes the other harder."
    },
    {
     "term": "Meta-analysis",
     "def": "A study that pools the results of many studies on the same question."
    }
   ]
  },
  {
   "id": "perf.goals.onepage",
   "gist": "An OGSM puts a plan on one page: an aim in words, goals in numbers, chosen strategies, and measures for each.",
   "title": "What O, G, S and M are",
   "pre": [
    {
     "q": "A page has four headings: Objective, Goals, Strategies and Measures. What belongs under Goals?",
     "options": [
      "A sentence on where the plant wants to stand",
      "Numbers that show whether that was reached",
      "The choices on how the plant will get there",
      "The actions, with names and dates added"
     ],
     "answer": "Numbers that show whether that was reached",
     "why": "The Objective says it in words. The Goals translate those words into numbers you can check."
    }
   ],
   "parts": [
    {
     "id": "letters",
     "title": "Four letters, one page",
     "teach": [
      "OGSM, named in one line in the cascade topic, is a plan on one page. O is the Objective, G the Goals, S the Strategies and M the Measures. Together they answer four questions: what do we want, how will we know, which way do we go, and who does what?",
      "OGSM is a practitioner method, and where it comes from is unclear: accounts name management by objectives, Japanese carmakers and Procter & Gamble. The Dutch authors of Businessplan op 1 A4 (2012) trace it to management by objectives. We found no peer-reviewed study of OGSM itself. Use it as a way of working, not as a proven recipe."
     ],
     "why": [
      "A long plan is rarely reread. One page forces the writers to decide what matters and lets a team see the whole plan at once.",
      "Clients may present OGSM as proven. Knowing what the support is lets you use the page without promising more than you can show."
     ],
     "simpler": [
      "Think of planning a holiday on a single sheet. Where you want to be, how you know you arrived, which route you take, and who books what.",
      "Think of a popular recipe passed around a family. Many cook it and like it, yet nobody has tested it against other recipes."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "words",
     "title": "Words first, then numbers",
     "teach": [
      "The Objective is written in words. It says where you want to stand at the end of a period, ambitious but achievable. Check that the people involved mean the same by each word, such as “reliable”.",
      "Goals are the Objective in numbers: at the end they show whether it was reached. The authors ask for SMART goals, with A for acceptable and R for result-oriented."
     ],
     "why": [
      "Words give direction and can move people. But two readers can each believe they succeeded, so words alone cannot settle whether it happened.",
      "A number with a date makes the discussion short at the end. Without it, any result can be described as progress."
     ],
     "simpler": [
      "Think of wanting a “comfortable house”. One person means warm, another means tidy. Say what you mean before you start buying things.",
      "Think of wanting to get fit. “Fit” is the wish. Running a set distance in a set time by summer tells you whether you got there."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "choose",
     "title": "Strategy means choosing",
     "teach": [
      "A Strategy is a choice about how to reach the Objective and its Goals. The authors advise at most five.\n\nTheir test: if there is no serious alternative, it is not a good strategy. “Deliver good quality” fails, because nobody would choose bad quality. “Stabilise two machines before buying a third” passes."
     ],
     "why": [
      "People, money and time are limited. Naming a route means leaving another one, and that tells a team where not to spend its hours."
     ],
     "simpler": [
      "Think of saving for a trip. “Be sensible with money” rules nothing out. “Cook at home instead of eating out” is a choice you can actually follow or break."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "page",
     "model": {
      "id": "perf.goals.onepage.page",
      "after": 0
     },
     "title": "A filled page",
     "teach": [
      "Measures have two sides. The action plan says who does what by when. The dashboard holds numbers that show on the way whether each Strategy is on course. All four parts must fit on one A4.\n\nThe page below is made up, for a plant that makes metal housings."
     ],
     "why": [
      "Actions alone show that people were busy. A dashboard number beside them shows whether the chosen route is working, while there is still time to change it."
     ],
     "simpler": [
      "Think of losing weight. The plan says who shops and when you walk. The scale and the step counter tell you along the way whether it helps."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example.\n\nObjective: by the end of next year, customers choose us because we deliver what we say we will.\n\nGoals: orders on the promised day from 82% to 92% by December next year. Delivery complaints from 30 to 15 a month by December next year.\n\nStrategy 1: stabilise the two bottleneck machines before buying a third. Strategy 2: give dates only from the real plan.\n\nDashboard for strategy 1: unplanned stop hours per week. For strategy 2: share of promised dates taken from the plan.\n\nAction, strategy 1: the maintenance lead tackles the most frequent fault by March.\n\nAction, strategy 2: the planning lead gives dates only from the plan from 1 February."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “We have an OGSM. Which of these lines did you actually choose?”",
   "recall": [
    {
     "q": "OGSM is a year plan on one page with four parts, one per letter. Which question does the part S answer?",
     "options": [
      "How will we know that we got there?",
      "Which way do we choose to get there?",
      "Who does what, and by which date?",
      "What do we want to reach in the end?"
     ],
     "answer": "Which way do we choose to get there?",
     "why": "O says what we want, G how we know, S which way we go and M who does what."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan on one page starts with the Objective: where the plant wants to go, in words. Which line is best for it?",
     "kind": "best",
     "options": [
      "Deliver 92% of orders on the promised day in December",
      "Be the supplier customers trust to deliver as was agreed",
      "Buy a new machine and train the operators in using it",
      "Carry on with our daily work as well as we can manage"
     ],
     "answer": "Be the supplier customers trust to deliver as was agreed",
     "close": "Deliver 92% of orders on the promised day in December",
     "why": "The Objective states the direction in words. The percentage is useful, but it belongs under Goals."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "On a year plan on one page (OGSM), a Strategy picks the route to the aim. Which line is such a choice?",
     "options": [
      "Make sure that we deliver good quality to our customers",
      "Raise orders on time from 82% to 92% by next December",
      "Win on reliable delivery rather than on the lowest price",
      "Hold the planning meeting on Monday mornings at eight"
     ],
     "answer": "Win on reliable delivery rather than on the lowest price",
     "why": "It picks one route over another that a sensible firm could also take."
    },
    {
     "q": "A year plan on one page (OGSM) has four parts. Match each part to what it holds.",
     "kind": "match",
     "pairs": [
      [
       "Objective",
       "Where we want to stand, in words"
      ],
      [
       "Goals",
       "Figures that prove we got there"
      ],
      [
       "Strategies",
       "The routes we pick over others"
      ],
      [
       "Measures",
       "Who acts when, and what we track"
      ]
     ],
     "why": "Read from top to bottom, the page goes from a wish to work with a name on it."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "On a year plan on one page, “Goals” holds the figures that show whether the aim was reached. Which lines could stand there? Select all that apply.",
     "kind": "all",
     "options": [
      "Scrap from 5% to 3% of parts by December",
      "Start a training course for the operators",
      "Complaints from 30 to 15 a month by June",
      "Be the most reliable plant in the region",
      "Improve delivery as much as we possibly can"
     ],
     "answers": [
      "Scrap from 5% to 3% of parts by December",
      "Complaints from 30 to 15 a month by June"
     ],
     "why": "A Goal has a number and a date. The others are a direction, an action and a wish."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan lists “work safely” among its chosen routes (Strategies). The authors test each route for a real choice. Why does this one fail?",
     "options": [
      "It has no number, so it cannot be put on the page",
      "Nobody would pick the opposite, so it chooses nothing",
      "Safety is tracked daily, so it does not belong on the page",
      "It is too short to tell the operators what they must do"
     ],
     "answer": "Nobody would pick the opposite, so it chooses nothing",
     "why": "A route picks one thing over another. No sensible firm chooses “work unsafely”, so there is nothing to choose. A route needs no number, and safety may well be on the page if a choice comes with it."
    },
    {
     "q": "OGSM is a year plan on one page: first the aim in words (O), then the figures (G), the chosen routes (S) and the actions (M). Put the lines in that order.",
     "kind": "order",
     "items": [
      "Be the supplier customers trust",
      "Orders on time from 82% to 92% by December",
      "Stabilise two machines before buying a third",
      "Maintenance lead tackles the biggest fault before March"
     ],
     "why": "Direction, proof, route, then who acts."
    }
   ],
   "situation": {
    "scene": "A plant manager at a parts maker shows you his page. Objective: “Be number one”. Goals: “Growth” and “Quality”. Under Strategies stand eleven running projects. He asks: “Good page, right?”",
    "ask": "What do you say, and what would you work on first?",
    "model": "I’d say it is a good start to have it on one page, and I’d begin at the top. Number one in what, and for whom? Then we turn that sentence into a few numbers with a date. After that we sort the eleven projects: which routes have we really chosen, and which projects serve none of them?",
    "rubric": [
     "Asks what the words in the Objective mean",
     "Wants Goals as numbers with a date",
     "Separates chosen routes from a list of projects"
    ],
    "pushback": {
     "lines": [
      "All eleven projects matter. I can’t call one of them less important.",
      "Numbers limit us. The ambition is bigger than a percentage."
     ],
     "model": "I understand, each was started for a reason. Choosing a route does not stop the others tomorrow, it shows where your best people go first. And the number doesn’t replace the ambition, it tells us next December whether we got closer. Shall we try it on two projects and see which Goal they move?",
     "rubric": [
      "Acknowledges why the projects and the ambition exist",
      "Explains what choosing and numbers add",
      "Offers a small first step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what the four parts of an OGSM are, with a plant as your example.",
   "terms": [
    {
     "term": "OGSM",
     "def": "A plan on one page: Objective, Goals, Strategies and Measures."
    },
    {
     "term": "Strategy",
     "def": "A chosen route towards the Objective, where another route was possible."
    },
    {
     "term": "Dashboard",
     "def": "In OGSM, the numbers that show whether each Strategy is on course."
    }
   ]
  },
  {
   "id": "perf.goals.ogsmrun",
   "gist": "Build the page from the Objective down, choose few strategies, give each a number and owned actions, then go one level lower.",
   "title": "Filling in an OGSM with a client",
   "pre": [
    {
     "q": "A team is making a year plan on one page and starts by listing all its current projects. What is the main risk?",
     "options": [
      "The page will have too little text to be understood",
      "The plan describes current work instead of the aim",
      "The team will set its goals far too high to reach",
      "The projects cannot be given a budget on one page"
     ],
     "answer": "The plan describes current work instead of the aim",
     "why": "Start from where you want to stand. Then ask which work gets you there."
    }
   ],
   "parts": [
    {
     "id": "goals",
     "title": "From O to G",
     "teach": [
      "Start at the end, not with the list of actions. Take the Objective word by word and ask: how would we see this? “Trusted to deliver” might show in orders on the promised day and in complaints.\n\nAs our advice, keep two to four Goals, each with the level now, the level to reach and a date."
     ],
     "why": [
      "A list of actions describes what people already do. Working back from the aim shows what is missing and what adds nothing."
     ],
     "simpler": [
      "Think of planning a party. If you start with what is in the cupboard, you get a meal of leftovers. Start with what the guests should enjoy."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "strategies",
     "title": "Choose the strategies",
     "teach": [
      "Collect many possible routes first, then choose. The authors set a ceiling of five; we would aim for three.\n\nWrite down what you dropped as well. A “no” list, such as “no third machine this year”, shows the team that a choice was made and saves the argument next month."
     ],
     "why": [
      "A dropped route that was never named tends to return as a side project. Naming it lets people object now, in the room."
     ],
     "simpler": [
      "Think of packing one suitcase. You lay everything on the bed, then decide what stays at home. Saying it out loud stops someone slipping it back in."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "number",
     "title": "A number per strategy",
     "teach": [
      "Give each Strategy at least one dashboard number of its own. Pick one that moves before the Goal does, so you learn early whether the route works. The lesson Finding a leading number in the module Indicators that steer teaches how to choose such leading numbers.\n\nIf no number can be found, the Strategy is probably still too vague."
     ],
     "why": [
      "A Goal such as yearly complaints reacts late. A number close to the Strategy tells you within weeks, when changing course is still cheap."
     ],
     "simpler": [
      "Think of baking. The finished cake tells you too late. The oven temperature tells you now whether things are going as intended."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "actions",
     "title": "The action plan underneath",
     "teach": [
      "Under each Strategy, write the action plan: what, who and by when. We advise one name per action, not a department.\n\nAt each review ask two questions. Is the action done? Did the dashboard number move? Done but no movement means the action or the Strategy needs another look."
     ],
     "why": [
      "A shared action is easy to assume someone else does. Keeping the two questions apart stops a finished to-do list from passing as success."
     ],
     "simpler": [
      "Think of a shared house. “Somebody buys milk” often means no milk. One name and a day, and then a look in the fridge."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "lower",
     "model": {
      "id": "perf.goals.ogsmrun.lower",
      "after": 0
     },
     "title": "One level lower",
     "teach": [
      "A department can take a Strategy from the page above as its own Objective and write its own page. This is the idea behind hoshin kanri, taught in full at level 3 of the cascade topic: the means of one level become the objectives of the next.\n\nLet the department answer back, as in catchball, before the page is fixed."
     ],
     "why": [
      "This keeps a line of sight: each lower page can point to the line above it that it serves. The reply shows what the level above could not see."
     ],
     "simpler": [
      "Think of a family trip. One person’s task is “arrange the travel”. For that person, the task is now the aim, with its own choices and steps."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example, continuing the housing plant.\n\nPlant Strategy 1: stabilise the two bottleneck machines before buying a third.\n\nMaintenance takes it as its Objective: the two machines run when production needs them.\n\nGoal: unplanned stop hours from 14 to 7 a week by September.\n\nStrategy: remove repeat faults rather than speed up repairs.\n\nDashboard: repeat faults per week. Action: the maintenance lead reviews the top fault with operators by March."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “If this action is done and the number stays put, what do we change?”",
   "recall": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan states its aim in words: “a plant where people want to work”. What is the best way to find figures for it?",
     "kind": "best",
     "options": [
      "Copy the figures that another plant in the group has chosen",
      "List the running projects and count how many are finished",
      "Ask how you would see it, then choose a few dated figures",
      "Leave it in words, since a wish like this cannot be counted"
     ],
     "answer": "Ask how you would see it, then choose a few dated figures",
     "close": "Copy the figures that another plant in the group has chosen",
     "why": "Staff leaving and absence are possible signs. Another plant’s figures may answer another aim."
    },
    {
     "q": "A year plan on one page picks the routes to a goal (Strategies). A team has thought of nine good ones and wants them all. What is the best next step?",
     "kind": "best",
     "options": [
      "Keep the nine, with a smaller budget per Strategy",
      "Choose a few and write down which ones are dropped",
      "Merge them into three headings with the nine below",
      "Let the manager pick in private and send the page"
     ],
     "answer": "Choose a few and write down which ones are dropped",
     "close": "Merge them into three headings with the nine below",
     "why": "Headings make the page look shorter while the same work competes for the same hours."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan has chosen the route “prevent repeat faults”. Which figure tells you soonest whether that route works?",
     "options": [
      "Yearly complaints from customers",
      "Faults that return within a week",
      "Maintenance budget spent this year",
      "Number of meetings about the faults"
     ],
     "answer": "Faults that return within a week",
     "why": "It sits close to the Strategy and moves early. Meetings and spend show activity, not effect."
    },
    {
     "q": "A year plan lists a few actions under a chosen route. All are done, but the figure for that route has not moved. What is the best response?",
     "kind": "best",
     "options": [
      "Report the route as completed, since the list is done",
      "Add more actions of the same kind to push harder",
      "Ask why, and then change the actions or the route",
      "Replace the number with one that did move this month"
     ],
     "answer": "Ask why, and then change the actions or the route",
     "close": "Add more actions of the same kind to push harder",
     "why": "Done actions without an effect are information about the route. More of the same assumes the route is right."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A plant has its year plan on one page, with chosen routes. The maintenance department makes a page like it too. How does it connect to the plant’s page?",
     "options": [
      "Maintenance copies the plant’s goals word for word",
      "Maintenance turns a route chosen by the plant into its own aim",
      "Maintenance writes its page first and the plant adds it up",
      "The two pages stay separate and meet in the yearly budget"
     ],
     "answer": "Maintenance turns a route chosen by the plant into its own aim",
     "why": "The route the plant chose becomes the aim for maintenance, with its own figures and routes. So maintenance works on what the plant needs. Copying gives maintenance nothing of its own, and adding up pages only works once a link exists."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan on one page holds numerical goals (Goals). What must be stated with such a goal before you can use it? Select all that apply.",
     "kind": "all",
     "options": [
      "The last meeting’s minutes",
      "The level as it is today",
      "The running projects",
      "The level you want to reach",
      "The date it should be met"
     ],
     "answers": [
      "The level as it is today",
      "The level you want to reach",
      "The date it should be met"
     ],
     "why": "Start, end and date let anyone check it later."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A year plan also names what the firm deliberately will not do this year, the “no” list. Which entry is clearest?",
     "options": [
      "We will not waste money this year",
      "We will not add a night shift this year",
      "We will not forget about our customers",
      "We will not accept poor work from anyone"
     ],
     "answer": "We will not add a night shift this year",
     "why": "It rules out a route someone might well have proposed."
    },
    {
     "q": "A warehouse puts its year plan on one page with four parts: Objective (aim in words), Goals (figures), Strategies (routes) and Measures (actions and tracking). Where does each line belong?",
     "kind": "match",
     "pairs": [
      [
       "Orders leave complete on the first try",
       "Objective"
      ],
      [
       "Picking errors from 3% to 1% by June",
       "Goals"
      ],
      [
       "Fix the locations before adding scanners",
       "Strategies"
      ],
      [
       "Lena relabels aisle 4 by 15 March",
       "Measures"
      ]
     ],
     "why": "Direction, proof, route, then a named action."
    }
   ],
   "situation": {
    "scene": "You run an OGSM session with the service manager of a grid operator. After an hour there is an Objective and, under it, fourteen actions written straight down. There are no Goals and no Strategies. The manager says: “We’re nearly done.”",
    "ask": "How do you take the session further?",
    "model": "I’d say the actions are useful material, and park them on the side. Then we read the Objective and ask how we would see it in a few figures with dates. Next we group the actions by the route they follow, name the routes we choose and those we drop, give each chosen route a number, and put only the actions that serve it back.",
    "rubric": [
     "Keeps the actions as material and goes back to Goals",
     "Makes the team choose and drop routes",
     "Gives each Strategy a number and owned actions"
    ],
    "pushback": {
     "lines": [
      "This is going backwards. We know what has to be done.",
      "My team will never agree on dropping actions."
     ],
     "model": "You likely do know a lot of it, and nothing gets thrown away. The step back shows which actions move your aim and which only fill the week. Your team need not agree on every action, first on two or three routes. Shall we spend twenty minutes on the Goals and look again?",
     "rubric": [
      "Respects what the manager and team already know",
      "Gives a practical reason for the step back",
      "Proposes a bounded next step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you get from an Objective to actions with a client.",
   "terms": [
    {
     "term": "Action plan",
     "def": "The actions with what, who and by when, in OGSM under each Strategy."
    },
    {
     "term": "Leading number",
     "def": "A number that moves before the Goal does, so you can still change course."
    },
    {
     "term": "“No” list",
     "def": "The routes a team deliberately decided not to take."
    }
   ]
  },
  {
   "id": "perf.goals.ogsmfit",
   "gist": "Pick the page by the question the client has, then test its goals for clarity, acceptance, ability and feedback.",
   "title": "Does an OGSM fit here?",
   "pre": [
    {
     "q": "A team has one stubborn fault and nobody knows the cause. You pick a sheet to start with. Which helps most?",
     "options": [
      "An OGSM (year plan), to set the direction for the team’s year",
      "A strategy map, a diagram that links the firm’s aims together",
      "An A3, a single sheet to work through that one problem in steps",
      "A KPI board, to show the daily number of faults"
     ],
     "answer": "An A3, a single sheet to work through that one problem in steps",
     "why": "With an unknown cause, the first job is to find it. A plan of strategies would be guessing."
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Three one-pagers",
     "teach": [
      "An OGSM answers: what do we choose, and who does what? A strategy map (Kaplan and Norton, 2004) answers: how do our aims lead to one another, from people and process, via customers, up to money? The lesson Strategy maps and testing the links in the module Indicators that steer teaches the strategy map. A problem-solving A3 takes one problem: current state, target, causes, countermeasures, plan and follow-up.",
      "The X-matrix from the cascade topic is a fourth form. It links long-term and yearly objectives, priorities, figures and owners on one sheet, which suits a plant that already cascades across several departments."
     ],
     "why": [
      "Each page is built around a different question. Using one for another leaves that question unanswered, however neat the sheet looks.",
      "The extra links are useful when departments depend on each other. For one small team they are mostly boxes to fill."
     ],
     "simpler": [
      "Think of three kinds of paper at home: a plan for the year, a drawing of how things hang together, and a note for fixing the leaking tap.",
      "Think of a family calendar with every person in a column. It helps a busy household and is heavy for someone living alone."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "which",
     "model": {
      "id": "perf.goals.ogsmfit.which",
      "after": 0
     },
     "title": "Which for which client",
     "teach": [
      "Our rule of thumb, not a research finding. A team or unit that must choose a direction for the year: OGSM. A management team that disagrees about what drives what: a strategy map first. One problem with an unknown cause: an A3.\n\nSize alone does not decide. A team of 50 may need one A3, and a business unit an OGSM."
     ],
     "why": [
      "The question the client is stuck on tells you where the work is. A familiar template chosen out of habit can hide that the real disagreement is elsewhere."
     ],
     "simpler": [
      "Think of a visit to a doctor. The treatment follows the complaint, not the size of the patient or whatever was used last week."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "test",
     "title": "Test the page",
     "teach": [
      "Goal-setting research (Locke and Latham, 2002) finds that specific, difficult goals help when there is commitment and people are able and get feedback. So ask of each Goal: is it clear, do its people accept it, can they reach it, do they see progress?\n\nFor each Strategy: does a number move before the Goal does? Note that this research tested goals, not OGSM pages."
     ],
     "why": [
      "A page can be complete in form and still fail on these points. They are where the evidence is stronger than for the page itself."
     ],
     "simpler": [
      "Think of checking a bike before a trip. The frame may look fine, so you test the brakes, tyres and lights, the parts you know can fail."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "kpis",
     "title": "OGSM next to the KPIs",
     "teach": [
      "The page is for what must change. The daily KPIs, such as safety or quality, keep running on their own boards. As our advice, do not copy the whole board onto the page.\n\nA figure belongs on the page if a chosen Strategy is meant to move it. A Strategy with a new, unknown method may need a learning goal first, as in level 3 of the first topic."
     ],
     "why": [
      "A page filled with every routine figure no longer shows the choices. Readers cannot tell what deserves extra hours."
     ],
     "simpler": [
      "Think of a to-do list for the month. You do not write “eat” and “sleep” on it, though both matter every day."
     ],
     "example": {
      "kind": "faded",
      "text": "A management team at a grid operator wants an OGSM for next year. In the first talk, the operations head says faster repairs will win customer trust. The finance head says fewer outages will, and that repair speed only costs money. Both want their own line on the page.",
      "ask": "What do you propose before anyone writes the page?",
      "reveal": "The disagreement is about what causes what. Draw the assumed links together, as in a strategy map, and look at what your own data says about each link. Then choose the Strategies on the OGSM, and write down which assumption each one rests on, so a review can test it."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Which question are you stuck on? That decides which page we use.”",
   "recall": [
    {
     "q": "Managers disagree on whether staff training really leads to fewer complaints. Which sheet is best for finding out?",
     "kind": "best",
     "options": [
      "An action plan, so the training gets a date and a name",
      "A strategy map, a diagram of what leads to what, to test",
      "An OGSM (year plan), with both views as separate routes",
      "A KPI board, to show the training hours weekly"
     ],
     "answer": "A strategy map, a diagram of what leads to what, to test",
     "close": "An OGSM (year plan), with both views as separate routes",
     "why": "The open question is cause and effect. Listing both views on a plan leaves the argument where it was."
    },
    {
     "q": "A department of 50 asks for an OGSM, a year plan on one page. Its real trouble is one defect that keeps returning. What is the best advice?",
     "kind": "best",
     "options": [
      "“With 50 people an OGSM is the right size, so let’s fill it in.”",
      "“Work that defect through on an A3, whatever your headcount.”",
      "“Split into small teams and let them write their own OGSMs.”",
      "“Draw a strategy map first, since the department is large.”"
     ],
     "answer": "“Work that defect through on an A3, whatever your headcount.”",
     "close": "“With 50 people an OGSM is the right size, so let’s fill it in.”",
     "why": "The kind of question picks the page. Headcount alone does not."
    },
    {
     "q": "A year plan has clear numerical goals and actions, but the team had no say and thinks the goals are absurd. Which condition for a goal to work is missing?",
     "options": [
      "Specific wording of the goals",
      "Acceptance of the goal by the team",
      "A deadline for the actions",
      "A second number on the dashboard"
     ],
     "answer": "Acceptance of the goal by the team",
     "why": "Difficult goals help when people are committed to them. A clear number that nobody accepts does not give that."
    },
    {
     "q": "A packing department chose “pack right the first time” as a route in its year plan. Which figure belongs with that route on the page?",
     "options": [
      "The safety and quality figures the team already tracks",
      "The count of damaged boxes this route aims to bring down",
      "The figures that head office has ever asked this team for",
      "Whichever figure has looked the best over the last quarter"
     ],
     "answer": "The count of damaged boxes this route aims to bring down",
     "why": "The page shows the change you chose. Routine figures stay on their boards."
    }
   ],
   "practice": [
    {
     "q": "A client comes with a question and you pick the sheet to start with. Match each question to the sheet that fits.",
     "kind": "match",
     "pairs": [
      [
       "“What do we go for next year?”",
       "OGSM (year plan on one page)"
      ],
      [
       "“Does skill really drive our margin?”",
       "Strategy map (what leads to what)"
      ],
      [
       "“Why does this seal keep failing?”",
       "A3 (work out one problem)"
      ],
      [
       "“Do all departments’ priorities line up?”",
       "X-matrix (goals across departments)"
      ]
     ],
     "why": "Direction, cause between aims, one problem, and alignment across departments."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team gets a hard numerical goal. Which things that you observe make it more likely to work, according to research? Select all that apply.",
     "kind": "all",
     "options": [
      "The team was heard before the goal was set",
      "There are as many goals as ways to reach them",
      "The crew has the tools and training for it",
      "The page is printed in the official house colours",
      "A weekly figure shows them how far they are"
     ],
     "answers": [
      "The team was heard before the goal was set",
      "The crew has the tools and training for it",
      "A weekly figure shows them how far they are"
     ],
     "why": "Commitment, ability and feedback come from the research. Layout and equal counts do not."
    },
    {
     "q": "A year plan picks a route that asks a team to use a method that is new to everyone. What is the best first numerical goal?",
     "kind": "best",
     "options": [
      "A hard output figure from the first week on",
      "Find out by June which way of working works",
      "No goal until the method is fully known",
      "The same figure as an experienced team has"
     ],
     "answer": "Find out by June which way of working works",
     "close": "No goal until the method is fully known",
     "why": "For a new task a goal to learn helps more than a goal on the outcome. It still has a date and a result you can check. An experienced team’s figure assumes a method this team does not have yet."
    }
   ],
   "situation": {
    "scene": "A business unit director at a parts maker says: “Every team writes an OGSM by the end of the month.” One of them, a toolroom of six people, spends its year on repair jobs that arrive unplanned. Its leader asks you what to put on the page.",
    "ask": "What do you advise the toolroom leader and the director?",
    "model": "I’d ask the leader what the toolroom wants to change this year. If that is one stubborn problem, an A3 serves better and can hang under a line on the unit’s page. If it is mainly keeping up with repairs, a few daily figures are enough. I’d take that to the director as an offer: the toolroom shows its link to the unit’s page in one line.",
    "rubric": [
     "Asks what the team wants to change before picking a page",
     "Offers a fitting alternative to a full OGSM",
     "Keeps a visible link to the director’s page"
    ],
    "pushback": {
     "lines": [
      "The director wants the same format everywhere. Don’t make me the exception.",
      "An empty page looks as if we have no ambition."
     ],
     "model": "I see why you don’t want to stand out. The director likely wants to see how you contribute, and we can show that: one line from the unit’s page, what you will change, and a figure. That is not empty. Shall I join you when you show it to him?",
     "rubric": [
      "Takes the worry about standing out seriously",
      "Looks for what the director needs behind the format",
      "Offers concrete support"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when you would use an OGSM and when an A3 or a strategy map.",
   "terms": [
    {
     "term": "A3",
     "def": "One problem on one sheet: state, target, causes, countermeasures, plan, follow-up."
    },
    {
     "term": "Strategy map",
     "def": "A drawing of how objectives are assumed to cause one another."
    },
    {
     "term": "Commitment",
     "def": "People’s resolve to reach a goal; goal-setting research names it as a condition."
    }
   ]
  },
  {
   "id": "perf.goals.ogsmtest",
   "gist": "A neat page can still fail: activities posing as choices, goals without owners, no review, and claims of proof nobody can show.",
   "title": "Where a one-pager fails",
   "pre": [
    {
     "q": "A consultant writes a client’s year plan on one page on their own, and it looks excellent. What is the biggest risk?",
     "options": [
      "The page is too short for head office to approve",
      "The people who must act do not treat it as theirs",
      "The page will be judged on layout instead of content",
      "The aim in words sounds different from what people are used to"
     ],
     "answer": "The people who must act do not treat it as theirs",
     "why": "Goals work better when people are committed to them. A page handed over gives little reason to be."
    }
   ],
   "parts": [
    {
     "id": "activities",
     "title": "Activities posing as strategies",
     "teach": [
      "“Run a training programme” or “introduce the new system” are activities. They say what will be done, not which route was chosen or why.\n\nAsk: what do you expect this to change, and what else could you have done for that? The answer is often the real Strategy, and the activity moves to the action plan."
     ],
     "why": [
      "An activity can be completed while nothing improves. If the page calls it a Strategy, finishing it looks like success and the question of effect is never asked."
     ],
     "simpler": [
      "Think of someone who says the plan is “go to the gym”. What is it for: strength, sleep, meeting people? The answer may point to quite another route."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "owners",
     "title": "Goals nobody owns",
     "teach": [
      "A Goal owned by “the team” or “all departments” has no one who must raise the alarm. As our advice, give each Goal and Strategy one name, with the standing to ask others for help.\n\nWatch who wrote the page. If you wrote it for the client, the named owner may never have accepted it."
     ],
     "why": [
      "An owner without any say over the means can only report. A name helps when that person can actually move something and helped shape the line."
     ],
     "simpler": [
      "Think of a plant in a shared office. Everyone likes it and nobody waters it, until one person says it is theirs and has a watering can."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "rhythm",
     "title": "A page without a rhythm",
     "teach": [
      "A page that is written in January and opened in December is a poster. Agree before you start when the dashboard is reviewed, by whom, and what may change.\n\nThen weigh how a red figure is received. If it brings blame, people can learn to report green. How this review connects to the other meetings is in the lesson A rhythm that keeps running in the module Rhythm and reviews."
     ],
     "why": [
      "Goal-setting research names feedback as a condition. Without a review there is little of it, and the page cannot be corrected while it matters."
     ],
     "simpler": [
      "Think of a sailing route drawn once and never checked at sea. Wind and current push you off, and you find out at the wrong harbour."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "proof",
     "model": {
      "id": "perf.goals.ogsmtest.proof",
      "after": 0
     },
     "title": "Honest about the evidence",
     "teach": [
      "When a client calls OGSM “proven”, ask which study, and say what you know. The Dutch authors themselves call it proven, but we found no peer-reviewed study of OGSM. Many users make it popular, not proven.\n\nParts of it have better support: research on specific goals with commitment and feedback. That supports those habits, not the page as a whole."
     ],
     "why": [
      "A promise you cannot back comes back to you when results lag. An honest answer keeps room to change the page without anyone losing face."
     ],
     "simpler": [
      "Think of a lunchbox sold as making children smarter. Good food may help, but that does not show that this particular box does anything."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "questions",
     "title": "Questions that test a page",
     "teach": [
      "What did you choose not to do? Who owns each Goal, and did they help write it? Which figure would tell you a Strategy is not working, and what happens then? When did the page last change?\n\nAsk them kindly. You are testing the page together, not grading the people who wrote it."
     ],
     "why": [
      "These questions reach what the layout hides. A page can have every box filled and still have no answer to any of them."
     ],
     "simpler": [
      "Think of looking at a second-hand car. The paint shines, so you ask who drove it, what broke, and when it was last serviced."
     ],
     "example": {
      "kind": "faded",
      "text": "A plant director shows a page an earlier consultant wrote. Strategies: “launch a culture programme” and “implement the planning tool”. Every Goal is owned by “management team”. All boxes are green, and the page has not changed in ten months. The director wants you to roll the format out to all teams.",
      "ask": "What do you do before any roll-out?",
      "reveal": "Test the existing page first with those responsible: what each programme should change, who owns each Goal by name, what a red figure would look like and when the page is reviewed. Say that rolling out now would copy these gaps to every team. Offer to repair one page and run one review before deciding about the rest."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Which figure would make you change this page, and who would say so?”",
   "recall": [
    {
     "q": "A year plan lists, among the routes the firm chose (Strategies), “roll out 5S training”, a course on keeping a tidy workplace. What is the best question?",
     "kind": "best",
     "options": [
      "“How many people will attend the training this year?”",
      "“What should this change, and what other routes exist?”",
      "“Which training firm gives the best price per person?”",
      "“Can the training be finished before the summer break?”"
     ],
     "answer": "“What should this change, and what other routes exist?”",
     "close": "“How many people will attend the training this year?”",
     "why": "It looks for the choice behind the activity. Attendance counts the activity itself."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "On a year plan on one page, every goal has “the management team” as its owner. What is the best advice?",
     "kind": "best",
     "options": [
      "Agree with them who takes each goal and has room to act",
      "Leave it, since managers are jointly responsible anyway",
      "Give all goals to the quality manager, who keeps the page",
      "Add a column showing which meeting will discuss each goal"
     ],
     "answer": "Agree with them who takes each goal and has room to act",
     "close": "Add a column showing which meeting will discuss each goal",
     "why": "With one name you know who acts when the number falls behind, provided that person is allowed to act. A meeting discusses but does not act, and a keeper of the page usually cannot move the goals."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A company’s figure overview has been all green for months while customers complain more. What do you check first?",
     "options": [
      "Whether a red figure can be reported without being blamed",
      "Whether all targets can go up ten percent next year",
      "Whether customers now expect more than they did before",
      "Whether the aim in words can be made more inspiring"
     ],
     "answer": "Whether a red figure can be reported without being blamed",
     "why": "Constant green beside a worsening result suggests the figures or the reporting. Fear of blame is one possible cause to rule out."
    },
    {
     "q": "OGSM is a year plan on one page. A client says: “It is proven, big firms all use it.” What is the best reply?",
     "kind": "best",
     "options": [
      "“Agreed, so we can safely expect better results this year.”",
      "“It is popular; I found no study that tested OGSM itself.”",
      "“It is unproven, so I advise you to drop the whole page.”",
      "“Goal research has proven that the OGSM page works well.”"
     ],
     "answer": "“It is popular; I found no study that tested OGSM itself.”",
     "close": "“It is unproven, so I advise you to drop the whole page.”",
     "why": "It is accurate and leaves the page usable. Lack of a study is not proof that it fails."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A plant’s year plan has been on the wall for a year. Which question best tests whether it still steers decisions?",
     "kind": "best",
     "options": [
      "“Do the boxes on the page have some text in them?”",
      "“Has everyone in the company received a copy by now?”",
      "“What kind of result would make you change a line?”",
      "“Would you say the Objective sounds ambitious enough?”"
     ],
     "answer": "“What kind of result would make you change a line?”",
     "close": "“Would you say the Objective sounds ambitious enough?”",
     "why": "A page that no result could change is not steering anything."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "In a year plan, routes should be choices: this and not that. Which lines are just activities written down as routes? Select all that apply.",
     "kind": "all",
     "options": [
      "Introduce the new planning software",
      "Organise monthly customer visits",
      "Serve fewer clients, but faster",
      "Prevent faults, not speed repairs",
      "Set up a culture programme"
     ],
     "answers": [
      "Introduce the new planning software",
      "Organise monthly customer visits",
      "Set up a culture programme"
     ],
     "why": "The other two name a route and, in the same line, the route left aside."
    },
    {
     "lintOk": "select-all, no single key: the absolute word is in a right answer; the other options are plausible ideas",
     "q": "A team has put its year plan on one page. Which signs show that the page has become a poster that no longer steers anything? Select all that apply.",
     "kind": "all",
     "options": [
      "A figure turned red last week",
      "No review date is agreed",
      "A team asked to drop an action",
      "The lines have never been changed",
      "Owners cannot say their figure"
     ],
     "answers": [
      "No review date is agreed",
      "The lines have never been changed",
      "Owners cannot say their figure"
     ],
     "why": "A red figure and a request to drop an action show the page is in use."
    },
    {
     "q": "A client has a year plan on one page that is full of loose activities and steers nothing. You help to improve it. Put the steps in a sensible order.",
     "kind": "order",
     "items": [
      "Ask what the writers meant to change",
      "Turn activities back into chosen routes",
      "Agree an owner for each line with them",
      "Fix when those owners review the figures"
     ],
     "why": "Intent first, then the choice, then who carries it, then how it is followed."
    }
   ],
   "situation": {
    "scene": "At a grid operator, a director asks you to write the OGSM for her maintenance department: “You know the method. My managers are too busy. I want a draft on my desk that they just sign.”",
    "ask": "How do you respond?",
    "model": "I’d say I can prepare material and run the sessions, but the choices have to be theirs, or they will sign and carry on as before. I’d propose two short sessions with her managers: one on the Objective and Goals, one on Strategies and owners. I bring examples and questions, they decide, and we agree the first review date in the room.",
    "rubric": [
     "Declines to make the choices for the people who must act",
     "Offers a practical way that respects their time",
     "Includes owners and a review rhythm"
    ],
    "pushback": {
     "lines": [
      "I’m paying you to save their time, not to use it.",
      "They have signed plans before. It was never a problem."
     ],
     "model": "That’s fair, their time is scarce and I’ll use as little as I can. I do the preparation; they only make the choices. A signature shows they saw the page. It may be worth asking what changed after the last plan. Would two sessions of ninety minutes be workable?",
     "rubric": [
      "Takes cost and time seriously",
      "Separates signing from owning without accusing anyone",
      "Makes a concrete, limited proposal"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you test a client’s OGSM page and what you say about the evidence.",
   "terms": [
    {
     "term": "Activity",
     "def": "Something you do; on its own it does not say which route you chose or why."
    },
    {
     "term": "Owner",
     "def": "One named person who follows a line, can act on it and raises the alarm."
    },
    {
     "term": "Peer-reviewed study",
     "def": "Research checked by other researchers before a journal publishes it."
    }
   ]
  },
  {
   "id": "perf.goals.okrbasics",
   "gist": "An objective says in words where you want to go; a few key results show in numbers whether you got there.",
   "title": "One objective and three key results",
   "pre": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team writes an OKR. Which of these is a key result?",
     "options": [
      "Become the team that customers trust",
      "A weekly complaint meeting",
      "Repeat visits down from 12% to 8%",
      "A new work instruction for repairs"
     ],
     "answer": "Repeat visits down from 12% to 8%",
     "why": "A key result is an outcome you can measure. “Become the team that customers trust” is an objective; the meeting and the work instruction are tasks."
    }
   ],
   "parts": [
    {
     "id": "pair",
     "title": "Objective and key result",
     "teach": [
      "OKR stands for objectives and key results. The objective says in plain words where you want to go: “Customers can count on our repair visit.” The key results say how you will know, with numbers: repairs finished in one visit from 70% to 85%.\n\nPeople often use about three key results per objective. Google’s guide gives that as its advice."
     ],
     "why": [
      "Words give direction and are easy to remember. Numbers stop everyone from deciding for themselves that it went well."
     ],
     "simpler": [
      "Think of wanting to get fit. That wish is the objective. Walking five kilometres without a rest, and sleeping seven hours, are how you would notice."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "outcome",
     "model": {
      "id": "perf.goals.okrbasics.outcome",
      "after": 0
     },
     "title": "Outcome, not task",
     "teach": [
      "A key result describes what is different, not what you did. “Train all technicians” is a task: you can finish it and nothing changes. “Repairs finished in one visit from 70% to 85%” is an outcome.\n\nThe tasks still matter. They go in the action plan under the key result, and you may swap them when they do not work."
     ],
     "why": [
      "If the task is the goal, the team is done when the task is done. With the outcome as goal, it keeps looking until something changes."
     ],
     "simpler": [
      "Think of a doctor. “Took the pills” is what you did. “Blood pressure is down” is what you wanted. Only the second tells you the treatment works."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "cycle",
     "title": "Usually a quarter",
     "teach": [
      "Many organisations set OKRs for a quarter, three months, and look back at the end: what did we reach, and what do we take into the next one? Google’s guide describes both yearly and quarterly OKRs.\n\nThe cascade topic applies here too: a team’s OKR should show what it does for the goal above."
     ],
     "why": [
      "A year is long to find out that a choice was wrong. Three months is short enough to correct and long enough to move something."
     ],
     "simpler": [
      "Think of a long walk with a few places to check the map. If you only look at the end, a wrong turn costs you the whole day."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "origin",
     "title": "Where it comes from",
     "teach": [
      "The idea builds on Drucker’s management by objectives (MBO). At Intel, Andy Grove worked it into objectives with key results, described in High Output Management (1983). John Doerr learned it at Intel, took it to Google in 1999 and made it widely known with Measure What Matters (2018).",
      "What is it worth? The support for OKR as a package is mainly practitioner books and company accounts. Treat it as a way of working that clients ask for, not as a proven recipe. The research on goals, in the first topic of this module, says more."
     ],
     "why": [
      "Knowing the parent helps: much of what goes well or badly with MBO can happen with OKR too.",
      "A famous user such as Google tells you the method is known. It does not tell you the method caused the success."
     ],
     "simpler": [
      "Think of a family recipe passed on and renamed. Knowing who had it first tells you which mistakes have been made before.",
      "Think of a running shoe worn by a champion. It tells you champions can run in it, not that it will make you faster."
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up team of repair technicians at a grid operator, for one quarter.\n\nObjective: customers can count on our repair visit.\n\nKey result 1: repairs finished in one visit from 70% to 85%.\n\nKey result 2: visits started within the agreed time slot from 80% to 92%.\n\nKey result 3: complaints about repairs from 30 to 20 a month.\n\nAction, not a key result: check the parts in the van each morning."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Is that a result, or just something on your to-do list?”",
   "recall": [
    {
     "q": "What is the role of the key results in an OKR?",
     "hint": "Ask how you would know, after three months, whether it worked.",
     "options": [
      "They list the projects that the team will run this quarter",
      "They tell you, by measuring, if the objective is getting closer",
      "They say in inspiring words where the team will end up",
      "They set out which person is paid for which part of the objective"
     ],
     "answer": "They tell you, by measuring, if the objective is getting closer",
     "why": "The objective gives direction in words; the key results make it checkable."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Under a goal, the measurable result reads “introduce 5S in the warehouse”, a method for a tidy workplace. What is the best improvement?",
     "kind": "best",
     "options": [
      "Add a date by which the 5S training must be complete",
      "“Time to find a part down from 6 to 3 minutes”",
      "“Introduce 5S in the warehouse and in the workshop”",
      "“Score at least 80% on the monthly 5S audit”"
     ],
     "answer": "“Time to find a part down from 6 to 3 minutes”",
     "close": "“Score at least 80% on the monthly 5S audit”",
     "why": "It names what should be different for the work. An audit score shows that 5S is followed, not that it helps."
    },
    {
     "q": "An OKR is a goal in words with a few measurable results. Why do many organisations set them for a quarter rather than only for a year?",
     "options": [
      "So that the key results are small enough to finish in one go",
      "Because an improvement ought to be done within three months",
      "So that a wrong choice shows up early and can be corrected",
      "So that managers can rate their people four times a year"
     ],
     "answer": "So that a wrong choice shows up early and can be corrected",
     "why": "A shorter cycle gives more moments to learn and adjust. It does not promise that the work is finished."
    },
    {
     "q": "A client says: “Google uses OKRs, so they are proven.” What is the best reply?",
     "kind": "best",
     "options": [
      "“True, a company of that size would not use an untested method.”",
      "“It only tells you who uses it, not what made them successful.”",
      "“Google is a software firm, so OKRs cannot work in a factory.”",
      "“OKRs have been disproven, so we had better choose another one.”"
     ],
     "answer": "“It only tells you who uses it, not what made them successful.”",
     "close": "“Google is a software firm, so OKRs cannot work in a factory.”",
     "why": "Use by a successful firm is not a test. Nor is there a reason to say it cannot work elsewhere."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Which of these are key results rather than tasks? Choose all correct answers.",
     "kind": "all",
     "options": [
      "Changeover time from 50 to 30 minutes",
      "Scrap from 4% to 3% of parts",
      "Hold two improvement workshops",
      "Buy a new label printer",
      "Late orders from 40 to 15 a week"
     ],
     "answers": [
      "Changeover time from 50 to 30 minutes",
      "Scrap from 4% to 3% of parts",
      "Late orders from 40 to 15 a week"
     ],
     "why": "The key results say what is different afterwards. Workshops and a printer are things you do or buy."
    },
    {
     "q": "Match each line to its place in an OKR set.",
     "kind": "match",
     "pairs": [
      [
       "“Night shift starts without surprises”",
       "Objective"
      ],
      [
       "“Unplanned stops in the first hour from 9 to 4”",
       "Key result"
      ],
      [
       "“Write a handover checklist”",
       "Action underneath"
      ]
     ],
     "why": "A direction in words, a measured outcome, and something you do to get there."
    },
    {
     "q": "Goals with measurable results (OKRs) were not invented in one go. Put these events in the order in which they happened.",
     "kind": "order",
     "items": [
      "Drucker writes about management by objectives",
      "Grove describes objectives with key results",
      "Doerr brings the approach to Google",
      "Measure What Matters is published"
     ],
     "why": "From 1954, to Intel and the 1983 book, to 1999, to 2018."
    }
   ],
   "situation": {
    "scene": "At a parts manufacturer, the maintenance manager shows you his first OKR. Objective: “Better maintenance.” Key results: “start a lubrication round”, “train two mechanics”, “buy a vibration meter”.",
    "ask": "What do you do with him?",
    "model": "I’d say these are good actions, and ask what should be different when they are done. Perhaps fewer unplanned stops on the two worst machines, or shorter repair times. We take the current level from the fault log, set a level to reach this quarter, and move his three items underneath as actions. The objective can then say for whom: “Production can rely on lines 1 and 2.”",
    "rubric": [
     "Separates the actions from the outcomes without rejecting the actions",
     "Asks what should be different and where the current number comes from",
     "Makes the objective say something a person would recognise"
    ],
    "pushback": {
     "lines": [
      "I can promise the actions. I can’t promise fewer breakdowns.",
      "It’s just a different way of writing my to-do list, isn’t it?"
     ],
     "model": "I understand, a number feels like a promise. That is why we agree what you control, and you may change the actions if the stops do not come down. A to-do list is done when the boxes are ticked; this is done when production notices. Shall we look at last quarter’s fault log together for half an hour?",
     "rubric": [
      "Takes the worry about promising a result seriously",
      "Explains the difference between a list and a result in plain words",
      "Offers a small next step with data"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what an objective and a key result are, with one example from a workshop.",
   "terms": [
    {
     "term": "Objective",
     "def": "Where you want to go; in OGSM and OKR a short statement in words."
    },
    {
     "term": "Key result",
     "def": "A measurable outcome that shows whether the objective is being reached."
    },
    {
     "term": "OKR",
     "def": "Objectives and key results: a few objectives, each with a few measurable results, reviewed in a fixed cycle."
    }
   ]
  },
  {
   "id": "perf.goals.okrwrite",
   "gist": "Write few key results from a baseline to a level, look at them weekly, and score them to learn, not to judge.",
   "title": "Writing a small OKR set",
   "pre": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team wants a key result on late deliveries. Which wording is most useful?",
     "options": [
      "Work much harder on delivering on time",
      "Deliver far fewer orders too late than now",
      "On time from 80% to 90% of orders by 31 March",
      "Hold a weekly meeting about late deliveries"
     ],
     "answer": "On time from 80% to 90% of orders by 31 March",
     "why": "It gives the level now, the level to reach and a date, so anyone can check it."
    }
   ],
   "parts": [
    {
     "id": "rewrite",
     "title": "Rewrite the task list",
     "teach": [
      "First drafts often read like a to-do list. Ask of each line: “And when that is done, what is different?” Keep asking until you reach something you can count or measure.\n\n“Hold toolbox talks” becomes “near misses reported from 2 to 10 a month”. Then check the guard: more reports may be exactly what you want, so say which direction is good."
     ],
     "why": [
      "The question moves attention from effort to effect, and it often shows that nobody had named the effect yet."
     ],
     "simpler": [
      "Think of “clean the garage”. Ask what is different afterwards: the car fits in it. Now you know what to do first and when to stop."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "level",
     "title": "From baseline to level",
     "teach": [
      "Write each key result as: figure, from the level now, to the level you want, by when. The level now is the baseline, taken from recent weeks, not from the best week.\n\nNo data yet? Then the first key result may be to have a baseline: “two weeks of stop times recorded on line 3”. This is our advice; strictly it is a delivery, so replace it as soon as you have the number."
     ],
     "why": [
      "Without a start, nobody can tell how big the step is, or later whether anything moved."
     ],
     "simpler": [
      "Think of losing weight. “Weigh less” says little. You first stand on the scales, then you name a number and a month."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "checkin",
     "title": "The weekly check-in",
     "teach": [
      "A set that is written in January and read in April steers nothing. Agree a short check-in, for example weekly: where is each figure, what did we try, what do we do next, who needs help?\n\nUse the meeting the team already has. How such a meeting gets a fixed agenda and an action list is in the lesson A rhythm that keeps running in the module Rhythm and reviews. The check-in is not a report to the boss: it is where the team changes its actions."
     ],
     "why": [
      "Feedback is one of the conditions under which goals work, as level 2 of the first topic shows. The check-in is where the team gets it."
     ],
     "simpler": [
      "Think of cooking a soup. You taste it on the way, while you can still add something, not only when it is on the table."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "score",
     "model": {
      "id": "perf.goals.okrwrite.score",
      "after": 0
     },
     "title": "Score at the end",
     "teach": [
      "At the end of the quarter you score each key result. Google grades from 0.0 to 1.0, where 1.0 means fully achieved, and its guide says OKRs are not the same as performance evaluation.\n\nOne simple way is ours: how much of the distance from baseline to level did we cover? Then talk about why, and what goes into the next set. The talk is worth more than the score."
     ],
     "why": [
      "A score without a conversation teaches nothing. A score that counts for a rating teaches people to write safer goals."
     ],
     "simpler": [
      "Think of a team looking back at a match. The result takes a second to read; what they change next week comes from the talk."
     ],
     "example": {
      "kind": "worked",
      "text": "A made-up maintenance team. Key result: average repair time on the filling line from 90 to 60 minutes.\n\nAt the end of the quarter it is 70 minutes. The distance to cover was 30 minutes; 20 are covered, so about 0.7.\n\nWhy: the spare parts cabinet at the line helped; the missing drawings did not get done. Next set: drawings first.\n\nWhether 0.7 is good depends on what was agreed beforehand, which is level 3 of this topic."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “And when you have done that, what is different?”",
   "recall": [
    {
     "q": "A key result reads “give all operators the quality training”. Which question best helps you rewrite it?",
     "kind": "best",
     "options": [
      "“Who is going to give the training, and in which week of the quarter?”",
      "“What should be different at work after the training?”",
      "“How many operators have already had the training?”",
      "“Can the training be finished before the quarter ends?”"
     ],
     "answer": "“What should be different at work after the training?”",
     "close": "“How many operators have already had the training?”",
     "why": "It moves from the task to its effect. Counting trained people still measures the task."
    },
    {
     "q": "A team has no figure yet for waiting time at the loading dock. What is the best first step?",
     "kind": "best",
     "options": [
      "Pick a level that sounds right and correct it at the end",
      "Time the waiting for a short period, then set the level",
      "Leave the waiting time out until the company system can measure it",
      "Copy the level that a dock at another site has already set"
     ],
     "answer": "Time the waiting for a short period, then set the level",
     "close": "Copy the level that a dock at another site has already set",
     "why": "A short own measurement gives a usable start. Another site has other trucks, layout and hours."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team has quarterly goals with measurable results and holds a short weekly check-in. What is that check-in mainly for?",
     "hint": "Think of how it differs from a report to the boss.",
     "options": [
      "Reporting to the managers which tasks have been ticked off",
      "Giving the results a final score while they are fresh",
      "Steering: checking the figures and changing course in time",
      "Adding new objectives when the team finds spare hours"
     ],
     "answer": "Steering: checking the figures and changing course in time",
     "why": "It is the moment to steer. A list of ticked tasks says nothing about the figures."
    },
    {
     "q": "At the end of the quarter a team scores each measurable result from 0 to 1. One result gets 0.4. What is the best thing to do with that score?",
     "kind": "best",
     "options": [
      "Put it in the team members’ appraisals as a partial result",
      "Raise the score, since the team clearly worked very hard",
      "Ask what got in the way and use that for the next set",
      "Copy the same key result unchanged into the next quarter"
     ],
     "answer": "Ask what got in the way and use that for the next set",
     "close": "Copy the same key result unchanged into the next quarter",
     "why": "The score is the start of a talk. Repeating the line without asking why repeats the result."
    }
   ],
   "practice": [
    {
     "q": "Match each draft key result to what is wrong with it.",
     "kind": "match",
     "pairs": [
      [
       "“Run three 5S workshops this quarter”",
       "A task, not an outcome"
      ],
      [
       "“Scrap down to 2% by 30 June”",
       "No level now"
      ],
      [
       "“Changeover time from 70 to 45 minutes”",
       "No date"
      ],
      [
       "“Customers much happier with our deliveries”",
       "Not measurable"
      ]
     ],
     "why": "Each line misses at least one part: a figure, the level now, the level to reach or a date."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team with quarterly goals and measurable results holds a short check-in each week. What belongs in it? Select all that apply.",
     "kind": "all",
     "options": [
      "What the team tried last week",
      "A final grade per person",
      "Where the figures stand now",
      "Picking a new objective weekly",
      "Who needs help, and from whom"
     ],
     "answers": [
      "What the team tried last week",
      "Where the figures stand now",
      "Who needs help, and from whom"
     ],
     "why": "The check-in steers the work. Grading people and changing the objective weekly do not."
    },
    {
     "q": "A team sets a goal with measurable results for one quarter (an OKR). Put the steps in order from start to end.",
     "kind": "order",
     "items": [
      "Measure where the figure stands now",
      "Agree the level to reach and a date",
      "Check in and adjust actions",
      "Score and talk about why"
     ],
     "why": "You cannot set a level without a start, and you score only after following it."
    }
   ],
   "situation": {
    "scene": "At a parts manufacturer, a shipping team wrote five objectives with four key results each, on a sheet that lives in a shared folder. The team leader asks you to check the wording.",
    "ask": "What do you advise?",
    "model": "I’d look at the number before the wording. Twenty key results will not be followed in one quarter. I’d ask which one objective would make the biggest difference to the goal above, keep about three key results for it, each from a level now to a level to reach, and put a short weekly check-in in the meeting the team already has. The rest we watch as normal figures.",
    "rubric": [
     "Cuts the set down before polishing the words",
     "Links the choice to the goal above the team",
     "Adds a check-in so that the set is actually used"
    ],
    "pushback": {
     "lines": [
      "But all five objectives are important. We can’t just drop four.",
      "Another meeting? We have enough meetings."
     ],
     "model": "They can all matter, and they stay visible as figures you watch. The OKR is for what you want to change now, and a team has only a few hours a week for that. It needs no new meeting: ten minutes at the start of the Monday one. Shall we try one objective for this quarter and see?",
     "rubric": [
      "Accepts that the other topics matter",
      "Gives a practical reason to choose",
      "Fits the check-in into an existing meeting"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you turn a task list into two or three key results.",
   "terms": [
    {
     "term": "Check-in",
     "def": "A short regular talk on where the key results stand and what to do next."
    },
    {
     "term": "Score",
     "def": "At the end of the cycle, a grade for how far a key result was reached; Google uses 0.0 to 1.0."
    }
   ]
  },
  {
   "id": "perf.goals.okrstretch",
   "gist": "Say beforehand which key results must be met and which are a reach; keep them few and leave the daily figures as KPIs.",
   "title": "Committed or aspirational",
   "pre": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team deliberately sets a goal far above what it can do today, to make itself look for new ways. What should the team agree beforehand?",
     "options": [
      "That the members must reach the full number",
      "That reaching only part of it can be a good outcome",
      "That the number will be lowered in the last month",
      "That the number is also promised to the customer"
     ],
     "answer": "That reaching only part of it can be a good outcome",
     "why": "Without that agreement a reach is read as a promise, and people either give up or play safe."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "model": {
      "id": "perf.goals.okrstretch.kinds",
      "after": 1
     },
     "title": "Two kinds of key results",
     "teach": [
      "Google’s playbook separates two kinds. A committed OKR is one everyone agrees will be achieved: the expected score is 1.0, resources and plans are moved to get there, and a miss must be explained. An aspirational OKR describes a wished-for state with no clear path yet: the playbook expects 0.7 on average, with large spread.\n\nLabel every line. The playbook names mixing them up as a trap.",
      "An aspirational line is a stretch goal. Use what level 3 of the first topic taught: ask about spare room, permission to miss and recent success. If the path is unknown, a learning goal may serve better, such as “find and test three causes of long changeovers”.\n\nThe research there is about stretch and learning goals, not about OKRs. Applying it is our step."
     ],
     "why": [
      "The same number means “we promise” to one person and “we try” to another. The label settles that before the work starts.",
      "A new name does not change what a very hard goal does to people. The conditions still apply."
     ],
     "simpler": [
      "Think of a week’s plan: pick up the children is a promise; finish the whole attic is a hope. Treat both alike and something goes wrong.",
      "Think of a climber. Trying a much harder route makes sense with a rope, time and a good season behind you, not after a fall last week."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "kpi",
     "model": {
      "id": "perf.goals.okrstretch.kpi",
      "after": 0
     },
     "title": "OKRs next to KPIs",
     "teach": [
      "A practical split, and our advice: KPIs keep watch on the work that must keep running; an OKR is for what you want to change. Delivery, safety and quality figures stay on the board whether or not they appear in an OKR.\n\nWhen a KPI drifts and needs a new way of working, it can become a key result for a while. When the new way holds, it goes back to being a KPI. Google’s playbook warns against OKRs that only describe business as usual."
     ],
     "why": [
      "If every daily figure is an OKR, nothing stands out. If a figure drops off the board because it is not in an OKR, it can slide unseen."
     ],
     "simpler": [
      "Think of a car. The dashboard is always on. “Drive to the coast this summer” is a plan you make on top of it, not instead of it."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "whennot",
     "title": "When not to use OKRs",
     "teach": [
      "Say no, or not yet, when the work only needs to stay at its standard: daily management does that. Say not yet when nobody has time or authority to change how the work is done. Deming argued that a stable process keeps giving much the same results until the system changes (level 4 of the first topic goes deeper); a new number alone does not change it.\n\nThis is our judgement from goal research and Deming, not a tested rule about OKRs."
     ],
     "why": [
      "OKRs ask for effort on change. Without room to change anything, the team only gets an extra form to fill in."
     ],
     "simpler": [
      "Think of a bus that keeps arriving late on the same crowded road. Writing a sharper arrival time on the timetable does not clear the road."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "toomany",
     "title": "Too much at once",
     "teach": [
      "Google’s guide says to pick three to five objectives, because more can overstretch teams and spread effort. For one plant team we would start with one or two; that is our advice.\n\nOrdóñez and colleagues (2009) warned that with several goals people tend to focus on one. Count the key results, not only the objectives: three objectives with four each is twelve things to move."
     ],
     "why": [
      "Time and attention are limited. If the team does not choose, each person chooses alone, often the easiest to measure."
     ],
     "simpler": [
      "Think of juggling. Three balls look easy from outside. Hand someone twelve and they drop most and hold on to the one nearest."
     ],
     "example": {
      "kind": "faded",
      "text": "A made-up plastics plant. The moulding team proposes one objective, “changeovers no longer set our planning”, with three key results:\n\n1. Every planned changeover on press 2 done within 45 minutes by 1 April (now 70), needed for a customer contract.\n2. Average changeover on all presses under 10 minutes by the end of the year (now 70). Nobody has seen how.\n3. Scrap stays on the team board as before.",
      "ask": "Which would you label committed, which aspirational, and what would you change?",
      "reveal": "Line 1 is committed: the contract depends on it, so plan people and time, and explain any miss.\n\nLine 2 is aspirational at best. Ask the stretch questions first. If the path is unknown, make it a learning goal: find and test ways to move setup work outside the stop.\n\nLine 3 is not a key result: keep scrap as a KPI that is watched."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “Is this one a promise, or a reach? Say it now, not in April.”",
   "recall": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team has two kinds of quarterly goals: committed (must be met) and aspirational (reach far, partly met is fine). A customer contract depends on one result. How do you best treat it?",
     "kind": "best",
     "options": [
      "As aspirational, so the team feels free to try new things",
      "As committed, with people and time planned in order to meet it",
      "As committed, but accepting that 0.7 would count as met",
      "As a plain KPI, so that it is left out of this quarter’s review"
     ],
     "answer": "As committed, with people and time planned in order to meet it",
     "close": "As committed, but accepting that 0.7 would count as met",
     "why": "A committed line is expected to be met in full. Accepting 0.7 turns it back into a reach."
    },
    {
     "q": "A plant tracks safety figures on the board (KPIs). It also writes OKRs: goals in words with measurable results. What is the best split between the two?",
     "kind": "best",
     "options": [
      "The figures move into the OKRs, so there is one list",
      "Keep watch through KPIs; use OKRs for the change you picked",
      "KPIs are for managers; OKRs are for the teams in the plant",
      "OKRs replace the KPIs that were on target last quarter"
     ],
     "answer": "Keep watch through KPIs; use OKRs for the change you picked",
     "close": "OKRs replace the KPIs that were on target last quarter",
     "why": "A figure on target still needs watching. The split is about keeping standard against changing it."
    },
    {
     "q": "A packing process has been stable for a year. Management adds an OKR with a much higher output, with no time or money to change anything. What is most likely?",
     "options": [
      "Output climbs, since a written objective focuses the operators",
      "Output stays about the same, or the figures start to be bent",
      "Output climbs for a few weeks and then holds at the new level",
      "The team learns a new method during the weekly check-in"
     ],
     "answer": "Output stays about the same, or the figures start to be bent",
     "why": "Without a change in the way of working there is little to move the result, and the pressure may go into the figures."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team has five objectives with four key results each. What is the main risk?",
     "options": [
      "The weekly check-in becomes too short to read them aloud",
      "People focus on a few of them and the others slide away",
      "The score at the end of the quarter cannot be calculated",
      "Management will think that the team is not ambitious enough"
     ],
     "answer": "People focus on a few of them and the others slide away",
     "why": "Twenty results compete for the same hours, so people choose for themselves."
    }
   ],
   "practice": [
    {
     "q": "A team sets quarterly goals. Some must be met (committed), some may reach far (aspirational), and ordinary work you watch with a standing figure. How do you write each case?",
     "kind": "match",
     "pairs": [
      [
       "An auditor requires all lifting gear checked by June",
       "Committed"
      ],
      [
       "A strong team with free time wants to halve lead time",
       "Aspirational"
      ],
      [
       "Daily deliveries that run well",
       "Watch with a standing figure (KPI)"
      ]
     ],
     "why": "A must is committed, a reach needs room, and steady work needs watching."
    },
    {
     "q": "A result is “committed”: it must be met this quarter. Which signs say it is still being treated as an optional stretch? Select all that apply.",
     "kind": "all",
     "options": [
      "It was called committed before the quarter began",
      "No people or time were planned for it",
      "The team reports on it weekly",
      "No other work was moved to make room",
      "Its date passed and nobody replanned",
      "Resources were shifted to get it done"
     ],
     "answers": [
      "No people or time were planned for it",
      "No other work was moved to make room",
      "Its date passed and nobody replanned"
     ],
     "why": "A committed line gets people, time and a new plan when it slips. Without these it is only a hope."
    },
    {
     "q": "A director asks that every team scores 1.0 on every key result. What happens to the bold ones?",
     "options": [
      "Teams stop proposing them and write safe ones now",
      "Teams add more of them to impress the director",
      "They are reached earlier because the bar is clear",
      "They stay as bold, but the scoring changes"
     ],
     "answer": "Teams stop proposing them and write safe ones now",
     "why": "If a miss counts against you, a reach is a risk nobody needs to take."
    }
   ],
   "situation": {
    "scene": "At a grid operator, the operations director wants each maintenance team to set “ambitious OKRs, ten times better thinking”. The teams are short of people and missed last year’s inspection plan.",
    "ask": "What do you tell the director?",
    "model": "I’d say the inspection plan is a must, so it is a committed line with people and time planned, or openly renegotiated. A bold reach asks for spare room, permission to miss and a team that has been doing well, and these teams have little of that now. I’d offer one learning key result on why inspections slip, and come back to a reach once the plan is on track.",
    "rubric": [
     "Separates what must be met from what may be a reach",
     "Uses the conditions for stretch goals on this team’s situation",
     "Offers a concrete alternative and a moment to revisit"
    ],
    "pushback": {
     "lines": [
      "Google sets moonshots. Why should we be timid?",
      "If I let them off now, they’ll never stretch."
     ],
     "model": "Google’s own playbook keeps commitments, expected in full, apart from aspirations. I’m not asking you to lower the bar on inspections; that one stays firm. A reach on top of a missed plan mostly adds pressure. Let’s agree what has to be true before we add one, and look again in three months.",
     "rubric": [
      "Answers with the distinction instead of dismissing ambition",
      "Keeps the committed work firm",
      "Names a condition and a date for trying a reach"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds the difference between a committed and an aspirational key result, and when you would refuse the second.",
   "terms": [
    {
     "term": "Committed OKR",
     "def": "One that everyone agrees will be achieved; Google expects a score of 1.0."
    },
    {
     "term": "Aspirational OKR",
     "def": "A wished-for state with no clear path yet; Google expects 0.7 on average."
    },
    {
     "term": "Business as usual",
     "def": "The normal work that must keep running at its standard."
    }
   ]
  },
  {
   "id": "perf.goals.okrpay",
   "gist": "Keep OKR scores out of the pay formula, watch for ritual, and be open that the evidence for OKR itself is thin.",
   "title": "Linking OKRs to pay",
   "pre": [
    {
     "q": "A firm gives teams measurable results to hit each quarter and pays a bonus on the score. What is the likeliest effect on what teams write down next quarter?",
     "options": [
      "People write bolder ones, hoping for a bigger bonus",
      "People write safer ones that they are sure to reach",
      "People write more of them, to spread their chances",
      "People write the same ones, as pay plays no part"
     ],
     "answer": "People write safer ones that they are sure to reach",
     "why": "When money hangs on the score, the person who sets the goal has a reason to set it low."
    }
   ],
   "parts": [
    {
     "id": "sandbag",
     "model": {
      "id": "perf.goals.okrpay.sandbag",
      "after": 1
     },
     "title": "Aiming low on purpose",
     "teach": [
      "Sandbagging means promising less than you can do, so that you are sure to beat it. When pay follows the score, it pays to sandbag, and to push the number once it is set.\n\nHow people play a number is in the lesson When the number becomes the goal in the module Behaviour and incentives. Goodhart: a figure used for control starts to behave differently. Campbell: the more a figure counts for decisions, the more it invites distortion. Kerr (1975): organisations often reward one thing while hoping for another.",
      "Do not overstate it. In lab work, Schweitzer and colleagues (2004) found more overstating of results by people with an unmet specific goal than by people told to do their best, with and without a money reward, most when they just missed. So taking pay away does not remove gaming. It removes one reason for it."
     ],
     "why": [
      "The person closest to the work knows best what is reachable. A bonus gives that person a reason to keep it quiet.",
      "A goal that is narrowly missed hurts in itself. Money is not the only thing people protect."
     ],
     "simpler": [
      "Think of a child who is paid for every book finished. Soon thin books become very popular, and the thick ones stay on the shelf.",
      "Think of someone with a step counter and a daily goal, with no prize at all. Just before bed a few steps are missing, and the phone gets a good shake."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "doerr",
     "title": "What Doerr says",
     "teach": [
      "Doerr himself argues for keeping OKRs away from pay. His point, as What Matters, the site around his method, sums it up: when goals are tied to compensation, people start playing defence and stop stretching. In a course introduction he says Google’s are not used for bonuses or promotions.\n\nHe does not say results never come up in a review. The line to draw: a score may be input for a talk, not a formula for pay."
     ],
     "why": [
      "A talk can weigh how hard the goal was and what happened on the way. A formula cannot, so it rewards the modest goal."
     ],
     "simpler": [
      "Think of a teacher who sees a bold project that half failed. In a talk that can count in your favour; a fixed points table only sees the half."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "theatre",
     "title": "OKR as theatre",
     "teach": [
      "OKR theatre is when the form is filled in and the work goes on as before. Signs: key results written after the quarter started, or after the result was known; check-ins that read out colours; every line green; nobody can name something that was stopped to make room.\n\nAsk the team what it did differently last week because of its OKR. Silence is an answer. These signs are our checklist, not a tested instrument."
     ],
     "why": [
      "A ritual costs hours and teaches people that goals are for show, which makes the next method harder to start."
     ],
     "simpler": [
      "Think of a gym card shown with pride and never used. The card is real, the training is not. Looking at the card tells you nothing about fitness."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "slim",
     "title": "Slim down or stop",
     "teach": [
      "Before you scrap it, shrink it. Keep one objective where real change is wanted, cut the layers of copied OKRs, drop individual OKRs first, and use a meeting that already exists.\n\nIf the KPIs, the daily board and the yearly breakthroughs already do the job, stopping is a sound choice. Say what replaces the one useful part, a short list of changes, and end it openly. This is practitioner advice."
     ],
     "why": [
      "Each layer of goals adds writing, checking and scoring. That cost is only worth paying where it changes what people do."
     ],
     "simpler": [
      "Think of a shelf of kitchen gadgets. Keep the one you use every week; the rest only takes room and needs cleaning."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "evidence",
     "title": "Honest about evidence",
     "teach": [
      "In our search we found no controlled study showing that OKR raises results. Butler, Zimmermann and Bird, researchers at Microsoft, studied software teams at a large software company with interviews and a survey. Theirs is a descriptive study: they report difficulties, such as setting and tracking goals. Their correlations come from what people reported and do not show what OKR causes.",
      "Goal research does support specific, difficult goals under conditions, as the first topic showed. That support is for goals, not for a brand of method. On pay and OKR we found no study that compares the two set-ups, so say that too: the advice rests on related research and experience."
     ],
     "why": [
      "A description tells you what people run into. Only a comparison can tell you whether the method made the difference.",
      "Clients remember a consultant who promised too much. Saying what is known and what is judgement protects you both."
     ],
     "simpler": [
      "Think of asking gym members how training goes. You learn what they find hard, not whether this gym makes them fitter than another.",
      "Think of a mechanic who says: replacing this part often helps, but I cannot promise it for your car. Then you know where you stand."
     ],
     "example": {
      "kind": "faded",
      "text": "A made-up parts manufacturer. HR proposes: from January, 30% of each team leader’s bonus follows the average OKR score. Teams now score about 0.6 on a mix of firm and bold lines, and the plant manager likes the bold ones.",
      "ask": "What do you expect, and what do you propose instead?",
      "reveal": "Expect bold lines to vanish, scores to rise and discussions about how to count. A higher average would then say little.\n\nPropose: keep the score out of the formula. Base pay decisions on a broader judgement of the role, in which OKR work can be discussed. Where a bonus must hang on figures, that is a pay design question with its own gaming risks; bring in HR and say what the evidence does not tell. What is and is not yours to say about that is in the lesson Having a say when pay is discussed in the module Behaviour and incentives."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “What would you write down if your bonus depended on it?”",
   "recall": [
    {
     "q": "A team sets quarterly goals with measurable results. After complaints about gaming the scores, management removes the bonus on them. Why does that not end all gaming?",
     "options": [
      "Because teams then hide their scores from management",
      "Because missing a goal stings without money too",
      "Because scores cannot be checked once pay is left out",
      "Because people mostly game the results that must be met"
     ],
     "answer": "Because missing a goal stings without money too",
     "why": "Lab work found that people just short of a goal overstate more often, with and without a reward. Pay is one pressure among several."
    },
    {
     "q": "A manager says: “Quarterly goals with a score must never be mentioned in an appraisal talk.” What is the best reply?",
     "kind": "best",
     "options": [
      "“Right, goals do not belong in that talk.”",
      "“Discuss what was done and learned; keep money off the score.”",
      "“They can set pay, if it is the bold ones that count.”",
      "“They can set pay, provided the team writes them itself.”"
     ],
     "answer": "“Discuss what was done and learned; keep money off the score.”",
     "close": "“Right, goals do not belong in that talk.”",
     "why": "What someone did and learned is relevant. The risk is the automatic link between score and money."
    },
    {
     "q": "A team set goals with measurable results (OKRs) each quarter. You look back. What is the best sign that it was only done for show?",
     "kind": "best",
     "options": [
      "A key result ended at 0.5 and the team then openly discussed why",
      "Key results were only written once the figures were known",
      "A team changed its actions halfway through the quarter",
      "An objective was dropped openly when the plan changed"
     ],
     "answer": "Key results were only written once the figures were known",
     "close": "An objective was dropped openly when the plan changed",
     "why": "A goal written after the result steers nothing. The others show a set that is being used."
    },
    {
     "q": "A site runs goals with measurable results (OKRs) on four layers, from plant to employee. The teams call it paperwork. What is the best first move?",
     "kind": "best",
     "options": [
      "Add OKR coaches to the layers to improve how they are worded",
      "Shrink to where real change is wanted, then judge again",
      "Make the check-ins compulsory and report who is absent",
      "Stop goal setting so that the teams can get on with work"
     ],
     "answer": "Shrink to where real change is wanted, then judge again",
     "close": "Add OKR coaches to the layers to improve how they are worded",
     "why": "The load comes from the number of layers. Better wording does not remove it, and goals as such are still useful."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Microsoft researchers interviewed and surveyed software teams about their use of goals with measurable results (OKRs). What can you fairly conclude from it?",
     "options": [
      "It shows that teams using OKRs deliver more than other teams",
      "It describes practice and does not prove an OKR effect",
      "It proves that middle managers are why OKRs tend to fail",
      "It shows that OKRs work in software and not elsewhere"
     ],
     "answer": "It describes practice and does not prove an OKR effect",
     "why": "Interviews and a survey give a picture of practice. Correlations in self-reports do not show a cause."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team gets a bonus that depends on the scores of its quarterly goals. What do you expect? Select all that apply.",
     "kind": "all",
     "options": [
      "Lower levels proposed at the start",
      "More open talk about misses",
      "Arguments about what counts",
      "Fewer bold key results",
      "Teams helping one another more"
     ],
     "answers": [
      "Lower levels proposed at the start",
      "Arguments about what counts",
      "Fewer bold key results"
     ],
     "why": "Money on the score rewards a safe goal and a generous count. It gives no reason to share a miss."
    },
    {
     "q": "A team works with quarterly goals. You hear three remarks. What does each remark tell you about how those goals are going?",
     "kind": "match",
     "pairs": [
      [
       "“Put 80, we did 85 last month anyway.”",
       "Aiming low on purpose"
      ],
      [
       "“All green again, next slide.”",
       "A ritual without steering"
      ],
      [
       "“We stopped the second report, which freed an afternoon.”",
       "The goals are changing the work"
      ]
     ],
     "why": "Listen for how the number was chosen and whether anything is done differently."
    },
    {
     "q": "A client wants to start using goals with measurable results (OKRs) and asks you to confirm that the method is “scientifically proven”. What do you say?",
     "options": [
      "“Yes, because goal setting research covers the method.”",
      "“Parts rest on goal research; the whole is untested.”",
      "“No, research shows that OKR does more harm than good.”",
      "“Yes, large firms that use it have shown that.”"
     ],
     "answer": "“Parts rest on goal research; the whole is untested.”",
     "why": "It separates what is supported from what is not. Saying it is harmful would also go beyond the evidence."
    }
   ],
   "situation": {
    "scene": "The HR manager of a plastics plant wants to tie the yearly bonus to OKR scores, “so that people finally take them seriously”. The plant manager asks what you think.",
    "ask": "What do you advise?",
    "model": "I’d advise against a formula. It gives people a reason to aim low and to argue about the count, and Doerr himself warns against the link. If they are not taken seriously, I’d look at why: too many, no check-in, or no time to act on them. Let the appraisal talk include what someone did and learned. I would add that this rests on related research and experience, not on a test of OKRs.",
    "rubric": [
     "Names the likely effect of the formula on how goals are set",
     "Looks for the real reason OKRs are not taken seriously",
     "Says honestly how strong the basis for the advice is"
    ],
    "pushback": {
     "lines": [
      "Without money on it, nobody will care.",
      "You say yourself it isn’t proven. So why listen to you?"
     ],
     "model": "People care when the goal matters and they can do something about it; let’s check both. You are right that no study settles it. But the risk of low goals and bent figures is well described, and it is hard to reverse once pay depends on it. Could we run two quarters without the link and then look at what changed?",
     "rubric": [
      "Responds to the motivation worry without lecturing",
      "Stays honest about the limits of the evidence",
      "Proposes a reversible next step"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds to an HR manager why you would not tie bonuses to OKR scores, and how sure you are.",
   "terms": [
    {
     "term": "Sandbagging",
     "def": "Promising less than you can do, so that you are sure to reach or beat it."
    },
    {
     "term": "OKR theatre",
     "def": "Filling in and showing OKRs while the work goes on as before."
    },
    {
     "term": "Descriptive study",
     "def": "Research that describes what happens, without a comparison that could show an effect."
    }
   ]
  },
  {
   "id": "perf.goals.wig",
   "gist": "4DX protects one or two important goals from the daily work: a goal, lead measures, a scoreboard and a weekly rhythm.",
   "title": "Four disciplines and the whirlwind",
   "pre": [
    {
     "q": "A team agrees on an important improvement in January. In March nobody has worked on it. What is the most likely reason?",
     "options": [
      "The team did not understand what was agreed",
      "Urgent daily tasks took the time and attention",
      "The improvement was not ambitious enough to interest people",
      "Nobody had been sent on a course about it first"
     ],
     "answer": "Urgent daily tasks took the time and attention",
     "why": "4DX calls that daily work the whirlwind. It is needed, and it easily crowds out anything new."
    }
   ],
   "parts": [
    {
     "id": "whirlwind",
     "title": "The whirlwind",
     "teach": [
      "4DX stands for The 4 Disciplines of Execution, a book by McChesney, Covey and Huling (2012; revised edition 2021, with Walker and Thele). Its starting point is the whirlwind: all the energy a team needs just to keep the work running. The disciplines are not for managing that. They protect one improvement in the middle of it.",
      "The four are: focus on the wildly important, act on the lead measures, keep a compelling scoreboard, and create a cadence of accountability.\n\n4DX is a practitioner method. When this lesson was written we found no independent controlled test of it as a whole."
     ],
     "why": [
      "Urgent work shouts and important work waits. A method that ignores this asks people to do the new thing in time they do not have.",
      "The names help you follow a client who uses them. Knowing the support is mainly practice stops you promising results."
     ],
     "simpler": [
      "Think of a busy household. Cooking and washing never stop. Painting the hall only happens if somebody keeps a fixed time free for it.",
      "Think of a popular exercise programme from a book. Many follow it and like it, which is not the same as having it tested."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "goal",
     "title": "One wildly important goal",
     "teach": [
      "A wildly important goal, WIG for short, is one that needs special attention: daily work alone will not reach it. The authors let a team carry at most two at the same time. Start with one.\n\nA WIG is written “from X to Y by when”: where you are, where you want to be, and the date."
     ],
     "why": [
      "Extra hours are scarce. Spread over eight goals, each gets so little that none visibly moves."
     ],
     "simpler": [
      "Think of a torch with a narrow or a wide beam. The narrow one lights one spot well enough to work there."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "leads",
     "title": "Lead measures, in short",
     "teach": [
      "A lag measure tells whether the goal was reached. By the time you see it, the work behind it is over. A lead measure shows earlier whether you are likely to get there. The authors ask two things of it: it predicts the lag, and the team can influence it.\n\nThe module Indicators that steer teaches leading and lagging in full."
     ],
     "why": [
      "A team cannot work on last month’s result. It can work on something that happens this week, if that really drives the result."
     ],
     "simpler": [
      "Think of saving. The balance in December is the lag. What you set aside each week is the lead: you can still act on it."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "board",
     "model": {
      "id": "perf.goals.wig.board",
      "after": 0
     },
     "title": "Board and rhythm",
     "teach": [
      "The team keeps a scoreboard that shows the lead and lag measures, so it can see at a glance whether it is winning. At least once a week it meets briefly about the WIG only: each member makes a promise and reports on it the next time."
     ],
     "why": [
      "Without a board nobody knows the score. Without a fixed moment the whirlwind takes the week, and the promise is forgotten."
     ],
     "simpler": [
      "Think of a sports club. There is a score everyone can see and a fixed training night, whatever else happens that week."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example, a packing team in a plant that makes kitchen fittings.\n\nWIG: orders shipped complete the first time from 88% to 96% by 30 June.\n\nLead measures: share of boxes counted against the order before closing; shortages reported to the store in the same shift.\n\nScoreboard: the weekly share of complete orders on top, the two lead measures below.\n\nRhythm: Tuesday 7:45, twenty minutes. Sami promises to move the count list next to the taping table by Friday."
     },
     "ask": [
      "r3",
      "c1",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “We agreed this months ago. When were we supposed to do it?”",
   "recall": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "4DX calls a team’s daily work the whirlwind. A bakery starts using it. Which of these belongs to its whirlwind?",
     "options": [
      "A fire that stops the whole bakery for a week or more",
      "Getting today’s orders baked and out of the door",
      "The new ideas the owner brings back from a trade fair in spring",
      "The confusion while the staff learn to use a brand new oven"
     ],
     "answer": "Getting today’s orders baked and out of the door",
     "why": "It is normal work, not a crisis. It is necessary, and it competes with every improvement."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "4DX asks for a “wildly important goal”: the one goal that gets priority over the rest. Which line is best written as one?",
     "kind": "best",
     "options": [
      "Deliver much better than we did last year",
      "Late orders from 40 to 15 a month by 1 October",
      "Hold a delivery meeting on Monday mornings",
      "Keep late orders as low as we possibly can manage"
     ],
     "answer": "Late orders from 40 to 15 a month by 1 October",
     "close": "Keep late orders as low as we possibly can manage",
     "why": "It gives the level now, the level to reach and the date. “As low as we can” has none of the last two."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "What does a lead measure add to a lag measure?",
     "hint": "Think of the moment at which you first see the result.",
     "options": [
      "It proves afterwards that the goal was met",
      "It shows in time something the team can still act on",
      "It replaces the goal as soon as the team has begun working",
      "It sets a tighter target for the same result weekly"
     ],
     "answer": "It shows in time something the team can still act on",
     "why": "The lag says how it ended. The lead comes earlier and should both predict the lag and be within reach."
    },
    {
     "q": "4DX is a method with four disciplines for reaching one goal alongside daily work. Match each discipline to what you would see in a team.",
     "kind": "match",
     "pairs": [
      [
       "Focus",
       "One or two aims above the rest"
      ],
      [
       "Lead measures",
       "Weekly actions that predict success"
      ],
      [
       "Scoreboard",
       "A chart on the wall, read in seconds"
      ],
      [
       "Accountability",
       "People report on their own promises"
      ]
     ],
     "why": "What to reach, what drives it, how you see it and how you keep at it."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "The method 4DX calls a team’s daily work the whirlwind. What does that whirlwind do? Select all that apply.",
     "kind": "all",
     "options": [
      "It is a sign of poor leadership",
      "It asks for attention right now",
      "It disappears once a top goal is set",
      "It keeps the business running",
      "It can push new work aside"
     ],
     "answers": [
      "It asks for attention right now",
      "It keeps the business running",
      "It can push new work aside"
     ],
     "why": "The whirlwind stays. 4DX makes room for one improvement inside it."
    },
    {
     "q": "4DX works with “wildly important goals” (WIGs): top goals that get priority next to daily work. A team wants five. What do the authors say?",
     "options": [
      "Five is fine with a scoreboard per goal",
      "Bring it down to two at the very most",
      "Take five and rotate them, one week at a time",
      "Let team members pick goals of their own"
     ],
     "answer": "Bring it down to two at the very most",
     "why": "Their rule is that no team works on more than two WIGs at the same time."
    },
    {
     "q": "4DX has four disciplines: habits with which a team reaches one goal. Put them in the order of the book.",
     "kind": "order",
     "items": [
      "Focus on the most important goal",
      "Work on the actions that predict that goal",
      "Keep score on a board that motivates",
      "Account to one another every week"
     ],
     "why": "Choose the goal, find what drives it, make the score visible, then keep the rhythm."
    }
   ],
   "situation": {
    "scene": "A department head at a grid operator says: “We have a year plan with twelve priorities. In spring we always find that hardly any of them moved.” She has heard of 4DX and asks whether it helps.",
    "ask": "How do you explain the idea to her?",
    "model": "I’d say the daily work probably takes most of the week, and twelve priorities share what is left. 4DX asks you to pick one or two that will not happen by themselves, and write each as from X to Y by when. Then find what the team can do weekly that moves it, keep the score visible and meet briefly. It is a way of working from practice, not a proven formula.",
    "rubric": [
     "Names the daily work as the competing force",
     "Explains focus, lead measure, scoreboard and rhythm in plain words",
     "Says honestly what kind of support the method has"
    ],
    "pushback": {
     "lines": [
      "All twelve come from the board. I can’t just drop ten.",
      "My people are already stretched. This adds another meeting."
     ],
     "model": "You do not have to drop them. The others stay part of normal work and normal follow-up. This is about where the little extra time goes first. The meeting is short and replaces nothing until you have seen it work. Shall we try one goal with one team for two months?",
     "rubric": [
      "Separates parking from dropping",
      "Takes the workload seriously",
      "Proposes a small, bounded trial"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what the whirlwind is and what the four disciplines ask of a team.",
   "terms": [
    {
     "term": "Whirlwind",
     "def": "The daily work needed to keep the operation running."
    },
    {
     "term": "WIG",
     "def": "Wildly important goal: one that gets special attention, written from X to Y by when."
    },
    {
     "term": "Cadence of accountability",
     "def": "A fixed, frequent meeting where people report on their own promises and make new ones."
    }
   ]
  },
  {
   "id": "perf.goals.wigrun",
   "gist": "Write one goal from X to Y by when, pick two lead measures the team controls, draw a simple board, and meet weekly.",
   "title": "Running 4DX with one team",
   "pre": [
    {
     "q": "A team is starting 4DX: one goal, a few figures and a board. The leader wants to announce them all in one email. What is the main risk?",
     "options": [
      "The email will be too long to read on a phone",
      "The team treats it as the leader’s project, not theirs",
      "The measures will be out of date before the team can begin",
      "The goal counts for less without a formal sign-off"
     ],
     "answer": "The team treats it as the leader’s project, not theirs",
     "why": "People who help choose the measures and draw the board have more reason to act on them."
    }
   ],
   "parts": [
    {
     "id": "write",
     "title": "Write the goal, X to Y",
     "teach": [
      "To find the WIG the authors ask: if everything else stayed as it is, where would a change matter most? Check that the team can do most of it itself and that it serves a goal one level up.\n\nThen write it with a verb: “Raise complete shipments from 88% to 96% by 30 June.” Ambitious, but within the team’s reach."
     ],
     "why": [
      "“What is most important?” gets the answer “everything”. Asking where change matters most forces a comparison."
     ],
     "simpler": [
      "Think of a walking trip. “Get further” is no plan. “From the station to the lake before dark” tells you whether you are on time."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "leads",
     "title": "Choose two lead measures",
     "teach": [
      "List with the team what it could do differently. Test each idea: does it predict the goal, can the team influence it, and is it something that keeps recurring rather than one-off work? Choose one or two, and count them weekly or daily.\n\nHow to find and check a leading number is in the module Indicators that steer, topic Leading and lagging."
     ],
     "why": [
      "A one-off action is finished once and then predicts nothing. A recurring behaviour can be counted and adjusted week after week."
     ],
     "simpler": [
      "Think of keeping a garden green. Buying a hose happens once. Watering three evenings a week is what you can count and keep up."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "scoreboard",
     "model": {
      "id": "perf.goals.wigrun.scoreboard",
      "after": 0
     },
     "title": "A board for the players",
     "teach": [
      "A players’ scoreboard is for the team, not for a report to management. The authors test it with four questions: is it simple, can the team see it easily, does it show lead and lag, and can you tell within about five seconds whether you are winning?\n\nLet the team draw it and name who updates it, and when. A whiteboard is enough."
     ],
     "why": [
      "A board that needs explaining is not looked at. One the team drew itself is more likely to be kept up to date."
     ],
     "simpler": [
      "Think of the scoreboard at a football match. Two numbers and a clock. Nobody needs the trainer’s notebook to know who is ahead."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "session",
     "model": {
      "id": "perf.goals.wigrun.session",
      "after": 0
     },
     "title": "The weekly session",
     "teach": [
      "Hold the WIG session at a fixed time, at least weekly, about the WIG only. The authors keep it to 20 to 30 minutes at most. Three steps: report on last week’s promises, look at the board, and make new ones.\n\nEach person answers: what one or two things can I do this week that will move the board most?"
     ],
     "why": [
      "A promise people choose themselves, said in front of colleagues, is harder to forget than a task handed out."
     ],
     "simpler": [
      "Think of friends who train together. Each says what they will do before next time, and next time everyone asks how it went."
     ],
     "example": {
      "kind": "worked",
      "text": "Made-up example, the packing team again.\n\nReport: “I moved the count list to the taping table. Done.”\n\nBoard: boxes counted up from 60% to 74%. Complete shipments stayed at 89%.\n\nPromise: “Before Thursday I ask the store why hinges run short on the late shift.”\n\nNobody discusses the holiday rota. That belongs in another meeting."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “What exactly are you going to do before next Tuesday?”",
   "recall": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A dispatch team may pick just one improvement goal and hesitates between late trucks and slow paperwork. Which question helps it best to choose?",
     "kind": "best",
     "options": [
      "“Which of those two jobs takes up most of our hours now?”",
      "“If all else stayed put, which fix would customers feel most?”",
      "“Which goal did the warehouse team pick for itself this year?”",
      "“Which of the two can we finish without extra effort?”"
     ],
     "answer": "“If all else stayed put, which fix would customers feel most?”",
     "close": "“Which of those two jobs takes up most of our hours now?”",
     "why": "It looks for impact. Hours spent show where the whirlwind is, not where change matters."
    },
    {
     "q": "A warehouse team wants fewer picking errors. Which is the best lead measure?",
     "kind": "best",
     "options": [
      "Picking errors reported by customers monthly",
      "Share of picks checked by scanning the location",
      "Install new shelf labels before the end of May",
      "Hours of overtime worked in the whole warehouse"
     ],
     "answer": "Share of picks checked by scanning the location",
     "close": "Install new shelf labels before the end of May",
     "why": "Scanning recurs and the pickers control it. New labels are one-off work. Errors reported are the lag."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "Which scoreboard does its job for the team?",
     "options": [
      "A monthly slide deck with the trends of sixty indicators",
      "A wall chart where the team sees at once if it is ahead",
      "A spreadsheet that the leader keeps and mails on request",
      "A list of the open team actions with owners named"
     ],
     "answer": "A wall chart where the team sees at once if it is ahead",
     "why": "Simple, visible, lead and lag together, readable in seconds."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "In a weekly meeting on an improvement goal everyone says what they will do that week. A member says: “I will try to pay more attention to quality.” What is the best response?",
     "kind": "best",
     "options": [
      "“Good, attention is what we need. Next person, please.”",
      "“What will you do by next week that we can check?”",
      "“I will give you a task, that is quicker for both of us.”",
      "“Leave quality out, since the session is about the goal.”"
     ],
     "answer": "“What will you do by next week that we can check?”",
     "close": "“I will give you a task, that is quicker for both of us.”",
     "why": "A promise should be a specific result that moves a lead measure, and still be the member’s own."
    }
   ],
   "practice": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team looks for something to count each week that predicts its goal (a lead measure). Some suggestions are done just once. Which are those? Select all that apply.",
     "kind": "all",
     "options": [
      "Buy a second label scanner",
      "Checks done at shift start",
      "Repaint the floor lines",
      "Share of boxes counted per shift",
      "Write the new checklist"
     ],
     "answers": [
      "Buy a second label scanner",
      "Repaint the floor lines",
      "Write the new checklist"
     ],
     "why": "They can be good promises for a week, but once done there is nothing left to follow."
    },
    {
     "q": "A team holds a short weekly meeting on its one top goal, with a board of figures and a promise per person. Put the three steps in order.",
     "kind": "order",
     "items": [
      "Report on the promises of last week",
      "Look at the board and learn from it",
      "Make new promises for the coming week"
     ],
     "why": "First account, then review, then plan."
    },
    {
     "q": "A team holds a twenty-minute weekly session on its one improvement goal. Halfway through, someone raises a machine that broke this morning. What do you do?",
     "options": [
      "Solve it now, since the whole team is present anyway",
      "Note it for the daily meeting and carry on",
      "End the session and start again the week after",
      "Spend the session on it and catch up next week"
     ],
     "answer": "Note it for the daily meeting and carry on",
     "why": "It matters, and it belongs to the whirlwind. The session stays on the WIG."
    }
   ],
   "situation": {
    "scene": "You coach a maintenance crew at a parts maker. The leader has written the WIG, “fewer breakdowns”, and drawn a board with nine graphs. The crew says nothing. He asks you: “Ready to start next week?”",
    "ask": "What do you change before the start?",
    "model": "I’d say the direction is clear and offer three changes. First the goal: from how many breakdowns to how many, by which date. Then one or two lead measures that the crew picks itself, such as checks done on the worst press. Then a board with just the goal and those measures, drawn by the crew. After that we plan a short weekly session.",
    "rubric": [
     "Turns the wish into from X to Y by when",
     "Brings in the crew to choose measures and draw the board",
     "Cuts the board down to lead and lag"
    ],
    "pushback": {
     "lines": [
      "I spent a weekend on those graphs. They are all relevant.",
      "The crew won’t come up with measures. They wait to be told."
     ],
     "model": "That work is useful: the graphs stay with you for analysis. The crew’s board only has to show whether they are winning. On the measures, give them a short list to choose from and let them change it. Can we spend one half hour with them and see what they pick?",
     "rubric": [
      "Values the work already done",
      "Separates the leader’s analysis from the team’s board",
      "Offers a low first step for involving the crew"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds how you set up 4DX with one team in its first two weeks.",
   "terms": [
    {
     "term": "Players’ scoreboard",
     "def": "A simple board the team keeps itself and can read in seconds."
    },
    {
     "term": "WIG session",
     "def": "A short, frequent meeting about the WIG only: report, review, promise."
    },
    {
     "term": "Promise",
     "def": "A specific thing one person chooses to do this week to move a lead measure."
    }
   ]
  },
  {
   "id": "perf.goals.wigfit",
   "gist": "Use 4DX where a team controls what drives a known goal; lean on tested habits, and check that the lead measure still predicts.",
   "title": "When 4DX fits",
   "pre": [
    {
     "q": "A process keeps making the same fault and nobody knows the cause. A manager still wants to start counting two weekly actions meant to prevent it. What is the main problem?",
     "options": [
      "A fault does not fit the form “from X to Y”",
      "Which actions would help is still a guess",
      "A fault belongs to maintenance, not to a team goal",
      "The goal should first be split over several more teams"
     ],
     "answer": "Which actions would help is still a guess",
     "why": "Without a known cause a lead measure is a guess. Find the cause first, for example with an A3."
    }
   ],
   "parts": [
    {
     "id": "fit",
     "model": {
      "id": "perf.goals.wigfit.fit",
      "after": 0
     },
     "title": "Which team, which goal",
     "teach": [
      "Our advice: 4DX fits when the gap is known, the team has a good idea which actions drive it, and it controls those actions. The authors ask for at least 80 percent control.\n\nIt fits badly when the cause is unknown (start with an A3), when the method is new (a learning goal first) or when another department holds the levers."
     ],
     "why": [
      "A weekly promise only helps if keeping it moves the goal. Otherwise the team works faithfully on the wrong thing."
     ],
     "simpler": [
      "Think of a diet plan. It suits someone who knows what they eat too much of. With an unexplained complaint, you first see a doctor."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "rhythm",
     "title": "Next to the daily rhythm",
     "teach": [
      "Tier meetings, like the daily start in the lesson Ten minutes at the board in the module Rhythm and reviews, handle today’s problems. The WIG session works on one change. Our advice: keep the agendas apart, and attach the session to a moment people already have. If the daily meeting already follows the goal well, add only the weekly promise.",
      "A hoshin breakthrough (cascade topic) is chosen across levels, with catchball. A WIG can be the team’s share of it. The authors also say senior leaders may veto team WIGs but not dictate them."
     ],
     "why": [
      "Mixed into one agenda, today’s trouble tends to win every time. A second copy of the same board only adds work.",
      "Two separate systems with separate goals split the same scarce hours. One line of goals shows the team why its WIG matters."
     ],
     "simpler": [
      "Think of a family that plans a move. The daily shopping talk is one thing, the Sunday half hour about the move another.",
      "Think of a choir preparing one concert. The conductor picks the programme, and each section decides how to practise its part."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "theory",
     "title": "Why the board may work",
     "teach": [
      "Parts of 4DX match tested findings. A review of 138 experiments (Harkin and others, 2016) found that monitoring progress helped people reach goals, more so when it was recorded or made public. Most concerned personal and health goals. Goal-setting research (Locke and Latham, 2002) names feedback and commitment, and finds public commitment strengthens it.",
      "Feedback can also hurt. In a large analysis (Kluger and DeNisi, 1996) over a third of feedback interventions lowered performance, more as attention moved to the person rather than the task.\n\nNone of this tested 4DX as a whole."
     ],
     "why": [
      "These findings tell you which habits to protect when a client trims the method: a visible score, own promises, regular review.",
      "So a board about the work is safer than a ranking of people. It keeps the talk on what to do next."
     ],
     "simpler": [
      "Think of a step counter. Seeing your own count, and telling a friend, may keep you going. That does not prove a particular app works.",
      "Think of a driving lesson. “Brake earlier” helps. “You are a bad driver” turns your mind to yourself instead of the road."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "count",
     "model": {
      "id": "perf.goals.wigfit.count",
      "after": 0
     },
     "title": "When only the count matters",
     "teach": [
      "A lead measure is a bet that this action drives that result. Once it becomes the target, people can raise the count without the effect: rounds ticked off from the desk, checks done in seconds. That is the activity-count trap.\n\nSo read lead and lag side by side, with the delay you expect, and look at the work itself. The lesson Does it really predict? in the module Indicators that steer teaches this check."
     ],
     "why": [
      "A green lead with a flat lag means something is wrong: the action is done poorly, the delay is longer, or the bet was wrong."
     ],
     "simpler": [
      "Think of a pupil who must read twenty pages a night. The pages get turned. Whether anything sank in is another question."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A filling team has the WIG: bottles rejected from 4% to 2% by 1 September. Lead measure: share of hourly checks done. It has stood at 98% for eight weeks. Rejects are still 4%.",
      "ask": "What do you do before the next session?",
      "reveal": "Watch a few checks on the floor: what is looked at, and what happens after a bad result. Compare with where the rejects arise. If the check is skin-deep, improve it. If it is done well and nothing follows, the bet was probably wrong: choose another lead measure and tell the team why."
     },
     "ask": [
      "r3",
      "c2"
     ]
    }
   ],
   "said": "What you hear in projects: “We did all our checks. So why is the number not moving?”",
   "recall": [
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "4DX is a method in which a team takes fixed actions each week to reach one goal. You can help one of four teams with it. Which team does it suit best?",
     "kind": "best",
     "options": [
      "A service desk whose delays depend mostly on a supplier",
      "A crew that knows why setups run long and can change that",
      "A lab that must work out an entirely new test method soon",
      "A line with a fault that no one has been able to explain"
     ],
     "answer": "A crew that knows why setups run long and can change that",
     "close": "A service desk whose delays depend mostly on a supplier",
     "why": "Known drivers and control. The others lack control, a known method or a known cause."
    },
    {
     "q": "A team already meets every day at its board. Now it picks one improvement goal that gets priority. What is the best set-up?",
     "kind": "best",
     "options": [
      "Replace the daily meeting with one long WIG session",
      "Add a short weekly slot for promises, with its own agenda",
      "Discuss the goal daily, when there is time left at the end",
      "Start a second board with the same figures in another room"
     ],
     "answer": "Add a short weekly slot for promises, with its own agenda",
     "close": "Discuss the goal daily, when there is time left at the end",
     "why": "Time “left at the end” rarely exists. A fixed, separate slot protects the WIG without a second system."
    },
    {
     "q": "4DX puts the team’s score on a scoreboard. A client asks what research says about it. What can you fairly say?",
     "options": [
      "Many experiments have shown that 4DX scoreboards raise results",
      "Noting progress helps; 4DX as a whole lacks a controlled test",
      "Feedback helps, so a bigger board will help even more",
      "There is no research on what a scoreboard does"
     ],
     "answer": "Noting progress helps; 4DX as a whole lacks a controlled test",
     "why": "The findings are about monitoring, goals and feedback in general. Some feedback even lowers performance."
    },
    {
     "q": "A team counts each week how often it does a fixed check (the lead measure). The count has been on target for weeks, but complaints (the lag measure) are not falling. What do you look into first?",
     "options": [
      "Whether the target for the action should be set higher",
      "Whether the action is done properly and drives the result",
      "Whether the lag measure can be swapped for an easier one",
      "Whether the team has made enough promises per week"
     ],
     "answer": "Whether the action is done properly and drives the result",
     "why": "Also allow for the delay. A count can be full while the work behind it is thin or beside the point."
    }
   ],
   "practice": [
    {
     "q": "4DX works with weekly actions that the team already knows bring the goal closer. A team wants to use it now for its goal. What argues against it? Select all that apply.",
     "kind": "all",
     "options": [
      "The team already meets daily",
      "The cause of the gap is unknown",
      "The goal has a start level and a date",
      "Another department holds the levers",
      "The way of working it needs is new to everyone"
     ],
     "answers": [
      "The cause of the gap is unknown",
      "Another department holds the levers",
      "The way of working it needs is new to everyone"
     ],
     "why": "A daily meeting and a clear goal help rather than hinder."
    },
    {
     "q": "You introduce 4DX, a method with a weekly slot for one improvement goal. Each team’s situation differs. What fits which situation?",
     "kind": "match",
     "pairs": [
      [
       "The daily meeting already follows the goal well",
       "Set up nothing new, just make a promise each week"
      ],
      [
       "As its big leap the plant wants a much shorter lead time",
       "Each team takes its share as its own goal"
      ],
      [
       "So far leaders write every goal for every crew",
       "Leaders set only the top goal and may say no to a crew’s goal"
      ],
      [
       "The morning meeting keeps running over",
       "A weekly slot of its own for the improvement"
      ]
     ],
     "why": "Use what already works, link to the line above, leave teams their choice and protect the time."
    },
    {
     "q": "A team board shows a red or green dot next to each operator’s name: that person did or did not reach their own count. What is the best advice?",
     "kind": "best",
     "options": [
      "Keep it, since seeing names on a board makes people try harder",
      "Show the team’s measures about the work, without a ranking",
      "Keep the dots and add a weekly prize for the greenest",
      "Take the board away, since visible scores do harm"
     ],
     "answer": "Show the team’s measures about the work, without a ranking",
     "close": "Take the board away, since visible scores do harm",
     "why": "Feedback that points at the person can backfire. A team score about the work keeps the benefit of seeing progress."
    }
   ],
   "situation": {
    "scene": "A plant manager at a parts maker wants 4DX in all eight teams from next month. One of them, the toolroom, gets its work unplanned from breakdowns. Another, the press team, knows that late material causes most of its stops, and material is ordered by purchasing.",
    "ask": "What do you advise?",
    "model": "I’d advise starting with one or two teams that know their drivers and hold them. For the press team the lever sits with purchasing, so either the WIG covers what the presses control, or purchasing joins. The toolroom may be better served by a few daily figures. We check after two months whether lead and lag move together, and then decide on the others.",
    "rubric": [
     "Tests each team on known drivers and control",
     "Offers a different route where 4DX fits badly",
     "Proposes a start small with a check on the result"
    ],
    "pushback": {
     "lines": [
      "One method for everyone. I don’t want eight different systems.",
      "The book has worked at big companies. Why hesitate?"
     ],
     "model": "One shared way of following goals is worth having, and that can stay. It does not mean every team needs a WIG now. The published examples come from the firm that sells the method, so I would rather see it work here first. Which two teams would you pick to show the others?",
     "rubric": [
      "Takes the wish for one system seriously",
      "Is honest about the source of the examples",
      "Moves the talk to a concrete choice"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds when you would use 4DX and what research does and does not support.",
   "terms": [
    {
     "term": "Monitoring progress",
     "def": "Regularly comparing where you are with where you want to be."
    },
    {
     "term": "Public commitment",
     "def": "Saying your intention in front of others."
    },
    {
     "term": "Activity-count trap",
     "def": "The count of actions goes up while the result it should drive does not."
    }
   ]
  },
  {
   "id": "perf.goals.wiglast",
   "gist": "Guard the method against blame, extra goals and a departing consultant, and be open about how thin the independent evidence is.",
   "title": "When the scoreboard turns into blame",
   "pre": [
    {
     "q": "A director starts reading team scoreboards aloud and asking who is to blame for red. What is likely to happen over time?",
     "options": [
      "Teams will set bolder goals to impress the director",
      "Teams learn how to make their board look safe",
      "Teams will meet more often than the method asks",
      "Teams will work harder, and red will slowly turn green"
     ],
     "answer": "Teams learn how to make their board look safe",
     "why": "Easier goals, kinder counting or late updates are all ways to avoid red. The board then stops informing anyone."
    }
   ],
   "parts": [
    {
     "id": "blame",
     "title": "The board as a pillory",
     "teach": [
      "A scoreboard is meant to help a team see whether its bet works. Used to shame, it can invite safe goals and pretty numbers. That is Campbell’s warning (1979; more on that is in the lesson Measuring to learn or to judge in the module Behaviour and incentives): the more a number decides what happens to people, the more it gets bent. Kluger and DeNisi found that feedback works less well the more it turns attention to the person.",
      "For a missed promise, the authors’ own example starts by showing respect, then says how much the person’s part matters to the team, and asks them to catch up next week. Our advice for leaders: ask what got in the way before asking who."
     ],
     "why": [
      "People protect themselves. If red costs them, the organisation loses the early warning it built the board for.",
      "A missed promise is the moment the team learns what honesty costs. Respect first keeps the next report honest."
     ],
     "simpler": [
      "Think of bathroom scales at home. If every gain starts a quarrel, people stop stepping on them, and then nobody knows.",
      "Think of a friend who forgot to bring something. “We were counting on you, can you bring it tomorrow?” works better than a scolding."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "more",
     "title": "Just one more goal",
     "teach": [
      "Leaders keep having good ideas, and each arrives as “also important”. That is how goal creep starts. The authors’ rule is at most two WIGs per team. Ask the leader: which current one does this replace? Or park it until a WIG is reached.\n\nUrgent matters such as a safety problem are dealt with at once, in daily work. They do not need to become a WIG."
     ],
     "why": [
      "Every added goal takes hours from the others. Without a stated swap the team chooses in silence, often for what the boss mentioned last."
     ],
     "simpler": [
      "Think of a suitcase that is already full. Something new goes in only when something else comes out, or the zip gives way."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "after",
     "title": "After the consultant",
     "teach": [
      "A rhythm that you run stops when you leave. The authors want the team’s own leader to lead 4DX, as a lasting process rather than an event.\n\nOur advice for the handover is therefore: let the leader chair from the second week, have a team member update the board, agree who coaches the leader, and set a date to decide whether to go on."
     ],
     "why": [
      "People watch what their own leader spends time on. A session that only happens when the consultant visits reads as optional."
     ],
     "simpler": [
      "Think of teaching a child to cycle. Holding the saddle helps at the start. The lesson has only really worked once you dare to let go."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "proof",
     "title": "Honest about the evidence",
     "teach": [
      "FranklinCovey, which sells 4DX, calls it a set of proven practices that work “successfully every time”, and publishes results from its own clients. Those show what some clients reported, not what would have happened without it, or how many tries failed.\n\nWe found no independent controlled study of 4DX as a whole. Research supports some of its habits, such as monitoring progress and clear goals."
     ],
     "why": [
      "A sceptical manager may ask. An exact answer keeps your credibility, and lets the client treat the start as a trial."
     ],
     "simpler": [
      "Think of a gym that shows before-and-after photos of members. They are real people with real results, but you do not see those who quit."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "buy",
     "title": "Before a client buys it",
     "teach": [
      "Ask before the training is booked. Which one result will not come from daily work? Does the team control what drives it? What stops or waits to free the time? How will leaders react to red? Who keeps the session going in a year? What would make you stop?"
     ],
     "why": [
      "These questions are cheap before the start and awkward after it. A client who cannot answer them yet is not ready for the roll-out."
     ],
     "simpler": [
      "Think of taking in a dog. You ask who walks it on a rainy Tuesday before you go to the shelter, not after."
     ],
     "example": {
      "kind": "faded",
      "text": "Made-up example. A plant has run 4DX for a year. All boards are green, teams carry four or five WIGs, and sessions happen mostly when the site director attends. She asks you to roll it out to a second site.",
      "ask": "What do you do before agreeing?",
      "reveal": "Look first at the lag measures behind the green boards. Ask teams privately what happens to someone who reports red. Cut back to one or two WIGs, and let leaders run their own sessions for some weeks. Say that a roll-out now would copy these habits, and agree what you must see before the second site starts."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "What you hear in projects: “The boards are all green, so why do we still miss the year target?”",
   "recall": [
    {
     "q": "In a weekly team meeting everyone promises what they will do that week. A member reports that their promise was not kept. What is the best first reaction of the leader?",
     "kind": "best",
     "options": [
      "“Who else should have seen to it that this got done this week?”",
      "“Something must have blocked it; what would make this week work?”",
      "“No problem, promises are just a guide.”",
      "“I will note it down for your next performance review.”"
     ],
     "answer": "“Something must have blocked it; what would make this week work?”",
     "close": "“No problem, promises are just a guide.”",
     "why": "It keeps the promise serious without making honesty costly. Waving it away empties the session."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "A team works on two top goals alongside its daily work (WIGs). A director wants to add a third. What is the best thing to say?",
     "kind": "best",
     "options": [
      "“Add it, and lengthen the weekly session to fit it in.”",
      "“Which of the two should make way, or can this wait?”",
      "“The method forbids it, so I cannot help you with that.”",
      "“Give it to half the team, so that no one has three.”"
     ],
     "answer": "“Which of the two should make way, or can this wait?”",
     "close": "“The method forbids it, so I cannot help you with that.”",
     "why": "It hands the leader a real choice and keeps the focus. Quoting a rule ends the talk without solving it."
    },
    {
     "q": "Team leader Nadia holds a short weekly team meeting on one improvement goal. You coach her and leave in June. Which plan gives that meeting the best chance of lasting?",
     "options": [
      "You chair until June and she takes over on your last day",
      "She chairs from week two, you coach, and you both judge in May",
      "The board goes digital, so that reminders reach people by themselves",
      "The site director sits in on the sessions once you have left"
     ],
     "answer": "She chairs from week two, you coach, and you both judge in May",
     "why": "Ownership moves while help is still there. Reminders and visitors do not replace the leader."
    },
    {
     "lintOk": "offtopic false positive: a plausible idea that the lesson words differently",
     "q": "4DX is a method for reaching one improvement goal. A seller’s brochure says: “Proven, look at these results at our clients.” What is the best reply?",
     "kind": "best",
     "options": [
      "“These are the seller’s client cases, not a controlled test.”",
      "“Results like these are made up, so I would ignore them.”",
      "“With that many cases, we can count on the same effect.”",
      "“Proof does not matter so long as the teams like using it.”"
     ],
     "answer": "“These are the seller’s client cases, not a controlled test.”",
     "close": "“Results like these are made up, so I would ignore them.”",
     "why": "The cases may well be true. They do not show what the method caused, or what happened where it failed."
    },
    {
     "q": "A client wants to start 4DX, a method with a weekly meeting on one goal. They say the team’s week is already full. Which question is best to ask first?",
     "kind": "best",
     "options": [
      "“How many measures will the team boards be able to show?”",
      "“Which job will move or stop to make room for the session?”",
      "“Have the managers been to the training on the disciplines?”",
      "“Would you like your teams to start on the same day?”"
     ],
     "answer": "“Which job will move or stop to make room for the session?”",
     "close": "“Would you like your teams to start on the same day?”",
     "why": "The hours come from somewhere. If nothing gives way, the whirlwind decides."
    }
   ],
   "practice": [
    {
     "q": "A team board shows green or red for each goal every week. What suggests that the board is used to blame people? Select all that apply.",
     "kind": "all",
     "options": [
      "Goals are set at what is sure to succeed",
      "A team reports red and explains why",
      "Teams hand in figures only once a bad week is over",
      "A team changes the weekly action that it counts",
      "Nobody asks for help in sessions"
     ],
     "answers": [
      "Goals are set at what is sure to succeed",
      "Teams hand in figures only once a bad week is over",
      "Nobody asks for help in sessions"
     ],
     "why": "Open red and a changed bet show a team that dares to use its board. The other three are signals, not proof: check them."
    },
    {
     "q": "4DX is a method for achieving one improvement alongside the daily work. A client asks whether it is proven to work. What belongs in an honest answer? Select all that apply.",
     "kind": "all",
     "options": [
      "The publisher’s cases settle the matter",
      "Some habits have research behind them",
      "The whole method lacks controlled tests",
      "No study means it cannot work",
      "A small trial at the client says more than a brochure"
     ],
     "answers": [
      "Some habits have research behind them",
      "The whole method lacks controlled tests",
      "A small trial at the client says more than a brochure"
     ],
     "why": "A local trial informs without proving much. Seller cases settle nothing, and a missing study is not proof of failure."
    },
    {
     "q": "You currently chair the weekly team meeting on an improvement goal. A team leader is taking it over from you. Put the steps in a sensible order.",
     "kind": "order",
     "items": [
      "You chair while the team leader watches",
      "The team leader chairs and you give feedback",
      "The team leader chairs without you there",
      "Together you review how it went and decide whether to go on"
     ],
     "why": "Show, coach, let go, then judge."
    }
   ],
   "situation": {
    "scene": "At a grid operator, the operations director tells you: “From Monday I want every team scoreboard in my weekly meeting, ranked from best to worst. That will wake them up.”",
    "ask": "How do you respond?",
    "model": "I’d say I see why you want sight of progress. A ranking compares teams with different goals and starting points, and teams near the bottom may protect themselves with safer goals or late updates. I’d propose that each leader brings what moved, what is stuck and what they need from you. You still see the boards, and you hear problems early.",
    "rubric": [
     "Acknowledges the director’s need to see progress",
     "Explains the likely effect of a ranking without overstating it",
     "Offers an alternative that gives the director information and a role"
    ],
    "pushback": {
     "lines": [
      "A bit of pressure never hurt anyone.",
      "If they have nothing to hide, a ranking is no problem."
     ],
     "model": "Some pressure can help, and a clear goal already gives it. The trouble is where it points: at the work or at saving face. Honest teams with hard goals would look worst. Could we try the other format for six weeks and judge whether you hear more problems?",
     "rubric": [
      "Agrees with what is true in the objection",
      "Names why a ranking can punish the wrong teams",
      "Proposes a trial with something to observe"
     ]
    }
   },
   "sayIt": "Explain in 60 seconds what can go wrong with 4DX over a year and how you would guard against it.",
   "terms": [
    {
     "term": "Goal creep",
     "def": "Goals being added one by one without any being dropped."
    },
    {
     "term": "Controlled study",
     "def": "Research that compares groups with and without something, to see what it caused."
    },
    {
     "term": "Handover",
     "def": "Moving the running of a routine from the consultant to the client’s own people."
    }
   ]
  }
 ]
};
