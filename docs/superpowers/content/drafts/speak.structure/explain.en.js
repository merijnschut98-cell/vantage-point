// speak.structure (EN), topic explain: Explaining. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.structure.picture',
      gist: 'Start an explanation from something the listener already knows, and only then name the technical term.',
      title: 'Picture first, then the term',
      pre: [
        {
          q: 'At the coffee table Fatma from admin asks: “What do you lot mean by ‘first time right’?” How do you start?',
          hint: 'What was she busy with at her own desk yesterday?',
          options: [
            '“It’s the share of products that get through the process without any repair.”',
            '“That’s a Lean concept, it belongs with quality and with rework and so on.”',
            '“Think of a form that comes back three times. We want it right in one go.”',
            '“In short, it means quality is properly arranged at the source already.”',
          ],
          answer: '“Think of a form that comes back three times. We want it right in one go.”',
          why: 'A form that keeps coming back is something she knows from her own desk. The other sentences are roughly right, but they use new words to explain a new word.',
        },
      ],
      parts: [
        {
          id: 'known',
          title: 'Start from something known',
          teach: [
            'Fatma asks why you want to work in smaller batches. You say: “It brings the lead time down.” She nods politely.\n\nStart with something she knows: “Picture a ferry that only leaves when it is full. Whoever drives on first waits longest. Our parts wait like that for the rest of their batch.”\n\nThat familiar thing is your picture. Take one from her life, not from yours.',
          ],
          why: [
            'Something new is easier to keep when you can hang it on something old. That is experience from explaining, not something measured here.',
          ],
          ask: ['r0'],
        },
        {
          id: 'term',
          title: 'Then name the word',
          teach: [
            'Once she has seen the ferry, give her the word too: “The parts that wait together, we call a batch.” She will hear it next week anyway.\n\nThe word from your trade is the technical term. Say it once and then stick to it. Switch between “batch”, “lot” and “run”, and she thinks they are three different things.',
          ],
          why: [
            'With the word she can join in later and ask her own questions. Without it, it stays a chat at the coffee table.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Wouter, new in sales, asks Iris: “Why does a quote take us three weeks?”\n\nFirst try: “Because of the waiting times between departments.” Wouter: “Right.”\nSecond try: “Picture a laundry basket you only wash when it is full. Your favourite jumper waits too. Your quote waits like that for the others in the tray. That tray of waiting work we call work in progress.”\n\nWouter says: “So I shouldn’t save mine up till Friday.”',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'curse',
          title: 'Why knowing gets in the way',
          teach: [
            'Tap a well-known song on the table. You hear the tune in your head; the other person hears tapping.\n\nElizabeth Newton had people do this at Stanford in 1990: of 120 songs, listeners guessed 3. The tappers expected about half.\n\n“Lead time” works the same way. You hear a whole process behind it, your colleague hears a word. This is called the curse of knowledge.',
          ],
          why: [
            'You can’t switch off what you know. That is why your own explanation feels clear. Ask someone outside your trade to listen to it.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'say',
          title: 'Explain one yourself',
          teach: [
            'Now a round of Explain it. You get a concept from your trade and a person who has to understand it.\n\nBefore the clock starts, find something that person already knows. Begin there. Name the word only once the picture stands, and then stick to that word.',
          ],
          why: [
            'Under time pressure you reach for the textbook definition. Have your picture ready and you start there instead.',
          ],
          drill: { id: 'explain', promptId: 'concept:c02' },
          ask: ['r4'],
        },
      ],
      said: 'What you hear after an explanation full of jargon: “Yes, yes. And what is that in plain English?”',
      recall: [
        {
          q: 'A colleague in finance asks why a lot of half-finished work is a problem. Which opening starts from something she already knows?',
          hint: 'What does her own department do with money?',
          options: [
            '“Think of bills you have paid up front and not been paid back for.”',
            '“That is the work we have started on and not yet finished.”',
            '“It is one of the kinds of waste we tell apart in our line of work.”',
            '“We have about forty half-finished orders lying in the hall right now.”',
          ],
          answer: '“Think of bills you have paid up front and not been paid back for.”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'Paying up front and waiting for your money is her world. The forty orders are good to mention next, but they don’t yet say why that is bad.',
        },
        {
          q: 'You used the ferry to show why waiting for a full batch costs time, and he nods. What do you do with the word “batch”?',
          hint: 'Where will this colleague run into that word this week?',
          options: [
            'Leave it out, because the ferry picture was already enough',
            'Add “lot” and “run” too, so he gets to know the three words',
            'First explain where the word comes from and who coined it',
            'Say it once with the picture and keep using that same word',
          ],
          answer: 'Say it once with the picture and keep using that same word',
          why: 'He will hear it on the floor anyway, so give it to him. Three words for one thing sound like three things.',
        },
        {
          q: 'You drew a diagram of the process and find it crystal clear. Your colleague in HR gets little from it. What is probably going on?',
          hint: 'Think of what you hear while tapping, and what she hears.',
          options: [
            'She has too little attention to spare for it right now',
            'You fill the gaps yourself with things you already know',
            'The diagram is too big to take in properly in one look',
            'She has simply less experience with diagrams like that',
          ],
          answer: 'You fill the gaps yourself with things you already know',
          why: 'For you every box comes with a story. For her it is a box with a name in it. Attention or experience may play a part, but they don’t explain why it is so clear to you.',
        },
        {
          q: 'It is a new colleague’s first day. Which sentences can he follow without further explanation? Pick all the right ones.',
          kind: 'all',
          hint: 'Is there a word in it you didn’t know on your own first day?',
          options: [
            '“We are going to map the root cause of the NOKs.”',
            '“We are working out why these parts were rejected.”',
            '“You now often spend ten minutes searching here.”',
            '“The OTIF has to go up before we meet the SLA.”',
            '“The customer wants it to arrive on the agreed day.”',
          ],
          answers: [
            '“We are working out why these parts were rejected.”',
            '“You now often spend ten minutes searching here.”',
            '“The customer wants it to arrive on the agreed day.”',
          ],
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'Rejecting, searching and arriving on time are things anyone knows. The other two hold an abbreviation or a term he doesn’t have on day one.',
        },
        {
          q: 'In your recording you hear that you explain the concept with two other technical words. What do you do the second time?',
          hint: 'What does your colleague hear at the moment you say those words?',
          options: [
            'Explain those two words as well, one after the other',
            'Swap those two for something the other person knows',
            'Talk a bit more slowly, so he can think along with you',
            'Move the explanation of those two right to the front',
          ],
          answer: 'Swap those two for something the other person knows',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'Explaining two new words to explain a third costs time and makes it three times as hard. Slowing down doesn’t help if he doesn’t know the words.',
        },
      ],
      practice: [
        {
          q: 'Match each concept to a picture that someone outside the trade already knows.',
          kind: 'match',
          hint: 'For each concept, think of what goes wrong or gets counted.',
          pairs: [
            ['Standard work', 'A recipe you are allowed to improve'],
            ['Rework', 'An email you have to send a second time'],
            ['Inventory', 'A full freezer: paid for, not yet eaten'],
          ],
          why: 'Each picture shows the main thing: the agreed way, the double work and the money that is waiting.',
        },
      ],
      situation: {
        scene: 'Fatma from admin asks why an order takes two weeks with you when the work itself is an afternoon. The rest of the time the order sits waiting for others. In your trade the whole time from start to finish is called lead time.',
        ask: 'Explain it to her in a few sentences.',
        model: '“You know the queue at the till? Paying takes a minute, but you stand there ten. Our order is like that: an afternoon of work, the rest is waiting for others. That whole time from start to finish we call the lead time.”',
        rubric: [
          'You start with something she lives through herself',
          'You name the technical word only after the picture',
          'There is no second technical word in your explanation',
        ],
      },
      sayIt: 'Which work word did you use on an outsider this week? Say a picture to them first, then the word. The concept from the round is in Engineering, in “The bottleneck sets the output”.',
      terms: [
        { term: 'picture', def: 'Something the listener already knows that you use to show the new thing.' },
        { term: 'technical term', def: 'A word that means something exact in your trade and says little outside it.' },
      ],
    },
    {
      id: 'speak.structure.floor',
      gist: 'On the floor, say in a minute what it is, where the other person sees it and what changes for him today.',
      title: 'Sixty seconds on the floor',
      pre: [
        {
          q: 'On the line at a coffee roaster Wouter asks: “FIFO, what is that again?” What helps him most?',
          hint: 'What can he look at while you talk?',
          options: [
            '“It stands for first in, first out, a rule for how to manage your stock.”',
            '“What arrived first goes out first. Look, that pallet over there.”',
            '“The point is to stop beans from sitting on the shelves for too long.”',
            '“We gave an explanation about that last month, do you remember?”',
          ],
          answer: '“What arrived first goes out first. Look, that pallet over there.”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'He is standing next to the pallets and can look along. Spelling out the letters gives him three words, not what to do with the pallet.',
        },
      ],
      parts: [
        {
          id: 'where',
          title: 'What it is, and where',
          teach: [
            'Wouter is standing at the rack of green beans. First say what it is in plain words: “What came in first goes into the roaster first.”\n\nThen point at something he sees today: “Monday’s pallet is in front of Wednesday’s here.”\n\nHis rack, his pallets: that is using his own work as the example. An example from a car plant tells him little.',
          ],
          why: [
            'What he can see, he can check and argue with. “That’s not how they stand” starts a good conversation.',
          ],
          ask: ['r0'],
        },
        {
          id: 'today',
          title: 'What changes today',
          teach: [
            'When he gets it, the question comes that he doesn’t say out loud: and me?\n\nName one thing he does today: “Put a new pallet at the back, not at the front.”\n\nIf nothing changes for him, just say so: “Nothing changes for you, the forklift puts them down differently.” Then he knows he doesn’t have to do anything.',
          ],
          why: [
            'An explanation without a consequence sounds like news. With one action in it, it becomes something he can do or turn down.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Iris explains to Wouter that every measuring scoop gets a fixed place.\n\n“Each scoop gets its own hook with its weight above it. (what)\nLook, the 250 gram scoop was under the scales this morning. (where)\nFrom today you hang it back on the hook after your shift. (today)”\n\nWouter: “And if the hook is full?” Iris: “Then we have one scoop too many, and I want to hear about it.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'length',
          title: 'Keep it to a minute',
          teach: [
            'On the floor the line doesn’t stop for you. Three short pieces fit in a minute: what, where, today.\n\nLeave out what doesn’t help: where the method comes from, the Japanese name, your own project. If he wants to know, he asks.\n\nCatch yourself starting on the theory anyway? Say: “Come on, I’ll show you.”',
          ],
          why: [
            'Background feels like being thorough. For him it is time spent thinking about his machine.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Say it to an operator',
          teach: [
            'Now a round of Real life: you explain to an operator what a concept from your trade means for him. He has never heard of it.\n\nThink of his line first: what does it make, and what does he see all day? Then your three pieces: what, where, today.',
          ],
          why: [
            'Say it out loud once and you will know tomorrow which piece runs long. Usually it is the first one.',
          ],
          drill: { id: 'real', promptId: 'work:w02' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What an operator may say: “Nice story. But what do I do differently now?”',
      recall: [
        {
          q: 'You explain 5S to an operator who has just been hunting for a spanner. Which opening starts from what he sees?',
          hint: 'What has he just lost a few minutes on?',
          options: [
            '“That spanner you were just hunting for gets a fixed place.”',
            '“A fixed place like that is one of five steps we set up on the floor.”',
            '“It is a foundation that we build other methods on later.”',
            '“On line 4 nobody hunts for a spanner now, it is neat there.”',
          ],
          answer: '“That spanner you were just hunting for gets a fixed place.”',
          why: 'He has just had the problem himself, so he doesn’t have to take your word for anything. Line 4 is interesting, but he doesn’t work there.',
        },
        {
          q: 'You told Wouter that you want to note the reason for every rejected bag. He asks: “And what am I supposed to do with that?” What is the best answer?',
          kind: 'best',
          hint: 'What does he do differently tomorrow if he nods?',
          options: [
            '“We are going to see which reasons come up most often and why that is.”',
            '“It helps us get fewer rejected bags, and that is the aim.”',
            '“From now on, tick the reason on this sheet for each rejected bag.”',
            '“In the end this will give you much less hassle with complaints.”',
          ],
          answer: '“From now on, tick the reason on this sheet for each rejected bag.”',
          close: '“It helps us get fewer rejected bags, and that is the aim.”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'His question is about his hands, so he gets an action. The aim is a good second sentence if he asks why he should do it.',
        },
        {
          q: 'From Monday the orders come in a day earlier. Wouter works on the line and will not notice anything. What do you tell him?',
          hint: 'After your sentence, what does he want to know: do I have to do anything?',
          options: [
            '“This will touch the whole chain, so keep a bit of an eye on the planning.”',
            '“Nothing changes for you. The planner gets the orders a day earlier.”',
            '“You will notice it by itself after we have been at it for a few weeks.”',
            '“Ask your shift leader, who heard about it at the meeting the other day.”',
          ],
          answer: '“Nothing changes for you. The planner gets the orders a day earlier.”',
          why: 'Now he knows he can carry on as usual, and why you mention it. “Keep an eye on it” leaves him with a task that does not exist.',
        },
        {
          q: 'You explain quick changeover to an operator. Which sentences do you keep? Pick all the right ones.',
          kind: 'all',
          hint: 'For each sentence, ask: is this what, where or today?',
          options: [
            '“I did a week-long course on this myself two years ago, by the way.”',
            '“A changeover is the time from the last good part to the first new one.”',
            '“The method has a four letter English name, you will hear it later.”',
            '“For you it is that half hour you spend lugging the mould around.”',
            '“Today I will film one changeover, and you work as you always do.”',
          ],
          answers: [
            '“A changeover is the time from the last good part to the first new one.”',
            '“For you it is that half hour you spend lugging the mould around.”',
            '“Today I will film one changeover, and you work as you always do.”',
          ],
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'Those are what, where and today. The name of the method and your course don’t help him with his mould.',
        },
        {
          q: 'Put the explanation of a reorder card in the order of this lesson: what, where, today.',
          kind: 'order',
          hint: 'Start with the sentence that says what the thing is.',
          items: [
            '“A card is an order: make another full bin of these.”',
            '“Look, that yellow card at the bottom of the bin of caps.”',
            '“From today you put it on the board as soon as you see it.”',
          ],
          why: 'First what it is, then where he sees it, then what he does. Start with the action and he doesn’t know yet what you are talking about.',
        },
      ],
      practice: [
        {
          q: 'At one minute you notice you still haven’t said what changes for the operator. What do you take out next time?',
          hint: 'Which piece would he not miss if it went?',
          options: [
            'The example at his own machine, since that takes a while',
            'The sentence about what he does differently from today',
            'The bit about where the method originally comes from',
            'The explanation of the word, since he knows the machine',
          ],
          answer: 'The bit about where the method originally comes from',
          why: 'The origin is needed least. His machine and his action are exactly what it was about.',
        },
      ],
      situation: {
        scene: 'At the filling line of a coffee roaster an operator asks: “Takt time, what is that?” Together the customers want one bag every half minute. The filling machine takes 25 seconds, so there is little slack. Today you only ask him to write down why the line stops.',
        ask: 'Explain it in a minute.',
        model: '“Takt time is how often a bag has to be ready to keep up with the customers. For you that is every half minute. Your filler takes 25 seconds a bag, so there is little slack. Today I ask one thing: when the line stops, write down why.”',
        rubric: [
          'You first say what it is, in plain words',
          'You use his own machine as the example',
          'You end with what he does today',
        ],
      },
      sayIt: 'Pick something you have to explain to a colleague on the floor this week. Say it in three sentences: what, where, today. Takt time is also in Engineering, in “Takt, cycle and lead time”.',
      terms: [
        { term: 'own work as the example', def: 'You explain with something from his day: his machine, his rack or his shift.' },
        { term: 'today’s change', def: 'What he does differently today, or the sentence that nothing changes for him.' },
      ],
    },
    {
      id: 'speak.structure.check',
      gist: 'First ask what the other person knows, let them use your explanation, and say where your picture stops working.',
      title: 'What do they know already?',
      pre: [
        {
          q: 'Fatma, an R&D engineer, points at your control chart: “What are those two lines?” What do you say first?',
          hint: 'You don’t know yet where her knowledge begins.',
          options: [
            '“Those lines sit three standard deviations either side of the mean.”',
            '“I’ll get to that, first what a control chart is in general terms.”',
            '“Have you worked with a chart like this before, or is it your first?”',
            '“They are the limits that the process normally stays inside.”',
          ],
          answer: '“Have you worked with a chart like this before, or is it your first?”',
          why: 'Her answer decides where you begin. The third and fourth sentence sound tidy, but one is about what you want to tell and the other assumes what she can follow.',
        },
      ],
      parts: [
        {
          id: 'ask',
          title: 'Ask first',
          teach: [
            'Fatma asks what the lines on your control chart are. She may have done plenty of statistics or none at all.\n\nAsk one question first that shows where to begin: “Have you worked with a chart like this?” or “What do you read in it now?” That is the opening question.\n\nReally listen to the answer. Ask it only for form and you end up giving your old speech.',
          ],
          why: [
            'One question tells you whether to skip or to build up. Without it you guess, and the guess usually drifts to your own level.',
          ],
          ask: ['r0'],
        },
        {
          id: 'depth',
          title: 'Choose how deep',
          teach: [
            '“I do statistics every day, but I don’t know this chart.” Then skip the spread and start at the difference: the lines come from what the process itself does, not from the drawing.\n\n“Never seen one”? Then use a picture: “Your drive to work takes 25 to 35 minutes. If it takes 55, something is going on.” Only then the lines.',
          ],
          why: [
            'Too deep and she loses the thread, too shallow and she feels talked down to. Her answer to the opening question picks for you.',
          ],
          ask: ['r1'],
        },
        {
          id: 'breaks',
          title: 'Where the picture stops',
          teach: [
            'Every picture stops somewhere. Your drive doesn’t tell you what time you have to be there. The chart is the same: the lines show what is ordinary, not what the customer demands.\n\nSo say yourself where it stops, before she stretches it further than you meant: “Only, the time you have to be there isn’t on it.”',
          ],
          why: [
            'A picture that is wrong on the main point sticks too. One extra sentence keeps her from remembering it wrong.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'apply',
          title: 'Let her use it',
          teach: [
            '“Is that clear?” Nearly everyone says yes. Let her do something with what you said: “Say a point lands above the top line tomorrow. What would you do?” A question like that is an application question.\n\nIf she gets it wrong, that is your signal. Say: “Then I didn’t put that well”, and try another way.',
          ],
          why: [
            'In healthcare this is called teach-back: ask someone to say in their own words what you explained, without it feeling like a test. NHS Scotland is one place that advises it.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. You have explained the two lines to Fatma: they come from last month’s measurements. She nods and says: “Right, so if a point is inside them, it meets our requirement.”',
            ask: 'What do you say? And which question do you ask her next?',
            reveal: '“Not quite, then I cut a corner there. Inside the lines means the process is doing what it usually does. The customer’s requirement is a separate limit. Suppose every point is inside the lines, but the requirement is tighter. What do you tell sales then?”\n\nYou say what went wrong, and she gets to use it straight away.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'reply',
          title: 'She asks, you explain',
          teach: [
            'Now out loud. This is what you know: your chart shows the fill weight per bag and two lines, at 247 and 253 grams, worked out from last month’s measurements. The customer requires 245 to 255.\n\nExplain it to Fatma and end with a question where she has to use it. After that she responds once more.',
          ],
          why: [
            'In your head you explain it smoothly. Out loud you find out where your sentence starts to drift, and whether you still have a question left.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'That fill-weight chart with two lines: explain it to me. I work with statistics every day, but I don’t know this kind of chart.',
              'Right. But our requirement is 245 to 255 grams. So those lines are just the requirement, aren’t they?',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you often hear after “Is that clear?”: “Sure.” And a week later the same question.',
      recall: [
        {
          q: 'A team leader wants to know what a kanban board is. Which opening question best shows where you need to begin?',
          kind: 'best',
          hint: 'Which question gets you a story instead of a yes or no?',
          options: [
            '“How do you make sure things get reordered in time right now?”',
            '“Have you ever heard of a kanban board before, or not yet?”',
            '“Is it fine with you if I start right from the very beginning?”',
            '“Do you already know the idea behind stock and reordering?”',
          ],
          answer: '“How do you make sure things get reordered in time right now?”',
          close: '“Have you ever heard of a kanban board before, or not yet?”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'His answer shows what he does already and which words he uses. After a yes to the second question you still don’t know what he knows about it.',
        },
        {
          q: 'Wouter says: “Stock is my daily work, but I don’t know those cards.” Where do you begin?',
          hint: 'What do you no longer have to teach him?',
          options: [
            'At what stock costs, so the basics are in place',
            'At the history of the system, to give him a hold',
            'At what a card does that his order list doesn’t',
            'At an exercise with cards, explaining it later',
          ],
          answer: 'At what a card does that his order list doesn’t',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'He knows stock better than you do. What is new is what the cards change, so begin there.',
        },
        {
          q: 'Which questions make the other person use your explanation? Pick all the right ones.',
          kind: 'all',
          hint: 'Can he answer it with just “yes”?',
          options: [
            '“Say this bin is empty. What do you do?”',
            '“Is it clear to you now, do you think?”',
            '“Which card do you hang up first tomorrow?”',
            '“Any questions before I carry on?”',
            '“Do you see now why we do it this way?”',
          ],
          answers: [
            '“Say this bin is empty. What do you do?”',
            '“Which card do you hang up first tomorrow?”',
          ],
          why: 'These two can only be answered with something he does. The other three allow a polite yes.',
        },
        {
          q: 'After your explanation Fatma says: “So if a point is above the line, I reject that batch.” What is the best answer?',
          kind: 'best',
          hint: 'Whose slip is it that she thinks this now, and what does she need?',
          options: [
            '“No, that is not right, the line and the requirement differ.”',
            '“Have another look at the requirement, it is on the other sheet.”',
            '“You can do that if you like, though it will cost us a lot of scrap.”',
            '“Then I put it badly: the line says that something changed.”',
          ],
          answer: '“Then I put it badly: the line says that something changed.”',
          close: '“No, that is not right, the line and the requirement differ.”',
          why: 'You keep it about your explanation and give her the right idea. The second answer is also true, but what she mostly hears is that she was wrong.',
        },
        {
          q: 'A friend who only knows football asks what a penalty corner is. You say: “Something like a corner, from the back line.” What do you add because it differs from football?',
          hint: 'What are you allowed to try straight away from a football corner?',
          options: [
            '“The attackers can wait in the circle with five players, ready for it.”',
            '“You can only score once the ball has been outside the circle first.”',
            '“The defenders all five stand at the top of the circle to block it.”',
            '“You may hit it at goal right away, as hard and high as you like.”',
          ],
          answer: '“You can only score once the ball has been outside the circle first.”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'A football corner can go straight in, this one can’t. The attackers wait outside the circle, the five defenders are behind the back line, and a high hard hit as first shot is not allowed.',
        },
        {
          q: 'Put the steps of an explanation to a colleague in the order of this lesson.',
          kind: 'order',
          hint: 'What do you need to know before you choose a picture?',
          items: [
            '“Ask what she already knows about it.”',
            '“Explain at the level that fits her answer.”',
            '“Say where your picture stops working.”',
            '“Let her use it on a new case.”',
          ],
          why: 'First know where she stands, then explain, mark the edge of the picture and only then let her use it. The other way round she uses a picture that is not yet right.',
        },
      ],
      practice: [
        {
          q: 'Match each picture to the sentence that says where it stops.',
          kind: 'match',
          hint: 'What do you do in real life that your picture leaves out?',
          pairs: [
            ['“A work instruction is like a recipe.”', '“Quietly doing it differently is not allowed, you propose it.”'],
            ['“A dashboard is like the one in a car.”', '“You don’t glance at it every second or steer by it.”'],
            ['“A control chart is like your drive.”', '“The time you have to be there isn’t on it.”'],
          ],
          why: 'Each picture helps part of the way, and the extra sentence stops the other person stretching it.',
        },
      ],
      situation: {
        scene: 'An R&D engineer asks what the lines on your chart of filling time are. She says she works with statistics a lot. The lines come from last week’s measurements, and the customer asks nothing of filling time.',
        ask: 'Explain it and check that she can use it.',
        model: '“Those lines come from the measurements themselves, not from a requirement. They show what filling time usually does. A point outside means something changed. Say three points are far above the top line on Monday. Where would you look first?”',
        rubric: [
          'You don’t start at standard deviations, since she knows those',
          'You say that the lines are not a requirement',
          'You end with a question where she has to use it',
        ],
      },
      sayIt: 'Which colleague did you explain something to this week? Next time ask an opening question first, and end with an application question. Putting other people’s jargon back into plain words is “Translating jargon back” in Projects.',
      terms: [
        { term: 'opening question', def: 'A question before your explanation that shows what the other person already knows.' },
        { term: 'application question', def: 'A question where the other person has to use your explanation on a new case.' },
      ],
    },
    {
      id: 'speak.structure.tradeoff',
      gist: 'Put two or three options on the same measures, name what each one costs and give your advice fairly.',
      title: 'Explaining a choice',
      pre: [
        {
          q: 'A director asks whether to have one specialist crew or two regional crews. Someone says: “One crew is cheaper, two crews are faster.” What does the director miss most?',
          hint: 'Put the two sentences side by side: what are they about?',
          options: [
            'Each option is judged on something else, so they cannot be compared',
            'The order is wrong: the downside should come before the upside',
            'A third option is missing, because with two it feels like a push',
            'There is no figure in it, and without figures there is nothing to pick',
          ],
          answer: 'Each option is judged on something else, so they cannot be compared',
          why: 'He doesn’t know what the cheap crew does for speed, or the other way round. Figures help, but two separate winners with figures still cannot be compared.',
        },
      ],
      parts: [
        {
          id: 'measures',
          title: 'The same measures',
          teach: [
            'Your grid company has to choose: one specialist crew for cable faults, or two regional crews. First pick two or three points the director cares about: how long customers are without power, the cost per year, how well fitters keep up the skill.\n\nA point you compare on is a measure. Put both options on each measure, in the same order.',
          ],
          why: [
            'Without the same points each option wins its own race. With the same measures the director can see for himself what the choice turns on.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'fair',
          title: 'Fair to the other one',
          teach: [
            'You want two crews. Then also say where one crew is better, the way its supporter would: “That crew does this work every week and gets very good at it.”\n\nAnd say what your option costs: that is the price of a choice. “Two crews cost two more fitters.”\n\nTest: would the supporter of the other option nod?',
          ],
          why: [
            'Someone at the table often backs the other option. Sell it short and the talk turns to that instead of the choice.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'advice',
          title: 'Give your advice',
          teach: [
            'After the comparison comes your advice, in one sentence with the reason and what you give up: “I advise two crews, because customers get power back sooner. It costs us two more fitters.”\n\nIf the director already knows a choice has to be made, the advice may go first. If you don’t know something yet, say what would change your advice.\n\nOptions plus advice you know from “Getting decisions made” in Projects.',
          ],
          why: [
            'A list without advice hands the work back to the director. Advice without a price sounds like selling.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. One crew: 4 fitters, 70 minutes’ drive on average, does this work every week. Two crews: 6 fitters in all, 40 minutes’ drive, each does the work half as often. The two extra fitters cost about 150,000 euros a year. The director asked about long outages last week.',
            ask: 'What do you say? Start with your advice.',
            reveal: '“I advise two regional crews: on average we would reach the cable half an hour sooner. One crew does this work more often and stays better at it, and costs 150,000 euros a year less. We pay that price for the shorter drive. Is half an hour worth that to you?”',
          },
          ask: ['r4'],
        },
        {
          id: 'round',
          title: 'A round about a choice',
          teach: [
            'Now a round of Structure frames. Your plant manager puts a choice about production in front of you.\n\nBefore the clock starts, think: what does he care about, what does each side bring, what does each side cost, and what do you advise? Then speak.',
          ],
          why: [
            'With a choice you haven’t weighed first, you start with whatever argument comes to mind. That is rarely the weightiest one.',
          ],
          drill: { id: 'frame', promptId: 'frame:f51' },
          ask: ['r5'],
        },
        {
          id: 'take',
          title: 'Ninety seconds, another choice',
          teach: [
            'Take a choice that is live in your work right now. No choice to hand? Take the crews from before and advise the one crew this time.\n\nRecord ninety seconds. Say which measures count, what both options cost, what you advise and which decision you need.',
          ],
          why: [
            'Arguing for an option that is not yours shows you whether you compare fairly. Hear yourself naming only upsides? That is your homework.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'decisionSaid', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'What a decision maker may ask: “And what do I give up if I choose this?”',
      recall: [
        {
          q: 'You compare two maintenance systems. The director cares about cost per year and training time. Which sentence compares them fairly?',
          hint: 'Do both systems get the same two questions?',
          options: [
            '“A is cheap at 20,000 a year, and B has a very pleasant screen to work on.”',
            '“A needs two days of training, while B is mostly known for its reliability.”',
            '“B costs more, but other departments have been using it for quite a while.”',
            '“A costs 20,000 a year and two days of training, B 35,000 and half a day.”',
          ],
          answer: '“A costs 20,000 a year and two days of training, B 35,000 and half a day.”',
          why: 'Both systems get the same two points. In the other sentences each system wins on something the other was never asked about.',
        },
        {
          q: 'The director said last week: “I don’t want another customer without power for four hours.” You compare one crew with two. Which measure is best to put first?',
          kind: 'best',
          hint: 'Which figure answers exactly his worry?',
          options: [
            '“How often an outage lasts more than four hours, for each option.”',
            '“The average drive of the crew to an outage, for each option.”',
            '“How pleasant the fitters find the different shift patterns.”',
            '“The total number of outages the area has in a year.”',
          ],
          answer: '“How often an outage lasts more than four hours, for each option.”',
          close: '“The average drive of the crew to an outage, for each option.”',
          why: 'His worry is the long outage. An average drive hides exactly those extremes, and the total number of outages is the same for both options.',
        },
        {
          q: 'You want two crews. Which sentence about the one crew would its supporter recognise?',
          hint: 'What does the supporter say as an argument?',
          options: [
            '“That crew is cheap, but customers do then wait longer for power.”',
            '“That crew does this work every week, so it spots faults sooner.”',
            '“That crew is mainly what we have been used to doing here for years.”',
            '“That crew can also work, if we put up with the long drive times.”',
          ],
          answer: '“That crew does this work every week, so it spots faults sooner.”',
          why: 'That is how he would explain his own proposal. The other sentences start with a downside or turn his proposal into a habit.',
        },
        {
          q: 'You advise two crews. Which sentences name the price of your advice? Pick all the right ones.',
          kind: 'all',
          hint: 'Which sentences are about what you have to give up?',
          options: [
            '“This costs us two more fitters.”',
            '“Each fitter does the special work less often.”',
            '“Customers in the north wait less long.”',
            '“We have to make two rosters side by side.”',
            '“The fitters are quite keen on this plan.”',
          ],
          answers: [
            '“This costs us two more fitters.”',
            '“Each fitter does the special work less often.”',
            '“We have to make two rosters side by side.”',
          ],
          why: 'Money, experience and rostering work are what you give up. Shorter waits are the gain, and what the fitters think of it is not a price.',
        },
        {
          q: 'The director knows a choice has to be made and has two minutes. What is the best first sentence?',
          kind: 'best',
          hint: 'What does he want to hear before he looks at the clock?',
          options: [
            '“I advise two crews: more cost, but sooner at the customer.”',
            '“There are two options, and both have clear pros and cons.”',
            '“It’s your choice, I’ll just line up the figures for you.”',
            '“Let me first explain how I worked out the drive times.”',
          ],
          answer: '“I advise two crews: more cost, but sooner at the customer.”',
          close: '“There are two options, and both have clear pros and cons.”',
          why: 'He gets the advice with the price attached. The second sentence is honest, but afterwards he still doesn’t know what you want.',
        },
        {
          q: 'You listen back to your round. You named three upsides for your own option and two downsides for the other. What do you do the second time?',
          hint: 'How would the supporter of the other option hear this?',
          options: [
            'Say for both options what they bring and what they cost',
            'Add one more upside of the other option at the very end',
            'Drop one of your three upsides, so it looks more balanced',
            'Say up front that you have a preference for the first one',
          ],
          answer: 'Say for both options what they bring and what they cost',
          why: 'Only then do you compare along the same points. Announcing a preference is polite, but it doesn’t make the story any fairer.',
        },
        {
          q: 'You record your advice and hear at the end: “So yes, those are sort of the two sides.” How do you end the second time?',
          hint: 'What should the decision maker do after your last sentence?',
          options: [
            '“So: both sides have their advantages and disadvantages.”',
            '“Do you have any questions about either of the two options?”',
            '“May I start rostering two crews from the first of March?”',
            '“It could of course be done differently, you’re the boss.”',
          ],
          answer: '“May I start rostering two crews from the first of March?”',
          lintOk: 'offtopic: the wrong option is meant to use other words than the lesson',
          why: 'He can say yes or no to that. A summary or a request for questions sounds tidy, but he still doesn’t know which decision you need.',
        },
      ],
      practice: [
        {
          q: 'Match each choice to the price that comes with it.',
          kind: 'match',
          hint: 'What do you have to give up to get the choice?',
          pairs: [
            ['Ringing the customer every week', 'The planner’s time'],
            ['Buying a spare machine', 'Money sitting idle until a breakdown'],
            ['Outsourcing maintenance', 'Know-how that leaves the company'],
          ],
          why: 'Every choice has something you give up for it. Say it yourself and nobody has to ask.',
        },
      ],
      situation: {
        scene: 'A coffee roaster: overhaul the old roaster for 40,000 euros, with one week out of use and about three years of life left, or buy a new one for 200,000 euros, with three weeks out of use and fifteen years. The director wants to deliver in December. It is November now.',
        ask: 'Explain the choice and give your advice.',
        model: '“I advise overhauling now and deciding on a new one in spring. An overhaul costs 40,000 euros and a week’s stop, and gives about three years. A new one costs 200,000 and three weeks’ stop, but lasts fifteen. Three weeks out and we miss December. May I plan the overhaul week?”',
        rubric: [
          'Both options are put on money, downtime and lifetime',
          'You say what your advice costs',
          'You ask for a decision',
        ],
      },
      sayIt: 'Which choice is in front of you? Say in three sentences what the decision maker cares about, what each side costs and what you advise.',
      terms: [
        { term: 'measure', def: 'A point on which you judge each option in the same way.' },
        { term: 'price of a choice', def: 'What you give up by making this choice instead of the other.' },
      ],
    },
  ],
};
