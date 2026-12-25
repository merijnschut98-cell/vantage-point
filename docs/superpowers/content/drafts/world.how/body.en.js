// world.how (EN), topic body: The body. Four levels as micro lessons. Draft; sources of figures and safety rules in README-body.md.
export default {
  lessons: [
    {
      id: 'world.how.body',
      gist: 'Lungs, gut, blood and immune system each do their job and depend on each other, and at warning signs you call 112.',
      title: 'Four systems, one body',
      pre: [
        {
          q: 'Have a guess: a red blood cell leaves your big toe. How often does it pass through your heart before it is back in that toe?',
          hint: 'On the way the blood also has to pick up fresh oxygen somewhere.',
          options: ['Once, on the way to the lungs', 'Twice, with the lungs in between', 'Three times, with the gut in between too', 'Not once, the leg muscles pump it round'],
          answer: 'Twice, with the lungs in between',
          why: 'The blood first goes to the right side of the heart and on to the lungs. Then it comes back to the left side, which pumps it into the body again.',
        },
      ],
      parts: [
        {
          id: 'lungs',
          title: 'Lungs: the way in',
          teach: [
            'Your lungs take in oxygen and get rid of carbon dioxide (CO2).\n\nThe air travels through smaller and smaller tubes to millions of air sacs. These have a paper-thin wall with capillaries around it, the smallest blood vessels. Oxygen passes through that wall into the blood, CO2 goes the other way.',
          ],
          why: ['Many small sacs together give a huge surface. The more wall there is, the more gas can pass through at the same time.'],
          simpler: ['Think of the lungs as the loading dock of a factory. The more doors, the more lorries can unload and load at once.'],
          ask: ['r0'],
        },
        {
          id: 'heart',
          title: 'Heart: two pumps',
          teach: [
            'Your heart is a muscle with two halves that each work as a pump.\n\nHeart right gets oxygen-poor blood from the body and pumps it to the lungs. Heart left gets oxygen-rich blood from the lungs and pumps it into the body. This is called the double circulation.\n\nArteries run away from the heart, veins run towards it.',
          ],
          why: ['This keeps oxygen-rich and oxygen-poor blood apart. After the lungs the blood gets a new push, or it would not reach your toes in time.'],
          simpler: ['Two rounds: a small one past the lungs to fill up with oxygen, a big one through the body to deliver it.'],
          ask: ['r1'],
          model: { id: 'world.how.body.circuit', after: 0 },
        },
        {
          id: 'gut',
          title: 'Digestion: fuel',
          teach: [
            'Digestion breaks food down into bits small enough to get into your blood.\n\nIt starts in your mouth, goes on in your stomach and above all in the small intestine. That is where most nutrients pass into the blood and lymph. The large intestine takes back more water and salts, and many gut bacteria live there.',
          ],
          why: ['A sandwich does not fit through the wall of the gut. Only once it is broken into small molecules can your body do anything with it.'],
          simpler: ['It is a sorting belt. Big parcels are made smaller and smaller, and what is useful leaves the belt into the blood.'],
          ask: ['r2'],
        },
        {
          id: 'immune',
          title: 'Immune system: security',
          teach: [
            'Your immune system keeps germs out. First there are walls: your skin and the linings of your nose and gut. If something gets in anyway, fast, general cells that eat intruders react. That often makes a spot red and warm.',
            'Then comes a targeted response: your body makes antibodies that fit exactly this one intruder. Building them takes days. Memory cells remain, which react much faster the next time.',
          ],
          why: ['Walls and fast cells work at once, but roughly. A targeted attack is better, but has to be built first.', 'That is why some illnesses you get only once: the second time your immune system is ahead of the germ.'],
          simpler: ['Think of a club with a doorman and security staff. The doorman keeps most guests out. If someone slips through anyway, security steps in at once and puts him out.', 'After such a night the photo of that guest hangs by the door. If he comes again, security recognises him straight away and he is soon outside again.'],
          ask: ['r3'],
        },
        {
          id: 'together',
          title: 'Together on the pitch',
          teach: [
            'The systems form one chain: lungs supply oxygen, the gut supplies fuel, blood carries both, and muscles use them.\n\nWhen one part asks for more, the rest shifts up. During exercise your breathing and heart rate rise. That brings in more oxygen and removes more CO2.',
          ],
          why: ['Muscles can store only a small supply of their own. When they work hard, the delivery has to go up at once.'],
          simpler: ['If a production line speeds up, the supply of material and the removal of waste have to keep pace, or the line stalls.'],
          example: {
            kind: 'worked',
            text: 'Straight after an evening meal you push off for sprint training.\n\nStep 1: your gut is still digesting and asks for blood.\nStep 2: your leg muscles now ask for blood too, for oxygen and fuel.\nStep 3: your heart and lungs work harder and the body divides the flow.\n\nThat is why a full stomach often feels heavy when sprinting: two customers want to be served at once.',
          },
          ask: ['r4', 'c1'],
        },
        {
          id: 'alarm',
          title: 'Alarm: heart and brain',
          teach: [
            'Heavy pain or pressure on the chest that does not go away when you sit quietly, maybe with sweating or nausea: call 112. The Dutch Heart Foundation says: also at rest for more than 5 minutes, and do not drive there yourself.\n\nIf someone collapses and is not breathing normally: call 112, start CPR and use an AED.',
            'In a stroke a blood vessel in the brain is blocked or broken. Watch mouth (drooping), speech (confused) and arm (weak). Then call 112 straight away, even if it passes quickly. Remember what time it began and give nothing to eat or drink.',
          ],
          why: ['Heart muscle and brain cells without blood get damaged. The sooner treatment starts, the less damage.', 'Complaints that pass by themselves can be a TIA, a short blockage. The start time helps the doctor choose the treatment.'],
          simpler: ['Think of it as a smoke alarm. When it goes off you do not first wait to see whether it stops by itself. You call, and the people with the equipment come to you.', 'Remember three words: mouth, speech, arm. If you suddenly see something strange about one of them in someone, that alone is enough to call 112 at once.'],
          ask: ['r5', 'c0'],
        },
        {
          id: 'allergy',
          title: 'Alarm: allergy',
          teach: [
            'In an allergy the immune system reacts too strongly to something harmless. A severe form (anaphylaxis) can be dangerous.\n\nThe Red Cross says: call 112 for severe shortness of breath, a swelling of the neck or throat, the combination of dizziness, coughing, pressure on the chest and hoarseness, or drowsiness. If someone has their own adrenaline pen, help them use it when they ask. Never someone else’s pen.',
          ],
          why: ['Within minutes the reaction can make breathing hard and blood pressure drop. Waiting costs time you do not have.'],
          simpler: ['Your immune system raises the alarm as if there were a fire, while it is a peanut. Then the alarm itself is the danger.'],
          ask: ['r6'],
        },
      ],
      said: 'What you hear: “It passed quickly, so it will be fine.”',
      recall: [
        {
          q: 'A colleague asks why your lungs have millions of tiny sacs and not just two big balloons. What is the advantage of those small sacs?',
          hint: 'Compare how much wall you get with many small ones or two big ones.',
          options: ['Much more wall for gas to pass through', 'The sacs store air for an emergency', 'The sacs pump the air into the blood themselves', 'Small sacs keep the air warm for longer'],
          answer: 'Much more wall for gas to pass through',
          why: 'Oxygen and CO2 pass through the wall of the sacs. Many small sacs give much more wall together, so more gas can change sides at once. They pump nothing and keep no emergency supply.',
        },
        {
          q: 'In a book about the body you see that the left chamber of the heart has a much thicker muscle wall than the right one. Why is that?',
          hint: 'Look at where each chamber has to push the blood.',
          options: ['The oxygen-poor blood comes in on the left', 'The left has to push blood further and harder', 'The left pumps far more blood per beat than the right', 'The left also pumps the air to the lungs'],
          answer: 'The left has to push blood further and harder',
          why: 'The way through the body is long and has a lot of resistance, the way to the lungs is short. So the left has to push harder. Per beat both chambers pump about the same amount of blood.',
        },
        {
          q: 'You eat a sandwich. Put in the right order what happens to a sugar particle from that bread until it feeds your calf muscle.',
          kind: 'order',
          hint: 'Start where you chew and end at the muscle that uses it.',
          items: ['You chew, and the bread starts to fall apart', 'Your stomach churns and works the bite further', 'In the small intestine the particle passes through the gut wall', 'Your blood carries the particle to your leg', 'Your calf muscle takes it up and uses it'],
          why: 'Digestion first makes things small, then the particle gets in through the small intestine. After that blood does the carrying. Without those steps the muscle cannot reach it.',
        },
        {
          q: 'You had measles as a child. Years later that virus gets into you again, but you do not fall ill. Why is that?',
          hint: 'What stayed behind in your body after the first time?',
          options: ['Your skin no longer lets this one virus through', 'The virus has grown much weaker since your childhood', 'Your blood still holds the medicine from back then', 'Your immune system recognises it and reacts at once'],
          answer: 'Your immune system recognises it and reacts at once',
          why: 'After the first infection memory cells remain. If the same virus returns, they quickly make many antibodies, often before you notice anything. Your skin does not pick out one kind of virus, and medicines do not stay in your blood for years.',
        },
        {
          q: 'During a match you sprint a few times in a row. Your heart rate and breathing go up a lot. What does your body mainly achieve with that?',
          hint: 'What do your leg muscles now need much faster, and what has to go?',
          options: ['Your food digests faster and gives fuel at once', 'You quickly make extra blood for your legs', 'Your muscles get oxygen faster and lose CO2', 'Your muscles warm up and mainly get suppler'],
          answer: 'Your muscles get oxygen faster and lose CO2',
          why: 'Faster breathing brings in more oxygen and blows out more CO2. A faster heart rate takes that blood round more often. Sprinting does not speed up digestion, and you do not make extra blood in a few minutes.',
        },
        {
          q: 'After training a teammate sits with heavy pressure on his chest. He is sweating and feels sick, and it does not ease now he is sitting. He wants to wait a bit. What do you do?',
          hint: 'Think of what can go wrong on the way if you are behind the wheel.',
          options: ['Drive him to the out-of-hours GP in your own car', 'Call 112 at once, even though he would rather wait', 'Watch him for half an hour and then ring the GP', 'Let him cycle gently so the blood keeps flowing'],
          answer: 'Call 112 at once, even though he would rather wait',
          why: 'This can be a heart attack. Waiting lets more heart muscle get damaged, and cycling asks more of the heart. Driving him is dangerous: if his heart stops on the way, you cannot help. The ambulance can.',
        },
        {
          q: 'At a barbecue a friend with a nut allergy gets hoarse. He coughs, is dizzy and feels pressure on his chest. He says his adrenaline pen is in his bag. What do you do?',
          hint: 'These complaints together are not an ordinary cold.',
          options: ['Watch for an hour whether it passes by itself', 'Give him a hay fever pill and take him home', 'Call 112 and help him with his own pen', 'Email the GP for an appointment this week'],
          answer: 'Call 112 and help him with his own pen',
          why: 'Hoarseness, coughing, dizziness and chest pressure together can be a severe allergic reaction, and it can get worse quickly. Waiting or a hay fever pill costs time. The pen is his, so you may help him use it.',
        },
      ],
      practice: [
        {
          q: 'At the bar a clubmate suddenly talks nonsense and one corner of his mouth droops. After five minutes it seems to be over. What do you do?',
          hint: 'Even a short problem in the brain can be a warning of more.',
          options: ['Take him home and have him ring the GP tomorrow', 'Wait to see if it comes back, as it was short', 'Give him water and a paracetamol and stay with him', 'Call 112, even now it has passed, and say when it began'],
          answer: 'Call 112, even now it has passed, and say when it began',
          why: 'A drooping mouth and confused speech fit a stroke, even if it passes: that can be a TIA. Tomorrow is too late. Give nothing to eat or drink, because swallowing may not work properly.',
        },
        {
          q: 'Which system of the body does each event belong to?',
          kind: 'match',
          hint: 'Ask for each case: does something come in, is it carried, or is it fought?',
          pairs: [['An apple is broken down into small bits', 'Digestion'], ['Sugar from your gut arrives in your calf muscle', 'Heart and blood vessels'], ['CO2 leaves your body as you breathe out', 'Lungs'], ['The skin around a splinter turns red and warm', 'Immune system']],
          why: 'Each system has its own job, but blood links them: it picks up substances from the gut and lungs and also takes immune cells to where they are needed.',
        },
      ],
      situation: {
        scene: 'Your new clubmate asks after a hard training why everyone is panting and why you cannot sprint well after a big meal.',
        ask: 'How do you explain it in four sentences?',
        model: 'Your muscles now ask for a lot of oxygen and fuel. The lungs take in oxygen, the blood carries it round, and so breathing and heart rate go up. After a meal your gut is at work too and also wants blood. Two customers at once feels heavy.',
        rubric: ['Names lungs and blood', 'Says heart and breathing speed up to supply the muscles', 'Explains the gut as the second customer'],
      },
      sayIt: 'Lungs and gut supply, blood carries, and at an alarm you call 112.',
      terms: [
        { term: 'Circulation', def: 'The round the blood makes, in two loops: past the lungs and through the body.' },
        { term: 'Antibody', def: 'A protein your immune system makes that fits one particular intruder.' },
        { term: 'Anaphylaxis', def: 'A severe allergic reaction that can quickly hit breathing and circulation.' },
      ],
    },
    {
      id: 'world.how.recover',
      gist: 'Your body refills its stores and recovers mainly at rest, and a blow to the head is no ordinary injury.',
      title: 'Energy, sleep and recovery',
      pre: [
        {
          q: 'Have a guess: you drink a cup of coffee at three because you are flagging. What does the caffeine mainly do?',
          hint: 'Coffee without sugar or milk gives almost nothing to burn.',
          options: [
            'It fills the fuel store in your muscles',
            'It covers your tiredness signal for a while',
            'It gives your brain more oxygen straight away',
            'It wipes out the sleep debt from last night',
          ],
          answer: 'It covers your tiredness signal for a while',
          why: 'Caffeine gives no energy. For a while it blocks the substance that makes you sleepy. The sleep debt stays and comes back later.',
        },
      ],
      parts: [
        {
          id: 'fuel',
          title: 'Fuel and stores',
          teach: [
            'Your body gets energy mainly from carbohydrates and fats, and also from protein. Carbohydrates become glucose. Some of it is stored as glycogen in your liver and muscles.\n\nThat glycogen store is limited. During long exertion it runs out and your body has to use more fat.',
          ],
          why: ['A stock close to the workplace delivers fast. A big warehouse further away delivers for long, but more slowly.'],
          simpler: [
            'Think of glycogen as the stock beside the production line: handy and fast, but small. Fat is the big warehouse at the back: there is plenty, only fetching it takes longer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sleep',
          title: 'Sleep pressure and clock',
          teach: [
            'Two things decide when you get sleepy. While you are awake a substance called adenosine builds up in your brain: sleep pressure. Sleep clears it.\n\nBesides that an internal clock of slightly more than 24 hours is running, set mainly by light and dark. Adults need 7 to 9 hours of sleep.',
          ],
          why: ['In sleep your heart rate and blood pressure fall, hormones work on repair and your memory fixes things in place.'],
          simpler: [
            'Picture two meters: a counter that goes up as long as you are awake, and an alarm clock that knows the time of day. Sleep comes most easily when both agree.',
          ],
          ask: ['r1'],
        },
        {
          id: 'night',
          title: 'Night shift',
          teach: [
            'Whoever works at night works against the clock. In the short term this gives sleep problems. In the long term the risk of type 2 diabetes and heart and vascular disease is higher. Accidents also happen a little more often at night.\n\nAccording to RIVM no measure has been proven to prevent these effects. The order early, late, night shift does usually disturb the rhythm least.',
          ],
          why: ['The clock only shifts a little each day, and morning light sets it back. That is why a body hardly gets used to a few nights.'],
          simpler: ['Say you have to go to the factory while your whole body thinks it is night. You can do it, but you run slower and make a mistake more easily.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'dip',
          title: 'The afternoon dip and coffee',
          teach: [
            'In mid-afternoon many people become less alert. That dip also comes if you skip lunch: your clock plays a part. A lunch heavy in carbohydrates can make it stronger.',
            'Caffeine blocks adenosine and helps for a while. It acts within half an hour to two hours and can disturb your sleep. Alcohol may make you fall asleep faster, but you sleep less deeply.',
          ],
          why: [
            'So a dip is not always a sign that your lunch was wrong. A meeting at that hour is not ideal for hard decisions.',
            'Hiding your sleep debt with coffee does not pay it off. Only sleep does that.',
          ],
          simpler: [
            'Your clock sags for a while, a bit like a machine that runs slower after noon. It comes from the time of day, not just from what you ate.',
            'Coffee is a sticker over the fuel gauge: for a while you do not see the low level, but the tank is no fuller.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stress',
          title: 'Stress: short and long',
          teach: [
            'Under pressure your body makes adrenaline: heart and breathing speed up, muscles tense and extra glucose is released. That helps you perform and then it falls again.\n\nIf stress goes on for long, the hormone cortisol stays high. Among other things it holds back your immune system. The risk of heart disease and depression is then higher.',
          ],
          why: ['Short stress is a turbo, and a turbo that runs for weeks wears out the engine. If complaints last long, see your GP.'],
          simpler: ['A tense match gives a peak that helps you and then falls. If it never falls again, the rest of your body gets no quiet moment to repair.'],
          ask: ['r4'],
        },
        {
          id: 'match',
          title: 'Recovery after the match',
          teach: [
            'After a hard match three things need to return. The glycogen in your muscles is topped up by food with carbohydrates, especially in the first hours. Muscle protein is constantly broken down and rebuilt, with building blocks from your food. And sleep gives your body time to do that work.',
          ],
          why: ['The training or match is the trigger, recovery is the building. Without recovery tiredness piles up.'],
          simpler: ['Think of a line after a peak week: you restock, repair what is worn and plan maintenance. Otherwise the next week starts behind.'],
          ask: ['r5', 'c1'],
        },
        {
          id: 'head',
          title: 'A blow to the head',
          teach: [
            'A concussion can happen without losing consciousness. Signs include confusion, headache, dizziness, poor vision, nausea or slow answers.\n\nThe guidance of among others the Dutch hockey federation and NOC*NSF: off the pitch even in doubt, and not back the same day. Tell the staff. A second blow soon after can be life-threatening.',
            'Call 112 for unconsciousness or a seizure. Go straight to the GP or out-of-hours post for a brief blackout, repeated vomiting, worsening headache, double vision, trouble talking or a memory gap. Someone stays nearby for the first 24 hours. Sports where you can hit your head wait until all complaints are gone.',
          ],
          why: [
            'Your brain is then vulnerable. A player often feels good enough quite soon, but that says little.',
            'These signs can point to bleeding inside the head. It gets worse if you wait.',
          ],
          simpler: [
            'After a blow the question is not whether someone is tough enough to play on. The question is whether the brain can take a second blow. Nobody on the sideline knows that for sure, so off.',
            'In short: call for unconsciousness or a seizure, see a doctor the same day for the other warning signs, and nobody home alone the first night.',
          ],
          example: {
            kind: 'worked',
            text: 'A teammate takes an elbow to the head. He gets up, laughs and wants to play on. Asked who you are playing today, he names last week’s club.\n\nStep 1: the wrong answer is a sign, so he comes off.\nStep 2: you tell the staff and his household and do not leave him alone.\nStep 3: at warning signs you call 112 or the GP.',
          },
          ask: ['r6'],
        },
      ],
      said: 'What you hear: “I will catch up on sleep at the weekend.”',
      recall: [
        {
          q: 'Halfway through a long match your legs feel heavy and your sprint is gone. Which store in your muscles has mainly run low?',
          hint: 'This store is the fast fuel close to the muscle.',
          options: ['The store of fat around your muscles', 'The store of protein in your muscles', 'The store of glycogen in your muscles', 'The store of oxygen in your lungs'],
          answer: 'The store of glycogen in your muscles',
          why: 'Glycogen is the quickly usable store and it is small. There is still plenty of fat, but it delivers more slowly. Protein is mainly building material, and oxygen is refreshed with every breath.',
        },
        {
          q: 'A colleague who has been awake for 17 hours notices he is getting sleepier. Why does that sleepiness grow the longer you are awake?',
          hint: 'Something builds up that sleep clears again.',
          options: [
            'Adenosine builds up in your brain',
            'Your blood holds less and less oxygen',
            'Your muscles make more and more cortisol',
            'Your internal clock runs faster and faster',
          ],
          answer: 'Adenosine builds up in your brain',
          why: 'Adenosine builds up as long as you are awake and sleep clears it. The clock does not run faster, it only sets at which time of day you feel sleepy.',
        },
        {
          q: 'Your colleague finishes a night shift, keeps yawning and gets into his car for a half-hour drive. What is safest?',
          hint: 'Yawning and heavy eyes warn that sleep is close.',
          options: [
            'Open the window and play loud music until he is home',
            'Walk around for a few minutes and then set off',
            'Do not drive: sleep first, or arrange a ride',
            'Drive on quickly so he is home and in bed sooner',
          ],
          answer: 'Do not drive: sleep first, or arrange a ride',
          why: 'A window and music only delay sleep briefly. A short walk does not pay off the sleep debt and speeding makes a mistake more dangerous. A nap of about 20 minutes or a lift is safer.',
        },
        {
          q: 'At half past two in the afternoon everyone in your team is flagging. Select all the things that can explain or worsen the afternoon dip.',
          kind: 'all',
          hint: 'Think of the clock, lunch and last night’s sleep.',
          options: [
            'The internal clock has a small dip then',
            'A lunch heavy in carbohydrates',
            'The lungs stop taking in oxygen then',
            'Too little sleep the night before',
            'Muscle tissue goes to rest after lunch',
          ],
          answers: ['The internal clock has a small dip then', 'A lunch heavy in carbohydrates', 'Too little sleep the night before'],
          why: 'The dip goes with your clock, can get stronger after a heavy lunch and is worse when you are tired. Your lungs and muscles do not switch off at this hour.',
        },
        {
          q: 'A team leader has been in peak load for months and sleeps badly. He says stress keeps him sharp. What is true about long-term stress?',
          hint: 'It is about the difference between a short peak and one that stays.',
          options: [
            'It trains the immune system, which gets stronger',
            'It can hold back the immune system and cause complaints',
            'It is harmless as long as you can still cope',
            'It keeps the heart in good condition instead',
          ],
          answer: 'It can hold back the immune system and cause complaints',
          why: 'Short stress helps for a while, but long pressure keeps cortisol high, holds back the immune system and goes with more heart problems and depression. Still coping is no proof that it is harmless.',
        },
        {
          q: 'After a match a player asks what serves what. Match each part of recovery to what it does.',
          kind: 'match',
          hint: 'Ask yourself: does it refill, build or give time?',
          pairs: [['Bread, rice or pasta', 'Refills the glycogen store'], ['Protein from your food', 'Supplies building blocks for muscles'], ['A good night', 'Gives time to repair'], ['Drinking water', 'Replaces fluid you sweated out']],
          why: 'Recovery is more than one thing: refilling, building, time and fluid. If one is missing, you start the next training behind.',
        },
        {
          q: 'In a hockey duel a player gets the ball against her head. She says she is fine, but looks vague and answers slowly. What is right?',
          hint: 'Slow answers are a sign, even when someone says they are fine.',
          options: [
            'Five minutes on the bench and then back on',
            'Play on, as she did not black out',
            'Check after half time whether the headache has eased',
            'Off the pitch, tell the staff and no return',
          ],
          answer: 'Off the pitch, tell the staff and no return',
          why: 'With a suspected concussion a player leaves the pitch and does not return that day. Losing consciousness is not required. A second blow can be life-threatening, so five minutes is too short.',
        },
      ],
      practice: [
        {
          q: 'An operator switches from night shift to early shift with one day between and is always tired. You make the roster. What is the best first step?',
          hint: 'Look at which order of shifts disturbs the rhythm least.',
          options: [
            'Roster them early, then late, then night',
            'Let the team switch shifts on alternate days',
            'Arrange strong coffee at the start of a shift',
            'Put the most tired operators on the nights',
          ],
          answer: 'Roster them early, then late, then night',
          why: 'According to RIVM that order usually disturbs the rhythm least. Quick switching gives the clock no chance, coffee only hides tiredness and tired people on nights raise the risk.',
        },
        {
          q: 'A teammate takes a blow to the head in training. Put the steps in the right order.',
          kind: 'order',
          hint: 'Safety first, then assessment, then aftercare.',
          items: [
            'Stop play and take him off the pitch',
            'Look for warning signs and call 112 if needed',
            'Make sure someone stays with him and report it',
            'Let him back only when all complaints are gone',
          ],
          why: 'First you prevent a second blow. Then you check whether it is urgent. After that someone watches him, and only much later comes the build-up.',
        },
      ],
      situation: {
        scene: 'A new colleague asks why he is no longer sharp after a week of night shifts, even though he drinks coffee.',
        ask: 'How do you explain it in four sentences?',
        model: 'Your body has a clock and a sleep counter. At night you work against the clock, and by day you sleep worse. Coffee only blocks the tiredness signal for a while. So you have to get the sleep, not hide the need.',
        rubric: ['Names the clock and sleep pressure', 'Says coffee only blocks the signal briefly', 'Says sleep cannot be replaced'],
      },
      sayIt: 'Coffee hides the bill, sleep pays it.',
      terms: [
        { term: 'Glycogen', def: 'Stored sugar in liver and muscles, a fast but small store.' },
        { term: 'Adenosine', def: 'Substance that builds up while you are awake and makes you sleepy.' },
        { term: 'Cortisol', def: 'Stress hormone that stays high for long when pressure lasts.' },
      ],
    },
  ],
};
