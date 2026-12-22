// perf.data (English, draft): topic D3 What one number hides, four levels: one number for many cases, which summary fits, when the total tells a different story, what the board does not see.
// All companies and numbers are made up. Averages and medians are shown and read, never worked out by the learner.
export default {
  lessons: [
    {
      id: 'perf.data.average',
      gist: 'An average replaces many cases with one number, so look at the cases themselves too.',
      title: 'One number for many cases',
      pre: [
        {
          q: 'A team leader says: “A repair takes us 20 days on average.” What do you then know about a single repair?',
          options: [
            'That it took about 20 days, give or take a few days',
            'Little: it may have taken far less or far more time',
            'That in half of cases it was finished within 20 days',
            'That it most often took 20 days to finish',
          ],
          answer: 'Little: it may have taken far less or far more time',
          why: 'An average says something about the whole group together. You cannot see from it how the single cases lie.',
        },
      ],
      parts: [
        {
          id: 'onenumber',
          title: 'From dots to one number',
          teach: [
            'Say eight repairs each took a number of days. You can put them as dots on a line, with the days underneath. Each dot is one case: one repair.',
            'The average is all the days added up and divided by the number of cases. So one number replaces all the dots. Handy for a board, but you no longer see where the dots were.',
          ],
          why: [
            'If you first picture the single cases, you know what is about to disappear.',
            'One number fits on a board and in a sentence. What you give up for it is the spread of the cases.',
          ],
          simpler: ['Think of the marks in a class. One class average fits on a note, but you no longer know who failed and who got top marks.', null],
          ask: ['r0'],
        },
        {
          id: 'shapes',
          title: 'Three shapes, one average',
          teach: [
            'Look at three crews with eight repairs each. All three have an average of 20 days. Each dot is one case.\n\n• Bunched: 18 to 22 days.\n• Long tail: most between 10 and 16, with outliers (far from the rest) of 24 and 60.\n• Two groups: four around 10 and four around 30. Not one took about 20.',
          ],
          why: ['Three very different crews get the same number on the board. Whoever sees only that number treats them alike.'],
          simpler: [
            'Think of three walking groups that get equally far on average. In the first everyone walks together, in the second one trails far behind, the third splits into fast and slow walkers.',
          ],
          pictures: [
            {
              id: 'perf.data.average.shapes',
              alt: 'Three rows of dots with the same average of 20 days: bunched, with a long tail up to 60, and in two groups around 10 and 30.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'median',
          title: 'Average and median',
          teach: [
            'The median is the middle value when you put all cases in order; with an even number it sits halfway between the two middle ones.\n\nOutliers pull the average with them, the median much less.',
            'If average and median lie far apart, look at the cases. If they lie close, look as well: with two groups both are 20, and nobody was there.',
          ],
          why: ['One slow case of 60 days shifts the average, while the middle repair stays the same.', 'Two numbers that are equal do not prove that the cases lie close together.'],
          simpler: ['Line up eight people from short to tall. The median is the height in the middle of the line. If a giant takes the last place, the middle hardly changes.', null],
          example: {
            kind: 'worked',
            text: 'Made-up example. The crew with the long tail: 10, 11, 12, 13, 14, 16, 24 and 60 days.\n\nThe average is 20 days. The median is 13.5: halfway between the fourth and the fifth value.\n\nSay “our repairs take 20 days” and it sounds normal. Yet six of the eight were done within 16 days. The 60 deserves a question of its own: what happened there?',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear at the client: “On average it takes us 20 days.”',
      recall: [
        {
          q: 'A board shows only “average lead time 12 days”. What can you not tell for certain from that one number?',
          options: [
            'That lead time is counted in days and not in hours',
            'How long the orders took altogether, on average',
            'That the number covers more than a single order at once',
            'Whether some orders took far longer than the others',
          ],
          answer: 'Whether some orders took far longer than the others',
          why: 'The average sums the cases up. Outliers can be hidden in it; you see them only in the single cases.',
        },
        {
          q: 'Three crews each have an average of 20 days. In which crew was not one repair finished around 20 days?',
          options: [
            'The crew with four around 10 days and four around 30',
            'The crew where the repairs lie between 18 and 22 days',
            'The crew with most under 16 and one of 60 days',
            'Not in any of them, since the three averages are 20',
          ],
          answer: 'The crew with four around 10 days and four around 30',
          why: 'With two groups the average falls in a gap. The long tail has a repair of 24 days, and the bunched crew lies all around 20.',
        },
        {
          kind: 'all',
          q: 'Which observations send you to look at the single cases? Choose all the right answers from the list.',
          options: [
            'The average is 20 days and the median 13.5',
            'The board has just been laid out afresh and looks calm',
            'The average and the median are both 20 days',
            'The number is shown on the board in large figures',
            'The number drives a promise made to a client',
          ],
          answers: ['The average is 20 days and the median 13.5', 'The average and the median are both 20 days', 'The number drives a promise made to a client'],
          why: 'A gap points to outliers, equal numbers can hide two groups, and a promise to a client makes each case count. Layout and font size say nothing about the cases.',
        },
        {
          q: 'Of seven quotes, six have a short lead time and one a very long one. What does that one do to average and median?',
          options: [
            'Both shift equally, since the quote counts in both',
            'The median shifts a lot, the average much less',
            'The average shifts a lot, the median much less',
            'Neither changes, since one case is too few',
          ],
          answer: 'The average shifts a lot, the median much less',
          why: 'The average takes in the value itself, so a long quote pulls it. The median only looks at who is in the middle.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Match each description to the shape that fits it.',
          pairs: [
            ['Nearly all cases lie close together', 'Bunched'],
            ['Most are short, a few are very long', 'Long tail'],
            ['There are two kinds of work, each with its own length', 'Two groups'],
          ],
          why: 'Bunched is predictable. A long tail asks about the outliers. Two groups ask what sets them apart.',
        },
        {
          kind: 'best',
          q: 'A manager asks you to sum up “20 days on average” for him for the board. What is the best first answer?',
          options: [
            '“Sure, I will simply put 20 days, because that is the average.”',
            '“May I see the single cases, so I know what I am saying?”',
            '“I would rather take the median, which is fairer.”',
            '“Better not, an average gives a false picture.”',
          ],
          answer: '“May I see the single cases, so I know what I am saying?”',
          close: '“Sure, I will simply put 20 days, because that is the average.”',
          why: 'The single cases show whether the number covers the story. Copying it unseen can mislead, and neither summary is fair or false by itself.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the team leader says: “We tell customers a repair takes 20 days on average. That is exactly right.”',
        ask: 'What do you say?',
        model: 'The average may be right and still tell a customer little. Can you show the last eight repairs? If most are done in two weeks and one took sixty days, “20 days” is true for almost nobody. Then we had better say something else.',
        rubric: ['Grants that the average may be right', 'Asks for the single cases', 'Explains what a customer misses in one number'],
        pushback: {
          lines: ['Customers want one number, not a story with dots.', 'An average is an average, I cannot make more of it.'],
          model: 'I get that, a customer wants one number. That is exactly why I want to know whether that number is true for most customers. If I see the eight cases, I can say which number you can honestly give.',
          rubric: ['Acknowledges the wish for one number', 'Links the step to what the customer experiences', 'Asks concretely for the single cases'],
        },
      },
      sayIt: 'Explain in 60 seconds why three crews with the same average can still be very different.',
      terms: [
        { term: 'Average', def: 'All values added up and divided by the number of cases.' },
        { term: 'Median', def: 'The middle value when you put all cases in order.' },
        { term: 'Outlier', def: 'A case that lies far from the rest.' },
        { term: 'Long tail', def: 'A few cases that take much longer than most.' },
      ],
    },
    {
      id: 'perf.data.summary',
      gist: 'Pick the summary that fits the question, and check whether open cases are counted before you report.',
      title: 'Which summary fits the question?',
      pre: [
        {
          q: 'A sales manager asks: “Do we keep our promised delivery time?” Which number do you give?',
          options: [
            'The number of orders delivered to customers this month',
            'The average delivery time of this month’s orders',
            'The longest delivery time that occurred this month',
            'The share of orders delivered within the promise',
          ],
          answer: 'The share of orders delivered within the promise',
          why: 'The question is about a promise per order. So you count how many orders meet it.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three questions, three numbers',
          teach: [
            'Pick the summary to fit the question:\n• What is normal? The median, the middle value in order.\n• Do we keep our promise? The share on time.\n• How bad can it get? A percentile or the slowest cases.',
            'A percentile is the value that a set share of cases stays under or on. For the 90th percentile that is nine out of ten.',
          ],
          why: [
            'Each question looks at a different part of the dots: the middle, the line of the promise or the far end.',
            'With a percentile you see the extreme without one odd case deciding everything.',
          ],
          simpler: ['Think of your trip to work. How long does it usually take, how often are you on time, and how bad is the worst morning? Three questions, three answers.', null],
          ask: ['r0', 'c0'],
        },
        {
          id: 'open',
          title: 'What is still open',
          teach: [
            'Before you report, check whether open cases are missing. An order that has been open for 38 days is late, even though it has not been delivered.',
            'The picture shows 16 delivered orders (filled dots) and 4 that are still open (open circles). The promised time is 20 days and the median of the delivered orders is 12.\n\nOf the delivered ones, 14 were within 20 days. Three open orders are already past 20. The slowest delivered order took 46 days.',
          ],
          why: [
            'Whoever counts only finished orders leaves out the slowest ones. The picture turns out too good by itself.',
            'Without the open orders the promise looks kept more often than the customer sees it.',
          ],
          simpler: ['Say you count only the guests who left the restaurant happy. You do not count the people still at the table waiting, though they are the very problem.', null],
          pictures: [
            {
              id: 'perf.data.summary.orders',
              alt: 'Dots of delivery times: 16 delivered and 4 still open orders, with the median at 12 and promised at 20 days. The slowest is ringed.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. A parts manufacturer reports: “14 of the 16 delivered orders on time.” You look at the open orders.\n\nThree have been open for more than 20 days: 25, 31 and 38 days. They are already late. One of 16 days can still be on time.\n\nYou add: “Besides these, three open orders that are already past the promise.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'pair',
          title: 'Two numbers side by side',
          teach: [
            'One number answers one question. So put two side by side, for example the share on time and the slowest cases.',
            'With a percentage always put the number of cases: “88 percent, 14 of 16”. Why small numbers jump so much belongs to the module Variation and decisions.\n\nYou can also measure how long open work has been open. That is in Agile under flow metrics.',
          ],
          why: [
            'Each can look fine while the other misses something. Together they complete each other.',
            '88 percent of 16 orders weighs very differently from 88 percent of 1600. With the count you see that.',
          ],
          simpler: ['Think of a school report with a mark and a remark. The mark says how good, the remark what still went wrong.', null],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Our average delivery time is neatly under the promise.”',
      recall: [
        {
          kind: 'match',
          q: 'Match each manager’s question to the summary that fits it.',
          pairs: [
            ['How long does a normal order take?', 'The median'],
            ['Do we keep our promise to the customer?', 'The share on time'],
            ['How long do the unlucky ones wait?', 'A percentile or the slowest cases'],
          ],
          why: 'The middle, the promise and the far end each ask for a different summary.',
        },
        {
          q: 'A report says that 95 percent of delivered orders were on time. What do you check first?',
          options: [
            'Whether last year’s median was worked out the same way',
            'Whether the percentage can be rounded to one more decimal',
            'Whether open orders are already past the promised time',
            'Whether the board should show average delivery time now',
          ],
          answer: 'Whether open orders are already past the promised time',
          why: 'Counting only delivered orders can hide late open ones. That changes the answer at once; the other questions do not.',
        },
        {
          q: 'An order has been open for 31 days and the promise was 20 days. How do you count it?',
          options: [
            'As late, because it is already past the promise',
            'Not yet, because it counts after delivery',
            'As on time, until the customer complains about it',
            'As unknown, since its final delivery time is not known',
          ],
          answer: 'As late, because it is already past the promise',
          why: 'Nobody knows the final length, but the promise is already broken. Leaving it out makes the number too good.',
        },
        {
          kind: 'all',
          q: 'You write a weekly line on delivery times. What do you add? Choose all the right answers.',
          options: [
            'How many orders are behind the percentage',
            'Whether open orders are already past the promise',
            'The percentage with nothing else, since it reads fast',
            'How long the slowest order took this week',
            'The average, because it reassures the customer',
          ],
          answers: ['How many orders are behind the percentage', 'Whether open orders are already past the promise', 'How long the slowest order took this week'],
          why: 'The count, late open orders and the far end show what the percentage keeps quiet. Reassuring is no reason to pick a number.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A client asks: “What is a normal waiting time with us?” A few waits are extremely long. What is the best answer?',
          options: [
            '“The share on time, even though nothing was promised yet.”',
            '“The average, because the whole set counts in it.”',
            '“The longest waiting time, so no customer is let down later.”',
            '“The median; and I will put the slowest cases next to it.”',
          ],
          answer: '“The median; and I will put the slowest cases next to it.”',
          close: '“The average, because the whole set counts in it.”',
          why: 'With outliers the median says better what is normal, and the slowest cases show what else happens. The average gets pulled along.',
        },
        {
          q: 'A team leader says: “Leave the open orders out, they are not finished yet.” What do you answer?',
          options: [
            '“Fine, we count those orders once the customer has them.”',
            '“Then I will show them apart, with how many are already late.”',
            '“Then I would count them as delivered, using the date of today.”',
            '“Let us drop them and keep the percentage a bit higher.”',
          ],
          answer: '“Then I will show them apart, with how many are already late.”',
          why: 'Late open orders belong in view, apart or included. Leaving them out or inventing delivery dates makes the number unreliable.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the sales manager says: “Put the average delivery time on the weekly board, it always looks neat.”',
        ask: 'What do you say?',
        model: 'Which question do you want that number to answer? If it is about the promise of 20 days, I would show the share on time, with the count. And the open orders that are already late. Averages hide those.',
        rubric: ['Asks first which question the board must answer', 'Names the share on time with the count', 'Wants the late open orders added'],
        pushback: {
          lines: ['A percentage is hard to explain to the floor.', 'Those open orders only make it look worse.'],
          model: '“14 of 16 on time” is clear to everyone. And the open orders do not make it worse, they are already there. If you add them, the floor knows which orders deserve priority today.',
          rubric: ['Makes the percentage concrete with counts', 'Explains that the late orders already exist', 'Ties it to an action on the floor'],
        },
      },
      sayIt: 'Explain in 60 seconds which summary you pick for normal, for the promise and for the worst case.',
      terms: [
        { term: 'Percentile', def: 'The value that a set share of cases stays under or on.' },
        { term: 'Share on time', def: 'The part of the cases that met the promised time.' },
        { term: 'Open case', def: 'Work that is not finished yet, such as an order not delivered.' },
      ],
    },
    {
      id: 'perf.data.mix',
      gist: 'A total can fall while every group gets better, because more of the hard work has come in.',
      title: 'When the total tells a different story',
      pre: [
        {
          q: 'Small jobs went from 90 to 95 percent on time, large from 50 to 55. Can the total still fall?',
          options: [
            'No, unless someone miscounted the jobs',
            'No, a rise in the groups lifts the total up with it',
            'Yes, if far more of the hard jobs have come in',
            'No, unless customers set stricter demands for the jobs',
          ],
          answer: 'Yes, if far more of the hard jobs have come in',
          why: 'The total also depends on how much work each group brings. More of the hard work pulls it down.',
        },
      ],
      parts: [
        {
          id: 'paradox',
          title: 'Each group better, total worse',
          teach: [
            'An installation firm counts jobs finished on time. In month 1 and month 2 we look at small and large jobs and at the total.',
            'Small jobs: from 90 to 95 percent on time. Large jobs: from 50 to 55. Both better. Yet the total went from 82 to 71 percent.',
          ],
          why: [
            'This feels impossible. Whoever has seen it once knows it the next time in a meeting.',
            'The total alone would say: things got worse. The parts say: every kind of work got better.',
          ],
          simpler: ['Think of two teams at one club. Both win more often than last year, but the weaker team now plays far more matches. All matches together: fewer wins.', null],
          pictures: [
            { id: 'perf.data.mix.total', alt: 'Bars for month 1 and month 2: small jobs 90 and 95 percent, large 50 and 55, total 82 and 71.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'mix',
          title: 'The mix',
          teach: [
            'The explanation is in the mix: how many jobs there were of each kind. In month 1 there were 80 small jobs and 20 large jobs. In month 2 there were 40 and 60.',
            'Large jobs make the time far less often. Now that they are most of the work, they weigh more in the total.\n\nSo ask at any drop: has the work stayed the same?',
          ],
          why: ['The total is no verdict on one kind of work, but a sum of all kinds with their counts.', 'That question stops a crew being blamed for a shift in what customers ask.'],
          simpler: ['Say a cook made mostly quick dishes and now mostly stews. He is better at each kind, yet it takes longer on average, because there are more stews.', null],
          pictures: [
            { id: 'perf.data.mix.jobs', alt: 'Table of job counts per month: small jobs 80 and 40, large jobs 20 and 60.' },
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A service desk reports: tickets solved on time went from 85 to 78 percent. Simple tickets (passwords) got better. Complex tickets (software) did too. In the second month a new system arrived.',
            ask: 'What do you look up, and what do you tell the manager?',
            reveal: 'Look up the count and percentage per kind in both months. Probably there are far more complex tickets because of the new system. Say: both kinds got better, the split shifted. Show the count for each kind.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'average',
          title: 'What you may not average',
          teach: [
            'Do not simply average the percentages of groups of different size. Add up the counts on time and divide by all jobs. In month 1 that gives 82, while the average of 90 and 50 comes out at 70.',
            'Percentiles of groups cannot be averaged: the 90th percentile of everything does not follow from two separate 90th percentiles. A percentile is the value that a set share of cases stays under or on. Work it out again on all the single cases.',
          ],
          why: ['An average of percentages acts as if both groups weigh the same.', 'A percentile depends on the order of all cases together, and you do not see that in two numbers.'],
          simpler: [null, 'Ask two schools for their longest ten percent travel time. Averaging those two numbers says nothing about all pupils together. You need every travel time.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'show',
          title: 'Total, groups or both',
          teach: [
            'Choose what you show. The total alone works if the mix is steady. The groups alone if they call for different decisions. Mostly both is fairest: the total, the groups and the counts.',
            'Do not drop the counts per group: without them the reader cannot see the shift.',
          ],
          why: ['The total is what the board asks for, the parts are what the crew can steer.', 'The counts explain why the total and the parts differ.'],
          simpler: ['Think of a shopping receipt. The total alone does not say why it is higher. The lines with counts do.', null],
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear at the client: “The percentage has dropped, so the crew is doing worse.”',
      recall: [
        {
          q: 'Both kinds of work got better, yet the total fell. What is the most likely explanation to check?',
          options: [
            'The share of the hard work has gone up a great deal',
            'Both kinds have in fact quietly become worse in the end',
            'The measuring was done with a different definition',
            'The percentage of one of the groups was rounded',
          ],
          answer: 'The share of the hard work has gone up a great deal',
          why: 'If more of the work comes from the low-scoring kind, the total sinks without any kind getting worse. The others can play a part, but check the counts first.',
        },
        {
          kind: 'all',
          q: 'A manager points at a total percentage that fell. What do you ask for? Choose all the right answers.',
          options: [
            'The percentage per kind of work in both periods',
            'The number of cases per kind of work in both periods',
            'The name of the crew leader of the weakest period',
            'Whether the kinds of work are named the same in both',
            'A new target for next month’s total',
          ],
          answers: ['The percentage per kind of work in both periods', 'The number of cases per kind of work in both periods', 'Whether the kinds of work are named the same in both'],
          why: 'That shows whether the parts got better or worse and whether the mix shifted. A name or a new target does not explain the drop.',
        },
        {
          q: 'Crew A gets 90 percent of 100 jobs on time, crew B 50 percent of 20. What is the total?',
          options: [
            'It cannot be told without reading the single jobs',
            'It is 70 percent, halfway between the two percentages',
            'Close to crew B, since the smallest group weighs most',
            'Work it out from the counts; it lies close to crew A',
          ],
          answer: 'Work it out from the counts; it lies close to crew A',
          why: 'Crew A has five times as many jobs, so it weighs more. Averaging 90 and 50 acts as if they were equal in size.',
        },
        {
          q: 'A board wants one overview of the lead time of two crews together. Which number may you not simply average?',
          options: [
            'The number of days each crew worked this month',
            'The number of jobs each crew finished this month',
            'The 90th percentile of each of the two crews',
            'The number of jobs each crew still has open',
          ],
          answer: 'The 90th percentile of each of the two crews',
          why: 'Percentiles depend on all the cases together. Counts you can add up.',
        },
        {
          kind: 'match',
          q: 'Match each situation to what you do to show it fairly.',
          pairs: [
            ['The total falls while both kinds rise', 'Show the mix per kind'],
            ['Two percentages of groups of unequal size', 'Add up the counts, then divide'],
            ['Two percentiles of two crews', 'Work it out again on the single cases'],
          ],
          why: 'With a shifted mix you show the counts, percentages you do not simply add, and a percentile comes from all cases together.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'The board wants one on-time number, but the mix shifts each month. What is the best proposal?',
          options: [
            'The total by itself, since that is what the board asks',
            'The total with the groups and the counts next to it',
            'The best group, so that the mood stays good',
            'An average of the group percentages as the total',
          ],
          answer: 'The total with the groups and the counts next to it',
          close: 'The total by itself, since that is what the board asks',
          why: 'The total answers the question, the groups and counts show why it moves. An average of percentages is a wrong total.',
        },
        {
          q: 'The team leader says: “My two groups got better, so I am not lying.” The total fell. What do you say?',
          options: [
            '“True, and the mix explains the total. Show both.”',
            '“Then the count must be wrong, let us count again.”',
            '“The total counts, your groups are no better.”',
            '“Drop the total, then you have nothing to explain.”',
          ],
          answer: '“True, and the mix explains the total. Show both.”',
          why: 'Both are true. Showing only the parts or only the total leaves the reader with half a story.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the regional manager says: “On time went from 82 to 71 percent. That crew has let things slide.”',
        ask: 'What do you say?',
        model: 'Before we say that: do you have the counts per kind of job? Small jobs went from 90 to 95 percent and large from 50 to 55. Both better. There were far more large jobs. That pulls the total down, not the crew.',
        rubric: ['Asks for the counts per kind of job', 'Says that both kinds got better', 'Explains the drop by more large jobs'],
        pushback: {
          lines: ['For me the total counts, the board relies on it.', 'That sounds like an excuse for the crew.'],
          model: 'The total stays, I am not arguing with that. I would put the two kinds and the counts next to it, so the board sees that demand changed. Who needs to work harder is then a separate question.',
          rubric: ['Keeps the total in the overview', 'Adds counts and kinds', 'Separates the shift from the crew’s performance'],
        },
      },
      sayIt: 'Explain in 60 seconds how every group can get better while the total falls.',
      terms: [
        { term: 'Mix', def: 'How much of each kind of work there was in a period.' },
        { term: 'Total', def: 'All kinds of work together in one number.' },
        { term: 'Percentile', def: 'The value that a set share of cases stays under or on.' },
      ],
    },
    {
      id: 'perf.data.blindspot',
      gist: 'Put the worst cases next to the summary, and watch for a summary that changes halfway through the year.',
      title: 'What the board does not see',
      pre: [
        {
          q: 'A fault is restored within two hours on average. What does the board miss in this one number?',
          options: [
            'How many fitters worked in the crew during that month',
            'How the two hours are built up from minutes per fault',
            'Whether the number was shown in another colour this year',
            'Whether a customer ever went far longer without power',
          ],
          answer: 'Whether a customer ever went far longer without power',
          why: 'An average can look fine while one customer had a very bad day. You only see that in the single cases.',
        },
      ],
      parts: [
        {
          id: 'rare',
          title: 'Rare but serious',
          teach: [
            'A summary can be right and still leave out something important: a rare case with large consequences.',
            'Say a grid operator restores faults in 2 hours on average. Once a care home was without power for 14 hours. The average barely moves. For those residents it was a very different day.\n\nOne serious case is always looked into, whether the number is red or not.',
          ],
          why: [
            'The more ordinary cases there are, the less one heavy case shows in the average.',
            'The board decides on money and attention. If it does not see the worst, it can do nothing about it.',
          ],
          simpler: ['Think of a school where hardly anyone is late. One child who spent three hours walking there vanishes in the percentage, yet is worth a talk.', null],
          ask: ['r0'],
        },
        {
          id: 'worst',
          title: 'The worst cases next to it',
          teach: [
            'Before each report, look up the worst cases yourself and put them next to the summary: what was it, how long, and what was done?',
            'Look at the worst three, not only at the percentage. Agree who does it, or nobody will. This is a way of working from practice, not a research finding.\n\nWhat a number hides, in one sentence, belongs to the module on KPIs.',
          ],
          why: [
            'A summary is made to simplify. You put the worst cases back in on purpose.',
            'Without a name and a moment it stays a good intention that is the first to go when things get busy.',
          ],
          simpler: ['Think of a weather report. The average temperature for the week is mild, but the storm warning stands apart next to it.', null],
          example: {
            kind: 'faded',
            text: 'Made-up example. A parts manufacturer reports each month: “97 percent of orders on time, on average 1 day late.” This month a customer for a medical device waited 23 days for a part.',
            ask: 'What do you put next to the summary?',
            reveal: 'A line with the worst three: which customer, how many days late, what the cause was and what was done. For the medical device also: who has spoken to the customer. The percentage may stay, with that line under it.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'swap',
          title: 'A different summary halfway',
          teach: [
            'Look at the lead time per month. Up to June it is the average, from July the median. On the chart it says: from here: median, not average.',
            'From June to July the line drops from 14 to 9 days. The definition is the same, but from July it is worked out differently. The median, the middle value in order, often lies below the average. The drop can come from that. Ask why, and who decided it.',
          ],
          why: ['A better number from a different calculation is no improvement of the work.', 'Not every switch is dishonest. You ask for the reason before you have a verdict.'],
          simpler: ['Say you suddenly weigh yourself without shoes instead of with them. You weigh less, but you have not lost weight.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.break',
              alt: 'Line of lead time per month, with a break after June: from here median, not average. The line drops from 14 to 9 days.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'both',
          title: 'Old and new side by side',
          teach: [
            'Show both summaries for a while, on the same cases: the average and the median per month. At the break, note when and why it was switched.',
            'Ask the maker directly and calmly. If you suspect it was made to look better on purpose, go to your own project lead. How to contradict someone’s number is in the module Variation and decisions.',
          ],
          why: [
            'With both side by side the reader sees for himself how much of the gap comes from the calculation.',
            'A suspicion of intent is serious. You do not carry it into the meeting on your own.',
          ],
          simpler: ['When a unit changes on an old meter, both figures often show for a while. Everyone gets used to it and nobody can think something was hidden.', null],
          ask: ['r3', 'r4', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Since July we use the median, and look how well it is going.”',
      recall: [
        {
          q: 'Why can a report that is correct still keep a rare serious case completely out of sight?',
          options: [
            'Because rare cases are not recorded in the system',
            'Because one heavy case barely moves a summary of many',
            'Because a summary removes the serious cases by default',
            'Because the board wants percentages rather than days',
          ],
          answer: 'Because one heavy case barely moves a summary of many',
          why: 'The heavy case does count, but drowns in the mass. So you look it up separately.',
        },
        {
          q: 'A fitter mentions a customer who lost power four times in a month. The on-time percentage is fine. What do you do?',
          options: [
            'You list the customer among the worst cases in the report',
            'You wait until the percentage falls and it shows by itself',
            'You adjust the percentage so this customer counts in it',
            'You say a good percentage covers this customer easily',
          ],
          answer: 'You list the customer among the worst cases in the report',
          why: 'The case belongs next to the summary. Adjusting a percentage does not change what this customer went through, and waiting leaves them stuck.',
        },
        {
          q: 'In July the board goes from average to median and lead time drops from 14 to 9 days. What do you say?',
          options: [
            '“The median is wrong, go straight back to the average.”',
            '“Great, the crew started working much faster in July.”',
            '“The drop may come from the calculation; which orders changed?”',
            '“This is plain cheating, so I will report it to the entire board.”',
          ],
          answer: '“The drop may come from the calculation; which orders changed?”',
          why: 'All that is certain is that it is worked out differently, so ask first. A verdict on the crew or on intent cannot be backed up yet.',
        },
        {
          kind: 'all',
          q: 'You want an honest board after a change of summary. What do you put on it? Choose all the right answers.',
          options: [
            'Average and median side by side for a while',
            'A mark at the month in which it was switched',
            'The median by itself, since it is now the agreement',
            'The reason for the switch and who decided it',
            'The worst cases of the period, with the action',
          ],
          answers: [
            'Average and median side by side for a while',
            'A mark at the month in which it was switched',
            'The reason for the switch and who decided it',
            'The worst cases of the period, with the action',
          ],
          why: 'Both summaries, the break, the reason and the worst cases make the picture honest. The median by itself hides the jump.',
        },
        {
          q: 'You think a manager chose the switch on purpose to look better. Whom do you talk to first?',
          options: [
            'Nobody; you leave the board as it is',
            'The manager’s crew, to gather support',
            'The board, at the very next meeting, with the numbers at hand',
            'Your own project lead, before you claim anything',
          ],
          answer: 'Your own project lead, before you claim anything',
          why: 'A suspicion of intent goes to your project lead first. Telling others or going straight up harms someone without proof.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'You prepare a report for the board. Put the steps in the right order.',
          items: ['Collect the single cases of the period', 'Look up the worst cases among them', 'Find out the cause of each worst case', 'Put them next to the summary with cause and action'],
          why: 'Without the single cases you cannot find the worst, and without the cause you have nothing to report about them.',
        },
        {
          kind: 'best',
          q: 'The director wants to show only the new, nicer number. What is the best proposal?',
          options: [
            '“Show the old one next to it for three months, with the reason.”',
            '“Fine, the new number is clear enough, nothing more is needed here.”',
            '“Then we show the old one again, which is fairer.”',
            '“Then I simply remove the months before July.”',
          ],
          answer: '“Show the old one next to it for three months, with the reason.”',
          close: '“Fine, the new number is clear enough, nothing more is needed here.”',
          why: 'Both for a while shows what the switch did and why. Only one or the other leaves the question open.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the director says: “Since July the board shows the median. Put that in the management report too, it looks good.”',
        ask: 'What do you say?',
        model: 'That can be done, with one addition. A median often lies below an average, so the jump in July need not come from the work. I will set both down for three months, with the reason for the switch. And the worst three orders below.',
        rubric: ['Says the jump may come from the calculation', 'Proposes showing both for a while', 'Adds the worst cases'],
        pushback: {
          lines: ['The board has no time for two numbers.', 'You are suggesting that we hide something.'],
          model: 'I am not suggesting anything; the median is a sound choice. But without a word of explanation the board will think we got faster. Two numbers in one line, with the reason, takes a minute and saves a hard question later.',
          rubric: ['Accuses nobody', 'Explains the risk of misunderstanding', 'Keeps the proposal short and doable'],
        },
      },
      sayIt: 'Explain in 60 seconds what you put next to a summary and what you do when the summary changes.',
      terms: [
        { term: 'Summary', def: 'One number that replaces many cases, such as an average or median.' },
        { term: 'Break', def: 'A point in a series from which things are measured or worked out differently.' },
        { term: 'Worst cases', def: 'The few cases with the largest consequences or the longest duration.' },
      ],
    },
  ],
};
