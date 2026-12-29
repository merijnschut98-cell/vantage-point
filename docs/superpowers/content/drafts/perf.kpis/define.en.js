// perf.kpis (English), topic define (K4), DRAFT: Basis, Gevorderd and Expert; Werkkennis is the old pm.perform.kpicard. Expert (perf.kpis.dictionary) is written under answer 3a to open point 3 (Merijn, 21 Dec): tool-neutral lessons with one Power BI example, in this Expert lesson only.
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
            'A good choice starts with the decision the number supports. Does senior management want to know whether customers get their parts when they asked for them? Then measure against the asked date. Does planning want to know whether the company keeps its own promise? Then against the first confirmed date. The new promise is mostly a planning figure.',
          ],
          why: [
            'Each of the three answers protects something different: the customer’s wish, the company’s promise or today’s planning. That is why not every company chooses the same one.',
            'The same order can be a success for senior management and a failure for the customer. The decision the number supports therefore decides which date is the right one.',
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
          q: 'Which four questions does an operational definition of a number answer?', hint: 'Think of everything two people who measure could disagree about.',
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
            'The target senior management wants to reach next year',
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
          q: 'Two departments report a different “delivered on time” percentage for the same week. You want one agreed way of calculating. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Ask both how they calculated it',
            'Set their explanations side by side: what they count, how, when and from which source',
            'Find in that overview the point where they do it differently',
            'Choose one rule for that point together and write it down',
          ],
          why: 'First you bring the ways of calculating to the table, then you find the difference, and only then do you choose. Choosing straight away means arguing about outcomes instead of rules.',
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
            'The safest way is measuring side by side: both definitions, for a while. Calculate the old and the new number every week and put them in one chart. That shows how big the difference is and whether it is stable.\n\nIf the difference is about the same every week, it is a shift and you can translate between old and new. If the difference swings widely, the two rules measure something different and translating is risky.',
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
            'Restating is only possible if the raw data still exists, such as the times of the call and the restoration, and not just the result per week. Never adjust past numbers by hand. Label restated numbers “restated with the new rule” and add the date.\n\nIf the raw data is gone, start a new series and say so.',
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
          q: 'You change the rule by which a number is calculated. For three months you work it out both the old and the new way. The new outcome is about four points lower every week. What do you conclude?',
          options: ['The work is four points worse, because the difference does not go away', 'The new rule is unreliable, because it deviates from the old one', 'A fixed shift caused by the rule, so old and new can be translated', 'Three months is too little to say anything about the rule'],
          answer: 'A fixed shift caused by the rule, so old and new can be translated',
          why: 'A difference that is the same every week comes from the rule and not from the work. That lets you convert the target and the old series.',
        },
        {
          kind: 'best',
          q: 'You have changed the rule for when a power outage counts as “restored”. The times of the call and the restoration have been kept for three years. The director wants one comparable series in the annual report. What is the best approach?',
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
          q: 'You are going to change the rule by which a number is calculated, and there is already a series of outcomes and a target. What do you do in each situation?',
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
          q: 'A company starts using a new system. How a number is calculated is written on its KPI card, but the system may calculate differently. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Calculate the number over the same weeks in the old and the new system',
            'Put the difference you find next to the KPI card',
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
    {
      id: 'perf.kpis.dictionary',
      gist: 'A KPI dictionary records what shared numbers mean and who may change a definition; a local variant gets a name of its own.',
      title: 'Who owns the definition?',
      pre: [
        {
          q: 'Three plants of a group each report “delivery reliability”, each with a rule of its own. The group wants one dictionary of definitions. Which question do you ask first?',
          options: ['Which software package will hold and maintain the dictionary', 'How many numbers should the first dictionary hold', 'Which plant has the highest number at the moment', 'Who decides when a definition in the dictionary changes'],
          answer: 'Who decides when a definition in the dictionary changes',
          why: 'Without someone who decides on changes, the dictionary is a pile of private rules again after half a year. The package, the size and the highest number come later or do not matter.',
        },
      ],
      parts: [
        {
          id: 'book',
          title: 'A dictionary of numbers',
          teach: [
            'As soon as a company has several plants, reports and dashboards, the same name gets several meanings. “Delivery reliability” in the report of plant 1 is not that of plant 2, and the monthly management report calculates it in yet another way. A KPI dictionary is one place where every number that goes beyond one team is written down, with its definition.',
            'An entry in the dictionary is the KPI card (name, formula, what counts, source, owner, target and action limit) with three things added: a version number, the date from which it applies, and what changed since the previous version. So the dictionary is the card with a history.\n\nPut in the numbers that are used beyond one team: in the management report, in a comparison between plants or in a target. A dictionary with all four hundred numbers does not get maintained, and an outdated dictionary is worse than none.',
          ],
          why: [
            'One name with several meanings makes every meeting start again with the question which number it is.',
            'The dictionary is only worth something if people can rely on it. That is why you keep it small and up to date.',
          ],
          simpler: [
            'Think of a company abbreviation that means something different in every department. Only when one list says what it means does the fuss in meetings stop.',
            'Think of a train timetable. It does not have to hold every bus in the city, but what it holds must be right and current.',
          ],
          ask: ['r0'],
        },
        {
          id: 'who',
          title: 'Who may change it',
          teach: [
            'Two roles often get mixed up. The owner of the number has to make it move, such as the plant manager. The owner of the definition manages what the number means: someone who knows the decision it serves and has no stake in a nicer number. If they are the same person, a disappointing number can be fixed with a softer rule instead of with better work.',
            'A change goes through fixed steps. A proposal names the decision that goes wrong because of the old rule. The owner of the definition has old and new measured side by side. The users of the number are warned before the effective date. The dictionary gets a new version and the old one stays.\n\nWhat is not allowed: a report builder who changes the formula in one report without the dictionary changing. Then two numbers exist under one name.',
          ],
          why: [
            'Someone who gains from an outcome should not be able to change the rule on their own. A second person makes sure a change has a good reason.',
            'A change outside the dictionary is invisible. Only when everything goes through the dictionary can someone see what changed and why.',
          ],
          simpler: [
            'Think of a football match. The rules are not set by the players or the coach of one team, but by a body outside the match. That keeps it fair, also when it gets tense.',
            'Think of a law that can only change through parliament. A town cannot quietly bring in its own version without anyone noticing.',
          ],
          ask: ['r1', 'c2'],
        },
        {
          id: 'local',
          title: 'Group or local',
          teach: [
            'You know the trade-off between one rule for everyone and a rule per plant from “Comparing plants” in the lesson on changing a definition. Here the question is who decides it and how it is written in the dictionary. The group definition applies to what is compared, added up or shown to senior management. A local variant may exist if a plant needs something different to steer itself.',
            'Three agreements make that workable. One: the same name means the same definition. A plant that counts differently gives its number a name of its own, such as “delivery reliability, confirmed date”, with an entry of its own and a reference to the group number. Two: the group manages the group rule and the plant manages its variant. Three: a variant gets a date on which someone decides whether it may stay.',
          ],
          why: [
            'A plant does not have to give up its own steering, as long as the group number does not run through it under the same name.',
            'The same name with a different rule is worse than a different name, because nobody sees the difference. A name of its own makes it visible.',
          ],
          simpler: [
            'Think of a company outing. The group picks one menu for the shared evening, and whoever wants something else orders it separately under their own name.',
            'Think of two people who are both called Jan. At the office one of them gets a surname added. Then everybody knows who is meant.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'model',
          title: 'One calculation in one place',
          teach: [
            'An example from Power BI. If every report holds its own calculation of delivery reliability, every plant with its own report has its own number. Better is to put the calculation once as a measure in the semantic model, the layer under the reports. Every report that connects to that model uses the same measure, and a change carries through to them. A change to that measure goes through the owner of the definition.\n\nThe point is the principle, not the package.',
          ],
          why: [
            'A calculation that sits in one place does not have to be maintained in every report. That stops reports drifting apart unnoticed.',
          ],
          simpler: [
            'Think of one family cookbook, against a private version on a loose note for each person. With the cookbook nobody has to hunt for the note.',
          ],
          ask: ['r3'],
        },
        {
          id: 'check',
          title: 'The check for senior management',
          teach: [
            'Before a number goes to senior management, you go through five things. Definition: is it in the dictionary, in the current version? Source: where does it come from and when was the data updated? Version: is the rule the same as in the previous report, or is there a break on the chart? Owner: who answers questions? And what it hides, in one sentence.',
            'That last sentence is the hardest and the most useful. An average hides the outliers, a percentage hides the volumes and a group number hides the plant that lags. Write it for senior management in plain words, such as: “This number says nothing about the large orders that are late.” If you cannot, take another look at the number before it leaves.',
          ],
          why: [
            'Senior management decides on a number without the chance to question it. What you do not check is therefore never checked.',
            'The sentence about what the number hides forces you to think about where a director could read it wrongly.',
          ],
          simpler: [
            'Think of a pilot who goes through a list before take-off. It takes two minutes, and it covers what you can no longer fix in the air.',
            'Think of a parcel you send. You check address, contents, date and sender beforehand, because the receiver cannot change them afterwards.',
          ],
          example: {
            kind: 'faded',
            text: 'A group with three plants sends senior management a delivery reliability of 94%. It is the average of the three plants. Plant 2 measures against the first confirmed date, the other two against the requested date. Plant 3 moved to a new planning system last month and has not been checked. The paper goes to senior management tomorrow. You can let it go or look at it first.',
            ask: 'What do you check first, and what do you put in the paper?',
            reveal: 'Go through the five points. Definition: there are two rules under one name, so 94% is not a number that exists. Convert plant 2 to the requested date, or show its number separately under a name of its own. Version and source: ask for plant 3 whether the system changed the rule and over which weeks you can lay them side by side. Owner: name who answers questions.\n\nThen put one sentence under the number, such as: “This is an average of three plants; plant 2 still measures differently, so it is not on the same line.” If there is no time to find out, add that sentence and call the number provisional.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear in projects: “Which number is the right one now? The one in the management report or the one in our own dashboard?”',
      recall: [
        {
          q: 'A KPI card records for a team how a number is measured. A company collects those definitions in a KPI dictionary. What extra does the dictionary hold for each number?', hint: 'Think of what you need when a definition changes later.',
          options: ['A target for next year and an action limit for the number', 'A version number, the effective date and what changed', 'A chart of the last five years with the trend', 'The names of the people who look at the number'],
          answer: 'A version number, the effective date and what changed',
          why: 'The dictionary is the card with a history. Target and action limit are already on the card, and a chart or a list of viewers does not belong there.',
        },
        {
          q: 'Why is it risky if the owner of a number can also change the definition alone, without a second look?',
          options: ['A disappointing number can then be fixed with a softer rule instead of with better work', 'The owner does not know the rule well enough to write it down', 'The dictionary fills up because owners add new numbers too often', 'The owner is not allowed to see the data in the system'],
          answer: 'A disappointing number can then be fixed with a softer rule instead of with better work',
          why: 'Someone who gains from the outcome should not be able to change the rule alone. That the owner does not know the rule or lacks access is not the problem here.',
        },
        {
          kind: 'best',
          q: 'Of the three plants, plant 2 measures delivery reliability against the first confirmed date and wants to keep it that way. The group reports against the date the customer asked for. What is your best advice?',
          options: ['Give the plant’s number a name of its own and refer to the group number in the dictionary', 'Let the plant’s number keep the same name, with a footnote in the group report about its other rule', 'Take the rule of the plant with the highest number as the group rule', 'Have the plant replace its rule with the average of the other two'],
          answer: 'Give the plant’s number a name of its own and refer to the group number in the dictionary',
          close: 'Let the plant’s number keep the same name, with a footnote in the group report about its other rule',
          why: 'With a name of its own the difference is visible and the plant keeps its number. A footnote under the same name gets missed. Taking the best plant’s rule or an average says nothing about what the decision needs.',
        },
        {
          q: 'Three reports of one group each have their own calculation of scrap. What is the best step to clean this up in Power BI?',
          options: ['Add a note with the formula to the reports, so users know which formula is used in that report', 'Put the calculation once as a measure in the shared model and have the reports connect to it', 'Merge the three reports into one big report with three tabs', 'Average the three outcomes in a fourth report for senior management'],
          answer: 'Put the calculation once as a measure in the shared model and have the reports connect to it',
          why: 'If the calculation sits in one place, the reports cannot drift apart. A note or a merge leaves the three formulas in place, and an average adds a fourth.',
        },
        {
          q: 'Management is going to decide on a number. You have checked its definition, source, version and owner. What do you add, so that management does not read too much into the number?',
          options: ['A second number that measures the same thing', 'A chart with the scores of the three plants', 'One sentence about what the number hides', 'An approval from the group controller'],
          answer: 'One sentence about what the number hides',
          why: 'A number always leaves something unseen, for example a few large orders that are far too late. One sentence about that prevents a wrong conclusion. A second number, a plant chart or a signature does not.',
        },
      ],
      practice: [
        {
          q: 'Before a number goes to senior management, you look at its source, owner, version and what the number hides. Under which of those four does each finding belong?',
          kind: 'match',
          pairs: [
            ['The data was last updated three weeks ago', 'Source'],
            ['Nobody knows who manages the formula', 'Owner'],
            ['The rule changed and the chart shows no break', 'Version'],
            ['The average hides a few large orders that are far too late', 'What it hides'],
          ],
          why: 'Old data is a matter of the source, unknown management of the owner, an unmarked change of the version, and outliers that disappear in the average belong to what the number hides.',
        },
        {
          q: 'A group records how all its plants count a number, but a plant may have a variant of its own. Which agreements go with that? Pick all that apply.',
          kind: 'all',
          options: [
            'The same name means the same definition',
            'A plant adjusts the group definition in its own report if the outcome fits better',
            'A local variant gets a name of its own and an entry of its own in the dictionary',
            'A local variant stays on without anyone looking at it any more',
          ],
          answers: [
            'The same name means the same definition',
            'A local variant gets a name of its own and an entry of its own in the dictionary',
          ],
          why: 'The same name with another rule makes numbers incomparable without anyone seeing it. An adjustment in a plant’s own report goes around the dictionary, and a variant has a date on which someone decides whether it may stay.',
        },
        {
          q: 'You change a definition in the dictionary. Put the steps in the right order.',
          kind: 'order',
          items: [
            'A proposal names the decision that goes wrong',
            'The owner of the definition measures the proposed rule next to the old one',
            'The users hear how big the difference is and from when the rule applies',
            'The announced version goes into the dictionary with its effective date',
          ],
          why: 'First the reason, then measuring the effect, then warning the users, and only then letting the new version start. That way the jump is explained before anyone sees it.',
        },
      ],
      situation: {
        scene: 'You are at a group with three plants. The finance director wants one delivery reliability for senior management every quarter. The plant manager of plant 2 has her own rule and her own Power BI report and says: “My number does not change, it steers my work.”',
        ask: 'What do you propose?',
        model: 'I put the group definition in the dictionary and give plant 2’s number a name of its own, with a reference to the group number, so her board stays as it is. We put the group calculation once in the shared model, so all the reports use the same one. Anyone who wants to change the group definition makes a proposal and gets a new version with a date.',
        rubric: [
          'Puts a group definition in the dictionary and gives the local variant a name of its own',
          'Lets the local number stand and refers to the group number',
          'Names one calculation in the shared model and a change through a proposal with a new version',
        ],
        pushback: {
          lines: [
            '“Now we have two numbers for the same thing. Isn’t that just confusing?”',
            '“Nothing changes for my report, so why should I help with a dictionary?”',
          ],
          model: '“They are two different numbers, which is why they get two names. What is confusing is when they carry the same name. For your report nothing changes. You only have to let your variant be entered in the dictionary, so nobody mixes up the group number and yours.”',
          rubric: [
            'Explains that two names are less confusing than one name with two rules',
            'Shows that her own report stays as it is',
            'Asks only for the variant to be entered in the dictionary',
          ],
        },
      },
      sayIt: 'Explain to a finance director in 60 seconds why a KPI dictionary needs an owner and what you check before a number goes to senior management.',
      terms: [
        { term: 'KPI dictionary', def: 'One place where every shared number is written down with its definition and version; the KPI card with a history.' },
        { term: 'Owner of the definition', def: 'The person who manages what a number means and has no stake in a nicer number.' },
        { term: 'Local variant', def: 'A rule of a plant next to the group definition, with a name of its own and an entry of its own in the dictionary.' },
        { term: 'What it hides', def: 'One sentence with a number for senior management about what that number does not show, such as outliers in an average.' },
      ],
    },
  ],
};
