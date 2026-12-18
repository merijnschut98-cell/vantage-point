// perf.kpis (English), topic define (K4), DRAFT: Basis and Gevorderd; Werkkennis is the old pm.perform.kpicard and is reworked later.
export default {
  lessons: [
    {
      id: 'perf.kpis.meaning',
      gist: 'Two honest people can measure the same week and get different numbers; a definition with four questions prevents that.',
      title: 'A number without a definition is an opinion',
      pre: [
        {
          q: 'Two planners at a grid operator report the share of outages restored within four hours for the same week: one says 92%, the other 81%. Both pull the data from the same system at the same moment and calculate correctly. What is the most likely reason?',
          options: ['Each has a different rule for when the clock stops', 'One of them worked with data that had not been updated', 'Chance: such a percentage varies from week to week', 'The week was unusual, so both numbers are uncertain'],
          answer: 'Each has a different rule for when the clock stops',
          why: 'With the same data and correct sums, the difference lies in the rule: what counts, and when the clock starts and stops. Chance or an unusual week does not explain a steady gap between two people with the same data.',
        },
      ],
      parts: [
        {
          id: 'twopeople',
          title: 'Two people, two numbers',
          teach: [
            'A grid operator wants to know what share of outages is restored within four hours. Planner Anna reports 92% for week 12. Planner Bas reports 81% for the same week. They use the same system and neither makes a calculation error.\n\nThe difference is not in the sums but in what they count. Anna starts the clock at the call and stops it as soon as the first customers have power again. Bas also starts at the call, but stops only when all customers have power again.',
            'A difference like this turns into an argument in the meeting about who is right, when nobody is wrong. Anna’s number is right for her rule, Bas’s for his.\n\nThat is why a number without an agreed definition is an opinion: it tells you about the rule of the person who calculated it, not about the work. Only when the rule is fixed do you talk about the work.',
          ],
          why: [
            'A number is the result of choices: when the clock starts, when it stops, what counts. If those choices are not fixed, everyone makes their own, and you get two numbers for one week.',
            'An argument about who is right costs time and settles nothing, because both numbers are correct. Only with the same rule does a difference point at the work instead of the sums.',
          ],
          simpler: [
            'Think of two people on a walk together. One measures the distance to the summit, the other until they are back at the car. They walked together, and still they name a different distance, because they took a different end point.',
            'Think of two referees who each use their own offside rule. Both whistle honestly, and still the players argue. Only with one rule does the talk turn to the game itself.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fourq',
          title: 'Four questions',
          teach: [
            'A definition that lets two people arrive at the same number is called an operational definition. It answers four questions. What counts and what does not? How do you count: numbers, hours, a percentage of what? When: which week, and when does the clock start and stop? From which source does the data come?\n\nAnna and Bas were missing the answer to “when”: where does the clock stop?',
            'The test you can use anywhere: give the definition to two people who do not talk to each other and have them calculate the same week. If they get the same number, the definition is done. If not, one of the four answers is still missing.\n\nThe American quality thinker W. Edwards Deming gave this idea a chapter in his book Out of the Crisis (1986).',
          ],
          why: [
            'Each question closes a place where two people could choose differently. Together they leave little room, so everyone arrives at the same number.',
            'A test with two people shows what you no longer see yourself: things that are obvious to you but are a choice to someone else.',
          ],
          simpler: [
            'Think of a recipe. What, how much, how long and with which tools are all in it, otherwise everyone cooks something different. The four questions are the recipe of a number.',
            'Think of directions you give a friend. Only if they arrive without calling were the directions good. A definition is good when the other person arrives at the same number without asking.',
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'late',
          title: 'What “late” means',
          teach: [
            'Many companies measure delivery reliability: the share of orders that arrive on time. “On time” has three possible answers. Against the date the customer asked for? Against the date you first confirmed? Or against the latest new promise, after you had already pushed the order back?\n\nAll three are defensible. But they give very different numbers, and they tell a different story about the customer.',
            'A good choice starts with the decision the number supports. Does the board want to know whether customers get their parts when they asked for them? Then measure against the asked date. Does planning want to know whether the company keeps its own promise? Then against the first confirmed date. The new promise is mostly a planning figure.',
          ],
          why: [
            'Each of the three answers protects something different: the customer’s wish, the company’s promise or today’s planning. That is why not every company chooses the same one.',
            'The same order can be a success for the board and a failure for the customer. The decision the number supports therefore decides which date is the right one.',
          ],
          simpler: [
            'Think of a parcel you order. “Late” can mean later than you wanted, later than the web shop first said, or later than the courier’s last message. One delivery, three different answers.',
            'Think of your trip to work. If you want to know whether you were on time for the meeting, you look at when you sat down at the table. If you want to know whether the train ran on time, you look at when it arrived. Which time you take depends on what you want to know.',
          ],
          example: {
            kind: 'worked',
            text: 'A parts manufacturer ships 200 order lines in a week. The number “on time” depends on the date you measure against.\n\nAgainst the date the customer asked for: 150 of the 200 lines on time, so 75%.\nAgainst the first confirmed date: 170 of the 200, so 85%.\nAgainst the latest new promise: 190 of the 200, so 95%.\n\nThe production is the same week in all three cases. Only the rule differs. For the customer, the first number counts most. The third looks best, but whoever promises an order again is no longer held to account in it, while the customer is still waiting. Whatever you choose, write it down with the four questions.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Which number is it then? Mine or yours?”',
      recall: [
        {
          q: 'Two departments report the lead time of a new connection for the same month: 21 and 26 days. Both calculated correctly. What do you ask first?',
          options: ['Which of the two numbers fits this year’s target best?', 'Which of you last updated the data?', 'At which moments do you start and stop the clock?', 'Can you both report the average of the two?'],
          answer: 'At which moments do you start and stop the clock?',
          why: 'With two correct calculations the difference lies in the rule. An average of the two hides that, and who updated the data last does not explain a steady gap.',
        },
        {
          q: 'Which four questions does an operational definition of a number answer?',
          options: ['Who calculates it, who checks it, who reports it, who decides on it?', 'What counts and what not, how do you count, when, and from which source does the data come?', 'What is the number’s target, who owns it, what is the limit, which action follows?', 'What does measuring cost, how long does it take, who pays, what does it yield?'],
          answer: 'What counts and what not, how do you count, when, and from which source does the data come?',
          why: 'The definition fixes how the number comes about. Target, owner and limit belong on the KPI card, but they do not make two people arrive at the same number.',
        },
        {
          q: 'A manufacturer reports 95% delivery reliability, but customers complain about late orders. Which question do you ask first?',
          options: ['How many customers complained about late orders last month?', 'Is the number reported weekly or monthly to the whole management team?', 'Was the number this high last year too, or was it lower?', 'Against which date does “on time” count: the asked or the promised?'],
          answer: 'Against which date does “on time” count: the asked or the promised?',
          why: 'Against the latest promise the number looks good while the customer is still waiting. The number of complaints and the reporting frequency say nothing about what is being counted.',
        },
        {
          kind: 'best',
          q: 'The director wants to know whether customers get their parts when they asked for them. Which date is the best to measure against?',
          options: ['The date the order entered the planning schedule', 'The latest new date we promised the customer', 'The date the customer asked for when ordering', 'The date we first confirmed to the customer'],
          answer: 'The date the customer asked for when ordering',
          close: 'The date we first confirmed to the customer',
          why: 'The question is about what the customer wanted, so the asked date counts. The first confirmed date would win if the director wanted to know whether the company keeps its own promise.',
        },
      ],
      practice: [
        {
          q: 'A grid operator defines “outage restored on time”. Match each question to the choice that belongs to it.',
          kind: 'match',
          pairs: [
            ['What counts?', 'Outages on medium and low voltage'],
            ['How do you count?', 'The share of outages within four hours'],
            ['When?', 'The clock stops when all customers have power'],
            ['From which source?', 'The outage system, not the crews’ list'],
          ],
          why: 'Each question gets its own answer: what counts, the way of counting, the moment of start and stop, and the source. Together they let two people arrive at the same number.',
        },
        {
          q: 'A manufacturer defines “on time”. Which choices determine the number and therefore belong in the definition? Choose all correct answers.',
          kind: 'all',
          options: [
            'The target the board wants to reach next year',
            'The date you measure against',
            'Whether you count order lines or whole orders',
            'Who explains the number in the meeting',
            'Whether an order with a part shipment counts as on time',
          ],
          answers: [
            'The date you measure against',
            'Whether you count order lines or whole orders',
            'Whether an order with a part shipment counts as on time',
          ],
          why: 'Date, counting unit and part shipments change the number itself. The target and the person who explains it belong on the KPI card, but they do not change what is counted.',
        },
        {
          q: 'Two departments report a different number for the same week. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Ask both how they calculated it',
            'Put their answers to the four questions side by side',
            'Find the question they answer differently',
            'Choose one answer together and write it down',
          ],
          why: 'First you bring the rules to the table, then you find the difference, and only then do you choose. Choosing straight away means arguing about numbers instead of rules.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer. In the monthly meeting the plant manager reports 95% delivery reliability. The sales lead says customers are complaining more often about late orders. Both look at you.',
        ask: 'What do you say?',
        model: 'I do not take a side, because both numbers can be right. I ask how “on time” is defined and put three numbers side by side: against the asked date, the first confirmed date and the latest promise. Then I propose writing down one rule with the four questions, and holding it for a month.',
        rubric: [
          'Takes no side and first asks about the definition',
          'Shows different numbers for the same week',
          'Proposes one written rule with the four questions',
        ],
        pushback: {
          lines: [
            '“The system just says 95%. There is nothing wrong with that.”',
            '“Sales is looking for an excuse because they are missing their own target.”',
          ],
          model: '“The system calculates the way someone set it up, and that can be perfectly right. I only want to see which date it measures against. Sales does not need an excuse: if we put three versions side by side, we see straight away where the difference lies.”',
          rubric: [
            'Accepts that the system number can be right',
            'Asks which date is measured against',
            'Does not take over the accusation and proposes the comparison',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds why two honest people can measure the same week and still get a different number.',
      terms: [
        { term: 'Operational definition', def: 'A definition so precise that two people measuring the same week arrive at the same number: what counts, how, when and from which source.' },
        { term: 'Asked date', def: 'The date on which the customer wanted the order.' },
        { term: 'First confirmed date', def: 'The date the company first promised the customer.' },
        { term: 'New promise', def: 'The latest date the company promised the customer, after the order had already been pushed back.' },
      ],
    },
    {
      id: 'perf.kpis.change',
      gist: 'Change a definition only when the old one misleads a decision, and keep the series readable by measuring side by side, restating or restarting.',
      title: 'Changing a definition',
      pre: [
        {
          q: 'A grid operator changes the rule for “outage restored”: the clock now stops at full restoration instead of partial restoration. The number drops from 94% to 86% in one month, while the work stayed the same. What is the biggest risk?',
          options: ['That crews start rushing their work to push the number back up', 'That the drop is read as worse work and the target no longer fits', 'That the new rule is harder to explain to customers and to the regulator', 'That the system can no longer calculate the number automatically'],
          answer: 'That the drop is read as worse work and the target no longer fits',
          why: 'The work did not change, the rule did. A drop caused by the rule is quickly read as worse work, and a target that belongs to the old rule no longer fits. Behaviour and explaining are smaller risks.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'What a change costs',
          teach: [
            'Changing a definition looks like a small step, but it costs something. The series of past years belongs to the old rule, so the trend breaks. Targets and action limits were chosen for the old rule and no longer fit. And a drop caused by the new rule is quickly read as worse work.\n\nThe gain has to outweigh that: a number that supports a decision better.',
            'So first ask: which decision goes wrong now because of the old rule? A good reason is a rule that misleads a decision, such as a clock that stops at partial restoration while customers still sit without power. A poor reason is taste, a new manager or a new system that does it differently. If you cannot name a decision, leave the definition alone.',
          ],
          why: [
            'A number is more than a formula: the series, the target and people’s trust hang on it too. Whoever changes the formula touches all three.',
            'A change can only be justified if the number becomes better for a decision. Without such a decision you pay the cost for nothing.',
          ],
          simpler: [
            'Think of replacing a thermometer with a model that measures differently. The new reading may be better, but your old temperature list no longer fits next to it, and you no longer know from when it counts as a fever.',
            'Think of moving house. If you do it because the old home really no longer fits, the effort is worth it. If you move because the neighbours are different, you pay the cost without living better.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'parallel',
          title: 'Two definitions side by side',
          teach: [
            'The safest way is to measure both definitions side by side for a while. Calculate the old and the new number every week and put them in one chart. That shows how big the difference is and whether it is stable.\n\nIf the difference is about the same every week, it is a shift and you can translate between old and new. If the difference swings widely, the two rules measure something different and translating is risky.',
            'Keep the parallel period long enough to see the normal swings, for example a few months instead of a few weeks. Set the new target on that data: do not carry over the old target, because it belongs to the old rule.\n\nClose the old series with a date and a note, so nobody keeps updating it later.',
          ],
          why: [
            'Two numbers for the same weeks show the effect of the rule apart from the work. That is how you separate a jump caused by the rule from real change.',
            'A target was chosen with the old rule in mind. Only the parallel data shows which level fits the new rule.',
          ],
          simpler: [
            'Think of a new set of scales that you put next to the old one. If the new one always reads lower by the same amount, you know it is the scales and not you. If it differs by a different amount every day, something is wrong.',
            'Think of a gym that starts scoring an exercise differently. Your old record no longer counts. You first measure again for a while and then set a new target.',
          ],
          ask: ['r1'],
        },
        {
          id: 'restate',
          title: 'Rewriting history or not',
          teach: [
            'There are three ways to keep the series readable. Restating: you recalculate the old years with the new rule, from the raw data. A new series: you start over and say honestly that old and new cannot be compared. Or let both series run until the old target is finished.\n\nYou choose by what you still have and what you want to do with it.',
            'Restating is only possible if the raw data still exists, such as the times of the call and the restoration, and not just the outcome per week. Never adjust past numbers by hand. Label restated numbers “restated with the new rule” and add the date.\n\nIf the raw data is gone, start a new series and say so.',
          ],
          why: [
            'Each way trades something: restating gives a long series but costs work and needs raw data. Starting anew is honest and cheap, but you lose the trend.',
            'A percentage per week cannot be turned back into another rule, but the individual events can. Manual corrections cannot be traced and damage trust.',
          ],
          simpler: [
            'Think of a photo album at a new size. You can reprint all the old photos, start a new album or keep both albums. It depends on whether you still have the negatives.',
            'Think of a bank account. With all the individual transactions you can recalculate the balance under another rule. With only the balance per month, you cannot.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'plants',
          title: 'Comparing plants',
          teach: [
            'A group compares three plants on delivery reliability. Plant A measures against the asked date, plant B against the latest promise. Whoever puts the numbers side by side compares two rules, not two plants.\n\nSo first ask each plant the four questions. If the answers are the same, you can compare. If they differ, comparing is a choice with a price.',
            'You have three ways. One rule for everyone: comparable, but the series breaks in at least one plant. Each plant keeps its rule and compares only its own trend: close to the work, but no league table. Or you convert every plant to one rule for the group report, provided the raw data exists, and the plant’s own rule stays for the team.',
          ],
          why: [
            'A comparison is only fair if the plants measure the same thing. Otherwise the difference points at the rule instead of the work.',
            'Comparability and ownership pull in opposite directions: one rule suits the group, a local rule suits the plant’s work. You weigh what the decision needs.',
          ],
          simpler: [
            'Think of two people counting their steps, one with a phone, the other with a watch. One counts cycling, the other does not. Who has the most steps then says nothing about who moves the most.',
            'Think of a company outing. Everyone getting the same menu is easy to compare. Everyone choosing their own suits their taste better. You choose by what the evening needs.',
          ],
          ask: ['r3'],
        },
        {
          id: 'system',
          title: 'The new system',
          teach: [
            'Often a definition changes not through a decision but, unnoticed, through a new system: a new ERP, a different planning package or a new dashboard. The system calculates with its own default, and that quietly replaces the rule on your KPI card. The jump then looks like a change in the work.\n\nBefore go-live, go through every KPI: compare the card with what the system calculates, over the same weeks, and have the owner sign for the difference.',
          ],
          why: [
            'A system chooses default rules that nobody designed for your number. Without a comparison beforehand you only notice when the number jumps.',
          ],
          simpler: [
            'Think of a new phone that takes over your diary but counts holidays differently. Only when you put the old and the new diary side by side do you see that a week has shifted.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator switches to a new outage system. The KPI “outages restored within four hours” has stood between 93 and 95% for years. In the first month with the new system it stands at 86%. The crews have not worked differently. In the old system the clock stopped at partial restoration, in the new one only at full restoration. The director asks whether something is wrong with the crews.',
            ask: 'What do you say, and what do you propose?',
            reveal: 'First say that the difference lies in the rule, and show it: calculate the past months with both rules, as far as the raw times were kept. Then you see how many points the rule costs and whether that difference is stable.\n\nThen decide which rule serves the decision best. Full restoration is fairer to the customer, so you keep that rule. Restate the history if the times are there; if they are not, start a new series with a date. Either way, set the target again. Keep both numbers in view for a few months, with a note, so the crews are not blamed.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Since the new system we are suddenly red, but we really are not working differently.”',
      recall: [
        {
          q: 'A new plant manager is used to another rule for scrap from a previous job and wants to change the definition. The current number supports all decisions well. What is your advice?',
          options: ['Introduce the rule, because a new leader has a right to their own numbers', 'Introduce both rules and let the plants choose themselves', 'Keep the old rule, because no decision goes wrong because of it', 'Change the rule once the history is long enough'],
          answer: 'Keep the old rule, because no decision goes wrong because of it',
          why: 'A change costs the series, targets and trust, and is only justified if a decision gets better from it. Taste or habit is not that.',
        },
        {
          q: 'You run the old and the new rule side by side for three months. The new number is about four points lower every week. What do you conclude?',
          options: ['The work is four points worse, because the difference does not go away', 'The new rule is unreliable, because it deviates from the old one', 'A fixed shift caused by the rule, so old and new can be translated', 'Three months is too little to say anything about the rule'],
          answer: 'A fixed shift caused by the rule, so old and new can be translated',
          why: 'A difference that is the same every week comes from the rule and not from the work. That lets you convert the target and the old series.',
        },
        {
          kind: 'best',
          q: 'The raw times of the call and the restoration have been kept for three years. The director wants one long, comparable series for the annual report. What is the best approach?',
          options: ['Restate the three years with the new rule and say so', 'Start a new series and close the old one with a dated note', 'Show old and new numbers as one continuous line', 'Show the new numbers and leave the gap unexplained'],
          answer: 'Restate the three years with the new rule and say so',
          close: 'Start a new series and close the old one with a dated note',
          why: 'With the raw times you can restate the history honestly and keep the trend readable. A new series is right if that data is missing, but here it costs the trend. One continuous line mixes two rules and makes the jump read as different work.',
        },
        {
          q: 'Plant A measures delivery reliability against the asked date and plant B against the latest promise. The group wants a league table. What is the first step?',
          options: ['Make the league table and footnote the difference in rules', 'Recalculate both plants under one rule from the raw order data', 'Take the average of the two rules as the group rule', 'Have the plant with the lowest number adjust its rule'],
          answer: 'Recalculate both plants under one rule from the raw order data',
          why: 'A league table on two rules ranks the rules. First one rule on the same raw data, and only then compare.',
        },
        {
          q: 'Two weeks before a new planning system goes live, the project lead asks what you, as adviser, still need to do for the KPIs. What do you say?',
          options: ['Check the charts for jumps after go-live and then adjust', 'Update the KPI cards to the default rules of the new system', 'Adjust the targets now to fit the new system', 'First calculate the KPIs for the same weeks in both systems'],
          answer: 'First calculate the KPIs for the same weeks in both systems',
          why: 'Comparing beforehand shows which rules the system quietly changes. Checking after the start is too late, changing the card to fit the system lets the default decide instead of the decision, and a target can only be adjusted once you know the difference.',
        },
      ],
      practice: [
        {
          q: 'Which of these are good reasons to change a definition? Choose all correct answers.',
          kind: 'all',
          options: [
            'The new manager finds the old rule awkward',
            'The old rule makes a decision turn out wrong',
            'The number has been green for a year',
            'Customers experience something different from what the number says',
            'The new system has a different default rule',
          ],
          answers: [
            'The old rule makes a decision turn out wrong',
            'Customers experience something different from what the number says',
          ],
          why: 'A good reason is that the number misleads a decision. Taste, a new default of the system and a green number are not reasons in themselves.',
        },
        {
          q: 'Match each situation to the approach that fits.',
          kind: 'match',
          pairs: [
            ['The raw times were kept', 'Restate the history with the new rule'],
            ['Only the weekly outcomes were kept', 'Start a new series and say so'],
            ['The new rule is not yet proven', 'Measure old and new side by side for a period'],
            ['The old target runs for another year', 'Let both series run until the target is finished'],
          ],
          why: 'What you still have and what you want decides the way: restating needs raw data, a new series fits when data is missing, side by side fits uncertainty, and running both fits a target in progress.',
        },
        {
          q: 'A new system goes live. Put the steps for one KPI in the right order.',
          kind: 'order',
          items: [
            'Calculate the KPI over the same weeks in the old and the new system',
            'Put the difference next to the KPI card',
            'Let the owner choose: adjust the card or the system',
            'Put a note on the chart at the start date',
          ],
          why: 'First you measure the difference, then you set it against the rule, then the owner decides, and only then do you mark the chart. That way the jump is explained before anyone sees it.',
        },
      ],
      situation: {
        scene: 'You are at a parts manufacturer with three plants. The director of plant 2 wants to define delivery reliability differently: no longer against the asked date, but against the first confirmed one. The number then goes from 78% to 90%. The director wants that in the quarterly report.',
        ask: 'What do you say?',
        model: 'I first ask which decision goes wrong now because of the current rule. If there is none, I keep the current rule. If there is, I propose showing both numbers for two quarters, restating the history from the order data and setting the target again. The 90% is then no gain, but a different measure.',
        rubric: [
          'Asks which decision goes wrong because of the old rule',
          'Proposes old and new side by side and restating from the order data',
          'Names that the rise comes from the rule and the target must be set again',
        ],
        pushback: {
          lines: [
            '“The number is low now and the report is next week. I just want the number that is right.”',
            '“If we show two numbers, nobody will understand it any more.”',
          ],
          model: '“I understand the report is coming. But if only the new number is shown, someone will ask in a quarter why it is suddenly 12 points higher. One sentence under the chart and both numbers for two quarters show that you changed the rule and not the work.”',
          rubric: [
            'Acknowledges the time pressure of the report',
            'Names that an unexplained jump raises questions later',
            'Proposes a short note and both numbers',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds why you do not simply change a definition, and how you keep the series readable when you must.',
      terms: [
        { term: 'Measuring side by side', def: 'Calculating the old and the new number for the same weeks for a period, to see the effect of the rule.' },
        { term: 'Restating', def: 'Recalculating the old years from the raw data with the new rule, so the series continues.' },
        { term: 'New series', def: 'Starting over with the new rule and saying that old and new cannot be compared.' },
      ],
    },
  ],
};
