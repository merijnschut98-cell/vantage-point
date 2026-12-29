// perf.goals (English, draft): topic G1 A goal people reach, four levels: the form of a goal, a target people believe, choosing the kind of goal, what a senior weighs about targets and variation.
// Levels: Basis (smart) teaches the shape of a goal and the four words. Werkkennis (targets) teaches setting a believable target with baseline, range and trigger. Gevorderd (stretch) teaches choosing which kind of goal fits (performance or learning, stretch or not, how many, team or person). Expert (deming) teaches judging whether the system can carry a target and which method goes with it.
export default {
  lessons: [
    {
      id: 'perf.goals.smart',
      gist: 'SMART tests the form of a goal, not whether it is the right goal; write down goal, KPI, target and deadline separately.',
      title: 'SMART goals and their limits',
      pre: [
        {
          q: 'With SMART you write a goal so that you can check later exactly whether it worked. Which of these goals is SMART?',
          options: ['Improve quality on press line 2 this year, together with the whole team', 'Make press line 2 the best line in the group by the end of the year', 'The line leader cuts scrap on press line 2 from 4% to 3% by 30 June', 'Reduce scrap on press line 2 as much as possible, starting this month'],
          answer: 'The line leader cuts scrap on press line 2 from 4% to 3% by 30 June',
          why: 'On 30 June you can check whether it worked, and you know who is working on it. With “improve”, “reduce as far as possible” and “the best line” you can keep arguing afterwards whether the goal was met, because there is no number.',
        },
      ],
      parts: [
        {
          id: 'what',
          model: { id: 'perf.goals.smart.what', after: 0 },
          title: 'What SMART is',
          teach: [
            'SMART comes from a short 1981 article by George Doran in Management Review. His letters: Specific, Measurable, Assignable (someone is named to do it), Realistic and Time-related. Later versions often read Achievable and Relevant instead.\n\nA SMART goal on the floor: “Cut scrap on press line 2 from 4% to 3% of parts made by 30 June; owner: the line leader.”',
          ],
          why: [
            'Doran wanted objectives that can be followed up. Without a number, a name and a date, nobody can say whether it worked.',
          ],
          simpler: [
            'Think of a dentist appointment. “I’ll drop by some time” helps nobody. Only with a day, a time and a name does everyone know what happens and whether you showed up.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'words',
          model: { id: 'perf.goals.smart.words', after: 0 },
          title: 'Four words kept apart',
          teach: [
            'Four words that get mixed up. The goal says what you want and why: fewer customer complaints, lower cost. The KPI is the number that shows it: scrap in %. The target is the level you aim for: 3%. The deadline is when.\n\nOn a plant board, “target” usually means the green line on the chart. Write all four down, or people will argue about which one was agreed.',
          ],
          why: [
            'Each word answers a different question. Mix them up and one person means the direction while another means the number.',
          ],
          simpler: [
            'Think of a bike ride. Getting fit is why you go. The odometer shows how far you get. The distance you want to reach is your aim, and Sunday evening is the latest moment.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'limit',
          title: 'What SMART does not check',
          teach: [
            'The limit of SMART: it checks the form of a goal, not whether it is the right goal. A perfectly SMART goal can push the wrong thing, and “measurable” pulls attention towards what is easy to count. Doran himself wrote that not every objective has to be quantified at every level of management.\n\nAnd “realistic” says nothing about the method. How will you get there? That question returns at level 4 of this topic.',
          ],
          why: [
            'All the letters are about how the goal is written. None of them asks whether the customer gains or how you get there.',
          ],
          simpler: [
            'Think of a spelling checker. A letter can be flawless and still go to the wrong person. SMART looks at the sentence, not at whether you want the right thing.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stronger',
          model: { id: 'perf.goals.smart.stronger', after: 0 },
          title: 'Stronger goals and what goes wrong',
          teach: [
            'Make a SMART goal stronger in three steps. Add the first actions: “by fixing the two biggest defect causes on the Pareto” (a chart of causes ranked from biggest to smallest). Add a guard: a paired indicator, such as output per shift, that must not drop. And say what you won’t do, so the goal doesn’t quietly eat all the team’s time.',
            'What goes wrong: SMART turns into form-filling in the yearly appraisal; goals set in January and forgotten by March; team leaders writing goals they know they will hit.\n\nExperts disagree on whether individual numerical goals belong in appraisals at all; Deming argued against managing by numerical goals, as level 4 explains.\n\nA sharp question: “If we hit this target and nothing else changed, would the customer notice?”',
          ],
          why: [
            'A number alone gives a team nothing to do tomorrow. Actions give the path, and the guard stops something else from quietly getting worse.',
            'Filling in a form costs little and earns a tick. So people pick goals that are safe instead of goals that count.',
          ],
          simpler: [
            'Think of losing weight. Naming a weight is the start. Saying you stop the evening snacks and keep sleeping as you do now makes it a plan that won’t make you unhealthy.',
            'Think of New Year’s resolutions written because someone asked. You choose what will happen anyway, the paper goes in a drawer, and after a few weeks nobody looks at it.',
          ],
          example: {
            kind: 'worked',
            text: 'A team leader on a packaging line writes as his goal: “Improve OEE on line 4.” You rewrite it with him in four steps.\n\nThe KPI and its baseline: OEE (overall equipment effectiveness, the share of planned time that became good packs at full speed), last eight weeks averaging 58%. The target and deadline: 63% as a four-week average by the end of September. The owner: the team leader. The method: halve the changeover time on the labeller, the largest loss on the downtime list.\n\nThe guard next to the OEE target: the share of packs rejected at the checkweigher must not rise. The final line on the board reads: “OEE line 4 from 58% to 63% by end of September, by halving labeller changeovers; rejects must not rise. Owner: Joris.”',
            split: 'The guard next to',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “That’s SMART, fine. But how are we going to get there?”',
      recall: [
        {
          q: 'In SMART the A now often stands for “achievable”. Doran, who came up with SMART in 1981, meant something else. He wanted to prevent a goal from being left undone because nobody feels responsible. What did his A stand for?',
          hint: 'Read again what he wanted to prevent.',
          options: ['Achievable: it can be reached with effort', 'Agreed: the team has signed off on it', 'Ambitious: it stretches the team a little', 'Assignable: someone is named to do it'],
          answer: 'Assignable: someone is named to do it',
          why: 'If there is a name next to a goal, everyone knows who will work on it. “Achievable” and “ambitious” are about how hard it is, and even a goal the team agrees with can be left undone. Those meanings came later.',
        },
        {
          q: 'A factory writes down: “Line 3 makes 10% more parts by 1 July, and the team leader arranges it.” That goal is SMART: clear, measurable and with a name and a date. What do you still need to check?',
          options: ['Whether the goal is also written in money or hours', 'Whether the goal runs long enough, such as a full year', 'Whether the factory can sell those extra parts', 'Whether there is software to count the parts on line 3'],
          answer: 'Whether the factory can sell those extra parts',
          why: 'SMART looks at how you write a goal, not at whether it is any use to you. If nobody wants to buy those extra parts, they sit in the warehouse and cost money. So first ask why you want something, and make it SMART afterwards. “10% more complaints by 1 July” is perfectly SMART too.',
        },
        {
          q: 'Scrap on a press line is 4.0% of parts made. The target is 3.0% by the end of June. The line makes 50,000 parts a month. How many fewer scrapped parts per month does reaching the target mean?',
          number: 500,
          tolerance: 1,
          unit: 'parts per month',
          hint: 'Take the difference between the two scrap percentages and apply it to the monthly volume.',
          why: '4.0% − 3.0% = 1 percentage point; 1% × 50,000 = 500 fewer scrapped parts per month.',
        },
        {
          q: 'A team has a SMART target: scrap from 4% to 2% by 1 July. Everyone nods, but nothing changes. What is still missing?',
          options: ['A second deadline halfway through the period', 'A stricter rule about who owns the target', 'The first actions that will move the number', 'A sharper number, so the team really stretches'],
          answer: 'The first actions that will move the number',
          why: 'A target says where you want to end up, but not what will be different on Monday. Without actions, everyone just carries on and the same number comes out. A sharper number or an extra deadline adds pressure, but still doesn’t say how to do it.',
        },
      ],
      practice: [
        {
          q: 'Which of these belong to Doran’s original SMART? Choose all correct answers.',
          kind: 'all',
          options: ['Measurable', 'Assignable', 'Ambitious', 'Time-related', 'Approved by the team'],
          answers: ['Measurable', 'Assignable', 'Time-related'],
          why: 'Doran’s letters are specific, measurable, assignable, realistic and time-related. Ambition and agreement are not among them.',
        },
        {
          q: 'A warehouse wants to deliver faster. Match each word to the right line.',
          kind: 'match',
          pairs: [
            ['Goal', 'Fewer customers waiting for their order'],
            ['KPI', 'Share of orders that leave the same day'],
            ['Target', '95% of orders'],
            ['Deadline', 'Before 1 October'],
          ],
          why: 'The goal says why, the KPI is the number, the target is the level and the deadline is the moment.',
        },
        {
          q: 'A team leader writes only “Fewer missed logbook entries” as a goal. Put the steps to make it a strong goal in a logical order.',
          kind: 'order',
          items: ['Choose the number and measure today’s level', 'Add the target, the date and the owner', 'Add the first actions', 'Decide what those actions must not make worse'],
          why: 'Without a number and a baseline you cannot pick a level. Only when you know where to go do you pick the actions and what must not get worse.',
        },
      ],
      situation: {
        scene: 'At a metal parts plant, HR has asked every team leader to write five SMART goals for the year. One shift leader shows you his: attend four training days, hold a team meeting every week, fill in the shift log every day, do two safety walks a month, and read the new work instructions. All are SMART, and he will hit every one.',
        ask: 'What do you say to him?',
        model: 'I’d say they are neatly SMART, but they describe activities, not results. Then ask: what would you want to be different on your shift a year from now? Say he answers fewer stops at the start of the shift. We turn that into one result goal with a baseline, a target, a date and the first actions, and keep two of his activity goals as the method.',
        rubric: [
          'Acknowledges that the goals meet the form',
          'Points out that they describe activities, not results',
          'Helps him write one result goal with method and baseline',
        ],
        pushback: {
          lines: [
            'HR asked for SMART goals, and these are SMART. Why make it harder for myself?',
            'If I put a result in there and miss it, it’s in my appraisal.',
          ],
          model: 'You’re right, they meet the form HR asked for. But they won’t tell you or your manager whether your shift got better. One result goal makes your year visible. And we set it from your own baseline with a range, so a normal bad week doesn’t count against you. Shall we look at your start-of-shift data together tomorrow?',
          rubric: [
            'Acknowledges the HR request and his worry about the appraisal',
            'Restates the value of one result goal',
            'Offers a fair target based on his data and a concrete next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what SMART checks and what it doesn’t, with one goal from a production floor.',
      terms: [
        { term: 'SMART', def: 'Doran’s five criteria (1981) for a well-written goal: it is clear, you can measure it, someone owns it, it can be reached and it has a date.' },
        { term: 'Assignable', def: 'The A in Doran’s original SMART: a named person is responsible for the goal.' },
        { term: 'Goal', def: 'What you want to achieve and why, such as fewer customer complaints. In OGSM, the Goals are the Objective in numbers.' },
        { term: 'Target', def: 'The level of a KPI you aim for by a set date, often shown as the green line on a board.' },
      ],
    },
    {
      id: 'perf.goals.targets',
      gist: 'A hard, specific goal works only if people accept it, can do it and get feedback; base it on data, with a range.',
      title: 'Targets people believe',
      pre: [
        {
          q: 'A team finishes 78% of its jobs on time. The team leader wants it to go better and is looking for a target. Which target usually works best, according to research?',
          options: ['“Do your best”, because a number puts people under pressure', '79%, because they will surely make it and that builds trust', '85%: hard but feasible, and the team stands behind it', '99%, because the higher the target, the harder people work'],
          answer: '85%: hard but feasible, and the team stands behind it',
          why: 'With “do your best” nobody knows when it is good enough, and you reach 79% without changing anything. At 99% people often give up, because it feels out of reach. A clear and difficult target that the team supports makes people look for what can be better.',
        },
      ],
      parts: [
        {
          id: 'works',
          model: { id: 'perf.goals.targets.works', after: 1 },
          title: 'Specific and difficult',
          teach: [
            'Goal-setting theory, built by Edwin Locke and Gary Latham from some 400 studies (summed up in their 2002 review), finds that specific, difficult goals lead to better performance than “do your best”.\n\nThat holds as long as three things are in place: goal acceptance (people agree the goal is worth it and possible), the skills to do it, and feedback on progress. A target nobody believes is not a target, it’s a wish.',
            'Make it too hard and two things happen. People give up once the goal feels out of reach.\n\nAnd unmet goals can push people to cut corners: in experiments by Schweitzer, Ordóñez and Douma (2004), people who fell short of a specific goal, especially those who came close, overstated their results more often than people told to do their best. So a hard goal needs a believable path, not only pressure.',
          ],
          why: [
            'A vague goal lets everyone decide for themselves when it is enough. A clear, hard level focuses attention and effort.',
            'A goal out of reach leaves people two ways out: stop trying, or make the result look better than it is.',
          ],
          simpler: [
            'Think of running. “Run as fast as you can” lets you feel done early. A time that is just hard, that you believe in and follow on your watch, pulls you further.',
            'Think of a high jump bar far above anything someone ever cleared. One walks away, another counts a touched bar as a success. A reachable bar with training keeps people honestly busy.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'baseline',
          model: { id: 'perf.goals.targets.baseline', after: 0 },
          title: 'Start from the baseline',
          teach: [
            'Base a target on data, not on last year plus ten percent. Start from the baseline: the current level, measured over recent weeks. Then look at the spread: which weeks were best, and what made them work?\n\nA target close to the best weeks you have actually achieved is believable. A target beyond anything you’ve ever seen needs a changed method behind it. Say what changes.',
          ],
          why: [
            'Last year plus a percentage says nothing about what the work can do. A team’s own weeks show what has already worked once.',
          ],
          simpler: [
            'Think of your commute. You look at what it took lately and what your fastest trips were. A time close to your fastest trip is possible; much faster needs another route.',
          ],
          example: {
            kind: 'worked',
            text: 'A parts manufacturer. Scrap (parts thrown away because they are out of spec) on one machining cell, in % of parts made, over the last eight weeks: 4.1, 3.6, 5.2, 3.9, 4.4, 3.3, 4.8, 3.7. The average is about 4.1%. Management wants a target of 1% from next month.\n\nStep 1: compare with the data. 1% is far below any week ever seen, so nobody will believe it.\n\nStep 2: find out what was different on the machining cell in the best weeks (3.3 and 3.6% scrap). The tool was replaced on time then. Do that every week from now on, with a first target of 3.0 to 4.0%, aiming for 3.5. Look again after eight weeks. A week above 5% is the trigger to look into it.\n\nStep 3: keep the ambition visible. Finding the cause of the biggest defect could make 1% realistic later.',
            split: 'Step 2: find out what',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'range',
          model: { id: 'perf.goals.targets.range', after: 0 },
          title: 'Range and action line',
          teach: [
            'Use a target range, because results vary from week to week. “Between 83 and 87%, aiming for 85” lets a team tell a normal week from a real change. A single point turns every normal dip into a failure.\n\nSeparate the target (where we want to be) from the action line (trigger): the level at which we stop and look for a cause, such as any week below 80%. To choose that line, see the lesson Where do you set the action line? in the module Variation and decisions.',
          ],
          why: [
            'No two weeks are alike. A band with a separate lower limit tells you when to leave things alone and when to act.',
          ],
          simpler: [
            'Think of the heating at home. You want it roughly comfortable and a small difference is fine. Only when it gets properly cold do you look for what is wrong with the boiler.',
          ],
          ask: ['r1', 'c2'],
        },
        {
          id: 'team',
          title: 'Bring in the team',
          teach: [
            'Involve the people who have to hit it: what is realistic in three months, and what would have to change to get more? People defend targets they helped set. You still own the ambition: if their proposal is below their own best weeks, ask why.\n\nA sharp question: “What would we have to change to make our best week a normal week?”',
          ],
          why: [
            'The people doing the work know what gets in the way. And a target they helped shape feels like their own.',
          ],
          simpler: [
            'Think of planning a holiday together. Whoever helped choose works harder to make it happen. You still make sure it doesn’t turn into a week in the back garden.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “Your best weeks were at 86. What would we need to change to make that a normal week?”',
      recall: [
        {
          q: 'You give a team a difficult target. According to the researchers Locke and Latham, people only work better because of it when three things are in place. Which three?',
          options: ['There is a big bonus, a tight deadline and a clear goal', 'They support it, are able to do it and see how far they are', 'HR, the works council and the board have approved it', 'There is a range, a trigger for action and an owner'],
          answer: 'They support it, are able to do it and see how far they are',
          why: 'If they do not want it, they will not try. If they are not able to, trying does not help. And if they cannot see how it is going, they do not know whether to change anything. A bonus or signature solves none of those three.',
        },
        {
          q: 'You agree a target with a team: 83 to 87% of the jobs on time each week. Why is a range like this more useful than exactly 85%?',
          hint: 'Think of what a number does when nothing about the work changes.',
          options: ['So normal variation isn’t read as failure or success', 'Because a range is easier to reach than a single point', 'So the team can choose its own number inside it from week to week', 'Because a single point can’t be measured precisely enough'],
          answer: 'So normal variation isn’t read as failure or success',
          why: 'A week of 84% and a week of 86% may have been worked equally well. With a single target of 85% one week is then wrong and the other right. With a range you react only when the number really falls outside it.',
        },
        {
          q: 'A team’s on-time completion (the share of its jobs finished by the planned date) over its last 10 weeks was, week by week: 78, 81, 84, 79, 86, 80, 83, 85, 82 and 82%. What is the average over those 10 weeks, in %?',
          number: 82,
          tolerance: 0.1,
          unit: '%',
          hint: 'Add up the ten weekly values, then divide by the number of weeks.',
          why: 'The ten values add up to 820; 820 / 10 = 82%.',
        },
        {
          q: 'Over the last ten weeks a team finished 78 to 86% of its work on time, 82% on average. In the best weeks the material was ready a day early. The team will now do that each week. Which target for next quarter can you defend best?',
          options: ['95%', 'Between 83 and 87%, aiming for 85%', '“Do your best”', 'Equal to the current average, 82%'],
          answer: 'Between 83 and 87%, aiming for 85%',
          why: 'The team will work each week as it did in its best weeks, so 85% is believable. Without that change it would simply be about 82% again. 95% has never been reached, not even with the material on time. And with “do your best” nobody knows when it is good enough.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team gets a hard goal. Which things need to be in place for it to work? Choose all correct answers.',
          kind: 'all',
          options: ['A bonus is attached to it', 'The team finds the goal possible and worth it', 'The team has the skills the work needs', 'The board announces it in person', 'The team sees along the way where it stands'],
          answers: ['The team finds the goal possible and worth it', 'The team has the skills the work needs', 'The team sees along the way where it stands'],
          why: 'Acceptance, skills and feedback are the conditions. A bonus or an announcement does not replace them.',
        },
        {
          q: 'A customer service desk wants a target for the time it takes to handle a call. Put the steps in a logical order.',
          kind: 'order',
          items: ['Measure today’s level over recent weeks', 'Find the best weeks and what made them different', 'Agree an upper and lower limit with the team', 'Agree when to review it'],
          why: 'First the starting point, then what has proved possible, then the target with the team, then check whether it works.',
        },
        {
          q: 'A team agrees its goal as a range, for example 83 to 87% on time. Match each term to what it does.',
          kind: 'match',
          pairs: [
            ['Baseline', 'Shows where you stand now'],
            ['Target range', 'Stops a normal week counting as a failure'],
            ['Action line', 'Says when you stop and look for a cause'],
            ['Aim', 'Gives the direction inside the range'],
          ],
          why: 'Without a baseline you cannot tell if things improve. The range absorbs ordinary variation and the aim keeps the direction. The action line says when waiting is over; confuse it with the aim and you step in at every weak week.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the sponsor (the manager who owns the improvement programme) tells the planning team: “Zero late jobs by June.” Today about 18% of jobs start later than planned, and the best week this year was 11%. The planning lead looks at you after the meeting and sighs.',
        ask: 'What do you propose to the sponsor?',
        model: 'I’d tell the sponsor I share the ambition, but zero by June is below anything the team has ever done, so they won’t believe it. I’d propose a range for June of 10 to 14% late, aiming for 12, close to their best week, with a review every month. And I’d name what has to change for a bigger step, like a readiness check two days before the start, so the next target can be lower.',
        rubric: [
          'Supports the ambition while showing the target is beyond anything achieved',
          'Proposes a range based on the team’s own best weeks',
          'Names the change in method needed for a bigger step',
        ],
        pushback: {
          lines: [
            'If I say 12%, they’ll relax. People need a stretch, otherwise nothing moves.',
            'The board already heard “zero”. I can’t come back with something softer.',
          ],
          model: 'I agree they need a stretch: 12% means a week close to their best becomes a normal week, which is a real step. A target they think is impossible usually gets ignored or gamed. You can keep zero as the direction and tell the board the June milestone and what we change to get there. Shall I draft that one slide for you before Thursday?',
          rubric: [
            'Acknowledges the need for a stretch and the board’s expectation',
            'Restates why a believable target moves more than an impossible one',
            'Offers a concrete way to present it to the board',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how to set a target a team believes in, using their own data.',
      terms: [
        { term: 'Goal-setting theory', def: 'Locke and Latham’s finding that specific, difficult goals beat “do your best”, given acceptance, skills and feedback.' },
        { term: 'Goal acceptance', def: 'People agreeing that a target is worth pursuing and possible; needed for a hard goal to work.' },
        { term: 'Baseline', def: 'The current level of a number, measured over recent weeks, before anything changes.' },
        { term: 'Target range', def: 'A band with an aim in the middle, so normal variation isn’t read as success or failure.' },
        { term: 'Action line', def: 'The agreed value at which someone does something, separate from the target.' },
      ],
    },
    {
      id: 'perf.goals.stretch',
      gist: 'Fit the kind of goal to the task: learning goals for new work, stretch only with spare room, few goals, team goals for shared work.',
      title: 'Which kind of goal?',
      pre: [
        {
          q: 'A team gets a new machine nobody knows yet. Which goal usually fits best in the first weeks?',
          options: ['Reach the old machine’s output as fast as possible', 'Find three ways to make the changeovers reliable', 'Hit the experienced line’s hourly target from day one', 'No goal yet, until the crew knows the machine'],
          answer: 'Find three ways to make the changeovers reliable',
          why: 'When nobody yet knows how to do it, a goal to learn helps more than a goal on the outcome.',
        },
      ],
      parts: [
        {
          id: 'learning',
          model: { id: 'perf.goals.stretch.learning', after: 1 },
          title: 'Performance or learning goal',
          teach: [
            'A performance goal names the outcome: 40 orders an hour. A learning goal names what you want to find out: find three ways to shorten the searching in the warehouse.\n\nSeijts and Latham (2005) advise a learning goal when the task is new or complex and the approach is still unknown. A hard outcome goal then makes people try all sorts of things in a hurry.',
            'This is how you choose. If the team knows how to do the work and it is about effort and attention, a performance goal fits. If the team first has to work out how, a learning goal fits. Agree when you switch, for example once the best approach has been chosen.',
          ],
          why: [
            'Attention is limited. Whoever watches the end number while the approach is unknown has little room left to discover what works.',
            'The goal has to match what the team still lacks: knowledge of the approach, or effort to keep up a known one.',
          ],
          simpler: [
            'Think of learning to cook. Told to serve a course you never made within half an hour, you panic. “Try out how to stop the sauce splitting” teaches you something.',
            'Think of driving. If you know the road, you can watch your arrival time. The first time in a strange city, you first work out how the traffic runs.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'fit',
          model: { id: 'perf.goals.stretch.fit', after: 1 },
          title: 'When a stretch goal fits',
          teach: [
            'A stretch goal lies far beyond anything ever achieved, such as halving lead time when nobody knows how. Sitkin and colleagues (2011) described a paradox: organisations with recent success and spare people and money can best carry such a goal, yet choose it least. Struggling organisations reach for it most and run the most risk.',
            'So ask three things before you support a stretch goal. Are there free people, time and money? May the team experiment and miss along the way? And has it gone well enough lately to carry that? If any answer is no, propose an ordinary goal or a learning goal.',
          ],
          why: [
            'A leap needs trying and failing, and that costs capacity. An organisation in trouble lacks it and then loses sight of the daily work too.',
            'Without reserves and permission to miss, the goal becomes pressure only, and pressure does not change the way of working.',
          ],
          simpler: [
            'Think of a big renovation. Someone with savings and time can manage it. Someone already overdrawn often starts one hoping to be rescued, and ends up with a house without a kitchen.',
            'Think of a new walker who wants a mountain route. First you ask whether he is rested, has a spare day and may turn back. Without that, a smaller walk is wiser.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'many',
          title: 'Too many goals at once',
          teach: [
            'Every goal asks for attention. Ordóñez and colleagues (2009) point out that people with many goals choose which one to serve, often the one that is easiest to count. In one experiment with a hard quantity goal and a hard quality goal, people let quality slip.\n\nPut a team’s goals side by side and look for the pairs that pull against each other. Choose what comes first, turn the rest into a floor, or drop it.',
          ],
          why: [
            'Hours and attention are limited. Without a chosen order, each person picks for themselves, and every shift does something else.',
          ],
          simpler: [
            'Think of juggling. With a few balls you keep everything in the air. With a whole basket you hold on to a few and drop the rest, without really choosing which.',
          ],
          ask: ['r2'],
        },
        {
          id: 'team',
          model: { id: 'perf.goals.stretch.team', after: 0 },
          title: 'Team or individual',
          teach: [
            'If the result depends on working together, a team goal fits. Individual goals can then mean someone saves their own number at a colleague’s expense. In research on group goals (Kleingeld and colleagues, 2011), personal goals aimed at one’s own result hurt the group result, while personal goals aimed at one’s contribution to the group helped.\n\nFor work someone does alone, an individual goal is fine. Then check that it does not work against the team goal.',
          ],
          why: [
            'A personal number rewards what shows inside your own piece. Helping someone else falls outside it and then disappears.',
          ],
          simpler: [
            'Think of a rowing boat. If every rower chases their own stroke rate, the boat goes in circles. One shared time over the course makes everyone watch each other.',
          ],
          example: {
            kind: 'faded',
            text: 'A maintenance crew of six technicians gets a new work order system. Management wants 25% more closed orders from the first month, with a personal target for each technician. Some jobs are done by two technicians together. The crew has a backlog and no spare hours.',
            ask: 'What kind of goal do you propose, and why not management’s proposal?',
            reveal: 'The way of working is new, so start with a learning goal: work out how to record orders well and quickly. There is no reserve, so no stretch goal. Part of the work is shared, so one goal for the crew rather than one per technician. Agree when you move to a performance goal, and which quality must not drop meanwhile.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “Do they already know how to do it, or do they still have to work that out?”',
      recall: [
        {
          kind: 'best',
          q: 'A planning team is moving to new software. The manager wants more orders per person from week one. What is the best proposal?',
          options: ['The same target as before, so the bar doesn’t drop', 'First a learning goal: find how best to plan with it', 'A higher target, so people learn the software fast', 'No goal and no agreement until the numbers rise by themselves'],
          answer: 'First a learning goal: find how best to plan with it',
          close: 'The same target as before, so the bar doesn’t drop',
          why: 'The approach is still unknown, so learn first. The old target looks safe, but it pulls attention to the number before anyone knows how.',
        },
        {
          q: 'A stretch goal lies so far above today’s level that you do not know how to reach it. According to researchers, which organisation can best carry such a goal?',
          options: ['One that did well lately and has slack to spare', 'One that is losing money and needs a quick turnaround', 'One where the departments are already fully booked', 'One that has just seen a series of projects fail'],
          answer: 'One that did well lately and has slack to spare',
          why: 'It can try and miss without falling over. Organisations in trouble reach for stretch goals more often, and that is the paradox.',
        },
        {
          q: 'A team leader has nine goals for his crew. What is the most likely result?',
          options: ['The goals get equal attention, because they are on the same board', 'People pick a few goals and let the rest slide', 'The crew works harder, because there is more to reach', 'Quality rises, because more gets checked'],
          answer: 'People pick a few goals and let the rest slide',
          why: 'Attention is limited. Without a chosen priority, everyone decides alone, often for what is easiest to count.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Four order pickers help each other with heavy orders. Each gets a personal target for lines per hour. What is the biggest risk?',
          options: ['The numbers can no longer be measured per day', 'Nobody helps the others with heavy orders', 'The fastest picker loses heart because others lag', 'Lines per hour stop showing who works hardest'],
          answer: 'Nobody helps the others with heavy orders',
          why: 'Helping costs you your own lines. For work that depends on each other, a team goal fits better.',
        },
      ],
      practice: [
        {
          q: 'A manager wants to give four teams a goal, but not every kind fits everywhere. Match each situation to the kind of goal that fits best.',
          kind: 'match',
          pairs: [
            ['The team knows the work well, but attention is slipping', 'Performance goal (on the outcome)'],
            ['The team gets a new task and does not know the approach', 'Learning goal (find ways)'],
            ['The team has time and people to spare for trying', 'Stretch goal (far above today)'],
            ['The members depend on each other for their work', 'Team goal (together)'],
          ],
          why: 'With known work people know how, so a number on the outcome helps. With an unknown approach you must find it first. Reaching far above today needs room to miss. And people who depend on each other help less when each has a goal of their own.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A manager wants to give a team a goal far above what it can do today, a stretch goal. Which facts speak for doing so? Select all that apply.',
          kind: 'all',
          options: ['Two people can be freed one day a week', 'The goal is already on a poster in the hall', 'The team may try things and miss without blame', 'Results were solid over the past year', 'There is a bonus for the fastest person'],
          answers: ['Two people can be freed one day a week', 'The team may try things and miss without blame', 'Results were solid over the past year'],
          why: 'Reserves, room to learn and a solid base decide whether a leap is possible. Posters and bonuses do not change that.',
        },
      ],
      situation: {
        scene: 'A regional manager at a grid operator wants the fault crews to halve the time to repair within a year. Last year they already missed their ordinary target, the crews are understaffed and nobody knows how halving could work.',
        ask: 'What do you advise the regional manager?',
        model: 'I’d say I understand why he wants a leap, but the conditions are missing: no reserve, no known approach and a hard year behind them. I’d keep halving as the direction and propose a learning goal for the coming quarter: find out where the repair time goes, with a small group and freed hours. Then we set a performance goal on what proves possible.',
        rubric: [
          'Names the missing conditions for a stretch goal',
          'Proposes a learning goal while the approach is unknown',
          'Asks for room and says when a performance goal follows',
        ],
        pushback: {
          lines: [
            'Precisely because it’s going badly, we have to think big.',
            'Finding out is not a goal. I want a number I can report.',
          ],
          model: 'Think big, and halving stays the direction. But your crews have no room to fail right now. You will have something to report: within six weeks the three biggest time sinks, with numbers, and then a target that fits them. Can we free two people one day a week for that?',
          rubric: [
            'Takes the ambition seriously',
            'Explains why room and an approach come first',
            'Offers something concrete to report and asks for resources',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when you choose a learning goal and when a performance goal, with an example.',
      terms: [
        { term: 'Performance goal', def: 'A goal on the outcome, such as a count or a percentage.' },
        { term: 'Learning goal', def: 'A goal to work out how the job can be done, such as finding a number of ways that work.' },
        { term: 'Stretch goal', def: 'A target far beyond anything achieved so far; it needs resources and room to learn.' },
        { term: 'Team goal', def: 'A goal a group reaches together, suited to work that depends on each other.' },
      ],
    },
    {
      id: 'perf.goals.deming',
      gist: 'A goal without a method changes the pressure, not the result: in a stable process the system decides the outcome.',
      title: 'Targets and variation: Deming’s challenge',
      pre: [
        {
          q: 'A supervisor gives his operators a target: 2 percent scrap at most. It has been around 4 percent for a year, in all shifts, because of play in an old machine. What would quality thinker Deming have advised him?',
          options: ['“Set the target at 3 percent, then it is achievable.”', '“Take the target away and have the machine repaired.”', '“Link the target to a bonus, then it comes alive.”', '“Discuss the target daily, then it will drop by itself.”'],
          answer: '“Take the target away and have the machine repaired.”',
          why: 'The operators can do nothing about the play, so a target only adds pressure. Then people start to rush or shift the figures. A more achievable target does not change the machine either. Deming kept asking: by what method? In his 14 points he wanted to abolish numerical targets on the floor.',
        },
      ],
      parts: [
        {
          id: 'system',
          model: { id: 'perf.goals.deming.system', after: 1 },
          title: 'Point 11 and the system',
          teach: [
            'W. Edwards Deming, the statistician who taught quality in Japan after the war, listed 14 points for management in Out of the Crisis (1986). Point 11: eliminate quotas on the floor, and eliminate management by objective, managing by numerical goals; substitute leadership.\n\nHis reasoning: in a stable process, one whose results vary only around a steady average, the system sets the result. A target without a method changes the pressure, not the result. His question was: by what method?',
            'The arithmetic behind it: in a stable process about half the weeks fall below the average, by nature. Set the target at the average and about half the weeks turn red, each one triggering explanations of noise. The background is in the lesson Signals and noise in the review in the module Variation and decisions.',
          ],
          why: [
            'If the work does not change, the same work gives the same pattern. Shouting louder adds nothing to how the process runs.',
            'An average sits in the middle of the values, so some always fall below it. Such a red week has no cause of its own to find.',
          ],
          simpler: [
            'Think of an old boiler that always gets the house about equally warm. A note on the wall saying it must be warmer changes nothing. Doing something about the boiler or the windows does.',
            'Think of your bike time to school. Some days you are faster, some slower. Make the average time the rule and you are often “late” without doing anything differently.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'ways',
          model: { id: 'perf.goals.deming.ways', after: 1 },
          title: 'Three ways to hit it',
          teach: [
            'Brian Joiner, who worked with Deming, named three ways people meet a target: improving the system, distorting the system, or distorting the data. Only the first helps, and it needs a method.',
            'This is how you spot distortion. “Last year minus ten percent” for every plant, a manager who bans red from the board, teams that hit the target exactly, month after month. That last one is a strong hint that someone is distorting the data. Then go and see how the number is counted, without looking for a culprit first.',
          ],
          why: [
            'A target beyond the process still has to come from somewhere. Without a better way of working, only shifting and redefining are left.',
            'Real processes vary. A series that lands exactly every time does not fit work that differs from week to week.',
          ],
          simpler: [
            'Think of a pupil who must get a higher mark. He can learn to study better, pick only the easy subjects, or edit his report. Of those three, only the first leaves him knowing more.',
            'Think of bathroom scales that show the goal weight exactly every morning. You would sooner believe someone is fiddling with the scales than that a body is that tidy.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'debate',
          title: 'The debate about goals',
          teach: [
            'This seems to clash with level 2 of this topic. In “Goals gone wild” (2009), the paper from level 3, Ordóñez and colleagues listed side effects of goals: narrow focus, more risk-taking, cheating. Locke and Latham replied in the same issue, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, that the harm was overstated.',
          ],
          why: [
            'The two sides look at different situations and weigh side effects differently. Know both, because a client often quotes only one.',
          ],
          simpler: [
            'Think of two doctors arguing about a medicine. One points to the side effects, the other says it works fine when used well. The patient wants to know when each applies.',
          ],
          ask: ['r2'],
        },
        {
          id: 'method',
          title: 'By what method?',
          teach: [
            'A workable reconciliation: specific, hard goals help when people control the means and the method is known. They hurt when the result is mostly set by the system around them.',
            'Experts still argue about Deming and targets; many lean practitioners keep targets, but only with a method attached. Before you support a target, weigh three things: do people control the result, is the method known, and what happens to them when it turns red?\n\nA sharp question for any new target: “By what method?”',
          ],
          why: [
            'Effort can only turn into results where people can change something. Otherwise the pressure finds a way out through the number.',
            'Asking for the method moves the talk from the number to the work, and that is where something can change.',
          ],
          simpler: [
            'Think of a cook and a busy restaurant. How fast he chops is in his hands. How many guests turn up is not. A goal on the first can work, on the second mostly frustrates.',
            'Think of someone promising to spend less money. “How much?” is the easy question. “What will you do differently?” shows whether anything will happen.',
          ],
          example: {
            kind: 'faded',
            text: 'A machining plant’s monthly on-time delivery over the past 12 months ran between 84% and 92%, averaging 88%, with no trend and no change in the way of working. For next year the group sets a target of 90%, with a bonus for the plant management if the year average reaches it. Nothing else changes.',
            ask: 'What do you predict, and what do you propose?',
            reveal: 'Predict that most months come out red: with the same system, results keep varying around 88%. Expect explanations each month, and maybe creative counting, such as measuring against re-promised dates.\n\nPropose to name the method first, for example a material readiness check and a fixed sequence at the bottleneck, and set the target once its effect is known. Show the natural range of the number (the lesson Reading a chart with limits in the module Variation and decisions), and take the bonus off this single KPI.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Fine, ninety percent. By what method?”',
      recall: [
        {
          q: 'A team delivers 85% of orders on time; the target is 95%. With most late orders the work stood still halfway because material was missing. Which measure still helps in three months?',
          options: ['Put on an extra shift until the late orders are gone', 'Keep giving priority to the orders that are nearly late', 'Fine the suppliers when they deliver late', 'Start an order only once its material is lying ready'],
          answer: 'Start an order only once its material is lying ready',
          why: 'The order then does not sit half done, waiting, and that still works in three months. An extra shift clears a backlog, but it comes back. Giving priority makes other orders late. Why the material is late, at the supplier or in your own warehouse, you find out next.',
        },
        {
          q: 'Monthly on-time delivery is stable: it varies around 88% with no trend and no change in method. The target is set at exactly 88%. Over the next 12 months, about how many months do you expect below the target?',
          number: 6,
          tolerance: 1,
          unit: 'months',
          hint: 'In a stable process, the average sits in the middle of the monthly values.',
          why: 'In a stable process about half the values fall below the average: half of 12 is about 6 months.',
        },
        {
          q: 'A warehouse gets one goal: pack 500 orders a day. After a month it manages 510. Researcher Lisa Ordóñez warns that such a goal can also do harm. So what do you check?',
          lintOk: 'De opties zijn vier dingen om na te kijken; 500 en 510 komen uit de vraag, een extra vakwoord maakt ze niet duidelijker',
          options: ['Whether 500 is still high enough for this team', 'Whether the team expects a reward for reaching 510', 'Whether the shifts find the goal equally important', 'Whether more wrongly packed orders are coming back'],
          answer: 'Whether more wrongly packed orders are coming back',
          why: 'With one number in mind people watch less for what is not counted, such as mistakes. Sometimes they even cheat with the count. A higher goal seems logical after 510, but first you must know where that gain comes from. Put a second figure next to it, such as the number of mistakes.',
        },
        {
          q: 'A director wants to give one team a hard, precise target, to see whether that works. He chooses from four teams. With which team is it most likely to help?',
          options: ['A team that had a bad year and wants to prove itself', 'A team that often waits for work from another department', 'A team that has just started with a new machine', 'A team that has its own schedule and a fixed way of working'],
          answer: 'A team that has its own schedule and a fixed way of working',
          why: 'A hard target helps when people know how to do it and control the means themselves. The team that wants to prove itself is motivated, but after a bad year there is little room for misses. Waiting for others or a new machine is not something you solve by trying harder.',
        },
      ],
      practice: [
        {
          q: 'Quality expert Joiner says an organisation can respond to a target in three ways: improve the work, distort the work or distort the figures. Which is each case?',
          kind: 'match',
          pairs: [
            ['A new material check before the start', 'Improving the work'],
            ['Pushing hard jobs into next month', 'Distorting the work to fit the figure'],
            ['Counting late orders differently', 'Distorting the figures'],
          ],
          why: 'A material check makes the work itself better. Pushing jobs on changes what happens when, to save the figure, not the performance. Counting differently only changes what is on paper.',
        },
        {
          lintOk: 'select-all: the absolute word is in a right answer, there is no single key',
          q: 'Which signals point to possible distortion around a target? Choose all correct answers.',
          kind: 'all',
          options: ['The team tested and wrote down a new way of working', 'The number equals the target exactly every month', 'The number varies from week to week around an average', 'The definition of “late” changed shortly after the new target', 'Jobs are pushed on at the end of the month'],
          answers: ['The number equals the target exactly every month', 'The definition of “late” changed shortly after the new target', 'Jobs are pushed on at the end of the month'],
          why: 'Ordinary variation belongs to real work, and a tested new way of working is improvement. The other three change the number without improving the work.',
        },
        {
          q: 'A client asks you to pick next year’s number for their scrap rate. First you ask four questions. Put them in a logical order.',
          kind: 'order',
          items: ['Does the figure just vary around a steady level, and which one?', 'Who controls what determines that figure?', 'By what method can those people improve it?', 'Which number fits what that method delivers?'],
          why: 'First know what the process does now, then who can influence it, then by what method those people can improve it. Only then can you pick a number that fits that method; a number chosen first is a wish.',
        },
      ],
      situation: {
        scene: 'The plant manager of a food plant wants “zero customer complaints” as the target on every tier 2 board, the department-level board, with red for any complaint. Complaints have averaged 6 a month for two years, with no trend.',
        ask: 'What do you advise him?',
        model: 'I’d support zero as the direction, but not as a red-green line: with a stable 6 a month, every board would be red every month, and people would learn to explain rather than improve. I’d propose showing complaints against their normal range, picking the biggest complaint category as a breakthrough objective with a method, and setting a target once that method is running.',
        rubric: [
          'Supports the ambition while showing what a target at zero will do',
          'Uses the stable history to predict the effect',
          'Proposes a method on the biggest cause before a number',
        ],
        pushback: {
          lines: [
            'Zero is the only acceptable number for quality. Are you saying six complaints is fine?',
            'Deming is from the eighties. Our group works with targets, and it works.',
          ],
          model: 'Six is not fine, and zero stays the direction. My point is that a red board every month won’t change the six; a method on the biggest cause will. Targets work fine when the method comes with them, and that’s what I’m proposing. Shall we pull the complaint categories from last year and pick the first one this week?',
          rubric: [
            'Acknowledges that six is not acceptable',
            'Restates that the method, not the red line, changes the result',
            'Proposes a concrete first step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds Deming’s objection to numerical targets, and when targets do help.',
      terms: [
        { term: 'Management by objective', def: 'Leading with a number that each department or person has to reach; Deming (point 11) wanted to get rid of it.' },
        { term: 'Stable process', def: 'A process whose results vary only around a steady average, so the system, not the week, sets the result.' },
        { term: 'Distorting the data', def: 'Meeting a target by changing how the number is counted or recorded, not by changing the work.' },
      ],
    },
  ],
};
