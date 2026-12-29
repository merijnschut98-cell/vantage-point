// perf.rhythm (English, draft): topic R3 The monthly and quarterly review, four levels: what a monthly review decides, running one that decides, correcting halfway through the year, the quarterly review.
// Levels: Basis (decidemonth) teaches why there is a slower meeting and how to read a bowling chart row. Working knowledge (monthly) is the old lesson pm.perform.monthly in parts. Advanced (adjust) teaches choosing what a bad half-year calls for. Expert (quarter) teaches looking back at decisions. All examples are made up.
export default {
  lessons: [
    {
      id: 'perf.rhythm.decidemonth',
      gist: 'A monthly review looks at the trend over months and decides about people and money; always read the month and the year to date together.',
      title: 'What a monthly review decides',
      pre: [
        {
          q: 'A plant already has a daily start and a weekly meeting. What does it still need a monthly meeting for?',
          options: [
            'To see over months where things are heading and move people or money',
            'To go through the days’ problems once more with the managers',
            'To tell the teams which actions have to happen next week',
            'To collect the daily figures in one report for the archive',
          ],
          answer: 'To see over months where things are heading and move people or money',
          why: 'Days and weeks are about the work now. Whether something is going the right way over months, and whether it needs people or money, only shows in a slower meeting.',
        },
      ],
      parts: [
        {
          id: 'speeds',
          title: 'Faster and slower',
          teach: [
            'A daily start and a weekly meeting are fast: they deal with what has to happen today or this week.\n\nSome questions cannot be answered that way. Has the maintenance crew been too small for months? Are completions slowly dropping? You only see that in the trend: the direction of a number over several months.',
            'That is what the monthly review is for: the monthly meeting of the plant manager and the department heads. There they can move people or money, for example a fitter from one crew to another, or money from one budget line to another.\n\nIt stays a matter of moving this year’s people and budget. A big new choice, such as a second supplier, belongs in the quarterly meeting (lesson “Which meeting for what?”).\n\nWhat is urgent today does not wait for it.',
          ],
          why: [
            'A team at the board cannot fetch a colleague from another department by itself. That takes someone who is in charge of both.',
            'A decision about people or money is not easily undone. Then you want to see more than one good or bad week.',
          ],
          simpler: [
            'Think of your own money. In the shop you decide day by day what to buy. Whether your rent is too high only shows when you put a few months side by side.',
            'Think of an athlete. One bad training session is soon forgotten. If it goes downhill for three months, the coach changes the plan.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'row',
          title: 'Reading one row',
          teach: [
            'Many plants put the monthly figures on a bowling chart. Each goal gets a row. For each month it shows what the plan was and what the actual figure was. If the month meets the plan, the box is green, otherwise red.\n\nOn your phone the row below is turned on its side: the months stand below each other. It is planned maintenance: the plan is at least 40 jobs done each month. Done: January 42, February 41, March 36, April 37.',
          ],
          why: ['With the plan next to the actual, nobody has to remember what was agreed. The gap is simply there.'],
          simpler: ['Think of a bowling score sheet. Each turn gets its own box, and at the end of the row you see how it has gone so far.'],
          pictures: [{ id: 'perf.rhythm.decidemonth.row', alt: 'Table of planned maintenance from January to April: plan and actual, with the word green or red.' }],
          ask: ['r2'],
        },
        {
          id: 'ytd',
          title: 'Month and year to date',
          teach: [
            'Next to the months stands the year to date: the total done since January, against the total planned. With counts you simply add up.\n\nIn the table: January 42 of 40, February 83 of 80, March 119 of 120, April 156 of 160. The first two are green, the last two red.',
            'The month and the year can say different things. A green month can sit in a red year, and the other way round. So always say both.',
          ],
          why: ['A sum since January shows how much there is left to catch up.', 'The last month alone shows how it is going now. The year alone shows whether you are still on schedule. A decision needs both.'],
          simpler: ['Think of saving for a holiday. This month you put your amount aside, but you are still behind because you skipped it twice in spring.', null],
          pictures: [{ id: 'perf.rhythm.decidemonth.ytd', alt: 'Table of planned maintenance per month and the year to date, 156 of 160 in April, marked red with a word.' }],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'An example',
          example: {
            kind: 'worked',
            text: 'Made-up example. At a grid operator the head of maintenance reads the row aloud in the monthly review, in this order: what we want, the month, the year to date, what that means.\n\n“Planned maintenance, at least 40 jobs a month. April: 37, red. Since January: 156 of 160, red. We are four jobs behind.”\n\nHe does not say whether March and April are anything special: with four months you don’t know that yet. How to handle it is in “A monthly review that decides”.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear in projects: “This month is green. And where do we stand since January?”',
      recall: [
        {
          q: 'A plant manager says: “I already see the figures every week. Why a monthly review as well?” What do you answer?',
          options: [
            '“In the monthly meeting the figures are tidier, so you needn’t remember the weeks.”',
            '“One week does not show the direction. Months do, and then you can move people or money.”',
            '“Senior management expects a monthly report, and this meeting is what you need for that.”',
            '“Once a month you can calmly go back over the missed days to find their causes.”',
          ],
          answer: '“One week does not show the direction. Months do, and then you can move people or money.”',
          why: 'The monthly review is for the trend over months and for choices a team cannot make itself. Tidier notes, a report or going through missed days are not its purpose.',
        },
        {
          q: 'The monthly review, the meeting about the figures, turns to completed jobs. May had 23 against a plan of 20 (green). January through May had 91 against a plan of 100 (red). What do you say?',
          options: [
            '“May is green, so what we fell behind earlier this year has been caught up.”',
            '“May was good, but over the year we are nine completions behind.”',
            '“The year is red, so May did not meet the plan either.”',
            '“May is good and the year is red, so the two cancel one another out.”',
          ],
          answer: '“May was good, but over the year we are nine completions behind.”',
          why: '91 out of 100 is still nine short. One good month does not change that at once, and you do not set the month off against the year.',
        },
        {
          kind: 'match',
          q: 'A factory uses a table of months in its monthly meeting, the bowling chart. Match each piece of it to what it tells you.',
          pairs: [
            ['A whole row', 'How one goal is doing, month after month'],
            ['Plan for June', 'What we wanted to reach in that month'],
            ['Actual for June', 'What really came out in that month'],
            ['Red in June', 'That the month did not meet the plan'],
          ],
          why: 'A row belongs to one goal. Plan and actual stand side by side for each month. Red only says that the plan was missed, not why.',
        },
        {
          kind: 'all',
          q: 'The monthly review shows the number of maintenance jobs. March and April were red. In May: 45 done, plan 40. January through May: 201 done, 200 planned. What is true? Select all that apply.',
          options: [
            'March and April have now turned green too',
            'May meets the plan for the month',
            'The year now stays green up to December',
            'Over the year the crew is one job ahead',
            'The red months no longer need to be on the overview',
          ],
          answers: ['May meets the plan for the month', 'Over the year the crew is one job ahead'],
          why: 'A good May does not turn March and April green afterwards and says nothing about later. The year is now 201 against 200.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'In the monthly review, the meeting about the figures, someone reads out: “Requests handled, April, red.” What is the best question to complete the picture?',
          options: [
            '“Which member of staff handled the fewest requests in April?”',
            '“How many requests were handled in April of last year?”',
            '“How many requests do we expect to come in during May?”',
            '“What was the plan, and where do we stand since January?”',
          ],
          answer: '“What was the plan, and where do we stand since January?”',
          close: '“How many requests were handled in April of last year?”',
          why: 'Without the plan and the year to date you don’t know how far off it is. Last year can help later but is not what you need first. Looking for a name does not help.',
        },
        {
          kind: 'all',
          q: 'Which questions belong in the monthly review of a fault service? Select all that apply.',
          options: [
            'Who is driving to the fault in the south this morning?',
            'Has fixing faults taken longer than planned for months now?',
            'Does money move from training to tools for fixing faults?',
            'Do we build a second workshop in the north next year?',
            'Do we move a planner from projects to faults?',
          ],
          answers: [
            'Has fixing faults taken longer than planned for months now?',
            'Does money move from training to tools for fixing faults?',
            'Do we move a planner from projects to faults?',
          ],
          why: 'The trend over months and moving people or money belong in the month. Who drives this morning is arranged today. A second workshop is a big new choice, for the quarter.',
        },
      ],
      situation: {
        scene: 'Made-up situation. You are helping at a parts manufacturer. The plant manager says: “I’ll skip that monthly meeting from now on. We already have a weekly one.”',
        ask: 'What do you say?',
        model: 'I understand, you already see the figures every week. But one week can’t show you that something has been slipping for months, and nobody at the weekly meeting can free up a fitter from another department. Shall we keep the monthly review short: one row per goal, with the month and the year to date, and only the choices you have to make?',
        rubric: ['Acknowledges that the plant manager already sees the weekly figures', 'Names the trend over months and choices about people or money', 'Proposes a short set-up instead of just saying no'],
        pushback: {
          lines: ['Everything I need to know, I hear during the week.', 'Another meeting costs my people an hour again.'],
          model: 'You certainly hear what is going on this week. The question is whether a week also tells you that something has been getting a little worse for four months. Try it twice with one hour and only the rows that need a choice from you. If nothing needs one, we finish early.',
          rubric: ['Grants what the weekly meeting already does well', 'Explains what a week cannot show', 'Proposes a small trial with a way to judge it'],
        },
      },
      sayIt: 'Explain in 60 seconds why a plant needs a monthly review next to the weekly meeting, and how you read a row.',
      terms: [
        { term: 'Monthly review', def: 'The plant manager’s monthly meeting on the trend of the figures and on people and money.' },
        { term: 'Plant manager', def: 'The person in charge of the whole plant, above the department heads.' },
      ],
    },
    {
      id: 'perf.rhythm.monthly',
      gist: 'The monthly review is about trends and decisions: the year to date shows where you are off course, and you manage by exception.',
      title: 'A monthly review that decides',
      pre: [
        {
          q: 'In bowling the score sheet has a row per player and a box per turn. In its monthly meeting a plant uses a “bowling chart” that looks just the same. What is on it?',
          hint: 'In bowling you fill in the sheet all game long, turn by turn. What would a company want to track that way?',
          options: ['Per team its place in this month’s ranking', 'Per machine the biggest loss of the year', 'Per objective and month the plan and the result', 'Per day what a shift at the plant produced'],
          answer: 'Per objective and month the plan and the result',
          why: 'A row per objective, a box per month, with green or red in it. So you see at once whether an objective is missed more often, and you do not see that if you look only at this month. A chart of days or losses does not show the plan next to it.',
        },
      ],
      parts: [
        {
          id: 'chart',
          title: 'The bowling chart in brief',
          teach: [
            'The monthly performance review is where the plant manager and his department heads look at the slow numbers and the breakthrough objectives, often in 60 to 90 minutes. It deals with trends and with decisions about people and money, not with yesterday.\n\nIn hoshin kanri this is the monthly check on each objective (lesson “Hoshin kanri and catchball”).',
            'The tool is the bowling chart: one row per objective or KPI, twelve monthly columns with plan and actual, red or green.\n\nAdd a column with the year to date: the actual so far this year against the plan so far. One green month can hide a red year. If it is a percentage and each month is about the same size, that is the average of the months.',
          ],
          why: ['A monthly meeting on slow numbers looks past the day, so that decisions about people and money have a place.', 'Plan next to actual per month shows at a glance which objectives are behind, without anyone having to tell a story.'],
          simpler: [null, 'Think of a school report with a mark per term and at the end the average so far. One good mark does not yet make a weak year good.'],
          ask: ['r0'],
        },
        {
          id: 'exceptions',
          title: 'Only the exceptions',
          teach: [
            'Management by exception means: discuss the red rows, plus green rows that look too good to be true. Skip the rest.',
            'Why green too? A figure that is suddenly much better, without anyone knowing why, may be counted differently: another definition, a new system or missing cases. Look at the count first.',
          ],
          why: ['Time in a monthly meeting is scarce. It goes to what needs a decision, not to what is simply running.', 'A green row that is wrong hides a problem nobody looks at any more.'],
          simpler: ['Think of a car dashboard. You look at the lamp that is lit, and not the whole drive at all the other buttons and dials.', 'If the fuel gauge suddenly reads full without filling up, the gauge is wrong. You check good news like that first.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'signal',
          title: 'First: is there a signal?',
          teach: [
            'Anything serious, such as a safety incident, is always looked into, red or not. That does not wait for this meeting.\n\nFor any other red row:\n1. Is the action line crossed? Do what was agreed.\n2. If not: is there a chart with limits and about ten points? No: “too early to tell”, with who arranges the chart and when you look again.\n3. Is there a signal? Yes: check the count, then find the cause. No: “within normal variation”.\n\nLevel not good enough, signal or not: improvement project.',
            'A bowling chart has at most twelve points, and in spring only a few. So the owner of a red row brings more points than the chart shows: a shorter period per point, or last year as well.\n\nAn action line is the agreed value at which someone acts. How to see a signal is in Variation and decisions (Signals and noise in the review). Single missed days belong in the daily start, not here.',
          ],
          why: [
            'Red says the plan was missed, not that something has changed. Without that question the meeting invents causes for ordinary noise.',
            'A few monthly points show nothing yet, so you need more of them.',
          ],
          simpler: [
            'Think of the bathroom scales. A kilo more today says little. Only a series of readings shows whether something is shifting.',
            null,
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'counter',
          title: 'The one-page countermeasure',
          teach: [
            'For a red row that needs action the owner brings a countermeasure on one page: the gap, the cause as far as known, the action, the owner, the date and the result expected. Some plants use an A3, a single sheet of A3 paper.\n\nOther red rows get a short note.',
            'What goes wrong: “monitor closely” as an action, green praised and red punished, so that rows turn green by redefinition.',
          ],
          why: ['On one page everyone sees what happens and who does it.', 'A page with an action, an owner and a date can be checked first next month. A promise to watch cannot be checked.'],
          simpler: ['Think of a dripping tap. “I’ll keep an eye on it” fixes nothing. “Jan replaces the washer on Saturday” can be checked on Sunday.', null],
          example: {
            kind: 'worked',
            text: 'Made-up example. An extrusion plant, scrap plan 3.0% every month, about the same volume each month. Actual: January 3.4% red, February 3.1% red, March 3.6% red, April 2.9% green. Year to date: 3.25% red.\n\nThe production head says: “April is green, we’re back on track. Monitor scrap closely.”\n\nIn the review: the year is red and monitoring is not an action. With four months it is too early to tell whether there is a signal: the planner makes a chart of the weeks before 1 June. The level is not good enough, so it becomes an improvement project: Ruud, a process engineer, starts it before 1 June.',
          },
          pictures: [{ id: 'perf.rhythm.monthly.scrap', alt: 'Table of scrap per month, plan and actual, January to March red, April green and the year to date red.' }],
          ask: ['r3', 'c2'],
        },
        {
          id: 'before',
          title: 'Two days before',
          teach: [
            'Send everything two days before, so the meeting is for deciding, not reading. So the owners need to have their rows and pages ready earlier. The meeting itself opens with what was agreed last time. Reading out sixty slides is not part of it.',
            'A red row should already be known from the tier meetings, the short daily meetings at each level; if this is the first place the problem shows up, escalation is broken. See Land (Tiered meetings and escalation). Ask each department head what the teams did about it, and use the same definitions as on the floor (lesson “A number without a definition is an opinion”).\n\nA sharp question: “Which decision do we need to take today that we couldn’t take in a daily meeting?”',
          ],
          why: ['Someone who has read the page need not listen to what is on it. Then there is time to choose.', 'That way the month surprises nobody and only hears what still needs a decision.'],
          simpler: ['Think of a family choosing a holiday. Send the options round first and the talk is about which one to pick, not about everything in the brochure.', null],
          ask: ['r2', 'c3'],
        },
      ],
      said: 'What you hear in projects: “We’re green this month, so let’s move on to the next item.”',
      recall: [
        {
          q: 'A plant wants to throw away no more than 3.0% of its parts. In January it was 3.4%, in February 3.1%, in March 3.6% and in April 2.9%. It made the same number of parts each month. What percentage is it over these four months together?',
          hint: 'With equal volumes each month, take the plain average of the monthly values.',
          number: 3.25,
          tolerance: 0.01,
          unit: '%',
          why: '3.4 + 3.1 + 3.6 + 2.9 = 13.0, and 13.0 ÷ 4 = 3.25%. So April was good, but over the year so far the plant is still above 3.0%. That is called year-to-date. You may take the plain average because it made the same number each month.',
        },
        {
          q: 'A monthly review has twenty rows on the board and you have forty-five minutes. What does management by exception mean then?',
          hint: 'Work out what each row gets if all twenty are given the same time. Is that enough to decide anything?',
          options: ['Briefly discussing the rows one by one so nothing is missed', 'Discussing the red rows, and greens that look too good', 'Discussing the rows the plant manager picks', 'Handling exceptions once a quarter instead of monthly'],
          answer: 'Discussing the red rows, and greens that look too good',
          why: 'That way your time goes to the lines you can do something about. Also look at green that seems too good, because someone may count differently or leave something out. If you discuss all twenty lines, you have some two minutes for each and solve nothing.',
        },
        {
          q: 'A problem comes up in the monthly review that no daily or weekly meeting raised all month. What does that suggest?',
          options: ['The monthly review is doing its job of finding problems', 'The problem was too small for the daily meetings', 'Passing problems up the line isn’t working', 'From now on the plant manager should check this figure weekly'],
          answer: 'Passing problems up the line isn’t working',
          why: 'A crew that can’t solve something itself should pass it on the same day to someone who can. Passing it on is called escalating. If you hear about it only after a month, someone saw it and didn’t report it, or reported it and heard nothing back. Find out where it got stuck.',
        },
        {
          q: 'In the monthly review, line 2 is red because too many parts are thrown away. The team thinks about what to do. Which agreement really helps?',
          hint: 'Think of what you can check a few weeks later.',
          options: ['“Ana will change the cleaning rules for the line 2 mould by 15 May”', '“We will follow scrap on line 2 extra closely in the coming weeks”', '“We will make the operators in the shifts more aware of the scrap”', '“We will discuss scrap again next month with the whole team there”'],
          answer: '“Ana will change the cleaning rules for the line 2 mould by 15 May”',
          why: 'You know what changes, who does it and when it is finished, so you can check whether fewer parts are thrown away afterwards. Following, discussing again and raising awareness sound active, but nothing on the line changes because of them.',
        },
        {
          q: 'On-time delivery was red in April for the first time this year. The owner of this figure has four monthly figures. In the monthly review he wants to be able to say whether April is something special, and asks what else to bring. What do you say?',
          options: [
            '“The cause of April, with an action and a date next to it.”',
            '“The figure for April last year, to compare this one with.”',
            '“Nothing, since four months can’t tell us anything anyway.”',
            '“The weekly figures of the past six months, in time order.”',
          ],
          answer: '“The weekly figures of the past six months, in time order.”',
          why: 'Four monthly points don’t show whether anything changed; half a year of weeks can. April last year is only one point as well. And you look for a cause only once you see that something really changed.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'On an overview of monthly figures, complaints are suddenly far into the green: from about 20 a month to 2, and nobody knows why. What is the best thing to do?',
          options: [
            'Compliment the team and spread its way of working to other teams',
            'First check that complaints are still counted the same way and in full',
            'Skip this figure, since you spend no meeting time on a green one',
            'Lower the target to 2 complaints a month straight away, now it can',
          ],
          answer: 'First check that complaints are still counted the same way and in full',
          close: 'Compliment the team and spread its way of working to other teams',
          why: 'A jump like that without an explanation may be a counting fault. Compliments and copying can come later, if the drop proves real. Skipping or lowering the target builds on a number you don’t trust yet.',
        },
        {
          q: 'Lead time (how long a job takes from start to finish) has missed the plan all year. The weekly chart with limits shows no signal of change. The owner says: “No signal, so note it and move on.” What do you answer?',
          options: [
            '“Then let’s find out now why the last month in particular was red.”',
            '“Agreed, without a signal nothing needs to happen with this figure.”',
            '“True for this month. Who will lead a project to improve the level?”',
            '“Have the limits calculated again, then the signal will show up.”',
          ],
          answer: '“True for this month. Who will lead a project to improve the level?”',
          why: 'Without a signal you don’t look for the cause of one month. But a whole year in the red is not good enough as a level, and that calls for an improvement project with an owner. New limits solve nothing.',
        },
        {
          kind: 'all',
          q: 'A figure that is red in the monthly review comes with a short page: “Scrap 3.4% against a plan of 3.0%. Cause unknown. Action: check the dies. Done by: as soon as possible.” What is missing? Select all that apply.',
          options: ['The gap to the plan in figures', 'An owner who does the action', 'A chart of the days in the month', 'A real date for the action', 'The result you expect from it'],
          answers: ['An owner who does the action', 'A real date for the action', 'The result you expect from it'],
          why: 'The gap is already there: 3.4% against 3.0%. “As soon as possible” is not a date, and nobody is named. A daily chart is not needed on this page.',
        },
        {
          kind: 'order',
          q: 'For the monthly review, the monthly meeting about the figures, people hand in their material. Put the steps in the right order.',
          items: ['Whoever owns a figure fills it in with a short explanation', 'Those explanations go round two days before the meeting', 'Everyone reads what was sent round', 'After that the meeting takes the decision', 'A month later you first check whether that decision was carried out'],
          why: 'First fill in, then send and read, only then decide. An agreement you don’t see again first disappears.',
        },
      ],
      situation: {
        scene: 'You help the plant manager of a dairy plant prepare his monthly review. Last month it took three hours: 58 slides, every KPI read out by its owner, and the two decisions he needed were postponed for lack of time.',
        ask: 'What do you propose for next month?',
        model: 'I’d propose one bowling chart with the twelve or so objectives and KPIs and a year-to-date column. An action or a short note for each red row, and a page only where action is needed. Send it two days before. The agenda: last month’s actions, the red rows and the suspicious greens, the two decisions, new actions; ninety minutes. The full slide deck stays available as a pre-read for anyone who wants detail.',
        rubric: [
          'Replaces the slide deck with one overview with an action or note for each red row',
          'Uses a pre-read and a fixed agenda that puts decisions in',
          'Keeps the detail available without discussing it',
        ],
        pushback: {
          lines: [
            'The group wants to see all these numbers. I can’t just drop slides.',
            'If we only discuss red, people will think green doesn’t matter.',
          ],
          model: 'The group still gets every number: the deck goes out as the pre-read. The meeting is for what needs your decision. Green matters, and that’s exactly why nobody needs to defend it for ten minutes; we do check greens that look too good. Shall we try it next month and compare the time and the decisions taken?',
          rubric: [
            'Acknowledges the group’s reporting needs and the value of green',
            'Restates the purpose of the meeting: decisions on red',
            'Proposes a one-month trial with a way to compare',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a bowling chart and management by exception keep a monthly review short and useful.',
      terms: [
        { term: 'Monthly performance review', def: 'The plant manager’s monthly meeting on slow numbers and breakthrough objectives: trends, decisions, resources.' },
        { term: 'Action line', def: 'The agreed value at which someone does something, separate from the target.' }, { term: 'Bowling chart', def: 'A table with one row per objective and twelve monthly columns of plan and actual, coloured red or green.' },
        { term: 'Year to date', def: 'The total or average from the start of the year up to now, compared with the plan for the same period.' },
        { term: 'Management by exception', def: 'Spending meeting time only on what is off track, plus results that look too good.' },
        { term: 'Countermeasure', def: 'A one-page response to a red row that needs action: gap, cause, action, owner, date and expected result.' },
      ],
    },
    {
      id: 'perf.rhythm.adjust',
      gist: 'If a year goal looks out of reach, choose openly: work differently, move people or money, expect less or change the goal.',
      title: 'Correcting halfway through the year',
      pre: [
        {
          q: 'It is June and a year goal no longer looks within reach. Which response does the most harm in the long run?',
          options: [
            'Saying openly that you now expect to end below the goal',
            'Trying a second measure next to the first one that falls short',
            'Asking whether people can be lent from other work for a while',
            'Quietly adjusting the goal so that the overview turns green again',
          ],
          answer: 'Quietly adjusting the goal so that the overview turns green again',
          why: 'Whoever later finds out that the goal moved unnoticed will not believe the next figures either. The other three are visible choices you can talk about.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Four ways',
          teach: [
            'June. A grid operator wants to deliver 1200 new connections this year. It has 460. At this pace it won’t make it.\n\nThere are then four ways: work differently (another countermeasure), move people or money, say openly that you expect less, or change the goal.',
            'These can be combined: work differently, add a crew and still say you expect less. Doing nothing and hoping for autumn is not a fifth way: then the decision falls in December, when there is nothing left to choose.',
          ],
          why: ['With four named ways someone chooses on purpose instead of hoping.', 'In June you can still change something. The later you choose, the fewer months a measure has left to work.'],
          simpler: ['Think of a long drive where you are going to be late. You can take another route, ask a colleague who is closer, ring to say you’ll be later, or move the appointment. Saying nothing and driving on is worst.', null],
          ask: ['r0'],
        },
        {
          id: 'numbers',
          title: 'Want, expect, give',
          teach: [
            'Keep three numbers apart.\nWhat we want is the year goal: 1200.\nWhat we expect, the forecast, is an honest estimate of where we end up: at this pace 940.\nWhat we give it, the resources, is people and money: four crews now.\n\nIf you give it more, you estimate again. That does not change the goal.\n\nSome management books advise never to mix them up. That is an idea from practice, not a research result. How you set a goal is in the lesson “Targets people believe”.',
            'The chart adds up from January. The solid line is actual, up to June. The dashed line is the forecast: at this pace you reach 940. The level line is the year goal, 1200. So far about 80 came in a month. The goal needs more than 120 a month from July.',
          ],
          why: ['Put the goal down as the forecast and nobody sees the gap any more. Put the forecast down as the goal and the ambition is gone.', 'With the forecast as a dashed line next to the goal, you see the gap at a glance.'],
          simpler: ['Think of a marathon. You want to finish under four hours, halfway you expect four hours ten, and you give what is left in your legs. Three different things.', null],
          pictures: [{ id: 'perf.rhythm.adjust.year', alt: 'Line chart from January to December: actual up to June, the forecast up to 940 and the year goal at 1200.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'change',
          title: 'When the goal may change',
          teach: [
            'A goal may change when something it rested on is no longer true: a new rule from the council, a big customer leaving, a supplier going under. Not because it is hard.\n\nAgree that only whoever set the goal, or is in charge of it now, changes it. That is a way of working from practice. It happens openly: the old number stays visible, with the new one next to it, the reason and the date. Quietly adjusting is the expensive way.',
            'You never change a goal yourself. You say what you see, first to your project lead, and together you put it to them.\n\nWhy quiet replanning goes wrong in projects is in Run (Replanning and reserves).',
          ],
          why: ['People who discover a shift for themselves start to distrust every figure. An open change can be explained and checked later.', 'The goal belongs to whoever set it, so that person needs to know what you see.'],
          simpler: ['Think of a promise to paint the house before summer. If a new rule forbids painting the outside, you talk about it. If you quietly let it drop, the other person feels fooled.', null],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shift',
          title: 'Moving people or money',
          teach: [
            'Moving something takes it away somewhere else. Have three things ready with each proposal: what it is estimated to bring, what is left undone because of it and until when, and who is in charge of those people or that money.\n\nIn the example: an extra crew from maintenance from August adds about 100 connections, so 1040 instead of 940. Maintenance that crew would have done is put back. The goal of 1200 stays out of reach.\n\nSafety inspections stay. Ask the head of maintenance which ones those are.',
          ],
          why: ['If you name only the gain, the other person gets a nasty surprise later about what no longer gets done.'],
          simpler: ['Think of a friend who comes to help you move house. Great for you, but that day his own job does not get finished. You agree that beforehand.'],
          ask: ['r3'],
        },
        {
          id: 'practise',
          title: 'Practice: June',
          teach: [
            'Bring it together with your project lead, and in a way that lets the other person choose. If you open by asking whether the goal may go down, you get a no before the facts are on the table.\n\nYou only know how much is missing once you count what you can still do yourselves. And that only means something once it is clear where things are heading now.',
          ],
          why: ['That way the other person chooses with all the facts on the table, and it does not look as if you have already given up on the goal.'],
          simpler: ['Think of the mechanic who says: this is broken, this is what we can do, this is what will remain, what do you want? He does not decide for you.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A parts manufacturer wants to release 24 new parts this year. Up to and including June there are 9. At this pace there will be 18. An extra engineer from July would add an estimated 3.',
            ask: 'What do you put on the table for the June review, with your project lead?',
            reveal: 'Want 24, expect 18, give: possibly one extra engineer, then about 21. Also say which work that engineer leaves undone.\n\nWith 21 there are still 3 missing. You say so openly. Whether the goal of 24 changes is chosen by whoever set it, and only if the reason behind it no longer holds. Otherwise it stays and 21 stands next to it as the forecast.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “We don’t lower the goal. We say honestly what we expect.”',
      recall: [
        {
          kind: 'match',
          q: 'A warehouse is behind on its year goal. Match each sentence to what the speaker is doing with it.',
          pairs: [
            ['“From now on we put the best-selling items at the front.”', 'Tackling the work differently'],
            ['“Two people from purchasing help out until October.”', 'Moving people or money'],
            ['“Count on 430, not on the 500 we want.”', 'Openly expecting less'],
            ['“Senior management has now made 500 into 430.”', 'Changing the goal'],
          ],
          why: 'Working differently and moving people change what you do. Expecting less leaves the goal standing; a new goal replaces it, and that is decided by whoever set it.',
        },
        {
          q: 'The regional manager says: “Just put the forecast at 1200 too, then the goal stands.” The forecast is 940. What do you answer?',
          options: [
            '“Then nobody knows what we will really reach. Keep both numbers.”',
            '“Fine, a forecast below the goal just takes the pressure off.”',
            '“Fine, then I’ll say in the notes that 1200 will be tight.”',
            '“Then let’s put the goal at 940, so that both of them agree.”',
          ],
          answer: '“Then nobody knows what we will really reach. Keep both numbers.”',
          why: 'The goal says what you want, the forecast what you think you will reach. Make them equal, by changing either number, and the gap drops out of sight.',
        },
        {
          kind: 'best',
          q: 'A grid operator has a goal for how many homes it will put on the power grid this year. In July it checks whether that goal still holds. In which case is it best defensible to change the goal?',
          options: [
            'The first half went much worse than anyone had expected',
            'The substation for 400 connections will be ready a year late',
            'The crews find the goal discouraging and give up more often',
            'Another region chose a lower goal and does well with it',
          ],
          answer: 'The substation for 400 connections will be ready a year late',
          close: 'The first half went much worse than anyone had expected',
          why: 'The goal counted on that substation, and it won’t be there this year. A disappointing half year first calls for working differently, moving people or openly expecting less.',
        },
        {
          kind: 'all',
          q: 'A grid operator is behind on new connections. You propose that a maintenance crew helps make connections for a while. What goes in your proposal? Select all that apply.',
          options: [
            'The certainty that this will get the year goal reached',
            'Which maintenance is left undone because of it, and until when',
            'Last year’s result for a different region',
            'How many extra connections it is estimated to bring',
            'Who is in charge of that crew and has to agree',
          ],
          answers: ['Which maintenance is left undone because of it, and until when', 'How many extra connections it is estimated to bring', 'Who is in charge of that crew and has to agree'],
          why: 'The other person needs to know what it brings, what it costs and who has to say yes. You cannot promise certainty, and another region says little here.',
        },
        {
          kind: 'order',
          q: 'In June you discuss a year goal of 120 completions with the person who set it. Put the sentences of that conversation in the right order.',
          items: ['“Up to June there are 40, at this pace we reach 80.”', '“One extra person and another way of working get us to about 95.”', '“That still leaves us 25 short of 120.”', '“You set the 120: does it stand, with 95 as the forecast?”'],
          why: 'First where you stand and are heading, then what correcting brings, then what remains, and last the choice for whoever set the goal.',
        },
      ],
      practice: [
        {
          q: 'Every month you make a page of figures for a client. It suddenly shows a year goal of 1000 instead of 1200, without explanation. What do you do?',
          options: [
            'Take over the new number, because the page belongs to the client',
            'Put the old goal back yourself before anyone else sees it',
            'Wait for the quarterly review and raise it there in the room',
            'With your project lead, ask who chose this, and show both numbers',
          ],
          answer: 'With your project lead, ask who chose this, and show both numbers',
          why: 'A goal that shifts quietly makes the figures hard to believe. Taking it over or putting it back yourself keeps that going, and raising it only at the quarterly review, with everyone there, turns it into an accusation.',
        },
        {
          kind: 'match',
          q: 'Match each sentence from a monthly review to the kind of number.',
          pairs: [
            ['“500 completions this year.”', 'What we want'],
            ['“At this pace we reach 430.”', 'What we expect'],
            ['“Three crews and the agreed budget.”', 'What we give it'],
          ],
          why: 'The goal is the wish, the forecast is the honest estimate, and the crews and budget are what you set against it.',
        },
      ],
      situation: {
        scene: 'Made-up situation. It is June. The regional manager of a grid operator says: “Just put 1000 in the report as the year goal. Senior management won’t look back anyway.” You work there together with your project lead.',
        ask: 'What do you answer?',
        model: 'I won’t do that unannounced. If someone sees it later, nobody will believe the other figures any more. I would leave 1200 in place and put 940 next to it as the forecast, with what an extra crew would bring. If you really want to change the goal, I’m glad to put it to senior management together with my project lead, with the reason.',
        rubric: ['Refuses to change the goal quietly and says why', 'Offers forecast next to goal as an honest picture', 'Sends the change to whoever set the goal, with the project lead there'],
        pushback: {
          lines: ['If I show 940, senior management will come down on me.', 'You were hired to help me, not to make it harder.'],
          model: 'I understand that 940 makes for an awkward conversation. That is exactly where I can help: we bring it with what we are doing about it and what we need, so you don’t arrive with just bad news. If it only comes out in December, the conversation is much harder.',
          rubric: ['Acknowledges that the conversation with senior management is awkward', 'Offers concrete help in bringing the message', 'Holds on to keeping goal and forecast both visible'],
        },
      },
      sayIt: 'Explain in 60 seconds which four ways there are when a year goal looks out of reach in June.',
      terms: [
        { term: 'Year goal', def: 'What you want to reach this year, set by whoever is in charge of it.' },
        { term: 'Forecast', def: 'The honest estimate of where you will end up, separate from what you want.' },
        { term: 'Resources', def: 'The people and money you make available for a goal.' },
      ],
    },
    {
      id: 'perf.rhythm.quarter',
      gist: 'A quarterly review looks back at decisions: what we expected, what came out, would we do it again, do the goals hold, what stops?',
      title: 'The quarterly review',
      pre: [
        {
          q: 'The plant manager already looks at the figures every month in a monthly review, and that goes well. What does a quarterly review mainly add to it?',
          options: [
            'Going through earlier decisions and choosing what continues and what stops',
            'Adding up the three months, so senior management reads fewer pages',
            'Having the owners explain the red figures of the quarter once more',
            'Setting and dividing next year’s goals per department in advance',
          ],
          answer: 'Going through earlier decisions and choosing what continues and what stops',
          why: 'You already follow the figures each month. Three months later you can see whether a decision did what you expected of it, and learn from that.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'A different question',
          teach: [
            'The monthly review asks: where is the number heading? The quarterly review asks: what did we decide, did it do what we expected, and what do we do now? Big new choices are made in this meeting too (lesson “Which meeting for what?”); this lesson is about looking back.\n\nThe managers chair it and judge their own decisions. You prepare the list, with your project lead looking over it. This way of working comes from practice. That it improves results has not been shown.',
          ],
          why: ['Whoever looks only at figures does not learn whether his own choices worked. Then you make the same kind of choice again in the same way.'],
          simpler: ['Think of cooking for guests. Afterwards you ask not only whether it tasted good, but whether next time you would choose this recipe and this shop again.'],
          ask: ['r0'],
        },
        {
          id: 'list',
          title: 'Five boxes per decision',
          teach: [
            'Make a list of last quarter’s decisions. Each decision is one row of the list, with five boxes: Decision, When and who, Known then, Expected and So far. Under Expected, put the expected result and when it should show.\n\nTake it from the team’s decision log, where each decision is noted at once, and from the minutes. Not from memory. See Run (Getting decisions made).',
            'The table gives an example, with the boxes below each other.\nExtra check on line 3.\n14 April, quality manager.\nKnown then: six complaints in March.\nExpected: three at most in June.\nSo far: six in June.\n\nNo expectation written down? Say so honestly and don’t make one up afterwards. Do write down what you expect for the next decision.',
          ],
          why: [
            'With the same boxes for each decision you can fairly lay them side by side later.',
            'Whoever writes it down from memory afterwards makes the expectation neater than it was.',
          ],
          simpler: [
            'Think of a bet with a friend. If you write down your prediction beforehand, nobody can say later that he knew all along.',
            null,
          ],
          pictures: [{ id: 'perf.rhythm.quarter.row', alt: 'Table with the five boxes of one decision: extra check on line 3, 14 April, six complaints in March, three at most expected, six in June.' }],
          example: {
            kind: 'faded',
            text: 'Made-up example. The minutes of 8 April say: “From May the head of maintenance puts an extra fitter on the night shift. At night machines now wait 50 minutes for help on average. By the end of June that must be under 30.” On 30 June it is 35 minutes.',
            ask: 'Turn this into one decision for the list, box by box. Write it down or say it aloud.',
            reveal: 'Decision: extra fitter on the night shift.\nWhen and who: 8 April, head of maintenance.\nKnown then: 50 minutes’ wait for help at night.\nExpected: under 30 minutes, end of June.\nSo far: 35 minutes on 30 June.\n\nDid you write “nearly there” or “failed”? Take it out. The verdict is up to the managers.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'again',
          title: 'Would we do it again?',
          teach: [
            'For each decision the managers ask: would we decide this again like this, with what we knew then? The answers: yes, no, yes but differently, or too early to say, with a date.\n\nA good decision can turn out badly. More about that is in Variation and decisions (Deciding under pressure).',
            'Take the check on line 3. There were as many complaints as before. Still you start in April: what did we know then? Only after that: what do we expect from three more months?\n\nYou and your project lead do not say whether the decision was good. The managers choose: carry on with a date, do it differently or stop.',
          ],
          why: [
            'If you judge only by the outcome, nobody dares to decide anything that could go wrong.',
            'That way the verdict stays with whoever took the decision, and is not a grade from outside.',
          ],
          simpler: [
            'Think of taking an umbrella because rain was forecast. If it then stayed dry all day, taking it with you was still smart.',
            null,
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'goals',
          title: 'Do the goals still hold?',
          teach: [
            'Then go through the goals. Ask for each goal: does the reason we wanted this still hold? A goal that rested on something that has changed is discussed openly, as in “Correcting halfway through the year”.\n\nLooking back at a whole project is a different exercise: Land (Reflecting: hansei and the after-action review).',
          ],
          why: ['A goal that nobody needs any more still costs time and attention every month.'],
          simpler: ['Think of saving for a car while you have since moved to a place with a station at the door. The saving goes on, but is the car still what you want?'],
          ask: ['r3'],
        },
        {
          id: 'stop',
          title: 'What stops?',
          teach: [
            'Close with what stops: a measure that does not bring what was expected, or a project whose reason has gone. Say who tells the people and where their time goes.\n\nWhat has already been put in is no reason to carry on. See Run (Adjust course or stop).',
          ],
          why: ['Without stopping, each quarter only adds work, and nothing gets enough time any more.'],
          simpler: ['Think of a full cupboard. If you buy something new each month and never throw anything away, in the end you can’t find anything.'],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Knowing what we knew then, would we do it again?”',
      recall: [
        {
          q: 'The quarter is ending and there will be a quarterly review with the plant manager. He asks what you will prepare for it. What is most useful?',
          options: [
            'The monthly pages of the quarter one after another in one bundle',
            'For the red figures of the quarter new measures to choose from',
            'A list of decisions that you yourself advise for the next quarter',
            'Last quarter’s decisions, with what was expected and what came out',
          ],
          answer: 'Last quarter’s decisions, with what was expected and what came out',
          why: 'The quarter looks at whether earlier choices worked. A bundle or new measures repeat the month, and your own choices should not take the place of the managers’.',
        },
        {
          kind: 'all',
          q: 'Senior management decided on an extra shift. For the quarterly review you keep a list of such decisions and how they turn out. Which notes go with this decision? Select all that apply.',
          options: [
            '“Decided on 3 April by the plant manager.”',
            '“Known then: orders above capacity up to and including June.”',
            '“Looking back, this was clearly a mistake.”',
            '“Expected: backlog gone before 1 June.”',
            '“So far: backlog halved, as of 30 June.”',
            '“I would rather not have had that second shift.”',
          ],
          answers: ['“Decided on 3 April by the plant manager.”', '“Known then: orders above capacity up to and including June.”', '“Expected: backlog gone before 1 June.”', '“So far: backlog halved, as of 30 June.”'],
          why: 'Such a list records what was decided, what was known, what was expected and what shows so far. A verdict afterwards or your own preference does not belong in it.',
        },
        {
          kind: 'match',
          q: 'The managers go through four decisions. Match each sentence to the answer it gives to “would we do it again?”',
          pairs: [
            ['“The supplier went bankrupt. Nobody could have known that, and it was the best choice at the time.”', 'Yes'],
            ['“In March we already knew that machine was going. We should not have spent anything more on it.”', 'No'],
            ['“An extra planner was right, but we already knew then that things got stuck in purchasing.”', 'Yes, but differently'],
            ['“The new layout has only been running for two weeks. We look on 1 September.”', 'Too early to say'],
          ],
          why: 'You judge with what was known then. A bad ending does not make a good choice wrong. What you already knew then and did not use does count. And too early to say is fine, with a date.',
        },
        {
          q: 'The goal “fewer rush orders” was there because one customer often asked for rush jobs. That customer left in May. What do you propose?',
          options: [
            'Look at the goal again openly, because the reason behind it is gone',
            'Leave the goal as it is, since you change nothing halfway through a year',
            'Tick the goal off as reached, since rush work now falls by itself',
            'Replace the goal quietly, so that nobody sees it as a failure',
          ],
          answer: 'Look at the goal again openly, because the reason behind it is gone',
          why: 'What the goal rested on is no longer true. Then whoever set it decides, visibly. Leaving, ticking off or quietly replacing it gives a false picture.',
        },
        {
          q: 'A new planning board took weeks of work, but since the new system nobody looks at it. The team leader says: “A shame about all that work.” What do you say?',
          options: [
            '“Keep it up for another quarter, or that work was for nothing.”',
            '“That work is done. What does keeping it up still bring us now?”',
            '“We can stop once someone proves that nobody is going to miss it.”',
            '“Get someone to make it look better, then people will look again.”',
          ],
          answer: '“That work is done. What does keeping it up still bring us now?”',
          why: 'What has been done does not come back, whatever you choose. The question is what it still brings from now on.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'A team keeps four boxes for every big decision, so that it can look back later. Match each note to the box it belongs in.',
          pairs: [
            ['“Extra planner on requests, from 1 May”', 'Decision'],
            ['“Requests were waiting three weeks”', 'Known then'],
            ['“Waiting time under one week before 1 July”', 'Expected'],
            ['“Two weeks of waiting time on 30 June”', 'So far'],
          ],
          why: 'What you knew then is separate from what you expected, and what came out is a position with a date.',
        },
        {
          q: 'In the quarterly review the managers go through earlier decisions. About one of them someone says: “It’s too early to say whether that was right.” What do you ask then?',
          options: [
            '“Shall we note it as a good decision until it proves otherwise?”',
            '“On what date do we look again, and what do we want to see then?”',
            '“Can you still say yes or no, so the decision can come off the list?”',
            '“Shall I take it off, so the list stays short and readable?”',
          ],
          answer: '“On what date do we look again, and what do we want to see then?”',
          why: '“Too early to say” is fine, but with a date. Without a date the decision never comes back, and a yes or no without evidence is guessing.',
        },
        {
          kind: 'all',
          q: 'In the quarterly review the managers also decide what to stop. What do you put on the table for that? Select all that apply.',
          options: [
            'A measure that after half a year does not bring what was expected',
            'A measure that works, but that the manager has grown tired of',
            'A weekly report for a meeting that no longer exists',
            'A goal that so far lags behind the plan',
            'A project whose customer demand has disappeared',
          ],
          answers: ['A measure that after half a year does not bring what was expected', 'A weekly report for a meeting that no longer exists', 'A project whose customer demand has disappeared'],
          why: 'Stopping suits work that brings nothing or no longer has a reason. What works you keep, and a lag calls for correcting.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A department that processes invoices has its quarterly review in a week. The department manager says: “Just show the figures. Digging up old decisions feels like settling scores.”',
        ask: 'What do you propose, and what do you do beforehand?',
        model: 'I understand it must not feel like settling scores. That’s why we look at what we knew and expected then, not at who was wrong, and you judge for yourself. I’ll make a short list of the five biggest decisions, my project lead will look over it, and you see the list before the others. Then three questions: do it again, do the goals hold, what stops?',
        rubric: ['Takes the worry about blame seriously and says how to prevent it', 'Proposes a list of decisions with expectation and outcome', 'Lets the managers judge themselves and mentions the project lead'],
        pushback: {
          lines: ['We didn’t write down what we expected for every decision.', 'My people will still feel attacked if their decision is on it.'],
          model: 'Then we say so honestly for those rows and make nothing up afterwards. From now on we write the expectation down. And the list is about management decisions, with what was known then. If a name is sensitive, I’ll talk it through with you before the meeting.',
          rubric: ['Deals honestly with missing expectations', 'Makes nothing up afterwards and proposes something for next time', 'Offers the manager an early look at sensitive points'],
        },
      },
      sayIt: 'Explain in 60 seconds what a quarterly review does that a monthly review does not.',
      terms: [
        { term: 'Quarterly review', def: 'A meeting every three months about decisions: what was expected, what came out and what we do now.' },
        { term: 'Decision log', def: 'A list recording decisions with the date, who decided and why.' },
        { term: 'Expected result', def: 'What you thought a decision would bring, and when you would see it.' },
      ],
    },
  ],
};
