// perf.behaviour (English, draft): topic H2 Rewards and recognition, four levels: a fine is a price, reading a bonus scheme, a reward, a compliment or nothing, having a say when pay is discussed.
// The learner is a consultant at a client; pay is decided by the client and HR. All examples are made up; studies appear with their limits.
export default {
  lessons: [
    {
      id: 'perf.behaviour.fine',
      gist: 'A fine or bonus can also change how people see the deal; look at what happens now before you put money on it.',
      title: 'A fine is a price',
      pre: [
        {
          q: 'A gym wants to charge five euros to anyone who cancels a class late. What is the best thing to say beforehand?',
          options: [
            'It may happen less, and in the very worst case it stays the same',
            'It may happen less, but also more, if it starts to seem for sale',
            'It will surely happen more, as fines mostly backfire',
            'It will surely happen less, as nobody likes paying for nothing',
          ],
          answer: 'It may happen less, but also more, if it starts to seem for sale',
          why: 'A sum of money can reduce a behaviour, but it can also turn it into something you may buy. You cannot tell in advance which it will be.',
        },
      ],
      parts: [
        {
          id: 'daycare',
          title: 'The day-care centre',
          teach: [
            'In Haifa, parents sometimes picked up their child late from day care. Then a teacher had to stay. Researchers had six of ten centres bring in a fine: a small sum for ten minutes late or more.\n\nThen more parents came late, in the end almost twice as many. The fine was scrapped again, but in the four weeks after it stayed that way.',
            'This is one study in one city. Later researchers put the situation to people in a questionnaire. There people said a fine would make them late less often. A questionnaire is not a real-life trial, but do not turn the day care into a law.',
          ],
          why: [
            'You expect a penalty to reduce behaviour. That it went the other way here shows that a fine does more than make something dearer.',
            'That way you can tell the story to a client without promising more than it holds.',
          ],
          simpler: [
            'Think of a friend who often keeps you waiting. While it is a favour, he feels bad about it. Agree on a euro each time and he may start to think waiting is simply for sale.',
            null,
          ],
          ask: ['r0'],
        },
        {
          id: 'price',
          title: 'What a fine tells people',
          model: { id: 'perf.behaviour.fine.price', after: 1 },
          teach: [
            'The researchers give two possible explanations and do not choose between them. The first: a fine tells you what kind of deal this is. Coming late had been unkind to a teacher. With the fine it looked like an extra service with a price: you pay and it is allowed.\n\nThe second: parents learned that a fine was the worst that could happen. Neither is proven.',
            'So ask of any fine or bonus: what does this say about what we expect of each other?',
          ],
          why: [
            'Someone who pays may no longer feel bad about it. Then that feeling no longer holds anyone back.',
            'You will not find that question written on the scheme itself, yet it shapes what people do.',
          ],
          simpler: ['Think of parking. A sign saying “not here” feels like a ban. A machine selling an hour feels like an offer. Same spot, a different message.', null],
          ask: ['r1'],
        },
        {
          id: 'bonus',
          title: 'What a bonus does do',
          teach: [
            'A bonus can get you more of the work it pays for. An American company that replaces car windscreens moved from hourly pay to pay per windscreen. Output per fitter rose by 44 percent. About half of that came from more able people joining and staying.',
            'That work is easy to count, and whoever fitted a windscreen badly had to redo it in his own time. Where quality or teamwork are hard to see, such a result cannot be taken for granted.\n\nWhat happens to what is not counted is in Behaviour and incentives (What you measure gets attention).',
          ],
          why: ['It shows the other side of the day care: money can really produce more work.', 'Otherwise you carry a result from one kind of work to a kind where it does not fit.'],
          simpler: ['Think of picking apples by the crate. More crates, more money, so people pick faster. It says little about caring for a sick tree.', null],
          ask: ['r2'],
        },
        {
          id: 'timesheets',
          title: 'An example: timesheets',
          example: {
            kind: 'worked',
            text: 'Made-up example. At an engineering firm, timesheets come in late. The manager wants a five-euro fine for each late sheet.\n\nYou first ask what happens now. The planner chases, and people feel a bit awkward. With a fine that feeling can vanish: whoever pays has bought the delay.\n\nThen you ask why the sheet comes late. Filling it in turns out to take twenty minutes. You fix that first.\n\nWhether the employer may collect money is a question for HR, the personnel department. That is not yours to decide.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at the client: “Put a fine on it, then it is solved.”',
      recall: [
        {
          q: 'A colleague says: “Fines backfire. At a day care centre, more parents came late after a fine.” What do you say?',
          options: [
            '“No, for adults at work it is in fact the reverse that was proven.”',
            '“True, so at our client we should certainly not bring in the fine.”',
            '“No, that study was disproved, fines work as you would think.”',
            '“That was one study in one city; it can happen, but it need not.”',
          ],
          answer: '“That was one study in one city; it can happen, but it need not.”',
          why: 'The study is real but narrow. In a later questionnaire about that situation, people said a fine would in fact get them there on time more often. That does not disprove the study, nor does it prove the reverse.',
        },
        {
          q: 'For a study, a day care centre started charging a small fine to parents who picked up their child late. After that, more parents came late. What was a possible reason, according to the researchers?',
          options: [
            'Coming late now looked like something you could simply buy',
            'The parents were angry and wanted to get back at the centre',
            'The sum was so high that parents saw no other choice',
            'After the fine the teachers watched the clock less carefully',
          ],
          answer: 'Coming late now looked like something you could simply buy',
          why: 'The fine turned an unkind habit into a service with a price. This is one of their two explanations; neither was proven separately.',
        },
        {
          q: 'A client wants to pay his fitters for each windscreen placed instead of by the hour. What may he expect from that, according to research at a windscreen company?',
          options: [
            'In the end it brings nothing, because people get used to it',
            'Quality goes up because people earn more money from it',
            'More work can come out of it if the work is easy to count',
            'It works mainly in teams that already work well together',
          ],
          answer: 'More work can come out of it if the work is easy to count',
          why: 'At an American windscreen company output rose by 44 percent, partly because other people came in. Windscreens are easy to count, and a fitter redid a mistake in his own time. It does not follow that earning more raises quality.',
        },
        {
          kind: 'all',
          q: 'A manager wants a fine for late timesheets. What do you want to know first? Choose all the right answers.',
          options: [
            'What happens now when a timesheet is late',
            'Why the timesheets are handed in late',
            'What sum other firms in town charge',
            'Whether HR says the employer may collect money',
            'How to make the fine as strict as possible',
          ],
          answers: ['What happens now when a timesheet is late', 'Why the timesheets are handed in late', 'Whether HR says the employer may collect money'],
          why: 'First what works now, then the cause, and whether it is allowed. A sum from elsewhere or more severity does not help you understand why it comes late.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Match each measure to the question you ask about it first.',
          pairs: [
            ['A fine for a late timesheet', 'What happens now when it is late?'],
            ['A sum for each windscreen fitted', 'Is this work easy to count?'],
            ['A fine that may be dropped again later', 'Does the behaviour then go back?'],
          ],
          why: 'With a fine on timesheets, the sense of guilt that still works now may vanish. Pay per piece needs work that is easy to count. And at a day care centre parents kept coming late after the fine was dropped again.',
        },
        {
          kind: 'best',
          q: 'The manager wants to announce a fine for late timesheets tomorrow. What is the best answer?',
          options: [
            '“Bring it in for a month, then we will see whether it helps.”',
            '“Hold on: first ask why they are late, then choose.”',
            '“Ask the crew first what sum they find fair, and then bring it in.”',
            '“Don’t: the day care showed fines backfire.”',
          ],
          answer: '“Hold on: first ask why they are late, then choose.”',
          close: '“Bring it in for a month, then we will see whether it helps.”',
          why: 'Trying it for a month sounds careful, but at a day care centre parents kept coming late even after the fine was gone. Asking for the cause first costs little.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a maintenance firm the team leader says: “Whoever fills in their work order late puts ten euros in the pot. Then it is sorted.”',
        ask: 'What do you say?',
        model: 'I get that you want it gone. Do you know why the orders come late? A fine can actually say that late is fine, as long as you pay. Shall we first ask two fitters what makes it hard? And whether you may collect money, check that with HR.',
        rubric: ['Asks for the cause before any fine', 'Explains that a fine can make lateness something to buy', 'Points to HR about collecting money'],
        pushback: {
          lines: ['It is only ten euros, nobody will make a fuss about that.', 'That day care was in another country, and it was a very different job.'],
          model: 'A small sum in particular can sound like a price. And you are right: it was one study somewhere else, so it need not go that way here. That is why I want to know first why the orders are late. It takes a quarter of an hour.',
          rubric: ['Admits that the study is narrow', 'Holds to finding the cause first', 'Keeps the step small and concrete'],
        },
      },
      sayIt: 'Tell the story of the day care in 60 seconds, and what you may and may not take from it.',
      terms: [
        { term: 'Fine', def: 'Money someone pays for missing an agreement or rule.' },
        { term: 'Bonus', def: 'Extra money someone gets when an agreed result is reached.' },
      ],
    },
    {
      id: 'perf.behaviour.bonusread',
      gist: 'Read a bonus scheme with five questions and say aloud what people will do in the last week of the period.',
      title: 'Reading a bonus scheme',
      pre: [
        {
          q: 'A crew gets a bonus at 95 percent on time. In the last week it stands at 94.8. What do you expect?',
          options: [
            'They ask the manager to lower the limit a little',
            'They work just as in the other weeks of the month',
            'They give up because the limit cannot be reached anyway',
            'They first pick the orders that are quick to finish',
          ],
          answer: 'They first pick the orders that are quick to finish',
          why: 'Just under the limit, every extra order can make the difference. Then it pays to pick what counts fast.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Five questions',
          model: { id: 'perf.behaviour.bonusread.five', after: 1 },
          teach: [
            'A bonus scheme is the agreement on who gets extra money, and for what. Read it with five questions:\n1. What does the scheme pay for?\n2. From which limit?\n3. Over which period?\n4. Can these people do anything about it?\n5. What is not in it?',
            'These five questions are a way of working from practice, not a research finding.\n\nIf a client ties money to OKRs, a way of setting goals, that is in Goals and targets (Linking OKRs to pay).',
          ],
          why: [
            'With fixed questions you miss nothing, even when the scheme sounds complicated or is presented as obvious.',
            'That way you know what the questions are worth and where a special case is already worked out.',
          ],
          simpler: ['Think of a rental contract. You read what you get, what it costs, for how long, what you must do and what is missing. Only then do you sign.', null],
          ask: ['r0'],
        },
        {
          id: 'threshold',
          title: 'From which limit?',
          model: { id: 'perf.behaviour.bonusread.threshold', after: 1 },
          teach: [
            'The payout threshold is the point above which money comes. Often it is all or nothing, for example at 95 percent. Then every extra order counts for a crew just below it. For a crew well above it, it does not.',
            'A crew far below the limit may give up. This follows from the rule itself. What people really do, you have to check on the floor.',
          ],
          why: [
            'The money is not spread evenly over the scores. So behaviour changes mostly around the limit.',
            'A prediction from a scheme is a guess. Looking on the floor turns it into knowledge.',
          ],
          simpler: ['Think of a coffee stamp card. With nine stamps you drop in for the tenth. With one stamp you do not give it a thought.', null],
          ask: ['r1'],
        },
        {
          id: 'influence',
          title: 'Can they do anything about it?',
          teach: [
            'A fitter can affect his own work, but not a supplier’s delivery time. Money for something out of reach can feel like a lottery.',
            'Ask the people themselves: “What decides this number in an ordinary week?” If it is mostly things from outside, tell whoever decides on the scheme: the manager and HR, the personnel department.',
          ],
          why: ['A reward only steers behaviour if behaviour can change the result.', 'You know the work and they hold the decision. That way what you know reaches the right person.'],
          simpler: ['Think of a bonus for good weather on the school trip. The teacher can do nothing about it, so nobody will watch any better.', null],
          ask: ['r2'],
        },
        {
          id: 'lastweek',
          title: 'Predict the last week',
          teach: [
            'Look ahead to the last week of the period. Say: the limit is 95 percent and the crew stands at 93. Then they may do the easy orders first, or push hard work into the next period.',
            'Say your prediction as a question: “What will they do when they are just under the limit?”\n\nIf a number gets played, read Behaviour and incentives (When the number becomes the goal).',
          ],
          why: [
            'In the last week the gap between money and no money is sharpest. That is where you see what the scheme brings out.',
            'A question invites the manager to think along. A statement draws a defence sooner.',
          ],
          simpler: ['Think of the last evening before an exam. You mostly study what earns marks, not what is most useful to know.', null],
          ask: ['r3'],
        },
        {
          id: 'page',
          title: 'A scheme on one page',
          teach: ['Put one answer for each question on one page, with your prediction below. Let your project lead read it and give it to the manager, for HR. You do not decide on pay. You show what the scheme will probably do.'],
          why: ['On one page they see in a minute what you see, and they can respond to it.'],
          simpler: ['Think of a medicine leaflet. You do not write the prescription yourself, but you can list for them what may happen.'],
          pictures: [
            { id: 'perf.behaviour.bonusread.scheme', alt: 'Table of the five questions and the answers for the made-up scheme of a warehouse crew.' },
          ],
          example: {
            kind: 'worked',
            text: 'Made-up example. A warehouse crew gets 100 euros each if 96 percent of orders leave on time in a quarter.\n\nQuestion and answer:\n• What for? Orders that leave on time.\n• Limit? 96 percent, all or nothing.\n• Period? A quarter.\n• Influence? Partly: they cannot steer late supply.\n• Not in the scheme? Mistakes in the order.\n\nPrediction: in the last week small orders go first.',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'What you hear at the client: “It is a simple scheme: hit it and you get money.”',
      recall: [
        {
          kind: 'all',
          q: 'A manager shows you his bonus scheme for fitters. You want to read from the scheme itself what behaviour it may bring out. Which questions help with that? Select all that apply.',
          options: ['What does the scheme pay for?', 'Over which period is it measured?', 'What wage does the fitter get now?', 'What is not in the scheme?', 'Who once came up with the scheme?'],
          answers: ['What does the scheme pay for?', 'Over which period is it measured?', 'What is not in the scheme?'],
          why: 'Look at what it pays for, from which limit, over which period, whether people can influence it and what is left out. The current wage and the author say nothing about which behaviour the scheme rewards.',
        },
        {
          q: 'A crew gets the whole sum at 95 percent and nothing below it. Halfway it stands at 78. What is likely?',
          options: [
            'The lower the score, the harder the scheme works',
            'The crew works extra hard, precisely because the limit is far away',
            'The bonus hardly does anything now, as 95 seems out of reach',
            'The crew will of its own accord ask the planner for help',
          ],
          answer: 'The bonus hardly does anything now, as 95 seems out of reach',
          why: 'If the limit no longer seems reachable, extra effort earns no money. Then the crew may give up.',
        },
        {
          q: 'Fitters get a bonus for every visit that goes ahead, but the customer is often not at home. What do you tell the manager?',
          options: [
            '“This money mostly hangs on something they do not control.”',
            '“Fine, then they will feel responsible for the customer too.”',
            '“Make the bonus a bit higher, then they will find a solution.”',
            '“Measure it daily, then their influence grows by itself.”',
          ],
          answer: '“This money mostly hangs on something they do not control.”',
          why: 'If the result comes from outside, the bonus steers no behaviour. A higher sum or more frequent measuring does not change that.',
        },
        {
          q: 'A crew gets a bonus if enough orders leave on time this quarter. It is the last week and they are just under that limit. You want to know what the bonus does to their work. What do you ask?',
          options: [
            '“How many orders still have to leave on time this week?”',
            '“Who can lend a hand this week, so that the crew still reaches the limit?”',
            '“Where did the crew stand in the same week of last quarter?”',
            '“Which orders are they pulling forward, and what gets left?”',
          ],
          answer: '“Which orders are they pulling forward, and what gets left?”',
          why: 'Asking what goes first and what gets left shows what behaviour the scheme brings out. The other questions are about the score and about reaching the limit.',
        },
        {
          kind: 'match',
          q: 'A warehouse crew gets a bonus for orders that leave on time. Match each fact to the question about the scheme that it answers.',
          pairs: [
            ['Money only from 96 percent on time', 'From which limit?'],
            ['The result is measured over three months', 'Over which period?'],
            ['Mistakes in the order are not counted', 'What is not in it?'],
            ['The parts come from a supplier who is sometimes late', 'Can the people do anything about it themselves?'],
          ],
          why: 'Limit, period, what is missing and influence. Add the question what is paid for, and you see what the scheme probably does to behaviour.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'As a consultant you have looked at a bonus scheme for a manager, on one page. Now he asks: “Should the scheme go ahead or not?” What is the best answer?',
          options: [
            '“I would do it, and look after a quarter at whether it worked.”',
            '“You decide that with HR. This is what I expect people to do.”',
            '“Don’t, because a bonus leads to games with the numbers.”',
            '“I cannot say anything about that, pay is not my field.”',
          ],
          answer: '“You decide that with HR. This is what I expect people to do.”',
          close: '“I would do it, and look after a quarter at whether it worked.”',
          why: 'Looking after a quarter is sensible, but “I would do it” takes over the decision. Saying nothing keeps back what you see. Give your expectation and leave the decision where it belongs.',
        },
        {
          q: 'The manager asks whether it is better to pay the bonus in December, for tax. What do you do?',
          options: [
            'Look up online which month is better for tax and recommend that one',
            'Explain how tax on bonus money usually works',
            'Say that HR knows that, and put the question to them',
            'Keep the question until the scheme is completely ready',
          ],
          answer: 'Say that HR knows that, and put the question to them',
          why: 'Tax on wages is not your field, not even by a detour. Whoever knows the answer should get the question now.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a parts manufacturer the production manager says: “Every operator gets 200 euros if scrap stays under 2 percent in a month. What do you think?”',
        ask: 'What do you say?',
        model: 'May I check a few things first? How much of the scrap comes from the material, and what can operators do about that themselves? What happens in the last week if they stand at 2.1? I expect doubtful parts to be rejected only in the next month. The decision is for you and HR.',
        rubric: ['Asks whether the operators can affect the scrap', 'Predicts what happens close to the limit', 'Leaves the decision with the manager and HR'],
        pushback: {
          lines: ['It is a simple scheme, you are making it complicated.', 'Other plants do this too, it works fine there.'],
          model: 'Simple is good, and this takes a quarter of an hour. That it works elsewhere does not tell us what it does here. If we check how much scrap comes from the material, you know whether you are paying operators for something they can steer.',
          rubric: ['Says that it takes little time', 'Explains why another company is no proof', 'Proposes a concrete check'],
        },
      },
      sayIt: 'Explain in 60 seconds the five questions you use to read a bonus scheme and what you predict after that.',
      terms: [
        { term: 'Bonus scheme', def: 'The agreement on who gets extra money, for what and when.' },
        { term: 'Payout threshold', def: 'The point from which money is paid out.' },
        { term: 'Period', def: 'The time over which the result is measured.' },
      ],
    },
    {
      id: 'perf.behaviour.recognise',
      gist: 'Choose between money, a compliment, fixing something or nothing by looking at the work and at what people ask for.',
      title: 'A reward, a compliment or nothing',
      pre: [
        {
          q: 'A fitter has solved a tricky fault. His boss wants to give him 25 euros. What do you want to know first?',
          options: [
            'What kind of work it is and what the fitter asks for himself',
            'Whether this fitter has already solved faults like this before',
            'Whether the boss can pay the sum out of his own budget',
            'Whether the other fitters should then get 25 euros too',
          ],
          answer: 'What kind of work it is and what the fitter asks for himself',
          why: 'The kind of work and the person’s wish decide what fits. The other questions are about the money or the fault, not about what a reward does here.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'What kind of work is it?',
          model: { id: 'perf.behaviour.recognise.work', after: 1 },
          teach: [
            'Look at the work first. Is it easy to count, like orders typed in? Or does the value lie in how good it is, like really fixing a fault?',
            'An overview of 183 studies from school, work and sport found a pattern. A reward mostly predicts how much someone does. Enjoying the work mostly predicts how well they do it. The two need not clash.',
          ],
          why: ['Money goes mostly with how much. So a sum per piece does not mean the work gets better too.', 'It is a pattern over many studies, not a promise for one crew. Say it that way.'],
          simpler: ['Think of cooking. You can pay per plate for washing up. You do not get a good sauce by paying per spoon; for that you need someone who likes doing it well.', null],
          ask: ['r0'],
        },
        {
          id: 'money',
          title: 'What money does',
          teach: [
            'Money promised in advance can lessen the fun in enjoyable work. Researchers disagree about that: one overview of studies finds it, another says it is usually not so bad.',
            'Mind the stopping too. In a factory, staff could earn something for one day: a money bonus, a meal voucher or a compliment. Output was higher that day. Afterwards output after the money even fell below the old level; after the compliment it did not. It was one factory, over a short time.',
          ],
          why: ['When experts disagree, you promise a client nothing in either direction.', 'After a temporary money bonus, less work may get done than before it.'],
          simpler: [null, 'Think of pocket money for washing up. Stop it and the dishes may simply stay. A thank-you might not have done that.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'praise',
          title: 'When a compliment is enough',
          teach: [
            'In a trial, over 300 people, mostly students, typed in data for three hours. Some groups got thank-you cards they did not expect. Those groups then did better, also when everyone got one. Cards for only the best seemed to do a bit more, but that difference was not certain. There it was mainly those without a card who improved. It was a one-off job; for a permanent team it is not proven.',
            'How to word a compliment is in Leading people (Feedback that lands).\n\nFrom practice: the same praise for everyone, again and again, says little. And a compliment feels cheap when people have long been asking for something else.',
          ],
          why: [
            'Unexpected recognition costs little and can do something, but the trial is not like a crew of many years.',
            'A compliment only says something if it is about something particular and does not stand in for what someone needs.',
          ],
          simpler: ['Think of a teacher who tells the whole class “well done” every single day. After a week, nobody really hears it.', null],
          ask: ['r2', 'c1'],
        },
        {
          id: 'remove',
          title: 'Remove what bothers people',
          teach: [
            'Sometimes the best reward is that the nuisance goes away: the broken tool, the double data entry. Ask: “What annoys you most?” If you solve something, say it happened because they reported it. That is recognition too. This is advice from practice.',
            'Seeing small progress themselves helps people too. That is in When you’re stuck (Moving again: small wins).',
          ],
          why: ['A solved problem is felt every working day, a thank-you only briefly.', 'That way you tie recognition to something people experience daily.'],
          simpler: ['Think of a housemate complaining about a squeaking door. Oil the door. That says more than a bunch of flowers.', null],
          ask: ['r3'],
        },
        {
          id: 'choose',
          title: 'Choosing in four situations',
          model: { id: 'perf.behaviour.recognise.choose', after: 0 },
          teach: [
            'You have four choices: money, a compliment, fixing something, or nothing. Nothing is sometimes right: ordinary work that goes well asks for no extra. The manager chooses; you advise.',
          ],
          why: ['Whoever rewards everything turns ordinary work into something that seems to need separate pay.'],
          simpler: ['Think of a friend who helps you move, repairs something or just drops by. You respond to each differently, and sometimes nothing is needed.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. Four things in one week:\nA. A team enters work slips and the backlog has to go.\nB. A fitter searched for two days and found a tricky fault.\nC. A crew has complained for months about a broken tool trolley.\nD. Someone helped a new colleague without being asked.',
            ask: 'What do you advise for A, B, C and D?',
            reveal: '• A: easy to count, so money can raise the amount; watch the mistakes and what happens when it stops.\n• B: a concrete compliment about what he did.\n• C: repair the trolley; a compliment feels cheap here.\n• D: a short, personal thank-you; a sum can turn helping into something for sale.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear at the client: “Give them a voucher, then they feel seen.”',
      recall: [
        {
          q: 'A client wants a bonus for one of two kinds of work: typing in data or tracking down faults. Where does a bonus fit better?',
          options: [
            'On neither, because money spoils the enjoyment of the work',
            'On the faults, because money makes people a lot more careful there',
            'On both equally, because money works on any kind of work alike',
            'On the typing, because there the amount is easy to count',
          ],
          answer: 'On the typing, because there the amount is easy to count',
          why: 'A reward goes more strongly with amount. In solving faults quality counts. That money spoils all enjoyment has not been shown.',
        },
        {
          kind: 'all',
          q: 'A manager asks what money does to motivation. What can you honestly say? Choose all the right answers.',
          options: [
            '“Researchers disagree whether a reward harms the enjoyment.”',
            '“Money destroys people’s motivation, that has been proven.”',
            '“In one factory output fell below the old level after a money bonus.”',
            '“A reward and enjoying the work need not clash.”',
            '“A compliment costs nothing, so it works better than money.”',
          ],
          answers: [
            '“Researchers disagree whether a reward harms the enjoyment.”',
            '“In one factory output fell below the old level after a money bonus.”',
            '“A reward and enjoying the work need not clash.”',
          ],
          why: 'That researchers disagree, that output fell in one factory and that reward and enjoyment need not clash are in the research, with its limits. That money destroys motivation, or that a compliment works better, nobody knows that firmly.',
        },
        {
          q: 'In a trial, people typed in data for three hours. Groups that were unexpectedly given thank-you cards did better afterwards. A manager says: “So a card for my best fitters every month.” What do you say?',
          options: [
            '“Good plan, the trial showed that this keeps working in a permanent team.”',
            '“Rather give everyone a card, that worked best in the trial.”',
            '“That was tested on one short job. It is not proven for a permanent team.”',
            '“You can, but expect the gain mainly from the fitters who get a card themselves.”',
          ],
          answer: '“That was tested on one short job. It is not proven for a permanent team.”',
          why: 'It was three hours of work with a card nobody expected. Whether it works every month in a crew, you do not know. And where only the best got one, it was mainly those without a card who improved.',
        },
        {
          q: 'A crew has asked for a second scanner for months. The manager now wants cake and a thank-you. What do you say?',
          options: [
            '“Fine, cake shows that you really see the crew.”',
            '“Sort the scanner first, or the cake feels like buying them off.”',
            '“Rather give the fitters a voucher, that is much more personal than cake.”',
            '“Do the cake now, and look at that scanner in next year’s budget.”',
          ],
          answer: '“Sort the scanner first, or the cake feels like buying them off.”',
          why: 'While the nuisance stays, the crew reads the gesture as a sticking plaster. Pushing the scanner to next year or giving a voucher solves nothing.',
        },
        {
          kind: 'match',
          q: 'You are advising a manager. He can give money, pay a compliment, fix a nuisance or do nothing. What fits which situation?',
          pairs: [
            ['Packing boxes, with a backlog to clear', 'Money per piece can raise the amount'],
            ['A colleague found a clever solution nobody expected', 'A concrete compliment'],
            ['The workshop printer has been jamming for weeks', 'Fix the nuisance'],
            ['The planning went as usual today', 'Nothing extra'],
          ],
          why: 'Countable work, special work, a nuisance and ordinary work each ask for something else.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'A client wants a temporary money bonus to clear a backlog. What is the best thing to add?',
          options: [
            '“Bear in mind that output may drop when the money stops.”',
            '“Keep the bonus short, then the crew will hardly notice anything when it stops.”',
            '“Make the bonus permanent, then it need not stop either.”',
            '“Give nothing, bonuses do not work here.”',
          ],
          answer: '“Bear in mind that output may drop when the money stops.”',
          close: '“Keep the bonus short, then the crew will hardly notice anything when it stops.”',
          why: 'Keeping it short sounds safe, but in one factory output fell below the old level after a money bonus of just one day. Say so beforehand, and the manager chooses with open eyes.',
        },
        {
          q: 'A team leader says: “I give everyone the same compliment, then nobody is jealous.” What do you answer?',
          options: [
            '“Drop compliments, then there is nothing to be jealous of.”',
            '“Good idea, equal praise keeps the mood in the crew nice and calm.”',
            '“Then give the best one a prize, with the rest standing by.”',
            '“Then it says nothing about what went well. Name what someone did.”',
          ],
          answer: '“Then it says nothing about what went well. Name what someone did.”',
          why: 'The same praise every time does not say what went well. A prize for one person or saying nothing does not fix that.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the team leader says: “The fitters are listless. I want a bonus per finished job, that will bring the energy back.”',
        ask: 'What do you say?',
        model: 'Before we talk about a bonus: what has been hard for them lately? A job only counts here when it is good. Money per job can raise the numbers, and the repeat visits too. Shall we ask two fitters what bothers them most? Whether there will be a bonus is for you and HR.',
        rubric: ['Asks first what bothers the fitters', 'Says that quality counts in this work', 'Leaves the money decision with the team leader and HR'],
        pushback: {
          lines: ['Talking does not help, they just want to see money.', 'A compliment does not buy groceries.'],
          model: 'If they say so themselves, it is a talk about pay, and that belongs to you and HR, not to me. A compliment does not replace pay, you are right there. But a bonus per job will not remove what they run into at work. Let us first hear what is going on.',
          rubric: ['Acknowledges that pay is not a compliment', 'Sends the pay talk to the right person', 'Returns to what bothers the fitters in their work'],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose between money, a compliment, fixing something and nothing.',
      terms: [
        { term: 'Recognition', def: 'Letting someone notice that you see what they did.' },
        { term: 'Money bonus', def: 'A reward in money on top of pay.' },
        { term: 'Overview of studies', def: 'Research that takes the results of many earlier studies together.' },
      ],
    },
    {
      id: 'perf.behaviour.payround',
      gist: 'If a client wants to tie money to your number, say how sound the number is and leave the decision to the employer and HR.',
      title: 'Having a say when pay is discussed',
      pre: [
        {
          q: 'A client wants to tie a bonus to the number you brought in. What is your own contribution?',
          options: [
            'Proposing a sum that is fair for the fitters',
            'Saying how sound the number is and what you expect',
            'Checking whether the scheme is allowed by law',
            'Writing out the scheme and explaining it to the crew',
          ],
          answer: 'Saying how sound the number is and what you expect',
          why: 'You know how the number comes about. Sum, law and introduction belong to the employer and HR.',
        },
      ],
      parts: [
        {
          id: 'notyours',
          title: 'What is not yours',
          teach: [
            'Pay is decided by the employer and HR. The collective agreement and the works council can set limits to that. A collective agreement is a deal with trade unions on pay and conditions. The works council is the elected body of staff.\n\nWhat a fair wage is, you do not say.',
            'This is not legal advice. Ask HR whether the works council has a say, before anyone announces it. If you doubt whether this is part of your assignment, ask your project lead.',
          ],
          why: ['Whoever names a sum outside their role raises hopes that others must meet.', 'An announcement that has to be taken back later costs trust that is hard to win again.'],
          simpler: ['Think of a fitter checking the boiler at your home. He says what the boiler can take. What you may pay for power, he does not decide.', null],
          ask: ['r0', 'c1'],
        },
        {
          id: 'yours',
          title: 'What you do know',
          model: { id: 'perf.behaviour.payround.yours', after: 0 },
          teach: [
            'You know how the number comes about. Tell them three things:\n• How sound the number is: who fills it in, what is missing and who can affect it.\n• What you expect people to do.\n• What you do not know.\n\nSay it as an expectation, not as a certainty.',
          ],
          why: ['Nobody else at the table knows the weak spots of the number that well. With that overview they can choose.'],
          simpler: ['Think of someone looking at a second-hand car with you. He says what he sees, what he expects and what he cannot see. You do the buying.'],
          ask: ['r1'],
        },
        {
          id: 'existing',
          title: 'A bonus that already exists',
          model: { id: 'perf.behaviour.payround.existing', after: 1 },
          teach: [
            'You do not simply take away an existing bonus. People count on it. In a factory output fell below the old level after a one-day money bonus. That study says nothing about a bonus that has run for years.',
            'Propose steps, for example: first get the number right, then shift a small part, and look back together on a fixed date. Whether and how the scheme may change is for the employer and HR. The works council can have a say in changing or ending it too.',
          ],
          why: [
            'Scrapping it suddenly feels like taking pay away, and you cannot foresee the reaction to that.',
            'With steps people can adjust, and your advice remains something the other can still weigh.',
          ],
          simpler: ['Think of ending a regular Friday-afternoon treat. Even if it once was an extra, after a year it feels like yours.', null],
          ask: ['r2', 'r3'],
        },
        {
          id: 'trial',
          title: 'A trial instead of a scheme',
          teach: [
            'First propose a cheap trial: a few months with the number on the board, without money. See whether it is right and what people do with it. Agree an end date beforehand.\n\nHow to set that up is in Behaviour and incentives (Introducing a number that stays honest).',
            'A trial without money does not show what people will do with money. Say so. As soon as money hangs on it, it is a scheme and it goes through HR.',
          ],
          why: ['A fault in the number is cheaper to find before money is fixed to it.', 'That way you do not sell the trial as proof of something it cannot show.'],
          simpler: ['Think of cooking a new recipe yourself before you invite guests for it. You then know whether it works, not yet whether they will like it.', null],
          ask: ['r4'],
        },
        {
          id: 'halfpage',
          title: 'Half a page of advice',
          teach: [
            'Ask what the client wants to achieve with the bonus. Then look at whether the number shows that aim. Write half a page: the request, how sound the number is, what you expect, a trial and what you do not know. Let your project lead read it and give it to your client contact, for HR and management. The decision is made there.',
          ],
          why: ['Half a page gets read. It shows what is certain, what you suspect and who must look further.'],
          simpler: ['Think of a note for the family doctor: what you want, what you notice, what you do not know. The doctor decides, you make sure there is enough to go on.'],
          example: {
            kind: 'faded',
            text: 'Made-up example. An operations director wants a team bonus on “first time right”, the share of jobs finished without rework. Fitters fill it in themselves. Rework after handover does not count. Some crews get much harder jobs than others.',
            ask: 'What do you put on your half page?',
            reveal: '• The request: less rework.\n• The number now: self-reported, rework after handover is missing, crews cannot be compared.\n• Expectation: more jobs ticked as right, hard jobs get avoided.\n• Trial: three months without money, with rework after handover included.\n• Not known: what money does to the behaviour; HR checks whether the works council has a say.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you hear at the client: “You invented that number, so just fix the bonus to it.”',
      recall: [
        {
          q: 'The director says: “You know the numbers, so you tell me how high the bonus should be.” What do you answer?',
          options: [
            '“The sum is for you and HR. I will gladly say how sound the number is.”',
            '“Fine, I think a sum of a few hundred euros a quarter will do.”',
            '“That is not my call, so I would rather not discuss the bonus at this table.”',
            '“I will ask the works council what is allowed and bring you a sum.”',
          ],
          answer: '“The sum is for you and HR. I will gladly say how sound the number is.”',
          why: 'He hears that you help and where your limit lies. Name a sum and he will hold you to it. Refuse the talk and he decides without what you know. Arrange it yourself and you are doing HR’s job.',
        },
        {
          q: 'A director wants a bonus on “first time right”, the share of jobs finished without rework. The fitters fill it in themselves, and rework after handover does not count. He asks: “Can we put a bonus on it?” What do you say?',
          options: [
            '“Nobody can know that beforehand, so I would not dare to say anything.”',
            '“Yes, you can, as long as the bonus stays small and you look back after a year.”',
            '“Not yet: whoever fills it in gains from it, and later rework does not count.”',
            '“Let me keep the number myself for half a year, then you get a yes from me.”',
          ],
          answer: '“Not yet: whoever fills it in gains from it, and later rework does not count.”',
          why: 'With the reason he can ask what is needed. A yes, even with a small bonus, he takes straight into the roll-out. If you say nobody knows, he drops the matter. Keeping it yourself makes the number depend on you.',
        },
        {
          q: 'A team leader says of a piece bonus that has run for years: “It is rubbish, scrap it next month.” What do you say?',
          options: [
            '“First measure for a month what it brings, then scrap it in one go.”',
            '“Good plan, the sooner it is gone, the better for the numbers.”',
            '“Just leave it, an existing bonus is not something you can touch.”',
            '“That can cost output and trust. Shall we work out steps with HR?”',
          ],
          answer: '“That can cost output and trust. Shall we work out steps with HR?”',
          why: 'He hears the risk and a way forward. Scrapping in one go stays one go, even after a month of measuring. Going along or blocking closes the talk.',
        },
        {
          q: 'A company has paid a bonus on a weak number for years. You propose changing it in steps. The manager says: “Steps? That will cost me a year.” What do you answer?',
          options: [
            '“The first step can happen now: we check whether the number is really right.”',
            '“A year is quite normal with pay, you can count on that.”',
            '“Then we move the whole bonus in January and repair the number some time later.”',
            '“Then we skip the looking back, which easily saves you a couple of months.”',
          ],
          answer: '“The first step can happen now: we check whether the number is really right.”',
          why: 'A small first step shows it need not drag. Moving the whole bonus at once or not looking back makes a mistake costly, and “a year is normal” confirms his worry.',
        },
        {
          q: 'You propose putting a new number on the board for a few months first, without a bonus. The manager says: “A trial without money proves nothing at all.” What do you answer?',
          options: [
            '“It does: what goes well without money will go well with money too.”',
            '“Not what money does. But whether the number is right, and you need that first.”',
            '“Then we start straight away with a small bonus, then you see the real behaviour.”',
            '“True, so forget the trial and bring the bonus in this January.”',
          ],
          answer: '“Not what money does. But whether the number is right, and you need that first.”',
          why: 'You admit what the trial cannot do and hold to what it can. Starting with money, however little, makes a fault in the number costly.',
        },
        {
          kind: 'all',
          q: 'A client is considering a bonus and you write half a page of advice on it. Which points belong on it? Select all that apply.',
          options: [
            'What you expect people to do with the bonus',
            'What you do not know and who can find out',
            'Which sum you think is a fair wage',
            'How sound the number is and what it lacks',
            'Your judgement whether the scheme is lawful',
            'A trial that you propose first',
          ],
          answers: ['What you expect people to do with the bonus', 'What you do not know and who can find out', 'How sound the number is and what it lacks', 'A trial that you propose first'],
          why: 'Expectation, uncertainty, how sound the number is and a trial are your part. A wage figure and a legal judgement do not belong on it.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'A client asks your advice on a bonus on a number. Put the steps in order.',
          items: [
            'Ask the client what he wants to achieve with the bonus',
            'Look at whether the number really shows that aim',
            'Write half a page with your expectation and a trial',
            'Give it to your client contact',
            'HR and management take the decision',
          ],
          why: 'First the aim, then the number, then your advice. The decision comes last and is not yours.',
        },
        {
          q: 'The director wants to announce the new bonus at Monday’s team meeting. What do you say?',
          options: [
            '“Don’t, the works council is sure to be against it.”',
            '“Fine, if the works council objects, we will hear that soon enough afterwards.”',
            '“First ask HR whether the works council has a say in this.”',
            '“Call it a trial on Monday, then you need not ask anything.”',
          ],
          answer: '“First ask HR whether the works council has a say in this.”',
          why: 'An announcement is hard to take back. You do not know what applies here, HR does.',
        },
      ],
      situation: {
        scene: 'Made-up situation. At a grid operator the operations director says: “Next year there will be a bonus on your first time right. Will you just set up the scheme?”',
        ask: 'What do you say?',
        model: 'I am glad to think along, but the scheme is for you and HR. What I can do is half a page on how sound this number is. Right now fitters fill it in themselves and later rework does not count. I would try three months without money first. Do ask HR whether the works council has a say. And I will check this with my project lead.',
        rubric: ['Says that the scheme is not the consultant’s', 'Names a weak spot of the number', 'Offers a concrete, smaller step'],
        pushback: {
          lines: ['Half a page is nice, but I need a scheme in January.', 'HR knows nothing about this number, you do.'],
          model: 'January may be tight, I would rather say that now. So you get the half page this week, and HR can build on it. It is precisely because I know the number that I know it is not ready for money. I will gladly sit down with HR.',
          rubric: ['Is honest about the time', 'Explains why knowing the number makes them careful', 'Offers to work with HR'],
        },
      },
      sayIt: 'Explain in 60 seconds what you do and do not contribute when a client wants to tie a bonus to a number.',
      terms: [
        { term: 'Collective agreement', def: 'A deal between employers and trade unions on pay and conditions of work.' },
        { term: 'Works council', def: 'The elected body of staff in a company.' },
      ],
    },
  ],
};
