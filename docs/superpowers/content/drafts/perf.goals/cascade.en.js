// perf.goals (English, draft): topic G2 Cascading goals (`cascade`), four levels: from plant goal to team goal, translating for one team, hoshin and catchball, ownership.
// Levels: Basis (linesight) teaches what a cascade and line of sight are and names the methods. Werkkennis (translate) does one step of a cascade with a team. Gevorderd (hoshin) decides what is a breakthrough and runs catchball up and down. Expert (ownership) weighs what a cascade does to ownership, clashes between departments and the evidence.
export default {
  lessons: [
    // Basis. Adds (from nothing): the words cascade and line of sight, five method names, one worked cascade from plant to team.
    {
      id: 'perf.goals.linesight',
      gist: 'A cascade turns a plant goal into goals closer to the work, and each team can say how its number moves the plant’s.',
      title: 'From plant goal to team goal',
      pre: [
        {
          q: 'A plant wants to deliver more orders on time. When does an assembly team have line of sight?', hint: 'Imagine asking a team member why their work matters to the plant.',
          options: ['It can recite the plant’s goal for this year by heart', 'It can say how its own number moves the plant’s number', 'It sees the plant’s results once a month on a screen', 'It has been given the same percentage as the plant has'],
          answer: 'It can say how its own number moves the plant’s number',
          why: 'Line of sight is about knowing how your own work adds to the goal above you, not about knowing the goal.',
        },
      ],
      parts: [
        {
          id: 'down',
          title: 'A goal that travels down',
          teach: [
            'A plant goal such as “95% of orders delivered on time” is too big for one team to work on. So it is translated, step by step, into goals closer to the work: for a department, then for a team.\n\nThat translation is called a cascade, after water falling from step to step. Each level asks: which part of the goal above can we move, and with what?',
          ],
          why: [
            'People can only act on what is within their reach. A plant figure is the sum of many teams’ work, so no single team can steer it directly.',
          ],
          simpler: [
            'Think of a family that wants a tidy house before guests arrive. “Tidy house” gets nobody moving. One person takes the kitchen, another the hall, and everyone knows which part is theirs.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sight',
          title: 'Line of sight',
          teach: [
            'Line of sight means that people understand the organisation’s goals and how their own work adds to them. Boswell and Boudreau (2001) used the term this way.\n\nThe test on the floor is simple. Ask a team member: what is your team’s number, and what happens to the plant’s number when yours gets better? If the answer is a shrug, the cascade stops on paper.',
          ],
          why: [
            'A number without a link upwards feels like an arbitrary demand. With the link, a team can also see when its number helps nobody.',
          ],
          simpler: [
            'Think of a relay race. A runner who knows the team wins on total time runs the handover carefully. A runner who only hears “run your leg fast” may drop the baton.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'family',
          title: 'Five names you will hear',
          teach: [
            'MBO (management by objectives, Peter Drucker, 1954): each manager has goals that serve the whole. Hoshin kanri (from Japan): a few big goals travel down and back up. OGSM: one page with an objective, goals, strategies and measures.\n\nOKR (objectives and key results, from Intel, made widely known by John Doerr): an objective with a few measurable results. 4DX (the four disciplines of execution): one or two very important goals, a few measures that drive them, a scoreboard and a weekly meeting.',
            'This choice of five is ours, picked because clients ask for them by name. They overlap, and each has its own lesson or topic in this module, except MBO, which returns at level 4 of this topic.\n\nFor OGSM, OKR and 4DX the support is mainly practitioner books, so treat them as ways of working, not as proven recipes.',
          ],
          why: [
            'Clients use these words loosely. Knowing what each one is lets you ask what they actually mean before you agree to anything.',
            'A method with a well-known name sounds proven. Saying what the support is keeps you honest and keeps the client’s hopes realistic.',
          ],
          simpler: [
            'Think of recipes for bread. They differ in steps and names, but all try to get from flour to a loaf. Knowing which one someone means saves a lot of confusion.',
            'Think of a diet with a famous name. Many people follow it, which tells you it is popular. Whether it works better than others is a different question.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          model: { id: 'perf.goals.linesight.example', after: 'example' },
          title: 'From top to bottom',
          teach: [
            'A cascade is good when you can read it in both directions. Downwards it answers “how do we get there?”. Upwards it answers “why are we doing this?”.\n\nThe example below follows one plant goal to one assembly team.',
          ],
          why: [
            'Reading it both ways exposes gaps: a goal above that nobody below carries, or a team goal that helps nothing above.',
          ],
          simpler: [
            'Think of a route on a map. You can follow it from home to the destination, and you should be able to trace it back without finding a missing stretch of road.',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up pump factory. Plant goal: orders delivered on the promised day from 82% to 90% by December.\n\nStep 1: find where it goes wrong. Most late orders wait for assembly, often because parts are missing at the start.\n\nStep 2: assembly department goal: orders started with a complete set of parts from 70% to 90%.\n\nStep 3: assembly team 2 goal: every order checked for parts two days before its planned start, and shortages reported the same day.\n\nStep 4: read it upwards. Checked early, fewer orders start incomplete, so assembly finishes on time, so more orders leave on the promised day.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “If this number goes up, what happens to the plant’s number?”',
      recall: [
        {
          q: 'What is a cascade of goals?', hint: 'Think of a waterfall and which way the water goes.',
          options: ['A yearly speech in which the director presents the plant goal', 'Translating a goal step by step into goals closer to the work', 'Giving the departments the same percentage to improve by', 'Reporting the team figures upwards into one plant dashboard'],
          answer: 'Translating a goal step by step into goals closer to the work',
          why: 'Each level works out which part of the goal above it can move, and with what.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Which answer from an operator shows line of sight best?',
          kind: 'best',
          options: ['“The plant wants 90% on time this year, it is on the poster.”', '“If we check parts early, fewer orders leave the plant late.”', '“Our team number is on the board and it was green last week.”', '“My team leader knows how our goal fits in with the rest.”'],
          answer: '“If we check parts early, fewer orders leave the plant late.”',
          close: '“The plant wants 90% on time this year, it is on the poster.”',
          why: 'It links the team’s own work to the plant result. Knowing the plant goal is a start, but it does not say what this team adds.',
        },
        {
          q: 'Four methods link a company’s goal to the work on the floor. Match each name to what you see of it.',
          kind: 'match',
          pairs: [
            ['MBO', 'Each manager has goals that serve the whole'],
            ['OGSM', 'One page with strategies and measures'],
            ['OKR', 'A goal plus a few results you can count'],
            ['4DX', 'A top goal or two and a scoreboard'],
          ],
          why: 'The difference is in what you see: with MBO each manager has goals of their own, OGSM fits it all on one page, OKR puts countable results under a goal, and 4DX keeps to very few goals with a visible score.',
        },
        {
          q: 'A team’s figure gets better every month, but nobody can say what it does for the whole plant’s goal. What is the best next step?',
          kind: 'best',
          options: ['Keep the goal, since a rising number motivates the team', 'Check how it affects the plant goal, and if it does not, change it', 'Add the plant goal to the team board next to their number', 'Raise the team goal so that its effect shows up more clearly'],
          answer: 'Check how it affects the plant goal, and if it does not, change it',
          close: 'Add the plant goal to the team board next to their number',
          why: 'A figure that does not act on the goal above may cost effort and help nothing. So find the link, and change the goal if there is none. Putting two figures side by side on a board does not create a link.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Which signs show that a team has line of sight? Choose all correct answers.',
          kind: 'all',
          options: ['Members can name their team’s number', 'The goal is printed in large type', 'Members can say what it does for the plant', 'Members received the plant plan by email', 'Members can tell what they can change about it'],
          answers: ['Members can name their team’s number', 'Members can say what it does for the plant', 'Members can tell what they can change about it'],
          why: 'Line of sight is understanding and being able to act. Sending or printing a plan shows neither.',
        },
        {
          q: 'Which of these is an example of 4DX, not of OKR or OGSM?',
          options: ['A page that lists the strategies under the measurable goals', 'A team with a top goal, a scoreboard and a weekly meeting', 'A quarter with an objective and three results to reach', 'A manager who agrees yearly goals with the team leaders'],
          answer: 'A team with a top goal, a scoreboard and a weekly meeting',
          why: 'One or two very important goals, a scoreboard and a weekly rhythm are marks of 4DX.',
        },
        {
          q: 'Put this cascade in order from top to bottom.',
          kind: 'order',
          items: ['Plant: more orders delivered on the promised day', 'Assembly: more orders started with all parts', 'Team 2: check parts two days before the start', 'Operator: report a missing part the same day'],
          why: 'Each step says how the one above it is reached. Read from the bottom, each says why the work is done.',
        },
      ],
      situation: {
        scene: 'At a parts plant, a team leader shows you the board: “rework below 3%”. You ask an operator how this helps the plant. He says: “No idea. It came from above.” The plant goal this year is to deliver more orders on time.',
        ask: 'What do you do with the team leader?',
        model: 'I’d say the number may well be useful, but the team cannot see why. Together we trace it upwards: does rework delay orders, and by how much? If it does, I’d put that one sentence on the board and let the team say what they can change. If it does not, I’d take that to the department manager and look for a number that does help delivery.',
        rubric: [
          'Traces the team number up to the plant goal before judging it',
          'Makes the link something the team can say in its own words',
          'Is willing to change the goal if the link is missing',
        ],
        pushback: {
          lines: [
            'They don’t need to know why. They need to hit the number.',
            'I didn’t choose this goal either. It was in my inbox.',
          ],
          model: 'I get that, it was handed to you. A team that sees the link can spot when the number stops helping, and tell you before the orders are late. It is a short conversation: rework delays orders, this is how, what can we change? Shall we try it at tomorrow’s stand-up, the two of us?',
          rubric: [
            'Acknowledges that the goal was handed down to him too',
            'Gives a practical reason for explaining the link',
            'Offers a small, concrete next step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what line of sight is, using one goal from a plant and one team.',
      terms: [
        { term: 'Cascade', def: 'Translating a goal step by step into goals for departments and teams.' },
        { term: 'Line of sight', def: 'People understanding the organisation’s goals and how their own work adds to them.' },
        { term: 'MBO', def: 'Management by objectives: Drucker’s idea that each manager has goals that serve the whole and steers by them.' },
      ],
    },
    // Werkkennis. Adds: do one step of a cascade with a real team: what it controls, no equal split, one or two goals, the coverage test and the means question.
    {
      id: 'perf.goals.translate',
      gist: 'Give a team a goal on what it controls, keep it to one or two, and ask by what means it will get there.',
      title: 'Translating a goal for one team',
      pre: [
        {
          q: 'A plant wants 20% less scrap. Should every team get “20% less scrap” as its goal?',
          options: ['Yes, because an equal share is fair to the teams', 'No, because teams differ in how much they cause and control', 'Yes, because the plant figure then adds up to 20%', 'No, because teams should set whatever goal they like best'],
          answer: 'No, because teams differ in how much they cause and control',
          why: 'One team may cause most of the scrap and another hardly any. The same percentage asks the impossible from one and nothing from the other.',
        },
      ],
      parts: [
        {
          id: 'control',
          model: { id: 'perf.goals.translate.control', after: 0 },
          title: 'What this team controls',
          teach: [
            'Start with the team, not with the percentage. Look at control and influence: list what causes the plant figure, then mark what this team can change itself, what it can influence with help, and what it cannot touch.\n\nThe team goal goes on the first group. Take late deliveries: a packing team controls how fast it packs, influences when parts arrive, and cannot touch the customer’s order date.',
          ],
          why: [
            'A goal on something outside the team’s hands gives it nothing to do on Monday morning. It can only wait and explain.',
          ],
          simpler: [
            'Think of arriving on time for a train. You control when you leave home. You can influence the traffic a little by picking a route. The timetable is not yours to change.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'split',
          title: 'No equal split',
          teach: [
            '“Everyone minus 20%” looks fair and is easy to send. But a plant’s scrap rarely comes from all teams equally.\n\nLook at where it comes from, for example with a pareto chart (causes ranked from large to small). The team that causes most of it gets the heavier goal, with the help it needs. A team that causes hardly any gets no goal on this, or one to hold its level.',
          ],
          why: [
            'An equal cut ignores where the problem sits. Effort then goes to places with little to gain, and the biggest source gets too little help.',
          ],
          simpler: [
            'Think of saving water at home. Asking everyone to use a bit less sounds fair. But if one long shower uses most of it, that is where the saving is.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'few',
          title: 'One or two goals',
          teach: [
            'Give a team one or two goals from the cascade, on top of the figures it keeps watching every day. This is practical advice, not a research finding.\n\nA third goal usually means the team picks for itself which one counts. Write each goal with a baseline (the level now), a level to reach and a date, and name who does the first action.',
          ],
          why: [
            'A team has a few hours a week to improve something. Spread over many goals, none gets enough to move.',
          ],
          simpler: [
            'Think of carrying shopping bags up the stairs. With one or two you walk on. With an armful you stop, rearrange, and something ends up on the floor.',
          ],
          ask: ['r2'],
        },
        {
          id: 'means',
          model: { id: 'perf.goals.translate.means', after: 0 },
          title: 'Add it up, ask how',
          teach: [
            'Level 1 read a cascade both ways. Now test it as its maker: if every team goal below is met, is the goal above met too? Add it up; a shortfall means something is not covered.\n\nThen ask the means question: “How will you get there?” If nobody has an answer, you have a wish. Agree a first step or a short study before you agree the number.',
          ],
          why: [
            'Each link can look sensible on its own while the whole does not add up. Only adding the team goals up shows that.',
          ],
          simpler: [
            'Think of planning a meal with friends. If everyone brings what they promised, is there a whole dinner? And if not, which dish is still missing and who will take it on?',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up parts plant wants scrap down from 5% to 4% of parts made.\n\nStep 1: ranked by source, the grinding cell causes about 70% of the scrap, mostly wrong dimensions after a wheel change.\n\nStep 2: the cell controls the setup after a wheel change. It can influence wheel quality through purchasing.\n\nStep 3: one team goal: scrap in grinding from 8% to 6% by June. Means: a setup sheet and a check of the first five parts after each wheel change.\n\nStep 4: read upwards: less grinding scrap moves the plant figure. Read downwards: the plant goal also needs a smaller step elsewhere, so the manager names who takes it.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Which part of that number is really yours, and how will you move it?”',
      recall: [
        {
          q: 'A plant goal is fewer late deliveries. Which is the best goal for the packing team?',
          kind: 'best',
          options: ['Deliver each customer order of the whole plant on time this year', 'Pack each order on the day it arrives at packing, from now on', 'Cut the plant’s late deliveries by the same share as others', 'Make sure suppliers bring all parts to the plant on time'],
          answer: 'Pack each order on the day it arrives at packing, from now on',
          close: 'Cut the plant’s late deliveries by the same share as others',
          why: 'The team controls its own packing day. A share of the plant figure sounds linked, but much of it lies outside the team’s hands.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A plant wants 20% less scrap. So every team gets “20% less scrap” as its own goal too. Why does that usually fail?',
          options: ['Percentages are too hard for operators to follow each week', 'The scrap does not come from all teams in equal measure', 'A goal of 20% is always too high to be reached in one year', 'Teams will add their figures up to more than the plant’s'],
          answer: 'The scrap does not come from all teams in equal measure',
          why: 'An equal cut asks a lot of teams with little to gain and too little help for the biggest source.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'The plant’s goals have been broken down step by step to the teams, and one team leader ends up with six. What is the best advice?',
          kind: 'best',
          options: ['Keep the six, but review them two at a time in the weekly meeting', 'Pick one or two that move the goal above, and watch the rest', 'Split the six goals between the team members for this year', 'Ask the plant manager to merge the six into one total score'],
          answer: 'Pick one or two that move the goal above, and watch the rest',
          close: 'Keep the six, but review them two at a time in the weekly meeting',
          why: 'Choosing puts the hours where they count. Rotating the review still leaves six goals competing for the same hours.',
        },
        {
          q: 'A team agrees to “20 fewer complaints” but cannot say how. What is the best next step?',
          kind: 'best',
          options: ['Accept it, since the team has now committed to the number', 'Agree a first step to find causes before fixing the number', 'Lower the number until the team feels sure it can reach it', 'Set the steps yourself so the team can start on Monday'],
          answer: 'Agree a first step to find causes before fixing the number',
          close: 'Lower the number until the team feels sure it can reach it',
          why: 'Without means the number is a wish. A lower number still has no method behind it.',
        },
      ],
      practice: [
        {
          q: 'A call desk wants shorter waiting times. Match each factor to the desk’s grip on it.',
          kind: 'match',
          pairs: [
            ['Who takes a break when', 'The desk controls it'],
            ['Unclear invoices that make people call', 'The desk can influence it with help'],
            ['A nationwide network outage', 'The desk cannot touch it'],
          ],
          why: 'The team goal goes on what the desk controls. What it only influences needs a named partner.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'A plant goal has been translated into a goal for one team. What belongs in that team goal? Select all that apply.',
          kind: 'all',
          options: ['The bonus of the plant manager', 'The level now', 'The same percentage as the other teams', 'The level to reach and a date', 'Who does the first action'],
          answers: ['The level now', 'The level to reach and a date', 'Who does the first action'],
          why: 'A start, an end, a date and an owner make it workable. Bonuses and equal percentages add nothing to that.',
        },
        {
          q: 'The plant has a goal to cut scrap. Together with one team you turn it into a team goal. Put the steps in a logical order.',
          kind: 'order',
          items: ['Find where the plant figure comes from', 'Mark what this team controls', 'Agree one or two goals and how the team will reach them', 'Add up whether the goal above is met'],
          why: 'First the source of the problem, then the team’s grip on it, then the goal, then the test of the whole.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the plant goal is “20% fewer repeat visits” (jobs where a technician has to go back). The area manager has sent each of four teams “20% fewer repeat visits”. One team works mostly on new connections and hardly ever has to go back.',
        ask: 'What do you propose to the area manager?',
        model: 'I’d propose looking first at where the repeat visits come from. The team with almost none gets a goal to hold its level. The teams that cause most get the larger step, on what they control, such as checking materials in the van before leaving, with help from planning where the job description is wrong. Then we add it up and see whether it still reaches the 20%.',
        rubric: [
          'Looks at the source of the problem before splitting the goal',
          'Gives goals on what each team controls, with help where needed',
          'Checks that the team goals together reach the goal above',
        ],
        pushback: {
          lines: [
            'Different goals per team? They will say it isn’t fair.',
            'I don’t have time to analyse. The same number is clear.',
          ],
          model: 'Fair can mean each team gets a goal it can actually work on. The same number is clear, but the connections team has nothing to do with it. A first look at last quarter’s repeat visits, sorted by team and cause, is a short job. Shall I do it with your planner this week?',
          rubric: [
            'Takes the worry about fairness and time seriously',
            'Explains what an equal number asks of a team with little to gain',
            'Offers to do a small first analysis',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you turn a plant goal into one team goal, with your own example.',
      terms: [
        { term: 'Control and influence', def: 'What a team can change itself, against what it can only affect with help from others.' },
        { term: 'Pareto chart', def: 'A chart that ranks causes from large to small, so you see where most of the problem comes from.' },
        { term: 'The means', def: 'What a team will reach its goal with: actions or changes, and sometimes people and money.' },
      ],
    },
    // Gevorderd. Adds: decide what is a breakthrough and what is daily management, how few, turn means into the next level's objectives, and run catchball and the X-matrix with their limits.
    {
      id: 'perf.goals.hoshin',
      gist: 'Pick about three to five breakthrough objectives per plant and let them travel up and down in catchball, so people become owners of them.',
      title: 'Hoshin kanri and catchball',
      pre: [
        {
          q: 'A plant divides its yearly objectives over the departments with a Japanese method, hoshin kanri. A fixed step in it is called “catchball”, after throwing a ball back and forth. What happens in that step?',
          hint: 'Think of the name: what do you do with a ball after you catch it?',
          options: ['Management presents the objectives at a yearly meeting', 'The departments are scored on their targets on a monthly basis', 'The plant’s target is divided equally over the departments', 'A proposal goes back and forth until management and department agree'],
          answer: 'A proposal goes back and forth until management and department agree',
          why: 'Management makes a proposal, and the department says what it can do and what it needs for that. Then it goes back to management. That way you hear early that a target is impossible. If you only present or divide, you notice when it goes wrong.',
        },
      ],
      parts: [
        {
          id: 'breakthrough',
          model: { id: 'perf.goals.hoshin.breakthrough', after: 1 },
          title: 'Breakthrough or daily work',
          teach: [
            'Hoshin kanri, Japanese for roughly “direction management” and in English often called policy deployment, grew in Japanese companies in the 1960s as part of total quality control (TQC). The book Hoshin Kanri, edited by Yoji Akao (English edition 1991), is a standard reference.',
            'It separates two kinds of work: a few breakthrough objectives that need a real change this year, and daily management, keeping the normal work at its standard. Some books plan breakthroughs over several years; this year’s objectives are then a slice of them.\n\nThe daily side starts with the daily start: see the lesson Ten minutes at the board in the module Rhythm and reviews. Your decision: does this goal need a new way of working, or only a steady one?',
          ],
          why: [
            'Companies wanted the few changes that mattered to get attention without the daily work slipping. A method with two tracks does that.',
            'A goal that only needs the current method to be followed does not need a project. Calling it a breakthrough takes attention from one that does.',
          ],
          simpler: [
            'Think of a household. Cooking and washing go on every week. Moving the kitchen is a different sort of job: you plan it, and the meals still have to happen.',
            'Think of a sports club. Training each week keeps the team at its level. Switching to a new way of playing is a season’s project that needs its own plan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'means',
          model: { id: 'perf.goals.hoshin.means', after: 1 },
          title: 'A few, and their means',
          teach: [
            'Keep it to a few. Practitioners often advise about three to five breakthrough objectives for a plant; more, and attention spreads too thin.',
            'At each level the question is: what does this mean for us, and by what means will we get there? The means of one level become the objectives of the level below. A plant’s “20% less cost of poor quality” becomes the assembly hall’s “camera check on line A” and maintenance’s “fix the three worst fixtures”.',
          ],
          why: [
            'Each breakthrough asks for engineers, money and management time. Those are limited, so every extra objective takes some from the others.',
            'This keeps every goal tied to an action. A level below receives something it can do, not a smaller copy of the number above.',
          ],
          simpler: [
            'Think of renovating a house. Doing the roof, the kitchen and the bathroom at once with one builder means all three drag. Choosing gets one of them finished.',
            'Think of a parent who wants calmer mornings. That wish becomes a plan: bags packed the evening before. For the child, packing the bag is now the goal.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'catchball',
          model: { id: 'perf.goals.hoshin.catchball', after: 0 },
          title: 'Catchball',
          teach: [
            'Catchball is how the objectives travel. A draft goes down; the level below answers with what it can do, what it needs and what it doubts; the draft goes back up. It takes weeks, often in the autumn before the plan year.\n\nThe point is a plan people believe and own. It builds goal acceptance, from level 2 of the first topic, into the planning itself. Treat a doubt as information, not as resistance.',
          ],
          why: [
            'The level below knows what gets in the way. Asking before the plan is fixed is the cheapest moment to hear it.',
          ],
          simpler: [
            'Think of planning a family holiday. One person proposes a trip, the others say what works and what it would cost, and the plan changes before anyone books.',
          ],
          example: {
            kind: 'faded',
            text: 'An automotive supplier’s plant must cut its cost of poor quality (the cost of scrap, rework and complaints) by 20% next year. The plant manager drafts three breakthrough objectives and sends them down.\n\nThe assembly hall manager answers in catchball: “On line A we can cut scrap by 15% with a camera check, if maintenance gives us 200 hours. On line B I don’t see how this year: the main defect comes from a supplier part.”',
            ask: 'What do you advise the plant manager to do with this answer?',
            reveal: 'Treat it as information, not resistance. For line A: find the 200 maintenance hours, perhaps by dropping something smaller, and write the agreement down. For line B: move the means to where the cause is, a supplier quality objective for purchasing, instead of pushing the hall.\n\nThen add up what is committed against the 20%. If it falls short, say so openly to the group, with what would close the gap.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'matrix',
          model: { id: 'perf.goals.hoshin.matrix', after: 1 },
          title: 'One page and follow-up',
          teach: [
            'Many practitioners put the result on one page, the X-matrix: a grid that links the breakthrough objectives, the annual objectives, the improvement priorities, the measures and the owners, with dots showing which belong together.\n\nAdd up what the departments commit to against the goal, and name any gap. Then comes the check: each month, actual against plan per objective, and a new plan where it is off track. Plan, do, check, act.',
            'What goes wrong: fifteen “breakthrough” objectives, which means none; catchball as a ritual where the answer was fixed beforehand; an X-matrix filled in for its own sake and never opened again.\n\nPractitioners disagree about the X-matrix: some call it the heart of the method, others extra paperwork that a simple list does just as well.\n\nA sharp question: “Which of these objectives would we drop if a new one came in tomorrow?”',
          ],
          why: [
            'A plan that does not add up fails quietly until year end. Adding it up in the autumn leaves time to change means or goal.',
            'A method can be carried out on paper while nothing changes. Knowing the usual ways it goes hollow lets you spot them early.',
          ],
          simpler: [
            'Think of a group paying for a present. One sheet shows who promised what. If the sum is short of the price, you want to know before you are at the till.',
            'Think of a chore chart on the fridge. It helps when people agreed to it and look at it. Filled in once and forgotten, it is only decoration.',
          ],
          ask: ['r0', 'c2'],
        },
      ],
      said: 'What you hear in projects: “That’s the target. Now tell me by what means you’ll get there.”',
      recall: [
        {
          q: 'A plant loses €2.5 million a year on scrap, rework and complaints, and the group wants that 20% lower. Three departments commit to savings of €220,000, €150,000 and €80,000. How many thousands of euros are still uncovered?',
          hint: 'First work out the requested saving in euros, then subtract what the departments committed.',
          number: 50,
          tolerance: 0.5,
          unit: 'thousand euros',
          why: '20% × €2,500,000 = €500,000 requested; 220 + 150 + 80 = €450,000 committed; €50,000 still uncovered.',
        },
        {
          q: 'A factory picks one breakthrough objective for this year: deliver orders in 5 days instead of 15. The team also discusses the normal work at the board each morning. What is different about the breakthrough objective?',
          hint: 'Think of what daily management does, and what does not fit in it.',
          options: ['The plant manager is in charge of it, not the team leaders', 'It is measured in money, the normal work in quantities', 'The team really has to start working differently for it', 'It is discussed daily, the normal work once a month'],
          answer: 'The team really has to start working differently for it',
          why: 'Fifteen days don’t become five by doing the same work a bit better. For that you have to work in smaller batches, for example, and that takes time and people. At the board you do something else: there you fix what deviates, so the normal work keeps going well.',
        },
        {
          q: 'The plant manager discusses the annual targets back and forth with the departments. One department says a target cannot be reached with its current people. What is the best response?',
          options: ['Keep the target, as it belongs to the target of the plant', 'Divide the shortfall over the other departments', 'Have the department try it for a quarter first', 'Look together: more means, or a different target after all'],
          answer: 'Look together: more means, or a different target after all',
          why: 'This back and forth (catchball) is there to hear this now, and not in December. So something changes: the means or the target, and people can see it. Trying for a quarter first sounds reasonable, but the department has already said it cannot be done with these people.',
        },
        {
          q: 'A breakthrough objective calls for a real change in how work is done this year. A plant picks fifteen for next year. What is the most likely result?',
          options: ['The departments find an objective they feel responsible for', 'Attention spreads so thin that few of them really change', 'The plant improves faster because more topics are covered', 'The overview of objectives and owners becomes the board’s main report'],
          answer: 'Attention spreads so thin that few of them really change',
          why: 'A breakthrough takes people, time and attention from the leaders. With fifteen at once each goal gets a little, and at the end of the year you have started everything and finished nothing. Better to pick a few.',
        },
      ],
      practice: [
        {
          q: 'A bottling plant wants 10% more output and picks three ways to get there. Each way becomes an objective for the team below. Which team objective goes with which way?',
          kind: 'match',
          pairs: [
            ['Less time lost when switching products', 'Changeovers done within 30 minutes by June'],
            ['Fewer sudden breakdowns', 'Planned servicing of the filler never skipped'],
            ['No waiting for empty bottles', 'A day of glass stock ready each morning'],
          ],
          why: 'What the level above means to do becomes what the level below has to achieve.',
        },
        {
          q: 'In the Japanese method hoshin kanri an objective goes back and forth between two levels until both agree (catchball). Put one round in order.',
          kind: 'order',
          items: ['A draft objective goes down', 'The level below says what it can do and needs', 'The draft goes back up and is adjusted', 'Both levels agree the objective and the means'],
          why: 'The answer from below comes before the agreement. Agreeing first and asking afterwards is not catchball.',
        },
        {
          lintOk: 'select-all: the absolute word is in a right answer, there is no single key',
          q: 'Hoshin kanri shares yearly goals over departments, back and forth (catchball), with an overview of goals and owners (the X-matrix). Which signs show it has become an empty form? Select all that apply.',
          kind: 'all',
          options: ['The monthly check leads to a changed plan', 'The X-matrix is never opened after January', 'A department states what it cannot do', 'What the department answers was fixed beforehand', 'There are fifteen big yearly goals at once', 'The X-matrix links the objectives to owners'],
          answers: ['The X-matrix is never opened after January', 'What the department answers was fixed beforehand', 'There are fifteen big yearly goals at once'],
          why: 'A stated limit, a changed plan and a named owner are the method working. The other three leave it on paper.',
        },
      ],
      situation: {
        scene: 'In December the group’s vice president mails each plant its targets for next year, with the line “not for discussion”. The plant manager of a plastics plant asks you: “How am I supposed to do catchball if the numbers are already fixed?”',
        ask: 'What do you advise him?',
        model: 'I’d say the group’s number may be fixed, but the means are not. Run catchball on the means: ask each department what it can deliver, what it needs and what it doubts. Add up the commitments against the group target. If there is a gap, go back to the vice president in January with the gap, the cause and the options, such as an investment or more time.',
        rubric: [
          'Separates the fixed target from the open question of means',
          'Runs catchball inside the plant on what each department can deliver',
          'Takes any gap back to the group with options, not complaints',
        ],
        pushback: {
          lines: [
            'If I go back with a gap, he’ll think I can’t handle my plant.',
            'My department heads will just say everything is impossible. They always do.',
          ],
          model: 'Going back in January with a gap and options looks like control; missing in October without warning looks like the opposite. And catchball isn’t a request for opinions: each department brings what it can deliver and what it needs, with numbers. Shall I draft the one-page template for your department heads this week?',
          rubric: [
            'Acknowledges his worry about how it looks and about his department heads',
            'Restates why an early, reasoned gap is better than a late miss',
            'Offers a concrete tool and timing',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how hoshin kanri turns a plant goal into objectives that each department believes in.',
      terms: [
        { term: 'Hoshin kanri', def: 'Policy deployment: a planning method that cascades a few breakthrough objectives through the organisation, agreeing means at each level.' },
        { term: 'Breakthrough objective', def: 'One of a few objectives that needs a real change in how work is done.' },
        { term: 'Catchball', def: 'Passing draft objectives back and forth between levels until both agree they are ambitious and doable.' },
        { term: 'X-matrix', def: 'A one-page grid linking breakthrough objectives, annual objectives, improvement priorities, measures and owners.' },
      ],
    },
    // Expert. Adds: what a senior weighs before and during a cascade: ownership, clashes between departments, a goal that is not up for discussion, and what the MBO evidence can and cannot carry.
    {
      id: 'perf.goals.ownership',
      gist: 'A cascade can hand out numbers and take away ownership; weigh clashes, choice and management commitment before you start.',
      title: 'When a cascade removes ownership',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Researchers compared 70 studies of managing by objectives (MBO). Under which condition were the productivity gains clearly larger?',
          options: ['Goals were linked to a yearly bonus per manager', 'Top management was strongly committed to the approach', 'Employees received individual written targets', 'The goals were cascaded to the bottom within one month'],
          answer: 'Top management was strongly committed to the approach',
          why: 'Rodgers and Hunter (1991) found clearly larger gains where top management was committed.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Goals from above, owners below',
          teach: [
            'A cascade can work so neatly that nothing is left to choose. Every team receives a number and a method, and has no ownership of either. People then report on the goal instead of working on it.\n\nDecide per level what is fixed and what is open. Often the direction and the group’s number are fixed, while the team chooses the measure it watches, the means and the order of work. Say out loud which is which.',
          ],
          why: [
            'People look after what they helped shape. Where nothing is open, a missed goal is the fault of whoever wrote it.',
          ],
          simpler: [
            'Think of being asked to cook. If the guest and the time are given but you choose the dish, it is your dinner. Handed a recipe and a clock, you are following orders.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'clash',
          model: { id: 'perf.goals.ownership.clash', after: 0 },
          title: 'Departments against each other',
          teach: [
            'Each function can get a sensible goal that works against another: a goal conflict. Sales is pushed on volume and offers short delivery times; the plant is pushed on low stock and cannot keep them. Purchasing saves on price and production gets the scrap.\n\nA cascade that only runs downwards never shows this. Lay the goals of neighbouring departments side by side, find the clashes, and have the manager above both decide the order or the floor.',
          ],
          why: [
            'Each manager is judged on their own number, so each does the sensible thing for it. Only the level above can see both and choose.',
          ],
          simpler: [
            'Think of two people sharing one car. One wants to spend less on petrol, the other wants to visit more friends. Someone has to say which comes first, or they argue every weekend.',
          ],
          ask: ['r1'],
        },
        {
          id: 'evidence',
          title: 'What the MBO research says',
          teach: [
            'MBO is the best studied relative of today’s cascades. A meta-analysis (a study that pools many studies) by Rodgers and Hunter (1991) reports productivity gains in 68 of 70 studies, clearly larger where top management was strongly committed.',
            'Read it with care. Successes tend to get published more often than failures, the studies are old, and a link with commitment does not prove it causes the gain. It says nothing about OGSM or OKR by name.\n\nDeming argued against managing by numerical goals, as level 4 of the first topic explains. Both views are worth knowing before you advise a client.',
          ],
          why: [
            'A likely reason: a cascade competes with daily work for time. When the top stops asking, people below see that it can wait.',
            'A client may quote one impressive figure as proof. A senior adviser can say what it rests on and how far it reaches.',
          ],
          simpler: [
            'One likely explanation, as a picture: a new house rule. When the parents keep it themselves and ask about it, it tends to stick. When they announce it once and forget, so does everyone else.',
            'Think of holiday stories. People tell you about the trips that went well. From those alone you cannot tell how often a trip like that goes wrong.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'questions',
          title: 'Questions before you cascade',
          teach: [
            'Ask these before anything is split up. What is fixed, and what may the level below decide? Which departments will feel this goal pull against theirs? Who at the top will ask about it every month, and what will they give up for it? What will happen to the person who reports a gap?\n\nLevel 3 ran catchball on the means of a fixed target. If even the means are fixed, say honestly that this is an instruction, and do not call it catchball.',
          ],
          why: [
            'These answers decide whether people will tell the truth about progress. Once the numbers are out, they are much harder to change.',
          ],
          simpler: [
            'Think of agreeing to help a friend move. You first ask what day, what you decide yourself, who else is carrying and what happens if something breaks. Afterwards is too late.',
          ],
          example: {
            kind: 'faded',
            text: 'A group tells its plastics plant: stock down by 30%, not for discussion. The same year, the group tells sales: 15% more volume, with delivery within five days. Nobody has put the two side by side. The plant manager wants to cascade the stock goal to his teams next week.',
            ask: 'What do you advise him to do first?',
            reveal: 'Put the two goals next to each other and show where they clash: short delivery times usually need stock somewhere. Take that to the level above both, with options, and ask which comes first or what floor each gets, such as a delivery level that may not drop.\n\nCascade only after that, and tell the teams what is fixed and what they may choose.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Before we split this up: which part may they decide themselves?”',
      recall: [
        {
          q: 'A director wants every team to get its number and method from head office. What is the best reply?',
          kind: 'best',
          options: ['Agree, because identical methods will make the results easy to compare', 'Fix the direction and number, and leave the teams room in the means', 'Let the teams choose their own direction, number and method freely', 'Send out the numbers first, then ask the teams for their comments'],
          answer: 'Fix the direction and number, and leave the teams room in the means',
          close: 'Send out the numbers first, then ask the teams for their comments',
          why: 'It keeps the line to the group goal and gives the team something to own. Comments after the fact change little.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Sales is judged on volume, the plant on low stock, and the two keep clashing. Who should settle it, and how?',
          options: ['The two team leaders, by splitting the difference weekly', 'The manager above both, by setting which goal comes first', 'The planner, by changing the schedule whenever one complains', 'Sales, because the customer’s order has priority'],
          answer: 'The manager above both, by setting which goal comes first',
          why: 'Neither side can give up its own number alone. The level above can order the goals or set a floor.',
        },
        {
          q: 'A client says: “Research proves that breaking goals down to teams works, 68 out of 70 studies.” You know that research. What is the best reply?',
          kind: 'best',
          options: ['“That settles it, so we can roll the cascade out this month.”', '“That was about managing by goals; a committed top gained more.”', '“That research is rather old, so we can simply ignore its result.”', '“Deming showed that goals do harm, so drop the cascade.”'],
          answer: '“That was about managing by goals; a committed top gained more.”',
          close: '“That research is rather old, so we can simply ignore its result.”',
          why: 'The studies were about managing by objectives (MBO). It says what was studied and what went with larger gains, without claiming cause. Age is a fair caution, but no reason to throw the finding away.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Head office gives a target that must be broken down step by step to the teams. What is the best question to ask first?',
          kind: 'best',
          options: ['Which template shall we use so the pages look alike?', 'What is fixed here, and what may the level below decide?', 'How soon can the teams have their numbers on the board?', 'Which team leader is most likely to object to the number?'],
          answer: 'What is fixed here, and what may the level below decide?',
          close: 'Which team leader is most likely to object to the number?',
          why: 'It sets out where ownership can exist. Knowing who objects helps, but the reason for the objection matters more.',
        },
      ],
      practice: [
        {
          q: 'Company goals have been broken down step by step to the teams. Which signs suggest the teams no longer see them as their own? Select all that apply.',
          kind: 'all',
          options: ['A team asks for help to close a gap', 'Teams report the number but do not act on it', 'A missed goal is blamed on whoever set it', 'A team proposes another way to measure', 'No team chose any part of its means'],
          answers: ['Teams report the number but do not act on it', 'A missed goal is blamed on whoever set it', 'No team chose any part of its means'],
          why: 'Asking for help and proposing a better measure are what owners do.',
        },
        {
          q: 'A review of 70 studies on managing by goals (MBO): 68 found productivity gains, more where top management was committed. A colleague says three things. How do you treat each?',
          kind: 'match',
          pairs: [
            ['“Most studies showed gains”', 'Reported finding'],
            ['“Top commitment causes the larger gains”', 'Not proven by a link alone'],
            ['“So OKR, a newer goal method, works”', 'Not what was studied'],
          ],
          why: 'Keep the finding, the explanation and the leap to another method apart.',
        },
        {
          q: 'Group head office imposes a target on a plant that is “not for discussion”. You are going to translate it with the teams. Put the steps in order.',
          kind: 'order',
          items: ['Say which part is fixed and which is open', 'Compare the open part with neighbouring departments’ goals', 'Go back and forth on means to resolve the clashes', 'Report upwards what still cannot be done, with options'],
          why: 'First be honest about the room there is, then look for clashes, then work on the means, and bring back what does not fit.',
        },
      ],
      situation: {
        scene: 'A regional manager at a grid operator has cascaded eight targets to each maintenance team, with the method prescribed for every one. Six months later the figures arrive on time, but no team has proposed a single improvement. He asks you: “Why don’t they take ownership?”',
        ask: 'What do you tell him, and what do you propose?',
        model: 'I’d say the teams have nothing of their own to take: the numbers and the methods are all set. I’d propose keeping the direction and one or two targets fixed, moving the rest to figures we only watch, and letting each team choose how to reach its targets. I’d also ask what happened the last time a team said something would not work.',
        rubric: [
          'Links the lack of ownership to the way the goals were set',
          'Proposes what stays fixed and what the teams may choose',
          'Asks how doubts and gaps are received',
        ],
        pushback: {
          lines: [
            'If I let them choose, every team will do it differently.',
            'Head office expects all eight. I can’t just drop six.',
          ],
          model: 'Some difference is the point: their work differs. The figures stay comparable if the measure is the same and only the means differ. You don’t need to drop any of the eight: six can be watched, two worked on. Shall we pick those two with one team first, and see what they come up with?',
          rubric: [
            'Takes comparability and head office seriously',
            'Separates figures to watch from goals to work on',
            'Proposes a small trial with one team',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what you check before cascading a group target into a plant.',
      terms: [
        { term: 'Ownership', def: 'People treating a goal as theirs: they act on it and speak up about it.' },
        { term: 'Goal conflict', def: 'Two goals where doing better on one makes the other harder.' },
        { term: 'Meta-analysis', def: 'A study that pools the results of many studies on the same question.' },
      ],
    },
  ],
};
