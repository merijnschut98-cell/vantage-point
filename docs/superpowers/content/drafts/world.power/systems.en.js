// world.power (EN), topic systems: Forms of government and elections. Four levels as micro lessons. Draft; sources in README-systems.md.
export default {
  lessons: [
    {
      id: 'world.power.regimes',
      gist: 'For any country, ask who holds power, whether voters can remove them and who checks them in between.',
      title: 'Who holds power, and who checks it',
      pre: [
        {
          q: 'Have a guess: in which of these countries do voters not choose the head of state?',
          hint: 'Mind the difference between a king and a president.',
          options: ['The Netherlands', 'France', 'The United States', 'The Netherlands and the United States'],
          answer: 'The Netherlands',
          why: 'The Dutch head of state is the King, and you become King by birth. The French elect their president directly, Americans through electors.',
        },
      ],
      parts: [
        {
          id: 'democracy',
          title: 'Voting them out',
          teach: [
            'In a democracy people can vote those in power out, and the loser gives up power.\n\nThat takes more than a ballot box. Elections are free and keep coming, the people elected really hold power, and you may speak your mind, start a party and follow a free press. Without those rights there is little to choose.',
          ],
          why: ['The threat of being voted out makes those in charge listen. The threat is only real if the other side can win.'],
          simpler: ['Think of a club: members can replace the board at the annual meeting, anyone may stand, and the old board really leaves.'],
          ask: ['r0'],
        },
        {
          id: 'autocracy',
          title: 'Power that stays put',
          teach: [
            'In an autocracy voters cannot remove those in power.\n\nSometimes there are no elections with several parties. Sometimes there are, but the vote is not free enough: the press is under pressure or rival candidates are blocked. Researchers call that an electoral autocracy: people vote, several parties take part, and still power does not simply change hands.',
          ],
          why: ['A ballot box on its own says little. The question is whether the result can really move power.'],
          simpler: ['It is like a tender in which three firms may bid while the winner is already chosen. Taking part is not the same as being able to win.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'trias',
          title: 'Three powers',
          teach: [
            'Montesquieu wrote in 1748 that three powers should keep each other in balance: making laws, governing and judging. If one hand holds all three, whoever writes a law also carries it out.\n\nThe Netherlands spreads power more than it separates it: government and parliament make laws together, and parliament checks the government. A country where rulers are bound by the law too is called a state under the rule of law.',
          ],
          why: ['Voters only get a say every few years. In between someone else must be able to say no, for example a judge.'],
          simpler: ['On a project you do not let the same person design, build and approve. Each step gets its own pair of eyes.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'head',
          title: 'Head of state and of government',
          teach: [
            'The head of state represents the country. The head of government leads the daily running of it.\n\nIn a monarchy the head of state is a king or queen by birth, in a republic usually a president. The Netherlands is a constitutional monarchy: the King’s powers are set out in the constitution and are very limited. The ministers carry the responsibility.',
          ],
          why: ['Who represents a country is not always who decides. So with a news item it pays to ask which of the two someone is.'],
          simpler: ['A club can have an honorary president who cuts ribbons and gives speeches, and next to that a board that decides and does the work.'],
          ask: ['r4', 'c2'],
        },
        {
          id: 'president',
          title: 'Three designs',
          teach: [
            'In the United States the president is not chosen by parliament. He is head of state and also runs the government himself.\n\nIn Germany parliament elects the federal chancellor, who leads the government. The federal president is head of state, with little political power. The United Kingdom has a king without a political role and a prime minister who leads the government.',
            'France mixes the two. Voters elect the president directly, for five years. He appoints the prime minister. That prime minister leads the government, and the government answers to parliament.\n\nThat is why a French president and a Dutch prime minister have very different jobs, even when they sit at the same table.',
          ],
          why: ['The difference lies in whom the head of government depends on: the voters, parliament, or both.', 'A mixed design splits power between two people. Who is stronger then also depends on who holds the majority in parliament.'],
          simpler: ['For any country ask two things: who picks the boss of the daily running, and who can send that person home again?', 'Picture a club with a chair elected by all members and a director who runs the departments. Then two people hold authority.'],
          example: {
            kind: 'worked',
            text: 'Your housemate asks: “Why does Germany have a president and a chancellor?”\n\nStep 1: who is head of state? The federal president.\nStep 2: who leads the government? The federal chancellor.\nStep 3: whom does the chancellor depend on? Parliament, which elects him.\n\nYou say: “The president represents the country, the chancellor runs it.”',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What you hear: “They vote there, so it is a democracy.” Ask: can the result really move power?',
      recall: [
        {
          q: 'A country holds a vote every four years. Last year the government lost, but it refuses to leave and keeps on governing. What is mainly missing for this to be a democracy?',
          hint: 'What should happen after the result?',
          options: ['That the loser hands over power after the vote', 'That people vote more often than once in four years', 'That a head of state stands above the parties', 'That parliament may choose the premier separately'],
          answer: 'That the loser hands over power after the vote',
          why: 'Voting only matters if the result moves power. Voting more often does not help if the loser stays anyway.',
        },
        {
          q: 'In a country people vote every five years, with several parties. The government decides what television says and shuts out its strongest rival. What would you call this country?',
          hint: 'There are elections. Can they move power?',
          options: ['A democracy, because several parties take part', 'A democracy, because people vote regularly', 'An autocracy, because the vote cannot move power', 'An autocracy, because the country has no king or president'],
          answer: 'An autocracy, because the vote cannot move power',
          why: 'The television and the rival mean the vote is not free. Researchers call this an electoral autocracy. A king or president has nothing to do with it.',
        },
        {
          q: 'A judge rules a government decision invalid. The government then wants to replace that judge with a supporter. Which idea of Montesquieu is squeezed here?',
          hint: 'Which two powers run into each other here?',
          options: ['That those who make laws are elected by voters', 'That those who govern do not help write laws', 'That those who lead the country must step down in time', 'That those who judge stand apart from those who govern'],
          answer: 'That those who judge stand apart from those who govern',
          why: 'If the government picks the judge it likes, nobody checks it. Helping to write laws is something the Dutch government does too, so that is not the point.',
        },
        {
          q: 'A foreign colleague says: “In the Netherlands parliament makes the laws and the government only carries them out, as Montesquieu meant.” What do you answer?',
          hint: 'Who is at the table for a Dutch bill?',
          options: ['Not quite: the government helps make the laws', 'Not quite: a judge approves laws in advance', 'Right: the three powers are strictly separated here', 'Right: the government may carry out what is decided'],
          answer: 'Not quite: the government helps make the laws',
          why: 'In the Netherlands government and parliament make laws together. That is why people speak of spreading power. A judge does not approve laws in advance.',
        },
        {
          q: 'On the news the German federal president receives a guest, and later the federal chancellor defends a bill. Your housemate asks which of the two leads the government. What do you say?',
          hint: 'Which of the two does parliament elect to govern?',
          options: ['The president, because as head of state he is in charge', 'The chancellor, because parliament elected him to govern', 'Both, because they govern together as equals', 'The president, because he sets policy and ministers carry it out'],
          answer: 'The chancellor, because parliament elected him to govern',
          why: 'The federal president is head of state and has little political power. The chancellor leads the government and depends on parliament.',
        },
        {
          q: 'In a country voters elect a parliament and a president separately. Parliament did not choose the president, who runs the government himself. Which country does this most resemble?',
          hint: 'Where is the president also the boss of the government?',
          options: ['Germany, with a chancellor chosen by parliament', 'The Netherlands, with ministers who answer to parliament', 'The United States, with a president who governs himself', 'The United Kingdom, with a premier under a king'],
          answer: 'The United States, with a president who governs himself',
          why: 'In the United States the president is head of state and leader of the government. In the other three a prime minister or chancellor leads the government.',
        },
      ],
      practice: [
        {
          q: 'You are preparing a short talk on four countries. Match each country to how its head of government gets the job.',
          kind: 'match',
          hint: 'Start with the country where the president governs himself.',
          pairs: [
            ['United States', 'The president governs, apart from parliament'],
            ['Germany', 'Parliament elects the chancellor'],
            ['France', 'An elected president appoints the premier'],
            ['The Netherlands', 'A cabinet rests on parliament, under a king'],
          ],
          why: 'The difference lies in whom the head of government depends on: the voters, parliament, or a mix of the two.',
        },
        {
          q: 'A friend wants to know how to keep democracy and form of government apart. Which sentences can you safely tell him? Choose all the correct answers.',
          kind: 'all',
          hint: 'A king or president tells you something other than whether voters can remove those in power.',
          options: ['A monarchy can be a democracy', 'A republic can be an autocracy', 'Without a free press a vote says less', 'Where people vote, power is free to change hands', 'A president has more power than a premier'],
          answers: ['A monarchy can be a democracy', 'A republic can be an autocracy', 'Without a free press a vote says less'],
          why: 'Monarchy or republic is about the head of state, not about freedom. A ballot box is not enough, and how much power a president has differs per country.',
        },
        {
          q: 'In Germany the federal chancellor leads the government and the federal president is head of state. Which term fits the chancellor’s job?',
          kind: 'gap',
          hint: 'It is about the daily running of the country, not about representing it.',
          text: 'The chancellor is the head of ___.',
          accept: ['government'],
          choices: ['government', 'state', 'parliament', 'the courts'],
          why: 'The head of government leads the daily running. The head of state represents the country, and in Germany that is the federal president.',
        },
      ],
      situation: {
        scene: 'A housemate is watching foreign news and says: “People simply vote in that country, so it is a democracy, just like here.” You know nothing else about the country.',
        ask: 'What do you ask back, in three sentences?',
        model: 'Can the other side really win, and may the press write freely about the government? Does the loser give up power after the result? And who can stop the government between two elections, for example a judge?',
        rubric: ['Asks whether the result can really move power', 'Mentions a free press or free rival candidates', 'Asks who checks those in power in between'],
      },
      sayIt: 'Can voters remove them, and who can stop them between two elections?',
      terms: [
        { term: 'Democracy', def: 'Government in which voters can freely vote those in power out.' },
        { term: 'Autocracy', def: 'Government in which voters cannot vote those in power out.' },
        { term: 'Rule of law', def: 'Those in power are bound by the law too.' },
        { term: 'Head of state', def: 'The person who represents the country, such as a king or president.' },
        { term: 'Head of government', def: 'The person who leads the daily running, such as a premier or chancellor.' },
        { term: 'Constitutional monarchy', def: 'A kingdom in which the constitution limits the monarch’s power.' },
      ],
    },
  ],
};
