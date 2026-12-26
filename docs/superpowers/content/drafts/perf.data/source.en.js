// perf.data (English, draft): topic D2 Where does the number come from?, four levels: the path from floor to board, asking for an extract and checking it, matching two sources record by record, and rules for changing numbers.
// Levels: Basis (path) teaches the five steps a number travels. Werkkennis (extract) teaches how to get usable data out of a system and check it. Gevorderd (reconcile) teaches how to choose between two sources. Expert (corrections) teaches how to protect a number inside an organisation.
export default {
  lessons: [
    {
      id: 'perf.data.path',
      gist: 'A number on the board has travelled a path, and at every step something can be lost or changed.',
      title: 'From the floor to the board',
      pre: [
        {
          q: 'An engineer says: “Those 42 minutes of downtime on the board are wrong.” What do you want to know first?',
          options: ['Who updated the board this morning, and how often that person does it', 'How the number came about, from the stop itself up to the board', 'What the average of that line was over the whole of last month', 'Whether the engineer was on the floor during that shift yesterday'],
          answer: 'How the number came about, from the stop itself up to the board',
          why: 'Between the stop and the board, someone writes something down, a system stores it and something adds up the minutes. A mistake can arise at every step. Once you know the steps, you can check them. An average or a name does not tell you where it went wrong.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Five steps',
          teach: [
            'A number on a board starts as something that happens. Four more steps follow.\n\n1. Something happens: the press on line 3 stops.\n2. Record: an operator types in the stop, or a sensor reports it.\n3. Store: a system keeps the record.\n4. Select and calculate: someone takes the stops of the early shift and adds them up.\n5. Board: the team sees the result.',
            'You will meet three terms here. The source is the place where a piece of data was first recorded, for example the fault system. An extract is a copy of a selection from that source, often in Excel. A management report is the calculated view that people read, such as a monthly overview or a dashboard.',
          ],
          why: [
            'The board shows only the end point. If you know the steps before it, you know whom to ask what.',
            'People call all three “the data”. With separate words you know whether someone means the original, a copy or a result.',
          ],
          simpler: [
            'Think of a parcel. It is packed, scanned, put in a warehouse, sorted and delivered. What you receive at your door is the end of a whole journey.',
            'Think of cooking. The cupboard is the source, what you take out and put on the counter is the extract, and the plate on the table is the report.',
          ],
          ask: ['r0'],
        },
        {
          id: 'loss',
          title: 'Loss at every step',
          teach: [
            'At every handover something can vanish or change. A short stop is not noticed. A longer stop is only entered at the end of the shift, from memory. Then it is forgotten or estimated. The system keeps only the latest status, the earlier one is overwritten. A record falls outside the selection. On the board 89.5% is rounded to 90%.\n\nNobody needs to mean any harm for this to happen.',
            'This is not only about a press line. In a study of work orders for building maintenance (Conte and colleagues, 2021), empty fields affected the results. Researchers at the technology company ABB (Gitzel and colleagues, 2018) describe, after six case studies inside their own company, that data from maintenance systems have problems that can distort calculations.',
          ],
          why: [
            'Each step turns the data into something else, and something can be left behind on the way.',
            'A result does not show how much was empty. The number looks just as tidy.',
          ],
          simpler: [
            'Think of the whispering game. Everyone does their best, and still the end of the line hears something different from what was said at the start.',
            'Think of a household cash book in which you sometimes forget a receipt. The sum at the bottom is right, but it is not what you really spent.',
          ],
          pictures: [
            { id: 'perf.data.path.steps', alt: 'Five steps one below the other, from the event to the board. Each step shows what can be lost or changed there.' },
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'walk',
          title: 'Walking one number back',
          teach: [
            'To find out what a number is worth, walk the path backwards: from the board to the calculation, to the stored records, to the entry and to what really happened. Ask at each step: what went in and what came out?\n\nDo it with one number from one day. That is small enough to handle, and you get a concrete example to talk about.',
          ],
          why: [
            'People can still tell you what happened yesterday. Nobody remembers that for a whole quarter.',
          ],
          simpler: [
            'Think of a strange amount on your bank statement. You do not check the whole year. You take that one payment and follow it back to the shop and the receipt.',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up parts manufacturer. The board says: line 3, 42 minutes of downtime, early shift. You walk back.\n\nBoard: the team leader copied it from the daily report.\nCalculate: the report counts only stops with the code “breakdown”.\nStore: the system has three breakdown records for that shift, of 20, 12 and 10 minutes.\nRecord: the operator entered them all at once at 13:50.\nEvent: the operator says he does not enter short stops, and that half an hour of waiting for material is under another code.\n\nThe 42 is right as a sum of the breakdown records. It is not the time the line stood still.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear on the floor: “But it is in the system, isn’t it?”',
      recall: [
        {
          q: 'A planner mails you May’s faults in an Excel file taken from the fault system. You find a wrong end time. Where does it need correcting to stay right?',
          options: ['In the Excel file, since that is the very place where you found it', 'In the monthly report, since that is what the managers read', 'In the fault system, since that is where it was first recorded', 'On the board, since that is the number the team steers by'],
          answer: 'In the fault system, since that is where it was first recorded',
          why: 'The fault system is the source and the file is a copy. The next extract comes from the source again.',
        },
        {
          q: 'A grid operator’s technicians mostly close their jobs on Friday, Monday’s work included. The system takes the day of closing as the end date. A planner counts finished jobs per day by end date. What does he see?',
          options: ['Too many jobs on Friday and too few on the days before it', 'The right picture, since nobody types in the date by hand', 'Fewer jobs that week, as late closings drop out', 'A real Friday peak, since that is when most work gets finished'],
          answer: 'Too many jobs on Friday and too few on the days before it',
          why: 'The end date records the moment of closing. So work from earlier in the week moves to Friday.',
        },
        {
          q: 'A team leader shows you a finished job in the system that is missing from the monthly count in the report. Which step do you look at first?',
          options: ['The board: whether the number was copied wrongly', 'Storing: whether the system has kept the record properly', 'Recording: whether technicians close their jobs as they should', 'Select and calculate: which records the report takes in'],
          answer: 'Select and calculate: which records the report takes in',
          why: 'The record exists and is stored. Then a filter or a period is likely to skip it.',
        },
        {
          q: 'The board says a line stood still for 42 minutes in one shift. You want to know whether that is right and where the number comes from. Put the steps in the right order.',
          kind: 'order',
          items: ['Find out which sum gives the board its 42', 'Open the records that are in that sum', 'Ask the operator how and when he filled in those records', 'Test what he tells you against what happened on the line at those times'],
          why: 'Once you know how the board counts, you know which records are in it. With those records in front of you, you can ask the operator precisely how he filled them in. And only when you know his story can you compare it with what really happened, for example with the machine’s counter.',
        },
      ],
      practice: [
        {
          q: 'At a grid operator a figure (the share of faults fixed on time) goes from technician to system, then through a calculation to the board. Match each step with what went wrong there.',
          kind: 'match',
          pairs: [
            ['Record', 'The technician fills in the end time from memory a day later'],
            ['Store', 'A new status wipes the previous one'],
            ['Select and calculate', 'One region falls outside the filter'],
            ['Board', '96.5% is shown there as 97%'],
          ],
          why: 'Filling in from memory goes wrong with the technician, before the system. A wiped status goes wrong in storage. A missing region goes wrong when the records are chosen. And rounding only happens on the board. So for each mistake you know whom to talk to.',
        },
        {
          q: 'A dashboard shows what share of new power connections was finished on time this quarter. It looks too good. You have one hour to find out if something is wrong. What do you do?',
          options: ['Work out the whole quarter once more from the same extract', 'For one day, check every connection with whoever did the work', 'Talk with the manager about which figure was expected', 'Go through the dashboard formula line by line with IT'],
          answer: 'For one day, check every connection with whoever did the work',
          why: 'For a single day, an hour is enough to ask whether the work was really finished on the date in the system. If not, you know where to look further. Calculating again or going through the formula will not find such a wrong date: the records themselves stay wrong.',
        },
      ],
      situation: {
        scene: 'At a made-up parts manufacturer the board says press line 3 stood still for 42 minutes yesterday. The maintenance engineer says: “Nonsense, we stood there half the morning.”',
        ask: 'What do you say to him, and what will you do?',
        model: 'I would say: maybe we are both right. Those 42 minutes came through a few steps, and at each one something can drop out. Shall we walk back yesterday morning together: what the report adds up, which records are in the system, when the operator entered them and what he still remembers? Then we see which part of the morning is missing, and why.',
        rubric: [
          'Takes the doubt seriously without writing off the number at once',
          'Suggests walking the path back for that one shift',
          'Names at least one place where something may have been lost',
        ],
        pushback: {
          lines: [
            'I have no time for that. The system is simply unreliable.',
            'If the operator fills it in wrong, he should pay more attention.',
          ],
          model: 'It costs us half an hour for one shift. After that we know whether it is the entry, the codes or the calculation, instead of “the system”. If the operator leaves out short stops, I first want to hear why that does not work for him. Shall we go and see him together at half past one?',
          rubric: [
            'Keeps the question small and concrete',
            'Looks for the cause in the steps, not for someone to blame',
            'Proposes a set moment',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain to a new colleague which path a number travels before it appears on the board.',
      terms: [
        { term: 'Source', def: 'The place where a piece of data was first recorded, such as the fault system.' },
        { term: 'Extract', def: 'A copy of a selection taken from a source, often in Excel.' },
        { term: 'Management report', def: 'A calculated view of data that people read, such as a monthly overview.' },
      ],
    },
    {
      id: 'perf.data.extract',
      gist: 'Say clearly which records, period, fields and filters you want, and check the extract before you calculate with it.',
      title: 'Asking for an extract and checking it',
      pre: [
        {
          q: 'You mail IT: “Can you send me last year’s work orders?” What is the most likely problem?',
          options: ['IT is not allowed to share such data outside its own department', 'The file gets so large that Excel cannot open it', 'Last year’s orders have already been deleted from the system', 'IT has to guess which orders and which columns you mean'],
          answer: 'IT has to guess which orders and which columns you mean',
          why: 'The request leaves open which orders, by which date and with which fields. Someone has to fill that in.',
        },
      ],
      parts: [
        {
          id: 'ask',
          title: 'A request that works',
          teach: [
            'Whoever in IT or planning makes an extract cannot look inside your head. So put four things in your request.\n\nWhich records: for example one line per work order.\nWhich period: from when to when, and by which date you count.\nWhich fields: the columns you need.\nWhich filters: what is in and what is out, such as cancelled orders.',
            'Also say what you want to know and when you need it. Then the other person can warn you if a field does not mean what you think. Leave out names you will not use.\n\nYour mail could read: “Can you send me all breakdown orders reported in March, including the ones still open? One line per order, with order number, machine, date of the report, minutes of downtime and status. I want to see which machines stand still longest. Could you do that by Friday?”',
          ],
          why: [
            'Every gap in your request is filled in by the maker, and you notice late or never.',
            'Someone who knows your purpose knows the traps in their system. A list of columns alone does not get you that knowledge.',
          ],
          simpler: [
            'Think of someone doing your shopping. Ask for “something with the coffee” and you may get anything. Give a list with numbers and you get what you meant.',
            'Think of a DIY shop. Say that you want to hang a shelf on a plasterboard wall, and the assistant steers you away from the wrong screw.',
          ],
          ask: ['r0'],
        },
        {
          id: 'total',
          title: 'The total first',
          teach: [
            'Before you filter or calculate, see whether the total looks like a number people already know. Planning says: about 400 faults a month. You asked for one month. If your file then has 1,900 lines, something else is being counted, for example every status change as a line of its own. If it has 150, something is missing, such as a region.\n\nA small gap need not be an error. Do ask where it comes from.',
          ],
          why: [
            'A total that is far off gives away a mistake in the request or the selection before you spend hours on it.',
          ],
          simpler: [
            'Think of the bill after a dinner. Before you go through each line, you look whether the final amount roughly fits what you ordered.',
          ],
          ask: ['r1'],
        },
        {
          id: 'edges',
          title: 'Edges, empty, double, impossible',
          teach: [
            'Then check four things.\n\nEdges: what are the first and last date, and do they fit your period?\nEmpty: which fields are not filled in, and how often?\nDouble: is the same event in there twice?\nImpossible: minutes below zero, finished before the report came in, a date in the future.',
            'Data quality people call this completeness (is everything filled in?), uniqueness (is each fact in there once?) and validity (can this value exist?). These terms come back in the module Data and digital manufacturing, under the six dimensions of data quality. For your extract, the plain questions are enough.',
          ],
          why: [
            'These errors can change a count or an average a lot, and sorting finds them in a few minutes.',
            'With the terms you can tell a data engineer what is wrong, but you search with the questions themselves.',
          ],
          simpler: [
            'Think of a guest list. You check that nobody is on it twice, that every line has a name and that no guest from last year slipped in.',
            null,
          ],
          example: {
            kind: 'worked',
            text: 'A made-up parts manufacturer. You asked for all breakdown orders from 1 to 31 March. Eight lines from the file (order, machine, date, minutes):\n\n101, press 1, 1 March, 45\n102, press 2, 4 March, empty\n103, saw, 9 March, 30\n103, saw, 9 March, 30\n104, press 1, 12 March, -20\n105, robot, 18 March, 75\n106, press 2, 27 March, 15\n107, saw, 2 April, 60\n\nThis is how you look. Edges: 107 falls outside March. Empty: 102 has no minutes. Double: 103 is in there twice. Impossible: -20 minutes at 104.\n\nYou ask maintenance what happened at 102, 103 and 104, and whoever made the file why 107 is in it. You fill nothing in yourself.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'original',
          title: 'Keeping the original',
          teach: [
            'Keep the file the way you got it, with the date and your request, and change nothing in it. Work in a copy. If you remove lines or add something, write down what and why.\n\nThen you can explain later how you got your number, and start again if you threw away too much.',
          ],
          why: [
            'Nobody can check a cleaned file without a trail, not even you three weeks later.',
          ],
          simpler: [
            'Think of an old family photo you want to touch up. You work on a copy. If something goes wrong or someone asks how it looked, you still have the original.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear in projects: “I have the data already, IT sent everything.”',
      recall: [
        {
          kind: 'best',
          q: 'You want to know how many connection appointments in May were missed. Which request to the planner is best?',
          options: ['All May appointments with every column the system has, and then I will work out myself what I need', 'All appointments planned in May, cancelled ones too: number, planned and actual date and status', 'An overview of May with the share of missed appointments per week', 'The list of missed appointments for May, the way you prepare it for the meeting every month'],
          answer: 'All appointments planned in May, cancelled ones too: number, planned and actual date and status',
          close: 'All May appointments with every column the system has, and then I will work out myself what I need',
          why: 'You know exactly what you want to count, so records, period, fields and filter can be fixed. Asking for every column fits when you do not know yet what you are after, but leaves open which date counts and what is in. A monthly list or a percentage is already filtered, so you cannot see what was left out.',
        },
        {
          q: 'An extract of a quarter’s complaints has 90 lines. Customer service says about 300 came in. What do you do?',
          options: ['Work out the share on those 90, as that is a solid sample', 'Stick with the 90, as an estimate is weaker than a system count', 'Ask what the selection took in, such as channels and statuses', 'Put both totals on the slide, with a footnote about the gap'],
          answer: 'Ask what the selection took in, such as channels and statuses',
          why: 'A gap this large points to something left out of the selection, for example all complaints by phone. Then those 90 are not a sample, because one kind is missing altogether. So a percentage of them says nothing about the 300.',
        },
        {
          q: 'Your extract has a work order that, according to the system, was finished a day before it was reported. What do you do with it?',
          options: ['Set it aside, ask how that can be and note what you do with it', 'Delete it at once, as such a line has no place in an average', 'Ask IT to repair it, and meanwhile let it count as it stands', 'Swap the two dates in the extract, as it is clearly a typing mistake'],
          answer: 'Set it aside, ask how that can be and note what you do with it',
          why: 'The value cannot be right, but you do not yet know what did happen. Deleting or swapping is guessing.',
        },
        {
          q: 'You took faults from the system and counted them. A week later an engineer asks why you have 12 fewer than he does. What helps you most?',
          options: ['Your working file, with the double lines already neatly removed', 'A fresh extract from today, so that the figures are up to date', 'The chart you made of it, as you have already discussed that', 'The untouched file and your note of what you took out of it'],
          answer: 'The untouched file and your note of what you took out of it',
          why: 'With these you show line by line which faults you took out and why. In your working file they are already gone. And the system may have changed within a week, so a fresh extract is no longer what you counted.',
        },
      ],
      practice: [
        {
          q: 'You receive a file of records from the system and want to work out a figure with it. Put the steps in the right order.',
          kind: 'order',
          items: ['Keep the file the way you got it', 'Check the total and the empty and odd values in a copy', 'Work out your figure from that checked copy', 'Note next to the figure what you left out of that copy'],
          why: 'Keep the original first, or there is no way back. Check before you calculate, or a double or empty line is already in your figure. Only then do you know what you left out. With that noted next to it, someone else can check your figure.',
        },
        {
          q: 'You have sorted an extract of the faults in June. What do you query before you calculate? Choose all that apply.',
          kind: 'all',
          options: ['The columns are in another order than you asked', 'Thirty lines have no end time', 'The machine names in the extract are in capitals', 'One report number is in there twice with the same times', 'The first line is from three weeks before June'],
          answers: ['Thirty lines have no end time', 'One report number is in there twice with the same times', 'The first line is from three weeks before June'],
          why: 'Empty, double and outside the period change your result. Column order and capitals do not.',
        },
      ],
      situation: {
        scene: 'At a made-up grid operator an IT analyst sends you a file with “all faults this year”. Your team leader wants the average repair time on a slide this afternoon.',
        ask: 'What do you do, and what do you tell your team leader?',
        model: 'I would say: you will have the number this afternoon, but I want to check it for half an hour first. I keep the file, compare the count with what the control room knows, and look for empty, double and impossible times. This afternoon you get the average with one line attached: how many faults it rests on and how many I could not use.',
        rubric: [
          'Checks total, edges and odd values before calculating',
          'Keeps the original apart',
          'Says what is not counted and why',
        ],
        pushback: {
          lines: [
            'It comes straight out of the system. What is there to check?',
            'Just throw the odd lines away, then you have a clean number.',
          ],
          model: 'The system keeps what was put into it, mistakes and doubles included. We can leave lines out, but then I write down how many and why, and I check whether they are mostly long faults. Otherwise we show a better number than what the customer lived through. Half an hour is enough for that check.',
          rubric: [
            'Explains why a system is no guarantee',
            'Wants to count and explain the lines left out',
            'Keeps the check small enough in time',
          ],
        },
      },
      sayIt: 'In 60 seconds, ask out loud for an extract, naming records, period, fields and filters.',
      terms: [
        { term: 'Filter', def: 'The condition that decides which records do and do not get into a selection.' },
        { term: 'Validity', def: 'Whether a value can exist; minutes below zero are not valid.' },
      ],
    },
    {
      id: 'perf.data.reconcile',
      gist: 'Match two lists record by record, find the causes of the gap and agree which source leads.',
      title: 'Two systems, two numbers',
      pre: [
        {
          q: 'The planning system counts 52 completed jobs, the team leader’s Excel list 47. You want to know where the difference comes from. What do you do?',
          options: ['Take the average of the two and put that number on the board', 'Agree that the planning system is right, since it is the official one', 'Find out which jobs are in the one list and missing from the other', 'Show both numbers, so the reader can choose which one is right'],
          answer: 'Find out which jobs are in the one list and missing from the other',
          why: 'The gap is five, but more jobs may be wrong. Perhaps the list lacks eight and the system lacks three. If you put the jobs side by side one by one, you see which they are and why. An average or an official system does not tell you that.',
        },
      ],
      parts: [
        {
          id: 'side',
          title: 'Putting them side by side',
          teach: [
            'Comparing two totals only tells you that there is a gap. So put the records side by side. Choose a key: something that is the same in both lists, such as the order number. Then look up for each number whether it is in the other list.\n\nYou need this even when the totals are equal: a missed record and a double one cancel out.',
            'Before you match, check four things: do both lists use the same definition, period, filter and refresh time (when the data were last fetched)? Set those alike first. Whatever still differs after that, you only find in the records.',
          ],
          why: [
            'A record you can point to can be checked with someone who did the work. A total cannot.',
            'Checking the settings takes minutes and sometimes explains hundreds of records at once.',
          ],
          simpler: [
            'Think of two people counting glasses after a party who both get thirty. When they go through them glass by glass, one turns out to have counted a vase and missed a glass.',
            'Think of two clocks that do not agree. Before you argue about who was late, you check that they are set to the same time.',
          ],
          ask: ['r0'],
        },
        {
          id: 'piles',
          title: 'Four piles',
          teach: [
            'Every record falls into one of four piles. The pile decides what you do.\n\nIn both and equal: done.\nIn both but different: for example another end date.\nOnly in A.\nOnly in B.\n\nTake a few records from each of the other three piles and find the cause, such as entered late, booked twice or done outside the system. Then count per cause and start with the biggest.',
          ],
          why: [
            'Each pile points to another kind of cause. Mixed together you only see a long list of differences.',
          ],
          simpler: [
            'Think of sorting laundry. First the socks that make a pair, then the pairs that do not quite match, then the single ones from the left and the right.',
          ],
          example: {
            kind: 'faded',
            text: 'A made-up grid operator compares, for one month, the work order system (A) with the control room’s list (B), by report number. 180 numbers are in both with the same end time, 14 in both with another end time, 3 only in A and 22 only in B. Of those 22, 18 were reported at night.',
            ask: 'Which pile do you take first, what do you suspect and how do you check it?',
            reveal: 'Start with the 22 that are only in B: there are many and they have something in common. One suspicion is that no work order is made at night. Take five and ask the night crew. Then come the 14 with another end time. The totals, 197 against 216, would not have told you where to look.',
          },
          pictures: [
            { id: 'perf.data.reconcile.piles', alt: 'Table of the four piles and what you do with each one: in both and equal, in both but different, only in A, only in B.' },
          ],
          ask: ['r1', 'c0', 'c2'],
        },
        {
          id: 'leads',
          title: 'Which source leads',
          teach: [
            'Choose the leading source per decision, not one winner for everything. For paying a contractor, the signed job sheet counts. For tomorrow’s planning, the planning board counts, because it was updated today. Ask of each source: who enters it, at what moment, and what is at stake for that person?\n\nWrite down the choice, with the reason.',
          ],
          why: [
            'A source can be good enough for one use and too late or too rough for another.',
          ],
          simpler: [
            'Think of getting to an appointment. For the distance you look at the map, for the traffic jam of this moment at your phone. Neither is always the best.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'excel',
          title: 'The Excel list',
          teach: [
            'Often someone keeps a list of their own “because the system is wrong”. Do not ban it at once. Ask what is in it that the system misses, such as the reason for a delay, rush jobs or an agreement with the customer.\n\nThen you choose. The field goes into the system, the list becomes official with an owner, or it stops because nobody decides anything with it.',
          ],
          why: [
            'Nobody keeps an extra list for fun. It shows what does not fit in the system.',
          ],
          simpler: [
            'Think of a note on the fridge next to the shared calendar. Before you throw it away, you ask what is on it that cannot go into the calendar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gap',
          title: 'When a gap is fine',
          teach: [
            'Not every gap has to go. If the cause is known, it is small next to what is at stake and it does not change your decision, note it with the number and move on. Agree above which limit you look again.\n\nA case with a safety risk you do look into, however small the gap is.',
          ],
          why: [
            'Finding out costs hours that do not go to the work, and some gaps change nothing in what you do.',
          ],
          simpler: [
            'Think of small change. If a few cents are missing, you do not search all evening. If your house key is missing you do, even though it is just one thing.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Which records are in the one system and not in the other?”',
      recall: [
        {
          q: 'Two systems both count 40 faults in May. A colleague says they therefore agree. What do you say?',
          options: ['You only know once the same report numbers are in both lists', 'Agreed, with equal totals there is no need to compare the records', 'Yes, if both systems were refreshed at the same time of day', 'Yes, if the number the technicians give also comes to 40'],
          answer: 'You only know once the same report numbers are in both lists',
          why: 'Missed and double records can cancel out. Only number by number do you see whether they are the same faults.',
        },
        {
          kind: 'best',
          q: 'After matching, 30 jobs are in the contractor’s list and not in your system. What is the best next step?',
          options: ['Add the 30 jobs to the system, so totals match', 'Query a few of the 30 to see what they have in common', 'Get to the bottom of the 30 one by one before you report', 'Leave them out of the count, as your system is the official source'],
          answer: 'Query a few of the 30 to see what they have in common',
          close: 'Get to the bottom of the 30 one by one before you report',
          why: 'A small handful from the pile often shows the cause, and you can then fix it for all 30. Working through every one fits when there are only a few, or when the handful shows no shared cause.',
        },
        {
          q: 'After a power cut senior management wants to know what time customers had power again. The meter in the grid says 14:10. The work order was set to “done” at 15:05. Which time do you pass on?',
          options: ['15:05, because the work order is the official record', '15:05, because until then the fault was still being fixed', 'Both, adding that the two systems do not agree', '14:10, because that time was measured in the grid itself'],
          answer: '14:10, because that time was measured in the grid itself',
          why: 'Management asks when customers had power again, and you see that in the grid. The technician perhaps cleared up after that, and filled in the work order later. So it says when the job was closed; for the contractor’s invoice that is the right source. There is no contradiction: the two systems measure different things.',
        },
        {
          q: 'A planner keeps his own list of rush jobs next to the system. His manager wants to ban it. What do you advise?',
          options: ['First ask IT to confirm the system is right, then ban the list', 'Make the list the source from now on, he knows the work', 'First find out what is in it that he cannot put in the system', 'Let the list be and do not ask about it, as long as the work runs'],
          answer: 'First find out what is in it that he cannot put in the system',
          why: 'Once you know what the list catches, you can choose: add a field, make it official or stop.',
        },
        {
          q: 'The warehouse count and the system differ by a few cheap bolts every month. The cause is known. What is sensible?',
          options: ['Trace the bolts monthly until the count and the system match again', 'Note it with the cause, and agree a limit above which you look again', 'Bring the stock in the system in line with the count without saying', 'Stop counting, since the result is the same month after month'],
          answer: 'Note it with the cause, and agree a limit above which you look again',
          why: 'The gap is known and small and changes no decision. The limit makes sure you notice when that changes.',
        },
      ],
      practice: [
        {
          q: 'You compare two lists of orders. List A comes from the work order system, list B is kept by the team leader. You sort the orders into piles to see where the gap is. Which pile does each order belong in?',
          kind: 'match',
          pairs: [
            ['Order 12: done on 3 May in A, on 4 May in B', 'In both, different'],
            ['Order 15: done on 6 May in A and in B', 'In both and equal'],
            ['Order 17: is in A, but not in B', 'Only in A'],
            ['Order 18: is in B, but not in A', 'Only in B'],
          ],
          why: 'First see whether the number is in both lists, and only then compare the date. Each pile has its own kind of cause. Only in B: someone forgot to book the order. In both but different: one of the two dates is wrong.',
        },
        {
          q: 'Two systems give a different figure for the same thing. You have to choose which of the two the team will base a decision on. Which questions help? Choose all that apply.',
          kind: 'all',
          options: ['Who enters it, and at what moment?', 'Which system counts as the official one?', 'Does the source fit what the decision asks?', 'What is at stake for the person entering it?', 'Which source gives the kindest number?'],
          answers: ['Who enters it, and at what moment?', 'Does the source fit what the decision asks?', 'What is at stake for the person entering it?'],
          why: 'Someone who only enters it a week later, or is judged on the number, is more likely to be off. And a source that measures something other than what you have to decide does not help. That a system is official or gives a nice number does not mean the number is right.',
        },
        {
          q: 'The planning system and the team leader’s list do not count the same number of jobs. You want to know where the gap comes from. Put the steps in the right order.',
          kind: 'order',
          items: ['Check that both lists use the same period and the same filter', 'Bring together the lines in both lists that have the same job number', 'Then split the lines into four piles: equal, different, only in one list, only in the other', 'Find the causes in each pile and count them'],
          why: 'If the lists cover different periods, they differ anyway and searching on makes no sense. Only when the lines sit side by side per job number do you see which pile they belong in. And per pile you look for one kind of cause, not for everything at once.',
        },
      ],
      situation: {
        scene: 'At a made-up parts manufacturer the ERP (the business system) says 91% of orders were on time. The dispatch chief’s list says 78%. Both are on the agenda of the meeting.',
        ask: 'What do you propose to the production manager?',
        model: 'I would say: let us not choose in this meeting. I first check that both lists use the same period, filter and agreed date. Then I match last month’s orders on order number and find a few causes per pile. Next week we can say per use which source leads, and what the list catches that the ERP misses.',
        rubric: [
          'Matches order by order instead of choosing between two percentages',
          'Checks period, filter and definition first',
          'Promises a choice per decision, with the reason',
        ],
        pushback: {
          lines: [
            'The ERP is the official source. That 78% is somebody’s private list.',
            'Why not just use 85% until IT sorts it out?',
          ],
          model: 'The ERP may well stay in the lead, but then I want to know why that list comes out 13 points lower. Perhaps the chief measures against the date the customer asked for. A halfway 85% is right for nobody and hides the gap. Give me a week and one month of orders.',
          rubric: [
            'Takes the list seriously as a clue',
            'Rejects averaging, with a reason',
            'Asks for a limited, concrete period',
          ],
        },
      },
      sayIt: 'In 60 seconds, explain how you take apart two numbers that contradict each other.',
      terms: [
        { term: 'Key', def: 'A piece of data that is the same in both lists and links the records, such as an order number.' },
        { term: 'Leading source', def: 'The source you agree counts for a particular decision.' },
      ],
    },
    {
      id: 'perf.data.corrections',
      gist: 'Correcting is good, changing silently is not: agree until when, by whom and with what visible trace.',
      title: 'Who may change a number?',
      pre: [
        {
          q: 'A week after the meeting a team leader finds that three faults were counted twice. What should happen?',
          options: ['Leave the old number, as it was discussed and used', 'Correct the count and make clear what was changed and why', 'Quietly remove the double records, so the system is right again', 'Settle the difference in the number for the week now running'],
          answer: 'Correct the count and make clear what was changed and why',
          why: 'If you correct it quietly, someone sees a different number from the one in his report and stops trusting it. If it says what changed and why, everyone can follow. If you settle it in this week’s number, two weeks are wrong.',
        },
      ],
      parts: [
        {
          id: 'normal',
          title: 'Correcting is normal',
          teach: [
            'Mistakes often show up later: a double record, a job in the wrong week, an end time filled in from memory. Correcting it is good work then.\n\nThe danger is in changing silently. If someone sees that last week’s number is suddenly different, with no explanation, he starts to doubt the other numbers too.',
          ],
          why: [
            'Trust comes from being able to check what happened. A number that never moves is not for that reason right.',
          ],
          simpler: [
            'Think of a bank statement. A reversed payment is no problem, you can see it there. A balance that is simply different does worry you.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rules',
          title: 'Until when and by whom',
          teach: [
            'Agree three things: until when a week can simply be corrected, for example until the Tuesday after, who does it and who hears of it. After that closing moment it can still be done, but with a reason and a message.\n\nDo not leave it only to the person who is judged on the number. A second person checks the change before it goes in.',
            'In larger organisations each kind of data has a data owner: the manager who decides what it means and who makes sure it is right. The module Data and digital manufacturing covers this under data ownership. If there is such a person, your rules for correcting go to them.',
          ],
          why: [
            'A closing moment makes sure people talk about the same number. A second pair of eyes also protects the person judged against suspicion.',
            'A rule with nobody in charge of it fades the first time it gets awkward.',
          ],
          simpler: [
            'Think of the score in a match. A player may say the count is wrong, but someone else changes the scoreboard.',
            'Think of a shared kitchen where one person decides what goes where. If you want to change the layout, you agree it with that person.',
          ],
          example: {
            kind: 'faded',
            text: 'A made-up parts manufacturer. The maintenance team leader is judged on the share of jobs finished on time. He can change end dates himself, even months back, and the old date then disappears. The controller no longer trusts the number.',
            ask: 'Which rules do you propose, and how do you bring them to the team leader?',
            reveal: 'Propose a closing moment each week, after which changes need a reason. The old date stays visible, with who and when. The planner checks the team leader’s requests and makes the changes. Add that this protects him: if someone has doubts, he can show what happened. The controller gets the list of changes every week.',
          },
          ask: ['r1', 'c1'],
        },
        {
          id: 'trace',
          title: 'A visible trace',
          teach: [
            'Leave a trace for each correction. Record five things, each in a field of its own: old value, new value, who, when and why. You do not remove the old value. A short note goes with the number: “week 12 from 31 to 28 faults: double reports”. In this example the planner on duty made the correction on 26 March.\n\nThese rules for correcting are good practice. They have not been proven in trials.',
          ],
          why: [
            'With old and new side by side anyone can see how big the change was and which way it went.',
          ],
          simpler: [
            'Think of a crossed-out amount on a receipt with initials next to it. You can still read what was there, what is there now and who changed it.',
          ],
          pictures: [
            { id: 'perf.data.corrections.trace', alt: 'Table of one correction: old value, new value, who, when and why, each on its own row.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'justfix',
          title: '“Just fix it”',
          teach: [
            'An hour before the meeting a manager says: “Put that job in last week, then we are green.” Do not just say no. Ask what really happened and check it. If the date is wrong, you correct it as agreed. If it is right, the number stays red and you help with a short explanation the manager can use in the meeting.',
          ],
          why: [
            'Often the manager above all does not want to be caught out. A good explanation gives that, without the number becoming untrue.',
          ],
          simpler: [
            'Think of a friend who asks you to say he was on time. You look together at what time it really was and help him explain it.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear in projects: “Can you just adjust that number before the meeting?”',
      recall: [
        {
          q: 'Last week’s number is three points higher today than in the meeting back then, with no explanation. What is the biggest risk?',
          options: ['The team gets a gloomier picture of last week', 'Last week’s decision has to be taken again and written down anew', 'People start to doubt the numbers that have not changed as well', 'The trend line over the quarter cannot be read with those three points'],
          answer: 'People start to doubt the numbers that have not changed as well',
          why: 'If you cannot see why one number moved, you do not know which other numbers may move.',
        },
        {
          q: 'A regional manager is judged on repair time and wants to be the only one who can correct the times. What is the best proposal?',
          options: ['He proposes changes, and someone else checks and makes them', 'Agreed, he knows the faults and is held to account', 'No number is changed afterwards, so no argument can arise', 'IT makes the change he sends in, so he stays out of the system'],
          answer: 'He proposes changes, and someone else checks and makes them',
          why: 'His knowledge is still needed, but not as the only check. Freezing everything leaves known mistakes in place. Someone who only enters what he sends in checks nothing.',
        },
        {
          q: 'A planner changes, in the system, the time at which a power cut ended. Later anyone must be able to check what happened. What do you record for that? Choose all that apply.',
          kind: 'all',
          options: ['The end time from before the change', 'The colour the number gets afterwards', 'Who changed it and on which day', 'The reason for the change', 'The appraisal of the technician on the fault', 'The end time after the change'],
          answers: ['The end time from before the change', 'Who changed it and on which day', 'The reason for the change', 'The end time after the change'],
          why: 'The trace holds old and new, who, when and why. The colour of the number and an appraisal do not belong in it.',
        },
        {
          q: 'For the quarterly report a manager wants three complaints booked as “questions”: “They were not real complaints.” What do you say?',
          options: ['Let us go through them together, and you decide which ones count', 'Fine, you know these complaints better than I do, so I will rebook them', 'I will not rebook them and will tell senior management that you asked', 'Let us check them against our definition of a complaint and note that'],
          answer: 'Let us check them against our definition of a complaint and note that',
          why: 'The manager may be right. You test that against the agreement, and the result can be traced afterwards. If the manager decides, someone with a stake sets the number.',
        },
      ],
      practice: [
        {
          q: 'About a job that is in the system as finished this week, your manager says: “Just move it to last week.” Put what you do in the right order.',
          kind: 'order',
          items: ['Ask when the people involved say the job was really done', 'Check at the source whether that answer holds', 'Change the date only if that shows it is wrong', 'Write down for the meeting what you did and why'],
          why: 'Your manager may be right, so first ask what happened. The source shows whether that answer holds, and only then do you know if the date is wrong. You can write it down once you know what you did. If you move it at once, a number changes because someone asks for it.',
        },
        {
          q: 'Every Tuesday last week’s figures are made final. On Thursday a fault turns out to be in the wrong week. What do you do?',
          options: ['Leave it, since after Tuesday the number is simply fixed', 'Move it straight away, as a single fault does not call for a message', 'Still correct it, with the reason and a message to its readers', 'Still correct it, and note the reason in your own private files'],
          answer: 'Still correct it, with the reason and a message to its readers',
          why: 'Even a final figure gets corrected when there is a mistake in it. But others may already have put the old number in a report. If they hear nothing, two numbers go round. A note to yourself does not solve that.',
        },
      ],
      situation: {
        scene: 'At a made-up grid operator the department manager calls you an hour before the meeting: “That fault on Sunday night really belongs to last week. Just move it, then we are under the limit.”',
        ask: 'What do you say, and what do you do in that hour?',
        model: 'I would say I will check it right away. I look up with the control room when the report came in and which agreement applies to the week boundary. If it belongs to last week, I move it with a reason and a note. If it belongs to this week, it stays and you get two sentences from me on what happened and what the crew is doing about it.',
        rubric: [
          'Says neither yes nor no before the facts are checked',
          'Keeps to the agreed boundary and leaves a trace',
          'Offers the manager an explanation for the meeting',
        ],
        pushback: {
          lines: [
            'It is one fault. Nobody will notice.',
            'I am your manager. I take responsibility.',
          ],
          model: 'I understand, and what we say about it is up to you. But the time of the report is fixed; neither of us can change that. If it comes out later, people will doubt our other numbers too. I will put down the real number, with two sentences you can use in the meeting to explain what happened.',
          rubric: [
            'Stays calm and does not accuse',
            'Explains the risk to trust',
            'Separates the manager’s decision from the facts',
          ],
        },
      },
      sayIt: 'In 60 seconds, tell a manager why you do not simply adjust a number, and what you will do for them.',
      terms: [
        { term: 'Closing moment', def: 'The agreed moment after which a period is only changed with a reason and a message.' },
        { term: 'Trace', def: 'The record of a change: old value, new value, who, when and why.' },
      ],
    },
  ],
};
