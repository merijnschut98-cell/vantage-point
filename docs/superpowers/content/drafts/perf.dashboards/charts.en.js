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
            'A chart answers a question. Choose the question first, then the form.\n\nDo you want to know how something moves, up, down or flat? Use a line. Earlier is on the left, later on the right, and higher means more. The points belong together in time, which is why a line may join them.\n\nNothing runs between separate teams or countries. Do not draw a line there.',
          ],
          why: ['A line makes the eye follow a direction. With separate things in a row you see a direction that does not exist.'],
          simpler: ['Think of the trail on a walking map: the dots join because you walked from one to the next. Between two different walks you draw no path.'],
          ask: ['r0'],
        },
        {
          id: 'bars',
          title: 'Bars for comparing',
          teach: [
            'Do you want to know which is bigger? Use bars: the longest one is the biggest. With names, such as teams, the bars lie flat so the name fits beside them. With months they stand upright (columns).',
            'Below are the same figures twice: fault reports in two districts, January to June. Filled is North, outlined is South. In the line you see that North climbs, from 14 to 26, while South stays around 22. In the columns you see per month which had more. In April that is North, with 21 against 20.',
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
          simpler: ['When a doctor tells you how warm you are, that only helps once you also know what is normal. A number on a screen works the same way.'],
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
            'Flat bars, with the largest depot at the top',
            'Five lines, one per depot, over the past year',
            'One large number with the total of the five depots',
          ],
          answer: 'Flat bars, with the largest depot at the top',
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
            'Which number did the table give for meter 12 on 3 March?',
          ],
          answers: ['What amount is still open for customer Jansen, to the euro?', 'What delivery date was agreed for order 4711?', 'Which number did the table give for meter 12 on 3 March?'],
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
          why: 'Only chart B puts the districts side by side. A and C show months and D shows kinds of parts.',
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
            'People compare positions and lengths along the same line better than angles and areas. That came out of experiments by Cleveland and McGill (1984). A bar uses length, a pie slice an angle, a large and a small circle an area.\n\nSo bars or points on a shared axis are a safe first choice when someone has to see small differences.',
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
            'Put bars from large to small, unless the names have a fixed order, such as months.\n\nBars start at zero, because the length is the message. Cut the axis and the length is no longer true.\n\nA line may start higher when the movement is the message. Then the axis values are visible and you say that the axis does not start at zero.',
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
            'A pie can work when it is about a few parts of one whole, for example three kinds of complaint that together make up all complaints.\n\nIn experiments by Spence and Lewandowsky (1991), pies and bars then differed little, and both did better than a table.\n\nWith many parts, movement over time or comparing teams, choose bars or a line.',
          ],
          why: ['A pie shows at once that the parts together are the whole. Small differences between slices are hard to see.'],
          simpler: ['A pizza in three pieces is clear at once. In twelve pieces of about the same size, nobody knows which is largest.'],
          ask: ['r4'],
        },
        {
          id: 'beforeafter',
          title: 'Before and after',
          teach: [
            'Below are the same six values, the share of orders on time per product group. Before: the groups in no order and the axis from 60. After: from high to low and from zero.\n\nIn the before chart the bar for shafts looks about five times as long as the one for motors. In fact it is 91 against 66 percent.',
          ],
          why: ['Whoever sees before and after side by side understands what a choice does. That convinces more than explaining.'],
          simpler: ['It is like a room before and after tidying up: exactly the same things are in it, yet now you find what you need within seconds.'],
          example: {
            kind: 'worked',
            text: 'Made-up example. A parts manufacturer wants to know which product group is late most often. The question: which group delivers least on time? The form: flat bars. The axis: from zero. The order: from high to low, so motors with 66 at the bottom. Title and labels: “On time per product group”, with the names by the bars and no separate legend.',
          },
          pictures: [{ id: 'perf.dashboards.clean.beforeafter', alt: 'Two bar charts of the same six product groups: first in no order with an axis from 60, then sorted from zero.' }],
          ask: ['r5'],
        },
      ],
      said: 'What you hear at the client: “You can see team B is far better, can\'t you?”',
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
          q: 'Match each choice with the mistake it prevents.',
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
          q: 'Put the choices for a new chart in the order of the lesson.',
          items: ['Which question does it answer', 'Which form suits that', 'Where does the axis start', 'Which title and labels go with it'],
          why: 'The question decides the form, the form decides how the axis works, and the words come when the rest stands.',
        },
        {
          chart: 'perf.dashboards.clean.two',
          q: 'This chart goes to senior management tomorrow. Which change do you make first?',
          options: [
            'Let both of the bars start at zero',
            'Put a warning underneath the chart',
            'Give both of the bars the same colour',
            'Mainly show the best team in the picture',
          ],
          answer: 'Let both of the bars start at zero',
          why: 'Now team B looks three times as good, while it is 86 against 82. From zero the length is true again.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A team leader shows a chart: six product groups with the percentage on time, in no order and with an axis from 60. He says: “Look, motors are doing five times worse than shafts.” Shafts are at 91, motors at 66.',
        ask: 'What do you say?',
        model: 'Motors are clearly behind: 66 against 91, that is 25 points. It is not five times worse; that comes from the axis starting at 60. Shall I draw it from zero and put the groups in order? Then everyone sees how big the gap is.',
        rubric: ['Acknowledges the real difference', 'Explains that the axis stretches the difference', 'Offers a better version'],
        pushback: {
          lines: ['With zero included you can hardly see the difference.', 'We have done it this way here for years.'],
          model: 'The difference stays easy to see, 25 points is a lot. It just no longer looks bigger than it is. Shall we lay both side by side, so you can see for yourself what the axis does to the picture?',
          rubric: ['Answers with the figures without pushing', 'Shows the two charts side by side', 'Lets the team leader look along'],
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
          q: 'In an overview with forty numbers the reader wants to see which way each number is heading. What is likely to work best?',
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
            'Below is the core: the bar is actual, the line is target. The bands are missing from this drawing: below 75 percent is poor, 75 to 85 is fair, from 85 is good. Actual is 82 and target is 90, so fair and not yet on target.',
          ],
          why: ['Value, target and verdict sit on one line. Several numbers under each other then take little room.', 'Without the bands you see the distance to the target, but not how bad it is.'],
          simpler: ['Think of a thermometer with a mark at the wanted temperature and coloured zones beside it. You see the reading and at once whether it is fine.', null],
          pictures: [{ id: 'perf.dashboards.dense.target', alt: 'One flat bar for this week at 82 percent with a target line at 90 percent.' }],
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
            'A sparkline is a tiny line the size of a word, next to a number in a table or a sentence. Edward Tufte made the name known. There is no axis and no figure with it.\n\nPicture a row: “Team A 84%” followed by a little line of twelve weeks. You see the shape, not the level. Whether it helps is mostly experience; we found no experiment.',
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
            text: 'Made-up example. A maintenance manager at a grid operator wants three things on his phone: this week\'s on-time delivery against the target, six areas over twelve weeks, and, in a list of thirty kinds of fault, which way they are heading.',
            ask: 'Which form do you choose for each wish, and what does he lose with it?',
            reveal: 'This week against target: a bullet graph; he does not see the movement. Six areas: small multiples on the same scale; exact values sit one click deeper. Thirty kinds: a table with a sparkline per row and this week\'s number; he does not see the earlier level.',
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
          q: 'A team leader asks whether 82 percent on time is enough. Which addition makes a bullet graph complete?',
          options: [
            'A mark at the target and bands for poor, fair and good',
            'A little line of the past twelve weeks next to the number',
            'A second bar with the average of the other teams',
            'A large number with a coloured circle for good or bad',
          ],
          answer: 'A mark at the target and bands for poor, fair and good',
          why: 'The question is whether it is enough. Target and bands give that verdict. Movement and a comparison answer other questions.',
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
          q: 'A sparkline without an axis stands next to a team name. What can you get out of it? Choose all that apply.',
          options: [
            'Whether the line rose or fell in the last weeks',
            'What percentage the third week had reached',
            'Whether the course was calm or very jumpy',
            'Whether the team is now above or below the target',
            'How many points the team scores compared with another team',
          ],
          answers: ['Whether the line rose or fell in the last weeks', 'Whether the course was calm or very jumpy'],
          why: 'You see shape and direction. Values, target and comparison with others need an axis or a number.',
        },
        {
          kind: 'match',
          q: 'Match each wish with the form that loses least for it.',
          pairs: [
            ['Judge one number against target and limits', 'A bullet graph'],
            ['Compare six teams over twelve weeks', 'Small multiples'],
            ['The direction of forty numbers in a table', 'Sparklines'],
            ['Look up the exact value of one week', 'A table'],
          ],
          why: 'Each form keeps just the piece the wish needs.',
        },
        {
          kind: 'best',
          q: 'A production manager says: “I don\'t get those little bars, give me my gauges back.” What is the best reaction?',
          options: [
            '“A bar takes less room, so we are keeping the bar in.”',
            '“Fine, I will put the gauges back and we drop the subject.”',
            '“Put them side by side for a few weeks. What do you read?”',
            '“Research shows that gauges do not work, so get used to it.”',
          ],
          answer: '“Put them side by side for a few weeks. What do you read?”',
          close: '“A bar takes less room, so we are keeping the bar in.”',
          why: 'That way he gets to know the bar with his own question. The point about room is right, but does not convince someone who cannot read the bar.',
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
      gist: 'In someone else\'s chart, check the axis, a second axis, the period and missing groups, and hand back a better version.',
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
          why: 'A default setting or a chosen cut is quickly made. The picture is then wrong, even without bad intent.',
        },
      ],
      parts: [
        {
          id: 'axis',
          title: 'The axis',
          teach: [
            'Here are the same figures twice: two suppliers, 72 and 75 percent on time. Before, the mistake: the axis starts at 70. Better: from zero.\n\nIn the before chart the bar of B is about two and a half times as long as that of A. The real gap is 3 points. So with bars, first look where the axis starts.',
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
            'A chart with a second axis on the right lays two numbers on top of each other. The maker picks both scales, and with that whether the lines seem to move together. Put hours from 120 to 180 on the left and faults from 30 to 33 on the right, and both lines run from bottom to top.',
            'Below is the honest form: overtime and faults, each in its own panel, from zero. Overtime rises from 120 to 180, half as much again. Faults go from 30 to 33, a tenth more.',
          ],
          why: ['People quickly read lines that seem to move together as cause and effect. The drawing says nothing about that.', 'In two panels the reader sees how much each number really changed.'],
          simpler: ['Lay two maps over each other that are each drawn to a different scale. By making one larger or smaller you can make almost any road line up.', null],
          pictures: [{ id: 'perf.dashboards.mislead.measures', alt: 'Two panels under each other: overtime per month rising clearly and faults per month staying nearly the same.' }],
          ask: ['r1'],
        },
        {
          id: 'period',
          title: 'The chosen period',
          teach: [
            'A chart that starts at a peak shows a fall. Start it in a dip and you see growth. So ask why the chart starts there and what came before.\n\nAlso check who is missing. When a branch, a shift or a product group has been left out, the total can look very different. Say what is missing and why.',
          ],
          why: ['The cut decides what the reader sees, and the reader does not know what is not shown.'],
          simpler: ['A holiday photo without the building pit next to the hotel: nothing is faked, and yet the picture is wrong.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'warning',
          title: 'Why a warning is not enough',
          teach: [
            'A line saying “note, the axis does not start at zero” helps little with bars. In five experiments by Yang and others (2021), people saw cut-off bars as a bigger difference, even after the effect had been explained to them.\n\nSo with bars you change the chart itself. With a line the axis may start higher, as long as it says so.',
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
            text: 'Made-up example. A quality team leader shows senior management bars of the scrap on three lines: 4, 5 and 4 percent, with an axis from 3 and the title “Scrap in order”. Line 4, at 12 percent, is not there.',
            ask: 'What do you ask first, and what do you hand back?',
            reveal: 'First ask what he wants to say and why line 4 is missing; there may be a reason. Then hand back four bars, from zero and from high to low, with the same figures. The title could be “Three lines around 4 percent, line 4 at 12”. If there is a good reason to leave line 4 out, that reason goes on the chart.',
          },
          ask: ['r4', 'r5'],
        },
      ],
      said: 'What you hear at the client: “The figures are correct, so what is the problem?”',
      recall: [
        {
          q: 'A slide has bars of 48 and 52 on an axis that starts at 45. What impression does that give?',
          options: [
            'The second looks more than twice as big as the first',
            'The two look about the same size, so there is no problem',
            'The second looks just a very little bit bigger than the first',
            'The first looks bigger, because the axis does not start at zero',
          ],
          answer: 'The second looks more than twice as big as the first',
          why: 'From 45 one bar is 3 long and the other 7, while the values 48 and 52 are close together.',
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
          q: 'A colleague shows a chart that only starts in March and goes down. Which questions do you ask? Choose all that apply.',
          options: [
            'Why does the chart start in that month in particular?',
            'Which program was used to draw the chart?',
            'What did it look like in the months before?',
            'How many decimals does the chart show?',
            'Have any groups or branches been left out?',
          ],
          answers: ['Why does the chart start in that month in particular?', 'What did it look like in the months before?', 'Have any groups or branches been left out?'],
          why: 'The start month, what came before and who is missing decide what the reader sees. The program and the decimals do not.',
        },
        {
          q: 'A colleague puts under cut-off bars: “Note, the axis starts at 60.” What do you propose?',
          options: [
            'Making the warning under the bars larger and bolder',
            'Leaving the chart, because the reader knows about the axis',
            'Redrawing the bars themselves, from zero on the axis',
            'Also reading the warning about the axis out loud',
          ],
          answer: 'Redrawing the bars themselves, from zero on the axis',
          why: 'The eye sees the length, and in experiments the bigger difference stuck, even after an explanation. Only another chart solves that.',
        },
        {
          kind: 'best',
          q: 'A manager has made a chart that misleads. What is your best first step?',
          options: [
            'Explain to him which mistake is in the chart and what it is called',
            'Show your own version in the meeting itself instead of his',
            'Leave the chart as it is, because the figures themselves are right',
            'Ask what he wants to show and then show a better version',
          ],
          answer: 'Ask what he wants to show and then show a better version',
          close: 'Explain to him which mistake is in the chart and what it is called',
          why: 'His message is the starting point of a better version. Only naming the mistake leaves him without an alternative.',
        },
        {
          kind: 'match',
          q: 'Match each mistake with what you hand back.',
          pairs: [
            ['Bars with an axis from 70', 'Bars that start at zero'],
            ['Two axes on top of each other', 'Two panels with one scale each'],
            ['A start month on the peak', 'The whole year in view'],
            ['A branch that is missing', 'All branches, or say who is missing'],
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
            '“Show the months up to May too, then the chart is complete.”',
            '“Leave out the title, then nobody can say anything about it.”',
          ],
          answer: '“March was a peak. Over the year I see no clear fall.”',
          why: 'Apart from March and April the months sit around 21. The fall from March comes from the chosen start.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A maintenance team leader shows bars of faults for senior management: March 48 and June 44, with an axis from 40. June looks half as long as March. He is proud of it. Your project lead asks you to talk it over with him.',
        ask: 'What do you say?',
        model: 'From 48 to 44 is a real improvement, four faults fewer. What do you want senior management to see? With the axis from 40, June looks half of March, and it is not. I will draw it from zero with the number on it, then they sit side by side.',
        rubric: ['Acknowledges the real improvement', 'Asks what he wants to show', 'Offers a version with the axis from zero'],
        pushback: {
          lines: ['Then senior management no longer sees that it is getting better.', 'Everyone makes their charts this way.'],
          model: 'You can say it is getting better: from 48 to 44. If you want to show the movement, a line may start higher as long as we say so. I will put both versions side by side for you, so you see what the axis does. If senior management asks further, the honest one holds up.',
          rubric: ['Holds on to the honest version', 'Names a line as an alternative with its condition', 'Leaves the conversation with senior management to him'],
        },
      },
      sayIt: 'Explain in 60 seconds why a warning under a cut-off chart is not enough.',
      terms: [
        { term: 'Second axis', def: 'An extra scale on the right, for a second number in the same chart.' },
        { term: 'Cut', def: 'The period and the groups that a chart shows.' },
      ],
    },
  ],
};
