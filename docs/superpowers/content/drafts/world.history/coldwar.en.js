// world.history (EN), topic coldwar: The Cold War and after. Four levels as micro lessons. Draft; sources in README-coldwar.md.
export default {
  lessons: [
    {
      id: 'world.history.blocs',
      gist: 'After 1945 two blocs faced each other, without the two leaders fighting directly, until it ended quickly between 1989 and 1991.',
      title: 'Two blocs',
      noModel: 'This is about an order of events and a map of Europe; a model adds nothing.',
      pre: [
        {
          q: 'Take a guess: in October 1945, just after the Second World War, the words “cold war” appear in an English article about atomic bombs. Who wrote that article?',
          hint: 'Think of someone who often wrote about power and about states that keep a tight grip on their citizens.',
          options: ['An American general who feared the next war', 'A British prime minister in a speech to parliament', 'George Orwell, the writer of the book Animal Farm', 'A Soviet diplomat in a secret report to Moscow'],
          answer: 'George Orwell, the writer of the book Animal Farm',
          why: 'Orwell wrote about atomic bombs in a British weekly. He feared states that could not be conquered and yet lived in a lasting “cold war” with their neighbours.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two systems',
          teach: [
            'After the Second World War the United States and the Soviet Union stood against each other. Broadly, the US stood for democracy and a free market. The Soviet Union stood for communism: the state runs the economy and much of life. Around each of the two a group of friendly countries formed, a bloc.',
            'By no means every country wanted to choose. These were called the non-aligned countries. In 1955 the Indonesian president Sukarno said at a conference in Bandung that the peoples of Asia and Africa, far more than half of humanity, stood for peace and not for war.',
          ],
          why: ['If you know this was about two ways of living, you see why quarrels about a country far away could run so high.', 'A world of two camps is only part of the story. Many countries had their own interests and wanted to belong to neither.'],
          simpler: ['Picture two clubs with very different house rules. Each club wants members, and keeps an eye on what the other one does.', null],
          ask: ['r0'],
        },
        {
          id: 'wall',
          title: 'A divided Europe',
          teach: [
            'Europe split in two. In the east came communist governments close to the Soviet Union. Germany was split too: the Federal Republic in the west and the GDR in the east. Many East Germans left for the west through West Berlin. In August 1961 the GDR therefore built the Berlin Wall. The closed border right across Europe was called the Iron Curtain.',
          ],
          why: ['The Wall shows how far the split went: a state kept its own people in with concrete.'],
          simpler: ['Think of one street with a fence down the middle. Those on one side can no longer pop over for coffee with family on the other.'],
          ask: ['r1'],
        },
        {
          id: 'asia',
          title: 'In Asia too',
          teach: [
            'In China the communists proclaimed the People’s Republic in 1949. Their opponents withdrew to the island of Taiwan. In June 1950 communist North Korea invaded the south. Troops under the UN flag, mostly American, helped the south; later China fought on the side of the north. In 1953 there came an armistice: the shooting stopped. A peace treaty never came.',
          ],
          why: ['Taiwan and Korea are still in the news. If you know how they became divided, you see why people are so careful about them.'],
          simpler: ['An armistice is like stopping a quarrel without settling it. Everyone is quiet, but nobody has said “it is fine”.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'cold',
          title: 'Why cold',
          teach: [
            'The United States and the Soviet Union never went to war with each other directly. That is why it is called cold. It was not calm: there was hard fighting elsewhere in the world, for example in Korea and Vietnam, and many people died there.',
          ],
          why: ['“Cold” says something about the two biggest players, not about the people in the countries where there was shooting.'],
          simpler: ['Two bosses who never hit each other, but quarrel through their staff: between the bosses it stays cold, on the work floor it does not.'],
          ask: ['r4'],
          example: {
            kind: 'worked',
            text: 'A colleague says: “The Cold War was a quiet time, there was no shooting.”\n\nStep 1: who does “cold” mean? The two leaders of the blocs, the US and the Soviet Union.\nStep 2: did they fight directly? No.\nStep 3: was there fighting anywhere? Yes, in Korea and Vietnam, among other places.\n\nYou say: “Cold means: not between those two themselves. For people in Korea it was very hot.”',
          },
        },
        {
          id: 'end',
          title: 'The quick end',
          teach: [
            'The end came fast. In November 1989 the Berlin Wall fell. In October 1990 the two Germanys became one again. At the end of 1991 the Soviet Union stopped existing: it broke up into separate states, among them Russia and Ukraine.',
          ],
          why: ['The order matters: first the border in Europe opened, and only two years later did the Soviet Union itself disappear.'],
          simpler: ['Think of a tower of blocks: first one at the bottom goes, then the rest slides, and at the end the biggest block lies down too.'],
          ask: ['r5', 'c0'],
        },
        {
          id: 'words',
          title: 'Four words',
          teach: [
            'NATO is the alliance of the west. The Warsaw Pact was the alliance of the Soviet Union and communist countries in Eastern Europe, from 1955 to 1991. The Iron Curtain was the closed border right across Europe. The Eastern Bloc was the Soviet Union and the countries in Eastern Europe that followed it.',
          ],
          why: ['You still hear these words often. If you keep them apart, you know whether someone means an alliance, a border or a group of countries.'],
          simpler: ['NATO and the Warsaw Pact are two clubs with members. The Iron Curtain is the fence between them. Eastern Bloc is the name for the neighbourhood on one side.'],
          ask: ['r6', 'c1', 'c2'],
        },
      ],
      said: 'What you hear: “That is still something from the Eastern Bloc.” Ask: which country, and what do you mean by it?',
      recall: [
        {
          q: 'A country in Asia has just become independent. It wants neither American nor Soviet soldiers on its soil, and wants to belong to neither side. What were such countries called?',
          hint: 'Think of the countries that did not want to choose.',
          options: ['Non-aligned countries', 'Countries of the Eastern Bloc', 'Allies within NATO', 'Members of the Warsaw Pact'],
          answer: 'Non-aligned countries',
          why: 'Non-aligned countries did not want to belong to either of the two blocs. The Eastern Bloc and the Warsaw Pact went with the Soviet Union, NATO with the west.',
        },
        {
          q: 'In 1961 the government of East Germany (the GDR) built a wall around West Berlin, the western part of the city. Why did it mainly do that?',
          hint: 'Think about who was leaving just before, and by which route.',
          options: ['To stop an attack on the city by western tanks', 'To stop its own citizens leaving for the west', 'To keep western tourists out of East Germany', 'To divide the two parts of the city fairly after the war'],
          answer: 'To stop its own citizens leaving for the west',
          why: 'Many East Germans left for the west through West Berlin, and so the GDR was losing its people. The Wall held back mainly its own citizens.',
        },
        {
          q: 'Your client works with a supplier on the island of Taiwan. Since 1949 it has had a government that is not the one in Beijing. How did that come about?',
          hint: 'Look at who came to power in China, and where the others went.',
          options: ['America took Taiwan as a base after the war and gave it a government', 'Taiwan broke away from Japan and chose communism itself', 'The communists won in China and their opponents moved there', 'The communists won on Taiwan and the old government stayed in Beijing'],
          answer: 'The communists won in China and their opponents moved there',
          why: 'In 1949 the communists on the mainland proclaimed the People’s Republic of China. Their opponents went to Taiwan. That is why two governments now face each other.',
        },
        {
          q: 'The news says that North and South Korea, which fought a war from 1950 to 1953, have still not signed a peace. What was agreed in 1953?',
          hint: 'What stopped then, and what did not come?',
          options: ['A surrender of the north to the troops of the UN', 'A peace treaty that the north later tore up', 'A reunification that fell apart after a few years', 'An armistice: stop shooting, nothing more'],
          answer: 'An armistice: stop shooting, nothing more',
          why: 'In 1953 both sides stopped fighting. A peace treaty, which really ends a war, never came. That is why the border is still so tense.',
        },
        {
          q: 'A friend says: “It was called the Cold War, so there was surely never any shooting.” What is right?',
          hint: 'Look at between whom it stayed cold, and where there was fighting.',
          options: ['True, it stayed at threats and spying, elsewhere in the world too', 'There was fighting, but not between America and the Soviet Union themselves', 'Not true: America and the Soviet Union openly fought side by side in Korea', 'There was fighting only before the two had atomic bombs'],
          answer: 'There was fighting, but not between America and the Soviet Union themselves',
          why: 'Cold means that the two leaders did not attack each other directly. Elsewhere, such as in Korea and Vietnam, there was hard fighting.',
        },
        {
          q: 'A colleague says: “The Berlin Wall fell because the Soviet Union no longer existed.” What is wrong with that sentence?',
          hint: 'Put the two events side by side in time.',
          options: ['The Wall did not fall, it was only taken down in the 1990s', 'The Wall fell only after the two Germanys were reunited', 'It is the other way round: the Wall fell about two years earlier', 'The order is right, but the Soviet Union did not break up'],
          answer: 'It is the other way round: the Wall fell about two years earlier',
          why: 'The Wall fell in November 1989. The Soviet Union only stopped existing at the end of 1991. So the opening of the border came first.',
        },
        {
          q: 'A Dutch veteran says that in the 1980s he stood guard in Germany, not far from the Iron Curtain. What was that Iron Curtain?',
          hint: 'The word is about a split across Europe, not about one city.',
          options: ['A steel wall all around the Soviet Union', 'Another name for just the wall in Berlin', 'A nickname for the armies of the Soviet Union', 'The closed border between east and west in Europe'],
          answer: 'The closed border between east and west in Europe',
          why: 'The Iron Curtain ran right across Europe and separated the two blocs. The Berlin Wall was a well-known part of it, but not the whole.',
        },
      ],
      practice: [
        {
          q: 'Put these events of the Cold War in the right order, from first to last.',
          kind: 'order',
          hint: 'For each pair, ask what had to be there before the other could happen.',
          items: ['The GDR builds the wall around West Berlin', 'The wall around West Berlin falls', 'The two Germanys become one again', 'The Soviet Union stops existing'],
          why: 'First the Wall was built, then it fell, then came reunification and last of all the Soviet Union disappeared.',
        },
        {
          q: 'At the table you hear words from the Cold War. Match each word with what it means.',
          kind: 'match',
          hint: 'For each word ask: is it a group of countries, a border, or a country that does not choose?',
          pairs: [
            ['Warsaw Pact', 'Alliance of the Soviet Union in Eastern Europe'],
            ['Iron Curtain', 'The closed border right across Europe'],
            ['Non-aligned countries', 'Countries that wanted to join neither bloc'],
            ['NATO', 'The alliance of the west'],
          ],
          why: 'NATO and the Warsaw Pact were alliances, the Iron Curtain a border, and the non-aligned countries chose neither side.',
        },
        {
          q: 'Which of these places became divided around the Cold War into two parts, each with its own government? Choose all the right answers.',
          kind: 'all',
          hint: 'Think of where a border or a sea split a people in two.',
          options: ['Germany', 'Korea', 'China, with a second government on Taiwan', 'Japan', 'Poland'],
          answers: ['Germany', 'Korea', 'China, with a second government on Taiwan'],
          why: 'Germany had a Federal Republic and a GDR, Korea a north and a south, and in China a second government arose on Taiwan. Japan and Poland were not split in two.',
        },
      ],
      situation: {
        scene: 'A supplier in Poland shows you around. Your colleague calls it “the Eastern Bloc”, and the Polish engineer smiles.',
        ask: 'What do you say, in three sentences?',
        model: 'That word comes from the Cold War, when Poland belonged to the bloc of the Soviet Union. That bloc has not existed since 1991. I would just say Poland.',
        rubric: ['Explains that the word belongs to the Cold War', 'Mentions that the bloc no longer exists', 'Does not blame anyone and stays friendly'],
      },
      sayIt: 'Cold does not mean calm: it was cold between the two biggest.',
      terms: [
        { term: 'Bloc', def: 'A group of countries that belong together around one great power.' },
        { term: 'Iron Curtain', def: 'The closed border between east and west in Europe.' },
        { term: 'Armistice', def: 'An agreement to stop shooting, without a peace treaty.' },
        { term: 'Non-aligned', def: 'Not wanting to belong to either of the two blocs.' },
      ],
    },
  ],
};
