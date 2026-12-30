// perf.goals (English, draft): topic G5 4DX, the four disciplines (`execution`), four levels, evidence level C.
// Levels: Basis (wig) names the whirlwind and the four disciplines. Werkkennis (wigrun) runs them with one team. Gevorderd (wigfit) decides whether 4DX fits and why parts of it may work, using tested theory. Expert (wiglast) handles blame, goal creep, the handover and the evidence.
export default {
  lessons: [
    // Basis. Adds (from nothing): the whirlwind, one wildly important goal, lead and lag measures in one breath, scoreboard and weekly rhythm, a filled made-up example, the evidence note. Recall r0 to r3.
    {
      id: 'perf.goals.wig',
      gist: '4DX protects one or two important goals from the daily work: a goal, lead measures, a scoreboard and a weekly rhythm.',
      title: 'Four disciplines and the whirlwind',
      pre: [
        {
          q: 'A team agrees on an important improvement in January. In March nobody has worked on it. What is the most likely reason?',
          options: ['The team did not understand what was agreed', 'Urgent daily tasks took the time and attention', 'The improvement was not ambitious enough to interest people', 'Nobody had been sent on a course about it first'],
          answer: 'Urgent daily tasks took the time and attention',
          why: '4DX calls that daily work the whirlwind. It is needed, and it easily crowds out anything new.',
        },
      ],
      parts: [
        {
          id: 'whirlwind',
          title: 'The whirlwind',
          teach: [
            '4DX stands for The 4 Disciplines of Execution, a book by McChesney, Covey and Huling (2012; revised edition 2021, with Walker and Thele). Its starting point is the whirlwind: all the energy a team needs just to keep the work running. The disciplines are not for managing that. They protect one improvement in the middle of it.',
            'The four are: focus on the wildly important, act on the lead measures, keep a compelling scoreboard, and create a cadence of accountability.\n\n4DX is a practitioner method. When this lesson was written we found no independent controlled test of it as a whole.',
          ],
          why: [
            'Urgent work shouts and important work waits. A method that ignores this asks people to do the new thing in time they do not have.',
            'The names help you follow a client who uses them. Knowing the support is mainly practice stops you promising results.',
          ],
          simpler: [
            'Think of a busy household. Cooking and washing never stop. Painting the hall only happens if somebody keeps a fixed time free for it.',
            'Think of a popular exercise programme from a book. Many follow it and like it, which is not the same as having it tested.',
          ],
          ask: ['r0'],
        },
        {
          id: 'goal',
          title: 'One wildly important goal',
          teach: [
            'A wildly important goal, WIG for short, is one that needs special attention: daily work alone will not reach it. The authors let a team carry at most two at the same time. Start with one.\n\nA WIG is written “from X to Y by when”: where you are, where you want to be, and the date.',
          ],
          why: [
            'Extra hours are scarce. Spread over eight goals, each gets so little that none visibly moves.',
          ],
          simpler: [
            'Think of a torch with a narrow or a wide beam. The narrow one lights one spot well enough to work there.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'leads',
          title: 'Lead measures, in short',
          teach: [
            'A lag measure tells whether the goal was reached. By the time you see it, the work behind it is over. A lead measure shows earlier whether you are likely to get there. The authors ask two things of it: it predicts the lag, and the team can influence it.\n\nThe module Indicators that steer teaches leading and lagging in full.',
          ],
          why: [
            'A team cannot work on last month’s result. It can work on something that happens this week, if that really drives the result.',
          ],
          simpler: [
            'Think of saving. The balance in December is the lag. What you set aside each week is the lead: you can still act on it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'board',
          model: { id: 'perf.goals.wig.board', after: 0 },
          title: 'Board and rhythm',
          teach: [
            'The team keeps a scoreboard that shows the lead and lag measures, so it can see at a glance whether it is winning. At least once a week it meets briefly about the WIG only: each member makes a promise and reports on it the next time.',
          ],
          why: [
            'Without a board nobody knows the score. Without a fixed moment the whirlwind takes the week, and the promise is forgotten.',
          ],
          simpler: [
            'Think of a sports club. There is a score everyone can see and a fixed training night, whatever else happens that week.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example, a packing team in a plant that makes kitchen fittings.\n\nWIG: orders shipped complete the first time from 88% to 96% by 30 June.\n\nLead measures: share of boxes counted against the order before closing; shortages reported to the store in the same shift.\n\nScoreboard: the weekly share of complete orders on top, the two lead measures below.\n\nRhythm: Tuesday 7:45, twenty minutes. Sami promises to move the count list next to the taping table by Friday.',
          },
          ask: ['r3', 'c1', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We agreed this months ago. When were we supposed to do it?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX calls a team’s daily work the whirlwind. A bakery starts using it. Which of these belongs to its whirlwind?',
          options: ['A fire that stops the whole bakery for a week or more', 'Getting today’s orders baked and out of the door', 'The new ideas the owner brings back from a trade fair in spring', 'The confusion while the staff learn to use a brand new oven'],
          answer: 'Getting today’s orders baked and out of the door',
          why: 'It is normal work, not a crisis. It is necessary, and it competes with every improvement.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX asks for a “wildly important goal”: the one goal that gets priority over the rest. Which line is best written as one?',
          kind: 'best',
          options: ['Deliver much better than we did last year', 'Late orders from 40 to 15 a month by 1 October', 'Hold a delivery meeting on Monday mornings', 'Keep late orders as low as we possibly can manage'],
          answer: 'Late orders from 40 to 15 a month by 1 October',
          close: 'Keep late orders as low as we possibly can manage',
          why: 'It gives the level now, the level to reach and the date. “As low as we can” has none of the last two.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'What does a lead measure add to a lag measure?', hint: 'Think of the moment at which you first see the result.',
          options: ['It proves afterwards that the goal was met', 'It shows in time something the team can still act on', 'It replaces the goal as soon as the team has begun working', 'It sets a tighter target for the same result weekly'],
          answer: 'It shows in time something the team can still act on',
          why: 'The lag says how it ended. The lead comes earlier and should both predict the lag and be within reach.',
        },
        {
          q: '4DX is a method with four disciplines for reaching one goal alongside daily work. Match each discipline to what you would see in a team.',
          kind: 'match',
          pairs: [
            ['Focus', 'One or two aims above the rest'],
            ['Lead measures', 'Weekly actions that predict success'],
            ['Scoreboard', 'A chart on the wall, read in seconds'],
            ['Accountability', 'People report on their own promises'],
          ],
          why: 'What to reach, what drives it, how you see it and how you keep at it.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'The method 4DX calls a team’s daily work the whirlwind. What does that whirlwind do? Select all that apply.',
          kind: 'all',
          options: ['It is a sign of poor leadership', 'It asks for attention right now', 'It disappears once a top goal is set', 'It keeps the business running', 'It can push new work aside'],
          answers: ['It asks for attention right now', 'It keeps the business running', 'It can push new work aside'],
          why: 'The whirlwind stays. 4DX makes room for one improvement inside it.',
        },
        {
          q: '4DX works with “wildly important goals” (WIGs): top goals that get priority next to daily work. A team wants five. What do the authors say?',
          options: ['Five is fine with a scoreboard per goal', 'Bring it down to two at the very most', 'Take five and rotate them, one week at a time', 'Let team members pick goals of their own'],
          answer: 'Bring it down to two at the very most',
          why: 'Their rule is that no team works on more than two WIGs at the same time.',
        },
        {
          q: '4DX has four disciplines: habits with which a team reaches one goal. Put them in the order of the book.',
          kind: 'order',
          items: ['Focus on the most important goal', 'Work on the actions that predict that goal', 'Keep score on a board that motivates', 'Account to one another every week'],
          why: 'Choose the goal, find what drives it, make the score visible, then keep the rhythm.',
        },
      ],
      situation: {
        scene: 'A department head at a grid operator says: “We have a year plan with twelve priorities. In spring we always find that hardly any of them moved.” She has heard of 4DX and asks whether it helps.',
        ask: 'How do you explain the idea to her?',
        model: 'I’d say the daily work probably takes most of the week, and twelve priorities share what is left. 4DX asks you to pick one or two that will not happen by themselves, and write each as from X to Y by when. Then find what the team can do weekly that moves it, keep the score visible and meet briefly. It is a way of working from practice, not a proven formula.',
        rubric: [
          'Names the daily work as the competing force',
          'Explains focus, lead measure, scoreboard and rhythm in plain words',
          'Says honestly what kind of support the method has',
        ],
        pushback: {
          lines: [
            'All twelve come from the board. I can’t just drop ten.',
            'My people are already stretched. This adds another meeting.',
          ],
          model: 'You do not have to drop them. The others stay part of normal work and normal follow-up. This is about where the little extra time goes first. The meeting is short and replaces nothing until you have seen it work. Shall we try one goal with one team for two months?',
          rubric: [
            'Separates parking from dropping',
            'Takes the workload seriously',
            'Proposes a small, bounded trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the whirlwind is and what the four disciplines ask of a team.',
      terms: [
        { term: 'Whirlwind', def: 'The daily work needed to keep the operation running.' },
        { term: 'WIG', def: 'Wildly important goal: one that gets special attention, written from X to Y by when.' },
        { term: 'Cadence of accountability', def: 'A fixed, frequent meeting where people report on their own promises and make new ones.' },
      ],
    },
    // Werkkennis. Adds: run it with one team: choose and write the WIG, pick two lead measures (perf.kpis K2, linked), build a players' scoreboard, run the weekly session. Recall r0 to r3.
    {
      id: 'perf.goals.wigrun',
      gist: 'Write one goal from X to Y by when, pick two lead measures the team controls, draw a simple board, and meet weekly.',
      title: 'Running 4DX with one team',
      pre: [
        {
          q: 'A team is starting 4DX: one goal, a few figures and a board. The leader wants to announce them all in one email. What is the main risk?',
          options: ['The email will be too long to read on a phone', 'The team treats it as the leader’s project, not theirs', 'The measures will be out of date before the team can begin', 'The goal counts for less without a formal sign-off'],
          answer: 'The team treats it as the leader’s project, not theirs',
          why: 'People who help choose the measures and draw the board have more reason to act on them.',
        },
      ],
      parts: [
        {
          id: 'write',
          title: 'Write the goal, X to Y',
          teach: [
            'To find the WIG the authors ask: if everything else stayed as it is, where would a change matter most? Check that the team can do most of it itself and that it serves a goal one level up.\n\nThen write it with a verb: “Raise complete shipments from 88% to 96% by 30 June.” Ambitious, but within the team’s reach.',
          ],
          why: [
            '“What is most important?” gets the answer “everything”. Asking where change matters most forces a comparison.',
          ],
          simpler: [
            'Think of a walking trip. “Get further” is no plan. “From the station to the lake before dark” tells you whether you are on time.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'leads',
          title: 'Choose two lead measures',
          teach: [
            'List with the team what it could do differently. Test each idea: does it predict the goal, can the team influence it, and is it something that keeps recurring rather than one-off work? Choose one or two, and count them weekly or daily.\n\nHow to find and check a leading number is in the module Indicators that steer, topic Leading and lagging.',
          ],
          why: [
            'A one-off action is finished once and then predicts nothing. A recurring behaviour can be counted and adjusted week after week.',
          ],
          simpler: [
            'Think of keeping a garden green. Buying a hose happens once. Watering three evenings a week is what you can count and keep up.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scoreboard',
          model: { id: 'perf.goals.wigrun.scoreboard', after: 0 },
          title: 'A board for the players',
          teach: [
            'A players’ scoreboard is for the team, not for a report to management. The authors test it with four questions: is it simple, can the team see it easily, does it show lead and lag, and can you tell within about five seconds whether you are winning?\n\nLet the team draw it and name who updates it, and when. A whiteboard is enough.',
          ],
          why: [
            'A board that needs explaining is not looked at. One the team drew itself is more likely to be kept up to date.',
          ],
          simpler: [
            'Think of the scoreboard at a football match. Two numbers and a clock. Nobody needs the trainer’s notebook to know who is ahead.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'session',
          model: { id: 'perf.goals.wigrun.session', after: 0 },
          title: 'The weekly session',
          teach: [
            'Hold the WIG session at a fixed time, at least weekly, about the WIG only. The authors keep it to 20 to 30 minutes at most. Three steps: report on last week’s promises, look at the board, and make new ones.\n\nEach person answers: what one or two things can I do this week that will move the board most?',
          ],
          why: [
            'A promise people choose themselves, said in front of colleagues, is harder to forget than a task handed out.',
          ],
          simpler: [
            'Think of friends who train together. Each says what they will do before next time, and next time everyone asks how it went.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example, the packing team again.\n\nReport: “I moved the count list to the taping table. Done.”\n\nBoard: boxes counted up from 60% to 74%. Complete shipments stayed at 89%.\n\nPromise: “Before Thursday I ask the store why hinges run short on the late shift.”\n\nNobody discusses the holiday rota. That belongs in another meeting.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “What exactly are you going to do before next Tuesday?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A dispatch team may pick just one improvement goal and hesitates between late trucks and slow paperwork. Which question helps it best to choose?',
          kind: 'best',
          options: ['“Which of those two jobs takes up most of our hours now?”', '“If all else stayed put, which fix would customers feel most?”', '“Which goal did the warehouse team pick for itself this year?”', '“Which of the two can we finish without extra effort?”'],
          answer: '“If all else stayed put, which fix would customers feel most?”',
          close: '“Which of those two jobs takes up most of our hours now?”',
          why: 'It looks for impact. Hours spent show where the whirlwind is, not where change matters.',
        },
        {
          q: 'A warehouse team wants fewer picking errors. Which is the best lead measure?',
          kind: 'best',
          options: ['Picking errors reported by customers monthly', 'Share of picks checked by scanning the location', 'Install new shelf labels before the end of May', 'Hours of overtime worked in the whole warehouse'],
          answer: 'Share of picks checked by scanning the location',
          close: 'Install new shelf labels before the end of May',
          why: 'Scanning recurs and the pickers control it. New labels are one-off work. Errors reported are the lag.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Which scoreboard does its job for the team?',
          options: ['A monthly slide deck with the trends of sixty indicators', 'A wall chart where the team sees at once if it is ahead', 'A spreadsheet that the leader keeps and mails on request', 'A list of the open team actions with owners named'],
          answer: 'A wall chart where the team sees at once if it is ahead',
          why: 'Simple, visible, lead and lag together, readable in seconds.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In a weekly meeting on an improvement goal everyone says what they will do that week. A member says: “I will try to pay more attention to quality.” What is the best response?',
          kind: 'best',
          options: ['“Good, attention is what we need. Next person, please.”', '“What will you do by next week that we can check?”', '“I will give you a task, that is quicker for both of us.”', '“Leave quality out, since the session is about the goal.”'],
          answer: '“What will you do by next week that we can check?”',
          close: '“I will give you a task, that is quicker for both of us.”',
          why: 'A promise should be a specific result that moves a lead measure, and still be the member’s own.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team looks for something to count each week that predicts its goal (a lead measure). Some suggestions are done just once. Which are those? Select all that apply.',
          kind: 'all',
          options: ['Buy a second label scanner', 'Checks done at shift start', 'Repaint the floor lines', 'Share of boxes counted per shift', 'Write the new checklist'],
          answers: ['Buy a second label scanner', 'Repaint the floor lines', 'Write the new checklist'],
          why: 'They can be good promises for a week, but once done there is nothing left to follow.',
        },
        {
          q: 'A team holds a short weekly meeting on its one top goal, with a board of figures and a promise per person. Put the three steps in order.',
          kind: 'order',
          items: ['Report on the promises of last week', 'Look at the board and learn from it', 'Make new promises for the coming week'],
          why: 'First account, then review, then plan.',
        },
        {
          q: 'A team holds a twenty-minute weekly session on its one improvement goal. Halfway through, someone raises a machine that broke this morning. What do you do?',
          options: ['Solve it now, since the whole team is present anyway', 'Note it for the daily meeting and carry on', 'End the session and start again the week after', 'Spend the session on it and catch up next week'],
          answer: 'Note it for the daily meeting and carry on',
          why: 'It matters, and it belongs to the whirlwind. The session stays on the WIG.',
        },
      ],
      situation: {
        scene: 'You coach a maintenance crew at a parts maker. The leader has written the WIG, “fewer breakdowns”, and drawn a board with nine graphs. The crew says nothing. He asks you: “Ready to start next week?”',
        ask: 'What do you change before the start?',
        model: 'I’d say the direction is clear and offer three changes. First the goal: from how many breakdowns to how many, by which date. Then one or two lead measures that the crew picks itself, such as checks done on the worst press. Then a board with just the goal and those measures, drawn by the crew. After that we plan a short weekly session.',
        rubric: [
          'Turns the wish into from X to Y by when',
          'Brings in the crew to choose measures and draw the board',
          'Cuts the board down to lead and lag',
        ],
        pushback: {
          lines: [
            'I spent a weekend on those graphs. They are all relevant.',
            'The crew won’t come up with measures. They wait to be told.',
          ],
          model: 'That work is useful: the graphs stay with you for analysis. The crew’s board only has to show whether they are winning. On the measures, give them a short list to choose from and let them change it. Can we spend one half hour with them and see what they pick?',
          rubric: [
            'Values the work already done',
            'Separates the leader’s analysis from the team’s board',
            'Offers a low first step for involving the crew',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up 4DX with one team in its first two weeks.',
      terms: [
        { term: 'Players’ scoreboard', def: 'A simple board the team keeps itself and can read in seconds.' },
        { term: 'WIG session', def: 'A short, frequent meeting about the WIG only: report, review, promise.' },
        { term: 'Promise', def: 'A specific thing one person chooses to do this week to move a lead measure.' },
      ],
    },
    // Gevorderd. Adds: decide whether 4DX fits this team and goal, place it next to the daily rhythm and hoshin, explain the board with tested theory, and catch the activity-count trap. Recall r0 to r3.
    {
      id: 'perf.goals.wigfit',
      gist: 'Use 4DX where a team controls what drives a known goal; lean on tested habits, and check that the lead measure still predicts.',
      title: 'When 4DX fits',
      pre: [
        {
          q: 'A process keeps making the same fault and nobody knows the cause. A manager still wants to start counting two weekly actions meant to prevent it. What is the main problem?',
          options: ['A fault does not fit the form “from X to Y”', 'Which actions would help is still a guess', 'A fault belongs to maintenance, not to a team goal', 'The goal should first be split over several more teams'],
          answer: 'Which actions would help is still a guess',
          why: 'Without a known cause a lead measure is a guess. Find the cause first, for example with an A3.',
        },
      ],
      parts: [
        {
          id: 'fit',
          model: { id: 'perf.goals.wigfit.fit', after: 0 },
          title: 'Which team, which goal',
          teach: [
            'Our advice: 4DX fits when the gap is known, the team has a good idea which actions drive it, and it controls those actions. The authors ask for at least 80 percent control.\n\nIt fits badly when the cause is unknown (start with an A3), when the method is new (a learning goal first) or when another department holds the levers.',
          ],
          why: [
            'A weekly promise only helps if keeping it moves the goal. Otherwise the team works faithfully on the wrong thing.',
          ],
          simpler: [
            'Think of a diet plan. It suits someone who knows what they eat too much of. With an unexplained complaint, you first see a doctor.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'rhythm',
          title: 'Next to the daily rhythm',
          teach: [
            'Tier meetings, like the daily start in the lesson Ten minutes at the board in the module Rhythm and reviews, handle today’s problems. The WIG session works on one change. Our advice: keep the agendas apart, and attach the session to a moment people already have. If the daily meeting already follows the goal well, add only the weekly promise.',
            'A hoshin breakthrough (cascade topic) is chosen across levels, with catchball. A WIG can be the team’s share of it. The authors also say senior leaders may veto team WIGs but not dictate them.',
          ],
          why: [
            'Mixed into one agenda, today’s trouble tends to win every time. A second copy of the same board only adds work.',
            'Two separate systems with separate goals split the same scarce hours. One line of goals shows the team why its WIG matters.',
          ],
          simpler: [
            'Think of a family that plans a move. The daily shopping talk is one thing, the Sunday half hour about the move another.',
            'Think of a choir preparing one concert. The conductor picks the programme, and each section decides how to practise its part.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'theory',
          title: 'Why the board may work',
          teach: [
            'Parts of 4DX match tested findings. A review of 138 experiments (Harkin and others, 2016) found that monitoring progress helped people reach goals, more so when it was recorded or made public. Most concerned personal and health goals. Goal-setting research (Locke and Latham, 2002) names feedback and commitment, and finds public commitment strengthens it.',
            'Feedback can also hurt. In a large analysis (Kluger and DeNisi, 1996) over a third of feedback interventions lowered performance, more as attention moved to the person rather than the task.\n\nNone of this tested 4DX as a whole.',
          ],
          why: [
            'These findings tell you which habits to protect when a client trims the method: a visible score, own promises, regular review.',
            'So a board about the work is safer than a ranking of people. It keeps the talk on what to do next.',
          ],
          simpler: [
            'Think of a step counter. Seeing your own count, and telling a friend, may keep you going. That does not prove a particular app works.',
            'Think of a driving lesson. “Brake earlier” helps. “You are a bad driver” turns your mind to yourself instead of the road.',
          ],
          ask: ['r2'],
        },
        {
          id: 'count',
          model: { id: 'perf.goals.wigfit.count', after: 0 },
          title: 'When only the count matters',
          teach: [
            'A lead measure is a bet that this action drives that result. Once it becomes the target, people can raise the count without the effect: rounds ticked off from the desk, checks done in seconds. That is the activity-count trap.\n\nSo read lead and lag side by side, with the delay you expect, and look at the work itself. The lesson Does it really predict? in the module Indicators that steer teaches this check.',
          ],
          why: [
            'A green lead with a flat lag means something is wrong: the action is done poorly, the delay is longer, or the bet was wrong.',
          ],
          simpler: [
            'Think of a pupil who must read twenty pages a night. The pages get turned. Whether anything sank in is another question.',
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A filling team has the WIG: bottles rejected from 4% to 2% by 1 September. Lead measure: share of hourly checks done. It has stood at 98% for eight weeks. Rejects are still 4%.',
            ask: 'What do you do before the next session?',
            reveal: 'Watch a few checks on the floor: what is looked at, and what happens after a bad result. Compare with where the rejects arise. If the check is skin-deep, improve it. If it is done well and nothing follows, the bet was probably wrong: choose another lead measure and tell the team why.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We did all our checks. So why is the number not moving?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX is a method in which a team takes fixed actions each week to reach one goal. You can help one of four teams with it. Which team does it suit best?',
          kind: 'best',
          options: ['A service desk whose delays depend mostly on a supplier', 'A crew that knows why setups run long and can change that', 'A lab that must work out an entirely new test method soon', 'A line with a fault that no one has been able to explain'],
          answer: 'A crew that knows why setups run long and can change that',
          close: 'A service desk whose delays depend mostly on a supplier',
          why: 'Known drivers and control. The others lack control, a known method or a known cause.',
        },
        {
          q: 'A team already meets every day at its board. Now it picks one improvement goal that gets priority. What is the best set-up?',
          kind: 'best',
          options: ['Replace the daily meeting with one long WIG session', 'Add a short weekly slot for promises, with its own agenda', 'Discuss the goal daily, when there is time left at the end', 'Start a second board with the same figures in another room'],
          answer: 'Add a short weekly slot for promises, with its own agenda',
          close: 'Discuss the goal daily, when there is time left at the end',
          why: 'Time “left at the end” rarely exists. A fixed, separate slot protects the WIG without a second system.',
        },
        {
          q: '4DX puts the team’s score on a scoreboard. A client asks what research says about it. What can you fairly say?',
          options: ['Many experiments have shown that 4DX scoreboards raise results', 'Noting progress helps; 4DX as a whole lacks a controlled test', 'Feedback helps, so a bigger board will help even more', 'There is no research on what a scoreboard does'],
          answer: 'Noting progress helps; 4DX as a whole lacks a controlled test',
          why: 'The findings are about monitoring, goals and feedback in general. Some feedback even lowers performance.',
        },
        {
          q: 'A team counts each week how often it does a fixed check (the lead measure). The count has been on target for weeks, but complaints (the lag measure) are not falling. What do you look into first?',
          options: ['Whether the target for the action should be set higher', 'Whether the action is done properly and drives the result', 'Whether the lag measure can be swapped for an easier one', 'Whether the team has made enough promises per week'],
          answer: 'Whether the action is done properly and drives the result',
          why: 'Also allow for the delay. A count can be full while the work behind it is thin or beside the point.',
        },
      ],
      practice: [
        {
          q: '4DX works with weekly actions that the team already knows bring the goal closer. A team wants to use it now for its goal. What argues against it? Select all that apply.',
          kind: 'all',
          options: ['The team already meets daily', 'The cause of the gap is unknown', 'The goal has a start level and a date', 'Another department holds the levers', 'The way of working it needs is new to everyone'],
          answers: ['The cause of the gap is unknown', 'Another department holds the levers', 'The way of working it needs is new to everyone'],
          why: 'A daily meeting and a clear goal help rather than hinder.',
        },
        {
          q: 'You introduce 4DX, a method with a weekly slot for one improvement goal. Each team’s situation differs. What fits which situation?',
          kind: 'match',
          pairs: [
            ['The daily meeting already follows the goal well', 'Set up nothing new, just make a promise each week'],
            ['As its big leap the plant wants a much shorter lead time', 'Each team takes its share as its own goal'],
            ['So far leaders write every goal for every crew', 'Leaders set only the top goal and may say no to a crew’s goal'],
            ['The morning meeting keeps running over', 'A weekly slot of its own for the improvement'],
          ],
          why: 'Use what already works, link to the line above, leave teams their choice and protect the time.',
        },
        {
          q: 'A team board shows a red or green dot next to each operator’s name: that person did or did not reach their own count. What is the best advice?',
          kind: 'best',
          options: ['Keep it, since seeing names on a board makes people try harder', 'Show the team’s measures about the work, without a ranking', 'Keep the dots and add a weekly prize for the greenest', 'Take the board away, since visible scores do harm'],
          answer: 'Show the team’s measures about the work, without a ranking',
          close: 'Take the board away, since visible scores do harm',
          why: 'Feedback that points at the person can backfire. A team score about the work keeps the benefit of seeing progress.',
        },
      ],
      situation: {
        scene: 'A plant manager at a parts maker wants 4DX in all eight teams from next month. One of them, the toolroom, gets its work unplanned from breakdowns. Another, the press team, knows that late material causes most of its stops, and material is ordered by purchasing.',
        ask: 'What do you advise?',
        model: 'I’d advise starting with one or two teams that know their drivers and hold them. For the press team the lever sits with purchasing, so either the WIG covers what the presses control, or purchasing joins. The toolroom may be better served by a few daily figures. We check after two months whether lead and lag move together, and then decide on the others.',
        rubric: [
          'Tests each team on known drivers and control',
          'Offers a different route where 4DX fits badly',
          'Proposes a start small with a check on the result',
        ],
        pushback: {
          lines: [
            'One method for everyone. I don’t want eight different systems.',
            'The book has worked at big companies. Why hesitate?',
          ],
          model: 'One shared way of following goals is worth having, and that can stay. It does not mean every team needs a WIG now. The published examples come from the firm that sells the method, so I would rather see it work here first. Which two teams would you pick to show the others?',
          rubric: [
            'Takes the wish for one system seriously',
            'Is honest about the source of the examples',
            'Moves the talk to a concrete choice',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when you would use 4DX and what research does and does not support.',
      terms: [
        { term: 'Monitoring progress', def: 'Regularly comparing where you are with where you want to be.' },
        { term: 'Public commitment', def: 'Saying your intention in front of others.' },
        { term: 'Activity-count trap', def: 'The count of actions goes up while the result it should drive does not.' },
      ],
    },
    // Expert. Adds: weigh what goes wrong over time and across the organisation: the board used to blame, goals piling up, the rhythm after the consultant, honest evidence, questions before a client buys. Recall r0 to r4.
    {
      id: 'perf.goals.wiglast',
      gist: 'Guard the method against blame, extra goals and a departing consultant, and be open about how thin the independent evidence is.',
      title: 'When the scoreboard turns into blame',
      pre: [
        {
          q: 'A director starts reading team scoreboards aloud and asking who is to blame for red. What is likely to happen over time?',
          options: ['Teams will set bolder goals to impress the director', 'Teams learn how to make their board look safe', 'Teams will meet more often than the method asks', 'Teams will work harder, and red will slowly turn green'],
          answer: 'Teams learn how to make their board look safe',
          why: 'Easier goals, kinder counting or late updates are all ways to avoid red. The board then stops informing anyone.',
        },
      ],
      parts: [
        {
          id: 'blame',
          title: 'The board as a pillory',
          teach: [
            'A scoreboard is meant to help a team see whether its bet works. Used to shame, it can invite safe goals and pretty numbers. That is Campbell’s warning (1979; more on that is in the lesson Measuring to learn or to judge in the module Behaviour and incentives): the more a number decides what happens to people, the more it gets bent. Kluger and DeNisi found that feedback works less well the more it turns attention to the person.',
            'For a missed promise, the authors’ own example starts by showing respect, then says how much the person’s part matters to the team, and asks them to catch up next week. Our advice for leaders: ask what got in the way before asking who.',
          ],
          why: [
            'People protect themselves. If red costs them, the organisation loses the early warning it built the board for.',
            'A missed promise is the moment the team learns what honesty costs. Respect first keeps the next report honest.',
          ],
          simpler: [
            'Think of bathroom scales at home. If every gain starts a quarrel, people stop stepping on them, and then nobody knows.',
            'Think of a friend who forgot to bring something. “We were counting on you, can you bring it tomorrow?” works better than a scolding.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'more',
          title: 'Just one more goal',
          teach: [
            'Leaders keep having good ideas, and each arrives as “also important”. That is how goal creep starts. The authors’ rule is at most two WIGs per team. Ask the leader: which current one does this replace? Or park it until a WIG is reached.\n\nUrgent matters such as a safety problem are dealt with at once, in daily work. They do not need to become a WIG.',
          ],
          why: [
            'Every added goal takes hours from the others. Without a stated swap the team chooses in silence, often for what the boss mentioned last.',
          ],
          simpler: [
            'Think of a suitcase that is already full. Something new goes in only when something else comes out, or the zip gives way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'after',
          title: 'After the consultant',
          teach: [
            'A rhythm that you run stops when you leave. The authors want the team’s own leader to lead 4DX, as a lasting process rather than an event.\n\nOur advice for the handover is therefore: let the leader chair from the second week, have a team member update the board, agree who coaches the leader, and set a date to decide whether to go on.',
          ],
          why: [
            'People watch what their own leader spends time on. A session that only happens when the consultant visits reads as optional.',
          ],
          simpler: [
            'Think of teaching a child to cycle. Holding the saddle helps at the start. The lesson has only really worked once you dare to let go.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'proof',
          title: 'Honest about the evidence',
          teach: [
            'FranklinCovey, which sells 4DX, calls it a set of proven practices that work “successfully every time”, and publishes results from its own clients. Those show what some clients reported, not what would have happened without it, or how many tries failed.\n\nWe found no independent controlled study of 4DX as a whole. Research supports some of its habits, such as monitoring progress and clear goals.',
          ],
          why: [
            'A sceptical manager may ask. An exact answer keeps your credibility, and lets the client treat the start as a trial.',
          ],
          simpler: [
            'Think of a gym that shows before-and-after photos of members. They are real people with real results, but you do not see those who quit.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'buy',
          title: 'Before a client buys it',
          teach: [
            'Ask before the training is booked. Which one result will not come from daily work? Does the team control what drives it? What stops or waits to free the time? How will leaders react to red? Who keeps the session going in a year? What would make you stop?',
          ],
          why: [
            'These questions are cheap before the start and awkward after it. A client who cannot answer them yet is not ready for the roll-out.',
          ],
          simpler: [
            'Think of taking in a dog. You ask who walks it on a rainy Tuesday before you go to the shelter, not after.',
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A plant has run 4DX for a year. All boards are green, teams carry four or five WIGs, and sessions happen mostly when the site director attends. She asks you to roll it out to a second site.',
            ask: 'What do you do before agreeing?',
            reveal: 'Look first at the lag measures behind the green boards. Ask teams privately what happens to someone who reports red. Cut back to one or two WIGs, and let leaders run their own sessions for some weeks. Say that a roll-out now would copy these habits, and agree what you must see before the second site starts.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “The boards are all green, so why do we still miss the year target?”',
      recall: [
        {
          q: 'In a weekly team meeting everyone promises what they will do that week. A member reports that their promise was not kept. What is the best first reaction of the leader?',
          kind: 'best',
          options: ['“Who else should have seen to it that this got done this week?”', '“Something must have blocked it; what would make this week work?”', '“No problem, promises are just a guide.”', '“I will note it down for your next performance review.”'],
          answer: '“Something must have blocked it; what would make this week work?”',
          close: '“No problem, promises are just a guide.”',
          why: 'It keeps the promise serious without making honesty costly. Waving it away empties the session.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A team works on two top goals alongside its daily work (WIGs). A director wants to add a third. What is the best thing to say?',
          kind: 'best',
          options: ['“Add it, and lengthen the weekly session to fit it in.”', '“Which of the two should make way, or can this wait?”', '“The method forbids it, so I cannot help you with that.”', '“Give it to half the team, so that no one has three.”'],
          answer: '“Which of the two should make way, or can this wait?”',
          close: '“The method forbids it, so I cannot help you with that.”',
          why: 'It hands the leader a real choice and keeps the focus. Quoting a rule ends the talk without solving it.',
        },
        {
          q: 'Team leader Nadia holds a short weekly team meeting on one improvement goal. You coach her and leave in June. Which plan gives that meeting the best chance of lasting?',
          options: ['You chair until June and she takes over on your last day', 'She chairs from week two, you coach, and you both judge in May', 'The board goes digital, so that reminders reach people by themselves', 'The site director sits in on the sessions once you have left'],
          answer: 'She chairs from week two, you coach, and you both judge in May',
          why: 'Ownership moves while help is still there. Reminders and visitors do not replace the leader.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: '4DX is a method for reaching one improvement goal. A seller’s brochure says: “Proven, look at these results at our clients.” What is the best reply?',
          kind: 'best',
          options: ['“These are the seller’s client cases, not a controlled test.”', '“Results like these are made up, so I would ignore them.”', '“With that many cases, we can count on the same effect.”', '“Proof does not matter so long as the teams like using it.”'],
          answer: '“These are the seller’s client cases, not a controlled test.”',
          close: '“Results like these are made up, so I would ignore them.”',
          why: 'The cases may well be true. They do not show what the method caused, or what happened where it failed.',
        },
        {
          q: 'A client wants to start 4DX, a method with a weekly meeting on one goal. They say the team’s week is already full. Which question is best to ask first?',
          kind: 'best',
          options: ['“How many measures will the team boards be able to show?”', '“Which job will move or stop to make room for the session?”', '“Have the managers been to the training on the disciplines?”', '“Would you like your teams to start on the same day?”'],
          answer: '“Which job will move or stop to make room for the session?”',
          close: '“Would you like your teams to start on the same day?”',
          why: 'The hours come from somewhere. If nothing gives way, the whirlwind decides.',
        },
      ],
      practice: [
        {
          q: 'A team board shows green or red for each goal every week. What suggests that the board is used to blame people? Select all that apply.',
          kind: 'all',
          options: ['Goals are set at what is sure to succeed', 'A team reports red and explains why', 'Teams hand in figures only once a bad week is over', 'A team changes the weekly action that it counts', 'Nobody asks for help in sessions'],
          answers: ['Goals are set at what is sure to succeed', 'Teams hand in figures only once a bad week is over', 'Nobody asks for help in sessions'],
          why: 'Open red and a changed bet show a team that dares to use its board. The other three are signals, not proof: check them.',
        },
        {
          q: '4DX is a method for achieving one improvement alongside the daily work. A client asks whether it is proven to work. What belongs in an honest answer? Select all that apply.',
          kind: 'all',
          options: ['The publisher’s cases settle the matter', 'Some habits have research behind them', 'The whole method lacks controlled tests', 'No study means it cannot work', 'A small trial at the client says more than a brochure'],
          answers: ['Some habits have research behind them', 'The whole method lacks controlled tests', 'A small trial at the client says more than a brochure'],
          why: 'A local trial informs without proving much. Seller cases settle nothing, and a missing study is not proof of failure.',
        },
        {
          q: 'You currently chair the weekly team meeting on an improvement goal. A team leader is taking it over from you. Put the steps in a sensible order.',
          kind: 'order',
          items: ['You chair while the team leader watches', 'The team leader chairs and you give feedback', 'The team leader chairs without you there', 'Together you review how it went and decide whether to go on'],
          why: 'Show, coach, let go, then judge.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the operations director tells you: “From Monday I want every team scoreboard in my weekly meeting, ranked from best to worst. That will wake them up.”',
        ask: 'How do you respond?',
        model: 'I’d say I see why you want sight of progress. A ranking compares teams with different goals and starting points, and teams near the bottom may protect themselves with safer goals or late updates. I’d propose that each leader brings what moved, what is stuck and what they need from you. You still see the boards, and you hear problems early.',
        rubric: [
          'Acknowledges the director’s need to see progress',
          'Explains the likely effect of a ranking without overstating it',
          'Offers an alternative that gives the director information and a role',
        ],
        pushback: {
          lines: [
            'A bit of pressure never hurt anyone.',
            'If they have nothing to hide, a ranking is no problem.',
          ],
          model: 'Some pressure can help, and a clear goal already gives it. The trouble is where it points: at the work or at saving face. Honest teams with hard goals would look worst. Could we try the other format for six weeks and judge whether you hear more problems?',
          rubric: [
            'Agrees with what is true in the objection',
            'Names why a ranking can punish the wrong teams',
            'Proposes a trial with something to observe',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what can go wrong with 4DX over a year and how you would guard against it.',
      terms: [
        { term: 'Goal creep', def: 'Goals being added one by one without any being dropped.' },
        { term: 'Controlled study', def: 'Research that compares groups with and without something, to see what it caused.' },
        { term: 'Handover', def: 'Moving the running of a routine from the consultant to the client’s own people.' },
      ],
    },
  ],
};
