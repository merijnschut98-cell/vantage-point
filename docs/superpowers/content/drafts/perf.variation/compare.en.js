// perf.variation (English, draft): topic V2 Fair comparisons, four levels: someone is always last, after a bad week comes a better one, small numbers and league tables, the comparison senior management makes.
// The words noise and signal and the rule for red come from V1 and are not explained again here. All examples and figures are made up; studies are named in the lessons with their limits.
export default {
  lessons: [
    {
      id: 'perf.variation.fair',
      gist: 'Before comparing two teams, check that you compare like with like, and look at more than one week.',
      title: 'Who is at the bottom?',
      pre: [
        {
          q: 'Six teams do equally good work. You rank them by this week’s figure. What do you expect?',
          options: [
            'They share first place, because they work equally well',
            'This week’s order will stay the same in the coming weeks',
            'The team that ends up last did something wrong this week',
            'One team ends up last, even though it is no worse',
          ],
          answer: 'One team ends up last, even though it is no worse',
          why: 'Figures move from week to week by chance. Put them in a row and someone comes out at the bottom.',
        },
      ],
      parts: [
        {
          id: 'last',
          title: 'Someone is always last',
          teach: [
            'Suppose six teams are exactly equally good. Each team had 50 orders this week, and every order had the same chance of being on time. The chart shows the share on time per team. The dashed line at 85 is the average.\n\nStill, there are 10 points between top and bottom. That is noise: the ordinary ups and downs of a number. A ranking turns chance into a loser, and next week it may be someone else.',
          ],
          why: ['Telling off the last team for noise teaches it nothing and costs trust. So you first ask whether the gap means anything.'],
          simpler: ['Picture six people who each toss a coin ten times. Someone gets the fewest heads. That person does not toss worse; in a new round it will probably be someone else.'],
          pictures: [{ id: 'perf.variation.fair.six', alt: 'Horizontal bars: six equally good teams ranked by one week’s figure, with a line at the average.' }],
          ask: ['r0', 'c1'],
        },
        {
          id: 'same',
          title: 'Are you comparing like with like?',
          model: { id: 'perf.variation.fair.same', after: 0 },
          teach: [
            'Before you compare two teams or plants, ask three questions.\n\nDo they count in the same way? See Changing a definition, under Comparing plants.\n\nIs it the same period? A holiday week next to a normal week says little.\n\nDo they do the same kind of work? A team with many urgent jobs scores differently. Why a total can then mislead is in When the total tells a different story.',
          ],
          why: ['If one of the three is no, the gap measures something other than how well a team works.'],
          simpler: ['Picture two runners. One ran on flat ground, the other up a hill, and one timed from the start line, the other from the first sign. That is no comparison at all.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'weeks',
          title: 'More than one week',
          teach: [
            'Put the two teams side by side week after week. The chart shows team A and team B over twelve weeks. The axis starts at 70, not at zero. The lines keep crossing: one is on top, then the other. Both have an average of 85. So you see no lasting difference.\n\nIf one line stays below the other nearly all the time, it is worth a closer look. What a signal is, you read in Reading a chart with limits.',
          ],
          why: ['One week is too little to tell one team from another. Over several weeks you see whether it is chance that swaps or a gap that stays.'],
          simpler: ['Picture two friends playing darts. After one throw you do not know who is better. After a whole evening you see whether one is ahead all the time or they take turns.'],
          pictures: [{ id: 'perf.variation.fair.two', alt: 'Two lines over twelve weeks, team A and team B, crossing again and again.' }],
          example: {
            kind: 'worked',
            text: 'Made-up example. Last week team North finished 88 percent on time and team South 79. The manager wants to speak to South.\n\nSame counting? Yes, both use the promised date. Same period? Yes. Same work? No: South got most of the urgent faults that week. More weeks? In ten weeks North was on top six times and South four times.\n\nConclusion: there is no ground to call South worse. Do look at how the urgent work is shared out.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'What you hear at the client: “Team South is bottom again, something has to happen.”',
      recall: [
        {
          q: 'The manager says: “Team F is last of the six, I am going to take it up with them.” What do you say?',
          options: [
            '“Do that today, then the team knows the ranking counts.”',
            '“Better speak to the six teams, then nobody is singled out.”',
            '“First ask them what went wrong this week, then you know the cause.”',
            '“Were they at the bottom in earlier weeks too? I will check that first.”',
          ],
          answer: '“Were they at the bottom in earlier weeks too? I will check that first.”',
          why: 'One last place can be chance. The weeks before show whether there is a lasting gap. Speaking to all six solves nothing, and if you ask for a cause you will get one, even when it was chance.',
        },
        {
          kind: 'all',
          q: 'You want to compare two plants on late orders. What do you check first? Choose all correct answers.',
          options: [
            'Whether they count “late” in the same way',
            'Whether the figures cover the same weeks',
            'Whether the plants employ equally many people',
            'Whether they do the same kind of work',
            'Whether the plants were given the same target',
          ],
          answers: ['Whether they count “late” in the same way', 'Whether the figures cover the same weeks', 'Whether they do the same kind of work'],
          why: 'Counting, period and kind of work decide whether the figures can be compared. The number of people and the target do not tell you whether the figures measure the same thing.',
        },
        {
          q: 'Team East has a lower on-time percentage than team West in eleven of the twelve weeks. They count the same way and do the same kind of work. The manager asks what you make of it. What do you say?',
          options: [
            '“East does worse work, so East has to write a plan.”',
            '“This no longer looks like chance. I want to find out why.”',
            '“With two teams one has to be below, so this is chance.”',
            '“West was below for one week, so they just swap.”',
          ],
          answer: '“This no longer looks like chance. I want to find out why.”',
          why: 'With two equally good teams the place keeps changing. Below in eleven of twelve weeks is then very unlikely. You do not know the reason yet, so it is too early to judge East.',
        },
        {
          q: 'Plant 1 counts an order as on time if it meets the promised date, plant 2 uses the changed date. What do you do?',
          options: [
            'First agree on one way of counting and only then compare',
            'Take the difference off plant 2’s figure by hand',
            'Compare the figures and put the counting in a footnote',
            'Leave plant 2 out of the comparison until next year',
          ],
          answer: 'First agree on one way of counting and only then compare',
          why: 'Without the same counting you measure two things. With a footnote the ranking still stands, and subtracting by hand is guessing.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A manager asks which of two teams is better. Put your steps in order.',
          items: [
            'Check that the two teams measure the same thing',
            'Put their weeks next to each other in one chart',
            'See whether one team stays below the other',
            'Say what you see, even if that is “no difference”',
          ],
          why: 'First whether they can be compared, then the figures over time, and only then a judgement.',
        },
        {
          kind: 'best',
          q: 'A shift leader asks: “Why are we last?” You do not know yet. What is the best answer?',
          options: [
            '“I will find out, but assume you are missing something.”',
            '“That is not for me to say, ask the manager.”',
            '“Being last is pure chance, you need not do anything.”',
            '“I cannot see it yet. I will first look at the weeks before.”',
          ],
          answer: '“I cannot see it yet. I will first look at the weeks before.”',
          close: '“That is not for me to say, ask the manager.”',
          why: 'Saying honestly what you do not know yet, with the next step, keeps them with you. Passing them on leaves them hanging, and saying it is chance is something you do not know either.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator a ranking of six teams hangs on the board. The operations manager says: “Team Delta is at the bottom. I want an improvement plan from them on Friday.” You have only seen this week’s figure.',
        ask: 'What do you say?',
        model: 'I understand that last place stands out. But with six teams one is always at the bottom, even if they are equally good. May I first put the figures of the weeks before side by side and check whether Delta does the same kind of work? I will have that on Wednesday, well before Friday.',
        rubric: ['Explains that someone is always last', 'Asks for more weeks and the kind of work', 'Says when they will come back'],
        pushback: {
          lines: ['The figure is the figure, last is last.', 'If I do nothing, they will think it does not matter.'],
          model: 'The figure is right, I do not dispute that. The question is whether the gap stays. Do tell them it counts and that we look together on Wednesday. If Delta is below week after week, a plan is in order.',
          rubric: ['Accepts the figure', 'Holds on to looking over more weeks first', 'Says when the manager is right'],
        },
      },
      sayIt: 'Explain in 60 seconds why someone is always last in a ranking.',
      terms: [
        { term: 'Ranking', def: 'Teams or sites in order of their figure.' },
        { term: 'Period', def: 'The time over which a figure was counted.' },
      ],
    },
    {
      id: 'perf.variation.regress',
      gist: 'After an extreme week usually comes a more ordinary one, so compare an action with the usual level, not the worst week.',
      title: 'After a bad week comes a better one',
      pre: [
        {
          q: 'A team had its worst week of the year. The leader does nothing special. What do you expect the week after?',
          options: [
            'Another bad week, because it is now going the wrong way',
            'The same kind of week, until someone changes the work',
            'A more ordinary week, even though nobody changed anything',
            'The best week of the year, to make up for the loss',
          ],
          answer: 'A more ordinary week, even though nobody changed anything',
          why: 'An extreme result is often partly bad luck. That luck rarely comes twice in a row, so the next week is usually closer to normal.',
        },
      ],
      parts: [
        {
          id: 'extreme',
          title: 'Extremes rarely stay extreme',
          teach: [
            'The chart shows three weeks of six equally good teams. Nobody changed anything. Each week a different one is the lowest team, and the team that was lowest last week comes back up. A ring is the lowest team, a square last week’s lowest.\n\nThis is called regression to the mean. After an extreme value, up or down, usually comes a more ordinary one.\n\nIf a point lies outside the limits, do not wait: check the count first, then look for the cause in the work.',
          ],
          why: ['If you do not know this, you see each recovery as a result of what you did, and each drop as a sign that things are going wrong.'],
          simpler: ['Picture a bad day on the bike: headwind, a flat tyre, red lights. The next day you usually go faster without doing anything different. That is how ordinary it is.'],
          pictures: [{ id: 'perf.variation.regress.three', alt: 'Three weeks with the same six teams. The lowest team gets one mark, and last week’s lowest team another.' }],
          ask: ['r0'],
        },
        {
          id: 'blame',
          title: 'Telling off seems to work',
          teach: [
            'Team C and team D are equally good. In week 6 they both have a bad week. Team C gets a telling-off, nobody says anything to team D.\n\nWhat do you expect of week 7, for team C and for team D? Think of your answer first and then go on.',
            'The ring is the bad week. After it both teams are back around the usual level of 85, with and without a telling-off. The axis starts at 70, not at zero.\n\nIf you grumble after a bad week, things often improve. If you praise after a good week, they often drop. Tversky and Kahneman described flight instructors who concluded from this that punishment helps and praise harms. That conclusion is wrong. It was a discussion, not an experiment. Whether a telling-off ever helps, you cannot see here.',
          ],
          why: ['Predicting first shows the gap between what you think helped and what would have happened anyway.', 'That is how a manager grows stricter than they want to be, because strictness seems to work and a compliment does not.'],
          simpler: [null, 'Picture a child who sleeps badly and well again the next night, with or without a lecture. Whoever gave the lecture thinks it helped, though it might have come by itself.'],
          pictures: [{ id: 'perf.variation.regress.blame', alt: 'Two lines over ten weeks. Both teams have a bad week of 74 in week 6 and are back around 85 after it; only team C got a telling-off.' }],
          ask: ['r1'],
        },
        {
          id: 'action',
          title: 'Did the action help?',
          model: { id: 'perf.variation.regress.action', after: 0 },
          teach: [
            'After the worst month someone starts an action. The next month is better, and the action gets the credit. But compared with the worst month almost anything looks like an improvement.\n\nSo compare with the usual level of the months before. If the month after the action is about there, nothing has been shown yet.',
          ],
          why: ['An action that does nothing can then stay alive and cost money and time, because the chart seems to prove it right.'],
          simpler: ['Picture pain that is at its worst on the day you buy a remedy. A week later it is less. That may be the remedy, or the recovery that was coming anyway.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'checks',
          title: 'Three checks',
          model: { id: 'perf.variation.regress.checks', after: 0 },
          teach: [
            'You can run three checks yourself.\n\n1. Compare with the usual level over more weeks or months, not with the worst one.\n2. Look at a team where nothing was done, preferably after a bad month too. If it rises just as much, the rise is not necessarily due to the action.\n3. Wait and see whether it stays higher.\n\nResearchers use a comparison group for the same reason.',
          ],
          why: ['With these three checks you can say honestly whether something has changed, even if the answer is “we do not know yet”.'],
          simpler: ['Picture a new fertiliser. You look at the plant that got it, at a plant without it, and whether the difference is still there after a month. One nice week says little.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A crew delivers 85 percent on time on average; the months of the past year lay between 74 and 94. In March it was 74, and the manager started a daily meeting. April is 84.\n\nAgainst March that looks like a gain of 10 points. Against the usual level April is ordinary. The crew next door, with no meeting, also went from 75 to 85.\n\nConclusion: no proof yet that the meeting did anything. Watch for three more months, against 85.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear at the client: “Since I took it up with them, things are good again.”',
      recall: [
        {
          q: 'After an unusually good week the leader praises the team. The week after the figure falls. What is most likely?',
          options: [
            'The compliment made the crew lazy',
            'The good week was counted wrongly and is now put right',
            'The crew pushed back because it felt watched',
            'A more ordinary week came, whatever the leader said',
          ],
          answer: 'A more ordinary week came, whatever the leader said',
          why: 'After an extreme result upwards usually comes something more ordinary. Whether the compliment did anything cannot be seen from these two weeks.',
        },
        {
          q: 'Team B had a bad week and got a telling-off from the manager. The week after, it went better. The manager says: “See, that works.” What do you say?',
          options: [
            '“Then we know a telling-off works, do it more often.”',
            '“Tellings-off do not work, that has been proven.”',
            '“Good. Let’s take it up with them weekly now, then it stays.”',
            '“Good. Would it not have got better after such a week anyway?”',
          ],
          answer: '“Good. Would it not have got better after such a week anyway?”',
          why: 'After a bad week usually comes a better one. That one week does not show that the telling-off did it, nor that tellings-off never help.',
        },
        {
          q: 'An action started after the worst month. The next month is much better. What do you compare that month with?',
          options: [
            'With the usual level of the months before',
            'With the worst month, because the action started then',
            'With the same month in the best year',
            'With the target senior management set for next year',
          ],
          answer: 'With the usual level of the months before',
          why: 'Compared with the worst month almost any next month looks better. The usual level shows whether something has really been added.',
        },
        {
          kind: 'all',
          q: 'A team says their new meeting helps. Which checks can you do? Choose all correct answers.',
          options: [
            'Compare with the level of the months before',
            'Look mainly at the first week after the start',
            'Look at a team without the meeting over the same weeks',
            'Watch for a few months whether it stays higher',
            'Ask whether the team likes the meeting',
          ],
          answers: ['Compare with the level of the months before', 'Look at a team without the meeting over the same weeks', 'Watch for a few months whether it stays higher'],
          why: 'These three show whether the figure really shifted. One week is too short, and whether they like it says nothing about the figure.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'After the worst month of the year one team brought in a new checklist. The month after, it went better. The director wants to bring the list in for all teams at once. What is the best advice?',
          options: [
            '“Good idea, the sooner the other teams join in, the better.”',
            '“Do not do it, the improvement was surely just chance.”',
            '“First watch a few months, with a team without the list too.”',
            '“First ask who likes the list, and then decide.”',
          ],
          answer: '“First watch a few months, with a team without the list too.”',
          close: '“Good idea, the sooner the other teams join in, the better.”',
          why: 'After a very bad month usually comes a better one by itself. So you do not yet know whether the list helps, nor that it does nothing. Watching costs little. Roll it out if the difference stays.',
        },
        {
          kind: 'match',
          q: 'Three managers tell what happened to their weekly number after they did something. Match each remark with what is probably going on.',
          pairs: [
            ['“I gave them a stern talk and the week after it improved.”', 'A more ordinary week after a bad one'],
            ['“I paid them a compliment and the week after it slipped.”', 'A more ordinary week after a good one'],
            ['“Since we measure daily, it has been higher for months.”', 'Something seems to have really changed'],
          ],
          why: 'People usually give a stern talk or a compliment after an extreme week, and a more ordinary week follows. A difference that stays for months needs another explanation than chance.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a maintenance company the team leader says: “March was 74 percent on time, I gave them a good talking-to, and April was 86. It works.” You have seen the months of the past year: they lay between 74 and 94, with an average of 85.',
        ask: 'What do you say?',
        model: 'Good that April went well. Against March it looks like a big step, but April is around the usual level of 85. That could be expected after such a month even without the talk. Shall we hold the next three months against 85 and also look at a crew that heard nothing?',
        rubric: ['Compares April with the usual level', 'Says the recovery could have come without the talk', 'Proposes a concrete check'],
        pushback: {
          lines: ['So you are saying my talk did nothing.', 'If I say nothing after such a month, they will think it is fine.'],
          model: 'No, I am not saying that. With one month we cannot see it. Talking after a bad month is fine, do carry on. I would only not yet draw the conclusion that it works.',
          rubric: ['Does not dismiss the talk', 'Holds on to one month not being enough', 'Lets the team leader keep talking'],
        },
      },
      sayIt: 'Explain in 60 seconds why a telling-off after a bad week seems to work.',
      terms: [
        { term: 'Regression to the mean', def: 'After an extreme value usually comes a more ordinary one.' },
        { term: 'Usual level', def: 'What a figure moves around over several weeks or months.' },
        { term: 'Comparison group', def: 'A team where nothing was done, to set beside it.' },
      ],
    },
    {
      id: 'perf.variation.smallcounts',
      gist: 'With small numbers one case weighs heavily, so show the count, pool periods, or group instead of ranking.',
      title: 'Small numbers and league tables',
      pre: [
        {
          q: 'Of 6 sites, the two smallest sit at the very top and the very bottom of the ranking. What is the most likely reason?',
          options: [
            'Small sites are managed worse than large ones',
            'With a small number one order weighs very heavily',
            'Large sites count their orders in a different way',
            'The ranking was made on the wrong date',
          ],
          answer: 'With a small number one order weighs very heavily',
          why: 'One late order in five is twenty points. In two hundred it is half a point. So small sites shoot to both ends.',
        },
      ],
      parts: [
        {
          id: 'small',
          title: 'Small means jumpy',
          teach: [
            'The chart shows six made-up sites, with the share of orders on time. A ring is a small site: those are at the top and at the bottom. The large ones lie close together. With 5 orders one late order is 20 points, with 200 it is half a point.\n\nThe statistician Wainer described this for kidney cancer by American county: both the lowest and the highest rates came from thinly populated counties. Sometimes size itself also matters; both can be true.',
          ],
          why: ['If you do not know this, you give the smallest site the prize or the blame, while the number explains most of it.'],
          simpler: ['Picture a quiz with two questions next to a quiz with a hundred. With two, it is easy to get all right or all wrong. With a hundred, everyone ends up closer to their own level.'],
          pictures: [{ id: 'perf.variation.smallcounts.sites', alt: 'Horizontal bars: six ranked sites, with the number of orders in each name. The small sites are at the top and the bottom.' }],
          ask: ['r0'],
        },
        {
          id: 'count',
          title: 'Count next to percentage',
          model: { id: 'perf.variation.smallcounts.count', after: 0 },
          teach: [
            'Show the number next to the percentage, such as 3 of 5. Then the reader sees how much the figure can carry. Pooling periods helps with small numbers. Add up all orders of those months, add up all orders on time, and only then divide.\n\nAccident figures work the same way: see Safety indicators: LTIF, leading indicators and Campbell’s law.',
          ],
          why: ['A percentage without a number invites comparison. With the number beside it, the reader asks the right question by themselves.'],
          simpler: ['Picture a restaurant with two reviews of five stars. You also look at how many people voted. Over a whole year more people vote, and then the figure says more.'],
          ask: ['r1'],
        },
        {
          id: 'group',
          title: 'Rank or group',
          model: { id: 'perf.variation.smallcounts.group', after: 0 },
          teach: [
            'A ranking gives places 1 to 6, even when the gap is chance. Grouping is fairer: clearly better, ordinary, clearly worse, with most sites in “ordinary”. Limits decide what “clearly” means; they are in the next step. If a site has too few orders, say so.\n\nWhat a ranking can do to people is in the lesson Measuring to learn or to judge in the module Behaviour and incentives. Limits for counts are in Choosing the right control chart.',
          ],
          why: ['An order suggests that place 3 is better than place 4. A group says what you can actually see.'],
          simpler: ['Picture marks for an essay. A difference of one tenth says little. Saying “good, pass, fail” is fairer than giving everyone a place of their own.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'funnel',
          title: 'How far does chance go?',
          teach: [
            'How small a site is decides how far chance can push its figure. Suppose all sites are equally good, with an average of 85 percent. See what then fits chance:\n\n• 5 orders: 20 to 100 percent\n• 20 orders: 55 to 100 percent\n• 100 orders: 73 to 95 percent\n• 400 orders: 79 to 90 percent\n\nThose are the limits for that size. You do not have to work them out; ask an analyst for them.',
            'If a site is inside its limits, its place in a ranking tells you nothing. If it is outside, that is a signal: check the count first, then look for the cause in the work.\n\nIn one chart this is a funnel plot. Each dot is a site. Further right means more orders; upwards is the percentage on time, from 50. The dashed line is the average. The dotted lines are the limits: by chance alone a site almost never falls outside. One site lies outside the limits: the ring.',
          ],
          why: ['A small site may stray further than a large one. With one limit for everybody the smallest keeps getting the blame or the prize.', 'That way you only visit where something is probably going on, and not whoever had bad luck this month.'],
          simpler: ['Picture a coin. Toss it five times and it may be heads five times. Toss it a hundred times and you always end up somewhere around half. The more tosses, the smaller the part chance plays.', null],
          pictures: [{ id: 'perf.variation.smallcounts.funnel', alt: 'Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit.' }],
          example: {
            kind: 'faded',
            text: 'Made-up example. Four depots, late deliveries this month: depot North 1 of 4, depot East 45 of 300, depot South 80 of 320, depot West 2 of 6. Senior management wants a ranking on Friday.',
            ask: 'What do you show, and what do you say about depot South?',
            reveal: 'No ranking. Show the number for each depot: 1 of 4, 45 of 300, 80 of 320, 2 of 6. North and West are too small to rank; pool more months. South has 25 percent late and East 15, both on three hundred orders or more. That gap is too large to ignore. First ask whether they count the same way and do the same kind of work.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear at the client: “Depot West is our best this year and the worst of last month.”',
      recall: [
        {
          q: 'A small site is on time 100 percent and sits at the top. Senior management wants to copy its method everywhere. What do you say?',
          options: [
            '“Good plan, a score of 100 percent speaks for itself.”',
            '“Small sites do not count, you can leave them out.”',
            '“With so few orders that can be chance. Shall we look over a year?”',
            '“Better give the prize to the largest site, it does the most work.”',
          ],
          answer: '“With so few orders that can be chance. Shall we look over a year?”',
          why: 'With few orders 100 percent is soon reached. Over a year you see whether it stays. Leaving it out or rewarding the largest does not change that you do not know yet.',
        },
        {
          q: 'A site has few orders, so you pool three months into one percentage of late orders. For each month you know how many orders there were and how many came late. How do you work it out?',
          options: [
            'Take the average of the three monthly percentages',
            'Use the month with the most orders as the figure',
            'Take the best of the three months as the figure for the site',
            'Add up late orders and all orders and then divide',
          ],
          answer: 'Add up late orders and all orders and then divide',
          why: 'That way a busy month counts for more than a quiet one. With the average of three percentages a month with few orders weighs just as much, and that distorts the picture.',
        },
        {
          kind: 'all',
          q: 'The manager wants eight depots ranked by the percentage of orders delivered on time. Some depots have only few orders. What can you better propose? Choose all correct answers.',
          options: [
            'A ranking that shows one decimal place more',
            'The depots with their percentage and number of orders beside them',
            'The average of the eight percentages as one figure',
            'Three groups: clearly better, ordinary, clearly worse',
            'A list of the depots with the lowest percentage',
          ],
          answers: ['The depots with their percentage and number of orders beside them', 'Three groups: clearly better, ordinary, clearly worse'],
          why: 'The number of orders and the groups show what you really know. A ranking pretends every difference means something, and one average hides which depot stands out.',
        },
        {
          q: 'All sites together deliver 85 percent on time, one small site 70. An analyst works out that a site working just as well as the rest can land between 55 and 100 percent with so few orders. Those are its limits. What do you say?',
          options: [
            'It is 15 points lower, so something is wrong',
            'It is doing fine, because it is inside the limits',
            'That 70 can quite simply be down to chance',
            'The limits are too wide to be of any use here',
          ],
          answer: 'That 70 can quite simply be down to chance',
          why: '70 is within what chance can give. That does not prove the site is doing well: more months together tell you more. With few orders each one weighs heavily, so the limits are that wide.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'The director says: “I want to know who the worst site is, full stop.” What is the best answer?',
          options: [
            '“I cannot say, because chance plays a part in this.”',
            '“Here is the ranking, the bottom one is the worst.”',
            '“I will show who clearly stands out and who does not yet.”',
            '“Give me a month, then the ranking is settled.”',
          ],
          answer: '“I will show who clearly stands out and who does not yet.”',
          close: '“I cannot say, because chance plays a part in this.”',
          why: 'That gives the director an answer that is right. Refusing gives nothing, and the bottom of a list is not automatically the worst, not even after a month.',
        },
        {
          kind: 'match',
          q: 'Match each situation with what you do to show it fairly.',
          pairs: [
            ['A site with four orders a month', 'Pool periods'],
            ['A percentage on a screen with no further explanation', 'Add the number'],
            ['Eight depots and a request for an order', 'Divide into groups'],
          ],
          why: 'Few cases calls for a longer period, a bare percentage for the number and a request for an order for groups.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a regional company depot West is at the top with 100 percent on time, on 4 orders. Depot South is at the bottom with 82 percent of 250 orders. The director wants to reward West and take South to task.',
        ask: 'What do you say?',
        model: 'May I say one thing first? West had four orders, so 100 percent is soon reached. South has 250, so that figure says more. I would put the numbers beside them and look over a year. For South I would ask the analyst for limits before we take anyone to task.',
        rubric: ['Says West has too few orders to be ranked', 'Puts the numbers beside the percentages', 'Proposes looking over more time or with limits'],
        pushback: {
          lines: ['Then I reward nobody, and that motivates nobody.', 'South is simply at the bottom, I can see that myself.'],
          model: 'You can reward, just not on four orders. Pick something West can steer itself and that shows over more time. For South I would first check, with limits, whether 82 is clearly below the rest. If it is, a talk is fair.',
          rubric: ['Does not dismiss the value of rewarding', 'Holds on to numbers before a judgement', 'Says when a talk with South is fair'],
        },
      },
      sayIt: 'Explain in 60 seconds why small sites so often sit at the top and the bottom.',
      terms: [
        { term: 'Funnel plot', def: 'A chart with each site as a dot and limits that come closer together as the number grows.' },
        { term: 'Pooling periods', def: 'Adding up more weeks or months so that there are enough cases.' },
      ],
    },
    {
      id: 'perf.variation.boardcompare',
      gist: 'See what a comparison with last year, budget or year to date hides, and bring a better one yourself, in private.',
      title: 'The comparison senior management makes',
      pre: [
        {
          q: 'This month on-time delivery is 85 percent, the same month last year was 96. The director is shocked. What do you want to know first?',
          options: [
            'Whether that month last year was an ordinary month',
            'Who was responsible for delivery this month',
            'How large the fall was in percentage points',
            'Whether the director was this shocked last year too',
          ],
          answer: 'Whether that month last year was an ordinary month',
          why: 'An odd month last year can cause the fall, even when this month is ordinary. Looking for a name does not help as long as you do not know whether anything is wrong.',
        },
      ],
      parts: [
        {
          id: 'lastyear',
          title: 'Against last year',
          teach: [
            'Putting December next to December is smart when there is a season. But then you measure against one month, and that month may be an outlier.\n\nThe chart shows 24 months; the axis starts at 70, not at zero. The usual level is about 85. The ring is the same month last year: 96. The square is this month: 85, quite ordinary. Still, senior management sees a fall of 11 points. Also ask what was different last year: a counting error, or something good you can repeat?',
          ],
          why: ['A fall against an outlier leads to action against nothing, and a rise against a bad month to praise without reason.'],
          simpler: ['Picture someone saying they sleep much less than on holiday. That is true, but the holiday was the exception. You want to know how they sleep in an ordinary week.'],
          pictures: [{ id: 'perf.variation.boardcompare.years', alt: 'A line over 24 months around 85 percent, with a peak in month 12 and a mark at month 24.' }],
          ask: ['r0'],
        },
        {
          id: 'budget',
          title: 'Against budget',
          teach: [
            'A budget is an estimate made months earlier, sometimes as a negotiation. A gap may say that the work went differently, or that the estimate was wrong.\n\nSo ask: how was this budget made, and has anything changed since, such as the number of orders or the price of materials?',
          ],
          why: ['If the estimate was wrong, the team gets praise or blame for a guess that someone else made months earlier.'],
          simpler: ['Picture a holiday budget. You spent more because prices rose and you stayed an extra day. That says nothing about how careful you were, but something about the estimate.'],
          ask: ['r1'],
        },
        {
          id: 'ytd',
          title: 'What the year figure hides',
          teach: [
            'Year to date adds all the months together. A good start can cover a bad quarter.\n\nThe chart shows the figure per month and the year to date, with the same number of orders each month. The axis starts at 75, not at zero. January to March were 95, then 83, 82 and 84. In June the year to date is 89: above the target of 88, while all of the last three months were below it.',
          ],
          why: ['A green year figure draws attention away from a problem that has been running for three months.'],
          simpler: ['Picture a savings jar that still looks full after a good start. If you only spent during the last months, you only see it when you look month by month.'],
          pictures: [{ id: 'perf.variation.boardcompare.ytd', alt: 'Two lines over six months: the value per month and the year to date, with a line for the target.' }],
          ask: ['r2', 'c1'],
        },
        {
          id: 'better',
          title: 'Bring a better comparison',
          teach: [
            'Do not only say that a comparison is wrong, bring a better one. For example the last twelve months in one line, or this month next to the usual level, or the last three months next to the target.\n\nKeep it on one page, with source and period. Then the other person can check it.',
          ],
          why: ['Criticism without an alternative feels like an attack. A better picture gives the other person something to work with.'],
          simpler: ['Picture a friend saying your route is a detour. It helps only if they also show you the map. With the map you can choose for yourself.'],
          ask: ['r3'],
        },
        {
          id: 'polite',
          title: 'Disagreeing politely',
          teach: [
            'Ask for a word in private, before the meeting. Start with what is right: “That is right, we are eleven points down.” Then put your comparison beside it, as a question: “May I show you the other months?” Let them show it to the rest.\n\nIf you only hear it in the meeting, wait until afterwards. If a decision is about to be made, ask: “May I add one chart?”\n\nThis comes from practice, it has not been studied. If in doubt, ask your project lead first.',
          ],
          why: ['Whoever is proved right in a room often loses the conversation afterwards. In private the other person can change their view without loss.'],
          simpler: ['Picture spinach in your boss’s teeth. You do not say it in the meeting, but you do say it quietly aside. They can fix it themselves.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. The director has the slide ready: “On-time delivery 11 points down on last year.” The meeting is tomorrow. You know that month 12 last year was 96 and the other months around 85.',
            ask: 'What do you do today?',
            reveal: 'Ask whether they have five minutes. Start with what is right: “The eleven points are correct.” Then ask: “May I show you the 24 months? That one month last year was an outlier.” Give them the chart and let them choose what to do with it.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear in projects: “We have dropped eleven points against last year.”',
      recall: [
        {
          q: 'Senior management says: “On-time delivery is eleven points down on the same month last year.” You know that month last year stood far above the months around it. What do you say?',
          options: [
            '“The fall is there, but that month last year was unusually high.”',
            '“That is just chance, a fall like this is part of the figure.”',
            '“Better compare with last month, that gives a fairer picture.”',
            '“You are right, we must do something about delivery straight away.”',
          ],
          answer: '“The fall is there, but that month last year was unusually high.”',
          why: 'You start with what is right and add what is missing. Whether it is just chance you cannot know without the other months. Last month is again only one month. And acting at once solves nothing if this month is ordinary.',
        },
        {
          q: 'Costs are 8 percent above budget. Which question do you ask first?',
          options: [
            'How was the budget made, and what changed afterwards?',
            'Who spent the most money out of the budget this month?',
            'Can we make the budget much tighter from now on?',
            'Which crew caused the gap with the budget?',
          ],
          answer: 'How was the budget made, and what changed afterwards?',
          why: 'A budget is an estimate. First find out whether the estimate or the work was off, then judge.',
        },
        {
          q: 'You are making an overview for senior management. All months of this year together meet the target, but each of the last three months was below it. What do you show?',
          options: [
            'The year figure, because it sums the months up',
            'The three months apart, next to the year to date',
            'A lower target, so that both are green',
            'The figure of the best month, as an example',
          ],
          answer: 'The three months apart, next to the year to date',
          why: 'Then the reader sees the good start and what happened after it. Lowering the target hides the problem.',
        },
        {
          q: 'A director compares this month with an exceptionally good month and is alarmed by the fall. You find that comparison misleading and are going to talk to him. What do you bring?',
          options: [
            'An explanation of statistics, so that he can judge the comparison',
            'A better comparison on one page, with source and period',
            'Colleagues’ opinion that the comparison is wrong',
            'A proposal to make the slides yourself from now on',
          ],
          answer: 'A better comparison on one page, with source and period',
          why: 'With a picture he can check, he can choose for himself. After a lesson in statistics he still has no better comparison, and other people’s opinion corners him.',
        },
        {
          kind: 'best',
          q: 'In the meeting the director compares this month with an exceptionally good month, so it looks bad. You know the other months were much like this one. Nothing is being decided today. What is the best thing to do?',
          options: [
            'I say so in the meeting, calmly and politely, with the others there',
            'I mail the better chart to everyone who was at the meeting',
            'I ask for a word afterwards and show them the other months',
            'I ask the finance manager if she would tell the director',
          ],
          answer: 'I ask for a word afterwards and show them the other months',
          close: 'I mail the better chart to everyone who was at the meeting',
          why: 'Then the director can put it right. In the room or by mail to everyone they have to defend it, however polite you are. Through someone else they hear that you talk about them. There is no rush, because nothing is being decided.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A director has a slide ready that compares this month with an exceptionally good month. You want to show him that this misleads. Put the steps in order.',
          items: [
            'Ask for a short word in private before the meeting',
            'Start with what is right about his figure',
            'Set your own comparison beside it, with a question',
            'Let him show your comparison to the others himself',
          ],
          why: 'First in private, then agreeing with what is right, then the better picture. If he tells it himself, it stays his story.',
        },
        {
          kind: 'match',
          q: 'An overview sets a number beside something else in three ways. Match each comparison with what it can hide.',
          pairs: [
            ['Against the same month last year', 'That the month back then was unusually high or low'],
            ['Against the budget', 'That the estimate made beforehand was wrong'],
            ['Year to date', 'That the last months were bad after a good start'],
          ],
          why: 'Each yardstick has its own blind spot. If you know it, you know which question goes with it: was that month ordinary, how was the estimate made, and how did the last months go?',
        },
      ],
      situation: {
        scene: 'Made-up situation. In the corridor the director says: “On-time delivery is at 89 this year, above the target of 88. Tomorrow I will tell the management team that things are going well.” You have seen the months. January to March were 95, April, May and June were 83, 82 and 84.',
        ask: 'What do you say?',
        model: 'That is right, over the whole year we are above target. Do you have two minutes? I have put the months on one page. The first quarter was 95. The last three months were 83, 82 and 84, all three below target. Would you like to show those as well? Then the team hears it from you tomorrow.',
        rubric: ['Starts with what is right', 'Puts the last three months beside the year figure', 'Lets the director choose and tell it'],
        pushback: {
          lines: ['The slides are done, I am not going to change them now.', 'We steer by the year figure, and that is green.'],
          model: 'Your slide can stay as it is, because the year figure is right. This page can go straight behind it. If someone asks how the last few months went, you have the answer ready. If it goes on like this, the year figure will drop below target too. You decide what you show.',
          rubric: ['Leaves the year figure standing', 'Offers a small step that is still possible', 'Says what the director gains'],
        },
      },
      sayIt: 'Explain in 60 seconds how you politely disagree with someone’s comparison.',
      terms: [
        { term: 'Year to date', def: 'All months of this year together, up to and including the last.' },
        { term: 'Budget', def: 'What was estimated or agreed beforehand that something would cost or bring in.' },
        { term: 'In private', def: 'Only with the person, without others there.' },
      ],
    },
  ],
};
