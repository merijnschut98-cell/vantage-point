// Test bank pm.consult (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: "A proposal wins on its first page: start with the client's problem in their numbers" },
      kind: 'mc',
      q: 'The director of a brewery asks you for a proposal. Her bottling line stops 22 times a shift, and by October she wants fewer than 10. Which sentence is the best opening for the proposal?',
      options: [
        '“We have been helping breweries for twenty years, in nine countries.”',
        '“Your line stops 22 times a shift. You want fewer than 10.”',
        '“Our three-phase approach will get you below 10 stops.”',
        '“We suggest that we first measure your bottling line for four weeks.”'
      ],
      answer: '“Your line stops 22 times a shift. You want fewer than 10.”',
      why: 'On the first page she checks whether you understand her problem. So you start with her own numbers and her goal. Your experience and your approach come after that. Promising fewer than 10 stops is too early: you have not measured anything yet.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.' },
      kind: 'mc',
      q: 'The manager of an airport wants “fewer lost suitcases” and asks you for a proposal. You want to include a target that will not cause an argument later. What do you agree with him first?',
      options: [
        'That you choose how to count lost suitcases after signing',
        'That the number of lost suitcases is halved within the first year',
        'That your target is the average of other airports',
        'What counts as lost, how many there are now and what is enough'
      ],
      answer: 'What counts as lost, how many there are now and what is enough',
      why: 'A target only works if you both count in the same way, know where things stand now and know when it is good enough. Halving sounds clear, but half of what? The average of other airports says nothing about this one.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: {
        lesson: 'pm.consult.pricing',
        quote: 'Price by day rate, value or fixed price, add a risk margin to fixed bids, put extra work in writing'
      },
      kind: 'match',
      q: 'Four clients ask you for work. Which agreement about money fits each request best?',
      pairs: [
        [
          '“Come and help us for a quarter. We don’t know yet what exactly you will do.”',
          'A price per day worked'
        ],
        [ '“Check our two warehouses and write one report about them.”', 'One fixed price for the whole job' ],
        [
          '“Make our stock cheaper. Our controller measures what your work brings in.”',
          'A share of the saving'
        ],
        [ '“Please include our third warehouse too.” You are already halfway through a fixed-price job.', 'A separate amount on top of the agreement' ]
      ],
      why: 'If nobody knows what the work will be, a fixed price is a gamble, so you charge per day. If the work is settled, a fixed price is fine. If the benefit can be measured and comes from you, you can ask for a share. Whatever is added, you agree separately as extra work.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'The written list of what you will deliver, and what you won’t.' },
      kind: 'all',
      q: 'You are working for a fixed price. You agreed on an analysis of filling lines 1 and 2, eight interviews with operators, one report and two workshops. For which later requests do you ask extra money? Select all that apply.',
      options: [
        'Analysing filling line 3 as well',
        'Making the charts in the report easier to read',
        'Talking to four more operators after the eight interviews',
        'Shortening the summary of the report to one page',
        'Running a third workshop, for the maintenance department'
      ],
      answers: [
        'Analysing filling line 3 as well',
        'Talking to four more operators after the eight interviews',
        'Running a third workshop, for the maintenance department'
      ],
      why: 'A third line, extra interviews and a third workshop are not in the agreement. That is extra work, with its own days and its own price. Readable charts and a shorter summary belong to the report you already promised.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'An extra 15–25% on a fixed price to cover what you can’t yet know.' },
      kind: 'order',
      q: 'You estimated a job at 20 days of €1,000. It took 26, and 3 of those came from the client handing over data late. Which agreement pays you least, and which most? Put them in order from low to high.',
      items: [
        'A fixed price for the estimated 20 days',
        'A fixed price with 20% extra for setbacks',
        'A price per day for the days worked',
        'A fixed price with 20% extra, plus the 3 days the client was late'
      ],
      why: 'The fixed price is €20,000. With 20% extra it is €24,000. Per day you get 26 times €1,000, so €26,000. With 20% extra and 3 days of extra work you reach €27,000. You can ask for that extra work if the proposal says you count on timely data.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'A mix of a fixed fee for the work and a variable part for the result.' },
      kind: 'all',
      q: 'You help a web shop get fewer returns. You receive a fixed amount, plus a bonus if it works. Which agreements about that bonus will probably lead to an argument later? Select all that apply.',
      options: [
        'You get the bonus if there are “clearly fewer” returns',
        'You count the returns per hundred orders',
        'The bonus grows with the total sales of the shop',
        'The best week of the last month is the final result',
        'The bonus applies if the last quarter stays below an agreed number'
      ],
      answers: [
        'You get the bonus if there are “clearly fewer” returns',
        'The bonus grows with the total sales of the shop',
        'The best week of the last month is the final result'
      ],
      why: 'With “clearly fewer”, both sides have a different number in mind. One good week can be luck, and total sales depend on much more than your work. Counting per hundred orders also holds in busy weeks, and there is little to dispute about an agreed number.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'The part of a fee that depends on a measured result.' },
      q: 'An adviser gets 40% of her money only if the client saves costs. She herself helps to calculate that saving. How can she best prevent the client from doubting the amount?',
      options: [
        'The client has the saving calculated, with a method chosen beforehand',
        'She writes in the final report that her payment depends on it',
        'A colleague from her firm checks the amount before the invoice is sent',
        'She rounds the saving down by 10%, to be on the safe side'
      ],
      answer: 'The client has the saving calculated, with a method chosen beforehand',
      why: 'Her income depends on a number she helps to calculate. If the client’s controller does the sums, with a method fixed before the work starts, that problem is gone. With a note, a check by a colleague or rounding down, the number still comes from her side.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The chance of a risk times the extra days it would cost.' },
      kind: 'mc',
      q: 'You offer two fixed-price jobs. Job 1 has a 30% chance of running 12 days over. Job 2 has a 25% chance of 8 days, a 50% chance of 3 and a 10% chance of 15. Which job needs more extra days on average?',
      options: [
        'For job 1, by 3.6 days',
        'For job 2, by 14 days',
        'For job 2, by 1.4 days',
        'For job 1, by 1.4 days'
      ],
      answer: 'For job 2, by 1.4 days',
      why: 'Multiply each chance by the days. Job 1: 30% of 12 is 3.6 days. Job 2: 2 plus 1.5 plus 1.5 is 5 days. That is 1.4 more. If you add up the days without the chances, you count on setbacks that usually do not all happen.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The lowest bid you will accept; below it you decline.' },
      q: 'In December you can work 16 days for a regular client, at €1,300 a day. A new client wants you in those same weeks, for a fixed price. His job may run over. What do you base the lowest price you accept on?',
      options: [
        'On 16 times €1,300, because you would earn that anyway',
        'On the new client’s budget, with a small discount',
        'On your previous fixed price, because that client accepted it',
        'On 16 times €1,300, plus an amount for the overrun'
      ],
      answer: 'On 16 times €1,300, plus an amount for the overrun',
      why: 'If you choose the new client, you miss out on 16 times €1,300. So that is the minimum. But with a fixed price you work the overrun for free, and with your regular client you do not. That is why an amount is added. His budget and your previous price do not tell you whether this swap pays.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'A time-and-materials contract with a ceiling above which you stop or agree more.' },
      kind: 'best',
      q: 'A hospital lab wants to have a study done. Nobody knows whether it will take 20 or 55 days, but the finance director wants a maximum amount. Which contract is the best for both of you?',
      options: [
        'First 10 days for a fixed price, then per day with a maximum',
        'A fixed price for 55 days, so that she knows the amount for sure',
        'A fixed price for 20 days, where you pay for the overrun',
        'A price per day, so that she pays for what you really work'
      ],
      answer: 'First 10 days for a fixed price, then per day with a maximum',
      close: 'A fixed price for 55 days, so that she knows the amount for sure',
      why: 'After ten days you know much better how big the work is, and you can name a fair maximum. With 55 days she may pay far too much. That contract only wins if certainty matters more to her than price. With a price per day she does not get her maximum.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Whether you do what you say, when you said it.' },
      kind: 'match',
      q: 'After your first month a client gives you four remarks. Each remark shows why she trusts you more or less. Which reason goes with it?',
      pairs: [
        [ '“I got your notes in the evening, as you had said.”', 'Reliability: you keep your word' ],
        [ '“Our controller asked tough questions, and you had good answers.”', 'Credibility: you know your trade' ],
        [ '“I’m not sure I can lead this project. What do you think?”', 'Intimacy: she feels safe with you' ],
        [ '“You mostly wanted to show that you already knew about that mistake.”', 'Self-orientation: you are busy with yourself' ]
      ],
      why: 'Notes on time is doing what you promise. Good answers show that you know your trade. She shares her doubt only with someone she feels safe with. And whoever mostly wants to be right seems busy with himself. The first three build trust, self-orientation takes it away.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation' },
      kind: 'gap',
      q: 'A client trusts you less if you mostly think of yourself. The trust equation shows how much that matters. Fill in the number.',
      text: 'You get a 5 for credibility, a 4 for reliability and a 3 for intimacy. You divide that by your self-orientation, a 2, so your score is 6. If the client notices that you want to sell extra work and your self-orientation becomes a 4, your score is only ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: 'Together the first three make 12. Divided by 2 that is 6, divided by 4 it is only 3. Trust in you halves, while your skill and your promises stayed just as good. That is why the impression that you want to sell something weighs so heavily.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'You solve the problem together, client and consultant each bringing what they know (Block).'
      },
      kind: 'match',
      q: 'Three clients ask you for help. Which role does each client want you to play?',
      pairs: [
        [
          '“Our planner is on leave. Will you make the schedule? You get our rules.”',
          'Extra pair of hands: the client steers, you carry out'
        ],
        [ '“Which of our two sites should close? We will do what you say.”', 'Expert: you give the answer' ],
        [
          '“Our returns are rising. You know the method, we know the shop floor. Will you join us?”',
          'Partner: you look for the answer together'
        ]
      ],
      why: 'With the schedule the client does the thinking and you do the work. With the sites the client leaves the thinking to you. With the returns you need each other. Check this beforehand: someone looking for a partner is not happy with a ready-made answer.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'As expert, pair of hands or collaborator you help differently, and each role has a price'
      },
      kind: 'best',
      q: 'Since an update, the ordering system of a bakery chain has been sending wrong quantities to the ovens. It must be right before the weekend. Nobody at the chain knows the system, but you do. What is the best approach?',
      options: [
        'Building a solution together with the branch managers and the IT team',
        'Asking IT questions so that they find the cause themselves',
        'Fixing the fault yourself and explaining afterwards what you did',
        'Carrying out the checks the IT manager gives you'
      ],
      answer: 'Fixing the fault yourself and explaining afterwards what you did',
      close: 'Building a solution together with the branch managers and the IT team',
      why: 'There is no time and only you know the system. Then fixing it yourself is fastest, and with your explanation the chain can do it next time. Building together wins if you have weeks, because then they learn more. The IT manager does not know the cause, so his list does not help you.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'A helper who helps the client see and solve his own problem (Schein).' },
      q: 'In a hospital it takes a long time before patients can go home. Nurses and doctors give very different reasons for that. You want them to solve the problem themselves. What is your next step?',
      options: [
        'Studying the figures yourself for a week and showing the cause',
        'Having both groups draw the steps and comparing the drawings',
        'Showing the director how fast other hospitals are',
        'Taking over the planning for a month, so that they have more time'
      ],
      answer: 'Having both groups draw the steps and comparing the drawings',
      why: 'If you put the two drawings side by side, they see for themselves where their pictures differ. The problem is often right there, and people sooner carry out what they found themselves. With your analysis or figures from other hospitals, the answer comes from outside.'
    },
    {
      id: 'b16',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Agreeing to everything without acting on it; a form of resistance that looks like support.' },
      q: 'Three weeks ago the finance director said about your plan: “Completely agree, let’s start.” Nothing has happened since, and her replies to your mails are short. How do you get the plan moving again?',
      options: [
        'Mailing her the action list with the deadlines once more',
        'Showing her in a meeting how much money waiting costs',
        'Asking the CEO to remind her of your plan',
        'Asking her in private what makes it hard to start'
      ],
      answer: 'Asking her in private what makes it hard to start',
      why: 'She says yes and does nothing. Something is probably holding her back that she does not say out loud. A list, more figures or pressure from the CEO do not touch that, and often make her even quieter. Calmly say what you see, ask your question and wait for her answer.'
    },
    {
      id: 'b17',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'A real concern that goes away once you answer it.' },
      kind: 'all',
      q: 'You show a logistics director why deliveries are late. A real objection is gone once you answer it, resistance is not. Which reactions look like resistance? Select all that apply.',
      options: [
        '“With that closing time deliveries miss the last ferry.”',
        '“Now split it by driver as well.” It is his fourth breakdown.',
        '“You count overtime for late deliveries at too high a rate, so we save less.”',
        '“Does the new rule also apply to rush deliveries?”',
        '“It’s a matter of attitude. If you want to, you deliver on time.”'
      ],
      answers: [
        '“Now split it by driver as well.” It is his fourth breakdown.',
        '“It’s a matter of attitude. If you want to, you deliver on time.”'
      ],
      why: 'You can check and solve the ferry, the rate and the rush orders. A fourth breakdown does not change the conclusion, and a fifth will follow. “A matter of attitude” shifts the problem to people. Then ask what is really bothering him instead of giving even more figures.'
    },
    {
      id: 'b18', lintOk: 'offtopic: the options are questions from clients in other fields, so their words do not occur in the lesson',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'A changing problem with many causes and no single fix (Schein).' },
      kind: 'all',
      q: 'Five clients ask you a question. Sometimes you can look up the answer. Sometimes the problem keeps shifting, and a small trial teaches you more. For which questions do you start with a trial? Select all that apply.',
      options: [
        '“This machine gets too hot in the afternoon. What is the cause?”',
        '“How do we merge two customer service teams? The goal is not settled yet.”',
        '“Which of our twelve approvals does the law require?”',
        '“How do students become more satisfied? Everyone means something else by it.”',
        '“Does our model estimate winter demand too low?”'
      ],
      answers: [
        '“How do we merge two customer service teams? The goal is not settled yet.”',
        '“How do students become more satisfied? Everyone means something else by it.”'
      ],
      why: 'The hot machine, the law and the model have an answer you can check. With the service teams and the students it is not even clear when things are good, and that keeps changing too. A big plan is then a gamble. A small trial shows what happens.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: {
        lesson: 'pm.consult.humble',
        quote: 'A small step taken together, after which you watch the effect and decide the next one.'
      },
      q: 'The director of a store chain wants the mood and the sales to improve. One region does well, another badly. Managers change often and everyone names a different cause. Which proposal fits best?',
      options: [
        'A six-month programme, with the plan fixed beforehand',
        'A survey among the 4,000 employees, followed by a plan',
        'Two weeks of watching in three stores, then one small trial',
        'A workshop on the culture they want, for the managers of the chain'
      ],
      answer: 'Two weeks of watching in three stores, then one small trial',
      why: 'Nobody knows what the problem is, so a fixed plan is a gamble. In three stores you see what is really going on, and a small trial shows what helps. A survey looks thorough, but it takes long and mostly gives opinions. You already hear plenty of those.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'build a personal level 2 relationship, ask humbly and take small adaptive moves' },
      q: 'A CEO you get on well with will ask for extra money for his pet project on Thursday. Your figures show that the project will miss its goal by a wide margin. He does not know that yet. What is the best approach?',
      options: [
        'Telling him in private before Thursday, with options',
        'Showing the figures on Thursday, so that the steering group can decide',
        'Giving him a hint now and sending the analysis after Thursday',
        'Doing two more weeks of sums first, so that you are sure'
      ],
      answer: 'Telling him in private before Thursday, with options',
      why: 'He has to know before he asks for money. In private he can be shocked and ask questions. In the steering group he looks foolish and you lose his trust. He may not understand a hint, and in two weeks he will already have asked for the money.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Telling the client in writing, in advance, about any link that could affect your advice.' },
      kind: 'all',
      q: 'A factory asks you which of four suppliers should build the new packaging line. What do you tell the client in writing before you give advice? Select all that apply.',
      options: [
        'Your sister owns 30% of one of the suppliers',
        'You worked for one of the suppliers until two years ago',
        'You attended a public webinar by one of the suppliers',
        'Your firm holds shares in the parent company of a supplier',
        'You went to the same university as the client’s buyer'
      ],
      answers: [
        'Your sister owns 30% of one of the suppliers',
        'You worked for one of the suppliers until two years ago',
        'Your firm holds shares in the parent company of a supplier'
      ],
      why: 'Report what may colour your advice, or what the client may think colours it: family ownership, a former employer and shares held by your firm. A public webinar or the same university does not make you better off if a supplier wins.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Keeping what you learn at one client away from others: no names, numbers or documents.' },
      kind: 'mc',
      q: 'You have finished a project at a cement plant. There is one other cement plant in the country. Its manager asks what you did at the first one. What do you do?',
      options: [
        'Say what usually works, and ask permission first for anything more',
        'Describe the project without the name, with the amounts saved',
        'Tell the whole story, because that project is finished',
        'Say that you may not tell anything about earlier projects'
      ],
      answer: 'Say what usually works, and ask permission first for anything more',
      why: 'With only two plants he knows who it is about even without the name, and then his competitor’s figures are on the table. You may share general lessons, so you do not have to stay completely silent. If he wants to know more, the first client decides.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Asking for and keeping only the data your question needs.' },
      kind: 'all',
      q: 'A parcel company wants to know why deliveries are late. It gives you access to all its data, including data about the drivers. Which data do you ask for? Select all that apply.',
      options: [
        'The delay per day and per depot over the last six months',
        'Two years of GPS data, in case questions come up later',
        'Planned and actual arrival per route, with codes for drivers',
        'The drivers’ home addresses, to look at their travel time',
        'The names of the slowest drivers, to talk to them'
      ],
      answers: [
        'The delay per day and per depot over the last six months',
        'Planned and actual arrival per route, with codes for drivers'
      ],
      why: 'Ask only for what you need to answer the question. The delay per depot and the times per route show where and when things go wrong, without names. Data “for later”, addresses and names affect people’s privacy and do not help you now.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'The agreement the GDPR requires when you process personal data on the client’s behalf.' },
      kind: 'all',
      q: 'If you work for a client with data about recognisable people, you record that in a data processing agreement. For which jobs do you need one? Select all that apply.',
      options: [
        'Finding out how often each employee is ill, with a list of names',
        'Looking at data about the temperature in a cold store',
        'Reading complaint mails that contain names and phone numbers',
        'Counting how many of the client’s pallets are in a warehouse',
        'Comparing the secret cost prices of twenty products'
      ],
      answers: [
        'Finding out how often each employee is ill, with a list of names',
        'Reading complaint mails that contain names and phone numbers'
      ],
      why: 'It is about people you can recognise: ill employees by name and customers in their mails. Cost prices are secret, but they are not about a person. For those you agree on confidentiality. Temperatures and pallets say nothing about a person either.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Replacing names with codes so people can’t be identified directly.' },
      q: 'Your project is finished. Under the agreement you now delete the client’s data. You would like to keep the list of breakdowns for another project. In it, the operators’ names have been replaced by codes. What do you do?',
      options: [
        'Delete the list, or ask in writing whether you may keep it',
        'Keep the list, because the codes make nobody recognisable',
        'Store the list on your own drive, with a strong password',
        'Take the codes out and then use the list for the other project'
      ],
      answer: 'Delete the list, or ask in writing whether you may keep it',
      why: 'The agreement says the data must go, and they belong to the client. With the list of codes the operators can also still be found. A password or removing the codes does not change the agreement. If you want to keep the list, the client decides.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'best',
      q: 'A director asks you to interview 30 planners. In confidence he tells you that his plan cuts ten of their jobs. You have to tell the planners it is about “working better”. What is the best response?',
      options: [
        'Do the interviews with his explanation, because he confided in you',
        'Refuse the assignment, because the planners are being misled',
        'Say that you will start once he has told the planners honestly',
        'Do the interviews and warn one planner beforehand'
      ],
      answer: 'Say that you will start once he has told the planners honestly',
      close: 'Refuse the assignment, because the planners are being misled',
      why: 'With his explanation you mislead people about their jobs. Warning one planner breaks his confidence and leaves 29 others in the dark. Your condition still gives him the chance to do it right. Refusing is the next step, if he does not want to be honest and does not want to wait either.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'all',
      q: 'Sometimes you choose between two things that are both good. Sometimes a request is simply dishonest. In which situations do you choose between two good things? Select all that apply.',
      options: [
        'The sponsor wants three weak departments out of the board’s chart, to spare them',
        'A team leader tells you in confidence that she is leaving. The sponsor asks who is going',
        'The client wants to pay now for days you will work later, because his budget must be spent',
        'The cheapest schedule clashes with the school hours of 15 operators'
      ],
      answers: [
        'A team leader tells you in confidence that she is leaving. The sponsor asks who is going',
        'The cheapest schedule clashes with the school hours of 15 operators'
      ],
      why: 'You want to keep the team leader’s secret and be honest with the sponsor. You want to save money and spare families. There you have to weigh. The other two sound kind, but the board gets a wrong picture and the invoice shows days you have not worked.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Ending your part in an assignment because you can’t stand behind what is asked.' },
      q: 'The summary of your report says that a trial failed at three of the four sites. The sponsor wants to change that to “at most sites”. The table with the result per site stays in. What do you do?',
      options: [
        'You quit, because it is no longer your own report',
        'You agree, because the reader still sees that it often failed',
        'You agree and take out the table, so that the report is shorter',
        'You refuse, because with vaguer words your report is no longer right'
      ],
      answer: 'You agree, because the reader still sees that it often failed',
      why: 'Three out of four is most, so the bad news is still there, and the table gives the exact number. Refusing fits words that mislead, such as “at some sites”. If you take out the table, nobody can check the result any more.'
    },
    {
      id: 'b29',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'No public fight, no stories at the next networking event.' },
      q: 'You stopped an assignment after an argument about a report. Months later a journalist asks why you left. What do you answer?',
      options: [
        '“There was an argument about a report, but I won’t name names.”',
        '“I don’t talk about former clients. The assignment didn’t suit me.”',
        '“I no longer work there, so I can say what went wrong.”',
        '“Ask them. I had good reasons to leave.”'
      ],
      answer: '“I don’t talk about former clients. The assignment didn’t suit me.”',
      why: 'What you heard at a client stays confidential, even after you have left. Without names a reader can often still guess who it is. And “I had good reasons” sounds polite, but everyone understands that something was wrong. A short and dull answer is the safest here.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.' },
      kind: 'best',
      q: 'A sponsor wants to put your name under a forecast for the bank. According to your figures it is 30% too high. Today he does not want to change anything. What is the best next step?',
      options: [
        'Quit the assignment today, with a short letter',
        'Ask his finance director to stop the forecast for the bank',
        'Talk to him alone and suggest a version you will sign',
        'Sign, with a footnote that your estimate is lower'
      ],
      answer: 'Talk to him alone and suggest a version you will sign',
      close: 'Quit the assignment today, with a short letter',
      why: 'The bank must not rely on a number you do not believe in. But first give him a way out: show your figures, offer another version and put your concern on paper. If he rejects that too, you quit. Almost nobody reads a footnote.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'A problem close to the one you solved, which you saw while doing the work.' },
      kind: 'all',
      q: 'You are shortening the changeover time in a dairy plant. You notice that the stock figures of the cold store are wrong too, but that is not part of your assignment. How do you raise it politely? Select all that apply.',
      options: [
        'Mention it briefly at the close and ask if they want to discuss it',
        'Suggest halfway that your assignment is extended',
        'Write a short paragraph in the final report, with what you saw',
        'Repeat it in the weekly meeting until there is a project',
        'Work it out in the evenings and give the result as a present'
      ],
      answers: [
        'Mention it briefly at the close and ask if they want to discuss it',
        'Write a short paragraph in the final report, with what you saw'
      ],
      why: 'The client benefits if you report it. Do that once, when the current work is finished, and let him choose. If you ask for more work halfway through or keep bringing it up, it looks like selling. A present costs you evenings nobody asked for.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Unpaid contact after a project to check the result holds, without a pitch.' },
      q: 'Four months after your project the client’s controller sends you a mail. Can you “quickly” extend the savings overview with two production lines? You estimate it is four days of work. What do you do?',
      options: [
        'Do the work in a few evenings, as thanks for the project',
        'Call for half an hour with tips, and offer the rest as a job',
        'Send a quote for four days of work the same day',
        'Explain that the project is closed and that you no longer help'
      ],
      answer: 'Call for half an hour with tips, and offer the rest as a job',
      why: 'Half an hour of help costs little, and you hear what she really needs. That may be only a small part. That is why a quote on the same day is too early. Four free days teach her that your time costs nothing, and then the next question will come the same way.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The days a client pays for, usually 120–140 a year for an independent.' },
      q: 'You work for yourself and want to reach €175,000 in sales this year. You charge €1,400 a day. You have 210 working days, but 40% goes into finding clients and administration. Will that work?',
      options: [
        'Yes, easily: you must sell 125 days and you have 210',
        'No: you can sell just 84 days, and that is not enough',
        'No: you must sell 175 days, and you do not have that many',
        'Yes, just: you must sell 125 days and you have 126'
      ],
      answer: 'Yes, just: you must sell 125 days and you have 126',
      why: '€175,000 divided by €1,400 is 125 days. Of your 210 days you can sell 60%, so 126. It fits, but one week of flu and you will not make it. So your plan needs a higher rate or a lower target.'
    },
    {
      id: 'b34',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'A one-page story of a project with numbers before and after, used with permission.' },
      q: 'You want to say something on your website about a project in a warehouse. The client is fine with that. Which text convinces a new client most?',
      options: [
        '“From 4.8 to 3.1 minutes per order. The director: ‘And it has stayed that way.’”',
        '“In one year we ran 14 workshops and wrote 35 recommendations.”',
        '“Costs fell sharply and management was very satisfied with us.”',
        '“An order in this warehouse now takes 3.1 minutes, the fastest in the group.”'
      ],
      answer: '“From 4.8 to 3.1 minutes per order. The director: ‘And it has stayed that way.’”',
      why: 'A new client wants to see what changed. For that he needs the number before and after, and preferably a sentence from the client. Just 3.1 minutes says little: perhaps it was already 3.2. Workshops and recommendations show that you were busy, not that it helped.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The share of your proposals that turn into work, such as one in three.' },
      q: 'You want to start a new project every month. There are three months between a proposal and the start, and you win one in four proposals on average. Four are out now. What do you do?',
      options: [
        'Focus on your work, because enough is out for four months',
        'Wait for the four answers and write new proposals after that',
        'Write new proposals now, because these four will bring you one',
        'Raise your price, so that one project also pays for the empty months'
      ],
      answer: 'Write new proposals now, because these four will bring you one',
      why: 'Of four proposals you win one on average. That is work for one month, not four. Because there are three months in between, you only notice the gap when it is too late to do anything about it. Waiting makes it bigger, and with a higher price you win even fewer.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'A claim about a problem that people could disagree with.' },
      kind: 'all',
      q: 'You write articles so that clients see how you think. That works best with a point of view: something a reader can also disagree with. Which titles are a point of view? Select all that apply.',
      lintOk: 'a title that sounds like an opinion and that nobody can disagree with, which is the mistake the lesson warns about',
      options: [
        '“Waiting times drop faster if the ward plans the discharge itself”',
        '“Why process improvement now matters more than ever”',
        '“Five warehouse trends you need to know in 2027”',
        '“Most safety stock comes from our own forecast, not from customers”',
        '“What we learned from twenty years of improvement projects”',
        '“Stop using average lead time: it hides your worst orders”'
      ],
      answers: [
        '“Waiting times drop faster if the ward plans the discharge itself”',
        '“Most safety stock comes from our own forecast, not from customers”',
        '“Stop using average lead time: it hides your worst orders”'
      ],
      why: 'You can have an argument about who plans the discharge, where stock comes from and whether an average is useful. Then a client knows what you stand for. “More than ever” sounds like an opinion, but nobody contradicts it.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'built on your own anonymised cases and budgeted as time' },
      kind: 'all',
      q: 'You are writing an article about a project at a regional bus company. The client does not want to be recognised, so you leave out the name. Which details do you leave out too? Select all that apply.',
      lintOk: 'the cause feels like the most private detail, but it points to nobody; the break rosters belong to the case',
      options: [
        'That it is the only bus company in the province with an electric depot',
        'That the buses left late a third less often',
        'In which town the depot is',
        'That the delay came from the way breaks were planned',
        'That it runs 143 buses and when the depot opened'
      ],
      answers: [
        'That it is the only bus company in the province with an electric depot',
        'In which town the depot is',
        'That it runs 143 buses and when the depot opened'
      ],
      why: 'Someone can look up the only electric depot, the town and the exact number of buses, and then he knows who it is. That breaks were badly planned feels painful, but it could be any bus company. Without that cause your reader learns nothing either. Let the client read the text beforehand.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Simply publishing all you know, because clients will still hire you to apply it.' },
      q: 'A possible client says: “Why would I pay you? The model you use for your assessment is free in your article.” You want to stay honest and you would like the job. What is the best answer?',
      options: [
        '“You’re right. I’ll take the model out of the article.”',
        '“That is a simple version. Clients get the full one.”',
        '“The article is advertising. My best methods are not in it.”',
        '“The model is easy. The real work is in your figures and people.”'
      ],
      answer: '“The model is easy. The real work is in your figures and people.”',
      why: 'He may use the model for free. But then he still has to find the right figures and get his people on board, and that is what he pays you for. If you say the real model is secret, you make your own article less believable.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Known, repeatable problems where the client buys efficiency (Maister).' },
      kind: 'match',
      q: 'Three clients are looking for an adviser. What should your proposal show each client above all?',
      pairs: [
        [
          '“New rules are coming that no company has applied yet.”',
          'How you think about a problem without an example'
        ],
        [ '“We are moving the factory and don’t want to make beginners’ mistakes.”', 'That you have done this a few times before' ],
        [ '“We have the stock in our 80 stores checked once a year.”', 'That you work fast and cheaply with a fixed approach' ]
      ],
      why: 'For a new problem a client buys thinking. For a move he buys experience. For a check that is the same year after year he buys a fixed way of working, and then price counts heavily. What is new at first becomes routine later, and then the price drops.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'The share of your revenue that comes from your biggest client.' },
      q: 'You work for yourself. Of your €210,000 in sales, €84,000 comes from your biggest client and €60,000 from the second. A rule of thumb says: at most a third of your sales from one client. What do you do?',
      options: [
        'Leave it, because no client pays more than half',
        'Work less for both clients, because together they are 69%',
        'Raise your price for the biggest client, now that he needs you',
        'Look for work elsewhere, because your biggest client is 40%'
      ],
      answer: 'Look for work elsewhere, because your biggest client is 40%',
      why: '€84,000 out of €210,000 is 40%, so more than a third. If that client leaves, you lose almost half your income. That also makes it harder to contradict him. The second client stays below a third. A higher price makes you even more dependent.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Ask early how the choice will be made, and by whom.' },
      kind: 'mc',
      q: 'The purchasing department of a hospital asks three firms for a proposal: three pages at most, with a price table. What do you do before writing to improve your chances?',
      options: [
        'Ask what day rate the two other firms charge',
        'Ask who will judge and what those people look at',
        'Work out how your whole method fits on three pages',
        'Offer a discount now, so that purchasing finds you sharp'
      ],
      answer: 'Ask who will judge and what those people look at',
      why: 'You cannot tell everything in three pages. If you know who chooses and on what, you write only that down. Perhaps price counts less than you think, and then a discount is wasted money. What others charge says nothing about what the hospital finds important.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'A situation where your own gain could bend the advice you give.' },
      q: 'A client asks whether he should renew his contract with an IT supplier. Your own firm also does paid work for that supplier. The client does not know that. What do you do?',
      options: [
        'Advise on the figures, because that other work is separate',
        'Advise against renewal, so that nobody can call you biased',
        'Report it in writing first and then give your advice',
        'Refuse the question, because the client cannot trust you now'
      ],
      answer: 'Report it in writing first and then give your advice',
      why: 'If the client hears it later from someone else, he no longer believes your advice, even if it was right. If you report it beforehand, he can take it into account himself. Advising against it to look honest is biased advice too. Refusing only fits if you really cannot judge fairly.'
    }
  ],
};
