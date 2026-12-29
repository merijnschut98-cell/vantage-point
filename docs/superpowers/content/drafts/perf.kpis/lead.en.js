// perf.kpis (English, draft): topic K2 Leading and lagging, four levels: from input to outcome, finding a leading number, does it really predict, activity is not yet a predictor.
export default {
  lessons: [
    {
      id: 'perf.kpis.chain',
      gist: 'A chain of input, activity, output and outcome; leading and lagging are a position in that chain.',
      title: 'From input to outcome',
      pre: [
        {
          q: 'A grid operator reports: “This month our technicians worked on cables at customers’ homes 40 times.” Where in the chain from input to outcome does that number sit?',
          options: ['Input, because it is work the crews put in', 'Output, because it is something you can count afterwards', 'Activity, because it counts what the crews do in the field', 'Outcome, because that work is what the customers asked for'],
          answer: 'Activity, because it counts what the crews do in the field',
          why: 'Working on cables is what people do. Output is what comes out, such as a connection that is live, and outcome is the effect for the customer.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Four words in a chain',
          teach: [
            'A grid operator wants customers to get a connection quickly. Between effort and effect there are four steps. Input is what you put in: crews that are scheduled and materials. Activity is what people do: carrying out jobs. Output is what comes out: connections that are live. Outcome is the effect for the customer: customers who are satisfied.',
            'A parts manufacturer has the same chain. Input: raw material and a press line that is booked. Activity: the press runs. Output: good parts, ready to ship. Outcome: the customer gets the order on time and orders again. A full shipping hall is not yet a satisfied customer.',
          ],
          why: [
            'A chain shows where a number sits in the work. Then you know what the number does and does not tell you.',
            'You can largely make output yourself, but outcome also depends on what the customer experiences. That is why the first can be good while the second disappoints.',
          ],
          simpler: [
            'Think of cooking for guests. The groceries are the input, the cooking is the activity and the laid table with food is the output. Whether the guests liked it and come back is the outcome.',
            'Think of a baker who bakes a lot of bread. The bread in the shop is the output. Whether people buy it and come back is the outcome. A full shelf does not yet say the customer is happy.',
          ],
          pictures: [
            {
              id: 'perf.kpis.chain',
              alt: 'Table with the four steps from top to bottom: input, activity, output, outcome, each with an example from a grid operator and a parts manufacturer.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'place',
          title: 'Leading or lagging is a place',
          teach: [
            'Leading and lagging are not properties of a number, but a place in the chain. A number leads the number after it and lags the number before it. “Jobs done” leads “connections live”, but lags “crews scheduled”.',
            'That is why people sometimes argue about what is leading. It depends on the number you compare with. So ask of every number: leading for which result? For the result the team wants to improve, you look for a number earlier in the chain.',
          ],
          why: [
            'A number gets its role only from what stands before and after it. On its own it is not leading or lagging.',
            'Without a result to point at, two people talk past each other. One calls a number leading, the other lagging, and both are right.',
          ],
          simpler: [
            'Think of a train with carriages. Each carriage runs behind the one in front and ahead of the one behind. Whether it is at the front or the back depends on which carriage you compare it with.',
            'Think of a queue at the checkout. You stand ahead of the person behind you and behind the person in front. Say “I am ahead”, and the question is at once: ahead of whom?',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'story',
          title: 'An example from start to end',
          teach: [
            'Lay out the chain and walk it from input to outcome. Where one number is in order and the next is not, the problem sits between those two. That way the chain points you to the place, instead of you guessing at the end result.',
          ],
          why: [
            'A weak link shows the number before it as good and the number after it as poor. The step between them is where you go and look at the work.',
          ],
          simpler: [
            'Think of a water pipe at home that runs dry. You walk along the pipe and look where the water is still there and where it is gone. Just before the place where it stops, the leak sits.',
          ],
          example: {
            kind: 'worked',
            text: 'You are a junior Lean consultant at a grid operator. The regional manager wants “satisfied customers”. With the planner you lay the chain side by side.\n\nInput: the crews are scheduled, 100% of the week. Activity: the jobs are carried out, 38 of the 40 planned. Output: connections live, but only 22 of the 38. Outcome: customer satisfaction drops.\n\nThe first kink is between job done and connection live: the meter is fitted only weeks after the job. Scheduling more crews would have solved nothing.',
          },
          ask: ['r2', 'r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “That number lags, so we cannot do anything with it.” But lagging compared with what?',
      recall: [
        {
          q: 'A parts manufacturer counts every day how many good parts are ready to ship. Where in the chain from input to outcome does that number sit?',
          options: ['Input, the raw material that is ready', 'Activity, the press that runs', 'Output, what the line has produced', 'Outcome, the customer who orders again'],
          answer: 'Output, what the line has produced',
          why: 'Good parts are what the work produces. Outcome is what the customer experiences with them, and you do not see that in the shipping hall.',
        },
        {
          kind: 'best',
          q: 'A team leader calls “jobs done” leading, the manager calls it lagging. What is the best reaction?',
          options: [
            'The manager is right: a job that is done has happened and so lags',
            'The team leader is right: the job is not yet finished for the customer and so leads',
            'The word does not matter, as long as the team looks at the number',
            'Ask which result they mean: measured against connections live, it leads',
          ],
          answer: 'Ask which result they mean: measured against connections live, it leads',
          close: 'The manager is right: a job that is done has happened and so lags',
          why: 'Both are right for a different result. Asking which result is meant takes the quarrel away. The manager is right only against crews scheduled, and nobody steers on that. That something has already happened does not make it lagging.',
        },
        {
          q: 'All crews are scheduled and the jobs are being carried out, but few connections go live. Where do you look first?',
          options: ['At the scheduling, because the chain and so the problem start there', 'At the step between jobs done and connections that go live', 'At customer satisfaction, because that is the end result that matters', 'At the number of crews, because capacity depends on that'],
          answer: 'At the step between jobs done and connections that go live',
          why: 'The number before the kink is in order and the number after it is not, so the problem sits between them. More crews do not help if the job itself does not lead to a connection.',
        },
        {
          q: 'A factory has its warehouse full of good parts ready, and yet the customer is unhappy with the deliveries. Which explanation fits best?',
          options: ['Output is good, but delivery time and quality on arrival matter to the buyer too', 'The activity is too low, because too little was produced for the demand', 'The input is wrong, because the raw material was too cheap to be good', 'The outcome has already been measured and so can no longer be changed by the work'],
          answer: 'Output is good, but delivery time and quality on arrival matter to the buyer too',
          why: 'Good parts in the warehouse are output. The outcome arises at the customer: if the order arrives late or damaged, it disappoints. Too little activity does not fit a full warehouse.',
        },
      ],
      practice: [
        {
          q: 'Match each step of the chain to the example from a grid operator.',
          kind: 'match',
          pairs: [
            ['Input', 'Crews and materials that are scheduled'],
            ['Activity', 'Jobs that have been carried out'],
            ['Output', 'Connections that are live'],
            ['Outcome', 'Customers who are satisfied'],
          ],
          why: 'From left to right: what you put in, what people do, what comes out and what the customer notices of it.',
        },
        {
          q: 'These numbers of a grid operator follow each other in the work. Put them in the order in which they happen, from first to last.',
          kind: 'order',
          items: ['Crews scheduled', 'Jobs done', 'Connections live', 'Customers satisfied'],
          why: 'First crews are scheduled, then they do jobs, that brings connections into use and only then can a customer be satisfied. Each number leads the number after it.',
        },
        {
          q: 'Which of these numbers of a factory are output? Select the correct answers.',
          kind: 'all',
          options: [
            'Raw material in stock',
            'Good parts ready to ship',
            'Hours the press has run',
            'Orders that are ready to leave',
            'Customers who order again',
          ],
          answers: [
            'Good parts ready to ship',
            'Orders that are ready to leave',
          ],
          why: 'Output is what the line produces. Raw material is input, running hours are activity and customers who come back are outcome.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer. The plant manager says the core problem is customer satisfaction and wants “more press hours”. The team mostly measures press hours and good parts per day.',
        ask: 'What do you do with the plant manager and the team?',
        model: 'I would put the chain on one A4 sheet with the team: input, activity, output, outcome. Then we look where the numbers fall out of step. If press hours are high and good parts are fine, but the customer complains about late deliveries, the problem sits after the output. More press hours does not solve that.',
        rubric: [
          'Puts the chain on paper with the four words',
          'Looks for where one number is in order and the next is not',
          'Draws no conclusion about more press hours before that place is known',
        ],
        pushback: {
          lines: [
            '“Customer satisfaction is dropping, so we have to produce more. You do not need a diagram for that.”',
            '“Press hours is the one number I get every day. That is what I steer on.”',
          ],
          model: '“That is right, and those numbers stay. I only want to see whether more press hours reaches the customer. If I lay the chain next to the numbers, we see in an hour where it kinks. Without that place you may order extra hours that solve nothing.”',
          rubric: [
            'Acknowledges that the press hours stay',
            'Explains why the place of the kink is needed first',
            'Proposes a short step, such as an hour with the chain',
          ],
        },
      },
      sayIt: 'Explain to a planner in 60 seconds the four steps from input to outcome, with an example from their own work.',
      terms: [
        { term: 'Input', def: 'What you put into the work, such as scheduled crews and materials.' },
        { term: 'Activity', def: 'What people do with that input, such as carrying out jobs.' },
        { term: 'Output', def: 'What the work produces, such as connections that are live.' },
        { term: 'Outcome', def: 'The effect for the customer or the organisation, such as satisfied customers.' },
      ],
    },
    {
      id: 'perf.kpis.findlead',
      gist: 'Work back from the result, choose a number earlier in the chain that the team can move this week, and write it down.',
      title: 'Finding a leading number',
      pre: [
        {
          q: 'A grid operator wants fewer complaints about postponed jobs. Which number can a crew best follow every week as a leading number?',
          options: ['Number of complaints about postponed jobs, counted per month by customer service', 'Share of jobs with materials ready two days before the start', 'Customer satisfaction with the connection, measured per quarter', 'Jobs postponed last month, from the monthly report'],
          answer: 'Share of jobs with materials ready two days before the start',
          why: 'Missing material leads to postponed jobs later, and the crew can influence it this week. The other three are results after the fact.',
        },
      ],
      parts: [
        {
          id: 'sort',
          title: 'Sorting a list',
          teach: [
            'A factory has a list of ten numbers. First put them in the chain: input, activity, output, outcome. That is sorting, not judging. You often see that most numbers sit around the activity and the output, and that little stands before the place where the problem arises.',
            'Example for a press line: raw material ordered in time is input, presses run is activity, good parts ready is output, order delivered on time is outcome. A leading number for delivery you look for to the left of delivery.',
          ],
          why: [
            'Only when the numbers are in a row do you see which ones are missing. A list without an order hides that.',
            'What stands further left you can steer earlier. What stands further right only measures what has already happened.',
          ],
          simpler: [
            'Think of a pile of shopping that you put on the shelf at home. First you sort it by kind, then you see what is missing. Sorting numbers works the same way: first you see what is there.',
            'Think of a river. What happens upstream you can still adjust, what lies downstream is already past. The further left you look, the earlier you can step in.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'back',
          title: 'Working back from the result',
          teach: [
            'Working back starts with the result that lags, such as late deliveries. Ask: what has to go right earlier in the work before this happens? Name a few. For deliveries: material ready, presses that do not stand still, a schedule that is right. Each answer is a candidate for a leading number.',
            'Three candidates you often meet. Material ready two days before the start. Preventive maintenance done on time: planned maintenance before something breaks. The age of the open backlog: how long requests have been waiting. Whether they work for you, you test later; first you collect candidates.',
          ],
          why: [
            'The question “what must go right earlier” forces you to look at the cause instead of at one more end number.',
            'A candidate is not yet proof. By collecting more than one, you can choose the best later.',
          ],
          simpler: [
            'Think of a flat bicycle tyre. You do not ask how flat the tyre is, but what went wrong earlier: a sharp stone, a poor valve, too little air. Each answer is something to check.',
            'Think of a doctor looking at a fever. The temperature is the result. The doctor looks for what happened earlier: an infection, a wound. That is how you look for what happens earlier in the work.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'week',
          title: 'What the team can move',
          teach: [
            'A good leading number is influenceable: the team can move it this week. Test each candidate: can we do something about this this week? The planner can raise the share of jobs with material ready this week. Customer satisfaction per quarter, no.',
            'Reading the number stays simple. A crew plans 20 jobs. For 15 the material is ready two days before: that is 75%. Compare this with the week before. Has it risen, stayed level or fallen? You do no more arithmetic; it is about the direction and the reason.',
          ],
          why: [
            'A number a team cannot move is a reporting number. It gives no action this week.',
            'A simple share can be followed by everyone, on a board or a phone. Whoever makes the sum complicated gets a discussion about the sum instead of about the work.',
          ],
          simpler: [
            'Think of a thermostat. You can turn the heating up yourself, but not the weather. A number you can only watch does not help; a number you can steer does.',
            'Think of keeping track of your steps on a watch. You look whether it is more or less than yesterday, not at a formula. You read a leading number the same way: up, level or down.',
          ],
          ask: ['r2', 'r3', 'c2'],
        },
        {
          id: 'write',
          title: 'Writing down a leading number',
          teach: [
            'Write the chosen number down in four lines: what it leads, what counts, over which period and who owns it. Example: for delivery reliability, the share of orders released with the material present, per week, owner the planner.',
            'Only then do you ask: what do we do when it drops? The number should come with an action, such as chasing the material. Without an action it is just a number. The KPI card comes later in this module.',
          ],
          why: [
            'Without written rules, two people measure the same number differently. An owner makes sure someone looks at it.',
            'A number that leads to nothing is no longer looked at after a few weeks. The action turns a figure into a steering number.',
          ],
          simpler: [
            'Think of a shopping list you hand to others. If it says “something nice”, everyone comes back with something different. If it says “a pack of coffee”, everyone knows what to fetch.',
            'Think of a smoke alarm. The alarm is only useful if someone knows what to do when it goes off. So a number needs an agreed first step.',
          ],
          example: {
            kind: 'worked',
            text: 'You are a junior Lean consultant at a parts manufacturer. Delivery reliability is 88%, target 95%. With the planner you work back: late orders often had material that arrived late.\n\nCandidate: the share of orders released with the material present. You write down: what it leads, delivery reliability. What counts, per week, orders released with the material present divided by all released orders. Owner: the planner. Action on a drop: reorder the material and call the supplier.\n\nThe team can see this already this week.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear in projects: “We already measure the outcome every month. What can we see earlier?”',
      recall: [
        {
          q: 'A plant delivers late when the press stops. The maintenance manager calls “press breakdown hours per month” leading for delivery reliability and wants the crew to steer on it. What do you say?',
          options: ['No, breakdown hours are a result of the press and so not leading', 'Yes, and because it leads, it is straight away a good steering number', 'It leads delivery, but itself follows maintenance; look one step earlier', 'No, because a leading number must be an input, and this is not one'],
          answer: 'It leads delivery, but itself follows maintenance; look one step earlier',
          why: 'Breakdowns come before the late delivery, so for delivery they lead. But they themselves follow maintenance that was missed, and the crew cannot push them down this week. Preventive maintenance on time sits one step earlier and can be steered. A leading number need not be an input.',
        },
        {
          q: 'Late deliveries are your result. Which question helps first to find a leading number?',
          options: ['Who delivered the most orders late last month?', 'How can we measure delivery reliability more often than monthly?', 'Which number is highest on the director’s dashboard?', 'What must go right earlier before an order is ready on time?'],
          answer: 'What must go right earlier before an order is ready on time?',
          why: 'Working back from the result gives candidates that sit earlier in the chain. The other questions stay with the result itself or with someone to blame.',
        },
        {
          q: 'A crew plans 20 jobs per week. For 15 the material is ready two days before the start. What share is that, in percent?',
          number: 75,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the jobs with material ready by the jobs planned.',
          why: '15 divided by 20 is 0.75, so 75%. Compare that with last week to see whether it rises.',
        },
        {
          kind: 'best',
          q: 'A crew wants a leading number for the lead time of its jobs, one it can move this week. Which fits best?',
          options: [
            'Jobs that start on the planned day, looked at in a monthly report',
            'Customer complaints about postponed jobs, counted per quarter',
            'The age of open jobs, looked at on the board every Monday',
            'Revenue per month from the jobs that were completed',
          ],
          answer: 'The age of open jobs, looked at on the board every Monday',
          close: 'Jobs that start on the planned day, looked at in a monthly report',
          why: 'Both sit before the lead time. The crew sees the age of open jobs every week and can lower it this week. Starting on the planned day is a good number too, but in a monthly report it comes too late to adjust this week; looked at weekly it would do just as well.',
        },
        {
          q: 'You write down a leading number. Which description is usable for the team?',
          options: ['Share of jobs with all material ready before the start, per week, owner the planner', 'A score for how well jobs are prepared, given by the planner at their own discretion', 'How well the material is available, as the team experiences it at the end of the week', 'The crew’s satisfaction with the planning, asked briefly on Friday'],
          answer: 'Share of jobs with all material ready before the start, per week, owner the planner',
          why: 'It says what counts, over which period and who owns it. The other descriptions leave room for a personal judgement, so two people measure differently.',
        },
      ],
      practice: [
        {
          q: 'These numbers of a press line follow each other in the work. Put them in the order in which they happen, from first to last.',
          kind: 'order',
          items: ['Raw material ordered in time', 'Presses run', 'Good parts ready', 'Order delivered on time'],
          why: 'Without raw material the presses do not run, running gives good parts and only then can the order leave on time. So each number leads the next.',
        },
        {
          q: 'Match each result to a leading number that fits it.',
          kind: 'match',
          pairs: [
            ['Breakdown hours of the press', 'Maintenance rounds done on time'],
            ['Delivery reliability', 'Orders released with the material present'],
            ['Lead time of a connection', 'Age of the oldest open requests'],
            ['Complaints about postponed jobs', 'Jobs that start on the planned day'],
          ],
          why: 'Each leading number sits earlier in the chain than its result and can be influenced by the team this week.',
        },
        {
          q: 'What must a leading number for a team satisfy? Select the correct answers.',
          kind: 'all',
          options: [
            'The team has reported it in the annual report for years',
            'The team can move it this week',
            'It comes from a quarterly report of the directors',
            'It sits earlier in the chain than the result',
            'The team looks at its development weekly',
          ],
          answers: [
            'The team can move it this week',
            'It sits earlier in the chain than the result',
            'The team looks at its development weekly',
          ],
          why: 'A leading number sits earlier in the chain, can be moved and is looked at. Whether it has been in a report for years says nothing about that.',
        },
        {
          q: 'Put the steps for finding and writing down a leading number in the right order.',
          kind: 'order',
          items: ['Name the result it should lead', 'Choose a candidate the team can move', 'Write down what counts and over which period', 'Name an owner and an action on a drop'],
          why: 'First the result, then the candidate, then the description and finally who looks at it and what happens.',
        },
      ],
      situation: {
        scene: 'You are at a grid operator. Every month the team sees that the lead time of new connections is too long. The team leader asks: “What can we see earlier?”',
        ask: 'What do you do, in which steps?',
        model: 'I work back from the lead time with the team: which step must go right earlier? That gives, for example, the age of open requests and the share of jobs with material ready. From those I choose the number the crew can move this week, I write down what counts and who owns it, and I agree a first action on a drop.',
        rubric: [
          'Starts with the result and asks what must go right earlier',
          'Chooses a number the team can move this week',
          'Writes down what counts, who owns it and which action follows',
        ],
        pushback: {
          lines: [
            '“We already have enough numbers. Why one more?”',
            '“How do we know this number really has something to do with the lead time?”',
          ],
          model: '“It is a candidate, not a certainty. That is why we start with one number and a test over a few weeks. And we take off a number nobody acts on, so the total stays the same.”',
          rubric: [
            'Acknowledges that it is still a candidate',
            'Proposes a test over a number of weeks',
            'Keeps the number of numbers limited',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds how you get from a result that lags to a leading number their team can move this week.',
      terms: [
        { term: 'Working back', def: 'Starting from the result and asking what must go right earlier in the work, to find candidates for a leading number.' },
        { term: 'Influenceable', def: 'A number the team itself can move this week.' },
        { term: 'Backlog', def: 'The work that has been requested and is not yet done; its age says how long something waits.' },
      ],
    },
    {
      id: 'perf.kpis.predict',
      gist: 'Keep a leading number only if it is in the team’s hands and really moves the result; test that with two lines and a delay.',
      title: 'Does it really predict?',
      pre: [
        {
          q: 'A planner proposes the number of planning meetings held as a leading number for delivery reliability. The crew fully controls that number. What is the biggest risk?',
          options: ['The count can go up while delivery reliability does not move at all', 'The meetings cost the crew more time than the number gives back', 'The number is hard to count, because meetings are often not recorded', 'The number measures the result too late to still adjust on it'],
          answer: 'The count can go up while delivery reliability does not move at all',
          why: 'What a team can easily move often predicts little. Holding meetings is an activity that can rise without any effect on delivery. Time and recording can be fixed; a number that predicts nothing cannot.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two requirements for a leading number',
          teach: [
            'A leading number must meet two requirements. It is in the team’s hands: they can move it this week. And it is predictive: if it rises, the result follows later. Miss one, and you are left with a board number.',
            'The two requirements pull against each other. What a team can easily move, such as the number of meetings held, often predicts little. What predicts a lot, such as a supplier’s delivery reliability, is not in the team’s hands. So choose the number that sits as close to the result as possible while the team can still move it itself.',
          ],
          why: [
            'A number the team cannot move gives no action. A number that does not move the result gives actions that do nothing.',
            'What is easy to achieve gets achieved. That is why a number that is always green seldom says anything about the result.',
          ],
          simpler: [
            'Think of a steering wheel and an engine. You can move the wheel yourself, but it says nothing about how fast you go. The engine decides the speed, but you do not always have it in hand. You look for both.',
            'Think of the number of pens on your desk. You can easily raise it, but your work does not get better. What is easy to change does not yet predict anything.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'lines',
          title: 'Two lines side by side',
          teach: [
            'Whether a number really predicts, you test with data that already exists. Put the leading number and the result per week in one chart, one under the other, over at least a quarter. Look: when one line goes up, does the other follow? You calculate nothing, you read.',
            'Read carefully and look at all the weeks, also those in which it went badly. If two lines move together, that is a pointer and not proof: a third cause can drive both. Ask the crew why it would work. If there is no story behind it, you stay sceptical.',
          ],
          why: [
            'The team already has the data, so the test costs no new study. Two lines one under the other can be read in a minute.',
            'Moving together is not the same as cause. A story about how it works turns coincidence into an explanation you can test.',
          ],
          simpler: [
            'Think of ice cream sales and sunburn. Both rise in summer, but the ice cream does not cause the sunburn. The sun stands behind both. That is how a third cause can make two lines run together.',
            'Think of two walkers going the same way. That does not mean one follows the other. You need to know why: do they know each other, or do they happen to take the same route?',
          ],
          pictures: [
            {
              id: 'perf.kpis.twolines',
              alt: 'Two weekly lines one under the other: the leading number rises first, the result rises a few weeks later in the same shape.',
            },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'delay',
          title: 'The delay',
          teach: [
            'A leading number does not work through at once. Material that is ready on time this week gives better deliveries only after two to three weeks, because the orders still have to go through the factory. In your mind, shift the line by those weeks: does it then match the result? That is how you test the expected delay between two lines.',
            'Estimate the delay first from the process, not from the chart. If you look only in the chart, you will always find a shift that fits, also by chance. Say beforehand: I expect three weeks, and test that.',
          ],
          why: [
            'An order needs time to run through the work. Whoever compares the same week looks at the wrong moment.',
            'Whoever searches until something fits will always find something. An expectation written down beforehand can also prove wrong, and that makes the test fair.',
          ],
          simpler: [
            'Think of sowing a garden. You see the plants only weeks later. Whoever looks at the soil the next day and sees nothing wrongly concludes that sowing does not work.',
            'Think of a bus arriving in a village. You do not look at last week’s arrival time, but at the departure then plus the travel time. The travel time is the delay here.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'apart',
          title: 'Lines that do not agree',
          teach: [
            'If the lines do not move together, look for the reason before you drop the number. Three known reasons: the delay is much longer than your data. Two causes work at once, the supplier gets worse while the team improves. Or the result stays green because there is a buffer, such as stock.',
            'Then choose deliberately: keep the number and extend the test, adjust the description, or drop it and say why. A number that predicts nothing does not stay just because it once looked good.',
          ],
          why: [
            'A line that does not move along does not always say the number does nothing. First rule out what disturbs the test.',
            'A number that stays without a reason costs the team attention and gives false certainty. A decision with a reason you can revisit later.',
          ],
          simpler: [
            'Think of a heating that is on while the house stays cold. Maybe a window is open or the house is very big. You do not remove the heating before you have checked that.',
            'Think of a plant that gets water but does not grow. Is it the water, the light or the pot? First find the reason, then decide whether to keep the watering.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a grid operator. For twelve weeks the crews have followed the share of jobs with material ready two days before the start. It rose from 60% to 85%. The lead time of connections, on average ten weeks, stayed the same. The team leader wants to drop the number.',
            ask: 'What do you investigate first, and what do you advise?',
            reveal: 'First the delay: a connection takes ten weeks on average, so after twelve weeks only the first weeks of the improvement can have worked through. That is too short for a verdict. Then a second cause: if a connection mainly waits for a permit or grid capacity, material helps little.\n\nAdvice: keep the number, fix a test after twenty weeks, and find out which step really determines the lead time. Dropping it is still possible afterwards.',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'What you hear in projects: “The number is green, but the outcome does not move. Why do we keep it?”',
      recall: [
        {
          kind: 'best',
          q: 'A crew looks for a leading number for delivery reliability. Candidate one: the number of meetings held, which the crew controls itself. Candidate two: the share of orders released with material present, steered by planner and purchasing together. Which is the best choice?',
          options: [
            'The number of meetings held, because the crew has it fully in its own hands',
            'Both in one combined number, so the crew does not have to miss an angle',
            'The share of orders with material present, though it is steered jointly',
            'Neither, because leading numbers are too uncertain to steer a crew on',
          ],
          answer: 'The share of orders with material present, though it is steered jointly',
          close: 'The number of meetings held, because the crew has it fully in its own hands',
          why: 'The material number really moves delivery, and steering together can be arranged. The meetings number is easy, but can rise without effect; it wins only if it is proven that meetings improve delivery.',
        },
        {
          q: 'A weekly chart over twelve weeks shows the leading number and delivery reliability rising together. The team leader says: “So it works.” What do you say?',
          options: ['It is proven, because both lines have been rising together for twelve weeks', 'It is a pointer, not proof; I ask why it would work and wait for more weeks', 'It is coincidence, because twelve weeks is too few to read anything from a chart', 'It says nothing, because with a chart of two lines you cannot show a cause'],
          answer: 'It is a pointer, not proof; I ask why it would work and wait for more weeks',
          why: 'Moving together is a pointer, not proof, and an explanation makes it testable. Calling it coincidence or rejecting everything goes too far.',
        },
        {
          q: 'The lead time of a connection is ten weeks on average. For six weeks you have followed a leading number that improves, but the lead time stayed the same. What do you conclude?',
          options: ['The number does not predict and can come off the board, because the result has not changed', 'The result is measured wrongly, because after six weeks something should already show', 'The number is too slow; choose one that moves along in the same week', 'It is too early: the delay is longer than the six weeks you have followed'],
          answer: 'It is too early: the delay is longer than the six weeks you have followed',
          why: 'With an expected delay of ten weeks, six weeks can show nothing. Dropping the number now removes a number that may work. A number that moves in the same week usually sits too close to the result to still adjust.',
        },
        {
          kind: 'best',
          q: 'The leading number has been rising for twenty weeks, delivery reliability stays at 95%, the target. The director asks whether the number can go. What is the best answer?',
          options: [
            'Drop it, because the result is already on target and the number costs attention',
            'First check whether a buffer, such as stock, keeps the result green',
            'Raise the target, so the number says something again',
            'Leave it without looking into it, because a green number needs no attention',
          ],
          answer: 'First check whether a buffer, such as stock, keeps the result green',
          close: 'Drop it, because the result is already on target and the number costs attention',
          why: 'A buffer can hide the result until the stock is gone; then the leading number warns. Dropping is fine if there is no buffer and the number never showed anything.',
        },
        {
          q: 'Your team improves the leading number, but at the same time a supplier gets worse. The result line stays flat. Which explanation fits best?',
          options: ['Two causes work at once and cancel each other out', 'The number does not work and should come off', 'The team now counts the number differently, so it looks better', 'The result is measured too coarsely to show anything'],
          answer: 'Two causes work at once and cancel each other out',
          why: 'The team improves, the supplier gets worse and the net effect is flat. So the number need not be failing. First take the second cause into account, before you doubt the number or the measurement.',
        },
      ],
      practice: [
        {
          q: 'A leading number has to really predict the result, and the team has to be able to move it. What is the case for each number?',
          kind: 'match',
          pairs: [
            ['Meetings the crew holds', 'Easy to move, predicts little'],
            ['Supplier reliability', 'Predicts a lot, but outside the team’s hands'],
            ['Material ready before the start', 'Meets both, after testing'],
            ['Satisfaction per quarter', 'Is a result and comes too late'],
          ],
          why: 'Each number is held against the two requirements: in the team’s hands and really moves the result.',
        },
        {
          q: 'You want to know whether a crew’s leading number predicts the result. You do that with two lines in a chart. Put the steps in the right order.',
          kind: 'order',
          items: ['Collect both numbers per week', 'Put them one under the other in one chart', 'Look whether the lines move together', 'Ask the crew what could explain the link you found'],
          why: 'Without weekly numbers there is nothing to draw, only in the chart do you see whether they move together, and then you ask for the explanation. That turns a pointer into something you can test.',
        },
        {
          q: 'You put a leading number, one that should move before the result does, in one chart with delivery reliability. You expect delivery to follow about two weeks later. What belongs to a fair test? Select all that apply.',
          kind: 'all',
          options: [
            'You first estimate the delay from how the work runs',
            'You shift the line until it fits and then call that the delay',
            'You say beforehand how many weeks you expect',
            'You also look at weeks in which the result disappointed',
            'A short stretch of three weeks is enough for a certain verdict',
          ],
          answers: [
            'You first estimate the delay from how the work runs',
            'You say beforehand how many weeks you expect',
            'You also look at weeks in which the result disappointed',
          ],
          why: 'A delay you estimate from the work beforehand can prove wrong, which makes the test fair. Bad weeks belong in it too. Shifting until it fits always finds something, and three weeks is too short.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer. For eight weeks the team has followed the share of orders released with all the material. Delivery reliability has stayed the same. The plant manager says: “This number does nothing.”',
        ask: 'What do you say, and what do you propose?',
        model: 'First I ask which delay we expect: orders take about four weeks to run through, so eight weeks is enough to see a first movement. I put the two lines one under the other per week and look whether one follows the other. If it does not, I look for a second cause, such as a supplier. Only then do I decide whether the number stays.',
        rubric: [
          'Names the expected delay and tests it beforehand',
          'Puts the two lines side by side',
          'Looks for a second cause before the number is dropped',
        ],
        pushback: {
          lines: [
            '“Eight weeks is enough. I have no time for another test.”',
            '“The crew is already doing everything they can. Why another chart?”',
          ],
          model: '“I understand you want to know quickly whether it works. The chart takes an hour and prevents us dropping a number that may work, or keeping one that does nothing. Then we decide with a reason.”',
          rubric: [
            'Acknowledges the time pressure',
            'Keeps the test small, an hour',
            'Links the test to a decision with a reason',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds how you test whether a leading number really predicts the result, with two lines and a delay.',
      terms: [
        { term: 'Predictive', def: 'A leading number that really moves the result later, and does not just happen to move along at the same time.' },
        { term: 'Delay between two lines', def: 'The weeks between a movement of the leading number and the result.' },
        { term: 'Board number', def: 'A number on the board that misses one of the two requirements: the team cannot move it, or it does not move the result.' },
      ],
    },
    {
      id: 'perf.kpis.activity',
      gist: 'A counted activity predicts only when it changes the work; be honest about slow outcomes and ask credible questions.',
      title: 'Activity is not yet a predictor',
      pre: [
        {
          q: 'A company counts the safety toolbox meetings held each month and calls that a leading number for fewer accidents. The count rises, the accidents do not. What is the most likely reason?',
          options: ['Accidents are too rare to be able to say anything about them', 'The meetings are held too early in the month to work', 'The number counts what was done, not whether behaviour changes', 'The number is looked at by too few people to do anything with it'],
          answer: 'The number counts what was done, not whether behaviour changes',
          why: 'Holding a meeting is an activity. Without a change in the work the count can rise and the accidents stay the same.',
        },
      ],
      parts: [
        {
          id: 'count',
          title: 'Counting what was done',
          teach: [
            'Many “leading” numbers are really activity counters: toolbox meetings held, audits done, training courses completed. They are easy to reach, so people learn to fill them. The number turns green while the work stays the same. An activity predicts only when it changes behaviour or the situation.',
            'Test it with the question: if this number is on target, what is different in the work? If nobody can say, it is an activity counter. This is known as Goodhart’s law. The familiar line “when a measure becomes a target, it ceases to be a good measure” is the anthropologist Marilyn Strathern’s (1997). The economist Charles Goodhart wrote in 1975 that a statistical regularity tends to collapse once you put pressure on it for control. You return to this under behaviour.',
          ],
          why: [
            'What is easy to reach gets reached. So the number mostly measures the effort of filling it and not whether the work is better.',
            'The question about what is different forces you to describe a link between the activity and the result. Without that link the number is no more than a count.',
          ],
          simpler: [
            'Think of a school that counts how much homework has been handed out. The count can keep rising while nobody learns anything. Only when the pupils get better does it say something.',
            'Think of a gym that counts how many members walk in. It can be busy while nobody gets stronger. Walking in is activity, getting stronger is the effect.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'slow',
          title: 'Outcomes that are too slow',
          teach: [
            'Some outcomes come too late to steer on. Safety: a serious accident is rare and comes afterwards. Customer loyalty: you see that only years later. A grid that still holds in ten years: you cannot wait for that. Waiting for the result is then not an option.',
            'Then use two kinds of numbers side by side. The British regulator HSE advises in its guide to process safety (HSG254, 2006) a leading and a lagging number for each key risk control system: dual assurance. The leading one shows whether the control is carried out as intended, such as inspections on time. The lagging one counts where the control failed, near misses included. So you do not wait for the serious accident.',
          ],
          why: [
            'If the result comes too slowly, nothing is left to steer. Then a leading number is the only thing you can see in time.',
            'The number “inspections on time” is itself a count of activity. The lagging number next to it shows whether that activity really catches the failures; together they say more than each alone.',
          ],
          simpler: [
            'Think of the maintenance of a car. You do not wait until the engine breaks down, you check the oil and the tyres in time. That is the leading number. The breakdown itself is the lagging number.',
            'Think of a bridge. You do not wait for it to collapse to know whether it is safe. You inspect it regularly. The inspection says something about the measure, the collapse would be the result.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'honest',
          title: 'Honest about uncertainty',
          teach: [
            'Be honest about what you do not know. With a leading number, say what you know, what you suspect and what you are testing. For example: “We know that material on time and delivery on time move together. We suspect it is a cause. We are testing that this quarter.” That makes you more credible than a certain story that later proves wrong.',
            'The 4DX method (McChesney, Covey and Huling, 2012) asks the same of a lead measure: predictive and influenceable. See it as practitioner advice. The examples in the book come from the authors’ own client work; when this lesson was written, no independent evaluation was found.',
          ],
          why: [
            'Whoever acts certain and is later proven wrong loses the team’s trust. Whoever names the uncertainty can keep adjusting.',
            'A method that is popular need not be proven. By saying how strong the evidence is, you keep the reader critical.',
          ],
          simpler: [
            'Think of a weather forecast that says: thirty percent chance of rain. That is honest about uncertainty. You take an umbrella or not, and trust the next forecast more than someone who claims it will certainly stay dry.',
            'Think of a book that recommends a diet without research. It may help, but you do not know. If you say so, the reader keeps a judgement of their own.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a grid operator. The director wants a leading number for “a grid that still works well in ten years”. The department proposes counting the number of inspections carried out per year. That number has been on target for three years.',
            ask: 'What do you say about this number, and what do you say about what you do not know?',
            reveal: 'The number of inspections is an activity. It says that it was done, not whether cables last longer. Ask what is different when it is on target: for example the share of findings resolved in time.\n\nSay honestly: the outcome, a grid that is still good in 2036, we cannot measure now. We follow a leading number, a lagging number next to it, and after a few years we record whether they fit together.',
          },
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'The questions you ask',
          teach: [
            'A senior asks a few questions about every leading number. What would have to be true for this to move the result? What does someone do differently when this is red? How can it be reached without the work changing? Which result do we measure next to it to see whether it holds?',
            'The questions are not an attack but an invitation to look together. Ask them calmly, with the owner there, and write down the answers. A number that survives these questions may stay.',
          ],
          why: [
            'Each question tests a different weakness: the missing link, the missing behaviour, the easy filling and the missing check.',
            'An owner who feels attacked starts defending the number. Looking together lets the owner help think about what the number is worth.',
          ],
          simpler: [
            'Think of a mechanic who inspects a car. They go through a list of questions calmly. The car that passes may go on the road. Nobody feels accused.',
            'Think of a colleague who says: explain to me how this works. That is not an attack. By explaining it you notice yourself where the story has gaps.',
          ],
          ask: ['r3', 'r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We hit the target every month. So why are the accidents not fewer?”',
      recall: [
        {
          q: 'A department reports that it has carried out the planned audits for a year, but the errors at customers are not falling. Which question do you ask first?',
          options: ['Why do you not do even more audits per month, so that the number goes up?', 'Who did the last audits, and when?', 'Can the audits be finished faster, so that more time is left over?', 'What is different in the work now that the audits are being done?'],
          answer: 'What is different in the work now that the audits are being done?',
          why: 'Without a change in the work the number counts only the activity. More or faster audits does not solve that.',
        },
        {
          q: 'A director wants to hold off on a safety decision until there has been a serious accident, to see whether the measures work. What do you say?',
          options: ['That is right: an accident is what shows whether a measure works', 'An accident comes too rarely and too late; put a leading number next to it', 'Look at inspections, because safety itself cannot be measured', 'Wait for three accidents, then the picture is reliable'],
          answer: 'An accident comes too rarely and too late; put a leading number next to it',
          why: 'Dual assurance: a leading number, such as inspections on time, next to a lagging number that also counts near misses. Waiting for accidents comes too late, and counting inspections alone does not check whether they do anything.',
        },
        {
          q: 'At a grid operator you steer on “number of inspections”, as a leading number for a reliable power grid. The director asks whether this keeps the grid in good shape ten years from now. What is the honest answer?',
          options: ['We do not know that yet; we test the link against outage figures', 'Yes, the inspections have hit the target for three years, a good sign', 'No, inspections are an activity, and an activity predicts nothing', 'That can be said once a cable fails; until then we follow the count'],
          answer: 'We do not know that yet; we test the link against outage figures',
          why: 'Being honest about what you do not know, with a plan to test it, is more credible than a certain yes or no. Waiting for a failure removes the test, and inspections can predict something if they change the work.',
        },
        {
          kind: 'best',
          q: 'A manager wants to raise the number of toolbox meetings as a leading number for safety. What is the best first reaction?',
          options: [
            'Agree: more meetings make the team safer by themselves',
            'Reject it, because a meeting is an activity and not a predictor',
            'Ask what is different in the work when the number is on target',
            'Set a higher target for the number of meetings, for motivation',
          ],
          answer: 'Ask what is different in the work when the number is on target',
          close: 'Reject it, because a meeting is an activity and not a predictor',
          why: 'The question tests the link without shooting down the idea. Rejecting is right that it is an activity, but rules out that a meeting changes behaviour; it would win if that were proven.',
        },
        {
          q: 'The owner of a leading number defends it fiercely after you asked a critical question. What do you do best?',
          options: ['Keep asking until the owner admits that the number predicts nothing', 'Take the number off the board straight away and explain later', 'Put the question to the owner’s manager, so that the owner feels less attacked', 'Go through the questions together with the owner and write down the answers'],
          answer: 'Go through the questions together with the owner and write down the answers',
          why: 'Looking together lets the owner think along. Pressing or removing the number feels like an attack, and bringing in the manager makes it bigger.',
        },
      ],
      practice: [
        {
          q: 'Which of these numbers are more an activity counter than a predictor? Select the correct answers.',
          kind: 'all',
          options: [
            'Number of toolbox meetings held',
            'Share of findings from inspections resolved in time',
            'Number of training courses completed',
            'Share of jobs with material ready two days before the start',
            'Number of audits carried out',
          ],
          answers: [
            'Number of toolbox meetings held',
            'Number of training courses completed',
            'Number of audits carried out',
          ],
          why: 'Counts of things done are easy to fill. Findings that are resolved and material that is ready show that the work changes.',
        },
        {
          q: 'You think a number you track now says something about a result that only shows in years. You explain this honestly to management. Put the steps in the right order.',
          kind: 'order',
          items: ['Say what you can already see in the figures', 'Say which cause you suspect behind it', 'Say how and when you will test that suspicion', 'After the test period, report what you found'],
          why: 'First what is certain, then the assumption, then the plan to test it and finally what the test showed.',
        },
        {
          q: 'Someone proposes a number that should predict a result, but only counts an activity. You ask four questions. Which weakness does each question expose?',
          kind: 'match',
          pairs: [
            ['What would have to be true to move the result?', 'It may have no link to the result'],
            ['What does someone do differently when this is red?', 'Nobody may act on it'],
            ['How do you reach it without the work changing?', 'It can be met without better work'],
            ['Which result do we measure next to it?', 'A gain here may quietly harm something else'],
          ],
          why: 'Each question exposes something else: whether the result really depends on the number, whether anyone acts on it, whether you can meet it without better work and whether you see what the gain costs elsewhere.',
        },
      ],
      situation: {
        scene: 'You are at a chemical company. The safety team reports every month the number of safety rounds carried out, always on target. The number of near misses is rising. The director asks: “The number is green. What do I do with this?”',
        ask: 'What do you say, and which questions do you ask?',
        model: 'The number says the rounds were done, not that it is getting safer. I ask: what is different in the work when the rounds are on target, and what does someone do differently when the number is red? I propose putting the share of findings resolved in time next to it, and saying honestly that we are still testing the link with accidents.',
        rubric: [
          'Calls the number an activity and not a predictor',
          'Asks what is different and what someone does at red',
          'Is honest about what is not yet known and proposes a test',
        ],
        pushback: {
          lines: [
            '“We hit the target every month. Are you now saying the safety team is doing badly?”',
            '“What do I tell the board if this number is no longer green?”',
          ],
          model: '“No, the team does what was asked and you see that in the number. I want to put one number next to it that shows whether the rounds have effect. To the board you say: we know the rounds happen, this quarter we test whether they lower the risk.”',
          rubric: [
            'Defends the team',
            'Proposes a second number that shows effect',
            'Gives the director an honest sentence for the board',
          ],
        },
      },
      sayIt: 'Explain to a director in 60 seconds why a count of activities carried out is not yet a leading number, and which question you ask about it.',
      terms: [
        { term: 'Activity counter', def: 'A number that counts what was done, such as meetings held, without showing that the work changes.' },
        { term: 'Dual assurance', def: 'Using a leading and a lagging number for a key risk control system, so that they check each other (HSE, HSG254).' },
        { term: 'Lead measure', def: 'In the 4DX method a number that must be predictive and influenceable; practitioner advice with no known independent evaluation.' },
      ],
    },
  ],
};
