// speak.talk (EN), topic tension: Tension in a conversation. Draft; the integrator wires it into the app.
export default {
  lessons: [
    {
      id: 'speak.talk.yesand',
      gist: 'Take the idea seriously with “yes”, add something of your own with “and”, and promise no more than you mean.',
      title: 'Yes, and',
      pre: [
        {
          q: 'Over lunch a colleague says: “Let’s brighten up the hall with some plants.” You can already see that nobody will water them. Which sentence keeps his idea open for talking?',
          hint: 'After which sentence does he carry on about plants?',
          options: [
            '“Nice, but who is going to water them?”',
            '“Yes, and we could start by the door, with a few.”',
            '“That’s been tried before, and the plants died.”',
            '“Good idea. Just put it on the list for now.”',
          ],
          answer: '“Yes, and we could start by the door, with a few.”',
          why: 'With “yes, and” you think along, and he goes on about his plants. Who will water them is a good question, but ask it first and he has to defend his idea at once. “Put it on the list” closes the conversation.',
        },
      ],
      parts: [
        {
          id: 'but',
          title: 'What “yes, but” does',
          teach: [
            'Corrie runs the filling line at an ice cream factory. “Could the shifts take turns inventing the flavour of the month?” You say: “Yes, but you’ll get liquorice ice.”\n\nShe hears no. The rest of the talk is about liquorice, or it is over.\n\nIn “First acknowledge, then your view” you disagreed with an opinion. Here you don’t disagree. You just spotted a problem straight away.',
          ],
          why: [
            'From practice: after three times “yes, but”, people take the fourth idea to the canteen instead of to you.',
          ],
          ask: ['r0'],
        },
        {
          id: 'and',
          model: { id: 'speak.talk.yesand.and', after: 0 },
          title: 'Yes, and',
          teach: [
            '“Yes, and” has two halves. With “yes” you take her idea seriously. With “and” you bring something of your own: a first step, a person, an example.\n\n“Yes, and the night shift can go first, they taste everything anyway.”\n\nThat is adding to it. “Yes, nice” alone is too little: she has to carry it by herself again. One thing is enough. Five things, and it has become your plan.',
          ],
          why: [
            '“Yes, and” comes from improvised theatre. Who said it first is unclear. Author Jeffrey Sweet calls it a summary of a principle of the theatre teacher Viola Spolin: never deny someone’s reality.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Corrie: “We could put an ice cream cart at the gate on the open day.”\n\nYour first thought: who is going to stand there all day?\n\nWhat you say: “Yes, and the filling line could show which flavours they run that week.”\n\nCorrie: “And the kids get to pick.”\n\nOnly later you ask: “Who could we put behind the cart?” Now it is a question about something you are making together. She names two people.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'mean',
          title: 'Serious is not a promise',
          teach: [
            '“Yes, and” means: I take your idea seriously. It does not mean: I agree, or: we are going to do it.\n\nIf you see Corrie starting to place orders, say so: “I’m happy to think along. Whether it can happen, I don’t know yet.”\n\nIf you really object, don’t hide it behind an “and”. And if the idea can hurt someone, say so at once, without a “yes” in front.',
          ],
          why: [
            'A “yes” you don’t mean shows up later. Then your next “yes” is worth less too.',
          ],
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Three ideas in a row',
          teach: [
            'Now a round of Yes, and. You hear three ideas, some of them odd. Start every answer with “Yes, and” and add one thing: a step, a person or an example.\n\nYou don’t have to like the idea. You are only practising that something gets added before you judge.',
          ],
          why: [
            'You get fifteen seconds. That is short enough not to collect every objection first.',
          ],
          drill: { id: 'yesAnd', promptId: 'yesAnd:y15' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'At work',
          teach: [
            'Now an idea from work. Corrie suggests an afternoon where colleagues’ families come and taste new flavours.\n\nYou have twenty seconds. Say “yes”, name what you take seriously in it, and add one thing with “and”. Don’t promise it will happen.',
          ],
          why: [
            'At work it is tempting to say at once what it costs. You may, in a moment.',
          ],
          voice: {
            kind: 'free',
            text: 'Corrie’s idea: an afternoon where colleagues’ families come and taste new flavours.',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you may hear when your “and” lands well: “Oh, and then we could also…”',
      recall: [
        {
          q: 'An operator says: “Let’s ring a bell when we change flavour.” You think nobody will hear a bell over that noise. What does “yes, but you can’t hear a bell in here” do to the talk?',
          hint: 'After that sentence, what is left to talk about?',
          options: [
            'He now knows what is wrong with it and brings you a better plan',
            'He hears that you are thinking along, so he simply talks on',
            'The idea waits until the two of you have measured the noise',
            'The talk turns to the noise, and not to what he wanted to achieve',
          ],
          answer: 'The talk turns to the noise, and not to what he wanted to achieve',
          why: 'You haven’t heard why he wanted a bell. Maybe it was about a signal, and a lamp can do that too. Sometimes someone comes back with something better, but after a “but” he more often starts defending the bell.',
        },
        {
          q: 'A colleague says: “Shall we give new people a buddy?” You like it. Which answer adds to his idea?',
          hint: 'Which sentence holds something that wasn’t there yet?',
          options: [
            '“Yes, a buddy. That is a really good idea of yours.”',
            '“Yes, and a buddy like that costs quite some hours a week.”',
            '“Yes, and the buddy has lunch with them in week one.”',
            '“Yes, and we used to manage fine without any buddy.”',
          ],
          answer: '“Yes, and the buddy has lunch with them in week one.”',
          why: 'This adds something he can build on. The hours are a fair point, but after “and” it is still a brake. Cheering alone adds nothing.',
        },
        {
          q: 'Corrie says: “We could print the team’s name on the sample cups.” The five replies start with “yes, and”. Which ones really build on her idea? Select all that apply.',
          kind: 'all',
          hint: 'For each sentence, look at what happens to her idea after “and”.',
          options: [
            '“Yes, and then the canteen votes for the best cup.”',
            '“Yes, and who is going to pay for that printing?”',
            '“Yes, and the night shift can try it first.”',
            '“Yes, and really I think stickers are far handier.”',
            '“Yes, and each shift picks its own colour.”',
          ],
          answers: [
            '“Yes, and then the canteen votes for the best cup.”',
            '“Yes, and the night shift can try it first.”',
            '“Yes, and each shift picks its own colour.”',
          ],
          why: 'A vote, a trial and a colour build on the cup. Asking who pays is fair, but it brakes. Stickers are a different idea with “yes, and” in front. Rarely has a sample cup had such a future.',
        },
        {
          q: 'After your “yes, and” Corrie says happily: “Great, I’ll tell my shift it’s on.” That isn’t yours to decide. You want to be honest, and she should not lose her pleasure in the idea. What do you say?',
          hint: 'What did you say, and what did you not say?',
          options: [
            '“Yes, and do tell them that they get to choose.”',
            '“Whoa, my yes was for your keenness, not for the plan.”',
            '“Hold on. I’m happy to think along, but the boss decides.”',
            '“Go ahead and tell them, we’ll see later if it works.”',
          ],
          answer: '“Hold on. I’m happy to think along, but the boss decides.”',
          why: 'You keep your interest and say honestly what you can’t give. “My yes was for your keenness” takes her idea back after all. Letting it run seems kind, until the shift counts on it.',
        },
        {
          q: 'A colleague wants to hold the weekly meeting standing on the stairs from now on, because then it takes less long. You join in with “yes, and” and build on his idea. Which sentence does that well?',
          hint: 'Whose idea is it after each sentence?',
          options: [
            '“Yes, and that really sounds like a great idea.”',
            '“Yes, and whoever is talking stands one step up.”',
            '“Yes, and we move the meeting to Tuesday, outside, with coffee.”',
            '“Yes, and who answers the phone in the meantime?”',
          ],
          answer: '“Yes, and whoever is talking stands one step up.”',
          why: 'That step up is one thing added, and it is still his staircase. Tuesday, outside, coffee: now it has become your plan. “Great idea” adds nothing, and the phone is a brake with “yes, and” in front.',
        },
        {
          q: 'A fitter suggests: “Let’s leave the guard off the filling machine, then we finish cleaning half an hour earlier each day.” What do you say?',
          hint: 'What can happen if this idea grows?',
          options: [
            '“Yes, and then we hang a clear warning sign beside it.”',
            '“Yes, and then we try it on one line for a week first.”',
            '“Good point, that half hour. I’ll take it to the meeting.”',
            '“No, the guard stays. How else can we gain that half hour?”',
          ],
          answer: '“No, the guard stays. How else can we gain that half hour?”',
          why: 'Without the guard someone can get a hand in the machine. That is dangerous, so you say no, at once. A sign or a trial week does not stop a hand. With “I’ll take it to the meeting” someone may have the guard off by tomorrow. His goal, faster cleaning, you do take along.',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
        },
      ],
      practice: [
        {
          q: 'Your five-year-old niece says: “We’re getting a dragon as a pet.” Which sentence takes her seriously without promising a dragon?',
          hint: 'Which sentence joins in and promises nothing yet?',
          options: [
            '“Dragons don’t exist, sweetheart, you know that.”',
            '“Yes, and where does he sleep? I’ll draw his bed.”',
            '“Yes, and on Saturday we’ll go and fetch one.”',
            '“Yes, but your mum won’t even allow a rabbit.”',
          ],
          answer: '“Yes, and where does he sleep? I’ll draw his bed.”',
          why: 'Drawing a bed costs one felt pen. Fetching a dragon is a promise she will remind you of on Saturday. And keep mum’s rabbit for later.',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
        },
        {
          q: 'A colleague suggests ending the week with some music. Put your reaction in the right order.',
          kind: 'order',
          hint: 'What comes after “yes”, and what only later?',
          items: [
            '“Yes, music on Friday, that would make the week better.”',
            '“And the day shift can pick the first song.”',
            '“How to make it heard by the machines, we still have to work out.”',
          ],
          why: 'First take it seriously, then add something, and the practical question comes later as something of you both.',
        },
      ],
      situation: {
        scene: 'The ice cream factory, coffee break. The forklift driver says: “Can we sort the freezer by colour? Then I don’t have to search.” You don’t know whether that fits the rules for the freezer.',
        ask: 'What do you say, in two sentences?',
        model: '“Yes, and we could start with the flavours you fetch most often. Whether the freezer rules allow it, I don’t know yet, I’ll ask.”',
        rubric: [
          'You took his idea seriously before you mentioned the rules',
          'You added one thing of your own',
          'You did not promise it will happen',
        ],
      },
      sayIt: 'Pick an idea you heard this week. Say out loud: “Yes, and…” with one thing added.',
      terms: [
        { term: 'yes, and', def: 'A start that takes the other’s idea seriously and adds something to it. It is not a promise.' },
        { term: 'adding to it', def: 'Putting a step, a person or an example next to their idea so it can go further.' },
      ],
    },
    {
      id: 'speak.talk.build',
      gist: 'Find the useful part of an idea, say it, add to it, then raise the problem as a question for you both.',
      title: 'Building on an idea from the floor',
      pre: [
        {
          q: 'A member of staff suggests something that can’t be done in this form. You want him to come to you next time too. Where do you start?',
          hint: 'What did he actually want to solve?',
          options: [
            'With the reason why it won’t work in this form',
            'With a thank-you and a promise to look at it',
            'With a better plan that does the same, but smarter',
            'With the part of his idea that you can use',
          ],
          answer: 'With the part of his idea that you can use',
          why: 'In an idea that can’t be done there is often something that is right. Name that first, and he notices that it pays to think along. Start with why it can’t be done, and that is mostly what he remembers. You give the reason afterwards, honestly.',
        },
      ],
      parts: [
        {
          id: 'useful',
          title: 'Find the useful part',
          teach: [
            'Hugo manages a campsite in a chain. “Let guests check themselves in with a code at the barrier.”\n\nYou think of guests without a phone. Set that thought down for a moment. Ask yourself: what is he after? No queue at the desk on Friday.\n\nThat is the useful part. Say it: “Getting rid of that Friday queue, I’m for that.” Now he knows you get it, even if the code falls through.',
          ],
          why: [
            'An idea is a solution to something. Once you know the something, you can reach it another way too.',
          ],
          ask: ['r0'],
        },
        {
          id: 'add',
          title: 'Put something beside it',
          teach: [
            'Now “yes, and”: you take the idea seriously and put something of your own beside it, without promising yet that it will happen.\n\n“Yes, and the code could show them straight away where their pitch is.”\n\nPick something tied to his goal. An addition that touches nothing, like a little flag on the barrier, sounds like polite nodding along.',
          ],
          why: [
            'Only after your addition does Hugo notice you are really thinking about it. Then he can take the problem from you later.',
          ],
          ask: ['r1'],
        },
        {
          id: 'problem',
          model: { id: 'speak.talk.build.problem', after: 0 },
          title: 'Then the problem, as a question',
          teach: [
            'Now the problem may come. Say it as something you have to solve together: “Some guests don’t have a phone to hand. What do we do for them?”\n\nThat is solving it together. Ask it for real: he knows the campsite better than you do.\n\n“Have you even thought about that?” is not a question but a verdict with a question mark.',
          ],
          why: [
            'He stands at that desk every Friday. Chances are he knows the guests without phones already and has something for them.',
          ],
          example: {
            kind: 'worked',
            text: 'This example is made up. Hugo: “Put bins at every field, then nobody walks across the whole site any more.”\n\nYour first thought: who is going to empty all those?\n\nWhat you say: “Fewer people walking around with rubbish bags, I want that too. Yes, and we could start at the far field.”\n\n“That’s where they complain most.”\n\n“Then there is the emptying. How do we manage that with your two people?”\n\nHugo thinks. “Every other day, with the cart that passes the washrooms anyway.”',
          },
          ask: ['r2'],
        },
        {
          id: 'honest',
          title: 'Be honest when it can’t',
          teach: [
            'Sometimes it can’t be done. Head office has fixed the booking system until next year. Say so, with the reason: “Self check-in won’t happen this season, the system is fixed. That queue I do want to tackle. What can we do without the system?”\n\nDon’t say “I’ll take it along” if you know nothing will happen. And if the idea can hurt someone, that comes first, with no run-up.',
          ],
          why: [
            'A no with a reason helps him with his next idea. After “I’ll take it along” he keeps waiting.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Hugo has thought of something',
          teach: [
            'Now out loud. Hugo comes to you with his idea. Play the first sentence and answer: what do you take from it, and what do you put beside it?\n\nThen he carries on. Listen for what turns out to be pinching now, and build on that. Promise nothing you don’t decide.',
          ],
          why: [
            'The real reason often only comes out in the second sentence. That is where your best addition lies.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'I’ve thought of something. Guests tick off on a list when they leave whether their cabin is fine. Then we needn’t check them all on Saturday.',
              'Yes, maybe. Though I don’t mind the round. I only hear at three what’s broken, and by then the next guests are already there.',
            ],
            earFirst: true,
            after: 'Useful in his idea: guests report themselves what is broken. Then what really bothers him: not the round, but that he only hears it at three.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['hisWord', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What a site manager may say after a good talk: “If you sort out those phones, I’ve got another one.”',
      recall: [
        {
          q: 'A receptionist says: “Give every guest a map on paper, then they’ll stop phoning to ask where the shop is.” You need not take over her plan, but her goal is useful. What is that goal?',
          hint: 'Take the paper out of her sentence. What does she still want?',
          options: [
            'That guests find their way without phoning her',
            'That guests get something on paper in their hands',
            'That the shop should be easier to see from now on',
            'That she wants to have less to do with guests',
          ],
          answer: 'That guests find their way without phoning her',
          why: 'The paper is her solution, not her goal. A sign by the entrance might do the same. She never said she wants rid of guests.',
        },
        {
          q: 'A cleaner wants to clean the showers at a different hour, so as not to be working among the guests. You join in with “yes, and”. Which addition helps her reach that goal?',
          hint: 'What changes for her after each sentence?',
          options: [
            '“Yes, and we do the toilets in the same round while we’re at it.”',
            '“Yes, and for a week we write down when nobody is in there.”',
            '“Yes, and then we try out a different cleaning product too.”',
            '“Yes, and I’ll put up a sign that the showers are clean.”',
          ],
          answer: '“Yes, and for a week we write down when nobody is in there.”',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
          why: 'After that week she can pick her hour. The toilets, the product and the sign are useful enough, but she is still scrubbing among the guests. Then you politely talk past her.',
        },
        {
          q: 'A colleague wants a barrier with a code. You said what you like about it and added to it. Now you see a problem: in a power cut the code does not work. Which sentence gets the two of you solving it together?',
          hint: 'After which sentence can he think of something himself?',
          options: [
            '“Are you quite sure this still works when the power goes out?”',
            '“But in a power cut it won’t work, so that will be tricky.”',
            '“I’ll sort out something for power cuts myself, don’t worry.”',
            '“One thing: in a power cut nobody gets in. How do we cover that?”',
          ],
          answer: '“One thing: in a power cut nobody gets in. How do we cover that?”',
          why: 'The problem is on the table and he gets to think along. “Are you quite sure” is a verdict with a question mark. Solving it yourself turns his idea into your job.',
        },
        {
          q: 'You work at a campsite. A member of staff wants a fire pit at every field, for the atmosphere. The council has banned open fires this summer. What do you say?',
          hint: 'What can he do with each of these answers?',
          options: [
            '“Nice idea. I’ll put it to head office, and we’ll hear.”',
            '“Can’t be done, the council has banned open fires. Shame.”',
            '“The council bans fires. How else can we get that atmosphere?”',
            '“Great! We’ll call it a barbecue spot, that’s surely allowed.”',
          ],
          answer: '“The council bans fires. How else can we get that atmosphere?”',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
          why: 'He knows why it can’t be done, and his wish stays on the table. “Can’t be done, shame” is honest, but the talk ends there. “I’ll put it to head office” leaves him waiting for something that won’t come. And a new name does not make the fire less dangerous.',
        },
        {
          q: 'Someone wants to put a gas heater in the camp shop tent against the cold. It can give off carbon monoxide and make people ill. What do you do first?',
          hint: 'Can this wait until after the compliment?',
          options: [
            'You first say that warmth in the shop is a good point',
            'You say at once that the heater can’t be used, and why',
            'You add to it with a second heater next to the till',
            'You ask how cold it gets there on an average evening',
          ],
          answer: 'You say at once that the heater can’t be used, and why',
          why: 'With danger the problem comes first, with no run-up. After that you can happily talk about warmth in the shop.',
        },
        {
          q: 'A receptionist suggested opening later. After your “yes, and” she says: “That too. But really I want to eat once a day away from the desk.” Which answer builds on that?',
          hint: 'What is her goal now, and what was her first proposal about?',
          options: [
            '“So a quiet break. Who could cover the desk for half an hour?”',
            '“If we open later, you’ll have time to eat in the morning.”',
            '“Eating at the desk is fine, nobody here makes a fuss about it.”',
            '“I thought it was about opening times. What do you want now?”',
          ],
          answer: '“So a quiet break. Who could cover the desk for half an hour?”',
          why: 'You give her new goal back and build on it. Opening later holds on to her first proposal. Eating at the desk is just what she no longer wants.',
        },
      ],
      practice: [
        {
          q: 'Your dad wants to make fresh pasta for fourteen people at Christmas. Put your reaction in the right order.',
          kind: 'order',
          hint: 'What does he need to hear before you start about the clock?',
          items: [
            '“Fresh pasta at the table, that sounds like a feast.”',
            '“Yes, and the kids can turn the handle of the machine.”',
            '“Only, it’s fourteen plates. How do we get them to the table hot?”',
          ],
          why: 'First what is good, then something beside it, then the fourteen plates as a question for you both. Otherwise it is a supermarket lasagne and an offended father.',
        },
        {
          q: 'A colleague wants visitors to sign in with their phones from now on, so that they wait less at the desk. You are discussing it with him. What are you doing with each of these sentences?',
          kind: 'match',
          hint: 'Find the sentence that puts something beside the idea first.',
          pairs: [
            ['“Less waiting at the desk, I’m for that.”', 'You name what is good about his idea'],
            ['“Yes, and we could start on the busy days.”', 'You add something to his idea'],
            ['“What do we do for people without a phone?”', 'You name a problem, as a question'],
            ['“It won’t happen this season, the system is fixed.”', 'You say honestly that it can’t be done now'],
          ],
          why: 'With “I’m for that” you support what he wants to achieve. “Yes, and” adds something. Put a problem as a question, and he can help think of a solution. And if it really can’t be done, you just say so, and give the reason.',
        },
      ],
      situation: {
        scene: 'The campsite canteen. A member of staff says: “Put the ice cream freezer outside by the pool, then we’ll sell loads more.” You know there is no socket out there.',
        ask: 'What do you say, in three sentences?',
        model: '“Selling more by the pool, I can see that. Yes, and we could start on hot days. Only there’s no socket out there, how do we get power to the freezer?”',
        rubric: [
          'You first named what is useful in his idea',
          'You added something that fits his goal',
          'The problem came after that, as a question for the two of you',
        ],
      },
      sayIt: 'Think of an idea you brushed off lately. Say out loud what was useful about it.',
      terms: [
        { term: 'useful part', def: 'What someone wants to achieve with their idea, even if their way can’t be done.' },
        { term: 'solving it together', def: 'Naming the problem as a question to the two of you, not as a verdict on their idea.' },
      ],
    },
    {
      id: 'speak.talk.cool',
      gist: 'Choose what this minute needs: slow down, give back what you hear, the common interest or a break, and stop at threats or danger.',
      title: 'Letting the tension drop',
      pre: [
        {
          q: 'In your meeting two colleagues start talking over each other, faster and louder. Nobody finishes a sentence. What do you do first?',
          hint: 'What has to come back before anyone can hear anything?',
          options: [
            'You call out that they both need to calm down',
            'You decide which of them is right and say so',
            'You wait until one of the two falls silent on their own',
            'You talk more slowly yourself and ask for turns',
          ],
          answer: 'You talk more slowly yourself and ask for turns',
          why: 'If you talk more slowly, others often follow by themselves. And when they take turns they can hear each other again. Shouting “calm down” adds a third loud voice. If you pick a winner, the other one stops listening.',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
        },
      ],
      parts: [
        {
          id: 'slow',
          title: 'Pace first',
          teach: [
            'Erik and Saskia each head a department. They both want the same meeting room, every Monday, for a whole year. You chair the meeting. They talk over each other.\n\nDon’t get louder. Speak slower and lower than they do, and hand out the turn: “Saskia, finish your sentence. Erik, you after that.”\n\nDon’t say “calm down now”. From practice: it sounds like a slap on the wrist.',
          ],
          why: [
            'As with “Let me just finish this”: a plain sentence in a plain voice. Whoever talks louder to get above them is joining in.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Give back what you hear',
          teach: [
            'Say in ordinary words what you hear from each of them, including what it does to them: that is giving the feeling back. “Erik, you feel caught off guard, by the sound of it. Saskia, you want to know where you stand. Is that right?”\n\nDon’t repeat the sharp words. If Erik says “sneaky”, leave that word lying. Otherwise it comes from your mouth too.',
          ],
          why: [
            'As with a question that carries an assumption: name the thing, not the loaded word. And giving back one side and forgetting the other is taking sides.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aim',
          title: 'What they both want',
          teach: [
            'Look under the quarrel for the common interest: something they both want. “I think neither of you wants to have this talk again every week. Is that so?”\n\nAsk it, don’t declare it. If Erik says no, you had it wrong and you ask what it is for him.\n\nIt only works if it is true. “We all want what’s best for the company” says nothing.',
          ],
          why: [
            'Under a position, that room for me, sits a worry or a wish. That is often something you can talk about.',
          ],
          ask: ['r2'],
        },
        {
          id: 'break',
          title: 'Sometimes: call a break',
          teach: [
            'If it goes round for the third time, turns personal, or nothing new comes up, talking on is a waste. To call a break is to stop the meeting with an agreement: “We stop for ten minutes. At quarter to we carry on, and each of you brings what you truly need on Mondays.”\n\nName the time and the task. A pause without those feels like walking away.',
          ],
          why: [
            'From practice: ten minutes and a cup of coffee sometimes do more than an hour of good arguments.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stop',
          model: { id: 'speak.talk.cool.stop', after: 0 },
          title: 'Where calming stops',
          teach: [
            'If someone makes a threat, or someone can get hurt, you don’t mediate. Stop the meeting, don’t step between them yourself, and get the manager on site at once. If there is immediate danger, call 112.\n\nIf someone has been bullied or harassed, that is no quarrel to smooth over: the confidential adviser, or HR.',
          ],
          why: [
            'Your sentences are meant for a heated talk. They are not there to protect anyone from a blow.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. Erik and Saskia have been at it for fifteen minutes. Saskia says for the third time that her team needs the room. Erik says: “You always fix everything behind my back.” Someone else at the table looks at his phone.',
            ask: 'What does this minute need, and what do you say?',
            reveal: 'It is going round and turning personal: call a break.\n\n“We stop here. Back at half past ten. Each of you bring the days you really need the room.”\n\nNobody is threatening, nobody is in danger, so you call no one. You catch Erik afterwards: “That ‘behind my back’, I’d like to talk with you about it.”\n\nWhat you did not do: say who is right.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Two of them, in turn',
          teach: [
            'Now out loud. You chair the meeting. You hear Erik, then Saskia, then Erik again. Answer after each sentence.\n\nEach time pick what this minute needs: slow down, give back, the common interest or a break. One of the four is enough.',
          ],
          why: [
            'The last sentence is an offer to give up. Don’t grab it too fast.',
          ],
          voice: {
            kind: 'reply',
            text: 'You chair. Erik and Saskia both want the same meeting room, every Monday morning, for a whole year.',
            lines: [
              'Erik: Three Mondays we stood in the corridor. And you just lock that room down for a whole year.',
              'Saskia: Yes, just. Nobody on your side is in before ten. Is my team supposed to wait for that?',
              'Erik: So now it’s my people? You know what, you have the room. I’m not saying another word.',
            ],
            after: 'Erik: three Mondays in the corridor, and now the room is taken for a year. Saskia: her team doesn’t want to wait for an empty room. Erik again: he feels his people are attacked, and gives up.',
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'calmPace', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What someone may say after a break: “All right. Actually I only need the mornings.”',
      recall: [
        {
          q: 'Two planners talk over each other about who gets the only van. You are chairing. Which sentence slows the talk down?',
          hint: 'Which sentence can you say lower than they do, without taking a side?',
          options: [
            '“I hear two good points here, let’s hold on to both.”',
            '“Rutger first, then it is Lotte’s turn. Rutger, go ahead.”',
            '“Rutger had the van last week already, didn’t he?”',
            '“Let’s have a vote, then it is settled straight away.”',
          ],
          answer: '“Rutger first, then it is Lotte’s turn. Rutger, go ahead.”',
          why: 'One speaks at a time and nobody gets told off. Praising two points is kind, but nobody knows who speaks now. A vote can come later, once you know what the van is for.',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
        },
        {
          q: 'Saskia says sharply: “You take that room as if it’s yours!” Which sentences give back what you hear without taking over the sharp word? Select all that apply.',
          kind: 'all',
          hint: 'Which of her words do the sentences leave lying?',
          options: [
            '“So you think Erik is grabbing that room, is that right?”',
            '“You want a fair chance at that room. Is that right?”',
            '“It isn’t that bad, the room doesn’t belong to him.”',
            '“It gets to you that you’re left out, it sounds like.”',
            '“Erik, what do you make of her saying that?”',
          ],
          answers: [
            '“You want a fair chance at that room. Is that right?”',
            '“It gets to you that you’re left out, it sounds like.”',
          ],
          why: 'These two keep her point and her feeling and leave the accusation lying. “Grabbing” puts your voice behind her blame. Denying it takes a side.',
        },
        {
          q: 'A buyer and a salesperson quarrel about a delivery date that the customer was promised. Which sentence seeks the common interest without making one up?',
          hint: 'Can they say no to the sentence, and does it say anything?',
          options: [
            '“You both want the customer not to wait for nothing. Right?”',
            '“You both just want this to go well, don’t you?”',
            '“Deep down you want the very same thing, I know that.”',
            '“What matters is that the customer sees one team.”',
          ],
          answer: '“You both want the customer not to wait for nothing. Right?”',
          why: 'A concrete wish, asked, and they can say no. Everybody wants it to go well, so it changes nothing. Being sure they want the same is a guess.',
        },
        {
          q: 'Erik and Saskia are arguing about who gets which days off. They are saying the same thing for the third time and it is getting personal. Which sentence pauses the meeting best?',
          hint: 'What does someone need to know to carry on after the pause?',
          options: [
            '“This isn’t working, we’ll stop here and talk some other time.”',
            '“Let’s get some coffee, and then we’ll see after that.”',
            '“We’ll go on for five more minutes and then I decide.”',
            '“Ten-minute break. Back at eleven, with your list of days.”',
          ],
          answer: '“Ten-minute break. Back at eleven, with your list of days.”',
          why: 'The time and the task are in it. Coffee without an agreement often fizzles out. With “some other time” nobody has to bring anything.',
        },
        {
          q: 'During the meeting one colleague says to the other: “If you push this through, I’ll be waiting for you in the car park tonight.” What do you do?',
          hint: 'Is this still a heated talk?',
          options: [
            'You slow the pace and give back that he sounds angry',
            'You look for what they both want and check that',
            'You stop the meeting and tell the manager at once',
            'You stop the meeting for a break and then speak to him alone',
          ],
          answer: 'You stop the meeting and tell the manager at once',
          why: 'This is a threat, and then calming is no longer your job. After a ten-minute break the other one is still in the same car park.',
        },
        {
          q: 'Two planners are quarrelling over the rota. Ruben says: “Fine, you make it, I’m staying out of it.” His colleague is about to say yes. Which sentence is best for getting to a rota that works for both?',
          kind: 'best',
          hint: 'Has Ruben solved something, or has he stopped?',
          options: [
            '“Great, that settles it then. Iris makes the rota from now on.”',
            '“Ruben, that doesn’t sound like a yes. What has to be in it for you?”',
            '“We’ll stop here. Back at two, both with your wishes.”',
            '“Come on Ruben, five more minutes and we’ll be there.”',
          ],
          answer: '“Ruben, that doesn’t sound like a yes. What has to be in it for you?”',
          close: '“We’ll stop here. Back at two, both with your wishes.”',
          why: 'He is dropping out with his worry still open, so first ask what he needs. A break is right if it starts going round again. “Great” treats giving up as agreeing, and after “five more minutes” you still don’t know what is bothering him.',
        },
      ],
      practice: [
        {
          q: 'You lead a meeting in which two colleagues are getting more and more heated. What do you do at each of these four moments?',
          kind: 'match',
          hint: 'Are they talking over each other, is it repeating, or can someone get hurt?',
          pairs: [
            ['They talk over each other and nobody finishes a sentence', 'Slow down yourself and let them take turns'],
            ['One of the two says: “Nobody listens to me”', 'Repeat in your own words what that person says'],
            ['They say the same for the third time, and it turns personal', 'Call a break, with a time and a task'],
            ['Someone lifts a chair and threatens with it', 'Stop and get the manager at once'],
          ],
          why: 'If they talk over each other, taking turns helps. If someone doesn’t feel heard, you show that you are listening. If it goes round in circles, only some distance helps. And if someone threatens violence, the talk is over and safety comes first.',
        },
        {
          q: 'You are driving to your holiday. On the back seat two children are fighting over the window. After five minutes it is about who started last year, and they are shouting right through you. You want the quarrel to really stop. What do you say?',
          hint: 'Is anything new still coming out of this round?',
          options: [
            '“Who did start it last year, actually? Tell me.”',
            '“At the next petrol station we are going to stop.”',
            '“If you carry on like this, we’re just going home.”',
            '“Surely you both want to have a nice holiday?”',
          ],
          answer: '“At the next petrol station we are going to stop.”',
          why: 'The fight stopped being about the window long ago, so an answer solves nothing. A short stop separates them for a moment. “A nice holiday” is a good line once they can listen again; now they shout right over it. And they won’t believe that you are going home.',
        },
      ],
      situation: {
        scene: 'A meeting at a publishing house. Two heads of department both want the only large printer on Tuesdays. She says: “I’ve said this three times now!” He says: “And I’ve listened three times now.”',
        ask: 'What do you say, as chair?',
        model: '“You’ve said it three times and want to see that it lands. And you’ve been listening three times over and are tired of waiting, by the sound of it. Is that right?”',
        rubric: [
          'You did not talk louder than they did',
          'You gave something back from both, without sharp words',
          'You picked one thing for this minute',
        ],
      },
      sayIt: 'Say out loud, slow and low: the sentence you would use to call a break, with a time and a task.',
      terms: [
        { term: 'common interest', def: 'Something concrete that both sides want, put as a question they can say no to.' },
        { term: 'call a break', def: 'To stop the talk with a time to carry on and something each person brings.' },
      ],
    },
    {
      id: 'speak.talk.steer',
      gist: 'First weigh whether the side track is the real subject, honour the point, park it with a name and a day, and name the question.',
      title: 'Bringing the group back',
      pre: [
        {
          q: 'A meeting about moving crates has been on the new work clothes for ten minutes. Another department handles those. The removal van comes in an hour. How do you bring the talk back, without anyone feeling cut off?',
          hint: 'What do they need in order to let the clothes go?',
          options: [
            'You let everyone say briefly what they think of the clothes',
            'You say who will ask about the clothes and put today’s question',
            'You promise to sort out the clothes yourself after this meeting',
            'You name the agenda and ask everyone to stick to the crates',
          ],
          answer: 'You say who will ask about the clothes and put today’s question',
          why: 'Once they know who picks up the point, they can let go of it. A quick round fits when the clothes are yours to decide and there is time. You cannot promise to sort it out, because another department does that. And just naming the agenda feels like cutting them off.',
        },
      ],
      parts: [
        {
          id: 'weigh',
          title: 'Weigh it first',
          teach: [
            'Evelien runs a museum depot. You are discussing where the crates of the summer exhibition go. She starts about the damp corner at the back.\n\nWeigh it first: is this a side track, or the real subject? Does it touch the question at hand, does it keep coming back, or do the others suddenly go quiet? Then it may be the thing nobody mentions, and you don’t cut it off.\n\nIf someone can get hurt, the agenda stops.',
          ],
          why: [
            'If the crates go in that damp corner, the corner is the question. Park it and you may move paintings to the wrong rack.',
          ],
          ask: ['r0'],
        },
        {
          id: 'honour',
          title: 'Honour the point',
          teach: [
            'If it is a side track, interrupt like this: say their name first, wait for a breath, and don’t get louder.\n\nThen honour the point itself, not in general: “Jeroen, that roller door that sticks, it costs you time every day.” Not “good point, but”.\n\nWhen someone interrupts you, you mostly want to finish your own sentence. Here you first give someone credit for what they said, and only then the limit.',
          ],
          why: [
            'Acknowledging in their own words costs you five seconds. A general “good point” is heard as: now I cut you off.',
          ],
          ask: ['r1'],
        },
        {
          id: 'park',
          title: 'Park it: name and day',
          teach: [
            'Parking is putting the point aside with an agreement: who picks it up and when. “I’ll raise the roller door with facilities on Thursday and come back to it on Friday.”\n\n“We’ll park it” without a name and a day is throwing it out under a nicer name. Write it where everyone can see.\n\nPromise only what you can do: if you take it to someone, don’t say it will be fixed.',
          ],
          why: [
            'A point that is written nowhere comes back next week. Often harder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'question',
          model: { id: 'speak.talk.steer.question', after: 0 },
          title: 'Name the question at hand',
          teach: [
            'Close with the question you were on, in one sentence: “The question now: which rack takes the biggest crate?” Put it to someone, so that a turn starts straight away.\n\nWithout that sentence there is silence, and the first to speak in it is back on the roller door.',
          ],
          why: [
            '“Let’s move on” doesn’t say where to. From the question itself everyone hears what the answer should be about.',
          ],
          example: {
            kind: 'faded',
            text: 'This example is made up. The question was which crates come off the lorry first. After three minutes everyone is on the new staff parking spaces. Evelien says nothing and keeps looking at the humidity gauge on the wall.',
            ask: 'What is a side track here, and what do you say? What do you do about Evelien?',
            reveal: 'The parking spaces are a side track. “Fleur, that parking is a hassle every morning. I’ll put it on the facilities list on Tuesday. Now: which crate comes off first?”\n\nThen you look at Evelien: “You were looking at the gauge. What do you see?” That may be the real subject. The parking was not.',
          },
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'A round: in the changing room',
          teach: [
            'Now a round of Real situations, with your captain’s armband on. Someone has to bring the talk back.\n\nThe task asks for one sentence. Put all three in it, with a few words for each step: what counts about it, which day it comes back, and what you are on now. Who picks it up can follow in a short sentence. Choose that day and that question yourself. Say it standing and calmly.',
          ],
          why: [
            'One sentence forces you to choose. A paragraph on why it can’t be now is a side track of its own.',
          ],
          drill: { id: 'real', promptId: 'captain:c08' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Off track twice',
          teach: [
            'Now out loud, at work again. You lead the meeting in the depot. The agenda and the arrangements stay on screen.\n\nAfter the first sentence: weigh, honour, park, question. After the second: listen for anything new and answer again, shorter.',
          ],
          why: [
            'The second time it is tempting to get snappy. Keep the same tone.',
          ],
          voice: {
            kind: 'reply',
            text: 'The meeting’s question: which rack takes the summer crates? Coffee is for facilities. You see facilities on Thursday.',
            lines: [
              'Before we get to those racks: that coffee machine in the corridor is hopeless. Every single morning.',
              'Yes, fine. But that machine has been broken since March and nobody does anything about it.',
            ],
            after: 'First a side track: the coffee machine. Then the same side track, with something new in it: it has been broken since March, and nobody does anything about it.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you may hear after a good parking: “Fine, as long as it doesn’t vanish into a drawer again.”',
      recall: [
        {
          q: 'In a meeting about new wall texts a colleague starts on a leak above the depot. There are paintings under that leak. What do you do?',
          hint: 'What happens if this waits until Friday?',
          options: [
            'You acknowledge it, park it until Friday and go on',
            'You stop the wall texts and deal with the leak first',
            'You say it is another meeting and stick to the agenda',
            'You ask how long the leak has been there and go on',
          ],
          answer: 'You stop the wall texts and deal with the leak first',
          why: 'This is no side track: it can damage the collection and it can’t wait. Parking is fine for a door that sticks, not for water above a painting.',
        },
        {
          q: 'You are planning the summer. A colleague keeps talking about the signs in the corridor, which keep coming loose. You want to get back to the plan, but first he has to notice that you understand his problem. Which sentences do that? Select all that apply.',
          kind: 'all',
          hint: 'In which sentences does he recognise his own story?',
          options: [
            '“I hear you, but we really have to get on with summer.”',
            '“So you stick those signs back up every single week.”',
            '“Everyone here has a complaint like that now and then.”',
            '“Annoying, a sign that is on the floor again the next day.”',
            '“Well, that was quite a story about those signs again.”',
          ],
          answers: [
            '“So you stick those signs back up every single week.”',
            '“Annoying, a sign that is on the floor again the next day.”',
          ],
          why: 'Here he hears back what goes wrong and what it costs him. After “I hear you, but” he mostly remembers that he has to stop. “Quite a story” and “everyone has a complaint” say nothing about the signs and make him look like a moaner.',
        },
        {
          q: 'You are chairing a meeting and a colleague keeps coming back to the slow hand scanner. You do not repair it, but you see the system administrator on Tuesday. Which sentence sets the point aside properly?',
          hint: 'Who, when, and what can you really do?',
          options: [
            '“Let’s park that scanner for now, I’ll come back to it one day.”',
            '“That scanner will be fast again on Tuesday, I’ll see to it.”',
            '“That is something for the manager, so it doesn’t belong here.”',
            '“Tuesday I’ll ask about it, and on Wednesday you’ll hear.”',
          ],
          answer: '“Tuesday I’ll ask about it, and on Wednesday you’ll hear.”',
          why: 'It has a day, an action of yours and when he gets an answer. You don’t promise a fast scanner, that is not yours. “One day” is throwing it out. A parking list that nothing ever drives away from is a scrapyard.',
        },
        {
          q: 'Your meeting is about which crates have to leave first. Someone brought up something else, and you said when it will get its turn. Now it is quiet. You want to get back to the crates. What do you say?',
          hint: 'Who speaks if you say nothing now?',
          options: [
            '“Right, then let’s just carry on with it again.”',
            '“Are there any other points someone wants to raise?”',
            '“Evelien, which crate has to leave first, and why?”',
            '“And that other point, is everyone happy with how we left it?”',
          ],
          answer: '“Evelien, which crate has to leave first, and why?”',
          why: 'The question is back and someone has the turn. “Carry on” doesn’t say where to. Ask about the other point, or for more points, and you are away from the crates again.',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
        },
        {
          q: 'You are chairing a meeting about the stock count. A colleague has drifted off to the Christmas hamper. Which one sentence best brings you all back?',
          hint: 'What does he want to hear before he lets go of the hamper?',
          options: [
            '“That hamper matters, I’ll ask on Friday. Now: who counts hall two?”',
            '“That hamper really matters. But for now: who counts hall two?”',
            '“I’ll ask management about it on Friday. Now: who counts hall two?”',
            '“That hamper matters, I’ll ask on Friday. Right, let’s go on.”',
          ],
          answer: '“That hamper matters, I’ll ask on Friday. Now: who counts hall two?”',
          why: 'He hears that it counts, when you will ask and what you are on now. Without a day the point is lost, without credit he feels cut off, and “let’s go on” gives nobody the turn.',
        },
        {
          q: 'Your meeting is about the keys. You just said you will discuss the broken printer on Thursday. Jeroen starts again: “But it hasn’t worked for two weeks.” He should feel heard. What is the best reaction?',
          kind: 'best',
          hint: 'What is new in his second sentence?',
          options: [
            '“Jeroen, I had already parked that one, hadn’t I? Moving on.”',
            '“Two weeks? I’ll add that on Thursday. Now the keys.”',
            '“Two weeks is long. Let’s sort out the printer first.”',
            '“Tell us your full story then, we have the time.”',
          ],
          answer: '“Two weeks? I’ll add that on Thursday. Now the keys.”',
          close: '“Tell us your full story then, we have the time.”',
          why: 'You take the new fact to Thursday and keep your tone. Letting him talk it out fits if it really gets to him; here there is no need. Turning the meeting round is too much.',
        },
      ],
      practice: [
        {
          q: 'You lead a meeting and a colleague starts on something that is not on the agenda. Put what you do in the right order.',
          kind: 'order',
          hint: 'What do you need to know before you interrupt someone?',
          items: [
            'You check whether this may matter more than the agenda',
            'It doesn’t: you say his name and that you see his point',
            'You say who will pick up his point and on which day',
            'You ask someone the question the meeting was about',
          ],
          why: 'Sometimes the other point is more urgent, so you look at that first. If not, he wants to know that you heard him and when his point gets its turn. Only then can he let go of it and listen to the next question.',
        },
        {
          q: 'At your parents’ table the talk has been about pineapple on pizza for fifteen minutes. The pizzeria is about to close, and you don’t know yet what anyone wants. You want to keep it friendly. What do you say?',
          hint: 'Which sentence stays friendly and gets to the order?',
          options: [
            '“Pineapple, big subject. More on Sunday. Now: what do I order?”',
            '“We won’t settle this. I’ll order four margheritas for us.”',
            '“Let’s vote on it. Who is for pineapple and who is against?”',
            '“Pineapple, big subject. I’ll look up what Italians think.”',
          ],
          answer: '“Pineapple, big subject. More on Sunday. Now: what do I order?”',
          lintOk: 'a natural wrong answer from real life; it happens to share no word with the lesson',
          why: 'You give the subject a place, and everyone knows what you want to hear from them now. Voting or looking it up is fun when there is time, but then it is about pineapple again. Ordering yourself is quick if you know what they like. By Sunday everyone will have their arguments ready, and tonight you simply have pizza.',
        },
      ],
      situation: {
        scene: 'The museum depot. The question is who gets the key of the new cabinet. Your colleague Lieke starts on the holiday rota and keeps talking.',
        ask: 'What do you say?',
        model: '“Lieke, those holiday weeks have to be settled, I get that. I’ll put it on Wednesday’s team meeting. Now: who gets the key?”',
        rubric: [
          'You honoured her point in her own words',
          'You named a day and who picks it up',
          'You ended with the question at hand',
        ],
      },
      sayIt: 'Think of the side track that pops up most in your meetings. Say your sentence out loud: point, day, question.',
      terms: [
        { term: 'side track', def: 'A subject that leads away from the question at hand, unless it turns out to be the real one.' },
        { term: 'parking', def: 'Putting a point aside with the name of who picks it up and the day.' },
      ],
    },
  ],
};
