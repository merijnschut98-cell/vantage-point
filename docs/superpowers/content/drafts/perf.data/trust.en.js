// perf.data (English, draft): topic D1 Can you trust the number?, four levels: every number is a little off, checking a number both ways, good enough to steer on, and scores, ratings and surveys.
// Levels: Basis (error) teaches two kinds of error. Werkkennis (twoway) teaches how to find them. Gevorderd (goodenough) teaches what they mean for a decision. Expert (ratings) teaches how much weight a judged number gets.
export default {
  lessons: [
    {
      id: 'perf.data.error',
      gist: 'A number can be off to one side or off to both sides; more data only helps with the second.',
      title: 'Every number is a little off',
      pre: [
        {
          q: 'A team rounds each stoppage down to five minutes. The manager says: “Collect six months instead of one, then it averages out.” Is that right?',
          options: ['Yes, with that many stops the rounding errors cancel out', 'Yes, if the team does not change its habit', 'No, the errors point the same way, so the gap stays', 'No, after six months nobody remembers how they were rounded'],
          answer: 'No, the errors point the same way, so the gap stays',
          why: 'Rounding down pulls each number in one direction. More numbers like that give the same average, still too low.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Two ways to be off',
          teach: [
            'A number can be off in two ways. Sometimes it leans to one side: round a stop down and you write too little each time. That is called bias. Sometimes it is too high one time and too low the next, because someone guesses from memory. That is noise.\n\nIn the drawing the true value of each stop is 12 minutes. You see what was written down when rounding down and when guessing.',
            'These are ordinary things. Someone who rounds or guesses on a busy shift does nothing wrong. The question is not who did it, but which way the number leans and whether that matters for what you want to do with it.',
          ],
          why: [
            'The two kinds ask different things of you. So first find out which one you are looking at.',
            'If you look for someone to blame, people start writing down what sounds good. Then you learn nothing more about the error.',
          ],
          simpler: [
            'Think of a clock that runs five minutes slow. It is wrong to the same side each time. Someone who guesses the time is sometimes ahead and sometimes behind.',
            'Think of a cook who salts by eye. That is not careless, it is how cooking goes. Once you taste, you know which way to adjust.',
          ],
          pictures: [{ id: 'perf.data.error.dots', alt: 'Two dot charts with a line at the true value. When rounding, the dots lie on one side; when guessing, on both sides.' }],
          ask: ['r0', 'c2'],
        },
        {
          id: 'more',
          title: 'More data does not always help',
          teach: [
            'More data helps against noise. With many guesses the high ones and the low ones cancel, and the average moves closer to the true value.\n\nAgainst bias, more does not help. If people round down, six months give the same low average as a week, it only looks more certain. You repair bias at the source: by writing things down differently, or by finding out how big it is.',
          ],
          why: [
            'A large number of lines feels convincing. It tells you something about chance, not about the side the whole lot leans to.',
          ],
          simpler: [
            'Think of a scale that shows a kilo too much. Stand on it ten times and you are very sure of something that is wrong. Only setting it to zero gets rid of it.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'spots',
          title: 'Forget, guess, choose',
          teach: [
            'Watch three weak spots when people record something. Forgetting: a short stop never reaches the list. Guessing: the operator fills it in from memory at the end of the shift. Choosing: from a list of reasons someone takes the top one, or “other”.\n\nForgetting and rounding down make the downtime too low. Choosing does not change how much downtime you count, but it does change where you think it comes from.',
          ],
          why: [
            'Each of the three asks for a different fix: easier entry, earlier entry or a shorter list of reasons.',
          ],
          simpler: [
            'Think of keeping track of spending. You forget small amounts, you guess larger ones later, and in doubt you put them under “misc”. The picture that results is not right.',
          ],
          example: {
            kind: 'worked',
            text: 'A made-up parts maker counts the downtime of press 2. The list shows three stops of 10 minutes and one of 30, filled in at a quarter to two.\n\nForgotten? Ask whether short stops belong on it. Guessed? The round numbers and the single time point that way. Chosen? Three of the four say “other”.\n\nConclusion: read the list as a lower limit, because the real downtime is probably higher. “Other” says little about the cause.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear on the floor: “I just put in a quarter of an hour or so.”',
      recall: [
        {
          q: 'A technician writes down his driving time after the shift. One day he guesses too high, the next too low. What kind of error is that?',
          options: ['Noise, because the gap goes up one time and down the next', 'Bias, because he does not measure the drive with a clock', 'No error, because over a whole week it comes out at zero', 'A choosing error, because it is he who decides what to write down'],
          answer: 'Noise, because the gap goes up one time and down the next',
          why: 'It goes both ways. There is no clock, but that alone does not make the error lean.',
        },
        {
          kind: 'best',
          q: 'A planner often enters the end date of a job a day late. A colleague wants to measure a year instead of a month to get the lead time sharp. What is the best advice?',
          options: ['Take the year, as with that many jobs the extra day drops out', 'Take the month, as too much changes in the work over a year', 'Have the planner guess this year’s end dates once again', 'Find out how often and how much later the date is entered'],
          answer: 'Find out how often and how much later the date is entered',
          close: 'Take the month, as too much changes in the work over a year',
          why: 'The error goes one way, so more jobs do not remove it. Once you know its size you can allow for it, or change how the date is entered.',
        },
        {
          q: 'The downtime list of a line lacks the stops of a few minutes, because nobody writes them down. How do you read the total?',
          options: ['As right on average, since short stops hardly weigh anything', 'As too low, so as a lower limit of the real downtime', 'As too high, because the long stops then count for more', 'As worthless, so set the list aside for now'],
          answer: 'As too low, so as a lower limit of the real downtime',
          why: 'What is missing can only make the total higher. The list stays useful as long as you know there is more.',
        },
        {
          q: 'The stops of the night shift are written down as 10, 15 or 30 minutes, one after another. What does that probably tell you?',
          options: ['The times are guessed, so do not read them to the minute', 'The line has a fixed rhythm, so the stops really take that long', 'The system counts wrong, so IT must fix it', 'The night stops are longer, so that is where you start looking'],
          answer: 'The times are guessed, so do not read them to the minute',
          why: 'Round numbers point to guessing from memory. That is normal on a busy night, and it tells you how finely you may read the number.',
        },
      ],
      practice: [
        {
          q: 'What goes with bias? Pick all the right answers.',
          kind: 'all',
          options: ['More data does not make it disappear', 'The gap keeps going the same way', 'You tackle it where things are written down', 'Over a month the gap averages out', 'It arises when someone crosses things out on purpose'],
          answers: ['More data does not make it disappear', 'The gap keeps going the same way', 'You tackle it where things are written down'],
          why: 'Bias stays however much you collect, and usually nobody means it. You change something about the writing down.',
        },
        {
          q: 'Match each example to the weak spot.',
          kind: 'match',
          pairs: [
            ['A stop of two minutes is written nowhere', 'Forgetting'],
            ['At two o’clock someone fills in the morning from memory', 'Guessing'],
            ['“Other” is clicked out of habit', 'Choosing'],
          ],
          why: 'The spot decides what you change: easier entry, earlier entry or a better list of reasons.',
        },
        {
          kind: 'best',
          q: 'A colleague says: “The operators fill in the times wrong.” What is the best answer?',
          options: ['Then we ask them to fill in the times more carefully from now on', 'Then we leave the times out until the filling in improves', 'Let’s look at when they fill them in and what that does to the times', 'Then we add a fixed extra of ten percent on top of the times they give us'],
          answer: 'Let’s look at when they fill them in and what that does to the times',
          close: 'Then we ask them to fill in the times more carefully from now on',
          why: 'Often it comes down to the moment and the form. Asking for care changes neither, and a fixed extra is a guess.',
        },
      ],
      situation: {
        scene: 'At a made-up grid operator, technicians fill in the week’s travel time on Friday, in whole hours. Your team leader wants to use the figures for the new planning and says: “There are hundreds of lines, so it averages out.”',
        ask: 'What do you say?',
        model: 'I would say: many lines help against chance differences, not against an error that goes one way. Whole hours on a Friday point to guessing, and I don’t know which way. Shall we write down a few trips on the day itself for a week and lay them next to these? That is not about the technicians, it is how the filling in is set up now.',
        rubric: [
          'Explains that more lines do not remove bias',
          'Proposes a small check to see the direction',
          'Does not make the technicians suspects',
        ],
        pushback: {
          lines: [
            'So you’re saying my technicians can’t estimate.',
            'I won’t get them to do a week of extra notes.',
          ],
          model: 'No, after a week anyone guesses roughly, me too. What matters is which way it falls. Let’s keep it small: a few trips, departure and arrival, and afterwards they see what it means for their own planning. Who among them would be willing to try?',
          rubric: [
            'Says that rough guessing is normal',
            'Keeps the check small',
            'Shows what the technicians get out of it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why six more months of data do not remove bias.',
      terms: [
        { term: 'Bias', def: 'A gap that goes the same way each time.' },
        { term: 'Noise', def: 'Chance differences that come out higher one time and lower the next.' },
      ],
    },
    {
      id: 'perf.data.twoway',
      gist: 'Check a number from the system to the floor and from the floor to the system; the second way finds what is missing.',
      title: 'Checking a number both ways',
      pre: [
        {
          q: 'You lay twenty lines from the system next to the job sheets and they all match. What do you still not know?',
          options: ['Whether the jobs in those lines were really carried out', 'Whether the customer signed the job sheets on the right day', 'Whether this is the right system', 'Whether work was done that never got into the system'],
          answer: 'Whether work was done that never got into the system',
          why: 'You started at the system. What never got in was not among your twenty lines either.',
        },
      ],
      parts: [
        {
          id: 'back',
          title: 'From system to floor',
          teach: [
            'This check is also in the lesson Why data can lie: take a few lines from the system and find out whether it happened that way. That is the first direction, system to floor. It finds lines that are wrong: a wrong time, a double report, a job marked done while people are still working on it.\n\nWhat was never entered you do not find this way. After all, you start with what is already there.',
          ],
          why: [
            'A line in the system looks like a fact. Only next to reality do you see whether it is one.',
          ],
          simpler: [
            'Think of your grocery receipt. You go down the lines: is this really in your bag? That finds an item rung up twice, but not what the till forgot.',
          ],
          ask: ['r0'],
        },
        {
          id: 'missing',
          title: 'From floor to system',
          teach: [
            'The second direction, floor to system, starts at the workplace. Watch for a while, or take a source outside the system, such as a logbook, the call records or a paper job sheet. Note what you see happen and then look up whether it was recorded. What you cannot find is what is missing.',
            'For each direction, set out where you start, what you look up and what you find. Keep it small, half a shift for instance. Say beforehand that you are checking the recording and not the people. Accountants also check both ways; using it for figures from the floor is our own translation.',
          ],
          why: [
            'This direction starts from what really happens. That way something can turn up that is in no list at all.',
            'Without an explanation, watching feels like supervision. Then people behave differently and you are checking a performance.',
          ],
          simpler: [
            'Think of guests at a party. You see who is inside and look for their name on the list. That finds who is there but was never written down.',
            'Think of a driving lesson. The instructor says in advance that he is watching your mirrors. You know what it is about and need not worry.',
          ],
          pictures: [{ id: 'perf.data.twoway.directions', alt: 'Table with the two directions: where you start, what you look up and what you find.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'lean',
          title: 'Which way it leans',
          teach: [
            'With each difference, note which way it goes. If stops are missing, the downtime on the board is too low. If a job is in twice, the count is too high. Errors that go both ways are less serious than as many errors going one way.\n\nWith a small sample (a part of the cases) you read the direction, not a sharp percentage. Write down what you found, with the count, such as: 3 of the 12 stops seen were not entered.',
          ],
          why: [
            'The direction says whether the number on the board looks better or worse than the work. You need that to read it.',
          ],
          simpler: [
            'Think of counting a bag of change. A coin too many here, one too few there: that is not bad. If money is missing each time, you want to know where it goes.',
          ],
          example: {
            kind: 'worked',
            text: 'A practice example at a made-up parts maker: the downtime of line 3.\n\nSystem to floor: ten lines followed up, nine are right, one is in twice.\nFloor to system: a morning of watching, twelve stops seen, nine found again. The three that are missing took a few minutes each.\n\nThe double line makes the number a little too high, the missed short stops make it too low. Next to the number on the board you write: short stops are missing.',
          },
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'again',
          title: 'Repeat it now and then',
          teach: [
            'A check holds for the moment you do it. After that all sorts of things change: a new crew, a different form, a busy period, or a number that suddenly matters. So repeat the check now and then, once a quarter for instance and after such a change. Agree who does it.\n\nPick different moments each time, a night shift or a busy day too.',
          ],
          why: [
            'Recording wears down without anyone noticing. If you do not look for a year, you steer on an old picture.',
          ],
          simpler: [
            'Think of the tyres of a car. Pumping them once is not enough. You look now and then, and certainly before a long drive or after hitting a kerb.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear on projects: “We checked it, what’s in there is right.”',
      recall: [
        {
          q: 'You take ten reports from the fault system and phone the technicians. Nine happened that way, one is in there twice. What have you checked?',
          options: ['Whether the faults that occurred ended up in the system', 'Whether what is in the system really happened that way', 'Whether the technicians close their reports at the agreed time', 'Whether the system keeps old reports'],
          answer: 'Whether what is in the system really happened that way',
          why: 'You went from a line to the work. A fault that was never reported was not among your ten.',
        },
        {
          kind: 'best',
          q: 'A grid operator wants to know whether urgent jobs end up in the system. Which check is best at finding the jobs that are missing?',
          options: ['Phoning the technician about a few urgent jobs from the system', 'Comparing the count with last year', 'Asking the technicians whether their urgent jobs are in the system', 'Laying the fault line’s call records next to the system'],
          answer: 'Laying the fault line’s call records next to the system',
          close: 'Asking the technicians whether their urgent jobs are in the system',
          why: 'The call records arise outside the system. They also show the job that never got in; you cannot rely on an answer from memory.',
        },
        {
          kind: 'best',
          q: 'After a morning of watching, four short stops turn out not to be entered and one is in twice. What is the best way to report that to the team leader?',
          options: ['The downtime on the board is mainly too low, from missed short stops', 'The number on the board is wrong, so we do not steer on it', 'Four stops short and one double, so on balance it is not so bad', 'The entering is sloppy, so we will have to take it up with the operators'],
          answer: 'The downtime on the board is mainly too low, from missed short stops',
          close: 'Four stops short and one double, so on balance it is not so bad',
          why: 'He needs the direction and the kind of error. Netting them off hides that short stops are missing.',
        },
        {
          q: 'After your check in March a new crew starts with a different form. What do you do with that result?',
          options: ['That result still holds, because the check has been done', 'It lapses, and the number comes off the board until next year', 'You check again, because the way of recording has changed', 'You add the error of March to the new figures from now on'],
          answer: 'You check again, because the way of recording has changed',
          why: 'Another crew and another form can bring other errors. The old result says nothing about them.',
        },
      ],
      practice: [
        {
          q: 'You check from floor to system. Put the steps in order.',
          kind: 'order',
          items: ['Say what you are going to do and why', 'Watch half a shift and note what happens', 'Look up the noted cases in the system', 'Write down what is missing and which way the number leans'],
          why: 'First explain, then watch, then look up. You know the direction only after looking up.',
        },
        {
          q: 'Match each finding to what it does to the number.',
          kind: 'match',
          pairs: [
            ['A job is in the system twice', 'The number of jobs is too high'],
            ['Short stops were not entered', 'The downtime is too low'],
            ['An end time is sometimes earlier, sometimes later than real', 'The duration is off both ways'],
          ],
          why: 'Double adds, missed takes away, and guessing goes both ways.',
        },
        {
          q: 'What can you use to find what is not in the system? Pick all the right answers.',
          kind: 'all',
          options: ['Watching at the workplace', 'The logbook of the fault line', 'A chart from the system covering a year', 'The paper job sheets of a day', 'An extract from the same system'],
          answers: ['Watching at the workplace', 'The logbook of the fault line', 'The paper job sheets of a day'],
          why: 'Those three arise outside the system. An extract and a chart show what is in it, not what is missing.',
        },
      ],
      situation: {
        scene: 'At a made-up grid operator, the system says 96 percent of faults were fixed within the agreed time. The manager says: “We went through that last month: twenty reports, and they were right.”',
        ask: 'What do you say?',
        model: 'Good, then we know that what is in there is probably right. We don’t yet know what is not in there. For one week I want to lay the calls to the fault line next to the system and see whether they are there, the awkward ones too. That takes a morning.',
        rubric: [
          'Values the check that has been done',
          'Proposes going from a source outside the system to the system',
          'Keeps it small and concrete',
        ],
        pushback: {
          lines: [
            'Why would anything not be in there? Reporting is compulsory.',
            'And if a few are missing, so what?',
          ],
          model: 'Compulsory does not mean it works out on a busy night, and that is nobody’s fault. If a few are missing, I want to know whether they are the long faults, because then 96 looks too good. If they are random ones, we can use the number with a short note.',
          rubric: [
            'Makes no reproach of the missing reports',
            'Explains which way the number could lean',
            'Says what you do with each outcome',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a check that starts in the system does not find what is missing.',
      terms: [
        { term: 'System to floor', def: 'Checking lines from the system against the work itself: did this happen?' },
        { term: 'Floor to system', def: 'Looking up in the system what you see happen: was this recorded?' },
      ],
    },
    {
      id: 'perf.data.goodenough',
      gist: 'Put the possible error next to the decision: if the error does not change the decision, the number is good enough.',
      title: 'Good enough to steer on?',
      pre: [
        {
          q: 'The board says 78 percent and the action line is 90. The number may be a few points off. What does that mean for the action?',
          options: ['Repair the number first, as you cannot work with a gap in it', 'The action goes ahead, as a few points more still do not reach 90', 'The action waits until you know how many points the gap really is', 'The action is dropped, as the gap could also make the number higher'],
          answer: 'The action goes ahead, as a few points more still do not reach 90',
          why: 'A few points change nothing about what you do here. You may repair it, but the action need not wait.',
        },
      ],
      parts: [
        {
          id: 'beside',
          title: 'The error next to the decision',
          teach: [
            'A number need not be perfect, but it must be good enough for what you do with it. Take a limit of 90 and a gap of up to 3 points either way.\n\nIf the number on the board is 78, the true value is 75 to 81. It stays below. Does the error matter? No. If it is 91, the true value is 88 to 94. The number can be below. Yes, now the error matters.',
            'And a check without errors is no proof. Look at 20 lines picked at random and find no error, and still up to about 14 in 100 lines can be wrong (at 95 percent confidence). More on this in the lesson Measuring before concluding.',
          ],
          why: [
            'That way your time goes to errors that change something. The others need nothing from you right now.',
            'A small sample can easily miss errors. Finding nothing is different from nothing being wrong.',
          ],
          simpler: [
            'Think of a bridge three metres high. If your lorry is two metres, a centimetre does not matter. If it is nearly three, you want to know exactly.',
            'Think of apples in a crate. You pick up a few and they are sound. That is good news, but a rotten one may still lie at the bottom.',
          ],
          pictures: [{ id: 'perf.data.goodenough.range', alt: 'Table: at 78 the number stays below the limit of 90, at 91 it can be below it.' }],
          ask: ['r0', 'c0', 'c2'],
        },
        {
          id: 'choices',
          title: 'Four choices',
          teach: [
            'You have four choices. Use it: the error does not change the decision. Use it with a note: usable, but the reader must know something. Repair it first: the error can turn the decision round and you can fix it. Stop showing it: the number cannot be repaired and sends people the wrong way.\n\nNot showing it is a choice too. A number that stays up keeps counting.',
          ],
          why: [
            'Without the four choices it stays at “the data aren’t right”, and nothing happens or it all just carries on.',
          ],
          simpler: [
            'Think of a fuel gauge that acts oddly. You can trust it, remember that it reads high, have it fixed, or rather count the kilometres.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'note',
          title: 'Writing a note',
          teach: [
            'A good note says three things: what may be wrong, which way the number leans and what that means for the decision. For example: “Short stops are missing, so the real downtime is higher. For choosing which line to tackle first that makes little difference.”\n\nPut it with the number itself, not in an appendix. “Data may be inaccurate” helps nobody.',
          ],
          why: [
            'The reader decides with what he sees. If the warning is somewhere else, he decides without it.',
          ],
          simpler: [
            'Think of a slip of paper on a coffee machine. “May be broken” says little. “Gives no change, pay the exact amount” tells you what is wrong and what to do.',
          ],
          ask: ['r2'],
        },
        {
          id: 'engineer',
          title: 'Questions for the engineer',
          teach: [
            'If the number comes from a gauge, such as a calliper or a sensor, you are not the expert. Ask questions. When was the gauge last checked? Do two people get the same value on the same product? How large is the measurement error compared with the margin we decide on?\n\nThe engineer explains what the answers mean technically. More in the lesson Gauge studies beyond the headline number.',
          ],
          why: [
            'With these questions you help him put the error next to the decision, without taking over his trade.',
          ],
          simpler: [
            'Think of the garage. You need not understand the engine to ask when this was checked, how sure they are and whether it matters for your trip.',
          ],
          ask: ['r3'],
        },
        {
          id: 'five',
          title: 'Five questions for any number',
          teach: [
            'When someone shows you a number, ask five questions.\n\n1. Where does it come from?\n2. What counts, and what does not?\n3. What is missing?\n4. Which way would a mistake lean?\n5. Which decision hangs on it, and would the mistake change that decision?\n\nThis is a handy list from practice, not tested in research. If you send a number to the board yourself, use the check from the lesson Who owns the definition?',
          ],
          why: [
            'The last question makes the other four useful: an error matters if it changes what you do.',
          ],
          simpler: [
            'Think of buying a used car. You ask where it comes from, what is included, what is missing, what looks better than it is and whether that changes your choice.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. A maintenance manager shows you: 92 percent of preventive maintenance is on time, the limit is 90. You find that a job with a moved date counts as on time, and that this concerns about 5 in 100 jobs.',
            ask: 'Pick one of the four and write the note.',
            reveal: 'Repair it first, and use a note until then: without the moved jobs the number may be around 87, below the limit.\n\n“Moved jobs count as on time, so the real number is lower and possibly below 90. Doing nothing is therefore not safe.”',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'What you hear on projects: “The figures aren’t quite right, but they’re what we have.”',
      recall: [
        {
          kind: 'best',
          q: 'The action line for delivering on time is 95. The board says 96 and the number may be a few points off. What is best to say?',
          options: ['The number is above the line, so nothing needs to happen now', 'The number has an error in it, so it is no use for any kind of decision', 'A few points is not much, so treat 96 as a firm result', 'The error can turn the decision, so first find out which way it goes'],
          answer: 'The error can turn the decision, so first find out which way it goes',
          close: 'The number is above the line, so nothing needs to happen now',
          why: 'Close to the line a small error can change the answer. Far from it, it would not have mattered.',
        },
        {
          kind: 'best',
          q: 'A figure on waiting time lacks a whole crew, and that cannot be repaired. The team uses it to set the order of the work. Which choice fits best?',
          options: ['Stop showing it, and tell the team why it has been removed', 'Use it as it is, since figures for some crews beat nothing', 'Show it with a footnote and keep setting the order by it', 'Fill it in yourself with an estimate for the missing crew'],
          answer: 'Stop showing it, and tell the team why it has been removed',
          close: 'Show it with a footnote and keep setting the order by it',
          why: 'The number sets the order wrong and cannot be repaired. A footnote does not change what people do with it.',
        },
        {
          q: 'Short stops are not entered and the number goes on the board anyway. Which note helps the reader most?',
          options: ['The data on downtime may be inaccurate in some respects', 'People are working hard at the moment on the entering of short stops', 'Short stops are missing, so the real downtime is higher than this', 'The number comes from the fault system, extract of Monday'],
          answer: 'Short stops are missing, so the real downtime is higher than this',
          why: 'That sentence says what is missing and which way it leans. The other three do not say how to read the number.',
        },
        {
          q: 'An engineer supplies dimensions of a part, and you are deciding on a tight margin. Which question do you ask him?',
          options: ['Can you take the dimensions again until they fall within the margin?', 'How big is the measurement error if you put it next to that margin?', 'May I recalculate the dimensions myself with the gauge’s formula?', 'Are you sure the operator has not made a mistake in measuring?'],
          answer: 'How big is the measurement error if you put it next to that margin?',
          why: 'It puts the error next to the decision. Measuring again until it fits and suspecting someone do not help.',
        },
        {
          q: 'A supplier shows 99 percent on time and you have to decide whether you can build on it. Which question gets you furthest?',
          options: ['How many deliveries is this year’s number based on?', 'Can you show this number month by month?', 'Who on your side calculated and checked the percentage?', 'What is counted, and which deliveries are left out?'],
          answer: 'What is counted, and which deliveries are left out?',
          why: 'What falls outside the count can explain a high percentage. Totals and months say nothing about that.',
        },
      ],
      practice: [
        {
          q: 'The limit is 90. Each option shows where the true value of a number may lie. For which does the error matter? Pick all the right answers.',
          kind: 'all',
          options: ['67 to 73', '85 to 91', '89 to 95', '94 to 100', '88 to 94'],
          answers: ['85 to 91', '89 to 95', '88 to 94'],
          why: 'In those three the limit of 90 lies within what is possible. The others lie wholly below or above it.',
        },
        {
          q: 'Match each state of affairs to the choice that fits.',
          kind: 'match',
          pairs: [
            ['The gap does not change the decision', 'Use it'],
            ['The reader must know something to read it well', 'Use it with a note'],
            ['The error can turn the decision round and can be fixed', 'Repair it first'],
            ['Cannot be repaired and sends people the wrong way', 'Stop showing it'],
          ],
          why: 'The choice depends on two things: does the error change the decision, and can you repair it.',
        },
        {
          kind: 'best',
          q: 'You have checked 20 job sheets picked at random and found no error. What is best to tell the manager?',
          options: ['We found nothing, but a share of the sheets may still be wrong', 'This proves that the recording is good, so the checking can now stop', 'Twenty sheets says nothing, we must go through the whole pile', 'The share of errors is zero, so we can put that on the board'],
          answer: 'We found nothing, but a share of the sheets may still be wrong',
          close: 'Twenty sheets says nothing, we must go through the whole pile',
          why: 'Twenty clean sheets is good news, not proof. Whether that is enough depends on the decision.',
        },
        {
          q: 'A colleague reports: “90 percent of complaints are solved within a week.” Which questions help you decide whether you can steer on it? Pick all the right answers.',
          kind: 'all',
          options: ['Which decision do you take with this percentage?', 'Which complaints are not counted?', 'Are there complaints that stay out of the system?', 'Is it higher than last month’s figure?', 'Do other departments have a percentage like this?'],
          answers: ['Which decision do you take with this percentage?', 'Which complaints are not counted?', 'Are there complaints that stay out of the system?'],
          why: 'What counts, what is missing and which decision hangs on it tell you whether to steer on it. A comparison does not.',
        },
      ],
      situation: {
        scene: 'On Monday a plant manager wants to decide whether line 2 gets extra maintenance. The board says 89 percent availability, the action line is 85. You know that short stops are not entered.',
        ask: 'What do you tell him?',
        model: '89 looks above the line, but short stops are not in it, so the real value is lower. I don’t know yet by how much. Let’s watch half a shift this week before we decide on Monday. If that is not possible, I will note next to the number that it is 89 at most and that line 2 may be below 85.',
        rubric: [
          'Puts the error next to the line and the decision',
          'Says which way the error goes',
          'Chooses what happens to the number and makes it concrete',
        ],
        pushback: {
          lines: [
            'It says 89, that’s above 85. Done.',
            'Then I won’t trust a single number of yours any more.',
          ],
          model: '89 is what was entered, and the missed stops bring it down. The number is not worthless: read it as an upper limit. If the short stops add up to little, you are right and nothing changes. Shall we look at it together on Wednesday?',
          rubric: [
            'Explains what the number does tell',
            'Says when the manager is right',
            'Proposes a fixed moment',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when an error in a number matters.',
      terms: [
        { term: 'Note', def: 'A short sentence next to a number that says how to read it.' },
        { term: 'Gauge', def: 'An instrument you measure with, such as a calliper or a sensor.' },
        { term: 'Action line', def: 'An agreed value at which you start doing something.' },
      ],
    },
    {
      id: 'perf.data.ratings',
      gist: 'A score is a judgement with a number; see who judged and who did not answer before you hang a target on it.',
      title: 'Scores, ratings and surveys',
      pre: [
        {
          q: 'A department’s tidiness score rose from 3 to 4. In the same month a new auditor arrived. What can you say?',
          options: ['The workplace has improved, because a 4 is higher than a 3', 'The new auditor is less strict, so the score is not valid', 'You do not know whether the work or the scorer has changed', 'The rise in the score is too small to say anything about'],
          answer: 'You do not know whether the work or the scorer has changed',
          why: 'Two things changed at once. The number does not show which of the two moved the score.',
        },
      ],
      parts: [
        {
          id: 'judged',
          title: 'A judgement with a number',
          teach: [
            'Some numbers you do not count, you give them: an audit score, satisfaction, a risk score. Someone looks, judges and picks a number. A 5S score (how tidy and orderly a workplace is) is such a number.\n\nThe number looks hard, but there is a person in between. With a score like this, ask: who gave it, by which description and when? Without those three you know little about what the number means.',
          ],
          why: [
            'A 3.4 invites you to calculate and compare, while it started as someone’s impression.',
          ],
          simpler: [
            'Think of marking a restaurant. One gives an eight for the same plate that another gives a six. Who gave it belongs with the number.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'scorer',
          title: 'Other person, other score',
          teach: [
            'If a score changes, the work may be different, or the scorer may be. Have two people score the same places separately. In the drawing (a made-up example) assessor B scores higher than assessor A everywhere. After a change of assessor, a jump then says little.\n\nTest this in your own plant; how big the difference is there you only know after the test. How to test it is in the lesson Do two people say the same?',
            'Make the description sharper: what do you see at a 2 and what at a 4? Practise together on the same spot and talk through the differences. Note with each score who gave it.',
          ],
          why: [
            'As long as two people score the same thing differently, you are partly measuring the scorer.',
            'With the same examples in mind people come closer together, and later you can see who scored.',
          ],
          simpler: [
            'Think of two judges at a diving contest. If one scores higher each time, the result depends on who is sitting there. So they agree beforehand what a good dive is.',
            'Think of sorting laundry. “Dirty” means one thing to one person and another to the next, until you look at a few items together and agree what goes in which basket.',
          ],
          pictures: [{ id: 'perf.data.ratings.scorers', alt: 'Lying bars: four workplaces, scored by two assessors. Assessor B scores higher at each place.' }],
          ask: ['r1', 'r2'],
        },
        {
          id: 'silent',
          title: 'Who did not answer',
          teach: [
            'In a survey it matters who answered, but also who did not. A low response rate (the share who filled it in) does not by itself make the result biased, and a higher one does not rule out bias. Groves showed this in 2006 for household surveys in the US. That you may read staff and customer surveys the same way is our own step.\n\nSo ask: who is missing, and would they answer differently? Think of the night crew or customers who have already left.',
          ],
          why: [
            'Bias arises when the silent think differently from those who answer. The percentage itself does not say whether that is so.',
          ],
          simpler: [
            'Think of asking those still there at midnight whether the party was fun. Whoever went home early is not counted, and may have said something else.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'talk',
          title: 'Talk or target',
          teach: [
            'A score like this is good for opening a talk: what did the auditor see, what does the team think, what is changing? As a target someone is judged on, it is weaker. It then pays to choose the scorer, to tidy up just before the audit or to ask happy customers.\n\nMake it a target only once scorers agree, the description is fixed and something countable stands next to it. More in the lesson When the number becomes the goal.',
          ],
          why: [
            'A judgement is easier to influence than a count. The more hangs on it, the more that starts to play a part.',
          ],
          simpler: [
            'Think of a mark for how tidy a child’s room is. As a chat it works fine. Tie pocket money to it and the mess goes under the bed.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. The board wants to make the maintenance department’s satisfaction score a target: an average of 8. It is now 7.4, with a 30 percent response, mostly from departments with few faults.',
            ask: 'What do you advise?',
            reveal: 'No target yet. First find out who did not answer, above all the departments with many faults. For now use the score to start a talk with those departments, and put next to it what you can count, such as faults that come back.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear on projects: “We’ve gone from a 2.8 to a 3.9.”',
      recall: [
        {
          q: 'A job’s risk score drops from 12 to 6 after a meeting. What do you want to know before you report that as an improvement?',
          options: ['Whether the score of 6 is below last year’s average', 'What has changed in the work, and who gave the score', 'Whether the job with this score has since been marked done', 'How long the meeting took and who wrote down the agreements'],
          answer: 'What has changed in the work, and who gave the score',
          why: 'A risk score is a judgement. If nothing changed in the work, only the judgement has moved.',
        },
        {
          kind: 'best',
          q: 'Auditor Sam gives a line a 4, auditor Noor gives the same line a 2 that same morning. What is the best proposal?',
          options: ['Take the average of the two and report that as the score', 'Let Sam give the score from now on, as he is on the floor most', 'Scrap the scores, since people see this differently anyway', 'Score the same spot together and sharpen the description'],
          answer: 'Score the same spot together and sharpen the description',
          close: 'Take the average of the two and report that as the score',
          why: 'The gap tells you the description leaves room. An average hides that, and the next gap will come back.',
        },
        {
          q: 'After a change of auditor the scores of the departments all jump a point at once. Which reading is the most careful?',
          options: ['The new auditor may score more generously, so do not just compare', 'The departments have tidied up together, so that may be celebrated', 'The old auditor was too strict, so add a point to his scores', 'The jump is chance and will disappear by itself next month'],
          answer: 'The new auditor may score more generously, so do not just compare',
          why: 'A jump across the whole group at once fits a different scorer. You know for sure only when both score the same places.',
        },
        {
          kind: 'best',
          q: 'A customer survey has a response of 80 percent and gives an 8.2. What is best to tell the board?',
          options: ['With 80 percent the 8.2 is reliable enough to steer on', 'Without a full response the result may not be put on the board', 'First see who the 20 percent are and whether they would differ', 'Count the silent 20 percent as an 8.2 and report it that way'],
          answer: 'First see who the 20 percent are and whether they would differ',
          close: 'With 80 percent the 8.2 is reliable enough to steer on',
          why: 'A high response helps, but rules nothing out. If it is the unhappy customers who are silent, 8.2 is too good.',
        },
        {
          kind: 'best',
          q: 'A manager wants to give team leaders a target on the tidiness score of their own department. What is the best proposal?',
          options: ['Bring in the target and have team leaders score each other’s department', 'First use it to talk, and set a target only once scorers agree', 'Drop the scores, since a judgement is no number', 'Bring in the target with a higher norm, so that tidying up pays more'],
          answer: 'First use it to talk, and set a target only once scorers agree',
          close: 'Bring in the target and have team leaders score each other’s department',
          why: 'Without agreement the target also measures who scored. Scoring each other does not solve that and adds an interest.',
        },
      ],
      practice: [
        {
          q: 'Which numbers are mainly someone’s judgement? Pick all the right answers.',
          kind: 'all',
          options: ['The satisfaction mark of a customer', 'The number of faults reported', 'The seriousness someone gives a report', 'The risk score of a job', 'The audit score of a workplace'],
          answers: ['The satisfaction mark of a customer', 'The seriousness someone gives a report', 'The risk score of a job', 'The audit score of a workplace'],
          why: 'Those four are given by someone. The number of faults you count, though counting can go wrong too.',
        },
        {
          q: 'Match each situation to what you do.',
          kind: 'match',
          pairs: [
            ['Two people score the same spot differently', 'Sharpen the description and practise together'],
            ['A new scorer and a jump in the score', 'Do not report the jump as an improvement yet'],
            ['The night crew hardly filled in the survey', 'Find out whether that crew would answer differently'],
          ],
          why: 'Each situation first asks about the people behind the number: who judged, and who stayed silent.',
        },
        {
          kind: 'best',
          q: 'A team finds the audit score unfair and wants to stop using it. What is the best proposal?',
          options: ['Stop the score, since a judgement does not convince the team', 'Keep the score as it is', 'Show the score to management from now on and not to the team', 'Agree together what a 2 and a 4 are and talk about them'],
          answer: 'Agree together what a 2 and a 4 are and talk about them',
          close: 'Keep the score as it is',
          why: 'That makes the judgement possible to follow and keeps the talk alive. Stopping or hiding it takes that away.',
        },
      ],
      situation: {
        scene: 'At a made-up parts maker, the tidiness score of assembly has risen from 2.8 to 3.9. The production manager wants to report this as a success on Monday. You know that since last month a different colleague has been scoring.',
        ask: 'What do you say?',
        model: 'Great if it really is better, and I would like us to be able to show that. Only, someone else scored last month. Let’s have both assessors score the same workplaces this week. If they are close together, you can report the rise with confidence. If not, we report what has visibly changed.',
        rubric: [
          'Asks who scored without suspecting anyone',
          'Proposes comparing the two assessors',
          'Says what can be reported in the meantime',
        ],
        pushback: {
          lines: [
            'The team has worked hard. Do you want to take that away?',
            'There’s no time for that before Monday.',
          ],
          model: 'No, I want their work to stand: a score that falls over later takes away more. For Monday we name two visible changes with the team, and we add that someone else did the scoring. We do the comparison afterwards.',
          rubric: [
            'Recognises the team’s work',
            'Offers something that is possible by Monday',
            'Keeps mentioning the other assessor',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when a score may open a talk but should not be a target.',
      terms: [
        { term: 'Audit score', def: 'A number an assessor gives after looking at a workplace or process.' },
        { term: 'Response rate', def: 'The share of the people asked who filled in the survey.' },
      ],
    },
  ],
};
