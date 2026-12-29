// world.power (EN), topic netherlands: Governing the Netherlands. Four levels as micro lessons. Draft; sources in README-netherlands.md.
export default {
  lessons: [
    {
      id: 'world.power.hague',
      gist: 'You elect the Tweede Kamer, not the cabinet, and the cabinet needs support in that house.',
      title: 'Who decides in The Hague',
      pre: [
        {
          q: 'Have a guess: roughly how many votes did a party need in 2023 for one seat in the Tweede Kamer, the Dutch lower house?',
          hint: 'Just over ten million people voted, and the house has 150 seats.',
          options: ['About 7,000', 'About 70,000', 'About 700,000', 'About 7 million'],
          answer: 'About 70,000',
          why: 'In 2023 just over 10.4 million valid votes were cast. Divided over 150 seats, that is about 70,000 votes per seat.',
        },
      ],
      parts: [
        {
          id: 'chamber',
          title: 'The Tweede Kamer',
          teach: [
            'The Tweede Kamer, the lower house, has 150 elected members. Together with the Eerste Kamer, the Senate, it forms parliament.\n\nIt has two main jobs. It makes laws together with the government, and it checks that the government does its work properly. When you see a debate on the news, it is usually one of those two.',
          ],
          why: ['This way, the people who carry out the work are not the only ones judging it. Ministers carry it out, and the house watches and can steer.'],
          simpler: ['Think of a supervisory board that also helps write the rules. It does not do the daily work, but it may ask questions about it.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'cabinet',
          title: 'Cabinet and government',
          teach: [
            'The cabinet is made up of the ministers and state secretaries (junior ministers). Nobody votes for it directly: you vote for members of the house.\n\nThe government is the King together with the ministers. The King has very little power of his own. The constitution says he cannot be held to account and the ministers are responsible. So a minister answers the questions, not the King.',
          ],
          why: ['Someone always has to be able to explain things to the house. So the ministers carry the responsibility, also for what the King signs.'],
          simpler: ['It is like a company with an honorary chair. He signs the papers, but the directors explain the choices and take the questions from the meeting.'],
          ask: ['r1', 'r5'],
        },
        {
          id: 'coalition',
          title: 'Governing together',
          teach: [
            'A cabinet needs support in the house. So after an election, parties negotiate a coalition, usually with a majority: 76 of the 150 seats.\n\nSince 1945 no cabinet has been made up of one party only. There can also be a minority cabinet, which has to win support plan by plan. At the table someone says: “They won, so they govern.” It is not that simple.',
          ],
          why: ['Without enough support in the house a cabinet can do little: every law has to pass it. Winning is not yet the same as governing.'],
          simpler: ['Imagine five teams that must approve a rebuild. The biggest team cannot decide on its own and first has to win over a few of the others.'],
          ask: ['r2'],
        },
        {
          id: 'vote',
          title: 'From vote to seat',
          teach: [
            'Dutch nationals of 18 and over can vote, normally every four years. You pick one person on a list.\n\nSeats follow votes closely. You divide all valid votes by 150, and that number is called the kiesdeler, the quota. Each time a party reaches it, it gets a seat. Seats left over are shared out by a separate rule.\n\nThe next regular election is on 15 May 2030, unless a cabinet falls sooner.',
          ],
          why: ['This way the house roughly mirrors the votes. A party with twice as many votes gets about twice as many seats.'],
          simpler: ['Picture a pie cut into 150 equal slices. Each party gets more slices the more votes it received, roughly in the same proportion.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'words',
          title: 'Who is meant?',
          teach: [
            '“The Hague” can mean anything. In short:\n\nCabinet: the ministers and state secretaries. Government: the King and the ministers. Coalition: the parties governing together. Opposition: the parties in the house that are not in it. Caretaker (demissionair): a cabinet that has asked to resign and carries on for a while.',
          ],
          why: ['Once you know the difference, a headline tells you at once who did something: the ministers, the house or a party.'],
          simpler: ['Think of a project: client, delivery team, steering group and the departments outside it. Each word points to different people, and you do not want to mix them up.'],
          example: {
            kind: 'worked',
            text: 'On Monday over coffee the plant manager says: “The government voted that law down yesterday.”\n\nStep 1: who votes on a law? The house, not the government.\nStep 2: what does that mean here? A majority in the house was against.\nStep 3: what do you say? “It was the house that voted against it. Which house was it?” Then you also know whether there is still anything to be done.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear: “The Hague has decided.” Ask who: the house or the cabinet.',
      recall: [
        {
          q: 'The news says the Tweede Kamer, the Dutch lower house, is debating grid congestion. A new colleague asks what that house does besides making laws. What do you answer?',
          hint: 'Which second job does the house have next to legislating?',
          options: ['It appoints the ministers after an election', 'It checks the work of the government', 'It directs the ministers in their daily work', 'It signs laws together with the King'],
          answer: 'It checks the work of the government',
          why: 'The house makes laws with the government and checks whether it does its work properly. Ministers run the ministries, and the King and a minister sign the law.',
        },
        {
          q: 'A colleague says at the coffee table: “At the election I vote for the minister I want.” What do you explain?',
          hint: 'What do the names on the ballot stand for?',
          options: ['Ministers follow from the party with most votes', 'Ministers are at the top of the list of candidates', 'You elect MPs, and the cabinet is formed only later', 'The Senate appoints the ministers after the vote'],
          answer: 'You elect MPs, and the cabinet is formed only later',
          why: 'The cabinet is not elected. After the vote, parties negotiate a coalition, and a cabinet comes out of that. Your vote decides who sits in the house.',
        },
        {
          q: 'After an election the largest party has 40 of the 150 seats. A colleague says: “So that party governs now.” How do you respond?',
          hint: 'Work out what it takes to get enough support in the house.',
          options: ['Not yet, a cabinet first needs support in the house', 'Yes, no other party has as many seats as this one', 'Not yet, the Senate has to check the result first', 'Yes, it may decide alone until the next election'],
          answer: 'Not yet, a cabinet first needs support in the house',
          why: 'With 40 seats there is no majority of 76. Parties first negotiate a coalition or support plan by plan. The largest party does not automatically end up in the cabinet.',
        },
        {
          q: 'In an election party A gets about twice as many valid votes as party B. Both get enough for a seat. What do you expect?',
          hint: 'How are 150 seats shared out over votes, using the quota?',
          options: ['Party A also takes the seats B would have had', 'Party A and B get about the same number of seats', 'Party A gets about four times as many seats', 'Party A gets about twice as many seats'],
          answer: 'Party A gets about twice as many seats',
          why: 'Seats follow votes: the more often a party reaches the quota, the more seats. The largest party gets no bonus.',
        },
        {
          q: 'A headline reads: “Coalition divided over new tax plan.” A colleague asks who is in that coalition. What do you say?',
          hint: 'Think of who made agreements after the election.',
          options: ['The parties that hold seats in the house', 'The parties that formed the cabinet together', 'The ministers and state secretaries among them', 'The parties that criticise the cabinet hardest'],
          answer: 'The parties that formed the cabinet together',
          why: 'A coalition is the parties governing together. The parties that are not in it are the opposition, even when they sometimes vote for a plan.',
        },
        {
          q: 'A newspaper writes: “The government wants to change the rules for companies.” A colleague asks who exactly that is. What do you say?',
          hint: 'The word ‘government’ covers more than just the ministers.',
          options: ['The 150 members of the Tweede Kamer together', 'The ministers and their state secretaries', 'The King together with the ministers', 'The parties that support the cabinet'],
          answer: 'The King together with the ministers',
          why: 'In the Netherlands the government is the King with the ministers. The ministers and state secretaries together are the cabinet. The house and the parties are not part of the government.',
        },
      ],
      practice: [
        {
          q: 'Four words from the news. Match each word with its meaning.',
          kind: 'match',
          hint: 'Watch who is and is not in the cabinet.',
          pairs: [
            ['Cabinet', 'Ministers and state secretaries'],
            ['Government', 'The King and the ministers'],
            ['Coalition', 'Parties governing together'],
            ['Opposition', 'Parties in the house not taking part'],
          ],
          why: 'Cabinet and government sound alike but differ: the King belongs to the government, the state secretaries to the cabinet. Coalition and opposition are about parties.',
        },
        {
          q: 'A new colleague asks what you can safely say about the Tweede Kamer. Choose all the correct answers.',
          kind: 'all',
          hint: 'Think of the number of seats, its jobs and who gets elected.',
          options: ['It has 150 elected members', 'It checks the government', 'It makes laws with the government', 'It picks ministers by a vote', 'It consists of ministers'],
          answers: ['It has 150 elected members', 'It checks the government', 'It makes laws with the government'],
          why: 'The house has 150 elected members, checks the government and helps make laws. It does not choose the ministers, and ministers are not members of it.',
        },
        {
          q: 'All valid votes are divided by 150. The result is what a party needs for one full seat. What is this number called in Dutch?',
          kind: 'gap',
          hint: 'The Dutch word itself points to dividing votes.',
          text: 'That number is called the ___.',
          accept: ['kiesdeler'],
          choices: ['kiesdeler', 'coalitie', 'meerderheid', 'restzetel'],
          why: 'The kiesdeler is all valid votes divided by 150. A party that reaches it twice gets two full seats. A restzetel is a seat left over after that.',
        },
      ],
      situation: {
        scene: 'On Monday over coffee, a client’s plant manager says: “The government voted that law down yesterday.”',
        ask: 'How do you correct him kindly, in three sentences?',
        model: 'Just to be precise: the government does not vote a law down, the house does. The government, the King and the ministers, puts proposals forward. Do you happen to know whether it was the lower house or the Senate?',
        rubric: ['Says the house votes on laws', 'Explains who is meant by government', 'Asks which house it was, without putting the other down'],
      },
      sayIt: 'Who decided it: the house or the cabinet?',
      terms: [
        { term: 'Tweede Kamer', def: 'The 150 elected members who make laws with the government and check it.' },
        { term: 'Cabinet', def: 'The ministers and state secretaries.' },
        { term: 'Government', def: 'The King together with the ministers.' },
        { term: 'Coalition', def: 'The parties that govern together.' },
        { term: 'Opposition', def: 'The parties in the house that are not in the coalition.' },
        { term: 'Kiesdeler', def: 'The number of valid votes divided by 150, the price of one seat.' },
      ],
    },
  ],
};
