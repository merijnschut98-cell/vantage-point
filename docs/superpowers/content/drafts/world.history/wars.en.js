// world.history (EN), topic wars: Two world wars. Four levels as micro lessons. Draft; sources in README-wars.md.
export default {
  lessons: [
    {
      id: 'world.history.twowars',
      gist: 'There were two world wars: the Netherlands stayed neutral in the first and was occupied in the second, the war of the Holocaust.',
      title: 'Two wars in outline',
      noModel: 'Two timelines in a picture are enough; there is no model or framework to put on a separate card.',
      pre: [
        {
          q: 'Take a guess: here are four made-up newspaper headlines from 1916, in the middle of the First World War. The Netherlands is neutral. Which headline cannot come from that year?',
          hint: 'What does being neutral mean for another country’s army?',
          options: ['“The Netherlands still takes no side”', '“German soldiers govern Amsterdam”', '“Belgian refugees still in camps”', '“Worries about the colonies in Asia”'],
          answer: '“German soldiers govern Amsterdam”',
          why: 'In the First World War the Netherlands stayed neutral and was not occupied. German rule came only in 1940, in the Second World War. The other three headlines do fit 1916: neutrality, Belgian refugees and worry about the colonies.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'The first war',
          teach: [
            'The First World War lasted from 1914 to 1918. Germany, Austria-Hungary and the Ottoman (Turkish) Empire stood against France, Britain and Russia, among others. The United States joined later.\n\nThere was also fighting in Africa, Asia and the Middle East, and soldiers from the colonies were called up. About ten million soldiers and at least as many civilians died, according to the Canon of the Netherlands.',
          ],
          why: ['The words “world war” and “first” say something: it was a war that pulled in millions of people on several continents.'],
          simpler: ['Two groups of countries fought each other. Because those countries also ruled lands overseas, people from far away were drawn in too.'],
          ask: ['r0'],
        },
        {
          id: 'neutral',
          title: 'The Netherlands stays neutral',
          teach: [
            'The Netherlands was neutral: it took no side and did not fight. That worked partly because Germany and Britain both gained from it. Belgium was invaded, and in 1914 around a million Belgians fled to the Netherlands.\n\nThe war was still felt: trade seized up, hundreds of Dutch ships were lost to mines and torpedoes, and food was rationed.',
          ],
          why: ['Being neutral does not keep a country out of everything. With trade and neighbours, you feel a war even without fighting.'],
          simpler: ['If two neighbours quarrel and you stay out of it, you can still be hit: they sleep at your place, and the shop on the street closes.'],
          ask: ['r1'],
        },
        {
          id: 'second',
          title: 'The second war',
          teach: [
            'The Second World War began in Europe in 1939, when Nazi Germany attacked Poland, and ended there in May 1945. The Nazi regime under Hitler wanted to conquer “living space”, above all in the east. It was a war of conquest and of racial murder.',
            'The British historian Richard Overy writes that the war was decided in the east, between Germany and the Soviet Union. In Russia that fight is called the Great Patriotic War. In 2020 the Russian statistics service, with the Victory Museum in Moscow, reported a loss of over 26 million people from the population.',
          ],
          why: ['What set the Second World War apart was not only its size. The Nazi regime also set out to murder whole groups of people.', 'If you know the war mostly from western films, you see Normandy. For the Soviet Union and Russia the centre of gravity lay in the east.'],
          simpler: ['It was not only about who rules a country. The regime wanted to take land and to murder or drive out the people living there.', null],
          ask: ['r2'],
        },
        {
          id: 'occupied',
          title: 'The Netherlands occupied',
          teach: [
            'On 10 May 1940 the German army invaded the Netherlands. After the bombing of the centre of Rotterdam the army surrendered; the government and the queen had gone to England.\n\nSome joined the resistance, members of the Dutch Nazi party (NSB) helped the occupiers, and most adapted. Around twenty thousand Dutch men joined the German army. In the hunger winter of 1944-1945 an estimated twenty thousand people or more died.',
          ],
          why: ['An occupation is more than resistance and perpetrators: most people lived somewhere in between. That tells it more truthfully than heroes and traitors alone.'],
          simpler: ['Another country’s army was in charge for five years. A few fought back, a few helped, and most tried to carry on with life.'],
          ask: ['r3'],
        },
        {
          id: 'shoah',
          title: 'The Holocaust',
          teach: [
            'The Holocaust, also called the Shoah, was the systematic murder of six million European Jews by Nazi Germany, with its allies and collaborators. They also murdered millions of others, among them Roma and Sinti and people with disabilities.',
            'Of about 140,000 Jews in the Netherlands, about 104,000 did not survive the persecution. You often hear 102,000: the 104,000 also counts those who died in the Netherlands itself, in hiding or while fleeing (Griffioen and Zeller).\n\nFrom 1942 most were taken away in trains, mainly to Auschwitz and Sobibor. Dutch police officers arrested Jews too.',
          ],
          why: ['Six million is not a number to guess, but people: men, women and children. They were persecuted because the Nazis classed them as Jews.', 'The persecution in the Netherlands was led by the German occupiers, but Dutch people helped carry it out in places. That belongs to the story.'],
          simpler: ['The Nazi regime set out to murder all Jews in Europe and did it step by step, with help from others.', null],
          ask: ['r4', 'c2'],
        },
        {
          id: 'asia',
          title: 'The war in Asia',
          teach: [
            'In Asia, Japan had been at war with China since 1937. In 1942 Japan invaded the Dutch East Indies. Dutch people, and later also Indo-Dutch people, were put into camps. Many Indonesians suffered and died, among other things from forced labour.\n\nJapan surrendered on 15 August 1945. Then the war ended in the Indies too, three months after the Netherlands was freed.',
          ],
          why: ['For many Dutch families the war did not begin or end in Europe. That is why there is a second commemoration on 15 August.'],
          simpler: ['When the Netherlands was free, the war in Asia was not over yet. There it went on until August.'],
          example: {
            kind: 'worked',
            text: 'On 4 May a colleague from abroad asks: “What are you commemorating today?”\n\nStep 1: the victims of war, above all of the Second World War.\nStep 2: name what happened: the occupation, the murder of the Jews, and in Asia the Japanese occupation of the Indies.\nStep 3: keep it apart: 5 May is when freedom is celebrated.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'What you hear: “When the war broke out …” Ask yourself: which war, and where was your family then?',
      recall: [
        {
          q: 'In the First World War (1914-1918) soldiers from Africa and Asia also fought, often far from home. What brought them into that war?',
          hint: 'Who held lands overseas at that time?',
          options: ['Their own countries declared war on one of the two camps', 'European countries with colonies called up soldiers there too', 'They mostly signed up in order to be allowed to live in Europe', 'Japan occupied their lands and forced them to fight along'],
          answer: 'European countries with colonies called up soldiers there too',
          why: 'Countries with colonies called people up there as well. So a war between European camps became a war with soldiers from all over the world. In the First World War Japan did not occupy Dutch or African lands.',
        },
        {
          q: 'An acquaintance says: “The Netherlands was neutral in the First World War, so nobody suffered from it.” What do you answer?',
          hint: 'Fighting is not the only way to feel a war.',
          options: ['True: the fighting and the blockades stayed far from the country', 'Not true: the German army occupied part of the country in 1914', 'Not true: there were refugees, shortages and sunken ships', 'Not true: the Netherlands fought on the British side from 1917'],
          answer: 'Not true: there were refugees, shortages and sunken ships',
          why: 'The Netherlands did not fight and was not occupied, but it took in Belgians, lost ships and rationed food. Neutral means taking no side, not being untouched.',
        },
        {
          q: 'A nephew asks why Nazi Germany pushed so far east in the Second World War. Which answer fits what the regime itself wanted?',
          hint: 'Think of the term “living space”, and of what happened to the people there.',
          options: ['To restore the borders from before 1914 and then make peace', 'To trade there and leave again after the war', 'To earn back the reparations of 1919 there', 'To conquer land and murder or drive out groups of people there'],
          answer: 'To conquer land and murder or drive out groups of people there',
          why: 'The Nazi regime wanted to conquer the east and settle there. It was also a war of racial murder. That sets it apart from the first war, which was mostly about power and alliances.',
        },
        {
          q: 'A colleague thinks that after the German invasion of 1940 almost all Dutch people joined the resistance. What is closer to the Canon of the Netherlands?',
          hint: 'For most people it was about carrying on with life.',
          options: ['Some resisted, some helped the occupiers, most people adapted', 'Almost nobody resisted and most people actively helped the occupiers', 'Most people resisted and only the NSB stayed outside the resistance', 'The resistance began only after liberation, when it was safe again'],
          answer: 'Some resisted, some helped the occupiers, most people adapted',
          why: 'There was resistance, with its own newspapers and attacks, and it grew towards the end. NSB members and profiteers helped the occupiers. The largest group was passively anti-German: against, but not active.',
        },
        {
          q: 'Someone says: “Deporting Jews from the Netherlands was the work of Germans only.” Which fact speaks against that?',
          hint: 'Look for a fact about who else did something besides the occupiers.',
          options: ['The German occupiers were in charge of the persecution in the Netherlands', 'The government and the queen were in England during the occupation', 'Dutch police officers also arrested Jews for deportation', 'Many Dutch people had to go and work in German factories'],
          answer: 'Dutch police officers also arrested Jews for deportation',
          why: 'The German occupiers led the persecution, but Dutch people helped carry it out, including police officers who arrested Jews. The other facts are true, but do not say who helped with the deportations.',
        },
        {
          q: 'At a commemoration a colleague from abroad asks why 5 May 1945, when the Netherlands was freed, was not the end of the war for everyone in the Kingdom. What do you say?',
          hint: 'Think of the other part of the Kingdom, in Asia.',
          options: ['Japan kept the Dutch East Indies occupied until 15 August', 'Germany stayed in the north of the Netherlands until August', 'In Europe there was still fighting for Berlin until August', 'The liberation was only officially announced in August'],
          answer: 'Japan kept the Dutch East Indies occupied until 15 August',
          why: 'On 5 May the German army surrendered, but the Dutch East Indies were still in Japanese hands. Japan surrendered on 15 August 1945. That is why many families commemorate that day too.',
        },
      ],
      practice: [
        {
          q: 'Which of these events belong to the First World War (1914-1918)? Choose all the right answers.',
          kind: 'all',
          hint: 'For each fact, ask whether the Netherlands was occupied then.',
          options: ['Japan occupies the Dutch East Indies', 'Large numbers of Belgians flee to the Netherlands', 'The German army occupies the Netherlands', 'The Netherlands stays neutral and does not fight', 'There is a hunger winter in the Netherlands'],
          answers: ['Large numbers of Belgians flee to the Netherlands', 'The Netherlands stays neutral and does not fight'],
          why: 'In the first war the Netherlands stayed neutral and many Belgians fled there. The German occupation, the hunger winter and the Japanese occupation of the Indies belong to the Second World War.',
        },
        {
          q: 'Put these moments from the two world wars in order of time, earliest first.',
          kind: 'order',
          hint: 'Start with the war in which the Netherlands stayed neutral.',
          items: ['Belgians flee to the neutral Netherlands', 'Nazi Germany attacks Poland', 'The German army invades the Netherlands', 'The Netherlands is liberated', 'Japan surrenders'],
          why: 'The refugees belong to 1914, Poland to 1939, the invasion of the Netherlands to May 1940, the liberation to May 1945 and Japan’s surrender to August 1945.',
        },
        {
          q: 'Match each word about the wars with its meaning.',
          kind: 'match',
          hint: 'Start with the word about one country’s position in 1914.',
          pairs: [
            ['Being neutral', 'Taking no side and not fighting'],
            ['Holocaust', 'The systematic murder of six million Jews'],
            ['Hunger winter', 'The winter of 1944-1945 with little food in the west of the country'],
            ['Surrender', 'Giving up after the fighting'],
          ],
          why: 'With these words you can follow a talk about both wars without mixing up the first and the second.',
        },
      ],
      situation: {
        scene: 'On 4 May at eight in the evening a colleague from abroad asks: “What is it you are commemorating?”',
        ask: 'What do you tell them, in three sentences?',
        model: 'We commemorate the victims of war, above all of the Second World War, when the Netherlands was occupied for five years. In that time most Jews in the Netherlands were murdered. In Asia the war went on until August 1945, because Japan occupied the Dutch East Indies.',
        rubric: ['Says who or what is commemorated', 'Mentions the occupation and the murder of the Jews', 'Mentions that the war in Asia ended later'],
      },
      sayIt: 'Which war do you mean, the first or the second?',
      terms: [
        { term: 'Neutral', def: 'Taking no side and not fighting.' },
        { term: 'Occupation', def: 'Another country rules your country with its army.' },
        { term: 'Holocaust', def: 'The systematic murder of six million European Jews by Nazi Germany and its helpers.' },
        { term: 'Surrender', def: 'Giving up.' },
      ],
    },
  ],
};
