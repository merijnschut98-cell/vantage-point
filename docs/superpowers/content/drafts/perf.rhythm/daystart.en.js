// perf.rhythm (English, draft): topic R2 The daily start, four levels: what happens in a good start, leading it yourself, choosing where each problem goes, adding a second team.
// Levels: Basis (tenminutes) teaches the order and what does not belong. Werkkennis (leadstart) teaches standing in front of the group. Gevorderd (triage) teaches choosing where a problem goes and reading the pattern. Expert (moreteams) teaches judging the start itself before another team is added. All examples are made up.
export default {
  lessons: [
    {
      id: 'perf.rhythm.tenminutes',
      gist: 'A daily start takes ten to fifteen minutes: safety, yesterday, today, help and who does what; solving comes afterwards.',
      title: 'Ten minutes at the board',
      pre: [
        {
          q: 'A team stands at its board for a moment every morning. What is that short meeting mainly for?',
          options: ['Showing the boss what people did yesterday', 'Seeing together what is in the way today and who picks it up', 'Working out and solving yesterday’s problems with the whole group', 'Going through the month’s figures so that the goal stays clear'],
          answer: 'Seeing together what is in the way today and who picks it up',
          why: 'It is about today’s work. Reporting to the boss, solving at length and monthly figures belong to other moments.',
        },
      ],
      parts: [
        {
          id: 'purpose',
          title: 'Why you stand together',
          teach: [
            'A daily start is a short meeting of a team at its board, at the start of the day or shift. Everyone stands.\n\nYou are there to see together what is in the way of today’s work, and who will do something about it.\n\nThe daily start is the bottom layer of tiered meetings, where problems can go up a level. That is covered in Land (Tiered meetings and escalation).',
            'A daily start usually takes ten to fifteen minutes. That is habit from practice, not a research finding.\n\nNor has it been shown that a daily start improves a factory’s results. In healthcare there are signs that teams share information better through these meetings, although those studies were not strong.',
          ],
          why: [
            'Whoever hears only in the afternoon that a part is missing has lost half the day. At the start you can still divide the work differently.',
            'Then you do not promise a client more than you can deliver, and you check for yourself whether the start brings anything.',
          ],
          simpler: [
            'Think of a family that checks in at breakfast: who picks up the children, does anyone need the car? A few sentences, and after that nobody gets stuck.',
            'Think of a home remedy that many people use. It may well help, but nobody has really tested it. So you say: many people do this, see if it works for you.',
          ],
          ask: ['r0'],
        },
        {
          id: 'order',
          title: 'The order',
          teach: [
            'Keep the same order every day:\n1. Safety: is anything dangerous, or was there a near miss?\n2. Yesterday: first the actions we agreed, then the numbers.\n3. Today: what is planned, and what is missing?\n4. Who needs help?\n5. Who does what, and by when?\n\nAn action is a job someone took on, such as “Samir calls the supplier”.',
            'Why safety first? A danger can hurt someone today, and in a few minutes people are back at work.\n\nA weekly or monthly review usually opens with last time’s actions. There it is about following through over a longer time. At the board, the people about to start come first.',
          ],
          why: [
            'Nobody has to think up a fixed order. Everyone knows when it is their turn, and a skipped step shows at once.',
            'What you discuss first gets full attention and does not drop off when time runs out.',
          ],
          simpler: [
            'Think of setting off in the car. First seat belts, then what went wrong on the last trip, where you are going and who takes what. The same list every time, so nothing is forgotten.',
            'Think of a swimming lesson. The teacher first checks whether anyone is in danger, and only then whether last week’s exercise works. What can hurt now goes first.',
          ],
          pictures: [{ id: 'perf.rhythm.tenminutes.steps', alt: 'Flow of the five steps of a daily start with their minutes, from safety to who does what.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'not',
          title: 'What does not belong',
          teach: [
            'Three things are best kept out of the daily start. That is a way of working from practice, not a research finding.\n\nSolving: you name the problem and who picks it up. You work it out afterwards, with whoever is needed.\n\nReporting to the boss: the team talks to each other about the work. It is not a round for the boss.\n\nLong stories: what happened last night fits in two sentences.',
            'Researchers watched software teams. A daily meeting like this started to grate when it became reporting to the boss, ran too long or happened too often. People did find sharing and solving problems useful. At a board with the whole crew you still choose to solve afterwards, because otherwise the rest stand waiting. It was not a factory.',
          ],
          why: [
            'Whatever concerns only a few people costs the rest waiting time. If that happens often, people switch off.',
            'So you know what to watch when you stand at the board: who people are talking to, and the clock.',
          ],
          simpler: [
            'Think of half time in a match. The coach says who marks which opponent. He does not spend ten minutes training one player while the rest look on.',
            'Think of a group chat where everyone has to report every day what they did, so that one person can watch. After a while nobody types anything useful.',
          ],
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'example',
          title: 'A daily start, minute by minute',
          example: {
            kind: 'worked',
            text: 'Made-up example. A factory making metal brackets, a crew of seven. Shift leader Ans starts at 7:00.\n\nSafety, 1 minute (7:00): there is oil by press 3. Sem cleans it up now.\n\nYesterday, 4 minutes (7:01): first the actions: the new mould has been ordered. Then the numbers: 40 brackets short. Reason on the board: waiting for sheet steel.\n\nToday, 3 minutes (7:05): two rush orders. The sheet steel arrives at ten.\n\nWho needs help, 2 minutes (7:08): Noor cannot set up the new welding clamp.\n\nWho does what, 2 minutes (7:10): Sem helps Noor at 7:15. Ans calls about the steel at 7:30.\n\nDone at 7:12.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear on the floor: “Good point, but we will sort that out after this. Who needs help today?”',
      recall: [
        {
          q: 'Every morning at seven your team holds a short meeting about the work, the daily start. A technician asks: “Why does this have to be at seven? We could do it at lunch.” What is the strongest answer?',
          options: ['At seven we can still share out today’s work in another way', 'At seven the figures from yesterday are worked out most accurately', 'At seven the boss is still around to hear everyone’s story', 'At seven people are freshest and listen well to one another'],
          answer: 'At seven we can still share out today’s work in another way',
          why: 'It is about what is in the way today. In the morning you can still move people and jobs; at lunch half the day is gone.',
        },
        {
          kind: 'order',
          q: 'You hear these sentences at a daily start. Put them in the order in which they should be said.',
          items: ['“The guard on the saw has come loose.”', '“The mould is ordered, and we made 180 of the 200.”', '“This afternoon the rush order for the pump housings comes in.”', '“I am stuck on the measuring, who will look with me?”', '“So Bas looks at it with you at eight.”'],
          why: 'First the danger, then yesterday, then today, then who needs help and finally who does what.',
        },
        {
          kind: 'all',
          q: 'Which points belong in the daily start itself? Select all that apply.',
          options: ['Finding out why the milling machine has shaken for a month', 'That someone nearly fell off a step ladder yesterday', 'That the welder has to leave at eleven today', 'A summary for the boss of what people finished', 'That the sealing material for today is missing'],
          answers: ['That someone nearly fell off a step ladder yesterday', 'That the welder has to leave at eleven today', 'That the sealing material for today is missing'],
          why: 'A near miss, a gap in staffing and missing material affect today. Finding the cause of the shaking comes afterwards, and a summary for the boss is reporting.',
        },
        {
          q: 'You lead the daily start, the short morning meeting. At 7:06 an operator starts explaining step by step how he tracked down yesterday’s breakdown. You are already on today’s work. What do you do?',
          options: ['Ask him to share it afterwards with those who can use it', 'Let him finish, because his approach teaches the crew a lot', 'Say that yesterday’s breakdowns may no longer be mentioned', 'Go through with the crew whether it could have been prevented'],
          answer: 'Ask him to share it afterwards with those who can use it',
          why: 'His knowledge is useful, but to a few people. Letting him finish or checking together costs the whole crew time, and a ban stops him telling anything.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Every morning your team meets briefly at a board, the daily start. For days it has said: “press 2 misses its hourly target”. What is the best thing to do in that meeting itself?',
          options: ['Have one person check it afterwards, with a date to report back', 'Note that it is known and move on to the next point', 'Spend ten minutes with the whole crew hunting for causes', 'Have the press 2 operator explain himself to the boss'],
          answer: 'Have one person check it afterwards, with a date to report back',
          close: 'Spend ten minutes with the whole crew hunting for causes',
          why: 'Only naming it changes nothing. Searching together seems useful but holds everyone for a job two people can do. One person and a date keep the meeting short and the problem moving.',
        },
        {
          kind: 'match',
          q: 'Match each sentence from a daily start to what you do with it.',
          pairs: [
            ['“The emergency stop on line 4 does not work.”', 'Pick up at once, before anything'],
            ['“I was on that motor all night, at first I thought …”', 'Keep it short, the rest later'],
            ['“I am away tomorrow, who does the inspection?”', 'Agree a name now'],
            ['“The boss wants to know who made the most.”', 'Do not discuss at the board'],
          ],
          why: 'Danger comes first. Long stories and lists for the boss do not belong in the start, someone who is away tomorrow does.',
        },
        {
          q: 'A new team leader wants to open the daily start with the action list, “just like the monthly review”. What do you explain?',
          options: ['The action list had better stay out of the daily start altogether', 'The order does not matter as long as everyone gets a turn', 'First the numbers, since that is what the team is held to', 'At the board, today’s dangers go first and then the actions'],
          answer: 'At the board, today’s dangers go first and then the actions',
          why: 'The actions do belong, under “yesterday”. But people are about to start work, so first what can hit them.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator a crew of technicians stands at the board for half an hour every morning. The crew leader first tells what management wants, then every technician tells his whole previous day.',
        ask: 'What do you suggest to the crew leader?',
        model: 'Shall we try a fixed order tomorrow? First safety, then what is still open from yesterday, then today, who needs help and who does what. Whatever two of you can work out, you do afterwards. And in two weeks we ask the crew what they get out of it.',
        rubric: [
          'Proposes a fixed order with safety first',
          'Takes solving and long stories out of the start, but gives them a place afterwards',
          'Makes it a trial and later asks the crew itself',
        ],
        pushback: {
          lines: [
            'If they do not tell me what they did yesterday, I do not know whether any work was done.',
            'That half hour is the only time I see them all.',
          ],
          model: 'I get that, you want to know how it is going. But you do not need everyone’s whole day for that: ask what did not get finished and why. And if you want to talk with them longer, plan that separately. Then they are not all waiting for each other.',
          rubric: [
            'Takes his concern seriously',
            'Gives one short question that still shows him the work',
            'Offers another moment for what does not fit the start',
          ],
        },
      },
      sayIt: 'Explain to a crew leader in 60 seconds what goes into a daily start and what comes after.',
      terms: [
        { term: 'Daily start', def: 'The short standing meeting of a team at its board at the start of the day or shift.' },
        { term: 'Action', def: 'A job someone takes on in a meeting, with a time by which it is done.' },
        { term: 'Near miss', def: 'Something that just ended well but could have hit someone.' },
      ],
    },
    {
      id: 'perf.rhythm.leadstart',
      gist: 'Start on time, ask one person by name when it is silent, give long stories their own moment and close out loud.',
      title: 'Leading the daily start yourself',
      pre: [
        {
          q: 'It is seven, the agreed time for the daily start that you lead. Five of the eight people are at the board. What do you do?',
          options: ['Wait a moment until everyone is there, so nobody misses anything', 'Have two of the people go and fetch the others', 'Just start now with the five people already standing there', 'Skip the start and send today’s points round by mail'],
          answer: 'Just start now with the five people already standing there',
          why: 'Starting at the agreed time shows that the time counts. Whoever comes later joins in.',
        },
      ],
      parts: [
        {
          id: 'first',
          model: { id: 'perf.rhythm.leadstart.first', after: 1 },
          title: 'Your first sentence',
          teach: [
            'Start at the agreed time, with whoever is there. Whoever comes later joins in. Do not repeat anything for him in the circle.\n\nIf he missed something he needs to know, such as a danger, tell him right after the start.',
            'Have your first sentence ready beforehand. Say the time, what happens now, and ask a question:\n\n“Good morning, it is seven, we start with safety. Is anything dangerous, or did something nearly go wrong?”\n\nLet your voice go down on “we start”, so it does not sound as if you are asking permission. See How you say it (Sentence endings).\n\nThen open each step with one sentence: “Yesterday: which actions are still open?” “Today: what is missing?” “Who needs help?”',
          ],
          why: [
            'If you wait five minutes today, nobody is on time tomorrow. Those who were there pay for that.',
            'The beginning is the most nerve-racking, because everyone is looking at you. A sentence that is ready does not need searching for.',
          ],
          simpler: [
            'Think of a sports class that starts at eight. If the trainer only begins when the last one is in, the week after everyone arrives a few minutes later.',
            'Think of a talk at school. If you know the first sentence by heart, you are already under way before the nerves can strike.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'silent',
          model: { id: 'perf.rhythm.leadstart.silent', after: 0 },
          title: 'When it stays silent',
          teach: [
            'If you ask the group a question and it stays silent, count calmly to five in your head. Often someone starts then.\n\nIf nothing happens, ask one person by name something small about their own work: “Farid, what do you need at the crane today?” Do not ask why something is not finished. If he says “nothing”, thank him and move on. That is an answer too.\n\nMore about waiting is in How you say it (Silence as an instrument).',
          ],
          why: [
            'With a question to everyone, each waits for the other. A name with a small question is easy to answer.',
          ],
          simpler: [
            'Think of a birthday where you call out: who wants anything else? Nobody reacts. Ask one guest whether he wants coffee and you get an answer at once.',
          ],
          ask: ['r1'],
        },
        {
          id: 'long',
          model: { id: 'perf.rhythm.leadstart.long', after: 1 },
          title: 'When someone keeps talking',
          teach: [
            'If someone talks too long, interrupt at a breath. If none comes, calmly say his name and wait until he looks at you. Do three things in a row:\n• acknowledge it: “Good point.”\n• say where it goes: “Will you and Lotte stay behind after this?”\n• move on: “Who needs help today?”\n\nThis is called parking: the subject gets its own moment with the people it concerns.',
            'Then do what you said: make sure that talk happens.\n\nIf it is urgent or dangerous, it does not wait. Send the people who are needed at once, and finish the start with the rest.',
          ],
          why: [
            'If you only say “keep it short”, the speaker thinks his problem does not count. With names and a time it stays alive.',
            'Parking is a promise. The speaker stops because he counts on his point being dealt with later.',
          ],
          simpler: [
            'Think of a parent saying at the table: nice story about your play, tell me after dinner. The child hears that it matters, and the rest can carry on.',
            'Think of someone who promises to call back and does not. Next time you do not hang up so easily. With a fire you do not call later, you go now.',
          ],
          ask: ['r2', 'c1', 'c2'],
        },
        {
          id: 'test',
          title: 'When someone tests you',
          teach: [
            'Sometimes someone says: “You have been here a week. What do you know about this line?” Often that is a test: do you stay calm?\n\nDo not defend yourself and do not snap back. Admit what is true, ask for his knowledge and move on: “True, you know this line better. What should I watch today?”',
            'You do not need to know the work better than the team. You lead the meeting. And later someone from the line, such as the team leader, has to do this without you.',
          ],
          why: [
            'Start defending yourself and it becomes a contest with an audience. With a question you get information and keep the lead.',
            'Play the expert and people start reporting to you instead of talking to each other.',
          ],
          simpler: [
            'Think of a new referee who hears that he does not get it at all. If he argues, the match stops. If he stays calm and keeps refereeing, play goes on.',
            'Think of the chair of a neighbourhood evening. He need not know everything about sewers. He makes sure the people who do get to speak.',
          ],
          ask: ['r3'],
        },
        {
          id: 'close',
          model: { id: 'perf.rhythm.leadstart.close', after: 1 },
          title: 'Close out loud',
          teach: [
            'Close by repeating the actions out loud: who, what, when. “Sem helps Noor at 7:15. Ans calls about the steel at 7:30.”\n\n“We will look into it” is not an action. Then ask: “Who looks, and when do we hear?”',
            'Come back to it the next morning. If something was not done, ask briefly what was in the way and when it can be. If someone often does not keep what he agreed, his team leader takes that up with him separately, not in the circle. If the agreement was with you, see the lesson When an agreement was not kept in the module The conversations.',
          ],
          why: [
            'What everyone has just heard, nobody has to dig out of memory later. A wrong name gets corrected at once.',
            'Lecturing someone in the circle mainly teaches the others not to take anything on.',
          ],
          simpler: [
            'Think of the waiter who repeats your order. If something is wrong you say so now, and not when the wrong plate is in front of you.',
            'Think of a housemate who forgot the bins. You ask briefly when it will work. The big talk about chores you have later, just the two of you.',
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. At a grid operator you lead a technicians’ start for the first time. At 7:00 six of the seven are there.\n\nYou: “Good morning, seven o’clock, we start with safety. Anything dangerous or nearly gone wrong?”\n\nSilence. You count to five. “Farid, how was the work site on Mill Road yesterday?” Farid: “The fence was open.”\n\nThen Wim starts on the new cable winch and does not stop. You: “Good point, Wim. Can you and Priya look at the winch after this? Who needs help today?”\n\nAt the end: “Priya and Wim look at the winch at 7:15. Farid reports the open fence to the work planner at eight.”',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear on the floor: “Good point. Will you two stay behind after this?”',
      recall: [
        {
          q: 'Yesterday you waited ten minutes for latecomers. It is seven now and Kevin, who keeps the breakdown figures, is not there. What do you do?',
          options: ['Start, and get his figures from him after the start', 'Wait for Kevin, because without his figures something is missing', 'Start, and ask him where he was as he walks in', 'Start, and simply skip the part about yesterday today'],
          answer: 'Start, and get his figures from him after the start',
          why: 'Starting on time teaches the group that the time counts. Only his figures come later. Challenging him in the circle pulls attention off the work, and yesterday’s actions you can simply discuss.',
        },
        {
          q: 'In the daily start that you lead, you ask: “Who needs help today?” It stays silent, even after a count of five. What do you say?',
          options: ['“Come on, there must be something you could use a hand with?”', '“Okay, nobody then. Let us move quickly on to the next point.”', '“Mila, why is your report from yesterday still not finished, actually?”', '“Mila, you start the new calibration. What do you need for it?”'],
          answer: '“Mila, you start the new calibration. What do you need for it?”',
          why: 'Hearing your name with a small question, you usually answer, and others follow. After the nudge comes silence or grumbling. Moving on quickly teaches that silence is enough. The question about the report puts Mila on the spot, and the rest stay quiet.',
        },
        {
          q: 'You lead the daily start, the short morning meeting at the board. Rob has been talking for three minutes about a valve that drips now and then. The others look away. He takes a breath. What do you say?',
          options: ['“Rob, this is taking too long. At the board we keep it to two sentences from now on.”', '“Interesting. Tell me, since when has that valve been dripping?”', '“Good that you mention it. I will call the supplier myself, then it is sorted.”', '“Good that you mention it. Can you and Isa look at that afterwards?”'],
          answer: '“Good that you mention it. Can you and Isa look at that afterwards?”',
          why: 'Rob feels heard and knows when it continues. After the reproach he says nothing next time. Asking more lengthens the story. If you call yourself, the problem no longer belongs to the team and Rob waits for you.',
        },
        {
          q: 'At a client you lead the daily start of an assembly crew as the consultant. Fitter Bert says: “We used not to do this, and that went fine too.” What do you say?',
          options: ['“Your shift leader wants this, Bert, so I count on you.”', '“True, it did. What would have to come up here for this to help you?”', '“I run this daily start as it is in my assignment. Keep it short.”', '“At other clients less went wrong afterwards. I can show you that later.”'],
          answer: '“True, it did. What would have to come up here for this to help you?”',
          why: 'Bert is right where he is right and gets a question back; there is a good chance he names something. After an appeal to the shift leader he joins in sulking. Saying it is just your assignment agrees with him. Stories from elsewhere start a debate in front of the whole group.',
        },
        {
          kind: 'match',
          q: 'Match each sentence at the end of a daily start to what is still missing.',
          pairs: [
            ['“Jeroen will have a look at the pump.”', 'When it is done'],
            ['“Someone calls the customer before ten.”', 'Who does it'],
            ['“Nadia will arrange that by eleven.”', 'What exactly happens'],
            ['“Tom orders the gaskets before twelve.”', 'Nothing, this is complete'],
          ],
          why: 'An action has a name, a clear job and a time. If one is missing, ask for it at once.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Which opening sentences work at a daily start? Select all that apply.',
          options: ['“Shall we perhaps start, or do we wait a little longer?”', '“Good morning, quarter past six. Safety first: is anything dangerous?”', '“Sorry to hold you up, quickly then: is there anything about safety?”', '“Good morning, we are starting. Safety first: who has seen something?”', '“Morning, everybody. How was the weekend, anything nice?”'],
          answers: ['“Good morning, quarter past six. Safety first: is anything dangerous?”', '“Good morning, we are starting. Safety first: who has seen something?”'],
          why: 'A good opening says that you are starting and asks the first question. Hesitating, apologising or opening with the weekend keeps the group waiting.',
        },
        {
          q: 'In the daily start, the short morning meeting at the board, you asked Rob and Isa to look at a dripping valve afterwards. Rob says: “No, it is spraying now. Soon everything stops.” What do you answer?',
          options: ['“Then the whole crew talks it through now, until we know.”', '“I see, but the rule is the rule: at the board we do not solve things.”', '“Then you and Isa go now. We carry on without you.”', '“Leave that valve to me, I will make sure someone comes today.”'],
          answer: '“Then you and Isa go now. We carry on without you.”',
          why: 'Urgent does not wait, but does not need eight people either. Talking with everyone keeps Rob at the board. Standing on the rule makes him angry. If you take it over, nobody goes to look now.',
        },
        {
          kind: 'order',
          q: 'You lead the daily start, your team’s short morning meeting. A colleague talks far too long about something that does matter. Put what you do in the right order.',
          items: ['Wait until he takes a breath', 'Say that what he raises does count', 'Then give it a place: name who talks it through with him afterwards', 'Put the next question to the group', 'Afterwards, check that this talk really happens'],
          why: 'First the moment, then acknowledging, then giving the subject a place and moving on. The promise you keep afterwards.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer you lead the first few daily starts, until team leader Sara, who is standing there, takes over. Halfway through, Henk, an operator for twenty years, starts at length on the planning that is “never any good”. Others nod along.',
        ask: 'What do you say?',
        model: 'Henk, I hear that the planning is in your way, and I do not want to brush that aside. What goes wrong today because of it? … Okay. The rest is bigger than these ten minutes. Can you, Sara and the planner sit down for it at ten? Now then: who needs help today?',
        rubric: [
          'Acknowledges the problem and picks out what hits today',
          'Gives the rest its own moment with names',
          'Then moves on to the next question',
        ],
        pushback: {
          lines: [
            'I know that parking. After that you never hear of it again.',
            'You are gone again in a few weeks. Who says that talk will happen?',
          ],
          model: 'I understand you think that. That is why I am putting it on the board now: planning, you, Sara and the planner, ten o’clock. Sara hears this and she stays, so it does not hang on me. And tomorrow you hear here what came out, even if the answer is no.',
          rubric: [
            'Takes his doubt seriously without arguing',
            'Makes the agreement visible and places it with someone who stays',
            'Promises an answer at a fixed time',
          ],
        },
      },
      sayIt: 'Say your opening sentence out loud, and then the sentence with which you interrupt someone who talks too long.',
      terms: [
        { term: 'Parking', def: 'Taking a subject out of the meeting and giving it its own moment with the people it concerns.' },
        { term: 'The line', def: 'The managers and people who do and run the work every day, not the adviser.' },
      ],
    },
    {
      id: 'perf.rhythm.triage',
      gist: 'Choose quickly for each problem: fix it now, two people after, one level up or leave it; and read the pattern over weeks.',
      title: 'Fix it now, later or higher up?',
      pre: [
        {
          q: 'A team discusses the day’s problems every morning. For four weeks not one problem has been passed on to the department head. What do you know then?',
          options: ['That the team solves its problems itself and so runs well', 'That the team leader keeps problems back from his boss', 'That the threshold for reporting something was set too high', 'Little yet: it may be calm, or people no longer report'],
          answer: 'Little yet: it may be calm, or people no longer report',
          why: 'An empty board has more than one possible cause. You have to go and look on the floor before you know which.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Four ways out',
          teach: [
            'Quickly pick one of four:\n• Fix it now: small, known and safe to do. One person sees to it at once, the start carries on.\n• Afterwards, with two: digging in or more work, which the team can do itself.\n• One level up: another department is needed, or someone higher decides.\n• Leave it: not worth it, say why.\n\nGoing up a level is called escalation. The rule for it is in Land (Tiered meetings and escalation).\n\nThese four ways come from practice; research has not tested them.',
            'Ask the questions in a fixed order.\n• Can someone get hurt? Yes: make it safe first, then go on. No: next question.\n• Someone from outside needed? Yes: one level up. No: next question.\n• Small and known? Yes: fix it now. No: next question.\n• Worth the effort? Yes: afterwards, with two. No: leave it.\n\nSomeone from outside is also needed when the team may not decide on it. Never leave a safety report lying.',
          ],
          why: [
            'Without a choice a problem keeps hanging in the circle: everyone talks about it and nobody takes it. Choosing a way is not yet solving.',
            'The order prevents two mistakes: putting off something dangerous, and trying for weeks what the team cannot decide.',
          ],
          simpler: [
            'Think of the post at home. A leaflet goes in the bin, a bill you pay at once, a question about the holiday you discuss tonight together, and a leaking roof you report to the landlord.',
            'Think of something going wrong in the kitchen. First you check whether anyone can get burned. Only then whether you can fix it or a repairer has to come.',
          ],
          pictures: [{ id: 'perf.rhythm.triage.ways', alt: 'Flow of questions one below the other: on a yes the way is in the box, on a no you go down. From safety to leave it.' }],
          ask: ['r0', 'r1'],
        },
        {
          id: 'eight',
          title: 'Eight problems in one morning',
          teach: [
            'In real life problems come mixed up. Choose for each, out loud, and move on. For “afterwards” and “up” put down a name and a time at once. If something hits a customer or someone’s safety today, it does not wait until after the start.\n\nA missed hour or day? Write the reason next to it. One miss starts no hunt. If a reason keeps coming back, it becomes an action with an owner.',
          ],
          why: [
            'While people still know the reason, writing it down costs nothing. Only when something returns is looking for a fixed cause worth it.',
          ],
          simpler: [
            'Think of being late for school. Once because of a flat tyre you note it and done. If every Monday says that the bus was late, you do something about it.',
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. Daily start of a maintenance crew in a large office. This comes up:\nA. A stair handrail has come loose.\nB. The lamp above the front desk flickers.\nC. The lift company has not reacted for a week.\nD. The complaint about a draught is back for the third time and nobody knows why.\nE. Yesterday one job was left because of a cloudburst.\nF. A tenant wants the crew to move boxes as well.\nG. The fuses have run out.\nH. Someone does not like the new coffee.',
            ask: 'Which way does each problem get?',
            reveal: '• A: make it safe first: cordon it off, then repair at once.\n• B and G: fix it now, with a name and a time.\n• C and F: one level up, because the team does not decide on the contract and the crew’s tasks.\n• D: afterwards, with two.\n• E: fix it now: plan the job again and note the reason.\n• H: leave it, and say that it does not belong here.',
          },
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'nothing',
          title: 'When nothing goes up',
          teach: [
            'Look back after a few weeks. If nothing ever goes up, that is not good news in itself. Maybe there really is little. It can also be that people have given up, or quietly solve it themselves.\n\nLook around and ask: “What do you work around?”',
            'Such a makeshift fix is called a workaround: a bucket under a leak, a private list next to the system. Ask why nobody reports it. If people do not dare, that is a subject of its own.',
          ],
          why: [
            'An empty board looks just like a team without problems. Only on the floor do you see the difference.',
            'A workaround hides a problem that is not solved yet, and the next shift often knows nothing about it.',
          ],
          simpler: [
            'Think of a class where nobody ever asks a question. Maybe everything is clear, maybe nobody dares any more. You only notice when you look in the exercise books.',
            'Think of a door at home that sticks. Everyone has learned to push with a shoulder, so nobody says anything. A guest does find the door shut.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'all',
          model: { id: 'perf.rhythm.triage.all', after: 0 },
          title: 'When everything goes up',
          teach: [
            'If almost everything goes up, the team probably may decide too little itself, or does not know what it may.\n\nAgree that with the manager: what does the team decide itself, up to what amount or how much time? Write it on the board.',
            'Both patterns are rules of thumb from practice, not proven by research. See them as a reason to go and look, not as a verdict on the team or the leader.',
          ],
          why: [
            'If every small thing goes upwards, the work waits for answers and the manager’s desk fills up.',
            'A full or empty board can also have an ordinary cause, such as a quiet period or one broken machine.',
          ],
          simpler: [
            'Think of a child who asks with every sandwich whether it is allowed. Agree what it may take itself and only the real questions still reach you.',
            'Think of a fever. The thermometer says you should look further, not what you have. So a full or empty board is a reason to go and ask.',
          ],
          ask: ['r4'],
        },
        {
          id: 'back',
          title: 'The answer comes back',
          teach: [
            'Everything that goes up gets an answer on the team board: what was decided, or who is working on it and when you hear more. A no is an answer too, if the reason is with it. Why this matters so much is also in Land (Tiered meetings and escalation).',
            'If there is nothing at the agreed time, say so in the daily start and give a new time. “Not yet” is better than nothing.',
          ],
          why: [
            'Whoever reports and hears nothing back does not report next time. That is how an empty board appears while the problems are still there.',
            'The team then sees it has not been forgotten, and knows what it can count on.',
          ],
          simpler: [
            'Think of a complaint at a shop. Even if the answer is no, you are less angry with an explanation than if you never hear anything again.',
            'Think of a parcel that is late. A message with a new day calms you. If you hear nothing, you start calling yourself or give up.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What you hear on the floor: “We are not solving that here. Who takes it up, and when do we hear something?”',
      recall: [
        {
          q: 'In the daily start, the morning meeting at the board, a welder says: “Logistics swaps the gas cylinders too late again, third time this week.” What do you do with this problem?',
          options: ['Do it yourself now: the welder fetches a full cylinder from the store', 'Afterwards: two welders find out how to weld more sparingly', 'To management: another department will have to change something', 'Leave it: swapping a cylinder is part of the job and takes little'],
          answer: 'To management: another department will have to change something',
          why: 'Fetching a cylinder helps today, but it comes back. The team does not decide how logistics works, so this has to go to management.',
        },
        {
          kind: 'all',
          q: 'Which points can the team pick up itself, without anyone from outside? Select all that apply.',
          options: ['An extra colleague added to the team', 'Worn floor tape along the team’s walking route', 'Finding out why the team’s mould sometimes sticks', 'Refilling the team’s empty box of gloves', 'Moving the team’s work to another supplier'],
          answers: ['Worn floor tape along the team’s walking route', 'Finding out why the team’s mould sometimes sticks', 'Refilling the team’s empty box of gloves'],
          why: 'Tape, gloves and a sticking mould the team can handle. Someone else decides about people and suppliers.',
        },
        {
          q: 'You lead the daily start, the morning meeting at the board. The packing line made 380 of the 400 boxes yesterday, the first miss in weeks. What do you do in that meeting?',
          options: ['Start a root cause study, because a miss counts', 'Write the reason next to that day on the board and carry on', 'Write nothing down, since one day says nothing about the line', 'Ask the department head for extra people today'],
          answer: 'Write the reason next to that day on the board and carry on',
          why: 'Note the reason while people still know it. A study after one day is too much, and noting nothing makes a repeat invisible.',
        },
        {
          q: 'For six weeks a team passed not one problem on to management. On the floor you see tape around a hose and a private Excel file next to the stock system. What do you do first?',
          options: ['Ask what they work around and what stops them reporting', 'Ask the team leader to report at least one problem weekly', 'Praise the team leader because his people solve things themselves', 'Have the boss remove the tape and the Excel file'],
          answer: 'Ask what they work around and what stops them reporting',
          why: 'Tape and a private file are detours: people manage by themselves and report nothing. A compulsory point yields inventions, praise confirms the silence, and removing them leaves the problem.',
        },
        {
          q: 'Teams put problems for their manager on a board. In one team almost everything now goes up, down to a broken chair. What do you suggest?',
          options: ['Stop setting any threshold, so that the manager hears more', 'Put on the board what the team may decide itself', 'Forbid the team to report small things any more', 'A second daily meeting for the open points'],
          answer: 'Put on the board what the team may decide itself',
          why: 'The team needs room that it knows about. A ban makes it silent, and more meetings or reporting everything keeps the decision upstairs.',
        },
        {
          q: 'On Monday your team took a problem to management, with an answer promised for Wednesday. It is Wednesday and there is nothing. What do you say in the daily start, the morning meeting?',
          options: ['“Nothing heard. I am taking it off the board until there is news.”', '“They are working on it upstairs, it will be fine this week.”', '“No answer yet. I will chase it and report tomorrow.”', '“If it takes this long, just sort it out yourselves.”'],
          answer: '“No answer yet. I will chase it and report tomorrow.”',
          why: 'The team hears honestly where it stands and when it will know more. Removing it or soothing teaches that reports vanish, and you cannot hand it back if the team does not decide on it.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'In the daily start, the short morning meeting, four problems come up. Match each to what the team does with it.',
          pairs: [
            ['A cupboard door hangs on one screw', 'Solve it themselves at once'],
            ['A printer sometimes gives a vague fault', 'Dig in afterwards with two people'],
            ['The contract does not cover this pump', 'Take it to management'],
            ['Someone would rather have a blue marker', 'Let it lie'],
          ],
          why: 'Small and known you do at once, digging in you do afterwards, a contract is decided higher up, and the marker is not worth it.',
        },
        {
          kind: 'best',
          q: 'At the board it turns out that a customer may get wrong parts today. What is the best step?',
          options: ['Work it out with the whole crew before the start goes on', 'Have two people look now and say when they report', 'Put it on the board and come back to it tomorrow morning', 'Report it by mail to the department head and wait'],
          answer: 'Have two people look now and say when they report',
          close: 'Work it out with the whole crew before the start goes on',
          why: 'It hits a customer today, so it does not wait. The whole crew is also in time, but costs too many people. Tomorrow is too late, and a mail alone arranges nothing.',
        },
        {
          kind: 'all',
          q: 'What can suggest that problems are not being reported? Select all that apply.',
          options: ['A private list next to the system', 'A broken pump with a ticket in the system', 'A list with a name per action', 'A piece of cardboard under a wobbly table'],
          answers: ['A private list next to the system', 'A piece of cardboard under a wobbly table'],
          why: 'A list of one’s own and a piece of cardboard are detours: people manage by themselves instead of reporting. A pump with a ticket in the system has already been reported, and names on actions are simply good record keeping.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the crew leader says after six weeks of daily starts: “Great, nothing ever goes up with us. We sort it ourselves.” In the shed you see that every technician keeps his own little stock of cable clips in the van.',
        ask: 'What do you say to him?',
        model: 'Good that you solve so much yourselves. I do see that everyone has his own stock of clips. Do you know why? If the store delivers too slowly, the crew cannot change that itself. Shall we ask at the board tomorrow?',
        rubric: [
          'Values what the team solves itself',
          'Names the workaround as something you saw, without blame',
          'Proposes asking the team and reporting what has to go up',
        ],
        pushback: {
          lines: [
            'If I take that up, it looks as if I do not have my crew under control.',
            'They reported often enough in the past. Nothing ever came back.',
          ],
          model: 'I get that. But you are not bringing a complaint: you are bringing a fact and a question to the department head. I will first agree with him that he answers within two days, even if it is no. We put that answer on the board.',
          rubric: [
            'Takes his concern seriously',
            'Makes reporting small and factual',
            'Arranges that an answer comes back',
          ],
        },
      },
      sayIt: 'Explain the four ways to a new team leader in 60 seconds, with one example for each.',
      terms: [
        { term: 'Workaround', def: 'A makeshift fix with which people work around a problem instead of reporting it.' },
        { term: 'Owner', def: 'The person who is responsible for something; for an action, they also say when it is done.' },
      ],
    },
    {
      id: 'perf.rhythm.moreteams',
      gist: 'Add a team only when the first daily start really does something and the manager comes himself; otherwise repair first.',
      title: 'Adding a second team',
      pre: [
        {
          q: 'The daily start of one team has run for six weeks. The manager now wants one everywhere. What do you check first?',
          options: ['Whether the other team leaders know how to lead a daily start', 'Whether someone can sign daily that the start was held', 'Whether this team gets something from it and he comes himself', 'Whether the other teams can keep up the same numbers as this team'],
          answer: 'Whether this team gets something from it and he comes himself',
          why: 'If you copy a start that does nothing, you soon have more empty meetings. Boards, lists and numbers come later.',
        },
      ],
      parts: [
        {
          id: 'condition',
          title: 'The condition first',
          teach: [
            'One daily start is running and the manager wants more. Then first agree a condition: he comes to this start himself for a while, for example twice a week for four weeks.\n\nHow a manager plans fixed visits like that is in Land (Leader standard work and the gemba walk).',
            'Agree the condition before you begin, in plain words, with a date to look back. This condition, the weeks and the numbers are a way of working from practice, not a research finding.',
          ],
          why: [
            'The team sees from his visits whether the start matters. And he notices himself what a start asks for before he orders more.',
            'Afterwards a condition sounds like obstruction. Beforehand it is an agreement that you can both check.',
          ],
          simpler: [
            'Think of a child that wants a second pet. First it looks after the first for a month. Then everyone knows what it takes and whether the child is serious.',
            'Think of a trial period. You agree beforehand when you look back and at what, so that nobody later says the rules changed.',
          ],
          ask: ['r0'],
        },
        {
          id: 'which',
          title: 'Which team next?',
          teach: [
            'Choose the second team together with him. Watch three things:\n• The team leader wants it himself.\n• The team has something to coordinate every day.\n• The manager can come there too, so not at exactly the same time as the first.\n\nRolling out in waves and with a model line is in Land (Yokoten: rolling out to other lines).',
            'The team with the biggest problems seems obvious, but is often not the best choice. It is busy and tense there already. If the start fails there, the rest no longer believe in it.',
          ],
          why: [
            'With a leader who does not want it, you mainly measure his resistance, and learn nothing about whether the start works in another team.',
            'A successful second start makes the third easier. A failed one makes every next one suspect.',
          ],
          simpler: [
            'Think of having a new recipe tried out. You ask a friend who likes cooking and has time, not the one already saying it will come to nothing.',
            'Think of learning to swim. You do not start in a rough sea, because after a bad first time nobody wants to go in again.',
          ],
          ask: ['r1'],
        },
        {
          id: 'same',
          model: { id: 'perf.rhythm.moreteams.same', after: 0 },
          title: 'What stays the same',
          teach: [
            'The same for all teams:\n• for each team a fixed start time, and ten to fifteen minutes;\n• the same order, with safety first;\n• the same way to take a problem up a level.\n\nThe team fills in itself which numbers go on the board, who leads and where the board hangs. Choosing numbers is in the lesson Choosing and retiring numbers.',
            'In the Netherlands the works council sometimes has to agree before an employer introduces or changes a scheme for work meetings. Whether a daily start falls under that is a question for HR. Ask it early. This is not legal advice.',
          ],
          why: [
            'What is the same lets the manager find his way at every board. What is their own makes the team see it as its own meeting.',
            'A meeting that has to be reversed after it started costs more trust than waiting a little for an answer.',
          ],
          simpler: [
            'Think of the teams of one football club. They all play by the same rules, but every coach still picks his own line-up and captain.',
            'Think of doing work in a rented house. You ask the landlord first, because undoing it is much more work than waiting a little.',
          ],
          ask: ['r2', 'c1', 'c0'],
        },
        {
          id: 'ritual',
          title: 'A daily start for show',
          teach: [
            'A daily start can carry on without doing anything any more. You can tell a daily start for show by this:\n• nobody asks for help;\n• everyone says “nothing to report”;\n• afterwards nothing changes: no action, no other plan.',
            'One quiet morning says nothing. Watch for a few weeks and count: how often did someone ask for help, and what happened then?\n\nTell the manager what you see, without blaming anyone. Copy this team and you copy the empty form too.',
          ],
          why: [
            'From outside it looks fine: everyone is there, on time and brief. Only what happens afterwards shows whether it does anything.',
            'A verdict after one day can be chance. A count the manager can check himself.',
          ],
          simpler: [
            'Think of a gym card you scan every week without training. On the counter it looks good, but you get no stronger.',
            'Think of the weather. One sunny day does not make a summer. Only after a few weeks can you say what season it is.',
          ],
          ask: ['r3', 'c3'],
        },
        {
          id: 'repair',
          title: 'Repair first',
          teach: [
            'Repair before you expand. Ask the team what the start gives them and what it does not. Then pick one thing, for example: every request for help gets an answer within two days.\n\nAgree a date on which you look again whether a second team can follow.',
          ],
          why: [
            'People only report again when they see that reporting brings something. A poster with rules does not change that.',
          ],
          simpler: [
            'Think of a leaking bucket. You do not buy a second one of the same kind. First you close the hole, then you see whether you need more buckets.',
          ],
          example: {
            kind: 'faded',
            text: 'Made-up example. At a work preparation office a daily start has run for eight weeks in team Drawings. The manager came the first week and not since. It takes six minutes, nobody asks for help and the action list has been empty for three weeks. Now he asks: “Set one up in Purchasing on Monday too.”',
            ask: 'What do you see, and what do you propose?',
            reveal: 'This is a start for show: no questions, no actions, and the manager does not come. Propose repairing first. Ask team Drawings what would help them. Agree with the manager that he comes twice a week for four weeks and answers within two days. Fix now the date on which you decide about Purchasing, and ask the team leader there whether he wants it.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'What you hear in a project: “First make sure this start does something, then we talk about the next team.”',
      recall: [
        {
          q: 'One team has recently begun a daily start, a short meeting every morning. The manager says: “I am busy, the teams will manage. Just roll it out everywhere.” What do you propose?',
          options: ['Roll it out at once and mail him monthly about the teams', 'That he first comes to this daily start regularly for four weeks', 'Have the team leaders sign weekly that it was done', 'Wait until the teams ask for it and agree nothing until then'],
          answer: 'That he first comes to this daily start regularly for four weeks',
          why: 'His presence is the condition. A mail or a signature shows that something happens, not whether it helps, and waiting without an agreement lets it lie.',
        },
        {
          kind: 'best',
          q: 'One team’s daily start, a short morning meeting, works well. The manager wants a second team to begin and can choose from four. Which is the best second team?',
          options: ['The team with the most breakdowns, since there is much to gain', 'The team that starts at the very same minute as the first', 'The team at another site that has little to coordinate', 'The team whose leader wants it and that divides work daily'],
          answer: 'The team whose leader wants it and that divides work daily',
          close: 'The team with the most breakdowns, since there is much to gain',
          why: 'A leader who wants it and work to coordinate give the best chance. A failure at the busiest team hits all the next ones. At the same minute the manager cannot attend both, and without coordinating a meeting has little use.',
        },
        {
          kind: 'all',
          q: 'A team holds a short meeting at a board every morning, the daily start. Now a second team begins one. What do you keep the same for both teams? Select all that apply.',
          options: ['The order of the subjects', 'The numbers that are on the board', 'The person who leads the meeting', 'How a problem reaches management', 'The length and a fixed start time'],
          answers: ['The order of the subjects', 'How a problem reaches management', 'The length and a fixed start time'],
          why: 'The subjects, the length and the route to management are the same. The team chooses its numbers and chair itself.',
        },
        {
          q: 'You sit in on a team’s daily start, its short morning meeting. It takes a neat eight minutes, everyone is on time and for two weeks each has said “nothing to report”. After it, everyone carries on as usual. What do you say to the manager?',
          options: ['“This daily start runs tight, we can copy it to other teams like this.”', '“The team is not motivated. Can you have a word with them?”', '“Two quiet weeks is quite normal. Let us just start the second team.”', '“I see little happening afterwards. Shall we find out first?”'],
          answer: '“I see little happening afterwards. Shall we find out first?”',
          why: 'Tight is not the same as useful. Copying spreads a meeting that does nothing, blaming the team makes it quieter, and calling two empty weeks normal skips finding out.',
        },
        {
          q: 'A team says: “Whatever we report, we hear nothing about it.” What is your first step?',
          options: ['Agree that every report gets an answer within two days', 'Put up a poster with the agreed rules for the daily start', 'Require everyone to bring one point every morning', 'Stretch the daily start from fifteen to twenty minutes'],
          answer: 'Agree that every report gets an answer within two days',
          why: 'The team misses an answer, so you restore that. Rules, duty and extra time change nothing there.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'One team is starting a daily start, a short meeting every morning. The manager later wants a second team too. Put the steps towards that in a logical order.',
          items: ['Agree on what condition a second team may start, and on which date you look', 'Watch until that date whether the first daily start does something', 'If it does, choose together a team whose leader wants it', 'Agree with that team what is the same and what it fills in itself', 'Let the second team start'],
          why: 'First the agreement, then see whether the first is worth it, only then choose, set up and begin.',
        },
        {
          kind: 'match',
          q: 'One team already holds a daily start, a short meeting every morning. A second team wants one too and proposes something. Match each proposal to your judgement.',
          pairs: [
            ['“We start at half past seven, not at seven.”', 'Fine, the manager can attend both'],
            ['“We put other numbers on our board.”', 'Fine, the team chooses that'],
            ['“We skip safety, we work in an office.”', 'No, the subjects and their order stay'],
            ['“We mail problems to the boss on Friday.”', 'No, the route to management stays the same'],
          ],
          why: 'Time and numbers may differ. The order of the subjects and the route to management are the same for all teams.',
        },
        {
          q: 'At a client you coach the Assembly team’s daily start. Nothing comes out of it any more: nobody asks for help and nothing changes. The Packing team leader asks you to start one with his team too. What do you say?',
          options: ['“Gladly. Come and watch on Monday and then take over the Assembly board and agenda.”', '“Rather not. I think a daily start does not suit the way you work here.”', '“Gladly, but first I will help Assembly get going again. Shall we look in a month?”', '“Fine, if you then take over the Assembly one, because I have no time for two.”'],
          answer: '“Gladly, but first I will help Assembly get going again. Shall we look in a month?”',
          why: 'You keep the offer open with a time. Taking it over copies a meeting that does nothing, refusing judges too fast and swapping solves nothing.',
        },
        {
          kind: 'all',
          q: 'How do you see that a daily start is only for show? Select all that apply.',
          options: ['The meeting is finished after ten minutes', 'No request for help has come for weeks', 'Nobody works differently after what was said', 'The agenda has been the same for weeks'],
          answers: ['No request for help has come for weeks', 'Nobody works differently after what was said'],
          why: 'No questions and no follow-up point to a meeting that no longer does anything. Short is good, and a fixed agenda is how it should be.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the assembly daily start is going well. The operations manager says: “From Monday in all six departments.” He himself has come to watch twice in six weeks.',
        ask: 'What do you say to him?',
        model: 'Good that you want to take it further. With six at once I am afraid we mainly get empty boards. Shall we agree that you stand at assembly twice a week for four weeks? Then we pick one department together whose leader wants it. Friday in four weeks we look.',
        rubric: [
          'Supports the wish and says honestly what the risk of six at once is',
          'Makes his own presence the condition, concretely',
          'Proposes one next team with a date to decide',
        ],
        pushback: {
          lines: [
            'I have already promised the directors six departments.',
            'If I have to go there twice a week, I will not get to my own work.',
          ],
          model: 'Then we show the directors how we get there: assembly and a second one now, the rest when those two run well. And those two visits are a quarter of an hour each. If even that does not work out, I would not start with six yet: the teams see from you whether it matters.',
          rubric: [
            'Takes the promise and the workload seriously',
            'Shows a route the directors can follow',
            'Holds to the condition and explains why',
          ],
        },
      },
      sayIt: 'Explain to a manager in 60 seconds what he has to do himself before a second daily start comes.',
      terms: [
        { term: 'Condition', def: 'What has to be in place before you go on, agreed with a date to check it.' },
        { term: 'Daily start for show', def: 'A daily start that is still held, but where nobody asks anything and nothing changes because of it.' },
        { term: 'Works council', def: 'The elected representation of employees that has to agree first to some schemes.' },
      ],
    },
  ],
};
