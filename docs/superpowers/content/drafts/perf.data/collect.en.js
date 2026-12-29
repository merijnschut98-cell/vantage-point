// perf.data (English, draft): topic D0 Collecting data, four levels: what you record, a record people keep up, choosing how to collect, and when recording becomes a burden.
// Levels: Basis (record) teaches that a KPI is built from records and which fields a record needs. Werkkennis (routine) teaches setting up a weekly record with a team. Gevorderd (method) teaches choosing between by hand, from the system, automatic and a sample, and when to stop. Expert (burden) teaches weighing what all the forms cost together and who may stop them.
export default {
  lessons: [
    {
      id: 'perf.data.record',
      gist: 'A KPI is built from single records; start from the number you need and work back to the fields.',
      title: 'What do you record?',
      pre: [
        {
          q: 'A maintenance crew wants to know how often a technician has to come back a second time for the same problem. What is best to record?',
          options: ['One line per technician per month, with the number of visits he has made', 'One line per visit, with the date, the job and whether it got finished', 'One line per customer, with a tick if anything ever went wrong', 'On Friday an estimate of how many repeat visits there were in that week'],
          answer: 'One line per visit, with the date, the job and whether it got finished',
          why: 'With a line per visit you can see which job got a second visit. Totals and estimates cannot be taken apart again.',
        },
      ],
      parts: [
        {
          id: 'rows',
          title: 'From number to record',
          teach: [
            'A KPI (a number you use to follow the work) does not fall from the sky. It is built from records: single lines that someone or something has stored. Behind “92% on time” there is a list of deliveries, and for each one you can say: on time or not.\n\nIf an engineer asks how you got to 92%, you must be able to show that list.',
            'So start at the end. Which number do you need, and which decision hangs on it? Then work back: what must be written for each case to make that number?\n\nDouglas Hubbard (How to Measure Anything) points out that organisations often measure the wrong things. If you work back from the question, you know why every item is there.',
          ],
          why: [
            'A percentage is one count divided by another. Without the lines underneath, nobody can recount it or find out which cases went wrong.',
            'If you start with whatever is easy to note, you collect fields nobody uses, and the one field you needed is often the one that is missing.',
          ],
          simpler: [
            'Think of a till receipt. There is a total at the bottom, but it is made of separate items. If the amount looks wrong, you check the lines and not the total.',
            'Think of shopping. You first decide what to cook and then write down what you need for it. The other way round you come home with a full bag and no dinner.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'one',
          title: 'One record, one thing',
          teach: [
            'A record describes one thing: one order, one stop, one visit. Not “this week” and not “line 3” in general. First choose what that thing is and write it down.\n\nAt a grid operator (made-up example) a technician goes to the same address twice for the same fault. Is one record the visit or the fault? For repeat visits you count visits, for repair time you count faults.',
            'You can always add up later, but you cannot take apart. Single stops easily become a weekly total. From a weekly total you never get back how often the machine stopped, or when.\n\nSo record at the level where you expect questions, or one step finer.',
          ],
          why: [
            'If one colleague counts per order and another per order line, they count different things. The number then changes while the work does not.',
            'A total throws information away. A lot of downtime can be one big breakdown or a whole string of short stops, and those need a very different approach.',
          ],
          simpler: [
            'Think of counting laundry. Do you count socks or pairs? Both work, but if you switch halfway you get a figure nobody can use.',
            'Think of a smoothie. Loose pieces of fruit make one easily, but you cannot get the banana back out of the glass. So keep the pieces if you want to choose later.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'fields',
          title: 'Which fields you need',
          teach: [
            'Every record says at least three things. Which: a number or name that lets you find this one case again. What: what happened. When: the date, and the time if it matters.\n\nWithout “which” you cannot recount or look anything up. Without “when” you do not know in which week the case belongs.',
            'Only add fields you need for the number or the first follow-up question, and make sure they get filled. In a study of work orders in building maintenance (Conte and colleagues, 2021, one case) missing values distorted the KPIs calculated from them.\n\nNote the fact rather than your judgement: two dates instead of “on time: yes”.',
          ],
          why: [
            'With an identifier you can lay a record next to a job sheet or the system. With a date you can count per period and see whether something changes.',
            'You cannot revisit a judgement later. Keep both dates and you can also see how many days late it was, or apply a different limit.',
          ],
          simpler: [
            'Think of a receipt for a warranty. It shows which appliance, what you did (buy it) and when. If one of those three is missing, you stand at the counter empty-handed.',
            'Think of the scales while losing weight. If you write down your weight, you can work out all sorts of things later. If you only write “good” or “not good”, nothing of that is left.',
          ],
          pictures: [
            {
              id: 'perf.data.record.line',
              alt: 'Table of one order line with four filled fields: order number, line number, agreed delivery date and actual delivery date.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Example at a parts manufacturer (made up). The question: what share of deliveries is on time?\n\nStep 1, what is one case? One order line, because two items on the same order can leave on different days.\nStep 2, which? Order number and line number.\nStep 3, when was it due? The agreed delivery date.\nStep 4, when did it happen? The actual delivery date.\n\nTake order number 4711, line number 2: agreed delivery date 12 May, actual delivery date 14 May. So this line was late; “on time” you work out from the two dates. If the four fields are already in the ERP (the company system for orders), nobody has to type anything extra.',
          },
          ask: ['r2', 'r3', 'c2'],
        },
      ],
      said: 'What you hear on the floor: “That percentage? It comes from a list Henk keeps.”',
      recall: [
        {
          q: 'A team leader wants to know what share of changeovers is done within the agreed time. What do you have noted for each changeover, at the very least?',
          options: ['The machine and a score from 1 to 5 for how smoothly it went', 'The name of the setter and how long a changeover usually takes him', 'Which changeover it was, when it started and when it was finished', 'The date and how many changeovers on that day stayed within the time'],
          answer: 'Which changeover it was, when it started and when it was finished',
          why: 'With start and end per changeover you can count and check. A score for smoothness or a daily total does not say how long this one took.',
        },
        {
          kind: 'best',
          q: 'A warehouse now notes per day: “14 orders late”. The manager wants to know for which customers it goes wrong. What is the best proposal?',
          options: ['Ask the warehouse chief on Friday which customers phoned him most often that week', 'From now on count per customer per week how many orders are late', 'Keep the daily total and add which customer missed the most that day', 'Record a line for each late order, with customer, date and order number'],
          answer: 'Record a line for each late order, with customer, date and order number',
          close: 'From now on count per customer per week how many orders are late',
          why: 'From orders you can add up per customer, per week and per whatever you want to know later. A weekly count per customer answers today’s question, and is enough if you are sure no other question will follow. The next question, for example on which day it goes wrong, it cannot answer.',
        },
        {
          q: 'A workshop notes for each repair what was broken and whether it was ready on time (yes or no). What can you no longer see later?',
          options: ['By how many days the late repairs overran the agreed date', 'What share of the repairs was ready within the agreement', 'Which type of defect occurs most often among the late repairs', 'How many repairs in total have been ticked off as late'],
          answer: 'By how many days the late repairs overran the agreed date',
          why: 'With yes or no the difference in days is gone. You can still count the other three from the ticks and the defect type.',
        },
        {
          q: 'A complaints list shows the type of complaint, the date and the department. An engineer wants to look closer at five complaints about the same pump. What is missing?',
          options: ['A total per type of complaint at the foot of the list, per month', 'A complaint number and the serial number of the pump concerned', 'The exact time, down to the minute, at which the complaints came in', 'The name of the employee who entered the complaint'],
          answer: 'A complaint number and the serial number of the pump concerned',
          why: 'Without an identifier you cannot find the complaint or the pump again. A total or a time of day does not help with that. “There was something with a pump” is a story for the coffee machine, not yet a case.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'All a grid operator reports is: “80% of faults were fixed within four hours.” You do not have the list of faults. Which questions are still open? Select all that apply.',
          options: ['Which faults took longer than four hours?', 'What percentage was fixed within four hours?', 'What percentage took longer than four hours?', 'Where were the faults that took too long?', 'Does it hold up if a colleague recounts it?'],
          answers: ['Which faults took longer than four hours?', 'Where were the faults that took too long?', 'Does it hold up if a colleague recounts it?'],
          why: 'Which, where and recounting need the single records. Within or over four hours already follows from the percentage itself.',
        },
        {
          kind: 'match',
          q: 'You are going to measure something with a list that has one line per event or item. What that line stands for depends on your question. Match each question to the right line.',
          pairs: [
            ['How often does the press stop?', 'One stop'],
            ['How often does a customer have to call again?', 'One call'],
            ['Which deliveries were late?', 'One order line: one item on an order'],
            ['How fast is a fault fixed?', 'One fault'],
          ],
          why: 'Each line is the thing you count. If you want to know how often the press stops, every stop gets its own line. On one order, one item can be on time and another late, which is why you count deliveries per order line.',
        },
        {
          kind: 'all',
          q: 'A grid operator wants to know what share of technician visits starts on the agreed day. Which fields are needed for each visit? Select all that apply.',
          options: ['The technician’s travel time', 'The name of the team leader', 'A number for the visit', 'The agreed day', 'Whether the customer was satisfied with the visit', 'The day the visit started'],
          answers: ['A number for the visit', 'The agreed day', 'The day the visit started'],
          why: 'Which visit, when agreed and when started: the number follows from those. The rest answers a different question.',
        },
      ],
      situation: {
        scene: 'At a parts manufacturer (made-up example) the shift leader in injection moulding writes one figure on the board every Friday: “breakdown hours this week”. He estimates it from memory. The plant manager now wants to know which machine costs the most time.',
        ask: 'What do you propose to the shift leader?',
        model: 'I would say that his weekly figure cannot be taken apart any more, and ask whether we can note every stop for four weeks: which machine, which day, how many minutes. No more fields. After four weeks we add up per machine, and he still has his weekly figure too.',
        rubric: [
          'Explains that the weekly total cannot answer the question per machine',
          'Proposes one record per stop with machine, date and duration',
          'Keeps it small and shows what the shift leader gets out of it',
        ],
        pushback: {
          lines: [
            'I know my machines. I can tell you right now it is machine 4.',
            'My people have better things to do than make tally marks.',
          ],
          model: 'That may well be, and then the list will show it, with minutes attached. That puts you in a stronger position with the plant manager than an estimate. It is three things to write down per stop, for four weeks. Shall we try it for one shift tomorrow?',
          rubric: [
            'Takes his knowledge seriously without treating it as proof',
            'Names what he gains from it',
            'Keeps the effort small and offers a trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which records lie under a number like “92% on time” and what such a record contains.',
      terms: [
        { term: 'KPI', def: 'A number you use to follow how the work goes, such as the share of deliveries that is on time.' },
        { term: 'Record', def: 'A stored line about one thing: which case, what happened and when.' },
        { term: 'Field', def: 'One box or column in a record, such as the agreed delivery date.' },
      ],
    },
    {
      id: 'perf.data.routine',
      gist: 'Use what already exists, ask for little, try it for one shift and show the crew what happens with it.',
      title: 'A record people keep up',
      pre: [
        {
          q: 'A crew on a packing line is going to keep track of stops. What is a good start?',
          options: ['Design a complete form and give it to the three shifts to use on Monday', 'Ask the shift leader to write down what he notices for a month', 'Buy tablets, so the operators do not have to write on paper', 'Check with the operators what machine and logbook already record'],
          answer: 'Check with the operators what machine and logbook already record',
          why: 'What is already there costs nobody extra time, and you see what is really missing. A new form or new equipment comes after that.',
        },
      ],
      parts: [
        {
          id: 'existing',
          title: 'First look at what exists',
          teach: [
            'Before you ask anyone to fill in something new, look at what already exists: a logbook, counters on the machine, work orders, time stamps in the system, the note at handover. Walk along for a shift and check whether it really gets filled in. A logbook column that stays half empty is in fact one you do not have.\n\nWhat follows is practical experience. We found no controlled research on these steps.',
          ],
          why: [
            'A form says what was intended. Only on the floor do you see what ends up in it, and what you already have nobody needs to write twice.',
          ],
          simpler: [
            'Think of cooking. Before you go to the shop, you look in the cupboard. What is already there you do not buy again, and you see at once what is really missing.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'few',
          title: 'Few fields',
          teach: [
            'Keep it to a handful of fields. Each field must answer a question someone will really ask. For stops that is often: which machine, how many minutes, why. Date and shift go at the top of the sheet, so you fill them in once.\n\nThe test per field: what will we do differently if we know this? No answer, then it goes.',
          ],
          why: [
            'Someone fills this in while the machine has to get going again. The longer the line, the more often it is filled in later, half or not at all.',
          ],
          simpler: [
            'Think of a form at the doctor’s. Three questions you fill in properly. At three pages you start guessing, skipping or postponing, and later you no longer remember.',
          ],
          ask: ['r1'],
        },
        {
          id: 'reasons',
          title: 'A short list of reasons',
          teach: [
            'For the “why” you give a short list of reasons in the crew’s own words, to pick from. Choose reasons so that only one fits each stop, and so that each reason has someone who can do something about it.\n\nAdd “other”, with a few words of explanation. If the same thing keeps turning up there, make it a reason of its own.',
            'A sheet where you only put ticks or tally marks is called a check sheet; the lesson on data tools in Engineering shows more of them. For a one-off baseline in a project there is the data collection plan from the Measure module. This is about something that runs every week.',
          ],
          why: [
            'Free text gives ten words for the same problem, which nobody can add up. Without “other” someone picks a reason that is not true.',
            'A one-off measurement may cost some effort, because it ends. What comes back every week must still work on a busy day.',
          ],
          simpler: [
            'Think of a menu in a lunch bar. With fixed dishes you easily count what sells best. If every customer writes their own description, you spend evenings sorting.',
            'Think of the difference between moving house one weekend and travelling to work every morning. The first may be heavy. The second must also work when you slept badly.',
          ],
          pictures: [
            {
              id: 'perf.data.routine.sheet',
              alt: 'Sheet for one shift with three stops: each line shows the press, the number of minutes and a reason from the short list.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Example at a parts manufacturer (made up). The crew in the press shop wants to know where the downtime is. Together with the operators you make this sheet for one shift:\n\nMachine | Minutes | Reason\nPress 1 | 15 | no material\nPress 3 | 40 | breakdown\nPress 2 | 10 | changeover\n\nThe date and shift are at the top. The reasons are at the bottom: no material, changeover, breakdown, waiting for quality, other. At every restart the operator fills in one line: press, minutes and a reason from that list. The shift leader watches over the sheet: halfway through the shift he checks that it is being filled in.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'trial',
          title: 'Try it for one shift',
          teach: [
            'First run a trial shift: try the sheet for one shift with the people who will use it, and be there. Where do they hesitate? Which reason does not fit? When do they fill it in, and what do they skip?\n\nAdjust it the same week. Also agree a fixed moment, for example at every restart, not “when you have time”. And agree who watches over the sheet: one person, by name.',
          ],
          why: [
            'From a desk you do not see that there is no pen, that “waiting” means two things or that the sheet hangs too far from the machine.',
          ],
          simpler: [
            'Think of a new route to work. On the map it looks fine. Only when you drive it do you notice the open bridge, the roadworks and the turn you keep missing.',
          ],
          ask: ['r3'],
        },
        {
          id: 'back',
          title: 'The crew sees it again',
          teach: [
            'Show the crew what happens with the sheet. At the start of the day, briefly discuss the biggest reason, say what will be done about it and by whom, and come back to it. If you can do nothing about it, say so too.\n\nDiscuss the problem, not who wrote it down.',
          ],
          why: [
            'Whoever fills something in and never hears of it again sees it as work for the drawer. The lines get thinner and the number unreliable.',
          ],
          simpler: [
            'Think of a suggestion box at the office. If you never hear what happened to your note, you will not write a second one. One visible repair does more than a call to join in.',
          ],
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in projects: “We kept that up for three weeks, and then it died.”',
      recall: [
        {
          q: 'A maintenance manager wants to follow waiting time for parts and has a new form ready. What do you do before he hands it out?',
          options: ['You have the quality department check the layout of the form', 'You check what work orders and the stores system already keep on this', 'You ask the technicians whether they find the new form useful and clear', 'You agree with him beforehand which target the waiting time has to reach'],
          answer: 'You check what work orders and the stores system already keep on this',
          why: 'The system may already record when a part was requested and when it was handed out. The time in between is the waiting time. Then the technicians have far less to fill in, or nothing.',
        },
        {
          q: 'An engineer wants to add the field “oil temperature” to the stop sheet, “because it might be useful one day”. What is your reaction?',
          options: ['Add it, because you cannot get it back later on', 'Ask whether the operator has time to read it off, and then include it', 'Ask which decision depends on it, and otherwise leave the field off', 'Refuse, because a stop sheet should hold three fields at the very most'],
          answer: 'Ask which decision depends on it, and otherwise leave the field off',
          why: 'A field without a question costs time every time and makes the other fields get filled in worse. If he does have a question, it can be added for a while.',
        },
        {
          q: 'A team leader puts “production problem” on the list of reasons for stops. What is wrong with that?',
          options: ['It does not say on which machine and for which product it happened', 'It sounds negative, so operators would rather not tick it', 'Nothing, because with such a broad reason an operator will rarely pick wrongly', 'It points to nobody who can act on it, and almost anything fits under it'],
          answer: 'It points to nobody who can act on it, and almost anything fits under it',
          why: 'A reason that everything fits under will end up on top and say nothing. Split it into reasons someone can get to work on.',
        },
        {
          q: 'A crew tries out a new downtime sheet for one shift. The operator only fills it in at handover, from memory. What do you change before the other crews start using it?',
          options: ['The moment or place of filling in; then you try it out again', 'The attitude of the operator; the shift leader talks to him', 'Nothing, as long as the sheet is full by the end of the shift', 'The way of measuring; an automatic system replaces the sheet'],
          answer: 'The moment or place of filling in; then you try it out again',
          why: 'Filling it in from memory at the end means short stops are forgotten and minutes get rounded. Often that is not unwillingness: the sheet was too far away or there was no time. So first change where or when he fills it in. That is what a trial shift is for.',
        },
        {
          kind: 'best',
          q: 'After a month the stop sheet is getting emptier and emptier. The shift leader wants to do something about it. What is the best proposal?',
          options: ['Remind the crew at the start of the day for a few weeks that filling in is compulsory', 'Make filling in part of the yearly performance review of the operators', 'Show what happened with the earlier lines and tackle one reason together', 'Put the crews in a ranking by the number of lines filled in'],
          answer: 'Show what happened with the earlier lines and tackle one reason together',
          close: 'Remind the crew at the start of the day for a few weeks that filling in is compulsory',
          why: 'The sheet has been getting emptier for a month. People keep filling in when they notice their lines change something. A reminder works briefly, and is enough if the crew forgot once. Pressure or a ranking mostly gets boxes filled, not reliable lines.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'A crew is going to follow changeover times. Where can you already find data before you ask for anything new? Select all that apply.',
          options: ['The target for changeover times on the board', 'Counters and time stamps on the machine', 'The handover book of the shifts', 'The work instruction for changeovers', 'Work orders in the maintenance system'],
          answers: ['Counters and time stamps on the machine', 'The handover book of the shifts', 'Work orders in the maintenance system'],
          why: 'Those three are recording something already. A target and a work instruction say what was intended, not what happened.',
        },
        {
          kind: 'all',
          q: 'For a week now, operators have picked a reason from a list each time the machine stops, adding a note if needed. Very often they pick “other”. What do you do? Select all that apply.',
          options: ['Take “other” off the list', 'Read the explanations on those lines', 'Add a separate reason per explanation', 'Turn what keeps coming back into a reason of its own', 'Ask the crew which reason they missed'],
          answers: ['Read the explanations on those lines', 'Turn what keeps coming back into a reason of its own', 'Ask the crew which reason they missed'],
          why: 'The explanations and the crew tell you what the list is missing. Without “other”, or with a reason per explanation, you can no longer count.',
        },
        {
          kind: 'match',
          q: 'For a few weeks, operators have been writing down on paper why the machine stops. It is not going well. Match each problem to what you do about it.',
          pairs: [
            ['Operators hesitate between two reasons', 'Make the reasons sharper'],
            ['Lines only appear at handover', 'Change the moment or place'],
            ['The sheet gets emptier', 'Show what happens with it'],
            ['Nobody uses one of the fields', 'Drop the field'],
          ],
          why: 'Look for the cause of each problem. People hesitate when two reasons look alike. They fill it in late when the sheet is not at hand at the moment itself. A sheet gets emptier when nobody notices that anything is done with it. And a field nobody uses only costs time.',
        },
      ],
      situation: {
        scene: 'At a grid operator (made-up example) the team leader of a maintenance crew has made a form with fourteen fields to follow waiting time. Everyone has to start using it on Monday. One technician rolls his eyes.',
        ask: 'What do you say to the team leader?',
        model: 'I would say: good that you want to see the waiting time. Then I ask per field: what will we do differently if we know this? I would first look at what the work orders already give, cut the rest down to a few fields and a short list of reasons, and try it first for one shift with two technicians.',
        rubric: [
          'First looks at what is already recorded',
          'Cuts the number of fields with a test per field',
          'Proposes a one-shift trial with the technicians',
        ],
        pushback: {
          lines: [
            'If I do not ask for it now, I will have to bother them again later.',
            'I have already announced this. A trial costs another week.',
          ],
          model: 'Better to add one field later than to have a form now that stays half empty. You can simply start on Monday, as a trial with two technicians and five fields. That is not a delay: by Friday you already have real lines to look at. Shall we pick the fields together now?',
          rubric: [
            'Explains that many fields give worse data',
            'Keeps his start date, as a trial',
            'Offers to choose the fields together',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up a record with a crew that is still running three months later.',
      terms: [
        { term: 'Check sheet', def: 'A sheet on which you put a tick or tally mark for each event.' },
        { term: 'List of reasons', def: 'A short fixed list of causes in the crew’s own words, to choose from.' },
        { term: 'Trial shift', def: 'One shift in which you try a new sheet before everyone works with it.' },
      ],
    },
    {
      id: 'perf.data.method',
      gist: 'Choose how to collect by the purpose, no more precise than needed, and agree up front when you stop or review.',
      title: 'By hand, from the system or a sample?',
      pre: [
        {
          q: 'You want to know what a maintenance technician most often has to wait for. The system does not record it. What is a sensible first step?',
          options: ['Have technicians tally briefly, for a few weeks, what they wait for', 'Have technicians record their whole working day and waiting time by the minute from now on', 'Wait until the system has been changed and can track this itself', 'Have the planner estimate the causes and put those on the board'],
          answer: 'Have technicians tally briefly, for a few weeks, what they wait for',
          why: 'After a few weeks of tallying you see which cause comes up most, and then it stops again. Tracking every minute is far more work, waiting for a new system takes long and an estimate by the planner is a guess.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Three ways',
          teach: [
            'You can get data in three ways. From a system: you pull out what has already been booked. Automatically: a machine or sensor measures by itself. By hand: someone notes or tallies.\n\nThe lesson on machine data in Engineering sums it up: machines are good at when and how long, people are needed for the why. The sample in the title is a different choice: how many cases you look at. That comes next.',
            'Choose on three things: what is the number for, what does it cost people, and what can go wrong? A system is cheap, but follows its own definition and only knows what was booked. Automatic measuring is precise on time, but needs setting up and does not see the cause. By hand follows your definition, but costs time every time and gets forgotten or made to look better.',
          ],
          why: [
            'The three differ in what they cost and where they go wrong. So you choose per number, and not once for everything.',
            'No way is free and faultless. If you only pick what is handy for yourself, you put the burden or the error on someone else.',
          ],
          simpler: [
            'Think of keeping track of how much you walk. You can look back in your diary, wear a step counter or write it down. Each costs a different kind of effort and forgets something else.',
            'Think of choosing between bike, bus and car. Which is best depends on where you have to go, what you are willing to spend and what can go wrong on the way.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sample',
          title: 'Everything or a sample',
          teach: [
            'You do not always need to record everything. A sample (part of the cases) is often enough if you want to know roughly how big something is or what happens most. You need everything when each case asks for action, such as a safety incident, or when a customer or the law requires it.',
            'Draw the sample so that every case has a chance. Not only the day shift, not only quiet moments, not whatever lies on top. Drawing lots works, or every so-many-th in order of arrival. Watch that this step does not fall in with a fixed rhythm, or you will keep hitting the same weekday.',
          ],
          why: [
            'The purpose decides whether a missed case can do harm. For a picture of the whole it cannot; for something you must act on case by case it can.',
            'A skewed sample stays skewed, however large you make it. What you never draw, such as the night shift, you do not find out.',
          ],
          simpler: [
            'Think of tasting soup. One spoonful from a well-stirred pan says enough about the taste. If you are looking for a bay leaf that has to come out, you must go through the whole pan.',
            'Think of asking people how often they exercise, while standing only at the gym exit. However many you ask, you hear nothing about those on the sofa at home.',
          ],
          ask: ['r1'],
        },
        {
          id: 'precision',
          title: 'As precise as needed',
          teach: [
            'Do not ask for more precision than the decision uses. If you want to know which machine has by far the most downtime, minutes rounded to five are good enough. If you want to see whether a changeover went from eight to six minutes, they are not.\n\nA practical rule of thumb: the inaccuracy must be clearly smaller than the difference you want to see. And if you only note long stops, you do not see the short ones.',
          ],
          why: [
            'Precision costs time on every line from whoever notes it. That time is wasted if a rougher measurement leads to the same decision.',
          ],
          simpler: [
            'Think of a recipe. For a pan of soup you cut the onion by eye. For a cake you weigh the baking powder, because a small deviation there changes the result.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'stop',
          title: 'When do you stop?',
          teach: [
            'Before you start, agree when you will stop or look again. An end date suits a question you answer once: “tally for four weeks where the downtime is”. A review date suits a number that stays: “on 1 April we check whether the fields are still right”.\n\nPut that date on the sheet, with a name. Whether you need the number at all is an earlier question; it belongs to the lesson Choosing and retiring numbers in the module Indicators that steer.',
          ],
          why: [
            'Starting takes a decision, carrying on does not. Without a date on paper a temporary list stays around until someone wonders what it was for.',
          ],
          simpler: [
            'Think of a trial subscription. If you do not put the end date in your diary, you keep paying for months without ever having chosen to.',
          ],
          example: {
            kind: 'faded',
            text: 'Example in an office (made up). The sales office of a parts manufacturer wants to know why quotes go out late. The system knows the date of the request and of sending, not the reason. Many requests come in and the team is small and busy.',
            ask: 'Which data do you get from where, for which quotes, and until when?',
            reveal: 'You take the dates from the system, for all quotes: that costs nobody time. The reason someone adds by hand for a sample, for example every fifth late quote, with a short list of reasons. Agree an end date, for instance after four weeks, and then check whether you know enough to change something.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear in projects: “Can’t the system just keep track of that?”',
      recall: [
        {
          kind: 'best',
          q: 'A planner wants to know each week how many orders leave later than promised. The promised date and the actual departure date are both in the order system. The shipping team is busy. What is the best proposal?',
          options: ['Have the shipping team keep a tally of the late orders', 'Take both dates from the system and make a weekly overview', 'Put scanners at the loading door, so departure is measured automatically', 'Ask the team leader on Friday how many orders he thinks were late'],
          answer: 'Take both dates from the system and make a weekly overview',
          close: 'Put scanners at the loading door, so departure is measured automatically',
          why: 'The data are already there, so nobody has to write down anything extra. Scanners are only worth it if the departure date in the system often turns out to be wrong.',
        },
        {
          q: 'A grid operator wants to know how often technicians are missing a part during a visit. Noting every visit is too much. Which sample gives the best picture?',
          options: ['The visits of the two technicians who usually record the most neatly', 'The visits that fall on a Monday, because planning is quietest then', 'The visits that a technician himself thinks are worth the effort of noting', 'Every seventh visit in the planning, across all technicians and weekdays'],
          answer: 'Every seventh visit in the planning, across all technicians and weekdays',
          why: 'That way all technicians and all days count, so the sample looks like the real work. If you pick the neat technicians or the quiet Monday, fewer parts may be missing than normal. The number then looks better than it is.',
        },
        {
          q: 'A team wants to know whether a new clamp shortens a swap time of about 90 seconds. They now note whole minutes. What do you say?',
          options: ['Keep noting whole minutes, because measuring finer costs the operators far too much effort', 'Measure in seconds, because otherwise the gain you expect disappears in the rounding', 'Note the swaps that clearly take longer than a minute, and skip the rest', 'Measure the swap time to hundredths, so that nobody can dispute it'],
          answer: 'Measure in seconds, because otherwise the gain you expect disappears in the rounding',
          why: 'The expected gain is smaller than a minute. Noting only long swaps gives a skewed picture, and hundredths add nothing.',
        },
        {
          q: 'A grid operator wants to find out, once, why couplings leak. He will also keep counting, week after week, how often a technician has to go back. Which agreement fits these two?',
          options: ['Both get a review date, so that you keep them both as long as possible', 'Both get an end date after four weeks, so nothing lingers', 'The search gets an end date, the weekly number gets a date for a review', 'The search runs until the leaking stops, the weekly number gets an end date'],
          answer: 'The search gets an end date, the weekly number gets a date for a review',
          why: 'A one-off question ends once it is answered. A lasting number you look at again at an agreed moment.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'There are three ways to keep track of when and why a machine stops. Match each way to its weak spot.',
          pairs: [
            ['From a system', 'Only knows what was booked'],
            ['Automatic measuring', 'Sees that something stops, not why'],
            ['By hand', 'Gets forgotten when busy'],
          ],
          why: 'A system only knows what someone has entered. A counter on the machine sees that it stops, but not why. A person often does know, but does not always write it down when it is busy. That is why you sometimes combine two.',
        },
        {
          kind: 'all',
          q: 'In a warehouse and on a production line, staff round every duration to five minutes. Which questions can you answer well enough with times that rough? Select all that apply.',
          options: ['Did changing a roll go from seven to five minutes?', 'Which of our three loading doors has by far the most waiting time?', 'Is our downtime mostly breakdowns or waiting for material?', 'How often does the belt stop for less than a minute?'],
          answers: ['Which of our three loading doors has by far the most waiting time?', 'Is our downtime mostly breakdowns or waiting for material?'],
          why: 'Large differences survive rounding. A difference of two minutes and stops under a minute disappear in it.',
        },
        {
          kind: 'match',
          q: 'You are choosing how to collect data: record everything, take a sample, pull it from the system, or collect for a while until an end date. Which way fits which situation?',
          pairs: [
            ['Every leak must be followed up the same day', 'Record everything'],
            ['Knowing roughly where the waiting time is', 'Take a sample'],
            ['Departure dates that are already booked', 'Pull from the system'],
            ['A one-off search for a cause', 'Agree an end date'],
          ],
          why: 'If you have to act on every leak, none may be missing. For a rough picture a part is enough. What is already booked does not need writing down again. And a search is over once you know the cause, so you agree an end.',
        },
      ],
      situation: {
        scene: 'At a grid operator (made-up example) the manager wants to know why fault crews are sometimes on the road for a long time. He proposes that all technicians from now on enter every trip with start, end and reason in an app, with no end date.',
        ask: 'What do you advise?',
        model: 'I would ask what he wants to use it for. Start and end times of trips are probably already in the planning; we take them from there. We do not use gps data from the vans without talking to the works council first. We ask for the reason only on a sample of the long trips, with a short list, spread over crews and shifts, and we agree now that it stops after six weeks.',
        rubric: [
          'Uses what is already recorded for the times',
          'Proposes a fair sample for the reason',
          'Agrees an end or a review in advance',
        ],
        pushback: {
          lines: [
            'With a sample I miss cases. I want to see everything.',
            'An end date is a waste. Soon I will need the figures again.',
          ],
          model: 'To know where the time usually goes, you do not need every trip; a fair sample shows that and spares your technicians. If there is a kind of case you always have to know about, we record that separately. And instead of stopping, we can decide together after six weeks whether it carries on.',
          rubric: [
            'Explains when a part is enough and when not',
            'Names the burden on the technicians',
            'Holds on to a moment to decide',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose between by hand, from the system and a sample.',
      terms: [
        { term: 'Sample', def: 'A part of the cases that you look at in order to say something about the whole.' },
        { term: 'Automatic measuring', def: 'A machine or sensor records by itself what happens, with the time.' },
        { term: 'Review date', def: 'The moment, agreed up front, when you check whether a collection is still needed and still right.' },
      ],
    },
    {
      id: 'perf.data.burden',
      gist: 'Add up what forms cost together, ask who uses them, be honest about the purpose and let the right person stop them.',
      title: 'When recording becomes a burden',
      pre: [
        {
          q: 'A workshop uses eleven forms. Now and then a form is added, but an old one is hardly ever abolished. What is usually the reason?',
          options: ['Laws and customers simply make most of those forms compulsory', 'Technicians like to record at length what they have done that day', 'Adding is easy and nobody has been appointed to remove them', 'Paper is cheap, so a form costs the company nothing'],
          answer: 'Adding is easy and nobody has been appointed to remove them',
          why: 'A new field feels careful; removing one feels like a risk and is rarely anyone’s task. Some may be compulsory, but rarely all.',
        },
      ],
      parts: [
        {
          id: 'stays',
          title: 'Why forms stay',
          teach: [
            'A form is born after an incident, an audit or a complaint. Someone adds a field, nobody ever takes one away. After a few years a technician fills in the same thing three times per job.\n\nSo add up the recording burden once: how many minutes each time, how often, by how many people. It remains an estimate, but it makes the conversation concrete.',
            'There is a second price. Someone who fills in boxes on every job without seeing the use often fills in the useful ones on autopilot too. Like the rest of this lesson, this is practical experience and not tested research.',
          ],
          why: [
            'Adding feels careful and is one person’s act. Removing feels like a risk, and usually nobody has been appointed to do it.',
            'Nobody shares out attention neatly per field. Filling in becomes one action that has to be over as fast as possible.',
          ],
          simpler: [
            'Think of your key ring. Now and then a key is added and one rarely comes off. After years you carry keys for doors that no longer exist.',
            'Think of the terms you click away online. Because there are so many, you also skip the one that does matter.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'who',
          title: 'Who benefits from it',
          teach: [
            'For each form, preferably each field, find out who uses it. Do not ask “is this useful?”, because then everyone says yes. Ask: when did you last use this, and for what?\n\nAlso look at who has the work and who has the benefit. A technician who fills in a report he never sees gets nothing back for it.',
            'If the owner of a report agrees, you can stop sending it round for a while and see who asks for it. Do it long enough: for a quarterly report one month says nothing. The recording carries on. If the report may be compulsory, have that checked first.',
          ],
          why: [
            'You can think up a general use for anything. A concrete use with a moment either exists or it does not.',
            'If nobody asks for it, that is a sign, not yet proof. So you keep recording: a gap in the data cannot be filled later.',
          ],
          simpler: [
            'Think of things in the attic. If you ask whether something might still be handy, everything may stay. If you ask when you last took it out, you get an honest answer.',
            'Think of a magazine subscription. Leave it off the table for a while and see whether anyone looks for it. You can still cancel the subscription after that.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fear',
          title: 'What people are afraid of',
          teach: [
            'People wonder what happens with what they fill in. Will I be held to my minutes? Does my boss see how often I got something wrong? Whoever fears that fills in cautiously: rounder, better or not at all.\n\nAsk about it. Say honestly what the data are for, who sees them and what you will not do with them. Promise nothing you cannot keep.',
            'If a record touches what people do personally, first check with the works council and on privacy; the lesson on measuring people’s work in the Measure module goes into that.',
          ],
          why: [
            'A promise that breaks later also costs you every record that follows. So a limited commitment that holds is worth more than a broad one.',
            'Data about persons fall under rules and employee participation that a team leader or consultant cannot set aside on their own.',
          ],
          simpler: [
            'Think of a neighbour asking what time you get home. If you do not know why, you stay vague. If he says he has a parcel for you, you simply answer.',
            'Think of taking photos at someone else’s party. Before you share them, you ask whether that is allowed. You do not decide that on your own.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'drop',
          title: 'Stopping, and who decides',
          teach: [
            'Stopping is a decision for the process owner, not for whoever is fed up with it. First ask per form whether it is a compulsory record: does a law, a customer or a standard the company is certified against require this? Have it checked by whoever covers quality or safety, with the requirement attached. “The audit wants it” is not proof yet.',
            'For the rest: stop, merge or shorten. Write down what stops, why, and when you will look back. Also take the blank copies out of the drawer. Keep completed forms for as long as required.',
          ],
          why: [
            'A compulsory record that falls away is often only noticed at an audit or after an accident, and by then the gap can no longer be filled.',
            'A recorded stop with a moment to look back can be reversed. That makes it safer for the owner to say yes.',
          ],
          simpler: [
            'Think of an old wall at home that you want to knock down. First you ask someone who knows whether it carries anything. That you find it ugly says nothing about that.',
            'Think of clearing out your wardrobe. You put doubtful items in a box with a date on it. If you miss nothing, the box goes; otherwise you take it back.',
          ],
          example: {
            kind: 'faded',
            text: 'Example at a grid operator (made up). At every substation visit technicians fill in four forms: a safety check, an inspection report, a time record and a list of “particulars”, introduced years ago after a fault. Address and date are on all four. Nobody knows who still reads the fourth. A team leader wants to drop everything except the time record.',
            ask: 'What do you do with each of the four, and who decides?',
            reveal: 'Safety check and inspection report: first have safety or quality look up the requirement; if they are compulsory, at most shorten them. Time record: check the requirement here too, because an employer must record working hours; then find out who uses the rest. Do not keep all of it just because the team leader wants to. Particulars: ask who used the list last; if that turns up nothing and nobody requires it, stop it with a date to look back. Address and date once only. The process owner decides.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'What you hear on the floor: “Another form. Who actually reads that?”',
      recall: [
        {
          q: 'A maintenance chief says: “That form only takes four minutes, what are we talking about?” What is your strongest reaction?',
          options: ['Propose dropping half of the fields straight away', 'Add up with him how often it is filled in and by how many people', 'Ask whether the technicians would rather fill the form in on a tablet', 'Leave it, because four minutes per job is too little to make a fuss about'],
          answer: 'Add up with him how often it is filled in and by how many people',
          why: 'Four minutes seems nothing until you add them up. Dropping or digitising comes only once you know what it costs and who uses it.',
        },
        {
          q: 'You ask around about a daily checklist. Which answer shows best that the list is really used?',
          options: ['The quality manager says it is really important to have something like it', 'The auditor said two years ago that it looked tidy', 'On Tuesday the team leader had a clamp replaced because of the list', 'The operators fill it in fully and on time, day after day, without grumbling'],
          answer: 'On Tuesday the team leader had a clamp replaced because of the list',
          why: 'That is a concrete use with a moment. Importance, an old compliment and faithful filling in do not say anyone does something with it.',
        },
        {
          q: 'Technicians note their travel time per job. The figures are suspiciously alike. One says: “Before you know it we get blamed for it.” What is the best thing to do?',
          options: ['Find out who sees the times and why, and discuss that', 'Promise that nobody will be blamed for these figures', 'Explain what you yourself need the travel times for', 'Take the travel time from the vans’ gps from now on'],
          answer: 'Find out who sees the times and why, and discuss that',
          why: 'His worry is what others do with the times. You have to know that first; explaining your own purpose is then not enough, and a broad promise is often one you cannot keep. With gps the technicians no longer fill in the travel time themselves but are tracked, which needs the works council first.',
        },
        {
          q: 'A team leader wants to drop a weekly inspection list that nobody reads. A colleague says: “The customer requires it.” What do you do?',
          options: ['Keep the list for good, because with a possible customer requirement you take no risk', 'Drop the list and wait to see whether the customer asks for it on a visit', 'Let the technicians vote on whether the list still adds anything to their work', 'Have the requirement looked up in the contract and keep the list running until then'],
          answer: 'Have the requirement looked up in the contract and keep the list running until then',
          why: 'A rumour is not a requirement, but it may be true. Looking it up costs little; a missing compulsory record cannot be made up later.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'You estimate how much working time an inspection form costs. Which items do you count? Select all that apply.',
          options: ['How many minutes filling it in takes', 'How often it is filled in per week', 'How long the form has existed', 'How many people fill it in', 'How neat the layout of the form is'],
          answers: ['How many minutes filling it in takes', 'How often it is filled in per week', 'How many people fill it in'],
          why: 'Four minutes, ten times a week, by five people: that is more than three hours. How old a form is, or how neat it looks, costs nobody any time.',
        },
        {
          kind: 'match',
          q: 'You ask technicians to write something down for every job from now on. They are worried. Match each situation to a fitting, honest response.',
          pairs: [
            ['A technician asks who sees his lines', 'Name who has access'],
            ['He asks why you want to know this', 'Name the question it answers'],
            ['He asks whether it goes into his review', 'Commit only to what you can keep'],
            ['Your list tracks what each person does', 'Check works council and privacy first'],
          ],
          why: '“Don’t worry” does not help someone who asks a real question. Answer what he asks, and promise nothing about his review that someone else can undo later. If your list follows one person, it holds personal data. Then first check what is allowed.',
        },
        {
          kind: 'order',
          q: 'In a workshop technicians fill in more and more forms, and nobody knows what for any more. You want to drop some of them. Put the steps in the right order.',
          items: ['List all the forms and how often they are filled in', 'Find out for each form on that list who uses or requires it', 'Let the manager in charge decide from that what stops', 'Remove what stops and look back on the agreed date'],
          why: 'Without a list you overlook forms. If you do not know who uses or requires a form, you may drop something the customer demands. That is why the decision comes after that. Looking back shows whether anyone misses the form.',
        },
      ],
      situation: {
        scene: 'In the maintenance office of a parts manufacturer (made-up example) technicians complain that they lose half an hour to lists at the end of the day. The department head asks you: “Just tell me which ones I can throw away.”',
        ask: 'What do you do?',
        model: 'I would not point at any straight away. I walk along for a day, count the time and frequency per list, and ask for each list who used it last and for what. Safety and quality look up what is compulsory. Then I give the department head a proposal: stop, merge, shorten, with a date to look back.',
        rubric: [
          'Measures the burden and looks for the use per list',
          'Has obligations checked before anything disappears',
          'Lets the owner decide and plans a look back',
        ],
        pushback: {
          lines: [
            'I have no time for a study. You are the expert, name three.',
            'If something is missing at the audit, I am the one who pays.',
          ],
          model: 'Precisely because you are the one held to account, I do not want to guess. I need you to let me walk along for a day, plus an hour from someone in quality. This week you get the first lists that can safely stop or be merged, with the reason. Who at quality can I ask?',
          rubric: [
            'Acknowledges his risk and time pressure',
            'Insists on checking before dropping',
            'Promises a small, quick first result',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you clear out forms without losing a compulsory one.',
      terms: [
        { term: 'Recording burden', def: 'The working time and attention that all forms together ask of people.' },
        { term: 'Process owner', def: 'The person responsible for the work process, who decides what gets recorded in it.' },
        { term: 'Compulsory record', def: 'Recording that a law, customer or standard requires, and that you cannot stop on your own.' },
      ],
    },
  ],
};
