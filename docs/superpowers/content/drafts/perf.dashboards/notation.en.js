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
            'Reports mostly hold four kinds of number. Actual: what really happened. Plan: what you set out to reach beforehand (sometimes called budget). Last year: what really happened in the same period a year earlier. Forecast: what you now think is going to happen.\n\nActual and last year have been measured. Plan and forecast have not happened yet.',
          ],
          why: ['A reader weighs a measured number differently from a wish or an estimate. So they need to see at a glance which one is in front of them.'],
          simpler: ['Think of a walk. What you have walked, what you meant to walk, what you walked last time and where you think you will end up: four different distances.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'forms',
          title: 'One fixed look per kind',
          teach: [
            'Agree how each kind looks and keep to it on every page. A common choice: actual is filled, last year is filled lighter (faint), plan is outlined, forecast is hatched (slanted stripes).\n\nAlso put the name with the series. In the chart, quarter three is on the left and is over, quarter four is on the right and still to come. That is why actual appears only on the left and forecast only on the right.',
          ],
          why: ['With a fixed look the reader learns the key once. After that they know the kind before they read the words.'],
          simpler: ['Think of road signs. A round sign with a red rim means something is forbidden in every street. You do not have to learn it again per street.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.four',
              alt: 'Columns for quarter three and four: last year lighter, plan outlined, actual filled in quarter three, forecast hatched in quarter four.',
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
            text: 'Made-up example. A parts manufacturer has a monthly report. On page 1 (deliveries) actual is filled and plan outlined. On page 2 (repairs) it is the other way round.\n\nStep 1: for each page you find which look goes with actual and which with plan. Step 2: you see that they swap. Step 3: you show the maker both pages and ask for the same look on every page: actual filled, plan outlined. The numbers stay as they are.',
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
          q: 'You draw a report with actual filled and plan outlined. A series with the forecast is added. What fits?',
          options: [
            'Filled as well, because the forecast follows from measured numbers',
            'Outlined as well, because like the plan the forecast has not happened',
            'A look of its own, for instance hatched, the same on every page',
            'Per page whichever look suits that page best, with a key',
          ],
          answer: 'A look of its own, for instance hatched, the same on every page',
          why: 'A forecast is something other than a measurement or a plan. It gets its own look, and that stays the same, or the reader has to work it out each time.',
        },
        {
          q: 'A report maker gives the plan a different look on every page, always with a key. Why is that not enough?',
          options: [
            'The reader has to work out again on each page what they see',
            'A key is not allowed on a report page under the rules',
            'The key takes up too much room to show the numbers',
            'The plan is a different number on each page, not a different kind',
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
          q: 'You see that on page 3 plan and actual have swapped looks. You did not make the report. What do you do?',
          options: [
            'Change page 3 in your own copy and send that one round',
            'Add a sentence under page 3 saying the looks are reversed there',
            'Show the maker both pages and ask for the same look everywhere',
            'Say nothing, because the numbers on the page are right',
          ],
          answer: 'Show the maker both pages and ask for the same look everywhere',
          why: 'The maker can fix it at the source. Your own copy or a sentence underneath leaves two versions, or leaves the reader to watch out.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A colleague wants to draw the plan as a filled bar and actual as an outlined one throughout the report. Every page alike. What is the best answer?',
          options: [
            '“Fine, as long as it is alike throughout, nobody will read it wrong.”',
            '“Rather swap them: people mostly read filled as what was measured.”',
            '“Do it differently per page, then the plan stands out well.”',
            '“Leave the look out and put numbers by the bars.”',
          ],
          answer: '“Rather swap them: people mostly read filled as what was measured.”',
          close: '“Fine, as long as it is alike throughout, nobody will read it wrong.”',
          why: 'Keeping it the same matters most. But a new reader or another report often expects filled for measured. With the common choice you avoid confusion outside this report.',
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
      gist: 'Show the gap itself, colour it by good or bad and add a sign or a word.',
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
            'Colour a variance by what it means: green for good, red for bad. A plus is good for sales and bad for costs. Agree per number which side is good, with whoever owns it.\n\nRed says: worse than plan. Whether you then look for a cause is another question (“A performance board that steers”). The chart shows only the differences, with good or bad in words.',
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
            text: 'Made-up example. The maintenance department of a grid operator had a plan of 50 thousand euros for March and spent 56 thousand.\n\nStep 1: gap = actual minus plan = 56 minus 50 = plus 6 thousand. Step 2: more cost is bad, so red, with the word “bad”. Step 3: the software adds 12 percent above plan. You do not do that division yourself.\n\nIn February the gap was minus 2: lower costs, so good. If that comes from work put off, write that next to it.',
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
            'Besides the colour, give every variance a sign or a word: plus or minus, “good” or “bad”. About 1 in 12 men of European descent has trouble telling red from green. A black-and-white print or bright sun on a phone takes the colour away too.\n\nTest it: turn the screen grey. Can you still see what is good and what is not?',
          ],
          why: ['Colour is fast, but not everyone sees it. A word or sign works in any case.'],
          simpler: ['You can also read a traffic light by position: the top one means stop. Give the reader a second handhold in the same way.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Surely everything that is green is good news?”',
      recall: [
        {
          q: 'A warehouse had a plan of 30 complaints and got 34. How do you put that in the report?',
          options: ['Plus 4, good', 'Minus 4, good', 'Plus 4, bad', 'Minus 4, bad'],
          answer: 'Plus 4, bad',
          why: 'Actual minus plan is 34 minus 30, so plus 4. More complaints than planned is bad.',
        },
        {
          q: 'The team lead sees 12 percent more overtime than last week and says: “That is a big variance.” What do you ask first?',
          options: [
            '“What will you do this week to bring the overtime down?”',
            '“Which employee worked the most overtime this week?”',
            '“Shall we show the overtime in a red colour from now on?”',
            '“What are you comparing with: the plan or the week before?”',
          ],
          answer: '“What are you comparing with: the plan or the week before?”',
          why: 'A variance here is about the plan. A difference with last week can be ordinary variation. First find out what was compared.',
        },
        {
          kind: 'all',
          q: 'In which cases do you colour the variance red? Choose all correct answers.',
          options: [
            'Scrap is 3 percent higher than planned',
            'Sales are 5 percent higher than planned',
            'On-time delivery is 4 percent lower than planned',
            'Energy costs are 6 percent lower than planned',
          ],
          answers: ['Scrap is 3 percent higher than planned', 'On-time delivery is 4 percent lower than planned'],
          why: 'More scrap and less delivery on time are bad. Higher sales and lower costs are favourable.',
        },
        {
          kind: 'match',
          q: 'Match each variance with its verdict.',
          pairs: [
            ['Costs: plus 8 thousand', 'Bad: we spent more'],
            ['Sales: plus 8 thousand', 'Good: we sold more'],
            ['Costs: minus 8 thousand', 'Good: we spent less'],
            ['Sales: minus 8 thousand', 'Bad: we sold less'],
          ],
          why: 'The sign gives the direction, the kind of number gives the verdict.',
        },
        {
          q: 'Two teams each get a chart of their variance per week. The software gives team A a scale up to 5 and team B up to 50. What do you do?',
          options: [
            'Put both charts on the same scale, so the lengths can be compared',
            'Let the charts keep their own scales, because then you see the details',
            'Give both charts a different colour, so they are not mixed up',
            'Make the chart of team B smaller, so the bars get shorter',
          ],
          answer: 'Put both charts on the same scale, so the lengths can be compared',
          why: 'Without an equal scale a gap of 4 for team A looks bigger than one of 30 for team B.',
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
          q: 'At a press shop more output is good; more scrap, overtime and complaints are bad. Which rows are bad news? Choose all correct answers.',
          options: ['Scrap', 'Output', 'Overtime', 'Complaints'],
          answers: ['Output', 'Overtime'],
          why: 'Scrap is 4 percent below plan: good. Output is 6 percent below and overtime 8 percent above: both bad. Fewer complaints is good.',
        },
        {
          q: 'You turn the screen grey for a moment and can no longer see which variance is good. What is missing?',
          options: [
            'A sign or word that shows the verdict without colour too',
            'A bigger font for the numbers along the axes',
            'A second colour besides red and green for neutral numbers',
            'A key at the top of the chart that names the colours',
          ],
          answer: 'A sign or word that shows the verdict without colour too',
          why: 'In grey all colours are gone, in the key too. Only a sign or word by the value stays readable.',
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
        { term: 'Variation', def: 'How much a number moves up and down by itself.' },
        { term: 'Favourable variance', def: 'A difference from plan that is good, such as lower costs or higher sales.' },
        { term: 'Equal scale', def: 'The same length means the same difference in both charts.' },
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
          why: 'There are a few small studies with a limited set-up. A fixed meaning is useful, but a promise about speed goes beyond what was measured.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'Three choices',
          teach: [
            'Broadly there are three choices. A published standard, such as IBCS (International Business Communication Standards), a public agreement on what business reports look like. Since June 2026 there is also an ISO standard, ISO 24896, for notation in business reporting, based on IBCS. A one-page house rule: your own short agreement. Or the tool defaults.',
            'The table shows what each choice gives and costs. Published standard: worked out already, costs learning time. One-page house rule: short and your own, but someone must maintain it. Tool defaults: ready at once, but looks can differ, because a tool often hands out colours in the order of the series.',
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
            'What is certain: agreed is agreed, and a new colleague can look it up. About faster reading we know little. A lab study with 90 students, published by a consultancy that sells this kind of design, reports faster and better; we only saw the summary.',
            'A study with twelve employees of one company compared a dashboard rebuilt to IBCS with the old one. On average they were faster, and right equally often over all tasks together. Looking up a single item was slower and had more errors. It tested the whole design, not the looks alone.',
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
          why: ['Using other looks or colours on the phone makes the reader learn something twice.'],
          simpler: ['A pocket-size travel guide leaves out the big photos, but the map, the symbols on it and the explanation of those symbols stay the same.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'choose',
          title: 'Choosing for this client',
          teach: [
            'Choose on three questions. How many people and departments read the reports, outside the company too? Is there someone who keeps the agreement up to date? And can the tool do what you choose without much handwork?\n\nYou prepare the choice, with pros and cons; the client decides, and your project lead looks along.',
          ],
          why: ['A standard that nobody maintains or that the tool cannot do dies after a few months.'],
          simpler: ['A shared kitchen for two people needs no more than a note on the door, while a company canteen with many cooks needs a good deal more.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. A grid operator with three departments. The reports also go to senior management and a regulator. A controller is willing to keep them. The tool can do outlined and hatched bars after some setting up. There is no time for a long course. The old plan is coloured differently per department.',
            ask: 'Which choice do you put forward, and at what price?',
            reveal: 'One possible proposal: a one-page house rule that takes over the IBCS looks for actual, plan, last year and forecast, plus good or bad with sign and word. The controller keeps it. The price: you do not follow IBCS fully, so do not call it “to the standard”. If the regulator wants the standard itself, the proposal changes.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'What you hear at the client: “There is an ISO standard now, isn’t there? Then we just do that.”',
      recall: [
        {
          kind: 'all',
          q: 'You tell the client what a one-page house rule costs. What do you name? Choose all correct answers.',
          options: [
            'Someone has to update it when something changes',
            'People outside the company do not know it',
            'It is by definition worse than a published standard',
            'At the start it has to be decided on together',
          ],
          answers: ['Someone has to update it when something changes', 'People outside the company do not know it', 'At the start it has to be decided on together'],
          why: 'Upkeep, familiarity and a joint choice are real costs. Whether it is worse depends on what the client needs.',
        },
        {
          q: 'A small department of eight people uses one report a week, internal only. Nobody wants a manual. What do you propose?',
          options: [
            'Introduce the full international standard, with a course for everyone',
            'Leave the tool settings as they are and choose per report',
            'Leave the report as it is until the department grows',
            'A one-page house rule with a fixed look for each kind of number',
          ],
          answer: 'A one-page house rule with a fixed look for each kind of number',
          why: 'With few readers and few reports a short agreement of your own is enough. The standard costs a lot of time, and agreeing nothing lets the looks change per report.',
        },
        {
          q: 'The director asks: “Will our people read faster with IBCS?” Which answer is honest?',
          options: [
            '“Yes, a study with 90 students proved that clearly.”',
            '“No, a study with twelve employees shows that it is slower.”',
            '“I do not know for your people; the studies are small and mixed.”',
            '“Yes, because it is now an ISO standard and those are tested.”',
          ],
          answer: '“I do not know for your people; the studies are small and mixed.”',
          why: 'One study comes from a seller and the other had twelve people with an exception when looking things up. A standard is no proof that reading gets faster.',
        },
        {
          q: 'A client’s brand colour is red and he wants red bars for all actual numbers. What do you do?',
          options: [
            'Draw the red bars, because the brand style comes before the numbers',
            'Pick another brand colour yourself and use it in the reports',
            'Keep red and write underneath that red does not mean bad here',
            'Suggest brand colour in header and logo, and calm bars',
          ],
          answer: 'Suggest brand colour in header and logo, and calm bars',
          why: 'Red reads as “bad”. A sentence underneath does not help at every glance, and changing a brand colour is not up to you.',
        },
        {
          q: 'A report is read on the phone and has to get smaller. What do you drop first?',
          options: [
            'The plus and minus on the variances, because the colour says enough',
            'The names by the series, because the looks are familiar',
            'The gridlines and the months from a long time ago',
            'The period, because everyone knows which month it is about',
          ],
          answer: 'The gridlines and the months from a long time ago',
          why: 'Those do not carry the meaning. A reader needs signs, names and period to read the number properly.',
        },
        {
          kind: 'best',
          q: 'You are torn between a published standard and a house rule. The client has no maintainer and little time. What is the best first step?',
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
          q: 'A colleague tells the client: “We work to ISO 24896.” The reports only follow the fixed looks from your house rule. What is the problem?',
          options: [
            'The standard does not exist, so it must not be named',
            'You promise more than what the house rule really does',
            'Naming a standard is a matter for senior management',
            'The house rule is better, so the standard need not be named',
          ],
          answer: 'You promise more than what the house rule really does',
          why: 'Taking over a few looks is not the same as following the standard. Say what you do: your own rule, based on some of those looks.',
        },
        {
          kind: 'order',
          q: 'Put the steps of a choice in order.',
          items: ['Ask who reads the reports', 'Ask who keeps the agreement up to date', 'Check whether the tool can do it', 'Put the choice and its price to the client'],
          why: 'First who reads and who maintains, then whether it works technically, and only then the choice the client makes.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A controller at a grid operator says: “I want that ISO standard. Then we no longer have to argue.” You are there with your project lead.',
        ask: 'What do you say?',
        model: 'A standard can settle the argument about looks, that is an advantage. Then someone has to maintain it and adjust the reports, and the tool must be able to do it. We do not know the ISO text in detail. Shall we first ask who reads the reports and who keeps them, and then put the choices to you with my project lead?',
        rubric: ['Acknowledges the advantage of a standard', 'Names the costs and what you do not know', 'Asks questions before the choice and leaves it with the client'],
        pushback: {
          lines: ['Everyone is moving to ISO anyway. Why invent something yourself?', 'At least we will read faster then.'],
          model: 'Choosing a standard can be very sensible, especially if you share with outsiders. I just would not promise speed with it: the studies I know are small. We can look together at how your people read now, using a few real questions, and then again with the new look.',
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
          q: 'A department has twelve reports and wants them in the new style. Your project lead asks which you would start with. What do you propose?',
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
            'Do not start with the biggest report. Pick one that is used every week and has an owner who wants the new style. Then you find out quickly what works and get answers.\n\nKeep to one department. If it works there, you have something to show. Agree the choice with the department head and your project lead; you propose.',
          ],
          why: ['A report nobody reads teaches you nothing. A report without an owner is left lying after the trial.'],
          simpler: ['If you renovate a house, you start with the room you use every day and where someone wants to think along, not with the attic.'],
          ask: ['r0'],
        },
        {
          id: 'sidebyside',
          title: 'Old and new side by side',
          teach: [
            'Deliver old and new side by side for a few weeks, with the same numbers. The chart shows the old report on the left and the new one on the right: the old one drew plan filled and actual faint, the new one actual filled and plan outlined.\n\nSay beforehand how long this lasts and who decides then. Without an end date both stay and everyone reads the old one.',
          ],
          why: ['Readers can check that nothing has dropped out. That saves distrust. It does cost double work for a while.'],
          simpler: ['With a new route you keep the old one in your head the first few times, to check. After a few trips you trust the new one and let the old one go.'],
          pictures: [
            {
              id: 'perf.dashboards.convert.oldnew',
              alt: 'Two panels with the same numbers of team North and South: old with actual lighter and plan filled, new with actual filled and plan outlined.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'slower',
          title: 'Readers who find it slower',
          teach: [
            'If an experienced reader says “I am slower now”, take it seriously. From experience, not from research: let them try it for a few weeks and then look together at real questions.\n\nIn the study with twelve employees they rated the old screen easier, even though most were faster on the new one. Looking something up was slower. Keep a table for those who look up single items.',
          ],
          why: ['“Harder” and “slower” are not the same. Measure it on the tasks they really do, then you know what to adjust.'],
          simpler: ['A new keyboard feels awkward the first days. Whether you really type more slowly on it, you only see when you count.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'exception',
          title: 'Who may allow an exception',
          teach: [
            'There will be exceptions: a report for a customer, a chart that cannot take the look. Agree beforehand who may say yes: usually the owner of the house rule, at department level the department head or whoever they appoint. You do not decide yourself.\n\nWrite on the house rule what the exception is, why, who said yes and when you look again.',
          ],
          why: ['Without an agreement silent exceptions appear. After a year nobody follows the rule and nobody knows why.'],
          simpler: ['Whoever may come home late agrees it with a parent, with a reason and for that one evening. It does not become a new house rule.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'promise',
          title: 'What you can honestly promise',
          teach: [
            'Promise what is in your own hands: in these reports each kind of number looks the same everywhere, and good and bad show without colour. Do not promise faster or better decisions: the studies are small, and one compared a whole design, not just the looks.\n\nIf the department head wants to know more, measure it yourselves: a few questions, old and new, with the same readers. That is no proof, but it is a sign.',
          ],
          why: ['A promise that does not come true costs trust in the whole change, also in what does work.'],
          simpler: ['A plumber promises to replace the leaking tap and that it will stay shut afterwards. He does not promise your water bill will halve.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. The customer requests department of a grid operator. Report A: a thick monthly pack, kept by someone who is leaving. Report B: the weekly overview with open requests, used every Monday, the team lead wants it. Report C: a list in which staff look up a single request.',
            ask: 'Which report do you start with and what do you do with the other two?',
            reveal: 'Start with B: used weekly and an owner who wants it. A waits until there is a new owner. C stays a table: people look up single requests there; take over only the fixed names and signs. Put this to the department head, with your project lead, and say what you do not promise.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'What you hear at the client: “I used to see it in one go, now I have to search.”',
      recall: [
        {
          q: 'A department has three candidates to start with. Which do you pick for the trial?',
          options: [
            'The report for senior management, because it gets the most attention',
            'An old overview that nobody opens any more and so is safe',
            'The weekly report the team uses and the planner wants improved',
            'The thickest report, so that the most pages are right at once',
          ],
          answer: 'The weekly report the team uses and the planner wants improved',
          why: 'It is used weekly and has someone who wants it improved. Senior management, an unused or a thick report give an answer late or not at all.',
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
          q: 'An experienced planner says: “I am slower now at finding where each order is.” What do you propose?',
          options: [
            'Keep a table for looking up, the rest in the new style',
            'Say that he will get used to it and change nothing',
            'Turn the new style back for the whole department',
            'Give him a colour scheme of his own that he picks',
          ],
          answer: 'Keep a table for looking up, the rest in the new style',
          why: 'Looking up is a different use from watching, and a table suits it. “You will get used to it” ignores his task; turning everything back or a scheme of his own breaks the agreement.',
        },
        {
          kind: 'all',
          q: 'A team lead wants one chart in the report to look different, for a customer. What belongs to it? Choose all correct answers.',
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
          q: 'The department head asks: “What can you promise me if we convert?” What do you say?',
          options: [
            '“That your people will take decisions about half as fast again.”',
            '“That fewer errors will be made when reading the numbers.”',
            '“That plan and actual look the same throughout these reports.”',
            '“That nobody has questions about the numbers after a month.”',
          ],
          answer: '“That plan and actual look the same throughout these reports.”',
          why: 'That is in your own hands. Faster decisions, fewer errors or no questions has not been measured for these people.',
        },
        {
          q: 'You want to know whether the new style helps. What is an honest, small trial?',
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
          q: 'A reader finds the new style “harder”, but answers your questions just as fast and well with it. What do you do?',
          options: [
            'Set his view aside, since the measurement shows he is just as fast',
            'Repeat the measurement until he finds it easier',
            'Stop the whole conversion because one reader finds it hard',
            'Ask what he finds hard and put that next to the measurement',
          ],
          answer: 'Ask what he finds hard and put that next to the measurement',
          why: 'Experience and speed are two things. What he finds hard can be a real point, for instance about something you did not measure.',
        },
        {
          kind: 'all',
          q: 'Which points do you write down for an exception to the house rule? Choose all correct answers.',
          options: ['The reason', 'Who said yes', 'The reader’s favourite colour', 'When you look again'],
          answers: ['The reason', 'Who said yes', 'When you look again'],
          why: 'Reason, decision and date make it possible to check the exception later. Taste is no reason.',
        },
        {
          kind: 'match',
          q: 'Match each case in the department with what you propose.',
          pairs: [
            ['A weekly report with an owner who wants it', 'Start with this one'],
            ['A list for looking up single requests', 'Keep a table'],
            ['A chart that must differ for a customer', 'Ask who may allow an exception'],
            ['An experienced reader says he is slower', 'Try for some weeks and look together'],
          ],
          why: 'Each case asks for something else: start where it is used, respect looking up, let the right person decide on exceptions and test complaints on real questions.',
        },
      ],
      situation: {
        scene: 'Made-up situation. The team lead of the customer requests department says: “After two weeks I want to go back. Everyone complains that the new report reads more slowly.” Your project lead asks you to respond.',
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
