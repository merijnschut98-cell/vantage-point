// perf.dashboards (English, draft): topic B3 One visual language, four levels: plan and actual always the same, showing variances, which standard fits here, converting one department’s reports.
// All companies, people and figures are made up. Studies are named in the lessons with their limits.
export default {
  lessons: [
    {
      id: 'perf.dashboards.samelook',
      gist: 'Give actual, plan, last year and forecast one fixed look each, the same on every page.',
      title: 'Plan and actual, always the same',
      pre: [
        {
          q: 'On page 1 of a report the plan is the dark bar, on page 2 the actual figure is. What is the biggest risk?',
          options: [
            'The report looks messy and therefore less carefully made',
            'The maker has more work later to change the colours',
            'The reader has to look at the colour a bit longer on page 2',
            'A reader takes the plan for what really happened',
          ],
          answer: 'A reader takes the plan for what really happened',
          why: 'Someone who learned on page 1 what dark means carries it to page 2. Then they read a wish as a result.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Four kinds of number',
          teach: [
            'Reports mostly hold four kinds of number.\n• Actual: what really happened.\n• Plan: what you set out to reach beforehand (sometimes called budget).\n• Last year: what really happened in the same period a year earlier.\n• Forecast: what you now think is going to happen.\n\nActual and last year have been measured. Plan and forecast have not: the plan was thought up beforehand, the forecast is an estimate made now.',
          ],
          why: ['A reader weighs a measured number differently from a wish or an estimate. So they need to see at a glance which one is in front of them.'],
          simpler: ['Think of a walk. What you have walked, what you meant to walk, what you walked last time and where you think you will end up: four different distances.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'forms',
          title: 'One fixed look per kind',
          teach: [
            'Agree how each kind looks and keep to it on every page. A common choice: actual is filled, last year is filled faintly (lighter, on white paper), plan is outlined, forecast is hatched (slanted stripes).\n\nName each series too: in a chart of two teams, outlined may simply be team two. Here, quarter three is on the left and is over, quarter four is on the right and still to come. That is why actual appears only on the left and forecast only on the right.',
          ],
          why: ['With a fixed look the reader learns the key once. After that they know the kind before they read the words.'],
          simpler: ['Think of road signs. A round sign with a red rim means something is forbidden in every street. You do not have to learn it again per street.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.four',
              alt: 'Columns for quarter three and four: last year faint, plan outlined, actual filled in quarter three, forecast hatched in quarter four.',
            },
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'gap',
          title: 'What a variance is',
          teach: [
            'A variance is the difference between actual and plan. If a warehouse gets 188 orders out while the plan was 200, there is a variance of 12 orders, downwards.\n\nYou only see a variance if both numbers are in the same unit and cover the same period. One week next to a monthly plan says nothing. If you compare with last year instead of with the plan, say so.',
          ],
          why: ['“Twelve fewer” means something else against the plan than against last year. Without that addition each reader fills in their own.'],
          simpler: ['You meant to be at the office at eight and it was a quarter past. The variance is fifteen minutes, measured against what you had planned.'],
          ask: ['r4'],
        },
        {
          id: 'pages',
          title: 'Two pages side by side',
          teach: [
            'Put two pages of a report side by side and look at the looks, even before the numbers. Does plan look the same on both pages? And actual?\n\nIf not, tell the person who makes the report, with both pages. Do not change just one chart yourself: the report would still not be right.',
          ],
          why: ['A reader leafs through. What they learned on one page they apply on the next.'],
          simpler: ['Suppose red means hot on one tap and cold on the other. At the second tap you trust what you just learned, and you burn your hand.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.pages',
              alt: 'Two panels with actual and plan per month. On page 1 actual is filled and plan outlined, on page 2 the other way round.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. A parts manufacturer has a monthly report. On page 1 (deliveries) actual is filled and plan outlined. On page 2 (repairs) it is the other way round.\n• Step 1: for each page you find which look goes with actual and which with plan.\n• Step 2: you see that they swap.\n• Step 3: you show the maker both pages and ask for the same look on every page: actual filled, plan outlined.\nThe numbers stay as they are.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Hang on, which colour was the plan again?”',
      recall: [
        {
          kind: 'match',
          q: 'Match each sentence with its kind of number.',
          pairs: [
            ['“In March we installed 410 meters.”', 'Actual'],
            ['“In January we agreed on 450 meters for March.”', 'Plan'],
            ['“As things are going, we will reach 430 in April.”', 'Forecast'],
            ['“A year ago, March stood at 390.”', 'Last year'],
          ],
          why: 'Measured in March is actual, agreed beforehand is plan, the current estimate is forecast and the same month a year earlier is last year.',
        },
        {
          kind: 'all',
          q: 'Which of these numbers have been measured? Choose all correct answers.',
          options: [
            'The number of faults recorded last month',
            'The number of faults agreed as the plan for this year',
            'The number of faults in the same month a year ago',
            'The number of faults the planner estimates for next month',
          ],
          answers: ['The number of faults recorded last month', 'The number of faults in the same month a year ago'],
          why: 'Last month and a year ago are over and counted. An annual plan is a wish and an estimate is about what is still to come.',
        },
        {
          q: 'It is October. A colleague draws November and December as filled bars, “because those numbers are almost certain”. In your report, filled means actual. What is right?',
          options: [
            'The bars can stay, because almost certain is almost measured',
            'They should be outlined, because these months are not over yet',
            'They should be hatched, because it is an estimate made now',
            'The months before October should be hatched too, as the year is not over',
          ],
          answer: 'They should be hatched, because it is an estimate made now',
          why: 'What you now think will come is a forecast, however certain. Outlined is for the plan: what you set out to reach beforehand. The months before October have been measured and stay filled.',
        },
        {
          q: 'A report maker gives the plan a different look on every page, always with a key. Why is that not enough?',
          options: [
            'The reader has to work out again on each page what they see',
            'Most readers do not know what a key is or where to find it',
            'The key takes up too much room to show the numbers',
            'The key would then also have to sit in the same place on every page',
          ],
          answer: 'The reader has to work out again on each page what they see',
          why: 'A key helps on that one page, but someone leafing through reads by habit. With a fixed look they do not have to search.',
        },
        {
          q: 'Plan for the week: 60 inspections. Actual: 52. The report also shows: last year 48. Which sentence is right?',
          options: [
            'The variance from plan is 4 inspections, upwards',
            'There is no variance, because it is better than last year',
            'The variance from plan is 12 inspections, downwards',
            'The variance from plan is 8 inspections, downwards',
          ],
          answer: 'The variance from plan is 8 inspections, downwards',
          why: 'The variance from plan is actual minus plan: 52 and 60 differ by 8. Last year is a different comparison, and you say that separately.',
        },
        {
          q: 'In your reports, actual is a filled bar, plan an outlined one and the forecast a hatched one. Page 1 shows actual filled and plan outlined, page 2 actual filled and forecast hatched, page 3 plan outlined and forecast filled. Which page must the maker change?',
          options: [
            'Page 1, because the forecast is missing there',
            'Page 2, because the plan is missing there',
            'Pages 1 and 2, because they do not show the same kinds',
            'Page 3, because the forecast looks measured there',
          ],
          answer: 'Page 3, because the forecast looks measured there',
          why: 'On page 3 the forecast has the look of actual, so a reader takes an estimate for a result. A page does not have to show every kind.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A colleague wants to draw the plan as a filled bar and actual as an outlined one throughout the report. Every page alike. What is the best answer?',
          options: [
            '“Fine, as long as it is alike throughout, nobody will read it wrong.”',
            '“I would swap them: filled for actual is a widely used agreement.”',
            '“Do it differently per page, then the plan stands out well.”',
            '“Leave the look out and put numbers by the bars.”',
          ],
          answer: '“I would swap them: filled for actual is a widely used agreement.”',
          close: '“Fine, as long as it is alike throughout, nobody will read it wrong.”',
          why: 'Keeping it the same matters most. But readers see other reports too, where filled is often actual. With the common choice you keep them from making a mistake.',
        },
        {
          chart: 'perf.dashboards.samelook.quiz',
          q: 'Your report uses filled for actual and outlined for plan. What is wrong with this page?',
          options: [
            'The looks of actual and plan are swapped here',
            'The plan is set to the same number in both months',
            'There is no forecast for the month of July',
            'Actual ends above plan in June, and that cannot be',
          ],
          answer: 'The looks of actual and plan are swapped here',
          why: 'Actual is outlined here and plan filled. Someone who knows the fixed agreement takes 30 as measured, while it is the plan.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the controller says: “Every department can pick its own colours for plan and actual. That keeps it fun.” You are there for your project team.',
        ask: 'What do you say?',
        model: 'I see why departments want their own style. But someone who reads two reports then has to work out each time what is plan and what is actual. A mistake there is easily made. Shall we agree one look for the kinds of number, and leave departments free in the rest? I will talk it over with my project lead.',
        rubric: ['Acknowledges the wish of the departments', 'Explains the risk of confusion', 'Proposes one look for the kinds and leaves the rest free'],
        pushback: {
          lines: ['Our people already know their own colours. Why change that?', 'Put a key on it and done, right?'],
          model: 'Within your own department it often goes well. The trouble starts with people who read several reports, such as senior management. A key helps, but everyone then has to look it up each time. We can start small: the two reports you look at together, and then you decide.',
          rubric: ['Takes seriously that the department knows its colours', 'Points to readers of several reports', 'Proposes a small step and leaves the choice to the client'],
        },
      },
      sayIt: 'Explain in 30 seconds why plan and actual should have the same look everywhere.',
      terms: [
        { term: 'Actual', def: 'What really happened, measured.' },
        { term: 'Plan', def: 'What you set out to reach beforehand; sometimes called budget.' },
        { term: 'Forecast', def: 'What you now think is going to happen.' },
        { term: 'Last year', def: 'What really happened in the same period a year earlier.' },
        { term: 'Variance', def: 'The difference between actual and plan.' },
      ],
    },
    {
      id: 'perf.dashboards.variance',
      gist: 'Show the gap itself, colour it by good or bad and add the sign and the word.',
      title: 'Showing variances',
      pre: [
        {
          q: 'In a report every number above plan is green and every number below it red. For which number does that go wrong?',
          options: [
            'For costs, because above plan is bad there',
            'For sales, because above plan is good there',
            'For units sold, because those show a lot of variation',
            'It does not go wrong, as above plan is a good sign',
          ],
          answer: 'For costs, because above plan is bad there',
          why: 'Costs higher than planned are bad, even though the difference is a plus. Colour belongs to good or bad, not to plus or minus.',
        },
      ],
      parts: [
        {
          id: 'show',
          title: 'Show the gap itself',
          teach: [
            'With plan and actual next to each other, the reader has to estimate the gap. So add the variance: actual minus plan, in units and in percent. 6 thousand euros above a plan of 50 thousand is 12 percent; you let the software work that out.\n\nThe chart shows plan and actual of the maintenance costs per month.',
            'A variance is not the same as variation. Variance: the gap between actual and plan. Variation: how much a number moves by itself. A variance can fall within the variation (“Reading a chart with limits”).',
          ],
          model: { id: 'perf.dashboards.variance.show', after: 1 },
          why: [
            'A number for the gap takes the arithmetic off the reader, who sees at once which month is furthest off.',
            'Someone who mixes up the two words looks for a cause of something that just goes up and down.',
          ],
          simpler: [
            'A receipt also shows your change. You do not have to work out yourself what you get back, and you see at once whether it can be right.',
            'Your journey time differs every day: that is variation. That you were ten minutes later today than you meant to be: that is a variance.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.variance.months',
              alt: 'Maintenance costs per month, January to April: plan outlined at 50, actual filled at 53, 48, 56 and 47.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'meaning',
          title: 'Good or bad, not plus/minus',
          teach: [
            'Colour by meaning: green for a favourable variance, red for a bad one. A plus is good for sales and bad for costs. Agree per number which side is good, with whoever owns it.\n\nRed only says: worse than plan. One red week or month is no reason yet to look for a cause. First ask: was an agreed action line crossed, or is there a signal? See “A performance board that steers”.\n\nThe chart shows only the differences, without green and red on purpose. Read the word.',
          ],
          why: ['Someone who sees red thinks “wrong”. If red sits on good news, the colour loses its meaning.'],
          simpler: ['Ten euros more in your pay is nice, ten euros more on your energy bill is not. The same plus sign, a different verdict.'],
          pictures: [
            {
              id: 'perf.dashboards.variance.diff',
              alt: 'Two panels with the difference per month. Costs: plus is bad. Sales: plus is good. Every month carries the word.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. The maintenance department of a grid operator had a plan of 50 thousand euros for March and spent 56 thousand.\n• Step 1: gap = actual minus plan = 56 minus 50 = plus 6 thousand.\n• Step 2: more cost is bad, so red, with the word “bad”.\n• Step 3: the software adds 12 percent above plan. You do not do that division yourself.\n\nIn February the gap was minus 2: less spent than planned, so “good”. Both words only say how the month stands against the plan. You do not look for a cause yet.',
          },
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'scale',
          title: 'The same scale',
          teach: [
            'If you put two charts side by side to compare them, give them the same scale: a bar of the same length then means the same difference. In the chart with costs and sales both run from −10 to +10.\n\nIf the numbers do not fit on one scale, show percentages, or say clearly that the scales differ. More about axes is in “Charts that mislead”.',
          ],
          why: ['Software often picks its own scale for each chart. Then a small gap looks as big as a large one.'],
          simpler: ['Two photos of two children, one taken close up and the other from far away: from the pictures alone you cannot tell which child is taller.'],
          ask: ['r4'],
        },
        {
          id: 'notonly',
          title: 'Never colour alone',
          teach: [
            'Besides the colour, add a sign and a word. Plus or minus gives the direction, “good” or “bad” the verdict. A plus alone is not enough: it is bad for costs and good for sales.\n\nAbout 1 in 12 men of European descent has trouble telling red from green. A black-and-white print or bright sun on a phone takes the colour away too.\n\nTest it: turn the screen grey. Can you still see what is good and what is not?',
          ],
          model: { id: 'perf.dashboards.variance.notonly', after: 0 },
          why: ['Colour is fast, but not everyone sees it. A word works in any case.'],
          simpler: ['In some board games every player has a pawn with its own colour and its own shape. Then someone who cannot tell the colours apart can join in too.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Surely everything that is green is good news?”',
      recall: [
        {
          q: 'The plan of a warehouse said: 30 complaints at most. There were 34. How do you put that in the report?',
          options: ['Plus 4, good', 'Minus 4, good', 'Plus 4, bad', 'Minus 4, bad'],
          answer: 'Plus 4, bad',
          why: 'Actual minus plan is 34 minus 30, so plus 4. More complaints than planned is bad.',
        },
        {
          q: 'The plan is 50 hours of overtime a week. This week it was 52. Weeks of 44 to 57 hours are ordinary here. What do you say?',
          options: [
            'There is no variance, because 52 is within the ordinary range',
            'There is a variance of 2 hours, within the ordinary variation',
            'The variation is 2 hours, because it is that far above plan',
            'There is a variance of 2 hours, so we look for the cause',
          ],
          answer: 'There is a variance of 2 hours, within the ordinary variation',
          why: 'The variance is the gap with the plan: 2 hours. The variation is how much the number moves by itself, here from 44 to 57. Both are true, and looking for a cause is too early here.',
        },
        {
          kind: 'all',
          q: 'In which cases do you colour the variance red? Choose all correct answers.',
          options: [
            'Scrap is 3 points higher than planned',
            'Sales are 5 percent higher than planned',
            'On-time delivery is 4 points lower than planned',
            'Energy costs are 6 percent lower than planned',
          ],
          answers: ['Scrap is 3 points higher than planned', 'On-time delivery is 4 points lower than planned'],
          why: 'More scrap and less delivery on time are bad. Higher sales and lower costs are favourable.',
        },
        {
          q: 'A warehouse holds 10 percent less stock than planned. The maker of the report asks you which colour that gets. What do you answer?',
          options: [
            'Green, because less stock means less money tied up',
            'Red, because there is less than planned and that is a shortage',
            'No colour yet, until the owner says which side is good here',
            'Green or red per week, depending on how busy it was',
          ],
          answer: 'No colour yet, until the owner says which side is good here',
          why: 'Less stock can be good (less money tied up) and bad (orders that have to wait). Which side is good, you agree once with the owner of the number, and it stays that way.',
        },
        {
          kind: 'best',
          q: 'The director wants to compare the variances of two teams, in two charts side by side. The software gives team A a scale up to 5 and team B up to 50. Both fit on one scale. What is best?',
          options: [
            'Give both charts the same scale, even if the bars of A become small',
            'Leave the scales and state clearly next to them that they differ',
            'Give the charts a colour of their own, so that they are not mixed up',
            'Print the chart of team B smaller, so that the bars get shorter',
          ],
          answer: 'Give both charts the same scale, even if the bars of A become small',
          close: 'Leave the scales and state clearly next to them that they differ',
          why: 'With their own scales a gap of 4 for team A looks bigger than one of 30 for team B. A sentence is honest, but the eye still compares the lengths.',
        },
        {
          q: 'A report shows variances with only red and green bars, without signs. Which improvement helps every reader?',
          options: [
            'Choose brighter colours that stand out better on a screen',
            'Make the bars thicker, so the colour shows up larger',
            'Add a key that explains what red and green mean',
            'Put the value with plus or minus and “good” or “bad” by each bar',
          ],
          answer: 'Put the value with plus or minus and “good” or “bad” by each bar',
          why: 'Someone who cannot tell the colours apart gains nothing from brighter or larger areas or from a key. A sign and a word work without colour.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.variance.quiz',
          kind: 'all',
          q: 'A press shop shows four counts, each in percent above or below plan. More output is good; more scrap, overtime and complaints are bad. Which rows are bad news? Choose all correct answers.',
          options: ['Scrap', 'Output', 'Overtime', 'Complaints'],
          answers: ['Output', 'Overtime'],
          why: 'Scrap is 4 percent below plan: good. Output is 6 percent below and overtime 8 percent above: both bad. Fewer complaints is good.',
        },
        {
          q: 'A report shows costs and sales with green and red bars, with a plus or minus by each bar. Someone prints it in black and white. Can you still see what is good?',
          options: [
            'Yes, because the sign shows the direction and so the verdict too',
            'Yes, because red prints darker than green',
            'No, because the sign shows the direction, not the verdict',
            'No, because a plus or minus does not stand out on paper',
          ],
          answer: 'No, because the sign shows the direction, not the verdict',
          why: 'Plus 4 is bad for costs and good for sales. Without colour a word has to be there: good or bad. Whether red prints darker depends on the shades chosen.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A department head at a grid operator says: “Just make everything above plan green, that looks positive.” Your project lead asks you to answer.',
        ask: 'What do you say?',
        model: 'I understand you want to see good news. But for costs and faults, above plan is bad. If those are green, a reader thinks things are going well. Shall we agree per number which side is good, and put the colour on that, with plus or minus and a word next to it?',
        rubric: ['Acknowledges the wish to show positives', 'Names a number where more is bad', 'Proposes agreeing the good side per number'],
        pushback: {
          lines: ['Then my screen will soon be full of red. That is demotivating.', 'Can’t we keep green and explain in the meeting what is bad?'],
          model: 'A lot of red is unpleasant, but it says something about the plan or about the work, and you want to know that. An explanation in the meeting does not reach someone who only sees the screen. We can start gently: colour only the numbers you decide on, and leave the rest grey.',
          rubric: ['Takes the worry about motivation seriously', 'Points to readers without the explanation', 'Proposes a limited first step'],
        },
      },
      sayIt: 'Explain in 45 seconds what a colour in a variance means and how you show it without colour too.',
      terms: [
        { term: 'Variation', def: 'How much a number moves up and down by itself; that ordinary movement is also called noise.' },
        { term: 'Favourable variance', def: 'A difference from plan that is good, such as lower costs or higher sales.' },
        { term: 'Same scale', def: 'The same length means the same difference in both charts.' },
      ],
    },
    {
      id: 'perf.dashboards.standard',
      gist: 'Choose on purpose: a published standard, a one-page house rule or the tool defaults, and promise no more than is known.',
      title: 'Which standard fits here?',
      pre: [
        {
          q: 'A company with six departments wants one way of reporting. A manager says: “Take an international standard, then we will read faster at once.” What is right?',
          options: [
            'That is proven: with a standard everyone reads faster straight away',
            'That cannot be said, because a standard changes nothing about reading',
            'A standard can help, but the evidence for faster reading is thin',
            'A standard is meant for money figures, not for other figures',
          ],
          answer: 'A standard can help, but the evidence for faster reading is thin',
          why: 'We know of two studies, each with clear limits. A fixed meaning is useful, but a promise about speed goes beyond what was measured.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'Three choices',
          teach: [
            'Broadly there are three choices. A published standard, such as IBCS (International Business Communication Standards), a public agreement on what business reports look like. Since June 2026 there is also an ISO standard, ISO 24896, for notation in business reporting, based on IBCS. A one-page house rule: your own short agreement. Or the tool defaults.',
            'The table shows what each choice gives and costs.\n• Published standard: worked out already, costs learning time.\n• One-page house rule: short and your own, but it takes upkeep: someone must maintain it, and nobody outside the company knows it.\n• Tool defaults: ready at once, but looks differ from chart to chart, because a tool often hands out colours in the order of the series.',
          ],
          why: [
            'Three choices, each with a price, make the talk concrete; “we should standardise something” does not.',
            'Whoever names only the advantages picks a standard that is then left lying.',
          ],
          simpler: [
            'For a recipe you can follow a cookbook, use your own note or just wing it. All three work, with a different risk.',
            'A cookbook is complete but you have to read it; your own note is short but you have to keep it up to date.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.standard.choices',
              alt: 'Table with three choices, published standard, one-page house rule and tool defaults, with what each gives and costs.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'gain',
          title: 'What a standard gives you',
          teach: [
            'What you do get: every look has one meaning, and a new colleague can look it up. Little is known about faster reading. In a lab study 90 students did tasks with ordinary reports and with reports designed to IBCS. With IBCS they were faster and made fewer errors. It was written by a consultancy that designs such reports; we only read the summary.',
            'A study with twelve employees of one company compared a dashboard rebuilt to IBCS with the old one. On average they were faster, and right equally often over all tasks together. Looking up a single item was slower, and 6 of the 12 got it right, against 10 of the 12 on the old one. With twelve people such a difference can also be chance. It tested the whole design, not the looks alone.',
          ],
          why: [
            'Someone who sells what they studied has an interest in the result. That does not make it wrong, but it is a reason for care.',
            'An average hides tasks that get worse, such as looking something up in a long list.',
          ],
          simpler: [
            'When a maker says you walk faster in his shoes, you only really believe it once someone without a stake has measured it too.',
            'A new shop layout can be quicker to walk round as a whole and still make it much harder to find that one packet you came for.',
          ],
          ask: ['r2'],
        },
        {
          id: 'brand',
          title: 'Brand colours against meaning',
          teach: [
            'Many companies want their brand colours in every chart. That clashes when a brand colour already means something: if the brand is red, red cannot also be “bad”.\n\nA workable split: brand style in the header and logo, numbers in calm tones, and colour for good or bad. Do not decide this yourself; put it to whoever looks after the brand style, together with your project lead.',
          ],
          model: { id: 'perf.dashboards.standard.brand', after: 0 },
          why: ['A reader should learn something from a colour. Colour that mainly shows the brand asks for attention without saying anything.'],
          simpler: ['If a company put all its signs in its brand colours, the exit signs too, you would no longer know which sign to follow in a fire.'],
          ask: ['r3'],
        },
        {
          id: 'phone',
          title: 'The phone version',
          teach: [
            'A phone fits less. Keep what carries meaning: the fixed look of each kind, plus or minus with good or bad, the names by the series and the period.\n\nWhat may go: gridlines, decoration, older months and a second chart. If something needed for the decision has to go, that screen is not suited to the phone.',
          ],
          model: { id: 'perf.dashboards.standard.phone', after: 0 },
          why: ['Using other looks or colours on the phone makes the reader learn something twice.'],
          simpler: ['A pocket-size travel guide leaves out the big photos, but the map, the symbols on it and the explanation of those symbols stay the same.'],
          ask: ['r4'],
        },
        {
          id: 'choose',
          title: 'Choosing for this client',
          teach: [
            'Choose on three questions. How many people and departments read the reports, outside the company too? Is there someone who keeps the agreement up to date? And can the tool do what you choose without much manual work?\n\nYou prepare the choice, with pros and cons; the client decides, and your project lead reviews it with you.',
          ],
          why: ['A standard that nobody maintains or that the tool cannot do dies after a few months.'],
          simpler: ['A shared kitchen for two people needs no more than a note on the door, while a company canteen with many cooks needs a good deal more.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A grid operator with three departments. The reports also go to senior management and a regulator. A controller is willing to maintain them. The tool can do outlined and hatched bars after some setting up. There is no time for a long course. The old plan is coloured differently per department.',
            ask: 'Which choice do you put forward, and at what price?',
            reveal: 'One possible proposal: a one-page house rule that takes over the IBCS looks for actual, plan, last year and forecast, plus good or bad with sign and word. The controller keeps it. The price: you do not follow IBCS fully, so do not call it “to the standard”. If the regulator wants the standard itself, the proposal changes.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at the client: “There is an ISO standard now, isn’t there? Then we just do that.”',
      recall: [
        {
          kind: 'all',
          q: 'A client wants to put their own chart agreements on one page, a house rule, instead of following an international standard. You explain what that page of their own costs. What do you name? Choose all correct answers.',
          options: [
            'The employees have to take a course for it',
            'Someone has to update it when something changes',
            'The software picks the colours in the order of the series',
            'Readers from outside still have to learn the looks',
          ],
          answers: ['Someone has to update it when something changes', 'Readers from outside still have to learn the looks'],
          why: 'Upkeep and being unknown outside the company are the price of your own rule. A course goes rather with a full standard, and colours in series order are what you get when you agree nothing.',
        },
        {
          q: 'A small department of eight people uses one report a week, internal only. Plan and actual keep changing looks in it, and that has led to two misunderstandings. Nobody wants a manual. What do you propose?',
          options: [
            'Introduce the full international standard, with a course for everyone',
            'Leave the tool settings as they are and choose per report',
            'Leave the report as it is until the department grows',
            'A one-page house rule with a fixed look for each kind of number',
          ],
          answer: 'A one-page house rule with a fixed look for each kind of number',
          why: 'With few readers and few reports a short agreement of your own is enough. The standard costs a lot of time, and agreeing nothing lets the looks keep changing.',
        },
        {
          q: 'IBCS is a set of fixed agreements on how to draw charts in reports. The director asks: “Will our people read faster with it?” Which answer is honest?',
          options: [
            '“Yes, a study with 90 students proved that clearly.”',
            '“No, a study with twelve employees shows that it is slower.”',
            '“I do not know for your people; little research has been done on it.”',
            '“Yes, because it is now an ISO standard and those are tested.”',
          ],
          answer: '“I do not know for your people; little research has been done on it.”',
          why: 'The study with students comes from a consultancy that designs such reports. In the one with twelve employees most were in fact faster, but not when looking something up. A standard is no proof that reading gets faster.',
        },
        {
          q: 'In a client’s reports everything that is worse than plan is coloured red. Red is also his brand colour. Now he wants the bars of all actual numbers in red. What do you do?',
          options: [
            'Draw the red bars, because the brand style comes before the numbers',
            'Pick another brand colour yourself and use it in the reports',
            'Use red and write underneath that here it only stands for the brand',
            'Explain that every number then looks bad, and where the brand can go',
          ],
          answer: 'Explain that every number then looks bad, and where the brand can go',
          why: 'With red bars every number looks worse than plan, a good one too. A sentence underneath does not solve that, because the reader sees the colour first. The brand colour can go in the header and logo. Whoever looks after the brand style decides; you and your project lead put it to them.',
        },
        {
          q: 'A shift lead checks on his phone every day whether he has to step in. The chart is too full. What do you drop first?',
          options: [
            'The plus and minus on the variances, because the colour says enough',
            'The names by the series, because the looks are familiar',
            'The bars from two years ago, because he does not steer by those',
            'The period, because everyone knows which month it is about',
          ],
          answer: 'The bars from two years ago, because he does not steer by those',
          why: 'Without those bars he can take the same decision. A reader needs signs, names and period to read the number properly.',
        },
        {
          kind: 'best',
          q: 'A client wants to fix how their charts look. You are torn between a published standard and a house rule of one page. The client has little time and asks you for a proposal. What is the best first step?',
          options: [
            'Ask who will keep the agreement up to date after you leave',
            'Write the house rule already and send it to the client afterwards',
            'Choose the standard, because it is worked out and needs no upkeep',
            'Set up the tool and let the choice drop',
          ],
          answer: 'Ask who will keep the agreement up to date after you leave',
          close: 'Write the house rule already and send it to the client afterwards',
          why: 'Without a maintainer every choice fades. A house rule can be written later, but first you need to know whether someone will carry it.',
        },
      ],
      practice: [
        {
          q: 'ISO 24896 is an international standard for charts in reports. Your reports follow a few looks from it, written down in your own house rule. A colleague tells the client: “We work to ISO 24896.” What is the problem?',
          options: [
            'The client does not know it, so naming it tells him nothing',
            'You promise more than what the house rule really does',
            'Naming a standard is a matter for senior management',
            'The house rule is better, so the standard need not be named',
          ],
          answer: 'You promise more than what the house rule really does',
          why: 'Taking over a few looks is not the same as following the standard. Say what you do: your own rule, based on some of those looks.',
        },
        {
          kind: 'match',
          q: 'Three clients want to fix how their charts look, for instance how plan and actual are drawn. Match each client with the approach that suits them best.',
          pairs: [
            ['Reports for banks in five countries, with a team that maintains them', 'A published standard'],
            ['Three departments, internal only, with a controller to maintain it', 'A one-page house rule'],
            ['One chart for a one-week trial, after which it goes', 'The tool defaults'],
          ],
          why: 'Many readers outside the company and a team for it: then a standard others may know too is worth it. Internal only: a short rule of your own. For one week, making agreements is not worth the trouble.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A controller at a grid operator says: “I want that ISO standard. Then we no longer have to argue.” You are there with your project lead.',
        ask: 'What do you say?',
        model: 'A standard can settle the argument about looks, that is an advantage. Then someone has to maintain it and adjust the reports, and the tool must be able to do it. We do not know the ISO text in detail. Shall we first ask who reads the reports and who keeps them, and then put the choices to you with my project lead?',
        rubric: ['Acknowledges the advantage of a standard', 'Names the costs and what you do not know', 'Asks questions before the choice and leaves it with the client'],
        pushback: {
          lines: ['Everyone is moving to ISO anyway. Why invent something yourself?', 'At least we will read faster then.'],
          model: 'Choosing a standard can be very sensible, especially if you share with outsiders. I just would not promise speed with it: I know of only two studies, and they were not about your people. We can look together at how your people read now, using a few real questions, and then again with the new look.',
          rubric: ['Gives the standard a fair place', 'Promises no speed', 'Proposes measuring it yourselves'],
        },
      },
      sayIt: 'Explain in 60 seconds which three choices there are and what each one costs.',
      terms: [
        { term: 'IBCS', def: 'International Business Communication Standards: published rules for what business reports look like.' },
        { term: 'ISO 24896', def: 'ISO standard of June 2026 for notation in business reporting, based on IBCS.' },
        { term: 'House rule', def: 'A company’s own short agreement, preferably on one page.' },
        { term: 'Tool defaults', def: 'What software does when nobody changes anything.' },
      ],
    },
    {
      id: 'perf.dashboards.convert',
      gist: 'Convert one department’s reports: start with a used report that has an owner, and promise only what you can deliver.',
      title: 'Converting one department’s reports',
      pre: [
        {
          q: 'A department wants to draw its twelve reports with the same fixed looks for plan and actual from now on. Your project lead asks which report you would start with. What do you propose?',
          options: [
            'The biggest report, because there is the most to gain there',
            'A report used weekly whose owner wants the new style',
            'The twelve in one go, so there is soon just one style',
            'The report nobody opens, because nothing can go wrong there',
          ],
          answer: 'A report used weekly whose owner wants the new style',
          why: 'A used report shows quickly what works, and an owner who wants it helps adjust. The biggest one, or all at once, raises the chance of getting stuck.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Which report goes first',
          teach: [
            'When converting reports, do not start with the biggest one. Pick one that is used every week and has an owner who wants the new style. Then you find out quickly what works and get answers.\n\nKeep to one department. If it works there, you have something to show. Agree the choice with the department head and your project lead; you propose.',
          ],
          why: ['A report nobody reads teaches you nothing. A report without an owner is left lying after the trial.'],
          simpler: ['If you renovate a house, you start with the room you use every day and where someone wants to think along, not with the attic.'],
          ask: ['r0'],
        },
        {
          id: 'sidebyside',
          title: 'Old and new side by side',
          teach: [
            'Deliver old and new side by side for a few weeks, with the same numbers. The chart shows the old report at the top and the new one below it: the old one drew plan filled and actual faint, the new one actual filled and plan outlined.\n\nSay beforehand how long this trial period lasts and who decides then. Without an end date both stay and everyone reads the old one.',
          ],
          why: ['Readers can check that nothing has dropped out. That saves distrust. It does cost double work for a while.'],
          simpler: ['With a new route you keep the old one in your head the first few times, to check. After a few trips you trust the new one and let the old one go.'],
          pictures: [
            {
              id: 'perf.dashboards.convert.oldnew',
              alt: 'Two panels with the same numbers of team North and South: old with actual faint and plan filled, new with actual filled and plan outlined.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'slower',
          title: 'Readers who find it slower',
          teach: [
            'If an experienced reader says “I am slower now”, take it seriously. From experience, not from research: let them try it for a few weeks and then look together at real questions.\n\nIn the study with twelve employees, eleven were faster on average on the new screen. The twelfth was slower, probably the most frequent user. All found the new one better suited; the old one was rated easier, and looking up one item was slower. Keep a table for those who look up single items.',
          ],
          why: ['“Harder” and “slower” are not the same. Measure it on the tasks they really do, then you know what to adjust.'],
          simpler: ['A new keyboard feels awkward the first days. Whether you really type more slowly on it, you only see when you count.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'exception',
          title: 'Who may allow an exception',
          teach: [
            'There will be exceptions: a report for a customer, a chart in which the fixed look does not fit. Agree beforehand who may say yes: usually the owner of the house rule, at department level the department head or whoever they appoint. You do not decide yourself.\n\nWrite on the house rule what the exception is, why, who said yes and when you look again.',
          ],
          why: ['Without an agreement silent exceptions appear. After a year nobody follows the rule and nobody knows why.'],
          simpler: ['Whoever may come home late agrees it with a parent, with a reason and for that one evening. It does not become a new house rule.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'promise',
          title: 'What you can honestly promise',
          teach: [
            'Promise what is in your own hands: in these reports each kind of number looks the same everywhere, and good and bad show without colour. Do not promise faster or better decisions: there is little research, and it compared whole designs, not just the looks. It did not measure decisions at work.\n\nIf the department head wants to know more, measure it yourselves: a few questions, old and new, with the same readers. That is no proof, but it is a sign.',
          ],
          why: ['A promise that does not come true costs trust in the whole change, also in what does work.'],
          simpler: ['A plumber promises to replace the leaking tap and that it will stay shut afterwards. He does not promise your water bill will halve.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. The customer requests department of a grid operator.\n• Report A: a thick monthly pack, kept by someone who is leaving.\n• Report B: the weekly overview with open requests, used every Monday, the team leader wants it.\n• Report C: a list in which staff look up a single request.',
            ask: 'Which report do you start with and what do you do with the other two?',
            reveal: 'Start with B: used weekly and an owner who wants it. A waits until there is a new owner. C stays a table: people look up single requests there; take over only the fixed names and signs. Put this to the department head, with your project lead, and say what you do not promise.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'What you hear at the client: “I used to see it in one go, now I have to search.”',
      recall: [
        {
          q: 'As a trial you will move one weekly report to fixed looks for plan and actual. Two reports are candidates. The first has the most readers, but its owner sees nothing in the change. The second has fewer, and its owner is keen. What do you propose?',
          options: [
            'Start with the first, because most people see the difference there',
            'Start with the first, because the owner will come round once it is there',
            'Start with the second, because that owner helps you improve it',
            'Start with both at once, because then you can compare them',
          ],
          answer: 'Start with the second, because that owner helps you improve it',
          why: 'Both are used every week, so you learn from either. The difference is the owner: without their help the report is left lying after the trial.',
        },
        {
          q: 'After three weeks of old and new side by side everyone still reads the old one. There was no end date. What do you do?',
          options: [
            'Take the old report out of the folder without a message',
            'Withdraw the new report, because nobody wants it',
            'Let both stay, because everyone reads what suits them',
            'Agree a decision date with the owner and announce it',
          ],
          answer: 'Agree a decision date with the owner and announce it',
          why: 'Without an end date there is no reason to switch. Removing it quietly breeds distrust, and you do not know enough to withdraw, since nobody really tried.',
        },
        {
          q: 'You have renewed a weekly report: the orders are now summed up in bars per week. An experienced planner looks up one order in it every morning and says: “This does not work.” What do you propose?',
          options: [
            'Add the order list again, next to the bars',
            'Give him a few weeks to get used to the bars',
            'Put the bars in the old colours for him',
            'Put the whole weekly report back in the old form',
          ],
          answer: 'Add the order list again, next to the bars',
          why: 'His order is not in bars per week, so getting used to it does not help here. To look something up he needs a list; the rest of the report can stay new.',
        },
        {
          kind: 'all',
          q: 'Charts in your reports have fixed, agreed looks. A team leader wants to draw one chart differently for a customer. What belongs to that? Choose all correct answers.',
          options: [
            'Ask who may allow an exception and put it to that person',
            'Approve the exception yourself because it is just one chart',
            'Write down what the exception is, why and who said yes',
            'Name a date on which you check whether it is still needed',
            'Change the chart quietly so that no discussion follows',
          ],
          answers: ['Ask who may allow an exception and put it to that person', 'Write down what the exception is, why and who said yes', 'Name a date on which you check whether it is still needed'],
          why: 'An exception is possible, but it needs someone who may decide, a reason and a date. Approving it yourself or slipping it in makes the rule worthless.',
        },
        {
          q: 'You are considering drawing a department’s reports in a new, fixed style. The department head asks: “What can you promise me if we do that?” What do you say?',
          options: [
            '“That your people will take decisions in about half the time.”',
            '“That fewer errors will be made when reading the numbers.”',
            '“That plan and actual look the same throughout these reports.”',
            '“That your people will like the new reports better after a month.”',
          ],
          answer: '“That plan and actual look the same throughout these reports.”',
          why: 'That is in your own hands. Nobody has measured faster decisions, fewer errors or nicer reading with these people.',
        },
        {
          q: 'You want to draw reports in a new style from now on: filled for actual, outlined for plan. You want to know whether readers gain anything. What is an honest, small trial?',
          options: [
            'Ask whether readers find the new style nicer than the old one',
            'Let the same readers answer real questions with old and new',
            'Cite a study by a seller as proof for this department',
            'Count how many fewer pages are now in the pack',
          ],
          answer: 'Let the same readers answer real questions with old and new',
          why: 'That shows what happens to their tasks. Liking it or the number of pages says nothing about reading, and another’s study is not a measurement with them.',
        },
      ],
      practice: [
        {
          q: 'You have drawn a report in a new style, with fixed looks for plan and actual. A reader finds that style “harder”, but answers your test questions with it just as fast and well as with the old one. What do you do?',
          options: [
            'Set his view aside, since the measurement shows he is just as fast',
            'Repeat the measurement until he finds it easier',
            'Stop the whole conversion because one reader finds it hard',
            'Ask what he finds hard and put that next to the measurement',
          ],
          answer: 'Ask what he finds hard and put that next to the measurement',
          why: 'How it feels and how fast it goes are two things. What he finds hard can be a real point, for instance about something you did not measure.',
        },
        {
          q: 'Six readers answered the same questions with old and new. Five were faster with the new report. What do you write to the department head?',
          options: [
            '“The new style reads faster, we have now measured it ourselves.”',
            '“Five of the six were faster; about other readers we do not know.”',
            '“Six readers are too few, so the trial has given us nothing.”',
            '“With the new style the department will take decisions faster.”',
          ],
          answer: '“Five of the six were faster; about other readers we do not know.”',
          why: 'You say what you saw, with whom, and where it stops. Six readers are a sign. From reading to deciding is another step, and you did not measure that.',
        },
        {
          kind: 'match',
          q: 'Your fixed looks for charts are written on one page, the house rule. When a chart differs from it, you note that there. Three of those notes are not complete. Match each note with what is missing.',
          pairs: [
            ['“Chart 4 differs. The department head said yes. We look again in June.”', 'The reason'],
            ['“Chart 4 differs, the customer reads it this way. We look again in June.”', 'Who said yes'],
            ['“Chart 4 differs, the customer reads it this way. The department head said yes.”', 'When you look again'],
          ],
          why: 'Without the reason nobody can see later whether it still holds. Without the name nobody knows who decided. Without the date the exception stays for ever.',
        },
      ],
      situation: {
        scene: 'Made-up situation. The team leader of the customer requests department says: “After two weeks I want to go back. Everyone complains that the new report reads more slowly.” Your project lead asks you to respond.',
        ask: 'What do you say?',
        model: 'I want to take that seriously. On which questions is it slower, and for whom? Perhaps a table helps those who look up single requests. Shall we deliver both for two more weeks and then look at a few real questions? After that you decide with the department head, and I will talk it over with my project lead.',
        rubric: ['Takes the complaint seriously and asks about tasks', 'Offers a table or a trial period with an end date', 'Leaves the decision with the client and involves the project lead'],
        pushback: {
          lines: ['Didn’t the study say it was faster?', 'And if it is still like this after two weeks?'],
          model: 'There was a small study in which most were faster, but looking something up was slower, and they were not your people. That is why we look at your own questions. If it stays slower, we adjust that part or keep the old look there, and we write that down.',
          rubric: ['Gives the study no more weight than it has', 'Says what happens if it does not improve', 'Promises no outcome'],
        },
      },
      sayIt: 'Explain in 60 seconds how you convert one department’s reports and what you do not promise.',
      terms: [
        { term: 'Converting', def: 'Putting existing reports into the agreed style, with the same numbers.' },
        { term: 'Exception', def: 'A place where the agreement is deliberately not applied, with a reason and an end date.' },
        { term: 'Trial period', def: 'An agreed time in which old and new exist side by side.' },
      ],
    },
  ],
};
