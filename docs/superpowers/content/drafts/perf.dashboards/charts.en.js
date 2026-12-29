// perf.dashboards (English, draft): topic B2 Choosing the chart, four levels: which question, a chart you read at once, a lot in little space, charts that mislead.
// All companies, people and figures are made up; studies are in the lessons with their limits. The figures behind the charts are recalculated in charts.README.md.
export default {
  lessons: [
    {
      id: 'perf.dashboards.question',
      gist: 'Choose the question first and then the form: a line for movement, bars to compare, a table to look up.',
      title: 'Which question does this chart answer?',
      pre: [
        {
          q: 'A team leader wants to know whether complaints have gone up over the past six months. She gets a table with six numbers. What does that cost her?',
          options: [
            'Little, because a table gives the numbers accurately',
            'She can no longer find the numbers for the six months',
            'She has to compare the numbers herself to see the direction',
            'She mostly sees the latest month and misses the earlier ones',
          ],
          answer: 'She has to compare the numbers herself to see the direction',
          why: 'A table is good for looking up one value. How something moves, the reader has to work out alone.',
        },
      ],
      parts: [
        {
          id: 'line',
          title: 'A line for time',
          teach: [
            'A chart answers a question. Choose the question first, then the form.\n\nDo you want to know how something moves, up, down or flat? Use a line chart. Earlier is on the left, later on the right, and higher means more. The points belong together in time, which is why a line may join them.\n\nNothing runs between separate teams or countries. So do not join team A to team B. A line of its own for each team is fine.',
          ],
          why: ['A line makes the eye follow a direction. With separate things in a row you see a direction that does not exist.'],
          simpler: ['Think of the trail on a walking map: the dots join because you walked from one to the next. Between two different walks you draw no path.'],
          ask: ['r0'],
        },
        {
          id: 'bars',
          title: 'Bars for comparing',
          teach: [
            'Do you want to know which is bigger? Use a bar chart: the longest bar is the biggest. With names, such as teams, the bars are horizontal, so the name fits beside them. With months they stand upright (columns).',
            'Below are the same figures twice: fault reports in two districts, January to June. North has solid dots and filled columns, South has open circles and outlined columns. In the line you see that North climbs, from 14 to 26, while South stays around 22. In the columns you see per month which had more. In April that is North, with 21 against 20.',
          ],
          why: ['The eye compares the length of bars that start on the same line very well, even when the difference is small.', 'With the two forms under each other you see that the same figures answer a different question.'],
          simpler: ['Stand two children side by side against a wall and you see at once who is taller. Two bars next to each other work like that.', null],
          pictures: [{ id: 'perf.dashboards.question.forms', alt: 'Fault reports from two districts over six months, drawn above as two lines and below as columns side by side.' }],
          ask: ['r1'],
        },
        {
          id: 'table',
          title: 'A table for looking up',
          teach: [
            'Sometimes you do not want to see how it moves, but to know what it says. How many reports did South have in May? You look that up in a table.\n\nA table is strong on exact values and weak on patterns: the reader has to put the numbers side by side alone. So do not put more in it than someone will really look up.',
          ],
          why: ['From a bar or a point you read a value only roughly. Whoever has to use it, for instance to copy an amount, needs the number.'],
          simpler: ['A timetable is a table. You do not check whether buses are getting more frequent, you look up the time of your own bus.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A grid operator counts reports per month. North: jan 14, feb 16, mar 19, apr 21, may 24, jun 26. South: 22, 21, 23, 20, 22, 21. The table gives both numbers for each month.\n\nThree questions, three forms. Is North rising? The line. Who had more in April? The columns. Exactly how many did South have in May? The table: 22.',
          },
          pictures: [{ id: 'perf.dashboards.question.table', alt: 'Table with, for each month from January to June, the number of reports in North and in South.' }],
          ask: ['r3'],
        },
        {
          id: 'number',
          title: 'One large number',
          teach: [
            'Sometimes only one number counts, such as the number of faults open right now. Then it may be shown large.\n\nA number on its own says little. Put something next to it to compare with: the plan, last month or an agreed limit. “26 open” is different from “26 open, agreed is at most 20”.\n\nIf you want to see movement or differences between names, one large number is too little.',
          ],
          why: ['The reader sees at a glance whether to act. Without a comparison that is impossible.'],
          simpler: ['If the doctor only gives you your blood pressure, you know nothing yet. You also want to hear what is normal. A number on a screen works the same way.'],
          ask: ['r2', 'r4', 'c0'],
        },
      ],
      said: 'What you hear at the client: “Just make a nice chart of it.”',
      recall: [
        {
          q: 'An office manager has figures on how long applications wait. Which of his questions do you answer with a line?',
          options: [
            'Did the waiting time get longer or shorter this year?',
            'Which team had the longest waiting time last month?',
            'How many days did application 88 wait altogether?',
            'Which of the three offices has the most people?',
          ],
          answer: 'Did the waiting time get longer or shorter this year?',
          why: 'Longer or shorter is a question about movement. You compare a team or an office with bars, and you look up a single application.',
        },
        {
          q: 'A manager asks which of five depots has the most open jobs right now. Which form do you choose?',
          options: [
            'One line running from depot to depot',
            'Horizontal bars, with the largest depot at the top',
            'Five lines, one per depot, over the past year',
            'One large number with the total of the five depots',
          ],
          answer: 'Horizontal bars, with the largest depot at the top',
          why: 'The question is which is bigger. A line between depots pretends something runs on, a year of movement answers another question and a total points at no depot.',
        },
        {
          kind: 'match',
          q: 'Match each question with the form that suits it best.',
          pairs: [
            ['Is the number of faults rising this year?', 'A line'],
            ['Which area has the most right now?', 'Bars'],
            ['On which day was report 88 made?', 'A table'],
            ['Are more open now than agreed?', 'A large number with the limit'],
          ],
          why: 'Movement asks for a line, bigger or smaller for bars, looking up for a table, and one state with a limit for a large number.',
        },
        {
          kind: 'all',
          q: 'For which questions is a table the handiest form? Choose all that apply.',
          options: [
            'What amount is still open for customer Jansen, to the euro?',
            'Is the number of open invoices rising this half year?',
            'What delivery date was agreed for order 4711?',
            'Which of four branches has the most open invoices?',
            'How many reports did customer Jansen make on 3 March?',
          ],
          answers: ['What amount is still open for customer Jansen, to the euro?', 'What delivery date was agreed for order 4711?', 'How many reports did customer Jansen make on 3 March?'],
          why: 'In those three you look up one exact value. Movement is easier to see in a line and a comparison between branches in bars.',
        },
        {
          q: 'A shift leader asks for one large number on his screen. For which information does that suit best?',
          options: [
            'The faults per month over the whole of the past year',
            'The date and place of the faults that are still open',
            'The faults of today, with the districts side by side',
            'The number of faults open right now, with the limit',
          ],
          answer: 'The number of faults open right now, with the limit',
          why: 'That is one state you can act on directly. The other three are a movement, a list and a comparison.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.question.pick',
          q: 'The manager asks which district had the most fault reports. Which chart answers that?',
          options: ['A', 'B', 'C', 'D'],
          answer: 'B',
          why: 'Only chart B puts the districts side by side. A shows kinds of parts, C and D show months.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A team leader in an administration office says: “Just make a nice chart of our applications, for the monthly meeting.”',
        ask: 'What do you say?',
        model: 'Will do. Which question should the chart answer in that meeting? Whether the number is rising, then I make a line. Which kind of application comes up most, then bars. Do you want to look up single applications, then a table.',
        rubric: ['Asks for the question first', 'Names the form that goes with a question', 'Promises no chart that shows everything at once'],
        pushback: {
          lines: ['It does not matter which, as long as it looks good.', 'Just put everything in, then everyone can choose.'],
          model: 'Looking good helps, but the meeting wants an answer. With everything in one chart, everyone has to search and nobody sees what is going on. Tell me the question you get most often, I start with that and then we look together.',
          rubric: ['Stays friendly', 'Explains what everything in one chart costs', 'Proposes a first question to start with'],
        },
      },
      sayIt: 'Explain in 30 seconds when you choose a line, bars or a table.',
      terms: [
        { term: 'Line chart', def: 'A chart that joins points in time to show how something moves.' },
        { term: 'Bar chart', def: 'A chart with bars or columns whose length shows the value, for comparing.' },
        { term: 'Columns', def: 'Bars that stand upright, often used for months or weeks.' },
      ],
    },
    {
      id: 'perf.dashboards.clean',
      gist: 'Build a chart in five choices: question, form, axis, order and title with labels; bars start at zero.',
      title: 'A chart you read at once',
      pre: [
        {
          q: 'Two bars show 93 and 96 percent. The axis starts at 90. What is a hurried reader likely to think?',
          options: [
            'That the two are about the same size',
            'That the first scores better than the second',
            'That the second is far better than the first',
            'That the two bars cannot be compared properly',
          ],
          answer: 'That the second is far better than the first',
          why: 'The reader compares lengths. From 90 the second bar is twice as long as the first, while the gap is 3 points.',
        },
      ],
      parts: [
        {
          id: 'eye',
          title: 'What the eye does well',
          teach: [
            'People compare positions and lengths along the same line better than angles and areas. That came out of experiments by Cleveland and McGill (1986). A bar uses length, a pie slice an angle, a large and a small circle an area.\n\nSo bars or points on a shared axis are a safe first choice when someone has to see small differences.',
          ],
          why: ['Pick a form the eye judges badly and the reader has to read the numbers, so the chart does not help.'],
          simpler: ['Two sticks standing on the floor you compare in one glance. Which of two round cakes is bigger is a guess.'],
          ask: ['r0'],
        },
        {
          id: 'five',
          title: 'Five choices, in order',
          teach: [
            'Build a chart in five choices. 1, the question. 2, the form that suits it. 3, the axis: where does it start. 4, the order of the bars. 5, the title and the labels.\n\nThis is a working order from practice, not a law. The same list serves to improve an existing chart: walk through the five.',
          ],
          why: ['With a fixed list you skip nothing. Start with colours and you find out late that the form does not fit.'],
          simpler: ['It is like cooking from a recipe: first know what you make, then pick the pan, and only at the end plate it up.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'zero',
          title: 'Sorting and starting at zero',
          teach: [
            'Put bars from large to small, unless the names have a fixed order, such as months.\n\nBars start at zero, because the length is the message. With a cut-off axis the length is no longer true.\n\nA line may start higher when the movement is the message. Then the axis values are visible and you say that the axis does not start at zero.',
          ],
          why: ['With bars the reader reads length, with a line direction. So the zero rule holds for bars and less strictly for a line.'],
          simpler: ['Saw the same piece off the bottom of two planks and the shorter one suddenly looks much shorter. A cut axis does that too.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'labels',
          title: 'Labels and less decoration',
          teach: [
            'Put the name by the bar or the line and the value close to it. A separate legend makes the reader look back and forth.\n\nRemove what shows no data: 3D, shadows, pictures, heavy lines. 3D adds nothing and in experiments costs a little accuracy. More on this is in “What makes a good KPI dashboard”.\n\nThe title says what the chart is about, or what the message is.',
          ],
          why: ['Everything that adds nothing still asks for attention. The reader needs that for the figures.'],
          simpler: ['A road sign has the place name and the arrow, no curls around them. That is why you can read it while driving.'],
          ask: ['r3'],
        },
        {
          id: 'pie',
          title: 'When a pie is fine',
          teach: [
            'A pie chart can work when it is about a few parts of one whole, for example three kinds of complaint that together make up all complaints.\n\nExperiments disagree here: in one, pies and bars differed little; in another, people read stacked bars better. So a pie with a few slices is a choice, not a mistake.\n\nWith many parts, movement over time or comparing teams, choose bars or a line.',
          ],
          why: ['A pie shows at once that the parts together are the whole. Small differences between slices are hard to see.'],
          simpler: ['A pizza in three pieces is clear at once. In twelve pieces of about the same size, nobody knows which is largest.'],
          ask: ['r4'],
        },
        {
          id: 'beforeafter',
          title: 'Before and after',
          teach: [
            'Below are the same six values, the share of orders on time per product group. First: the groups in no order and the axis from 60. Then: from high to low and from zero.\n\nIn the first chart the bar for shafts is about five times as long as the one for motors. In fact it is 91 against 66 percent.',
          ],
          why: ['Whoever sees before and after side by side understands what a choice does. That convinces more than explaining.'],
          simpler: ['It is like a room before and after tidying up: exactly the same things are in it, yet now you find what you need within seconds.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A parts manufacturer wants to know which product groups are behind.\n• The question: how do the groups do next to each other?\n• The form: horizontal bars.\n• The axis: from zero.\n• The order: from high to low, so motors with 66 at the bottom.\n• Title and labels: “On time per product group”, with the name and the value by each bar. A legend below it is then not needed.',
          },
          pictures: [{ id: 'perf.dashboards.clean.beforeafter', alt: 'Two bar charts of the same six product groups: first in no order with an axis from 60, then sorted from zero.' }],
          ask: ['r5'],
        },
      ],
      said: 'What you hear at the client: “You can see team B is far better, can’t you?”',
      recall: [
        {
          q: 'A reader has to tell 31 and 34 percent apart. Which form helps him most?',
          options: [
            'Two bars that start on the same line',
            'Two pies with one coloured slice in them',
            'Two circles that grow with a higher percentage',
            'Two areas that together fill a rectangle',
          ],
          answer: 'Two bars that start on the same line',
          why: 'The eye judges lengths from the same line better than angles or areas.',
        },
        {
          kind: 'match',
          q: 'When you make a chart you choose four things. Match each choice with the mistake it prevents.',
          pairs: [
            ['The form', 'A line runs between separate teams'],
            ['The axis', 'A small difference looks very large'],
            ['The order', 'The reader has to search for the largest'],
            ['Title and labels', 'The reader looks back and forth at a legend'],
          ],
          why: 'Each choice solves its own problem, so you walk through all of them.',
        },
        {
          kind: 'all',
          q: 'Which charts may start above zero, as long as it says where the axis starts? Choose all that apply.',
          options: [
            'Bars with the sick leave of five teams',
            'A line with the delivery time per week',
            'Columns with the sales of six months',
            'A line with the room temperature per hour',
            'Bars where small differences would not stand out',
          ],
          answers: ['A line with the delivery time per week', 'A line with the room temperature per hour'],
          why: 'With a line the movement is the message. Bars and columns start at zero, even if differences then look small: that is how big they are.',
        },
        {
          q: 'A chart has six colours, a shadow and a legend underneath. Which change helps the reader most?',
          options: [
            'Making the legend larger, so it is easier to read',
            'Putting the names by the bars and removing the shadow',
            'Giving the bars brighter colours from the house style',
            'Adding a short explanation of the colours at the top',
          ],
          answer: 'Putting the names by the bars and removing the shadow',
          why: 'With the name by the bar nobody has to look back and forth, and the shadow showed no data.',
        },
        {
          q: 'A colleague would like to use a pie chart. In which case is that easy to defend?',
          options: [
            'The number of complaints in twelve months in a row',
            'The delivery score of nine branches you want to compare',
            'Three kinds of complaint that make up all complaints',
            'The delivery score of two teams you want to compare',
          ],
          answer: 'Three kinds of complaint that make up all complaints',
          why: 'A pie suits a few parts of one whole. Movement and separate scores are not parts of a whole.',
        },
        {
          kind: 'best',
          q: 'A colleague gets an unclear chart and wants to improve it. What is the best first step?',
          options: [
            'Put the bars from large to small, so the largest stands out',
            'Replace the colours with the house style colours of the client',
            'Add the values in a table underneath the chart',
            'Check which question the reader wants the chart to answer',
          ],
          answer: 'Check which question the reader wants the chart to answer',
          close: 'Put the bars from large to small, so the largest stands out',
          why: 'Without a question you do not know whether the form is right. Sorting helps, but comes after question, form and axis.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'You are making a new chart and have four things to choose. In which order do you answer these questions?',
          items: ['Which question must the chart answer', 'Which form suits that question', 'Where does the axis start for that form', 'Which title and labels finish the drawn chart'],
          why: 'The question decides the form, the form decides how the axis works, and the words come when the rest stands.',
        },
        {
          chart: 'perf.dashboards.clean.two',
          q: 'This chart goes to senior management tomorrow. Which change do you make first?',
          options: ['Let both of the bars start at zero', 'Say below the chart where the axis starts', 'Put team B at the top, as it is higher', 'Let the axis run on up to 100 percent'],
          answer: 'Let both of the bars start at zero',
          why: 'Now the bar of team B is three times as long, while it is 86 against 82. From zero the length is true. Sorting is good too, but comes after the axis. With a line below it or an axis up to 100, the bar of B stays three times as long.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A team leader shows a pie chart with the delivery score of eight teams. Each team has its own colour and there is a legend at the bottom. He says: “Looks fresh, doesn’t it? This one goes to the monthly meeting.”',
        ask: 'What do you say?',
        model: 'It looks well cared for. What should the meeting get from it: who is falling behind? Then I would use bars, from high to low, from zero, with the name beside each bar. Small differences are hard to see in a pie, and eight scores do not add up to one whole. Shall I draw it with the same figures? Then we can put them side by side.',
        rubric: ['Asks which question the chart has to answer', 'Explains why a pie does not fit here', 'Offers a better version with the same figures'],
        pushback: {
          lines: ['Bars are so dull, nobody looks at them.', 'The colours are our house style, they have to be in it.'],
          model: 'I see that, it has to catch the eye too. With bars they see in a few seconds who needs help, and then the talk is about that. One colour from your house style is fine. Show both versions to a colleague and ask who is at the bottom.',
          rubric: ['Takes the objection seriously', 'Gives way where possible, such as on the colour', 'Proposes a small trial with a reader'],
        },
      },
      sayIt: 'Explain in 45 seconds why bars start at zero and a line does not always.',
      terms: [
        { term: 'Cut-off axis', def: 'An axis that does not start at zero.' },
        { term: 'Pie chart', def: 'A circle in slices that together make one whole.' },
        { term: 'Legend', def: 'A separate list that explains what each colour or shape means.' },
      ],
    },
    {
      id: 'perf.dashboards.dense',
      gist: 'For little space, choose between a bullet graph, small charts per team and a sparkline, and know what each loses.',
      title: 'Showing a lot in little space',
      pre: [
        {
          q: 'In an overview with forty numbers the reader wants to see how each number moved over the past months. What is likely to work best?',
          options: [
            'Forty large line charts under each other, one per number',
            'A gauge for each number with the reading of today',
            'An extra column with the value of one year ago',
            'A line as small as a word next to each number',
          ],
          answer: 'A line as small as a word next to each number',
          why: 'Large charts do not fit. A gauge or one old value does not show how it went in between.',
        },
      ],
      parts: [
        {
          id: 'bullet',
          title: 'The bullet graph',
          teach: [
            'A bullet graph is a slim bar that shows one number: the value, a mark at the target and bands behind it such as poor, fair and good. Stephen Few designed it to replace the gauge.',
            'Below is one. The bar is actual: 82 percent on time. The upright line is target, 90. Behind them lie three bands: poor up to 75, fair from 75 to 85, good above that. The bar ends in the fair band and does not reach the line. So: fair, and not yet on target.',
          ],
          why: ['Value, target and verdict sit on one line. Several numbers under each other then take little room.', 'With only the target you see that you are not there yet. The bands say how bad that is.'],
          simpler: ['Think of a thermometer with a mark at the wanted temperature and coloured zones beside it. You see the reading and at once whether it is fine.', null],
          pictures: [{ id: 'perf.dashboards.dense.target', alt: 'Bullet graph: the bar ends at 82 percent, in the fair band (75 to 85), before the target line at 90.' }],
          ask: ['r0'],
        },
        {
          id: 'multiples',
          title: 'The same chart per team',
          teach: [
            'Small multiples are the same small chart, repeated per team, on the same scale. Below are six teams over twelve weeks, the share that was on time. The axis starts at 60, not at zero.\n\nTeam D has been sliding for weeks, the other five stay at their own level. Exact values are hard to read, and six little charts mean scrolling on a phone.',
          ],
          why: ['With the same scale you may compare heights. With six scales of their own every team looks equally dramatic.'],
          simpler: ['Six pupils standing next to each other against the same ruler you compare directly. Give each their own ruler and you cannot.'],
          pictures: [{ id: 'perf.dashboards.dense.teams', alt: 'Six small line charts, team A to F, twelve weeks on time on the same scale; only team D falls.' }],
          ask: ['r1'],
        },
        {
          id: 'spark',
          title: 'Trend as small as a word',
          teach: [
            'A sparkline is a tiny line the size of a word, next to a number in a table or a sentence. Edward Tufte made the name known. It has no axis.\n\nThink of the line of team A from the previous part, as tall as these letters, after “Team A 86%”. You see the direction, not the level. How wildly it swings depends on the chosen scale.\n\nTwenty medical students judged complicated test results faster with sparklines than with a table. That proves nothing for companies.',
          ],
          why: ['In forty rows every number then gets a direction, without the table getting bigger.'],
          simpler: ['It is like a little face after a message: in one second you see the mood, but not what exactly has happened to the person.'],
          ask: ['r2'],
        },
        {
          id: 'choose',
          title: 'Choosing',
          teach: [
            'Choose by what the reader has to do. The bullet graph shows now against target, but no movement. Small multiples show movement and compare teams, but hardly exact values. The sparkline shows direction, but no level.\n\nOn a phone two small charts fit side by side, one bullet graph per line and one sparkline in a table row.',
          ],
          why: ['Each form saves room by leaving something out. If you do not choose on purpose, the reader misses just what was needed.'],
          simpler: ['Packing a small bag for one night: something has to stay at home whatever you do. The only question is what you will miss least on the way.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A maintenance manager at a grid operator wants three things on his phone: this week’s on-time delivery against the target, six areas over twelve weeks, and, in a list of thirty kinds of fault, which way they are heading.',
            ask: 'Which form do you choose for each wish, and what does he lose with it?',
            reveal: '• This week against target: a bullet graph; he does not see the movement.\n• Six areas: small multiples on the same scale; exact values sit one click deeper.\n• Thirty kinds: a table with a sparkline per row and this week’s number; he does not see the earlier level.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'gauge',
          title: 'Readers used to gauges',
          teach: [
            'Some readers are used to a gauge and find little bars strange. A gauge takes a lot of room for one number (“What makes a good KPI dashboard”).\n\nForce nothing. Put the gauge next to the bar for a few weeks, explain the bar in one sentence and let the reader answer his own question. If he still needs the gauge for one number, that is his choice. Do not promise he will read faster.',
          ],
          why: ['Someone who suddenly loses a familiar form stops looking. Side by side he can see for himself what he misses.'],
          simpler: ['A new bike next to the old one: you try it for a stretch before you get rid of the old.'],
          ask: ['r4'],
        },
      ],
      said: 'What you hear at the client: “Just give me dials, everyone understands those.”',
      recall: [
        {
          q: 'On a bullet graph, actual is at 71 and the target mark at 80. The bands: poor up to 60, fair up to 75, good above that. What do you read?',
          options: ['Fair, and the target is not yet met', 'Good, but the target is not yet met', 'Fair, and lower than the week before', 'Poor, because the target is not met'],
          answer: 'Fair, and the target is not yet met',
          why: '71 lies in the fair band and to the left of the target mark. Below target is not automatically poor. A bullet graph does not show how last week went.',
        },
        {
          q: 'You make six small charts, and each team gets its own axis. What then goes wrong when comparing?',
          options: [
            'The movement of a team can no longer be seen',
            'The same height no longer means the same value',
            'The weeks are no longer in their order in time',
            'The charts no longer fit on a phone screen',
          ],
          answer: 'The same height no longer means the same value',
          why: 'With axes of their own, a team at 70 can stand as high as another at 90.',
        },
        {
          kind: 'all',
          q: 'Next to a team name stands a sparkline: a tiny line with the number over the last weeks, without an axis or figures. What can you get out of it? Choose all that apply.',
          options: [
            'Whether the line rose or fell in the last weeks',
            'Whether the number moved more than five points',
            'Whether the last week was higher than the first',
            'Whether the team is now above or below the target',
            'How many points the team scores compared with another team',
          ],
          answers: ['Whether the line rose or fell in the last weeks', 'Whether the last week was higher than the first'],
          why: 'You see direction. How much it moves, where the target lies and how others score, you only see with an axis or a number.',
        },
        {
          kind: 'match',
          q: 'For a report you choose a display for each of four wishes. Which form suits which wish?',
          pairs: [
            ['Judge one number against target and limits', 'A bullet graph: one bar with a mark and shaded zones'],
            ['See which of eight depots is slowly sliding', 'Small multiples: the same small chart, one per group'],
            ['Show inside a sentence that sales are rising', 'Sparklines: tiny lines without axes'],
            ['Look up the exact value of one week', 'A table: rows and columns of figures'],
          ],
          why: 'Each form keeps just the piece the wish needs.',
        },
        {
          kind: 'best',
          q: 'In a report you replaced round gauges, like those in a car, with slim bars that carry a target mark. A production manager says: “I don’t get those little bars, give me my gauges back.” What is the best reaction?',
          options: [
            '“Let me explain how to read such a bar, then you will be fine.”',
            '“Fine, I will put the gauges back and we drop the bars.”',
            '“I will put both up for a few weeks. Tell me what you read.”',
            '“Research shows that gauges do not work, so get used to it.”',
          ],
          answer: '“I will put both up for a few weeks. Tell me what you read.”',
          why: 'That way he can compare with his own question and choose for himself. Explaining is part of it, but with an explanation alone he loses his gauge without seeing what he gets for it.',
          close: '“Let me explain how to read such a bar, then you will be fine.”',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.dense.four',
          q: 'Four teams, ten weeks, the axes start at 60. You can visit one team. Which team is sliding steadily?',
          options: ['A', 'B', 'C', 'D'],
          answer: 'C',
          why: 'C falls week after week. B is low but stays level, A goes up and down and D sits high.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A department head wants to see on his phone the on-time delivery of six teams over twelve weeks. He says: “Put all six in one chart, with six colours.”',
        ask: 'What do you say?',
        model: 'On your phone six lines run across each other and you cannot see who is sliding. I suggest six small charts, all on the same scale. Then you still compare the teams, and a fall stands out at once. I put exact values one click deeper.',
        rubric: ['Names the problem on a phone', 'Proposes small charts on the same scale', 'Says what gets lost and where it stays'],
        pushback: {
          lines: ['Then I have to scroll. I want everything at once.', 'It looks very small like this.'],
          model: 'I understand. Scrolling is the price for lines you can read. If you follow only a few teams at a time, we can put the two that change most at the top. Would you try that for a week and then decide?',
          rubric: ['Acknowledges the objection', 'States the price honestly', 'Proposes a trial'],
        },
      },
      sayIt: 'Explain in 45 seconds what a sparkline loses compared with a small chart.',
      terms: [
        { term: 'Bullet graph', def: 'A slim bar with the value, a target mark and bands for how good it is.' },
        { term: 'Small multiples', def: 'The same small chart repeated per group, on the same scale.' },
        { term: 'Sparkline', def: 'A tiny line the size of a word, without an axis, showing the shape of a trend.' },
      ],
    },
    {
      id: 'perf.dashboards.mislead',
      gist: 'In someone else’s chart, check the axis, a second axis, the period and missing groups, and hand back a better version.',
      title: 'Charts that mislead',
      pre: [
        {
          q: 'A client shows a chart that gives a wrong impression. What do you assume to begin with?',
          options: [
            'That the client wants to make the figures look nicer on purpose',
            'That it may well be unintended and still needs to change',
            'That a wrong impression is fine when the figures are correct',
            'That the figures underneath it are probably not correct',
          ],
          answer: 'That it may well be unintended and still needs to change',
          why: 'A default setting or a selection is quickly made. The picture is then wrong, even without bad intent.',
        },
      ],
      parts: [
        {
          id: 'axis',
          title: 'The axis',
          teach: [
            'Here are the same figures twice: two suppliers, 72 and 75 percent on time. Wrong: the axis starts at 70. Right: from zero.\n\nIn the wrong chart the bar of B is about two and a half times as long as that of A. The real gap is 3 points. So with bars, first look where the axis starts.',
          ],
          why: ['The length is the message. A cut-off axis changes that message, even when every number is right.'],
          simpler: ['Photograph two people of almost the same height and cut the picture off at their shoulders. Suddenly one of them looks a good deal taller than the other.'],
          pictures: [{ id: 'perf.dashboards.mislead.axis', alt: 'Two bar charts of 72 and 75 percent: the first with an axis from 70, the second from zero.' }],
          ask: ['r0'],
        },
        {
          id: 'twoaxes',
          title: 'Two axes',
          teach: [
            'A chart with a second axis on the right lays two numbers on top of each other. The maker picks both scales, and with that whether the lines seem to move together. The next card shows how that works.',
            'At the top, overtime and faults lie on top of each other. The short line above each axis shows which line belongs there: overtime on the left, from 100 to 200, faults on the right, from 29 to 34. The lines seem to climb together.\n\nBelow are the same figures, each from zero. The faults are now almost flat: from 30 to 33, a tenth more. Overtime went from 120 to 180, half as much again. So give each number its own panel, from zero.',
          ],
          why: ['In practice people quickly read lines that climb together as cause and effect. The drawing says nothing about that.', 'The faults are the same figures twice. Only the scale makes the line steep or flat.'],
          simpler: ['Lay two maps over each other that are each drawn to a different scale. By making one larger or smaller you can make almost any road line up.', null],
          pictures: [{ id: 'perf.dashboards.mislead.measures', alt: 'Three line charts: with two cut-off axes overtime and faults climb almost alike; from zero, overtime clearly rises and the faults are almost flat.' }],
          ask: ['r1'],
        },
        {
          id: 'period',
          title: 'What the chart leaves out',
          teach: [
            'Every chart shows a selection. Start it at a peak and you see a fall; start it in a dip and you see growth. So ask why the chart starts there and what came before.\n\nAlso check who is missing. When a branch, a shift or a product group has been left out, the total can look very different. Say what is missing and why.',
          ],
          why: ['The selection decides what the reader sees, and the reader does not know what is not shown.'],
          simpler: ['A holiday photo without the building pit next to the hotel: nothing is faked, and yet the picture is wrong.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'warning',
          title: 'Why a warning is not enough',
          teach: [
            'A note saying “the axis does not start at zero” is not enough with bars. In five experiments by Yang and others (2021), people saw a bigger difference in cut-off bars. An explanation beforehand made that effect smaller, but it did not go away.\n\nSo with bars you change the chart itself. For a line the custom is looser: it may start higher, as long as you say so. But there too the difference looks bigger, as experiments by Correll and others (2020) showed. So always give the numbers.',
          ],
          why: ['The eye takes in the length before the reader reaches the footnote, and the picture sticks.'],
          simpler: ['Put a sign next to an optical illusion saying that it is not true, and you still see it. Only a different drawing helps.'],
          ask: ['r3'],
        },
        {
          id: 'better',
          title: 'Handing back a better version',
          teach: [
            'Give the maker a corrected version next to the original, with the same figures and one sentence on what you changed. First ask what he wanted to show: often there is a real message that you can show honestly.\n\nHow to hold that conversation is in “The comparison senior management makes”. If the maker holds on and a decision hangs on it, go to your own project lead.',
          ],
          why: ['Criticism without an alternative leaves the maker with a problem. A better version can be used straight away.'],
          simpler: ['If you point a colleague at a spelling mistake, he is helped more by the right word next to it than by only a red line underneath.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A quality team leader shows senior management bars of the scrap on three production lines: 4, 5 and 4 percent, with an axis from 3 and the title “Scrap in order”. Line 4, at 12 percent, is not there.',
            ask: 'What do you ask first, and what do you hand back?',
            reveal: 'First ask what he wants to say and why line 4 is missing; there may be a reason. Then hand back four bars, from zero and from high to low, with the same figures. The title could be “Three lines around 4 percent, line 4 at 12”. If there is a good reason to leave line 4 out, that reason goes on the chart.',
          },
          ask: ['r4', 'r5'],
        },
      ],
      said: 'What you hear at the client: “The figures are correct, so what is the problem?”',
      recall: [
        {
          q: 'A slide has bars of 48 and 52, with the numbers beside them. The axis starts at 45. The maker says: “Everyone can read the numbers, right?” What do you say?',
          options: [
            '“The numbers are right, but the second bar is over twice as long.”',
            '“Then it is fine, because with the numbers nobody gets it wrong.”',
            '“Then take the numbers off, they distract from the bars.”',
            '“Then nothing is wrong, as the gap really is four points.”',
          ],
          answer: '“The numbers are right, but the second bar is over twice as long.”',
          why: 'From 45 one bar is 3 long and the other 7. The reader sees the length first. Correct numbers beside it do not make the picture honest.',
        },
        {
          q: 'Two lines, each with an axis of its own, seem to move exactly together. What can you conclude from that?',
          options: [
            'That the one number sets the other one moving',
            'Little, because the maker chose both scales',
            'That both numbers rise in the same proportion',
            'That both numbers come from the same system',
          ],
          answer: 'Little, because the maker chose both scales',
          why: 'With another scale the same data move apart. Matching lines can therefore be a choice of scale.',
        },
        {
          kind: 'all',
          q: 'A colleague shows a chart that only starts in March and goes down. Which questions check whether the picture is fair? Choose all that apply.',
          options: [
            'Why does the chart start in that month in particular?',
            'How do we hold on to this fall for the rest of the year?',
            'What did it look like in the months before?',
            'Which team managed to bring about this fall?',
            'Have any groups or branches been left out?',
          ],
          answers: ['Why does the chart start in that month in particular?', 'What did it look like in the months before?', 'Have any groups or branches been left out?'],
          why: 'The start month, what came before and who is missing decide what the reader sees. The other two questions already assume that the fall is real.',
        },
        {
          q: 'A colleague leaves his bars on an axis from 60. Before the meeting he explains what such an axis does to the picture. Is that enough?',
          options: [
            'Yes, after the explanation everyone judges the gap correctly',
            'Yes, as long as he also puts it below the chart',
            'No, the difference will still look too big',
            'No, the explanation makes the gap look even bigger',
          ],
          answer: 'No, the difference will still look too big',
          why: 'In experiments an explanation made the effect smaller, but it did not go away. What the reader sees, you change with another drawing.',
        },
        {
          kind: 'best',
          q: 'A manager has made a chart that misleads. What is your best first step?',
          options: [
            'Explain to him in private why the chart is not right',
            'Show your own version in the meeting itself instead of his',
            'Leave the chart as it is, because the figures themselves are right',
            'Ask what he wants to show and then show a better version',
          ],
          answer: 'Ask what he wants to show and then show a better version',
          close: 'Explain to him in private why the chart is not right',
          why: 'His message is the starting point of a better version. Only naming the mistake leaves him without an alternative.',
        },
        {
          kind: 'match',
          q: 'Colleagues send you four charts that give a wrong picture. Match each mistake with the improved version you hand back.',
          pairs: [
            ['Bars with an axis from 70', 'Bars that start at zero'],
            ['Two axes on top of each other', 'Two panels with one scale each'],
            ['A start month on the peak', 'The whole year in view'],
            ['A branch that is missing', 'The whole company, or a line on who you left out'],
          ],
          why: 'Each mistake has its own repair, with the same figures.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.mislead.year',
          q: 'A colleague wants to show only March to June with the title “Complaints falling”. What do you say, with the whole year in front of you?',
          options: [
            '“March was a peak. Over the year I see no clear fall.”',
            '“Right, after March it goes down, so that title is fine.”',
            '“Start in January, then the title can stay as it is.”',
            '“Say below it that you start in March, then it is fine.”',
          ],
          answer: '“March was a peak. Over the year I see no clear fall.”',
          why: 'Apart from March and April the months sit around 21. The fall comes from the chosen start. From January to June there is no fall either: 18 and 19. A note below it does not make the title true.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A maintenance team leader has made a chart with two axes for senior management: overtime from 200 to 260 hours a month, faults from 50 to 52. The lines almost coincide. “There you go,” he says, “overtime causes faults.” Your project lead asks you to talk it over with him first.',
        ask: 'What do you say?',
        model: 'It matters that overtime is climbing: 60 hours a month more. Faults went from 50 to 52. They seem to move together because of the two scales. What do you want senior management to decide? I can put the same figures in two panels, from zero. Then we lay those next to your version.',
        rubric: ['Acknowledges what is right: overtime is climbing', 'Explains that the two scales make the lines move together', 'Asks what he wants to achieve and offers a better version'],
        pushback: {
          lines: ['But then you no longer see the link.', 'Senior management wants one chart, not two.'],
          model: 'There may be a link, but this drawing does not show it. We can check whether busy weeks really had more faults. Two panels fit on one slide. Show it to my project lead as well before the meeting; after that you tell senior management your story about the overtime yourself.',
          rubric: ['Does not rule out the link, but does not call it proven', 'Involves the project lead before senior management', 'Leaves the story with the maker'],
        },
      },
      sayIt: 'Explain in 60 seconds why a warning under a cut-off chart is not enough.',
      terms: [
        { term: 'Second axis', def: 'An extra scale on the right, for a second number in the same chart.' },
        { term: 'Selection', def: 'The period and the groups that a chart shows.' },
      ],
    },
  ],
};
