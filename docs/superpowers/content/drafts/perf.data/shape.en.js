// perf.data (English, draft): topic D3 What one number hides, four levels: one number for many cases, which summary fits, when the total tells a different story, what senior management does not see.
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
          why: 'Perhaps one repair took 2 days and another 38: the average is still 20. So the number doesn’t tell you how long one repair takes, nor how often 20 days occurs.',
        },
      ],
      parts: [
        {
          id: 'onenumber',
          title: 'From dots to one number',
          teach: [
            'Say eight repairs each took a number of days. You can put them as dots on a line, with the days underneath. Each dot is one case: one repair. More to the right is longer. Dots that do not fit side by side are stacked; the height itself means nothing.',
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
            'Look at three crews with eight repairs each. All three have an average of 20 days: the dashed line. Each dot is one case.\n\n• Bunched: 18 to 22 days.\n• Long tail: most between 10 and 16, with outliers (far from the rest) of 24 and 60.\n• Two groups: four around 10 and four around 30. Not one took about 20.',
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
          simpler: ['Line up eight people from short to tall. The median is the height in the middle of the line. Swap the tallest for a giant: the middle stays the same, the average shoots up.', null],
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
          q: 'A board shows only “average lead time 12 days”, measured from order to delivery. Which of these things can you not get from that one number?',
          options: [
            'That lead time is counted in days and not in hours',
            'How long the orders took on average, taken together',
            'That the number covers more than a single order at once',
            'Whether some orders took far longer than the others',
          ],
          answer: 'Whether some orders took far longer than the others',
          why: 'The average sums the cases up. Outliers can be hidden in it; you see them only in the single cases. An average can even describe nobody: of 4,063 US Air Force flying personnel (1952), not one was around average on all ten body measurements.',
        },
        {
          q: 'A crew did eight repairs. They took 9, 10, 10, 11, 29, 30, 30 and 31 days; on average that is 20. A new customer asks how long his repair will take. What do you say?',
          options: [
            'About 10 or about 30 days; I will find out which of the two',
            'About 20 days, because that is the average of the repairs',
            'A bit more than 20 days, then I am on the safe side',
            'About 10 days, because half of the repairs manage that',
          ],
          answer: 'About 10 or about 30 days; I will find out which of the two',
          why: 'None of the eight took about 20 days: the average falls in the gap between two groups. Apparently there are two kinds of repair. Find out which kind the customer’s belongs to. With 10 days you are almost three weeks out in half of the cases, and a bit more than 20 is right for nobody.',
        },
        {
          kind: 'all',
          q: 'You compare how long repairs take in two teams. Team A: average 20 days, median 13. Team B: average and median both 20. What can you take from this? Select all that apply.',
          options: [
            'In team A a few long repairs probably pull the average up',
            'In team B most repairs took about 20 days',
            'In team B there can still be two groups: short and long',
            'In team A a repair of 13 days occurs most often',
            'In team B 20 lies halfway between the shortest and the longest repair',
          ],
          answers: ['In team A a few long repairs probably pull the average up', 'In team B there can still be two groups: short and long'],
          why: 'The median is the middle one when you put everything in order. A few very long jobs pull up the average, but hardly the median. If the two are equal, you still know little: four jobs of 10 days and four of 30 give 20 for both. So look at the cases themselves.',
        },
        {
          q: 'Six of your seven quotes were done quickly, one took very long. You work out the average, and the median: the middle one when you put them in order. What does that one long quote do to the two?',
          options: [
            'Both shift equally, since the quote counts in both',
            'The median shifts a lot, the average much less',
            'The average shifts a lot, the median much less',
            'Neither changes, since one quote is too few',
          ],
          answer: 'The average shifts a lot, the median much less',
          why: 'For the average you add up all the days, so one very long quote makes the sum much bigger. For the median only the order counts. Whether the longest took 30 or 300 days, the middle one stays the same.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'You line up how long every job of one kind took. Match each description of those times to the name of the shape.',
          pairs: [
            ['Nearly all cases lie close together', 'Bunched'],
            ['Most are short, a few are very long', 'Long tail'],
            ['There are two kinds of work, each with its own length', 'Two groups'],
          ],
          why: 'The shape tells you whether one number says enough. If the times are bunched, the average fits nearly every job. With a long tail, a few very long jobs pull it up. With two groups it falls in between, where there is hardly any job.',
        },
        {
          q: 'A manager says: “Put in the report for senior management that a repair takes 20 days on average.” You have seen nothing but that one number. What is the best first answer?',
          options: [
            '“Sure, I will simply put 20 days, because that is the average.”',
            '“May I first see how long the separate repairs took?”',
            '“I would rather take the middle value, which is fairer.”',
            '“Better not, an average gives a false picture.”',
          ],
          answer: '“May I first see how long the separate repairs took?”',
          why: 'Behind an average of 20 days there may be repairs of around 20 days, but also of 10 and 30. Only when you see them one by one do you know whether the number gives a fair picture. The average is not always misleading, and the middle value is not always fair.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the team leader says: “We tell customers a repair takes 20 days on average. That is exactly right.”',
        ask: 'What do you say?',
        model: 'The average may be right and still tell a customer little. Can you show me the last eight repairs? If most are done in two weeks and one took sixty days, “20 days” is true for almost nobody. Then we had better say something else.',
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
            'A percentile is a limit that a set share of the cases stays within. If the 90th percentile is 22 days, nine out of ten orders were done within 22 days.',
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
            'The picture shows 16 delivered orders (filled dots) and 4 that are still open (open circles). An open circle shows how many days the order has been open so far, so it still moves to the right. The promised time is 20 days (the solid line) and the median of the delivered orders is 12 (the dashed line).\n\nOf the delivered ones, 14 were within 20 days. Three open orders are already past 20. The slowest delivered order, ringed, took 46 days.',
          ],
          why: [
            'Whoever counts only delivered orders misses the ones that are already late. The picture turns out too good by itself.',
            'Without the open orders the promise looks kept more often than the customer sees it.',
          ],
          simpler: ['Say you count only the guests who left the restaurant happy. You do not count the people still at the table waiting, though they are the very problem.', null],
          pictures: [
            {
              id: 'perf.data.summary.orders',
              alt: 'Dots: 16 delivered orders and 4 still open, with the median at 12 and promised at 20 days. The slowest delivered order, 46 days, is ringed.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. A parts manufacturer reports: “14 of the 16 delivered orders on time.” You look at the open orders.\n\nThree have been open for more than 20 days: 25, 31 and 38 days. They are already late. One of 16 days can still be on time.\n\nCount those three as well and it is not 14 of 16 (88 percent) but 14 of 19 (74 percent).\n\nYou add: “Three open orders are late already too.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'pair',
          title: 'Two numbers side by side',
          teach: [
            'One number answers one question. So put two side by side, for example the share on time and the slowest cases.',
            'With a percentage always put the number of cases: “88 percent, 14 of 16”. Why small numbers jump so much is explained in the lesson Small numbers and league tables in the module Variation and decisions.\n\nYou can also track how long open work has been open. That is in Agile, in the lesson “Cycle time, throughput and Little’s law”.',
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
          q: 'A manager asks three questions about how long customers wait for their order. Match each question to the number that answers it.',
          pairs: [
            ['How long does a normal order take?', 'The median: the middle one of all waiting times'],
            ['Do we keep our promise to the customer?', 'The share of orders that was on time'],
            ['How long do the customers who are worst off wait?', 'The waiting time of the slowest orders'],
          ],
          why: 'The middle waiting time shows what is normal, even if a few orders take very long. A promise is kept or not, so there you count the share on time. For those who are worst off, you look at the slowest orders. A limit that 90 percent stay within (a percentile) works too.',
        },
        {
          q: 'A report says that 95 percent of delivered orders were on time. What do you check first?',
          options: [
            'Whether last year’s median was worked out the same way',
            'Whether there were more orders this month than last month',
            'Whether open orders are already past the promised time',
            'Whether the board should show average delivery time now',
          ],
          answer: 'Whether open orders are already past the promised time',
          why: 'Counting only delivered orders can hide late open ones. That changes the answer at once; the other questions do not.',
        },
        {
          q: 'At the end of the month you count how many orders were on time. The promise is 20 days. One order has been open for 31 days. “Not delivered yet,” says the planner. What do you do with it?',
          options: [
            'Count it as late, because the 20 days are over',
            'Leave it out, and count it in the month of delivery',
            'Leave it out, because the delivery time is not known yet',
            'Set it apart as unknown, and leave the percentage as it is',
          ],
          answer: 'Count it as late, because the 20 days are over',
          why: 'Nobody knows how long it will take in the end, but the promise is already broken. If you leave it out until delivery, this month looks too good, and the slowest orders are then the ones that stay out of sight longest.',
        },
        {
          kind: 'all',
          q: 'Each week you send your manager one line: the percentage of orders delivered on time. What do you add so that he is not satisfied too quickly? Select all that apply.',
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
          q: 'A team leader asks: “How long does a customer normally wait here?” A few customers waited extremely long. What is the best answer?',
          options: [
            '“The share on time, because people grasp that at once.”',
            '“The average, because the whole set counts in it.”',
            '“The slowest order, so that no customer is let down later.”',
            '“The middle waiting time, with the slowest orders next to it.”',
          ],
          answer: '“The middle waiting time, with the slowest orders next to it.”',
          close: '“The average, because the whole set counts in it.”',
          why: 'A few customers waited extremely long, and they pull the average up. The middle waiting time, the median, then says better what is normal. The slowest orders next to it show that it sometimes goes wrong. The average is a good answer when there are no outliers.',
        },
        {
          q: 'You are working out what share of the orders is on time. A team leader says: “Leave the open orders out, they are not finished yet.” What do you answer?',
          options: [
            '“Fine, we count those orders once the customer has them.”',
            '“Then I will show them apart, with how many are already late.”',
            '“Then I would count them as delivered, using the date of today.”',
            '“Fine, then I will give the number delivered, not a percentage.”',
          ],
          answer: '“Then I will show them apart, with how many are already late.”',
          why: 'If an order is still open while its promised date has passed, it is already late. Leave it out and the percentage looks better than it is. Inventing a delivery date or giving only a count hides those late orders too.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A parts manufacturer promises delivery within 20 days. Of the 16 delivered orders 14 were on time; three open orders are already late. The sales manager says: “Put the average delivery time on the weekly board, it always looks neat.”',
        ask: 'What do you say?',
        model: 'Which question do you want that number to answer? If it is about the promise of 20 days, I would show the share on time, with the count. Next to it I would put the open orders that are already late. You do not see those in the average.',
        rubric: ['Asks first which question the board must answer', 'Names the share on time with the count', 'Wants the late open orders added'],
        pushback: {
          lines: ['A percentage is hard to explain to the floor.', 'Those open orders only make it look worse.'],
          model: '“14 of 16 on time” is clear to everyone. And the open orders do not make it worse, they are already there. If you add them, the floor knows which orders deserve priority today.',
          rubric: ['Makes the percentage concrete with counts', 'Explains that the late orders already exist', 'Ties it to an action on the floor'],
        },
      },
      sayIt: 'Explain in 60 seconds which summary you pick for normal, for the promise and for the worst case.',
      terms: [
        { term: 'Percentile', def: 'A limit that a set share of the cases stays within, such as nine out of ten.' },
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
            'No, unless some jobs were counted wrongly',
            'No, as both groups pull the total up',
            'Yes, if far more large jobs have come in',
            'Yes, if far more small jobs have come in',
          ],
          answer: 'Yes, if far more large jobs have come in',
          why: 'The total also depends on how much work each group brings. More large jobs, with 55 percent on time, pull it down. More small jobs pull it up instead.',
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
          simpler: ['Think of two teams at one club. Both win more often than last year, but the weaker team now plays far more matches. Of all matches together, the club now wins a smaller share.', null],
          pictures: [
            { id: 'perf.data.mix.total', alt: 'Bars for month 1 and month 2: small jobs 90 and 95 percent, large 50 and 55, total 82 and 71.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'mix',
          title: 'The mix',
          teach: [
            'The explanation is in the mix: how many jobs there were of each kind. Both months had 100 jobs altogether.\n\n• Month 1: 80 small and 20 large. On time: 72 of 80 and 10 of 20. Total: 82 of 100.\n• Month 2: 40 small and 60 large. On time: 38 of 40 and 33 of 60. Total: 71 of 100.',
            'There were 40 more large jobs and 40 fewer small ones. A large job is late nearly half the time, a small one rarely. So the total falls, although each kind gets better.\n\nSo when a number drops, ask: has the work stayed the same?',
          ],
          why: ['The total is no verdict on one kind of work, but a sum of all kinds with their counts.', 'That question stops a crew being blamed for a shift in what customers ask.'],
          simpler: ['Say a cook made mostly quick dishes and now mostly stews. He is better at each kind, yet it takes longer on average, because there are more stews.', null],
          pictures: [
            { id: 'perf.data.mix.jobs', alt: 'Table of jobs on time. Small: 72 of 80, then 38 of 40. Large: 10 of 20, then 33 of 60. Total: 82, then 71 of 100.' },
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. A service desk reports: the share of tickets solved on time went from 85 to 78 percent. Simple tickets (passwords) got better. Complex tickets (software) did too. In the second month a new system arrived.',
            ask: 'What do you look up, and what do you tell the manager?',
            reveal: 'Look up the count and percentage per kind in both months. Probably there are far more complex tickets because of the new system. If that is right, say: both kinds got better, but there was more hard work. Show the count for each kind.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'average',
          title: 'What you may not average',
          teach: [
            'Do not simply average the percentages of groups of different size. Add up the counts on time and divide by all jobs. In month 1 that gives 82, while the average of 90 and 50 comes out at 70.',
            'Percentiles of groups cannot be averaged: the 90th percentile of everything does not follow from two separate 90th percentiles. A percentile is a limit that a set share of the cases stays within. Have it worked out again on all the single cases.',
          ],
          why: ['An average of percentages acts as if both groups weigh the same.', 'A percentile depends on the order of all cases together, and you do not see that in two numbers.'],
          simpler: [null, 'Ask two schools within how many minutes nine out of ten pupils get there. The average of those two numbers is not right for all pupils together. For that you need every travel time.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'show',
          title: 'Total, groups or both',
          teach: [
            'Choose what you show. The total alone works if the mix is steady. The groups alone if they call for different decisions. Mostly both is fairest: the total, the groups and the counts.',
            'Do not drop the counts per group: without them the reader cannot see the shift.',
          ],
          why: ['The total is what senior management asks for, the parts are what the crew can steer.', 'The counts explain why the total and the parts differ.'],
          simpler: ['Think of a shopping receipt. The total alone does not say why it is higher. The lines with counts do.', null],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear at the client: “The percentage has dropped, so the crew is doing worse.”',
      recall: [
        {
          q: 'A crew does easy and hard jobs. For both the percentage on time went up, yet the percentage over all jobs together went down. What is the most likely explanation to check?',
          options: [
            'The share of the hard work has gone up a great deal',
            'Fewer jobs were done in total than in the period before',
            'The measuring was done with a different definition',
            'The percentage of one of the groups was rounded',
          ],
          answer: 'The share of the hard work has gone up a great deal',
          why: 'If more of the work comes from the low-scoring kind, the total sinks without any kind getting worse. The others can play a part, but check the counts first. This is called Simpson’s paradox, after Edward Simpson, who described it in 1951. Others had spotted it earlier.',
        },
        {
          kind: 'all',
          q: 'A manager says: “Of all our jobs together, a smaller share was on time than last month.” There are different kinds of work. What do you ask for to understand it? Select all that apply.',
          options: [
            'The percentage per kind of work in both periods',
            'The number of cases per kind of work in both periods',
            'The total percentage for the same month last year',
            'Whether the kinds of work are named the same in both',
            'A new target for next month’s total',
          ],
          answers: ['The percentage per kind of work in both periods', 'The number of cases per kind of work in both periods', 'Whether the kinds of work are named the same in both'],
          why: 'That shows whether the parts got better or worse, whether the mix shifted and whether you compare the same kinds. Another total or a new target does not explain the drop.',
        },
        {
          q: 'Crew A gets 90 percent of 100 jobs on time, crew B 50 percent of 20. Where does the total lie?',
          options: [
            'That cannot be said without the list of jobs',
            'At 70 percent, halfway between the two percentages',
            'Closer to 50, since hard work pulls the total down',
            'Closer to 90, since crew A did most of the jobs',
          ],
          answer: 'Closer to 90, since crew A did most of the jobs',
          why: 'Crew A has five times as many jobs, so it weighs more. Averaging 90 and 50 acts as if they were equal in size.',
        },
        {
          q: 'Each crew knows within how many days 90 percent of its jobs are done. That line is called the 90th percentile. How do you work it out for two crews together?',
          options: [
            'You take the average of the two percentiles',
            'You give the crew with the most jobs more weight',
            'You work it out again on the jobs of both crews',
            'You take the higher percentile, to be on the safe side',
          ],
          answer: 'You work it out again on the jobs of both crews',
          why: 'A percentile depends on the order of all the jobs together. That order is not in two separate numbers, not even if you weigh them.',
        },
        {
          kind: 'match',
          q: 'You want to put figures about two kinds of work or two crews on the board fairly. Match each case to what you do.',
          pairs: [
            ['The total falls while both kinds rise', 'Show how much work there was of each kind'],
            ['One percentage for two groups of unequal size', 'Add up the counts, then divide'],
            ['One limit for two crews, which 90 percent of the jobs stay within', 'Put the single jobs of both crews together and calculate again'],
          ],
          why: 'If both kinds rise and the total falls, more hard work came in: show that. If one group is bigger, it must weigh more, so you work with counts. You find a limit for 90 percent (a percentile) by putting all the jobs together in order.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Senior management wants one number: what share of all jobs was on time. The share of easy and hard jobs shifts every month. What is the best proposal?',
          options: [
            'The total by itself, since that is what they ask for',
            'The total with the groups and the counts next to it',
            'The best group, so that the mood stays good',
            'An average of the group percentages as the total',
          ],
          answer: 'The total with the groups and the counts next to it',
          close: 'The total by itself, since that is what they ask for',
          why: 'The total answers the question, the groups and counts show why it moves. The total by itself is enough when the mix stays the same, but here it shifts every month. An average of percentages is a wrong total.',
        },
        {
          q: 'A team leader has two types of jobs. He says: “Of both, a bigger share was finished on time.” Yet the on-time percentage of all the work together fell. What do you say?',
          options: [
            '“Both can be true. Do you have the counts per kind?”',
            '“Then the count must be wrong, let us count again.”',
            '“The total counts, so things got worse.”',
            '“Then we leave out the total, because it gives a false picture.”',
          ],
          answer: '“Both can be true. Do you have the counts per kind?”',
          why: 'It can be true if there were more jobs of the kind that is late more often. They pull the percentage of everything together down. The counts per kind show whether that is so. If you leave out the total, nobody knows why it fell.',
        },
      ],
      situation: {
        scene: 'Made-up situation. A grid operator looks at jobs on time. Small jobs went from 90 to 95 percent, large from 50 to 55, the total from 82 to 71. The regional manager says: “71 percent. That crew has let things slide.”',
        ask: 'What do you say?',
        model: 'The total has dropped, I see that too. But small and large both got better. Maybe there were far more large jobs; those are late more often. Do you have the counts per kind? Then we know, before we say anything about the crew.',
        rubric: ['Asks for the counts per kind of job', 'Says that both kinds got better', 'Names more large jobs as a possible explanation'],
        pushback: {
          lines: ['For me the total counts, senior management goes by it.', 'That sounds like an excuse for the crew.'],
          model: 'The total stays, I am not arguing with that. I would put the two kinds and the counts next to it. Then senior management can see whether there was more hard work. How the crew is doing shows in the kinds, and both improved.',
          rubric: ['Keeps the total in the overview', 'Adds counts and kinds', 'Separates the shift from the crew’s performance'],
        },
      },
      sayIt: 'Explain in 60 seconds how every group can get better while the total falls.',
      terms: [
        { term: 'Mix', def: 'How much of each kind of work there was in a period.' },
        { term: 'Total', def: 'All cases or kinds of work together in one number.' },
      ],
    },
    {
      id: 'perf.data.blindspot',
      gist: 'Put the worst cases next to the summary, and watch for a summary that changes halfway through the year.',
      title: 'What senior management does not see',
      pre: [
        {
          q: 'Faults are restored within two hours on average. Can a customer still have been without power for a whole day?',
          options: [
            'No, the average would then be far above two hours',
            'Yes, but then the average was worked out wrong somewhere',
            'No, since a fault like that is counted as another kind',
            'Yes, one long fault disappears among many short ones',
          ],
          answer: 'Yes, one long fault disappears among many short ones',
          why: 'An average can be right while one customer had a very bad day. You only see that in the single cases.',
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
            'Senior management decides on money and attention. If they do not see the worst, they can do nothing about it.',
          ],
          simpler: ['Think of a school where hardly anyone is late. One child who spent three hours walking there vanishes in the percentage, yet is worth a talk.', null],
          ask: ['r0'],
        },
        {
          id: 'worst',
          title: 'The worst cases next to it',
          teach: [
            'Before each report, look up the worst cases yourself and put them next to the summary: what was it, how long, and what was done?',
            'Look at the worst three, not only at the percentage. Agree who does it, or nobody will. This is a way of working from practice, not a research finding.\n\nHow to say in one sentence what a number hides is in the lesson Who owns the definition? of the module Indicators that steer.',
          ],
          why: [
            'A summary is made to simplify. You put the worst cases back in on purpose.',
            'Without a name and a moment it stays a good intention that is the first to go when things get busy.',
          ],
          simpler: ['Think of a weather report. The average temperature for the week is mild, but the storm warning stands apart next to it.', null],
          example: {
            kind: 'faded',
            text: 'Made-up example. A parts manufacturer reports each month: “97 percent of orders on time.” This month a maker of medical devices got a part 23 days late.',
            ask: 'What do you put next to the summary?',
            reveal: 'A line with the worst three: which customer, how many days late, what the cause was and what was done. For this customer also: who has spoken to them? The percentage may stay, with that line under it.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'swap',
          title: 'A different summary halfway',
          teach: [
            'Look at the lead time per month. Up to June it shows the average, from July the median. The dashed line is labelled “from here: median, not average”. On a real board such a text may be missing.',
            'From June to July the number jumps from 14 to 9 days. There is a break in the series: lead time is still measured the same way, but from July it is summed up differently. The median, the middle value in order, often lies below the average. The drop can come from that. Ask why, and who decided it.',
          ],
          why: ['A better number from a different calculation is no improvement of the work.', 'Not every switch is dishonest. You ask for the reason before you have a verdict.'],
          simpler: ['Say you suddenly weigh yourself without shoes instead of with them. You weigh less, but you have not lost weight.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.break',
              alt: 'Line of lead time per month, with a break after June: from here median, not average. Around 14 days before the break, around 9 after it.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'both',
          title: 'Old and new side by side',
          teach: [
            'Show both summaries for a while, on the same cases. In the picture the whole year is worked out in two ways: the average stays around 14 days, the median around 9. The jump is gone. So the work did not get faster in July.\n\nNote when and why it was switched.',
            'Calmly ask the maker why it was switched. There can be a good reason. How to contradict someone’s number is explained in the lesson The comparison senior management makes in the module Variation and decisions.\n\nDo you think it was made to look better on purpose? Then tell only your own project lead what you saw. He follows the client’s rules. Do not dig and do not confront anyone.',
          ],
          why: [
            'With both side by side the reader sees for himself how much of the gap comes from the calculation.',
            'A suspicion of intent is serious. You do not carry it into the meeting on your own.',
          ],
          simpler: ['Think of the Dutch switch from guilders to euros. For a while the price tag showed both prices. So you could see that bread had not suddenly become cheaper.', null],
          pictures: [
            {
              id: 'perf.data.blindspot.both',
              alt: 'Two lines over twelve months: the average stays around 14 days, the median around 9. Neither jumps in July.',
            },
          ],
          ask: ['r3', 'r4', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Since July we use the median, and look how well it is going.”',
      recall: [
        {
          q: 'One customer had no power for nine days. The monthly report says: 97% of faults repaired within a day. That is correct. Why do you not see that customer in it?',
          options: [
            'Because rare cases are not recorded in the system',
            'Because one heavy case barely moves a summary of many',
            'Because a summary removes the serious cases by default',
            'Because management wants percentages rather than days',
          ],
          answer: 'Because one heavy case barely moves a summary of many',
          why: 'An average or percentage covers all cases together. One fault of a whole day among a thousand short ones hardly changes that number. So the report is correct, and still you read nothing about it. That is why you look up the worst cases separately.',
        },
        {
          q: 'Your report for senior management says that 96% of the power cuts were fixed on time. A technician tells you about a customer who lost power four times in one month. What do you do with your report?',
          options: [
            'Mention this customer in it, next to the percentage',
            'Nothing, because the four power cuts are already in the percentage',
            'From now on, work out the percentage per customer',
            'Nothing, but do call the customer yourself to apologise',
          ],
          answer: 'Mention this customer in it, next to the percentage',
          why: 'Each power cut may have been fixed neatly on time, and still this customer was in the dark four times. No percentage shows you that, not even a different one. So put the worst cases next to it. Calling is kind, but then management still doesn’t know.',
        },
        {
          q: 'The board always showed the average lead time. From July it shows the median: the middle one when you put all jobs in order. The number drops from 14 to 9 days. What do you say?',
          options: [
            '“The median is wrong, go straight back to the average.”',
            '“Great, the crew started working much faster in July.”',
            '“That may come from the calculation. What was the average in July?”',
            '“This is plain cheating, so I will report it to senior management.”',
          ],
          answer: '“That may come from the calculation. What was the average in July?”',
          why: 'In July it was worked out differently. A few very long jobs pull an average up, but hardly a median. With July’s average next to it you see whether the work really got faster. It is too early for a compliment or an accusation.',
        },
        {
          kind: 'all',
          q: 'The board used to show the average delivery time. From this month it shows the median, the middle value. What do you put with it to keep it honest? Select all that apply.',
          options: [
            'Average and median side by side for a while',
            'A mark at the month in which it was switched',
            'The median by itself, since it is now the agreement',
            'The reason for the switch and who decided it',
            'A line that starts in the month of the switch',
          ],
          answers: [
            'Average and median side by side for a while',
            'A mark at the month in which it was switched',
            'The reason for the switch and who decided it',
          ],
          why: 'Both summaries, the mark and the reason show where the jump comes from. Without the old months, or with one summary, nobody can see that.',
        },
        {
          q: 'A manager at the client had the average on the board replaced by the median, which makes his delivery time look shorter. You suspect he did it on purpose. Whom do you tell?',
          options: [
            'Nobody; you leave the wall board as it is',
            'The manager’s crew, to gather support',
            'Senior management, at the very next meeting they have',
            'Your own project lead, who decides what happens next',
          ],
          answer: 'Your own project lead, who decides what happens next',
          why: 'You have a suspicion, not proof. If you tell others or go to senior management, you may harm someone who did nothing wrong. If you keep silent, nobody looks into it. Your project lead knows the agreements with the client and can have it checked properly.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'The monthly report for senior management only says what share of the orders was on time. You also want to show where things really went wrong. Put the steps in the right order.',
          items: ['Collect all the single orders of that month', 'Look up the worst cases among them', 'Find out the cause of each worst case', 'Put them next to the percentage with cause and action'],
          why: 'A percentage does not show single orders, so you collect those first. From them you pick the worst, and only then do you know whose cause to look into. Without a cause senior management can do nothing with it. That is why the report comes last.',
        },
        {
          kind: 'best',
          q: 'Since July delivery time has been worked out differently, which makes it look shorter. From now on the director wants to show only the new number. What is the best proposal?',
          options: [
            '“Show the old one next to it for three months, with the reason.”',
            '“Fine, the new number is clear enough, nothing more is needed here.”',
            '“Then we show the old one again, which is fairer.”',
            '“Then I simply remove the months before July.”',
          ],
          answer: '“Show the old one next to it for three months, with the reason.”',
          close: '“Fine, the new number is clear enough, nothing more is needed here.”',
          why: 'Both for a while shows what the switch did and why. The new number alone is enough once everyone knows about the switch. Until then the nicer number looks like an improvement, while only the counting has changed.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the lead time on the wall board dropped in July from 14 to 9 days. The director says: “Since July we show the median. Put that in the management report too, it looks good.”',
        ask: 'What do you say?',
        model: 'That can be done, with one addition. A median often lies below an average, so the jump in July need not come from the work. I will set both down for three months, with the reason for the switch. And the worst three orders below.',
        rubric: ['Says the jump may come from the calculation', 'Proposes showing both for a while', 'Adds the worst cases'],
        pushback: {
          lines: ['Senior management has no time for two numbers.', 'You are suggesting that we hide something.'],
          model: 'I am not suggesting anything; the median is a sound choice. But without a word of explanation they will think we got faster. Two numbers in one line, with the reason, takes a minute and saves a hard question later.',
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
