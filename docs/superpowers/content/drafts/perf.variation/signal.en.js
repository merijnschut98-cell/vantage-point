// perf.variation (English, draft): topic V1 Signal and noise, four levels: every number moves, reading a chart with limits, signals and noise in the review (with the rule for red), a team that looks at red differently.
// All companies and numbers are made up. Limits are read, not calculated.
export default {
  lessons: [
    {
      id: 'perf.variation.normal',
      gist: 'A number moves every week, even when nobody changes anything; put the weeks in a line before you talk about the last one.',
      title: 'Every number moves',
      pre: [
        {
          q: 'A team changes nothing about how it works for three weeks. What do you expect from the number of complaints per week?',
          options: [
            'It slowly falls, because the team gets more experience',
            'It stays the same, since the work has stayed the same',
            'It goes up and down, even though nobody does anything',
            'It starts to change once a new customer comes on board',
          ],
          answer: 'It goes up and down, even though nobody does anything',
          why: 'The same work still gives different results: one week one more customer rings, another week fewer. A number hardly ever stands still.',
        },
      ],
      parts: [
        {
          id: 'move',
          title: 'Different every week',
          teach: [
            'A weekly number is hardly ever the same two weeks running. Someone is off sick, a delivery arrives late, a job turns out harder. Nobody changed how they work, and yet the number is different.',
          ],
          why: ['Once you know this, a difference stops being a shock. You first ask whether it is more than this number usually does.'],
          simpler: ['Think of your trip to work. You take the same road every day, and still one day is quicker than the next. Nothing needs to be going on.'],
          ask: ['r0'],
        },
        {
          id: 'words',
          title: 'Noise and signal',
          model: { id: 'perf.variation.normal.words', after: 0 },
          teach: [
            'The ordinary ups and downs of a number are called noise. They come from many small things that are always there.\n\nA signal is a change bigger or different from that ordinary noise. Something happened, and it is worth going to look.',
          ],
          why: ['With two words you can say what you see. Noise needs no story each week; a signal needs someone to go and look in the work.'],
          simpler: ['Think of radio hiss. The hiss is always there. Only when you hear a voice through it is there something to listen to.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'row',
          title: 'The line first, then this week',
          teach: [
            'Put the weeks in a line, in time order, before you say anything about the last one. The line shows which values are ordinary for this number. One figure, or two side by side, does not show that.',
          ],
          why: ['Without the line, every difference from last week looks as big as any other. With it you see whether such a gap happens often.'],
          simpler: ['Think of a child’s height. One measurement says little. With a few years of marks on the doorframe you can see whether the child is really shooting up now.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'example',
          title: 'An example: on-time delivery',
          teach: [
            'Read the chart like this: time runs from left to right, and each point is one week. The on-time delivery percentage, the share of orders that arrived on the promised day, goes up the side. The axis starts at 70, not at zero. The ring points at this week.',
          ],
          why: ['At the top you see what a review often sees: one number. Below you see the same week with everything that came before it.'],
          simpler: ['Both pictures show the same week. Above it has no history, below it has twenty weeks beside it. Only below can you tell whether this week’s figure is unusual.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. The plant manager says: “86 last week, 83 this week. What went wrong?” You put twenty weeks in a line. On-time delivery lies between 82 and 88 percent. In four earlier weeks it was 83 or lower. So 83 is nothing new for this plant. You can honestly say: I see nothing unusual yet.',
          },
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Above, week 20 alone at 83 percent; below, the same week as the last of twenty weeks that lie between 82 and 88.',
            },
          ],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear at a client: “Down three percent. Who is going to explain that to me?”',
      recall: [
        {
          q: 'A warehouse has worked the same way for half a year. Wrongly picked orders were 9 last week and 12 this week. What can you say?',
          options: [
            'Such a gap can be ordinary noise; look at more weeks first',
            'Something has changed, since the count went up by a third',
            'Nothing has changed, since the way of working is the same',
            'The team is picking orders less carefully and needs a word',
          ],
          answer: 'Such a gap can be ordinary noise; look at more weeks first',
          why: 'Two figures do not tell you how much this number normally moves. An unchanged way of working does not rule out that something else happened, so look at the weeks in order.',
        },
        {
          kind: 'all',
          q: 'Which of these statements are about noise? Choose all the correct answers.',
          options: [
            'A week slightly lower, as happened before in recent months',
            'Lead time has been twice as long for good since the move',
            'A few complaints more or fewer than last week, as usual',
            'Since the new supplier, many more parts have been coming in late',
          ],
          answers: ['A week slightly lower, as happened before in recent months', 'A few complaints more or fewer than last week, as usual'],
          why: 'Noise is the ordinary up and down. A lasting jump after an event, such as a move or a new supplier, is something else and calls for a look.',
        },
        {
          kind: 'order',
          q: 'A manager rings to say that last week’s number was bad. You want to check whether that is unusual. Put your steps in the right order.',
          items: [
            'Ask for the weekly values of the last few months',
            'Put those values in a chart, in time order',
            'In that chart, compare the last week with the weeks before',
            'Tell the manager whether you see anything unusual',
          ],
          why: 'Without the values there is no chart, and without a chart there is nothing to compare. Only after comparing do you have something to say.',
        },
        {
          q: 'A manager compares this week’s number with last week’s and gets a fright. Why does that comparison say too little by itself?',
          options: [
            'Because the number can then no longer be compared with the target',
            'Because last week is usually measured worse than this week',
            'Because a manager does not find such small gaps important',
            'Because two figures do not show how much the number normally moves',
          ],
          answer: 'Because two figures do not show how much the number normally moves',
          why: 'A gap between two weeks only means something next to the gaps you saw before.',
        },
        {
          q: 'Over the last twenty weeks a number lay between 40 and 55. This week it is 42, last week 52. What do you say?',
          options: [
            'Ten points lower is a lot, so something surely went wrong',
            'Ten points lower, but 42 still fits what this number does',
            'The target counts, so the twenty weeks do not matter',
            'Lower than last week, so the team must explain it',
          ],
          answer: 'Ten points lower, but 42 still fits what this number does',
          why: 'The earlier weeks show that values around 42 happen. A big gap with last week is then not yet a sign that something has changed.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You are looking at a number that is measured every week. Match each word with what it means.',
          pairs: [
            ['Noise', 'The ordinary ups and downs of a number'],
            ['Signal', 'A change that does not fit the ordinary ups and downs'],
            ['The line', 'The weekly values in time order'],
          ],
          why: 'Noise is always there and asks for nothing. A signal means you go and see what happened. You need the line of weeks to tell which of the two you have.',
        },
        {
          kind: 'best',
          q: 'A team leader asks: “83 this week, 86 last week. Do I need to act?” What is the best first answer?',
          options: [
            '“Let me first put a few months in a line.”',
            '“Yes, three points down is too much to leave.”',
            '“No, a few percent is just chance.”',
            '“That depends on who was working that week.”',
          ],
          answer: '“Let me first put a few months in a line.”',
          close: '“No, a few percent is just chance.”',
          why: 'Without the months before you do not know whether this is ordinary. A yes or no from two figures is a guess, and looking for a name skips the question.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At the Monday review the plant manager says: “86 percent on time last week, 83 now. I want to hear today what is wrong.” You have the twenty weeks with you: they lie between 82 and 88.',
        ask: 'What do you say?',
        model: 'I understand the worry. Look at these twenty weeks for a moment: they lie between 82 and 88. In four earlier weeks we were at 83 or lower. I see nothing unusual yet. I suggest we keep tracking the weeks, and I will go and look straight away if it drops below that range.',
        rubric: ['Shows the line instead of two figures', 'Says in plain words that nothing unusual shows', 'Agrees what happens if that changes'],
        pushback: {
          lines: ['Are you saying three percent does not matter?', 'I have to tell senior management what we are doing about it.'],
          model: 'It matters if it is a change, and I do not see one now. If you want it higher than it usually is, that means improving the whole process, not fixing this week. You can tell senior management: we looked, and this is within what we are used to.',
          rubric: ['Takes the worry about senior management seriously', 'Separates this week from the level that must improve', 'Gives a sentence the manager can use'],
        },
      },
      sayIt: 'Explain in 30 seconds why you put the weeks in a line before you talk about the last one.',
      terms: [
        { term: 'Noise', def: 'The ordinary ups and downs of a number, from small things that are always there.' },
        { term: 'Signal', def: 'A change bigger or different from ordinary noise.' },
        { term: 'On-time delivery', def: 'The share of orders that arrived on the promised day.' },
      ],
    },
    {
      id: 'perf.variation.readchart',
      gist: 'Read a chart with limits for two things: a point outside the limits, or eight weeks in a row on one side.',
      title: 'Reading a chart with limits',
      pre: [
        {
          q: 'You want to show in a chart how far a weekly number normally goes up and down. Where do you get those limits from?',
          options: [
            'From the target set for this number this year',
            'From the least the customer expects of us',
            'From the weeks this number has already had',
            'From the best weeks of the last twelve months',
          ],
          answer: 'From the weeks this number has already had',
          why: 'The limits come from the number’s own weeks, good and bad. They say what it usually does, not what anyone wants.',
        },
      ],
      parts: [
        {
          id: 'lines',
          title: 'The line and the two limits',
          teach: [
            'Read the chart like this. The long dashed line is the average of the first twelve weeks, about 85. The two dotted lines are the upper limit, about 93, and the lower limit, about 77. Between the limits lies ordinary noise. Each point is a week of on-time delivery; the axis starts at 70, not at zero.',
            'The limits come from the first twelve weeks. That shows how the number normally moves, and later weeks are held against it. Twelve weeks is few, so these are provisional limits. About twenty, if they exist, is better.',
          ],
          why: [
            'Once you know where the lines come from, you know they are neither a target nor a wish.',
            'Provisional means: good enough to start with, and to be worked out again once there are more weeks.',
          ],
          simpler: [
            'Think of the crash barriers on a road. The car weaves a little, and that is normal. Only when it touches a barrier is something going on.',
            'Think of new bathroom scales. After a few weighings you know roughly how they wobble, but after many more you know it for sure.',
          ],
          pictures: [
            {
              id: 'perf.variation.readchart.noise',
              alt: 'Twenty weeks of on-time delivery with the average at 85 and limits at 93 and 77. All points lie between the limits.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'rules',
          title: 'Two rules for a signal',
          model: { id: 'perf.variation.readchart.rules', after: 1 },
          teach: [
            'Rule one: a point outside the limits is a signal. Below, in the top chart, week 17 lies under the lower limit, with a ring and the words “outside the limits”. Something probably happened that week that is not part of normal work.',
            'Rule two: a long run, eight weeks on one side of the average, is a signal too, even within the limits. In the bottom chart weeks 13 to 20 sit above it: the bracket “eight above the average”. Some plants use seven or nine; follow the plant’s rule.\n\nA run chart is a different chart: it has no limits, and its middle line is the median, the middle value. There a run often counts from six. See “Seeing the data: check sheet, Pareto and run chart”.',
          ],
          why: [
            'A stable process rarely goes outside the limits. When it does, something special is probably behind it.',
            'Eight weeks landing on one side by chance is unlikely. Knowing the client’s rule saves an argument over the same chart.',
          ],
          simpler: [
            'Think of your journey time: it is usually between twenty and thirty minutes. If one day takes an hour, something surely happened, such as a crash on the road.',
            'Think of a coin landing heads eight times in a row. Each head is ordinary, but eight in a row makes you take a good look at the coin.',
          ],
          pictures: [
            {
              id: 'perf.variation.readchart.signals',
              alt: 'Two charts with the same lines: in the top one week 17 lies below the lower limit, in the bottom one weeks 13 to 20 lie above the average.',
            },
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'request',
          title: 'How to ask for the chart',
          teach: [
            'Most clients have no such chart. A quality engineer or data analyst can make it. Ask for an XmR chart, also called an I-MR chart: the weekly values in order, at least about twenty if they exist, with limits from the moving range (the difference from one week to the next). Also ask which weeks the limits come from.',
          ],
          why: ['Ask precisely and you get a chart you can work with. You do not have to calculate the limits yourself.'],
          simpler: ['Think of a photo for an insurance claim. You do not just say “take a picture”; you also say from which side, when and how many. Then you get something useful.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. You email the analyst: “Can you make an XmR chart of on-time delivery: the last twenty weeks in order, with limits from the moving range? Please say which weeks the limits come from. If there are fewer weeks, note that they are provisional.”',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'sentence',
          title: 'Say it in one sentence',
          teach: [
            'End with one sentence anyone can follow. No signal: “On-time delivery moves as usual, I see no signal.” A signal: “Week 17 is below the lower limit, that is a signal.” Or: “Eight weeks sit above the average, something has shifted.” Say whether the limits are provisional.',
          ],
          why: ['A manager remembers one sentence, not a chart with a lecture. The sentence says what you saw, so anyone can check it.'],
          simpler: ['Think of the weather forecast. The presenter does not read out figures but says: dry tomorrow, showers possible on Thursday. Your sentence can be that short.'],
          ask: ['r4'],
        },
      ],
      said: 'What you hear at a client: “Is that red bad, or is it just one of those weeks?”',
      recall: [
        {
          q: 'A chart of a plant’s on-time delivery has calculated limits at 77 and 93 percent. This week is at 79. The weeks before were sometimes above and sometimes below the average. What do you read: is there a signal, a real change?',
          options: [
            'Nothing, because limits need a full year before you can trust them',
            'A signal, because 79 is below this plant’s average',
            'A signal, because 79 is the lowest week in a long time',
            'No signal: 79 is within the limits and there is no long run',
          ],
          answer: 'No signal: 79 is within the limits and there is no long run',
          why: 'There is a signal with a point outside the limits, or with eight weeks in a row on one side of the average. Being below average or low is neither.',
        },
        {
          q: 'A chart of a weekly number has limits at 77 and 93. In week 9 it is at 74, the weeks before and after lie around 85. Is week 9 noise, the ordinary ups and downs, or a signal that something happened?',
          options: [
            'Noise: one low week can happen to any process',
            'A signal: the point lies outside the limits',
            'Noise: the weeks before and after are normal',
            'Unclear: you wait for eight low weeks',
          ],
          answer: 'A signal: the point lies outside the limits',
          why: 'A point outside the limits is a signal by itself, even if the weeks around it are ordinary. Eight weeks in a row on one side is a separate rule: you do not wait for that.',
        },
        {
          q: 'Lead time, the time from order to delivery, has been below the average for eight weeks in a row, but within the limits on the chart. The plant also watches for runs of eight weeks on one side. What do you read?',
          options: [
            'A mistake: the limits must be made wider',
            'No signal: not one point is outside the limits',
            'No signal: a shorter lead time is good news',
            'A signal: something has probably shifted',
          ],
          answer: 'A signal: something has probably shifted',
          why: 'Eight weeks in a row on one side of the average is a signal, even inside the limits and even in the good direction. Something is probably different from before.',
        },
        {
          kind: 'all',
          q: 'You want to know whether on-time delivery has changed and ask an analyst for a chart with limits: lines that the number usually stays between. What do you ask for with it? Choose all the correct answers.',
          options: [
            'The weekly values in time order',
            'The weeks the limits were worked out from',
            'The best three weeks at the top',
            'Limits worked out from the changes week to week',
            'The target for this number as the upper limit',
          ],
          answers: ['The weekly values in time order', 'The weeks the limits were worked out from', 'Limits worked out from the changes week to week'],
          why: 'The weeks in time order, the period behind the limits and limits from the week-to-week changes belong. Sorting throws away time. A target says what you want, not how the number moves.',
        },
        {
          kind: 'best',
          q: 'A team leader asks what you see in the chart of their weekly number, with limits from their own weeks. No week is outside them, and there are never eight in a row on one side of the average. What is the best sentence?',
          options: [
            '“The number is good, as nothing crosses the lines.”',
            '“The number looks fairly stable, but I would keep watching.”',
            '“This is the ordinary up and down, I see no change.”',
            '“You can say something after a year of weeks, not before.”',
          ],
          answer: '“This is the ordinary up and down, I see no change.”',
          close: '“The number looks fairly stable, but I would keep watching.”',
          why: 'The sentence says what you saw and what it means: no sign of change. “Stable” does not yet say it is good enough. Watching helps only if you say what you are watching for.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You look at a weekly number in a chart with limits. A signal is a sign that something has really changed. Match what you see with what it means.',
          pairs: [
            ['Long dashed line', 'The average'],
            ['Dotted lines', 'The upper and lower limits'],
            ['One point below the lower dotted line', 'A signal, even if it is just one week'],
            ['Eight points in a row on one side', 'A signal, even between the limits'],
          ],
          why: 'The middle line is the average and the dotted lines are the limits. A point outside and a run of eight are the two signals. What a ring points at is in the legend of each chart.',
        },
        {
          kind: 'order',
          q: 'A client wants to know whether a number has really changed, but there is no chart yet. Put your steps in order.',
          items: [
            'Ask the analyst for a chart with limits',
            'Look in the chart for a point outside the limits or a long run',
            'Tell the client in one sentence what you see there',
          ],
          why: 'The chart has to exist first. Only then can you look for a point outside the limits or eight weeks in a row on one side, and only then do you say something.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A team leader shows you on-time delivery: 79 percent this week, 86 last week. There is no chart with limits, only an Excel list of twenty weeks. An analyst sits on the same floor.',
        ask: 'What do you say, and what do you arrange?',
        model: 'Two weeks cannot tell me whether this is unusual. Could the analyst put these twenty weeks in order with limits from the moving range, and say which weeks those come from? Then we check whether 79 is outside the limits or part of a long run, and I will tell you in one sentence.',
        rubric: ['Says that two weeks are not enough', 'Asks the analyst for values, limits and period', 'Promises to read it with the two rules'],
        pushback: {
          lines: ['I have no time for statistics, just tell me if it is bad.', 'Can’t you work those limits out yourself?'],
          model: 'I understand you want an answer now, but a guess does not help you. The analyst can do it this week, because the data is already there. I do not do the sums myself: I read the chart and tell you what it means, and if it shows a signal, we go and look together.',
          rubric: ['Acknowledges the time pressure', 'Sticks to the chart without guessing', 'Names who makes it and what happens next'],
        },
      },
      sayIt: 'Explain in 45 seconds how you read a chart with limits, with the two rules.',
      terms: [
        { term: 'Average', def: 'The middle line of the chart: the values added up and divided by how many there are.' },
        { term: 'Limits', def: 'The upper and lower limits: ordinary noise of this number lies between them.' },
        { term: 'Provisional limits', def: 'Limits from few weeks, to be worked out again later with more weeks.' },
        { term: 'Long run', def: 'Enough weeks in a row on the same side of the middle line to be a signal.' },
      ],
    },
    {
      id: 'perf.variation.signals',
      gist: 'In the review, ask not “why was this week red?” but “is there a signal?”, and follow the rule for red.',
      title: 'Signals and noise in the review',
      pre: [
        {
          q: 'A weekly KPI went from 86% to 83%. What do you need to know before calling it a real change?',
          options: ['Who was in charge of the team in the week of the drop', 'What the annual target is for this KPI', 'What the number was in the same week last year', 'How much the number normally moves each week'],
          answer: 'How much the number normally moves each week',
          why: 'If the number goes up and down about five points every week, three points off is quite normal. If it hardly ever moves, something has probably happened. The annual goal only tells you whether you are satisfied, not whether something changed.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two questions, four decisions',
          teach: [
            'A red-green board compares one point with a target. That mixes two questions: is it good enough (the target), and has anything changed (a signal)? Donald Wheeler’s Understanding Variation (1993) brings the control chart from the shop floor to management numbers, as a process behaviour chart. Reading one is in the lesson “Reading a chart with limits”.',
            'Together the two questions give four outcomes. No signal and good enough: note it, no action. No signal, not good enough: improvement project. A signal, good enough: find the cause, keep or fix it. If things got better, keep what helped; if they got worse, fix what went wrong. A signal, not good enough: find the cause and improvement project. With every signal, check the count first.',
          ],
          why: ['The answers to the two questions can differ: a week can be red and still nothing special.', 'A set decision for each outcome stops the review from starting over at every red.'],
          simpler: [
            'Think of your blood pressure. Whether it is too high is a different question from whether it is suddenly different from last month. Both count, but they need different answers.',
            'Two yes-or-no questions give four boxes. Each box already says what you do, so nobody has to invent it on the spot.',
          ],
          pictures: [
            { id: 'perf.variation.signals.four', alt: 'Grid of signal or no signal against good enough or not, with the decision in each box.' },
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'Where the limits come from',
          model: { id: 'perf.variation.signals.limits', after: 1 },
          teach: [
            'The analyst makes the chart, as an XmR chart: X for the values, mR for the moving range (the difference between a value and the one before). The natural process limits are the average plus and minus 2.66 times the average moving range. That factor is fixed. See also “Where control limits come from”.',
            'The limits say what this process does by itself, not what the customer wants. Signals: a point outside them, or eight in a row on one side (some plants use seven or nine). A jump above the upper range limit (3.268 times the average moving range) counts too.',
          ],
          why: [
            'You need not make the chart yourself, but you should recognise what the analyst did and be able to ask about it.',
            'Once you know what the limits say, you spot at once when someone mistakes them for a target.',
          ],
          simpler: [
            'Think of your weight going up and down day to day. The limits show how far it goes on its own. Only beyond that is there something.',
            'A limit is what the process does. A target is what someone would like. The two can be far apart.',
          ],
          ask: ['r0', 'r2', 'r3'],
        },
        {
          id: 'redday',
          title: 'The rule for red: right away',
          teach: [
            'This is how you handle a red number. One serious case, such as a safety incident, is always looked into, red or not. If someone could get hurt now, go straight to the supervisor on the floor.\n\nDuring the shift and at the daily board: write the reason next to the missed hour or day, while people still know it and someone can still help.',
            'One missed day does not start a search for causes. A reason that keeps coming back becomes an action with an owner. If a weekly or monthly KPI has an agreed action line and the line is crossed, do what was agreed.',
          ],
          why: ['Today people still know why the hour was missed. Next week it is guesswork.', 'The daily board stays short, and only a returning reason gets real attention.'],
          simpler: ['Think of a drawer that sticks. Once is worth a note. If it sticks every day, someone arranges a new drawer. A missed hour works the same way.', null],
          ask: ['r5'],
        },
        {
          id: 'redweek',
          title: 'The rule for red: weekly numbers',
          model: { id: 'perf.variation.signals.redweek', after: 1 },
          teach: [
            'For any other weekly or monthly KPI, and when the line is not crossed: first ask whether there is a signal. Signal: check the count first, then look for the cause in the work. No signal: the note reads “within normal variation, no action this week” (or: this month). No chart with limits yet, or fewer than about ten points (weeks, or months for a monthly KPI): the note reads “too early to tell”, with the name of who arranges the chart and the date you look again.',
            'If the level is not good enough, with or without a signal, it goes to an improvement project. The level is the average over the weeks or months, not this one figure. So every red still has an action or a note. For checking the count, see the lesson “Two systems, two numbers”.',
          ],
          why: [
            'Each outcome has its own next step, so nobody has to make something up on the spot to look busy.',
            'That way a red number does not quietly vanish, even when nothing is done about it this week.',
          ],
          simpler: ['When a light comes on in your car, you write down what you are doing about it, even if that is “nothing, this is normal”.', null],
          ask: ['r6', 'c0', 'c1'],
        },
        {
          id: 'target',
          title: 'The target next to the limits',
          teach: [
            'Put the target next to the limits. If the target lies inside them, you meet and miss it by chance. If the process is stable but not good enough, the system has to change: an improvement project, not a meeting action. That chance also features in the lesson “Targets and variation: Deming’s challenge”.',
          ],
          why: ['A red week against a target in the middle of the noise says nothing about that week.'],
          simpler: ['A target is a line someone drew. The limits show what the process can do. If the line sits in the middle of what the process does, red is often plain bad luck.'],
          pictures: [
            { id: 'perf.variation.signals.ten', alt: 'Ten weeks of on-time delivery with average and target at 85 and limits at 96 and 74.' },
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. Ten weeks of on-time delivery: 86, 82, 88, 84, 85, 90, 83, 87, 84, 81. The analyst works out: average 85, limits about 74 and 96. Ten weeks is few, so the limits are provisional. In the chart the axis runs from 70 to 100, and the dotted lines are the lower limit and the upper limit. The target is also 85: the long dashed line is average and target. This week, 81, is red. The plant manager asks the planner to explain it on Thursday.',
            ask: 'What do you say before Thursday?',
            reveal: '81 is well within the limits and there is no long run: no signal, so explaining this week means explaining noise. A target equal to the average makes about half the weeks red by chance. If an average of 85 is not good enough, that belongs in an improvement project.',
          },
          ask: ['r1'],
        },
        {
          id: 'redraw',
          title: 'When to redraw the limits',
          model: { id: 'perf.variation.signals.redraw', after: 0 },
          teach: [
            'Have the limits worked out again only after a real, explainable change, such as a new way of working that lasts. Not every week, and not to make red disappear. What goes wrong: limits from too few points, limits mistaken for targets or for the customer’s specification.',
          ],
          why: ['Limits that keep moving along make every change invisible.'],
          simpler: ['If you reset the scales after every weighing, they always read nicely at zero and you will never know again whether you have really put on weight.'],
          ask: ['r7'],
        },
      ],
      said: 'What you hear in projects: “Before anyone explains this week, is it a signal or just a normal week for this process?”',
      recall: [
        {
          q: 'Two plants average 85 percent on time. Plant A goes up and down about 2 points a week, plant B about 6. For each plant, limits have been calculated from its own weeks. This week both are at 78. At which plant does that point to a real change?',
          options: [
            'At B, because its number goes up and down the most',
            'At A, because its limits lie closer to the 85',
            'At both, because 78 is just as far below the average',
            'At neither, because one week does not make a run',
          ],
          answer: 'At A, because its limits lie closer to the 85',
          why: 'Small jumps from week to week give narrow limits, so at A 78 falls outside them: a signal. At B the limits are wider and such a week is part of the ordinary up and down.',
        },
        {
          q: 'A weekly figure has moved around 82% for half a year, without strange outliers. The target is 90%. The team faithfully discusses the bad weeks, but keeps finding a different cause. What brings the target closer?',
          options: ['Look into the bad weeks more thoroughly, with more time', 'Raise the target in steps: first 84%, then 87%', 'Set up the work itself differently, for good and bad weeks', 'Compare the bad weeks with the best weeks of the year'],
          answer: 'Set up the work itself differently, for good and bad weeks',
          why: 'Without outliers a bad week is simply chance, and there you will not find a cause. This work delivers about 82%, so the work must change. Looking into a bad week is good when the figure falls outside its normal limits. Another target does not change the work.',
        },
        {
          q: 'A weekly figure averages 85 and normally moves between 74 and 96. From week to week it differs by 13 points at most. The target is 90. Which pattern tells you that something has really changed?',
          options: ['One week at 76, the lowest of the year', 'Three weeks in a row below the target of 90', 'Nine weeks in a row between 86 and 89', 'A drop from 90 to 80 in one week'],
          answer: 'Nine weeks in a row between 86 and 89',
          why: 'Without a change a week falls above 85 as easily as below it. Nine times on the same side is then very unlikely. The drop of ten points is alarming, but falls within the ordinary variation, just like 76. The target says what you want, not what has changed.',
        },
        {
          q: 'With a team’s weekly numbers you work out between which limits the number normally moves up and down. What do you know then?',
          hint: 'Think of the difference between what a process does and what you want from it.',
          options: ['What to expect if the work stays as it is', 'What the customer still finds good enough', 'What management agreed with this team', 'What the company’s best team can achieve'],
          answer: 'What to expect if the work stays as it is',
          why: 'You use only what the team really achieved, so the limits show what the work produces now. What the customer or management wants is not in those numbers. If the target lies outside the limits, something about the work has to change.',
        },
        {
          q: 'A manager says: “This week was red, so something has changed.” What is wrong with that reasoning?',
          options: [
            'Red says the target was missed, not that the work is different',
            'Red says nothing, as a target does not belong on a board',
            'Red means the week fell outside the limits',
            'Red matters once it lasts two weeks in a row',
          ],
          answer: 'Red says the target was missed, not that the work is different',
          why: 'Good enough and changed are two different questions. For change you look at the limits, and at many weeks in a row on one side of the average.',
        },
        {
          q: 'Your crew notes on a daily board, hour by hour, whether the target was met. This hour is red: the line missed it, because a pallet came late. What do you do?',
          options: [
            'Start an improvement project at once with an owner and end date',
            'Note the reason while people know it, without hunting for causes',
            'Note nothing, since one hour is not worth discussing',
            'Wait for the weekly review and then ask for an analysis',
          ],
          answer: 'Note the reason while people know it, without hunting for causes',
          why: 'Writing down the reason takes a minute, and now people still know it and someone can help. One missed hour starts no hunt for causes. A reason that keeps coming back becomes an action with an owner.',
        },
        {
          q: 'A monthly number is red: the target was missed. There are only six months of values and no chart with limits yet, which would show how far the number usually goes up and down. What do you note?',
          options: [
            '“Too early to tell”, with who makes the chart and when you look',
            '“Within normal variation”, since six months is enough',
            '“Something changed”, as it is red and nobody knows why',
            '“Action: the team pays more attention until next month”',
          ],
          answer: '“Too early to tell”, with who makes the chart and when you look',
          why: 'Six months is only six points, and without limits you cannot say whether this is ordinary up and down or a change. With a name and a date the question does not just sit.',
        },
        {
          q: 'Halfway through the year a team changes its way of working for good, and since then the weekly numbers are higher. The limits on the chart, which show what is ordinary, still come from before. What do you do with them?',
          options: [
            'Widen them so the new weeks fall inside',
            'Recompute them weekly to keep them current',
            'Leave them, since limits ought to stay fixed',
            'Rework them from the weeks since that change',
          ],
          answer: 'Rework them from the weeks since that change',
          why: 'A lasting, explained change gives a new normal, and that needs new limits. Recomputing every week or widening them hides that something is changing.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A weekly number is red: the target was missed. There is a chart with limits, and no fixed action has been agreed. Put the steps in order.',
          items: ['See in the chart whether anything unusual is going on', 'If so, check that the number was counted right', 'If the count is right, look in the work for what went differently'],
          why: 'First find out whether there is something special (a signal), then whether the number is right, and only then the cause. That way you do not chase ordinary ups and downs or a counting mistake.',
        },
        {
          kind: 'match',
          q: 'Not every case in the meeting asks for the same approach. Match each case with what you do.',
          pairs: [
            ['A safety incident, number not red', 'Always look into it'],
            ['The number drops below the value at which an action was agreed', 'Do what was agreed'],
            ['A red week that fits the ordinary ups and downs, average good enough', 'Note it, no action'],
            ['The average has not been good enough for months', 'Send it to an improvement project'],
          ],
          why: 'A serious case gets looked into, an agreement is kept, ordinary ups and downs are just noted, and a level that has long been too low needs a project.',
        },
      ],
      situation: {
        scene: 'At the monthly review of a packaging plant, the plant manager asks each department head to explain every red week of the past month. Most of the 90 minutes goes on explanations. You have XmR charts of the five main numbers: four show no signal, and scrap on line 2 has been above the upper limit since week 14.',
        ask: 'What do you propose to the plant manager?',
        model: 'I would show him the five charts and say: four show no signal, so there we need not look for a cause for every week. Scrap on line 2 has had a signal since week 14: first we check the count, then we look in the work. The time goes to that signal and to numbers that are not good enough, with an improvement project. Single red weeks without a signal get a note.',
        rubric: ['Separates the signal from ordinary noise with the charts', 'Moves meeting time to signals and improvement', 'Stops explanations of single weeks without a signal'],
        pushback: {
          lines: ['My bosses at group look at red and green. I can’t send them squiggly charts.', 'So you’re telling me to ignore a bad week?'],
          model: 'The group can keep its red and green; we use the charts to decide where your team spends its time. And no bad week is ignored: if it is outside the limits, we check the count and go and look. If it is inside, we write that down and give the hour to line 2. Shall we try it next time?',
          rubric: ['Acknowledges the reporting to group and his fear of missing something', 'Restates the difference between signal and noise', 'Proposes trying it at the next review'],
        },
      },
      sayIt: 'Explain in 60 seconds how you decide in a review what happens to a red number.',
      terms: [
        {
          term: 'Process behaviour chart',
          def: 'Wheeler’s name for a control chart used on management numbers, to tell signals from routine variation.',
        },
        {
          term: 'XmR chart',
          def: 'A chart of individual values (X) with their moving ranges (mR), the usual process behaviour chart for weekly or monthly KPIs.',
        },
        { term: 'Moving range', def: 'The difference between a value and the one before it, ignoring the sign.' },
        {
          term: 'Upper range limit',
          def: 'The limit on the moving ranges: 3.268 times the average moving range; a jump above it is a signal too.',
        },
        {
          term: 'Natural process limits',
          def: 'The average plus and minus 2.66 times the average moving range: the range a stable process produces by itself.',
        },
      ],
    },
    {
      id: 'perf.variation.culture',
      gist: 'A team that has asked “why red?” for years learns to look differently with one number, a better question and nobody losing face.',
      title: 'A team that looks at red differently',
      pre: [
        {
          q: 'A director has asked for an explanation of every red number for years, and his team delivers it. Why would he stop?',
          options: [
            'Straight away, once someone explains the formula for the limits',
            'Often not on his own: it gives him the sense that he has a grip',
            'If a statistician first proves that he reads the numbers wrong',
            'By himself, since people soon see that explanations achieve nothing',
          ],
          answer: 'Often not on his own: it gives him the sense that he has a grip',
          why: 'A habit that seems useful does not vanish through an explanation. He has to see for himself that the other question brings more.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Why “why red?” stays',
          model: { id: 'perf.variation.culture.why', after: 0 },
          teach: [
            'Asking “why red?” feels like steering. The one who asks seems on top of things. The one who answers seems to understand. An explanation always turns up, even when the week was plain noise. So the habit lasts, although nothing changes in the work.',
          ],
          why: ['Once you see what the old habit rewards, you understand that a chart alone is not enough to change it.'],
          simpler: ['Think of someone who stops the car at every sound to look. It feels careful, and he always finds something to talk about.'],
          ask: ['r0'],
        },
        {
          id: 'one',
          title: 'Start with one number',
          teach: [
            'Do not start with the whole board. Pick one number that is often red and whose weeks are in the system. Have the analyst put limits on it. Keep the group’s red-green report beside it, so nobody has to give anything up.',
            'Give the boss a better question instead of “why red?”: “Is this a signal, and if not, is the level good enough?” He still discusses a serious case or a crossed action line at once.',
          ],
          why: ['One number you can do well. Ten at once brings arguments about the charts instead of the work.', 'A question the boss can ask himself survives after you have left.'],
          simpler: ['Someone who wants to eat differently does not redo the whole kitchen. One meal changed, for a few weeks, then the next. That way he notices what it brings.', null],
          pictures: [
            {
              id: 'perf.variation.culture.red',
              alt: 'Twelve weeks of on-time delivery with the average at 83 and limits at 90 and 76. Nine weeks lie below the target of 85.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. The chart shows twelve weeks of on-time delivery: average 83, upper limit about 90 and lower limit about 76, provisional because there are few weeks. The axis starts at 70, not at zero. The nine rings point at the weeks below the target of 85, so red. Yet no point is outside the limits and there is no long run. The director has asked for an explanation of every red week.',
            ask: 'What do you tell him, without making him look a fool?',
            reveal: 'Nine red weeks, and still no signal. So there is no reason to look for a separate cause for each week. But 83 is not good enough against a target of 85, so that is an improvement project, not a weekly explanation. Put it as a question: what would have to change to get higher?',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'face',
          title: 'Nobody loses face',
          teach: [
            'Talk your plan over with your project lead first, and agree who has the conversation. Then speak to the boss alone, not in the review.\n\nDo not say: “you have been explaining noise all along.” People did their best with the board they had. Offer the chart as a new tool, and let the boss ask the new question himself.',
          ],
          why: ['Someone who feels made a fool of defends his old way of working instead of trying the new one.'],
          simpler: ['Say you show someone a shorter route. Tell him he has driven the long way like a fool for years and he stops listening. Say there is a new road now and he tries it.'],
          ask: ['r2'],
        },
        {
          id: 'dispute',
          title: 'What experts dispute',
          teach: [
            'Experts do not agree on everything. Wheeler holds that the limits work even when the figures are not bell-shaped: most around the middle, fewer and fewer towards both sides. Khakifirooz and colleagues (2021) advise other limits or another chart for figures that clearly differ from that shape. Wrong limits can give false alarms. There is no agreement on how many weeks you need, from five or six up to twenty or more. And on the run: seven, eight or nine.',
          ],
          why: ['A critical statistician knows this debate. Saying yourself what is still open is more credible than acting as if it is all settled.'],
          simpler: ['Specialists disagree about exactly how to do it. About the core they agree: first see what a number usually does before you react.'],
          ask: ['r3'],
        },
        {
          id: 'evidence',
          title: 'Honest about the evidence',
          teach: [
            'In a sample of 30 English hospital trusts, 6 percent of the charts in board papers showed the role of chance (Schmidtke and colleagues, 2017). In a trial with 16 hospitals, use of control charts rose about as much with training as without (Schmidtke and colleagues, 2024). That trial was too small to rule out a difference. Neither study looked at whether boards then decide better.',
          ],
          why: ['You promise no more than you can deliver. You say what the chart does: separate noise from signal.'],
          simpler: ['You know raincoats keep water out. Whether someone in a coat walks the right way more often is another matter. It is the same with this chart.'],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear in senior management: “I just want to know why it is red. Is that too much to ask?”',
      recall: [
        {
          q: 'A leader keeps asking for an explanation of every red number, though it brings little. Why is this so stubborn?',
          options: [
            'The team likes to talk about its own numbers each week',
            'Asking at once when it is red is the quickest way to the cause',
            'Asking feels like grip, and an explanation always turns up',
            'He does not know the formula, so he goes on asking',
          ],
          answer: 'Asking feels like grip, and an explanation always turns up',
          why: 'Both asking and answering feel useful. So explaining the statistics does not change it on its own.',
        },
        {
          kind: 'best',
          q: 'A management team wants to stop having every red week explained and is thinking of charts with limits, which show what is ordinary up and down. What is the best first step for you to suggest?',
          options: [
            'Turn the whole board into charts with limits at once',
            'One often-red number with limits, next to the current report',
            'Scrap the red-green report so nobody can fall back on it',
            'Offer the team leaders a day of training in statistics',
          ],
          answer: 'One often-red number with limits, next to the current report',
          close: 'Turn the whole board into charts with limits at once',
          why: 'Starting small keeps the talk on the work, and nobody gives anything up. Changing everything can come later, once the first chart has earned trust. Now the chart itself would become the topic.',
        },
        {
          q: 'For months a director has asked for an explanation every red week, even when the number was just going up and down. You want to show him with a chart without making him look a fool. How do you go about it?',
          options: [
            'Alone, with the chart as a new tool and his question as the start',
            'In the review, so the group sees in the chart what went wrong',
            'You do not, as he will work it out from the chart by himself',
            'With a list of the times his question was about nothing',
          ],
          answer: 'Alone, with the chart as a new tool and his question as the start',
          why: 'Alone and without blame, he keeps room to start asking a different question himself. In the group, or faced with a list of his misses, he has to defend himself.',
        },
        {
          kind: 'all',
          q: 'You propose charts with limits, which tell ordinary ups and downs from real change. A statistician asks what experts do not agree on about this method. What do you name? Choose all the correct answers.',
          options: [
            'How many weeks you need to work out the limits',
            'Whether the limits hold when the figures are not bell-shaped',
            'Whether the weeks have to be in time order',
            'How many weeks in a row on one side mean a change',
            'Whether the limits have to come from the figures themselves',
          ],
          answers: ['How many weeks you need to work out the limits', 'Whether the limits hold when the figures are not bell-shaped', 'How many weeks in a row on one side mean a change'],
          why: 'Experts differ on the number of weeks, figures that are not bell-shaped and the length of a run. Time order and limits from the figures themselves are the core of the method.',
        },
        {
          q: 'A manager is thinking of adding limits to his weekly numbers, lines worked out from earlier weeks. He asks whether it has been proven that you decide better with them. What is the truthful answer?',
          options: [
            'That training in the charts surely improves decisions',
            'That hospital research shows decisions become better',
            'They show what is ordinary; better decisions are unproven',
            'That they work well in hospitals, so here as well',
          ],
          answer: 'They show what is ordinary; better decisions are unproven',
          why: 'Hospital research looked at whether the charts were used, not at whether people decided better. Say what you know and no more, or you lose trust when someone asks further.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You want a management team to look at red numbers using charts with limits. Match each hurdle with what you do about it.',
          pairs: [
            ['A team gets too many charts at once', 'Start with one number'],
            ['The boss defends the old habit', 'Talk it over with him alone first'],
            ['A statistician presses on about the method', 'Say what experts still argue about'],
          ],
          why: 'Starting small, letting the boss save face and being honest about what is uncertain keep the talk on the work.',
        },
        {
          kind: 'order',
          q: 'You want a management team to stop asking for an explanation at every red number. Put the steps in order.',
          items: ['Pick one number that is often red', 'Have an analyst work out what is ordinary up and down for that number', 'Talk that chart over with the boss alone first', 'Get the question asked in the review whether the number really changed'],
          why: 'Without a number there is no chart, without a chart no talk with the boss, and only with his support does the question work in the group.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A director of three plants has every red week explained each month. For plant A you have twelve weeks of on-time delivery: average 83, limits about 76 and 90, target 85, nine red weeks, no signal. The limits are provisional. You agreed with your project lead that you will have the conversation.',
        ask: 'What do you say to the director, alone?',
        model: 'You watch closely, and I want to build on that. Look at these twelve weeks: nine reds, but nothing outside the limits and no long run. So I see no sign of anything special in any one of those weeks. What does count: an average of 83 is too low for your target of 85. Shall we change the question to: is this a signal, and if not, is it good enough? We try it on this one number.',
        rubric: ['Gives the director credit for his attention', 'Explains noise and level with the figures', 'Proposes a small trial with the new question'],
        pushback: {
          lines: ['If I stop probing, they will think I don’t care.', 'Go on, prove that this works better.'],
          model: 'Then keep probing, but differently: at once on something serious or a signal, and on the level with an improvement project. It has not been shown that boards decide better this way, and I will say that honestly. What I can show is which weeks you need not look for an explanation for. After a few months we judge together whether it helps you.',
          rubric: ['Takes the worry about commitment seriously', 'Is honest about what has not been proven', 'Agrees a time to judge it together'],
        },
      },
      sayIt: 'Say in 60 seconds how you get a team to look at red differently without anyone losing face.',
      terms: [
        { term: 'Red-green report', def: 'A report that colours each number red or green by comparing it with a target.' },
        { term: 'False alarm', def: 'A signal when nothing has changed.' },
      ],
    },
  ],
};
