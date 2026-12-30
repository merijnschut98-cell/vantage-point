// eng.joining (EN): Welding and joining: MIG/MAG and TIG, spot welding, weld defects, inspection, bolting, bonding and riveting.
export default {
  lessons: [
    {
      id: 'eng.joining.arc',
      gist: 'Arc welding melts the edges with an electric arc; MIG/MAG is fast, TIG slower but clean and precise, and shielding gas keeps the air away.',
      film: 'eng.joining.arc',
      figure: 'eng.joining.mig',
      title: 'MIG/MAG and TIG welding',
      pre: [
        {
          lintOk: 'AC and DC is a real difference between welding processes, so it tempts; between MIG and MAG it is the gas.',
          q: 'Welding with a wire that is fed automatically is sometimes called MIG and sometimes MAG. The machine and the wire are about the same. The G stands for gas. How do the two differ?',
          options: [
            'In how thick the wire in the torch is',
            'In who welds: a person or a robot',
            'In the gas that protects the weld',
            'In the current: AC or DC',
          ],
          answer: 'In the gas that protects the weld',
          why: 'The I is for inert: that gas, such as argon, does nothing with the weld pool itself. You need that for aluminium. The A is for active: a little CO₂ makes the arc calmer and is good for steel.',
        },
      ],
      parts: [
        {
          id: 'arc',
          title: 'The arc and the weld pool',
          teach: [
            'Arc welding joins two metal parts by melting their edges together. The heat comes from an electric arc: a continuous spark between the electrode (the live wire or rod) and the part, at about 20 to 35 volts and 100 to 400 amps. A kettle draws about 10 amps.\n\nThe molten metal forms a small glowing puddle, the weld pool, that freezes into the weld. Extra metal, the filler, is melted in to fill the joint; the parts themselves are the base metal.',
          ],
          why: [
            'The arc is a current jumping through the air that gets hot enough to melt steel. The molten metal of the edges and of the wire runs together and freezes into one piece.',
          ],
          simpler: [
            'Press ice cubes together side by side and warm the join. The ice melts, runs together and freezes as one block. A weld works the same way: the edges turn liquid, the pool flows together and as it freezes everything holds.',
          ],
          ask: ['r4'],
        },
        {
          id: 'gas',
          title: 'Shielding gas keeps the air out',
          teach: [
            'Air must stay away from the weld pool: oxygen and nitrogen leave gas bubbles (porosity) and make the weld brittle. So a shielding gas flows out of the torch, the welding gun, around the pool, usually 12 to 18 litres a minute.\n\nOn the floor you can hear it: a good MAG arc crackles steadily, like bacon frying. A popping arc with a lot of spatter (drops of metal flying off) points to wrong settings or missing gas.',
          ],
          why: [
            'Liquid steel soaks up oxygen and nitrogen from the air. They form gas bubbles and brittle spots in the weld, so a stream of gas has to seal the pool until it has frozen.',
          ],
          simpler: [
            'Above a shop door there is sometimes an air curtain: a jet of air that holds the outside air back. The shielding gas does that around the weld pool. While the jet holds, no air gets in, and when it breaks, everything pushes through.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'migmag',
          title: 'MIG and MAG with wire',
          teach: [
            'MIG/MAG: a reel of wire, 0.8 to 1.2 mm thick, is pushed continuously through the torch; the wire is both electrode and filler. MAG (metal active gas) is for steel: argon plus 8 to 20% CO₂, often 82% argon and 18% CO₂. The CO₂ is active: it reacts in the arc and gives deeper, steadier melting.\n\nMIG (metal inert gas) uses pure argon, which reacts with nothing, for aluminium. MIG/MAG is fast and easy to automate: robot cells for car parts, frames and trailers.',
          ],
          why: [
            'The wire is fed continuously, carries the current and melts as filler into the pool. Active gas such as CO₂ reacts in the arc and gives deep penetration in steel, while inert argon reacts with nothing and suits aluminium.',
          ],
          simpler: [
            'A sewing machine keeps pulling new thread off the spool, and the same machine works with any kind of thread. A MIG/MAG machine feeds its wire the same way, and the gas decides how the arc behaves.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tig',
          title: 'TIG with tungsten and a rod',
          teach: [
            'TIG: a pointed electrode of tungsten, a metal that only melts at about 3,400 °C, so it stays solid; a separate filler rod the welder dips in by hand, and pure argon. The welder sets the heat with a foot pedal. It is slower, often three to five times, but clean and precise.\n\nTIG is used for stainless steel pipe in food and pharma, thin sheet, aluminium, and the root pass: the first layer at the bottom of a pipe weld. A good TIG welder is scarce and well paid.',
          ],
          why: [
            'The tungsten electrode does not melt off, so the arc only supplies heat. The welder adds metal by hand with a rod and steers the heat with a pedal: slow, but every detail is under control.',
          ],
          simpler: [
            'A painter with a fine brush works more slowly than with a roller, but the edge comes out sharp and tidy. TIG is that brush: you work slowly with your hands and a foot pedal, and in return get a clean, precise weld.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'Heat per millimetre of weld',
          teach: [
            'Arc energy is the heat put in per millimetre of weld, in kJ/mm (kilojoules per mm): volts × amps × 60 / (travel speed × 1,000); travel speed is how fast the torch moves, in mm per minute. Heat input is arc energy times the share of heat that reaches the part: 0.8 for MAG, 0.6 for TIG.\n\nToo much heat warps the part and widens the HAZ, the heat-affected zone: steel beside the weld that got hot and weakened. Too little and the weld does not melt in.',
          ],
          why: [
            'The arc delivers the same heat every second. If the torch moves slower, that heat sinks into a shorter stretch of seam and the steel there gets hotter and is heated over a wider strip.',
          ],
          simpler: [
            'Move an iron slowly over a shirt and the cloth gets hot, and if it stays too long it scorches. Move it too fast and nothing happens. A weld needs just enough heat: too much warps, too little does not fuse.',
          ],
          ask: ['r0'],
        },
        {
          id: 'robot',
          title: 'Porous welds in the robot cell',
          film: true,
          example: {
            kind: 'worked',
            text: 'A robot MAG-welds a bracket at 24 V, 220 A and a travel speed of 400 mm per minute. Arc energy = 24 × 220 × 60 / (400 × 1,000) = 0.79 kJ/mm. Times the MAG efficiency of 0.8 gives a heat input of 0.63 kJ/mm, inside the 0.5 to 0.9 kJ/mm that the welding procedure (the written recipe for this weld) allows.\n\nOn Tuesday the gas hose gets kinked behind the robot and the gas flow drops from 15 to 5 litres a minute. Within an hour the welds are full of pores (gas bubbles).\n\nThe fix: a gas flow sensor that stops the robot when the flow falls below 10 litres a minute.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “That’s porosity, gas bubbles, all along the seam. Check the gas first: the flow, the nozzle (the copper cup that steers the gas), a draught from the door. Nine times out of ten it’s the gas.”',
      recall: [
        {
          q: 'A steel plate has warped after welding and the zone next to the weld is wide. What is the most likely cause?',
          options: [
            'The shielding gas was inert instead of active',
            'The wire was too thin for the torch',
            'Too much heat went in per millimetre of weld',
            'The weld froze too quickly',
          ],
          answer: 'Too much heat went in per millimetre of weld',
          why: 'The more heat goes in per millimetre, the wider the strip of steel that gets hot. As it cools, that whole strip shrinks and pulls the plate crooked. Welding faster or with less current keeps the strip narrow.',
        },
        {
          q: 'A dairy has a stainless steel milk pipe welded. There must be no spatter on the inside, because milk stays behind there. Which way of welding do you choose?',
          options: ['MAG: the wire feeds itself and it goes fast', 'TIG: slow, with a separate filler rod in the hand', 'Spot welding: two sheets joined at one spot', 'Flux-cored wire: with a powder that protects the weld'],
          answer: 'TIG: slow, with a separate filler rod in the hand',
          why: 'With TIG the welder controls the heat and the filler rod separately. That takes time, but it does not spatter and the inside becomes smooth. So bacteria find no place to grow. MAG and flux-cored wire are faster, but give spatter. Spot welding is for sheets, not for a tight pipe.',
        },
        {
          q: 'While a welder works, gas flows out of the torch around the arc. What is the main job of that gas?',
          hint: 'The pool is liquid and glowing hot. What might it need protecting from?',
          options: [
            'Cooling the torch',
            'Adding filler metal to the weld pool',
            'Cleaning the part before welding',
            'Keeping air away from the weld pool',
          ],
          answer: 'Keeping air away from the weld pool',
          why: 'Liquid metal easily takes up oxygen and nitrogen from the air. Then gas bubbles form in the weld and it turns brittle. The gas pushes the air away until the metal has frozen.',
        },
        {
          q: 'You weld aluminium with a wire and a shielding gas. Liquid aluminium reacts very fast with oxygen, which leaves hard skins in the weld. Which gas do you choose?',
          options: ['Argon', 'Pure CO₂', 'Argon with 18% CO₂', 'Oxygen'],
          answer: 'Argon',
          why: 'Argon does not react with anything and keeps the air away. CO₂ contains oxygen too, and it is released in the heat of the arc. In steel a little of it does no harm, in aluminium it does. Welding with an inert gas is called MIG.',
        },
        {
          q: 'You stand next to a welder with a welding helmet on. He names four things he works with. What is each one?',
          kind: 'match',
          pairs: [
            ['Electrode', 'The wire or rod the current runs through'],
            ['Weld pool', 'The small puddle of molten metal that freezes into the weld'],
            ['Filler metal', 'Extra metal that fills the seam'],
            ['Base metal', 'The parts you are joining'],
          ],
          why: 'The current runs through the electrode and makes an arc. It melts the edge of the parts and the filler together into the weld pool. Once that freezes, you have a weld. In MAG the wire is electrode and filler at the same time.',
        },
        {
          q: 'A manual welder is MAG welding in an open hall. As soon as the big door is open the arc pops and there are gas bubbles in the weld. What is the most likely cause?',
          options: [
            'The wire is too thick for the machine',
            'A draught blows the shielding gas off',
            'The welder is moving too slowly',
            'The tungsten electrode is worn',
          ],
          answer: 'A draught blows the shielding gas off',
          why: 'A draught pushes the shielding gas away, so air reaches the weld pool. Oxygen and nitrogen leave gas bubbles and make the arc pop.',
        },
      ],
      practice: [
        {
          q: 'In MAG welding the torch blows gas over the weld, so that no air reaches the liquid steel. Which things tell you there is too little gas? Select all that apply.',
          kind: 'all',
          options: [
            'The welding bangs and spatters',
            'There are gas bubbles in the weld',
            'The welding crackles evenly, like bacon in a pan',
            'The weld breaks easily, because air got into the steel',
            'The welding gives a smooth seam of even width',
          ],
          answers: [
            'The welding bangs and spatters',
            'There are gas bubbles in the weld',
            'The weld breaks easily, because air got into the steel',
          ],
          why: 'Without gas, air reaches the liquid steel. It freezes in as bubbles and makes the weld brittle, and the arc becomes restless. An even sound and a smooth, evenly wide weld go with a good setting instead.',
        },
      ],
      situation: {
        scene: 'You’re at a trailer manufacturer. Since November, porosity (gas bubbles in the weld) in the manual MAG welds has doubled. The welding supervisor blames a new batch of wire.',
        ask: 'What do you ask before the wire supplier gets the blame?',
        model: 'Where do the porous welds come from: which welding booths, near which doors? In winter the doors open for forklifts and a draught blows the gas away. What gas flow is set, and when were the nozzles last cleaned of spatter? And does the steel come in cold and wet from outside storage? If the porosity follows the location and not the wire batch, it isn’t the wire.',
        rubric: [
          'Asks where the defects occur, looking for draughts',
          'Asks about gas flow and nozzle condition',
          'Considers moisture on cold material before blaming the wire',
        ],
      },
      sayIt: 'Explain to a project manager in 60 seconds the difference between MIG/MAG and TIG and where each is used.',
      terms: [
        {
          term: 'MIG/MAG',
          def: 'Arc welding with a wire that is fed continuously and is also the filler; inert gas (MIG, for aluminium) or active gas (MAG, for steel).',
        },
        {
          term: 'TIG',
          def: 'Arc welding with a tungsten electrode that does not melt and a separate filler rod, fed by hand.',
        },
        {
          term: 'Weld pool',
          def: 'The small puddle of molten metal under the arc that freezes into the weld.',
        },
        {
          term: 'Shielding gas',
          def: 'Gas that flows from the torch and keeps air away from the weld pool.',
        },
        {
          term: 'Arc energy',
          def: 'Heat put in per mm of weld: volts × amps × 60 / (travel speed × 1,000), in kJ/mm.',
        },
        {
          term: 'HAZ',
          def: 'Heat-affected zone: the metal next to the weld that got hot and changed, often weaker or more brittle.',
        },
      ],
    },
    {
      id: 'eng.joining.weldparams',
      gist: 'Travel speed is the strongest knob: halve it at the same volts and amps and the heat input doubles.',
      figure: 'eng.joining.mig',
      title: 'Weld parameters: wire, voltage and speed',
      pre: [
        {
          q: 'In MAG welding a wire melts in the arc. A welder lets that wire feed faster. The machine makes sure it still melts away. What mainly rises for that?',
          hint: 'More wire per minute all has to melt too. Where does the heat for that come from?',
          options: ['The current, in amps', 'The amount of gas, in litres', 'The speed of the torch', 'The thickness of the wire'],
          answer: 'The current, in amps',
          why: 'More wire per minute needs more heat to melt, and the machine supplies it with more current. It keeps the voltage steady. So if you want more or fewer amps in MAG, you turn the wire speed.',
        },
      ],
      parts: [
        {
          id: 'knobs',
          title: 'The four knobs of MAG',
          teach: [
            'A MAG welder has four knobs: the wire feed speed (metres of wire per minute into the torch), the voltage, the travel speed and the stick-out: the wire between the contact tip, the copper tube that feeds it current, and the arc, about 10 to 20 mm.\n\nThe power source holds the voltage constant, and the current follows the wire feed: more wire per minute draws more amps. Welders say “turn the wire up” for more current. Voltage sets the arc length: higher is longer and wider.',
          ],
          why: [
            'The power source holds the voltage and lets the current follow the wire. More wire per minute draws more current, and the voltage decides how long and wide the arc sits.',
          ],
          simpler: [
            'A tap on fixed pressure gives more water the further you open it. The wire speed is that tap for the current: more wire per minute, more current. The voltage is the pressure that decides how the jet runs.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'transfer',
          title: 'How the metal transfers',
          teach: [
            'The way metal moves from wire to pool is the metal transfer. At low settings you get a short arc: the wire dips into the pool tens of times a second. Little heat, so it suits thin sheet and welding in position, up a wall or overhead.\n\nAt high current with an argon-rich gas you get a spray arc: a fine stream of droplets, deep penetration and a lot of weld metal, but only flat or horizontal. Modern machines also offer a pulsed arc, switching between high and low.',
          ],
          why: [
            'At a low setting the wire touches the pool and the current keeps popping the tip free, with little heat. At high current and argon-rich gas the arc is so hot that a fine droplet stream breaks off.',
          ],
          simpler: [
            'Let honey drip off a spoon and it falls in single, slow drops. Tilt the spoon further and it runs as a steady thread. The short arc is the dripping, calm and gentle; the spray arc is the thread, steady and deep.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'speed',
          title: 'Travel speed and heat input',
          teach: [
            'Heat input is the arc energy, the heat per mm of weld, times the efficiency of the process: 0.8 for MAG, 0.6 for TIG, per EN 1011-1. Travel speed is the strongest lever: halve the speed at the same volts and amps and the heat input doubles.\n\nThe welding procedure gives a range, and the welding coordinator, who answers for welding quality, checks it with a meter or in the robot log. Measure the voltage close to the arc: long cables lose some.',
          ],
          why: [
            'Heat input is heat per millimetre of seam: the same arc heat over less seam is more heat per millimetre. The efficiency allows for arc heat that never enters the workpiece.',
          ],
          simpler: [
            'A hair dryer you move slowly along a wet wall dries each spot thoroughly. Move fast and plenty stays wet. Travel speed works the same way: the slower the torch, the more heat on each bit of seam.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'deposit',
          title: 'How much weld metal per hour',
          teach: [
            'The deposition rate is how many kilos of weld metal are added per hour. It depends on three things: how thick the wire is, how many metres of wire per minute enter the torch and how heavy the metal is. With solid wire a few percent is lost as spatter.\n\nThis figure is what the production manager pays for: it decides how long a metre of weld takes. A bigger weld needs more kilos, so more time and more heat.',
          ],
          why: [
            'What the wire contributes is its cross-section times the length that enters per minute, which is volume. Volume times density gives weight, minus the spatter that never reaches the weld.',
          ],
          simpler: [
            'With a glue gun more glue comes out the harder you squeeze, and a wider nozzle gives a thicker line. Wire thickness and wire speed decide in the same way how much weld metal is added per hour, and so how long a seam takes.',
          ],
          example: {
            kind: 'worked',
            text: 'A robot welds a fillet weld with a throat of 5 mm (a5) using 1.2 mm wire at a wire speed of 10 m per minute. That is about 5 kg of weld metal per hour, after spatter loss. An a5 fillet weld needs about 196 grams of weld metal per metre, so the robot reaches a travel speed of about 420 mm per minute.\n\nThe robot log shows 29 V and 300 A. That gives a heat input of about 1.0 kJ/mm. If the production manager raised the travel speed without raising the wire speed, the same amount of metal would spread over more length and the weld would get smaller.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What welders say: “It’s on ten metres of wire and twenty-nine volts, nice spray arc. If you want to weld faster, the wire has to go up, or your fillet comes out too small.”',
      recall: [
        {
          q: 'A shop switches from 1.0 mm to 1.2 mm wire on the same machine, at the same wire feed speed. What happens to the weld metal deposited per hour?',
          options: [
            'It stays the same, because the wire speed is the same',
            'It depends on the travel speed, not on the wire',
            'It falls, because the arc has to melt a thicker wire',
            'It rises, because thicker wire holds more metal per metre',
          ],
          answer: 'It rises, because thicker wire holds more metal per metre',
          why: 'A thicker wire has a bigger cross-section, so every metre of it holds more metal. At the same wire speed, more metal reaches the pool every minute.',
        },
        {
          q: 'The arc of a MAG welder burns in the open air above the plate. From voltage, current and travel speed you know how much energy the arc gives. How much of that ends up as heat in the workpiece?',
          hint: 'Picture the open arc above the plate. Where can the heat go?',
          options: [
            'The full arc energy, because the heat goes into the workpiece',
            'More than that, because the wire brings extra heat',
            'Less than that: about 80 percent of the arc energy',
            'As much as with TIG, because the process makes no difference',
          ],
          answer: 'Less than that: about 80 percent of the arc energy',
          why: 'Part of the heat is lost to the air. For MAG, the standard EN 1011-1 therefore uses 80 percent of the arc energy. With TIG even more is lost: there it is 60 percent.',
        },
        {
          q: 'A welder moves along the seam half as fast: from 400 to 200 mm per minute. The current and the voltage stay the same. What happens to the heat each millimetre of weld gets?',
          options: ['It halves', 'It stays the same', 'It doubles', 'It goes up four times'],
          answer: 'It doubles',
          why: 'The arc gives as much heat per second, but stays twice as long at each millimetre. So the plate gets hotter and warps sooner. Welding slower looks careful, but is not better by itself.',
        },
        {
          q: 'A welder has to weld sheet just 1.5 mm thick, upright against a wall. The molten metal can sink through the sheet or run down. Which arc does he choose?',
          options: [
            'A hot arc that burns in deep (spray arc)',
            'A cool arc with a small weld pool (short-circuit arc)',
            'A restless arc with large droplets',
            'That matters little with thin sheet',
          ],
          answer: 'A cool arc with a small weld pool (short-circuit arc)',
          why: 'With little heat the weld pool stays small and freezes fast, so it does not run away and the sheet does not burn through. The wire then keeps tapping into the pool: the short-circuit arc. The hot spray arc is for thick, flat plate.',
        },
        {
          q: 'A weld comes out narrow and high, because the arc between wire and workpiece is very short. The welder wants a longer arc that spreads the heat wider. What does he turn up?',
          options: ['The voltage, in volts', 'The feed of the wire', 'The speed of the torch', 'The amount of gas'],
          answer: 'The voltage, in volts',
          why: 'A higher voltage can bridge a larger distance, so the arc gets longer and wider. The weld then flows out flatter. More wire does the opposite: it adds current and metal, and the arc gets shorter.',
        },
      ],
      practice: [
        {
          q: 'In MAG welding the welder sets these four things. The faster the wire comes, the more has to melt. What goes with each?',
          kind: 'match',
          pairs: [
            ['Wire speed', 'Sets the current'],
            ['Voltage', 'Sets the arc length'],
            ['Travel speed', 'Sets the heat per millimetre of seam'],
            ['Stick-out', 'The bit of wire between contact tip and arc'],
          ],
          why: 'More wire needs more current to melt. A higher voltage bridges a larger distance, so a longer arc. And if you move along the seam faster, each millimetre gets less heat. Keep the bit of wire that sticks out short and even.',
        },
        {
          q: 'In spray arc, one of the arcs in MAG welding, the wire flies to the weld pool without short-circuiting. A lot of heat is released. What else goes with it? Select all that apply.',
          kind: 'all',
          options: [
            'The wire keeps tapping into the weld pool',
            'High current and an argon-rich gas',
            'A fine stream of droplets',
            'Welding overhead',
          ],
          answers: ['High current and an argon-rich gas', 'A fine stream of droplets'],
          why: 'Only with a lot of current does the arc pinch fine droplets off the wire, and that works only with plenty of argon in the gas. The pool gets large and hot: good for thick plate, but overhead it runs out.',
        },
      ],
      situation: {
        scene: 'You are on a walk at a trailer builder. A robot welds a5 fillet welds on the chassis. To raise output, the production lead wants to raise the travel speed by 30%.',
        ask: 'What do you ask before the speed goes up?',
        model: 'Does the wire feed stay the same? Then the same weld metal is spread over 30% more length, and the cross-section becomes 1 / 1.3 = 77%: the throat drops from 5 to about 4.4 mm, below the drawing. If the wire goes up too, the current rises: is that still inside the welding procedure? Will it still melt in, or do we get lack of fusion? I would test it on coupons, with a weld cut and etched, before the robot runs faster in production.',
        rubric: [
          'Sees that faster welding with the same wire gives a smaller weld',
          'Asks whether the new current and heat input fit the welding procedure',
          'Proposes a trial with a cut-open weld before the change',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds which knobs a MAG welder has and why travel speed matters so much.',
      terms: [
        {
          term: 'Wire feed speed',
          def: 'How many metres of welding wire per minute go into the torch; in MAG it sets the current.',
        },
        {
          term: 'Short arc',
          def: 'Metal transfer at low settings: the wire keeps dipping into the pool. Little heat, right for thin sheet and welding in position.',
        },
        {
          term: 'Spray arc',
          def: 'Metal transfer at high current: a fine stream of droplets, deep penetration, only flat or horizontal.',
        },
        {
          term: 'Heat input',
          def: 'Arc energy times the process efficiency (0.8 MAG, 0.6 TIG): the heat per mm that really goes into the part, in kJ/mm.',
        },
        {
          term: 'Deposition rate',
          def: 'How many kilos of weld metal go in per hour; it sets how long a metre of weld takes.',
        },
      ],
    },
    {
      id: 'eng.joining.wps',
      gist: 'A WPQR proves a welding method works, the WPS is the recipe at the workstation, and a WPQR only holds within its range.',
      figure: 'eng.joining.mig',
      title: 'Welding on paper: WPS, WPQR and qualified welders',
      pre: [
        {
          q: 'A way of welding was tested on a 12 mm plate and approved. Now you want to weld 30 mm plates with it. The steel and the welder are the same. Is that allowed without a new test?',
          options: [
            'Yes, because the steel and the welder have not changed',
            'No, because 30 mm is too far from the tested thickness',
            'Yes, if you weld the thicker plate in more layers',
            'No, because any thickness needs a test of its own',
          ],
          answer: 'No, because 30 mm is too far from the tested thickness',
          why: 'A test covers a range around the test plate, up to about twice as thick. So a 20 mm plate would still have been fine. A much thicker plate draws the heat away faster, and then the weld can turn hard and crack. That is why a new test is needed here, even with the same welder.',
        },
      ],
      parts: [
        {
          id: 'route',
          title: 'From test piece to procedure',
          teach: [
            'You cannot fully measure afterwards whether a weld is strong and tough, so standards fix it up front. A preliminary procedure, the pWPS, describes how you want to weld. A test piece is welded with it and tested to ISO 15614-1: visual, NDT (non-destructive testing), tensile, bend and macro tests, sometimes impact and hardness.\n\nIf the lab approves it, you have a WPQR, the test proof. From it follows the WPS (ISO 15609-1), the recipe at the workstation. Light work has shorter routes, such as ISO 15612.',
          ],
          why: [
            'You cannot fully measure a weld afterwards without destroying it. So you prove on a test piece beforehand that the method gives a good weld, and then fix that method as a recipe.',
          ],
          simpler: [
            'A restaurant tests a new dish before it puts the recipe on the menu. A welding procedure goes the same way: a test piece and tests, then the approved recipe next to the weld station.',
          ],
          ask: ['r4'],
        },
        {
          id: 'range',
          title: 'What a qualification covers',
          model: { id: 'eng.joining.wps.range', after: 0 },
          teach: [
            'A WPQR does not cover everything. Every essential variable, such as process, material group, filler, gas, position, thickness and preheat, has a range of qualification around the tested value. Step outside it and you need a new test.\n\nExamples from ISO 15614-1 (2017): a butt test weld in several passes covers up to twice the test thickness; a 12 mm plate covers 3 to 24 mm. With impact requirements, heat input may go up to 25% above the test; with hardness requirements, down to 25% below.',
          ],
          why: [
            'A test only proves what was tested and what lies close to it. Go far outside the thickness, gas or heat of the test piece and nobody knows whether the weld is still strong and tough enough.',
          ],
          simpler: [
            'A jacket in size M also fits someone a bit bigger or smaller, but not someone far larger or smaller. A qualification works that way: it covers a range around what was tested, and outside it you must fit again.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'welder',
          title: 'The qualified welder',
          model: { id: 'eng.joining.wps.welder', after: 0 },
          teach: [
            'The welder is qualified separately, to ISO 9606-1: per process, material group, plate or pipe, position and thickness range. The certificate stays valid only if he keeps welding within that range: every six months the employer or examiner confirms it, and if he stops for more than six months it lapses. Revalidation: new test (3 years), evidence (2 years) or open-ended, with the same employer and a verified quality system.\n\nWhoever runs a welding robot is a welding operator, qualified to ISO 14732.',
          ],
          why: [
            'A welder has only been proven for the process, material and position of his test. If he stays away from that work for long, the proof is out of date and has to be confirmed again.',
          ],
          simpler: [
            'A driving licence lets you do what you learned, but someone who has not driven for years has to practise again. A welder certificate lapses in the same way if the work it was earned for is left undone for too long.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'coordinator',
          model: { id: 'eng.joining.wps.coordinator', after: 0 },
          title: 'The welding coordinator and the audit',
          teach: [
            'The welding coordinator (ISO 14731) is responsible for this paperwork: which WPS belongs to which weld, which welder may make which weld, which material and filler are on the floor. Under EN 1090-2 one is required from execution class EXC2, the second of four strictness classes for steel structures.\n\nA weld that looks good but is not covered by a WPS or a valid certificate can be rejected in an audit. Ask: which WPS goes with this weld, which WPQR is behind it, and who may make it?',
          ],
          why: [
            'A weld is only covered if procedure, welder and material all match what was qualified. The coordinator links each weld to its WPS, certificate and material, so an auditor can follow the chain.',
          ],
          simpler: [
            'At passport control an officer compares the passport with the person and the visa with the trip. The welding coordinator does that for every weld: do welder, material and recipe fit together, and is it right on paper?',
          ],
          example: {
            kind: 'faded',
            text: 'A qualification was made on a 12 mm S355 test plate, the common structural steel, MAG, with a measured heat input of 1.2 kJ/mm. The customer demands impact values (toughness, measured by breaking notched test bars) at −20 °C. A new order needs 22 mm plates, and the welders want to weld at 1.6 kJ/mm to need fewer layers.\n\nThickness: the qualification covers 3 to 24 mm, so 22 mm is covered. Heat input: with impact requirements you may go up to 25% above the test, which here is 1.5 kJ/mm.',
            ask: 'Is 1.6 kJ/mm covered, and what are the options?',
            reveal: 'No. 1.6 is above the limit of 1.5 kJ/mm. Option one: weld within 1.5 kJ/mm, with a layer plan that fits. Option two: a new qualification at higher heat input, with a test plate and lab tests that take weeks. The choice depends on how many layers it saves and how fast the order must start.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “That WPS is qualified on twelve millimetre, so we’re covered up to twenty-four. This order is thirty: we need a new test plate first, not afterwards.”',
      recall: [
        {
          q: 'A welding procedure was approved by welding a test plate, with several layers in a butt joint. The approval covers a range of plate thicknesses. Which plate falls outside it?',
          options: [
            'A plate somewhat thinner than the test plate that was used',
            'A plate somewhat thicker than the test plate',
            'A plate over three times as thick as the test plate',
            'A plate of the same thickness as the test plate',
          ],
          answer: 'A plate over three times as thick as the test plate',
          why: 'The range reaches up to about twice the test thickness, so a plate of more than three times that is far outside it.',
        },
        {
          q: 'A weld in a bridge has to stay tough in frost too. That was tested at a certain amount of heat per millimetre. Too much heat makes the weld more brittle, but the standard gives a small margin. How much heat may you use in production?',
          options: [
            'At most a quarter more than the heat in the test',
            'Twice as much, because heat makes the weld stronger',
            'Just as much as in the test, because the margin is zero',
            'As much as needed, because the test is about cold',
          ],
          answer: 'At most a quarter more than the heat in the test',
          why: 'More heat makes the grains in the steel coarser, and then it breaks sooner in the cold. So with a toughness requirement ISO 15614-1 allows at most about 25% above the test. Go beyond that and the weld is not proven safe.',
        },
        {
          q: 'A welder\'s certificate still runs for a year. Because of illness he has not welded for eight months. Tomorrow he has to make a weld that needs this certificate. Is that allowed?',
          options: [
            'Yes, because the certificate still runs for a year',
            'No, he first has to weld alongside a colleague for a week',
            'Yes, as soon as the welding coordinator signs it off',
            'No, he first has to pass a new test with a trial weld',
          ],
          answer: 'No, he first has to pass a new test with a trial weld',
          why: 'Without practice skill declines, and a date does not show that. So the company has to confirm every six months that the welder still does this work. After eight months without welding nobody can confirm that, not even the coordinator, and the certificate lapses. The rule is in ISO 9606-1.',
        },
        {
          q: 'A welding procedure was approved with argon and 18% CO₂ as shielding gas. Production now wants to use pure CO₂. What does the welding engineer check?',
          options: [
            'Nothing: the gas is not part of the procedure',
            'Whether the welding current is still the same',
            'Whether this gas is still covered by the approval',
            'Whether the new gas is cheaper per cylinder',
          ],
          answer: 'Whether this gas is still covered by the approval',
          why: 'The approval only proves something for welds that resemble the test piece. A different gas changes the arc and the weld, so a new test may be needed. You look that up before you start welding.',
        },
        {
          q: 'A company wants to weld in a new way and has to prove that those welds are good enough. In what order does that go?',
          kind: 'order',
          items: [
            'Write a provisional welding recipe (pWPS)',
            'Weld a test piece with that recipe',
            'Test that piece in the lab',
            'On approval, record the real recipe (WPS)',
          ],
          why: 'You can only test something once there is a test piece, and you weld that to a recipe on paper. If the lab approves it, you record the proof (the WPQR) and the recipe the welders follow from then on (the WPS).',
        },
      ],
      practice: [
        {
          q: 'A customer asks you to show that the paperwork for this one weld is in order. What do you need to know for that? Select all that apply.',
          kind: 'all',
          options: [
            'Whether the weld looks good visually',
            'Which welding instruction (WPS) belongs to this weld',
            'Which test record (WPQR) supports that instruction',
            'Which torch the welder prefers',
            'Whether this welder may make this weld',
          ],
          answers: [
            'Which welding instruction (WPS) belongs to this weld',
            'Which test record (WPQR) supports that instruction',
            'Whether this welder may make this weld',
          ],
          why: 'Covered means the weld belongs to a procedure, a qualification supports that procedure and the welder is qualified for this weld. Appearance or the welder’s favourite torch says nothing about that.',
        },
      ],
      situation: {
        scene: 'You are at a steel fabricator. A big order comes in for 30 mm S355 beams. The planner says: “We have a MAG WPS, we can start on Monday.” The WPQR behind it was made on 12 mm.',
        ask: 'What do you ask?',
        model: 'On what thickness was the WPQR made, and what range does it cover? At 12 mm that is up to 24 mm, so 30 mm is outside it. Are the welders qualified for this thickness and position? How long does a new test plate with lab tests take, and does that fit the plan? Better to plan a week for the test now than to have welds rejected in the audit later.',
        rubric: [
          'Asks what thickness range the WPQR covers',
          'Asks about the welders’ qualification for this job',
          'Puts the lead time of a new qualification into the plan',
        ],
      },
      sayIt: 'Explain to a managing director in 60 seconds why a good weld also has to be right on paper.',
      terms: [
        {
          term: 'pWPS',
          def: 'Preliminary welding procedure specification: the recipe you want to test, before qualification.',
        },
        {
          term: 'Essential variable',
          def: 'A setting or condition that, changed outside its range, needs a new qualification: process, material, thickness, gas, position.',
        },
        {
          term: 'Range of qualification',
          def: 'The range around the tested situation that a WPQR or welder certificate covers.',
        },
        {
          term: 'ISO 9606-1',
          def: 'Standard for qualifying welders for steel, per process, material, position and thickness.',
        },
        {
          term: 'Welding coordinator',
          def: 'The person responsible for welding quality: procedures, welders, materials (ISO 14731).',
        },
      ],
    },
    {
      id: 'eng.joining.metallurgy',
      gist: 'How fast the HAZ cools decides what you get; a hydrogen crack needs hydrogen, a hard structure and stress at the same time.',
      film: 'eng.joining.metallurgy',
      figure: 'eng.joining.haz',
      title: 'What heat does to the steel: HAZ, preheat and difficult metals',
      pre: [
        {
          q: 'You weld a thick and a thin plate of the same steel, with the same settings. The weld in the thick plate gets hard and cracks sooner. Why is that?',
          options: [
            'The thick plate draws heat away: the weld cools faster',
            'The thick plate has more carbon: the weld gets harder',
            'The thick plate holds the heat: the weld cools slower',
            'The thick plate needs more current: the weld gets hotter',
          ],
          answer: 'The thick plate draws heat away: the weld cools faster',
          why: 'All that cold metal around the weld draws the heat away, like cold water shocking a hot pan. When this steel cools that fast it turns hard and brittle. More carbon makes a weld harder too, but here the steel is the same.',
        },
      ],
      parts: [
        {
          id: 'cooling',
          title: 'Cooling time and hard structure',
          teach: [
            'The steel next to the weld, the HAZ (heat-affected zone), gets hot in seconds and then cools. How fast decides what you get. Engineers measure it with t8/5: the time in seconds the weld takes to cool from 800 to 500 °C.\n\nIf t8/5 is short, martensite forms: a hard, brittle kind of steel that cracks easily. If t8/5 is very long, the HAZ goes soft and loses toughness. More heat input and preheating lengthen t8/5; thick plate shortens it, because the mass draws the heat away.',
          ],
          why: [
            'Steel that cools quickly gets no time to stay soft and forms a hard, brittle structure. Thick plate pulls heat away quickly and so cools faster than thin plate, even with the same heat input.',
          ],
          simpler: [
            'Hot caramel poured onto a cold plate quickly sets hard and snaps like glass. Let it cool slowly and it stays tougher. The weld behaves that way: the faster it cools, the harder and more brittle it gets.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hydrogen',
          title: 'Hydrogen cracks and CEV',
          teach: [
            'How quickly a steel hardens is summed up in the carbon equivalent: CEV = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15, in percent from the mill certificate (EN 1011-2 method A).\n\nA hydrogen crack needs hydrogen, a hard structure and stress at once; remove one (dry low-hydrogen filler, preheat, less clamping) and it does not come. It can come days later, so testing waits a hold time, often 16 to 48 hours. EN 1011-2 sets the preheat from CEV, thickness, hydrogen and heat input.',
          ],
          why: [
            'Hydrogen from moisture and filler dissolves in the hot steel and moves to the hard zone. There it builds up pressure and the hard material cracks under stress, sometimes only after days.',
          ],
          simpler: [
            'A fire needs fuel, oxygen and heat. Take one away and it goes out. A hydrogen crack works the same way: it needs hydrogen, a hard structure and stress at the same time, and without any one of them it does not come.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'stainless',
          title: 'Welding austenitic stainless',
          teach: [
            'Austenitic stainless steel, such as 304 and 316, does not harden and has no hydrogen cracking. But it expands about 40% more than plain steel and conducts heat poorly, so it distorts a lot. Keep the interpass temperature low, the temperature of the weld just before the next pass goes on; a maximum around 150 °C is common.\n\nHeat tint, the blue and brown colouring beside the weld, must come off by pickling or brushing, or it rusts there. Pipe is purged inside with argon.',
          ],
          why: [
            'Austenitic stainless has a structure that does not harden, so hydrogen cracks stay away. But it expands a lot and conducts heat poorly, so the heat stays local and the part warps.',
          ],
          simpler: [
            'Hold a plastic ruler over a candle flame and it bends only where the heat arrives, because plastic conducts heat poorly. Stainless does the same to a lesser degree. That is why you keep the heat low and wait between layers.',
          ],
          ask: ['r4'],
        },
        {
          id: 'aluminium',
          title: 'Welding aluminium',
          teach: [
            'Aluminium conducts heat well and has an oxide skin that only melts around 2,050 °C, far above the metal (660 °C): brush and degrease just before welding. Moisture gives pores.\n\nHeat-treated alloys such as 6082-T6 lose a lot of strength in the HAZ: designers count on about half the yield strength there, per Eurocode 9. An extra weld “to be safe” makes an aluminium frame weaker. For every difficult material ask: which standard sets the preheat, and who calculated it?',
          ],
          why: [
            'Aluminium is covered by an oxide skin that melts far above the metal itself, so it has to come off first. The tempering that gives the strength disappears through the welding heat in the HAZ, so that zone is weaker.',
          ],
          simpler: [
            'A cooled custard grows a skin that you lift off before eating the custard underneath. Aluminium has such a skin, an oxide layer that does not melt along with the metal, so you brush and degrease just before welding. And the heat weakens the zone next to the weld.',
          ],
          ask: ['r3'],
        },
        {
          id: 'beam',
          title: 'Preheating a thick beam',
          film: true,
          example: {
            kind: 'faded',
            text: 'A crane builder welds beam flanges of 40 mm S355. The mill certificate gives: C 0.17%, Mn 1.50%, Cr + Mo + V together 0.10%, Ni + Cu together 0.30%.\n\nCEV = 0.17 + 1.50/6 + 0.10/5 + 0.30/15.',
            ask: 'What is the CEV, and what does it mean for this thick plate?',
            reveal: 'CEV = 0.17 + 0.25 + 0.02 + 0.02 = 0.46. That is high for S355, and with 40 mm plate EN 1011-2 will almost certainly call for preheat. Preheating costs burners, gas and time per beam. EN 1011-2 lets you trade: a lower-hydrogen wire or a higher heat input within the WPS can lower the preheat temperature. Ask the welding engineer to show the calculation.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s S690, that HAZ goes hard fast. The preheat stays, wire from the drying cabinet, and no testing before the hold time is over.”',
      recall: [
        {
          q: 'Some steels turn glass-hard after welding if they cool fast, and then they crack easily. The carbon equivalent (CEV) therefore adds up carbon and other elements. What does a high CEV say?',
          hint: 'Note the word equivalent: other elements count as if they were carbon. What does a welder want to know that for?',
          options: [
            'That there is a lot of pure carbon in the steel',
            'That the steel is weak at room temperature',
            'That the steel next to the weld hardens easily',
            'That the steel takes up much hydrogen from the air',
          ],
          answer: 'That the steel next to the weld hardens easily',
          why: 'Carbon makes steel hardenable, but manganese and chromium help too. The CEV adds them up as if they were carbon. With a high value you preheat, so that the weld cools more slowly and stays tough.',
        },
        {
          q: 'A weld cracks two days after welding. Moisture had got into the welding wire, and that gives off hydrogen. It creeps slowly through the steel and pushes it open where it is brittle and under load. So which three things were needed?',
          hint: 'First rule out the lists with something you do to prevent cracks. Then think what needs days to act.',
          options: [
            'Hard steel, preheating and dry wire',
            'Oxygen, hard steel and stress',
            'Hydrogen, soft steel and stress',
            'Hydrogen, hard steel and stress',
          ],
          answer: 'Hydrogen, hard steel and stress',
          why: 'Take one away and the crack does not come. Dry wire gives less hydrogen, preheating keeps the steel less hard, and a weld that can shrink freely has less stress. As creeping takes time, you test only later.',
        },
        {
          q: 'You make the same weld with the same heat on 30 mm plate instead of 10 mm. What happens to t8/5, the time the weld takes to cool from 800 to 500 °C?',
          options: ['It gets longer', 'It gets shorter', 'It stays the same', 'It goes to zero'],
          answer: 'It gets shorter',
          why: 'A thick plate is a big cold block and draws the heat away faster. So the weld gets from 800 to 500 °C sooner. When steel cools that fast, it gets harder and cracks more easily.',
        },
        {
          q: 'A strong kind of aluminium (6082-T6) got its strength in the factory from a precise heat treatment. A welder makes a frame of it. How strong is the metal right next to the weld afterwards?',
          hint: 'The strength came from a precise heat treatment. What does new heat do to it?',
          options: [
            'As strong as the rest of the frame',
            'Stronger than the rest, because of the extra heat',
            'Much weaker: about half',
            'Weaker with TIG, but with MIG just as strong',
          ],
          answer: 'Much weaker: about half',
          why: 'The welding heat partly undoes the treatment. Eurocode 9 works with about half the strength there. So put a weld where there is little load, or make the wall thicker there.',
        },
        {
          q: 'You weld a pipe of ordinary stainless steel (304 or 316). This steel expands a lot when hot, carries heat away poorly and loses its protection if it touches air while hot. What is true? Select all that apply.',
          kind: 'all',
          options: [
            'You may leave discolouration next to the weld',
            'The weld does not harden and gets no hydrogen cracks',
            'The pipe warps sooner than ordinary steel',
            'Between two layers you let the weld cool first',
            'You fill the inside of the pipe with argon',
          ],
          answers: [
            'The weld does not harden and gets no hydrogen cracks',
            'The pipe warps sooner than ordinary steel',
            'Between two layers you let the weld cool first',
            'You fill the inside of the pipe with argon',
          ],
          why: 'Heat lingers, so you let the weld cool in between. Argon in the pipe keeps air away from the inside. Discolouration points to a damaged skin that may start to rust, so you remove it. This steel does not harden.',
        },
        {
          q: 'CEV is a number for how hard steel can get from welding. A company welds thick plate of a steel with a lower CEV than the common S355. What changes for preheating?',
          options: [
            'Less preheating is needed, sometimes none at all',
            'More preheating is needed, because more hydrogen is released',
            'Nothing, because preheating goes by thickness and not by the steel',
            'You can skip preheating, however thick the plate is',
          ],
          answer: 'Less preheating is needed, sometimes none at all',
          why: 'The CEV says how quickly a steel hardens. A lower CEV gives a softer zone next to the weld, so EN 1011-2 then asks for a lower preheat temperature or none.',
        },
      ],
      practice: [
        {
          q: 'With welding, each of these four brings its own issue. Which goes with which?',
          kind: 'match',
          pairs: [
            ['Thick plate', 'The mass pulls the heat away, so the weld cools fast'],
            ['Hydrogen crack', 'Can appear days later, so you do not check straight away'],
            ['Stainless steel 304', 'Does not harden, but warps a lot'],
            ['Aluminium 6082-T6', 'Gets much weaker next to the weld'],
          ],
          why: 'A lot of cold metal draws heat away, and fast cooling makes ordinary steel hard. Hydrogen then needs time to make a crack. Stainless does not harden, but expands a lot. And strong aluminium loses its earlier heat treatment through heat.',
        },
      ],
      situation: {
        scene: 'You are with the plant manager of a crane builder. The beams are S690, a high-strength steel. He wants to drop preheating: “It costs twenty minutes per beam, and we have never seen a crack.”',
        ask: 'What do you ask?',
        model: 'Hydrogen cracks come hours or days after welding, so “never seen” depends on when we test: do we keep the hold time? Which EN 1011-2 calculation is behind the preheat temperature, and could a lower-hydrogen wire or a higher heat input within the WPS replace part of it? A crack the customer finds costs more than twenty minutes per beam. Let’s redo the calculation rather than drop the preheat.',
        rubric: [
          'Explains that hydrogen cracks are delayed',
          'Asks for the calculation behind the preheat and the alternatives',
          'Weighs the twenty minutes against the cost of a crack at the customer',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why thick steel is preheated and what happens if you skip it.',
      terms: [
        {
          term: 't8/5',
          def: 'The time in seconds for the weld to cool from 800 to 500 °C; short means hard and crack-prone.',
        },
        {
          term: 'Martensite',
          def: 'A hard, brittle kind of steel that forms when steel cools fast.',
        },
        {
          term: 'Carbon equivalent',
          def: 'CEV: one number for how quickly a steel hardens when welded, from carbon and alloying elements.',
        },
        {
          term: 'Interpass temperature',
          def: 'The temperature of the weld just before the next pass goes on; often with a minimum and a maximum.',
        },
        {
          term: 'Heat tint',
          def: 'Blue and brown colouring beside a stainless weld; it must come off, or it rusts there.',
        },
      ],
    },
    {
      id: 'eng.joining.spot',
      gist: 'Spot welding melts a nugget between overlapping sheets; as a rule of thumb it must be at least 4√t, with t the thinnest sheet.',
      film: 'eng.joining.spot',
      figure: 'eng.joining.spot',
      title: 'Resistance spot welding',
      pre: [
        {
          q: 'A car body consists of hundreds of pieces of sheet. Robots join them with spot welds, often one every few centimetres. Roughly how many spot welds is that per car?',
          options: ['About 500', 'About 1,500', 'About 4,000–5,000', 'About 20,000'],
          answer: 'About 4,000–5,000',
          why: 'Along each seam there is a spot every few centimetres, and that adds up to thousands. A small mistake in the setting quickly ends up in very many welds.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What spot welding is',
          teach: [
            'Resistance spot welding joins two or three overlapping steel sheets at single points, like stitches. A weld gun, a heavy pair of tongs on a robot, squeezes the sheets between two copper electrodes and sends a very high current through them: 8 to 12 kA (8,000 to 12,000 amps) for 200 to 400 milliseconds.\n\nThe metal resists the current and heats up where the sheets touch, until a nugget forms: a lens of molten metal, about 4 to 7 mm across, that freezes into the weld. No filler, no gas.',
            'The body-in-white, the bare car body before painting, holds 4,000 to 5,000 spot welds. On the floor you see showers of sparks and hear a sharp clack at each weld; every few hundred welds the gun swings to the tip dresser, a small cutter that reshapes its copper tips.\n\nSpot welding is fast (under a second per weld), cheap and needs no skilled welder. But it only works on overlapping sheet, typically 0.6 to 3 mm thick, and you cannot see from outside whether a weld is good.',
          ],
          why: [
            'Current through overlapping sheets meets the most resistance where the sheets touch. There it gets hot and a lens of metal melts, while the water-cooled copper tips stay cool.',
            'The heat arises right at the seam, so no gas, wire or skilled welder is needed and a spot is done quickly. But the lens sits between the sheets, so from the outside you cannot see how good it is.',
          ],
          simpler: [
            'A plug with a poor contact gets warm at the spot where the current struggles to pass. In spot welding that happens on purpose: the current has the hardest time where the sheets touch, and the metal melts there.',
            'A stapler drives a staple through paper in an instant: fast, cheap and without a craftsman. But whether the staple is bent over properly on the inside you cannot see. A spot weld is the same: quickly made, but the quality is hidden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'settings',
          title: 'Current, time and force',
          teach: [
            'Three main settings: current, weld time and electrode force, how hard the tongs squeeze: about 2 to 4 kN (kilonewton; 1 kN is roughly the weight of 100 kg). Heat = current² × resistance × time, so current counts squared: 10% more current gives about 21% more heat.\n\nToo little heat gives a small nugget or none: a stick weld that looks fine but holds nothing. Too much gives expulsion: sparks of splashed molten metal, deep dents and a weaker joint.',
          ],
          why: [
            'Heat grows with the square of the current, so a little more current gives much more heat. The force holds the molten metal in place: too little force and it spits out.',
          ],
          simpler: [
            'A toaster gets much hotter when you raise the current through its element a little. Too cold and the bread stays pale, too hot and it burns. In spot welding you likewise look for the range between a lens that is too small and one that spits out.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'lens',
          title: 'The lens diameter as a measure',
          teach: [
            'Nugget size is the quality measure. A common rule of thumb: the nugget diameter must be at least 4√t, with t the thickness of the thinnest sheet in mm. For 1 mm sheet that is 4 mm; for 2 mm sheet about 5.7 mm. Carmakers differ: some demand 5√t, so check the spec.\n\nYou only know the size by breaking sample parts apart (chisel or peel test) or by measuring with ultrasound. Ask: how often do we check nuggets per robot, and what happens when one is too small?',
          ],
          why: [
            'The strength of a spot depends on how much metal has really fused, and that is the lens. Thicker sheet needs a bigger lens, and you only know its size by breaking a spot open or measuring it with sound.',
          ],
          simpler: [
            'The bigger the piece of hook-and-loop tape that really sticks, the harder it is to pull apart. In a spot weld only the part that has fused counts, the lens. A spot that looks big but has a small lens holds little.',
          ],
          ask: ['r0'],
        },
        {
          id: 'caps',
          title: 'Wearing tips and the stepper',
          teach: [
            'The copper tips wear: they mushroom, flattening and growing wider, so the same current spreads over a bigger area. The current per mm² of tip, the current density, drops and the nugget shrinks.\n\nTwo counters: a stepper, a control function that raises the current as the weld count rises, and tip dressing, where a small cutter reshapes the tips. On galvanised (zinc-coated, rust-proofed) steel this is often every 200 welds or so, because zinc eats into the copper.',
          ],
          why: [
            'Every spot squashes the copper tip a little flatter and the zinc attacks the copper. The tip face gets wider and the same current spreads over more area: less current per mm², so a smaller lens.',
          ],
          simpler: [
            'A pencil with a blunt point draws a thick, pale line: the same pressure spreads over more paper. A worn tip works that way. The same current over a larger face gives less heat at each spot.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mill',
          title: 'A tip dresser that jams',
          film: true,
          example: {
            kind: 'worked',
            text: 'A gun welds two galvanised sheets of 1.2 mm at 9.5 kA, 300 ms and 3 kN, with a tip face of Ø6 mm (6 mm across): an area of 28.3 mm², so 9,500 / 28.3 = 336 A per mm².\n\nThe tip dresser jams and nobody notices. After 500 welds the tip face is Ø7.5 mm: 44.2 mm², and the current density drops to 215 A per mm², 36% less.\n\nThe nugget shrinks from 5.5 to about 3.8 mm, below the plant’s minimum of 4√1.2 = 4.4 mm. The daily chisel test (prying the sheets apart and measuring the weld) catches it, but two shifts of car bodies need checking.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t just turn up the current. Check the dresser first. If the tips are mushroomed, grown wide and flat, more amps just gives you expulsion: sparks and a weaker weld.”',
      recall: [
        {
          q: 'For years your spot welds have been big enough by the usual rule of thumb. Now you make a part from the same sheets for a different carmaker. A colleague says the welds are therefore already approved. What do you think?',
          options: [
            'Agreed: the same sheets need no bigger weld for a different customer',
            'Agreed: our teardown tests already show the welds are good, whoever buys',
            'Not yet: that customer may require a bigger weld, so check that first',
            'Not yet: raise the current first, so the welds have some size to spare',
          ],
          answer: 'Not yet: that customer may require a bigger weld, so check that first',
          why: 'The common rule of thumb is a weld at least 4√t wide (t is the sheet thickness), but carmakers differ: some ask for 5√t. Welds that passed your limit can be too small for theirs, so check their requirement first. Turning up the current blindly risks spatter.',
        },
        {
          q: 'A spot welder raises the weld current by 10%; resistance and weld time stay the same. What happens to the heat in the spot?',
          options: [
            'The heat rises by the same percentage',
            'It stays the same, because the time does not change',
            'It falls, because more current cools the metal',
            'Faster than the current: it counts squared',
          ],
          answer: 'Faster than the current: it counts squared',
          why: 'Heat is current squared times resistance times time. A small rise in current therefore gives a bigger rise in heat.',
        },
        {
          q: 'The copper tips of a spot welding gun have become wider and flatter with use. Nothing in the settings has changed. What happens to the welds?',
          options: [
            'They get bigger and stronger',
            'They stay the same, because the current is the same',
            'They get smaller, because the current spreads out',
            'They get bigger, because the current per mm² rises',
          ],
          answer: 'They get smaller, because the current spreads out',
          why: 'The current is the same, but now passes through a larger face. So there is less heat per mm² and less metal melts. That is why you dress the tips in time or raise the current step by step.',
        },
        {
          q: 'A welding robot squeezes two sheets in a gun and sends current through them: spot welding. At every weld, liquid metal sprays out between the sheets. What is the likely cause?',
          options: [
            'Too little current runs through the gun',
            'Too much current, or too soft a squeeze',
            'The tips of the gun have just been cleaned',
            'The sheets are too thick for this gun',
          ],
          answer: 'Too much current, or too soft a squeeze',
          why: 'With too much current the metal gets so hot that it squirts out between the sheets. If the gun squeezes too softly, nothing holds the liquid metal in. Too little current gives a weld that is too small instead.',
        },
        {
          q: 'In spot welding, a gun squeezes two sheets together and melts them together at one place with current. What is true about it? Select all that apply.',
          kind: 'all',
          options: [
            'From the outside you can see whether a spot is good',
            'It needs no filler metal and no gas',
            'It works on overlapping sheet',
            'It needs a skilled welder at the gun',
            'A spot takes less than a second',
          ],
          answers: [
            'It needs no filler metal and no gas',
            'It works on overlapping sheet',
            'A spot takes less than a second',
          ],
          why: 'The sheets themselves melt together, so no filler wire or gas is needed. It takes less than a second, and often a robot does it. The weld sits between the sheets, so from outside you cannot see whether it is good.',
        },
        {
          q: 'Two spot welds look identical from the outside: same dent, same colour. One has a good nugget, the other is a stick weld. What is the best way to find the bad one?',
          options: [
            'By looking closely at the dent and the colour',
            'By testing a sample: chisel, peel, ultrasonic',
            'By pressing a thumb against the spot',
            'By counting how many welds the gun has made',
          ],
          answer: 'By testing a sample: chisel, peel, ultrasonic',
          why: 'The nugget sits between the sheets, so the outside shows nothing about it. Only a chisel or peel test, or an ultrasonic check, reveals a stick weld.',
        },
      ],
      practice: [
        {
          q: 'In spot welding two copper tips squeeze the sheets together and current runs through. What goes with each?',
          kind: 'match',
          pairs: [
            ['Too little heat', 'A weld that is too small, or sheets that only stick'],
            ['Too much heat', 'Spatter and deep dents'],
            ['Stepper', 'Gives more current as the tip wears'],
            ['Tip dresser', 'Cuts the tip back into shape'],
          ],
          why: 'Too little heat hardly melts the metal, too much makes it spurt out. Welding makes the copper tip flatter and flatter, and then the current spreads over a larger area. So the stepper gives more current, until the dresser shapes the tip again.',
        },
      ],
      situation: {
        scene: 'You’re in a body shop (where car bodies are welded). The chisel test found undersized spot welds on robot 14. The proposal from the shift is to raise the current on that robot by 15%.',
        ask: 'What do you ask before they change the settings?',
        model: 'When were the tips on robot 14 last dressed, and is the dresser actually cutting? Are the tips centred on each other, and is the gun force right? If the tips are mushroomed, more current will hide it for a day and then give expulsion. I’d check tips, dresser and force first, and only then look at the weld schedule (the current and time settings).',
        rubric: [
          'Asks about tip dressing and tip condition',
          'Asks about electrode force and alignment',
          'Warns that raising current hides the cause and risks expulsion',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds how a spot weld is made and why tip dressing matters.',
      terms: [
        {
          term: 'Nugget',
          def: 'The lens of fused metal between the sheets that forms the spot weld.',
        },
        {
          term: 'Body-in-white',
          def: 'The bare, welded car body before painting.',
        },
        {
          term: 'Expulsion',
          def: 'Molten metal spraying out of the weld as sparks: too much heat or too little force.',
        },
        {
          term: 'Current density',
          def: 'Current per mm² of electrode tip; it drops when tips wear wider.',
        },
        {
          term: 'Tip dressing',
          def: 'Reshaping the copper electrode tips with a small cutter to keep the contact area right.',
        },
        {
          term: 'Stepper',
          def: 'Control function that raises the current step by step as the tips wear.',
        },
      ],
    },
    {
      id: 'eng.joining.spotwear',
      gist: 'As the tip face grows, the stepper keeps current density constant by raising the current; after dressing it drops back to the base current.',
      film: 'eng.joining.spotwear',
      figure: 'eng.joining.spot',
      title: 'Tips, dressing and the stepper in practice',
      pre: [
        {
          q: 'The copper tip of a spot welding gun has worn. The round contact face is now 6.5 mm across instead of 6 mm, so about 8% wider. How much more current keeps the same current per mm²?',
          options: ['About 4%', 'About 8%', 'About 17%', 'About 50%'],
          answer: 'About 17%',
          why: 'A round face grows in length and in width. If it is 8% wider, the area is twice 8% larger, plus a little extra: about 17%. The current has to go up by the same amount.',
        },
      ],
      parts: [
        {
          id: 'dress',
          title: 'Dressing and changing tips',
          teach: [
            'Every gun has a weld counter: the controller counts the welds since the last tip dressing. After a set number, on galvanised steel often 100 to 300, the robot swings to the dresser. It cuts a thin layer off the copper tip, so the tip face is back to its proper size, for example Ø6 mm.\n\nAfter a number of dressings the tip is too short. Then comes a cap change: an automatic changer pulls the old cap off and presses a new one onto the shank, the water-cooled holder.',
          ],
          why: [
            'Dressing cuts a thin layer of copper away and makes the tip face round and to size again. Each time the tip gets shorter, so one day it is used up and a new one goes on the shank.',
          ],
          simpler: [
            'A car goes to the garage for a service after a set distance, and sometimes a part itself has to be replaced. The gun does the same with spots: count, dress and fit a new tip in time.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stepper',
          title: 'The stepper holds the density steady',
          teach: [
            'Between dressings the tip face grows again. The stepper then raises the current, so the current density, the current per mm² of tip face, stays the same. The rule: new current = old current × (new diameter / old diameter)².\n\nAfter dressing, the stepper drops back to the base current. A short stepper curve means the dresser is doing its job. If the stepper is already at a high percentage, it is masking wear the dresser should have removed.',
          ],
          why: [
            'A wider tip face spreads the current over more area, and the area grows with the square of the diameter. So the current has to rise by about that square to keep the same current per mm².',
          ],
          simpler: [
            'A flashlight whose beam gets wider gives less light per spot. To keep the same brightness you need a stronger bulb. The stepper likewise gives the lens more current as the tip widens, until the dresser resets everything.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'check',
          title: 'Tip print and cooling water',
          teach: [
            'The setter checks the dressing with a tip imprint: the gun squeezes a piece of paper with carbon, and the print shows whether the tip face is round, centred and the right size. Newer cells measure this with a camera after every dressing.\n\nAnd he checks the cooling water: the tips are cooled from inside. If the flow drops, they get hot and soft and mushroom (squash flat) within a few hundred welds. A clogged filter is a well-known cause.',
          ],
          why: [
            'Carbon paper shows how the tip face really presses on the sheet, so round and centred prints show a good tip. Copper only stays hard while it is cool, and without cooling water it collapses.',
          ],
          simpler: [
            'An inked stamp shows on paper whether it presses round and straight. The tip print likewise shows whether the tip face is round and centred. And without cooling water the tips get hot and soft, and they sag quickly.',
          ],
          ask: ['r2'],
        },
        {
          id: 'align',
          title: 'Alignment and the setter',
          teach: [
            'Alignment: the two tips must face each other squarely. If they are tilted or offset, the nugget becomes oval and too small, and the tips wear unevenly.\n\nThis is how a good setter works: first check tips, dresser, cooling water, alignment and gun force, with a force gauge between the tips. Only then does he touch the current. More current on a bad tip gives spatter and dents, not a better weld.',
          ],
          why: [
            'If the tips are misaligned the force presses unevenly and the current runs through an oval area. The lens gets oval and small, and more current on a bad tip only gives spatter.',
          ],
          simpler: [
            'Scissors with blades that are out of line cut badly however hard you squeeze. With a weld gun it is the same: if the tips are misaligned, more current solves nothing. Straighten the setup first, adjust the settings after.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'blunt',
          title: 'A dull dresser blade',
          film: true,
          example: {
            kind: 'worked',
            text: 'A gun welds at 9.0 kA with a tip face of Ø6.0 mm: π × 3² = 28.3 mm², so 9,000 / 28.3 = 318 A per mm².\n\nAfter 250 welds the tip face is Ø6.5 mm: π × 3.25² = 33.2 mm². To hold 318 A per mm² you need 9.0 × 33.2 / 28.3 = 10.6 kA, 17% more. The stepper climbs there in small steps and drops back to 9.0 kA after dressing.\n\nBut the dresser blade is blunt and the tip face keeps growing to Ø7.5 mm: 44.2 mm². That would need 9.0 × 44.2 / 28.3 = 14.1 kA, 56% more. No stepper gets there without spatter: the fix is a new dresser blade.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What setters say: “Gun seven is on plus fifteen percent on the stepper again. Look at the dresser first: if that blade is blunt, those tips aren’t getting trimmed.”',
      recall: [
        {
          q: 'The round tip of a spot welding gun wears wider. To keep welding equally well, the same current must go through each square millimetre. How must the total current grow with it?',
          options: [
            'By the same percentage as the width',
            'It does not need to grow',
            'By half the percentage of the width',
            'With the square of the width',
          ],
          answer: 'With the square of the width',
          why: 'A circle twice as wide has four times the area. So for the same current per mm² you need four times as much too. A control that keeps track of this is called a stepper. Dressing keeps the tip small, so that it does not get out of hand.',
        },
        {
          q: 'The copper tips of a spot welding gun wear. Now and then a cutter brings them back into shape, which is called dressing. Yet after a number of times a new tip goes on. Why?',
          options: [
            'Dressing cuts copper, so the tip gets short',
            'A dressed tip conducts the current worse',
            'The robot cannot find a dressed tip again',
            'Copper gets harder from dressing and breaks',
          ],
          answer: 'Dressing cuts copper, so the tip gets short',
          why: 'Each dressing takes off a thin layer of copper. After enough times the tip is too short to squeeze the sheets well and carry the heat away. Then the changer puts on a new one.',
        },
        {
          q: 'Because of a dirty filter only half of the cooling water still flows through a spot welding gun. What happens?',
          hint: 'Every weld makes the tips hot. What happens to copper when that heat stays in?',
          options: [
            'The copper tips go soft and wear faster',
            'The spot welds from that gun get bigger',
            'Nothing special: copper carries the heat away anyway',
            'There is less spatter',
          ],
          answer: 'The copper tips go soft and wear faster',
          why: 'Each spot weld makes the copper hot, and the water has to take that heat away. If it cannot, the copper goes soft and the tip is pressed flat. The current then spreads out and the welds get smaller.',
        },
        {
          q: 'The copper tips of a spot welding gun wear wider until they are dressed. The stepper, which raises the current in the meantime, is off for a week. What do you expect?',
          options: [
            'The welds stay the same, because dressing makes up for it',
            'Between two dressings the welds keep getting smaller',
            'The welds get bigger, because the tips cool better',
            'The gun spatters from the first weld after dressing',
          ],
          answer: 'Between two dressings the welds keep getting smaller',
          why: 'Between dressings the tip face keeps growing, so the current density falls. Without the stepper raising the current, the lens gets smaller and smaller.',
        },
        {
          q: 'A spot welding gun makes welds that are too small and oval. What does the setter check before touching the current? Select all that apply.',
          kind: 'all',
          options: [
            'Turning the current up',
            'Whether the copper tips line up with each other',
            'The shape of the copper tips and the dresser',
            'Resetting the spot counter to zero',
            'The squeeze force of the gun, with a force meter',
          ],
          answers: [
            'Whether the copper tips line up with each other',
            'The shape of the copper tips and the dresser',
            'The squeeze force of the gun, with a force meter',
          ],
          why: 'A setter first looks for the cause in tips, dresser, cooling water, alignment and gun force. More current on a bad tip only gives spatter and dents.',
        },
        {
          q: 'A plant moves the same spot welding guns from bare steel to galvanised steel. The copper tips are still dressed after the same number of welds. What is likely to happen?',
          options: [
            'Nothing: zinc does nothing to copper tips',
            'The tips wear faster and the weld gets too small sooner',
            'The tips last longer, because zinc lubricates',
            'The current no longer needs to rise as the tips wear',
          ],
          answer: 'The tips wear faster and the weld gets too small sooner',
          why: 'Zinc mixes with the copper and eats away the tips. So they get wide faster than with bare steel, and then the current spreads out. If you do not dress more often, the welds get too small before the next turn.',
        },
      ],
      practice: [
        {
          q: 'In a spot welding gun two copper tips press the sheets together. They are cooled with water and dressed now and then. You see four faults. What is the likely cause of each?',
          kind: 'match',
          pairs: [
            ['The copper tips go soft quickly', 'Too little cooling water flows'],
            ['Two tips touch each other just halfway', 'The arms of the gun are not in line'],
            ['The current has already been raised far automatically', 'Dressing does not remove the wear'],
            ['One tip gives a crooked print', 'The face of that tip itself is uneven'],
          ],
          why: 'Copper goes soft if it gets too hot. If the tips stand side by side, they touch over just a part. The control gives more current as the tips get wider, so a lot of extra current gives away a dresser that no longer does anything.',
        },
      ],
      situation: {
        scene: 'You are walking through a body shop. The shift leader complains about the cost of caps and proposes dressing every 400 welds instead of every 200.',
        ask: 'What do you ask?',
        model: 'What do the data say: how big are the nuggets at 200, 300 and 400 welds after dressing, from ultrasonic checks or chisel tests? How much does the dresser cut per pass, and how many dressings does a cap get? And what does a cap cost compared with one car body that has to be rechecked? I would try it on one gun first, with extra ultrasonic checks, and roll it out only if the nuggets stay above the minimum.',
        rubric: [
          'Asks for nugget size against the number of welds since dressing',
          'Weighs the cap cost against the risk of rejects',
          'Proposes a trial on one gun with extra checks',
        ],
      },
      sayIt: 'Explain to a shift leader in 60 seconds why you cannot fix a wearing tip with more current alone.',
      terms: [
        {
          term: 'Weld counter',
          def: 'The counter in the weld controller that counts the welds since the last tip dressing.',
        },
        {
          term: 'Cap change',
          def: 'Replacing a worn cap, too short after a number of dressings, with a new one; often automatic.',
        },
        {
          term: 'Tip imprint',
          def: 'A print of the tip face on paper with carbon, to see if it is round, centred and the right size.',
        },
        {
          term: 'Cooling water',
          def: 'Water that cools the tips from inside; if it drops, they wear fast.',
        },
        {
          term: 'Alignment',
          def: 'Whether the two tips face each other exactly.',
        },
      ],
    },
    {
      id: 'eng.joining.spotquality',
      gist: 'Peel tests and ultrasonic checks verify the nugget; an adaptive control monitors every spot as it is welded, but does not replace inspection.',
      figure: 'eng.joining.spot',
      title: 'Checking spot welds: peel test, ultrasonic and adaptive control',
      pre: [
        {
          q: 'You pull two sheets apart to test a spot weld (a peel test). Usually a round button then tears out of one of the sheets. Now the weld itself breaks, right between the sheets. What does that tell you?',
          options: [
            'The weld is suspect: too small or too brittle',
            'The weld is extra strong',
            'The test was done wrongly and must be repeated',
            'There was too much current in the weld',
          ],
          answer: 'The weld is suspect: too small or too brittle',
          why: 'In mild steel a good weld is stronger than the sheet around it, so the sheet tears first. If the weld itself breaks, the melted core is probably too small or too brittle.',
        },
      ],
      parts: [
        {
          id: 'peel',
          title: 'Peel and chisel test',
          teach: [
            'In a peel test you pull two welded strips apart, or tear down a whole part. A good weld pulls a button out of the sheet. Measure the largest and smallest diameter, at right angles. Take the average and compare it with the requirement.\n\nThe chisel test drives a wedge between the sheets next to the weld, until it breaks or only to a set gap, so the part stays usable. If the weld breaks through the weld plane, that is interfacial fracture: in mild steel a reject.',
          ],
          why: [
            'In a good spot the lens is stronger than the sheet around it, so when pulled the sheet tears and a button comes out. If the spot tears through the weld plane, the lens was too small or too brittle.',
          ],
          simpler: [
            'Stick tape firmly on paper and pull it off. If the bond is good, the paper tears and a bit stays on the tape. If the tape comes off clean, it never held properly. The peel test tells you in the same way how good the spot was.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotquality.button',
              alt: 'Measuring the button in three steps: measure the largest and smallest diameter, average them and compare with the requirement.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ultra',
          title: 'Ultrasonic testing',
          teach: [
            'Tearing down is expensive, so plants check most welds ultrasonically. A small probe with a water cushion sits on the weld. With a good nugget the sound passes through both sheets and you see echoes at the spacing of the whole stack. With a stick weld, sheets stuck together without a real nugget, the sound bounces back at the interface, with echoes at the spacing of the top sheet.\n\nThe operator needs training, and his readings are compared with torn-down parts regularly.',
          ],
          why: [
            'Sound passes through a fused lens and bounces back from the underside of the stack. A stick weld has an interface, so the sound already bounces back at the top sheet.',
          ],
          simpler: [
            'An echo sounder on a boat sends sound downward and measures when the echo returns. If it returns quickly, something solid is close. The echo at a spot weld likewise shows how far the sound got: through the lens, or not.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotquality.checks',
              alt: 'Table with the peel test and ultrasonic: what a good weld shows and what a suspect weld shows.',
            },
          ],
          ask: ['r2'],
        },
        {
          id: 'adaptive',
          title: 'Adaptive control',
          teach: [
            'Adaptive control measures every weld while it is being made: the dynamic resistance (how the electrical resistance changes as the metal melts), from voltage and current, or how far the tips move apart as the nugget expands. If that deviates, the controller adjusts current or time within the same weld and logs the result.\n\nThat does not replace checking, but it changes the plan: fewer teardowns, and the data show per gun where things drift.',
          ],
          why: [
            'When the metal melts, the electrical resistance falls and the sheets expand. The controller reads that from voltage, current or tip movement and then corrects within the same spot.',
          ],
          simpler: [
            'A thermostat measures how hot the oven is while baking and adjusts the heating. An adaptive control does that at each spot: it measures along the way what the metal does, adjusts the current and records what happened.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'plan',
          title: 'The inspection plan',
          teach: [
            'The process engineer decides the control plan. Which welds are critical, for example at seat belts and seats? How often do we check per gun? And what happens with an undersized weld: everything since the last good check goes into quarantine, check more often, look for the cause in tips, force or fit-up (how well the sheets lie against each other).\n\nHow you decide whether a process is stable enough to check less is in the Quality basics module (process capability).',
          ],
          why: [
            'A fault in one spot repeats in every part made after the last good check, because its cause, such as a worn tip, keeps acting. So you check critical spots often and hold everything made since that check.',
          ],
          simpler: [
            'A museum guard walks past the priceless statue every few minutes and the souvenir shop once an hour, because a loss there matters most. The process engineer likewise decides which spots are checked most strictly and most often.',
          ],
          example: {
            kind: 'faded',
            text: 'A 1.5 mm sheet is welded to a 2.0 mm sheet. The requirement is 4√t, with t the thinnest sheet: a button of at least 4.9 mm. The morning teardown of gun 12 gives three spots. Spot 1: button of 5.6 and 5.2 mm, average 5.4 mm. Spot 2: button of 5.1 and 4.5 mm, average 4.8 mm. Spot 3 tears through the weld plane.',
            ask: 'Which spots are good, and what do you do now?',
            reveal: 'Spot 1 is good. Spot 2 is just under 4.9 mm: reject. Spot 3 is an interface failure, a reject in this steel. So: put every body since the last good check of gun 12 in quarantine and measure it ultrasonically. Then check the tips, dresser, force and alignment of gun 12 before anyone touches the current.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “One button under 4.9 on gun twelve and one interfacial. Everything since the last good check into quarantine, and the next body goes to teardown.”',
      recall: [
        {
          q: 'You spot weld a 0.8 mm sheet to a 2.5 mm sheet. Which sheet decides how wide the weld must be at least?',
          options: [
            'The thickest sheet',
            'The sheet that is welded first',
            'The average of the sheets',
            'The thinnest sheet',
          ],
          answer: 'The thinnest sheet',
          why: 'The rule of thumb 4√t uses the thinnest sheet, because that one tears out first. A lens too small for the thinnest sheet does not hold the spot together.',
        },
        {
          q: 'You pull a spot weld apart and an oval disc tears out of the sheet: 6 mm one way and 5 mm the other. The requirement is at least 5.2 mm. The agreement is that both directions count. What do you do?',
          options: [
            'Compare 5 mm with the requirement: the smallest size',
            'Compare 6 mm with the requirement: the largest size',
            'Compare 5.5 mm with the requirement: the average',
            'Compare 11 mm with the requirement: the two sizes together',
          ],
          answer: 'Compare 5.5 mm with the requirement: the average',
          why: 'Such a disc is rarely nicely round. Taking one direction gives too kind or too strict a picture, so you take the average of the largest and the smallest size: here 5.5 mm. A clearly oval spot is a reason to check the gun, though.',
        },
        {
          q: 'You check a spot weld in two sheets with ultrasound. You only see echoes coming from the top sheet. What does that mean?',
          options: [
            'A good weld, melted through both sheets',
            'A stick weld: the sound returns',
            'Too much current during welding',
            'An extra thick weld between the sheets',
          ],
          answer: 'A stick weld: the sound returns',
          why: 'In a good weld the sheets are one piece, so the sound runs on to the underside of the bottom sheet. If it already comes back at the top sheet, there is still a gap. The sheets then merely stick together.',
        },
        {
          q: 'A smart spot welding control corrects the current while a weld is being made (adaptive). What does it measure to follow how the weld grows?',
          options: [
            'The resistance or how the tips move',
            'The sound that the gun makes',
            'The distance between two welds',
            'The temperature of the copper tips',
          ],
          answer: 'The resistance or how the tips move',
          why: 'As the metal melts, the resistance changes and the swelling metal pushes the tips apart slightly. That tells the control how far the weld is. It can then still adjust the current while the weld is being made.',
        },
        {
          q: 'A car plant makes thousands of spot welds a day and cannot break them all open. So there will be an inspection plan. What do you put in it? Select all that apply.',
          kind: 'all',
          options: [
            'Which spots are critical, such as at belts and seats',
            'How fast the robot moves between spots',
            'How often a gun is measured',
            'Which spots can be skipped when the line is behind',
          ],
          answers: [
            'Which spots are critical, such as at belts and seats',
            'How often a gun is measured',
          ],
          why: 'You can break open only a small part, so you choose where to look: first the spots that have to protect someone. Each gun wears at its own pace, so you measure per gun. When the line is behind, people rush. That is when skipping a check is most dangerous.',
        },
      ],
      practice: [
        {
          q: 'You can check a spot weld in four ways. What does each way do or show?',
          kind: 'match',
          pairs: [
            ['Peel test', 'A good weld tears a disc out of the sheet'],
            ['Chisel test', 'A wedge beside the weld, up to a set gap, without breaking it'],
            ['Ultrasonic', 'Echoes show whether the weld runs through both sheets'],
            ['Adaptive control', 'Measures each weld while it is being made'],
          ],
          why: 'A peel test says the most, but afterwards the part is ruined. The chisel goes in to a fixed gap, so a good weld survives it. Ultrasound damages nothing. Only the control looks at each weld, because it measures while welding.',
        },
      ],
      situation: {
        scene: 'A quality engineer wants to stop the daily teardown of car bodies. According to the supplier, the new adaptive weld controller “guarantees” every weld.',
        ask: 'What do you ask?',
        model: 'How well does the adaptive data match reality: have we compared the signals with torn-down and ultrasonically checked welds, for each stack-up? Which welds are safety-critical? And how do we notice drift if we no longer tear down? I would cut teardowns back to, say, once a week as a check on the controller, not drop them in one go.',
        rubric: [
          'Asks whether adaptive control has been validated against torn-down welds',
          'Asks about the critical welds',
          'Proposes fewer teardowns instead of stopping altogether',
        ],
      },
      sayIt: 'Explain to a quality manager in 60 seconds how you know a spot weld is good without tearing down every car.',
      terms: [
        {
          term: 'Peel test',
          def: 'Pulling two welded strips or parts apart and measuring the button of each weld.',
        },
        {
          term: 'Chisel test',
          def: 'Driving a wedge between the sheets next to the weld; destructive, or non-destructive up to a set gap.',
        },
        {
          term: 'Button',
          def: 'The round plug of weld metal that a good weld pulls out of the sheet in a peel test. In clinching: the pressed shape that hooks the sheets together.',
        },
        {
          term: 'Interfacial fracture',
          def: 'A weld that breaks straight through the weld plane instead of pulling out a button; suspect.',
        },
        {
          term: 'Adaptive control',
          def: 'Weld control that measures every weld while it is made and corrects current or time.',
        },
      ],
    },
    {
      id: 'eng.joining.spotlobe',
      gist: 'The weld lobe runs from the current for the minimum nugget up to expulsion; its width is your margin, and galvanised steel makes it narrower.',
      figure: 'eng.joining.spot',
      title: 'The weld lobe and difficult materials',
      pre: [
        {
          q: 'In spot welding, current makes the metal so hot that two sheets melt together. A car factory switches from steel to aluminium and suddenly needs far more current. Why?',
          options: [
            'Current runs easily through aluminium, so it gets less hot',
            'Aluminium is softer, so the gun squeezes the sheets too thin',
            'Aluminium melts at a higher temperature than steel does',
            'Aluminium is lighter, so the gun presses on it less hard',
          ],
          answer: 'Current runs easily through aluminium, so it gets less hot',
          why: 'Metal gets hot because it resists the current. Aluminium resists little, so the same current gives little heat. You need roughly two to three times the current of steel. Aluminium in fact melts at a lower temperature.',
        },
      ],
      parts: [
        {
          id: 'window',
          title: 'The weld window',
          teach: [
            'The weld lobe is a chart of current against weld time. At the bottom lies the current at which the nugget just reaches minimum size; at the top, the current at which expulsion starts. Its width in kA is your margin against tip wear, poor fit-up and coating variation.\n\nEngineers measure the lobe on test coupons for every stack-up, such as 1.2 mm on 1.0 mm or three sheets together, per ISO 14327 or AWS D8.9. A narrow lobe means little room for error.',
          ],
          why: [
            'Below a certain current no lens of the minimum size melts, and above another current the metal spits out. The range between is the window, and a wide window absorbs wear and variation.',
          ],
          simpler: [
            'A radio tuned to a strong station still sounds fine if you turn the dial a little. With a weak station the slightest turn gives only noise. The weld window is that range for the current: the wider it is, the more room for error.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coated',
          title: 'Galvanised steel and AHSS',
          teach: [
            'Galvanised steel needs more current and often a longer time. The zinc melts early, lowers the resistance between the sheets and attacks the copper; the lobe is narrower than on uncoated steel.\n\nAHSS, advanced high-strength steel such as dual-phase steel (hard grains in a soft matrix) and press-hardened boron steel, has higher resistance and strength. It needs more gun force and often a multi-pulse schedule: a few current pulses in a row, such as pre-pulse, weld pulse and post-heat. Interfacial fracture is more common here, so customer requirements differ.',
          ],
          why: [
            'Zinc melts early, lowers the resistance between the sheets and attacks the copper tips. So more current is needed and the window gets narrower, also because high-strength steel itself needs more force and pulses.',
          ],
          simpler: [
            'Road salt melts ice on the road at a lower temperature, but it also eats at your car. Zinc behaves that way: it melts early, changes how the current passes through the sheets and attacks the copper of the tips.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'alu',
          title: 'Spot welding aluminium',
          teach: [
            'Aluminium needs roughly two to three times the current of steel, in a shorter time: for 1.2 mm sheet TWI gives about 22 to 28 kA. The aluminium alloys with the copper, so the tips wear much faster than on steel.\n\nThat is why many aluminium body makers choose self-piercing rivets or adhesive instead of spot welding. Anyone who does spot weld aluminium needs heavy guns, frequent tip cleaning or dressing, and tight process control.',
          ],
          why: [
            'Aluminium conducts current and heat far better than steel, so less heat is produced per ampere and the heat escapes fast. That is why a lot of current is needed, and the aluminium alloys with the copper of the tips.',
          ],
          simpler: [
            'On the hob an aluminium pan heats quickly and passes the heat on again straight away, so you need a strong flame to get one spot really hot. Current in aluminium goes the same way: a lot of current is needed for a lens.',
          ],
          ask: ['r3'],
        },
        {
          id: 'manager',
          title: 'What a manager weighs',
          teach: [
            'What a manager weighs: which stack-up has the narrowest lobe, and how close to the edge are we running? What happens when purchasing picks another steel supplier or coating: do we measure the lobe again? Do the guns have enough current and force for the new material?\n\nA new model with more AHSS or aluminium can mean new guns, new weld schedules and weeks of trials. That belongs in the investment, not in the launch problems.',
          ],
          why: [
            'Every sheet combination has its own window, and a different material shifts the limits. Anyone who switches a steel, coating or model without measuring can end up welding outside the window without knowing.',
          ],
          simpler: [
            'Anyone who gives a shop a new kind of floor finds that the old sanding machine no longer fits: different floor, different tools and time for trials. A new material in the body likewise needs new guns and weld programs.',
          ],
          pictures: [
            {
              id: 'eng.joining.spotlobe.zinc',
              alt: 'Grid of the weld lobe by current, without zinc and on galvanised DP600: 6.9 to 9.1 kA against 7.6 to 9.0 kA.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'A window test on 1.2 mm galvanised DP600 (a dual-phase AHSS) on 1.0 mm sheet, at 300 ms weld time: the lens reaches the minimum size at 7.6 kA, spatter starts at 9.0 kA: a weld window of 7.6 to 9.0 kA. The same combination without a zinc layer had a window of 6.9 to 9.1 kA. Below the window the lens is too small, above it spatter starts.\n\nCommon practice: set the current in the upper part of the window, a few hundred amperes below spatter, because tip wear makes the lens smaller over time.',
            ask: 'Is the window with zinc wider or narrower than without, and where do you set the current?',
            reveal: 'Narrower: 1.4 kA wide against 2.2 kA without zinc, so over a third less margin. Set the current at, for example, 8.7 kA: 0.3 kA below spatter and 1.1 kA above the minimum. That 1.1 kA is all the room for wear, so the dresser and the stepper must be tight.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “On the old coating we had two kA of lobe, on this one barely one and a half. Set it at 8.7 and you’re three hundred amps from expulsion: one bad fit-up and it spits.”',
      recall: [
        {
          q: 'You test at which current a spot weld is big enough and at which current it starts to spatter. The two values lie close together. What does that tell you?',
          options: [
            'You have plenty of room and the process is stable',
            'The copper tips should actually get wider',
            'The sheets are too thick for the gun',
            'There is little room for wear and variation',
          ],
          answer: 'There is little room for wear and variation',
          why: 'The width of the window is your margin. A narrow window leaves little room for tip wear, poor fit-up and coating variation before the lens gets too small or spits out.',
        },
        {
          q: 'The weld window is the range of current in which a spot weld is big enough without spattering. A new coating makes it narrower. What does that mean? Select all that apply.',
          kind: 'all',
          options: [
            'There is less margin against wear of the copper welding tips',
            'There is more room to set the current high',
            'There is less margin against a gap between the sheets (poor fit-up)',
            'A small deviation reaches the edge of the window sooner',
          ],
          answers: [
            'There is less margin against wear of the copper welding tips',
            'There is less margin against a gap between the sheets (poor fit-up)',
            'A small deviation reaches the edge of the window sooner',
          ],
          why: 'With too little current the weld is too small, with too much it spatters. A narrow window means those two lie close together. A worn tip or a gap between the sheets is then enough to fall outside it. So check more often.',
        },
        {
          q: 'In spot welding the heat comes from the resistance between the two sheets. On zinc-coated steel a welder has to set more current than on bare steel. Why?',
          options: [
            'Coated sheet is thicker and so needs more',
            'Zinc is harder than steel and is difficult to press in',
            'Zinc blocks the current, like an insulating layer',
            'Zinc melts early and lowers the resistance in between',
          ],
          answer: 'Zinc melts early and lowers the resistance in between',
          why: 'The soft, molten zinc fills the small gaps between the sheets. The current then passes easily and makes less heat. With more current you make up for that. The zinc also wears the copper tips faster.',
        },
        {
          q: 'A factory now welds steel sheet with spot welding guns and is thinking about aluminium. Aluminium conducts current much better than steel and sticks to copper easily. What will be the biggest problem with the guns?',
          options: [
            'They give too much current and burn the sheet',
            'They need far more current and wear fast',
            'They do not get hot enough, as aluminium melts later',
            'They need a gas that protects the aluminium',
          ],
          answer: 'They need far more current and wear fast',
          why: 'What conducts current well gets less hot from it, so you need two to three times as much current. And the copper tips get dirty with aluminium and need dressing often. Existing guns often cannot handle that.',
        },
        {
          q: 'Purchasing will now order the sheets from another supplier, with a different coating. The thickness stays the same and the sheets are spot welded. What do you propose?',
          hint: 'Note what changes and what stays the same. Where is the coating during a spot, and what could that affect?',
          options: [
            'Leave the current: the thickness is the same anyway',
            'Test again at which current the weld is good',
            'Halve the squeeze force of the gun',
            'Switch to aluminium sheets right away',
          ],
          answer: 'Test again at which current the weld is good',
          why: 'A different coating shifts the limits of the window. Only measuring shows whether the current setting is still inside the window, before the fault is in production.',
        },
      ],
      practice: [
        {
          q: 'A welding robot joins sheets at single points: a gun squeezes them together and sends current through. What must you do differently, or expect, with each kind of sheet?',
          kind: 'match',
          pairs: [
            ['Plain steel without a coating', 'The easiest: current and time are not so critical'],
            ['Steel with a layer of zinc', 'More current, because the layer melts and spreads it'],
            ['Extra strong steel', 'Let the gun squeeze harder, because the sheet springs back'],
            ['Aluminium', 'The most current, and the tips of the gun wear fast'],
          ],
          why: 'Zinc melts between the sheets and makes the path for the current too easy, so more is needed. Strong steel springs back and asks for force. Aluminium conducts so well that it is hard to heat. Plain steel has none of these problems.',
        },
      ],
      situation: {
        scene: 'Purchasing at an automotive supplier is switching a body panel to a cheaper steel supplier with a different zinc coating. Launch is in six weeks. The production manager asks whether that is “just fine”.',
        ask: 'What do you ask?',
        model: 'Has the weld lobe been measured for the new stack-ups, and how wide is it compared with the old one? Where does our current sit in that lobe now? Do the weld schedules, the dressing interval or the stepper need to change too? I would run a lobe test before launch and have the first bodies checked ultrasonically more often. And who signs the release: quality, engineering or purchasing?',
        rubric: [
          'Asks for a new lobe test on the new coating',
          'Asks where the current setting falls in the lobe',
          'Plans extra checks on the first production and a clear release',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why a different zinc coating on the steel can affect spot welding.',
      terms: [
        {
          term: 'Weld lobe',
          def: 'The range of current and weld time between minimum nugget size and the start of expulsion; its width is your margin.',
        },
        {
          term: 'Stack-up',
          def: 'The sheets welded together, with their thickness, steel grade and coating; each has its own weld lobe.',
        },
        {
          term: 'AHSS',
          def: 'Advanced high-strength steel, such as dual-phase and press-hardened boron steel.',
        },
        {
          term: 'Multi-pulse schedule',
          def: 'A weld schedule with several current pulses in a row, for example for AHSS.',
        },
      ],
    },
    {
      id: 'eng.joining.defects',
      gist: 'Porosity comes from lost gas or dirt, lack of fusion from too little heat or too fast welding, and a crack is never accepted.',
      figure: 'eng.joining.ndt',
      title: 'Weld defects and their causes',
      pre: [
        {
          q: 'A weld will soon have to carry a heavy load. You inspect it with the naked eye. Which defect is the most dangerous then?',
          options: [
            'Metal drops stuck to the plate next to the weld',
            'A discoloured edge in the steel beside the weld',
            'A small groove along the edge of the weld',
            'Weld metal that lies on the plate but is not attached',
          ],
          answer: 'Weld metal that lies on the plate but is not attached',
          why: 'This is called lack of fusion: the weld looks smooth and neat, but has not melted together with the plate. You notice it only when a load comes on it. Drops, discoloration and a groove you can at least see, so you can have those assessed and repaired.',
        },
      ],
      parts: [
        {
          id: 'pores',
          title: 'Porosity: gas in the weld',
          teach: [
            'Porosity: gas bubbles trapped in the weld. Causes: the shielding gas was lost (a draught, low flow, spatter clogging the nozzle), or the metal was dirty, oily or wet, or zinc from a coating boiled off.\n\nPores at the surface you can see as pinholes; pores inside need X-ray or ultrasonic testing (sound pulses that echo off flaws). A few small pores are often allowed; a row of them is not.',
          ],
          why: [
            'Gas dissolved in the liquid metal cannot escape when it freezes and stays behind as a bubble. If the shielding gas fails or there is moisture, grease or zinc, gas or air gets into the weld pool.',
          ],
          simpler: [
            'In a pancake in the pan, bubbles rise and holes stay behind when the batter sets. The same happens in a weld: gas in the liquid metal can no longer escape as soon as it turns hard, and stays behind as a hole. Grease or moisture on the workpiece adds extra gas.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fusion',
          title: 'Lack of fusion: not melted together',
          teach: [
            'Lack of fusion: the weld metal sits on the part without melting into it, like glue on a greasy surface. Incomplete penetration: the weld did not reach the root, the bottom of the joint. Causes: too little heat, travelling too fast, the wrong torch angle, a badly prepared joint.\n\nThis is the most feared defect: a weld can look perfect outside and hide a flat, crack-like gap inside. Under repeated load it grows into a crack.',
          ],
          why: [
            'If the weld metal does not melt the workpiece, it only lies against it without fusing. Too little heat or too fast welding leaves the workpiece cold, and from the outside the weld still looks full.',
          ],
          simpler: [
            'A mat on a polished floor looks fixed, but it only rests there and slides at a push. Lack of fusion is like that: the weld metal lies on the part without being fixed into it. You cannot see it from outside, and under changing load the gap grows into a crack.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cracks',
          title: 'Cracks: hot and cold',
          teach: [
            'Cracks are never accepted. Hot cracks form as the weld freezes, down the middle of the bead (the line of weld metal). Cold cracks, also called hydrogen cracks, form hours after welding, in the heat-affected zone (the steel beside the weld that got hot) of high-strength steel; moisture brings in the hydrogen.\n\nThe cure: dry filler and preheating, warming the parts to for example 100 °C before welding. For thick welds and stronger steels, standards such as EN 1090 make the final crack check wait, often 16 to 48 hours.',
          ],
          why: [
            'Hot cracks form when the last liquid metal in the middle freezes and shrinkage pulls it apart. Cold cracks come from hydrogen out of moisture, which stays trapped in hard steel and makes it crack hours later.',
          ],
          simpler: [
            'Clay drying in the sun shrinks and cracks if the outside dries faster than the inside. A freezing weld contracts in the same way and sometimes tears in the middle. A hydrogen crack is the sneaky variant: it only shows up when the weld has long since cooled.',
          ],
          ask: ['r2'],
        },
        {
          id: 'distortion',
          title: 'Distortion from shrinkage',
          teach: [
            'Distortion: heat expands the metal and cooling shrinks it, so parts bend and angles close up. It is a defect of the part rather than of the weld. Remedies: jigs (holding frames) and clamps, pre-setting the parts at the opposite angle, a balanced welding sequence, and less heat.\n\nSpatter (metal drops stuck beside the weld) and small undercut (a groove melted along the weld edge) are usually cosmetic or minor.',
          ],
          why: [
            'Heated metal expands and shrinks again on cooling, but the cold metal around it holds the weld back. So the weld pulls the part out of shape, and a clamp or jig holds the part in place.',
          ],
          simpler: [
            'A wooden plank that gets wet on its underside bends because that side swells and the dry side does not. In welding only the weld heats up, then shrinks and pulls the part along. Clamping against the expected bend beforehand helps, like fixing the plank the other way round in advance.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'level',
          title: 'How big may a defect be?',
          teach: [
            'How big may a defect be? ISO 5817 sets limits in three quality levels: B (strictest, for example cranes and pressure parts), C (normal structural work) and D (light work). The drawing should say which level applies.\n\nEngineers argue about this: asking level B everywhere makes every weld slow and expensive; level D on a crane is dangerous. A good question: which quality level is on the drawing, and who chose it?',
          ],
          why: [
            'A stricter quality level allows less flaw, so more inspection, more careful work and more repair are needed. That costs time and money, so the level should match what a failure costs and must be on the drawing.',
          ],
          simpler: [
            'Apples for the fruit bowl must be smooth and without a blemish, while for juice a dented apple will do. So a weld that carries a lot of load gets a strict requirement, and a weld that does little gets a looser one. The strictest requirement everywhere makes everything slow and expensive.',
          ],
          ask: ['r4'],
        },
        {
          id: 'boom',
          title: 'A boom with fusion faults',
          example: {
            kind: 'worked',
            text: 'An excavator boom (the long arm): ultrasonic testing finds lack of fusion in 3 of 40 joints, all welded vertically upwards by the second shift.\n\nThe welding procedure says a travel speed of 300 mm per minute; measured is 405 mm per minute, 35% too fast, which drops the arc energy by 26%. The welders also skipped the weave, the side-to-side motion of the torch.\n\nWhy? After a robot breakdown the shift got a tighter target and sped up. Each repair means gouging out the bad weld (cutting it away with an arc and air), rewelding and retesting: about 3.5 hours. The fix is a realistic plan and travel-speed checks, not a talk about craftsmanship.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It looks beautiful from the outside, but the ultrasonic test shows no fusion on the side wall, the sloping edge of the plate: the weld never melted into it. They were running way too fast.”',
      recall: [
        {
          q: 'With one welder, the weld keeps failing to join the plate at the side of the seam. Gas, wire and settings are fine. What is the most likely cause?',
          options: [
            'The torch did not point well at that side',
            'The arc voltage was set too high',
            'The wire was too thick for the torch',
            'The plates were preheated too much',
          ],
          answer: 'The torch did not point well at that side',
          why: 'If the torch points away from the side, that edge does not get hot enough to melt. The weld metal then only rests against it. That is called lack of fusion, and from outside the weld can still look good.',
        },
        {
          q: 'In a workshop the welding torch blows gas over the weld to keep the air away. Yet today there are gas bubbles in the welds time after time. What is the most likely cause?',
          options: [
            'A draught blows the gas away, for example from an open door',
            'The welder moves too slowly, so that the weld gets too wide',
            'The steel was warmed up first, before the welding',
            'There is a thicker welding wire in the torch than yesterday',
          ],
          answer: 'A draught blows the gas away, for example from an open door',
          why: 'If air reaches the liquid steel, gas dissolves in it. When the metal freezes, that gas is trapped as bubbles. So close the door, put up a screen or clean the nozzle. Turning up the gas often does not help: it starts to swirl.',
        },
        {
          q: 'A weld in very strong steel looked good after welding. A day later there is a crack right next to the weld. What is it most likely?',
          options: [
            'A hot crack, from the weld freezing',
            'Porosity in the weld',
            'A cold crack, from hydrogen in the steel',
            'Distortion of the welded part',
          ],
          answer: 'A cold crack, from hydrogen in the steel',
          why: 'Hydrogen from moisture creeps into the steel during welding. Right next to the weld, strong steel has turned hard and brittle. The hydrogen needs hours to make a crack there, so you only see it later. A hot crack already forms as the weld freezes.',
        },
        {
          q: 'Weld seams shrink as they cool, and so pull a structure crooked. Two beams are joined with welds on both sides. How do you best keep them straight?',
          options: [
            'Weld with a much higher current',
            'Finish welding one side first',
            'Weld more slowly, with more heat',
            'Weld the two sides by turns',
          ],
          answer: 'Weld the two sides by turns',
          why: 'If you weld by turns, the shrinkage pulls equally hard both ways. What is left you absorb by setting the parts a little the other way beforehand. More heat, or finishing one side first, makes it worse.',
        },
        {
          q: 'How small weld flaws must be is laid down in a standard with three levels: from D (mild) to B (strict). What is true about choosing such a level? Select all that apply.',
          kind: 'all',
          options: [
            'The welder picks the level while welding',
            'The level is stated on the drawing or in the specification',
            'Level D suits a crane, because it is cheaper',
            'A crane needs a stricter level than a garden gate',
          ],
          answers: [
            'The level is stated on the drawing or in the specification',
            'A crane needs a stricter level than a garden gate',
          ],
          why: 'Only the designer knows how much force comes on the weld and what happens if it breaks. That is why the level is fixed beforehand. With a crane a break can cost lives, so B belongs there. The standard is ISO 5817.',
        },
        {
          q: 'In many welds of the night shift the weld metal is not properly attached to the plate. That began when the welding robots got a new program. What is the best first proposal?',
          kind: 'best',
          options: [
            'Send the night shift on a welding course',
            'Compare the new settings with the tested welding recipe',
            'Lower the quality requirement for those night welds',
            'Add more welders to keep up with the repairs',
          ],
          answer: 'Compare the new settings with the tested welding recipe',
          close: 'Send the night shift on a welding course',
          why: 'The defects arrived together with the new program, so you look there first. Comparing with the welding recipe (the WPS) is quickly done. A course for the night shift is the best step only if the settings are right and the defects stay with a few welders.',
        },
      ],
      practice: [
        {
          q: 'Four welds are rejected, each for a different defect. What usually causes each kind of defect?',
          kind: 'match',
          pairs: [
            ['Porosity', 'Shielding gas blown away or a dirty workpiece'],
            ['Lack of fusion', 'Too little heat or too fast welding'],
            ['Hydrogen crack', 'Moisture in hard steel, hours after welding'],
            ['Distortion', 'Shrinkage as the weld heat cools'],
          ],
          why: 'Bubbles form if air or dirt reaches the weld pool. If the edge of the plate does not melt along, the weld just lies against it. Hydrogen from moisture needs hours to push hard steel open. And shrinkage pulls everything crooked.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer of steel frames for cranes. The welding supervisor says: “Our welds look great, we check every one visually.” There’s no other inspection.',
        ask: 'What do you ask?',
        model: 'Visual checks catch surface defects, but lack of fusion and internal cracks can look perfect from outside. Which ISO 5817 quality level does the drawing or the customer ask for on these load-bearing welds, and what share gets ultrasonic testing, sound that finds flaws inside? If the answer is none, I’d like a sample of critical joints tested before we talk about anything else.',
        rubric: [
          'Points out that visual inspection misses internal defects',
          'Asks what the specification, standard or quality level requires',
          'Proposes a sample of internal testing (ultrasonic or X-ray) on critical welds',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds the four main weld defects and which one keeps welding engineers awake.',
      terms: [
        {
          term: 'Porosity',
          def: 'Gas bubbles trapped in the weld.',
        },
        {
          term: 'Lack of fusion',
          def: 'Weld metal that did not melt into the base metal or the previous layer; can be invisible from outside.',
        },
        {
          term: 'Hydrogen crack',
          def: 'Delayed crack in the heat-affected zone, caused by hydrogen (from moisture) and stress.',
        },
        {
          term: 'Preheating',
          def: 'Warming the parts before welding so they cool slower and hydrogen can escape.',
        },
        {
          term: 'Distortion',
          def: 'Bending or shrinking of the part from welding heat.',
        },
        {
          term: 'ISO 5817',
          def: 'Standard that sets how big weld defects may be, in quality levels B (strict), C and D.',
        },
      ],
    },
    {
      id: 'eng.joining.inspection',
      gist: 'Visual inspection comes first; then pick the method for the flaw you fear: PT or MT for the surface, UT or RT for the inside.',
      figure: 'eng.joining.ndt',
      title: 'Weld inspection, WPS and WPQR',
      pre: [
        {
          q: 'A welder starts on an important weld in a pressure vessel. He wants to know which wire, which gas, how much current and how many layers to use. In which document is that?',
          hint: 'Which of the four documents does a welder use, which an inspector and which a draughtsman?',
          options: [
            'In his welding certificate, which says what he can do',
            'In the inspection report of the weld',
            'In the welding instruction, the WPS',
            'In the drawing with the weld symbols',
          ],
          answer: 'In the welding instruction, the WPS',
          why: 'A WPS (welding procedure specification) is the recipe for one kind of weld. That way each welder makes it in the way that was tested. The certificate only says that the welder can do it, and the report comes after the weld.',
        },
      ],
      parts: [
        {
          id: 'vt',
          title: 'Look first: visual testing',
          teach: [
            'Visual testing (VT) comes first and is cheapest. The inspector checks weld size, undercut, surface pores, cracks and spatter. On a fillet weld, the triangular weld in the corner between two plates, the size is the throat thickness, the depth from the corner to the weld surface, measured with a weld gauge, a small metal template.\n\nVT only sees the surface. On most structural work every weld gets it.',
          ],
          why: [
            'Light reflected from the surface shows size, undercut and cracks directly, and a gauge measures them. Nothing from inside the metal reaches the eye, so deeper flaws need methods that look through the steel.',
          ],
          simpler: [
            'A doctor first looks at your throat and feels your neck before a scan is needed. That is quick and cheap and already shows a lot. A weld inspector likewise looks at the outside of the weld first, and only then picks a more expensive method.',
          ],
          ask: ['r4'],
        },
        {
          id: 'surface',
          title: 'Penetrant and magnetic: the surface',
          teach: [
            'Dye penetrant testing (PT): a red liquid is sprayed on and seeps into surface cracks; after wiping, a white powder layer, the developer, draws it out as red lines. Magnetic particle testing (MT) works on magnetic steel: the part is magnetised and fine iron powder gathers at cracks, also just below the surface.\n\nBoth are cheap and quick but only see the surface. Together with VT, UT and RT they are called NDT: non-destructive testing.',
          ],
          why: [
            'Penetrant creeps into a crack by capillary action and stays there when you wipe the surface. A crack in magnetic steel disturbs the magnetic field, and iron powder clings there.',
          ],
          simpler: [
            'Pour coloured water into a cup with a hairline crack and wipe the cup: the coloured line stays visible. That is how penetrant works. Sprinkle iron filings above a magnet and they cling where the field is strongest, and at a crack the same happens.',
          ],
          ask: ['r1'],
        },
        {
          id: 'inside',
          title: 'Ultrasonic and X-ray: the inside',
          model: { id: 'eng.joining.inspection.inside', after: 0 },
          teach: [
            'Ultrasonic testing (UT): a probe on the steel sends sound pulses in and listens for echoes from flaws inside, such as lack of fusion. It needs a trained operator who reads the echo screen.\n\nRadiography (RT) takes an X-ray picture through the weld; good for pores, but slow, and the area must be cleared for radiation safety. Ask which method suits the defect you fear: flat flaws show best on UT, round pores on RT.',
          ],
          why: [
            'Sound bounces back from an interface, so a flat flaw gives a clear echo. X-rays are weakened less by a hole than by metal, which is why pores show as spots on the image.',
          ],
          simpler: [
            'Flick a ceramic mug with your nail: a clean ring means it is whole, a dull clunk means a hidden crack. That is how ultrasonic finds a flat flaw inside. At a dentist’s X-ray everyone leaves the room, and on the picture you see cavities as dark spots.',
          ],
          ask: ['r2'],
        },
        {
          id: 'destructive',
          title: 'Destructive testing',
          teach: [
            'Destructive tests break samples. For spot welds, the chisel test and peel test pry the sheets apart; a good weld tears a button, a round plug of weld, out of the sheet, and you measure its diameter.\n\nA cut-and-etch section (sawing through a weld and etching it with acid) shows how deep it melted in. Bend and tensile (pulling) tests are used to approve welding procedures. All on samples: per shift, per robot or per batch.',
          ],
          why: [
            'You only see how strong a weld really is when you let it fail. So you break samples from a batch and infer from them how good the rest is. Every tested piece is gone afterwards.',
          ],
          simpler: [
            'A glass factory drops a bottle on the floor to see how much impact it takes. That bottle is broken afterwards, but you do learn whether the rest of the batch is strong enough. That is how you choose what to sacrifice for the sample.',
          ],
          ask: ['r0'],
        },
        {
          id: 'qualify',
          title: 'WPQR and WPS: proof and recipe',
          teach: [
            'A WPQR (welding procedure qualification record) proves a recipe works: a test piece is welded and tested under ISO 15614. The WPS (welding procedure specification) is the recipe derived from it, at the workstation: process, filler, gas, current and voltage ranges, position, preheat.\n\nWelders are qualified separately under ISO 9606, with a certificate per process and position. For most load-bearing steelwork under EN 1090 (the European standard for building steelwork) this is mandatory, along with a welding coordinator: the person who answers for welding quality.',
          ],
          why: [
            'A method is first welded and tested on a test piece, and that proof is the WPQR. The recipe with current and voltage ranges follows from it and is the WPS at the workstation.',
          ],
          simpler: [
            'An architect first builds a trial cottage and tests it. The building drawing that goes to the site follows from it. The trial cottage is the WPQR that proves it works, and the building drawing is the WPS the welder works from.',
          ],
          ask: ['r3'],
        },
        {
          id: 'plant',
          title: 'A body shop that measures smartly',
          example: {
            kind: 'worked',
            text: 'A body shop with 12 welding robots peel-tests one part per robot per shift: 32 welds, each button measured with a caliper (a sliding measuring tool), minimum 4.4 mm for 1.2 mm sheet. The destroyed parts cost 12 robots × 3 shifts × €140 = €5,040 a day.\n\nSo the plant adds handheld ultrasonic checks: 200 welds per shift without destroying anything, with the results plotted on a control chart per robot (a graph that shows drift over time).\n\nThe peel tests drop to once a day per robot, and are still used to check that the ultrasonic readings match real button sizes.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Is there a WPS, the welding recipe, for that joint, and is that welder qualified for vertical-up, welding upwards on an upright joint? Because the auditor will ask both.”',
      recall: [
        {
          q: 'A plant checks spot welds by pulling a part open now and then (a peel test). More robots and shifts are added. Why does that testing then get much more expensive?',
          options: [
            'A peel test needs its own probe for a robot',
            'The tips of the robot wear faster through a peel test',
            'An outside lab has to carry out the peel test',
            'The tested parts are broken and cannot be sold',
          ],
          answer: 'The tested parts are broken and cannot be sold',
          why: 'You test per robot and per shift. If more are added, you pull more good parts to pieces every day. That is why plants with large numbers often move to measuring with sound, because that leaves the part whole.',
        },
        {
          q: 'You are looking for a very fine crack that starts at the surface of a weld. The weld is in stainless steel that is not magnetic. Which method suits best?',
          options: [
            'Sprinkling iron powder and applying a magnet',
            'Letting a coloured liquid soak into the crack',
            'Taking an X-ray of the whole weld',
            'Driving a chisel in beside the weld',
          ],
          answer: 'Letting a coloured liquid soak into the crack',
          why: 'The coloured liquid creeps into the crack and comes out again during developing, so that you see a red line. That works on almost any metal and is called dye penetrant testing. The method with a magnet needs magnetic steel.',
        },
        {
          q: 'You suspect that a thick weld is not properly joined to the plate on the inside (lack of fusion). How do you find out without destroying the part?',
          options: ['Looking closely with a lamp (visual)', 'Red dye on the weld (dye penetrant)', 'Driving a chisel into the edge of the weld', 'Sending sound through the steel (ultrasonic)'],
          answer: 'Sending sound through the steel (ultrasonic)',
          why: 'Sound travels through the steel and bounces back where the metal is not joined. That is how you find a flaw inside. Looking and dye find what reaches the surface, and a chisel ruins the part.',
        },
        {
          q: 'A company wants to start welding a new kind of joint. That takes two documents: a WPQR and a WPS. What is each one for?',
          hint: 'One of the two comes from the lab, the other lies at the workplace. Which question does each answer?',
          options: [
            'The WPS proves that the method works; the WPQR tells the welder what to do',
            'The WPQR proves that the method works; the WPS tells the welder what to do',
            'The WPS proves the welder can do it; the WPQR proves the robot can',
            'The WPQR is for welding robots; the WPS is for people who weld by hand',
          ],
          answer: 'The WPQR proves that the method works; the WPS tells the welder what to do',
          why: 'First someone welds a test piece and a lab tests it: that is the WPQR, the proof that the method works. Then you write the WPS, the recipe for the welder. Without the proof the recipe is just an idea.',
        },
        {
          q: 'A steel staircase has been welded. The inspector looks at the welds with the naked eye and a small gauge. What can he judge that way? Select all that apply.',
          kind: 'all',
          options: [
            'The porosity deep in the middle of the weld',
            'The weld size, for example the throat of a fillet weld',
            'Lack of fusion inside the weld',
            'Undercut and cracks at the surface',
            'The stress in the weld after cooling',
          ],
          answers: [
            'The weld size, for example the throat of a fillet weld',
            'Undercut and cracks at the surface',
          ],
          why: 'The eye sees size, undercut, cracks and spatter at the surface. Pores and lack of fusion inside need ultrasonic or X-ray.',
        },
        {
          q: 'A welder is sent to weld a joint vertical-up, but the only WPS on the floor was qualified for the flat position. What does the welding coordinator say is the best action?',
          options: [
            'Stop: get a WPS and qualification that cover vertical-up',
            'Carry on: the position does not change the procedure',
            'Carry on: the welder has a certificate, which is enough',
            'Use the flat WPS but raise the current for the position',
          ],
          answer: 'Stop: get a WPS and qualification that cover vertical-up',
          why: 'Position is an essential variable: a qualification only covers the positions that were tested. Without a WPS that covers vertical-up the weld is not covered, however good it looks.',
        },
      ],
      practice: [
        {
          q: 'You look for flaws in welds without breaking them. Match each method to what it finds best.',
          kind: 'match',
          pairs: [
            ['Coloured liquid that creeps into gaps (PT)', 'Surface cracks on any metal'],
            ['Iron powder and a magnet (MT)', 'Cracks at or just below the surface of magnetic steel'],
            ['Sound that bounces back (UT)', 'Flat flaws inside, such as lack of fusion'],
            ['An X-ray picture (RT)', 'Round flaws inside, such as pores'],
          ],
          why: 'Liquid can only enter a crack that is open to the outside. A magnet also senses just below the surface. Sound bounces back well off a flat face inside. An X-ray mainly shows a hollow, because there is less metal in the way.',
        },
      ],
      situation: {
        scene: 'You’re at a steel construction client working under EN 1090. A new welder starts today on a load-bearing job. The supervisor says: “He’s got twenty years’ experience, he’ll be fine.”',
        ask: 'What do you ask?',
        model: 'Is he qualified under ISO 9606 for this process, material and position, and is his certificate in date? Is there a WPS for these joints at the workstation, backed by a WPQR? Experience is great, but under EN 1090 the auditor and the customer will ask for the paperwork, and without it the welds may have to be cut out.',
        rubric: [
          'Asks for the welder’s qualification for this process and position',
          'Asks for the WPS at the workstation and its WPQR',
          'Explains the consequence under EN 1090 without dismissing experience',
        ],
      },
      sayIt: 'Explain to a project sponsor in 60 seconds what a WPS and a welder qualification are, and why an audit asks for them.',
      terms: [
        {
          term: 'NDT',
          def: 'Non-destructive testing: checking welds without breaking them (VT, PT, MT, UT, RT).',
        },
        {
          term: 'Dye penetrant',
          def: 'Red liquid and a white developer that reveal fine surface cracks.',
        },
        {
          term: 'Ultrasonic testing',
          def: 'Sound pulses sent into the steel; echoes reveal flaws inside the weld.',
        },
        {
          term: 'WPS',
          def: 'Welding procedure specification: the recipe for how a specific weld must be made.',
        },
        {
          term: 'WPQR',
          def: 'Welding procedure qualification record: the test proof behind a WPS.',
        },
      ],
    },
    {
      id: 'eng.joining.ndt',
      gist: 'The designer or customer picks the quality level; ultrasonic finds flat flaws best, radiography round ones, and the tester must be qualified.',
      figure: 'eng.joining.ndt',
      title: 'NDT in practice and who chooses the quality level',
      pre: [
        {
          q: 'The heavier a steel structure is loaded, the smaller its weld flaws may be. There are three levels: D is mild, C is medium, B is strict. An ordinary hall falls in the second lightest of four classes (EXC2). Which level usually suits it?',
          options: ['B: the strict level', 'C: the medium level', 'D: the mild level', 'No level: the welder chooses'],
          answer: 'C: the medium level',
          why: 'An ordinary hall goes with the middle level, C. D is for very light work such as a shed, and B for bridges and stadiums. EN 1090-2 links class and level this way, unless the drawing says otherwise.',
        },
      ],
      parts: [
        {
          id: 'level',
          title: 'Who chooses the level',
          teach: [
            'Who chooses quality level B, C or D from ISO 5817? The designer or the customer, on the drawing. In structural steel the execution class gives a default: EN 1090-2 puts structures in classes from EXC1 (light) to EXC4 (bridges, stadiums), and links EXC1 to D, EXC2 to C and EXC3 to B.\n\nEN 1090-2 also sets how much extra NDT each weld type and class needs, as a percentage of the welds. Those numbers are in the project specification: read them there, not from memory.',
          ],
          why: [
            'The designer knows what a failure costs, so that person chooses the level and records it. The execution class sets a default in the standard, and the number of extra tests is in the project specification.',
          ],
          simpler: [
            'A sign by a school asks for a lower speed than a sign along the motorway, because an accident there is far worse. In the same way a heavily loaded structure gets a stricter quality level, and you record that in advance on the drawing.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ut',
          title: 'Ultrasonic with an angle probe',
          teach: [
            'Ultrasonic testing in practice: the operator places an angle probe next to the weld. It sends the sound into the steel at a slant, often at 45, 60 or 70 degrees, so it hits the weld side walls. His screen shows an A-scan: a line with peaks, each peak an echo from a flaw.\n\nHe compares the echo height with a reference from a calibration block and measures the length. UT finds planar flaws, such as lack of fusion and cracks, best, and works well on thick plate.',
          ],
          why: [
            'A beam sent in at an angle hits the weld side wall, where lack of fusion lies, and bounces back to the probe. The echo height measures the flaw, calibrated against a block with a known flaw.',
          ],
          simpler: [
            'A billiards player sees from the angle at which the ball bounces back where the cushion is. The angle probe sends sound into the steel at a slant so that it bounces off the weld side wall. From the peak on the screen the operator reads whether there is a flaw.',
          ],
          ask: ['r2'],
        },
        {
          id: 'rt',
          title: 'Radiography and magnetic',
          model: { id: 'eng.joining.ndt.rt', after: 0 },
          teach: [
            'Radiography (RT) takes an image through the weld, on film or a digital plate. Good for rounded flaws such as pores and slag, and you get a lasting record. But it misses planar flaws that do not lie along the beam, and the area must be cleared; that is why it is often done at night.\n\nMagnetic particle testing (MT) uses a magnet yoke and iron powder in liquid, on magnetic steel only. It finds cracks at and just below the surface, and is quick on fillet welds.',
          ],
          why: [
            'An X-ray beam shows a round pore well, but a thin flat crack lying across the beam hardly weakens the radiation. So a second method is needed for flat flaws, and the radiation means the area must be cleared.',
          ],
          simpler: [
            'A baggage scanner shows a round object in a suitcase well, but a thin sheet of paper lying across the beam hardly shows at all. In the same way radiography can miss a flat flaw that lies across the beam, and the area is cleared because of the radiation.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cert',
          title: 'Qualified testing',
          teach: [
            'Whoever tests must be certified to ISO 9712: level 2 performs and assesses the test, level 3 writes the procedures. A test by someone without a certificate, or too soon after welding, does not count: on high-strength steel there is a hold time against delayed hydrogen cracks.\n\nIf the test rejects a weld, it is repaired and tested again, and the specification says how many extra welds from the same welder or batch you then test.',
          ],
          why: [
            'The same peak on an echo screen can be a flaw or a harmless reflection, and only a trained operator can tell which. A test made too early also misses hydrogen cracks that appear later.',
          ],
          simpler: [
            'A gas pipe may only be signed off by an installer with accreditation and not by a handy neighbour, however good the intentions. In the same way a weld test only counts if the tester is certified and tests at the right moment.',
          ],
          ask: ['r3'],
        },
        {
          id: 'frame',
          title: 'A hall frame in EXC2',
          example: {
            kind: 'faded',
            text: 'A hall frame falls in EXC2. There are 160 butt welds loaded in tension. The project specification asks for 10% extra ultrasonic testing on those welds, which comes to 16 welds, assessed to level C, by an operator with ISO 9712 level 2, after the hold time.',
            ask: 'Who may carry out these tests and when, and what happens if two welds are rejected?',
            reveal: '10% of 160 = 16 welds. Two rejects: those two are ground out, rewelded and tested again. Then testing extends to more welds by the same welders, as the specification prescribes. And the welding coordinator looks for the cause: which flaw, which position, which welder.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s EXC2, so level C unless the drawing says otherwise. The spec asks ten percent UT on the butt welds in tension; if one fails, we test more of that welder’s work.”',
      recall: [
        {
          q: 'You plan ultrasonic testing of the welds in a bridge. It is in a higher execution class, with stricter requirements, than your previous hall. A colleague says: test the same percentage of welds as on the hall. What do you do?',
          options: [
            'Double it: a higher class means twice the share, so that is enough',
            'Keep it: the drawing’s quality level fixes the share, whatever the job',
            'Look it up again: the tester’s ISO 9712 level sets the share for this job',
            'Look it up again: this job’s class and weld types set their own share',
          ],
          answer: 'Look it up again: this job’s class and weld types set their own share',
          why: 'EN 1090-2 sets the extra testing per weld type and execution class, as a percentage of the welds. The numbers for this job are in its project specification, so you read them there instead of carrying over the last job.',
        },
        {
          q: 'A weld may contain small flaws. How many depends on the ISO 5817 quality level that applies to that weld. Who decides that level?',
          options: ['The designer or customer, on the drawing', 'The welder, while welding', 'The tester, while testing the weld', 'The welding coordinator, from experience with such welds'],
          answer: 'The designer or customer, on the drawing',
          why: 'The designer or customer knows how heavily the weld is loaded and what it costs if it breaks. So that person puts the level on the drawing, before any welding. The welder and the tester then work to it.',
        },
        {
          q: 'Two steel plates 25 mm thick have been welded together. You fear that deep inside, along the sloping side, the weld is not attached to the plate. How do you best examine that?',
          options: [
            'With an X-ray, straight down through the steel',
            'With a magnet and iron powder on the weld',
            'With sound sent into the steel at a slant',
            'With red liquid that seeps into cracks',
          ],
          answer: 'With sound sent into the steel at a slant',
          why: 'The flaw is a flat face along the sloping side of the weld. Sound that hits it straight on bounces back: ultrasonic testing. An X-ray often misses such a thin face. Magnet and liquid work at the surface.',
        },
        {
          q: 'A weld in a bridge is checked with ultrasound. The screen shows peaks that you must learn to read well. Who may do this check and say whether the weld is good?',
          options: [
            'A welder who has made such welds for years',
            'A tester with a certificate for this test',
            'The planner who knows which welds are next',
            'The customer who pays for the bridge and uses it',
          ],
          answer: 'A tester with a certificate for this test',
          why: 'A peak can be a flaw, but also simply the edge of the weld. Whoever mixes those up passes a dangerous weld. That is why the standard (ISO 9712) asks for an exam: with level 2 you may test and assess.',
        },
        {
          q: 'A company takes X-ray pictures of welds. The radiation goes through the metal and makes an image on film. A hollow lets more radiation through. What is true about it? Select all that apply.',
          kind: 'all',
          options: [
            'It is best at showing a flat crack across the beam',
            'You are left with a picture that you can keep',
            'Nobody may be close by when the picture is taken',
            'It fails on stainless steel, because that is not magnetic',
          ],
          answers: [
            'You are left with a picture that you can keep',
            'Nobody may be close by when the picture is taken',
          ],
          why: 'You can still look at the picture years later, but radiation is dangerous, so the surroundings must be empty. A flat crack across the beam takes away hardly any metal, so it does not stand out. Ultrasound is better for that.',
        },
        {
          q: 'Very strong steel can still crack days after welding. A colleague without a certificate tested such a weld with ultrasound at once and found nothing. A certified tester can come in three days. What do you do?',
          options: [
            'Let the colleague test again tomorrow, to be on the safe side',
            'Wait three days and then have that tester test the weld',
            'Approve it now, and let the tester do a sample check later',
            'Approve it now, as such a test would have shown a crack',
          ],
          answer: 'Wait three days and then have that tester test the weld',
          why: 'A crack may not have been there yet, and without training you easily misread the measurement. Testing again tomorrow does not solve the second point, and three days later there may still be a crack. Approving and checking later is dangerous: the weld is then already in use.',
        },
      ],
      practice: [
        {
          q: 'With sound you can look inside a weld: a flaw in the steel bounces it back. What goes with each part of such a test?',
          kind: 'match',
          pairs: [
            ['A peak on the screen', 'Something in the steel bounces the sound back'],
            ['A calibration block, a piece of steel with a known flaw', 'With this you compare how large the echo is'],
            ['An inspector at level 2', 'Does the test and judges the result'],
            ['An inspector at level 3', 'Writes down how the test must be done'],
          ],
          why: 'An echo only says something once you can compare it. So you first measure a calibration block with a known flaw. The assessing is done by someone at level 2, following a procedure that someone at level 3 wrote.',
        },
      ],
      situation: {
        scene: 'You are in a meeting with a steel fabricator’s customer. The frame is EXC2, but the customer wants “level B everywhere, to be safe”. The production manager looks at you.',
        ask: 'What do you ask?',
        model: 'Which welds are really critical, for example loaded in fatigue or tension? Level B everywhere means slower welding, more repairs and more NDT, and that has to go into the price and the plan. Can we put B on the drawing for those specific welds and C for the rest, as EXC2 prescribes? Let’s agree that in writing before production.',
        rubric: [
          'Asks which welds are really critical',
          'Makes the cost of level B everywhere visible',
          'Proposes a level per weld on the drawing, agreed in writing up front',
        ],
      },
      sayIt: 'Explain to a customer in 60 seconds what quality levels B, C and D mean and why you do not put everything on B.',
      terms: [
        {
          term: 'Execution class',
          def: 'EXC1 to EXC4 under EN 1090-2: how strict the requirements for a steel structure are, from light to bridges.',
        },
        {
          term: 'Angle probe',
          def: 'Ultrasonic probe that sends the sound into the steel at a slant, so it hits the weld side walls.',
        },
        {
          term: 'A-scan',
          def: 'The screen of an ultrasonic set: a line with peaks, where a peak is an echo.',
        },
        {
          term: 'Magnetic particle testing',
          def: 'MT: magnetising the steel and letting iron powder show where cracks sit at or just below the surface.',
        },
        {
          term: 'ISO 9712',
          def: 'Standard for certifying NDT personnel in levels 1, 2 and 3.',
        },
      ],
    },
    {
      id: 'eng.joining.weldrca',
      gist: 'Record every defect and put them in a Pareto; the pattern, such as welder, position, robot or batch, points toward the cause.',
      figure: 'eng.joining.ndt',
      title: 'Recurring weld defects, distortion and residual stress',
      pre: [
        {
          q: 'In many welds the weld metal is not properly attached to the plate. It happens with all welders and at all workplaces, but almost only when they weld from bottom to top. Where do you look for the cause first?',
          options: [
            'In the welding settings they use for it',
            'In the training of a few of the welders',
            'In the batch of wire now in use',
            'In the gas supply at one of the workplaces',
          ],
          answer: 'In the welding settings they use for it',
          why: 'The defect follows the position. So look at how people weld upwards and whether the recipe (the WPS) gives the right settings for that. A course fits if the defect sits with a few welders, the gas if it is one workplace, and the wire if other welds are bad too.',
        },
      ],
      parts: [
        {
          id: 'data',
          title: 'Record every defect',
          teach: [
            'A manager’s measure is the repair rate: the length of weld repaired divided by the length tested. To act on it, record every defect: the type with a code from ISO 6520-1 (401 is lack of fusion), the welder, the position, the joint, the shift, the WPS and, for robots, the program.\n\nPut that in a Pareto, a bar chart from big to small. How to then find a root cause is in the Engineering problem solving module; here it is about what welding data tell you.',
          ],
          why: [
            'A percentage alone does not say where it goes wrong. If you record the type, welder, position and shift for every defect, you can sort them and a Pareto shows which cause gives the most repairs.',
          ],
          simpler: [
            'A bicycle mechanic who writes down every flat tyre with the place of the leak sees after a while that most tyres leak at the valve. Without that list the mechanic would keep guessing. In the same way you record every weld defect so that the pattern becomes visible.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'pattern',
          title: 'The pattern points the way',
          teach: [
            'The pattern points the way. If the defect follows one welder, it is skill or instruction. If it follows a position, such as vertical-up, it is the technique or the WPS. If it follows one robot or one time of day, look at equipment, gas and fixture. If it follows a material batch, the supplier.\n\nThen put the parameter log next to the WPS. A course for everyone, without first looking at the data, rarely fixes anything.',
          ],
          why: [
            'A defect that moves with one factor points to that factor. If it moves with a welder, it lies with the person; if it moves with a machine, position or batch, it lies in the equipment, technique or material.',
          ],
          simpler: [
            'If parcels get lost with all drivers on the same delivery route, the route is to blame and not the driver. In the same way you look in weld defects for what they have in common: the same welder, the same position, the same robot or the same batch.',
          ],
          ask: ['r2'],
        },
        {
          id: 'stress',
          title: 'Residual stress',
          teach: [
            'Residual stress: after welding, stress stays in the part, because the weld shrinks and the cold metal around it holds it back. In restrained welds it reaches around the yield strength, the stress at which steel deforms permanently. If the part is machined later, that stress is released and it distorts.\n\nRemedies: less heat, a balanced welding sequence, intermittent welds where the drawing allows, and stress relieving before machining: heating the whole part slowly in a furnace and cooling it slowly.',
          ],
          why: [
            'A weld shrinks, but the cold metal around it holds it back, so stress stays locked in the part. If you later remove material, the balance is lost and the part pulls out of shape.',
          ],
          simpler: [
            'A tent has guy lines pulled tight. You see nothing move while everything is fixed, but if you untie a line the pole pulls crooked. In the same way stress hides in a welded part, and it is released as soon as you mill something out of it.',
          ],
          ask: ['r3'],
        },
        {
          id: 'overweld',
          title: 'Overwelding: the silent cost',
          model: { id: 'eng.joining.weldrca.overweld', after: 0 },
          teach: [
            'Overwelding, making a weld bigger than the drawing asks, is the silent cost. The weld metal in a fillet weld grows with the throat squared: a slightly bigger throat therefore costs much more wire and time, and gives more heat and distortion.\n\nThe questions you ask: what is our repair rate per product, what are the three biggest defects, what does one repair cost including gouging and retesting, and how much do we overweld?',
          ],
          why: [
            'The cross-section of a fillet weld is a triangle, and a triangle with a larger throat grows in two directions. So the weld metal grows faster than the throat itself.',
          ],
          simpler: [
            'A slice of pizza that gets slightly wider and also slightly taller holds much more pizza than you would expect by eye, because width and height grow together. In the same way a fillet weld with a throat a little too big costs far more wire and time than the drawing needed.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quarter',
          title: 'A machine builder after a quarter',
          example: {
            kind: 'faded',
            text: 'A machine builder tested 2,400 metres of weld in a quarter. 62 metres were repaired: 41 m lack of fusion, 12 m undercut and 9 m porosity. Of the 41 m of lack of fusion, 33 m is in vertical-up welds, spread over all welders.\n\nOn top of that, the inspector measures fillet welds with a throat larger than the drawing asks for.',
            ask: 'What is the repair rate, where is the cause, and what does the overwelding mean?',
            reveal: 'The repair rate is 62 of 2,400 metres: 2.6%. Lack of fusion is 41 of 62 metres, about two thirds of the repairs, and 33 of those 41 metres is vertical-up, spread over all welders: the cause is the technique or the WPS for that position, not one person. Check the travel speed and settings there; a pulsed arc can help. Overwelding: a throat that is a little too big costs far more weld metal, so time and wire can be won there too.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “We’re at 2.6% repairs and two-thirds is lack of fusion in vertical-up. It isn’t one welder, it’s all of them: look at the travel speed in that position.”',
      recall: [
        {
          q: 'A welding department repaired more metres of weld this quarter than last quarter. Much more weld was tested too, while production stayed the same. You want to know whether quality is really worse. Which figure do you compare?',
          options: [
            'The repaired metres per welder this quarter',
            'The repaired metres per shift this quarter',
            'The repaired metres per product this quarter',
            'The repaired metres per tested metre of weld',
          ],
          answer: 'The repaired metres per tested metre of weld',
          why: 'If you test more you find more defects, even when the welds are just as good. So divide by what was tested: that is the repair rate. Per product seems fair and works if you test the same amount each time, but that is exactly what changed here.',
        },
        {
          q: 'A welder makes a fillet weld thicker than the drawing asks, over its whole length: the throat (the thickness of the weld) is larger. What happens to the amount of weld metal?',
          options: [
            'It grows by the same percentage as the throat',
            'It grows by a larger percentage than the throat',
            'It grows less, because the weld stays as wide as before',
            'It stays the same, because the weld gets narrower',
          ],
          answer: 'It grows by a larger percentage than the throat',
          why: 'The cross-section of a fillet weld is a triangle, and it gets higher and wider at the same time. Growing by the same percentage is right if you make the weld longer, because then only one size grows. So a slightly thick weld costs a lot of extra wire, time and heat.',
        },
        {
          q: 'Porosity occurs on robot 3, on all shifts, and not on the other robots. Where do you look first?',
          options: [
            'At the supplier of the steel for the robots',
            'At the welder who often stands at robot 3',
            'At the equipment of robot 3: gas, nozzle and fixture',
            'At the welding procedure that is shared by the robots',
          ],
          answer: 'At the equipment of robot 3: gas, nozzle and fixture',
          why: 'The defect follows one robot and not the shift or the material, so the cause is in that robot. Gas, nozzle and fixture are the first suspects with porosity.',
        },
        {
          q: 'A welded frame is straight and has been lying still for weeks. Someone mills a layer off one side, and then it is crooked. It still held stress from the welding. What prevents this next time?',
          options: [
            'Heating the frame slowly in an oven before milling',
            'Letting the frame rest for a few weeks before milling',
            'Clamping the frame at more points during milling',
            'Pressing the frame straight again after milling',
          ],
          answer: 'Heating the frame slowly in an oven before milling',
          why: 'Those stresses kept each other in balance. Mill one side away and the frame bends. Slow heating and cooling takes out most of the stress: stress relieving. Resting did not help here, and clamping keeps the frame straight only while it is held. Clamping does help against vibration.',
        },
        {
          q: 'A workshop wants to know where its weld defects come from. What do you write down for each defect, so that you see a pattern after a while? Select all that apply.',
          kind: 'all',
          options: [
            'The name of the customer on the drawing',
            'The type of defect, with a code from ISO 6520-1',
            'The welder and the position of the weld',
            'The colour of the welder’s helmet',
            'The shift and the welding recipe, with robots also the program',
          ],
          answers: [
            'The type of defect, with a code from ISO 6520-1',
            'The welder and the position of the weld',
            'The shift and the welding recipe, with robots also the program',
          ],
          why: 'If a defect keeps turning up with one welder, one position, one shift or one recipe, you know where to look. The name of the customer and the colour of the helmet have no effect on the weld.',
        },
        {
          q: 'In a welding shop a larger share of the welds needs repair this quarter than before. For each repair they noted which defect it was and where, but nobody has looked at that yet. What is the best first step?',
          kind: 'best',
          options: [
            'Organise a course for the welders with many repairs',
            'Count which defects occur most often, and where',
            'Go through the recipes of the welds, the oldest first',
            'Extend the weld testing, on light work as well',
          ],
          answer: 'Count which defects occur most often, and where',
          close: 'Organise a course for the welders with many repairs',
          why: 'A bar chart of defects and places shows where the rise comes from. Only then do you choose a measure. A course is the right step if the defects turn out to come from the manual work of certain welders. You do not know that yet, and may be tackling the wrong cause.',
        },
      ],
      practice: [
        {
          q: 'You are looking for the source of weld defects. Where do you look first for each pattern?',
          kind: 'match',
          pairs: [
            ['The defect is mostly with one welder', 'The skill or instruction of that person'],
            ['The defect is mostly in one welding position', 'The technique or welding instruction for that position'],
            ['The defect is mostly with one robot', 'The equipment, gas or fixture there'],
            ['The defect is mostly in one batch of material', 'The supplier of that material'],
          ],
          why: 'Look for what all the flaws have in common. If the flaw goes along with the person, it is in that person’s work. If it stays with the robot, also with another shift, it is there. That way you need not investigate everything at once.',
        },
      ],
      situation: {
        scene: 'The plant manager of a machine builder says: “Weld repairs are going up. We’re sending all welders on a course.” A budget of €40,000 is ready.',
        ask: 'What do you ask before the money is spent?',
        model: 'What do the data say: which defects, with which welders, in which positions, on which robots and in which shifts? If it is one position, targeted training on that technique or a change to the WPS helps more than a course for everyone. Do the real settings match the WPS? And what does one repair cost, so we know what fixing it is worth? Let’s first build a Pareto of the last quarter.',
        rubric: [
          'Asks for defect data by type, welder, position and shift',
          'Wants the real settings put next to the WPS',
          'Ties the fix to the cause and to the cost per repair',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how you get from repair data to the real cause of weld defects.',
      terms: [
        {
          term: 'Repair rate',
          def: 'The length of weld repaired divided by the length tested.',
        },
        {
          term: 'ISO 6520-1',
          def: 'Standard that classifies and numbers weld defects, such as 401 for lack of fusion.',
        },
        {
          term: 'Residual stress',
          def: 'Stress left in the part after welding, from shrinkage that is held back.',
        },
        {
          term: 'Stress relieving',
          def: 'Heating the part slowly in a furnace and cooling it slowly to lower residual stress.',
        },
        {
          term: 'Overwelding',
          def: 'Making a weld bigger than the drawing asks; it costs wire and time and gives more distortion.',
        },
      ],
    },
    {
      id: 'eng.joining.bolts',
      gist: 'The strength class gives tensile strength (first number times 100) and yield strength; a bolt fails in the thread, so you use the stress area.',
      title: 'Bolts and nuts: what you see and what the numbers mean',
      pre: [
        {
          q: 'A bolt head is stamped 10.9. What does that tell you?',
          options: [
            'The length of the bolt in millimetres',
            'The strength: tensile and yield strength',
            'The tightening torque it needs, in Nm',
            'The coating, for example whether the bolt is galvanised',
          ],
          answer: 'The strength: tensile and yield strength',
          why: 'The first number times 100 is the stress at which the bolt breaks: 1,000 MPa, so 1,000 newtons per mm². The number after the point says at what share of that it stretches for good: 0.9, so 900 MPa.',
        },
      ],
      parts: [
        {
          id: 'names',
          title: 'What a bolt’s name says',
          model: { id: 'eng.joining.bolts.names', after: 0 },
          teach: [
            'A bolted joint has three parts: the bolt with its head and thread, the nut, and usually a washer under the nut. If the bolt goes into a threaded hole in the part itself, it is called a screw.\n\nThe size is in the name. M10 × 1.5 × 40 is a metric thread 10 mm across, with a pitch of 1.5 mm, and 40 mm long. The pitch is the distance between two thread crests: how far the nut moves along per turn.',
          ],
          why: [
            'A metric thread has a fixed distance between the thread crests, the pitch. Turn the nut one revolution and it moves exactly that far, so the name fixes diameter, pitch and length.',
          ],
          simpler: [
            'On a spiral staircase you climb a fixed height with every turn, however you walk. A thread works the same way: with every revolution the nut moves a fixed distance, the pitch. So the name of the bolt only needs to give the size and that distance.',
          ],
          ask: ['r1'],
        },
        {
          id: 'class',
          title: 'The strength class on the head',
          teach: [
            'The head shows the property class, such as 8.8 or 10.9 (ISO 898-1). The first number times 100 is the tensile strength: the stress at which the bolt breaks, in MPa (newtons per mm²). The second is the ratio of yield strength to tensile strength; yield strength is where the bolt starts to stretch for good.\n\nSo 8.8: 800 MPa and 0.8 × 800 = 640 MPa. And 10.9: 1,000 MPa and 900 MPa. The nut has its own class, 8 or 10, which must match the bolt.',
          ],
          why: [
            'The material and its heat treatment set two values: the tensile strength and the yield strength. The class puts those in two numbers on the head, so you do not have to measure.',
          ],
          simpler: [
            'A paperclip that you bend a little springs back. Bend it further and it stays crooked: that is the yield strength. Bend it further still and it breaks: that is the tensile strength. The class on the head of a bolt gives those two limits.',
          ],
          pictures: [
            {
              id: 'eng.joining.bolts.classes',
              alt: 'Table of property classes 8.8 and 10.9 with their tensile strength and yield strength in MPa.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'stress',
          title: 'The stress area',
          model: { id: 'eng.joining.bolts.stress', after: 0 },
          teach: [
            'A bolt does not break across its full cross-section but in the thread, where there is less material. So engineers use the stress area: the cross-section the thread really carries, from a table.\n\nForce is stress times area. An M10 in class 8.8 starts to yield at about 37 kN: the weight of almost four tonnes.',
          ],
          why: [
            'The thread has grooves, so there is less material there than in the smooth shank. A bolt fails at its weakest spot, so you use the cross-section of the thread and not that of the shank.',
          ],
          simpler: [
            'A chocolate bar breaks along the grooves, where it is thinnest, and not in the thick piece beside it. A bolt likewise breaks in the thread, because there are grooves in the metal there. That is why you use the cross-section of the thread for the force.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'loose',
          title: 'A nut that stays tight',
          teach: [
            'How do you stop a nut working loose? The best answer is enough preload: the clamping force of the stretched bolt. On top of that there is thread locking, an adhesive that cures in the thread, and lock nuts with a plastic ring that resists turning. Split spring washers do not help in vibration tests.\n\nWatch the material and finish too: zinc-plated, black or stainless (A2-70, where 70 stands for 700 MPa) each need their own tightening torque.',
          ],
          why: [
            'Preload presses the parts together so hard that they cannot slip, and then the nut does not turn back. A spring washer does not supply that force, so it does not help; thread locker brakes the thread further.',
          ],
          simpler: [
            'A clothes peg that clamps hard on your flannel does not slide off, even when the line shakes. A nut stays put in the same way when the bolt clamps the parts together hard enough. A layer of glue in the thread brakes the turning further.',
          ],
          ask: ['r3'],
        },
        {
          id: 'bin',
          title: 'Bolts of the wrong class',
          example: {
            kind: 'worked',
            text: 'A fitter finds M12 bolts stamped 8.8 in the bin, but the drawing asks for 10.9. How much does that matter? The 8.8 starts to yield at about 54 kN, the 10.9 only at about 76 kN.\n\nSo the 8.8 yields at only about 70% of what the designer counted on. Tightened to the torque for 10.9, it may stretch for good. Conclusion: keep bolts separate by class in the stores, and check the class on the head at first-off inspection, the check on the first part of a run.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What fitters say: “Check the head: does it say 8.8 or 10.9? They look exactly alike, but the 10.9 can go a lot tighter.”',
      recall: [
        {
          q: 'A bolt is marked 8.8. It breaks at a tensile stress of about 800 MPa. A drawing asks for bolts marked 12.9. At roughly which tensile stress do those break?',
          options: ['1,200 MPa', '129 MPa', '1,080 MPa', '120 MPa'],
          answer: '1,200 MPa',
          why: 'The number before the point times a hundred is the tensile strength: 8 gives 800, so 12 gives 1,200 MPa. The number after the point says what share of it you can use before the bolt stretches for good: here 0.9, so 1,080 MPa.',
        },
        {
          q: 'You look for a nut to go with a bolt. The drawing says M8 × 1.25. The M is for metric. What do the two numbers say?',
          options: [
            'The strength of the bolt and how long it is',
            'The length of the bolt and how thick it is',
            'The thickness of the bolt and the distance between threads',
            'The class of the nut and how tight you turn it',
          ],
          answer: 'The thickness of the bolt and the distance between threads',
          why: 'The pitch is how far a nut moves on per turn. Nut and bolt must match in thickness and in pitch, or the nut jams after a few turns. There is also an M8 with a finer thread. Look at your bike: the left pedal has a left-hand thread, or it could work itself loose.',
        },
        {
          q: 'A bolt has a smooth shank and a threaded part. When an engineer wants to know how much the bolt can carry, he uses the cross-section of the threaded part. Why?',
          hint: 'Picture pulling a bolt until it snaps. Where would you expect the break, and what does that mean for the sum?',
          options: [
            'Because the nut carries the force of the bolt',
            'Because the head of the bolt is weaker than the thread',
            'Because the standard demands a safety factor on the bolt',
            'Because the bolt breaks in the thread, where there is less steel',
          ],
          answer: 'Because the bolt breaks in the thread, where there is less steel',
          why: 'The grooves of the thread cut away steel, so the bolt is thinnest there and breaks there first. If you use the thicker shank, the bolt seems stronger than it is. The size in the thread is called the stress area.',
        },
        {
          q: 'A vibrating machine has a nut that keeps working loose. What best keeps it in place?',
          options: [
            'Putting a spring washer under the nut',
            'Putting a second flat washer under the nut',
            'Tightening the nut again with a spanner at fixed times',
            'Tightening the bolt firmly enough, maybe with glue',
          ],
          answer: 'Tightening the bolt firmly enough, maybe with glue',
          why: 'If the bolt clamps hard enough, the parts cannot slide along each other, and without sliding the nut does not turn loose. Adhesive in the thread adds certainty. Tightening it regularly helps only briefly: the cause remains. Spring washers look handy, but in vibration tests they do nothing.',
        },
        {
          q: 'An engineer works out at which pulling force a bolt breaks. The bolt has a smooth shank and below it a screw thread. Which advice is right? Select all that apply.',
          kind: 'all',
          options: [
            '“Take the smooth shank, because the force runs through it”',
            '“Look up the tensile stress area in a table, per thread size”',
            '“Take the head, because that is where the bolt pulls”',
            '“Work with the threaded part, that has the least material”',
          ],
          answers: [
            '“Look up the tensile stress area in a table, per thread size”',
            '“Work with the threaded part, that has the least material”',
          ],
          why: 'The force runs through the whole bolt, but it breaks where it is thinnest: in the thread. The stress area is the surface that really carries there. If you use the smooth shank, you think the bolt can carry more than is true, and that is dangerous.',
        },
        {
          q: 'The drawing asks for a steel bolt of class 8.8 (800 MPa). A fitter finds one stamped A2-70. That is stainless steel of 700 MPa. What does that mean for the joint?',
          options: [
            'It is a stronger bolt, so you can tighten it just as hard',
            'It is a weaker bolt, so the old tightening torque does not hold',
            'It is just as strong, as it is a steel bolt too',
            'It is just as strong, as 70 is the length of the thread',
          ],
          answer: 'It is a weaker bolt, so the old tightening torque does not hold',
          why: 'The bolt is less strong, and stainless also rubs differently in the thread. If you tighten it as hard as the 8.8, it may stretch too far or seize. So report it and find out which bolt and which torque belong here.',
        },
      ],
      practice: [
        {
          q: 'A manufacturer pulls a bolt harder and harder until it breaks. The report uses four terms. What does each one mean?',
          kind: 'match',
          pairs: [
            ['Pitch', 'The distance between two thread crests'],
            ['Tensile strength', 'The stress at which the bolt breaks'],
            ['Yield strength', 'The stress at which the bolt stretches for good'],
            ['Stress area', 'The cross-section the thread really carries'],
          ],
          why: 'If you pull harder and harder, the bolt first springs back. At the yield strength it stays longer, and at the tensile strength it breaks. You calculate that with the steel that really carries: in the thread that is less than in the smooth shank.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk at a maker of conveyor systems. In a bin at assembly, M12 bolts are mixed: 8.8, 10.9 and a few with no marking. The team leader says: “A bolt’s a bolt.”',
        ask: 'What do you say, and what do you suggest?',
        model: 'A bolt is not just a bolt. An M12 in 8.8 yields at around 54 kN, in 10.9 only at around 76 kN. If someone tightens an 8.8 to the torque for 10.9, it may stretch for good. Bolts with no marking tell you nothing, so they go. My suggestion: separate bins per class with a clear label, and check the class at first-off inspection.',
        rubric: [
          'Explains that the class on the head states the strength',
          'Names the risk of the wrong class at the specified torque',
          'Suggests separating by class and a check',
        ],
      },
      sayIt: 'Explain to a new fitter in 60 seconds what M10 × 1.5 and 8.8 on a bolt mean.',
      terms: [
        {
          term: 'Property class',
          def: 'Code on the head, such as 8.8 or 10.9: first number × 100 is the tensile strength in MPa, the second the yield-to-tensile ratio.',
        },
        {
          term: 'Pitch',
          def: 'Distance between two thread crests; how far the nut moves per turn.',
        },
        {
          term: 'Yield strength',
          def: 'The stress at which metal, for example in a bolt, starts to stretch for good; 640 MPa for an 8.8 bolt.',
        },
        {
          term: 'Stress area',
          def: 'The cross-section the thread actually carries, from a table; 58 mm² for M10.',
        },
        {
          term: 'Thread locking',
          def: 'Adhesive that cures in the thread and stops the nut working loose.',
        },
      ],
    },
    {
      id: 'eng.joining.bolting',
      gist: 'Preload holds a joint together, not the torque; roughly 90% of the tightening torque is lost to friction.',
      film: 'eng.joining.bolting',
      figure: 'eng.joining.bolt',
      title: 'Bolted joints: torque and preload',
      pre: [
        {
          q: 'You tighten a bolt with a torque wrench. Much of your turning force is lost to friction, under the bolt head and in the thread. What is left stretches the bolt and clamps the parts. Roughly how much is that?',
          options: ['About 85–90%', 'About 45–55%', 'About 70–80%', 'About 10–15%'],
          answer: 'About 10–15%',
          why: 'About half is lost under the head and some 40% in the thread. Because so little is left, a small change in friction has a big effect. So a drop of oil can raise the clamping force a lot.',
        },
      ],
      parts: [
        {
          id: 'preload',
          title: 'Preload holds the parts',
          teach: [
            'A bolt works like a stiff spring: tightening the nut stretches the bolt a fraction of a millimetre, and that tension, the preload, clamps the parts together. Preload, also called clamp load, is what holds the joint, not torque.\n\nTorque is the turning force on the wrench, in Nm (newton-metres): 50 Nm is a push of 200 N, about 20 kg, on a wrench 25 cm long.',
          ],
          why: [
            'Tightening stretches the bolt a fraction, and that stretched bolt pulls the parts together like a spring. That clamp force holds the joint together, the torque is only the turning force on the wrench.',
          ],
          simpler: [
            'A rubber band around a bundle of pens stretches a little and so holds the bundle together. A bolt works that way: tightening stretches it and that pulls the parts together. The stretch counts, not how hard you pulled on the wrench.',
          ],
          ask: ['r4'],
        },
        {
          id: 'class',
          title: 'An M10 and its limits',
          teach: [
            'An M10 bolt has a metric thread 10 mm across. Grade 8.8, stamped on the head, means a tensile strength, the stress at which it breaks, of 800 MPa (newtons per mm²) and a yield point, where it starts to stretch for good, at 80% of that: 640 MPa.\n\nWith normal friction, about 49 Nm of torque gives an M10 8.8 bolt about 25 kN of preload: roughly the weight of 2.5 tonnes. It yields at about 37 kN.',
          ],
          why: [
            'The strength class says how much stress the bolt can take, and that fixes how much preload is safe. You stay well below the yield point, otherwise the bolt stretches for good and loses clamp force.',
          ],
          simpler: [
            'On a lifting sling the maximum load you may lift is printed, and you stay well below it. On the head of a bolt the class is printed in the same way, saying how much stress it can take, and you keep the preload well below that.',
          ],
          ask: ['r5'],
        },
        {
          id: 'friction',
          title: 'Friction eats the torque',
          teach: [
            'Torque is only an indirect measure. Roughly 50% goes into friction under the head, 40% into friction in the thread, and only 10% into stretching the bolt.\n\nChange the friction with oil, a different coating, dirt or rust, and the same torque gives 25 to 30% more or less preload. An oiled bolt tightened to a dry torque can be stretched past its yield point. Even in good conditions, torque control typically scatters preload by about ±25%.',
          ],
          why: [
            'Thread and head face slide along each other, and that friction eats most of the torque. If the friction changes through oil, coating or rust, more or less is left for the preload.',
          ],
          simpler: [
            'You push hard on a door with rusty hinges, but it hardly moves: nearly all the force goes into friction. A bolt works that way: most of the torque disappears in friction, and what is left makes the preload.',
          ],
          ask: ['r0', 'r1', 'r3'],
        },
        {
          id: 'tools',
          title: 'Tools and checks',
          teach: [
            'Tools: click wrenches for hand work, pulse tools (air tools that tighten in short bursts) and nutrunners: electric spindles that control and record torque and angle. In car assembly, results for safety joints like wheels and brakes are stored per car.\n\nTorque-angle tightening, a low torque that pulls the parts together and then a fixed extra angle, is more accurate. Audits check breakaway torque, the torque at which a tightened bolt starts to turn further, with a calibrated (regularly checked) wrench, or use paint marks across bolt and part.',
          ],
          why: [
            'A nutrunner measures torque and angle and records them, so you can see afterwards whether a joint was tightened well. The breakaway torque shows what clamp force is really there.',
          ],
          simpler: [
            'A kitchen scale shows how much flour you really weighed, instead of scooping by eye. A calibrated wrench or nutrunner shows in the same way how well a bolt was tightened, and it keeps the result.',
          ],
          ask: ['r6'],
        },
        {
          id: 'loosen',
          title: 'Why bolts come loose',
          teach: [
            'Why bolts loosen: vibration that lets the joint slip sideways, which turns the nut back; settling, where rough surfaces or paint under the head flatten and preload is lost; and too little preload to begin with.\n\nRemedies: the right preload, longer bolts (they stretch more, so settling costs less), heads with a wide flange, no paint in the joint. Split spring washers do not help in vibration tests; thread-locking adhesive does. A good question: what preload do we need, and how do we know we get it?',
          ],
          why: [
            'Vibration makes the parts slip sideways, and with too little preload the nut then turns back. Settlement slackens the bolt as rough surfaces or paint are pressed flat, and a longer bolt stretches more, so it loses less.',
          ],
          simpler: [
            'A cushion in a sofa sinks in after much use and the sofa then feels looser. A bolted joint loses preload in the same way when rough surfaces or paint under the head are pressed flat. You notice it least when the bolt is long and gives a lot.',
          ],
          ask: ['r2'],
        },
        {
          id: 'audit',
          title: 'A loose seat frame',
          film: true,
          example: {
            kind: 'worked',
            text: 'A car seat frame is fixed with four M10 bolts; the torque set on the nutrunner is 50 Nm ±10%. The shift audit measures breakaway torque on five cars: 53, 52, 31, 54 and 52 Nm. Breakaway normally reads close to the tightening torque, often a little above, so 31 is a problem.\n\nThe nutrunner log shows four OK results for that car, but two of them on the same bolt: the operator hit an already tightened bolt again, which reads OK instantly, and the fourth bolt was only tightened by feel with an ordinary hand wrench.\n\nThe fix: position control on the tool, so it counts each bolt location only once.',
          },
          ask: ['r7', 'c0'],
        },
      ],
      said: 'What engineers say: “The tool says fifty newton-metre, fine, but what’s the clamp load, the actual preload? Somebody oiled those bolts, so we’re way over.”',
      recall: [
        {
          q: 'The preload (the pull you put into a bolt by tightening) varies too much from bolt to bolt. Your team will tightly control the friction in the thread, but not under the bolt head. What do you say?',
          options: [
            'Enough: the thread does the clamping, so that friction counts',
            'Not enough: a rough face under the head adds grip, and so more preload',
            'Enough: the head slides a little, and the wrench torque covers that',
            'Not enough: even more turning effort is lost under the head than in the thread',
          ],
          answer: 'Not enough: even more turning effort is lost under the head than in the thread',
          why: 'Roughly half of the torque goes into friction under the head, more than the 40% in the thread. A change in that face therefore changes the preload at the same torque, so control it as well.',
        },
        {
          q: 'A fitter sets his torque wrench to 50 Nm and tightens ten identical bolts with it. What does he now know about how hard they clamp?',
          options: [
            'The same torque can give very different clamp forces, as friction varies',
            'The same torque gives the same clamp force on any bolt of that same size',
            'A higher torque gives a lower clamp force, because the friction rises with it',
            'The clamp force follows from the strength class, not from the friction',
          ],
          answer: 'The same torque can give very different clamp forces, as friction varies',
          why: 'Most of the torque is lost to friction under the head and in the thread, and that friction differs per bolt. So the same torque can leave very different preloads.',
        },
        {
          q: 'The bolts of a vibrating screen are loose again after a few weeks. The mechanic keeps tightening them. What is probably making them come loose?',
          options: [
            'The metal of the bolt gets tired',
            'The parts slide back and forth and turn the nut back',
            'The lock washers under the nuts are worn',
            'The mechanic’s torque wrench goes out of adjustment',
          ],
          answer: 'The parts slide back and forth and turn the nut back',
          why: 'If the bolt clamps too weakly, the parts slide back and forth a little with each vibration. With each slide the thread briefly loses its grip and the nut turns back a little. Enough preload prevents the sliding.',
        },
        {
          q: 'Technicians oil bolts that should be tightened dry, and tighten them to the dry torque. What happens?',
          options: [
            'Preload drops, because the oil slips away',
            'Preload rises, sometimes above the yield point',
            'Nothing changes, because the torque is equal',
            'The bolts come loose sooner because of the oil',
          ],
          answer: 'Preload rises, sometimes above the yield point',
          why: 'Normally most of the torque goes into friction. Oil takes away part of that friction, so more of the effort goes into stretching the bolt. It can then stretch too far or even break.',
        },
        {
          q: 'A fitter tightens a bolt until two parts sit firmly together, and puts his wrench away. What clamps the parts together now?',
          options: [
            'The tightening torque on the wrench',
            'The strength class on the head of the bolt',
            'The preload of the stretched bolt',
            'The friction under the head of the bolt',
          ],
          answer: 'The preload of the stretched bolt',
          why: 'Tightening has stretched the bolt a tiny bit. It wants to go back, like a spring, and so it pulls the parts together. That force is called preload. The torque on the wrench is gone as soon as the fitter stops.',
        },
        {
          q: 'A fitter could tighten a bolt a good deal more. Yet the instruction says: stop well below the yield point. Why?',
          hint: 'Think of what a bolt has to keep doing after the fitter has left, and what the yield point has to do with that.',
          options: [
            'Otherwise the nut no longer fits on the thread',
            'Otherwise it stretches for good and loses clamp force',
            'Otherwise the wrench gets too heavy to handle',
            'Otherwise the class on the head can no longer be read',
          ],
          answer: 'Otherwise it stretches for good and loses clamp force',
          why: 'Up to the yield point a bolt springs back, and that spring clamps the parts. Go past it and the bolt stays longer and clamps less reliably. You stay well below, because some bolts end up tighter than others.',
        },
        {
          q: 'On a line, thousands of bolts are tightened every day. How do you make sure it keeps going well? Select all that apply.',
          kind: 'all',
          options: [
            'Putting a spring washer under the nut',
            'Using a calibrated wrench',
            'Now and then checking how tight a bolt is',
            'Tightening an oiled bolt to the dry torque',
          ],
          answers: ['Using a calibrated wrench', 'Now and then checking how tight a bolt is'],
          why: 'A calibrated wrench gives the torque you set. Checking afterwards shows whether the bolts really are that tight in practice. A spring washer does not help against vibration, and an oiled bolt gets too tight at the dry torque.',
        },
        {
          q: 'A supplier delivers the same bolts with a new black coating instead of zinc. The line keeps the old torque. What is the best first check for the engineer?',
          options: [
            'The preload the old torque now gives, as the friction changed',
            'Nothing, as long as the strength class on the head is the same',
            'Whether the bolts look the same as the old ones',
            'Whether the nutrunner uses more current than before',
          ],
          answer: 'The preload the old torque now gives, as the friction changed',
          why: 'A different coating changes the friction in the thread and under the head. The same torque then gives a different preload, so the new combination has to be checked before it goes on the line.',
        },
      ],
      practice: [
        {
          q: 'You tighten bolts with a torque wrench, each time at the same setting. Yet one bolt clamps harder than another. What happens in each of these cases?',
          kind: 'match',
          pairs: [
            ['There is oil on the thread', 'The bolt clamps harder than intended'],
            ['There is rust on the thread', 'The bolt clamps too weakly right away'],
            ['The faces under the bolt are pressed a little flatter later', 'The bolt clamps well at first, and slowly less and less'],
            ['The parts keep sliding back and forth', 'The nut turns itself loose'],
          ],
          why: 'Oil lets the thread slide, so more force goes into clamping. Rust does the opposite. If the faces get flatter, the bolt springs back a bit. And if the parts slide, the thread loses its grip for a moment time after time.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer of agricultural machines. Wheel bolts have come loose at three customers. The engineering team proposes raising the tightening torque by 20%.',
        ask: 'What do you ask before the torque goes up?',
        model: 'What preload do we actually get today, and what friction condition is the torque spec based on: dry, oiled, coated? Is there paint under the wheel nuts that settles in use? And what do the audit and nutrunner data say: were these joints really at spec, or were some missed? Raising torque on a joint that is missing preload for another reason won’t fix it, and on oiled bolts it may stretch them past their yield point.',
        rubric: [
          'Shifts the question from torque to preload',
          'Asks about friction condition and paint in the joint',
          'Asks for audit or tool data to check whether joints were at spec',
        ],
      },
      sayIt: 'Explain to an assembly team leader in 60 seconds why torque is not the same as clamping force.',
      terms: [
        {
          term: 'Preload',
          def: 'The tension in a tightened bolt that clamps the joint; also called clamp load.',
        },
        {
          term: 'Torque',
          def: 'Turning force on the wrench, force × lever arm, in Nm.',
        },
        {
          term: 'Nutrunner',
          def: 'Electric tightening spindle that controls and records torque and angle per bolt.',
        },
        {
          term: 'Torque-angle',
          def: 'Tightening to a low torque that just pulls the parts together, then turning a fixed extra angle.',
        },
        {
          term: 'Breakaway torque',
          def: 'Torque needed to start turning an already tightened bolt; used in audits.',
        },
        {
          term: 'Settling',
          def: 'Loss of preload as rough surfaces or paint under the head flatten.',
        },
      ],
    },
    {
      id: 'eng.joining.tightening',
      gist: 'The more indirect the tightening method, the larger the spread in preload; the tightening factor is the highest preload divided by the lowest.',
      title: 'Tightening methods and preload scatter',
      pre: [
        {
          q: 'How tightly a bolt clamps depends strongly on friction, and that differs per bolt. You want all bolts to clamp about equally hard. Which way of tightening works best?',
          options: [
            'Until the wrench clicks at a set torque',
            'Until the display shows a set torque',
            'By feel, tightening with an ordinary ratchet',
            'Through a fixed angle, or until the bolt stretches',
          ],
          answer: 'Through a fixed angle, or until the bolt stretches',
          why: 'A wrench that stops at a torque mainly measures friction. If you turn through a fixed angle, or until the bolt starts to stretch, you steer by the stretching itself. A better torque wrench measures more precisely, but the friction still varies.',
        },
      ],
      parts: [
        {
          id: 'spread',
          title: 'The more indirect, the more scatter',
          teach: [
            'Preload, the clamping force in the bolt, is almost never measured directly. You control something else: torque, angle, the yield point or the stretch of the bolt. The more indirect the measure, the bigger the scatter.\n\nVDI 2230, the German guideline for bolt calculations, captures that scatter in one number: the tightening factor αA, the highest divided by the lowest preload a method can give. Torque control with measured friction: 1.4 to 1.6, about ±17 to ±23%. With estimated friction: 1.6 to 2.0.',
          ],
          why: [
            'Torque, angle and stretch are derived from the clamp force, and friction and size differ per bolt. The more indirect the measure, the more those differences count, and that is shown in one number: the tightening factor.',
          ],
          simpler: [
            'How much water you pour into a pan by eye differs each time. With a measuring jug it differs much less. In the same way an indirect measure of preload gives a lot of scatter and a direct one little.',
          ],
          pictures: [
            {
              id: 'eng.joining.tightening.factors',
              alt: 'Table of the tightening factor per method: torque with estimated friction, torque with measured friction and torque-angle.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'angle',
          title: 'Torque-angle and reuse',
          teach: [
            'Torque-angle, first a low torque and then a fixed extra angle, reaches a tightening factor of 1.2 to 1.4. The angle is a measure of stretch: with a 1.5 mm pitch, a quarter turn moves the nut 0.375 mm. That is shared between stretching the bolt and compressing the parts; friction only counts for part of it.\n\nOften the bolt is turned past its yield point this way. That gives a flat, predictable preload, but such a bolt usually may not be reused. Think of cylinder head bolts.',
          ],
          why: [
            'A quarter turn moves the nut a fixed distance, and that distance stretches the bolt and compresses the parts. The angle therefore gives the stretch, and friction only counts in part.',
          ],
          simpler: [
            'With a corkscrew you turn a set number of turns and know how deep it sits, whatever the cork does. In the same way a fixed angle gives the nut a fixed movement, so a fixed stretch of the bolt, largely regardless of the friction.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'yield',
          title: 'Yield control and measuring stretch',
          teach: [
            'In yield-controlled tightening the nutrunner measures torque and angle together and stops as soon as the curve bends over: the sign that the bolt starts to yield. Also a tightening factor of 1.2 to 1.4.\n\nThe most accurate method measures bolt elongation itself: an ultrasonic gauge sends sound through the bolt and measures how much longer it gets. It is expensive and slow, so it is used for critical joints and to validate a torque specification.',
          ],
          why: [
            'As long as steel is elastic, the torque rises in proportion to the angle. When the bolt starts to yield, that line bends over, and that is a fixed point in the stretch that does not depend on friction.',
          ],
          simpler: [
            'A guitar string gets tighter and its pitch rises as you turn the peg. When the pitch stops rising however far you turn, the string has started to give way for good. A nutrunner stops at that moment, because the torque-angle curve bends over.',
          ],
          ask: ['r4'],
        },
        {
          id: 'why',
          title: 'Why scatter costs a thicker bolt',
          model: { id: 'eng.joining.tightening.why', after: 0 },
          teach: [
            'Why this matters: the designer needs the lowest preload to keep the joint closed, while the bolt must survive the highest. The highest is the tightening factor times the lowest. A crude method therefore forces a thicker or stronger bolt.\n\nWith torque control, the coefficient of friction µ matters most: how easily thread and head slide. Ask which µ the specification assumes, and whether the bolt coating really gives that value.',
          ],
          why: [
            'The designer needs the lowest preload to keep the joint closed, while the bolt has to survive the highest. The larger the scatter, the further apart those two are and the stronger the bolt must be.',
          ],
          simpler: [
            'A ladder has to carry the heaviest handyman, not an average person. If you do not know the handymen’s weights precisely, you buy a sturdier ladder. A coarse tightening method likewise forces a stronger bolt, because the highest preload can lie far above the lowest.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'A flange with estimated friction',
          example: {
            kind: 'faded',
            text: 'A flange with M12 bolts in 10.9 needs at least 30 kN of preload per bolt to stay sealed, according to the calculation. Assume the bolt may take at most 50 kN during tightening, a value from the same calculation.\n\nToday the line tightens on torque with friction taken from a table: tightening factor 1.8, so the highest preload is 1.8 × 30 = 54 kN. The proposal is to measure the friction on the real bolts and flanges: tightening factor 1.4, which gives 1.4 × 30 = 42 kN.',
            ask: 'Which option keeps the bolt under 50 kN, and what does that mean for the choice of tightening method?',
            reveal: 'Estimated: 1.8 × 30 = 54 kN, above 50 kN. The bolt may be overloaded, or the designer must go to a bigger bolt. Measured: 1.4 × 30 = 42 kN, well below. A friction test costs a few days of testing, and here it saves a bolt size.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “As long as we tighten on torque with an estimated mu, there’s a factor 1.8 between low and high. Measure the friction on the real bolts and we can keep the M12.”',
      recall: [
        {
          q: 'A fitter tightens a hundred identical bolts. Some clamp harder than others. The tightening factor is the highest preload divided by the lowest. Here it is 1.6. What does that mean?',
          hint: 'Read 1.6 as a ratio between two preloads. Set the lowest at 100.',
          options: [
            'The lowest is sixty percent higher than the highest',
            'The highest is sixteen percent higher than the lowest',
            'The highest is sixty percent higher than the lowest',
            'The highest lies sixty percent below the lowest',
          ],
          answer: 'The highest is sixty percent higher than the lowest',
          why: 'Set the lowest preload at 100 and the highest is 160. So the tightest bolt clamps sixty percent harder than the slackest, although they were tightened in the same way. The joint has to work with both.',
        },
        {
          q: 'In torque-angle tightening you first tighten to a low torque and then turn through a fixed angle, for example a quarter turn. Why does that angle tell you how far the bolt stretches?',
          options: [
            'The angle measures how warm the thread gets from friction',
            'Each degree moves the nut a fixed step, which stretches the bolt',
            'The angle is a direct signal of the friction in the thread',
            'The thread gets finer as the angle gets larger',
          ],
          answer: 'Each degree moves the nut a fixed step, which stretches the bolt',
          why: 'The nut runs along the thread like on a ramp: each turn moves it the same distance. That distance stretches the bolt and compresses the parts a little. With torque, most of it goes into friction; with the angle, friction hardly matters.',
        },
        {
          q: 'Some bolts are tightened so hard that they stretch for good. That is intended: they then clamp very evenly. Why may you usually not reuse such a bolt after undoing it?',
          hint: 'Think of a paperclip you have bent once before. Is it still as new?',
          options: [
            'The thread of the nut was damaged when the bolt was tightened',
            'The head of the bolt has been pressed too far into the metal',
            'The protective layer has worn off the bolt',
            'It has already got longer and can stretch just a little further',
          ],
          answer: 'It has already got longer and can stretch just a little further',
          why: 'Each time you stretch such a bolt, less stretch is left, like a paperclip you bend back and forth. At some point it breaks, during tightening or later in use.',
        },
        {
          q: 'Two identical bolts are tightened to the same torque. Yet one clamps a good deal harder than the other. What is usually the reason?',
          options: [
            'The length of the wrench you turn with',
            'Friction in the thread and under the head',
            'The colour of the coating on the bolt',
            'The ambient temperature around the bolt',
          ],
          answer: 'Friction in the thread and under the head',
          why: 'Most of the torque goes into friction. If one bolt is a bit rougher or drier, less is left to stretch it. So always ask what friction the prescribed value was calculated with.',
        },
        {
          q: 'You tighten bolts with a torque wrench. As the friction differs per bolt, one clamps much harder than another. With which ways is that difference smaller? Select all that apply.',
          kind: 'all',
          options: [
            'Driving them tight with an impact wrench',
            'Tightening lightly and then on by a fixed angle',
            'Tightening them by feel',
            'Stopping as soon as the bolt starts to stretch for good',
          ],
          answers: ['Tightening lightly and then on by a fixed angle', 'Stopping as soon as the bolt starts to stretch for good'],
          why: 'A fixed angle moves the nut on by a fixed distance, and that stretches each bolt about equally. Stopping when lasting stretch begins also looks at the bolt itself. These are called torque-angle and yield-controlled tightening.',
        },
        {
          q: 'A quality engineer finds that the preload of a joint scatters twice as much as the design assumed. What is the risk?',
          options: [
            'Some bolts too loose, so the joint opens; some overloaded',
            'The over-tightened bolts matter, the other bolts are fine',
            'No risk: the average preload is still right',
            'The bolts last longer, as the load spreads out',
          ],
          answer: 'Some bolts too loose, so the joint opens; some overloaded',
          why: 'A wide scatter means some bolts end far below the average and others far above it. The low ones let the joint open, and the high ones can reach their yield point.',
        },
      ],
      practice: [
        {
          q: 'A bolt only clamps well once it is stretched enough. There are four ways to get there. What marks each one?',
          kind: 'match',
          pairs: [
            ['Torque wrench, friction estimated', 'The largest scatter of the four'],
            ['Torque-angle', 'Smaller scatter, often past the yield point'],
            ['Yield-controlled', 'Stops as soon as the bolt starts to give'],
            ['Measuring stretch with ultrasonic', 'Most accurate, but expensive and slow'],
          ],
          why: 'The more directly you measure the stretch, the smaller the difference between bolts. A torque wrench mainly feels friction. An angle already says more about the stretch. Ultrasound measures the length of the bolt itself, but that takes much time per bolt.',
        },
      ],
      situation: {
        scene: 'You’re in a meeting with the engineering manager of a maker of hydraulic cylinders. Flanges are leaking; he wants to move from M12 to M14 bolts.',
        ask: 'What do you ask first?',
        model: 'Which method do we tighten with today, and which tightening factor is in the calculation? Is the friction measured or from a table? With a big scatter, some bolts don’t reach the minimum preload, and a bigger bolt is an expensive fix. With measured friction or torque-angle, the factor might go from 1.8 to 1.4 and we keep the M12. I’d first have the preload measured on a few leaking flanges.',
        rubric: [
          'Asks about the tightening method and the tightening factor',
          'Asks whether the friction is measured or estimated',
          'Suggests measuring before a more expensive bolt size',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why the tightening method decides how big the bolts must be.',
      terms: [
        {
          term: 'VDI 2230',
          def: 'German guideline for calculating bolted joints, step by step from clamp load to fatigue.',
        },
        {
          term: 'Tightening factor',
          def: 'αA: highest divided by lowest preload a tightening method gives; 1.4 to 1.6 for torque control.',
        },
        {
          term: 'Yield-controlled tightening',
          def: 'The nutrunner measures torque and angle and stops as soon as the bolt starts to yield.',
        },
        {
          term: 'Bolt elongation',
          def: 'How much longer the bolt gets when tightened; measurable by ultrasound, the most direct measure of preload.',
        },
        {
          term: 'Coefficient of friction',
          def: 'µ: how easily thread and head slide; with torque control it decides how much preload you get.',
        },
      ],
    },
    {
      id: 'eng.joining.jointdesign',
      gist: 'The bolt takes only the fraction Φ of an external force; keep Φ low and residual clamp force above zero against fatigue.',
      film: 'eng.joining.jointdesign',
      title: 'Designing bolted joints: joint diagram and fatigue',
      pre: [
        {
          q: 'A tightened bolt clamps two parts together. Then an outside force of 10 kN pulls on the joint. How much of that is added to the load in the bolt?',
          options: [
            'The full 10 kN extra in the bolt itself',
            'Nothing: the clamped parts take the whole force',
            'A small share; the rest relieves the parts',
            'Half of it: 5 kN extra in the bolt',
          ],
          answer: 'A small share; the rest relieves the parts',
          why: 'The parts are already pressed firmly together. When something pulls on them, they mainly give up part of that pressure, and the bolt notices little of it. That works as long as the parts stay together.',
        },
      ],
      parts: [
        {
          id: 'springs',
          title: 'Two springs in one joint',
          teach: [
            'A preloaded joint is a system of two springs: the bolt is stretched, the clamped parts are compressed. The joint diagram draws this: force against deformation, with a steep line for the stiff parts and a flatter line for the slimmer bolt.\n\nWhen an external pulling force is added, the bolt stretches a little further and the parts relax a little. How much each one takes depends on their stiffness.',
          ],
          why: [
            'The bolt stretches and the parts are compressed: both are springs, but the parts are much stiffer. An external force is shared between those springs according to their stiffness.',
          ],
          simpler: [
            'A clamp presses pieces of wood together: the bar of the clamp stretches a little, the wood is compressed. The bar and the wood both behave like a spring, and whatever comes on top is shared between them.',
          ],
          ask: ['r0'],
        },
        {
          id: 'phi',
          title: 'The load factor Φ',
          teach: [
            'The load factor Φ is the share of the external force that goes into the bolt as extra load: the stiffness of the bolt divided by the sum of both stiffnesses. The share (1 − Φ) reduces the clamping force.\n\nWith Φ = 0.2 and a 10 kN pull, the bolt gets 2 kN extra and the clamping force drops by 8 kN. What is left is the residual clamp load. It must stay above zero: if the parts open, the bolt sees the full alternating force.',
          ],
          why: [
            'Φ is the bolt stiffness divided by the total stiffness, so a slim bolt in stiff parts gets only a small part of the external force. The rest relieves the parts and lowers the clamp force.',
          ],
          simpler: [
            'Under a heavy chest a stiff and a soft spring stand side by side: the stiff spring carries most. In the same way the bolt carries a small part of an extra force if it is softer than the parts, and the rest takes pressure off the parts.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fatigue',
          title: 'Fatigue in the first thread',
          teach: [
            'Bolts nearly always break by fatigue: an alternating load grows a small crack in the first loaded thread under the nut. The thread can only take a small stress amplitude, half the swing between highest and lowest stress: a few tens of MPa, and it hardly rises with the property class.\n\nThat is why a low Φ is gold. A long, slim bolt with a large clamp length, the thickness it clamps together, stretches easily: it takes less of the alternating force and loses less preload through settling.',
          ],
          why: [
            'With every change of force a small crack in the notch of the first loaded thread grows a little further. A lower amplitude makes the crack grow much slower, and a stronger class hardly changes that.',
          ],
          simpler: [
            'If you fold a piece of cardboard back and forth along the same line again and again, it tears along the fold after a while, even though the cardboard is sturdy. A bolt breaks like that under alternating force, and a smaller swing lets it live much longer.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'manager',
          title: 'What a manager weighs',
          teach: [
            'VDI 2230, the German calculation guideline, works this out step by step: required clamp load, settling, tightening factor, load factor, permissible preload and the fatigue check.\n\nWhat a manager weighs: a better tightening method costs tools and validation, a bigger bolt costs weight and space, and a stronger class does not help against fatigue. Class 12.9 can turn brittle from hydrogen after electroplating. Ask: what residual clamp load do we need, and what is the amplitude in the bolt?',
          ],
          why: [
            'Each measure shifts something different: a better method costs tools, a bigger bolt costs weight and space. A stronger class raises the static strength, but the fatigue limit of the thread stays almost the same.',
          ],
          simpler: [
            'Anyone who buys a heavier sleeping bag for a long trek carries more weight in the backpack. Every improvement to a bolt likewise costs something: tools, weight or space. A stronger class does not help against fatigue and can even turn brittle after galvanising.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mount',
          title: 'An engine mount that stays closed',
          film: true,
          example: {
            kind: 'faded',
            text: 'An engine mount hangs on four M10 bolts in 8.8. Per bolt: minimum preload 18.75 kN (25 kN minus 25% scatter), a pulling force that keeps alternating between 0 and 10 kN, and a load factor Φ = 0.2. The stress area is 58 mm². Assume the thread can take a stress amplitude of about 50 MPa.',
            ask: 'Does the joint stay closed, and how big is the stress amplitude in the bolt?',
            reveal: 'Loss of clamping force at 10 kN: (1 − 0.2) × 10 = 8 kN. Residual clamp load: 18.75 − 8 = 10.75 kN, so the joint stays closed. The extra bolt force alternates between 0 and 0.2 × 10 = 2 kN: an amplitude of 1 kN, and 1,000 / 58 = 17 MPa. Well below 50 MPa. If the joint opened up, the bolt would see the whole alternating force and the amplitude would be far larger.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “As long as the joint stays closed, the bolt only sees a fifth of the alternating load. Once it opens up, it breaks in the first thread.”',
      recall: [
        {
          q: 'A graph plots force against deformation for a bolt and the parts it clamps. The line of the parts is steeper than that of the bolt. What does that say about stiffness?',
          options: [
            'The bolt is stiffer than the parts',
            'The bolt gets more preload than the parts',
            'The parts are stiffer than the bolt',
            'The parts are softer than the bolt',
          ],
          answer: 'The parts are stiffer than the bolt',
          why: 'A steep line means much force for little deformation, so a stiff spring. The parts are stiff and the bolt stretches more easily.',
        },
        {
          q: 'A bolt clamps two parts together. When something pulls on them from outside, the clamp force between the parts drops. What must happen to the remaining clamp force to limit fatigue?',
          options: [
            'Stay above zero, or the parts open up',
            'Become equal to the external pulling force',
            'Become zero, so the bolt can stretch freely',
            'Be as small as possible to spare the bolt',
          ],
          answer: 'Stay above zero, or the parts open up',
          why: 'As soon as the parts open, the bolt gets the whole alternating force instead of a small share. The amplitude jumps up and the fatigue crack grows fast.',
        },
        {
          q: 'Bolts can break from a force that keeps changing, even a small one. That is called fatigue. A designer chooses a long, slim bolt instead of a short, thick one. Why does that help?',
          options: [
            'A slim bolt is stronger than a thick one of the same class',
            'A slim bolt gives way and takes less of the force',
            'A slim bolt has more threads inside the nut',
            'A slim bolt is cheaper to replace after a break',
          ],
          answer: 'A slim bolt gives way and takes less of the force',
          why: 'A long, thin bolt stretches along easily, like a soft spring. The stiff parts then take most of the changing force. The bolt feels less change and lasts longer.',
        },
        {
          q: 'A bolt in a vibrating machine breaks from fatigue after months. At which place does such a bolt usually break?',
          options: [
            'In the middle of the plain shank of the bolt',
            'In the body of the nut on the bolt',
            'At the end of the bolt beyond the nut',
            'In the first loaded thread under the nut',
          ],
          answer: 'In the first loaded thread under the nut',
          why: 'The first thread under the nut carries the largest part of the force, and the groove of the thread is a sharp notch. Force and notch meet there, so that is where the crack starts.',
        },
        {
          q: 'A bolted joint in a vibrating machine clamps too weakly. In the meeting four engineers say something about a possible solution. Who is right? Select all that apply.',
          kind: 'all',
          options: [
            '“A stronger bolt class also helps against fatigue”',
            '“Better tightening needs other tools and trials”',
            '“A bigger bolt costs weight and space”',
            '“Galvanising makes a very strong bolt even stronger”',
          ],
          answers: [
            '“Better tightening needs other tools and trials”',
            '“A bigger bolt costs weight and space”',
          ],
          why: 'A better tightening method needs other tools and trials, a bigger bolt weight and space. A stronger class does not help against fatigue, and a very strong class 12.9 bolt can turn brittle when galvanised: hydrogen gets in.',
        },
        {
          q: 'To save weight a designer replaces a long, slim bolt with a short, thick one of the same class. The load factor Φ is the share of an outside force that goes into the bolt. What happens to Φ?',
          options: [
            'Φ rises: the bolt has to carry more of the alternating force',
            'Φ falls, because a thicker bolt is stronger',
            'Φ stays the same, because the strength class is the same',
            'Φ changes when the preload changes',
          ],
          answer: 'Φ rises: the bolt has to carry more of the alternating force',
          why: 'Φ is the bolt stiffness divided by the total stiffness. A short, thick bolt is stiffer, so Φ goes up and the bolt takes a larger share of the swing, which shortens its fatigue life.',
        },
      ],
      practice: [
        {
          q: 'These terms are about a tightened bolt that is pulled on from outside. What does each mean?',
          kind: 'match',
          pairs: [
            ['Load factor Φ', 'The share of the outside force that goes extra into the bolt'],
            ['Residual clamp load', 'What is left of the clamp force while it is being pulled'],
            ['Clamp length', 'The thickness the bolt clamps together'],
            ['Stress amplitude', 'Half the swing between highest and lowest stress'],
          ],
          why: 'If something pulls on the joint, the bolt gets just a small share extra. The rest comes off the clamping force. If some clamping force is left, the parts stay closed. With a changing force, the swing in the bolt decides how long it lasts.',
        },
      ],
      situation: {
        scene: 'At a maker of vibrating screens, M16 bolts keep breaking in the drive mounting. The maintenance manager wants to order 12.9 instead of 10.9.',
        ask: 'What do you ask?',
        model: 'Where do they break: in the first thread? Then it’s fatigue, and a stronger class hardly helps, because the thread can’t take much more amplitude. Does the joint stay closed under the vibration force, or does it open up? What preload do we really get, and how long is the clamp length? A longer bolt with sleeves, or more preload with a better method, lowers the amplitude. And plated 12.9 can turn brittle. Let’s recheck it to VDI 2230.',
        rubric: [
          'Recognises fatigue and that a stronger class does not automatically help',
          'Asks about residual clamp load and the real preload',
          'Names a design fix such as a longer clamp length or a better tightening method',
        ],
      },
      sayIt: 'Explain to a maintenance manager in 60 seconds why a stronger bolt does not always cure a fatigue failure.',
      terms: [
        {
          term: 'Joint diagram',
          def: 'Force-deformation diagram for bolt and clamped parts; shows how an external force is shared.',
        },
        {
          term: 'Load factor',
          def: 'Φ: share of an external force that goes into the bolt as extra load; bolt stiffness divided by the sum of both stiffnesses.',
        },
        {
          term: 'Residual clamp load',
          def: 'The clamping force left between the parts under the external load; must stay above zero.',
        },
        {
          term: 'Stress amplitude',
          def: 'Half the difference between highest and lowest stress under an alternating load; it drives fatigue.',
        },
        {
          term: 'Clamp length',
          def: 'The total thickness a bolt clamps together; the larger it is, the slimmer and more flexible the bolt.',
        },
      ],
    },
    {
      id: 'eng.joining.bonding',
      gist: 'Adhesive is strong in shear and weak in peel; choose the joint by materials, disassembly and how you check it in production.',
      film: 'eng.joining.bonding',
      figure: 'eng.joining.rivet',
      title: 'Adhesives, rivets and clinching',
      pre: [
        {
          q: 'You can spot weld two steel sheets without trouble. With one steel and one aluminium sheet it usually goes wrong. Why?',
          options: [
            'The zinc coating on the steel blocks the current',
            'Aluminium is too soft to hold a weld nugget',
            'Where they mix, the weld turns brittle like glass',
            'Aluminium conducts poorly, so the spot does not heat up',
          ],
          answer: 'Where they mix, the weld turns brittle like glass',
          why: 'Aluminium melts around 660 °C and steel only around 1,500 °C. Where they do mix, crystals of iron and aluminium form, and those break easily. The current is not the problem: aluminium and zinc in fact conduct well.',
        },
      ],
      parts: [
        {
          id: 'glue',
          title: 'Structural adhesive spreads the load',
          teach: [
            'Structural adhesives are load-bearing glues: epoxies, polyurethanes and acrylics, families of plastic-based glue. They join different materials, such as aluminium to steel, without heat. They also seal out water, damp vibration and spread the load over an area instead of a few points, which helps against fatigue: cracking from loads that repeat millions of times.\n\nThey need clean, degreased surfaces and time to cure (harden). In car body shops, epoxy cures in the paint oven at about 180 °C.',
          ],
          why: [
            'An adhesive bonds over the whole area, so the force spreads over the surface and not over single points. So there are fewer stress peaks where a fatigue crack can start.',
          ],
          simpler: [
            'Tiles on the floor lie in tile adhesive over the whole area and carry a heavy cupboard, while on single points they would crack. An adhesive bond works that way: the load is spread over the whole area, which spares the material under vibration and knocks.',
          ],
          ask: ['r4'],
        },
        {
          id: 'peel',
          title: 'Shear is strong, peel is weak',
          model: { id: 'eng.joining.bonding.peel', after: 0 },
          teach: [
            'Glue is strong in shear and weak in peel. Shear: the parts slide along each other and the whole bonded area carries the load. Peel: one edge is pulled open, like peeling a sticker, and the load sits on a thin line.\n\nAnd you cannot see inside a bond. That is what engineers argue about: is it there, is it cured, did it stick? A good question: how do we check every bond in production?',
          ],
          why: [
            'In shear the whole bond area works at once. In peel the whole force lands on a thin line at the edge, and the adhesive gives way there first.',
          ],
          simpler: [
            'The foil lid of a yoghurt pot is sealed all around, and sliding it sideways does nothing. Lift a corner and pull back and it peels off easily, because all the force sits on a thin line at the edge. Adhesive is the same: strong in shear, weak in peel.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'rivets',
          title: 'Rivets without a hole',
          teach: [
            'Rivets. Blind rivets (pop rivets) are set from one side with a hand tool. Self-piercing rivets (SPR) are pressed through the top sheet and flare into the bottom one without a pre-drilled hole: a standard method for aluminium car bodies.\n\nSolid rivets are still used in aircraft. Quality is checked through head height, the force and stroke (how far it pushed) that the tool recorded, and sections sawn through sample joints.',
          ],
          why: [
            'A blind rivet flares at the back, so you only need access to one side. A self-piercing rivet cuts through the top sheet itself and hooks into the bottom one, without drilling or heat.',
          ],
          simpler: [
            'You push a split pin through a hole and then bend its legs apart so it stays put. A blind rivet does that at the back, and a self-piercing rivet hooks itself into the bottom sheet in this way without needing a hole.',
          ],
          ask: ['r2'],
        },
        {
          id: 'clinch',
          title: 'Clinching: a button in the sheet',
          teach: [
            'Clinching: a punch, a hard steel pin, presses the sheets into a shaped die (a mould) below them, forming an interlocking button, like two paper cups pressed into each other. No extra part, no heat, no fumes.\n\nUsed in ventilation ducts, household appliances and car doors. Usually weaker than a spot weld, but cheap, fast and fine with coated or painted sheet.',
          ],
          why: [
            'The punch presses both sheets into a die, so the metal flows sideways and forms a button that hooks together. No extra part or heat is needed, so it is fast and cheap.',
          ],
          simpler: [
            'A press stud snaps shut because the stud hooks into the socket. In clinching a punch presses the sheets together so that they hook into each other, without a stud or rivet. You see it from the small round button on the underside.',
          ],
          ask: ['r5'],
        },
        {
          id: 'choose',
          title: 'How engineers choose',
          teach: [
            'How engineers choose. Same material, steel, high strength, cheap: weld. Mixed materials, stiffness in a crash, sealing: adhesive plus rivets, a hybrid joint. Must come apart for service: bolts.\n\nQuestions to ask: does it need to come apart, which materials meet, is the load peel or shear, and how do we check the joint in production?',
          ],
          why: [
            'Each joint solves a different problem: welding for strength, adhesive for sealing and mixed materials, bolts for disassembly. So you choose by the requirement that weighs most, and combine when several apply together.',
          ],
          simpler: [
            'A removal firm ties boxes with rope, uses screws for a cupboard that must come apart again and glue for a seam that must stay shut. The crew picks per job what weighs most, just like an engineer with a joint.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tray',
          title: 'A battery tray for a van',
          film: true,
          example: {
            kind: 'worked',
            text: 'A battery tray for an electric van joins aluminium extrusions (long profiles pushed through a die) to steel crossmembers (the beams across the tray). Welding is out.\n\nThe design: 96 self-piercing rivets spaced 30 mm apart, plus a 14-metre bead (a continuous line) of structural epoxy. The rivets hold the parts while the glue cures in the oven and take the peel at the bead ends; the glue carries the shear and seals out water.\n\nIn production a camera checks every bead for gaps, the riveting tool records force and stroke on every rivet, and one tray per shift is sawn open to check head height and glue coverage.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'What engineers say: “Glue’s great in shear, but this joint peels open in a crash, one edge pulled up. Put a rivet at each end of the bead to stop the peel.”',
      recall: [
        {
          q: 'A name plate glued to a machine cover keeps coming loose: people catch one end and pull it away from the cover. A colleague suggests a longer plate of the same width, for more glued area. What do you expect?',
          options: [
            'Much stronger: more glued area spreads the pull out more thinly',
            'Hardly stronger: the pull still lands on a thin line at the edge',
            'Much stronger: the thin line at the edge grows along with the plate’s length',
            'Hardly stronger: glue has little grip on metal, however long the plate',
          ],
          answer: 'Hardly stronger: the pull still lands on a thin line at the edge',
          why: 'Pulling one end away is peel: the load sits on a thin line at the edge being opened, so extra length behind that line hardly helps. A longer bond mainly helps in shear, where the whole area carries together.',
        },
        {
          q: 'Two thin metal strips are stuck together with strong adhesive. You want to get them apart by hand. Which way gives you the best chance?',
          options: [
            'Sliding one strip along the other',
            'Pressing the strips hard together',
            'Bending one strip up at the end',
            'Pulling the strips straight apart',
          ],
          answer: 'Bending one strip up at the end',
          why: 'If you bend one edge up, the force comes on a thin line of adhesive, as with sticky tape. That is called peel. With sliding, pressing or a straight pull the whole face shares the load, and then adhesive holds far more. So a designer makes sure nobody can pull an edge open.',
        },
        {
          lintOk: 'Rivets are often thought of as removable, like bolts; a self-piercing rivet is not made to come out.',
          q: 'Car plants often join aluminium sheets with self-piercing rivets. What is their main advantage over spot welding and ordinary rivets?',
          hint: 'Compare with spot welding and with an ordinary rivet. What does each of those do to the aluminium?',
          options: [
            'No pre-drilled hole and no heat',
            'Rivets are invisible from the outside',
            'They can be taken out again easily',
            'They can be set with an ordinary hand tool',
          ],
          answer: 'No pre-drilled hole and no heat',
          why: 'For an ordinary rivet you drill a hole first, and spot welding aluminium takes a lot of current and heat. A self-piercing rivet drives itself into the sheets. That is quick, and no heat can weaken the aluminium.',
        },
        {
          q: 'You design a machine housing and can bolt, weld or glue the parts together. In which case do you choose bolts?',
          options: [
            'When the joint must be mainly light',
            'When the parts are the same kind of steel',
            'When the joint must also seal',
            'When the joint must be taken apart',
          ],
          answer: 'When the joint must be taken apart',
          why: 'You can undo a bolt and tighten it again later, for example for maintenance. A weld or a glued seam has to be destroyed to get in. If the joint must mainly be light or must seal, adhesive fits better.',
        },
        {
          q: 'A structural adhesive spreads the load over an area instead of over single points. What is the effect of that on fatigue?',
          options: [
            'There are fewer stress peaks where a crack can start',
            'The adhesive gets harder and more brittle under the load',
            'The load gets bigger because the area is bigger',
            'The area makes the adhesive more sensitive to vibration',
          ],
          answer: 'There are fewer stress peaks where a crack can start',
          why: 'A crack starts where the stress peaks. If the adhesive spreads the force over the area, those peaks are smaller and it takes much longer for a crack to grow.',
        },
        {
          q: 'A factory makes ventilation ducts from thin, galvanised sheet. It joins the parts by clinching: a punch presses the two sheets into each other in a die. What is true? Select all that apply.',
          kind: 'all',
          options: [
            'Such a joint is stronger than a spot weld',
            'No screws or rivets are needed',
            'First someone drills a hole through the sheets',
            'The zinc layer does not burn off, because no heat is involved',
          ],
          answers: ['No screws or rivets are needed', 'The zinc layer does not burn off, because no heat is involved'],
          why: 'The sheets hook into each other, like two paper cups you press together. That is cheap and fast. It is usually weaker than a spot weld, though. For a ventilation duct that is enough, for a part that has to carry a lot it often is not.',
        },
        {
          q: 'Two brackets of the same high-strength steel must be joined cheaply and carry a heavy load. They never have to come apart and need no sealing. What is the best usual choice?',
          kind: 'best',
          options: [
            'A weld: same steel, strong and cheap',
            'Adhesive with rivets as a hybrid joint',
            'Bolts with a low preload in the joint',
            'Clinching the sheets without a weld',
          ],
          answer: 'A weld: same steel, strong and cheap',
          close: 'Clinching the sheets without a weld',
          why: 'The joint carries a heavy load, and for the same high-strength steel welding gives a strong joint for little money. Clinching can cost even less, but also carries less: it wins for thin, painted sheet under a low load. Adhesive with rivets and bolts solve problems that this joint does not have.',
        },
      ],
      practice: [
        {
          q: 'Four ways to fix two sheets together. What is special about each one?',
          kind: 'match',
          pairs: [
            ['Structural adhesive', 'Holds over the whole face and seals too'],
            ['Self-piercing rivet', 'Hooks into the bottom sheet without a pre-drilled hole'],
            ['Clinching', 'A button that hooks together, without an extra part'],
            ['Bolts', 'Can come apart again for service'],
          ],
          why: 'Adhesive works over the whole face, so it seals as well. The rivet and the clinch hook sheet into sheet, and the clinch does so without adding anything. Only a bolt can be undone. So first choose what the joint must be able to do later.',
        },
      ],
      situation: {
        scene: 'You’re at a client making machine frames. To save weight, the design team wants to change a steel bracket to aluminium and “just weld it to the steel frame like before”.',
        ask: 'What do you ask?',
        model: 'Aluminium to steel can’t be welded the normal way, so which joining method do we plan: bolts, rivets, adhesive or a combination? Does the joint need to come apart for service, and does it take peel or shear loads? And how do we check joint quality in production? These answers might change the weight saving and the cost, so better to know now.',
        rubric: [
          'Flags that aluminium to steel can’t be welded conventionally',
          'Asks about service, load type and inspection',
          'Links the choice back to the business case',
        ],
      },
      sayIt: 'Explain to a product manager in 60 seconds when engineers choose adhesive, rivets or bolts instead of welding.',
      terms: [
        {
          term: 'Structural adhesive',
          def: 'Load-bearing glue, strong in shear, weak in peel.',
        },
        {
          term: 'Shear',
          def: 'Load that slides two bonded parts along each other; the whole bond area carries it.',
        },
        {
          term: 'Peel',
          def: 'Load that pulls a joint open from one edge, so a thin line carries it.',
        },
        {
          term: 'Self-piercing rivets',
          def: 'Rivets pressed through the top sheet that flare into the bottom one, without a hole.',
        },
        {
          term: 'Clinching',
          def: 'Joining sheets by pressing them into a die until they form an interlocking button.',
        },
      ],
    },
    {
      id: 'eng.joining.adhesives',
      gist: 'Adhesive only bonds on a clean surface, and with a 2K adhesive the parts must be joined within the open time.',
      figure: 'eng.joining.rivet',
      title: 'Bonding in production: preparation, dispensing, curing',
      pre: [
        {
          q: 'A bonded joint breaks in a test. One part has all the adhesive, the other is bare. What does that tell you?',
          options: [
            'The adhesive was stronger than the part it was on',
            'Adhesion failed: probably grease or bad preparation',
            'The test load was lower than the bond could take',
            'The bond line was thicker than the datasheet allows',
          ],
          answer: 'Adhesion failed: probably grease or bad preparation',
          why: 'If the adhesive lets go of one side completely, the problem was the bond to that surface, not the adhesive itself.',
        },
      ],
      parts: [
        {
          id: 'prep',
          title: 'Preparation: clean first',
          teach: [
            'Adhesive only sticks to a clean surface. So bonding starts with surface preparation: degreasing with a cleaner, sometimes roughening with an abrasive pad or blasting, and on plastic or aluminium often a primer (a bonding layer) or a plasma treatment.\n\nOil from the press or a fingerprint can be enough for poor adhesion. So ask: who touches the bond area between cleaning and bonding, and how long may that take?',
          ],
          why: [
            'An adhesive bonds to the surface itself, and a film of oil or dirt sits between like a slippery sheet of paper. So you degrease and roughen, and a primer or plasma gives the adhesive something to grip.',
          ],
          simpler: [
            'Wallpaper does not stay on a dirty, greasy wall: you wipe the wall before pasting and sometimes roughen it a little. In the same way adhesive only bonds to a clean surface, and a fingerprint or a bit of oil can be enough to make it fail.',
          ],
          ask: ['r4'],
        },
        {
          id: 'twok',
          title: 'Two-part adhesive and open time',
          teach: [
            'Two-component (2K) adhesive consists of resin and hardener. A static mixer, a small tube with spiral elements on the dispensing head (the nozzle unit that lays the adhesive), mixes them just before application. After mixing the clock runs: the parts must be joined within the open time, or the adhesive is already too thick to bond well.\n\nIf the line stops for longer than the open time, the adhesive cures inside the mixer. The dispensing head then purges a length of adhesive first, or the mixer is replaced.',
          ],
          why: [
            'Resin and hardener start reacting once mixed, and the adhesive thickens until it cures. Wait longer than the open time and it no longer wets the second part, and in the mixer it sets solid.',
          ],
          simpler: [
            'Wall plaster that you have mixed with water can only be worked for a short while before it sets hard. Wait too long and your bucket is full of stone. In the same way a mixer full of adhesive can no longer be used after the open time and must first be purged or replaced.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'bead',
          title: 'Dosing and monitoring the bead',
          teach: [
            'A robot lays the adhesive as a bead: a continuous line with a fixed diameter. The amount follows from diameter, length and density. A camera next to the dispensing head checks the bead for gaps and width, and each shift someone weighs a test bead.\n\nStructural one-component (1K) adhesive usually cures with heat, in an oven or the paint oven. 2K adhesive cures at room temperature, but slower in the cold: handleable after a few hours, often only at full strength after a day.',
          ],
          why: [
            'The amount of adhesive follows from the cross-section of the bead times its length, and the cross-section grows fast with the diameter. A camera sees the shape, not what is in it, so you also weigh one.',
          ],
          simpler: [
            'A line of toothpaste on a toothbrush is thicker or thinner, and the amount of paste you use depends on the thickness of the line and how long it is. A camera sees whether the line is continuous, but only weighing says how much is in it.',
          ],
          ask: ['r6'],
        },
        {
          id: 'test',
          title: 'Checking afterwards and the fracture',
          teach: [
            'Checking afterwards: test pieces are pulled in shear to ISO 4587. Two strips 25 mm wide with a 12.5 mm overlap are pulled apart until they break; breaking force divided by the bonded area gives the strength in MPa.\n\nThen look at the fracture surface. Cohesive failure, adhesive on both parts, means the adhesive itself broke: adhesion was good. Adhesive failure, one bare side, means adhesion failed: almost always preparation or contamination.',
          ],
          why: [
            'You pull a test piece apart and divide the force by the bond area, so strength is per mm². The fracture surface shows where it broke: through the adhesive itself, or along a surface where bonding was poor.',
          ],
          simpler: [
            'A biscuit with jam breaks in the jam or the jam comes off the biscuit. If it breaks in the jam, the jam held well to the biscuit. If the jam comes off, it was not stuck. In the same way the fracture surface of a bond shows whether the adhesion or the adhesive was the weak spot.',
          ],
          pictures: [
            {
              id: 'eng.joining.adhesives.fracture',
              alt: 'Table with two fracture types after a pull test: cohesive failure with adhesive on both parts and adhesive failure with one bare side.',
            },
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'door',
          title: 'A door bead too light',
          example: {
            kind: 'worked',
            text: 'A robot lays a bead of structural epoxy four millimetres in diameter, 3.2 metres per door. That is about 52 grams of adhesive per door.\n\nThe shift check weighs a test bead of the same length: 44 grams. That is about fifteen percent short. The cause: the adhesive drum stood in a cold hall, the adhesive was thicker, and the pump dosed at a fixed pressure.\n\nThe fix: keep the drum at temperature, and dose by volume instead of by pressure.',
          },
          ask: ['r0', 'c0'],
        },
      ],
      said: 'What engineers say: “Look at the fracture surface. One side bare? Then it’s adhesion, not the glue. Who touched that surface after cleaning?”',
      recall: [
        {
          q: 'A robot lays a round line of adhesive (a bead) a bit thicker than specified. What happens to the amount of adhesive?',
          options: [
            'It stays the same, but the line gets wider',
            'It grows by the same percentage as the thickness',
            'It grows by a larger percentage than the thickness',
            'It falls, because the line gets shorter',
          ],
          answer: 'It grows by a larger percentage than the thickness',
          why: 'The cross-section of a round bead grows with the square of the diameter. A slightly thicker bead therefore holds much more adhesive, and a slightly thinner one much less.',
        },
        {
          q: 'A lab pulls glued strips apart. With adhesive A a glued area of 400 mm² held up to 4,000 newtons. With adhesive B an area of 200 mm² held up to 3,000 newtons. Which adhesive is stronger?',
          options: [
            'Adhesive B, because it holds more per square millimetre',
            'Adhesive A, because it broke later, at 4,000 newtons',
            'Adhesive A, because a larger area makes it stronger',
            'You cannot tell until you know how thick the adhesive is',
          ],
          answer: 'Adhesive B, because it holds more per square millimetre',
          why: 'Adhesive A holds 10 newtons per mm², adhesive B 15. An area twice as large holds about twice as much, so a fair comparison is per square millimetre. A larger area does not make the adhesive itself stronger, but it does strengthen the joint. That is also a way to save a weak joint.',
        },
        {
          q: 'An adhesive consists of two parts that only come together in the mixer. After that it stays usable for 20 minutes. The line has stood still for 40 minutes. What do you do before you start again?',
          options: [
            'Simply carry on, because the adhesive in the drum is still good',
            'Let the robot move faster to make up the time',
            'Purge the mixer or fit a new one',
            'Leave the parts in the oven longer after bonding',
          ],
          answer: 'Purge the mixer or fit a new one',
          why: 'In the drum the two parts are still separate, so that stays good. In the mixer they are already mixed and are going hard. That adhesive may still seem soft, but it bonds badly. Purge it or fit a new mixer.',
        },
        {
          q: 'Two bonded parts were pulled apart. Both parts still have a layer of adhesive on them. Where did it break?',
          options: [
            'In the middle of the adhesive itself',
            'Between the adhesive and one part',
            'In the metal under the adhesive',
            'At a place without adhesive',
          ],
          answer: 'In the middle of the adhesive itself',
          why: 'The adhesive held on both sides and tore through the middle itself. That is good news: the surface was clean enough. This is called a cohesive failure. If one side is bare, the adhesive let go there: an adhesive failure.',
        },
        {
          q: 'You are going to bond parts that come straight from the press. How do you prepare the bonding surface well? Select all that apply.',
          kind: 'all',
          options: [
            'Smoothing the bonding surface with your fingers',
            'Degreasing with a cleaner',
            'Leaving the oil from pressing on the bonding surface',
            'A primer or plasma on plastic or aluminium',
          ],
          answers: ['Degreasing with a cleaner', 'A primer or plasma on plastic or aluminium'],
          why: 'Adhesive sticks to whatever lies on top. If that is oil or grease from your fingers, the adhesive comes off along with the grease. Plastic and aluminium bond poorly by themselves, so a primer (a thin bonding layer) or plasma helps there.',
        },
        {
          q: 'Strong adhesive for structures comes in two kinds. 1K sits ready to use in one pack. 2K sits in two separate packs: resin and hardener. When does each kind go hard?',
          options: [
            '1K after adding a hardener, 2K by itself',
            '1K in the heat of an oven, 2K once it has been mixed',
            '1K when the pack is opened, 2K under UV light',
            '1K by itself at room temperature, 2K not until an oven',
          ],
          answer: '1K in the heat of an oven, 2K once it has been mixed',
          why: '1K must stay soft on the shelf, so it needs a signal: heat, for example in the paint oven. With 2K the mixing itself is that signal, so there the clock starts at once. Choose 1K if there is an oven anyway.',
        },
        {
          q: 'A camera checks every line of adhesive the robot lays. Still, you also weigh a test line every shift. Why?',
          options: [
            'The standard prescribes a scale next to the camera',
            'The camera cannot see adhesive because it is transparent',
            'Weighing is cheaper than maintaining a camera',
            'The camera sees the shape, but not how much adhesive is in it',
          ],
          answer: 'The camera sees the shape, but not how much adhesive is in it',
          why: 'A camera measures the outside shape of the bead. A bead that is thinner or airier than specified can look normal, and only the weight shows how much is in it.',
        },
      ],
      practice: [
        {
          q: 'You hear these terms with adhesive bonding in production. What does each mean?',
          kind: 'match',
          pairs: [
            ['Cohesive failure', 'Adhesive on both parts: the bond was good'],
            ['Adhesive failure', 'A bare side: preparation or dirt'],
            ['Open time', 'The time within which the parts must be joined'],
            ['Purge', 'Squirting some adhesive to waste before dosing'],
          ],
          why: 'After a test, the broken face tells you where to look. If one side is bare, the adhesive did not hold there, often because of grease. With adhesive on both sides the surface was fine. During the work the clock runs, and old adhesive is purged.',
        },
      ],
      situation: {
        scene: 'At a maker of cold rooms, bonded seams in panels are coming apart at customers. The quality manager wants to buy a stronger adhesive.',
        ask: 'What do you ask first?',
        model: 'What do the fracture surfaces look like: adhesive on both sides, or one bare side? If it’s adhesive failure, the cause is preparation or contamination, and a stronger adhesive won’t help. Who touches the panels between cleaning and bonding, and how long do they wait? And is the amount right: is the bead checked for gaps and weight? Only if the failure is cohesive is the adhesive itself too weak.',
        rubric: [
          'Asks about the fracture pattern: cohesive or adhesive',
          'Looks for the cause in preparation and contamination first',
          'Asks how the bead is checked',
        ],
      },
      sayIt: 'Explain to a quality manager in 60 seconds what the fracture surface of a bonded joint tells you.',
      terms: [
        {
          term: 'Surface preparation',
          def: 'Getting the bond area ready: degreasing, roughening, primer or plasma, so the adhesive sticks.',
        },
        {
          term: 'Static mixer',
          def: 'Small tube with spiral elements that mixes resin and hardener of a 2K adhesive just before application.',
        },
        {
          term: 'Open time',
          def: 'The time after mixing or applying in which the parts must be joined to bond well.',
        },
        {
          term: 'Bead',
          def: 'Continuous line of adhesive with a fixed diameter, laid by a robot or dispensing head. In welding: the line of weld metal.',
        },
        {
          term: 'Cohesive failure',
          def: 'Fracture through the adhesive itself, with adhesive on both parts: a sign that adhesion was good.',
        },
      ],
    },
    {
      id: 'eng.joining.rivets',
      gist: 'Monitor self-piercing rivets and clinch joints in series by force-displacement curve, clinching also by bottom thickness; act on a trend before the limit.',
      film: 'eng.joining.rivets',
      figure: 'eng.joining.rivet',
      title: 'Riveting and clinching in series: process monitoring',
      pre: [
        {
          q: 'A machine presses rivets through two sheets without drilling a hole first. You want to know of every rivet whether it sits right, without sawing anything open. What do you look at?',
          options: [
            'At the colour of the head of the rivet',
            'At how many rivets the machine has set today',
            'At how long the machine took over the rivet',
            'At the force the machine measures while pressing',
          ],
          answer: 'At the force the machine measures while pressing',
          why: 'While pressing, the machine measures how much force is needed at each step. A good rivet gives the same pattern time after time. If one rivet differs, the sheet is too thick, the rivet is wrong or the tool is worn.',
        },
      ],
      parts: [
        {
          id: 'blind',
          title: 'Blind rivets',
          teach: [
            'A blind rivet is a hollow rivet with a mandrel inside. You push it through a pre-drilled hole and pull the mandrel back: the far end bulges into a collar, and at a set force the mandrel snaps off. Ideal when you can only reach one side, as with box sections.\n\nQuality depends on the hole, its size and burr (the sharp drilling edge), and on the grip thickness, the total thickness of the sheets: it must fall within the rivet’s range, or the rivet sits loose.',
          ],
          why: [
            'The mandrel pulls the back of the hollow rivet into a collar and breaks off at a set force. If the sheet thickness is outside the rivet’s range, the collar does not form well and the rivet sits loose.',
          ],
          simpler: [
            'Push a deflated balloon into a bottle and blow it up: it swells inside and cannot come back out through the neck, although you only touched the outside. A blind rivet makes its back swell when you pull the mandrel, so you only need the front. If the rivet does not fit the thickness, it sits loose.',
          ],
          ask: ['r2'],
        },
        {
          id: 'section',
          title: 'The cross-section: three measures',
          teach: [
            'A self-piercing rivet cuts through the top sheet and flares out in the bottom one without piercing it. In a joint sawn through and etched, a cross-section, you judge three dimensions. Head height: how far the head sits above or below the sheet surface. Interlock: how far the flared leg hooks into the bottom sheet. And the remaining thickness of the bottom sheet under the rivet.\n\nInterlock mainly decides strength; head height and remaining thickness mainly decide corrosion.',
          ],
          why: [
            'The flared leg hooks into the bottom sheet and holds the sheets together, so the interlock decides the strength. The head height and the remaining thickness mainly decide whether water can get in, so the corrosion.',
          ],
          simpler: [
            'Hook your fingers into a friend’s and pull: the further they overlap, the harder it is to pull apart. The interlock of a rivet works like that on the bottom sheet. The height of the head and the thickness underneath mainly tell whether water can get in.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'The force curve monitors every rivet',
          teach: [
            'You can only saw a few joints per shift. So the tool records the force-displacement curve for every rivet: press force against the travel of the punch. A good joint has a fixed shape: cutting, flaring into the die (the shaped anvil underneath), and a steep rise at the end.\n\nThe controller lays each curve over a window: a band around the good curves from validation. If a curve falls outside, the cell stops or the part goes to a repair station.',
          ],
          why: [
            'Each phase of setting, cutting, flaring and pressing gives its own section in the curve. A fault in the sheet, the die or the thickness distorts that section, so a curve outside the window points to a bad rivet.',
          ],
          simpler: [
            'A heart monitor in the hospital shows a fixed pattern when the heart beats healthily. If the pattern deviates, a nurse steps in. In the same way the curve of each rivet is laid over a window, and the part goes to repair when the curve falls out.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'trend',
          title: 'Clinching and the bottom thickness',
          teach: [
            'Clinching is monitored the same way. On top of that you measure the bottom thickness: how thin the button is pressed at the bottom, the standard check of a clinch joint without breaking it.\n\nIf the average slowly drifts, it is usually wear of punch or die, or a new batch of sheet with a different thickness or hardness. Treat that trend like a control chart in SPC: act before it reaches the limit, not after.',
          ],
          why: [
            'Punch and die wear slowly, so the button is pressed a little less deep with each joint. The average of the bottom thickness then creeps away, and you see that before a joint falls outside the limit.',
          ],
          simpler: [
            'A shoe sole wears slowly: you notice it from the thickness and replace it before a hole appears. You measure the bottom thickness of a clinch joint the same way, and you step in on the slow drift before the limit is reached.',
          ],
          ask: ['r0'],
        },
        {
          id: 'tailgate',
          title: 'A tailgate with rising force',
          film: true,
          example: {
            kind: 'faded',
            text: 'A cell sets self-piercing rivets in an aluminium tailgate. The window for final force is 36 to 44 kN, set in validation. Since the last die change, the average has been rising by about 0.4 kN per 1,000 rivets; it now stands at 42.8 kN. The cell sets 3,000 rivets per shift.',
            ask: 'After how many rivets does the average reach the upper limit, and what do you do now?',
            reveal: '(44 − 42.8) / 0.4 = 3, so 3 × 1,000 = 3,000 rivets: within one shift. Single curves scatter around the average, so the first rejects come even sooner. What you do now: inspect die and punch, check the sheet batch and thickness, make a cross-section to see head height and interlock, and set after how many rivets the die gets changed.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The curves are creeping to the top of the window. Before the cell starts stopping: cut a cross-section and look at that die.”',
      recall: [
        {
          q: 'With clinching (pressing sheets into each other) you measure how thick the bottom of each joint is. That size is slowly drifting, but is still within the limit. What is the most likely cause?',
          options: [
            'Wear of the punch or die, or a new batch of sheet',
            'Wear of the rivet itself',
            'The grip thickness of the blind rivets does not fit',
            'A wrong colour of the coating on the sheet',
          ],
          answer: 'Wear of the punch or die, or a new batch of sheet',
          why: 'A slow trend points to something that changes slowly: wear of punch or die, or sheet of a different thickness or hardness. A sudden jump points more to a single fault.',
        },
        {
          q: 'A self-piercing rivet drives itself into the sheets without a pre-drilled hole. You cut one through to inspect it. Which size mainly decides the strength?',
          options: [
            'How far the head sticks out above the top sheet',
            'The thickness of the rivet head',
            'How far the foot hooks into the bottom sheet',
            'The length of the rivet before setting',
          ],
          answer: 'How far the foot hooks into the bottom sheet',
          why: 'The foot spreads out in the bottom sheet like a hook. The further that hook sticks out, the harder it is to pull the sheets apart. How the head sits matters mainly for rust and a flat surface.',
        },
        {
          q: 'A blind rivet, which you set from one side, is loose after setting. What is the most likely cause?',
          options: [
            'The pin in the middle was pulled back too far while setting',
            'The rivet was set from the wrong side of the sheet',
            'The rivet is too strong for the sheet thickness',
            'The rivet does not suit the thickness, or the hole is too wide',
          ],
          answer: 'The rivet does not suit the thickness, or the hole is too wide',
          why: 'A blind rivet suits a certain total thickness of the sheets. If they are thinner or thicker, or the hole is too wide, the back does not fold tightly against the sheet. The rivet then does not clamp.',
        },
        {
          q: 'For every rivet the tool measures how the force builds up during pressing. One measurement falls outside the allowed limits. What should the control do?',
          options: [
            'Store the measurement and simply let the part go on',
            'Hold the part: stop or send to repair',
            'Automatically raise the press force of the cell',
            'Skip the next rivet in the part',
          ],
          answer: 'Hold the part: stop or send to repair',
          why: 'The measurement says the pressing went differently from good rivets in the trials. The rivet may not hook in well, and you cannot see that from outside. So the part only moves on once someone has looked at it.',
        },
        {
          q: 'You want to monitor in production whether self-piercing rivets are set well. What is part of that? Select all that apply.',
          kind: 'all',
          options: [
            'Estimating the head height of the rivets by eye',
            'Recording for every rivet how the force builds up in pressing',
            'Cutting one rivet per shift and nothing else',
            'Comparing each measurement with limits from earlier trials',
          ],
          answers: [
            'Recording for every rivet how the force builds up in pressing',
            'Comparing each measurement with limits from earlier trials',
          ],
          why: 'The tool records the rivet curve and the controller checks it against a window from the validation. Sawing is possible only a few times per shift and judging by eye proves nothing. Sawing them all open is like cutting every cake to see whether it is done: now you know, and there is nothing left to serve.',
        },
        {
          q: 'You cut a self-piercing rivet through. The foot hooks well into the bottom sheet, but the head sticks out far and little sheet is left under the rivet. What worries you most?',
          options: [
            'That water gets in and it corrodes, not the strength',
            'That it is not strong, because a raised head does not hook',
            'Whether the rivet has the right colour',
            'The cycle time of the setting tool',
          ],
          answer: 'That water gets in and it corrodes, not the strength',
          why: 'The interlock decides strength, and that is fine here. A high head and a thin remaining bottom sheet mainly decide whether water gets in, so the risk is corrosion.',
        },
      ],
      practice: [
        {
          q: 'You saw a rivet open to see whether it holds two sheets well. You also look at a clinch: a button pressed into the sheets without a rivet. What does each size tell you?',
          kind: 'match',
          pairs: [
            ['Head height', 'Whether the head lies neatly level with the sheet'],
            ['Interlock', 'How firmly the rivet hooks into the bottom sheet'],
            ['Remaining thickness', 'How much sheet is left under the rivet'],
            ['Bottom thickness', 'How flat the button without a rivet is pressed'],
          ],
          why: 'The interlock says whether the rivet holds. Head height and remaining thickness mainly say whether water can get in. With a clinch you just measure how flat the button was pressed: too thick hooks badly, too thin may crack.',
        },
      ],
      situation: {
        scene: 'An automotive supplier sets self-piercing rivets in battery trays. The process engineer wants to widen the window because the cell stops too often.',
        ask: 'What do you ask?',
        model: 'Why are curves falling outside: one cause, like a worn die or a new sheet batch, or random? Are the stops real bad joints? Let’s saw a few rejected joints and measure head height and interlock. If they are good, the window might be widened, but only after revalidation with cross-sections and agreement with the customer. Widening it without evidence hides the problem.',
        rubric: [
          'Looks for the cause of the stops first',
          'Suggests cross-sections to support any change',
          'Names revalidation and agreement with the customer',
        ],
      },
      sayIt: 'Explain to a production lead in 60 seconds what a force-displacement curve shows in riveting.',
      terms: [
        {
          term: 'Blind rivet',
          def: 'Hollow rivet with a mandrel, set from one side; the mandrel snaps off at a set force.',
        },
        {
          term: 'Head height',
          def: 'How far the head of a rivet sits above or below the sheet surface.',
        },
        {
          term: 'Interlock',
          def: 'How far the flared leg of a self-piercing rivet hooks into the bottom sheet; mainly decides strength.',
        },
        {
          term: 'Force-displacement curve',
          def: 'Press force against punch travel, recorded for every rivet or clinch joint and compared with a window.',
        },
        {
          term: 'Bottom thickness',
          def: 'The thickness at the bottom of a clinch button; the standard check of a clinch joint without breaking it.',
        },
      ],
    },
    {
      id: 'eng.joining.choosejoint',
      gist: 'Two different metals in a wet environment cause galvanic corrosion; also choose the joint for disassembly and yearly cost.',
      figure: 'eng.joining.rivet',
      title: 'Choosing a joining method: materials, corrosion, disassembly and cost',
      pre: [
        {
          q: 'Two metals that touch in water work like a battery. An aluminium plate is fixed with steel bolts and often gets wet. Aluminium is less noble than steel. What happens?',
          options: ['The steel is attacked faster', 'The aluminium is attacked faster', 'Both of them are attacked equally fast', 'They are attacked more slowly than apart'],
          answer: 'The aluminium is attacked faster',
          why: 'The least noble metal slowly dissolves. The aluminium gives off particles and so protects the steel. This is called galvanic corrosion. Prevent it by keeping the metals apart with adhesive or a coating, or by keeping the joint dry.',
        },
      ],
      parts: [
        {
          id: 'multi',
          title: 'When welding drops out',
          teach: [
            'In a multi-material design, with steel, aluminium, plastic and carbon fibre mixed, welding often drops out. What is left is bonding, riveting, clinching, screws and bolts, or combinations of them.\n\nThe first question is always: which materials touch, and is there moisture? Two metals touching in a wet environment form a battery. The least noble metal, the one that corrodes most easily, dissolves: galvanic corrosion.',
          ],
          why: [
            'Welding melts metal against metal, and that only works with related materials. Steel, aluminium, plastic and carbon fibre melt at very different temperatures or not at all, so you join them without melting.',
          ],
          simpler: [
            'A wooden clog and a glass vase cannot be melted together, but you can glue or screw them. It is the same with steel next to carbon fibre or plastic: welding does not work, so you choose adhesive, rivets or bolts, or a combination.',
          ],
          ask: ['r6'],
        },
        {
          id: 'galvanic',
          model: { id: 'eng.joining.choosejoint.galvanic', after: 0 },
          title: 'Galvanic corrosion',
          teach: [
            'The galvanic series ranks metals from less noble to noble. Aluminium sits below steel, and steel below stainless steel and carbon fibre. The further apart, the stronger the attack.\n\nAreas count too: a small anode (the metal that dissolves) against a large cathode (the nobler metal) is worst. A steel rivet in a large aluminium sheet is tolerable; an aluminium rivet in a large steel sheet is not. Remedies: an insulating adhesive layer between them, coated rivets, sealing, and a design that stays dry.',
          ],
          why: [
            'Two different metals with moisture between them form a battery: the less noble one dissolves. If that metal is small against a large nobler surface, all the current runs over little area and it goes fast.',
          ],
          simpler: [
            'A nail and a copper coin in a lemon make a small battery together, and the nail slowly dissolves. Aluminium next to steel in a wet environment behaves like that, and it goes fastest when the aluminium is only a small piece.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'end',
          title: 'Disassembly and recycling',
          teach: [
            'Disassembly counts more and more. The EU directive on end-of-life vehicles (2000/53/EC) requires 95% of the weight to be reused or recovered, and 85% reused or recycled. Bonded aluminium and steel are hard to separate and contaminate each other’s scrap.\n\nAnd for service: what must a mechanic be able to take off? A flow drill screw, a screw that forms its own hole and thread from one side, can come out. A bonded seam cannot.',
          ],
          why: [
            'Bonded parts do not come apart, so in recycling they must go into the shredder together and metals contaminate each other’s scrap. A screw you turn back leaves the parts whole and cleanly separated.',
          ],
          simpler: [
            'Chewing gum under a table can no longer be removed cleanly from the wood, while you take out an ordinary screw with a screwdriver. In the same way bonded parts must be shredded together at end of life, and that contaminates the scrap.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'cost',
          title: 'Cost per year',
          teach: [
            'Cost: weigh, per joint, the investment, the cycle time, the consumables and the inspection. A spot weld has no consumable; a rivet or screw does, and with hundreds per product and tens of thousands of products a year, that adds up.\n\nAdhesive adds stiffness and sealing, but needs an oven or waiting time, space and a bead check. A manager asks: which materials touch, what must come apart, what does it cost per year, and how do we check it in series?',
          ],
          why: [
            'A small amount per piece becomes a large amount if it is in every product and you make many products a year. Consumables, cycle time and inspection therefore count next to the purchase.',
          ],
          simpler: [
            'A small extra charge per cinema ticket seems nothing, but in a cinema with many visitors it adds up considerably in a year. The price of a rivet counts in the same way, because so many of them are used.',
          ],
          pictures: [
            {
              id: 'eng.joining.choosejoint.questions',
              alt: 'The four questions of a manager in a row: which materials touch, what must come apart, what does it cost per year and how do we check it in series.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'floor',
          title: 'A floor of aluminium on steel',
          example: {
            kind: 'faded',
            text: 'A maker of electric vans chooses the joint for a new floor of aluminium on steel. Assume 400 joining points per floor, 60,000 floors per year and these prices. Option A: self-piercing rivets at €0.06 each. Option B: flow drill screws at €0.15 each, set from one side and removable for repair. That makes €1.44 million a year for A and €3.6 million a year for B, both with an adhesive layer between the metals against corrosion.',
            ask: 'Is the difference of about €2.2 million a year worth it, and what do you weigh besides that difference?',
            reveal: 'A costs about €1.4 million per year in consumables, B about €3.6 million: a difference of well over €2 million per year. Against that: B works from one side, which can simplify the fixturing, and damage can be repaired. Also ask about cycle time per point, investment and inspection. A common choice: A as the base, B only where access or repair really demands it.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “Steel on aluminium with no adhesive layer between them? Then after a few winters there’s corrosion in the floor. And only use screws where you can reach just one side.”',
      recall: [
        {
          q: 'A designer picks rivets of a few cents. Hundreds go into one product, and tens of thousands of products are made yearly. The robot is already there and rivets are checked by sample. Which cost does he underestimate most easily?',
          options: [
            'The rivets themselves, counted over a year',
            'The robot, spread over the rivets',
            'The inspection, worked out per rivet',
            'The space that the rivet stock takes up',
          ],
          answer: 'The rivets themselves, counted over a year',
          why: 'A few cents, times hundreds of rivets, times tens of thousands of products becomes a large amount, and it comes back each year. A spot weld has no such consumable. The robot only weighs heavily if you still have to buy it; here it is already there.',
        },
        {
          q: 'If aluminium and steel touch in water, the aluminium dissolves. The more steel there is opposite it, the faster that goes. Which joint is the worst at a wet spot outdoors?',
          options: [
            'A small steel rivet in a large aluminium sheet',
            'Two aluminium sheets held together by adhesive',
            'Two steel sheets with a steel bolt through them',
            'A small aluminium rivet in a large steel sheet',
          ],
          answer: 'A small aluminium rivet in a large steel sheet',
          why: 'All that steel works on one small piece of aluminium. So the rivet is soon gone and the sheets come loose. The other way round, the attack spreads over a large sheet and goes much more slowly, though that is not ideal either.',
        },
        {
          q: 'A car maker bonds aluminium parts to steel. In fifteen years those cars go to the scrapyard. What problem do these parts give there?',
          options: [
            'Aluminium can be recycled one time at most',
            'The two metals are hard to separate',
            'The adhesive becomes toxic over the years',
            'The adhesive has perished and the parts fall apart',
          ],
          answer: 'The two metals are hard to separate',
          why: 'A smelter wants aluminium with aluminium and steel with steel. If they are glued together, one ends up in the furnace with the other and the metal loses value. The adhesive is made to hold for the whole life of the car, so taking them apart costs a lot of time.',
        },
        {
          q: 'A maker wants a mechanic to be able to replace the floor of a van later. The designer suggests four ways to fasten the floor. Which one does not fit that wish?',
          options: ['Bolts with nuts, right through the floor', 'Screws that go into the sheet from one side', 'Bolts in fixed threaded inserts', 'A seam of strong adhesive along the whole edge'],
          answer: 'A seam of strong adhesive along the whole edge',
          why: 'A screw or bolt can be turned back out and leaves the parts whole. A bonded seam is one solid joint across the whole area and cannot be undone without damage.',
        },
        {
          q: 'If aluminium touches steel and water gets to it, the aluminium soon corrodes (galvanic corrosion). What helps against that? Select all that apply.',
          kind: 'all',
          options: [
            'Pressing the metals directly against one another',
            'Putting an insulating adhesive layer between them',
            'Using an aluminium rivet in a large steel sheet',
            'Keeping the design dry and sealed',
          ],
          answers: [
            'Putting an insulating adhesive layer between them',
            'Keeping the design dry and sealed',
          ],
          why: 'Two things are needed: contact between the metals and moisture. Take one away and it stops. A small aluminium rivet in a large steel sheet is the worst case: all the attack then lands on that small piece.',
        },
        {
          q: 'A designer adds structural adhesive to a joint with rivets, for more stiffness and better sealing. What does that add in the factory, besides the adhesive itself?',
          options: [
            'Preheating, stress relieving and a check of the seam',
            'Curing, extra floor space and a check of the bead',
            'Pre-drilling, deburring and a check of the holes',
            'Shielding gas, extraction and a check of the spots',
          ],
          answer: 'Curing, extra floor space and a check of the bead',
          why: 'Adhesive is only strong once it has cured. That takes an oven or waiting time, and space to put the products down for that long. You also check that the bead, the line of adhesive, lies correctly. Pre-drilling goes with some rivets and screws; preheating and shielding gas go with welding.',
        },
        {
          q: 'In a car door steel, aluminium and plastic come together. Elsewhere in the same door there are spot welds of steel on steel, and they hold well. Why does the designer not have the three materials welded together?',
          options: [
            'The heat of welding warps the door',
            'The welds crack when it is slammed',
            'The materials melt too differently',
            'The large series makes it too costly',
          ],
          answer: 'The materials melt too differently',
          why: 'Plastic has melted long before metal is hot enough, and steel with aluminium gives brittle compounds. Warping, slamming or cost can be a reason elsewhere, but in this door the steel-on-steel welds hold well. So that is not the problem.',
        },
      ],
      practice: [
        {
          q: 'For four products you choose how the parts are joined. Each product sets a different requirement. Which method fits which requirement?',
          kind: 'match',
          pairs: [
            ['Must come apart for service', 'Bolts or flow drill screws'],
            ['Mixed materials with sealing', 'Adhesive plus rivets'],
            ['Same steel, high strength, cheap', 'Welding'],
            ['Fast, without heat, on coated sheet', 'Clinching'],
          ],
          why: 'Start with what the joint really must do. If it has to come apart, welding and adhesive drop out. Aluminium on steel does not weld well, so it becomes adhesive and rivets. With the same steel, welding is cheap. And a coating survives if no heat is involved.',
        },
      ],
      situation: {
        scene: 'In a project meeting at a maker of electric buses, the buyer proposes bonding every joint in the aluminium roof. “Adhesive is the cheapest per metre.”',
        ask: 'What do you ask?',
        model: 'What must come apart for service or crash repair, say a roof panel after a collision? Does the aluminium touch steel anywhere, and how do we insulate that? What load: shear, or peel at the edges too? And the cost per year: adhesive needs curing time, space and a bead check. Maybe adhesive plus rivets at the peel points, and screws where it must come apart. Let’s put the options side by side per joint.',
        rubric: [
          'Asks about disassembly and repair',
          'Names galvanic corrosion and the type of load',
          'Compares total cost, not just the price per metre',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest joint per piece need not be the cheapest choice.',
      terms: [
        {
          term: 'Multi-material design',
          def: 'A product in which different materials, such as steel, aluminium and plastic, are joined together.',
        },
        {
          term: 'Galvanic corrosion',
          def: 'Attack on the less noble metal when two metals touch in a wet environment.',
        },
        {
          term: 'Galvanic series',
          def: 'Ranking of metals from less noble to noble; the further apart, the stronger the galvanic corrosion.',
        },
        {
          term: 'Disassembly',
          def: 'Taking a product apart for service, repair or recycling.',
        },
        {
          term: 'Flow drill screw',
          def: 'Screw that forms its own hole and thread from one side; can be removed for repair.',
        },
      ],
    },
    {
      id: 'eng.joining.weldcell',
      gist: 'With two stations the operator loads while the robot welds, and that helps as long as loading takes no longer than welding.',
      film: 'eng.joining.weldcell',
      figure: 'eng.joining.cell',
      title: 'The robot welding cell: what is in it and why',
      pre: [
        {
          lintOk: 'Much about robot cells is fixed by safety standards, so a rule sounds likely; the reason is time.',
          q: 'Many welding robots have a table with two places for a workpiece. Why are there two?',
          options: [
            'For two different welding processes at the same time',
            'Because the machinery standard requires two',
            'As a spare in case the robot breaks down',
            'Loading one side while the robot welds the other',
          ],
          answer: 'Loading one side while the robot welds the other',
          why: 'While the robot welds, the operator removes the finished part on the other side and puts the next one ready. Then the table turns. That way the robot does not wait for the person, and hardly the other way round either.',
        },
      ],
      parts: [
        {
          id: 'robot',
          title: 'The robot and its supply',
          teach: [
            'A robot welding cell is a guarded space in which a robot welds. At its heart is a six-axis robot arm with a MAG torch on its wrist. Behind it stand the power source and the wire feeder, which pushes wire from a spool or drum to the torch.\n\nThe robot follows a program: a series of points, with the settings for each weld, such as wire feed speed and travel speed.',
          ],
          why: [
            'A robot arm with several joints brings the torch into any position at the seam, while the power source and the wire feeder supply current and wire. The program fixes the settings, so every weld is made the same way.',
          ],
          simpler: [
            'Your arm brings your hand to any point with shoulder, elbow and wrist, and you can repeat a movement you have practised. A robot arm does that with the welding torch: its joints bring the torch to every spot along the seam, and the program remembers the spots.',
          ],
          ask: ['r6'],
        },
        {
          id: 'stations',
          title: 'The fixture, positioner and two stations',
          teach: [
            'The workpiece sits in a welding fixture: a jig with stops and clamps that holds every part in the right place. The fixture often stands on a positioner: a turning or tilting table that turns the workpiece so the robot can weld flat as much as possible, the easiest and fastest position.\n\nMany cells have two stations, or a turntable with two sides: the operator loads one side while the robot welds on the other.',
          ],
          why: [
            'The robot welds on one side, while the operator on the other side swaps the workpiece in the fixture. So loading and welding go on together, and the cycle time is the longer of the two.',
          ],
          simpler: [
            'At the hairdresser the next client already sits waiting while the hairdresser is still cutting the previous one. So no time is lost changing over. A cell with two sides works like that: the robot welds on one side and the operator loads on the other, and the longer of the two sets the pace.',
          ],
          ask: ['r0', 'r1', 'r3'],
        },
        {
          id: 'clean',
          title: 'Torch cleaning and extraction',
          teach: [
            'Next to the robot is a torch cleaning station: every few parts the robot has the spatter, molten drops that stick, reamed out of the gas nozzle, anti-spatter fluid sprayed on and the wire cut to length. Without it the gas flow gets disturbed and you get porosity: gas bubbles in the weld.\n\nWelding gives off fumes and bright UV light. Fume extraction above the cell or at the torch removes the welding fumes; welding curtains or solid panels keep the light inside.',
          ],
          why: [
            'Spatter sticks in the gas nozzle and disturbs the gas flow, and then air reaches the weld pool and pores form. A fixed cleaning station removes it before that happens.',
          ],
          simpler: [
            'A coffee machine clogs if you never descale it, and then the water runs crooked and no good coffee comes out. A gas nozzle gets full of spatter in the same way, and then the gas no longer flows well. A fixed cleaning moment prevents that.',
          ],
          ask: ['r2'],
        },
        {
          id: 'safety',
          title: 'Fences and light curtains',
          teach: [
            'Safety: a fence around the cell, doors with a switch that stops the robot, and at the loading station a light curtain: a curtain of invisible light beams. If someone breaks a beam, motion on that side stops.\n\nWhat a consultant measures here: how much of the cycle time is the arc really burning, how long does the operator take to load, and does the robot wait for the person or the person for the robot?',
          ],
          why: [
            'A moving robot can seriously hit a person, so a fence and door switches stop the robot as soon as someone wants to enter the cell. At the loading station a light curtain cuts off the movement on that side.',
          ],
          simpler: [
            'A lift door does not close when a leg is in the way, and the lift does not move while the door is open. A welding robot cell stops in the same way as soon as a door opens or a light beam is broken, before anyone can be hit by the robot.',
          ],
          ask: ['r4'],
        },
        {
          id: 'bed',
          title: 'Frames for bed bases',
          film: true,
          example: {
            kind: 'worked',
            text: 'A cell welds frames for bed bases. The robot welds for 6 minutes per frame. The operator needs 4 minutes to take a frame out and load a new one. Turning the table takes 0.3 minutes.\n\nWith one station the robot waits during loading: 6 + 4 = 10 minutes per frame, so 6 frames per hour. With two stations the operator loads while the robot welds: 6 + 0.3 = 6.3 minutes per frame, and 60 / 6.3 = 9.5 frames per hour.\n\nThat is about 59% more output from the same robot. If loading takes longer than welding, the robot waits for the operator and a second station no longer helps.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What operators say: “I’m done loading before he’s done welding. In those minutes I do the finishing on the last frame.”',
      recall: [
        {
          q: 'A welding robot has two stations: the operator loads on one side while the robot welds on the other. Then the table turns. Welding takes longer than loading. How long does one part take?',
          options: [
            'The loading time minus the welding time of the cell',
            'The welding time plus the loading time of the operator',
            'The loading time of the operator itself',
            'The welding time plus the turning of the table',
          ],
          answer: 'The welding time plus the turning of the table',
          why: 'Loading happens during welding, so it costs no extra time as long as it takes less. Only the turning of the table adds to the welding time.',
        },
        {
          q: 'A consultant finds that the arc burns during only a small part of the cycle time of a robot cell. What does that tell her?',
          options: [
            'Much of the cycle is waiting or moving, not welding',
            'The robot welds too fast for its wire',
            'The shielding gas is being wasted between welds',
            'The operator loads the parts too quickly',
          ],
          answer: 'Much of the cycle is waiting or moving, not welding',
          why: 'Cycle time is the sum of welding, loading, waiting and moving. If the arc burns for only a small part of it, most of the cycle goes to steps in which the robot is not welding.',
        },
        {
          q: 'Every few parts a welding robot briefly drives to a fixed station in its cell. If it skips that for a day, there are gas bubbles in the weld. What happens at that station?',
          hint: 'Gas bubbles form when the shielding gas does not cover the weld well. What could cause that?',
          options: [
            'The robot is calibrated again',
            'The nozzle is cleaned there',
            'The welding fume is extracted',
            'The robot gets a new gas bottle',
          ],
          answer: 'The nozzle is cleaned there',
          why: 'During welding, drops of metal spatter into the nozzle. So the shielding gas flows badly, and air gets to the weld. At the station a spinning cutter takes the spatter out. A gas bottle lasts much longer than a few parts, and fume is extracted during the welding itself.',
        },
        {
          q: 'Next to a welding robot stands a positioner. The workpiece is fixed to it and has seams on every side. What is the positioner for?',
          hint: 'Think of the name: something is put into a position. What, and why would a welder want that?',
          options: [
            'Rotating the workpiece so the robot welds flat',
            'Moving the robot to the next cell',
            'Pushing the wire to the torch',
            'Aligning the light curtain of the loading station',
          ],
          answer: 'Rotating the workpiece so the robot welds flat',
          why: 'Flat welding is easiest and fastest, because the liquid metal does not run away. The positioner turns every seam to that position.',
        },
        {
          q: 'At a welding robot the operator loads parts on one side while the robot welds on the other. What protects him from the moving arm? Select all that apply.',
          kind: 'all',
          options: [
            'A colleague who stays beside the robot’s emergency stop',
            'A fence with doors that stop the robot when they open',
            'A curtain against the bright light of the welding',
            'A light curtain that stops the movement when someone reaches through',
          ],
          answers: ['A fence with doors that stop the robot when they open', 'A light curtain that stops the movement when someone reaches through'],
          why: 'The cell has to stop by itself as soon as someone comes too close. Relying on a colleague with a button is dangerous: the arm is faster than his reaction. A welding curtain is needed too, but it protects the eyes and does not stop a robot.',
        },
        {
          q: 'A welding robot has two fixture stations: while it welds at one, the operator loads the other. The operator is always done first. Which change is best for making more parts per hour?',
          options: [
            'Shorten the welding time per part',
            'Put a faster operator on the loading side',
            'Add a third station beside the cell',
            'Slow the table down to spare the mechanism',
          ],
          answer: 'Shorten the welding time per part',
          why: 'The robot welds longer than the operator needs to load, so welding sets the pace. Only a shorter welding time per part raises output; a faster operator or an extra station only adds waiting.',
        },
        {
          q: 'A welding robot stutters: the arc keeps cutting out for a moment, because the welding wire comes out of the torch in jerks. Which part of the cell do you check first?',
          options: [
            'The power source, which feeds the arc',
            'The torch cleaner, which removes spatter',
            'The feeder, with its rollers',
            'The positioner, which turns the part',
          ],
          answer: 'The feeder, with its rollers',
          why: 'This unit pulls the wire off the spool and pushes it with rollers through the hose to the torch. If the rollers are worn or too loose, the wire slips. The power source only supplies the current for the arc.',
        },
      ],
      practice: [
        {
          q: 'A robot welds in a guarded cell, and a person loads the parts. What does each piece of equipment in such a cell do?',
          kind: 'match',
          pairs: [
            ['Wire feeder', 'Pushes the wire to the torch'],
            ['Positioner', 'Turns the workpiece so the robot welds flat'],
            ['Torch cleaning station', 'Clears spatter and cuts the wire to length'],
            ['Light curtain', 'Stops the movement when a beam is broken'],
          ],
          why: 'The first three keep the weld good: the wire must come evenly, welding flat works best, and a clean nozzle lets the gas through. The light curtain is there for people: step into it and the robot stands still.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk at a trailer maker. In a single-station robot welding cell, the operator watches while the robot welds, and the robot stands still while he loads.',
        ask: 'What do you ask, and what do you suggest?',
        model: 'How long does the robot weld per part, and how long do loading and unloading take? If they are of the same order, a second station or a turntable can raise output a lot, because loading and welding then happen at the same time. Can we first measure a few shifts: arc time, loading time, waiting time? And is there room for a safe loading station with a light curtain?',
        rubric: [
          'Asks for weld and load time per part',
          'Suggests loading during welding, with a second station',
          'Wants to measure first and names safety at the loading station',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what is in a robot welding cell and why two stations often pay off.',
      terms: [
        {
          term: 'Welding fixture',
          def: 'Jig with stops and clamps that holds every part of a welded assembly in the right place.',
        },
        {
          term: 'Positioner',
          def: 'Turning or tilting table that turns the workpiece so the robot can weld flat as much as possible.',
        },
        {
          term: 'Torch cleaning station',
          def: 'Station where the robot has the gas nozzle cleaned, anti-spatter sprayed and the wire cut.',
        },
        {
          term: 'Fume extraction',
          def: 'System that removes welding fumes at the torch or above the cell.',
        },
        {
          term: 'Light curtain',
          def: 'Curtain of invisible light beams; breaking it stops robot motion on that side.',
        },
      ],
    },
    {
      id: 'eng.joining.fixturing',
      gist: 'A robot welds blind, so the seam must lie within about half a wire diameter; a good fixture is almost always cheaper than seam finding.',
      film: 'eng.joining.fixturing',
      figure: 'eng.joining.cell',
      title: 'Welding fixtures, tacking and sequence against distortion',
      pre: [
        {
          q: 'A robot welds a fillet weld with 1.2 mm wire. Roughly how accurately must the seam be in place?',
          options: [
            'To about ±0.6 mm, half the wire diameter',
            'To about 5 mm, a fingertip',
            'It does not matter: the robot sees the seam itself',
            'To about 0.01 mm, like machining',
          ],
          answer: 'To about ±0.6 mm, half the wire diameter',
          why: 'A rule of thumb from robot welding practice: within about half the wire diameter, or the arc misses the seam. Sensors catch more.',
        },
      ],
      parts: [
        {
          id: 'tolerance',
          title: 'The seam in the right place',
          teach: [
            'A robot welds blind: it goes to the programmed points. If the seam is off, the arc misses. A rule of thumb: the seam must be within about half the wire diameter, so ±0.6 mm with 1.2 mm wire.\n\nThat is why robot welding revolves around the fixture and accurate parts. The welding fixture has stops that put each part in one place, following the 3-2-1 principle (six support points that fix the part completely), and clamps that hold it there.',
          ],
          why: [
            'The arc is no wider than the wire, so if the seam lies more than half a wire diameter off, it misses. A robot does not correct itself, so the fixture must put the parts in place.',
          ],
          simpler: [
            'Anyone following a line with a marker by feel misses it if the line lies too far from the marker. A robot welds blind in that way: it goes to a fixed point, so the parts must lie exactly in place. A fixture holds each part.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'sensors',
          title: 'Seam finding costs time',
          teach: [
            'What the fixture misses, the robot catches with sensors. Seam finding: before welding, the live wire touches the workpiece at a few points, and the program shifts to match. Seam tracking during welding: the robot weaves slightly, swinging side to side, and reads from the current whether it is too close to one wall or the other.\n\nBoth cost cycle time on every part. A good fixture and good parts are almost always cheaper.',
          ],
          why: [
            'A sensor measures where the seam really lies and corrects the program, but that costs time on every part. A fixture that places the parts well costs money once and no cycle time.',
          ],
          simpler: [
            'A hiker who looks at the map at every junction walks slower than someone who knows the route. Seam finding is that map: the robot checks the seam on every part before welding, which costs time. A good fixture is the known route.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tack',
          title: 'Tacking and welding sequence',
          teach: [
            'Welding distorts: the weld metal shrinks as it cools and pulls the parts with it. Tack welding fixes the parts beforehand with short welds. They hold the gap constant and resist part of the shrinkage.\n\nThe welding sequence is the second lever: weld symmetrically about the centre, from the centre to the free ends, in short lengths. In back-step welding you lay short lengths against the direction of progress. The aim: let the shrinkage forces cancel each other as much as possible.',
          ],
          why: [
            'Weld metal shrinks on cooling and pulls the parts along. Tacking holds the parts in place and even, and a symmetrical sequence makes the shrinkage on both sides work against each other.',
          ],
          simpler: [
            'When you stretch a sheet, you pull at opposite corners at the same time, so that it does not pull crooked. You weld symmetrically about the middle in the same way, and the tack welds hold the corners in place beforehand.',
          ],
          ask: ['r4'],
        },
        {
          id: 'preset',
          title: 'Presetting',
          teach: [
            'Presetting is the third lever: setting the parts at an angle beforehand, so the shrinkage pulls them straight. How much is found with trial pieces; even TWI calls it hard to predict.\n\nHeavy clamping has a price: the workpiece stays straight, but the stress stays in and may later crack or distort during machining. Ask about distortion: what do the measurements of the first parts say, and is the sequence fixed in the robot program and the welding procedure?',
          ],
          why: [
            'If the shrinkage always pulls the parts the same way, you set them the other way beforehand. After cooling the shrinkage pulls them straight, and you find the right angle with test pieces.',
          ],
          simpler: [
            'An archer aims a little above the target because the arrow will drop on the way. With presetting you set the parts at an angle on purpose, because the shrinkage will pull them back to straight.',
          ],
          ask: ['r3'],
        },
        {
          id: 'beam',
          title: 'A beam that comes out short',
          film: true,
          example: {
            kind: 'worked',
            text: 'A 2-metre beam is built from seven pieces, with six butt welds between them. Each weld shrinks across the seam, so along the length of the beam. The first parts out of the fixture are 3 mm short. The process engineer works it out: 3 mm / 6 welds = 0.5 mm shrinkage per weld.\n\nThe fix: adjust the fixture and the saw lengths so the beam is 3 mm longer before welding, and fix the welding sequence, from the centre to the ends, so the shrinkage is the same every time.\n\nAfter the change he measures five beams: all within ±1 mm.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What welders say: “Start at one end and weld straight through, and it pulls crooked. Tack first, then from the middle outwards, alternating sides.”',
      recall: [
        {
          q: 'A welding robot has no camera or sensor. On one part the seam lies a few millimetres out of place. What happens?',
          options: [
            'The arc follows the seam because the metal is warm',
            'The robot corrects the seam by itself with the wire',
            'The arc misses, as the robot follows fixed points',
            'The program stops because the current drops',
          ],
          answer: 'The arc misses, as the robot follows fixed points',
          why: 'A robot follows the programmed points and does not see the seam unless there is a sensor. If the seam lies more than half a wire diameter off, the arc misses.',
        },
        {
          q: 'An operator clamps a part in the welding fixture, but it does not rest against the stop: a fixed rest point. “Never mind,” he says, “it can’t move.” The welding robot has no camera. What do you answer?',
          hint: 'Suppose the part lies 3 mm off and is held tight. Where does the robot weld then?',
          options: [
            '“The clamp holds it, but the stop sets the place”',
            '“Tighten the clamp, then the part slides into place”',
            '“True, the robot notices where the part lies”',
            '“True, the stop is there to carry the weight”',
          ],
          answer: '“The clamp holds it, but the stop sets the place”',
          why: 'The robot drives to fixed points. If the part lies 3 mm wrong, it welds 3 mm beside the seam, however tightly it is held. So first lay it against the stops and then clamp it. Six rest points fix a part completely: the 3-2-1 principle.',
        },
        {
          q: 'A welding robot can first find the seam on every part by touching it with the wire (seam finding). Why does an engineer prefer a better fixture that holds each part in place?',
          options: [
            'Seam finding works on stainless steel',
            'Seam finding needs a welding procedure of its own',
            'A welding fixture makes the weld itself stronger and cleaner',
            'Seam finding costs time per part; a fixture costs once',
          ],
          answer: 'Seam finding costs time per part; a fixture costs once',
          why: 'Every search move costs seconds, again on every part; the fixture is paid for once.',
        },
        {
          q: 'An engineer deliberately sets two parts of a beam slightly at an angle before they are welded together. Why does he do that?',
          options: [
            'Heating the weld in advance until it is soft',
            'The shrinkage then pulls the parts straight',
            'Placing a tack weld at the start of the seam',
            'Programming the robot in advance',
          ],
          answer: 'The shrinkage then pulls the parts straight',
          why: 'A weld shrinks as it cools and pulls the parts along. If you set them slightly the other way beforehand, the shrinkage pulls them straight. How much angle you need, you find out with a test piece.',
        },
        {
          q: 'A long beam warps because the welds shrink. What helps to limit that? Select all that apply.',
          kind: 'all',
          options: [
            'Finishing one whole side first',
            'Fixing the parts beforehand with short welds',
            'Releasing the clamps before welding',
            'Welding from the middle to the ends',
          ],
          answers: ['Fixing the parts beforehand with short welds', 'Welding from the middle to the ends'],
          why: 'The short welds (tacking) hold the parts in place. If you weld from the middle to the ends, the shrinkage can go two ways. Finishing one side first pulls the beam to that side, and without clamps it is free to warp.',
        },
        {
          q: 'A shop welds long beams from one end to the other in one go, and every beam comes out bent the same way. What is the best change?',
          kind: 'best',
          options: [
            'Tack first, then weld from the middle outward',
            'Weld faster so that the heat has less time to spread',
            'Leave out the tack welds so the beam can move freely',
            'Straighten the beams afterwards with a press',
          ],
          answer: 'Tack first, then weld from the middle outward',
          close: 'Weld faster so that the heat has less time to spread',
          why: 'Every beam is welded in one direction and comes out bent the same way: the shrinkage keeps pulling one way. Tacking and welding from the middle lets the forces cancel. Welding faster helps against distortion too, and is the right next step once the sequence is right. Straightening afterwards only treats the symptom.',
        },
      ],
      practice: [
        {
          q: 'Four techniques you meet in robot welding of a seam. What does each do?',
          kind: 'match',
          pairs: [
            ['Seam finding', 'Touches the workpiece with the wire beforehand'],
            ['Seam tracking', 'Corrects during welding via the current'],
            ['Tacking', 'Fixes the parts beforehand with short welds'],
            ['Back-step welding', 'Lays short sections against the direction of travel'],
          ],
          why: 'A robot sees nothing, so it first taps to know where the seam starts. If the sheet moves during welding, it notices that from the current. Tacking keeps the parts in place, and stepping back spreads the shrinkage.',
        },
      ],
      situation: {
        scene: 'At a maker of steel staircases, the stringers (the side beams) come out of the welding robot bent. The department head wants to straighten them with a press after welding.',
        ask: 'What do you ask?',
        model: 'Straightening costs time on every part and may load the weld. What do the measurements say: is the distortion the same every time? Then we can prevent it. Is the welding sequence fixed, and do we weld symmetrically? Can the fixture preset the parts, so the shrinkage pulls them straight? Let’s change the sequence on a few parts and measure before we buy a press.',
        rubric: [
          'Wants to measure first whether the distortion repeats',
          'Names welding sequence and symmetric welding',
          'Suggests presetting in the fixture instead of straightening afterwards',
        ],
      },
      sayIt: 'Explain to a department head in 60 seconds why a welding robot needs a good fixture.',
      terms: [
        {
          term: 'Seam finding',
          def: 'Before welding, the robot touches the workpiece with the wire and shifts the program to match.',
        },
        {
          term: 'Seam tracking',
          def: 'The robot weaves during welding and corrects on the current, so it stays in the seam.',
        },
        {
          term: 'Tack welding',
          def: 'Fixing parts beforehand with short welds that hold the gap and resist part of the shrinkage.',
        },
        {
          term: 'Welding sequence',
          def: 'The fixed order and direction of the welds, chosen so the shrinkage cancels out as much as possible.',
        },
        {
          term: 'Presetting',
          def: 'Setting parts at an angle beforehand, so the weld shrinkage pulls them straight.',
        },
      ],
    },
    {
      id: 'eng.joining.arcon',
      gist: 'Duty factor is arc-on time divided by paid time, and labour is almost always the biggest item in the cost per metre of weld.',
      figure: 'eng.joining.cell',
      title: 'Arc-on time and the cost of a metre of weld',
      pre: [
        {
          q: 'A manual welder works 8 hours. For how long does the arc usually burn?',
          options: ['Almost 8 hours', 'About 6 hours', 'About 1 to 2.5 hours', 'Less than 10 minutes'],
          answer: 'About 1 to 2.5 hours',
          why: 'In manual welding the arc often burns only 10 to 30% of the time; the rest is preparing, tacking, grinding, waiting and walking.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'The operating factor',
          model: { id: 'eng.joining.arcon.factor', after: 0 },
          teach: [
            'Arc-on time is the time the arc is really burning. The rest of the day goes to fetching parts, tacking, grinding, changing wire, waiting for the crane and walking. The operating factor is arc-on time divided by paid time.\n\nIn manual welding it is often 10 to 30%. A robot cell in series reaches much more; suppliers quote up to about 90%. Do not confuse it with the duty cycle of a power source: how many minutes in 10 it may weld at a given current before cooling down.',
          ],
          why: [
            'The arc burns for only part of the day, because preparing, grinding and waiting happen without an arc. The operating factor is that part, so a high factor means the paid time is used better.',
          ],
          simpler: [
            'A taxi driver works for a whole shift, but drives with a passenger for only part of that time. The rest goes on waiting and driving around. The operating factor is that part for a welder: how long an arc is really burning.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'cost',
          title: 'The cost per metre of weld',
          teach: [
            'The cost per metre of weld has four parts. Labour and machine: arc time per metre divided by the operating factor, times the hourly rate. Wire: weld metal per metre divided by the deposition efficiency, the share of the wire that really ends up in the weld, times the price per kilo. Gas: litres per minute times minutes of arc time. And power, usually the smallest item.\n\nLabour is almost always the biggest item. So a higher operating factor pays more than cheaper wire.',
          ],
          why: [
            'Each item is an amount times a price: time times hourly rate, kilos of wire times price per kilo. An hour of labour and machine costs far more than a kilo of wire, so time per metre weighs most.',
          ],
          simpler: [
            'A cleaning company spends little on soap and cloths and most on the hours of its cleaners. In a metre of weld the wire and gas are likewise small, and the time of the welder and the machine weighs the most.',
          ],
          pictures: [
            {
              id: 'eng.joining.arcon.costparts',
              alt: 'Table with the four parts of the cost per metre of weld: labour and machine, wire, gas and power, with what each is built up from.',
            },
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'raise',
          title: 'Raising the operating factor',
          teach: [
            'How do you raise the operating factor? With the same ideas as on a line: parts laid out in a set (kitting), a positioner so the welder does not walk around the workpiece, wire from a drum of hundreds of kilos instead of a 15 kg spool, and tacking in a separate fixture or by a colleague.\n\nAnd keep the weld small. Overwelding, welding bigger than the drawing asks, costs extra time with the square of the throat.',
          ],
          why: [
            'Every minute not spent on welding pushes the factor down. Preparing, positioning and drums instead of spools remove those minutes, and a smaller weld costs less arc time per metre.',
          ],
          simpler: [
            'A carpenter who lays out the material and tools in advance works faster than one who keeps walking to the van. In welding you likewise remove the time when the arc is not burning, and the share in which it does burn goes up.',
          ],
          ask: ['r4'],
        },
        {
          id: 'measure',
          title: 'Measuring to improve',
          teach: [
            'Measuring has become easy: modern power sources record arc time, current and voltage per weld, and weld data monitoring adds it up per welder, cell or shift. Then you see the operating factor in black and white.\n\nUse that number to improve, not to judge welders: someone grinding and preparing has no arc burning but does necessary work. The right question is: where does the time go that is not arc time?',
          ],
          why: [
            'A power source logs arc time, current and voltage for every weld without anyone writing them down. Summing those logs per welder, cell or shift turns the operating factor into a measured number that shows where the minutes go.',
          ],
          simpler: [
            'A step counter shows where your time goes, and you use it to make better use of your time, not to punish someone. You use the operating factor in the same way: to see where the time goes, not to hold welders to account.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hand',
          title: 'By hand or by robot',
          example: {
            kind: 'faded',
            text: 'An a5 fillet weld needs about 196 grams of weld metal per metre. The arc has to burn for about 2.4 minutes per metre for that, the same by hand and by robot. Manual welding: operating factor of 30% and an hourly rate of €60. Robot cell: 70% and €90 per hour for robot and operator together. Wire costs €2.50 per kilo; the deposition efficiency is 95%. Per metre that comes to: by hand 8 minutes of paid time, €8.00 labour and €0.52 wire; robot 3.4 minutes, €5.14 labour and €0.52 wire.',
            ask: 'Which is cheaper per metre, which item drives the difference, and what happens to the robot’s advantage if its operating factor drops?',
            reveal: 'By hand the labour costs €8.00 per metre, by robot €5.14. Wire costs about €0.52 for both. The robot wins on operating factor, not by welding faster. If it only reaches 40%, it costs €9.00 per metre: more than by hand. Below an operating factor of about 45% the robot is therefore more expensive.',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'What engineers say: “The robot doesn’t weld faster than Jan, but it isn’t grinding or searching. If it drops below forty-five percent arc-on time, Jan is cheaper.”',
      recall: [
        {
          q: 'The operating factor is the share of paid time in which the welding arc burns. A metre of weld needs a fixed arc time. What happens to the paid time per metre if the operating factor rises?',
          options: [
            'It stays the same, because the arc time is fixed',
            'It rises, because the arc burns longer per hour',
            'It falls, because you divide by a larger factor',
            'It doubles if the factor rises by half',
          ],
          answer: 'It falls, because you divide by a larger factor',
          why: 'Paid time is arc time divided by the operating factor. With the same arc time and a larger factor, less paid time is left per metre.',
        },
        {
          q: 'Of every kilo of welding wire, 90 percent used to end up in the weld (the deposition efficiency), now only 80 percent. What happens to the wire cost per metre of weld?',
          options: [
            'They rise, because more wire is needed',
            'They fall, because less wire goes into the weld',
            'They stay the same, because the weld is equally large',
            'They fall, because the wire gets cheaper',
          ],
          answer: 'They rise, because more wire is needed',
          why: 'The efficiency is the part of the wire that ends up in the weld. If less ends up there, you must buy more wire for the same amount of weld metal.',
        },
        {
          q: 'A welding shop looks for where its weld cost per metre comes from. What is usually the biggest item in the cost per metre of weld?',
          options: [
            'The wire per metre of weld',
            'The shielding gas per metre',
            'The power of the power source',
            'Labour and machine time per metre',
          ],
          answer: 'Labour and machine time per metre',
          why: 'A welder is paid by the hour, but the arc burns for only part of that hour. The rest is laying out, measuring and grinding. That is where most of the money goes. So cheaper wire saves little; keeping the arc burning more saves a lot.',
        },
        {
          q: 'A welding machine gets hot and has to cool now and then. Its plate says: 60% duty cycle at 300 amps. That percentage goes for a block of ten minutes. What does it mean?',
          hint: 'What limits a device that delivers a lot of current for a long time?',
          options: [
            'The welder should weld sixty percent of the day',
            'The machine can weld at 300 A for six of the ten minutes',
            'The machine delivers sixty percent of the 300 A',
            'The machine switches off after sixty minutes of welding',
          ],
          answer: 'The machine can weld at 300 A for six of the ten minutes',
          why: '60% of ten minutes is six minutes of welding and then four minutes of cooling. If you lower the current, you may weld longer. It says something about the machine and nothing about how hard the welder works.',
        },
        {
          q: 'The operating factor is the share of paid time in which a welder’s arc burns. What makes that share larger? Select all that apply.',
          kind: 'all',
          options: [
            'Using wire from a small spool',
            'Laying out the parts in a kit',
            'Making the weld larger than the drawing asks',
            'Using a positioner to turn the workpiece',
          ],
          answers: ['Laying out the parts in a kit', 'Using a positioner to turn the workpiece'],
          why: 'Kitting and a positioner remove time in which the arc does not burn. A small spool means more wire changes and an oversized weld more time.',
        },
        {
          q: 'You measure in what share of working time the welding arc burns (the operating factor). Why do you use that number to improve the work and not to judge welders?',
          options: [
            'Grinding and preparing is necessary work without a burning arc',
            'The welder cannot measure the operating factor himself',
            'A high operating factor means a bad weld',
            'The number does not change if the welder works faster',
          ],
          answer: 'Grinding and preparing is necessary work without a burning arc',
          why: 'A welder who grinds or prepares does necessary work but lets no arc burn. The good question is where the time goes that is not arc time.',
        },
        {
          q: 'On a welding robot the arc burns only 40 percent of the time. The department wants more output from the robot. What is the best proposal?',
          kind: 'best',
          options: [
            'First find out where the other time goes',
            'Make the robot weld faster per part',
            'Replace the robot with welders by hand',
            'Lower the hourly rate of the robot cell',
          ],
          answer: 'First find out where the other time goes',
          close: 'Make the robot weld faster per part',
          why: 'At forty percent the arc burns less than half of the time. The rest goes to loading, waiting and changing, and welding faster does not change that. Welding faster becomes the best step when the arc already burns almost all the time.',
        },
      ],
      practice: [
        {
          q: 'These terms are about welding and what it costs. What does each mean?',
          kind: 'match',
          pairs: [
            ['Operating factor', 'Arc-on time divided by paid time'],
            ['Duty cycle', 'How long a power source may weld per cycle before it cools down'],
            ['Deposition efficiency', 'The part of the wire that ends up in the weld'],
            ['Overwelding', 'Making a weld larger than the drawing asks'],
          ],
          why: 'Three of the four say where money goes: time without an arc, wire that vanishes as spatter and metal nobody asked for. Duty cycle is about something else: how long the machine can keep going before it has to cool.',
        },
      ],
      situation: {
        scene: 'The production manager of a machine builder wants to buy a welding robot “because it welds twice as fast”. He shows a quote based on travel speed.',
        ask: 'What do you ask?',
        model: 'What is the operating factor of our manual welders today, and what will the robot realistically reach at our batch sizes? The gain is in arc time, not travel speed. With small batches, a lot of time goes into programming and changing fixtures. Can we first measure arc time for a few weeks with the power sources, then put the cost per metre by hand and by robot side by side?',
        rubric: [
          'Shifts the question from travel speed to operating factor',
          'Names batch size, programming and fixture changes',
          'Suggests measuring and a cost comparison per metre',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why arc-on time says more than travel speed.',
      terms: [
        {
          term: 'Arc-on time',
          def: 'The time the welding arc is really burning.',
        },
        {
          term: 'Operating factor',
          def: 'Arc-on time divided by paid time; often 10 to 30% in manual welding.',
        },
        {
          term: 'Duty cycle',
          def: 'How many minutes in 10 a power source may weld at a given current before it must cool down.',
        },
        {
          term: 'Deposition efficiency',
          def: 'The share of the wire that really ends up in the weld; the rest is spatter and loss.',
        },
        {
          term: 'Weld data monitoring',
          def: 'System that collects arc time, current and voltage per weld from the power sources and adds them up.',
        },
      ],
    },
    {
      id: 'eng.joining.weldsystem',
      gist: 'A weld can only partly be checked afterwards, so standards demand a controlled process: a welding coordinator and an ISO 3834 level per execution class.',
      figure: 'eng.joining.cell',
      title: 'Weld quality as a system: ISO 3834, EN 1090 and the IWE',
      pre: [
        {
          q: 'More heavily loaded steelwork needs a fuller quality system for welding. ISO 3834 has three steps for that: part 4 is light, part 3 medium, part 2 heavy. A company builds ordinary halls, the second lightest class of four (EXC2). Which part fits?',
          options: ['Part 2: for heavy work', 'Part 3: the middle step', 'Part 4: for very light work', 'No part: this work is too light'],
          answer: 'Part 3: the middle step',
          why: 'An ordinary hall asks for more than a shed, but less than a bridge. So EN 1090-2 links EXC1 to part 4, EXC2 to part 3 and the two heaviest classes to part 2. Mind you: a lower number is stricter here.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'A controlled process',
          teach: [
            'A weld can only partly be checked afterwards: even NDT does not see everything. That is why the welding standards demand that the whole process is under control. ISO 3834 sets those quality requirements for fusion welding (welding by melting, such as MAG and TIG) in three levels: part 2 comprehensive, part 3 standard, part 4 elementary. Part 5 lists the standards that go with it.\n\nIt covers everything around the weld: contract review, design, personnel, equipment and maintenance, welding procedures, consumable storage, inspection, nonconformities, calibration and traceability.',
          ],
          why: [
            'A weld can only be partly checked afterwards, so the quality has to come from the process. The standard therefore describes everything around the weld, from contract and personnel to equipment, welding procedures and traceability.',
          ],
          simpler: [
            'A brewer cannot look inside every bottle, so the brewery watches the yeast, the temperature and the clean tanks. A weld can likewise only be partly checked afterwards, which is why standards demand that the whole process around it is well managed.',
          ],
          ask: ['r3'],
        },
        {
          id: 'classes',
          title: 'Execution class and ISO 3834',
          teach: [
            'In steel construction the level follows the execution class from EN 1090-2, EXC1 to EXC4: how strict the requirements for a structure are. EXC1 asks for ISO 3834 part 4, EXC2 part 3, EXC3 and EXC4 part 2.\n\nEN 1090-1 governs CE marking of load-bearing steel structures. A notified body certifies the fabricator’s factory production control: its own system that makes sure every product meets the specification. No certificate, no CE marking.',
          ],
          why: [
            'A more heavily loaded structure needs stricter control, so a higher execution class links to a more comprehensive part of ISO 3834. The CE marking depends on a certified factory production control system.',
          ],
          simpler: [
            'A swimming diploma gets harder as the water gets deeper, and the deepest pool needs the strictest diploma. A more heavily loaded steel structure likewise needs a higher execution class and a more comprehensive part of the welding standard.',
          ],
          pictures: [
            {
              id: 'eng.joining.weldsystem.classes',
              alt: 'Table with the execution class and the part of ISO 3834 that goes with it: EXC1 part 4, EXC2 part 3, EXC3 and EXC4 part 2.',
            },
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'coordinator',
          title: 'The welding coordinator',
          teach: [
            'The key person is the welding coordinator, who is responsible for everything to do with welding. ISO 14731 has three levels of knowledge: comprehensive, specific and basic. In practice the diplomas of the IIW (International Institute of Welding) go with them: IWE (International Welding Engineer), IWT (technologist) and IWS (specialist).\n\nEN 1090-2 sets which level is needed per execution class, steel grade and plate thickness: the heavier the class and the thicker or stronger the steel, the higher.',
          ],
          why: [
            'Procedures, certificates, inspection and deviations depend on one another, so a gap in one breaks the chain. One person who knows them all can see where it breaks, and heavier classes ask for more of that knowledge.',
          ],
          simpler: [
            'A captain is responsible for everything on board, from the cargo to the crew, but does not have to do everything alone. A welding coordinator is likewise responsible for everything to do with welding, at a level that fits the class.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'manager',
          title: 'What a higher class costs',
          teach: [
            'What a manager weighs: a higher class opens new markets, such as bridges and heavily loaded structures. But it needs a more comprehensive system, a coordinator at a higher level, stricter quality levels and more NDT. That has to be in every quote.\n\nQuestions to ask: which execution class do we work in, who is the welding coordinator and at what level, when was the last audit, and are welder certificates and welding procedures kept up to date?',
          ],
          why: [
            'Each step up in class switches on more requirements: a fuller ISO 3834 part, a better qualified coordinator, stricter levels and more NDT. Each requirement adds work and hours, and a quote has to cover them.',
          ],
          simpler: [
            'A contractor who takes on a bigger job needs more permits and better people and includes that in the quote. A higher execution class likewise costs more system and supervision, and the customer must see that in the price.',
          ],
          ask: ['r6'],
        },
        {
          id: 'bridge',
          title: 'A footbridge in EXC3',
          example: {
            kind: 'faded',
            text: 'A steel fabricator with 14 welders works in EXC2, with ISO 3834-3 and a welding coordinator at the specific level. A customer asks for a footbridge in EXC3. Every welder certificate to ISO 9606-1 must be confirmed by the coordinator every 6 months.',
            ask: 'What changes in the system, and how many confirmations does the coordinator sign per year?',
            reveal: 'The system must move to ISO 3834-2, with a new audit by the certification body. The welds generally move to quality level B, with more NDT. For thick or high-strength grades a coordinator at the comprehensive level is needed, an IWE, employed or hired in. Confirmations: 14 welders × 2 per year = 28 signatures, plus any renewal of certificates that falls due. Put that in the quote for the bridge.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “EXC3 isn’t just a stricter drawing. It’s 3834-2, an IWE behind the scenes and an auditor who goes through all your paperwork.”',
      recall: [
        {
          q: 'At a steel fabricator, the welding coordinator makes sure that welding follows the rules. More welders join. Why does that give him more work?',
          options: [
            'He has to sign off their certificates regularly',
            'He has to do the difficult welding himself',
            'Stricter rules apply to more welders',
            'He has to train the welders in the shift',
          ],
          answer: 'He has to sign off their certificates regularly',
          why: 'A welder may only make the welds his certificate covers. The coordinator confirms at fixed intervals that each welder still really does that work. Without that signature the certificate lapses. Welding or training people is not part of his role.',
        },
        {
          q: 'A fabricator wants to help build a stadium and picks a part of ISO 3834, the standard for welding quality. Which part sets the strictest requirements?',
          hint: 'Read what follows each part, and do not go by the number.',
          options: [
            'Part 4: elementary',
            'Part 3: standard',
            'Part 2: comprehensive',
            'Part 5: list of standards',
          ],
          answer: 'Part 2: comprehensive',
          why: 'Mind you: the lowest number is the strictest. Part 2 asks the most, such as checks of material and proof of each step. It goes with heavy work such as bridges and stadiums (EXC3 and EXC4). Part 5 just lists which other standards belong with it.',
        },
        {
          q: 'A steel fabricator sells load-bearing beams in the EU. With the CE mark he shows that he makes and checks his beams by the same controlled way of working. What does he need for that?',
          options: [
            'A customer who has approved the drawings',
            'A drawing that states the class of the work',
            'An X-ray of the welds in those beams',
            'A certificate for the control in his factory',
          ],
          answer: 'A certificate for the control in his factory',
          why: 'One good beam does not prove that the next is good too. So a notified body from outside looks at the whole way of working in the factory. That is called factory production control. Without that certificate the CE mark may not go on.',
        },
        {
          q: 'A welding company wants to test its welds only when they are done, with sound and X-rays. The welding standards say that is not enough: they also demand a tested recipe and a certified welder. Why?',
          options: [
            'Because such a test makes the weld a little weaker',
            'Because such a test can miss defects in the weld',
            'Because a rejected weld can no longer be repaired',
            'Because a weld cannot be tested for months',
          ],
          answer: 'Because such a test can miss defects in the weld',
          why: 'Sound and X-rays do not see every spot that is badly joined. A good result therefore does not prove that the weld is good, so each step beforehand has to be right too. A tensile test does break a weld, but sound and X-rays leave it whole. Repair is often still possible.',
        },
        {
          q: 'A steel builder has to appoint someone as welding coordinator. The director wants to take his best welder. What is true about this role? Select all that apply.',
          kind: 'all',
          options: [
            'It must be the welder who delivers the neatest work',
            'This person is responsible for everything around welding in the company',
            'The knowledge of a beginning welder is enough',
            'How much knowledge is needed depends on the kind of structure, the steel and the thickness',
          ],
          answers: [
            'This person is responsible for everything around welding in the company',
            'How much knowledge is needed depends on the kind of structure, the steel and the thickness',
          ],
          why: 'The coordinator makes sure that method, welders and checks are right. That takes knowledge of welding, not necessarily the steady hand of the best welder. The heavier the structure and the thicker or stronger the steel, the higher the level asked for.',
        },
        {
          q: 'A steel fabricator wants to quote for a stadium. He knows that stricter requirements apply there than for his sheds, but not which ones. What is the best first step?',
          options: [
            'Enrol his welding coordinator for a higher diploma',
            'Find out which execution class applies to the stadium',
            'Have his welders certified again for thicker steel',
            'Put a generous sum for extra weld testing in the quote',
          ],
          answer: 'Find out which execution class applies to the stadium',
          why: 'The execution class says how strict the requirements are. From it follow the quality system, the level of the coordinator and the amount of weld testing. A higher diploma, a new certificate or an extra sum can be the right step after that. Now you do not know yet whether it is needed.',
        },
        {
          q: 'A steel fabricator writes two quotes for the same amount of steel: a shed and a grandstand. The grandstand has a higher execution class, because a break there is worse. Why does it cost more?',
          options: [
            'It comes with a heavier quality system and more weld testing',
            'The steel price rises as soon as the class is higher',
            'Welders ask more pay for a higher class',
            'The customer pays for the inspection of the standard himself',
          ],
          answer: 'It comes with a heavier quality system and more weld testing',
          why: 'With a higher class the company records more, needs a welding coordinator with more training and has more welds tested. That costs hours and money, so it belongs in the quote.',
        },
      ],
      practice: [
        {
          q: 'EN 1090 sorts steel structures into classes, from EXC1 (light) upwards. ISO 3834 is about welding quality in a company: the lower the part number, the stricter. What goes with each class, and what does the CE mark need?',
          kind: 'match',
          pairs: [
            ['EXC1', 'Part 4: elementary'],
            ['EXC2', 'Part 3: standard'],
            ['EXC3', 'Part 2: comprehensive'],
            ['CE marking', 'A certified factory production control'],
          ],
          why: 'The worse the effects of a break, the heavier the class, and the more demands on the welding. The part number runs down along the way: part 4 asks the least, part 2 the most. The CE mark is separate from that and is about the factory as a whole.',
        },
      ],
      situation: {
        scene: 'The managing director of an EXC2 steel fabricator wants to bid on a bridge project in EXC3. “We already weld well, it’s just a bit more inspection.”',
        ask: 'What do you ask?',
        model: 'EXC3 asks more of our system: ISO 3834-2 instead of part 3, with a new audit. Does our welding coordinator have the required level for these steel grades and thicknesses, or do we need an IWE? Quality level B and more NDT cost welding time and repairs. Can we set the extra cost and the lead time for certification against the value of the project before we bid?',
        rubric: [
          'Names the move to ISO 3834-2 and the audit',
          'Asks about the level of the welding coordinator',
          'Sets the extra cost against the value of the project',
        ],
      },
      sayIt: 'Explain to a managing director in 60 seconds what ISO 3834 and EN 1090 ask of a welding company.',
      terms: [
        {
          term: 'ISO 3834',
          def: 'Standard for quality requirements in fusion welding, in levels: part 2 comprehensive, part 3 standard, part 4 elementary.',
        },
        {
          term: 'CE marking',
          def: 'Declaration that a product meets the European requirements; for load-bearing steel via EN 1090-1.',
        },
        {
          term: 'Notified body',
          def: 'Government-recognised certification body that, among other things, certifies factory production control.',
        },
        {
          term: 'Factory production control',
          def: 'A manufacturer’s own system that makes sure every product meets the specification; certified for CE marking.',
        },
        {
          term: 'IWE',
          def: 'International Welding Engineer: IIW diploma at the highest level of welding coordination.',
        },
      ],
    },
  ],
};
