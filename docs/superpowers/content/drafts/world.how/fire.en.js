// world.how (EN), topic fire: Fire and energy. Four levels as micro lessons. Draft; sources for numbers and safety rules in README-fire.md.
export default {
  lessons: [
    {
      id: 'world.how.burn',
      gist: 'Fire needs fuel, oxygen and heat together; take one away and it goes out, but never use water on burning fat.',
      title: 'How fire works',
      pre: [
        {
          q: 'You are frying chips in a pan of oil on the stove and the oil catches fire. What do you do to stop the flames?',
          hint: 'Think about what a fire needs from outside to keep burning.',
          options: ['Pour a glass of water into it', 'Carry the burning pan to the sink', 'Slide a fitting lid over it', 'Turn the cooker hood to its highest setting'],
          answer: 'Slide a fitting lid over it',
          why: 'A lid keeps the oxygen out, and without oxygen there is no fire. Water and walking with the pan make it worse.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Three things at once',
          teach: [
            'A fire needs three things at the same time: fuel (wood, gas, fat, paper), oxygen (from the air) and heat, enough to keep it burning.\n\nThis is called the fire triangle. Take one side away and the fire goes out. Turning off the gas removes fuel, a lid removes oxygen, cooling removes heat.',
          ],
          why: ['So there are three possible routes to stopping a fire, and you pick the one that works safely in that situation.'],
          simpler: ['Think of a barbecue. Charcoal is the fuel, the air supplies oxygen and the firelighter gives the first heat. Without one of the three you get no sausage.'],
          ask: ['r0', 'r4', 'c2'],
          model: { id: 'world.how.burn.triangle', after: 0 },
        },
        {
          id: 'water',
          title: 'Water does not always help',
          teach: [
            'Water cools well. For a burning wastepaper bin or a wood fire that can help.\n\nWith burning oil or fat you never do it: the water sinks into the hot oil, boils at once and the steam throws drops of burning oil into the kitchen. A burning electrical appliance does not get water either.',
          ],
          why: ['Water that turns to steam takes up far more room and drags hot oil along. That cloud of oil drops catches fire very easily.'],
          simpler: ['Drop a little water into a hot frying pan and it spits. Now picture a full pan of burning oil: then fire spits out instead of a bit of fat.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'pan',
          title: 'Pan fire',
          teach: [
            'The Dutch fire service says: stay calm, turn off the heat, cover the pan with a lid, baking tray or sturdy tray, switch off the cooker hood and leave the pan covered until it has cooled.\n\nDo not walk with the pan and do not use a fire blanket. Do not lift the lid early: fresh oxygen can set the fat alight again.',
          ],
          why: ['The oil is still very hot when the flames are gone. Let in air and the fire has all three things again.'],
          simpler: ['See it as a sleeping dog. The flames are gone, but do not wake it by peeking under the lid right away.'],
          example: {
            kind: 'worked',
            text: 'You are frying croquettes in a pan and the oil flares up.\n\nStep 1: you turn off the burner.\nStep 2: you hold the baking tray like a shield in front of you and push it from front to back over the pan.\nStep 3: hood off, leave the pan.\n\nThe croquettes do not return to the table. A pity, but the kitchen is still there.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'leave',
          title: 'When you leave',
          teach: [
            'Sometimes you can put out a small starting fire yourself, but only if you can get away without danger. In doubt, go.\n\nOften you have only three minutes to get out safely. Smoke is the biggest danger: stay low near the floor, close doors behind you and call 112 outside. Do not go back for things.',
          ],
          why: ['Smoke is poisonous and you cannot see in it. A closed door holds back smoke and fire for a while.'],
          simpler: ['Picture a staircase full of black smoke. That is no place to look for your laptop. Low down the air is still the best.'],
          ask: ['r3'],
        },
        {
          id: 'outside',
          title: 'Barbecue and burns',
          teach: [
            'Barbecue outside, never indoors or in a shed: you cannot see or smell carbon monoxide. Never throw methylated spirit or petrol onto a burning barbecue.\n\nBurned yourself anyway? Cool for 10 to 20 minutes with lukewarm, gently running water. If the burn is serious, call 112.',
          ],
          why: ['Spirit gives off a lot of vapour at once, and the flame can shoot back to your hand. Long cooling limits the damage to your skin.'],
          simpler: ['A barbecue that will not start? Wait, or use more firelighters. Spirit is the quickest route to a burned arm and a ruined party.'],
          ask: ['r5'],
        },
      ],
      said: 'What you hear: “Just throw water on it, that always works.”',
      recall: [
        {
          q: 'A wood campfire is burning. Someone shoves sand over it until the flames are gone. Which of the three things does the sand mainly take away?',
          hint: 'Think about what sand does to the air around the wood.',
          options: ['The fuel, because the wood is gone', 'The heat, because sand is cold', 'The oxygen, because air cannot reach the wood', 'The smoke, because it stays under the sand'],
          answer: 'The oxygen, because air cannot reach the wood',
          why: 'Sand covers the wood so that no fresh air gets to it. The wood is still there, so the fuel has not disappeared.',
        },
        {
          q: 'A pan of frying fat is burning in your kitchen. A friend grabs a bucket of water. What happens if he throws it into the pan?',
          hint: 'Water boils long before the fat is cool enough to stop burning.',
          options: ['The flames go out, because water cools', 'The water floats on top and smothers the flames', 'Little happens, the water evaporates slowly', 'A fireball of spattering oil forms'],
          answer: 'A fireball of spattering oil forms',
          why: 'The water sinks into the hot oil, turns to steam in one go and throws drops of oil up. A lid is the safe way.',
        },
        {
          q: 'You smothered a pan fire with a lid and the burner is off. After a minute you want to check whether it is out. What do you do?',
          hint: 'What does the fire still have when the flame has only just gone?',
          options: ['Leave the lid on until the pan has cooled', 'Lift the lid for a moment to look', 'Carry the pan outside to cool', 'Switch the cooker hood on against the smoke'],
          answer: 'Leave the lid on until the pan has cooled',
          why: 'The fat is still very hot. Oxygen under the lid can set it burning again. The fire service advises waiting at least half an hour.',
        },
        {
          q: 'Your flat fills with black smoke after a small fire in the hallway, and you can still reach the way out. What do you do? Select all that apply.',
          kind: 'all',
          hint: 'Think of the air near the floor and of what a closed door does.',
          options: ['First save your laptop and passport from the smoke', 'Get out low, near the floor', 'Open the windows to clear the smoke', 'Close doors behind you', 'Call 112 once you are outside'],
          answers: ['Get out low, near the floor', 'Close doors behind you', 'Call 112 once you are outside'],
          why: 'Out fast, stay low, close doors and call from outside. Belongings cost time and open windows give the fire air.',
        },
        {
          q: 'The gas on your stove is burning and you turn the knob off. The flame is gone at once. Fill in the word for the thing you took away.',
          kind: 'gap',
          hint: 'What no longer flows through the burner?',
          text: 'By turning off the knob I take away the ___.',
          accept: ['fuel'],
          choices: ['fuel', 'oxygen', 'heat', 'smoke'],
          why: 'Gas is the fuel. The air and the hot burner are still there, but without gas there is nothing left to burn.',
        },
        {
          q: 'At a party the host wants to pour methylated spirit on the already burning barbecue because the fire is weak. What do you say to keep everyone safe?',
          hint: 'Think about where the flame goes when the spirit vapour catches.',
          options: ['Pour the spirit in small splashes', 'Use petrol then, it burns less fiercely', 'Move the barbecue indoors, out of the wind', 'Pour nothing on it; use firelighters or wait'],
          answer: 'Pour nothing on it; use firelighters or wait',
          why: 'Liquid on a burning fire can flash back, and petrol does that too. Barbecuing indoors gives carbon monoxide.',
        },
      ],
      practice: [
        {
          q: 'You charge your phone on a table and the power strip starts to burn. You have no extinguisher, only a bucket of water, and you can get out safely. What do you do?',
          hint: 'Water and electricity are a bad mix.',
          options: ['Throw water on it to cool it', 'Lay a damp towel on the fire', 'Pull the plug out of the burning strip by hand', 'Leave, close the door and call 112'],
          answer: 'Leave, close the door and call 112',
          why: 'Burning electricity gets no water. If an extinguisher cannot do it safely, you leave and call.',
        },
        {
          q: 'Put the steps for a pan fire in a safe order.',
          kind: 'order',
          hint: 'First the heat, then the air.',
          items: ['Stay calm and turn off the burner', 'Slide a lid or baking tray over the pan', 'Switch off the cooker hood', 'Leave the pan covered to cool'],
          why: 'The fire service order: heat source off, cover the pan, hood off and then wait.',
        },
        {
          q: 'Match each action to the side of the fire triangle it mainly takes away.',
          kind: 'match',
          hint: 'Three sides, three actions.',
          pairs: [['Turning off the gas tap', 'Fuel'], ['Lid on the burning pan', 'Oxygen'], ['Water on a burning wooden plank', 'Heat']],
          why: 'With the gas shut there is nothing left to burn, a lid shuts out air, water cools wood below the temperature at which it burns.',
        },
      ],
      situation: {
        scene: 'A colleague wants to use a deep fryer pan on a gas ring on the terrace for the team drinks.',
        ask: 'What do you agree on before the oil goes on?',
        model: 'I ask whether we have a fitting lid within reach, that nobody leaves the pan unattended and that we never use water. If it flares up, we turn off the gas, slide the lid over it and leave the pan.',
        rubric: ['Lid ready and someone at the pan', 'No water on burning fat', 'Know when to leave and call 112'],
      },
      sayIt: 'I take away one of the three: fuel, oxygen or heat.',
      terms: [
        { term: 'Fire triangle', def: 'Model with the three things a fire needs: fuel, oxygen and heat.' },
        { term: 'Fuel', def: 'The substance that burns, such as wood, gas, fat or paper.' },
        { term: 'Carbon monoxide', def: 'Poisonous gas from incomplete burning that you cannot see or smell.' },
      ],
    },
  ],
};
