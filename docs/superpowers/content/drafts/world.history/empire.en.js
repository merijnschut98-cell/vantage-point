// world.history (EN), topic empire: Empires and their end. Four levels as micro lessons. Draft; sources in README-empire.md.
export default {
  lessons: [
    {
      id: 'world.history.colony',
      gist: 'The Netherlands traded and governed overseas, in Asia and around the Atlantic, and held people in slavery there.',
      title: 'What a colonial empire was',
      noModel: 'Two world maps as a picture are enough; there is no model or framework for a separate card.',
      pre: [
        {
          q: 'In the seventeenth century the Netherlands had forts and colonies, areas it governed itself, all over the world. In one of these four countries that was not so. In which country?',
          hint: 'For each country, ask who made the decisions about the Dutch there.',
          options: ['In Sri Lanka, south of India', 'In Brazil, in South America', 'In Japan, in the east of Asia', 'In the north of the Americas'],
          answer: 'In Japan, in the east of Asia',
          why: 'In Japan the Dutch were only allowed to trade, from 1641, from the small island of Deshima, and the Japanese government decided. In Sri Lanka they built forts, and in Brazil and North America (New Netherland) they had a colony.',
        },
      ],
      parts: [
        {
          id: 'empire',
          title: 'Colony and empire',
          teach: [
            'A colony is an area that another country, or a company from that country, governs from far away. The people who live there do not decide for themselves. An empire is a state with all the areas it controls. Around 1914 the Dutch East Indies was a colony of the Netherlands, and India of Britain.\n\nA trading post is something else: you may buy and sell there, but the ruler of the country decides.',
          ],
          why: ['Whoever trades needs permission. Whoever governs gives permission. That difference settles who was in charge.'],
          simpler: ['At a trading post you are a guest and can be sent away. In a colony you have the say, and the people who live there do not.'],
          example: {
            kind: 'worked',
            text: 'Fort Elmina, in today’s Ghana, belonged to the Dutch. There they exchanged people for textiles, metal and weapons. Those people had been kidnapped or taken prisoner in wars by the Ashanti kingdom.\n\nThe Dutch governed the fort themselves. For the trade they also needed a kingdom outside it. Being in charge of one place and trading with another go together.',
          },
          ask: ['r0'],
        },
        {
          id: 'dutch',
          title: 'The VOC and the WIC',
          teach: [
            'In 1602 the VOC, a trading company for Asia, began. It was allowed to make treaties, wage war and govern areas on behalf of the Dutch Republic. In 1619 governor-general Jan Pieterszoon Coen conquered the town that became Batavia. In 1621 came the WIC, for the area around the Atlantic.\n\nIt was about money, and violence was part of it.',
            'The Banda Islands, in the Moluccas, supplied nutmeg. In 1621 the inhabitants resisted the VOC. Coen had almost the whole population massacred and the survivors enslaved. Of the 15,000 Bandanese, fewer than a thousand remained on one of the islands (Canon of the Netherlands).',
          ],
          why: ['A company with soldiers and its own government is more than a shop. That explains how a trading company could build an island empire.', 'The VOC wanted to be the only buyer of nutmeg. Whoever did not accept that met violence.'],
          simpler: ['The VOC sold goods, but it also had its own soldiers and ships, and it could govern areas. So it was a company, an army and a government at once.', 'The people of the Banda Islands wanted to sell their nutmeg to others too. That is why the VOC used mass violence and killed almost everyone.'],
          ask: ['r1', 'r2', 'c2'],
        },
        {
          id: 'trade',
          title: 'The slave trade across the ocean',
          teach: [
            'European traders shipped about 12.5 million people from Africa to the Americas; about 10.7 million arrived alive. Dutch ships carried half a million or more, about one in twenty. For a short time the Republic was the largest slave trader in the world (Canon).\n\nThe ships took sugar, coffee and tobacco back to Europe.',
          ],
          why: ['A small share of a very large trade is still half a million people. So always read the number as well.'],
          simpler: ['Ships sailed to Africa with goods, to the Americas with people and back with sugar. The Dutch took a large part in this.'],
          ask: ['r3'],
        },
        {
          id: 'east',
          title: 'In Asia too',
          teach: [
            'Slavery was not only an Atlantic matter. In Asia too the Dutch traded hundreds of thousands of people (Canon of the Netherlands). They worked on plantations, in mines and in households.',
          ],
          why: ['Whoever only thinks of Suriname misses a large part of the story. In Asia the VOC was the trader.'],
          simpler: ['On the other side of the world the Dutch also held and sold people. Whoever only thinks of the Americas misses that part of the history.'],
          ask: ['r4', 'c1'],
        },
        {
          id: 'end',
          title: 'The end',
          teach: [
            'Enslaved people resisted again and again. In 1795 Tula led an uprising for freedom on Curaçao. The colonial government crushed it; Tula and his fellow fighters were tortured and killed.\n\nIn 1860 a law against slavery applied in the Dutch East Indies, though in parts it went on until around 1910. On 1 July 1863 the Netherlands abolished it in Suriname and on the Caribbean islands.',
          ],
          why: ['Freedom was not only something handed down from above. People fought for it themselves, long before the laws.'],
          simpler: ['People who were forced to work resisted, sometimes at the risk of their lives. Only later did the law change, and it did not happen everywhere at the same moment.'],
          ask: ['r5', 'r6', 'c0'],
        },
        {
          id: 'words',
          title: 'The words',
          teach: [
            '“Enslaved person” says that others made someone a slave, not that the person was born that way or that it is part of who they are. The Dutch Canon uses that word; Statistics Netherlands still wrote “slaves” in 2013. This app says “enslaved people”.\n\nEvery year on 1 July there is Keti Koti, Surinamese for “broken chains”: commemorating and celebrating abolition.',
          ],
          why: ['A word chooses what you see: a kind of human being, or something people did to a person.'],
          simpler: ['With this word you say that something was done to a person. That keeps the attention on those who did it, and not only on those it happened to.'],
          ask: ['r7'],
        },
      ],
      said: 'What you hear: “The Netherlands was a trading nation, not an empire.” Ask: where did it trade, and where did it govern?',
      recall: [
        {
          q: 'A company from country A buys and sells in a port of country B. The ruler of B can send the company away at any moment. What is this port to the company?',
          hint: 'Ask who decides whether it may stay.',
          options: ['A colony, as people from country A work there', 'A trading post, as the ruler of B decides', 'An empire, as A and B share the port', 'A colony, as money is made there'],
          answer: 'A trading post, as the ruler of B decides',
          why: 'A trading post is a place where you may trade with the permission of the country itself. A colony is governed from outside. Profit or staff say nothing about who is in charge.',
        },
        {
          q: 'The VOC was a trading company for Asia. What was it allowed to do on behalf of the Republic that an ordinary company today is not?',
          hint: 'Think of what only a state does.',
          options: ['Wage war and govern areas it conquered', 'Buy goods cheaply and sell them dearly', 'Take on people from other countries', 'Build ships and rent its own warehouses'],
          answer: 'Wage war and govern areas it conquered',
          why: 'The VOC received rights that normally belong to a state: making treaties, waging war and governing areas. That is why a company with soldiers and officials could build an empire. Any company buys, sells and hires people.',
        },
        {
          q: 'In 1621 Jan Pieterszoon Coen of the VOC had almost all inhabitants of the Banda Islands massacred. What did the VOC want?',
          hint: 'What grew on those islands?',
          options: ['To get sugar for the plantations in Suriname', 'To be the only buyer of the islands’ nutmeg', 'To get a port for ships on the way to Japan', 'To recruit inhabitants for the army in Europe'],
          answer: 'To be the only buyer of the islands’ nutmeg',
          why: 'Nutmeg was expensive and grew only on Banda. The inhabitants wanted to sell to others too. The VOC answered with mass violence and then had others grow the nutmeg under force. That was a choice of the VOC and its leaders.',
        },
        {
          q: 'Dutch ships carried enslaved people from Africa to the Americas. What did those ships mainly take back to Europe?',
          hint: 'What grew on the plantations?',
          options: ['Nutmeg and cloves from the islands', 'Textiles and weapons to sell in Europe', 'Sugar, coffee and tobacco from plantations', 'Silver and silk from ports in Japan'],
          answer: 'Sugar, coffee and tobacco from plantations',
          why: 'The route had three sides: goods to Africa, people to the Americas and plantation products back. Textiles and weapons went to Africa, and spices came from Asia. That is how Europe earned from the work of enslaved people.',
        },
        {
          q: 'A colleague says: “Slavery was an Atlantic matter, of sugar and plantations in America.” What do you add?',
          hint: 'Where did the VOC work?',
          options: ['In the Netherlands itself there were such sugar plantations too', 'In Asia too the Dutch traded hundreds of thousands', 'In Asia it began after Suriname had abolished it', 'In Asia those people mostly went on to Suriname'],
          answer: 'In Asia too the Dutch traded hundreds of thousands',
          why: 'In Asia too the Dutch traded hundreds of thousands of people. They worked on plantations, in mines and in households. The Asian trade was a system of its own, beside the Atlantic one.',
        },
        {
          q: 'An acquaintance says: “In 1863 the Netherlands abolished slavery in all its territories.” What is wrong with that?',
          hint: 'Which law applied where?',
          options: ['The law of 1863 was for the Indies, not for Suriname', 'The Netherlands did not abolish slavery until after 1945', 'The Indies had their own law, slow to take effect', 'The law of 1863 was passed but not carried out'],
          answer: 'The Indies had their own law, slow to take effect',
          why: 'The law of 1863 covered Suriname and the Caribbean islands. The Dutch East Indies had a law of 1860, but in parts of it slavery went on until around 1910. One year does not cover the whole story.',
        },
        {
          q: 'Someone says: “Dutch politicians thought of freedom and handed it over.” Which fact about 1795 does not fit that?',
          hint: 'Who was acting long before the laws?',
          options: ['On Curaçao Tula then led an uprising for freedom', 'In The Hague an MP then proposed freedom', 'In Suriname the governor then freed everyone', 'In the Indies the VOC then banned the trade in people'],
          answer: 'On Curaçao Tula then led an uprising for freedom',
          why: 'Enslaved people fought for their own freedom, Tula and his fellow fighters among them. The colonial government crushed the uprising. The law came only 68 years later: freedom was not just given, it was also fought for.',
        },
        {
          q: 'A museum does not write “slaves” but “enslaved people”. A visitor asks why. What do you explain?',
          hint: 'What does each word say about who did something?',
          options: ['The word shows that others did this to them', 'The word is shorter and so easier to read', 'The word is meant for people who worked in Asia', 'The word is required since the law of 1863'],
          answer: 'The word shows that others did this to them',
          why: '“Slave” sounds like something a person is. “Enslaved person” says that others did this to that person. The Dutch Canon and this app use it. Older texts, such as one by Statistics Netherlands in 2013, still say “slaves”.',
        },
      ],
      practice: [
        {
          q: 'Put these events in Dutch overseas history in order, earliest first.',
          kind: 'order',
          hint: 'More than 250 years lie between the first and the last line.',
          items: ['The VOC starts trading with Asia', 'Tula leads an uprising on Curaçao', 'A law abolishes slavery in the Dutch East Indies', 'A law abolishes slavery in Suriname'],
          why: 'The VOC began in 1602, Tula’s uprising was in 1795, the law for the Indies came in 1860 and the one for Suriname and the islands in 1863. So the resistance came before the laws.',
        },
        {
          q: 'A friend asks what is true about the Netherlands and slavery. Which sentences are right? Select all that apply.',
          kind: 'all',
          hint: 'Think of both sides of the world, and of what people did themselves.',
          options: ['There was slavery in the Americas, not in Asia', 'Dutch ships took people to the Americas', 'In Asia too the Dutch traded people', 'In the Indies slavery ended in 1863', 'Enslaved people resisted themselves'],
          answers: ['Dutch ships took people to the Americas', 'In Asia too the Dutch traded people', 'Enslaved people resisted themselves'],
          why: 'The Netherlands took part in slavery in Asia and in the Atlantic, and people resisted. In the Indies it did not end in 1863: a law of 1860 applied there, and in parts it went on until around 1910.',
        },
        {
          q: 'Match each place to what the Dutch did there.',
          kind: 'match',
          hint: 'For each place: trading, governing, buying people or making them work?',
          pairs: [
            ['Deshima, near Nagasaki', 'Trading with Japan’s permission'],
            ['Batavia, on Java', 'Running the VOC’s rule in Asia'],
            ['Fort Elmina, on the West African coast', 'Buying people for the crossing'],
            ['The plantations in Suriname', 'Making enslaved people work'],
          ],
          why: 'At Deshima they were guests, in Batavia and Suriname they were in charge, and Elmina was a fort where people were bought. The difference between trading and governing lies in who decides.',
        },
      ],
      situation: {
        scene: 'On 1 July a colleague has the day off. In the canteen someone asks why, and someone else says: “That’s something in Suriname, isn’t it?”',
        ask: 'What do you say, in three sentences?',
        model: 'Today is Keti Koti, the day that commemorates and celebrates the abolition of slavery in Suriname and on the Caribbean islands in 1863. The Netherlands traded and held people in slavery for a long time, in Asia too. Many families here carry that past with them.',
        rubric: ['Names Keti Koti and what is commemorated', 'Says that the Netherlands itself took part', 'Talks about people, not about “something far away”'],
      },
      sayIt: 'Was this trading or governing, and who decided there?',
      terms: [
        { term: 'Trading post', def: 'A place where you may buy and sell while the country itself stays in charge.' },
        { term: 'Enslaved person', def: 'Someone made a slave by others and forced to work.' },
        { term: 'Plantation', def: 'A large farm that grows one or a few crops for sale.' },
        { term: 'Keti Koti', def: 'The commemoration and celebration of the abolition of slavery on 1 July.' },
      ],
    },
  ],
};
