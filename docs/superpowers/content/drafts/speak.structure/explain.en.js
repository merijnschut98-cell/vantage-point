// speak.structure (EN), topic explain: Explaining. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.structure.picture',
      gist: 'Start an explanation from something the listener already knows, and only then name the technical term.',
      title: 'Picture first, then the term',
      pre: [
        {
          q: 'At the coffee table Fatma from admin asks: “What do you lot mean by ‘first time right’?” You want her to picture it at once, with something from her own work. How do you start?',
          hint: 'What was she busy with at her own desk yesterday?',
          options: [
            '“It’s the share of the work that goes well without anything being repaired.”',
            '“Picture a line where ten out of a hundred products have to go back.”',
            '“Think of a form that comes back three times. We want it right in one go.”',
            '“That’s a Lean concept, it belongs with quality and with rework.”',
          ],
          answer: '“Think of a form that comes back three times. We want it right in one go.”',
          why: 'A form that keeps coming back is something she knows from her own desk. The line of products is a picture too, but from your world: she has to imagine it first. And the plain description is correct, but it gives her nothing to see.',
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
            'Something new is easier to keep when you can hang it on something old.',
          ],
          ask: ['r0'],
        },
        {
          id: 'term',
          title: 'Then name the word',
          model: { id: 'speak.structure.picture.term', after: 0 },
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
          model: { id: 'speak.structure.picture.curse', after: 0 },
          teach: [
            'Tap a well-known song on the table. You hear the tune in your head; the other person hears tapping.\n\nElizabeth Newton had people do this at Stanford in 1990: songs were tapped 120 times, and listeners guessed 3. The tappers expected about half.\n\n“Lead time” works the same way. You hear a whole process behind it, your colleague hears a word. This is called the curse of knowledge.',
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
            '“Think of a mechanic with half-done jobs on five machines at once.”',
            '“That is the work we have started on and not yet finished.”',
            '“We have about forty half-finished orders lying in the hall right now.”',
          ],
          answer: '“Think of bills you have paid up front and not been paid back for.”',
          why: 'Paying up front and waiting for your money is her world. The mechanic is a picture too, but from the workshop, not from her desk. The forty orders are good to mention next: they don’t yet say why that is bad.',
        },
        {
          q: 'You used a pit stop to show why the line stands still between two products, and he nods. From tomorrow he will be out on the floor himself. What do you do with the word “changeover”?',
          hint: 'Where will this colleague run into that word this week?',
          options: [
            'Leave it out, because the pit stop was already enough for him',
            'Add ‘set-up’ as well, because that’s what they say on line 3',
            'First explain which kinds of changeover your trade knows',
            'Say it once with the picture and keep using that same word',
          ],
          answer: 'Say it once with the picture and keep using that same word',
          why: 'He will hear it on the floor anyway, so give it to him. Leave it out, and he can’t join in there. Adding ‘set-up’ looks helpful, but two words for one thing sound like two things. Though your pit stop probably takes a bit longer than one in Formula 1.',
        },
        {
          q: 'You drew a diagram of the process and find it crystal clear. Your colleague in HR gets little from it. Why didn’t you see that coming?',
          hint: 'Think of what you hear while tapping, and what she hears.',
          options: [
            'You worked on the diagram so long that you miss the mistakes',
            'You fill the gaps yourself with things you already know',
            'You drew the diagram for your team and not for HR',
            'You chose a diagram, while she prefers to read a text',
          ],
          answer: 'You fill the gaps yourself with things you already know',
          why: 'For you every box comes with a story. For her it is a box with a name in it. That you drew it for your team explains why she doesn’t get it, but not why you missed the gaps.',
        },
        {
          q: 'It is a new colleague’s first day. Which sentences can he follow without further explanation? Select all that apply.',
          kind: 'all',
          hint: 'Is there a word in it you didn’t know on your own first day?',
          options: [
            '“We want to bring down the lead time of an order.”',
            '“We are working out why these parts were rejected.”',
            '“You now often spend ten minutes searching here.”',
            '“First we’ll map the wastes on this line.”',
            '“The customer wants it to arrive on the agreed day.”',
          ],
          answers: [
            '“We are working out why these parts were rejected.”',
            '“You now often spend ten minutes searching here.”',
            '“The customer wants it to arrive on the agreed day.”',
          ],
          why: 'Rejecting, searching and arriving on time are things anyone knows. ‘Lead time’ and ‘wastes’ sound like ordinary words, and that is exactly why you no longer notice them. On his first day he doesn’t know what you mean by them.',
        },
        {
          q: 'You explain a technical word to a new colleague and record yourself. You hear that your explanation uses two other technical words. What do you do the second time?',
          hint: 'What does your colleague hear at the moment you say those words?',
          options: [
            'Explain those two words as well, one after the other',
            'Say something in their place that he already knows',
            'Talk a bit more slowly, so he can think along with you',
            'Move the explanation of those two right to the front',
          ],
          answer: 'Say something in their place that he already knows',
          why: 'He doesn’t know those two words either, so he still doesn’t follow you. With something he does know, one sentence is enough. If you explain the two words as well, he has to remember three new things at once.',
        },
      ],
      practice: [
        {
          q: 'A friend who never sets foot in a factory asks what three words from your work mean. You explain each word with something he knows from home. Which picture fits which word?',
          kind: 'match',
          hint: 'For each concept, think of what goes wrong or gets counted.',
          pairs: [
            ['Standard work', 'A recipe you are allowed to improve'],
            ['Rework', 'An email you have to send a second time'],
            ['Inventory', 'A full freezer: paid for, not yet eaten'],
          ],
          why: 'Standard work is one agreed way of working that you keep improving together. Rework is doing something over that wasn’t right the first time. Inventory is paid for but doesn’t bring in anything yet.',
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
            '“First in, first out: what comes in first is what goes out first.”',
            '“What arrived first goes out first. Look, that pallet over there.”',
            '“It stops beans from sitting too long, which spoils the taste of the coffee.”',
            '“Look, that pallet over there. That one goes into the roaster first.”',
          ],
          answer: '“What arrived first goes out first. Look, that pallet over there.”',
          why: 'He knows what it is now and can see it in front of him. Spelling out the letters is correct too, but it gives him nothing to look at. Just point at the pallet, and he knows what has to happen, but not what FIFO is.',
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
            'When he gets it, the question comes that he doesn’t say out loud: and me?\n\nName one thing he does today: “Put a new pallet at the back, not at the front.”\n\nIf nothing changes for him, just say so: “Nothing changes for you, the warehouse puts them down differently.” Then he knows he doesn’t have to do anything.',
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
          model: { id: 'speak.structure.floor.length', after: 0 },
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
          q: 'You explain 5S to an operator who has just been hunting for a spanner. Which opening starts from his own work?',
          hint: 'What has he just lost a few minutes on?',
          options: [
            '“That spanner you were just hunting for gets a fixed place.”',
            '“A fixed place for your things, that’s one of the five steps.”',
            '“On line 4 the spanners have a fixed place. Come and see.”',
            '“With 5S you’ll soon spend a lot less time hunting for things.”',
          ],
          answer: '“That spanner you were just hunting for gets a fixed place.”',
          why: 'He has just had the problem himself, so he doesn’t have to take your word for anything. Showing him line 4 is a good idea for later, but he doesn’t work there. And “with 5S” starts from the very word he doesn’t know.',
        },
        {
          q: 'For every rejected bag you want to know why it was rejected. You tell Wouter, who checks the bags on the line. He asks: “And what am I supposed to do with that?” What is the best answer?',
          kind: 'best',
          hint: 'What does he do differently tomorrow if he nods?',
          options: [
            '“On Friday I’ll show you which reasons come up most often.”',
            '“It helps us get fewer rejected bags, and that is the aim.”',
            '“From now on, tick the reason on this sheet for each rejected bag.”',
            '“From now on, keep a close eye on why a bag gets rejected.”',
          ],
          answer: '“From now on, tick the reason on this sheet for each rejected bag.”',
          close: '“It helps us get fewer rejected bags, and that is the aim.”',
          why: 'He wants to know what he has to do himself, and now he can start with the next bag. The aim comes when he asks why. “Keep a close eye” sounds like a task too, but then he doesn’t know what to write down.',
        },
        {
          q: 'From Monday the planner gets the orders a day earlier. On the line the work stays the same, later on too. Wouter, who works there, has heard something and asks: “Will I have to do anything differently?” What do you say?',
          hint: 'After your sentence, what does he want to know: do I have to do anything?',
          options: [
            '“No, but do keep an eye on the orders in the next few weeks.”',
            '“No, your work stays the same. The planner gets the orders earlier.”',
            '“From Monday the orders come in a day earlier, just so you know.”',
            '“No, not for now. You’ll hear from me if that changes later on.”',
          ],
          answer: '“No, your work stays the same. The planner gets the orders earlier.”',
          why: 'Now he knows he can carry on as usual, and what does change. Give him just the news about the orders, and he has to work out what it means for him. And with “not for now” he is waiting for something that isn’t coming.',
        },
        {
          q: 'You want to film an operator while he switches his machine to another product. In one minute you explain what a changeover is and what is going to happen. Which sentences do you keep? Select all that apply.',
          kind: 'all',
          hint: 'Picture him at his machine. At which sentences does he think: and what use is that to me?',
          options: [
            '“The idea comes from car plants, where they switch within ten minutes.”',
            '“A changeover is the time from the last good part to the first new one.”',
            '“We’re filming changeovers on four lines, for my report in March.”',
            '“For you it is that half hour you spend lugging the mould around.”',
            '“Today I will film one changeover, and you work as you always do.”',
          ],
          answers: [
            '“A changeover is the time from the last good part to the first new one.”',
            '“For you it is that half hour you spend lugging the mould around.”',
            '“Today I will film one changeover, and you work as you always do.”',
          ],
          why: 'He hears what the word means, where he sees it in his own work and what he does today. The car plants and your report may be interesting, but they are no use to him now. If he wants to know, he will ask.',
        },
        {
          q: 'You are explaining to a new colleague how to reorder material with a card. Put your three sentences in a good order.',
          kind: 'order',
          hint: 'Start with the sentence that says what the thing is.',
          items: [
            '“We use a card to order a new full bin.”',
            '“Look, here is one: that yellow one, at the bottom of the bin with the caps.”',
            '“When that yellow one shows up, you hang it on the board.”',
          ],
          why: 'First he hears what a card is for, then he sees one, and then he knows what to do with it. Start with what he has to do, and he doesn’t know yet what you are talking about.',
        },
      ],
      practice: [
        {
          q: 'You have one minute to explain to an operator what quick changeover is and what he does today. Your story is too long. Which two pieces do you take out?',
          hint: 'Which pieces are about his own machine, or does he need to understand it?',
          options: [
            'What it is, and how it went on line 4',
            'Where it comes from, and his own changeover time now',
            'Where it comes from, and how it went on line 4',
            'What quick changeover is, and how long his own takes now',
          ],
          answer: 'Where it comes from, and how it went on line 4',
          why: 'He needs to know what it is, what he notices of it himself and what he does today. Line 4 looks like good proof, but he doesn’t work there. His own changeover time is what you keep: it shows him why this is about him.',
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
        { term: 'what, where, today', def: 'The three pieces of a short explanation on the floor: what it is, where he sees it and what he does today.' },
      ],
    },
    {
      id: 'speak.structure.check',
      gist: 'First ask what the other person knows, let them use your explanation, and say where your picture stops working.',
      title: 'What do they know already?',
      pre: [
        {
          q: 'Fatma, an engineer you don’t know yet, points at a chart of measurements you made: “What are those two lines? I really want to understand it.” You don’t want to explain too much or too little. What do you say first?',
          hint: 'Suppose she knows all about it. Now suppose she knows nothing. Which sentence suits both?',
          options: [
            '“Those lines sit three standard deviations either side of the mean.”',
            '“I’ll start at the beginning: no two readings are quite the same.”',
            '“Have you worked with a chart like this before, or is it your first?”',
            '“They are the limits that the process normally stays inside.”',
          ],
          answer: '“Have you worked with a chart like this before, or is it your first?”',
          why: 'You don’t know what she already knows, and her answer decides where you begin. Saying they are limits is fine when she wants a short answer. With standard deviations, or by starting from zero, you are guessing how much she knows.',
        },
      ],
      parts: [
        {
          id: 'ask',
          title: 'Ask first',
          teach: [
            'Fatma asks what the lines on your control chart are. If she just wants an answer, give it in your first sentence. If she wants to understand it, you need to know what she knows already.\n\nThen ask one question first: “Have you worked with a chart like this?” or “What do you read in it now?” That is the opening question.\n\nReally listen to the answer. Ask it only for form and you end up giving your old speech.',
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
          model: { id: 'speak.structure.check.apply', after: 0 },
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
            'Now out loud. Your chart shows the fill weight per bag and two lines. Those lines were worked out from last month’s measurements. The customer has a requirement too, and that is something else.\n\nWhat you need to know about the chart stays on screen. Explain it to her and end with a question where she has to use it. After that she responds once more.',
          ],
          why: [
            'In your head you explain it smoothly. Out loud you find out where your sentence starts to drift, and whether you still have a question left.',
          ],
          voice: {
            kind: 'reply',
            text: 'Fill weight per bag. Two lines, at 247 and 253 grams, worked out from last month’s measurements.',
            lines: [
              'Your fill-weight chart has two lines, at 247 and 253 grams. Can you explain? I do statistics every day, but I don’t know this kind of chart.',
              'Right. But the customer requires 245 to 255 grams. So those lines are just the requirement, aren’t they?',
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
          q: 'A team leader wants to know what a kanban board is. Which opening question best lets you hear what he already knows?',
          kind: 'best',
          hint: 'Which question gets you a story instead of a yes or no?',
          options: [
            '“How do you make sure things get reordered in time right now?”',
            '“Have you ever heard of a kanban board before, or not yet?”',
            '“What would you like to be able to do with a kanban board?”',
            '“Do you already know how you can reorder with cards?”',
          ],
          answer: '“How do you make sure things get reordered in time right now?”',
          close: '“Have you ever heard of a kanban board before, or not yet?”',
          why: 'His answer shows what he does now and which words he uses. If he says yes to “have you ever heard of it”, you know little; that question is enough if you only want to know whether the word is new. What he wants from it is a good question too, but then you hear his goal, not his knowledge.',
        },
        {
          q: 'You are going to explain to Wouter how reordering with cards works. He says: “Stock is my daily work, but I don’t know those cards.” Where do you start?',
          hint: 'What do you no longer have to teach him?',
          options: [
            'At what stock costs, so he sees why it matters',
            'At his kitchen cupboard, so he can picture it',
            'At what a card does that his order list doesn’t',
            'At the rules of the board, so he can use it tomorrow',
          ],
          answer: 'At what a card does that his order list doesn’t',
          why: 'He knows stock better than you do. What is new is what the cards change, so begin there. The cupboard is a good picture for someone who never reorders anything; he does it every day. And rules without that difference are just things to memorise.',
        },
        {
          q: 'You have explained to a colleague how reordering with cards works. Which questions show you that he can apply it himself? Select all that apply.',
          kind: 'all',
          hint: 'Can he answer it with just “yes”?',
          options: [
            '“Say this bin is empty. What do you do?”',
            '“Is this enough for you to start tomorrow?”',
            '“Which card do you hang up first tomorrow?”',
            '“Which part of my explanation was still hard?”',
            '“Do you see now why we do it this way?”',
          ],
          answers: [
            '“Say this bin is empty. What do you do?”',
            '“Which card do you hang up first tomorrow?”',
          ],
          why: 'These two can only be answered by using your explanation. For “is this enough” a polite yes will do. And with “which part was hard” you hear what he thinks of it, not what he can do with it.',
        },
        {
          q: 'You explained a graph to Fatma, with limit lines that come from the process itself. She says: “So with a point above the line I reject the batch.” You want her to keep thinking aloud. What is the best answer?',
          kind: 'best',
          hint: 'Whose slip is it that she thinks this now, and what does she need?',
          options: [
            '“No, that is not right, the line and the requirement differ.”',
            '“Then I put it badly. Shall I explain the chart once more?”',
            '“Nearly. Wait until two points in a row are above that line.”',
            '“Then I put it badly: the line says that something changed.”',
          ],
          answer: '“Then I put it badly: the line says that something changed.”',
          close: '“No, that is not right, the line and the requirement differ.”',
          why: 'You keep it about your explanation and give her the right idea. “No, that is not right” is also true, and fits if she asks whether it is right. Here what she mostly hears is that she was wrong. Explain it all again, and she still doesn’t know what went wrong.',
        },
        {
          q: 'A friend who only knows football asks what a penalty corner is. You say: “Something like a corner, from the back line.” What do you add because it differs from football?',
          hint: 'At which sentences does he nod already, because he knows it from football?',
          options: [
            '“The others stand ready to shoot the ball at goal.”',
            '“You can only score once the ball has been outside the circle first.”',
            '“The defenders try to get the ball away from the goal.”',
            '“One player brings the ball in, and then the scramble starts.”',
          ],
          lintOk: 'offtopic: the options are about hockey, the one question about his team',
          answer: '“You can only score once the ball has been outside the circle first.”',
          why: 'A football corner can go straight in, this one can’t: that is where your picture stops. The other sentences are true too, but football is just the same. They make your explanation longer and don’t stop him getting it wrong. Be glad he did not ask about cricket.',
        },
        {
          q: 'You are going to explain something new to a colleague. You use a comparison, such as “stock is a full freezer”. Put the steps in a good order.',
          kind: 'order',
          hint: 'What do you need to know before you choose a picture?',
          items: [
            'Ask what she already knows about it',
            'Explain it at the level that fits her answer',
            'Say what is not right about your comparison',
            'Let her apply it to a new case',
          ],
          why: 'What she already knows decides how you explain it. No comparison fits completely, so then you say where the difference is. If you only do that after she has applied it, she may already have learned something wrong.',
        },
      ],
      practice: [
        {
          q: 'You explain something with a comparison and add where it stops being true. Which sentence goes with which comparison?',
          kind: 'match',
          hint: 'What do you do in real life that your picture leaves out?',
          pairs: [
            ['“A work instruction is like a recipe.”', '“Quietly doing it differently is not allowed, you propose it.”'],
            ['“A dashboard is like the one in a car.”', '“In the car you look every minute, here once a week.”'],
            ['“A bottleneck is like a narrow bridge.”', '“The bridge stays where it is, a bottleneck can move.”'],
          ],
          why: 'A comparison helps up to a point. If you don’t say where it stops, someone may think he can change a work instruction to taste, just like a recipe.',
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
          q: 'A director asks whether to have one specialist crew or two regional crews. Someone says: “One crew costs 600,000 euros a year. Two crews reach a fault in 40 minutes.” Why can’t the director choose on that yet?',
          hint: 'Put the two sentences side by side: what are they about?',
          options: [
            'Each option is judged on a different point',
            'It doesn’t say how certain the cost and the fault time are',
            'There is no third option to compare the two with',
            'There is no advice from someone who knows the work',
          ],
          answer: 'Each option is judged on a different point',
          why: 'About one option he hears the cost, about the other the travel time. What two crews cost and how fast the one crew gets there, he doesn’t know. How certain the figures are is a good question once there is something to compare. Advice comes after that comparison.',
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
          model: { id: 'speak.structure.tradeoff.advice', after: 0 },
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
          drill: { id: 'frame', promptId: 'frame:f51', frameKnown: true },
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
            '“A costs 20,000 a year and two days of training, B 35,000 and is nicer to use.”',
            '“A needs two days of training and B half a day, and B is reliable too.”',
            '“A costs 20,000 a year and B 35,000, and B needs half a day of training.”',
            '“A costs 20,000 a year and two days of training, B 35,000 and half a day.”',
          ],
          answer: '“A costs 20,000 a year and two days of training, B 35,000 and half a day.”',
          why: 'Both systems get the same two points. The other sentences sound complete, but something is missing in each: the training for B, the cost of both, or the training for A. That B is nicer or reliable says nothing about A.',
        },
        {
          q: 'The director said: “I don’t want any more customers without power for four hours.” You are comparing one crew of fault engineers with two for him. Which figure per option is best to put first?',
          kind: 'best',
          hint: 'Which figure answers exactly his worry?',
          options: [
            '“How often an outage lasts more than four hours, for each option.”',
            '“The average drive of the crew to an outage, for each option.”',
            '“The yearly cost of engineers and vans, for each option.”',
            '“How many outages a crew can handle in a day, for each option.”',
          ],
          answer: '“How often an outage lasts more than four hours, for each option.”',
          close: '“The average drive of the crew to an outage, for each option.”',
          why: 'His worry is the long outage. The average drive is a good second, and fits if he had brought up the ordinary outage. But an average hides exactly those extremes that keep him awake. Cost belongs in there too, but it isn’t what he brought up.',
        },
        {
          q: 'You want two crews of engineers, your colleague wants one. Before you give your advice, you sum up his proposal. Which sentence would he recognise as his own story?',
          hint: 'What does the supporter say as an argument?',
          options: [
            '“That crew is cheaper, although customers do wait longer for power.”',
            '“That crew does this work every week, so it spots faults sooner.”',
            '“That crew has been here for years, and the engineers are used to it.”',
            '“That crew is a fine choice, as long as we accept the long drives.”',
          ],
          answer: '“That crew does this work every week, so it spots faults sooner.”',
          why: 'That is how he would explain his own proposal. “Cheaper” and “a fine choice” sound fair, but your objection is attached in the same sentence. And being used to it is not why he wants that crew.',
        },
        {
          q: 'A grid operator is choosing between one crew of fitters for the whole country and two regional crews. You advise two crews and want to be honest about the downside. Which sentences do that? Select all that apply.',
          kind: 'all',
          hint: 'Which sentences are about what you have to give up?',
          options: [
            '“This costs us two more fitters.”',
            '“Each fitter gets less experience with rare faults.”',
            '“Customers in the north wait less long.”',
            '“We have to make two rosters side by side.”',
            '“With one crew we spend half an hour more on the road.”',
          ],
          answers: [
            '“This costs us two more fitters.”',
            '“Each fitter gets less experience with rare faults.”',
            '“We have to make two rosters side by side.”',
          ],
          why: 'More fitters, less experience and double the rostering: that is what you give up for two crews. The extra half hour on the road is a downside too, but of the other choice. Mention just that one, and your advice seems to cost nothing.',
        },
        {
          q: 'The director is about to choose between one and two crews of engineers. Two crews cost more, and he does not know that yet. He has two minutes and wants your advice. What is the best first sentence?',
          kind: 'best',
          hint: 'What does he want to hear before he looks at the clock?',
          options: [
            '“I advise two crews: it costs more, but we reach customers sooner.”',
            '“I advise two crews: customers get their power back sooner.”',
            '“One crew is cheaper, two crews reach customers sooner.”',
            '“There are two options, and both have clear pros and cons.”',
          ],
          answer: '“I advise two crews: it costs more, but we reach customers sooner.”',
          close: '“I advise two crews: customers get their power back sooner.”',
          why: 'He gets your advice with the price attached. Without the price it is a good start too, if he already knows the cost. Now he would hear it later anyway, and then it feels like selling. The other two leave him guessing what you want.',
        },
        {
          q: 'The director asks for your advice on two options. A supporter of the other option will be there. You practise and listen back: you name three upsides of your option and two downsides of the other. What do you change?',
          hint: 'How would the supporter of the other option hear this?',
          options: [
            'You name what both options bring and what they both cost',
            'You name three upsides of both options, so that it is even',
            'You leave out your own preference, so the director can choose',
            'You start with your advice, so it is clear what you want',
          ],
          answer: 'You name what both options bring and what they both cost',
          why: 'Now the director hears the same about both and can compare. With three upsides of each he still does not know what your option costs. Leaving out your preference is fine if he just wants an overview, but he asked for advice. Starting with your advice is allowed, but does not make it fair.',
        },
        {
          q: 'The director has to choose today: one crew of engineers or two. You advise two and practise what you will say. In your recording you end like this: “So yeah, that’s more or less both sides.” How do you end the second time?',
          hint: 'What should the decision maker do after your last sentence?',
          options: [
            '“So: two crews cost more, but customers get their power back sooner.”',
            '“Shall I email you the two options side by side this afternoon?”',
            '“May I start rostering two crews from the first of March?”',
            '“What do you think, does this give you enough to go on?”',
          ],
          answer: '“May I start rostering two crews from the first of March?”',
          why: 'He can say yes or no to that. The summary with the price is a good sentence just before the end, but he still doesn’t know which decision you need. And he can say yes to “enough to go on” without choosing anything.',
        },
      ],
      practice: [
        {
          q: 'You give three pieces of advice. With each one you name the downside yourself, so nobody has to ask. Which downside belongs to which advice?',
          kind: 'match',
          hint: 'What do you have to give up to get the choice?',
          pairs: [
            ['Ringing the customer every week', 'The planner’s time'],
            ['Buying a spare machine', 'Money sitting idle until a breakdown'],
            ['Outsourcing maintenance', 'Know-how that leaves the company'],
          ],
          why: 'Someone has to make those weekly calls, and that takes hours. A spare machine is paid for, but does nothing until another one fails. If another company does the maintenance, your own people no longer get to know the machines.',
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
