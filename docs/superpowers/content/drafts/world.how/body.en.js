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
  ],
};
