// eng.mechanics (EN): Materials and strength, 4 topics × 4 levels: forces, moments and stress; material strength and testing; fatigue and failure; heat treatment and material choice.
export default {
  lessons: [
    // Topic: Forces, moments and stress
    {
      id: 'eng.mechanics.forces',
      gist: 'Weight is mass × 9.81 m/s² and a moment is force × arm; dynamic and impact loads can be a multiple of the static weight.',
      title: 'Force, weight and torque',
      pre: [
        {
          q: 'A crate with a mass of 100 kg hangs still from a hook. Roughly how large is the force on the hook?',
          options: ['About 10,000 N', 'About 10 N', 'About 100 N (0.1 kN)', 'About 1,000 N (1 kN)'],
          answer: 'About 1,000 N (1 kN)',
          why: 'Weight = mass × 9.81 m/s²: 100 × 9.81 = 981 N, about 1 kN.',
        },
      ],
      parts: [
        {
          id: 'weight',
          title: 'Mass, weight and the newton',
          teach: [
            'Force is a push or a pull, measured in newtons (N). Mass is how much material there is, in kilograms. Weight is the force gravity puts on a mass: mass × 9.81 m/s². So a 100 kg crate pulls on its hook with about 981 N; engineers round to “1 kN per 100 kg” (a kilonewton, kN, is 1,000 N).\n\nDrawings and data sheets give loads, the forces a part must carry, in N or kN.',
          ],
          why: [
            'The earth pulls on every kilogram with the same force, about 9.81 N. Double the mass gives double the pull. Weight is therefore a force that grows with the mass, not a property of the material.',
          ],
          simpler: [
            'Think of a shopping bag. What is inside is the amount of stuff: the mass. How hard the bag pulls on your hand is the weight. On the moon the same stuff is in it, but it pulls much less.',
          ],
          ask: ['r0'],
        },
        {
          id: 'moment',
          title: 'Moment: force times arm',
          teach: [
            'Torque is a turning force: force × lever arm, the distance from the turning point to where the force acts. Pushing 200 N on a wrench 0.25 m long gives 50 Nm (newton-metres).\n\nDouble the arm and you need half the force for the same torque. Bolts are tightened to a set torque, motors deliver torque at their shaft, and a gearbox trades speed for torque: slower out, more torque.',
          ],
          why: [
            'A lever multiplies your force. At the end of a long arm you push less hard for the same turning effect. The turning effect depends on how far from the pivot you push, not only on how hard.',
          ],
          simpler: [
            'Think of a door. Push close to the hinges and it takes a lot of force. Push at the edge, by the handle, and it opens easily. The further from the pivot, the less force you need.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Equilibrium: what does each support carry?',
          teach: [
            'A part that doesn’t move is in equilibrium: all its forces and torques balance out. That simple rule lets engineers work out what each support, bolt or bearing carries.\n\nA load exactly in the middle of a beam on two supports puts half its weight on each. Move it close to one support and that support takes nearly all of it. The total stays the same; the split changes.',
          ],
          why: [
            'When something does not move, all forces push and pull exactly against each other. What pushes the load down, the supports must together push up. How that is shared between the supports follows from where the load sits.',
          ],
          simpler: [
            'Think of a plank that you carry with a friend, with a heavy bucket on it. With the bucket in the middle, you both feel the same. With the bucket close to you, you feel almost all of it and your friend almost nothing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kinds',
          title: 'Static, dynamic and impact',
          teach: [
            'Loads come in kinds, and each has a familiar example. A static load is constant, like a tank on its legs. A dynamic load changes over time, like a press stroke or a vibrating motor. An impact load is a sudden blow: a dropped load, an emergency stop.\n\nDynamic and impact loads can be several times the static weight. Designers multiply the weight by a dynamic factor, often somewhere between 1.1 and 2. When someone says “it only weighs 200 kg”, ask how it is loaded.',
          ],
          why: [
            'A load that arrives suddenly has no time to build up gently: the part must catch it all at once. A varying load pushes again and again. The same mass can load a part far harder than a still one.',
          ],
          simpler: [
            'Think of a rucksack. Standing still, it weighs on your shoulders calmly. Walk, and it bounces along with every step, so you feel extra pull all the time. Jump off a step and you feel a jolt much bigger than its weight.',
          ],
          pictures: [
            {
              id: 'eng.mechanics.forces.loads',
              alt: 'Table of three kinds of load with an example of each: static, dynamic and impact.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'lift',
          title: 'Lifting gear and working load',
          model: { id: 'eng.mechanics.forces.lift', after: 0 },
          teach: [
            'Lifting gear such as slings, shackles (U-shaped links closed by a pin) and hoists carries a working load limit (WLL): the maximum load it may lift in normal use, on a tag or stamped on the part. The breaking load is several times higher, typically 4 to 7 times, but that margin is not yours to use.\n\nA common mistake: forgetting the sling angle: with two legs spread 120° apart, each leg carries the full load. On the floor, ask: where is the WLL tag, and who checked the angle?',
          ],
          why: [
            'A slanted sling leg must pull sideways as well as up. The more slanted the leg, the harder it has to pull to carry the load. That is why each leg carries more than its own share of the weight.',
          ],
          simpler: [
            'Think of a hammock between trees. Hang it tight and the ropes pull much harder on the trees than when it sags deeply. Slings that stand wide apart are loaded harder in the same way than the load alone suggests.',
          ],
          ask: ['r4'],
        },
        {
          id: 'motor',
          title: 'A motor on the wall',
          pictures: [
            {
              id: 'eng.mechanics.forces.moment',
              alt: 'Flow of the worked example: weight 490 N, moment at the wall 196 Nm, and 392 Nm with the motor out at 0.8 m.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'A 50 kg motor is mounted on a wall bracket, with its centre 0.4 m from the wall. Weight: 50 × 9.81 = 490 N. The turning moment at the wall: 490 N × 0.4 m = 196 Nm, and the top bolts take that as tension, a pull.\n\nA redesign moves the motor out to 0.8 m: the moment doubles to 392 Nm, with the same motor. Because the motor vibrates, the engineer also applies a factor for the dynamic load on top. The weight didn’t change; the lever arm and the way it’s loaded did.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s only fifty kilos, but it hangs eight hundred mil out and it vibrates. Check the bolts.”',
      recall: [
        {
          q: 'A data sheet gives the most pull a bracket bolt may carry in kilonewtons. The hoist that has to hang from it is labelled in kilograms, and a colleague compares the two figures directly. What is wrong with that?',
          options: [
            'A kilogram figure is no force: it has to be converted into one first',
            'Nothing: kilograms and kilonewtons are the same unit in two sizes',
            'The label is a weight already, so it must be divided by 9.81 first',
            'Nothing for a hoist at rest: forces matter once the load starts moving',
          ],
          answer: 'A kilogram figure is no force: it has to be converted into one first',
          hint: 'What does the data sheet give, and what does the label give?',
          why: 'Loads are forces in N or kN; a label in kg gives a mass, the amount of material. It becomes a force through the pull of gravity (about 1 kN per 100 kg) before it can be set against a force rating. And 1 N? Roughly a 100 g apple in your hand. A fitting fruit.',
        },
        {
          q: 'A bolt must be tightened to 60 Nm. The fitter picks a wrench that is twice as long. What is true?',
          options: [
            'The moment on the bolt becomes twice as big',
            'They need twice as much force',
            'Nothing changes, because the moment does not depend on the wrench',
            'They reach the same moment with about half the force',
          ],
          answer: 'They reach the same moment with about half the force',
          why: 'Moment is force times arm. With an arm twice as long, half the force is enough for the same moment.',
        },
        {
          q: 'A beam rests on two supports. A heavy load sits close to the left support. What happens to the forces on the supports?',
          options: [
            'The left support carries almost the whole load, the right one almost nothing',
            'Both supports keep carrying half of the load',
            'The right support carries the most, because it sits at a greater distance',
            'Together they carry less than the load, because the beam carries part itself',
          ],
          answer: 'The left support carries almost the whole load, the right one almost nothing',
          why: 'Together the supports must carry the whole load. With the load close to one support, that one carries almost all of it; the total stays the same.',
        },
        {
          q: 'A press hits a part once every second, all day. What kind of load is that on the press frame?',
          options: ['Static', 'Dynamic', 'No load', 'A weight load'],
          answer: 'Dynamic',
          why: 'Dynamic means that the load keeps changing. That matters: a load a frame carries easily at rest can still crack it after millions of strokes. A machine that stands still gives a static load.',
        },
        {
          q: 'A crew lifts a machine part with a two-leg sling. Which questions belong in a good check beforehand? Select all that apply.',
          kind: 'all',
          options: [
            'What is the working load limit (WLL) on the label?',
            'How many kWh does the hoist use per year?',
            'What angle is there between the two legs?',
            'How old is the paint on the hook?',
            'Who checked the label and the angle?',
            'How heavy is the load that hangs on it?',
          ],
          answers: [
            'What is the working load limit (WLL) on the label?',
            'What angle is there between the two legs?',
            'Who checked the label and the angle?',
            'How heavy is the load that hangs on it?',
          ],
          why: 'The working load on the label and the angle of the legs decide what the slings carry, and someone must have checked that. Energy use and paint say nothing about the carrying capacity.',
        },
        {
          q: 'A fan motor is mounted on a support on the wall. It vibrates when it runs. You want to know whether the bolts will hold it. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Work out the weight of the motor',
            'Multiply that weight by the distance to the wall',
            'Add something extra to that result for the vibration',
            'Compare that total with what the bolts can take',
          ],
          why: 'A heavy motor close to the wall can pull less on the bolts than a light one far away, so weight and distance belong together: that is the moment. Vibration makes the load higher now and then. If you compare without that extra, the support looks stronger than it is.',
        },
      ],
      practice: [
        {
          q: 'Drawings and data sheets in a factory show numbers with kg, N, Nm or kN after them. Which unit goes with what you measure?',
          kind: 'match',
          pairs: [
            ['Mass: how much material there is in a box', 'Kilogram (kg)'],
            ['Weight: the force with which that box pulls down', 'Newton (N)'],
            ['Moment: how hard you turn with a spanner', 'Newton metre (Nm)'],
            ['A large force, counted per thousand newtons', 'Kilonewton (kN)'],
          ],
          why: 'A 10 kg box has a mass of 10 kg on the moon too, but weighs less there: weight is the force with which it pulls down. A moment is force times distance, and that is why the unit has two letters.',
        },
      ],
      situation: {
        scene: 'You’re at a plant where maintenance wants to hang a new 400 kg electric hoist from an existing roof beam, “because the old one was 300 kg and that was fine”.',
        ask: 'What do you ask before it goes up?',
        model: 'What load is the beam designed for, and who checked it? The hoist weighs 400 kg, but what will it lift on top of that, and how hard can a load stop or swing: the dynamic load can be well above the static weight. Where on the beam does it hang: near a support or in the middle of the span, the distance between supports? And what are the beam and the hoist’s rated WLL? Someone qualified should sign off the calculation.',
        rubric: [
          'Asks for the beam’s rated capacity and a calculation, not a comparison with the old hoist',
          'Includes the lifted load and dynamic effects, not just the hoist’s weight',
          'Asks where on the span the load hangs',
        ],
      },
      sayIt: 'Explain to a production supervisor in 60 seconds the difference between mass, weight and torque.',
      terms: [
        {
          term: 'Newton',
          def: 'Unit of force (N); 100 kg weighs about 1,000 N, or 1 kN.',
        },
        {
          term: 'Torque',
          def: 'Turning force: force × lever arm, in Nm.',
        },
        {
          term: 'Equilibrium',
          def: 'All forces and torques on a part that doesn’t move balance out; used to work out what each support carries.',
        },
        {
          term: 'Static load',
          def: 'A load that stays constant, like a tank on its legs.',
        },
        {
          term: 'Dynamic load',
          def: 'A load that changes over time; can be several times the static weight.',
        },
        {
          term: 'Working load limit (WLL)',
          def: 'The maximum load lifting gear may carry in normal use, marked on the gear.',
        },
      ],
    },
    {
      id: 'eng.mechanics.stress',
      gist: 'Stress (F / A, in MPa) decides whether a part fails; stiffness is not strength, because stronger steel has nearly the same E.',
      film: 'eng.mechanics.stress',
      title: 'Stress, strain and stiffness',
      pre: [
        {
          q: 'Two rods of the same diameter, one steel and one aluminium, carry the same pulling force. Both stay elastic. Which stretches more?',
          hint: 'With the same size and force the stress is equal. Which property of the material then decides how much it stretches?',
          options: [
            'The aluminium rod',
            'The steel rod',
            'Both stretch the same',
            'Neither: elastic means no stretch',
          ],
          answer: 'The aluminium rod',
          why: 'Aluminium is about a third as stiff as steel (E about 70,000 against 210,000 MPa), so it stretches about three times as much.',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Stress: force per area',
          teach: [
            'Stress is force per area: σ = F / A. The area is the cross-section: the surface you would see if you sawed the part straight through. Stress is in N/mm², which is the same as MPa (megapascal). A 10 kN pull on a rod with a 100 mm² cross-section gives 100 MPa.\n\nStress, not force, decides whether a part fails: the same force is harmless on a thick bar and fatal on a thin one.',
          ],
          why: [
            'The same force spreads over the area of the cross-section. When that area is small, every bit of material carries a lot and it fails there. So force per area decides, not force alone.',
          ],
          simpler: [
            'Think of stiletto heels. Someone on stilettos sinks through a soft floor, while an elephant on broad feet does not, although the elephant is far heavier. The same force on a small area is much harder on the material than spread over a large area.',
          ],
          ask: ['r0'],
        },
        {
          id: 'strain',
          title: 'Strain and the elastic range',
          teach: [
            'Strain is how much a part stretches relative to its length: ε = ΔL / L, the change in length divided by the original length. A 1,000 mm bar that gets 0.5 mm longer has a strain of 0.0005.\n\nUp to a limit, metals behave like a spring: pull harder and they stretch more, let go and they spring back. That is the elastic range.',
          ],
          why: [
            'Metal is made of atoms held together by forces, like balls with springs between them. Pull a little and the springs stretch and pull back when you let go. Only with too much do the atoms slide past each other.',
          ],
          simpler: [
            'Think of a rubber band. Pull it gently and it springs back when you let go. Pull it far too hard and it stays slack or snaps. Metal does the same, only you need a much bigger force.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modulus',
          title: 'E: the stiffness of the material',
          teach: [
            'In the elastic range, stress = E × strain. E, Young’s modulus, is the stiffness of the material itself: about 210,000 MPa (210 GPa) for steel, 70,000 for aluminium, 2,000 to 3,000 for many plastics.\n\nSo under the same stress, aluminium stretches three times as much as steel, and plastic about a hundred times as much. E barely changes between grades: a cheap steel and an expensive one have almost the same E.',
          ],
          why: [
            'E depends on how firmly the atoms hold together: the stiffer that bond, the less you can pull them apart. All steels are mostly iron, so E stays almost the same, even when the steel gets stronger.',
          ],
          simpler: [
            'Think of a steel wire and a rubber cord of the same thickness. Hang the same weight on both and the rubber cord stretches much further. The material itself is floppier. That is what E says: how stiff the material is, apart from its shape.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stiff',
          title: 'Stiffness is not strength',
          teach: [
            'Stiffness and strength are different things. Stiffness is how much a part deflects, bends or stretches, under load; strength is how much load it takes before it bends permanently or breaks.\n\nHigh-strength steel is much stronger than mild steel, the common low-carbon structural steel, but just as stiff: the same E. If a frame flexes too much, a stronger grade won’t help; more material or a better shape will.',
          ],
          why: [
            'Stiffness is about the elastic range: how much a part gives before anything permanent happens. Strength is about the edge of that range. A stronger grade moves that edge, but not the slope, and so not the stiffness.',
          ],
          simpler: [
            'Think of a ruler sticking out over the edge of a table. It does not break, but it sags under a small eraser. A ruler made of stronger material sags just as far. Stand it on its edge and it hardly sags.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shape',
          title: 'Shape counts as much',
          teach: [
            'Shape matters as much as material. The bending stiffness of a beam rises with its height cubed: a beam twice as tall is eight times stiffer. That is why beams are I-shaped and why a tube beats a solid rod of the same weight.\n\nIn practice you see it as a frame that shakes when the machine runs, or a dial gauge needle that moves when someone leans on the table. The sharp question: is this about breaking, or about moving?',
          ],
          why: [
            'When bending, the outer layers are stretched or squeezed most and the middle hardly at all. Material far from the middle does most of the work. So a tall section is stiffer than a flat one with the same steel.',
          ],
          simpler: [
            'Think of a stack of paper. As loose sheets they bend with almost no force. Glue them into a thick stack and it feels stiff. The same amount of material, but taller: that is where the stiffness comes from.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rod',
          title: 'Tie rod: steel versus aluminium',
          film: true,
          example: {
            kind: 'worked',
            text: 'A steel tie rod, a rod that only carries a pull, of Ø20 mm (20 mm diameter) has a cross-section of 314 mm². It carries 31.4 kN: stress = 31,400 / 314 = 100 MPa. Strain = 100 / 210,000 = 0.000476. Over its 2,000 mm length that is 0.95 mm of stretch.\n\nThe same rod in aluminium: 100 / 70,000 × 2,000 = 2.86 mm. Both are well below their yield strength, the stress where they would start to bend for good (assuming structural steel and a structural aluminium alloy such as 6082), so both are strong enough.\n\nBut if the rod holds a machine alignment, the aluminium version moves three times as much. The question was never only “will it break?”, but also “how much will it move?”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Strength isn’t the issue, it’s stiffness. High-tensile steel won’t help; we need a deeper section.”',
      recall: [
        {
          q: 'A round bar carries a pull. It is thick at both ends and has a thin turned neck in the middle. Where is the stress highest, and so where is the bar most likely to give way?',
          options: [
            'At the thick ends, because the bar has the most material there to be pulled',
            'The same everywhere, because one force pulls through the whole bar',
            'At the neck, because the pull is shared over the least material there',
            'At the end nearest the load, because the pull enters the bar there',
          ],
          answer: 'At the neck, because the pull is shared over the least material there',
          hint: 'Follow the pull along the bar: what changes from place to place?',
          why: 'The force is the same along the bar, but stress is force per area. The neck has the smallest cross-section, so each bit of material there carries most.',
        },
        {
          q: 'A machine pulls a steel bar a tiny bit longer. When the machine lets go, the bar is just as long as before. What does that say about the stress in the bar?',
          options: [
            'The stress stayed below the yield strength of the steel',
            'The stress went above the yield strength, and the steel recovered',
            'There was no stress, as steel cannot stretch',
            'The stress stayed in the bar and made it stiffer',
          ],
          answer: 'The stress stayed below the yield strength of the steel',
          why: 'Up to the yield strength steel behaves like a spring: everything goes back. Above it the metal shifts inside, and then part of the lengthening stays. Steel does not recover from that.',
        },
        {
          q: 'A steel machine frame deflects too much under load, but nothing breaks. What helps?',
          options: [
            'Swap to high-strength steel of the same dimensions',
            'Make the section taller or add stiffeners',
            'Run the frame at a lower temperature',
            'Tighten the frame bolts a lot harder than before',
          ],
          answer: 'Make the section taller or add stiffeners',
          why: 'Bending is about stiffness, and that is about the same for any steel grade. Stronger steel breaks later, but bends just as far. A taller section does help: it puts material far from the middle, where it resists the bending best.',
        },
        {
          q: 'A beam is made twice as tall, with the same width and material. How much stiffer does that make it in bending?',
          options: [
            'It becomes twice as stiff',
            'It becomes four times as stiff',
            'It becomes eight times as stiff',
            'It stays as stiff, as the width decides',
          ],
          answer: 'It becomes eight times as stiff',
          why: 'Height counts to the third power: 2 × 2 × 2 = 8. You can feel it with a ruler: flat it bends easily, on its edge hardly at all. Making it twice as wide gives only twice the stiffness.',
        },
        {
          q: 'A bracket bends too much. A designer looks for another material and checks the number E in the table, the modulus of elasticity. Which statements about E are true? Select all that apply.',
          kind: 'all',
          options: [
            'Steel has a higher E than aluminium',
            'A stronger steel has a much higher E',
            'Plastic has a much lower E than steel, so it stretches further',
            'E tells you how stiff the material itself is',
            'E is the force at which a part breaks',
          ],
          answers: [
            'Steel has a higher E than aluminium',
            'Plastic has a much lower E than steel, so it stretches further',
            'E tells you how stiff the material itself is',
          ],
          why: 'E is the stiffness of the material: steel is stiffer than aluminium and much stiffer than plastic. E hardly changes between steels, and the load capacity is a different property.',
        },
        {
          q: 'A rod keeps a machine exactly straight. Someone wants to replace the steel rod with an aluminium one of the same thickness. It is strong enough: that has been calculated. What is the best next question?',
          hint: 'The strength check is passed. What else changes when steel becomes aluminium, and which of that matters to this machine?',
          kind: 'best',
          options: [
            'Whether the aluminium is strong enough for this load',
            'Whether the rod can be thicker, so it takes more load',
            'How much further the rod stretches, as aluminium is less stiff',
            'Whether aluminium cracks sooner than steel after years of vibration',
          ],
          answer: 'How much further the rod stretches, as aluminium is less stiff',
          close: 'Whether the rod can be thicker, so it takes more load',
          why: 'The rod is there to keep the machine straight. Aluminium stretches about three times as far under the same force, so the machine may go out of line. The question about cracking is the best one once you know that the load keeps changing; nothing here says so.',
        },
      ],
      practice: [
        {
          q: 'An engineer judges whether a bracket will hold and not give too much. What does he mean by each of these four words?',
          kind: 'match',
          pairs: [
            ['Strength', 'How much load a part takes before it deforms permanently or breaks'],
            ['Stiffness', 'How little a part bends or stretches under load'],
            ['Stress', 'The force per area of the cross-section'],
            ['Strain', 'The stretch relative to the original length'],
          ],
          why: 'A rubber band is not stiff, but that does not make it weak: strength and stiffness are two different things. Stress says how hard the material has it, strain how much longer it gets as a result.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. To save weight, an engineer proposes replacing a steel bracket that holds a camera with an aluminium bracket of exactly the same dimensions. The line has vibration issues already.',
        ask: 'What do you ask?',
        model: 'Aluminium is about a third as stiff as steel: with the same dimensions the bracket will deflect and vibrate about three times as much. Is the bracket there for strength or for stiffness? For a camera, stiffness and vibration matter most. Can the aluminium version be given a deeper or boxed section to match the stiffness, and does it still save weight then?',
        rubric: [
          'Notes that aluminium is about a third as stiff as steel',
          'Separates the strength question from the stiffness and vibration question',
          'Suggests changing the shape to recover stiffness and rechecking the weight gain',
        ],
      },
      sayIt: 'Explain the difference between stiffness and strength to a project manager in 60 seconds.',
      terms: [
        {
          term: 'Stress',
          def: 'Force per area, in N/mm² or MPa.',
        },
        {
          term: 'Cross-section',
          def: 'The surface you would see if you sawed a part straight through; its area carries the load.',
        },
        {
          term: 'Strain',
          def: 'Stretch relative to the original length: ΔL / L.',
        },
        {
          term: 'Young’s modulus',
          def: 'E: the stiffness of a material, stress divided by strain in the elastic range; about 210,000 MPa for steel.',
        },
        {
          term: 'Stiffness',
          def: 'How little a part deflects under load; set by the material’s E and the part’s shape.',
        },
        {
          term: 'Strength',
          def: 'How much load a part takes before it bends permanently or breaks.',
        },
      ],
    },
    {
      id: 'eng.mechanics.bending',
      gist: 'Bending stress is moment divided by section modulus (M / W); with a load at the tip, deflection grows with the length cubed.',
      title: 'Bending and torsion in beams and shafts',
      pre: [
        {
          q: 'A flat steel bar, 60 mm wide and 20 mm thick, bends easily when you load it on its flat side, but hardly when you stand it on its edge. Why?',
          options: [
            'On edge, the bar is taller in the load direction',
            'On edge, the steel is harder because it was rolled that way',
            'On edge, the load is shared by more of the supports',
            'It is the same bar, so it just feels stiffer',
          ],
          answer: 'On edge, the bar is taller in the load direction',
          why: 'Bending strength rises with the height squared and stiffness with the height cubed; on edge the height in the load direction is 60 mm instead of 20 mm.',
        },
      ],
      parts: [
        {
          id: 'moment',
          title: 'Bending moment at the fixed end',
          teach: [
            'Most machine parts don’t simply get pulled; they bend or twist. A bending moment is the turning effect that bends a beam: force × distance. A cantilever, a beam fixed at one end and free at the other, like a wall bracket, has its largest bending moment at the wall: 2 kN at 0.5 m gives 1 kNm.\n\nThat is why brackets crack at the wall or at the first weld, not at the tip.',
          ],
          why: [
            'A load at the free end pulls with a long arm on the place where the beam is fixed. That place takes all the turning effect. That is where the moment is largest and where it cracks.',
          ],
          simpler: [
            'Think of a wall shelf with books. The weight hangs at the far end, but the shelf is loaded hardest where it meets the wall. If it is overloaded, it breaks at the wall, not at the books.',
          ],
          ask: ['r0'],
        },
        {
          id: 'section',
          title: 'Bending stress and section modulus',
          model: { id: 'eng.mechanics.bending.section', after: 0 },
          teach: [
            'Bending stress is σ = M / W: the bending moment divided by the section modulus W, a number that says how well a cross-section resists bending. For a rectangle W = b × h² / 6 (b the width, h the height in the load direction); for a solid round shaft W ≈ 0.1 × d³.\n\nWork in N and mm: a moment in Nm × 1,000 gives Nmm, and Nmm / mm³ gives MPa. Most hand calculation errors are unit errors.',
          ],
          why: [
            'When bending, the outer fibres do the hardest work and the middle hardly any. A tall section puts material far from the middle, where it carries the most. That is why the height counts squared in the section modulus.',
          ],
          simpler: [
            'Think of a piece of cardboard. Lay it flat across a gap between bricks and it sags. Fold the edges up into a kind of roof and it holds much more. Material far from the middle makes a section stronger against bending.',
          ],
          ask: ['r1'],
        },
        {
          id: 'torsion',
          title: 'Torsion: a shaft that twists',
          teach: [
            'Torsion is twisting: a shaft that drives a pump carries the motor torque. The shear stress, the stress that tries to slide layers of material past each other, is τ = T / Wp, with Wp ≈ 0.2 × d³ for a solid shaft.\n\nBecause d is cubed, a slightly thicker shaft helps a lot: from 40 to 50 mm, the stress drops to about half. A torsional fatigue crack often runs at 45° along the shaft, like a spiral.',
          ],
          why: [
            'When twisting, one layer of the shaft turns relative to the next, most at the outside. A thicker shaft has more material further from the middle, and those effects multiply. So the diameter counts to the third power.',
          ],
          simpler: [
            'Think of a washcloth that you wring out. The cloth at the outside turns furthest, the cloth in the middle hardly at all. A shaft is the same: the outer layer gets the most stress, so a slightly thicker shaft helps a lot.',
          ],
          ask: ['r2'],
        },
        {
          id: 'deflect',
          title: 'Deflection: the length counts most',
          teach: [
            'Deflection is how far a beam moves under load. For a cantilever with a load at the tip, δ = F × L³ / (3 × E × I). I is the moment of inertia (more exactly the second moment of area), the section’s resistance to bending deflection: b × h³ / 12 for a rectangle.\n\nLength is cubed too: a bracket twice as long deflects eight times as much. A camera arm or a sensor mount usually fails on deflection long before stress matters.',
          ],
          why: [
            'A longer beam has a longer lever, so a bigger moment. That moment bends every little piece a bit, and those small angles add up over the whole length. Both effects grow with the length, together to the third power.',
          ],
          simpler: [
            'Think of a long fishing rod. Hold it out with a weight at the end and the tip sags much further than with a short rod. A longer overhang has a much bigger effect than you would expect.',
          ],
          ask: ['r3'],
        },
        {
          id: 'check',
          title: 'What does an engineer check?',
          teach: [
            'In practice an engineer checks three things: stress against the yield strength with a safety factor, deflection against what the function allows (often a fraction of a millimetre for alignment), and fatigue if the load varies.\n\nWhat you can ask without doing the sums: where is the largest moment, which way is the profile turned, and did the change make the part longer or thinner? Those three questions catch most of the surprises.',
          ],
          why: [
            'A part can fail in three ways: the stress goes above the limit, it bends too much, or a varying load grows a crack. Each check catches one of those ways, and none covers the others.',
          ],
          simpler: [
            'An inspector does not only ask whether a bridge will collapse. They also look at whether it sags too much and whether cracks have formed after years. Each question fits its own kind of failure, and only together do they give the full picture.',
          ],
          example: {
            kind: 'faded',
            text: 'An S235 steel bracket, a flat strip 20 mm wide and 60 mm high, sticks out 500 mm from a column and carries 2 kN at its tip. The moment at the column is 1,000,000 Nmm. With a section modulus of 12,000 mm³ the bending stress is 83 MPa. S235 only guarantees 225 MPa yield strength at 20 mm thickness: a safety factor of 2.7.\n\nDuring a modification a fitter mounts the same strip flat, 60 mm wide and 20 mm high, because it fits better. The section modulus is then a third: 4,000 mm³. The bending stress becomes 250 MPa, the deflection nine times as big.',
            ask: 'Can the strip stay like this, and what do you ask the fitter?',
            reveal: 'No. At 250 MPa the stress is above the yield strength of 225 MPa: the strip bends permanently. The safety factor of 2.7 has dropped below 1.\n\nSame strip, same load, turned 90°: only the height in the load direction changed. Ask why the strip was turned, who reviewed that change and whether it can go back on its edge. If that does not fit, choose another section with the same height.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s the same flat bar, but you’ve put it on its weak axis. Turn it on edge or it’ll fold.”',
      recall: [
        {
          q: 'A bracket is fixed to the wall on one side. A load hangs at the free end. Where is the bending moment, the effect that tries to bend the bracket, largest?',
          hint: 'A moment is force times lever arm. Walk from the load towards the wall and watch what the arm does.',
          options: [
            'Halfway along the bracket',
            'At the free end, where the load hangs',
            'The same along the whole bracket',
            'At the wall, where the bracket is fixed',
          ],
          answer: 'At the wall, where the bracket is fixed',
          why: 'The moment is force times distance to the load. At the load itself that distance is zero, at the wall it is largest. That is why such a bracket usually breaks at the wall, and why you make it strongest there.',
        },
        {
          q: 'A beam bends under a load. You take a beam that is twice as tall, with the same width and the same load. Roughly what happens to the stress in the beam from bending?',
          options: [
            'The bending stress becomes half',
            'The bending stress stays the same',
            'The bending stress becomes a quarter',
            'The bending stress becomes an eighth',
          ],
          answer: 'The bending stress becomes a quarter',
          why: 'Height helps in two ways: there is twice as much material, and the top and bottom are twice as far apart. Two times two is four. That is why beams stand on their narrow side.',
        },
        {
          q: 'A shaft passes on a turning force and is made a quarter thicker. The turning force stays the same. In a shaft twice as thick the stress from twisting would be eight times smaller. What does this extra quarter do?',
          options: [
            'The stress drops by about 20%, as the shaft is a quarter thicker',
            'The stress drops to an eighth, as the shaft has become thicker',
            'The stress stays the same, as the turning force is the same',
            'The stress drops to about half, as thickness counts heavily',
          ],
          answer: 'The stress drops to about half, as thickness counts heavily',
          why: 'A thicker shaft has more material, and it sits further from the centre, where it does more. So a little thicker already helps a lot. In twisting, 25% thicker brings the stress down to about half. That is often cheaper than a stronger steel grade.',
        },
        {
          q: 'A sensor arm is made twice as long, with the same profile and load at the tip. What happens to the deflection at the tip?',
          hint: 'Look in the deflection formula for the power that belongs to the length.',
          options: [
            'About eight times as large as before',
            'It doubles, in line with the length',
            'It becomes four times as large',
            'It stays the same, as the load is equal',
          ],
          answer: 'About eight times as large as before',
          why: 'The load has a longer lever, and over that greater length the arm can also bend further. Together the length counts three times: 2 × 2 × 2 = 8. If the sensor has to stay still, keep the arm as short as you can.',
        },
        {
          q: 'A supplier wants to make the steel bracket under a motor longer. You cannot check the calculation. Which questions help you hear whether it stays strong enough? Select all that apply.',
          kind: 'all',
          options: [
            '“How many of these brackets have you sold so far?”',
            '“Where is the load on it heaviest?”',
            '“Will the motor still sit at the same height?”',
            '“How is the section turned?”',
          ],
          answers: ['“Where is the load on it heaviest?”', '“How is the section turned?”'],
          why: 'A bracket is loaded hardest where the bending moment is largest, usually where it is fixed. If you make it longer, that moment grows. The way the section is turned says how well it copes: much better on its tall side than flat. That many have been sold says nothing about this length and this motor.',
        },
      ],
      practice: [
        {
          q: 'An engineer explains what happens to a beam under a heavy load. What does he mean by each term?',
          kind: 'match',
          pairs: [
            ['Bending moment', 'The turning effect that bends a beam'],
            ['Section modulus', 'How well a cross-section resists bending stress'],
            ['Shear stress', 'Layers of material trying to slide past each other'],
            ['Deflection', 'How far a beam moves under load'],
          ],
          why: 'A load far from the support gives a large moment. A tall section copes with that better: it has a large section modulus. Shear stress is what you feel when you bend a stack of paper and the sheets slide past each other.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk at a bottling plant. To give operators more room, the team wants to move a vision camera 300 mm further out on its existing aluminium arm. Nobody mentions a calculation.',
        ask: 'What do you ask the engineer?',
        model: 'A longer arm raises the bending moment at the clamp in proportion to the length, and the deflection with the length cubed: from, say, 400 to 700 mm that is (700 / 400)³, more than five times the deflection. Does the camera tolerate that, with the conveyor vibrating? Is the arm turned the strong way, and is the clamp still strong enough? Can we stiffen it with a deeper profile or a brace instead?',
        rubric: [
          'Links a longer arm to a larger moment and a much larger deflection',
          'Asks whether the camera function tolerates the extra movement and vibration',
          'Suggests a stiffer profile or brace and a quick check of the clamp',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why a bracket that gets longer or is turned flat can suddenly bend or shake.',
      terms: [
        {
          term: 'Bending moment',
          def: 'The turning effect that bends a beam: force × distance, largest at the fixed end of a cantilever.',
        },
        {
          term: 'Cantilever',
          def: 'A beam fixed at one end and free at the other, like a wall bracket or a sensor arm.',
        },
        {
          term: 'Section modulus',
          def: 'W: how well a cross-section resists bending stress; b × h² / 6 for a rectangle. Bending stress = M / W.',
        },
        {
          term: 'Torsion',
          def: 'Twisting of a shaft by a torque; gives shear stress τ = T / Wp.',
        },
        {
          term: 'Deflection',
          def: 'How far a beam moves under load; for a cantilever it grows with the length cubed.',
        },
        {
          term: 'Moment of inertia',
          def: 'I, the second moment of area: a section’s resistance to bending deflection; b × h³ / 12 for a rectangle.',
        },
      ],
    },
    {
      id: 'eng.mechanics.calccheck',
      gist: 'An FEM plot is only as good as its input: ask about loads and supports, check by hand, distrust peaks that keep climbing on refinement.',
      title: 'Reading a strength calculation and an FEA plot',
      pre: [
        {
          q: 'An engineer shows a coloured picture from a computer model of a frame. One spot is red: the stress is highest there. You do not know which number goes with red and which load is in the model. What do you know about that spot now?',
          options: [
            'That the frame will crack there when it is in use',
            'That the steel deforms for good there and must be thicker',
            'That you cannot say yet whether it is overloaded there',
            'That the model is too coarse there and must be made again',
          ],
          answer: 'That you cannot say yet whether it is overloaded there',
          why: 'The program colours the highest spot red, even if that stress is very low. So ask which number goes with red, which loads were used and how much the steel can take. Only then do you know whether something is wrong.',
        },
      ],
      parts: [
        {
          id: 'fem',
          title: 'What an FEA plot is',
          teach: [
            'FEA (finite element analysis) cuts a 3D model of a part into thousands of small pieces and computes the stress in each. The result is a colour plot: blue low, red high.\n\nThe pieces together are the mesh. A coarse mesh, with big elements, smooths out peaks; a fine mesh in the right places catches them. A plot is only as good as its inputs: the geometry, the material, the loads and how the part is held.',
          ],
          why: [
            'A computer cannot calculate a complicated shape in one go. So it cuts the shape into small blocks and calculates per block, with the shape, material and loads you entered. A mistake in the input is therefore in every block.',
          ],
          simpler: [
            'Think of a calculator where you key in a sum. Key in a wrong number and it still gives a confident answer. An FEA plot is like that: colourful and convincing, but the result is only as good as what was put in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mises',
          title: 'The von Mises stress',
          teach: [
            'The plot usually shows the von Mises stress: one number that combines tension, bending and shear into an equivalent stress you can compare with the yield strength. For bending plus torsion in a shaft, σv = √(σ² + 3τ²).\n\nSo 80 MPa of bending plus 40 MPa of torsional shear gives about 106 MPa, not 120. The units on the colour bar matter too: MPa, Pa or psi.',
          ],
          why: [
            'A piece of material can be pulled, bent and sheared at the same time. Those stresses act in different directions and do not simply add up. Von Mises combines them into one number for the total load.',
          ],
          simpler: [
            'Think of a suitcase that is pulled, twisted and squeezed at the same time. Each force gives its own load, but the suitcase feels them together. Von Mises is the single figure that says how hard the suitcase has it in total.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bc',
          title: 'Boundary conditions',
          teach: [
            'The boundary conditions are how the model is held and loaded: which faces are fixed, where the forces act, and how large they are. A frame modelled as rigidly fixed at its feet, while in reality it stands on rubber mounts, gives a different answer.\n\nMost wrong FEA results come from boundary conditions, not from the software. Ask to see them, and which load cases, the combinations of loads, were run.',
          ],
          why: [
            'How a part behaves depends on how it is held. A stiff support lets nothing move, a rubber block does. The model only knows that if you say so, so a different support gives a different answer.',
          ],
          simpler: [
            'Think of a swing seat. Fixed to a solid beam it does not sway, hung from an elastic cord it does. If the computer calculates as if it is firmly fixed while in reality it hangs from an elastic cord, the result is wrong.',
          ],
          ask: ['r3'],
        },
        {
          id: 'singular',
          title: 'Singularity: a false peak',
          model: { id: 'eng.mechanics.calccheck.singular', after: 0 },
          teach: [
            'A singularity is a spot where the model shows a stress that isn’t real: usually a perfectly sharp inside corner, or a point load. Refine the mesh and the peak keeps climbing, 300, 450, 700 MPa, without settling.\n\nEngineers handle it by modelling the real radius, or by reading the stress a small distance away. A peak that settles when the mesh is refined is real; one that keeps climbing is the model.',
          ],
          why: [
            'In a perfectly sharp corner the radius is zero, and the stress rises towards infinity in theory. A finer mesh gets closer to that point, so the value keeps climbing. Real corners always have a small rounding.',
          ],
          simpler: [
            'Think of the tip of a drawing pin. The sharper the tip, the greater the pressure under the point. For a perfectly sharp point the computer calculates towards endless. A real corner is always a little round, so the real pressure stays finite.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hand',
          title: 'The hand calculation as a check',
          teach: [
            'A good engineer checks FEA with a hand calculation: a quick sum with σ = F / A or M / W that should give the right order of magnitude. If the FEA says 500 MPa and the hand calculation 120, one of them is wrong, often a unit or a load entered as 1,000 times too big.\n\nAs a consultant you don’t judge the mesh. You ask: which loads and supports, which stress compared with what, and does a hand check agree?',
          ],
          why: [
            'A hand sum with rough formulas does not fall for a wrong unit or a set-up error in the model. If both land in the same range, that is good. If they differ widely, one of them is wrong.',
          ],
          simpler: [
            'Think of a hiker who guesses the distance to the next village before reading the signpost. If the sign agrees with the guess, they trust it. If it is far off, something is not right.',
          ],
          example: {
            kind: 'faded',
            text: 'An output shaft of a gearbox, in quenched and tempered 42CrMo4, has a diameter of 60 mm. At the most heavily loaded cross-section the bending stress is 80 MPa and the shear stress from torsion 40 MPa. Combined with von Mises that gives about 106 MPa. The material standard gives a minimum yield strength of 650 MPa for this diameter: a static safety factor of well over 6.\n\nThe FEA plot shows a red peak of 410 MPa in the sharp corner of a shoulder, the step where the diameter changes. In the model that corner is perfectly sharp, with no rounding.',
            ask: 'Is the shaft safe, and how do you read the 410 MPa peak?',
            reveal: 'Static failure is unlikely: 106 MPa against a yield strength of 650 MPa. The peak sits in a perfectly sharp corner and is probably a singularity. Ask for a calculation with the real rounding from the drawing.\n\nBecause the shaft rotates, the real question remains fatigue at that shoulder, not yielding. So ask about the rounding on the drawing, the number of load cycles and a hand check of the stress in that corner.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “That red spot is a singularity, it’s a sharp corner in the model. Put the real radius in and run it again.”',
      recall: [
        {
          q: 'A shaft is bent and twisted at the same time. That gives stresses in different directions. The computer program shows one number: the von Mises stress. What does the engineer use it for?',
          options: [
            'To add up the bending stress and the shear stress',
            'To see whether the steel will deform for good',
            'To find the stress at which the shaft gets fatigued',
            'To find the average stress in the shaft',
          ],
          answer: 'To see whether the steel will deform for good',
          why: 'The yield strength was measured by pulling on a bar, in one direction. Von Mises translates stresses from all directions into such a single pull. Then you can compare them with the yield strength. Simply adding is wrong, as they do not act the same way.',
        },
        {
          q: 'A computer model gives a stress of 520 MPa in the middle of a straight beam, also with a finer calculation grid. You check the same spot by hand and get 120 MPa. What do you do first?',
          options: [
            'I carry on with a stress of 520 MPa, to be safe',
            'I have another program recalculate the model',
            'I have the sharp corner in the model rounded off',
            'I go through the loads and units in both',
          ],
          answer: 'I go through the loads and units in both',
          why: 'More than four times as much is not a matter of rounding: one of the two contains a mistake. Often a load was entered too large or a unit was mixed up. Another program simply copies that mistake. Drawing a radius helps if the stress in a sharp corner keeps rising, but this spot has no corner.',
        },
        {
          q: 'A computer model calculates the stress in a sharp inside corner. With a finer calculation grid the result keeps rising: 280, 410, 590 MPa. In other places the model agrees with a hand calculation. What is going on?',
          options: [
            'The corner is drawn too sharp: include the real radius',
            'The stress really is that high: choose a stronger steel',
            'The grid is still too coarse: refine until it settles',
            'The load was entered too large: check the unit',
          ],
          answer: 'The corner is drawn too sharp: include the real radius',
          why: 'In a corner without a radius the stress is infinite on paper, so the number does not settle, however fine you calculate. Draw the small radius that a real part has and it does. Refining is right if the result changes less and less. This is called a singularity.',
        },
        {
          q: 'An engineer worked out with a computer model that a new bracket will hold. You may ask him one question in the meeting. Which question gives the best chance of finding a mistake?',
          options: [
            'Whether the stress stays the same with a finer grid',
            'Whether a colleague has run the same model again',
            'Whether the stress stayed well below the limit',
            'Whether the load and supports sit where they really are',
          ],
          answer: 'Whether the load and supports sit where they really are',
          why: 'Most mistakes are in what someone enters. If the load or a support is in the wrong place, the whole result is wrong, and so is the margin. A colleague who runs the same model repeats the mistake. The grid is a good second question, especially at sharp corners.',
        },
        {
          q: 'An engineer shows a coloured picture from a computer model. It shows how high the stress in a part is. You want to check whether it is right. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Ask which loads and supports are in the model',
            'Ask which limit the stress was compared with',
            'Where it exceeds that limit, have it calculated more finely',
            'Check what then remains with a hand calculation',
          ],
          why: 'If the load is wrong to begin with, the rest is pointless. Without a limit you do not know which spots are too high. Calculating more finely there shows which peaks are real, and those are the ones left to check by hand.',
        },
      ],
      practice: [
        {
          q: 'An engineer works out with a computer model (FEA) how strong a frame is. Which things can make the result wrong? Select all that apply.',
          kind: 'all',
          options: [
            'The colours in which the program shows the stress',
            'A load entered 1,000 times too big',
            'A support that is rigid in the model but rubber in reality',
            'The name of the file that holds the model',
            'An inside corner that has no radius in the model',
          ],
          answers: [
            'A load entered 1,000 times too big',
            'A support that is rigid in the model but rubber in reality',
            'An inside corner that has no radius in the model',
          ],
          why: 'The program neatly calculates with what you enter, even if that does not match the real frame. A wrong unit is quickly made: kN instead of N is a factor of 1,000. In a corner without a radius the stress comes out far too high.',
        },
      ],
      situation: {
        scene: 'At a machine builder, a design review for a lighter frame is stuck. The engineer says the FEA shows “everything green, max 140 MPa”. The production manager wants to release it today.',
        ask: 'What do you ask before the release?',
        model: 'Which load cases were run: only the static weight, or also the dynamic loads when the machine starts, stops and vibrates? How is the frame held in the model compared with the real feet or mounts? What is the 140 MPa compared with: yield with a safety factor, or a fatigue limit for the welds? And is there a hand check that lands in the same range? If those answers are solid, the release can go; if not, it’s a day’s extra work.',
        rubric: [
          'Asks which load cases, including dynamic ones, were modelled',
          'Asks how the supports in the model match reality',
          'Asks what the stress is compared with and whether a hand check agrees',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why “the FEA is green” is not yet a reason to release a design.',
      terms: [
        {
          term: 'FEA',
          def: 'Finite element analysis: a computer model that splits a part into small elements and computes the stress in each.',
        },
        {
          term: 'Mesh',
          def: 'The network of small elements in an FEA model; finer where stresses change quickly.',
        },
        {
          term: 'Von Mises stress',
          def: 'One equivalent stress that combines tension, bending and shear, to compare with the yield strength.',
        },
        {
          term: 'Boundary conditions',
          def: 'How an FEA model is held and loaded: fixed faces, forces and where they act.',
        },
        {
          term: 'Singularity',
          def: 'A false stress peak in a model, at a perfectly sharp corner or point load, that keeps rising as the mesh gets finer.',
        },
        {
          term: 'Hand calculation',
          def: 'A quick sum with basic formulas, used to check that an FEA result has the right order of magnitude.',
        },
      ],
    },
    // Topic: Material strength and testing
    {
      id: 'eng.mechanics.strength',
      gist: 'The safety factor is yield strength divided by working stress; always ask: safety factor against what, and on which load?',
      film: 'eng.mechanics.strength',
      title: 'Yield, tensile strength and safety factor',
      pre: [
        {
          lintOk: 'Carbon content in hundredths of a percent is how names such as C45 work, a real mix-up with S355.', q: 'For a frame a factory orders steel called S355. A colleague says S235 is cheaper but can take less. What does the number 355 tell you?',
          options: [
            'How much carbon there is in the steel, in hundredths of a percent',
            'Up to which temperature in °C you may use the steel',
            'How heavy a plate of the steel is, in kilos per square metre',
            'How much stress the steel can take before it stays bent, in MPa',
          ],
          answer: 'How much stress the steel can take before it stays bent, in MPa',
          why: 'That point is called the yield strength. Up to that stress the steel springs back; above it, it stays bent. As the number is in the name, you know at once that S355 can take more than S235. For thick plate the real value is slightly lower.',
        },
      ],
      parts: [
        {
          id: 'curve',
          title: 'The tensile test: the curve',
          teach: [
            'A tensile test pulls a sample bar until it breaks and plots stress against strain. At first the line is straight: elastic, the sample springs back when you let go.\n\nAt the yield strength the material starts to deform permanently. Pull on and the stress still rises, to the highest point: the tensile strength (UTS, ultimate tensile strength). Then the bar necks, gets visibly thinner in one spot, and breaks.',
          ],
          why: [
            'At first the atomic bonds stretch elastically. Above yield, layers of atoms slide past each other and the deformation stays. Only after the highest point does the bar neck at one spot, and it breaks there.',
          ],
          simpler: [
            'Think of the handle of a plastic bag that you stretch. Early on it springs back when you let go. Pull harder and it stays longer and gets thinner in a single spot, until it snaps.',
          ],
          ask: ['r3'],
        },
        {
          id: 'names',
          title: 'The number in the name',
          teach: [
            'Designers keep stresses below yield, because a permanently bent part has usually failed. European structural steels carry their minimum yield in their name: S235 yields at 235 MPa or more, S355 at 355 MPa, for plate up to 16 mm thick; thicker plate is slightly lower.\n\nBolts carry a property class (ISO 898-1). In 8.8, the first number × 100 is the tensile strength in MPa (800); the second number × 10 is the yield as a percentage of it (80%), so 640 MPa: nominal values, used in calculations.',
          ],
          why: [
            'The mill tests its steel and guarantees every plate a minimum yield strength. That minimum goes into the name or class, so you can read the limit off a label. It is a floor, not a measured value.',
          ],
          simpler: [
            'Think of the washing instruction in a jumper. The number is there so you do not have to ask how hot you may wash it. A steel name gives, in the same way, the limit the material can take.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ductile',
          title: 'Ductile or brittle',
          teach: [
            'A ductile material stretches a lot before it breaks, which gives a warning: it bends, necks, sags. Most steels, aluminium and copper are ductile. A brittle material breaks with little warning: cast iron, glass, ceramics, very hard steels.\n\nCold makes some steels brittle. That is why steel certificates show an impact test: a notched bar is broken by a swinging hammer and the energy it absorbs is measured, for example at least 27 J at −20 °C.',
          ],
          why: [
            'A ductile metal lets layers of atoms slide past each other and so absorbs a lot of energy before it breaks. A brittle material cannot do that and cracks in one go. Cold makes that sliding harder in some steels.',
          ],
          simpler: [
            'Think of a biscuit and a piece of chewing gum. The biscuit snaps without warning; you stretch the gum a long way before it tears. The biscuit is brittle, the gum ductile. A ductile material warns before it fails.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'safety',
          title: 'The safety factor',
          teach: [
            'The safety factor is the margin between strength and the expected stress: yield divided by working stress, the stress the part sees in normal use. Typical values run from about 1.5 for well-known static loads to 3 or more for uncertain or dynamic loads. Lifting gear uses 4 to 7 against breaking, depending on type.\n\nA safety factor covers unknowns: scatter in the material, a load nobody foresaw, a sloppy weld. It is not spare capacity for extra load.',
          ],
          why: [
            'Nobody knows the real stress exactly. The load can turn out higher, the material can be weaker and a weld can be sloppy. The safety factor is the margin that absorbs such uncertainties, not a reserve for extra load.',
          ],
          simpler: [
            'Think of a lift with a sign for the maximum weight. The cable can carry far more than the sign says. That difference is the margin for unexpected things, like a crowd of heavy passengers or a bad spot in the cable.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cert',
          title: 'The material certificate',
          teach: [
            'Each batch of steel should come with a material certificate, often a 3.1 certificate (EN 10204): the measured yield, tensile strength, elongation (stretch at break) and, if required, impact energy of that batch. Ask for it on safety-critical parts.\n\nA common failure: someone quotes a safety factor of 2, but against breaking instead of yield, or on the static weight while the load is dynamic. Experts argue less about the number than about what it is measured against. The sharp question: “Safety factor against what, and on which load?”',
          ],
          why: [
            'Steel from one melt has the same composition and properties, but another melt can differ. The certificate is therefore valid for that one heat. To know what your part can do, you must know the properties of that heat.',
          ],
          simpler: [
            'Think of the label on a bottle of wine: it says which harvest and which vineyard it comes from. A certificate says the same about steel: which batch it comes from and what that batch can do. Without a label you do not know.',
          ],
          ask: ['r4'],
        },
        {
          id: 'console',
          title: 'A console loaded twice as hard',
          film: true,
          example: {
            kind: 'worked',
            text: 'A bracket of S235 sees a working stress of 120 MPa. Safety factor: 235 / 120 = 1.96, fine for a steady load. After a process change the load doubles: 240 MPa, above yield. The bracket will bend permanently.\n\nSwitching to S355 gives 355 / 240 = 1.48: it holds, but the margin is thin if the load vibrates, and fatigue, cracking from repeated loading, may become the next problem. A thicker bracket in S235, bringing the stress back to 120 MPa, restores the original margin. The question is always: what is the stress now, and what margin do we need for this kind of load?',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s not about whether it breaks. At that load it yields, and then it’s scrap anyway.”',
      recall: [
        {
          q: 'A supplier writes: “Our hoist frame has a safety factor of 2, so it is safe.” The frame is twice as strong as needed, he means. Which question do you ask first?',
          options: [
            'What steel grade is the frame made of?',
            'Is that 2 up to bending or breaking, and at which load?',
            'How thick is the plate, and are the welds ground smooth?',
            'Which factor do other suppliers use for a frame like this?',
          ],
          answer: 'Is that 2 up to bending or breaking, and at which load?',
          hint: 'A number alone says little: what has to go with it?',
          why: 'A factor says little until you know what it is measured against: the start of permanent bending, or breaking. The load counts too: a load that jerks pulls harder than one that hangs still. The steel grade and the plate thickness are already in the calculation.',
        },
        {
          q: 'A fitter replaces a class 10.9 bolt with a class 8.8 bolt, “because it was in the drawer”. What goes down?',
          options: [
            'The size of the bolt',
            'The tensile strength, but not the yield strength',
            'The yield strength, but not the tensile strength',
            'The tensile strength and the yield strength',
          ],
          answer: 'The tensile strength and the yield strength',
          why: 'The first number stands for the tensile strength, the second for how close the yield strength is to it. With 8.8 both are lower. The bolt is the same size and simply fits, so nobody sees the mistake. So look at the numbers on the head.',
        },
        {
          q: 'In a test four hooks are loaded more and more heavily. Three bend visibly first. One breaks suddenly, without any sign beforehand. Which material is that one probably made of?',
          options: ['Mild steel', 'Aluminium', 'Cast iron', 'Copper'],
          answer: 'Cast iron',
          why: 'Ordinary (grey) cast iron hardly stretches: it is whole, and then suddenly broken. That is called brittle. The other three are ductile: they bend or stretch first. That gives time to take the load away, and it is why you do not lift with cast iron.',
        },
        {
          q: 'A steel hook is loaded more and more heavily. At a certain stress it reaches its yield strength. What happens from that point on?',
          options: [
            'The hook breaks in two',
            'The hook no longer springs back fully',
            'The hook bends a little for the first time',
            'The hook gets stiffer and bends less',
          ],
          answer: 'The hook no longer springs back fully',
          why: 'Up to the yield strength steel springs back as soon as the load is off. Go beyond it and it stays bent or longer. It does not break yet: that only happens at a higher stress.',
        },
        {
          q: 'You buy a batch of steel and get a 3.1 certificate with it: a statement from the steel mill with test results. What can you find on it? Select all that apply.',
          kind: 'all',
          options: [
            'The sales price of the delivered batch',
            'The measured yield strength of that batch',
            'The elongation at fracture',
            'The measured tensile strength of that batch',
            'The impact energy, if that test was required',
          ],
          answers: [
            'The measured yield strength of that batch',
            'The elongation at fracture',
            'The measured tensile strength of that batch',
            'The impact energy, if that test was required',
          ],
          why: 'The mill reports what it measured on your batch. The tensile test gives three numbers: yield strength, tensile strength and elongation. The impact energy is on it only if the standard or your order asks for that test. So ask for it if the steel has to take blows in the cold. The price is on the invoice.',
        },
        {
          q: 'A bracket of ordinary steel (S235) will soon carry twice the load. A quick estimate says it will then stay bent. A colleague wants to order the stronger S355 at once. What is the best reaction?',
          kind: 'best',
          options: [
            '“Good idea, as S355 can take more stress than S235.”',
            '“First work out exactly how much we need, with a margin.”',
            '“Leave it as it is, as it has held out until now.”',
            '“Tighten the bolts of the bracket, then it will hold.”',
          ],
          answer: '“First work out exactly how much we need, with a margin.”',
          close: '“Good idea, as S355 can take more stress than S235.”',
          why: 'You know that S235 falls short, but not by how much. Perhaps S355 is still too weak, or the bracket has to be thicker. Ordering S355 is right once the exact stress stays below the limit of that steel with enough margin.',
        },
      ],
      practice: [
        {
          q: 'You read a report on a steel of which a test bar was pulled until it broke. What does each word in it mean?',
          kind: 'match',
          pairs: [
            ['Yield strength', 'The stress at which permanent deformation begins'],
            ['Tensile strength', 'The highest stress before the bar necks and breaks'],
            ['Ductile', 'Stretches a long way before it breaks'],
            ['Brittle', 'Breaks almost without warning'],
          ],
          why: 'If you stretch a bar, you meet them in this order. First the yield strength: after that it stays longer. Then the tensile strength, the highest stress. Ductile steel warns you, as you see it stretch. Brittle steel does not.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. A bolt on a mixer drive broke. Maintenance replaced it with “whatever was in the drawer” and restarted the line.',
        ask: 'What do you ask?',
        model: 'What grade was the original bolt, for example 8.8 or 10.9, and what grade went in? A lower grade has a lower yield and may stretch or break at the same tightening torque. Was it tightened to the specified torque? And why did the first one break: overload, fatigue from vibration, or corrosion? Replacing it like for like without knowing that may just repeat the failure. (The module Welding and joining covers bolt grades, preload and tightening in depth.)',
        rubric: [
          'Asks for the original and replacement bolt grades',
          'Raises tightening torque',
          'Asks why the first bolt failed before closing the issue',
        ],
      },
      sayIt: 'Explain to a maintenance technician in 60 seconds what yield strength and a safety factor are.',
      terms: [
        {
          term: 'Tensile test',
          def: 'Pulling a sample bar until it breaks while plotting stress against strain.',
        },
        {
          term: 'Yield strength',
          def: 'The stress at which permanent deformation starts.',
        },
        {
          term: 'Tensile strength',
          def: 'UTS: the highest stress a material reaches before it necks and breaks.',
        },
        {
          term: 'Ductile',
          def: 'Stretches a lot before breaking, which gives a warning; most steels, aluminium, copper.',
        },
        {
          term: 'Brittle',
          def: 'Breaks with little warning; cast iron, glass, very hard steel.',
        },
        {
          term: 'Safety factor',
          def: 'Strength divided by the working stress: the margin for unknowns.',
        },
      ],
    },
    {
      id: 'eng.mechanics.testing',
      gist: 'The tensile test gives a batch\'s tensile strength, yield strength and elongation; hardness is a cheap screen and a converted strength stays an approximation.',
      title: 'The tensile test and hardness tests in practice',
      pre: [
        {
          q: 'A lab pulls on a test bar. Ordinary steel gives a clear point at which it starts to stretch for good. With aluminium that happens very gradually. Which stress does the lab then report as the limit?',
          options: [
            'The highest stress the bar can take',
            'The stress that follows from the hardness',
            'The stress at the moment it breaks',
            'The stress that gives 0.2% lasting stretch',
          ],
          answer: 'The stress that gives 0.2% lasting stretch',
          why: 'There has to be a limit somewhere, and everyone uses the same agreement. 0.2% is so little that a part is still usable, but enough to measure. In the report this value is called Rp0.2.',
        },
      ],
      parts: [
        {
          id: 'setup',
          title: 'How a tensile test works',
          teach: [
            'The tensile test is done to EN ISO 6892-1. A test specimen, a machined round or flat bar cut from the material, is clamped in a test machine and pulled at a controlled rate while force and stretch are recorded.\n\nThe gauge length is the marked length over which stretch is measured. For round bars it is usually proportional: 5.65 × √(cross-section), so 50 mm for a 10 mm diameter specimen.',
          ],
          why: [
            'A bar that is pulled slowly and evenly shows what the material itself does. The standard prescribes shape and speed, so two labs get the same result and your batch can be compared with another.',
          ],
          simpler: [
            'Think of a swimming race: always the same pool and the same start, so the times can be compared. A tensile test does that with steel: a standard bar, pulled in a standard way, so every lab measures the same.',
          ],
          ask: ['r4'],
        },
        {
          id: 'report',
          title: 'What the report says',
          teach: [
            'The report gives a few values. Rm, the tensile strength: maximum force / original cross-section. ReH, the upper yield strength, for steels with a clear yield point; otherwise Rp0.2, the 0.2% proof strength: the stress that leaves 0.2% permanent stretch.\n\nA, the elongation after fracture: how much longer the gauge length is after the break, in %. Z, the reduction of area at the neck. A and Z show how ductile the batch is.',
          ],
          why: [
            'More than one number follows from a single curve. The highest force gives the tensile strength, the point where it deforms permanently gives the yield strength, and how much longer the bar gets says how deformable it is.',
          ],
          simpler: [
            'Think of a school report with several subjects. A curve gives more figures: the highest force, the point where it deforms permanently and how much the bar stretches. Each figure says something different about the same bar.',
          ],
          example: {
            kind: 'worked',
            text: 'A batch of S355 plate is tested. The round specimen has a diameter of 10 mm: a cross-section of 78.5 mm² and a gauge length of 50 mm. The force at yield is 29.0 kN: 29,000 / 78.5 = 369 MPa, above the 355 MPa minimum. The maximum force is 41.6 kN: 41,600 / 78.5 = 530 MPa, inside the 470 to 630 MPa range for this plate.\n\nAfter the break the gauge marks are 61 mm apart: (61 − 50) / 50 = 22% elongation, which just meets the 22% minimum. On the certificate this batch passes, without much margin on ductility.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hardness',
          title: 'Measuring hardness with an indent',
          teach: [
            'Hardness tests press an indenter into the surface. Brinell (ISO 6506): a 10 mm carbide ball, often with a 3,000 kgf load, and the dent diameter is measured; written as HBW. Vickers (ISO 6507): a diamond pyramid, the diagonals are measured, any load from tiny to large, written as HV10 for 10 kgf.\n\nRockwell (ISO 6508): a diamond cone for HRC, the depth is measured automatically. Fast, so it suits the shop floor.',
          ],
          why: [
            'Hard material resists being pressed in. The indenter therefore leaves a smaller dent, or sinks less deep. That is how you measure hardness without breaking a bar, in seconds.',
          ],
          simpler: [
            'Think of your footprint in wet sand and on a packed path. In the wet sand you leave a deep print, on the path only a faint one. Hardness testers do that with an indenter and measure the dent.',
          ],
          ask: ['r5'],
        },
        {
          id: 'place',
          title: 'Which test where',
          teach: [
            'Each test has its place. Brinell averages over a large dent: good for castings and coarse material. Vickers with a small load can measure thin layers and case depth on a cut section. Rockwell is quick but needs a part thick enough, very roughly ten times the dent depth, and a clean, flat spot.\n\nA decarburised skin, where the surface lost carbon in the furnace, reads soft. Grind it off first, or the test lies.',
          ],
          why: [
            'An indent must fit what you measure. A big ball averages over a coarse casting, a small pyramid fits in a thin layer. A soft surface, like a decarburised skin, gives a low value that says nothing about the core.',
          ],
          simpler: [
            'Think of a map. A map of the whole country shows broad strokes, a city plan shows one street. The right scale depends on what you want to see. In the same way a large dent suits coarse material and a tiny dent a thin layer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'convert',
          title: 'Converting hardness to strength',
          teach: [
            'A hardness conversion translates one scale into another, or into an estimated tensile strength, with tables in ISO 18265; for steels, very roughly Rm ≈ 3.4 × HB (in MPa). The standard itself warns that these conversions are approximate and least reliable for strength.\n\nSo a hardness test is a cheap screening check: fine to spot a soft batch, not a replacement for a tensile test when the strength matters. A sharp question: “Converted or measured?”',
          ],
          why: [
            'Hardness and strength are related, but not by one fixed formula. A conversion is an average over many tests, and your batch can differ a lot from it. So a converted value stays an estimate.',
          ],
          simpler: [
            'Think of a shoe size that you guess from someone’s height. It is usually about right, but some people have bigger or smaller feet than average. A converted strength is such a guess: for your batch it can be off.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Is that 260 HB measured, or converted from HRC? Converted is a guess; I want a proper tensile test on this heat.”',
      recall: [
        {
          q: 'A lab pulls on a small steel bar until it breaks. The report says: “Rm = 520 MPa”. What does that number tell you?',
          options: [
            'At which stress the bar stays bent or longer',
            'How much stress the bar could take at its highest',
            'How much longer the bar was when it broke',
            'How hard it is to press a dent into the bar',
          ],
          answer: 'How much stress the bar could take at its highest',
          why: 'Rm is the tensile strength. The m stands for maximum: the highest point of the test. Go beyond it and the bar breaks. Steel deforms for good earlier, at the yield strength. The report gives that as ReH or Rp0.2.',
        },
        {
          q: 'You are looking for steel that you see deform long before it breaks. A lab pulled apart a small bar of two kinds of steel. Which number in the reports do you compare?',
          options: [
            'Rm, the tensile strength: 510 MPa or 540 MPa',
            'ReH, the yield strength: 355 MPa or 420 MPa',
            'A, the elongation at fracture: 26% or 14%',
            'Rp0.2, the proof strength: 360 MPa or 430 MPa',
          ],
          answer: 'A, the elongation at fracture: 26% or 14%',
          why: 'With an elongation of 26%, 100 mm has become 126 mm after the break. The higher it is, the sooner you see it going wrong. If the letters start with an R, it is a stress in MPa: how hard you can pull. The proof strength is such a stress too.',
        },
        {
          q: 'A gear is hardened just on the outside, to a depth of 0.5 mm. You saw it through and want to measure how hard that thin rim is. Which hardness test suits that?',
          options: [
            'Brinell, with a 10 mm ball',
            'Rockwell C, on the outside of the tooth',
            'Vickers, with a small load',
            'A file test, to feel whether it bites',
          ],
          answer: 'Vickers, with a small load',
          why: 'Vickers with a small load makes a dent that fits well inside the rim. You can place a row of them and see where the hard part ends. A 10 mm ball presses right through the layer into the soft steel below.',
        },
        {
          q: 'An incoming check measures 200 HB on a steel bar, and a table converts that to about 675 MPa tensile strength. How should you treat the 675 MPa?',
          options: [
            'An estimate: confirm with a tensile test if needed',
            'As a measured value, as good as a tensile test',
            'As the yield strength, for the design check',
            'As meaningless: hardness and strength are unlinked',
          ],
          answer: 'An estimate: confirm with a tensile test if needed',
          why: 'With a hardness tester you press a small dent into the bar. That goes together with the strength, but not exactly: the table gives an average over many steels. For a first check that is enough. If safety depends on it, pull a test bar until it breaks.',
        },
        {
          q: 'A lab wants to know how much pull a steel grade can take and does a tensile test. What belongs to that? Select all that apply.',
          kind: 'all',
          options: [
            'A swinging hammer smashes the test bar',
            'A computer records how hard it pulls and how far the bar stretches',
            'The machine pulls at a fixed, gentle speed',
            'The bar is first made red-hot',
            'A bar with fixed dimensions is clamped in',
          ],
          answers: [
            'A computer records how hard it pulls and how far the bar stretches',
            'The machine pulls at a fixed, gentle speed',
            'A bar with fixed dimensions is clamped in',
          ],
          why: 'The speed must be fixed, as steel seems stronger when you pull it faster. With the same dimensions and speed you can compare two batches fairly. The pendulum belongs to another test, which measures how well steel takes a blow.',
        },
        {
          q: 'You measure how hard steel is by pressing something into it and looking at the dent. Three methods each do that differently. How does each method work?',
          kind: 'match',
          pairs: [
            ['Brinell (HBW)', 'A big carbide ball; you measure the diameter of the dent'],
            ['Vickers (HV)', 'A diamond pyramid; you measure the diagonals, at light and heavy loads'],
            ['Rockwell (HRC)', 'A diamond cone; the depth is measured automatically'],
          ],
          why: 'A large ball gives a large dent, so Brinell is good for coarse material such as cast iron. Vickers also works in a thin layer. Rockwell reads the depth by itself and so is fast: handy in the workshop.',
        },
      ],
      practice: [
        {
          q: 'A supplier gives a tensile strength that was converted from a hardness test. What is the best reaction when the strength matters?',
          options: [
            'Accept the figure, because hardness and strength are the same thing',
            'Ask whether the conversion is confirmed by a tensile test on this batch',
            'Accept the figure, because hardness is more accurate than a tensile test',
            'Ask which hardness tester was used',
          ],
          answer: 'Ask whether the conversion is confirmed by a tensile test on this batch',
          why: 'A conversion is an estimate. When the strength matters, you ask for a measured tensile test. The make of the tester says little about that.',
        },
      ],
      situation: {
        scene: 'At a supplier audit for forged flanges, the quality manager proudly shows that every forging gets a Rockwell test, and that the result is converted to a tensile strength for the certificate. No tensile tests are done.',
        ask: 'What do you ask?',
        model: 'What does the order or the material standard require: a measured tensile test per heat, or is hardness accepted? Converted strength is an estimate, so if the customer specification asks for Rm, Rp0.2 and elongation, a conversion doesn’t meet it. Where on the forging is the hardness measured, and is the surface skin removed first? Hardness is a good 100% screening check; ask whether a tensile test per heat or per batch can be added.',
        rubric: [
          'Distinguishes measured tensile values from converted estimates',
          'Checks the requirement in the order or standard',
          'Keeps hardness as a screening check and asks about surface preparation',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what a tensile test report tells you and why a converted hardness is not the same thing.',
      terms: [
        {
          term: 'Test specimen',
          def: 'A machined bar cut from the material, pulled in the tensile test.',
        },
        {
          term: 'Gauge length',
          def: 'The marked length over which stretch is measured in a tensile test; usually 5.65 × √(cross-section).',
        },
        {
          term: 'Proof strength',
          def: 'Rp0.2: the stress that leaves 0.2% permanent stretch; used when there is no clear yield point.',
        },
        {
          term: 'Elongation after fracture',
          def: 'A: how much longer the gauge length is after the break, in %; a measure of ductility.',
        },
        {
          term: 'Vickers',
          def: 'Hardness test with a diamond pyramid (HV); small loads can measure thin layers.',
        },
        {
          term: 'Hardness conversion',
          def: 'Translating one hardness scale into another, or into an estimated tensile strength, with ISO 18265 tables; approximate.',
        },
      ],
    },
    {
      id: 'eng.mechanics.toughness',
      gist: 'Toughness is the energy (J) a material absorbs before it breaks (impact test); carbon steel turns brittle below a certain temperature, austenitic stainless does not.',
      title: 'Toughness, brittle fracture and the Charpy test',
      pre: [
        {
          q: 'Two steel grades are called S355JR and S355J2. The 355 is the strength, and that is the same for both. What does the difference between JR and J2 say?',
          options: [
            'J2 must stand a blow at −20 °C, JR at +20 °C',
            'J2 may be loaded 10% more heavily than JR',
            'J2 contains more chromium, so it rusts less than JR',
            'J2 is for bolting and JR is for welding',
          ],
          answer: 'J2 must stand a blow at −20 °C, JR at +20 °C',
          why: 'Steel can become brittle in the cold and then break suddenly in a blow. That is why the mill tests J2 at −20 °C. For a frame indoors JR is enough; for a crane outside in winter you choose J2.',
        },
      ],
      parts: [
        {
          id: 'charpy',
          title: 'Toughness and the impact test',
          teach: [
            'Toughness is the energy a material absorbs before it breaks, and its resistance to a crack running through it. Strength and toughness are different: very hard steel is strong but often not tough.\n\nThe Charpy test (EN ISO 148-1) measures it. A 10 × 10 × 55 mm bar with a 2 mm V-shaped notch is broken by a swinging pendulum; the energy it absorbs, in joules (J), is the impact energy.',
          ],
          why: [
            'A crack runs on when there is enough energy to keep tearing new material. Tough material uses a lot of energy on deformation around the crack tip, brittle material hardly any. The impact test measures that difference with one blow.',
          ],
          simpler: [
            'Think of a glass and a plastic cup that you drop. The glass shatters at once; the cup dents and stays whole. Toughness is how much of a blow a material absorbs before it breaks.',
          ],
          ask: ['r4'],
        },
        {
          id: 'grades',
          title: 'JR, J0, J2 and K2',
          teach: [
            'Structural steels carry a quality grade after the yield number: JR means at least 27 J at +20 °C, J0 at 0 °C, J2 at −20 °C, and K2 means 40 J at −20 °C (EN 10025-2).\n\nThe certificate shows three specimens per test. EN 10025 takes the average against the minimum, and lets one value fall below it, but not below 70% of the minimum.',
          ],
          why: [
            'Steel gets more brittle in the cold, so the test is done at a fixed temperature to compare grades. Each grade fixes a temperature and a minimum. The letters say something about cold and blows, not strength.',
          ],
          simpler: [
            'Think of a coat for a cold winter: you choose it for the lowest temperature you walk outside in. The letters after the steel name are such a coat label: the steel is tested at a certain cold.',
          ],
          example: {
            kind: 'faded',
            text: 'A steel supplier delivers S355J2 plate for an outdoor transport bridge. The 3.1 certificate shows three impact values (Charpy V) at −20 °C: 31, 24 and 35 J. The average is 30 J, above the 27 J that J2 requires. The lowest single value is 24 J. The lower limit for a single value is 70% of 27 J, about 19 J.',
            ask: 'Does the batch meet J2, and is that enough for this bridge?',
            reveal: 'Yes, the batch passes: the average is above the minimum and no single value drops below the lower limit. The margin is small though, 3 J on the average.\n\nFor an outdoor bridge in a Dutch winter J2 is fine. If a part takes blows in the cold, ask for K2 (40 J) and ask who has fixed the lowest service temperature.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'transition',
          title: 'The ductile-to-brittle transition',
          model: { id: 'eng.mechanics.toughness.transition', after: 0 },
          teach: [
            'Ordinary carbon steels have a ductile-to-brittle transition: above a certain temperature they break tough and fibrous, below it they break like glass with little energy. The Liberty ships of the Second World War, some of which cracked in cold seas, made this famous.\n\nAustenitic stainless steels such as 304 and 316, and aluminium, have no such transition: they stay tough in the cold. That is why cryogenic tanks use them.',
          ],
          why: [
            'In carbon steel, layers of atoms slide less easily in the cold. When warm they slide and the steel deforms in a ductile way; when cold it breaks instead. Austenitic stainless steel and aluminium keep sliding.',
          ],
          simpler: [
            'Think of chocolate. From the fridge it breaks into sharp pieces, at room temperature it still bends. Carbon steel behaves like that: in the cold it breaks suddenly. Stainless steel stays tough in the cold.',
          ],
          ask: ['r2'],
        },
        {
          id: 'risk',
          title: 'When brittle fracture threatens',
          teach: [
            'Brittle fracture becomes more likely with low temperature, thick sections, fast loading such as an impact, and a sharp notch or crack. A crane on an outdoor quay in winter, or a thick welded frame with a crack at a weld, has all of them.\n\nFracture toughness, a material property often written KIc, says how large a crack a part tolerates at a given stress. It matters for heavy, high-stress parts; most plant engineers meet it only in failure reports.',
          ],
          why: [
            'Brittle fracture needs a sharp spot where stress gathers, and a fast blow where the material has no time to deform. In thick material the middle cannot give way sideways. Cold makes it worse.',
          ],
          simpler: [
            'Think of a sheet of ice on a ditch. A calm footstep holds, but a hard blow on a single spot splits it, especially if there is already a crack in it.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hydrogen',
          title: 'Hydrogen embrittlement',
          teach: [
            'Hydrogen embrittlement is a separate trap. High-strength steels, roughly above 1,000 MPa tensile strength such as 10.9 and 12.9 bolts, can absorb hydrogen during pickling or electroplating and crack hours or days after they are tightened, without any overload.\n\nISO 4042 describes baking after plating, which lowers the risk but does not remove it; hot-dip galvanised bolts stop at class 10.9 (ISO 10684). Hydrogen cracks in welds are covered in Welding and joining. The sharp question for broken plated bolts: “Which class, which coating, and was it baked?”',
          ],
          why: [
            'Hydrogen is so small that it creeps between the atoms of the steel. Under stress it gathers at the weak spots and makes the steel brittle, sometimes only after hours. Stronger steel is under more stress and so more sensitive.',
          ],
          simpler: [
            'Think of a wooden gate that soaked up rain and only warps and cracks after days. Hydrogen creeps into hard steel in the same way during plating. Only later, under the tension of the bolt, a crack starts.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “It’s outside and it gets knocked by forklifts. I want J2 at least, and no plated 12.9 bolts on that bracket.”',
      recall: [
        {
          q: 'A steel plate must stand a blow in the cold. The standard asks for at least 27 joules on average. Three test bars give 41, 38 and 11 joules: 30 on average. What do you do with the plate?',
          options: [
            'Accept it, as the average meets the demand',
            'Reject it, as one bar is far too low',
            'Accept it, as two of the three meet the demand',
            'Accept it, as the lowest value does not count',
          ],
          answer: 'Reject it, as one bar is far too low',
          why: 'A blow hits one spot, and there the average does not help you. So the standard also demands that no bar falls below 70% of the minimum, so below about 19 joules. With 11 joules this plate breaks too easily somewhere.',
        },
        {
          q: 'For a bridge in the cold you can buy steel plate in class J2 or K2. Both are tested with a blow at −20 °C. What is the difference?',
          options: [
            'K2 must take up more energy in the blow before it breaks',
            'K2 is meant for a higher temperature than J2',
            'K2 can carry a heavier load, but is just as tough',
            'K2 and J2 take up the same energy in the blow',
          ],
          answer: 'K2 must take up more energy in the blow before it breaks',
          why: 'The 2 stands for −20 °C, the letter for the energy: J is 27 joules, K is 40 joules. So K2 is tougher. How heavily the bridge may be loaded you read from the number at the front of the name, such as 355.',
        },
        {
          lintOk: 'Grey cast iron is a common machine material, so a believable guess for staying tough in the cold.', q: 'A part takes blows in a freezing tunnel at −60 °C. Many metals become brittle in such cold and then break suddenly. Which material stays tough?',
          options: [
            'Structural steel (S235JR)',
            'Grey cast iron',
            'Stainless steel 304',
            'Tool steel, hardened',
          ],
          answer: 'Stainless steel 304',
          why: 'Stainless steel 304 has another inner structure than ordinary steel, and that one stays able to deform in the cold. So does aluminium. Ordinary steel loses its toughness as it gets colder; cast iron and hardened steel are brittle even at room temperature.',
        },
        {
          lintOk: 'A low tightening torque is a real cause of bolt failures, through fatigue, but not of cracks after two days at rest.', q: 'Very strong steel bolts were given a layer of zinc in an acid bath. They are fitted and tightened. Two days later a few break, without anything heavy on them. What is the most likely cause?',
          options: [
            'Vibration, which made a crack grow in two days',
            'Tightening too loosely, so the bolts could move',
            'Creep: the steel slowly stretched in two days',
            'Hydrogen, which got into the steel during plating',
          ],
          answer: 'Hydrogen, which got into the steel during plating',
          why: 'In such a bath hydrogen can get into the steel. Very strong steel becomes brittle from it and then cracks hours or days later, simply because the bolt is tight. Keeping the bolts warm for a while after the bath makes the risk smaller. Softer bolts suffer little from it.',
        },
        {
          q: 'A crane hook must not break suddenly when it takes a blow. The supplier says: “Our steel is very hard, so that is fine.” You ask for an impact test. What do you explain to him? Select all that apply.',
          kind: 'all',
          options: [
            'A hard hook visibly bends first before it breaks',
            'In that test a pendulum smashes a small bar with a notch',
            'The test shows how hard the steel is',
            'Very hard steel is often strong, but not tough',
            'The test measures how much energy the breaking takes',
          ],
          answers: [
            'In that test a pendulum smashes a small bar with a notch',
            'Very hard steel is often strong, but not tough',
            'The test measures how much energy the breaking takes',
          ],
          why: 'The pendulum loses energy when it breaks the bar. The less high it swings on afterwards, the tougher the steel. Glass is a good example of hard but not tough. In the same way a hook that is too hard can snap at once, without bending first. That is dangerous: the load falls without warning.',
        },
        {
          q: 'Metal can snap in two all at once without bending: a brittle fracture. Four parts each have their own conditions. Which part is most at risk?',
          options: [
            'Thick plain steel with a sharp crack that takes a blow in frost',
            'Thin stainless steel that carries a calm load in frost',
            'Thin plain steel that carries a calm load in summer',
            'Thick aluminium with a sharp crack that takes a blow in frost',
          ],
          answer: 'Thick plain steel with a sharp crack that takes a blow in frost',
          why: 'Plain steel can no longer stretch in the cold. In thick material that is harder too, and with a blow there is no time for it. The sharp crack is the start. Take one of them away and the risk already drops. Aluminium and most kinds of stainless steel stay tough even in frost.',
        },
      ],
      practice: [
        {
          q: 'A code says how well structural steel takes a blow. The J stands for 27 joules, the K for 40. The second character says at what temperature. What does each code ask for?',
          kind: 'match',
          pairs: [
            ['JR', 'At least 27 J at +20 °C'],
            ['J0', 'At least 27 J at 0 °C'],
            ['J2', 'At least 27 J at −20 °C'],
            ['K2', 'At least 40 J at −20 °C'],
          ],
          why: 'The R is for room temperature. The 0 is zero degrees, and the 2 is minus twenty. The colder the use, the higher the class you need, as steel becomes brittle in the cold. So JR does not suit a bridge in the frost.',
        },
      ],
      situation: {
        scene: 'At a steel fabricator, purchasing wants to switch the steel for the frames of outdoor loading ramps from S355J2 to S355JR, which is cheaper and in stock. The ramps are used all winter and get hit by forklifts.',
        ask: 'What do you ask?',
        model: 'JR is only impact tested at +20 °C; J2 at −20 °C. The ramps stand outside in winter and see impacts, which is exactly where brittle fracture risk lies. Does the design standard or the customer ask for J2? What does the structural engineer say about the lowest service temperature? If the saving is small per ramp, is it worth the risk? Any change should be approved by engineering, not by purchasing alone.',
        rubric: [
          'Explains that JR and J2 differ in impact test temperature, not strength',
          'Links outdoor winter use and impacts to brittle fracture risk',
          'Asks for engineering approval and the requirement in the design standard',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why S355JR and S355J2 have the same strength but are not interchangeable.',
      terms: [
        {
          term: 'Toughness',
          def: 'The energy a material absorbs before breaking; its resistance to a running crack.',
        },
        {
          term: 'Charpy test',
          def: 'Impact test (EN ISO 148-1): a notched bar is broken by a pendulum and the absorbed energy, in J, is measured.',
        },
        {
          term: 'Impact energy',
          def: 'The energy in joules a Charpy specimen absorbs when it breaks.',
        },
        {
          term: 'Ductile-to-brittle transition',
          def: 'The temperature range in which carbon steel changes from tough to brittle fracture.',
        },
        {
          term: 'Fracture toughness',
          def: 'KIc: how large a crack a material tolerates at a given stress before it runs.',
        },
        {
          term: 'Hydrogen embrittlement',
          def: 'Delayed cracking of high-strength steel that took up hydrogen, for example during plating.',
        },
      ],
    },
    {
      id: 'eng.mechanics.traceability',
      gist: 'A material certificate only proves something while the heat number travels with the part; PMI catches many mix-ups, though XRF sees carbon poorly.',
      title: 'Material certificates, traceability and mix-ups',
      pre: [
        {
          q: 'A steel bar has a painted code on its end: H 4417852. The bar next to it is just as thick and of the same steel grade, but has a different code. What does such a code mean?',
          options: [
            'The size number: the thickness and length of the bar',
            'The grade number: the type of steel in the standard',
            'The heat number: the batch that the bar comes from',
            'The item number: the place of the bar in the store',
          ],
          answer: 'The heat number: the batch that the bar comes from',
          why: 'Each pan of molten steel is slightly different and gets its own number: the heat. The mill tests steel from that pan and puts the result on a certificate with the same number. Size and grade are the same for these bars, so the difference cannot be in those.',
        },
      ],
      parts: [
        {
          id: 'docs',
          title: 'Types of certificates',
          model: { id: 'eng.mechanics.traceability.docs', after: 0 },
          teach: [
            'EN 10204 defines the types of inspection documents. A 2.1 is only a declaration that the product meets the order. A 2.2 test report gives results of the maker’s routine tests, not necessarily from your batch. An inspection certificate 3.1 gives test results of the actual delivered batch, signed by the maker’s inspector, independent of production. A 3.2 is also signed by an inspector of the buyer or a third party.\n\nSafety-critical parts usually ask for 3.1; pressure equipment and offshore often 3.2.',
          ],
          why: [
            'The more a document proves, the more parties sign for it. A 2.1 is a promise from the maker, a 3.1 shows results from your batch signed by the maker’s inspector, and a 3.2 adds an independent inspector.',
          ],
          simpler: [
            'Think of a warranty card with a bicycle. A stamp from the shop says little, a mechanic’s report on your own bike says more. Certificates work like that: the more signatures on your own batch, the more proof.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'The heat number',
          teach: [
            'The heat number is the identity of the melt, the batch of steel cast at the mill. It is stamped or painted on the bar and printed on the certificate.\n\nTraceability means you can follow that number from the certificate through cutting, machining and assembly to the finished part. Each time a bar is cut, the number must move to the pieces; once it is lost, the certificate no longer proves anything about the part.',
          ],
          why: [
            'Each melt has its own composition and properties. The number is the only link between the metal in your hand and the test on paper. If it is lost when sawing, the certificate proves nothing about that piece.',
          ],
          simpler: [
            'Think of the tracking label on a parcel: the number ties the parcel to its record. Peel the label off, and nobody knows which record belongs to the parcel. The number must stay on each piece in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Reading a certificate',
          teach: [
            'Reading a certificate: does it name the right grade, dimension and delivery condition, for example 42CrMo4 quenched and tempered, Ø50? Are the measured yield, tensile strength, elongation and impact values above the minimums of the standard for that size? Does the chemistry fit?\n\nA certificate can also be wrong or even forged. If numbers look too round, or identical across heats, ask questions.',
          ],
          why: [
            'A certificate only means something if it matches what you ordered. You compare grade, size and condition with the order, and the measured values with the minima. Too round or identical figures suggest a copy or error.',
          ],
          simpler: [
            'Think of a till receipt that you check before leaving the shop. Is everything on it that you bought, are the amounts right? You check a certificate the same way: does it say what you ordered, and do the figures meet the requirements?',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixup',
          title: 'Mix-ups and PMI',
          teach: [
            'A material mix-up is common and invisible: C45 and 42CrMo4 look the same, so do 304 and 316. PMI (positive material identification) checks the alloy on the spot, often with a handheld XRF analyser, a gun that reads the elements in seconds.\n\nXRF sees chromium, nickel and molybdenum well, but light elements such as carbon poorly; spark spectrometry (OES) can measure carbon. So XRF tells 304 from 316, but not a low-carbon steel from a medium-carbon one.',
          ],
          why: [
            'Some steel grades look identical but differ in alloy. An XRF gun measures the elements by exciting them with X-rays. It reads heavy elements well, but carbon is so light that its signal is missing.',
          ],
          simpler: [
            'Think of sugar and salt in identical jars. You cannot see the difference until you taste. A PMI measurement is that taste for steel: it reads the alloy on the spot, but does not taste every ingredient equally well.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'action',
          title: 'What to do after a mix-up',
          teach: [
            'When a mix-up is found, the response follows the heat number: quarantine every bar of that heat, check which parts were already made from it, and ask the supplier for root cause.\n\nExperts argue about cost: 100% PMI on incoming bar costs time; skipping it costs a recall. Many plants do 100% PMI on stainless and alloy steel for critical parts, and sample checks elsewhere. A sharp question: “Can you show me the heat number on this part, and the certificate behind it?”',
          ],
          why: [
            'A single mix-up means more bars may match the certificate but not the heat. So you follow the heat number: you hold the heat, find what has already been made from it, and have the supplier find the cause.',
          ],
          simpler: [
            'Think of a food recall: a wrong batch and everything with the same batch code leaves the shelf. With steel you do the same: the whole heat on hold, and check what has already been made from it.',
          ],
          example: {
            kind: 'faded',
            text: 'A machinist receives 40 bars of 42CrMo4 quenched and tempered, Ø60, for drive shafts. The 3.1 certificate shows Rp0.2 760 MPa and Rm 980 MPa; the standard requires at least 650 MPa and 900 to 1,100 MPa at this size, so the values are fine. A PMI check with a handheld XRF on all 40 bars finds 3 bars with almost no chromium and no molybdenum. That is 7.5% of the bars.',
            ask: 'What are those three bars probably, and what do you do with the delivery?',
            reveal: 'Without chromium and molybdenum it is probably plain carbon steel such as C45. XRF shows the missing chromium and molybdenum well, but it cannot tell how much carbon there is.\n\nPut the whole delivery in quarantine, mark the three bars, check whether shafts have already been sawn from this delivery and test them, and ask the steel dealer how the bars were mixed up. The certificate was right for the heat; the bars were not all from that heat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The cert is fine, but three bars don’t have any chrome in them. Somebody mixed the racks.”',
      recall: [
        {
          q: 'You receive three certificates from a steel mill, for three batches that were each melted and tested separately. The measured strength is the same on all three, to the last digit. What do you think?',
          options: [
            'That is fine, as the three batches come from the same furnace',
            'It was probably copied, so I ask for the measurement from the lab',
            'The test machine reads wrong, so everything must be tested again',
            'That is normal, as such numbers are rounded on paper',
          ],
          answer: 'It was probably copied, so I ask for the measurement from the lab',
          hint: 'Would you expect measured values to match to the last digit?',
          why: 'Each measurement comes out slightly different, even for two bars from the same batch. A machine that reads wrong makes all numbers too high or too low, but not equal. Three times exactly the same looks like copying.',
        },
        {
          q: 'A customer wants measured values of his own batch of steel. The mill’s inspector may sign if he is independent of production; an outside inspector is not needed. Which document from the standard EN 10204 does he ask for?',
          options: [
            'A 3.1 certificate',
            'A 2.2 test report',
            'A 2.1 declaration',
            'A 3.2 certificate',
          ],
          answer: 'A 3.1 certificate',
          why: 'A 2.1 says without figures that the steel complies. A 2.2 gives figures, but not necessarily of your batch. A 3.1 is about the delivered batch itself. A 3.2 is also signed by an inspector of the buyer or a third party; you ask for that with pressure equipment, for example.',
        },
        {
          q: 'A handheld device (XRF) shows which metals a bar consists of. It sees chromium, nickel and molybdenum well; it does not see carbon. So which mix-up do you not discover with it?',
          options: [
            'Stainless 304 instead of 316, which contains molybdenum',
            'Brass delivered instead of bronze, with zinc and tin',
            'Aluminium instead of stainless, with chromium and nickel',
            'Mild steel instead of C45, with 0.45% carbon',
          ],
          answer: 'Mild steel instead of C45, with 0.45% carbon',
          why: 'Mild steel and C45 are both almost entirely iron. Just the carbon differs, and that decides whether you can harden it. For this difference you need another instrument, or a hardness test after hardening.',
        },
        {
          lintOk: '"Close enough" is the real temptation with a value just under the standard.', q: 'A 3.1 certificate for 42CrMo4, quenched and tempered, Ø60, shows Rp0.2 = 620 MPa, while the standard asks for at least 650 MPa at this size. What do you do?',
          options: [
            'Accept it: 620 is close enough to 650 for most use',
            'Accept it, but tighten the bolts a little less',
            'Hold the batch: it misses the required value',
            'Retest the hardness and use that instead',
          ],
          answer: 'Hold the batch: it misses the required value',
          why: 'The standard is the lower limit here, and 620 is below it. “Almost enough” does not exist then: the design counts on 650. Set the batch apart, so nobody uses it. After that the engineer and the supplier decide whether it goes back.',
        },
        {
          q: 'A customer wants to be able to trace every steel part back to the batch of steel it came from. Each batch has a number and a certificate. What does that take? Select all that apply.',
          kind: 'all',
          options: [
            'The certificate shows the order number instead of the batch number',
            'The batch number is stamped or painted on the part',
            'After sawing the number may go, because the certificate stays valid',
            'The certificate is in the order file together with the batch number',
            'The number can be followed from certificate to end product',
          ],
          answers: [
            'The batch number is stamped or painted on the part',
            'The certificate is in the order file together with the batch number',
            'The number can be followed from certificate to end product',
          ],
          why: 'Only the number ties the part to the certificate. If it is lost in sawing, the piece could be from any batch and the paper proves nothing any more. People in the trade call the batch number the heat number.',
        },
        {
          q: 'Steel bars arrive, with a folder full of certificates from the steel mill. Put the checks in the right order.',
          kind: 'order',
          items: [
            'Use the number on the bar to find the right certificate',
            'Read on that certificate whether it is the grade ordered',
            'Compare the measured values with the demands for that grade',
            'If the paper is right, measure the bar itself with a device',
          ],
          why: 'Without the number you do not know which paper belongs to the bar. And only when you know the grade do you know which demands apply. The paper says what the bar should be; the measurement shows whether another bar is there by mistake.',
        },
      ],
      practice: [
        {
          q: 'A crane hook has broken. The mill once sent a certificate, but nobody can find which batch (heat) the steel of this hook came from. What is the best improvement of the process?',
          options: [
            'Add an extra inspector at the proof load',
            'Proof load the hooks more often',
            'Put the heat number on the pieces when sawing',
            'Let the supplier keep the certificate',
          ],
          answer: 'Put the heat number on the pieces when sawing',
          why: 'At sawing, a piece loses the number that was on the bar. If you carry it over to each piece, the hook stays traceable. Proof loading more often makes sense if you are looking for weak hooks, but it does not tell you which other hooks are of the same steel.',
        },
      ],
      situation: {
        scene: 'At a manufacturer of lifting equipment, a hook block failed a proof load test. During the investigation, nobody can find which heat of steel the hook was made from: the bar ends were cut off and thrown away.',
        ask: 'What do you propose for the process?',
        model: 'Traceability broke at the saw. Can we make transferring the heat number a fixed step at every cut, with a simple check, for example stamping the number on each piece or keeping it on the travel card? Safety-critical parts should carry the number to the end, and the certificate should be linked in the order file. PMI on incoming alloy bar is cheap compared with this investigation. Then we can look back for other parts from the same rack.',
        rubric: [
          'Finds the point where traceability was lost',
          'Proposes a standard step to transfer the heat number at each cut',
          'Suggests PMI or certificate checks at goods-in for critical material',
        ],
      },
      sayIt: 'Explain to a warehouse lead in 60 seconds why the painted number on the end of a bar matters.',
      terms: [
        {
          term: 'EN 10204',
          def: 'The standard for types of inspection documents for metal products: 2.1, 2.2, 3.1 and 3.2.',
        },
        {
          term: 'Inspection certificate 3.1',
          def: 'Document with test results of the delivered batch, signed by the maker’s inspector, independent of production.',
        },
        {
          term: 'Heat number',
          def: 'The identity of the melt the steel came from; it links a bar to its certificate.',
        },
        {
          term: 'Traceability',
          def: 'Being able to follow material from its certificate through every step to the finished part.',
        },
        {
          term: 'PMI',
          def: 'Positive material identification: checking the alloy on the spot, often with a handheld XRF analyser.',
        },
        {
          term: 'Material mix-up',
          def: 'A wrong grade delivered or used, often invisible because the steels look alike.',
        },
      ],
    },
    // Topic: Fatigue and failure
    {
      id: 'eng.mechanics.fatigue',
      gist: 'Fatigue breaks a part through repeated stress below yield, usually at a notch; stronger material helps little, removing the notch does.',
      film: 'eng.mechanics.fatigue',
      title: 'Fatigue and stress concentrations',
      pre: [
        {
          q: 'A shaft breaks after two years in service. The calculated stress was always well below yield. What is the most likely mechanism?',
          options: [
            'Fatigue: millions of load cycles grew a crack',
            'A single overload that went past the yield strength',
            'The steel softened from heat in the bearing',
            'Corrosion of the surface paint',
          ],
          answer: 'Fatigue: millions of load cycles grew a crack',
          why: 'The yield strength is about loading once. With each turn the shaft bends a tiny bit to and fro, and a scratch can then crack slightly further each time. After two years that is millions of times. One overload would have bent the shaft or broken it at once.',
        },
      ],
      parts: [
        {
          id: 'cycles',
          title: 'Millions of small cycles',
          teach: [
            'Fatigue is, by many estimates, the most common way machine parts break: a load that repeats millions of times grows a small crack until the part snaps, even though the stress stays well below yield.\n\nEach repeat is one load cycle: for a rotating shaft that bends, one revolution is one cycle. A shaft at 1,500 rpm (revolutions per minute) sees over 2 million load cycles a day.',
          ],
          why: [
            'With each cycle the metal slips a very small amount at microscopic level, even well below the yield strength. Once is harmless, but the damage adds up to a crack. A bending, turning shaft collects millions of cycles a day.',
          ],
          simpler: [
            'Think of a paperclip that you bend back and forth. Bend it a little and nothing happens, but after enough times it snaps, even though you never bend it hard. Fatigue works like that: small bends add up to a fracture.',
          ],
          ask: ['r0'],
        },
        {
          id: 'marks',
          title: 'Beach marks in the fracture',
          teach: [
            'A fatigue fracture has a typical look. Beach marks, curved rings like the lines a wave leaves on sand, spread out from where the crack started. The crack grows a little in each period of running, and each stop or change of load leaves a ring.\n\nAt the end the remaining metal is too small and breaks at once: a rough, grainy final zone. A small final zone means the stress was low; the crack had time to grow.',
          ],
          why: [
            'The crack only grows while the load is on. Each period of turning pushes the crack tip a little further and leaves a ring. When the rest gets too thin, it gives way in a blow: the rough final fracture.',
          ],
          simpler: [
            'Think of the rings in a tree trunk: each ring is a period of growth, and together they tell the story from the middle outward. A fatigue fracture shows rings like that, fanning out from where the crack began.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'The Wöhler curve',
          teach: [
            'The S-N curve plots stress (S) against the number of cycles to failure (N): the lower the stress, the more cycles a part survives. Many steels show an endurance limit: below roughly half their tensile strength, polished test samples survive 10 million cycles and are taken to last indefinitely.\n\nAluminium has no real limit: it eventually fails at any repeated stress, so designs state a life in cycles. Researchers also see steels fail far beyond 10 million cycles, so “infinite life” is a useful approximation, not a law.',
          ],
          why: [
            'The lower the stress, the smaller the damage per cycle, so the more cycles until fracture. In steel, below a threshold the damage is so small that no crack starts. Aluminium has no such threshold.',
          ],
          simpler: [
            'Think of climbing stairs: a step you do not notice, but countless steps tire your legs. And at a calm pace you last much longer than running. The life of a part depends on stress in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'notch',
          title: 'Notch effect',
          teach: [
            'Cracks start at a stress concentration: a spot where the shape makes the stress pile up. Think of sharp corners, holes, keyways (the slot in a shaft for a key, a steel block that locks a gear to it), threads, weld toes (where weld metal meets the plate), scratches and corrosion pits.\n\nA small round hole in a wide plate locally triples the stress. A generous radius where a shaft steps down, a smooth surface and shot peening (blasting with steel balls, which compresses the skin) can multiply fatigue life.',
          ],
          why: [
            'A notch forces the force to take a bend, and at the tip of the notch it piles up. There the stress rises locally far above the rest, so that is where the crack starts.',
          ],
          simpler: [
            'Think of a crisp packet that you open at the little nick. It tears exactly there, with little force, because the stress gathers at the nick. A notch in steel works like that.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'real',
          title: 'Why real parts break sooner',
          teach: [
            'Real fatigue strength is much lower than the polished-sample value: rough surfaces, larger sizes, corrosion and welds all cut it. So a static calculation that says “strong enough” proves nothing for a vibrating part.\n\nOn site, cracks are found with dye penetrant: a red liquid that seeps into cracks and shows them on a white coating. When a part breaks again after being replaced with a stronger one, suspect fatigue: ask about the cycles, the vibration and the corner radius.',
          ],
          why: [
            'A polished test bar has no notches and no roughness. A real part has a rough skin, a large size, corrosion and welds: each gives a weak spot where a crack starts. So the real limit is far lower.',
          ],
          simpler: [
            'Think of a rope that rubs along a rough edge. On paper it is just as strong, but the rubbed spot is the weak spot where it starts to fray. Roughness lowers the fatigue strength in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'shaft',
          title: 'A stirrer shaft that broke twice',
          film: true,
          example: {
            kind: 'worked',
            text: 'The shaft of an agitator, a mixer in a tank, broke at the end of its keyway twice in 18 months. After the first failure it was replaced with a stronger steel; it broke again in the same place. The fracture shows beach marks starting at the sharp corner of the keyway.\n\nTwo things combine: the liquid keeps pushing the impeller, the mixing blades on the shaft, to the same side, so the shaft bends and every revolution swaps tension and compression; and the sharp keyway corner concentrates that stress. An unbalanced impeller also makes the shaft vibrate. The fix: a rounded keyway end, an alignment check and a balanced impeller. Stronger steel alone did little, because high-strength steels are often more sensitive to notches. How often such failures come back, and what that says about the asset, is a topic of the module Reliability and asset strategy.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Look at those beach marks. It started at the keyway corner. Stronger steel won’t fix a sharp corner.”',
      recall: [
        {
          q: 'A shaft carries a heavy load and so bends a little. It turns 1,500 times a minute. The load never changes. Yet the steel sees its load change millions of times a day. How is that possible?',
          hint: 'Put a dot on the outside of the shaft and turn it slowly. What does that dot feel on the way round?',
          options: [
            'Because of the many starts and stops of the turning shaft',
            'Every turn the same bit of steel is stretched and pressed again',
            'The load gets heavier the longer the shaft turns',
            'The speed makes the shaft warm, and then it keeps expanding',
          ],
          answer: 'Every turn the same bit of steel is stretched and pressed again',
          why: 'The load keeps pulling down while the shaft turns under it. So the same bit of steel is on top one moment and at the bottom the next, and gets pressed and pulled. Each turn counts once. That is over two million a day, even if the load never changes.',
        },
        {
          q: 'Over the course of months a turning shaft has slowly cracked through. What does the fracture usually look like then?',
          options: [
            'Stretched and thinner, with a dull, fibrous surface',
            'Curved lines from one point, and a small rough piece',
            'Flat and shiny, with V-shaped lines across the face',
            'Smooth and melted along the edge, with a blue colour',
          ],
          answer: 'Curved lines from one point, and a small rough piece',
          why: 'The crack grows step by step, and each pause leaves a line, like the water on a beach. The rough piece broke last, in one go. Stretched metal points to one overload, V-shaped lines to a brittle break.',
        },
        {
          q: 'A turning shaft is loaded millions of times. After months a crack can then form. At which spot on the shaft is it most likely to start?',
          options: [
            'In the middle of a smooth, polished section',
            'In the sharp corner of a slot milled into the shaft',
            'Deep in the middle of the shaft',
            'On a straight, painted stretch of the shaft’s surface',
          ],
          answer: 'In the sharp corner of a slot milled into the shaft',
          why: 'The force has to go round the corner and crowds together there, like water at a sharp bend. The stress is a few times higher than in a smooth stretch. That is why a radius in that corner makes the shaft much stronger against vibration.',
        },
        {
          q: 'A rotating shaft keeps cracking at the place where it goes from thick to thin. A shaft of stronger steel was already fitted, and that one cracked again after a few months. What is the best next step?',
          options: [
            'Choose even stronger steel and leave the shape of the shaft',
            'Make the transition rounder and reduce the vibration',
            'Grease the shaft more often, so that the steel wears less',
            'Leave the shape and replace the shaft twice as often',
          ],
          answer: 'Make the transition rounder and reduce the vibration',
          why: 'In a sharp transition the stress piles up, and with rotation it changes all the time. That is how a crack grows, in strong steel too. A radius and less vibration take those two away. Replacing more often keeps the machine going for a while at best: the cause stays, and the next shaft may crack sooner than you think.',
        },
        {
          q: 'A lab makes test bars vibrate until they break, and turns that into a graph: the Wöhler curve. What do you learn from it? Select all that apply.',
          kind: 'all',
          options: [
            'The smaller the stress, the longer a bar holds out',
            'Aluminium holds out endlessly at a small stress',
            'Smoothly polished steel seems to hold out endlessly at a small stress',
            'The larger the stress, the longer a bar holds out',
            'Holding out endlessly is an approximation, not a law of nature',
          ],
          answers: [
            'The smaller the stress, the longer a bar holds out',
            'Smoothly polished steel seems to hold out endlessly at a small stress',
            'Holding out endlessly is an approximation, not a law of nature',
          ],
          why: 'For many steels the line runs flat at the end: the fatigue limit. For aluminium it keeps falling. Do not count on it: a real part has scratches and rust, and sometimes takes a blow. Then it can still crack below that limit.',
        },
        {
          q: 'A bracket vibrates along with a motor. The supplier shows a calculation for a load that hangs still: the bracket is strong enough. What is the best reaction?',
          kind: 'best',
          options: [
            'Agree, as the stress stays below the yield strength',
            'Choose a stronger steel grade and leave the shape',
            'Make the bracket thicker, so the stress drops',
            'Ask how often and how far the stress swings',
          ],
          answer: 'Ask how often and how far the stress swings',
          close: 'Make the bracket thicker, so the stress drops',
          why: 'Vibration can crack a bracket at a stress that does no harm at rest. Making it thicker is right if the stress turns out to swing too far. But you do not know that yet, and at a sharp corner or weld a softer transition often helps more.',
        },
      ],
      practice: [
        {
          q: 'After years of turning, a shaft has slowly cracked through. You look at the fracture, and also at a test a lab did with the same steel. What does each of these three tell you?',
          kind: 'match',
          pairs: [
            ['Part of the fracture is rough and grainy', 'Here the last metal broke in one blow'],
            ['That rough part is just small', 'The load was light and the crack grew for long'],
            ['The lab used a smooth polished bar', 'The real shaft stands less than the test'],
          ],
          why: 'The crack grows slowly and leaves a smooth face; the rest breaks off roughly. If that rest is small, little metal could still carry the load. A real shaft has scratches and corners where a crack can start, a polished bar does not.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging client. The welds on a conveyor frame crack every few months. Each time, a welder grinds the crack out and welds it again.',
        ask: 'What do you ask?',
        model: 'Where exactly do the cracks start: at the weld toe, and always in the same spot? What vibrates or loads that frame repeatedly: a drive, an unbalanced roller, a stop-start cycle? How many cycles per day does it see? Re-welding resets the crack but not the cause; can we reduce the vibration, move the weld away from the stress peak, or add a gusset, a stiffening plate, with smooth transitions?',
        rubric: [
          'Recognises repeated cracking at welds as likely fatigue',
          'Asks for the source and frequency of the repeated load',
          'Proposes a design or vibration fix instead of only re-welding',
        ],
      },
      sayIt: 'Explain fatigue to a plant manager in 60 seconds, and why a stronger part doesn’t always help.',
      terms: [
        {
          term: 'Fatigue',
          def: 'Failure by a crack that grows under repeated loading, below the yield strength.',
        },
        {
          term: 'Load cycle',
          def: 'One repeat of a changing load; for a bending, rotating shaft, one revolution.',
        },
        {
          term: 'Beach marks',
          def: 'Curved rings on a fatigue fracture, spreading from where the crack started.',
        },
        {
          term: 'S-N curve',
          def: 'Stress against number of cycles to failure.',
        },
        {
          term: 'Endurance limit',
          def: 'The stress below which many steels survive 10 million cycles and are treated as lasting indefinitely; aluminium has none.',
        },
        {
          term: 'Stress concentration',
          def: 'A local stress peak at a hole, corner, keyway or weld toe.',
        },
      ],
    },
    {
      id: 'eng.mechanics.fracture',
      gist: 'The fracture surface tells how a part failed: necking points to ductile overload, beach marks to fatigue; keep both halves dry and apart.',
      title: 'Reading a broken part',
      pre: [
        {
          q: 'A steel bolt broke. The fracture is dull grey and fibrous, and the bolt is visibly thinner just next to the break. What happened most likely?',
          options: [
            'Fatigue over many months of vibration and load',
            'Brittle fracture in the cold, without any warning',
            'Hydrogen embrittlement after plating',
            'A ductile overload: it was pulled too hard once',
          ],
          answer: 'A ductile overload: it was pulled too hard once',
          why: 'Before tough steel breaks, it stretches like chewing gum and gets thinner. That takes one load that is far too heavy. A bolt that cracks slowly from vibration or snaps in the cold keeps almost its own thickness.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'The fracture surface tells',
          teach: [
            'The fracture surface, the face of the break, tells how a part failed. Fractography is the study of it, from the naked eye and a magnifier up to an electron microscope in a lab.\n\nThree basic types: an overload fracture, a single load too high for the part; a fatigue fracture, a crack that grew under repeated loads; and fracture helped by the environment, such as corrosion or hydrogen. Each leaves its own marks.',
          ],
          why: [
            'A fracture is the last moment of a process, and that process leaves marks on the surface. A single overload, a growing crack and an attack by the environment each break the metal in their own way.',
          ],
          simpler: [
            'Think of an X-ray at the doctor’s. The doctor sees from the break line whether the bone broke by a blow or by a stress fracture from long walking. A fracture surface in metal tells how the part failed in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ductile',
          title: 'Ductile or brittle overload',
          teach: [
            'A ductile overload fracture shows necking, the part got thinner before it broke, and a dull, grey, fibrous surface. A round bar often breaks as cup and cone: one half hollow, the other pointed.\n\nA brittle overload fracture is flat, often shiny or grainy, with hardly any deformation. Chevron marks, V-shaped ridges on the surface, point back to where the crack started, like arrows.',
          ],
          why: [
            'Ductile metal stretches and thins before it tears, so you get necking and a fibrous surface. Brittle metal does not stretch, and the crack races through with a flat surface. The V-ridges point back to the start.',
          ],
          simpler: [
            'Think of wet clay and a dry lump of clay. Pull the wet clay and it thins and stretches. The dry lump snaps flat without stretching. Ductile and brittle steel behave like that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'fatigue',
          title: 'Reading fatigue',
          model: { id: 'eng.mechanics.fracture.fatigue', after: 0 },
          teach: [
            'A fatigue fracture shows beach marks spreading from the start, and a rough final zone where the rest broke at once. The size of that final zone shows the load: small means a low nominal stress and a long life; large means a high stress.\n\nRatchet marks, small steps on the edge between several crack starts, point to several origins: a high stress or a sharp stress concentration all around, such as a sharp shoulder on a shaft.',
          ],
          why: [
            'A big load makes the crack grow fast until a big remainder breaks, a small load lets it grow long. The final fracture measures the stress. Several starting points mean high stress or a sharp notch all round.',
          ],
          simpler: [
            'Think of a window pane that a pebble hit. A pebble hitting the pane gives a star of cracks. If you see several stars, several pebbles hit the pane. Ratchet marks point to several starting points in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'The drive shaft of a conveyor broke after 14 months. Behind its gearbox the shaft turns at about 58 rpm, 24 hours a day: in 14 months that is some 35 million load cycles.\n\nThe fracture shows beach marks from one origin at the end of a keyway and a small final zone, about 15% of the section. Reading: one crack start, a low nominal stress, a long time growing. That points to the keyway corner and a bending load, perhaps a misaligned coupling, not to a material too weak.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'aid',
          title: 'First aid for a fracture',
          teach: [
            'First aid for a broken part matters more than the analysis. Keep both halves dry and don’t fit them together: the surfaces get damaged. Don’t wire-brush, clean or oil them. Photograph the part in place before it is removed.\n\nWrite down the running hours, the load and anything unusual before the failure, and keep a sister part, an unbroken one from the same batch, for comparison. A lab can only read what is left.',
          ],
          why: [
            'The fine marks on the surface are thin and fragile. Any touch, brush or oil wipes them out. A break can be read only once, so you keep it as it is and record what happened before the break.',
          ],
          simpler: [
            'Think of a vase that fell to pieces and that you want to glue. You do not push the shards together, because the edges would grind. Keep a broken shaft the same way: dry, apart and photographed.',
          ],
          ask: ['r2'],
        },
        {
          id: 'lab',
          title: 'The lab and the sharp question',
          teach: [
            'A lab failure analysis typically adds a hardness test, a microscope look at the steel’s structure, and a chemical analysis, to check whether the material and heat treatment were right. Expect days to weeks, and a cost often in the low thousands of euros.\n\nThe module Reliability and asset strategy shows how to see whether failures are random or wear-out. Here you learn to read one broken part. The sharp question: “Where did the crack start, and why there?”',
          ],
          why: [
            'A lab reads what the fracture itself does not show: hardness, structure and composition. It costs time and money, but without it you do not know whether material, heat treatment or design was the cause.',
          ],
          simpler: [
            'Think of a gardener with a sick plant. The leaves tell something, but a soil sample shows what the leaves cannot. It takes longer, but it points to the real cause. A lab does that for a broken part.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t touch the fracture. Bag both halves, take photos, and find me a sister shaft from the same batch.”',
      recall: [
        {
          q: 'A shaft has cracked through slowly. Only when just a small piece was still whole did that break in one go. What does that say about the load?',
          options: [
            'The load was heavy, and so the crack grew fast',
            'The load was light, and the crack grew for long',
            'The load came onto the shaft in one hard blow',
            'The load was too light to make a shaft crack',
          ],
          answer: 'The load was light, and the crack grew for long',
          why: 'A small piece of steel could still carry the load, so it was not that heavy. With a heavy load the shaft breaks while much of it is still whole. You see this in the rough part of the fracture: the final fracture.',
        },
        {
          q: 'A shaft has slowly cracked through at the place where it gets thinner. All round the edge of the fracture you see many small steps: a crack began at each of them. What does that say about the cause?',
          hint: 'What would the fracture look like with each of these causes?',
          options: [
            'The stress was high there, as at a sharp corner',
            'The stress was low, but worked for a very long time',
            'There was a flaw in the steel, where it began',
            'The shaft took a hard blow and then broke at once',
          ],
          answer: 'The stress was high there, as at a sharp corner',
          why: 'At low stress, or with a flaw in the steel, one weak spot wins and you get one crack. If many begin at once, the whole edge was loaded too heavily. A larger radius at that transition brings the stress down. The steps are called ratchet marks.',
        },
        {
          q: 'A gearbox shaft has just broken. What should the technicians do first with the two halves?',
          options: [
            'Fit them together to see how well they match',
            'Clean them with a wire brush first',
            'Keep them dry and apart, and photograph them',
            'Oil them against rust till the lab sees them',
          ],
          answer: 'Keep them dry and apart, and photograph them',
          why: 'The fracture surface has fine lines that show where and how the break began. Pushing the halves together or brushing rubs them away, and oil covers them. So does rust, so keep the pieces dry. A photo does no harm, and then you have it.',
        },
        {
          lintOk: 'Ripples on a weld bead do show the direction of welding, so this is a real mix-up with chevron marks.', q: 'A steel part broke in one blow in the cold. On the fracture you see a row of V-shaped lines. What do they show?',
          options: [
            'How often the part was loaded',
            'How hard the steel is on the outside',
            'In which direction it was welded',
            'In which spot the break began',
          ],
          answer: 'In which spot the break began',
          why: 'The tips of the Vs point back to the starting point, like arrows. That is where you look for the cause: a scratch, a weld flaw or a sharp corner. These lines are called chevron marks and belong to brittle steel.',
        },
        {
          q: 'A shaft has broken. You look at the fracture surface with a technician to understand what happened. What is true? Select all that apply.',
          kind: 'all',
          options: [
            'The shaft may have broken from one load that was far too heavy',
            'Fatigue means that one blow in the cold broke the shaft',
            'Fatigue means that a crack grew under a load repeated again and again',
            'Rust may have helped to break the shaft',
            'Without a lab there is nothing to see on the fracture surface',
          ],
          answers: [
            'The shaft may have broken from one load that was far too heavy',
            'Fatigue means that a crack grew under a load repeated again and again',
            'Rust may have helped to break the shaft',
          ],
          why: 'The three basic types are overload from a single load that is too high, fatigue from repeated loads, and fracture assisted by the environment. The surface already tells a lot before a lab is involved.',
        },
        {
          q: 'A supplier says: “That lab investigation costs thousands of euros, we will just replace the shaft.” What is the best reaction?',
          options: [
            'Agree, a new shaft is cheaper than investigating the fracture surface',
            'First ask where the crack began and why there, or the next shaft breaks too',
            'Order a stronger shaft and leave the design as it is',
            'Mainly clean the broken shaft nicely and keep it',
          ],
          answer: 'First ask where the crack began and why there, or the next shaft breaks too',
          why: 'Something made the shaft break: a sharp corner, a scratch, too heavy a load. If you do not know what, you put a new shaft in the same situation. Simply replacing it is defensible if the shaft was years past its life and a break does little harm.',
        },
      ],
      practice: [
        {
          q: 'Three steel parts have broken. You look at the fracture surface of each. What probably happened?',
          kind: 'match',
          pairs: [
            ['Thinner at the break, dull and fibrous', 'Loaded far too heavily once'],
            ['V-shaped lines on a flat fracture', 'Broke in one blow; the Vs point to the start'],
            ['Small steps all round the edge', 'Cracks started in several places'],
          ],
          why: 'Tough steel stretches before it breaks and so gets thinner. Brittle steel has no time for that, and the break shoots off from one point. With steps, several cracks grew towards each other, and where they meet you see a small ridge.',
        },
      ],
      situation: {
        scene: 'At a feed mill, a bucket elevator shaft broke at night. The morning shift has already cleaned the pieces, put them in the scrap bin and fitted a new shaft. The plant manager asks you why it keeps happening.',
        ask: 'What do you ask and propose?',
        model: 'Can we get the pieces back out of the scrap bin, even if cleaned? Where did the crack start: at a keyway, a shoulder, a weld? Were there beach marks and a small final zone, or a single overload? How many hours did the shaft run, and what changed before? For next time, agree a simple rule: a broken part goes into a bag with a label and photos, not in the bin, and someone qualified looks at it before it is thrown away.',
        rubric: [
          'Tries to recover the evidence and reads the origin and fracture type',
          'Asks for running hours and changes before the failure',
          'Proposes a standard for keeping broken parts',
        ],
      },
      sayIt: 'Explain to a shift leader in 60 seconds why you should never clean or fit together a broken part before someone has looked at it.',
      terms: [
        {
          term: 'Fracture surface',
          def: 'The face of a break; its marks show how and where the part failed.',
        },
        {
          term: 'Fractography',
          def: 'The study of fracture surfaces, from the naked eye to the electron microscope.',
        },
        {
          term: 'Overload fracture',
          def: 'A break from a single load too high for the part; ductile with necking, or brittle and flat.',
        },
        {
          term: 'Chevron marks',
          def: 'V-shaped ridges on a brittle fracture that point back to where the crack started.',
        },
        {
          term: 'Ratchet marks',
          def: 'Small steps on the edge of a fatigue fracture between several crack starts.',
        },
        {
          term: 'Sister part',
          def: 'An unbroken part from the same batch, kept to compare with the failed one.',
        },
      ],
    },
    {
      id: 'eng.mechanics.snlife',
      gist: 'For welded steel details (slope 3), 20% less stress range gives about twice the life; Miner adds up damage until D = 1.',
      title: 'Calculating fatigue life',
      pre: [
        {
          q: 'A part vibrates with the same stress swing as before, but now a steady pulling stress is added on top. What happens to its fatigue life?',
          options: [
            'It gets shorter, as tension opens cracks',
            'It stays the same, as the swing counts',
            'It gets longer, as the part is held tight',
            'It becomes unlimited, as the load is steadier',
          ],
          answer: 'It gets shorter, as tension opens cracks',
          why: 'For unwelded parts, a tensile mean stress lowers the stress swing a part can survive (Goodman and similar rules).',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'Range, amplitude and mean',
          model: { id: 'eng.mechanics.snlife.range', after: 0 },
          teach: [
            'A fatigue calculation starts with the stress cycle. The stress range Δσ is the difference between the highest and lowest stress: σmax − σmin. The stress amplitude is half of that, and the mean stress is the middle: (σmax + σmin) / 2.\n\nA shaft that swings from −100 to +100 MPa has a range of 200, an amplitude of 100 and a mean of 0. A bolt swinging from 400 to 460 has a range of only 60 but a high mean.',
          ],
          why: [
            'A stress cycle has a high and a low point. The difference is the range, half of it the amplitude, the middle the mean stress. The same range can sit at another mean, with other damage.',
          ],
          simpler: [
            'Think of ebb and flood. The difference between lowest and highest water level is the range, the middle is the average level. Harbours can have the same range but a very different middle.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mean',
          title: 'Mean stress and welds',
          teach: [
            'For unwelded parts, a tensile mean stress lowers the amplitude a part survives; the Goodman line is the classic way to correct for it. A compressive mean stress helps, which is why shot peening and rolled threads last longer.\n\nWelds behave differently: they hold tensile residual stresses near yield, so codes for welds use the stress range only and ignore the mean.',
          ],
          why: [
            'A tensile mean stress holds small cracks open, so they grow faster. Compression closes them. Welds already have tensile stress up to the yield strength from cooling, so the mean stress no longer matters.',
          ],
          simpler: [
            'Think of a tent cloth that is already taut: small gusts do more damage there than on a slack cloth. A tensile mean stress makes the cycles more harmful in the same way. Compression acts like a slack cloth.',
          ],
          ask: ['r4'],
        },
        {
          id: 'slope',
          title: 'The S-N curve and its slope',
          teach: [
            'On a log-log chart the S-N curve is close to a straight line: N = Nref × (Sref / S)^m. The slope m tells how sensitive life is to stress. For welded steel details m = 3: a 20% lower stress gives about twice the life. Smooth machined parts have a flatter curve, a larger m, so life is even more sensitive.\n\nFatigue life is the number of cycles a part survives at a stress level, read from that curve.',
          ],
          why: [
            'On a log-log graph the curve is a straight line. The slope says how strongly the life changes with stress. With slope 3 a small drop in stress gives a large gain in cycles.',
          ],
          simpler: [
            'Think of an incandescent bulb on slightly lower voltage: it lasts much longer. A small reduction gives a large gain in life. An S-N curve says how big that gain is for a part.',
          ],
          ask: ['r0'],
        },
        {
          id: 'miner',
          title: 'Adding damage with Miner',
          model: { id: 'eng.mechanics.snlife.miner', after: 0 },
          teach: [
            'Real parts see a mix of loads: many small cycles and a few big ones. Miner’s rule (Palmgren-Miner) adds the damage: for each level, cycles applied / cycles to failure, summed into D. At D = 1 failure is predicted.\n\nIt is a rough rule: tests show failures anywhere from about D = 0.3 to 3, and the order of loads matters. Some designers use D = 0.5 for safety; codes use D = 1 with safety factors on the stress.',
          ],
          why: [
            'Each cycle uses a bit of the life at that stress level. Cycles divided by cycles to failure gives that bit, and the bits add up. At a total of D = 1 the part is used up, roughly.',
          ],
          simpler: [
            'Think of a water bottle that you empty in sips: small sips and sometimes a large gulp. Each sip makes it a bit emptier. Each load level uses up part of the life in the same way, until the bottle is empty.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'marin',
          title: 'Why it is only an estimate',
          teach: [
            'The polished-sample endurance limit is cut down for real parts: Shigley’s Marin factors reduce it for surface finish, size, load type, temperature and reliability. A machined surface typically loses 10 to 30%, more in stronger steels; a rough forged surface can lose more than half.\n\nSo a fatigue calculation has big uncertainty: a factor of two in life is normal. Engineers argue less about the formula than about the load spectrum. The sharp question: “Where does the load data come from: measured or assumed?”',
          ],
          why: [
            'A test bar is smooth, small and made at room temperature. A real part has a rough skin, a large size, another temperature and a less certain load spectrum. Each deviation lowers the limit, so the uncertainty stays large.',
          ],
          simpler: [
            'Think of a car’s fuel use according to the factory. On the road with a roof box and rain it is higher. A life from the calculation is an estimate that can differ in real life in the same way.',
          ],
          example: {
            kind: 'faded',
            text: 'A welded machine part follows the S-N line N = 2,000,000 × (80 / Δσ)³. Per year it gets 200,000 cycles of 120 MPa (starts and stops) and 1,000,000 cycles of 80 MPa (normal running). At 120 MPa it survives 592,593 cycles, so the starts and stops give 0.34 damage per year. Normal running gives 0.50. Together that is 0.84 damage per year.',
            ask: 'About how long does the part last, and what gives more life: a stronger steel or fewer starts and stops?',
            reveal: 'At D = 0.84 per year the life is about 1 / 0.84 = 1.2 years. The starts and stops do 40% of the damage, though they are only a sixth of the cycles.\n\nFewer stops or a softer start gives more life than a stronger material, because the S-N line depends mainly on the stress range.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The running load is harmless. It’s the start-stops: fifty a day at full torque eat up most of the life.”',
      recall: [
        {
          q: 'For a weld the swing of the stress counts heavily: half the swing gives eight times the life. A new design makes the stress swing 20% less. Roughly what does that do to the life?',
          options: [
            'It gets 20% longer',
            'It gets about twice as long',
            'It also gets eight times as long',
            'The life stays the same',
          ],
          answer: 'It gets about twice as long',
          why: 'Each cycle now does 0.8 × 0.8 × 0.8, so about half, of the damage. So a small improvement in the design brings a lot. The other way round too: 20% more swing costs you more than a third of the life.',
        },
        {
          q: 'A part can take 1 million small stress swings, but just 10,000 large ones. This year it had 200,000 small and 5,000 large ones. Which of the two kinds used up more of its life?',
          hint: 'For each kind, see which share is already used of what the part can stand.',
          options: [
            'The small ones, as there were forty times as many',
            'Both the same, as many small ones equal a few large ones',
            'The large ones, as small swings use up nothing',
            'The large ones, as they used up half and the small ones a fifth',
          ],
          answer: 'The large ones, as they used up half and the small ones a fifth',
          why: '5,000 of the 10,000 large ones is half. 200,000 of the 1 million small ones is a fifth. Together that is 70%, and at 100% you expect a break. This is called Miner’s rule. So small swings do count, but it is their share that matters, not their number.',
        },
        {
          q: 'The stress in a shaft keeps going up and down between 50 and 150 MPa. You describe that with the mean and with the amplitude: how far the stress moves away from that mean. Which two numbers are they?',
          options: [
            'Mean 50 MPa, amplitude 100 MPa',
            'Mean 100 MPa, amplitude 150 MPa',
            'Mean 100 MPa, amplitude 50 MPa',
            'Mean 100 MPa, amplitude 100 MPa',
          ],
          answer: 'Mean 100 MPa, amplitude 50 MPa',
          why: 'The middle between 50 and 150 is 100, and from there it goes 50 up and 50 down. The full difference of 100 is called the stress range. So always ask which of the two someone means, or you are off by a factor of two.',
        },
        {
          q: 'An engineer uses Miner’s rule to add up how much of the life all vibrations together use. At the end of the planned time he arrives at 90%. He says: “Below 100, so it will hold.” What is the best answer?',
          options: [
            '“That is cutting it close, as this sum can be far out.”',
            '“That is right, as 10% of the life is still left.”',
            '“That is right, as below 100% there is no damage.”',
            '“That is wrong, as the heaviest load sets the life.”',
          ],
          answer: '“That is cutting it close, as this sum can be far out.”',
          why: 'The rule is rough. In tests some parts broke at a sum of 30%, and others not until 300%. The order of the loads matters too, and that is not in the sum. So the last 10% is no real margin. That is why some designers plan up to 50%, or work with extra safety on the stress.',
        },
        {
          q: 'A part of a vibrating machine broke too early. Besides the vibration, a fixed force kept pulling on it. The team discusses how the next part can last longer. Who is right? Select all that apply.',
          kind: 'all',
          options: [
            '“No stress stays behind in a weld after welding”',
            '“Fixed tension shortens the life of a part without welds”',
            '“Fixed compression is as bad as fixed tension”',
            '“Shot peening helps: it squeezes the surface together”',
            '“For a weld the standard counts how much the force swings”',
          ],
          answers: [
            '“Fixed tension shortens the life of a part without welds”',
            '“Shot peening helps: it squeezes the surface together”',
            '“For a weld the standard counts how much the force swings”',
          ],
          why: 'Tension holds a crack open, compression holds it shut. After cooling, a weld already has a lot of tension in it. What is added from outside then matters little, and that is why the standards leave it out for welds.',
        },
        {
          q: 'A colleague gives a fatigue life for a shaft, without saying where the loads come from. What is the best follow-up question?',
          options: [
            'How many decimals does the S-N curve give in the calculation?',
            'Which steel did you choose for the load cycles?',
            'Are the load data measured or estimated?',
            'Which calculator did you use for the cycles?',
          ],
          answer: 'Are the load data measured or estimated?',
          why: 'The biggest uncertainty is in the load spectrum, not in the formula. So ask where the load data came from: measured or estimated.',
        },
      ],
      practice: [
        {
          q: 'A part gets repeated loads of different sizes. You want to know how much of its life that uses up. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Determine per load level how far the stress swings',
            'Read for each swing after how many cycles it breaks',
            'Divide the cycles it gets by that number to failure',
            'Add up those shares of all the load levels',
          ],
          why: 'First the stress range per level, then the cycles to failure from the S-N curve, then the ratio with the actual number, and finally add up. The sum is called D.',
        },
      ],
      situation: {
        scene: 'At a packaging plant, a fatigue calculation by the machine builder says the new robot gripper arm lasts “22 years”. The plant wants to double the robot speed to raise output.',
        ask: 'What do you ask?',
        model: 'Doubling the speed doubles the cycles per year, so on the same stress the life roughly halves, to 11 years. But faster motion also means higher accelerations and so higher stresses: with m = 3, 26% more stress halves the life again. Which load spectrum did the calculation use: measured or assumed? Can the builder rerun it with the new speed and accelerations? And how will we check: an inspection for cracks at the weld or clamp after the first months?',
        rubric: [
          'Recognises that more cycles per year shortens the life in years',
          'Notes that higher accelerations raise stress, which cuts life steeply',
          'Asks for a rerun with real loads and an inspection plan',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds why a fatigue life of “22 years” is not a promise.',
      terms: [
        {
          term: 'Stress range',
          def: 'Δσ: the difference between the highest and lowest stress in a load cycle.',
        },
        {
          term: 'Stress amplitude',
          def: 'Half the stress range: how far the stress swings from the middle.',
        },
        {
          term: 'Mean stress',
          def: 'The middle of the stress cycle; a tensile mean lowers the fatigue strength of unwelded parts.',
        },
        {
          term: 'Fatigue life',
          def: 'The number of cycles a part survives at a given stress level.',
        },
        {
          term: 'Miner’s rule',
          def: 'Adds fatigue damage over load levels: the sum of cycles applied / cycles to failure; failure predicted at D = 1.',
        },
      ],
    },
    {
      id: 'eng.mechanics.weldfatigue',
      gist: 'For welded details the detail and stress range count, not the steel grade; with slope 3 the life is 2 million × (FAT / Δσ)³.',
      title: 'Fatigue of welded structures',
      pre: [
        {
          q: 'A welded frame vibrates for years and gets a crack at a weld. The frame stands dry indoors and the weld metal is as strong as the plate. What is the main reason that it starts right there?',
          options: [
            'The weld is softer, so it stretches in the vibration',
            'Paint sticks less well to the weld, so rust starts there',
            'The plate is thinner by the weld, so it carries less',
            'The edge of the weld is sharp, so stress builds up there',
          ],
          answer: 'The edge of the weld is sharp, so stress builds up there',
          why: 'The transition from weld to plate is sharp, so the stress rises there locally. Tensile stress also stays behind after cooling, and there are often tiny flaws. Rust makes it worse outdoors, but this frame stands dry.',
        },
      ],
      parts: [
        {
          id: 'weak',
          title: 'Why welds are weak',
          model: { id: 'eng.mechanics.weldfatigue.weak', after: 0 },
          teach: [
            'Welds are the weak spots of a structure in fatigue. The weld toe, where weld metal meets the plate, is a notch; welding leaves residual stress, stress locked in by cooling, often near yield; and small flaws act as ready-made cracks.\n\nSo welded details are designed by stress range alone, with S-N curves from codes such as EN 1993-1-9 (Eurocode 3) or the IIW recommendations of the International Institute of Welding.',
          ],
          why: [
            'At the weld toe the shape runs sharply from plate to weld: a notch. Welding also leaves tensile stress up to about the yield strength, and small flaws are already cracks. So a crack starts there without losing time.',
          ],
          simpler: [
            'Think of the seam of a pair of trousers: the place where pieces of cloth are joined tears soonest. A weld is such a seam in steel, with a sharp transition and stress that stayed in.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fat',
          title: 'The FAT detail category',
          teach: [
            'Each type of weld gets a detail category, also written FAT: the stress range in MPa it survives for 2 million cycles. A ground butt weld might be FAT 100 or more, a fillet-welded attachment 71 or 80, a poor detail 36.\n\nWith slope 3, life = 2 million × (FAT / Δσ)³. A better detail beats a stronger steel: as-welded details have about the same fatigue strength in S235 as in S690.',
          ],
          why: [
            'A weld detail has its own S-N curve, captured in a number: the stress range at which it reaches 2 million cycles. A better shape has a higher number. The steel grade hardly matters: notch and residual stress decide.',
          ],
          simpler: [
            'Think of the stars of a hotel. The number says how well the hotel performs, regardless of what it cost to build. A FAT value says in the same way how well a weld detail resists fatigue.',
          ],
          example: {
            kind: 'faded',
            text: 'The frame of a vibrating screen has a bracket attached with fillet welds, detail category 71. Strain gauges measure a stress range of 60 MPa and the screen makes about 3 million cycles per year. By the formula the life is 3.3 million cycles, about 1.1 years. The supplier proposes making the frame in S690. The engineer proposes a redesign with a smooth, ground transition, detail category 90, and a stiffener that brings the stress range to 45 MPa. That is good for 16 million cycles, about 5.3 years.',
            ask: 'Which proposal lengthens the life, and what does S690 do for it?',
            reveal: 'The redesign lengthens the life from 1.1 to 5.3 years: a better detail and a lower stress range multiply the life.\n\nS690 changes almost nothing: the fatigue strength of a welded detail hardly depends on the steel grade, so the life stays about 1.1 years.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hotspot',
          title: 'The hot-spot stress',
          teach: [
            'Real codes add more: a flatter slope or a cut-off at low stress ranges, partial safety factors, and a thickness correction for thick plates. The constant slope of 3 is a simplification for a first look.\n\nFor complex shapes where no category fits, engineers use the hot-spot stress: the stress at the weld toe read from FEA or strain gauges in a set way, compared with a hot-spot S-N curve.',
          ],
          why: [
            'With a complex shape no category fits. Then you read the stress close to the weld toe in a standard way, from FEM or strain gauges, and compare it with a curve made for that way of reading.',
          ],
          simpler: [
            'Think of measuring a fever: always at the same place, for example under the tongue. Measure somewhere else and you cannot compare the numbers. A hot-spot stress works like that: a fixed reading place at the weld toe.',
          ],
          ask: ['r5'],
        },
        {
          id: 'treat',
          title: 'Post-weld treatment',
          teach: [
            'Post-weld treatment can raise the fatigue strength of an existing weld toe: grinding it smooth, TIG dressing (remelting the toe), or hammer peening and HFMI (high-frequency mechanical impact), which leave compressive stress. The IIW gives credit for these, with conditions; they need a procedure and inspection.\n\nThe cheaper route is usually design: keep welds out of high-stress zones, avoid attachments ending on a tension flange, and give transitions a gentle shape.',
          ],
          why: [
            'Grinding smooth removes the sharp notch, remelting softens the transition and hammering with HFMI squeezes the skin into compressive stress. So the start spot of the crack gets stronger.',
          ],
          simpler: [
            'Think of a tile with a sharp edge that you file down. By rounding the edge no point is left where it can splinter. Grinding a weld toe smooth works like that.',
          ],
          ask: ['r2'],
        },
        {
          id: 'plan',
          title: 'Inspection and returning cracks',
          teach: [
            'Welded frames that vibrate need an inspection plan: where cracks will appear first, how often to look, and with which method. Visual and dye penetrant find surface cracks; the module Welding and joining explains the NDT methods.\n\nA crack ground out and rewelded without changing the detail or the stress usually returns, often faster. The sharp question: “Which detail category is this, what is the stress range, and who checks it?”',
          ],
          why: [
            'A crack that is ground out and welded shut has the same notch, the same residual stress and the same load, so it comes back. Without an inspection plan you do not know where to look and how often.',
          ],
          simpler: [
            'Think of a check-up at the dentist. They look at the same places at fixed moments, so they find small problems before they hurt. A vibrating frame needs such a plan.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “S690 won’t help a fillet weld in fatigue. Change the detail or bring the stress range down.”',
      recall: [
        {
          q: 'A weld stands 2 million cycles if the stress swings 80 MPa each time. Your frame has the same weld, but there the stress swings 100 MPa. How long does it last?',
          options: [
            'Longer than 2 million cycles, as 100 is more than 80',
            'Shorter than 2 million cycles, as each does more damage',
            'Also 2 million cycles, as it is the same type of weld',
            'That depends on the steel grade, not on the stress',
          ],
          answer: 'Shorter than 2 million cycles, as each does more damage',
          why: 'The 80 MPa is a reference point for this type of weld: FAT 80. Go above it and life drops fast: here about half is left, 1 million cycles. A stronger steel grade hardly helps with welds.',
        },
        {
          q: 'A welded frame vibrates and cracks at the welds. The supplier proposes the same design, but in steel that is almost three times as strong. Does that help against the cracking?',
          options: [
            'Hardly, as the edge of the weld stays just as sharp',
            'Hardly, as strong steel goes soft when it is welded',
            'Yes, as the stress stays well below what steel can take',
            'Yes, as a crack grows more slowly in strong steel',
          ],
          answer: 'Hardly, as the edge of the weld stays just as sharp',
          why: 'The crack starts at the edge of the weld, and in strong steel that is just as sharp. That is why standards give one value per type of weld, whichever structural steel you choose. Stronger steel does help against one heavy load. Against vibration, less swing helps, or grinding the edge smooth.',
        },
        {
          q: 'A welded steel frame has been vibrating for years. Along the edge of one weld there is now a crack. You want the other welds, which are still sound, to last longer. What helps?',
          options: [
            'Cleaning the welds with a wire brush and degreasing them',
            'Laying an extra layer of weld over the welds',
            'Grinding the edge of the welds smooth, or hammering it',
            'Heating the welds red-hot and cooling them in water',
          ],
          answer: 'Grinding the edge of the welds smooth, or hammering it',
          why: 'Cracks start at the sharp edge of the weld. Grinding makes that transition smooth. Hammering with a special tool (HFMI) squeezes the surface together, so a crack opens less easily. An extra layer gives a new sharp edge. This does not save the cracked weld: that one must be assessed and repaired.',
        },
        {
          q: 'A welded bracket has to survive 5 million load cycles. By the calculation the weld stands 5.7 million. What is your verdict?',
          options: [
            'Plenty, so checking the stress is no longer needed',
            'Just enough, so check the stress once more',
            'Not enough, as it breaks before the 5 million',
            'Cannot be said without knowing the steel grade',
          ],
          answer: 'Just enough, so check the stress once more',
          why: 'A small error counts heavily here. If the real stress is just 5% higher than calculated, the margin is gone. So measure it on the bracket. For a weld the steel grade makes almost no difference.',
        },
        {
          q: 'A welded frame vibrates. The welds crack sooner than the plate next to them. What causes that? Select all that apply.',
          kind: 'all',
          options: [
            'The weld metal is too soft for repeated loading',
            'The edge of the weld is a sharp transition',
            'After cooling, tensile stress stays behind in the weld',
            'Welding makes the plate thicker and so stiffer',
            'Small weld flaws are already the start of a crack',
          ],
          answers: [
            'The edge of the weld is a sharp transition',
            'After cooling, tensile stress stays behind in the weld',
            'Small weld flaws are already the start of a crack',
          ],
          why: 'A crack has to start somewhere, and a weld gives it three advantages: a sharp edge, flaws in the metal and tension that holds the crack open. That tension arises because the hot weld shrinks as it cools.',
        },
        {
          q: 'A weld in a vibrating frame has a shape that is in no standard. An engineer uses a computer model to estimate how long it will last. In which place should he read the stress?',
          options: [
            'At the place where the model gives the highest stress',
            'In the middle of the weld, where the metal is thickest',
            'In the middle of the plate, well away from the weld',
            'Just beside the weld, in a fixed and agreed way',
          ],
          answer: 'Just beside the weld, in a fixed and agreed way',
          why: 'The crack starts beside the weld. If you always read the stress there in the same way, you can compare it with tests on other welds: the hot-spot method. The highest value seems safe, but in a sharp corner it is not real. The stress in the plate is right if the weld does resemble a type in the standard.',
        },
      ],
      practice: [
        {
          q: 'A welded frame vibrates. You want the welds to last longer. What do you achieve with each measure?',
          kind: 'match',
          pairs: [
            ['Grinding the edge of the weld smooth', 'The sharp transition and small flaws disappear'],
            ['Hammering the edge of the weld (HFMI)', 'The surface is squeezed together'],
            ['Making the design stiffer', 'The stress at the weld swings less'],
          ],
          why: 'A crack cannot easily start on a smooth surface, and a squeezed surface holds it shut. A stiffer design tackles the cause. That often costs least, as long as the frame is still on paper.',
        },
      ],
      situation: {
        scene: 'At a recycling plant, the welds on a shaker table crack every three to four months. Maintenance grinds them out and rewelds them. The plant manager wants to buy a new table in a higher-strength steel.',
        ask: 'What do you propose before buying?',
        model: 'A stronger steel won’t raise the fatigue strength of the welds. Where exactly do the cracks start, and what detail is that? Can we measure the stress range with strain gauges, or ask the maker for it? The fix is usually the detail and the stress: a smoother transition, the weld moved out of the peak, a stiffener, and perhaps toe grinding. Then an inspection plan with dye penetrant at the known spots, so cracks are caught early.',
        rubric: [
          'Explains that higher-strength steel does not help welded fatigue',
          'Asks for the crack location, detail and stress range',
          'Proposes detail redesign, possible toe treatment and an inspection plan',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why rewelding a fatigue crack, or buying stronger steel, doesn’t stop it coming back.',
      terms: [
        {
          term: 'Residual stress',
          def: 'Stress locked into a part by welding or other processes, without any outside load.',
        },
        {
          term: 'Detail category',
          def: 'FAT: the stress range in MPa a weld detail survives for 2 million cycles in a fatigue code.',
        },
        {
          term: 'EN 1993-1-9',
          def: 'The Eurocode part for fatigue of steel structures, with detail categories and S-N curves.',
        },
        {
          term: 'Hot-spot stress',
          def: 'The stress at a weld toe read from FEA or strain gauges in a set way, for complex shapes.',
        },
        {
          term: 'Post-weld treatment',
          def: 'Grinding, TIG dressing or peening a weld toe to raise its fatigue strength.',
        },
      ],
    },
    // Topic: Heat treatment and material choice
    {
      id: 'eng.mechanics.materials',
      gist: 'Choose the material for the environment: 316 stainless resists chlorides better than 304, and two different metals in wet contact cause galvanic corrosion.',
      title: 'Common engineering materials',
      pre: [
        {
          q: 'A steel part weighs 3 kg. An aluminium part of exactly the same shape weighs roughly how much?',
          hint: 'The same shape means the same volume. Think about how heavy the two materials are per litre.',
          options: ['About 3 kg: same shape', 'About 2 kg', 'About 1 kg', 'About 0.3 kg'],
          answer: 'About 1 kg',
          why: 'The same shape is the same amount of material. A litre of steel weighs almost 8 kg and a litre of aluminium 2.7 kg, so about a third. Of 3 kg, about 1 kg is left.',
        },
      ],
      parts: [
        {
          id: 'steel',
          title: 'Carbon steel, the workhorse',
          teach: [
            'Carbon steel is the workhorse: iron with a little carbon, strong, stiff, cheap and weldable, with a density (mass per volume) of about 7,850 kg/m³. More carbon means harder and stronger, but harder to weld.\n\nIt rusts, so it is painted, galvanised (zinc-coated) or oiled. Structural grades such as S235 and S355 go into frames; medium-carbon and alloy grades such as C45 or 42CrMo4 into shafts and gears.',
          ],
          why: [
            'A little carbon in iron makes it strong and stiff, and more carbon makes it harder but harder to weld. Iron combines with oxygen and moisture into rust, so steel always needs a protective layer.',
          ],
          simpler: [
            'Think of an iron garden fence: strong and cheap, but without paint it soon turns brown. Carbon steel is such a fence: it carries a lot, but you must protect it with paint, zinc or oil.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stainless',
          title: 'Stainless steel',
          teach: [
            'Stainless steel contains at least about 10.5% chromium, which forms a thin, invisible oxide layer that protects it. 304 (1.4301 in the European numbering) is the general grade; 316 (1.4401) adds molybdenum for better resistance to chlorides: salt and many cleaning and disinfecting agents. That is why food and pharma plants often specify it.\n\nStainless costs more, machines harder, and can still corrode: as pitting (small deep holes) or in crevices, narrow gaps where the oxide layer can’t repair itself.',
          ],
          why: [
            'The chromium in stainless steel forms a thin oxide layer that seals the steel. A damaged layer repairs itself while oxygen can reach it. Chlorides break the layer, and in narrow crevices no oxygen gets in.',
          ],
          simpler: [
            'Think of a scraped knee that closes by itself. Stainless steel repairs its protective film when air can reach it. If the spot is sealed off, in a narrow crevice, it cannot repair and the steel is still attacked.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium',
          teach: [
            'Aluminium weighs about a third of steel (2,700 kg/m³) and is about a third as stiff. Alloys such as 6082 or 7075 can match mild steel in strength. It machines fast and doesn’t rust.\n\nBut it has no endurance limit for fatigue, loses strength next to welds, and is attacked by strong alkaline cleaners such as caustic soda (sodium hydroxide). Its oxide layer protects it in neutral conditions, not in strong lye.',
          ],
          why: [
            'Aluminium has a low density and so little weight, but also little stiffness. The oxide layer keeps moisture out, except in strong caustic. Without a fatigue limit and with strength loss next to welds it does not suit every load.',
          ],
          simpler: [
            'Think of a box of polystyrene balls and a box of sand of the same size: the sand weighs much more. Aluminium is the box of balls next to steel: light, but also less stiff and with its own weak spots.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cast',
          title: 'Cast iron and plastics',
          teach: [
            'Cast iron is iron with a lot of carbon, poured into moulds. It is cheap, casts into complex shapes and damps vibration well, so it is used for machine beds and pump housings, but grey cast iron is brittle.\n\nPlastics such as PA (nylon), POM (acetal) and PE-UHMW (ultra-high-molecular-weight polyethylene) are used for wear strips and guides: light and quiet, but far less stiff than metal. Under a constant load they show creep: they keep slowly deforming over weeks or months. Heat speeds it up.',
          ],
          why: [
            'Cast iron holds a lot of carbon in flakes that absorb vibration, but those flakes also let it break without stretching. Plastic chains slowly slide past each other under a constant load, and heat speeds that up: creep.',
          ],
          simpler: [
            'Think of a table on a thick carpet: the carpet dampens the shaking. Cast iron does that in a machine. Think also of a washing line that slowly sags under wet laundry: plastic sags like that under a fixed load.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'galvanic',
          title: 'Galvanic corrosion',
          model: { id: 'eng.mechanics.materials.galvanic', after: 0 },
          teach: [
            'Galvanic corrosion: put two different metals in contact in a wet environment and they form a battery. The less noble metal, the one that gives up electrons more easily, corrodes fast: aluminium or zinc against stainless steel, for example.\n\nOn site you see white powder around stainless bolts in an aluminium frame. The fix is to break the circuit: insulating washers and sleeves, sealant, or keeping it dry. The sharp question: which metals touch here, and does it get wet?',
          ],
          why: [
            'Two different metals with moisture between them form a battery. The less noble metal gives up electrons and dissolves, the noble metal stays whole. Remove the moisture or the contact and the current stops.',
          ],
          simpler: [
            'Think of a potato battery: different metal nails in a wet potato give current. With an aluminium frame and stainless bolts the same happens, and the aluminium dissolves instead of the potato.',
          ],
          example: {
            kind: 'worked',
            text: 'A food client is choosing the frame material for a new washdown machine, cleaned daily with chlorinated foam and sometimes with caustic soda. Painted carbon steel: paint flakes can end up in food, not acceptable in the product zone. Aluminium: light, but caustic cleaners attack it.\n\nStainless 304: common, but chlorides in the foam can cause pitting over time. Stainless 316: better against chlorides, but noticeably more expensive than 304 (the gap moves with nickel and molybdenum prices). The engineer picks 316 in the splash zone and 304 for the parts away from the product. For the plastic guides and wear strips, the module Injection moulding explains how polymers behave.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “With chlorinated foam every day, 304 will pit in the splash zone. Spec 316 there, 304 is fine underneath.”',
      recall: [
        {
          q: 'Why does an aluminium part with the same shape as a steel part weigh a lot less?',
          hint: 'Picture two blocks of the same size in your hand, one of each metal. Where does the difference you feel come from?',
          options: [
            'Aluminium is softer, so there is less material in it',
            'The density of aluminium is about a third of that of steel',
            'Aluminium parts get a thinner wall',
            'Aluminium contains many air inclusions',
          ],
          answer: 'The density of aluminium is about a third of that of steel',
          why: 'Density is how much a material weighs per litre: 2.7 kg for aluminium, almost 8 kg for steel. The shape is the same, so there is as much material in it and the wall is as thick. Soft or hard has nothing to do with weight.',
        },
        {
          lintOk: 'Price and availability are real reasons in a material choice, here the wrong way round.', q: 'A food plant chooses stainless steel for tanks that come into contact with salt and cleaning agents. There are two kinds: 304 and 316. Why does it often choose 316?',
          hint: 'Think of what gets onto the steel in a food plant, also during cleaning.',
          options: [
            '316 is cheaper and sold in more sizes than 304',
            '316 contains a metal that prevents pits from salt and cleaners',
            '316 is magnetic, so a metal detector finds the fragments',
            '316 is easier to weld than 304, so a tank is finished sooner',
          ],
          answer: '316 contains a metal that prevents pits from salt and cleaners',
          why: 'Salt and some cleaning agents contain chloride. It pricks small holes in 304. Dirt stays behind in those pits, and you do not want that with food. The metal molybdenum makes 316 stand up to it better. Cheaper is just what 316 is not.',
        },
        {
          q: 'A plastic bracket carrying a constant load slowly sags over several months. What is this called?',
          options: ['Fatigue', 'Creep', 'Corrosion', 'Yield'],
          answer: 'Creep',
          why: 'Plastic slowly keeps on stretching under a fixed load, even if that load was no problem on day one. The warmer, the faster. With yielding it happens at once, and fatigue belongs to a load that keeps changing. So always ask how the part will hang after a year.',
        },
        {
          q: 'Stainless steel bolts hold an aluminium frame outdoors. After a year the aluminium around the bolts is badly corroded. Why?',
          options: [
            'The bolts were overtightened and crushed the aluminium around them',
            'Galvanic corrosion: wet contact with stainless attacks the aluminium',
            'Aluminium corrodes this fast outdoors anyway, with or without bolts',
            'The stainless bolts rusted first, and that rust then ate into the frame',
          ],
          answer: 'Galvanic corrosion: wet contact with stainless attacks the aluminium',
          why: 'Two different metals with water between them work like a small battery. The metal that reacts most easily, here aluminium, then slowly dissolves. A plastic washer between bolt and frame helps: then the metals do not touch.',
        },
        {
          q: 'A designer wants to make a steel machine frame in aluminium, because that is lighter. What does he need to know about aluminium? Select all that apply.',
          kind: 'all',
          options: [
            'It stands up well to caustic soda, a strong cleaning agent',
            'It weighs about a third of steel, but is also only a third as stiff',
            'It rusts just like steel',
            'Even small loads can crack it one day, if they come back often enough',
            'Next to a weld it loses part of its strength',
          ],
          answers: [
            'It weighs about a third of steel, but is also only a third as stiff',
            'Even small loads can crack it one day, if they come back often enough',
            'Next to a weld it loses part of its strength',
          ],
          why: 'Light is not better by itself: an aluminium frame of the same shape bends three times as far. Steel has a limit below which vibration does no harm; aluminium does not really. It does not rust, but caustic soda dissolves it.',
        },
        {
          q: 'A pump on a new machine bed shakes the whole workshop. The bed must absorb that and not be too expensive. What is the best material?',
          options: [
            'PE-UHMW, because it is light and quiet',
            'Aluminium, because it is light',
            'Hardened tool steel, because it is hard and strong',
            'Grey cast iron, because it damps vibration',
          ],
          answer: 'Grey cast iron, because it damps vibration',
          why: 'Grey cast iron is cheap, can be cast in complex shapes and damps vibration well, hence the machine beds. Aluminium is light but damps less.',
        },
      ],
      practice: [
        {
          q: 'A designer chooses a material for a part in a factory. Every material has a weak spot. What must he watch out for with each?',
          kind: 'match',
          pairs: [
            ['Plain steel', 'It rusts unless you paint or galvanise it'],
            ['Stainless steel 304', 'Salt pricks small pits in it'],
            ['Aluminium', 'The strong cleaning agent caustic soda dissolves it'],
            ['The plastic PE', 'It slowly sags if it always carries a load'],
          ],
          why: 'So choose your material by the place. Salt water needs a better stainless steel than 304. Where people clean with caustic, aluminium does not belong. A plastic part that always carries the same load slowly sags. And carbon steel has to be painted or galvanised.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. To save weight and cost, the team wants to switch the steel frame of a washdown filling machine to aluminium.',
        ask: 'What do you ask?',
        model: 'Which cleaning agents does the customer use? Caustic cleaners attack aluminium, and chlorinated ones are hard on it too. The frame will be about a third as stiff with the same section: does that matter for vibration and alignment of the filler? How will it be joined to stainless parts without galvanic corrosion? And does welding weaken the alloy where the frame is loaded?',
        rubric: [
          'Asks about the cleaning chemicals and corrosion',
          'Raises the drop in stiffness',
          'Raises galvanic corrosion and weld strength',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why “just use aluminium, it’s lighter” is not a simple swap.',
      terms: [
        {
          term: 'Carbon steel',
          def: 'Iron with a little carbon: strong, stiff, cheap and weldable, but it rusts.',
        },
        {
          term: 'Stainless steel',
          def: 'Steel with at least about 10.5% chromium; 316 adds molybdenum for chloride resistance.',
        },
        {
          term: 'Aluminium',
          def: 'A third of the weight and a third of the stiffness of steel; no fatigue limit, attacked by caustic cleaners.',
        },
        {
          term: 'Cast iron',
          def: 'Iron with a lot of carbon, cast into shape; damps vibration well but grey cast iron is brittle.',
        },
        {
          term: 'Creep',
          def: 'Slow deformation under a constant load, especially in plastics and at high temperature.',
        },
        {
          term: 'Galvanic corrosion',
          def: 'Fast corrosion of the less noble metal when two different metals touch in a wet environment.',
        },
      ],
    },
    {
      id: 'eng.mechanics.heattreat',
      gist: 'Hardening makes steel with enough carbon hard but brittle, tempering trades hardness for toughness; stress relieving after welding helps stop a part distorting later.',
      film: 'eng.mechanics.heattreat',
      title: 'Hardness and heat treatment',
      pre: [
        {
          q: 'A medium-carbon steel shaft is heated until red-hot and then quenched in water. What happens to it?',
          options: [
            'It becomes soft and easy to machine',
            'Nothing changes; slow cooling matters',
            'It becomes stainless at the surface',
            'It becomes very hard and brittle',
          ],
          answer: 'It becomes very hard and brittle',
          why: 'Steel with enough carbon cannot return to its soft form when cooled fast: it stays hard, but also breaks easily. If you let it cool slowly, it gets soft instead. So after quenching you heat it moderately once more, to make it tougher again.',
        },
      ],
      parts: [
        {
          id: 'hardness',
          title: 'Measuring hardness',
          teach: [
            'Hardness is a material’s resistance to being dented. A tester presses a hard ball, diamond or cone into the surface and measures the dent. Three common scales: Brinell (HB) for softer steels and castings, Vickers (HV) for any material and thin layers, Rockwell C (HRC) for hardened steel.\n\nMild steel is about 120 HB; a hardened tool steel 60 HRC or more. Hardness tracks strength and wear resistance, and the test is quick and cheap, so it is a common incoming check.',
          ],
          why: [
            'A hard indenter presses a small dent into the surface. The harder the material, the smaller the dent. The scale depends on the indenter: a large ball for soft steel, a diamond cone for hardened steel.',
          ],
          simpler: [
            'Think of a marble that you press into butter and into hard cheese. In the butter it sinks deep, in the cheese it makes a tiny dent. A hardness tester does that with steel and measures the size.',
          ],
          ask: ['r0'],
        },
        {
          id: 'quench',
          title: 'Hardening by quenching',
          teach: [
            'Steel with enough carbon, roughly 0.3% or more, can be hardened. Heat it to roughly 800 to 900 °C, until its internal structure changes, then cool it very fast. That fast cooling is quenching: plunging the part into water, oil or a polymer solution. The steel becomes very hard, but also brittle.\n\nQuenching also causes distortion and sometimes quench cracks, especially at sharp corners and sudden changes in thickness.',
          ],
          why: [
            'Heated steel changes its structure. Cool slowly and it returns soft, cool fast and a hard, brittle form freezes in. The quick shrinking causes distortion and sometimes cracks.',
          ],
          simpler: [
            'Think of caramel: warm it is liquid, but cool it quickly and it turns hard and brittle. Quenching makes steel hard in the same way, and brittle too.',
          ],
          ask: ['r4'],
        },
        {
          id: 'temper',
          title: 'Tempering',
          teach: [
            'Then comes tempering: reheating to typically 150 to 650 °C, which trades some hardness back for toughness, the ability to take a blow without cracking. Low tempering keeps it hard (tools); high tempering makes it tough (shafts).\n\nQuench and temper together is how shafts, gears and tools get their properties. A quenched part that is never tempered can crack by itself, sometimes days later.',
          ],
          why: [
            'Quenched steel is full of stress and too brittle. Heating it again releases part of that stress and makes the structure a bit softer. You trade some hardness for toughness, and the higher you temper, the tougher it gets.',
          ],
          simpler: [
            'Think of a blacksmith who warms a knife again after hardening. The knife stays sharp but no longer snaps at the slightest tap. Tempering makes hardened steel usable.',
          ],
          ask: ['r1'],
        },
        {
          id: 'anneal',
          title: 'Annealing and stress relieving',
          teach: [
            'Annealing does the opposite: heating and then cooling slowly makes steel soft and easy to machine or form. Stress relieving is a gentler treatment, for steel typically around 550 to 650 °C, that removes internal stresses after welding or rough machining, so parts don’t warp (bend out of shape) later. The module Welding and joining explains what welding heat does to the steel.\n\nYou see the need when a welded frame moves after machining: the stresses locked in by welding are released as material is cut away.',
          ],
          why: [
            'Cooling slowly gives the atoms time to find their soft rest form. Stress relieving releases the frozen stress of welds. Machine without it and the stress is released and the part bends.',
          ],
          simpler: [
            'Think of a concrete slab that dries slowly under a damp cloth. Dried fast in the sun, it cracks from the stress. Steel after welding gets a calm cooling in the same way, so the stress disappears.',
          ],
          ask: ['r2'],
        },
        {
          id: 'surface',
          title: 'Surface hardening',
          teach: [
            'Case hardening gives a hard skin, the case, on a tough core: carburising (adding carbon to the surface at about 900 °C, then quenching), nitriding (nitrogen into the surface at around 500 °C, little distortion) and induction hardening (heating only the surface with an electric coil, then quenching). Gears and bearing seats use it.\n\nA drawing note like “58–62 HRC, case depth 0.8–1.2 mm” is a spec to check, not decoration. The sharp question to a supplier: “Show me the hardness profile and furnace record for this batch.”',
          ],
          why: [
            'Wear and fatigue start at the surface, but a blow must be absorbed by the core. So you harden only the outer layer and leave the core tough. A gear gets a hard skin and a tough middle.',
          ],
          simpler: [
            'Think of a loaf with a hard crust and a soft crumb. The crust resists scratching, the crumb absorbs a squeeze. Surface hardening gives steel such a crust on a tough core.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gears',
          title: 'Gears that wear too fast',
          film: true,
          example: {
            kind: 'worked',
            text: 'Gear teeth from a new supplier wear out within weeks. The drawing says “carburised and hardened, 58–62 HRC, case depth 0.8–1.2 mm”. The incoming hardness check measures 48 HRC at the surface.\n\nPossible causes: the carburising was skipped or too short, the surface lost carbon in the furnace, or the quench was too slow. Actions: quarantine the stock, cut one gear and measure the hardness profile in HV from the surface inward to see the real case depth, and ask the supplier for the furnace records and heat-treatment certificate for that batch.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The drawing says 58 to 62 HRC, we measure 48. At 48 that gear is just soft; it was never going to last. Cut one and check the case depth.”',
      recall: [
        { q: 'A steel shaft is hardened. The drawing has to say how hard it must be. In which scale do you usually write that?',
          options: ['Brinell (HB)', 'Rockwell (HRC)', 'Charpy (J)', 'Vickers (HV)'],
          answer: 'Rockwell (HRC)',
          why: 'Rockwell C presses a diamond cone into the steel, and that can cope with hardened steel. Brinell uses a ball and suits softer steel and cast iron. Vickers is mainly for thin layers. Charpy measures how tough steel is, not how hard.',
        },
        {
          q: 'Steel is made red-hot and cooled down in one go in water or oil (quenching). Then it is heated once more, but less hot: that is called tempering. Why does the plant take that second step?',
          hint: 'Think about how steel behaves straight out of the water. Would you fit a shaft like that?',
          options: [
            'To make it harder still, as it is soft after the cooling',
            'To make it tougher, as it breaks too easily after the cooling',
            'To take the black layer off, so that the paint sticks well',
            'To make it stainless, so that it can stay outdoors',
          ],
          answer: 'To make it tougher, as it breaks too easily after the cooling',
          why: 'The fast cooling makes the steel as hard as glass, and as breakable. With a second, gentler heating you give up some hardness and get toughness back. Without that step a shaft can break at the first blow.',
        },
        {
          q: 'A steel frame has been welded. Then a layer is taken off on a milling machine, and it warps. The welding left stress behind in the steel. What should you have done before the milling?',
          options: [
            'Paint the frame, so that the steel does not expand',
            'Heat the frame gently and let it cool down slowly',
            'Make the frame red-hot and cool it in cold water',
            'Measure the welds to see whether they are hard enough',
          ],
          answer: 'Heat the frame gently and let it cool down slowly',
          why: 'The stresses kept each other in balance. If you take off a layer, that balance is gone and the frame warps. Gentle heating, called stress relieving, lets the steel relax. Fast cooling in water puts new stress in.',
        },
        {
          q: 'The teeth of a steel gear must not wear fast. But the gear also takes blows, and then it must not break. Which treatment fits best?',
          options: [
            'Heating the whole gear and letting it cool very slowly',
            'Making the outer layer hard and keeping the inside tough',
            'Heating the gear gently to get rid of stress from welding',
            'Dipping the gear in a bath of molten zinc against rust',
          ],
          answer: 'Making the outer layer hard and keeping the inside tough',
          why: 'Hard steel wears slowly but is brittle, tough steel absorbs blows but wears. With case hardening you get both: hard where the teeth slide along each other, tough in the core. Cooling slowly makes the whole gear soft.',
        },
        {
          q: 'A tool must become harder. The workshop makes the steel red hot and cools it quickly: hardening. Which statements are true? Select all that apply.',
          kind: 'all',
          options: [
            'Right after cooling the steel is tough: it bends sooner than it breaks',
            'There must be enough carbon in the steel',
            'The part can warp or crack',
            'Steel without carbon becomes the hardest',
            'Without a second, gentle heating it can crack by itself later',
          ],
          answers: [
            'There must be enough carbon in the steel',
            'The part can warp or crack',
            'Without a second, gentle heating it can crack by itself later',
          ],
          why: 'The carbon makes the steel hard, but at once also brittle like glass, and there is much stress in it. That is why tempering follows: heating it mildly, so it becomes tough again. People in the trade call the quick cooling quenching.',
        },
        {
          q: 'According to the drawing a shaft must be hardened. Incoming inspection measures 120 HB, about the same as ordinary structural steel. What do you do?',
          options: [
            'Block it and ask, as the shaft does not seem hardened',
            'Accept it, as the tester reads too low on hardened steel',
            'Accept it, as hardened steel should be around this value',
            'Send it back for tempering, as the shaft is too hard',
          ],
          answer: 'Block it and ask, as the shaft does not seem hardened',
          why: 'Hardening makes steel a few times harder, and there is no sign of that here. Probably the step was skipped or it is the wrong shaft. If you fit it anyway, it wears fast or bends.',
        },
      ],
      practice: [
        {
          q: 'Quenching and tempering makes steel hard first and then tough again. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Heat the steel to roughly 800 to 900 °C',
            'Quench quickly in water or oil',
            'Temper at a lower temperature',
            'Check the hardness',
          ],
          why: 'Only hot steel gets hard from fast cooling, so heating comes first. After that it is so brittle that it can crack; tempering makes it tough again. That also lowers the hardness, so measuring only makes sense at the end.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. A supplier proposes dropping the nitriding step on a set of guide shafts “to save cost and two weeks of lead time”.',
        ask: 'What do you ask?',
        model: 'Why was nitriding specified: wear resistance, fatigue strength, or both? What surface hardness and depth does the drawing ask for, and what would the shafts have without it? Has anyone tested the life of untreated shafts in this application? If they wear faster, what does a field replacement cost compared with the saving? Engineering should approve any change to a heat-treatment spec in writing.',
        rubric: [
          'Asks what function the nitriding serves',
          'Asks for the spec and the effect on hardness, wear and life',
          'Compares the saving with the cost of earlier failures and asks for formal approval',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what hardening and tempering do, and why a heat-treatment note on a drawing matters.',
      terms: [
        {
          term: 'Hardness',
          def: 'Resistance to being dented, measured on the Brinell (HB), Vickers (HV) or Rockwell C (HRC) scale.',
        },
        {
          term: 'Quenching',
          def: 'Cooling hot steel very fast in water, oil or polymer to harden it; leaves it hard but brittle.',
        },
        {
          term: 'Tempering',
          def: 'Reheating quenched steel to 150–650 °C to trade some hardness for toughness.',
        },
        {
          term: 'Annealing',
          def: 'Heating and slowly cooling steel to make it soft and easy to machine or form.',
        },
        {
          term: 'Stress relieving',
          def: 'A gentle heat treatment that removes internal stresses after welding or rough machining.',
        },
        {
          term: 'Case hardening',
          def: 'Hardening only the surface layer: carburising, nitriding or induction hardening.',
        },
      ],
    },
    {
      id: 'eng.mechanics.designation',
      gist: 'A steel name gives the type and the composition or yield strength; all three of type, condition and size must be on the order.',
      title: 'Reading steel names: EN 10027 and material numbers',
      pre: [
        {
          q: 'A drawing calls for the steel S355J2+N. After the plus you read how the plate leaves the steel mill. What does the N mean?',
          options: [
            'Treated with nitrogen, so the surface is hard',
            'Nickel-plated, so the plate does not rust',
            'Normalised: heated and cooled down gently',
            'New grade, to a standard from after 2019',
          ],
          answer: 'Normalised: heated and cooled down gently',
          why: 'Heating and gentle cooling make the structure of the steel fine and even. The plate then behaves predictably in welding and in the cold. Without the +N you may get a plate that was rolled in another way.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Names by use',
          model: { id: 'eng.mechanics.designation.usage', after: 0 },
          teach: [
            'EN 10027-1 sets how European steel names are built. Steels named by use start with a letter: S structural steel, E engineering steel, P for pressure equipment. The number is the minimum yield strength in MPa for the thinnest products: S355, P265.\n\nThe quality grade follows: JR, J0, J2 or K2 for the impact test. After a plus sign comes the delivery condition, how the steel is supplied: +N normalised, +AR as rolled, +QT quenched and tempered.',
          ],
          why: [
            'A name by use says what you do with the steel and which yield strength you get at minimum. The letter gives the purpose, the number the minimum yield strength, and the class and condition say how it is delivered.',
          ],
          simpler: [
            'Think of a postcode: letters and digits together point to a place. A steel name works like that: each letter and each digit says something about the purpose, the strength or the delivery.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'composition',
          title: 'Names by composition',
          teach: [
            'Steels named by chemistry tell you their composition. Unalloyed: C45 is carbon steel with 0.45% carbon. Low-alloyed: 42CrMo4 has 0.42% carbon; the 4 belongs to chromium, divided by a factor of 4: about 1% chromium, plus some molybdenum. The factor is 4 for Cr, Ni, Mn and Si, 10 for Mo, V and Cu, 100 for P, S and N.\n\nHigh-alloyed starts with X: X5CrNi18-10 has 0.05% carbon, 18% chromium, 10% nickel, in plain percent.',
          ],
          why: [
            'Here the name tells what is in the steel. The number before the letters is carbon in hundredths of a percent. The number after the elements is divided by a factor per element: it is not the percentage itself.',
          ],
          simpler: [
            'Think of the ingredients list on a packet. You read what is in it, and often in order from most to least. A steel name by composition is such a list, in letters and digits.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'number',
          title: 'The material number',
          teach: [
            'EN 10027-2 gives every steel a material number: 1.0577 for S355J2, 1.7225 for 42CrMo4, 1.4301 for X5CrNi18-10, which the US calls 304. The number is short, unambiguous and easy to search in a stock system.\n\nAmerican names such as AISI 4140 or 316L are common on the floor. 4140 is close to 42CrMo4, but close is not identical: chemistry ranges and test requirements differ.',
          ],
          why: [
            'Each steel grade gets a short, unambiguous number. That number is easy to search in a stock system, while names differ per standard or supplier. An American name is close but not identical.',
          ],
          simpler: [
            'Think of an ISBN of a book: a number that points to the same book anywhere in the world, even if the title differs. A material number points to a single steel grade in the same way.',
          ],
          ask: ['r5'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium: alloy and temper',
          teach: [
            'Aluminium has its own system: EN AW-6082 is a wrought alloy (AW) of the 6000 series, aluminium with magnesium and silicon. The temper designation after it says how it was treated: O annealed and soft, T6 solution heat treated and artificially aged, the strong condition.\n\nWelding destroys T6 locally: next to the weld the alloy can lose a large part of its strength. The module Welding and joining explains the heat-affected zone.',
          ],
          why: [
            'The series says which element makes the alloy strong, the temper how it was treated. T6 is solution treated and artificially aged, and so strong. The heat of welding breaks that condition locally.',
          ],
          simpler: [
            'Think of an egg: raw or hard-boiled, the same egg in another state. The same alloy is soft when annealed and strong after ageing. The heat of welding makes the strong state weaker again around the weld.',
          ],
          ask: ['r4'],
        },
        {
          id: 'order',
          title: 'Grade, condition and size',
          teach: [
            'Name, number and condition belong together. 42CrMo4 annealed and 42CrMo4+QT are the same steel, but the first is soft for machining and the second has roughly one and a half times the yield strength, or more.\n\nA common failure: an order says only “42CrMo4”, and the stockholder delivers whatever is on the rack. Also, S355 meets 355 MPa only up to 16 mm thick; at 16 to 40 mm the minimum is 345. The sharp question: “Grade, condition and size: are all three on the order?”',
          ],
          why: [
            'The same name can be a soft or a strong material, and the minimum yield strength drops with thicker plate. So grade, condition and size together make the order. If one is missing, the dealer sends what is in stock.',
          ],
          simpler: [
            'Think of ordering curtains: width, length and fabric all belong in the order. Without a width you get what the shop has. For steel, grade, condition and size belong together on the order.',
          ],
          example: {
            kind: 'faded',
            text: 'A drawing for a drive shaft says: “42CrMo4+QT (1.7225), Ø80”. That is 0.42% carbon, about 1% chromium, some molybdenum and quenched and tempered. The standard gives a tensile strength of 900 to 1,100 MPa for it. A steel dealer offers “AISI 4140, annealed, Ø80” from stock, to save cost and lead time. Annealed steel is soft, well below 900 MPa.',
            ask: 'Is this offer an equivalent replacement, and what do you ask the steel dealer?',
            reveal: 'No. The composition is close, but annealed is soft and the shaft is designed for at least 900 MPa. Such a shaft would bend or wear fast.\n\nAsk for 4140 in condition +QT with a certificate, or 42CrMo4+QT itself. Or have the workshop harden and temper it with a certificate. Engineering approves every replacement in writing.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “4140 annealed is not 42CrMo4 QT. Same family, a lot weaker. Send it to the heat treater or don’t use it.”',
      recall: [
        {
          q: 'In the steel name 34CrNiMo6 the 6 belongs to the chromium (Cr). To avoid decimals, the percentage of chromium was multiplied by 4 for this. So about how much chromium does it contain?',
          options: ['About 6%', 'About 1.5%', 'About 0.6%', 'About 24%'],
          answer: 'About 1.5%',
          why: '6 divided by 4 is 1.5. If you read the 6 as a percentage, you think of a very different and much more expensive steel. Stainless steel has more than 10% chromium; this steel has far too little for that and can simply rust.',
        },
        {
          q: 'You check whether a bracket of S355 steel is strong enough. The plate is 30 mm thick. For that you need the yield strength: the stress above which the steel stays bent. Which value do you take?',
          options: [
            '355 MPa, because that number is in the name',
            'Well above 355 MPa, because thicker plate is stronger',
            '345 MPa, from the table for 16 to 40 mm thick',
            '235 MPa, because with the weakest steel you are safe',
          ],
          answer: '345 MPa, from the table for 16 to 40 mm thick',
          why: 'The number in the name applies to the thinnest products. For 16 to 40 mm thickness the standard gives a minimum of 345 MPa. That is what you use for the bracket.',
        },
        {
          q: 'The certificate of a shaft says 42CrMo4+QT. After the plus you read what was done to the steel. What does QT mean?',
          options: [
            'Hardened, and then tempered',
            'Quality tested by another firm',
            'Quick turning, easy to machine',
            'Quarter-hard, as in aluminium',
          ],
          answer: 'Hardened, and then tempered',
          why: 'The letters come from quenched and tempered: cooled fast and then heated again moderately. The first makes steel hard but brittle, the second makes it tough again. That way a shaft can carry heavy loads without breaking suddenly.',
        },
        {
          q: 'A drawing for a pump specifies X2CrNiMo17-12-2. What does that steel name tell you?',
          options: [
            'A low-alloy steel with 2% carbon, 17% nickel and some chromium',
            'A tool steel for cutting, hardened to 17 HRC',
            'An aluminium alloy of the 2000 series',
            'A stainless steel: 17% chromium, 12% nickel, 2% molybdenum',
          ],
          answer: 'A stainless steel: 17% chromium, 12% nickel, 2% molybdenum',
          why: 'X marks a high-alloyed steel with plain percentages; the 2 at the start is 0.02% carbon. It is 1.4404, known as 316L. Stainless bolts show the family too: A4 is the 316 side, with molybdenum, A2 the 304 side.',
        },
        {
          q: 'A welded frame of aluminium EN AW-6082-T6 has bent, right beside a weld. The name says which aluminium it is and how it was treated. What is true? Select all that apply.',
          kind: 'all',
          options: [
            'T6 is the soft version, so bending was to be expected',
            'The first 6 says it contains magnesium and silicon',
            'AW means cast, and cast aluminium bends easily',
            'T6 is the strong version, thanks to a heat treatment',
            'The heat of welding made the aluminium weaker there',
          ],
          answers: [
            'The first 6 says it contains magnesium and silicon',
            'T6 is the strong version, thanks to a heat treatment',
            'The heat of welding made the aluminium weaker there',
          ],
          why: 'T6 gets its strength from a careful heat treatment. Welding undoes that beside the weld. So do not put a weld where the stress is highest. The soft version is called O. The W is for wrought: rolled or extruded, not cast.',
        },
        {
          q: 'A buyer searches the stock system for steel 42CrMo4 and finds nothing. A supplier uses another name for it. Why might material number 1.7225 find it after all?',
          options: [
            'Suppliers use the same number for this steel',
            'The number also gives the condition and the size',
            'The number is a price code of the steel trade',
            'The number states the strength, not the name',
          ],
          answer: 'Suppliers use the same number for this steel',
          why: 'EN 10027-2 gives each steel one short number, while names differ per standard or supplier. The delivery condition, the size and the strength are not in it. So he has to ask for those separately.',
        },
      ],
      practice: [
        {
          q: 'The name of a steel grade often starts with a letter. It comes from a word: structural, engineering or pressure. What do you use each steel for?',
          kind: 'match',
          pairs: [
            ['S, such as S355', 'Halls, frames and bridges'],
            ['E, such as E335', 'Shafts and other machine parts'],
            ['P, such as P355', 'Boilers and pressure vessels'],
          ],
          why: 'The number is the strength: the lowest yield strength in MPa. That is about the same here, but the letter tells you what else the steel was tested for. So you do not take S steel for a pressure vessel, even if it is just as strong.',
        },
      ],
      situation: {
        scene: 'At a machine builder’s goods-in, you see bars labelled only “42CrMo4” being booked into stock for drive shafts. The drawing says 42CrMo4+QT. The receiving clerk says, “It’s the right steel.”',
        ask: 'What do you ask?',
        model: 'Which delivery condition did we receive: QT or annealed? The name is the same, but the QT bar has roughly one and a half times the yield strength or more. Does the certificate show the condition and tensile values for this size? Does the purchase order state grade, condition and size, and does goods-in check all three? If the condition is missing, these bars should be held until it’s clear, before they become shafts.',
        rubric: [
          'Notices that the delivery condition is missing',
          'Explains that the condition changes the strength a lot',
          'Asks for order and goods-in checks on grade, condition and size',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds how to read a steel name like S355J2+N or 42CrMo4+QT.',
      terms: [
        {
          term: 'EN 10027',
          def: 'The European standard for steel names (part 1) and material numbers (part 2).',
        },
        {
          term: 'Quality grade',
          def: 'The letters after a structural steel’s yield number, such as JR or J2, that set the impact test.',
        },
        {
          term: 'Delivery condition',
          def: 'How the steel is supplied, after a plus sign: +N normalised, +AR as rolled, +QT quenched and tempered.',
        },
        {
          term: 'Material number',
          def: 'The EN 10027-2 number of a steel, such as 1.7225 for 42CrMo4.',
        },
        {
          term: 'Temper designation',
          def: 'The letters after an aluminium alloy, such as O or T6, that say how it was treated.',
        },
      ],
    },
    {
      id: 'eng.mechanics.selection',
      gist: 'Material choice weighs function, process, supply and cost per part; a substitution is a design change, because equivalent from another standard is rarely identical.',
      title: 'Choosing and substituting materials',
      pre: [
        {
          lintOk: '"The price per kg decides" is exactly the reasoning the question puts to the test.', q: 'Aluminium costs a few times as much per kilo as ordinary steel. A part has to be milled from a block. Can it still come out cheaper in aluminium?',
          options: [
            'Yes, as you need fewer kilos and it mills faster',
            'No, as the price per kilo decides what a part costs',
            'No, as it gets thicker and so even heavier than steel',
            'Yes, but only if you count the fuel that you save',
          ],
          answer: 'Yes, as you need fewer kilos and it mills faster',
          why: 'You pay for the part, not for a kilo. Aluminium weighs a third of steel, so fewer kilos go into it. It can also be milled much faster, and machine time is often the biggest cost. So even slightly thicker it can be cheaper.',
        },
      ],
      parts: [
        {
          id: 'function',
          title: 'Choosing by function and cost',
          model: { id: 'eng.mechanics.selection.function', after: 0 },
          teach: [
            'Material choice starts from the function: strength, stiffness, wear, corrosion, temperature, weight. Then the process: can it be machined, welded, formed and heat treated in your shop? Then supply: standard sizes, lead time, more than one source. Then cost per part, not per kg.\n\nMichael Ashby’s method, from his book on materials selection, ranks materials on such combinations, for example strength per kg or stiffness per euro.',
          ],
          why: [
            'The price per kilo says little about the price per part. A lighter material or one that machines faster can make the part cheaper, even if the kilo costs more. Function and process come before price.',
          ],
          simpler: [
            'Think of getting a pizza: the pizza itself is cheap, but the delivery counts. You look at the total price per pizza, not at the price of the dough. With material you look at the price per part in the same way.',
          ],
          example: {
            kind: 'faded',
            text: 'A machined bracket is made of S355: 2.4 kg, steel at € 1.50 per kg, machining 12 minutes at a machine hourly rate of € 80. That is € 3.60 material plus € 16.00 machining: € 19.60 per piece. The proposal: the same shape in aluminium EN AW-6082-T6. It weighs 0.83 kg at € 5.00 per kg, € 4.15, and machines in 6 minutes for € 8.00. Together € 12.15 per piece.',
            ask: 'Is the switch a good idea, and what must you check before you make it?',
            reveal: 'Aluminium is € 7.45 per piece cheaper. But with the same shape it is a third as stiff, has no fatigue limit and must be isolated from stainless bolts.\n\nCheck deflection, the load cycles and corrosion, and approve it as a design change. Only then is the saving real.',
          },
          ask: ['r0'],
        },
        {
          id: 'stiffness',
          title: 'Stiffness per kilo',
          teach: [
            'Specific stiffness, E divided by density, is almost the same for steel, aluminium and titanium: about 26 GPa per 1,000 kg/m³. So for a rod in tension, aluminium gives no weight gain at equal stiffness.\n\nIn bending, it does: stiffness grows with thickness cubed, so an aluminium plate about 44% thicker matches steel at about half the weight. Shape and load case decide, not the material alone.',
          ],
          why: [
            'Steel, aluminium and titanium have almost the same stiffness per kilo. In tension aluminium gives no gain. In bending the thickness counts to the third power: a slightly thicker aluminium plate is as stiff and still lighter.',
          ],
          simpler: [
            'Think of a bamboo cane: hollow, light and still firm. The shape does the work. A slightly thicker aluminium plate can match steel in bending in the same way, while a tension bar gives no gain.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'machining',
          title: 'Machinability and weldability',
          teach: [
            'Machinability is how easily a material cuts: tool life, speed, chips. Free-cutting steels with added sulphur, such as 11SMnPb30, cut fast but weld poorly. 303 stainless machines better than 304, but resists corrosion worse and is not meant for welding.\n\nWeldability is how easily a steel welds without cracking; it falls with carbon and alloy content. The module Welding and joining explains the carbon equivalent that engineers use for it.',
          ],
          why: [
            'Additions that make cutting easier, like sulphur, also make the material weaker for welding and corrosion. More carbon and alloy make steel harder and more prone to cracks when welded.',
          ],
          simpler: [
            'Think of a lawn mower in short dry grass and in thick wet grass. In the dry grass it glides along, in the wet grass it struggles. What helps the cutting can make the material weaker: sulphur in steel cuts nicely but welds badly.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'swap',
          title: 'Replacing a material',
          teach: [
            'Material substitution, swapping one material for another in an existing part, is a favourite of cost-down projects. Check all functions, not just strength: stiffness, fatigue, corrosion, temperature, wear, and the downstream processes such as heat treatment, welding procedure and coating.\n\nAn equivalent grade from another standard, such as AISI 4140 for 42CrMo4, is close but rarely identical. Treat every substitution as a design change.',
          ],
          why: [
            'Another material changes more than the strength. The behaviour in stiffness, fatigue, corrosion, temperature and wear changes too, and so do the processes after it. A table that says two grades are equivalent does not check that.',
          ],
          simpler: [
            'Think of replacing cream with milk in a cookbook: it looks the same, but the sauce gets thinner and the taste changes. With steel you replace more than just the name in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'Approval and recording',
          teach: [
            'In automotive and other regulated sectors the customer must approve a material change, often through a new PPAP (production part approval process) submission; the module Quality basics explains PPAP. Elsewhere it goes through engineering change control, with a test where a property is critical.\n\nExperts argue about how much testing is enough. A sound minimum: compare the data sheets per function, run the critical test, and document the decision. The sharp question: “Which functions did we check, and who signed off?”',
          ],
          why: [
            'A change must be checked by whoever carries the consequences. With a regulated customer that goes through approval, elsewhere through engineering change control. You record the decision so the reasoning can be followed later.',
          ],
          simpler: [
            'Think of a renovation for which you ask the council for permission. The drawing goes along, then the signature. For a material change, have the customer or engineering agree before you start in the same way.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Cheaper per part, sure. Now show me the deflection and the fatigue check before it goes on the machine.”',
      recall: [
        {
          q: 'A plastic guide strip costs €2.50 per piece, the present stainless one €9.00. The strip carries a constant load all day in a warm washdown zone. What do you find out first about the plastic strip?',
          options: [
            'Whether the saving per piece pays back the trial',
            'Whether it keeps its shape under that load and heat',
            'Whether it is as strong as stainless at room temperature',
            'Whether a second supplier can deliver the strip',
          ],
          answer: 'Whether it keeps its shape under that load and heat',
          why: 'Plastic can slowly deform under a constant load, and heat speeds that up. If the strip cannot do its job, the low price is an expensive mistake. Saving and supply only count after that. A strength figure at room temperature says too little about a warm zone.',
        },
        {
          q: 'A steel plate is remade in aluminium: a third of the weight, but also a third as stiff. It may not bend further than now. Twice as thick makes a plate eight times as stiff. What do you get?',
          options: [
            'A plate that is somewhat thicker, and about half as heavy',
            'A plate that is three times as thick, and about as heavy',
            'A plate that is just as thick, and about a third as heavy',
            'A plate that is over twice as thick, and slightly lighter',
          ],
          answer: 'A plate that is somewhat thicker, and about half as heavy',
          why: 'The plate has to become three times as stiff. Twice as thick is more than enough, so about one and a half times will do. At equal thickness aluminium weighs a third, so the plate then weighs about half. For a bar that you pull on, thickness helps less: that one ends up just as heavy.',
        },
        {
          q: 'For a machine that is washed down wet every day you make parts of stainless steel 316. They are welded to the frame. Someone suggests grade 303, because it is faster to machine (cut into shape). What do you answer?',
          options: [
            'Yes, if the welder has experience with stainless steel',
            'Yes, because 303 is stainless too, and you finish sooner',
            'No, because 303 is too soft for a frame',
            'No, because 303 rusts sooner and welds poorly',
          ],
          answer: 'No, because 303 rusts sooner and welds poorly',
          why: '303 contains extra sulphur. That makes it easy to cut, but it also rusts sooner and welds poorly, even for an experienced welder. What you gain in machining you soon lose again. For a dry part that is not welded, 303 can be a good choice.',
        },
        {
          q: 'A shaft runs day and night and must not break. Purchasing finds a cheaper steel grade from another country in a table, which is called “equivalent”. What has to happen before the shaft is made of that steel?',
          options: [
            'The supplier provides a certificate, and an engineer files it',
            'Production makes a trial series of the shaft and measures the sizes',
            'An engineer compares the properties, has tests done and signs off',
            'Inspection measures the hardness of both and releases the shaft',
          ],
          answer: 'An engineer compares the properties, has tests done and signs off',
          why: 'Equivalent means that it is similar. Toughness, composition or the thickness for which the strength holds can differ, and you may only notice when the shaft breaks after a year. A certificate, good sizes and the right hardness are needed, but do not prove that the grade suits this shaft.',
        },
        {
          q: 'You make parts for a customer in aviation. You want to start making a part from another steel grade. Which steps belong to that? Select all that apply.',
          kind: 'all',
          options: [
            'Following the table of equivalent grades without checking',
            'Comparing the properties that the part needs',
            'Sending the customer a message once the first batch has left',
            'Having the most important property tested in a trial',
            'Recording what was decided and who signs for it',
          ],
          answers: [
            'Comparing the properties that the part needs',
            'Having the most important property tested in a trial',
            'Recording what was decided and who signs for it',
          ],
          why: 'A table says that two grades are alike, not that they do the same in your part. That is why you compare and test. The customer must agree beforehand: if he hears it later, he can refuse the whole batch.',
        },
        {
          q: 'A steel tension bar has to become lighter. Aluminium is a third of the weight, but also a third as stiff. The bar may not stretch further than now. What does aluminium bring here?',
          options: [
            'It gets three times as light, as the size stays the same',
            'It gets lighter still, as aluminium may be thinner',
            'It gets half as heavy, as a little thicker is enough',
            'Little, as it needs three times as much material',
          ],
          answer: 'Little, as it needs three times as much material',
          why: 'In tension the one thing that counts is how much material there is. A third of the stiffness needs three times as much, and then it weighs the same again. A plate or beam that bends is different: there extra thickness helps much more.',
        },
      ],
      practice: [
        {
          q: 'You help choose what a part is made of, one that has to be machined and maybe welded. What goes with each?',
          kind: 'match',
          pairs: [
            ['Free-cutting steel 11SMnPb30', 'Cuts fast, welds badly'],
            ['Stainless 303', 'Machines better than 304, less corrosion resistant'],
            ['Steel with much carbon', 'Harder to weld'],
          ],
          why: 'Sulphur and lead make the chip break easily, so you can machine faster. But sulphur makes a weld prone to cracks, and stainless steel rusts sooner because of it. A lot of carbon makes the steel next to a weld hard and brittle.',
        },
      ],
      situation: {
        scene: 'In a cost-down workshop at an automotive supplier, the team proposes to replace a 42CrMo4 shaft by C45, “because the stresses are low anyway”. The saving is €0.80 per part on 200,000 parts a year.',
        ask: 'What do you ask before it goes into the plan?',
        model: 'The saving is €160,000 a year, worth looking at. Which functions does the shaft have: static strength, fatigue at the shoulder, wear at the bearing seat, and the response to hardening? C45 hardens less deeply than 42CrMo4, so a larger shaft may come out softer inside. Who checked the fatigue, and on which loads? And because it’s automotive, the customer has to approve a material change, often with a new PPAP; how long does that take, and does it eat the saving?',
        rubric: [
          'Computes the saving and takes it seriously',
          'Asks about all functions, including fatigue and hardenability',
          'Raises customer approval and its lead time and cost',
        ],
      },
      sayIt: 'Explain to a cost-down team in 60 seconds what you must check before swapping a material.',
      terms: [
        {
          term: 'Specific stiffness',
          def: 'E divided by density; about the same for steel, aluminium and titanium.',
        },
        {
          term: 'Machinability',
          def: 'How easily a material cuts: tool life, speed and chip form.',
        },
        {
          term: 'Weldability',
          def: 'How easily a material welds without cracking; it falls with carbon and alloy content.',
        },
        {
          term: 'Material substitution',
          def: 'Swapping one material for another in an existing part; treated as a design change.',
        },
        {
          term: 'Equivalent grade',
          def: 'A grade from another standard with similar properties, such as AISI 4140 for 42CrMo4; close but rarely identical.',
        },
        {
          term: 'PPAP',
          def: 'Production part approval process: the automotive procedure to get customer approval for a new or changed part.',
        },
      ],
    },
  ],
};
