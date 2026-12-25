// world.how (EN), topic weather: Weather. Four levels as micro lessons. Draft; sources for numbers and safety advice in README-weather.md.
export default {
  lessons: [
    {
      id: 'world.how.sky',
      gist: 'Rising air cools, and then clouds and rain form; fronts and the sea steer where that happens.',
      title: 'Why it rains',
      pre: [
        {
          q: 'Tomorrow you cycle to work. The barometer at home has been falling fast since last night. What can you best expect?',
          hint: 'What does a falling pressure mean for the air above you?',
          options: ['Calm, dry weather with little wind', 'Fog that stays all day', 'More wind and a good chance of rain', 'Cooler weather that stays dry and still'],
          answer: 'More wind and a good chance of rain',
          why: 'When the pressure falls, a low is usually on its way. The wind picks up and often there is rain. Calm and dry goes more with high pressure.',
        },
      ],
      parts: [
        {
          id: 'pressure',
          title: 'Air weighs something',
          teach: [
            'Air weighs something: about 1.3 grams per litre. All the air above you presses on the ground. That is air pressure.\n\nWarm air is lighter and presses less. Air flows from an area of high pressure to an area of low pressure. You feel that as wind. The bigger the pressure difference across a stretch of land, the harder it blows.',
          ],
          why: ['The air tends to even out the difference in pressure. So a big difference over a short distance pushes it along harder.'],
          simpler: ['Squeeze a blown-up balloon and let go of the opening: the air shoots from the full place to outside. The harder you squeeze, the harder it blows.'],
          ask: ['r0'],
        },
        {
          id: 'rise',
          title: 'Up means wet',
          teach: [
            'In a low the air flows towards the middle and then can only go up. Higher up it cools. Cold air can hold less water vapour, so the vapour turns into droplets: a cloud. Only when the drops are big enough do they fall as rain.\n\nAround high pressure there is usually little wind. If such an area stays for a long time, rain has trouble getting there.',
          ],
          why: ['Rising cools the air, and cooling forces water vapour to become water. Without that rising a cloud forms much less readily.'],
          simpler: ['Put a cold can on the table: drops appear on it. Warm air touches the cold can, cools and can no longer hold its water. Something like that happens up in the sky.'],
          ask: ['r1'],
        },
        {
          id: 'front',
          title: 'Fronts',
          teach: [
            'A front is the border between two kinds of air, for example warm and cold. Usually a warm front comes first and a cold front after it.\n\nAt a warm front the lighter warm air slides over the cold air. First you see high, thin cloud, then often light rain or drizzle, sometimes for hours. A cold front brings heavier showers, and afterwards it usually clears.',
          ],
          why: ['Warm air is lighter than cold air. Where the two meet, the warm air goes up, cools and makes clouds and rain.'],
          simpler: ['Picture a slope of cold air. The warm air slowly slides up it. Far ahead you already see the highest, thinnest clouds.'],
          ask: ['r2', 'c1'],
          model: { id: 'world.how.sky.front', after: 0 },
        },
        {
          id: 'place',
          title: 'Sea and hills',
          teach: [
            'Where you live matters. In autumn the Dutch coast gets more frequent and heavier showers than inland. The North Sea is still warm from summer and feeds the showers. In spring it is the other way round: then inland gets more rain.\n\nHeight counts too. Near the Veluwe hills the air is forced to rise, and a striking amount of rain falls there.',
          ],
          why: ['Water warms and cools slowly. So the sea lags behind the land, and you notice that in the showers.'],
          simpler: ['The sea is like a big hot water bottle: in autumn it is still warm, in spring still cold. A hill works like a step that the air has to get over.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'thunder',
          title: 'Showers and thunder',
          teach: [
            'A shower usually lasts less than an hour. Heavy showers can bring thunderstorms. Thunder takes about three seconds to travel a kilometre, so after a flash you can count how far away it was.\n\nDo not wait for the count. The wind can rise while the shower is still far off. Go indoors, do not shelter under trees and stay away from open water and open fields.',
          ],
          why: ['Lightning heats the air so fast that it expands: that is what you hear. Light arrives almost at once, sound comes later.'],
          simpler: ['Think of fireworks far away: you see the bang before you hear it. A thunderstorm is the same, only then you want to be indoors.'],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear: “The pressure is dropping, take your raincoat.”',
      recall: [
        {
          q: 'You want to have a barbecue on Saturday. The weather map shows a deep low right next to the Netherlands, with much bigger pressure differences than usual. What do you mainly allow for?',
          hint: 'What does air do when the pressure difference over a short distance is big?',
          options: ['Strong wind that blows smoke and things away', 'Still weather, because the pressure is so low', 'Heat, because warm air is light', 'A dry day, since low pressure keeps rain away'],
          answer: 'Strong wind that blows smoke and things away',
          why: 'Air flows towards the low, and with a big difference it flows fast. Low pressure brings more rain, not less. Fix loose things down or move the barbecue.',
        },
        {
          q: 'On a summer afternoon the sun has warmed the land well. Tall white heap clouds are growing over the meadows. How did those clouds form?',
          hint: 'What happens to warm air, and what does height do to its temperature?',
          options: ['Water from the ditches splashed up and kept floating', 'The sun evaporated water, and you see that vapour as cloud', 'Cold air sank, warmed up and gave off its water', 'Warm air rose, cooled and the vapour became drops'],
          answer: 'Warm air rose, cooled and the vapour became drops',
          why: 'Warm air is light and rises. Higher up it cools and can hold less water vapour. You cannot see vapour itself: a cloud is made of droplets or ice.',
        },
        {
          q: 'On the building site thin, high cloud moved in this morning. Now it has been drizzling for hours. The forecast says a warm front is passing. What usually follows?',
          hint: 'Which border between warm and cold air usually comes after this one?',
          options: ['Days more drizzle, since the front stays put', 'A cold front with heavier showers, then clearer skies', 'A bright blue sky, right after the drizzle', 'Frost, because the warm air pushes the cold away'],
          answer: 'A cold front with heavier showers, then clearer skies',
          why: 'Usually a cold front follows the warm front. It brings heavier showers. After that the air is clearer and you see further. A front can slow down, but that is the exception.',
        },
        {
          q: 'Your colleague from Den Helder, on the coast, says October is far more showery there than in inland Limburg. She wants to know why. What do you explain?',
          hint: 'How do the temperatures of sea and land differ in autumn?',
          options: ['The North Sea is still warm and feeds the showers', 'The sea is already cold, and cold makes more rain', 'The coast lies low, so clouds sink down there', 'It blows hard at sea, and wind makes extra water'],
          answer: 'The North Sea is still warm and feeds the showers',
          why: 'The sea cools slowly. Over warm water cool air picks up a lot of moisture and heat, and showers grow from that. In spring the sea is cool and inland gets more rain.',
        },
        {
          q: 'You are at home by the window. You see a flash and count nine seconds until the thunder. About how far away was the lightning?',
          kind: 'gap',
          hint: 'How many seconds does sound need for one kilometre?',
          text: 'About ___ kilometres.',
          accept: ['3', 'three'],
          choices: ['1', '3', '9', '27'],
          why: 'Sound takes about three seconds per kilometre, so nine divided by three. Three kilometres is not far: stay indoors.',
        },
      ],
      practice: [
        {
          q: 'During a hockey match on an open pitch you hear a thunderstorm coming. There are tall trees along the pitch and a pond. What do you do? Select all that apply.',
          kind: 'all',
          hint: 'Where is the chance that lightning reaches you smallest?',
          options: ['Get off the open pitch', 'Shelter under the tall trees', 'Go into the clubhouse', 'Keep away from the pond', 'Play on until flash and thunder coincide'],
          answers: ['Get off the open pitch', 'Go into the clubhouse', 'Keep away from the pond'],
          why: 'Indoors is safest. A tree can catch the lightning, which jumps to whoever stands under it. On an open field and by water you stick out. Waiting until flash and thunder coincide is far too late.',
        },
        {
          q: 'A low passes over the Netherlands: first with a warm front, then with a cold front. Put what you usually see in the right order.',
          kind: 'order',
          hint: 'What can you see from far off, and what only when the cold air arrives?',
          items: ['High, thin cloud', 'Light rain or drizzle', 'Heavier showers', 'Clearer skies and better visibility'],
          why: 'The thin high cloud runs ahead of the warm front. Then the cloud gets lower and it drizzles. The cold front brings the heavy showers, and behind it the sky usually clears.',
        },
        {
          q: 'You explain to a new colleague where wind and rain come from. Which cause goes with which weather?',
          kind: 'match',
          hint: 'For each case, think about what forces the air to move or rise.',
          pairs: [['It blows hard', 'A big pressure difference over a short distance'], ['Showers along the coast in October', 'A North Sea that is still warm'], ['A lot of rain near the Veluwe hills', 'Air that has to rise because of the height'], ['Drizzle for hours', 'A warm front passing over']],
          why: 'Wind comes from a pressure difference. Rain comes from rising air, which can rise because of a warm sea, because of height, or because warm air slides over cold.',
        },
      ],
      situation: {
        scene: 'At the coffee table a colleague says: “The barometer dropped this morning, so it will rain later. But why is that?”',
        ask: 'How do you explain it in a few sentences?',
        model: 'Low pressure means air flows towards that area and has to go up there. Going up it cools, and then the water vapour turns into drops. That gives clouds and often rain. And because the air flows towards it, it usually blows harder too.',
        rubric: ['Links low pressure to rising air', 'Mentions cooling and drops', 'Keeps it short and free of jargon'],
      },
      sayIt: 'Rising air cools, and then the clouds come.',
      terms: [
        { term: 'Air pressure', def: 'The weight of the air above you, measured in hectopascals (hPa).' },
        { term: 'Front', def: 'The border between two kinds of air, for example warm and cold.' },
        { term: 'Low', def: 'An area of low air pressure, often with wind and rain. Also called a depression.' },
      ],
    },
  ],
};
