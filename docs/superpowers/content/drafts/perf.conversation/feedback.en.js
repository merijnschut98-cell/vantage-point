// perf.conversation (English, draft): topic C2 Feedback on results, four levels.
// Basis (task): one sentence about the work, not the person. Werkkennis (teamnumbers): giving a team its own numbers back.
// Gevorderd (nohelp): when feedback does not help. Expert (coach, from pm.perform.coach): coaching the leader in the review.
export default {
  lessons: [
    {
      id: 'perf.conversation.task',
      gist: 'Feedback can help and can harm: talk about the work and what you saw, for good news too.',
      title: 'About the work, not the person',
      pre: [
        {
          q: 'Researchers added up a great many measurements: what does feedback do to how well people perform?',
          options: ['On average it helps, but quite often people actually perform worse', 'It helps in practically any case, as long as the intention is honest', 'On average it does nothing, since people forget it within a day', 'Praise helps, while criticism makes performance worse instead'],
          answer: 'On average it helps, but quite often people actually perform worse',
          why: 'In a large summary of research, performance went up on average, but in more than a third of the measurements it went down. Whether it was praise or criticism did not explain that.',
        },
      ],
      parts: [
        {
          id: 'harm',
          title: 'Feedback can also harm',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You see work and numbers; the people do not work for you.\n\nFeedback is saying what you see in someone’s work or result. Kluger and DeNisi (1996) added up a lot of research: on average performance got better.',
            'But in more than a third of the measurements it got worse. Praise or criticism did not explain it. According to the researchers, feedback helps less as attention moves from the task to the person.',
          ],
          why: [
            'Many people think feedback helps by itself. Once you know it can backfire, you choose your words and watch what happens next.',
            'A person has only so much attention. If it goes to the question of what you think of them, less is left for the work.',
          ],
          simpler: [
            'Think of cooking for friends. If someone says the soup is too salty, you change the recipe. If they say you can’t cook, you think about yourself and forget the salt.',
            'Think of a driving lesson. A tip about the clutch helps. A sigh about your driving makes you watch the instructor and forget the road.',
          ],
          ask: ['r0'],
        },
        {
          id: 'work',
          title: 'The work or the person',
          teach: [
            '“You’re careless” is about the person. “Three of the ten labels were missing” is about the work. You can check the second one together, and the other person sees where to start.',
            'A useful sentence names what you saw, where and when, and ends with a question. A fixed structure for it, with situation, behaviour and impact, is in Leading people (Feedback that lands). You do not learn it again here.',
          ],
          why: [
            'A word like careless does not say what has to change. He can only argue with it or swallow it, and the labels stay missing.',
            'With a question after it, he need not defend himself. He also knows more about the work than you, so his answer gives you something.',
          ],
          simpler: [
            'Think of a bike at the repair shop. “You treat your things badly” does not help. “Your chain is dry and rusty” does, because then you reach for the oil.',
            'Think of a home-cooked meal. You can talk about the meal and change something. Talk about how good a cook someone is, and you mostly get a quarrel.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.task.work', after: 1 },
        },
        {
          id: 'praise',
          title: 'Praise is about the work too',
          teach: [
            'Good news counts too. “Well done, you’re stars” does not say what to do again. “This week every pallet had a label, even on the rush order” does.\n\nPraise you cannot check is a judgement with a friendly face.',
            'Give concrete praise for good news, and be as exact as you are with bad news. First check that it is more than chance: one good day says little. Then name what you saw and ask what they did differently.',
          ],
          why: [
            'Someone who knows what went well can do it again. With vague praise he keeps guessing, or thinks you are just saying something.',
            'Praise chance and next week you have to explain why it is down again. Then nobody believes your good news any more.',
          ],
          simpler: [
            'Think of a child’s drawing. “Nice” is soon forgotten. “You made those wheels so round” sticks, and the next drawing has round wheels again.',
            'Think of a cake that worked. Ask what was different and it turns out to be the oven heat. Say only that it tastes good and the next one is a gamble again.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'example',
          title: 'Example: five sentences rewritten',
          example: {
            kind: 'worked',
            text: 'This example is made up. A warehouse. You rewrite five sentences.\n\n“You lot are careless.” becomes: “Three of the ten labels were missing.”\n“You never pay attention.” becomes: “Order 12 left with the wrong address.”\n“That crew is lazy.” becomes: “At two o’clock the last cart was still full.”\n“Great, you’re the best.” becomes: “Today every cart was ready before three.”\n“That really has to improve.” becomes: “Of the 20 boxes, 4 were open. Do you know how that happened?”\n\nEach new sentence holds something you can check. It says nothing about the people.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Just tell me what you saw, then I can do something with it.”',
      recall: [
        {
          q: 'A colleague wants to start giving feedback after every shift. What do you tell him about what research shows?',
          options: ['“Go ahead, it works in practically any case, as long as you stay friendly.”', '“Leave it: it does harm more often than good, so it is not worth the risk.”', '“On average it helps, but it can harm too. Watch what happens afterwards.”', '“Give praise and no criticism, then performance cannot go wrong.”'],
          answer: '“On average it helps, but it can harm too. Watch what happens afterwards.”',
          why: 'Someone who thinks it works by itself does not notice people shutting down. Praise aimed at the person can pull attention off the work too.',
        },
        {
          q: 'A technician left two of the five readings blank on the form. Which sentence fits best?',
          options: ['“You have not been taking the readings very seriously lately, have you?”', '“You’re someone who would rather skip the paperwork, is that right?”', '“Two of the five are blank. Paperwork is not really your thing, is it?”', '“Two of the five readings are blank. What made filling them in hard?”'],
          answer: '“Two of the five readings are blank. What made filling them in hard?”',
          why: 'The other sentences are about what kind of person he is. Then he defends himself or shrugs, and the form stays half blank.',
        },
        {
          q: 'The evening crew had less scrap three weeks in a row, and it has been checked. Which sentence helps them most?',
          options: ['“Brilliant, so little scrap, you are simply the best crew on this floor!”', '“Less scrap, three weeks running. What are you doing differently at setup?”', '“Nice, but don’t let it go to your head, it can easily turn right around again.”', '“Good going, do carry on with whatever it is you are doing at the moment.”'],
          answer: '“Less scrap, three weeks running. What are you doing differently at setup?”',
          why: 'Praise for who they are, or “carry on”, does not say what to hold on to. A warning on the end takes the good news away.',
        },
        {
          q: 'Which sentences are about the work and can be checked together? Choose all that apply.',
          kind: 'all',
          options: ['“The changeover for the rush order took 50 minutes.”', '“You are not much for tidying up your work.”', '“At station 4 the tools for the rush order were on the floor.”', '“Sara is a real go-getter on a rush order.”', '“Three pallets left without a packing slip.”'],
          answers: ['“The changeover for the rush order took 50 minutes.”', '“At station 4 the tools for the rush order were on the floor.”', '“Three pallets left without a packing slip.”'],
          why: 'The other two say what kind of people they are, and you cannot check that. “Go-getter” is a judgement too, even if it sounds kind.',
        },
      ],
      practice: [
        {
          q: 'You want to give someone feedback about his work, not about what sort of person he is. Match each sentence about the person to the sentence about what happened.',
          kind: 'match',
          pairs: [
            ['“You’re slow.”', '“The order stayed open two hours longer.”'],
            ['“You’re sloppy.”', '“Three boxes had no slip with them.”'],
            ['“You’re a star.”', '“You called the customer before he called us.”'],
            ['“You don’t plan ahead.”', '“The material ran out at ten.”'],
          ],
          why: 'The sentence about the work names something that happened. Even the praise becomes something he can do again.',
        },
        {
          q: 'Ahmed shows you his plan and says: “So, am I any good at this?” What do you say?',
          options: ['“Oh yes, you really have a great feel for planning, I see that from how you go at it.”', '“Not quite yet, this work is something you pick up slowly.”', '“You’re doing better than the last planner in any case, so that helps.”', '“Look at the work: four of the five jobs fitted. How did you pick them?”'],
          answer: '“Look at the work: four of the five jobs fitted. How did you pick them?”',
          why: 'With a verdict on his talent, good or bad, he does not know what to do. A comparison with the last planner does not say that either.',
        },
        {
          q: 'A team leader says about a colleague: “He just isn’t precise.” He asks whether you agree. What do you say?',
          options: ['“What went wrong, and how often? Then we can look at that work.”', '“A bit, yes, though I don’t want to be too hard about his work.”', '“No, to my mind he is a good man who works very hard out there.”', '“I’ll stay out of it, because his work is between the two of you.”'],
          answer: '“What went wrong, and how often? Then we can look at that work.”',
          why: 'Agreeing or objecting keeps the talk on the man. The question brings the team leader back to the work, where something can change.',
        },
      ],
      situation: {
        scene: 'You are a junior consultant walking through a workshop. Team leader Sara has seen that her crew’s bins are full of wrong parts again. She asks: “Will you tell them to stop being so sloppy?”',
        ask: 'What do you say to Sara, and what could the crew hear?',
        model: '“Shall we not call it sloppy? They will push back on that. This morning three of the eight bins held wrong parts. Would you tell them that yourself and ask how it happens? I’ll stand with you.” That keeps it about the bins, and it stays hers.',
        rubric: [
          'Names what was there to see, without taking over the word sloppy',
          'Leaves Sara to say it to her own crew',
          'Ends with a question about how it happens',
        ],
        pushback: {
          lines: [
            'But they are sloppy, aren’t they? Everyone can see that.',
            'Questions take time. Just telling them to do better is quicker.',
          ],
          model: 'I can see why it annoys you. But that word does not tell them what to do differently tomorrow. Name the three bins and ask how it happens. That takes five minutes, and you may hear that the labels on the rack are wrong.',
          rubric: [
            'Acknowledges her annoyance without taking over the verdict',
            'Explains what the crew can do with a fact',
            'Stays with the bins and not with the people',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why feedback about the work helps more often than feedback about the person.',
      terms: [
        { term: 'Feedback', def: 'Saying what you see in someone’s work or result.' },
        { term: 'Concrete praise', def: 'Praise that names what went well, so that someone can do it again.' },
      ],
    },
    {
      id: 'perf.conversation.teamnumbers',
      gist: 'Give a team its own numbers back: their own past, their view first, and one thing to try.',
      title: 'Giving a team its own numbers back',
      pre: [
        {
          q: 'You show a crew the chart of their own weeks. Where do you start the talk?',
          options: ['With your own explanation of what the chart is showing them', 'With the score of the best crew in the company next to it', 'With the question what they themselves see happening in it', 'With the target that management has set for this crew'],
          answer: 'With the question what they themselves see happening in it',
          why: 'They know the weeks behind the points. Start with your explanation and they react to that, and you miss what they know.',
        },
      ],
      parts: [
        {
          id: 'chart',
          title: 'One chart, ten minutes',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. You show a crew how their own work is going; none of them works for you.\n\nTake ten minutes and one chart, for example: jobs started on the planned day, per week. More numbers can come later.',
            'Ask the team leader beforehand whether the moment suits, who will be there and whether he will join: it is his crew, and what they want to try needs his yes. Print the chart large or put it on the screen, and say in one sentence what it shows.\n\nIn research with healthcare staff, giving people their own figures back usually helped a little to moderately. Do not expect a miracle.',
          ],
          why: [
            'A crew that gets five charts picks one for itself or drops out. With one chart and a short time, everyone knows what this is about.',
            'Someone who promises a big effect and sees a small one stops doing it. Knowing beforehand that it is modest, you keep going and stay honest.',
          ],
          simpler: [
            'Think of a step counter. One number a day you can follow. With twenty charts added, you would stop looking within a week.',
            'Think of a diet. Someone who expects a miracle gives up. Someone who knows it goes slowly steps on the scales again in a month.',
          ],
          ask: ['r0'],
        },
        {
          id: 'past',
          title: 'Their own past beside it',
          teach: [
            'Compare the crew with itself first: these weeks next to the weeks before. That is our choice, not a proven rule. They know their own past, and nobody has to beat another crew.',
            'Before the talk, check whether something has changed or it is a normal week (the lesson “Signals and noise in the review”). One bad week needs no cause. If things really are better, say so just as clearly as when they are worse. With no chart with limits, or one with fewer than about ten weeks or months, it is too early to tell: agree who arranges the chart and when you look.',
          ],
          why: [
            'Another crew has different work, so there is nearly always something to object to. About their own weeks they can tell you what was different.',
            'Ask for a cause for plain chance and someone makes one up. Talk to them only after setbacks and the chart comes to mean bad news.',
          ],
          simpler: [
            'Think of running. Your time next to last month’s says something about you. Your time next to a professional’s mostly says that he is a professional.',
            'Think of the energy bill. You put this year next to last year. One cold week explains little; a whole year lower does.',
          ],
          pictures: [
            {
              id: 'perf.conversation.teamnumbers.weeks',
              alt: 'Line chart of twelve weeks: the first six around 71 percent, the last six around 80 percent started on the planned day.',
            },
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.teamnumbers.past', after: 1 },
        },
        {
          id: 'see',
          title: '“What do you see?”',
          example: {
            kind: 'worked',
            text: 'This example is made up. Mark’s crew, twelve weeks, jobs started on the planned day. The first six weeks were around 71%, the last six around 80%. You checked that this is a real change.\n\nYou: “These are your own weeks. What do you see?” Then you wait.\n\nSara: “Since we started loading the van the evening before, we get away on time.” Mark: “And the stores now have the kit ready.”\n\nOnly then do you say what you see: “I also see it has been higher since week 7. I want to remember that evening loading.”',
          },
          ask: ['r2', 'c0', 'c4'],
        },
        {
          id: 'doubt',
          title: 'If they don’t believe it',
          teach: [
            '“That number is wrong.” Don’t argue. Ask which week or which job they think is wrong, and look it up together. Often something else was counted than they think; sometimes the count really is wrong.',
            'If the count is wrong, say so out loud, repair it and come back. If it is right, show how it was counted. Either way, only then do you carry on talking about the work.',
          ],
          why: [
            'Someone who does not believe the number will do nothing with it. You do not win an argument about who is right; checking together does work.',
            'Admit a mistake and they see the chart is theirs and not yours. Next time they report an error sooner.',
          ],
          simpler: [
            'Think of a shop receipt you believe is wrong. You do not quarrel about the total; you go down the lines together until you see the difference.',
            'Think of scales that behave oddly. First you put something on them that you know. Only then do you talk about your weight.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'try',
          title: 'One thing to try',
          teach: [
            'Close with one thing to try, chosen by them and in their own words. Ask: “What do you want to try over the next few weeks?” Write it down as they say it, with a name and a day when you look again.',
            'If they have nothing, you need not force it. Say when you will be back. Invent the action yourself and it is your plan, and they wait and see.',
          ],
          why: [
            'An action they thought of fits their work and feels like their own. A list of five actions usually stays where it is.',
            'Fill in yourself what they must do and they are only carrying out your idea. If it disappoints, it was your mistake.',
          ],
          simpler: [
            'Think of a plan with friends. One you name yourselves, like cooking together on Fridays, lasts longer than a little list from someone else.',
            'Think of a garden. Someone who wants to try one bed himself looks after it. Hand him a whole schedule and he just looks at it.',
          ],
          ask: ['r4', 'c1', 'c3'],
        },
      ],
      said: 'What you hear in projects: “Nice chart, but what are we supposed to do with it?”',
      recall: [
        {
          q: 'You want to show a crew their numbers. What do you take with you?',
          options: ['Five charts, so that they can pick what matters to them', 'One chart of their own weeks, with ten minutes to talk', 'A league table of the crews, with theirs circled on it', 'A report with your own explanation written out per week'],
          answer: 'One chart of their own weeks, with ten minutes to talk',
          why: 'With five charts a crew drops out. A league table sets them defending, and a written-out explanation leaves them nothing to say.',
        },
        {
          q: 'Kees’s crew had fewer jobs on time this week. It is within what they usually manage. What do you say?',
          options: ['“A weaker week. Who can explain what went wrong this time?”', '“Mark’s crew did more. What are they doing that you are not?”', '“This is a normal week for you. We don’t need to find a cause for it.”', '“You are slipping, so I want to hear a proper action from you today, please.”'],
          answer: '“This is a normal week for you. We don’t need to find a cause for it.”',
          why: 'Ask for an explanation anyway and someone makes one up. A comparison with Mark or a demand for action turns the chart into something to fight.',
        },
        {
          q: 'You put a crew’s chart of their own weeks in front of them. Nobody says anything. What do you say?',
          options: ['“Let me explain: from week 7 it is clearly going better.”', '“Come on, someone must have a view on these weeks, surely?”', '“No questions? Then I’ll just pin the chart up.”', '“Take a moment. What do you see happening here?”'],
          answer: '“Take a moment. What do you see happening here?”',
          why: 'Explain it and they nod. Pressing feels like a quiz, and pinning it up says it does not count. An open question and a short wait give them the first word.',
        },
        {
          q: 'You are looking with a crew at a chart of the share of jobs on time per week. Mechanic Ahmed says: “That 70% in week 4 is wrong, we were a man short then.” What do you say?',
          options: ['“Shall we go through the jobs of week 4 together, to see what was counted?”', '“The system counts this automatically, so the number really cannot be the problem here.”', '“A man short is no excuse, the jobs were simply planned for that day.”', '“Okay, then we take week 4 out of the chart and we are done.”'],
          answer: '“Shall we go through the jobs of week 4 together, to see what was counted?”',
          why: 'Being a man short does not make the number wrong, but he only sees that once you look. Defend the system or drop the week and nobody trusts the chart.',
        },
        {
          q: 'You look at a crew’s chart of their own weeks with them. At the end the crew says: “You tell us what to do.” What do you say?',
          options: ['“Fine. From tomorrow, load the van the evening before and report at seven.”', '“You know the work. Which one thing would help your mornings most?”', '“Then I’ll draw up an action list and we’ll go through it next week.”', '“If you have no ideas, we will leave the chart alone for now.”'],
          answer: '“You know the work. Which one thing would help your mornings most?”',
          why: 'Name the action and it is your plan. A list from you waits for you, and giving up says their knowledge did not matter.',
        },
      ],
      practice: [
        {
          q: 'You are looking with a crew at their chart of loads that left on time. Sara says: “Nice, those last weeks. That’s the evening loading.” What do you say?',
          options: ['“That makes sense. What exactly do you do differently when you load?”', '“You can’t know that for sure, those weeks may just as well be chance.”', '“Superb, you have cracked it, we need not discuss this any further.”', '“I think it is down to the stores, I have seen that for myself.”'],
          answer: '“That makes sense. What exactly do you do differently when you load?”',
          why: 'Wave her off or put your own cause against hers and she keeps what she knows to herself. Close it and nobody knows what to hold on to.',
        },
        {
          q: 'A crew’s chart has improved. You asked Sara what they do differently now. She answers: “We set the kit out per job, with the slip on it.” What do you say now?',
          options: ['“Great. Then I’ll write down that you have to do that from now on.”', '“Good to hear. I will pass that on to the other crews for you.”', '“What do you want to keep of that, and when do we look again?”', '“Fine. Then this point is done and I can take the chart away.”'],
          answer: '“What do you want to keep of that, and when do we look again?”',
          why: 'Turn it into an order and it is no longer theirs. Spread it around without asking and they feel used as an example.',
        },
        {
          q: 'Kees says: “That chart is there to rap our knuckles.” What do you say?',
          options: ['“Oh no, you really don’t need to worry about that, honestly.”', '“As long as you perform well, you have nothing to fear from a chart.”', '“Management wants to see it, so we have to work with it anyway.”', '“I get that. What should happen with the chart for it to help you?”'],
          answer: '“I get that. What should happen with the chart for it to help you?”',
          why: 'He will not believe reassurance, and the other two confirm his fear. The question gives him a say in how the chart is used.',
        },
        {
          q: 'You have ten minutes to look at a crew’s chart of their own weeks with them. Put the steps in the right order.',
          kind: 'order',
          items: ['Put the chart down and say what it shows', 'Ask what they see in it', 'Let them finish, then say what you see', 'Ask what they want to try after this talk'],
          why: 'Without knowing what it shows they cannot look. Their view comes before yours, and the thing to try grows out of that talk.',
        },
        {
          q: 'You are looking at a crew’s chart of their own weeks with them. Which sentences let them talk, without you filling in the answer? Choose all that apply.',
          kind: 'all',
          options: ['“Can you see too that it has been better since the summer?”', '“What do you see across these weeks as a whole?”', '“That must be down to the new rota, surely?”', '“What strikes you when you put these weeks next to spring?”', '“Shall I first explain what the chart means?”'],
          answers: ['“What do you see across these weeks as a whole?”', '“What strikes you when you put these weeks next to spring?”'],
          why: 'With “can you see too” or “surely” they need no more than a nod. Explain first and they wait for your story.',
        },
      ],
      situation: {
        scene: 'Now you are not the consultant: you captain your hockey team. You count the goals conceded from penalty corners. There were 3 in the last six matches and 7 in the six before. You have no chart with limits. After training you have ten minutes.',
        ask: 'What do you say to the team?',
        model: '“I count the goals we concede from penalty corners: 3 in the last six matches, 7 in the six before. Those are small numbers, so it may be chance. Have you noticed anything at the corner?” I wait and let the defenders go first. Then I say: “I’ll keep counting, and after the next six matches we look again.”',
        rubric: [
          'Compares with the team’s own past',
          'Says it is too early to call it an improvement',
          'Agrees who counts and when you look again',
        ],
        pushback: {
          lines: [
            'Are you keeping statistics now? It’s only hockey.',
            'Six matches means nothing, we had easy opponents.',
          ],
          model: 'You have a point: six is not many and the opponents may play a part. That is why I don’t call it an improvement yet. It costs nobody anything if I keep counting, and in six matches we know more. What do you feel at the corner?',
          rubric: [
            'Keeps it small and honest',
            'Admits it may be chance',
            'Asks back for what the team itself notices',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you give a crew its own numbers back in ten minutes.',
      terms: [
        { term: 'Own past', def: 'The same crew’s earlier weeks, used for comparison instead of another crew.' },
        { term: 'Thing to try', def: 'One small change the team names itself, with a moment to look at it.' },
      ],
    },
    {
      id: 'perf.conversation.nohelp',
      gist: 'If nothing changes, find out why first, and dare to propose stopping or changing the work.',
      title: 'When feedback does not help',
      pre: [
        {
          q: 'For months a crew has seen its lead time every week, and nothing changes. What do you do first?',
          options: ['Show the numbers more often to the crew, so that they sink in better', 'Find out whether they can do something about it, and know what', 'Make the chart bigger and hang it where the crew sits', 'Offer a reward to the crew that improves the fastest'],
          answer: 'Find out whether they can do something about it, and know what',
          why: 'More of the same changes nothing if the problem is not about seeing. First you ask what sits between the number and the work.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Four reasons',
          teach: [
            'In this lesson you are a junior Lean consultant at a client. A crew has had its numbers for months and nothing changes.\n\nDo not ask for more effort. First find which of four reasons is at play. This comes from practice; it is not a proven classification.',
            'They have no influence on the number, because the cause lies elsewhere. It comes too late, when nobody remembers what happened. They do not know what to do differently. Or it feels like a league table, and they protect themselves.',
          ],
          why: [
            'Each reason asks for something different. Pick a remedy at random, such as an extra meeting, and it costs time while the cause stays.',
            'A crew that changes nothing is not unwilling by definition. Someone who thinks so starts pushing and stops hearing the real reason.',
          ],
          simpler: [
            'Think of a drooping plant. Looking at it more does not help. You feel whether it is too dry, too dark or in too small a pot, and then do something else.',
            'Think of a lamp that will not light. Pressing the switch harder does not help. First you check whether it is the bulb, the fuse or the power.',
          ],
          ask: ['r0'],
          model: { id: 'perf.conversation.nohelp.reasons', after: 1 },
        },
        {
          id: 'influence',
          title: 'Can they do anything about it?',
          example: {
            kind: 'faded',
            text: 'This example is made up. For five months a packing department has seen, every Monday, how many orders left late. Nothing changes. You shadow them for a week: most late orders only arrive from production after three o’clock. The crew itself packs them within an hour.',
            ask: 'Which reason is at play here, and what do you propose?',
            reveal: 'The crew cannot reach it: the orders arrive too late. Showing it more often will not help. You propose to the plant manager that the number is discussed with production present, or that the crew gets a number it does affect, such as the time from arrival to departure. The plant manager decides.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'unit',
          title: 'Per person or per team?',
          teach: [
            'In research with healthcare professionals, feedback on a person’s own work seemed to work better than feedback on a team’s. In a workshop that is harder: a number per name is data about a person, and the law sets rules for it.',
            'So start per crew or per shift. If the client wants to measure per person, first ask who arranges that, usually HR, before you count anything. Someone can also keep track of his own number and keep it to himself.',
          ],
          why: [
            'A team number tells one member little about his own share. A name beside it says a lot, but soon becomes a personnel matter.',
            'Measure per name unasked and nobody trusts you any more, even if you mean well. Then you get numbers that have been made to look right.',
          ],
          simpler: [
            'Think of a shared kitchen. A note saying the dishes are left makes everyone look around. A list of names on the wall makes it personal at once.',
            'Think of a sports team. The score tells one player little about his own game. He can keep his own count, without it going up on the board.',
          ],
          ask: ['r2'],
        },
        {
          id: 'compare',
          title: 'Comparing with others',
          teach: [
            'Comparing can help. In the healthcare research it seemed to work better with a comparison with the best or with a norm, and with concrete advice added.',
            'A league table is something else. It draws attention to who is on top, and then the talk is probably less about the work. Rather ask: “What does that crew do differently?” and go and look together. First check that the work is comparable.',
          ],
          why: [
            'A good example shows that it can be done and how. A place at the bottom only shows that you are losing, with no step to take.',
            'Crews with different work win or lose because of the work, not their approach. Compare them anyway and the talk is about fairness.',
          ],
          simpler: [
            'Think of learning to swim. Watching how a good swimmer moves her arms helps. Hearing that you are last in the group helps little.',
            'Think of two bakers, one with a large oven and one with a small one. Who bakes more loaves then says little about who bakes better.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'stop',
          title: 'Stop, and change the work',
          teach: [
            'Feedback is a tool. If it does not fit, you propose something else: another number, a smaller group, less often, or stopping altogether. If the level stays too low and daily work cannot fix it, it belongs in an improvement project.',
            'Stopping is a good answer when the crew cannot reach it or knows it already. Tell whoever runs the board: “Discussing this number does not help. I propose we take it off and change the handover.” He decides. Agree who does it and when you look. Do not promise more than you know.',
          ],
          why: [
            'Keep discussing something nobody can change and the crew learns that the meeting is a ritual. That spills over onto the other numbers.',
            'Stop without saying why and you seem to give up. With a reason and a new step, the crew sees that you take their time seriously.',
          ],
          simpler: [
            'Think of a child who hears every day that his coat is on the floor. If that does not work, you put up a hook at his height.',
            'Think of a door that keeps blowing open. You can say each time that it must be shut, or you fit a door closer.',
          ],
          ask: ['r4', 'c2', 'c3'],
        },
      ],
      said: 'What you hear in projects: “They see it every week and do nothing with it.”',
      recall: [
        {
          q: 'A team leader says: “They see the number every week, they just don’t want to.” What do you say?',
          options: ['“Then add pressure, or nothing will change next month either.”', '“Then we had better show the chart more often, in the mornings.”', '“You are right there, motivation is the issue with that crew.”', '“Maybe. Can they do anything about it, and do they know what?”'],
          answer: '“Maybe. Can they do anything about it, and do they know what?”',
          why: 'Agreeing or adding pressure makes the crew the problem before anyone has looked. Showing it more often is more of what did not work.',
        },
        {
          q: 'On the twentieth of the month a crew gets the numbers for the month before. Nobody remembers the weeks. What do you propose?',
          options: ['Discuss the numbers sooner, soon after the work they are about', 'Put the numbers in a thicker report with more notes', 'Ask the crew to remember better what was going on then', 'Print the numbers larger and hang them by the coffee machine'],
          answer: 'Discuss the numbers sooner, soon after the work they are about',
          why: 'If nobody knows any more what happened, nobody can learn from it. More notes or a bigger sheet do not make the weeks fresher.',
        },
        {
          q: 'The client asks you to record from Monday how many jobs each technician finishes. What do you say?',
          options: ['“Fine, I will put the names of the technicians in a list and keep that list to myself.”', '“Good, then I’ll pin up the list with numbers instead of names.”', '“First I want to know who arranges that, usually HR. Until then I count per crew.”', '“I won’t, because measuring per person is banned in any case.”'],
          answer: '“First I want to know who arranges that, usually HR. Until then I count per crew.”',
          why: 'Your own list, or numbers instead of names, is still data about people. You do not know that it is banned, and the client stops listening.',
        },
        {
          q: 'Management wants a league table of the three crews on the board. Their work differs a lot. What do you propose?',
          options: ['A league table with medals, so that the crews want to overtake each other', 'Each crew’s own trend, and a joint look at what another does differently', 'Send the league table to the team leaders, without the crews seeing it', 'Make the league table with a correction that you work into the numbers'],
          answer: 'Each crew’s own trend, and a joint look at what another does differently',
          why: 'With unequal work, a place in the table says little. A quiet table leaks out, and your own correction makes you the referee.',
        },
        {
          q: 'After five months it turns out that nothing the crew does in its own work changes the number on its board. What is the best step?',
          options: ['Keep the number on the board, because removing it looks like giving up', 'Propose that the crew comes up with a weekly action regardless', 'Propose dropping the number, with the reason, and changing the work', 'Give the number another colour, so that it hurts less'],
          answer: 'Propose dropping the number, with the reason, and changing the work',
          why: 'Made-up actions cost time and teach that acting pays. What the crew cannot reach belongs with those who can change it.',
        },
      ],
      practice: [
        {
          q: 'You show a crew the chart of late orders. Kees says: “That chart again. There’s nothing we can do about it.” What do you say?',
          options: ['“If you want to, you can surely change something about it.”', '“I hear that a lot, but we will just carry on discussing it anyway.”', '“Okay, then you need not sit in on these numbers from now on.”', '“What keeps it out of your reach? Show me one of the late orders.”'],
          answer: '“What keeps it out of your reach? Show me one of the late orders.”',
          why: 'Say it is a matter of wanting and he drops out. Talking on or sending him away teaches him that his point does not matter.',
        },
        {
          q: 'A team leader says: “Just put up a league table with names, that will get things moving.” What do you say?',
          options: ['“With names on it, HR needs a look first. What do you want to change?”', '“That could work, I will make one for you later this week.”', '“Better not, I think people will get upset about that.”', '“Then make it a league table without a last place, that is a bit kinder.”'],
          answer: '“With names on it, HR needs a look first. What do you want to change?”',
          why: 'Going along or softening it keeps the names on the list. He can wave off “people will get upset”. Naming HR and asking about the aim keeps the talk open.',
        },
        {
          q: 'A crew sees its numbers every week but does not work any differently. Which reasons can explain that? Choose all that apply.',
          kind: 'all',
          options: ['The cause is out of the crew’s reach', 'There is no reward for the crew yet', 'The numbers arrive weeks after the work', 'Nobody knows what to do differently', 'The crew’s chart on the wall is too small'],
          answers: ['The cause is out of the crew’s reach', 'The numbers arrive weeks after the work', 'Nobody knows what to do differently'],
          why: 'A reward or a bigger sheet does not change what someone can do, knows or still remembers. The other three do.',
        },
        {
          q: 'A crew sees its number but nothing changes. Match each reason to what you then do.',
          kind: 'match',
          pairs: [
            ['They cannot change it', 'Discuss it with whoever does control it'],
            ['The number comes too late', 'Discuss it closer to the work'],
            ['They don’t know what to do', 'Look for an approach together on the floor'],
            ['It feels like a league table', 'Compare with their own past'],
          ],
          why: 'Each reason has its own step. A step for the wrong reason costs time without anything moving.',
        },
      ],
      situation: {
        scene: 'As a junior consultant you support a packing department. Plant manager Ingrid says: “Five months of the same number on that board. Will you show it to them every day from now on?” You know the orders arrive late from production.',
        ask: 'What do you say to Ingrid?',
        model: '“I suggest not showing it more often. Most late orders reach the crew after three, and they can do nothing about that. My proposal is to discuss it with production there and to take it off this board. Is that what you want? Then I will track when the orders come in and show you in four weeks.”',
        rubric: [
          'Says why showing it more often will not help',
          'Proposes another step that fits the reason',
          'Agrees a moment to look again',
        ],
        pushback: {
          lines: [
            'So you want to hide the number?',
            'Production says it is down to planning. So that’s that.',
          ],
          model: 'Not hide it: my proposal is that the number stays but moves to the meeting with production, where someone can act on it. And if production says it is planning, I suggest we walk through one late order with them and the planner. Then we see where it gets stuck instead of guessing.',
          rubric: [
            'Says where the number will be discussed instead',
            'Proposes going through one case together',
            'Blames nobody',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds when stopping feedback is the best answer.',
      terms: [
        { term: 'Influence', def: 'What a crew itself can change about a number.' },
        { term: 'League table', def: 'A list that puts crews or people in order from best to worst.' },
      ],
    },
    {
      id: 'perf.conversation.coach',
      gist: 'The leader’s first reaction to red decides whether people keep reporting; as a coach, observe first, then give feedback in private.',
      title: 'Coaching the leader in the review',
      pre: [
        {
          q: 'Two hospital wards have equally serious patients and equally experienced nurses. Ward A works together better, but reports far more medication errors than ward B. What is the most likely explanation, following researcher Amy Edmondson?',
          options: ['On A trust is greater, so people look less for errors', 'On A the management is stricter, so it counts more errors', 'On A it is busier, so more goes wrong as well', 'On A it is safer to speak, so you hear about more'],
          answer: 'On A it is safer to speak, so you hear about more',
          why: 'Probably B makes as many errors, but there they stay under the table. In Edmondson’s study it was the better teams that reported more. Strict management often works the other way: people report less. So do not be pleased too soon with a ward that reports nothing.',
        },
      ],
      parts: [
        {
          id: 'look',
          title: 'Watch first',
          teach: [
            'In this lesson you are a junior Lean consultant coaching a plant manager, who is not your boss. His first reaction to red decides whether people keep showing red.\n\nPsychological safety is a shared belief that the team is safe for interpersonal risk-taking (Edmondson, 1999). More is in Leading people (Building psychological safety).',
            'Don’t coach at once. First watch a whole review, observation sheet in hand: who talks most, what he says first at a red number, and whether anyone brings a problem that is not on the board yet.',
          ],
          why: [
            'People daring to report is what the review needs: without reports the manager steers by a rosier picture than the real one.',
            'Advise at once and you are guessing. With what you saw you can show him what his words did.',
          ],
          simpler: [
            'Think of a family where a broken vase earns a lecture. After a few times you hear nothing about vases, though they still break.',
            'Think of a coach who watches a whole match before saying anything about the defending. Then he knows what he means.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.coach.look', after: 1 },
        },
        {
          id: 'count',
          title: 'Count questions and statements',
          example: {
            kind: 'faded',
            text: 'This example is made up. You sit in on a plastics plant manager’s weekly review with his department heads. In 30 minutes you tally 42 statements and 6 questions from him. At both red numbers his first words are “Who was on that shift?” No head brings up anything that isn’t already on the board. Afterwards he asks: “Good meeting, right?”',
            ask: 'What do you ask him first, and which counts do you then put side by side?',
            reveal: 'Ask how he saw it. Then, in private: “I counted 42 statements and 6 questions. At both reds your first question was who was on shift. After that, nobody raised anything new.” Ask what he wants from the meeting.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'private',
          title: 'In private, and soon',
          teach: [
            'Give feedback privately and soon after, about specific behaviour and its effect. So: what he did, what happened next. Ask what he wanted to achieve.',
            'You know the structure for it from Leading people (Feedback that lands). Speaking up to someone senior is in Negotiating and holding your ground (Disagreeing with someone more senior).\n\nSay what went well too: “At line 4 you first asked what had happened. Then Peter raised a second problem.”',
          ],
          why: [
            'In private he need not save face in front of his people. Soon after, he still remembers the moment.',
            'Praise for a moment you saw teaches him what to do again. Criticism alone makes you the one who complains.',
          ],
          simpler: [
            'Think of a colleague who says after a meeting: you cut Sam off, and after that he said nothing. You can hear that, certainly without an audience.',
            'Think of a choir leader who says after the singing which entry was good. The singer then knows what to do again tomorrow.',
          ],
          ask: ['r2', 'c1', 'c4'],
        },
        {
          id: 'try',
          title: 'One thing to try',
          teach: [
            'Agree one behaviour, not five. Often it is the first question at red: “What do we know so far?” brings in more than “Who was on that shift?”. With no signal, the note “within normal variation, no action this week” is enough. A serious case or a crossed action line is still discussed. Agree a small sign you may give and look back together after two weeks.',
            'What goes wrong: you become the leader’s bodyguard or his scold, you give feedback in front of his team, or you coach only the juniors.\n\nSome say safety means lower standards. Edmondson disagrees: she pairs high safety with high standards.\n\nPut the review in his fixed rounds: see Land (Leader standard work and the gemba walk).',
          ],
          why: [
            'One behaviour he can remember in the meeting. With five at once he falls back into his old reaction as soon as things get tense.',
            'Speak for him or cut him down and his team learns that you are in charge of the review.',
          ],
          simpler: [
            'Think of a tennis lesson. Watch grip, feet and eyes at once and you miss. One tip a week sticks.',
            'Think of a friend who helps you stop biting your nails. You agree on a tap on the table, not a lecture in front of others.',
          ],
          ask: ['r3', 'c2', 'c3'],
        },
      ],
      said: 'What you hear in projects: “My door is always open. Nobody ever comes in with problems, so things must be going fine.”',
      recall: [
        {
          q: 'You coach a plant manager and tally 30 minutes of his review: 42 statements and 6 questions from him. What share of everything he said were questions, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Read in the last sentence what you are taking a share of. Which of the things you tallied belong to it?',
          why: '42 + 6 = 48 contributions; 6 / 48 = 0.125, so 12.5% were questions.',
        },
        {
          q: 'You visit four teams and want to know where it is “psychologically safe”: where people dare to say what goes wrong. In which meeting do you see that most clearly?',
          options: ['The meeting where people quickly agree with one another', 'The meeting where a mistake is forgiven and they move on', 'The meeting where someone brings up their own mistake', 'The meeting where the mood is good and people laugh a lot'],
          answer: 'The meeting where someone brings up their own mistake',
          why: 'Naming your own mistake takes courage, and you only do it if it is not held against you. A good mood or quick agreement may mean that nobody dares to say anything difficult. Forgiving a mistake is kind, but if you move on at once, you learn nothing from it. Safe is not the same as easy.',
        },
        {
          q: 'Three times a plant manager did not let team leader Jan finish his sentence. After that nobody said anything, although he wants people to report problems. An hour later you speak to him privately. How do you begin?',
          options: ['“You cut Jan off three times. After that it went quiet.”', '“Your meeting did not feel safe for people today.”', '“A few team leaders think you are a poor listener.”', '“Next time, let your people finish what they are saying.”'],
          answer: '“You cut Jan off three times. After that it went quiet.”',
          why: 'This is what you saw and what happened next, and there is no arguing about that. Then ask what he wanted to achieve with the meeting. A tip can come after that: if it comes first, he does not know why. With a judgement, or what others think, he starts to defend himself.',
        },
        {
          q: 'You help a plant manager to start differently at a red number, so that people keep reporting problems. Which first question helps?',
          options: ['“Who was on that shift?”', '“Why didn’t anyone catch this?”', '“Who will fix this red number by Friday?”', '“What do we know so far?”'],
          answer: '“What do we know so far?”',
          why: 'A question about facts invites information. “Who?” and “why didn’t anyone?” teach people to hide the next red.',
        },
      ],
      practice: [
        {
          q: 'You coach a plant manager. In his review you counted many statements and few questions from him. Afterwards he asks: “Good meeting, right?” What do you say first?',
          options: ['“Oh yes, a fine meeting, a lot got covered in half an hour.”', '“How did you see it? After that I’d like to say what I noticed.”', '“To be honest, no, you did most of the talking yourself.”', '“I’ll leave that open, your people are a better judge of it.”'],
          answer: '“How did you see it? After that I’d like to say what I noticed.”',
          why: 'With a yes he thinks it should stay this way. A bare no puts him on the defensive, and dodging makes you useless as a coach.',
        },
        {
          q: 'After his review the plant manager you coach says: “I saw a tight meeting.” You saw that after he asked who was on shift, nobody added anything. What do you say?',
          options: ['“After you asked who was on shift, nothing new came up. What did you want to happen?”', '“Tight it was, though for my part it could be a bit more cosy.”', '“I think your people are a bit afraid of you, I saw it on their faces the whole meeting.”', '“Leave it then, if it went well for you, then that is fine too.”'],
          answer: '“After you asked who was on shift, nothing new came up. What did you want to happen?”',
          why: '“More cosy” does not say what to do, and “afraid” is a verdict he will fight. Backing off leaves everything as it was.',
        },
        {
          q: 'You coach a plant manager on how he runs his review. He says: “Just give me five things to improve, I can take it.” What do you say?',
          options: ['“Great, then I’ll mail you my list of five points this evening.”', '“Let’s do three, so you can still manage them in the meeting and miss nothing.”', '“One is enough: a different first question at a red number. Shall we try it for two weeks?”', '“Ask your department heads, they know better what is needed.”'],
          answer: '“One is enough: a different first question at a red number. Shall we try it for two weeks?”',
          why: 'A list of five or three points disappears in the rush. Sending him to his people puts them in an awkward spot.',
        },
        {
          q: 'You are going to coach a plant manager on how he runs his review. Put the steps in the right order.',
          kind: 'order',
          items: ['Sit in on a whole review and tally what he does', 'Ask him afterwards how he saw it', 'Set beside his view what he did and what happened next', 'From that talk, agree one behaviour to try', 'Look back together at that behaviour after two weeks'],
          why: 'Without watching you have nothing to say. His view comes before yours, and you can only look back once something has been tried.',
        },
        {
          q: 'You sat in on a plant manager’s review. Match what you saw him do to the sentence you give him back afterwards.',
          kind: 'match',
          pairs: [
            ['He asks a department head to say more', '“You asked Peter for more, and then more came.”'],
            ['His first question is who was on shift', '“After your question about the shift, it went quiet.”'],
            ['He does most of the talking himself', '“I counted far more statements than questions.”'],
            ['He tells a team leader: “We need to talk about your position.”', '“After that sentence, the team leader said no more.”'],
          ],
          why: 'Each sentence names something he did and what happened next. He can work with that, with the good moment too.',
        },
      ],
      situation: {
        scene: 'As a junior consultant you facilitate the monthly review at a metal parts plant. When the scrap number of the press shop is red for the third month, the plant manager says to its team leader in front of everyone: “If this happens again, we’ll need to talk about your position.” After the meeting he asks you: “How did I do?”',
        ask: 'What do you answer?',
        model: 'Honestly? You made it clear this is urgent. After that remark nobody said anything else, the team leader included, and he may know why scrap is up. What did you want to happen? My suggestion: next month, open the red row with “What have you found so far?”, and talk to your team leader one-to-one this week about what he needs.',
        rubric: [
          'Credits his intent and names the effect of the specific behaviour',
          'Asks what he wanted to achieve',
          'Proposes one concrete behaviour and a private follow-up',
        ],
        pushback: {
          lines: [
            'People here need pressure. Without it, nothing happens.',
            'You’re a junior consultant. I’ve been running plants for twenty years.',
          ],
          model: 'You know this plant far better than I do, and pressure has its place. What I saw is that after that remark the information stopped, and you need information to steer. Try one month: same standard, but open the red row with a question. If it doesn’t help, you’ve lost nothing. Shall I tally again next month?',
          rubric: [
            'Acknowledges his experience and the role of pressure',
            'Restates the effect on information, which he needs',
            'Proposes a low-risk one-month trial with a way to check it',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a leader’s reaction to a red number shapes what people tell him next time.',
      terms: [
        { term: 'Psychological safety', def: 'A shared belief that the team is safe for interpersonal risk-taking, such as admitting a mistake (Edmondson, 1999).' },
        { term: 'Observation sheet', def: 'A simple tally of what a leader does in a meeting, such as questions against statements and first words at a red number.' },
        { term: 'Interpersonal risk-taking', def: 'Doing something in a team that could make you look ignorant, incompetent or negative, such as admitting a mistake or bringing a red number.' },
      ],
    },
  ],
};
