// eng.machining (EN): Machining: turning, milling, drilling, grinding, CNC, cutting data, tools, fixtures, part quality.
export default {
  lessons: [
    {
      id: 'eng.machining.processes',
      gist: 'Turning makes round parts, milling flats and slots, drilling holes; grinding reaches ±0.005 mm or better, but is slow and only used where needed.',
      film: 'eng.machining.processes',
      title: 'Turning, milling, drilling, grinding',
      pre: [
        {
          lintOk: 'A grinder for round parts is a real rival for a shaft; the question starts from a rough bar and the why says what the grinder is for.', q: 'You need a round steel shaft with two shoulders (places where the diameter steps up or down) and a groove around it. Which machine makes it from a rough bar?',
          options: ['A milling machine', 'A drill press', 'A lathe', 'A cylindrical grinder'],
          answer: 'A lathe',
          why: 'Round parts come from turning on a lathe: the part spins and a fixed cutting tool shapes it. A milling machine spins the tool instead, a drill press only makes holes, and a cylindrical grinder only takes the last bit off a shaft that is already round.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Machining and turning',
          teach: [
            'Machining means making a part by cutting away material in small curls called chips, until the shape on the drawing is left. You start from a bar, plate or casting that is too big.\n\nIt is the opposite of casting or moulding, where you push material into a shape. Machining is accurate and flexible, but every gram you cut off costs machine time and ends up as scrap metal.',
            'Turning, on a lathe: the part spins and a fixed cutting tool moves along it. It makes round shapes: shafts, bushings (short tubes), flanges (round discs with bolt holes), threads, grooves and bores (accurate holes along the centre).\n\nOn the floor you hear a steady hiss and see chips fly off. Many modern lathes also have driven tools: small motorised cutters that mill a flat or drill a cross hole (a hole sideways through the part) without moving the part to another machine.',
          ],
          why: [
            'A cutting edge can only peel material away, never add it. So you always start too big, and everything that comes off costs time and ends up as chips.',
            'When the part spins on its own axis and the tool stays put, the tool takes off the same amount all the way round. So what comes out is always round.',
          ],
          simpler: [
            'Think of someone carving a wooden duck from a block. Everything that is not duck falls to the floor as shavings. Machining works the same way: you start too big and cut away what does not belong to the part.',
            'Think of a potter at a spinning wheel. The clay turns while the hand stays still against it, so the shape is always round. A lathe does this with metal, using a steel cutting tool instead of a hand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mill',
          title: 'Milling',
          teach: [
            'Milling: the tool spins and the part, clamped on the table, moves under it. It makes flat faces, pockets (recesses), slots and contours (curved outlines).\n\nA typical milled slot is a keyway: a slot in a shaft where a key, a small steel block, sits, so a gear or pulley turns with the shaft. A standard mill moves in three directions, called axes: left-right (X), front-back (Y), up-down (Z). Five-axis machines also tilt the part or the tool head, for shapes like pump impellers (bladed wheels).',
          ],
          why: [
            'A spinning cutter only cuts where it touches the part. So the shape depends on how the part slides underneath: in a straight line that gives a flat face or a slot.',
          ],
          simpler: [
            'Think of a lawn mower. The blade spins and you push the mower along the grass. Push straight and a straight strip appears; push in an arc and you get an arc. A milling machine does the same with metal, with far more force.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drill',
          title: 'Drilling',
          teach: [
            'Drilling: a spinning drill makes round holes, usually on a milling machine. A drilled hole comes out a few hundredths to a tenth of a millimetre too big.\n\nFor an accurate hole you drill slightly too small, then finish with a reamer: a tool that takes off the last 0.1 to 0.3 mm. For a thread you use a tap, a screw-shaped cutter. Holes deeper than about five times the diameter get slow and risky: chips jam and drills break.',
          ],
          why: [
            'In a deep hole the chips cannot get out. They pile up, the drill gets hot and jams. The deeper the hole compared with its diameter, the bigger that problem.',
          ],
          simpler: [
            'Think of a sink with a drain full of hair. The water cannot get away and stays put. In a deep hole the chips cannot escape either: they stay in, and the drill jams.',
          ],
          ask: ['r0'],
        },
        {
          id: 'grind',
          title: 'Grinding',
          teach: [
            'Grinding: a fast-spinning abrasive wheel, made of hard grains like very fine sandpaper, removes tiny amounts. It reaches a tight tolerance, the allowed deviation from the drawing size, and a fine finish, also on hardened steel (heat-treated to be very hard), which wears normal cutting tools fast.\n\nTurning holds about ±0.02 mm; grinding ±0.005 mm or better. Grinding is slow and needs its own machine, so engineers grind only where the drawing demands it, like bearing seats: the diameters where a ball bearing sits.',
          ],
          why: [
            'A grinding wheel takes off a minuscule bit at a time with very many small grains, without big forces. That makes it very accurate and lets it work on hard steel too.',
          ],
          simpler: [
            'Think of a nail file: with small strokes you take off a very thin layer. It is slow, but you get a smooth and exact edge. Grinding works like this on metal, even on steel that is hard.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'route',
          title: 'A shaft routed',
          example: {
            kind: 'worked',
            text: 'A gearbox output shaft. The route, the list of steps and machines: saw a steel bar of Ø55 mm (55 mm diameter) to length (1 minute). Turn it on a CNC lathe, a computer-controlled lathe, to Ø50 with shoulders, leaving 0.2 mm extra on the Ø35 bearing seat for grinding (6 minutes). Mill a 10 mm wide keyway (3 minutes).\n\nHarden it at an outside heat treater, who heats the steel and cools it fast to make it hard (3 days). Grind the bearing seat to Ø35 k6, a standard size class that allows 16 µm, or 0.016 mm (4 minutes).\n\nCutting time: 14 minutes. Lead time, the calendar time from start to finished part: about 6 days, almost all of it hardening, transport and waiting.',
          },
          film: true,
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “We turn it, mill the keyway, send it out for hardening, then grind the bearing seats. The grinding’s four minutes, the hardener’s three days.”',
      recall: [
        {
          q: 'A colleague looks at a drawing and says: “That hole is just a few centimetres deep, so drilling it is easy.” What do you want to know before you agree?',
          options: [
            'The material, since in a soft metal the depth of a hole hardly matters',
            'The diameter, since depth has to be judged against the width of the drill',
            'The machine, since a stiff spindle is what keeps the chips from jamming',
            'The tolerance, since a tight size is what makes a drill break deep down in a hole',
          ],
          answer: 'The diameter, since depth has to be judged against the width of the drill',
          hint: 'Picture the chips climbing out along the drill. What decides how hard that trip is?',
          why: 'Depth counts against the diameter: a few centimetres is shallow for a thick drill and deep for a thin one. Beyond about five times the diameter the chips jam and drills break.',
        },
        {
          q: 'A shaft gets a keyway: a straight slot that holds a small block of metal (the key), so that a wheel cannot spin on it. With which process do you make that slot?',
          options: ['Milling, with a spinning tool', 'Turning, with a spinning shaft', 'Reaming, with a tool in a hole', 'Grinding, with a spinning wheel'],
          answer: 'Milling, with a spinning tool',
          why: 'A milling cutter is a spinning tool that moves along a part lying still, and that leaves a straight slot. Turning makes everything round, and reaming only makes an existing hole more accurate.',
        },
        {
          q: 'A bearing has to go on a shaft. The spot where it sits has been hardened and may be only 0.005 mm off its size. Which process finishes that spot?',
          options: ['Drilling', 'Rough turning', 'Sawing', 'Grinding'],
          answer: 'Grinding',
          why: 'A grinding wheel takes off very thin layers, even from hard steel. That way you hold a size to a few thousandths of a millimetre. Turning, sawing and drilling take off far more at once and are too coarse for this.',
        },
        {
          q: 'On a lathe you turn a rough bar into a neat round shaft. That is called turning. What spins while you do it?',
          hint: 'Think of a potter at the wheel. On a lathe, find what plays the part of the clay and what that of the hand.',
          options: ['The cutting tool', 'The workpiece', 'Both', 'The table'],
          answer: 'The workpiece',
          why: 'The workpiece spins and the tool moves calmly along it. That is what makes it round. In milling it is the other way round: there the tool spins, and you can make flat faces too.',
        },
        {
          q: 'A shaft drawing asks only for ±0.1 mm on its main diameter, and has no bearing seat. A colleague wants it ground to be safe. What do you say?',
          options: ['Grinding is more accurate, so the safe choice is to grind the whole shaft', 'Grinding is only possible on shafts that have been hardened first', 'Turning already holds that tolerance, so grinding only adds time and cost', 'Grinding is quicker than turning, so it saves machine time'],
          answer: 'Turning already holds that tolerance, so grinding only adds time and cost',
          why: 'Turning holds about ±0.02 mm, far inside ±0.1. Grinding is slow and needs its own machine, so it is used only where the drawing demands it.',
        },
      ],
      practice: [
        {
          q: 'A workshop can machine a piece of metal in four ways. What do you mainly make with each?',
          kind: 'match',
          pairs: [
            ['Turning', 'Round parts such as shafts and bushings'],
            ['Milling', 'Flat faces, slots and pockets'],
            ['Drilling', 'Round holes'],
            ['Grinding', 'Very tight sizes, also in hard steel'],
          ],
          why: 'If the part spins, it becomes round. If the tool spins and moves sideways, you get a face or a slot. A drill goes straight down and makes a hole. A grinding wheel takes off very little, so with it you reach the tightest sizes.',
        },
        {
          q: 'A steel bushing needs a hardened, accurate bearing bore. Put the route in a sensible order.',
          kind: 'order',
          items: ['Saw the bar to length', 'Turn the bushing to size, leaving a little extra in the bore', 'Have it hardened', 'Grind the bore to final size'],
          why: 'Grinding also works on hardened steel and reaches the tightest size, so it comes last. Before hardening you leave a little extra to grind away.',
        },
      ],
      situation: {
        scene: 'You’re at a machining company. Sales complains that a standard shaft has a lead time of three weeks, while the cutting time is only 14 minutes. The production manager says the machines are full.',
        ask: 'What do you ask?',
        model: 'Can we walk the route: which steps, which machines, and what happens between them? How much of the three weeks is the outside hardening and the transport and waiting around it? And what batch size, the number of parts made in one go, do we run per step? A batch of 200 waiting at every machine adds days without anyone noticing.',
        rubric: [
          'Asks for the full route, step by step',
          'Asks about outsourced steps and the waiting around them',
          'Asks about batch sizes between steps',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds which machining process makes which shape, and why grinding costs extra.',
      terms: [
        { term: 'Turning', def: 'The part spins against a fixed cutting tool; makes round parts. Done on a lathe. In everyday use, also rotating or going round.' },
        { term: 'Milling', def: 'A spinning tool cuts a part that moves under it; makes flat faces, pockets and slots.' },
        { term: 'Keyway', def: 'A slot in a shaft for a key, a small steel block, so a gear or pulley turns with the shaft.' },
        { term: 'Reamer', def: 'A tool that finishes a slightly undersized drilled hole to an accurate size.' },
        { term: 'Grinding', def: 'An abrasive wheel removes tiny amounts for tight tolerances and a fine finish, also on hardened steel.' },
        { term: 'Tolerance', def: 'How far a size may deviate from the drawing, for example ±0.02 mm.' },
      ],
    },
    {
      id: 'eng.machining.cutting',
      gist: 'Cutting speed drives most of the heat and tool wear, so engineers raise feed and depth of cut first and cutting speed last.',
      film: 'eng.machining.cutting',
      figure: 'eng.machining.lathe',
      title: 'Cutting speed, feed and depth of cut',
      pre: [
        {
          q: 'You turn a steel shaft with a carbide insert, a cutting tip of very hard material that stands heat well. A walker covers about 80 metres per minute. Roughly how fast does the steel move past the tip?',
          options: ['About 2 m/min', 'About 20 m/min', 'About 200 m/min', 'About 2,000 m/min'],
          answer: 'About 200 m/min',
          why: 'Carbide in steel runs at roughly 150 to 300 metres per minute, the pace of a runner. Much slower is possible, but then you do not earn back the expensive insert. Much faster burns the edge. This is called the cutting speed.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Cutting speed and spindle speed',
          teach: [
            'Cutting speed (Vc, in metres per minute) is how fast the cutting edge moves through the material. Tool and material set it.\n\nMost tools today use a carbide insert: a small, replaceable tip of very hard tungsten carbide, clamped in a holder. Carbide runs at 150 to 300 m/min in steel, 100 to 200 in stainless steel, 300 to 1,000 or more in aluminium, 40 to 80 in titanium. Older HSS tools (high-speed steel) run about 30 in steel.',
            'Spindle speed n, in rpm (revolutions per minute), follows from the diameter D in mm: n = Vc × 1,000 / (π × D). A Ø50 part (50 mm diameter) at 200 m/min needs 200,000 / 157 = 1,273 rpm.\n\nA smaller diameter needs more rpm for the same cutting speed. That is why a lathe speeds up audibly when the tool moves towards the centre: the control keeps Vc constant, up to a set maximum rpm.',
          ],
          why: [
            'The material rubs past the cutting edge at that speed. The faster, the more friction and heat, so the right speed depends on what you cut and what you cut with.',
            'A part covers its circumference with each revolution, and that is smaller at a smaller diameter. For the same speed past the edge, a thin part has to turn more often.',
          ],
          simpler: [
            'Think of rubbing your hands together. Rub slowly and they stay cool; rub fast and they get hot. At the cutting edge it works the same way: faster through the metal means more heat.',
            'Think of a big and a small carousel where you want to race along the rim at the same pace. On the small carousel you go round more often, because each lap is shorter. A thin part needs more revolutions in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'feed',
          title: 'Feed and depth of cut',
          teach: [
            'Feed is how far the tool moves forward while it cuts. In turning: mm per revolution (f, say 0.25). In milling: mm per tooth of the cutter (fz, say 0.1), so table feed in mm/min = fz × number of teeth × rpm.\n\nDepth of cut (ap) is how deep the tool goes in, in mm. Metal removed per minute, in cm³, is Vc (m/min) × ap (mm) × f (mm). All three raise that volume equally, but speed also drives most of the heat and tool wear.',
          ],
          why: [
            'With each revolution the tool moves on a bit and leaves a track. The further it moves, the wider and deeper that track, and the rougher the surface.',
          ],
          simpler: [
            'Think of a farmer ploughing a field. The plough goes deep into the soil and moves over a bit on every pass. More of both shifts a lot of soil, but furrows far apart are coarse.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trade',
          title: 'Faster or longer-lasting',
          teach: [
            'Time for one turning pass = length / (f × n). Higher speed shortens the cycle time but cuts tool life, how long an edge lasts, fast. A rule of thumb for carbide: 20% more speed roughly halves it. Raising feed instead costs less tool life, but leaves a rougher surface.\n\nSo engineers push feed and depth first, then speed. Roughing passes remove most of the metal; a separate, gentler finishing pass gives the final size and surface.',
          ],
          why: [
            'A cutting edge wears from heat. A higher cutting speed makes much more heat per cut, whereas more feed mainly gives a thicker chip. That is why speed costs far more tool life than feed does.',
          ],
          simpler: [
            'Think of a car you always drive flat out. It gets home sooner, but the tyres and the engine wear out much faster. A higher cutting speed costs a lot of tool life in the same way; more feed costs much less.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Listening to the cut',
          teach: [
            'On the floor, a good cut sounds like a steady hiss. A high whine or screech is chatter: vibration that leaves a wavy surface. Chips should break into short curls, shaped like a 6 or a 9; long strings wrap around the part.\n\nEngineers argue about catalogue values from the tool supplier versus “what always worked”. A good question: who set the current values, and when were they last tested?',
          ],
          why: [
            'Vibration in the edge and the part shows up as sound and leaves a wave pattern. A good cut runs smoothly, so sound and chips tell you whether the process is right.',
          ],
          simpler: [
            'Think of a bicycle chain. When it runs well you hear a soft hum; when it grinds or squeaks you know something is wrong. A setter listens to the cut in the same way: a steady hiss is good, a whine is not.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'pass',
          title: 'Roughing a shaft',
          example: {
            kind: 'worked',
            text: 'Roughing a Ø60 shaft over 200 mm in C45 (a common medium-carbon steel) with a carbide insert, Vc 220 m/min, f 0.3 mm/rev. n = 220,000 / (π × 60) = 220,000 / 188.5 = 1,167 rpm. Feed rate, the distance the tool travels per minute: 0.3 × 1,167 = 350 mm/min. Time per pass = 200 / 350 = 0.57 min, 34 seconds.\n\nRaise the roughing feed to 0.4: 467 mm/min, 26 seconds, about 8.6 seconds saved per pass. With 3 roughing passes per part (each counted at this same time, for simplicity) and 5,000 parts a year, that’s about 36 hours of machine time a year.\n\nThe finishing pass stays at 0.15 mm/rev for the surface.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t crank up the speed, you’ll just eat inserts. Push the feed on the roughing passes and leave the finish pass alone.”',
      recall: [
        {
          q: 'A tool turns a bar down and moves towards the centre while the cutting speed stays the same. What does the spindle speed do?',
          options: ['It stays the same as the diameter shrinks', 'It goes down as the diameter shrinks', 'It goes up as the diameter shrinks', 'It cannot be set while the diameter shrinks'],
          answer: 'It goes up as the diameter shrinks',
          why: 'A smaller diameter has a shorter circumference. To keep the same speed past the edge, the spindle has to turn more often.',
        },
        {
          q: 'In turning, the tool moves a little further along the shaft with each revolution: the feed. You raise it and leave the rest the same. How long does the cut take then?',
          options: ['Shorter, because the tool reaches the end sooner', 'Longer, because the tool takes off a thicker chip', 'Just as long, because the shaft still turns as fast', 'That depends on the cutting speed, not on the feed'],
          answer: 'Shorter, because the tool reaches the end sooner',
          why: 'The tool covers the same distance in bigger steps, so it gets there sooner. It does cost something: the grooves lie further apart, so the surface gets rougher.',
        },
        {
          q: 'A cutting edge wears mainly through heat. In turning you may lower one setting to make the edge last much longer. Which one do you choose?',
          options: ['The depth of cut: how thick the layer of metal is', 'The cutting speed: how fast the metal passes the edge', 'The feed: how far the tool moves while turning once', 'The length of cut: how far the tool goes along the metal'],
          answer: 'The cutting speed: how fast the metal passes the edge',
          why: 'The faster the metal moves past the edge, the hotter the edge gets, and hot material wears fast. Depth and feed count too, but much less. That is why you lower the cutting speed first when there is too much wear.',
        },
        {
          lintOk: '"It gets smoother" is the direct opposite intuition about feed and surface finish.', q: 'You are turning a shaft and let the tool move along further per revolution. So you raise the feed. What happens to the surface?',
          options: ['It gets smoother', 'The chip shape changes, the finish stays', 'It gets rougher', 'It depends on the speed'],
          answer: 'It gets rougher',
          why: 'The tool leaves a fine spiral groove, like the one on a record. If it moves further per revolution, the grooves lie further apart and get deeper. That is why you choose a low feed for the last cut.',
        },
        {
          q: 'An operator says his speed and feed have always worked well. The supplier’s catalogue gives different values. Which question helps most?',
          options: ['Which operator has run these values on the machine the longest?', 'Which values are the cheapest for this cutting edge?', 'Which machine from the supplier is the newest?', 'Who set the current values, and when were they last tested?'],
          answer: 'Who set the current values, and when were they last tested?',
          why: 'Without knowing who chose the values and when they were last tested, you cannot compare them with the catalogue. The other questions say nothing about the values themselves.',
        },
        {
          q: 'A turning shop first cuts a shaft fast and rough. Then it goes over it once more, gently. Why does it do that in two passes?',
          options: ['The tool has to cool down in between, or the size is off', 'Rough work removes metal fast, gentle work gives the size and a smooth surface', 'The faster the second pass goes, the smoother the surface becomes', 'The first pass gives the right size, the second takes the chips away'],
          answer: 'Rough work removes metal fast, gentle work gives the size and a smooth surface',
          why: 'Roughing runs hard to remove metal fast and leaves a rough surface. A separate gentler pass at a low feed then gives the final size and surface without that load on the part.',
        },
      ],
      practice: [
        {
          q: 'While turning a shaft you change one thing at a time. Match each change to the effect that fits best.',
          kind: 'match',
          pairs: [
            ['More cutting speed', 'Much less tool life'],
            ['More feed', 'A rougher surface'],
            ['Smaller diameter at the same cutting speed', 'A higher spindle speed'],
            ['More depth of cut', 'A thicker layer comes off per pass'],
          ],
          why: 'Fast past the edge gives heat, so wear. More feed puts the grooves further apart. A thin shaft has a short circumference and must turn more often for the same speed. And a deeper cut takes a thicker layer.',
        },
        {
          q: 'You hear and see the following while turning. Which things point to a problem with the cut? Select all that apply.',
          kind: 'all',
          options: ['A steady hiss', 'A high whine or screech', 'Chips that break into short curls', 'Long strings of chips wrapping around the part', 'A wavy surface after the cut'],
          answers: ['A high whine or screech', 'Long strings of chips wrapping around the part', 'A wavy surface after the cut'],
          why: 'A whine points to vibration, which leaves a wavy surface, and long strings point to chips that do not break. A steady hiss and short curls belong to a good cut.',
        },
      ],
      situation: {
        scene: 'You’re at a machining client. The production manager wants to raise all cutting speeds by 30% across the shop “to get more out of the machines”.',
        ask: 'What do you ask?',
        model: 'Which machines are actually the bottleneck, the step that limits total output? Speeding up the others won’t give a single extra part. And 30% more speed can cut tool life by more than half, so more tool changes and more risk of scrap. Can we pick the bottleneck machine, look at feed and depth first, and test one product with the tooling supplier before rolling anything out?',
        rubric: [
          'Asks where the bottleneck is',
          'Names the tool life and scrap cost of higher speed',
          'Proposes a controlled test, starting with feed and depth',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what cutting speed, feed and depth of cut are, and why faster isn’t always cheaper.',
      terms: [
        { term: 'Cutting speed', def: 'Vc: speed of the cutting edge through the material, in m/min.' },
        { term: 'Spindle speed', def: 'Revolutions per minute, from cutting speed and diameter.' },
        { term: 'Feed', def: 'How far the tool advances per revolution (turning) or per tooth (milling).' },
        { term: 'Depth of cut', def: 'ap: how deep the tool cuts into the material, in mm.' },
        { term: 'Carbide insert', def: 'A small replaceable cutting tip of tungsten carbide, clamped in a holder.' },
        { term: 'Tool life', def: 'How long a cutting edge lasts before it must be changed.' },
      ],
    },
    {
      id: 'eng.machining.turnfinish',
      gist: 'Theoretical roughness follows feed² over nose radius; overhang beyond about 3 × D needs a tailstock, beyond about 6 × D also a steady rest.',
      film: 'eng.machining.turnfinish',
      title: 'Finish turning: roughness, chips and slender parts',
      pre: [
        {
          lintOk: 'Cutting speed is what most people expect to decide surface finish; the why points to feed and tip radius.', q: 'A shaft spins, and in the last, fine cut a small cutting insert takes off a thin layer. What mainly decides how rough the surface gets?',
          options: ['How fast the shaft spins during that last cut', 'How far the insert moves on per turn and how round its tip is', 'How thick the layer is that the insert takes off in that cut', 'How hard the metal is at the surface of the shaft'],
          answer: 'How far the insert moves on per turn and how round its tip is',
          why: 'The tip of the insert leaves a fine spiral track. How far it moves on per turn (the feed) is the distance between the grooves. The rounder the tip, the less deep they are.',
        },
      ],
      parts: [
        {
          id: 'groove',
          title: 'Roughness when finish turning',
          teach: [
            'In finish turning the insert leaves a track like the groove in a vinyl record: a fine spiral. The distance between two grooves is the feed per revolution.\n\nThe tip of the insert is rounded. That rounding is the nose radius, usually 0.4, 0.8 or 1.2 mm. A larger nose radius makes the grooves shallower, so the surface is smoother. More feed puts the grooves further apart, and makes them deeper.\n\nRoughness is given as Ra: the average deviation from the mean surface line, in µm (thousandths of a millimetre).',
            'The rule of thumb from the literature: Ra ≈ f² / (32 × r) × 1,000, with the feed f in mm/rev, the nose radius r in mm and Ra in µm. At f 0.2 and r 0.8 that is 0.04 / 25.6 × 1,000 = 1.56 µm.\n\nMind the square: halve the feed and Ra drops to a quarter. This is the theoretical value for a sharp insert in a rigid setup. In practice you often measure up to about twice that, through wear and vibration.',
          ],
          why: [
            'The tip of the insert traces a spiral and leaves ridges of metal between the grooves. If the grooves lie further apart or the tip is sharper, the ridges get higher.',
            'A small arc of a circle gets much taller as it gets wider: the height grows with the square of the width. That is why feed counts in the square, and why a bigger corner radius helps.',
          ],
          simpler: [
            'Think of the rows in a knitted scarf. Rows far apart feel coarser than fine rows. When finish turning, the grooves are the rows: the further apart, the rougher the surface feels.',
            'Think of a marble you roll over a corrugated sheet. If the waves are far apart it sinks deep into each dip; if they are close together it rolls almost straight on. Wider grooves give much deeper valleys in the same way.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'chips',
          title: 'Chips that break',
          teach: [
            'On top of the insert is a small shape, the chip breaker, that curls the chip until it snaps. Each chip breaker works in a window of feed and depth of cut; the catalogue draws it as a small area.\n\nIn finish turning, with little feed and depth of cut, you are often below that window: long strings that wrap around the part and scratch the surface. What suppliers advise: an insert with a finishing chip breaker, a bit more depth of cut or feed, or a smaller nose radius.',
          ],
          why: [
            'A chip only breaks when it curls tightly enough. The chip breaker curls it, but on a thin finishing cut it curls too little and stays on the part as a string.',
          ],
          simpler: [
            'Think of a pencil sharpener. A thick curl snaps off by itself, but if you sharpen very thinly a long string comes out that does not break. Chips are thin in finish turning, so strings appear.',
          ],
          ask: ['r3'],
        },
        {
          id: 'slender',
          title: 'Slender parts',
          teach: [
            'A shaft that sticks far out of the chuck bends away under the tool, or starts to vibrate. The number that counts is slenderness: the overhang, how far the part sticks out unsupported, divided by the diameter (L/D).\n\nMachine builders’ rule of thumb: up to about 3 × D the chuck alone will do. Above that, the tailstock supports the free end with a centre. Above about 6 × D a steady rest is added: a support with rollers halfway along.',
          ],
          why: [
            'A protruding part bends like a diving board: the longer it is compared with its thickness, the more it gives way under the tool. So the ratio L/D, not the length alone, tells you when it needs support.',
          ],
          simpler: [
            'Think of a ruler sticking out over the edge of a table. If little sticks out it stays stiff; if a lot sticks out it springs at a tap. A long shaft bends under the tool in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shaft',
          title: 'A shaft to Ra 1.6',
          example: {
            kind: 'faded',
            text: 'A Ø40 shaft in C45 (a common medium-carbon steel) must reach Ra 1.6 µm; that is what the drawing says. The setter finish turns with a nose radius of 0.8 mm and a feed of 0.25 mm/rev.\n\nIn theory: 0.25² / (32 × 0.8) × 1,000 = 0.0625 / 25.6 × 1,000 = 2.4 µm. Too rough, even before any wear. The team wants margin and aims, in theory, at half the drawing value, 0.8 µm, because in practice it can come out up to twice as high.',
            ask: 'Which feed gives 0.8 µm in theory with this nose radius? Work f back from the formula.',
            reveal: 'f = √(Ra × 32 × r / 1,000) = √(0.8 × 32 × 0.8 / 1,000) = √0.02048 = 0.143, so about 0.14 mm/rev. Check: 0.14² / 25.6 × 1,000 = 0.77 µm. The finishing cut now takes 0.25 / 0.14 = 1.8 times as long.\n\nAlternative: a 1.2 mm nose radius with a feed of 0.18 gives 0.0324 / 38.4 × 1,000 = 0.84 µm. But a larger radius pushes harder against the part. On this stiff shaft that works; on a slender shaft you are asking for chatter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You won’t get Ra 1.6 at 0.25 feed on a point-eight radius. Take the one-point-two and go to 0.18, that shaft is stiff enough.”',
      recall: [
        {
          q: 'You are finish turning a shaft and want a smoother surface. You can change two things: how far the tool moves per revolution (feed) and how round its tip is (corner radius). What do you do?',
          options: ['Less feed and a bigger corner radius', 'More feed and a bigger corner radius', 'Less feed and a smaller corner radius', 'More feed and a smaller corner radius'],
          answer: 'Less feed and a bigger corner radius',
          why: 'Less feed puts the grooves closer together and a bigger corner radius makes them shallower. Both give a smoother surface.',
        },
        {
          lintOk: '"Ra stays the same" is the null answer beside half, quarter and double: what someone says who thinks only the tip radius sets the finish.', q: 'By the formula, the roughness of a turned surface depends on the feed squared: three times the feed gives nine times the roughness. You halve the feed. What happens to the roughness?',
          options: ['It drops to about half', 'It drops to a quarter', 'It stays the same', 'It doubles'],
          answer: 'It drops to a quarter',
          why: 'Half times half is a quarter. So a little less feed already makes the surface a good deal smoother. In reality you do not quite reach the calculated value, because of wear and vibration.',
        },
        {
          q: 'A shaft sticks out of the chuck of a lathe. Rule of thumb: above 3 times its thickness you support the end, above 6 times the middle too. Your shaft is 20 mm thick and sticks out 160 mm. What do you do?',
          options: ['Leave it unsupported, as 160 mm is short enough', 'Support both the end and the middle', 'Clamp the shaft more firmly', 'Let the shaft spin faster'],
          answer: 'Support both the end and the middle',
          why: '160 / 20 = 8 times the thickness, so above 6. Without support the shaft bends away from the tool, vibrates and ends up thicker in the middle. You support the end with the tailstock and the middle with a steady rest.',
        },
        {
          q: 'In the last, fine cut of a shaft the metal chips do not break off. They become long strings that wrap around the shaft. What helps?',
          options: ['Let the shaft turn a lot slower, so the chips get shorter', 'Use much more coolant to wash the strings away', 'Let the insert move further per turn, for a thicker chip', 'Use an insert with a rounder tip, so the chip curls more'],
          answer: 'Let the insert move further per turn, for a thicker chip',
          why: 'A thin, limp chip bends along and does not break. If the insert moves further per turn, or you cut a little deeper, the chip gets thicker and snaps. An insert with a chipbreaker does that for thin chips too. A rounder tip makes the chip thinner instead.',
        },
        {
          lintOk: 'Blaming the formula when the measured Ra is higher is the realistic reaction this question tests.', q: 'By the formula a turned surface should have a roughness of 1.0 µm. On the part you measure 1.8 µm. What is the most sensible reaction?',
          options: ['Odd: the formula is wrong and should be replaced', 'Normal: the formula assumes a sharp insert without vibration', 'Odd: the gauge is broken, as rougher than calculated cannot be', 'Odd: the feed on the machine was set twice as high'],
          answer: 'Normal: the formula assumes a sharp insert without vibration',
          why: 'The formula gives the best case: a sharp insert in a rigid setup. Wear and vibration push the real value up, in practice to about twice the theory.',
        },
      ],
      practice: [
        {
          q: 'These terms belong to finish turning a shaft. What is each?',
          kind: 'match',
          pairs: [
            ['Feed', 'The distance between two grooves'],
            ['Corner radius', 'The rounding of the insert’s tip'],
            ['Ra', 'The average roughness of the surface'],
            ['Chip breaker', 'A shape on the insert that makes the chip break'],
          ],
          why: 'With each revolution the tool moves on by one feed and leaves a groove. A rounder tip makes that groove shallower. Together they set the roughness, which you state as Ra. The chipbreaker has another job: it prevents long strings.',
        },
        {
          q: 'A shaft is held at one end in the lathe. The further it sticks out, the more support it needs. Put the support in order from a short to a long shaft.',
          kind: 'order',
          items: ['Only the chuck, which holds the shaft at one end', 'Also the tailstock, which supports the free end', 'A steady rest as well, which supports the middle'],
          why: 'A short shaft is stiff enough in the chuck. Above about three times the diameter the free end bends away from the tool, so you support it. Above about six times the middle sags too, and then the steady rest comes in.',
        },
      ],
      situation: {
        scene: 'Gemba walk at a hydraulics supplier. On one lathe, 8% of the piston rods (long, thin shafts) are rejected on roughness, mostly in the middle of the rod. The operator has already lowered the feed twice.',
        ask: 'What do you ask?',
        model: 'How far does the rod stick out, and how thick is it: is the tailstock supporting it, and is there a steady rest? Is the scrap really in the middle, where it can bend the most? Can you see or hear chatter? If it is a slenderness problem, lowering the feed helps little and costs time. Then better support, or a smaller nose radius that pushes less, is the first test.',
        rubric: [
          'Asks about overhang, diameter and support',
          'Links where the scrap occurs to the rod bending or vibrating',
          'Sees that lowering the feed again and again does not fix the real problem',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why the roughness of a turned part depends on the feed and the nose radius, and why a long thin shaft needs extra support.',
      terms: [
        { term: 'Nose radius', def: 'The rounding of an insert’s tip, usually 0.4, 0.8 or 1.2 mm; larger gives a smoother surface but more force on the part.' },
        { term: 'Chip breaker', def: 'A shape on the insert that curls the chip until it snaps, within a window of feed and depth of cut.' },
        { term: 'Slenderness', def: 'Overhang divided by diameter (L/D); the higher it is, the more a part bends and vibrates.' },
        { term: 'Overhang', def: 'How far a part or tool sticks out unsupported beyond its clamp or holder.' },
        { term: 'Tailstock', def: 'The opposite end of a lathe that supports the free end of a long part with a centre.' },
        { term: 'Steady rest', def: 'A support with rollers that holds a long, slender shaft halfway along while it is turned.' },
      ],
    },
    {
      id: 'eng.machining.turncell',
      gist: 'A turn-mill centre makes a part complete in one machine and beats two machines when second-setup scrap, lead time or unmanned hours matter.',
      film: 'eng.machining.turncell',
      title: 'Turn-mill centres: everything in one setup',
      pre: [
        {
          q: 'A flange is turned on a lathe and then gets its bolt holes on a milling machine. There is a machine that can do both, but it costs more per hour. Why can it still pay off?',
          options: ['Drilling the holes goes much faster on such a machine', 'The flange is clamped once and does not have to wait', 'You no longer have to program the place of the holes', 'The tools wear less, because they stay in one machine'],
          answer: 'The flange is clamped once and does not have to wait',
          why: 'Every time a part is clamped again it costs time and shifts a little. It also often sits waiting for the next machine. Clamped once, the holes sit true to the turned faces. The drilling itself takes just as long, and programming is still needed.',
        },
      ],
      parts: [
        {
          id: 'cell',
          title: 'A lathe that also mills',
          teach: [
            'A turn-mill centre is a CNC lathe that can also mill and drill. The part spins in the main spindle as usual, but the turret, the rotating disc that holds the tools, also carries driven tools: cutters and drills with their own small motor.\n\nSo one machine makes a shaft with a flat, a keyway and cross holes, or a flange with a bolt-hole pattern. That is called complete machining: from bar to finished part in one machine.',
          ],
          why: [
            'A tool with its own motor can spin even when the main spindle stands still. That lets a lathe mill and drill, so the part does not have to go to a second machine.',
          ],
          simpler: [
            'Think of a pocket knife with a blade, a screwdriver and little pliers. You do not have to walk to the toolbox for each little job. A turn-mill centre is such a pocket knife: turning, milling and drilling in the same machine.',
          ],
          ask: ['r0'],
        },
        {
          id: 'axes',
          title: 'C axis, Y axis and sub-spindle',
          teach: [
            'Two extra axes make it possible. The C-axis stops the main spindle at a controlled angle, or turns it slowly: that is how you drill six holes exactly 60° apart. The Y-axis moves the tool above or below the centre line, so you can mill a flat or keyway straight.\n\nMany machines also have a second spindle, the sub-spindle. It takes over the part, so the back side gets machined too without anyone turning it around.',
          ],
          why: [
            'A controlled angle of the spindle and a sideways move of the tool give you places all around the part. Without those two the tool can only move along the centre line.',
          ],
          simpler: [
            'Think of a lazy Susan in the middle of a table. You stop it at the dish you want and take some. The C axis stops the part at an angle in the same way, so the tool can reach it all around.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'night',
          title: 'Unmanned turning',
          teach: [
            'Running unmanned. A bar feeder pushes a bar of about 3 metres a little further into the spindle each time. The machine makes a part, parts it off (cuts it loose) and starts the next one. That way it keeps running after the last shift, into the night.\n\nThat only works if three things are right: chips break short, so nothing jams; tool life (how long an edge lasts) is monitored, with sister tools (identical spares) ready; and the size stays stable, or the machine measures it itself.',
          ],
          why: [
            'A machine can only run unmanned if nobody has to step in. So material feeding, chip removal and tool wear all have to be handled by themselves.',
          ],
          simpler: [
            'Think of a bread machine that you fill in the evening and let run overnight. Dough, timing and heat must be right beforehand, or there is a failed loaf in the morning. Unmanned turning asks for everything to be arranged beforehand.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'wins',
          title: 'When the complete machine wins',
          teach: [
            'When does one complete machine beat two simple ones? The hour rate (cost per machine hour) of a turn-mill centre is much higher, and programming and setting up are more complex. It wins when the second setup causes scrap on the position between turned and milled features, when lead time matters, or when unmanned hours bring the cost per hour down.\n\nGood questions: how many hours a week does it run unmanned? What does the second setup cost today in waiting and scrap? How much capacity goes into setups?',
          ],
          why: [
            'A complete machine costs more per hour. Against that, every hand-over between two machines costs waiting time, setting up and a new clamping, and none of that is in the hourly rate.',
          ],
          simpler: [
            'Think of a house move where you choose between many trips with small vans or the big removal truck. The truck itself costs more, but you save the back-and-forth, the waiting and the chance that something gets lost.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'A flange: one machine or two',
          example: {
            kind: 'faded',
            text: 'A Ø80 flange now goes over two machines: 4.0 minutes on a CNC lathe at €70 per hour, and 3.0 minutes on a CNC mill at €80 per hour (assumed hour rates). That is 4.0 / 60 × 70 + 3.0 / 60 × 80 = €4.67 + €4.00 = €8.67 machine cost per part.\n\nA turn-mill centre makes it complete in 6.0 minutes. Assume a manned hour rate of €120. Then it costs 6.0 / 60 × 120 = €12.00 per part: more expensive.',
            ask: 'At what hour rate does the turn-mill centre cost the same per part as the two machines together? And what does that say about unmanned hours?',
            reveal: '€8.67 per part divided by 6.0 minutes, times 60: €86.70 per hour. Manned, at €120, it loses on machine cost.\n\nIt wins when a good share of its hours is unmanned, with no operator in the rate, or when the second setup really costs money today: scrap on the position of the holes, an extra changeover per order, and days of waiting between machines. Count those in before you approve or reject the investment.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “On hour rate it always loses. You buy it for the nights on the bar feeder, and because the holes finally line up with the turned diameter.”',
      recall: [
        {
          q: 'A company wants to drill holes straight through the centre of a shaft, without taking the shaft to a milling machine. Its lathe can already stop the spindle at any angle you want. What does the machine still lack?',
          hint: 'Think of a hole drilled across the side. A turning tool cannot make it: what does a plain lathe lack?',
          options: ['A second spindle that takes over the shaft from the first', 'A feeder that pushes the bar forward for the next part', 'A holder in which drills and cutters turn by themselves', 'An extra axis that lets the tool work beside the centre'],
          answer: 'A holder in which drills and cutters turn by themselves',
          why: 'A drill has to turn to cut, and for a cross hole the shaft stands still. That is what driven tools are for, with their own motor. You need an extra axis (the Y-axis) to work beside the centre, and a second spindle when the back has to be finished too.',
        },
        {
          q: 'A lathe also has a drill with its own motor. It has to make a hole in the side of a round shaft, at one fixed place. What does the C-axis of the machine do for that?',
          options: ['It moves the drill sideways along the shaft', 'It stops the spindle at just the right angle', 'It pushes a new piece of bar into the spindle', 'It clamps the part more firmly in the spindle'],
          answer: 'It stops the spindle at just the right angle',
          why: 'While turning, the spindle spins fast, and then you cannot drill a hole in the side. The C-axis stops the spindle at the right angle. For a second hole it turns the shaft a little further.',
        },
        {
          q: 'A workshop wants a lathe to keep working at night with nobody there. What must be arranged for that?',
          options: ['The parts must be done faster, so that the night yields enough', 'The machine must cut faster than during the day, so the batch is ready in time', 'The program must be the same for the products of that night', 'New material feeds itself, and blunt tools are replaced in time'],
          answer: 'New material feeds itself, and blunt tools are replaced in time',
          why: 'At night nobody can feed in a bar or notice a blunt edge. The machine has to do that itself. The metal chips must stay short too, or they jam. Cutting faster makes tools go blunt sooner.',
        },
        {
          q: 'Flanges are now turned on one machine and milled on another. One machine that does both costs much more per hour but cuts no faster. Running at night without an operator is not possible. Which question decides whether it pays?',
          options: ['What does the transfer now cost in waiting and scrap?', 'How many unmanned hours will it run per week?', 'How many minutes of cutting time does it save per flange?', 'How many tools fit in the holder of the machine?'],
          answer: 'What does the transfer now cost in waiting and scrap?',
          why: 'The dearer machine can earn its money back in one place here: the transfer disappears, with the waiting and the parts that are clamped slightly off. Unmanned hours are often a strong reason, but are not possible here. Cutting time stays the same, and room for tools brings in nothing by itself.',
        },
        {
          q: 'A part must also be machined on its back side, without anyone turning it round by hand. What does the machine need?',
          options: ['A C-axis, because it turns the part round', 'A bigger turret with more driven tools', 'A sub-spindle that takes over the part', 'A bar feeder that pushes the bar forward'],
          answer: 'A sub-spindle that takes over the part',
          why: 'A sub-spindle takes the part over from the main spindle, so the back side is machined without anyone turning it round. A C-axis only stops the spindle at an angle.',
        },
      ],
      practice: [
        {
          q: 'On a lathe the workpiece spins. Some lathes can also mill and drill into it. They have four extras for that. What does each one do?',
          kind: 'match',
          pairs: [
            ['C axis', 'Stops the workpiece at exactly the angle you want'],
            ['Y axis', 'Lets the tool also work beside the middle of the workpiece'],
            ['Sub-spindle', 'Takes over the workpiece, so that its back can be machined'],
            ['Driven tools', 'Spins by itself with its own motor, like a cutter or drill'],
          ],
          why: 'Driven tools can only mill or drill at a fixed place if the spindle stands still, and the C-axis takes care of that. With the Y-axis you can also work beside the centre. The sub-spindle gives you the back without re-clamping.',
        },
        {
          q: 'A lathe runs on alone at night, fed with a long bar. Put what happens for each part in order.',
          kind: 'order',
          items: ['The bar feeder pushes the bar a little way out of the spindle', 'The machine turns a part on that pushed-out end', 'The finished part is parted off from the bar', 'It all starts again for the next part'],
          why: 'The tool can only cut once some bar sticks out of the spindle, so the pushing comes first. Parting off comes after turning, because once off the bar nothing holds the part any more. Then there is room to push again.',
        },
      ],
      situation: {
        scene: 'Board meeting at a family business in the east of the Netherlands. The workshop manager wants to buy a turn-mill centre to replace two old machines. The finance director only sees a much higher hour rate.',
        ask: 'Which questions do you ask to get the conversation onto the right numbers?',
        model: 'Which parts will run on it, and how many of them go over two machines today? What does that second setup cost us now: waiting time, an extra changeover per order, scrap on the position between turned and milled features? How many hours a week can it run unmanned with a bar feeder, and is our programming ready for that? Then we compare cost per part, not hour rate.',
        rubric: [
          'Asks which parts have two setups today',
          'Puts a number on the second setup: waiting, changeovers, scrap',
          'Asks about unmanned hours and compares cost per part instead of hour rate',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds when one expensive turn-mill machine is cheaper than two simple machines.',
      terms: [
        { term: 'Turn-mill centre', def: 'A CNC lathe with driven tools and extra axes, so it can also mill and drill a part.' },
        { term: 'Driven tools', def: 'Cutters and drills with their own motor in the turret of a lathe.' },
        { term: 'C-axis', def: 'Controlled rotation of the main spindle, so you can drill or mill at a fixed angle.' },
        { term: 'Y-axis', def: 'On a turn-mill centre: tool movement above or below the centre line of the part.' },
        { term: 'Bar feeder', def: 'A device that keeps pushing bar stock into the spindle, so a lathe runs on without an operator.' },
        { term: 'Complete machining', def: 'Finishing a part entirely in one machine, without moving it to a second machine.' },
      ],
    },
    {
      id: 'eng.machining.mill',
      gist: 'A machining centre changes its own tools, and a round cutter leaves an inside corner with at least the radius of the cutter.',
      film: 'eng.machining.mill',
      figure: 'eng.machining.mill',
      title: 'Milling: the machining centre',
      pre: [
        {
          q: 'A block of steel has to be milled, drilled and tapped. A machining centre does that in one go, while the operator does something else. How is that possible?',
          hint: 'Milling, drilling and tapping each need something else.',
          options: ['One tool can do the milling, drilling and tapping', 'The machine keeps picking up another tool by itself', 'The block moves on to a next machine by itself', 'Three tools are turning in the block at the same time'],
          answer: 'The machine keeps picking up another tool by itself',
          why: 'Milling, drilling and tapping need different tools, and these take their turn one after another. On a plain milling machine the operator changes them. A machining centre has a magazine full of tools and changes them itself in a few seconds, following the program. The block stays clamped all that time.',
        },
      ],
      parts: [
        {
          id: 'centre',
          title: 'The machining centre',
          teach: [
            'Most milled parts come from a machining centre: a CNC milling machine that changes its own tools. Behind a door with a window is the table, with the part clamped on it in a vice or fixture. Above the table is the spindle, which spins the tool.\n\nTo one side is the magazine with dozens of tools in holders. The program calls up a tool, the tool changer puts it into the spindle in a few seconds, and the next operation starts.',
            'Three axes. On a vertical machining centre, the most common kind, the spindle stands upright. X is left-right, Y front-back and Z up-down; usually the table moves in X and Y and the spindle in Z.\n\nOn a horizontal machining centre the spindle lies flat and the table rotates, so you reach four sides of a block. You see those for series and heavy work, often with two pallets: the operator clamps one part while the other is being machined.',
          ],
          why: [
            'A tool change costs downtime unless the machine does it itself. With a magazine and a changer one operation follows the next right away, without anyone having to change anything over.',
            'Three directions pin down every point in space. The spindle can reach anywhere that way, but only from one side; on a horizontal centre the table turns too, which gives more sides.',
          ],
          simpler: [
            'Think of a jukebox. It picks the record you choose from the stack by itself, puts it on the player, and the music starts. A machining centre picks a tool from its magazine by itself and puts it in the spindle in the same way.',
            'Think of a claw machine at the fair. The claw moves left-right, front-back and up-down, and that way it can reach anywhere in the box. A milling machine moves in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cutters',
          title: 'Face mill and end mill',
          teach: [
            'Two kinds of cutters. A face mill is a wide disc with inserts all around: it makes the top of a block flat in a few passes. An end mill is a narrow bar with cutting edges on its side and tip: it makes slots, side walls and pockets.\n\nEnd mills are often solid carbide and have a few cutting edges, called teeth. More teeth can feed faster, but leave less room for the chips.',
          ],
          why: [
            'A wide disc with inserts all round takes a large flat in each pass, whereas a narrow rod with cutting edges on its side and tip can cut deeper and narrower. The shape of the tool decides what you make.',
          ],
          simpler: [
            'Think of a potato peeler and a pointed knife. With the wide peeler you take a flat layer off a large surface; with the tip of the pointed knife you dig out small grooves.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shapes',
          title: 'Pockets, contours and corners',
          teach: [
            'What you mill. A pocket is a recess with a floor, like a small tray in the part. A contour is the outline: the end mill runs with its side along the outside or inside of the shape.\n\nA round cutter never makes a sharp inside corner: the corner is at least as round as the cutter’s radius. A Ø10 cutter leaves an inside corner with a 5 mm radius. If the drawing wants it sharper, it becomes a smaller, slower cutter, or spark erosion (EDM).',
          ],
          why: [
            'The cutter itself has a round cross-section. A round shape never fits fully into a sharp corner, so the corner ends up at least as round as the cutter.',
          ],
          simpler: [
            'Think of a round spoon you use to scoop out a square tub. However hard you try, a rounded bit is left in the corner. The cutter is round, so the inside corner ends up round too.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'lid',
          title: 'A pump housing cover',
          example: {
            kind: 'worked',
            text: 'A cover for a pump housing from an aluminium block of 100 × 80 × 25 mm, on a vertical machining centre. The program, with the times the CAM software (the program that plans the tool’s route) predicts:\n\nT1, face mill: the top flat, 1 minute. T2, Ø10 end mill: rough a pocket of 60 × 40 mm and 8 mm deep, 3 minutes. T3, Ø8 end mill: finish the pocket and the outside contour, 2 minutes. T4 and T5: spot (a short starting dimple) and drill four holes, 1 minute.\n\nTogether 7 minutes, plus 1 minute loading and unloading: 8 minutes per part. The inside corners of the pocket get a 4 mm radius, the radius of the Ø8 cutter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You can’t get a sharp inside corner with a ten-millimetre cutter. Ask the customer if a five-millimetre radius is fine; otherwise it’s a tiny cutter and a much longer cycle.”',
      recall: [
        {
          q: 'The outline of a rectangular plate is milled with the side of an end mill. A colleague says the cutter is round, so the four corners of the plate will come out rounded too. What do you answer?',
          options: [
            'They come out rounded, since a round cutter leaves its own radius in a corner',
            'They come out rounded, since the cutter swings in an arc along the outside',
            'They can come out sharp, since the cutter passes around the outside of them',
            'They can come out sharp, since the flat end of the cutter trims them square',
          ],
          answer: 'They can come out sharp, since the cutter passes around the outside of them',
          hint: 'Sketch the plate and a circle rolling along its edge. What does the circle touch at the corner?',
          why: 'A round cutter cannot fit into an inside corner, but on an outline it goes around the outside of the corner. Both straight sides are cut right to the end, so they meet in a sharp edge.',
        },
        {
          q: 'A rough steel block of 20 by 20 centimetres has to be made flat on top, in a few passes. Which tool does the machinist put in the machine?',
          hint: 'For each tool, think what shape it leaves on a part.',
          options: ['A reamer: it brings a hole in a block to size', 'A face mill: a wide disc with inserts all around', 'A tap: it cuts a screw thread in a hole', 'An end mill: a narrow rod for slots and sides'],
          answer: 'A face mill: a wide disc with inserts all around',
          why: 'A face mill takes a wide strip, so after a few passes the face is done. An end mill can do it too, but it is narrow: then you need many more passes and you see the ridges in between. A reamer and a tap work in a hole.',
        },
        {
          q: 'A milling machine with an upright spindle moves along three axes. X and Y usually shift the table: left-right and front-back. What does Z do?',
          options: ['Tilt the table at an angle', 'Make the table turn round', 'Move the spindle up and down', 'Turn the part over on the table'],
          answer: 'Move the spindle up and down',
          why: 'The tool sits in the spindle, so Z sets how deep you cut into the part. That is why a setter pays extra attention to Z: a wrong number there sends the tool down too deep, and that gives a crash.',
        },
        {
          q: 'The drawing of a block says that a pocket has to be milled in it. What does the block get?',
          options: ['A raised rim on top of the block', 'A hole right through the block', 'A rounding along the outside', 'A recess with a floor in it'],
          answer: 'A recess with a floor in it',
          why: 'A pocket is like a tray: walls all round and a floor. The cutter has to go in from above, so the chips have a harder time getting out. And because the cutter is round, the inside corners keep a rounding.',
        },
        {
          q: 'A customer wants a razor-sharp inside corner in a milled hollow (a pocket). A cutter is round, so even the smallest leaves a rounding there. What is the most sensible reaction?',
          options: ['Take a bigger cutter and mill more slowly with it', 'Take a wide face mill, because it cuts sharp corners', 'Ask first whether a small rounding is good enough', 'Skip the corner and just mill the hollow'],
          answer: 'Ask first whether a small rounding is good enough',
          why: 'A sharp inside corner is possible with spark erosion: sparks then burn the metal away. That is slow and expensive. Often a small rounding is fine for the customer, so ask before you run up costs.',
        },
      ],
      practice: [
        {
          q: 'You are watching a milling machine work on a block of metal. Which part does what?',
          kind: 'match',
          pairs: [
            ['Face mill', 'Making the top of a block flat in a few passes'],
            ['End mill', 'Cutting slots, side walls and pockets'],
            ['Z axis', 'Moving the spindle up and down'],
            ['Tool changer', 'Putting a tool from the magazine into the spindle'],
          ],
          why: 'A wide face mill covers a face in few passes, but does not fit in a slot. That is what the slim end mill is for. The Z axis sets how deep they go. As a block often needs both, the machine changes them itself.',
        },
        {
          q: 'A milling machine uses several tools for one part and changes them itself. Put the steps of such a tool change in order.',
          kind: 'order',
          items: ['The program calls up a tool', 'The changer takes the tool from the magazine', 'It puts the tool into the spindle', 'The next operation starts'],
          why: 'The changer only knows which tool to take once the program asks for it. And cutting can only start once it is held in the spindle. This takes a few seconds, so a program with many changes quietly loses time.',
        },
      ],
      situation: {
        scene: 'You walk through the milling department with a production manager. He points at a machining centre with its door open: “That one stands still half the time, and there’s plenty of work.” An operator is re-clamping a part and looking for a tool holder.',
        ask: 'What do you ask?',
        model: 'Where does the idle time go: re-clamping, finding and measuring tools, waiting for a program or for the first-off check? How many setups does an average part have? And are the tools for the next order ready before this one is done? Let’s log for one shift what happens whenever the spindle is not turning.',
        rubric: [
          'Asks where the idle time actually goes',
          'Asks about setups per part and getting tools ready in advance',
          'Proposes measuring for one shift instead of guessing',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds what a machining centre is and how a milling program turns a block into a cover.',
      terms: [
        { term: 'Machining centre', def: 'A CNC milling machine that changes its own tools from a magazine.' },
        { term: 'Face mill', def: 'A wide cutter with inserts all around, for milling large flat faces.' },
        { term: 'End mill', def: 'A narrow cutter that cuts with its side and tip; for slots, side walls and pockets.' },
        { term: 'Pocket', def: 'A recess with a floor, milled into the part.' },
        { term: 'Contour', def: 'The outline of a shape, which the cutter follows with its side.' },
      ],
    },
    {
      id: 'eng.machining.millfeeds',
      gist: 'In milling, think in cutting speed and feed per tooth, not S and F: raise the speed and leave F alone, and the cutter rubs.',
      film: 'eng.machining.millfeeds',
      figure: 'eng.machining.mill',
      title: 'Cutting data in milling',
      pre: [
        {
          q: 'A cutter with 4 teeth runs at 1,000 rpm. How many times per minute does a cutting edge take a bite out of the material?',
          options: ['250 times', '1,000 times', '4,000 times', '40,000 times'],
          answer: '4,000 times',
          why: 'In each revolution every tooth cuts once: 4 × 1,000 = 4,000 bites per minute.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Spindle speed and feed per tooth',
          teach: [
            'In milling the tool spins, so the spindle speed follows from the cutter’s diameter: n = Vc × 1,000 / (π × D), the same formula as in turning.\n\nTake a Ø12 end mill in steel and a cutting speed of 150 m/min, a common starting value for carbide in steel. Then n = 150,000 / (π × 12) = 150,000 / 37.7 = 3,980 rpm. The real cutting speed comes from the tool supplier’s catalogue, per material and per cutter.',
            'Feed per tooth (fz) is how far each cutting edge advances per revolution: the thickness of the bite it takes. Usually a few hundredths to a tenth of a millimetre.\n\nThe table feed (vf) is the speed at which cutter and part move past each other, in mm/min: vf = fz × number of teeth (z) × spindle speed (n). With fz 0.05 mm, 3 teeth and 3,980 rpm: 0.05 × 3 × 3,980 = 597 mm/min. That number is the F in the program.',
          ],
          why: [
            'Cutting speed depends on the circumference that passes the cutting edge. A bigger cutter has a bigger circumference, so it turns slower to keep the same speed past the edge.',
            'Each tooth takes a bite with every revolution. The speed at which table and part move past each other follows from the thickness of that bite, the number of teeth and how often the cutter turns.',
          ],
          simpler: [
            'Think of a measuring wheel you roll along the ground. A small wheel has to turn more often to cover the same distance than a big wheel. In the same way a small cutter turns faster than a big cutter.',
            'Think of a cheese grater with many holes. Each hole takes a small bit of cheese with every stroke. Grate faster with more holes and far more cheese comes off.',
          ],
          ask: ['r0'],
        },
        {
          id: 'engage',
          title: 'Depth, width and volume of cut',
          teach: [
            'How much the cutter takes is set by two numbers. The depth of cut (ap) is how deep it cuts along the cutter’s length. The width of cut (ae) is how far it sits sideways in the material.\n\nThe metal removal rate, the amount of metal per minute, is Q = ap × ae × vf / 1,000, in cm³/min. With ap 10 mm, ae 3 mm and vf 597 mm/min: 10 × 3 × 597 / 1,000 = 17.9 cm³/min. That number lets you compare two approaches fairly.',
          ],
          why: [
            'What the cutter removes per minute is the volume of the slot it cuts: width, depth and the distance it travels. So those three together decide the metal removal rate.',
          ],
          simpler: [
            'Think of digging a ditch. How much soil you shift in the same time depends on how wide and how deep the ditch is and how fast you move forward. Those measures together decide what goes.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'floor',
          title: 'Where it goes wrong',
          teach: [
            'Where it goes wrong on the floor. Raise the spindle speed and leave the F in the program alone, and you lower the feed per tooth. The edge then rubs instead of cutting: heat, wear, sometimes chatter. The other way round, too much feed per tooth can break the edge.\n\nThat is why engineers think in fz and Vc, not in F and S. A good question when someone says a cutter “doesn’t last”: what fz does the catalogue give, and what are you really running?',
          ],
          why: [
            'An edge only cuts well when each tooth takes a bite of the right thickness. If the cutter turns faster at the same table feed, the bite gets thinner, and a chip that is too thin scrapes instead of cutting.',
          ],
          simpler: [
            'Think of a paint scraper. With enough pressure a neat strip of paint comes off, but with too little pressure it only rubs over the paint and gets warm and blunt. A chip that is too thin does the same.',
          ],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Roughing a pocket',
          example: {
            kind: 'worked',
            text: 'Roughing a pocket of 60 × 40 mm and 10 mm deep in steel, with a Ø12 end mill with 3 teeth. Assumptions from the catalogue: Vc 150 m/min, fz 0.05 mm.\n\nSpindle speed: 150,000 / (π × 12) = 150,000 / 37.7 = 3,980 rpm. Table feed: 0.05 × 3 × 3,980 = 597 mm/min. With ap 10 mm (the full depth) and ae 3 mm (a quarter of the cutter): Q = 10 × 3 × 597 / 1,000 = 17.9 cm³/min.\n\nThe pocket is 60 × 40 × 10 = 24,000 mm³ = 24 cm³. So at least 24 / 17.9 = 1.3 minutes of cutting, plus entry and exit moves.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You turned up the S but left the F alone, so it’s rubbing. Work it back to feed per tooth and you’ll see it’s at half the catalogue.”',
      recall: [
        {
          q: 'In milling the table moves the part past the spinning cutter. How fast that goes, in mm per minute, is something you work out. Which data do you need for it?',
          hint: 'Table feed is a distance per minute. Which numbers would you have to multiply to get there?',
          options: ['The diameter of the cutter and how deep it cuts', 'How deep and how wide the cutter cuts, and the coolant', 'The material, the coating and the length of the cutter', 'The bite per tooth, number of teeth and spindle speed'],
          answer: 'The bite per tooth, number of teeth and spindle speed',
          why: 'Each tooth takes one bite per revolution. Bite times teeth is the distance per revolution, and times the spindle speed is the distance per minute. That is called the table feed. Depth and width set how much metal you remove meanwhile.',
        },
        {
          q: 'A milling cutter cuts a slot in a block of metal. You want to know how much metal comes off per minute. What do you need for that?',
          options: ['How fast the cutter spins and how many teeth it has', 'How deep and how wide it cuts, and how fast it moves forward', 'How thick and how long the cutter is, and its material', 'How hard the metal is and how long the job takes'],
          answer: 'How deep and how wide it cuts, and how fast it moves forward',
          why: 'The volume per minute is the volume of the slot: how deep, how wide and how far the cutter advances per minute. Those three together decide the metal removal rate.',
        },
        {
          q: 'An operator makes a cutter turn twice as fast. The table with the part still moves at the same speed. What happens to the bite each tooth takes (the feed per tooth)?',
          options: ['It gets twice as thick and loads the edge more', 'It stays as thick, because the table moves as fast', 'It gets half as thick, so the edge starts to rub', 'It gets a quarter as thick, so the edge stays cool'],
          answer: 'It gets half as thick, so the edge starts to rub',
          why: 'The cutter takes twice as many bites over the same distance, so each bite is half as thick. A chip that is too thin is pushed away, not cut: the edge rubs, gets hot and wears. So with more revolutions, raise the table feed too.',
        },
        {
          q: 'The catalogue of a milling cutter says how thick the bite of each tooth may be (feed per tooth, fz). It does not say how fast the table must move, in mm per minute (F). Why not?',
          hint: 'Take two cutters with a different number of teeth and the same F. What differs in the cut?',
          options: ['Because F also depends on your spindle speed and the number of teeth', 'Because F simply stays the same on a different machine in the shop', 'Because fz simply stays the same for a different material', 'Because F says nothing about how fast the table moves'],
          answer: 'Because F also depends on your spindle speed and the number of teeth',
          why: 'A bite that is too thick breaks the edge, one that is too thin rubs. The supplier knows that thickness. How fast your cutter turns, he does not know. So you work out F yourself: feed per tooth times number of teeth times spindle speed.',
        },
        {
          q: 'A programmer makes the table with the part move twice as fast to save time. The cutter still turns at the same speed. What happens to the bite each tooth takes (the feed per tooth)?',
          options: ['It gets half as thick, so the cutter starts to rub', 'It stays as thick, because the cutter turns as fast', 'It gets twice as thick and may break the edge', 'That depends on the diameter of the cutter'],
          answer: 'It gets twice as thick and may break the edge',
          why: 'In the same time just as many teeth pass, but the part moves on twice as far. So each tooth has to take away twice as much. That can be too much. Check in the catalogue first what the cutter can take per tooth.',
        },
      ],
      practice: [
        {
          q: 'A cutter catalogue shows four symbols. The f stands for feed, the z for tooth, the v for speed and the a for the size of the cut. What does each mean?',
          kind: 'match',
          pairs: [
            ['fz', 'Feed per tooth'],
            ['vf', 'Table feed in mm/min'],
            ['ap', 'Depth of cut: how deep the cutter cuts along its length'],
            ['ae', 'Width of cut: how far the cutter sits sideways in the material'],
          ],
          why: 'You first choose the bite per tooth (fz), and from it follows how fast the table moves (vf). The two a’s say how big the cut is: ap along the length of the cutter, ae sideways. Mix those up and the cutter may break.',
        },
        {
          q: 'An operator lets a cutter spin faster, but does not change how fast the part moves underneath it. What can go wrong? Select all that apply.',
          kind: 'all',
          options: ['The cutting edge breaks because the chip is too thick', 'The cutting edge scrapes instead of cutting', 'The cutting edge stays sharp for longer', 'The cutting edge gets warmer', 'The cutting edge wears faster'],
          answers: ['The cutting edge scrapes instead of cutting', 'The cutting edge gets warmer', 'The cutting edge wears faster'],
          why: 'The cutter takes more bites over the same distance, so each bite gets thinner. The edge then scrapes and gets hotter, also because of the higher speed. So it wears faster. In the program the feed (F) has to go up as well.',
        },
      ],
      situation: {
        scene: 'A tooling engineer at an agricultural machinery maker complains that the new carbide end mills “only last half a shift”. The supplier says they should last three times as long.',
        ask: 'What do you ask to get to the bottom of it?',
        model: 'What cutting speed and feed per tooth does the supplier give for this material, and what are we really running? Work the S and F in the program back to Vc and fz. How far does the cutter stick out, and what width of cut are we taking? If we are at half the catalogue feed, it will rub. Can we run one test cut with the catalogue values, with the supplier there?',
        rubric: [
          'Asks for the catalogue values against the real values',
          'Works S and F back to cutting speed and feed per tooth',
          'Proposes a joint test cut with the supplier',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds why a higher spindle speed also needs a higher table feed.',
      terms: [
        { term: 'Feed per tooth', def: 'fz: how far each cutting edge of a cutter advances per revolution, the thickness of the bite, in mm.' },
        { term: 'Table feed', def: 'vf: how fast cutter and part move past each other, in mm/min; vf = fz × z × n.' },
        { term: 'Width of cut', def: 'ae: how far the cutter sits sideways in the material, in mm.' },
        { term: 'Metal removal rate', def: 'Q: the amount of metal removed per minute, in cm³/min; Q = ap × ae × vf / 1,000.' },
      ],
    },
    {
      id: 'eng.machining.millstrategy',
      gist: 'Climb milling is standard on modern CNC machines; at small width of cut, correct feed per tooth for chip thinning; trochoidal milling often removes more.',
      film: 'eng.machining.millstrategy',
      figure: 'eng.machining.mill',
      title: 'Milling strategy: climb, chip thinning, trochoidal',
      pre: [
        {
          q: 'A cutter engages only 10% of its diameter in the side of the part. You keep the feed per tooth the same. What happens to the real chip thickness?',
          hint: 'Draw the circular path of a tooth that only just touches the edge. How thick is the slice it takes there?',
          options: ['It gets thicker', 'It gets thinner than the feed per tooth', 'It stays equal to the feed per tooth you set', 'It goes to zero'],
          answer: 'It gets thinner than the feed per tooth',
          why: 'When the cutter sits only a little way into the material, each tooth meets the metal at a shallow angle. The chip comes out thinner than the feed per tooth you set.',
        },
      ],
      parts: [
        {
          id: 'climb',
          title: 'Climb and conventional milling',
          teach: [
            'In climb milling each tooth enters the material thick and leaves it thin. In conventional milling it is the other way round: the tooth starts at zero thickness, rubs briefly over the surface and ends thick.\n\nOn a modern CNC machine climb is the standard: less heat, longer tool life, a better surface. Conventional is still the choice on an old machine with play in the table drive, which climb milling can jerk forward.',
          ],
          why: [
            'In climb milling the tooth starts thick, where it cuts at once. In conventional milling it first rubs over the surface before it bites, and that gives heat and wear.',
          ],
          simpler: [
            'Think of cutting a tomato. Press the sharp knife straight down on the skin and it bites at once; drag it flat over the skin first and it only slides and squashes until it catches. Climb milling bites thick straight away, conventional milling rubs first.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'thin',
          title: 'Chip thinning',
          teach: [
            'Chip thinning. With the cutter only a little way into the material, the chip gets thinner than the feed per tooth. The maximum chip thickness is hex = 2 × fz × √(D × ae − ae²) / D.\n\nFor a Ø10 cutter at a 1 mm width of cut: √(10 − 1) = 3, so hex = 0.6 × fz. Enter the catalogue fz unchanged and the cutter rubs, so you raise fz until the real chip is right.',
          ],
          why: [
            'A cutter that sits only a small way sideways cuts a narrow arc of its circumference. So the chip is thin and never gets as thick as the feed per tooth says.',
          ],
          simpler: [
            'Think of an axe that only just grazes a tree trunk. A very thin chip comes off, much thinner than the distance the axe advances per swing. With a small width of cut the chip is thinner than the feed per tooth in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'troch',
          title: 'Trochoidal milling',
          teach: [
            'Trochoidal milling. CAM software (the program that plans the tool’s route) can mill a slot or pocket with small, circular passes: the cutter sits only about 5 to 15% of its diameter sideways in the material, but cuts along almost its full length. Suppliers also call it adaptive or dynamic milling.\n\nBecause each tooth cuts only briefly, heat and force stay low. So you use the whole cutting edge instead of just the tip, with a much higher table feed and longer tool life.',
            'What the process engineer weighs. A full slot in one go loads the cutter all around and easily causes vibration. Trochoidal often removes more volume per minute, but the program gets longer, and the machine must accelerate quickly in the curves.\n\nGood questions when choosing a strategy: is the feed corrected for the width of cut? How much of the cutting length do we use? And what does the metal removal rate, not the table feed, say about the old and the new approach?',
          ],
          why: [
            'A tooth that stays in the material only briefly has time to cool before it cuts again. That lets you cut deep and fast without it getting too hot.',
            'A full slot loads the cutter all round at once, which causes vibration. Small paths spread the load, but make the program longer and need a machine that can accelerate quickly in the bends.',
          ],
          simpler: [
            'Think of a broom. With short, quick strokes along the edge you sweep the dirt away without tiring your arm. Pushing through the whole width together is far heavier. Trochoidal milling takes a narrow strip each time.',
            'Think of a hiker who has to climb a steep mountain. Straight up is hard and they soon run out of steam; a winding path is longer but much calmer. Trochoidal milling is such a winding path: a longer program, but a calmer process.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'pocket',
          title: 'A pocket in steel',
          example: {
            kind: 'faded',
            text: 'A pocket in steel is milled trochoidally with a Ø10 end mill with 4 teeth, at 6,000 rpm and a width of cut of 1 mm. The catalogue gives a chip thickness of 0.05 mm. The programmer enters fz 0.05: table feed 0.05 × 4 × 6,000 = 1,200 mm/min.\n\nBut at a width of cut of 1 mm the real chip is 2 × √(10 × 1 − 1) / 10 = 0.6 times fz: 0.6 × 0.05 = 0.03 mm. The cutter rubs and wears fast.',
            ask: 'Which feed per tooth and which table feed go with this, so the real chip is 0.05 mm again?',
            reveal: 'fz = 0.05 / 0.6 = 0.083 mm. Table feed: 0.083 × 4 × 6,000 = 2,000 mm/min, about 67% faster than before.\n\nThat feels scary to the operator, but the cutter now really cuts and lasts longer. Try it on one pocket, look at the chips and the spindle load, and store the new values in the CAM software’s tool library, so the next programmer uses them too.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “At one millimetre sideways you get chip thinning, so the feed has to go up. At twelve hundred it rubs, at two thousand it cuts.”',
      recall: [
        {
          q: 'A cutter cuts with only its rim: it sits just a little way sideways in the material. Because of that, each tooth takes a thinner bite than you have set. What do you do with the feed per tooth?',
          options: ['Lower it, because the rim of the cutter is loaded more heavily', 'Set it as low as possible, because a thin bite is safe', 'Raise it, until the real bite is as thick as intended', 'Leave it, because the catalogue gives the right value'],
          answer: 'Raise it, until the real bite is as thick as intended',
          why: 'A bite that is too thin is not cut but pushed away: the tooth rubs, gets hot and wears. If you set more feed, the bite is thick enough again. You also finish sooner. This is called chip thinning.',
        },
        {
          q: 'You mill the side of a block. In climb milling the tooth turns along with the movement of the part, in conventional milling against it. How does a tooth cut in climb milling?',
          hint: 'Look at where a tooth enters the material when it turns along with the feed. How much is waiting for it there?',
          options: ['It starts very thin and ends thick', 'It starts thick and ends very thin', 'It rubs first and gets hot from that', 'It cuts equally thick from start to end'],
          answer: 'It starts thick and ends very thin',
          why: 'In climb milling the tooth bites into the full metal at once and runs out thin. In conventional milling it starts at zero and rubs first. So climb milling gives less heat, a smoother face and a cutter that lasts longer.',
        },
        {
          q: 'You mill a deep slot in steel in small circles, so the cutter only takes a narrow strip each time (trochoidal). Why does that help?',
          options: ['To keep the program shorter and the machine simpler', 'Because the machine cannot handle a larger width of cut in steel', 'Because the chip gets thicker, so the cutter is less likely to rub', 'Heat and force stay low, so the cutter can move forward fast'],
          answer: 'Heat and force stay low, so the cutter can move forward fast',
          why: 'Each tooth cuts only briefly, so it cools between bites. That lets you cut deep and fast.',
        },
        {
          q: 'In climb milling each tooth pulls the part and the table along; in conventional milling it pushes them back. Climb milling is the habit on modern machines. When do you still choose conventional milling?',
          hint: 'In climb milling the tool pulls the part along. In what state of a machine is that a problem?',
          options: ['On an old machine with play in the table', 'In aluminium, because it gives soft chips', 'On the last cut, because it gets smoother', 'On a new machine, because it is stiffer'],
          answer: 'On an old machine with play in the table',
          why: 'If there is play in the drive, the cutter yanks the table towards itself. The chip is suddenly too thick and the cutter may break. In conventional milling the table stays pressed neatly against the drive.',
        },
        {
          q: 'A supplier says milling in small circles (trochoidal) is twice as fast, because the table moves twice as fast in the program. Which number do you ask for to check that?',
          options: ['The number of teeth and the diameter of the cutter', 'The length of the program in lines of code', 'The metal removed per minute, in cm³ per minute', 'The top speed of the machine’s axes'],
          answer: 'The metal removed per minute, in cm³ per minute',
          why: 'On a narrow path the cutter takes only a thin strip, so a higher table feed does not have to mean more metal. The volume per minute combines depth, width and feed, so it shows whether the new approach really removes more.',
        },
      ],
      practice: [
        {
          q: 'In climb milling each tooth starts with a thick chip and ends thin. What does that bring on a modern CNC machine? Select all that apply.',
          kind: 'all',
          options: ['The tooth rubs first and then starts to cut', 'Less heat arises at the tooth', 'The cutter lasts longer', 'The chip stays stuck to the tooth', 'The table jerks forward because of play'],
          answers: ['Less heat arises at the tooth', 'The cutter lasts longer'],
          why: 'The tooth cuts at once instead of rubbing first. Less rubbing is less heat, so the cutter stays sharp for longer. Conventional milling starts at zero thickness and does rub. Jerks from climb milling are mainly seen on old machines with play.',
        },
        {
          q: 'These terms are about how a cutter goes through the material. What does each mean?',
          kind: 'match',
          pairs: [
            ['Climb milling', 'The chip starts thick and ends thin'],
            ['Conventional milling', 'The chip starts at zero and ends thick'],
            ['Chip thinning', 'A thinner chip at a small width of cut'],
            ['Trochoidal', 'Small round paths with a small width of cut'],
          ],
          why: 'A tooth that starts at zero rubs first, and that gives heat. Starting thick prevents it. If you take a narrow strip, the chip gets thinner than set, so the feed can go up. Trochoidal milling makes clever use of that.',
        },
      ],
      situation: {
        scene: 'Meeting with a CAM programmer and the milling team leader. The programmer wants to mill all pockets trochoidally from now on; the team leader finds the programs “too long and scarily fast”.',
        ask: 'How do you help them reach a decision?',
        model: 'Let’s measure it on one common part: cycle time, metal removal rate, cutter life and surface, old against new. Are the feeds corrected for chip thinning, and can this machine really reach that table feed in the curves? If it saves time and tooling per part, we make it the standard on those machines, and we explain to the operators why it is allowed to run that fast.',
        rubric: [
          'Proposes measuring one part, old against new',
          'Asks about chip thinning and what the machine can handle',
          'Thinks about explaining it to the operators when introducing it',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why a cutter that cuts only a little way sideways must feed faster.',
      terms: [
        { term: 'Climb milling', def: 'Milling where each tooth enters the material thick and leaves thin; the standard on modern CNC machines.' },
        { term: 'Conventional milling', def: 'Milling where each tooth starts at zero thickness and ends thick; still used on machines with play.' },
        { term: 'Chip thinning', def: 'At a small width of cut the real chip is thinner than the feed per tooth, so the feed must go up.' },
        { term: 'Trochoidal milling', def: 'Milling with small circular passes, a small width of cut and almost the full cutting length, at high feed.' },
      ],
    },
    {
      id: 'eng.machining.fiveaxis',
      gist: 'A five-axis machine saves setups; most suppliers use 3+2, and simultaneous motion is needed for free-form shapes such as impellers and turbine blades.',
      film: 'eng.machining.fiveaxis',
      figure: 'eng.machining.fiveaxis',
      title: 'Five-axis milling: 3+2 or simultaneous',
      pre: [
        {
          q: 'A block must be machined on five sides. On a three-axis machine the cutter only reaches the top. How many times must the block be re-clamped at least?',
          hint: 'Count the faces that need work, and think how many are already done in the first clamping.',
          options: ['Not even once', 'Once', 'Four times', 'Twice'],
          answer: 'Four times',
          why: 'Each time you clamp it, one side can be reached. The first time that is the top, and for the other four sides the block has to be turned each time. A five-axis machine tilts the block itself and does this in one go.',
        },
      ],
      parts: [
        {
          id: 'machine',
          title: 'Five axes and 3+2',
          teach: [
            'A five-axis machine has two rotary axes on top of X, Y and Z. Usually the part sits on a trunnion table: a table that tilts and rotates. On large machines the spindle head tilts instead of the table.\n\nThat way the cutter reaches five sides of a block in one setup; only the bottom, where it is clamped, is left.',
            'In 3+2 machining the machine tilts the part to a fixed angle, locks the rotary axes and then simply mills with X, Y and Z. Then the next angle. Programming is like three-axis work, and the locked axes keep the machine stiff.\n\nThis is what most suppliers do with a five-axis machine: blocks, housings, fixtures. The gain is fewer setups and shorter tools: you tilt the part towards the cutter, instead of plunging a long cutter with a big overhang deep into it.',
          ],
          why: [
            'A table that tilts and turns points each side of the block at the cutter. So the part does not have to be unclamped for a new side.',
            'If the rotary axes are locked while milling, the machine is as stiff as an ordinary three-axis one. You gain from the tilting without the hard programming work of moving all at once.',
          ],
          simpler: [
            'Think of a globe on a stand. You turn and tilt it and bring each country towards you without picking it up. A tilting table does that with a part under the cutter.',
            'Think of a photographer who sets the tripod to the right angle, locks the head and only then takes a picture. A fixed position is stable. The machine works like that: it tilts, locks the axes and then mills.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'sim',
          title: 'Simultaneous five-axis',
          teach: [
            'In simultaneous 5-axis all five axes move at once, so the cutter stays at an angle to a curved surface all the time. You need that for free-form shapes: the blades of a pump impeller (the spinning wheel inside a pump), turbine blades, some moulds and dies.\n\nIt takes more expensive CAM software, experienced programmers, a simulation that finds collisions in advance, and an accurate machine. For a block with a few angled holes it is overkill.',
          ],
          why: [
            'A curved surface has a different angle at every point. To keep the cutter at the same angle to it, all the axes have to move along together.',
          ],
          simpler: [
            'Think of a hairdresser cutting around a round head. They keep the scissors at a good angle even while working round the head, by constantly tilting hand and scissors along.',
          ],
          ask: ['r2'],
        },
        {
          id: 'pay',
          title: 'When it pays back',
          teach: [
            'When does it pay back? Every setup you remove saves changeover time, handling per part and a chance of position errors between features on different sides. Against that stand a more expensive machine and more expensive programming, and often a smaller work envelope (the space it can reach) than a three-axis machine of the same size.\n\nGood questions: how many setups do our parts have on average? How much scrap is on dimensions between two sides? And do we use the machine simultaneously, or really only for 3+2?',
          ],
          why: [
            'Each time you unclamp a part and clamp it again, it sits a fraction differently. That makes sizes between two sides less accurate and it costs time.',
          ],
          simpler: [
            'Think of a painting that you keep taking off the wall and hanging up again. Each time it hangs a fraction differently. A part that is clamped again and again ends up sitting slightly differently in the same way.',
          ],
          ask: ['r0', 'r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'A housing with five sides',
          example: {
            kind: 'faded',
            text: 'An aluminium housing has features on five sides. On a three-axis machine it takes 4 setups, on a five-axis machine 1. Assumptions: batches of 50 parts, 40 batches a year. Each extra setup costs 30 minutes of changeover and measuring per batch, plus 3 minutes per part to re-clamp.\n\nPer batch that saves 3 × 30 = 90 minutes of changeover, and 3 × 3 × 50 = 450 minutes of re-clamping.',
            ask: 'How many hours a year does that save, and what else do you want to know before you back the investment?',
            reveal: '90 + 450 = 540 minutes = 9 hours per batch; × 40 batches = 360 hours a year. That is about a fifth of the hours of one 8-hour shift in a year of 220 working days (1,760 hours).\n\nAlso ask about scrap on dimensions between two sides, which largely disappears with one setup, and about utilisation: can the five-axis machine fill the freed-up hours? Put it next to the difference in machine price and hour rate.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “We’ve got a five-axis, but really we run almost everything 3+2 on it. Simultaneous is only for the impellers.”',
      recall: [
        {
          q: 'A metal housing has holes on all sides. Now someone has to clamp it in the machine four different ways. On a five-axis machine that takes just one clamping. What is the biggest gain?',
          options: ['The cutter can cut faster, because it reaches better', 'Less time lost, and the holes line up better', 'The cutter wears less, because it makes one long cut', 'The machine can do with a smaller spindle'],
          answer: 'Less time lost, and the holes line up better',
          why: 'Clamping again takes time: loosening, cleaning, fixing and aligning. And afterwards the part never lies quite the same, so holes on different sides shift against each other. With one clamping, both disappear.',
        },
        {
          q: 'A supplier offers 3+2 machining on a five-axis machine. What does that mean for the way the part is cut?',
          hint: 'Read the name as two groups of axes. Which group moves during the cut, and what does the other one do?',
          options: ['Three tools that cut in two passes', 'The five axes move at the same time while cutting a surface', 'The part tilts to a fixed angle, then mills as 3-axis', 'Three setups on a machine with two spindles'],
          answer: 'The part tilts to a fixed angle, then mills as 3-axis',
          why: 'The 2 stands for two movements that set the part at an angle and then lock. The 3 stands for X, Y and Z, with which you then simply mill. For angled holes and faces that is enough, and the program stays simple.',
        },
        {
          lintOk: 'A shaft with a keyway is the one plain part beside two real 3+2 candidates.', q: 'A shop with a five-axis machine looks at four parts. Which part really needs simultaneous five-axis milling?',
          options: ['The blades of a pump impeller', 'A block with angled holes on five sides', 'A part with a flat, sloping wall', 'A shaft with a keyway'],
          answer: 'The blades of a pump impeller',
          why: 'Curved free-form shapes need a cutter that keeps changing its angle. Angled holes and a flat, sloping wall each have one fixed angle, so they are fine with 3+2.',
        },
        {
          q: 'A part gets holes on two sides. Today the machine drills one side, tomorrow the other, with the same program. The distance between the sides is slightly off. What is the most likely cause?',
          options: ['The machine drills the second side with a blunt drill', 'The coolant reaches the second side less well', 'The program drifted a little overnight', 'The part sits slightly differently the second time'],
          answer: 'The part sits slightly differently the second time',
          why: 'If you clamp a part again, it never lies quite as it did before. One side is then slightly shifted against the other. If the part stays put, the machine works on both sides from the same point.',
        },
        {
          q: 'An expensive milling machine can move five axes at once. Usually a company clamps a part at an angle and mills with three axes. Milling time equals that of an ordinary machine. What tells you whether it pays?',
          options: ['How much re-clamping it saves and how often five axes are needed', 'How often five axes move and how you can raise that share', 'How much faster it mills and how many parts per hour that adds', 'How much the machine costs now and what another supplier asks'],
          answer: 'How much re-clamping it saves and how often five axes are needed',
          why: 'Clamping at an angle earns money back too: you re-clamp less and the holes match better. You pay for five axes at once, so check whether your work needs that. It does not mill faster here. Raising the share is no goal: for a block with angled holes it makes programming more expensive.',
        },
      ],
      practice: [
        {
          q: 'On a five-axis milling machine the part can also tilt and turn. These words belong to it. What does each mean?',
          kind: 'match',
          pairs: [
            ['Tilt-rotary table', 'A table that tilts and turns'],
            ['3+2 machining', 'Tilting to a fixed angle, then milling with X, Y and Z'],
            ['Simultaneous five-axis', 'All five axes move at the same time'],
            ['Working envelope', 'The space the machine can reach'],
          ],
          why: 'The table provides the two extra movements. In 3+2 they stand still during milling, and that is enough for angled holes and faces. Only for a curved face must all five move at once, and that is harder to program.',
        },
        {
          q: 'A five-axis milling machine can tilt the tool or the workpiece. So you need to unclamp and turn the workpiece less often. What are the drawbacks of such a machine? Select all that apply.',
          kind: 'all',
          options: ['You spend more time per part on turning and clamping', 'The machine is more expensive', 'Making the program costs more', 'The sides of the part line up less well', 'Often a less large workpiece fits in it'],
          answers: ['The machine is more expensive', 'Making the program costs more', 'Often a less large workpiece fits in it'],
          why: 'Two extra axes make the machine dearer and the program more complicated. And a table that tilts takes up room. Turning the part takes less time instead. The sides line up better too, because the part stays clamped.',
        },
      ],
      situation: {
        scene: 'Investment meeting at a supplier to the semiconductor industry in the Eindhoven region. Engineering wants a simultaneous five-axis machine; the managing director asks you whether that is “the future”.',
        ask: 'What do you ask to make it concrete?',
        model: 'Which parts will run on it, and how many of them really have free-form shapes, against blocks that 3+2 can do as well? How many setups and changeover hours do we save a year, and how much scrap is there now on dimensions between sides? And do we have the CAM licences, the programmers and the simulation to run simultaneous safely? Then we know whether this is the future, or an expensive 3+2 machine.',
        rubric: [
          'Splits the parts into free-form work and 3+2 work',
          'Asks about setups saved and scrap between sides',
          'Asks about CAM, programmers and simulation as a precondition',
        ],
      },
      sayIt: 'Explain to a managing director in 60 seconds the difference between 3+2 and simultaneous five-axis, and when each pays off.',
      terms: [
        { term: 'Trunnion table', def: 'A machine table that tilts and rotates, so the cutter reaches five sides of a part.' },
        { term: '3+2 machining', def: 'Tilting the part to a fixed angle and then milling with X, Y and Z; the rotary axes stay locked.' },
        { term: 'Simultaneous 5-axis', def: 'All five axes move at once; needed for curved free-form shapes such as blades.' },
      ],
    },
    {
      id: 'eng.machining.drill',
      gist: 'A twist drill makes cheap but imprecise holes, a few hundredths oversize; read the drawing for what kind of hole is wanted.',
      film: 'eng.machining.drill',
      figure: 'eng.machining.drill',
      title: 'Drilling: the basics',
      pre: [
        {
          lintOk: '"Both equally fast" is the central mistake here: equal cutting speed taken for equal spindle speed.', q: 'A 6 mm drill and a 24 mm drill must move past the metal equally fast at their outer edge. How fast do you let them spin?',
          options: ['The thick one four times as fast as the thin one', 'Both equally fast', 'The thin one four times as fast as the thick one', 'The thin one twice as fast as the thick one'],
          answer: 'The thin one four times as fast as the thick one',
          why: 'The edge of the thick drill travels four times as far per turn. So the thin one must go round four times as often to reach the same speed. That speed past the metal is called the cutting speed.',
        },
      ],
      parts: [
        {
          id: 'drill',
          title: 'The twist drill',
          teach: [
            'Almost every part has holes: for bolts, pins, oil or cables. The standard tool is the twist drill: a bar with two cutting edges at the tip and two grooves that spiral around it. Along each flute the chips twist their way out.\n\nThe tip is a cone. The angle of that cone is the point angle: on ordinary high-speed steel (HSS) drills it is 118°. Drills of carbide, a much harder tool material, cost more, but drill much faster.',
          ],
          why: [
            'Two cutting edges on the tip cut together in a cone shape, and the spirals carry the chips out. That makes the drill a complete tool for a round hole.',
          ],
          simpler: [
            'Think of a water screw, the spiral that lifts water out of a ditch. The turning spiral carries the water upwards along its grooves. A twist drill carries chips out along its grooves in the same way, while the cutting edges at the tip do the cutting.',
          ],
          ask: ['r2'],
        },
        {
          id: 'walk',
          title: 'Centre drilling against wandering',
          teach: [
            'A drill that starts on a flat surface slides a fraction sideways before it bites. That is called drill wander. So you first make a short dimple with a centre drill: a short, stiff drill with a broad tip. The twist drill then finds its place.\n\nOn CNC machines a spot drill is often used for this; the idea is the same.',
          ],
          why: [
            'On a flat surface the tip has no grip and slides sideways before it bites. A small dimple gives the tip a place to settle.',
          ],
          simpler: [
            'Think of a walking stick on smooth tiles. Without grip the tip slides away; placed in a dip between the tiles it stays put. A spot drill gives the drill grip in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'rpm',
          title: 'Spindle speed per diameter',
          teach: [
            'Spindle speed works as in turning: n = Vc × 1,000 / (π × D), with Vc the cutting speed in m/min and D the diameter in mm. An HSS drill runs at about 20 to 30 m/min in mild steel, a carbide drill at about 80 to 120.\n\nAn Ø8 HSS drill at 25 m/min: 25,000 / (π × 8) = 25,000 / 25.1 = 995 rpm. Leave one speed set for all drills, and you burn the thick ones and let the thin ones rub.',
          ],
          why: [
            'A thick drill has a bigger circumference, so at the same spindle speed it cuts much faster. Leave the speed alone and the thick drill gets too hot while the thin one runs too slow.',
          ],
          simpler: [
            'Think of a ceiling fan. At the same turning speed the tip of a blade rushes through the air much faster than the part near the axle. A wide drill is such a blade tip: it cuts faster and gets too hot.',
          ],
          ask: ['r0'],
        },
        {
          id: 'holes',
          title: 'Kinds of holes',
          teach: [
            'A hole is not just a hole. On a drawing it can be a through hole or a blind hole, with a bottom. It can be a hole for a thread, or a fitted hole for a pin, with a tolerance of a few hundredths.\n\nA drilled hole is cheap but not precise: a few hundredths oversize, and its position shifts a little. Anything tighter needs a second tool afterwards. So always read what the drawing says next to the hole.',
          ],
          why: [
            'A drill never cuts perfectly round and straight: the tip and the cutting edges deviate a fraction. That makes a drilled hole a bit too big and not exactly in place, so tight fits need a second tool.',
          ],
          simpler: [
            'Think of trousers that are cut roughly to length in the shop. They are never quite right, so the tailor hems them to size. A drilled hole is roughly on size, and a follow-up step makes it exact.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'plate',
          title: 'Four holes in a plate',
          example: {
            kind: 'worked',
            text: 'A steel plate gets four Ø8 through holes for bolts, 20 mm deep, on a machining centre.\n\nStep 1: spot with a spot drill, a few seconds per hole. Step 2: drill with an Ø8 HSS twist drill at 25 m/min: 995 rpm. At a feed of 0.15 mm/rev, assumed from the drill supplier’s table, the feed rate is 0.15 × 995 = 149 mm/min. So 20 / 149 = 0.13 minutes: about 8 seconds per hole.\n\nWith a carbide drill at 100 m/min and the same feed: 3,980 rpm, 597 mm/min, 2 seconds per hole. Four times faster, but the drill costs a lot more.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Spot it first, or it’ll wander. And don’t run those eights at the same revs as the threes, you’ll burn them.”',
      recall: [
        {
          q: 'You drill with small and large drills and leave one spindle speed on for all of them. What happens?',
          options: ['The thick drill burns and the thin one scrapes', 'The thin drill burns and the thick one scrapes', 'The drills cut equally fast, the diameter does not matter', 'The drill shank gets warm, the cutting edges stay cool'],
          answer: 'The thick drill burns and the thin one scrapes',
          why: 'A thick drill has a bigger circumference and cuts much faster at the same spindle speed, so it gets too hot. A thin drill then cuts too slowly and scrapes.',
        },
        {
          q: 'Before you drill a hole with a twist drill, you make a small dimple with a short, stiff drill. Why?',
          hint: 'Picture the tip of a long drill on a smooth face. What does it do in the first moment?',
          options: ['To protect the twist drill when it breaks through', 'So the twist drill does not slide sideways at the start', 'To use less coolant on the first pass', 'Because the drill would otherwise get too hot'],
          answer: 'So the twist drill does not slide sideways at the start',
          why: 'The point of a twist drill is not sharp in the middle, and the drill is long and flexible. So on a smooth face it finds its own way. In the dimple the point is held at once, and the hole ends up in the right place.',
        },
        {
          q: 'The point of a twist drill is a cone. A very sharp point wears fast in steel, a flat point slides away. What angle does the point of an ordinary high-speed steel (HSS) drill have?',
          options: ['60°', '90°', '118°', '180°'],
          answer: '118°',
          why: '118° is a little blunter than a right angle: strong enough for ordinary steel and still pointed enough to centre. If you regrind one yourself, keep to this angle.',
        },
        {
          q: 'According to the drawing a hole must be 10 mm wide and may come out 0.015 mm bigger at most. Is a plain drill enough for that?',
          options: ['Yes, a 10 mm drill makes a hole of 10 mm', 'Yes, if the drill is sharp and the speed is right', 'No, that needs a slightly bigger drill', 'No, after drilling a reamer has to finish it'],
          answer: 'No, after drilling a reamer has to finish it',
          why: 'A drill vibrates and wobbles a little, so the hole comes out a few hundredths to a tenth of a millimetre too big. That is already more than allowed. So drill slightly too small, and let a reamer take off the last bit.',
        },
        {
          q: 'One order has just a few holes, another thousands. Why does an expensive carbide drill pay off sooner on the big order?',
          options: ['Because carbide drills much more accurately than HSS', 'Time saved per hole adds up, against a higher drill price', 'Because HSS drills cannot be used above a certain batch size', 'Because carbide needs no centre drill or spot drill'],
          answer: 'Time saved per hole adds up, against a higher drill price',
          why: 'A carbide drill is expensive but drills much faster. With a few holes you do not earn the price back, with thousands you do.',
        },
      ],
      practice: [
        {
          q: 'You watch a colleague drill a hole and hear these four terms. What does each mean?',
          kind: 'match',
          pairs: [
            ['Twist drill', 'Two cutting edges at the tip and spiral grooves'],
            ['Point angle', 'The angle of the cone-shaped tip'],
            ['Walking', 'The drill slides sideways before it bites'],
            ['Centre drill', 'A short, stiff drill for a starting dimple'],
          ],
          why: 'A twist drill has no sharp edge in the middle of its point, so on a smooth face it slides sideways first. That is walking. A short, stiff centre drill makes a dimple beforehand, and there the cone point finds its grip.',
        },
        {
          q: 'A steel plate needs a hole for a pin that fits tightly. The hole may be off by one hundredth of a millimetre at most. In what order do you make it?',
          kind: 'order',
          items: ['Make a dimple in the right place with a short, stiff drill', 'Drill a slightly undersized hole in that dimple with a twist drill', 'Bring that hole to the right size with a reamer'],
          why: 'Without a dimple the twist drill walks away over the smooth steel. A drilled hole is soon off by a few hundredths, and that is too coarse for this pin. The reamer takes off one more thin layer. It follows the hole that is there, so it does not straighten a crooked one.',
        },
      ],
      situation: {
        scene: 'Gemba walk at a sheet-metal shop that also does machining. Next to a pillar drill lie three broken drills on the bench. The operator says: “Drills are rubbish these days.”',
        ask: 'What do you ask?',
        model: 'At what spindle speed and feed do you drill, and where do those values come from? Do you spot first? Which drills break: the thin or the thick ones, and when starting, halfway or when breaking through? If the speed is the same for every size, a thick drill gets too much cutting speed and a thin one too little. Can we hang a table of speeds per diameter on the machine?',
        rubric: [
          'Asks about speed and feed, and where they come from',
          'Asks about spotting and the moment of breaking',
          'Proposes a simple table of speeds per diameter',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds how a twist drill works and why a drilled hole is not always good enough.',
      terms: [
        { term: 'Twist drill', def: 'The standard drill: two cutting edges at the tip and two spiral grooves for the chips.' },
        { term: 'Flute', def: 'The spiral groove in a drill or cutter along which the chips leave.' },
        { term: 'Point angle', def: 'The angle of a drill’s cone-shaped tip; 118° on ordinary HSS drills.' },
        { term: 'Drill wander', def: 'A drill sliding a fraction sideways as it starts, so the hole ends up in the wrong place or crooked.' },
        { term: 'Centre drill', def: 'A short, stiff drill that makes a dimple so the twist drill does not wander.' },
        { term: 'Blind hole', def: 'A hole with a bottom, which does not go through the part.' },
      ],
    },
    {
      id: 'eng.machining.holes',
      gist: 'A fitted hole gets an ISO 286 code such as H7 (at Ø10: 0 to +0.015 mm); drill slightly undersize, then ream or bore.',
      film: 'eng.machining.holes',
      figure: 'eng.machining.drill',
      title: 'Holes to size: reaming, tapping, boring',
      pre: [
        {
          q: 'A drawing says “Ø10 H7” next to a hole. What does H7 mean?',
          hint: 'It is a capital letter with a number, right behind a size. What would such a thing behind a size be about?',
          options: ['The hole must be 7 mm deep, with a small margin', 'The hardness class of the material around the hole', 'A tolerance: the hole may be 10.000 to 10.015 mm', 'A pattern of seven holes of Ø10'],
          answer: 'A tolerance: the hole may be 10.000 to 10.015 mm',
          why: 'The size of the hole is 10 mm, and H7 says how much it may deviate: here from 10.000 to 10.015 mm. That way a pin from another supplier fits too. The letter gives the position and the number how wide the band is (standard ISO 286).',
        },
      ],
      parts: [
        {
          id: 'h7',
          title: 'The H7 tolerance',
          teach: [
            'A fitted hole gets a tolerance written as a letter and a number, following the ISO 286 standard. H7 is the most used for holes: the H says the hole may never be smaller than the nominal size (the plain size on the drawing), the 7 how wide the band is. At Ø10 that is 0 to +0.015 mm, at Ø40 0 to +0.025 mm.\n\nThe shaft or pin that goes in has a code like that too. Together they are called a fit.',
          ],
          why: [
            'A pin and a hole have to fit together, and that only works with agreements about how large each may be. The letter says where the band starts and the number how wide it is.',
          ],
          simpler: [
            'Think of a letterbox and a letter. The slot has to be at least as big as the letter, but not much bigger. The tolerance of a hole gives the lower limit and the width of the margin in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fit',
          title: 'Fits and gauges',
          teach: [
            'The fit decides how it feels. H7/g6 is a clearance fit: the pin slides in. H7/p6 is an interference fit: the pin is slightly thicker than the hole, has to be pressed in and then stays put.\n\nAt the machine you often check an H7 hole with a go/no-go gauge: one pin must go in, the other must not. No number to read, so fast and hard to get wrong.',
          ],
          why: [
            'Whether a pin slides or sticks depends on whether it is smaller or bigger than the hole. A gauge tests that without measuring: if one pin goes in and the other does not, the size is inside the band.',
          ],
          simpler: [
            'Think of a key and a lock. If the key just fits, it turns smoothly; if it is too thick, you have to force it. A gauge is such a key: if it fits, the hole is within size.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'ream',
          title: 'Reaming and boring',
          teach: [
            'Reaming. For an H7 hole you drill slightly undersize and a reamer takes off the last 0.1 to 0.3 mm on the diameter. For Ø10 H7: drill Ø9.8, ream Ø10.\n\nBoring. Larger fitted holes, like Ø40 H7 for a bearing, are made with a boring head: a tool with one adjustable cutting edge that opens up the pre-drilled hole. The edge can be set to a few microns (thousandths of a millimetre).',
          ],
          why: [
            'A drill makes the hole too big and a bit rough, so you leave a few tenths for a tool that only finishes. A reamer cuts off that last layer lightly and evenly.',
          ],
          simpler: [
            'Think of a sandbox. You scoop the sand away roughly, and then you level the last layer smooth with a straight edge. The drill does the rough work and the reamer takes off the last layer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tap',
          title: 'Tapping threads',
          teach: [
            'Tapping. For a thread you first drill the tap drill hole: the screw size minus the pitch, the distance between two threads. For M8, with a pitch of 1.25 mm, that is 8 − 1.25 = 6.75, and in practice a 6.8 drill.\n\nThen a tap cuts the thread. Taps break easily, especially in a blind hole where the chips cannot get out. A broken tap in an almost finished part often means scrap.',
          ],
          why: [
            'A tap cuts a thread by removing material. The tap drill hole therefore has to be the size of the core of the screw, otherwise too much or too little material is left for the thread.',
          ],
          simpler: [
            'Think of a screw in a wall plug. If the drilled hole is too big the plug sits loose; if it is too small you cannot get the plug in and it breaks. The hole for the thread has to fit just right.',
          ],
          ask: ['r0'],
        },
        {
          id: 'plate',
          title: 'Dowel holes and tapped holes',
          example: {
            kind: 'worked',
            text: 'A steel plate gets two Ø10 H7 dowel holes, for pins that put the plate exactly in place, and four M8 threaded holes.\n\nDowel holes: spot, drill Ø9.8, ream Ø10 H7. The hole must measure between 10.000 and 10.015 mm. The reamer takes 0.2 mm off the diameter, within the 0.1 to 0.3 that suppliers advise.\n\nThreaded holes: spot, tap drill hole Ø6.8, tap M8. Checks: a go/no-go pin Ø10 H7 for the dowel holes, a thread gauge for the M8. Five tools for six holes.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Drill it at nine-eight and ream it, then you’re right in the middle of the H7. Straight in with a ten-millimetre drill and you’re a few hundredths over.”',
      recall: [
        {
          q: 'A new operator drills the hole for a thread clearly smaller than the tap drill size, hoping for a stronger thread, and then taps it. What do you expect?',
          options: [
            'The tap is more likely to snap, since it has far more metal to cut away',
            'The tap is less likely to snap, since a tight hole holds it nicely straight',
            'The tap cuts a smaller thread, since the hole sets what size it can cut',
            'The tap is more likely to snap, since a smaller drill leaves a rough wall',
          ],
          answer: 'The tap is more likely to snap, since it has far more metal to cut away',
          hint: 'Think about what is left for the tap to do once the drill is out.',
          why: 'A smaller hole leaves more metal for the tap to remove. That takes more force and leaves the chips less room, so the tap breaks more easily, often scrapping an almost finished part.',
        },
        {
          q: 'By the drawing a hole must be between 10.000 and 10.015 mm (Ø10 H7). You measure 9.995 mm. A colleague says: “That is just five thousandths.” What do you do?',
          hint: 'Put the measured size next to the two limits on the drawing. What does the pin that goes in notice?',
          options: ['Accept it, because it is less than a hundredth off', 'Accept it, because the hole may also be a bit under 10', 'Reject it, because the hole is below the lower limit', 'Reject it, because the hole is above the upper limit'],
          answer: 'Reject it, because the hole is below the lower limit',
          why: 'The pin that goes in counts on at least 10.000 mm. If the hole is smaller, it jams. With a capital H the stated size is the lower limit. A hole that is too small can often still be saved with a reamer.',
        },
        {
          q: 'A bearing goes into a housing. The hole has to be 40 mm wide and may come out at most 0.025 mm too big (Ø40 H7). How do you make such a hole?',
          options: ['With a tap, because a tap cuts a very precise hole', 'Drill it smaller, then open it up with an adjustable edge', 'With an Ø40 twist drill at a low speed', 'With a centre drill and a good flow of coolant'],
          answer: 'Drill it smaller, then open it up with an adjustable edge',
          why: 'A big drill is soon a tenth of a millimetre off, much more than 0.025 mm. That is why you drill too small first. Then a cutting edge that you can adjust very finely takes off the last bit. This is called boring.',
        },
        {
          q: 'You want to put a pin into a hole. The drawing says H7 at the hole and g6 at the pin. What do you know only when you read those two codes together?',
          hint: 'Think of the everyday word: clothes that fit. What is being compared with what?',
          options: ['How wide the hole itself may come out', 'Which drill you use to make the hole', 'Whether the pin will slide or sit tight', 'How you clamp the part for drilling'],
          answer: 'Whether the pin will slide or sit tight',
          why: 'H7 says something about the hole, g6 about the pin. Only together do they tell you how much room is left in between. With g6 the pin slides, with p6 you have to press it in. Such a combination is called a fit.',
        },
        {
          q: 'A pin has to slide freely into a hole and come out again easily. A fit says how the sizes of pin and hole belong together. Which one do you choose?',
          options: ['A pin slightly thicker than the hole (H7/p6)', 'A pin even thicker than with H7/p6, to be safe', 'That does not matter, as the reamer sets the size', 'A pin slightly thinner than the hole (H7/g6)'],
          answer: 'A pin slightly thinner than the hole (H7/g6)',
          why: 'With a little play the pin slides. If it is thicker than the hole, it has to be pressed in and stays put: you want that for a bearing, not for a pin that must come out. They are called a clearance fit and an interference fit.',
        },
      ],
      practice: [
        {
          q: 'You meet these codes and terms with holes and pins on a drawing. What does each mean?',
          kind: 'match',
          pairs: [
            ['H7', 'A hole that may not be smaller than the nominal size'],
            ['g6', 'A clearance fit: the pin slides in'],
            ['p6', 'An interference fit: the pin has to be pressed in'],
            ['Go/no-go gauge', 'One pin must go in, the other must not'],
          ],
          why: 'The capital letter belongs to the hole, the small letter to the pin. The hole stays H7 and you choose the pin to go with it: g6 comes out just smaller and slides, p6 comes out bigger and grips. A gauge quickly feels whether the hole is right.',
        },
        {
          q: 'You cut a thread in a hole that does not go through the part. You do that with a tap, a thin tool shaped like a screw. What can go wrong? Select all that apply.',
          kind: 'all',
          options: ['The tap breaks', 'The hole gets much deeper because of the tap', 'The chips cannot get out', 'An almost finished part is scrapped', 'The distance between the threads changes'],
          answers: ['The tap breaks', 'The chips cannot get out', 'An almost finished part is scrapped'],
          why: 'In a closed hole the chips pile up at the bottom. The tap jams and snaps, and a piece of hardened steel is very hard to get out. As tapping often comes last, you throw away an almost finished part.',
        },
      ],
      situation: {
        scene: 'A quality engineer at a machine builder shows you a bin of rejected frames: the dowel pins either don’t go in or sit loose. The drawing says Ø10 H7 for the hole.',
        ask: 'What do you ask?',
        model: 'How is the hole made today: drilled only, or drilled and reamed? At what pre-drill size, so how much do we leave for the reamer? How do we check it at the machine, with a go/no-go pin or with a calliper? And which pin goes in, for a clearance fit or an interference fit? If we drill straight to Ø10 now, drilling 9.8 and reaming is the first step.',
        rubric: [
          'Asks about the sequence: drill, ream',
          'Asks about the measuring method at the machine',
          'Asks which fit the drawing intends',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what H7 means and why a fitted hole costs more than a bolt hole.',
      terms: [
        { term: 'Fit', def: 'The combination of hole and shaft tolerances, which decides whether a part slides or stays put. As an everyday verb: to go into or to match something.' },
        { term: 'H7', def: 'The most used tolerance class for holes (ISO 286): never smaller than nominal, at Ø10 up to 0.015 mm larger.' },
        { term: 'Tap drill hole', def: 'The hole you drill before tapping: screw size minus pitch, for example 6.8 mm for M8.' },
        { term: 'Tapping', def: 'Cutting a thread in a hole with a tap.' },
        { term: 'Boring', def: 'Opening up a pre-drilled hole to an accurate size with an adjustable boring head.' },
      ],
    },
    {
      id: 'eng.machining.deephole',
      gist: 'Beyond about 3 to 5 × D, deep drilling is about chip evacuation; among others, peck drilling, through-spindle coolant and a gun drill solve it.',
      film: 'eng.machining.deephole',
      figure: 'eng.machining.drill',
      title: 'Deep-hole drilling: getting the chips out',
      pre: [
        {
          q: 'A drill 20 mm thick makes a hole 20 mm deep without trouble. A drill 2 mm thick, at the right speed, keeps breaking at the same depth. What probably helps most?',
          options: ['Pushing harder, so the drill is in the hole for less time', 'Taking a drill of harder steel, which wears less quickly', 'Using thicker coolant, which sticks better', 'Pulling the drill back now and then, so the metal curls come out'],
          answer: 'Pulling the drill back now and then, so the metal curls come out',
          why: 'The thin hole is ten times as deep as it is wide, the thick one just once. In such a narrow shaft the grooves of the drill fill up with chips (metal curls). It jams and breaks. Pushing harder makes more chips, and harder steel breaks sooner.',
        },
      ],
      parts: [
        {
          id: 'ld',
          title: 'The L/D ratio',
          teach: [
            'The number that decides everything in deep holes is depth divided by diameter: L/D. A hole of Ø6 and 90 mm deep is 15 × D.\n\nUp to about 3 to 5 × D an ordinary twist drill goes through in one go. Beyond that each flute fills up, the chips jam, the tip gets hot and the drill breaks or runs crooked. Above about 10 × D suppliers speak of deep-hole drilling, with its own techniques.',
          ],
          why: [
            'A drill carries chips away through its flutes. The deeper the hole compared with its diameter, the longer that path, and the sooner the flutes clog.',
          ],
          simpler: [
            'Think of a milkshake through a straw. Through a short, wide straw everything flows easily. If the straw is long and narrow, the thick mixture gets stuck inside. The flutes of a drill clog in the same way in a deep, narrow hole.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peck',
          title: 'Pecking and through-spindle coolant',
          teach: [
            'In peck drilling the drill goes in a little way, pulls back to clear the chips, and goes on. In G-code, the language of the CNC program, that is the drilling cycle G83. It works with ordinary drills, but every retract costs time.\n\nWith through-spindle coolant a carbide drill with coolant channels gets coolant at high pressure through the spindle and the drill. The fluid cools the tip and flushes the chips out along the flutes, often without pecking.',
          ],
          why: [
            'Retracting takes the drill out of the hole, so the chips can fall out of the flutes. Through-spindle coolant instead pushes them out under pressure, without the drill having to stop.',
          ],
          simpler: [
            'Think of a mop. After every stretch you stop to rinse it, and that costs time. A mop that cleans itself while you keep going saves all the stopping. Pecking is the stop-and-rinse; coolant through the spindle keeps rinsing as you go.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'gun',
          title: 'Gun drill and trade-off',
          teach: [
            'Such drills reach about 12 to 30 × D according to suppliers, with a short drill making a pilot hole first. Deeper still, or extremely straight, it becomes a gun drill: a drill with one cutting edge and a hollow shank. Coolant goes through the shank at high pressure and carries the chips out along a groove on the outside.\n\nSo deep drilling is about chip evacuation: getting the chips out before they jam. The cut itself is not the problem.',
            'What the process engineer weighs: pecking with a cheap drill on a machine without through-spindle coolant, or an expensive carbide drill that goes through in one go but needs a machine with high-pressure coolant. For a few parts pecking often wins; for series, through-spindle coolant usually does.\n\nAlso look in the chip bin: long strings or blue-coloured chips mean the evacuation or the cooling falls short.',
          ],
          why: [
            'A gun drill has just a cutting edge and follows its own hole. Fluid at high pressure goes through the hollow shaft to the tip and carries the chips out through the groove.',
            'A cheap drill with pecking pays in time per hole. An expensive drill with high-pressure coolant pays up front in tooling and machine, and earns that time back when there are many parts.',
          ],
          simpler: [
            'Think of someone drilling a well with a hollow pipe. Water goes down the pipe and presses the mud up along the outside. So the bottom stays clean, even when the hole gets very deep.',
            'Think of a handyman who drills a hole in a wall now and then: a cheap hand drill is fine. A contractor who drills holes all the time buys an expensive tool that works faster.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'block',
          title: 'A hydraulic block',
          example: {
            kind: 'faded',
            text: 'A hydraulic block gets one hole of Ø6 and 90 mm deep per part (15 × D); 10,000 parts a year. Option A: an HSS drill, peck drilling in steps of 6 mm. Assumed feed rate 100 mm/min: 90 / 100 = 0.9 minutes = 54 seconds of cutting. Plus 15 retracts and re-entries, about 2 seconds each: 30 seconds. Total 84 seconds.\n\nOption B: a carbide drill with through-spindle coolant, at an assumed 400 mm/min, without pecking. We leave the short pilot hole out of it.',
            ask: 'How long does option B take per hole, and how many hours a year does it save?',
            reveal: 'B: 90 / 400 = 0.225 minutes = 13.5 seconds. Difference: 84 − 13.5 = 70.5 seconds per hole; × 10,000 = 705,000 seconds = 196 hours a year.\n\nAgainst that: a more expensive drill, a machine with through-spindle coolant or a retrofit, and the pilot hole. At 196 hours a year that usually pays back quickly. Do ask whether the machine really delivers that pressure at the drill, and whether the coolant is filtered well.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Fifteen times D with an HSS drill and you’re pecking all day. Put in a drill with internal coolant and it goes straight through in one go.”',
      recall: [
        {
          q: 'In a deep hole you keep pulling the drill back for a moment to let go of the chips. That is called pecking. Why does the drilling take longer because of it?',
          options: ['The drill turns much slower when pecking', 'Each retract and re-entry costs time without cutting', 'The chips get thicker and heavier when pecking, so they jam', 'Pecking needs a heavier spindle and more power'],
          answer: 'Each retract and re-entry costs time without cutting',
          why: 'While the drill goes up and down again, it removes no metal. The deeper the hole, the more often and the further it has to travel. Coolant through the drill flushes the chips away while it keeps cutting, and that saves the time.',
        },
        {
          q: 'The flutes of an ordinary twist drill carry the chips out well up to about 3 to 5 times the diameter. You have to drill a hole 10 mm wide and 30 mm deep. What does the drill need?',
          options: ['Nothing special: it can go through in one go', 'A long gun drill, because this is already a deep hole', 'Pulling back often to clear the chips', 'A reamer first, to open up the hole'],
          answer: 'Nothing special: it can go through in one go',
          why: '30 mm is three times the diameter, so the chips come out by themselves. Pulling back in between (pecking) costs time here and brings nothing. Only in deeper holes do the flutes fill up and do you need pecking or coolant through the drill.',
        },
        {
          q: 'For a very deep hole you use a drill with coolant flowing right through it. Coolant from outside is not enough. What does the liquid mainly do at the bottom of the hole?',
          hint: 'Think of the bottom of the hole. What makes drilling harder there than just below the surface?',
          options: ['Make the hole smoother, so that no finishing is needed', 'Lubricate the drill, so that it can spin much faster', 'Cool the tip and flush the metal chips out of the hole', 'Keep the workpiece cool, so that the hole does not expand'],
          answer: 'Cool the tip and flush the metal chips out of the hole',
          why: 'From outside, coolant does not reach the bottom of a deep hole. Through the drill it does: it comes out right at the tip, where the heat arises. On its way back it takes the chips along through the grooves, so they do not jam.',
        },
        {
          q: 'A hole has to be dead straight and 40 times as deep as it is wide. Which tool suits that best?',
          options: ['An extra-long twist drill in one go', 'A gun drill with high-pressure coolant', 'A carbide twist drill with extra feed', 'A long bar with a cutting tip at its end'],
          answer: 'A gun drill with high-pressure coolant',
          why: 'That deep, chips do not come out by themselves. A gun drill has a hollow shank that carries coolant at high pressure, which flushes them away. It also leans on the hole wall, so it stays straight. A long bar or drill bends.',
        },
        {
          q: 'A customer orders a small series with a deep hole. Your machine cannot spray coolant through the drill. What is usually the smartest move?',
          options: ['Buy a machine with high-pressure coolant first', 'Let the HSS drill go through in one go without pulling back', 'Use a cheap drill, pull back now and then and take the extra time', 'Make the diameter of the hole bigger'],
          answer: 'Use a cheap drill, pull back now and then and take the extra time',
          why: 'With a small series the time saved by expensive coolant does not add up. Without pecking the flutes fill up and the drill breaks.',
        },
      ],
      practice: [
        {
          q: 'In a deep hole the chips are hard to get out and a long drill soon wanders. What does each of these means do about it?',
          kind: 'match',
          pairs: [
            ['Pecking', 'The drill retracts to clear chips'],
            ['Through-spindle coolant', 'Pressurised fluid flushes the chips away'],
            ['Gun drill', 'A single edge and a hollow shaft for very deep holes'],
            ['Pilot hole', 'A short hole that puts the long drill on track'],
          ],
          why: 'The deeper the hole, the harder it is to get the chips out. Pecking solves that by going up and down, which costs time. Flushing through the spindle is faster. A gun drill is for the deepest work, and so long and limp that it needs a pilot hole.',
        },
        {
          q: 'You drill deep holes in steel and look in the bin of metal chips. Which chips warn you that they do not break well or that the hole gets too hot? Select all that apply.',
          kind: 'all',
          options: ['Small, loose chips', 'Long strings', 'Shiny, clean chips', 'Blue-coloured chips', 'A large pile of chips'],
          answers: ['Long strings', 'Blue-coloured chips'],
          why: 'Long strings show that the chips do not break and blue chips that the hole ran too hot. Small loose chips and a large pile are normal.',
        },
      ],
      situation: {
        scene: 'At a maker of hydraulic blocks, a few drills break every week in the long oil holes on one machining centre. The team leader wants to make the peck step smaller, “then they won’t break any more”.',
        ask: 'What do you ask before the peck step is changed?',
        model: 'What is the L/D of those holes, and which drill is in there: HSS, or carbide with coolant channels? Does the machine have through-spindle coolant, and what pressure really reaches the drill? What do the chips look like? A smaller peck step costs time on every hole. If the chips are the problem, through-spindle coolant is often the real fix, and we can work out what it is worth.',
        rubric: [
          'Asks about L/D and the type of drill',
          'Asks about through-spindle coolant and the real pressure',
          'Names that a smaller peck step costs cycle time and works out the alternative',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why deep holes are about chip evacuation, and when through-spindle coolant pays for itself.',
      terms: [
        { term: 'Peck drilling', def: 'Drilling in steps: the drill keeps pulling back to clear the chips (cycle G83).' },
        { term: 'Through-spindle coolant', def: 'Coolant at high pressure through the spindle and drill to the tip, flushing the chips out.' },
        { term: 'Gun drill', def: 'A drill with one cutting edge and a hollow shank for very deep, straight holes, with high-pressure coolant.' },
        { term: 'Chip evacuation', def: 'Getting the chips out of the hole; the main problem in deep drilling.' },
      ],
    },
    {
      id: 'eng.machining.holequality',
      gist: 'A hole of the right size can sit in the wrong place; position is a diameter, so check whether the CMM reports diameter or radius.',
      figure: 'eng.machining.drill',
      title: 'Hole quality: position and perpendicularity',
      pre: [
        {
          q: 'A hole sits 0.03 mm too far to the right and 0.04 mm too high. A colleague adds up: “So its centre is 0.07 mm from the right place.” What do you say?',
          options: ['That is right, because you add up the two deviations', 'That is too much, because the diagonal is shorter', 'That is too little, because the diagonal is longer', 'That is too much, because the bigger of the two counts'],
          answer: 'That is too much, because the diagonal is shorter',
          why: 'First sideways and then up is a detour. The straight line from the right place to the centre is shorter: here 0.05 mm. You work that out with Pythagoras, or the measuring machine does it for you.',
        },
      ],
      parts: [
        {
          id: 'tol',
          title: 'Position tolerance',
          model: { id: 'eng.machining.holequality.tol', after: 0 },
          teach: [
            'A hole can have the right size and still sit in the wrong place. For that the drawing has a position tolerance following ISO 1101, the standard for geometrical tolerances: a frame with the symbol ⌖, for example Ø0.1, and the datums A, B and C: the reference faces you measure from.\n\nThe exact place is given as a theoretically exact dimension: a dimension in a small box, with no tolerance of its own. The axis of the hole must lie inside a cylinder of Ø0.1 around that exact place.',
          ],
          why: [
            'The tolerance puts a cylinder around the exact spot and only looks at where the axis of the hole runs. The size of the hole itself does not matter here.',
          ],
          simpler: [
            'Think of a dartboard. It does not matter how thick the dart is; what counts is where the tip lands compared with the centre. A position tolerance is such a circle around the target, and the centre of the hole has to fall inside it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'calc',
          title: 'Distance or position?',
          teach: [
            'A measuring machine (CMM) measures the deviation in X and Y and works out the position: 2 × √(dx² + dy²). The factor 2 is there because the tolerance is a diameter. A hole shifted by 0.03 and 0.04 mm lies 0.05 mm from the exact place: position 0.10.\n\nThe trap: some reports give the distance from the exact place (a radius), others the position as a diameter. A distance of 0.06 mm is position 0.12, so outside a tolerance of Ø0.1.',
          ],
          why: [
            'The tolerance is a diameter, the measured deviation is a distance from the centre. A distance is a radius, and a radius is half a diameter. That is why it is doubled.',
          ],
          simpler: [
            'Think of a pancake on a plate. You measure how far it lies from the centre, the radius. If you want to know how wide the circle is in which it may lie, you have to count that distance on both sides.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.position', alt: 'The same shift as distance and position: 0.03 and 0.04 mm is a distance of 0.05 mm and position 0.10; a distance of 0.06 mm is position 0.12.' },
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Why does a hole shift?',
          teach: [
            'Perpendicularity says whether the hole stands straight: its axis must be square to datum A, within for example a cylinder of Ø0.05 over the depth. A drill that starts on a sloped or rough surface can run off at an angle.\n\nCauses of a shifted position: a drill that wanders without spotting, a big overhang, a fixture that does not locate well, a wrong offset (a stored correction value), and a machine warming up. You recognise warming up when all holes slowly shift the same way over the day.',
          ],
          why: [
            'A drill that starts on a sloping or rough surface wanders off. Heat makes the machine grow, so all holes slide the same way as the working day goes on.',
          ],
          simpler: [
            'Think of a steel bridge in the sun. It gets warm and grows longer, so its far end slowly moves along. The holes move along in the same way with a machine that warms up.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.causes', alt: 'Causes of a shifted position: a drill that wanders, a big overhang, a fixture that does not locate well, a wrong offset and a machine warming up.' },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'manager',
          title: 'What the manager asks',
          teach: [
            'What the manager weighs. You measure position on the CMM; for series often also with a functional gauge on the line: a plate with pins at the exact places, which the part must slide onto. A capable process uses only part of the tolerance; you measure that with Cpk (how comfortably the spread fits the tolerance), from the module on quality.\n\nGood questions: how much of the tolerance do we use now? Does the CMM report diameter or radius? Do the holes shift with the machine’s temperature?',
          ],
          why: [
            'A functional gauge shows whether the part fits, a CMM shows how much of the tolerance is already used up. With those two answers you know whether the process has room to spare or is on the edge.',
          ],
          simpler: [
            'Think of a check-in desk at an airport. A size frame shows whether a bag fits; the scale shows how close you are to the limit. Gauge and measuring machine complete each other in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pump',
          title: 'A pump cover',
          example: {
            kind: 'faded',
            text: 'A pump cover has four bolt holes with position Ø0.1 relative to A, B and C. The CMM reports that hole 3 lies 0.04 mm from the exact place: a distance, not yet a position.\n\nIn the morning all holes were within a position of 0.03. In the afternoon they all shift the same way.',
            ask: 'Is hole 3 still good, how much of the tolerance is used, and what does the pattern tell you?',
            reveal: 'The position is twice the distance: 2 × 0.04 = 0.08 mm. Still good, but 80% of the tolerance is used up.\n\nAll holes shifting the same way over the day point to heat: the machine grows as it warms up. Ask whether a warm-up program runs, whether the machine compensates for heat, and whether a probing cycle, the machine touching the part with a probe, can correct the zero point in between.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Size is fine, position isn’t. In the afternoon they all drift two hundredths to the right; that’s the machine warming up.”',
      recall: [
        {
          q: 'A measuring machine finds the centre of a hole 0.04 mm away from the exact spot. The report says position 0.08. A colleague thinks the report is wrong. What do you explain?',
          options: ['The distance is a radius, while the position is a diameter', 'The distance is sideways, the position adds the upward part', 'The distance is the reading, the position adds measuring error', 'The distance holds at the top, the position also at the bottom'],
          answer: 'The distance is a radius, while the position is a diameter',
          why: 'The drawing gives a diameter for the position: the centre may lie anywhere in a round area. From the middle, 0.04 mm is a radius, so you compare twice that distance with the drawing. Sideways and upward have already been combined in that single distance of 0.04 mm.',
        },
        {
          q: 'On a drawing, a hole through a thick plate has a position tolerance of Ø0.1. What does that mean for the centre line of the hole?',
          hint: 'Look at the Ø sign before 0.1, and at the thickness of the plate.',
          options: ['It may lie 0.1 mm from the exact spot, in whichever direction', 'The centre line may be off by 0.05 mm sideways and 0.05 mm upwards', 'It must stay within a cylinder of Ø0.1 over the whole depth', 'It must lie within a circle of Ø0.1 at the top surface'],
          answer: 'It must stay within a cylinder of Ø0.1 over the whole depth',
          why: 'The tolerance is a diameter, so the centre may be at most 0.05 mm from the exact spot. If it is off by 0.05 mm both sideways and upwards, it lies further away measured diagonally, and so outside. And a hole that is right at the top but runs at an angle still leaves the cylinder at the bottom.',
        },
        {
          q: 'Holes on a machining centre slowly all shift the same way over the day. What is the most likely cause?',
          options: ['The machine warming up', 'A worn drill', 'An error in the drawing', 'A fixture set up crooked'],
          answer: 'The machine warming up',
          why: 'A slow, equal shift of all holes fits heat; a worn drill rather gives size and surface problems.',
        },
        {
          q: 'On the drawing a hole has a position tolerance of Ø0.1. The measuring machine reports that the centre of the hole is 0.07 mm from the exact place. Good or bad?',
          options: ['Good, 0.07 mm is below the 0.1 tolerance', 'Good, position does not count for bolt holes', 'You cannot tell without knowing the hole size', 'Bad: as a diameter that is 0.14, over 0.1'],
          answer: 'Bad: as a diameter that is 0.14, over 0.1',
          why: 'Ø0.1 is a circle 0.1 mm wide around the right place. From its middle to its edge is just 0.05 mm. The centre is 0.07 mm away, so outside the circle. Expressed as a diameter: 2 × 0.07 = 0.14.',
        },
        {
          q: 'In a batch of plates, one hole is just too far from its spot. It is the first time this year. The manager wants to know whether this was chance or will happen more often. Which question should he ask?',
          options: ['With which drill and in which fixture was this hole made?', 'How much wider can the requirement on the drawing be?', 'How many holes per order do we measure at the moment?', 'How close to the limit are the holes that were approved?'],
          answer: 'How close to the limit are the holes that were approved?',
          why: 'If the good holes are close to the limit as well, the process is tight and more will fall outside, for example when the machine warms up. If they are well inside, this was an exception. Drill and fixture help to explain this one hole, not to predict the next.',
        },
        {
          q: 'A new supplier sends measuring reports on holes. For every hole the figure is exactly half of what you yourself measure as position. What is the most likely explanation?',
          options: ['His machine is twice as accurate as yours at drilling holes in steel', 'His report gives the distance, yours the position as a diameter', 'He drills the holes at another place than on the drawing', 'His drawing has another size for the holes in the report'],
          answer: 'His report gives the distance, yours the position as a diameter',
          why: 'A distance is a radius and the position is a diameter, so half of the position. So always check what the report states.',
        },
      ],
      practice: [
        {
          q: 'A hole is not exactly in its place. The drawing says: the centre may lie anywhere in a small circle around the right spot. How do you check that? Put the steps in the right order.',
          kind: 'order',
          items: ['Measure how far the hole is off sideways and upwards', 'Turn those two into one distance to the right spot', 'Double that distance, because the drawing gives the width of the circle', 'Compare the result with the drawing'],
          why: 'The distance follows from the deviation sideways and upwards together, so measure first. That distance is a radius, but the tolerance on the drawing is a diameter. That is why you double it, or you accept too much.',
        },
        {
          q: 'In a batch of steel plates the holes have the right size, but they sit a little off their place. Which causes do you check? Select all that apply.',
          kind: 'all',
          options: ['A drill that slides sideways at the start', 'A tool that sticks far out of the spindle', 'A blunt reamer, which brings the drilled hole to size', 'A zero point that was entered wrongly', 'A fixture in which the plate does not sit well'],
          answers: ['A drill that slides sideways at the start', 'A tool that sticks far out of the spindle', 'A zero point that was entered wrongly', 'A fixture in which the plate does not sit well'],
          why: 'A drill can slide away at the start, a long tool bends sideways, a wrong zero point shifts everything and in a poor fixture the plate lies askew. A reamer follows the hole that is already there. If it is blunt, the size or the wall gets worse, but the place stays the same.',
        },
      ],
      situation: {
        scene: 'Escalation meeting at a supplier: the customer rejects a batch of frames on the position of four bolt holes. According to the supplier’s own CMM they are good. The quality manager asks you to prepare the conversation with the customer.',
        ask: 'Which questions do you put on the agenda?',
        model: 'Do both measuring machines report position as a diameter, or as a distance? Do we measure from the same datums A, B and C, and do we clamp the frame the same way? How much of the tolerance do our holes use, even when measured right? And is there a pattern over time or per fixture position, such as warming up? Let’s measure five frames on both sides with the same measuring plan.',
        rubric: [
          'Asks about diameter versus distance in the report',
          'Asks about the same datums and clamping when measuring',
          'Asks how much of the tolerance is used and about patterns over time',
        ],
      },
      sayIt: 'Explain to an account manager in 60 seconds why a hole can have the right size and still be rejected.',
      terms: [
        { term: 'Position tolerance', def: 'How far a hole’s axis may lie from its exact place, as the diameter of a cylinder around that place (ISO 1101).' },
        { term: 'Theoretically exact dimension', def: 'A dimension in a small box on the drawing, with no tolerance of its own: the exact place the position tolerance surrounds.' },
        { term: 'Perpendicularity', def: 'How square a hole or face stands to a datum, within a tolerance zone.' },
        { term: 'Functional gauge', def: 'A gauge with pins at the exact places: if the part fits on it, the position is good.' },
      ],
    },
    {
      id: 'eng.machining.cnc',
      gist: 'CNC runs a G-code program; most crashes and rejected first parts come from wrong offsets, so measure the first part fully.',
      film: 'eng.machining.cnc',
      figure: 'eng.machining.gcode',
      title: 'CNC basics',
      pre: [
        {
          q: 'After a setup (changing a machine over to a new job), why does the setter, the person who prepares the machine, measure the first part before the batch runs?',
          options: ['Because the customer wants the first part delivered separately', 'To check that the machine has enough coolant for the batch', 'To let the operator learn the program on the first part', 'One wrong setting, tool or program line can scrap the batch'],
          answer: 'One wrong setting, tool or program line can scrap the batch',
          why: 'A machine repeats exactly what it was told. One wrong number in a setup repeats on every part until someone checks.',
        },
      ],
      parts: [
        {
          id: 'cnc',
          title: 'Machine, axes and G-code',
          teach: [
            'CNC (computer numerical control) means a computer drives the machine’s motors, following a program. The spindle is the spinning shaft that holds the part (on a lathe) or the tool (on a mill), driven by a motor of typically 10 to 40 kW.\n\nOn a lathe, X sets the diameter and Z runs along the spindle. On a mill, X and Y move the table and Z moves the spindle up and down; a fourth and fifth axis rotate the part or the spindle head.',
            'The program is G-code: a list of short commands. G00 is a rapid move (fast, not cutting), G01 a straight cut, G02 and G03 arcs. M03 starts the spindle, M08 the coolant (the cooling liquid), M06 changes the tool. F sets the feed (how fast the tool advances), S the spindle speed, T the tool.\n\nMost programs are written in CAM software (computer-aided manufacturing), which turns the 3D model of the part into G-code. They go to the control, the computer on the machine (Fanuc, Siemens, Heidenhain).',
          ],
          why: [
            'The control reads the program line by line and turns each line into movement of the motors. The axes have fixed directions, so a code such as X or Z means the same on every machine.',
            'CAM software works out where the cutting edge has to go and writes it out as lines of G-code. The control does not have to think anything up, it only carries out the list.',
          ],
          simpler: [
            'Think of a player piano. The paper roll with holes decides which key is struck when. The machine only does what the roll prescribes. G-code is the roll for the machine in the same way.',
            'Think of a choreographer who writes down the dance steps, which the dancers then carry out. The CAM software writes down the path, the control is the dancer who carries it out.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'zero',
          title: 'Zero points and offsets',
          teach: [
            'Zero points. Machine zero is a fixed home position. The work offset (G54) tells the machine where the part sits on the table. A tool offset stores each tool’s length and radius, because every tool sticks out a different amount.\n\nThe setter measures and types in these numbers, together called the offsets. Most crashes (the tool hitting the part or the clamps) and scrapped first parts come from wrong offsets, not from wrong programs.',
          ],
          why: [
            'The machine only knows where its own axis is, not where the part lies or how long the tool is. Those two numbers are measured by hand and typed in, so that is where the errors creep in.',
          ],
          simpler: [
            'Think of a navigation app. It knows where the satellite sees you, but it does not know that you stand at the wrong house number if you typed the address wrongly. The machine trusts the typed offsets in the same way.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'first',
          title: 'The first-piece check',
          teach: [
            'Before the first cut, a careful setter runs a new program in single block (one line per button press), with rapid moves slowed down and a hand on the stop button.\n\nThen first-off inspection: after every setup, program change or tool change, measure the first part fully before the batch runs. Many shops also check the last part. It costs 10 to 20 minutes and can save a batch of 200 wrong parts.',
          ],
          why: [
            'An error in setup, tooling or program repeats on every part of the series. If you measure the first part straight away, at most that one part is lost instead of the whole series.',
          ],
          simpler: [
            'Think of a cook who tastes a spoon of soup before the whole pan is served. If there is too much salt in it, they notice straight away and the whole pan is not spoiled.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'master',
          title: 'The master version',
          teach: [
            'What engineers argue about: edits at the machine. If a setter fixes a program on the control and the fix never goes back into the CAM file, the old error returns at the next repeat order.\n\nGood questions: is this program proven, meaning it has run before without problems? Where is the master version? How many crashes last year, and what did they cost? A spindle crash can cost €5,000 to €30,000 in repairs plus days to weeks of downtime (machine standing still).',
          ],
          why: [
            'A fix made only on the control is not in the CAM file. At the next order the program is generated again from CAM, and then the old error comes back.',
          ],
          simpler: [
            'Think of a user manual in which you correct a mistake by hand, while the factory has the same booklet printed again. The correction is gone as soon as the new print run arrives.',
          ],
          ask: ['r4'],
        },
        {
          id: 'flange',
          title: 'A wrong drill length',
          example: {
            kind: 'worked',
            text: 'A setter starts a job of 200 flanges. He sets G54 by touching the jaw of the vice (a clamp with two jaws) with a probe, a measuring pin held in the spindle.\n\nFor tool 5, a drill, he types a length of 112.43 mm instead of 121.43. The machine thinks the drill is 9 mm shorter than it is, so it drills 9 mm deeper.\n\nThe first-off check finds the hole 9 mm too deep: one part scrapped, €35. Without the check, 200 × €35 = €7,000 of scrap, and if the hole should stop just above a thin floor, possibly a broken drill and a damaged fixture (the holder made for this part).',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “First-off is good, release the batch. But double-check the tool length on T5 next time, that’s the second typo this month.”',
      recall: [
        {
          q: 'In the middle of a batch a setter changes a worn tool for a new one of the same type. What does a careful shop do with the next part?',
          options: ['Nothing special, as the tool is the same type', 'Measure the last part of the batch', 'Measure it fully before the batch continues', 'Reset the work offset G54 and start again'],
          answer: 'Measure it fully before the batch continues',
          why: 'A new tool can sit a little differently, and its length is entered by hand. After every tool change the first part is measured in full, so an error costs one part instead of the rest of the batch.',
        },
        {
          q: 'A block lies somewhere on the table of a CNC milling machine. At the top of the program is the code G54. What does it tell the machine?',
          options: ['How fast the spindle should turn later', 'Where the zero point of the block is', 'Which tool it should pick up', 'That the coolant should be switched on'],
          answer: 'Where the zero point of the block is',
          why: 'The program counts from a corner of the block, but the machine does not know where that is. The setter measures the place and stores it. G54 says: use that point as zero. If it is wrong, all the sizes are off.',
        },
        {
          q: 'On a CNC lathe the tool moves in two directions. The Z axis runs along the spinning part. The X axis is at right angles to it. What do you set with X?',
          options: ['How long the turned part gets', 'How fast the turned part spins', 'How thick the turned part gets', 'Which tool is next to be used'],
          answer: 'How thick the turned part gets',
          why: 'X brings the tool closer to the centre or further from it. The closer, the thinner the part gets. With Z you set how far along the part you cut, so the length.',
        },
        {
          q: 'A computer-controlled milling machine has been changed over to another product, with a program that ran well before. The first part is rejected. Where is the mistake most often?',
          options: ['In the starting point or the tool length that was entered', 'In the software with which the program was once made', 'In the material, which is of a wrong kind', 'In the bearings of the machine, which have worn over time'],
          answer: 'In the starting point or the tool length that was entered',
          why: 'The starting point and tool lengths are measured and typed in anew at each changeover, and a slip is easily made. The program ran well before. So look first at what was entered today.',
        },
        {
          q: 'A manager asks how you judge the risk of a crash before a program runs on the machine. Which question tells you most?',
          options: ['Who wrote the program, and how long have they been programming?', 'How many lines of code does the program have?', 'Has it run well before, and where is the original version kept?', 'Which control brand will run the program?'],
          answer: 'Has it run well before, and where is the original version kept?',
          why: 'A program that has run before without problems has already been tested on the machine, and one master version keeps old errors from coming back. Length, author and control brand say little about the risk.',
        },
        {
          q: 'A setter types the length of a new tool a few millimetres too long in an offset. What does the machine do?',
          options: ['It reports an error as soon as the tool starts to move', 'It measures the tool on the first cut and corrects itself', 'It goes too deep and crashes into the part', 'It thinks the tool is longer and stops short of the part'],
          answer: 'It thinks the tool is longer and stops short of the part',
          why: 'The machine trusts the typed length. If it is too long, the control stops the spindle too high, so the tool cuts air or only skims the part.',
        },
      ],
      practice: [
        {
          q: 'A program for a CNC machine consists of short codes. A G is mostly about moving, an M switches something, and the S stands for speed. What does each code do?',
          kind: 'match',
          pairs: [
            ['G00', 'Rapid move, travelling without cutting'],
            ['G01', 'Straight cut at feed'],
            ['M06', 'Change the tool'],
            ['S', 'Spindle speed'],
          ],
          why: 'It is mainly G00 and G01 that you must keep apart. G01 cuts calmly, G00 goes at full speed and is meant for air. If G00 slips in where there is metal, the tool crashes.',
        },
        {
          q: 'A setter has changed the milling machine over for an order of 200 parts. He wants no crash and no 200 bad parts. In what order does he work?',
          kind: 'order',
          items: ['Enter the zero point and the lengths of the tools', 'Let the program make the first part, line by line', 'Measure that first part in full', 'Let the machine make the other 199 parts'],
          why: 'With a wrong zero point the tool crashes on its first move, so that comes first. Line by line he can still stop in time. Only then is there a part to measure. And only when that is good may the rest of the batch follow.',
        },
      ],
      situation: {
        scene: 'You’re at a job shop, a company that machines small batches to order for many customers. One in four setups produces a scrapped first part. The production manager wants to send the CAM programmers on a training course.',
        ask: 'What do you ask before the training is booked?',
        model: 'What were the causes of the last 20 scrapped first parts: program errors, offsets, wrong tools, clamping problems? If most are offsets typed in by hand, training the programmers won’t help; probing the part and measuring tools on a presetter, a measuring device outside the machine, might. Can we go through the scrap tickets with the setters this week?',
        rubric: [
          'Asks for the actual causes of first-part scrap',
          'Questions whether the programmers are the right target',
          'Suggests involving the setters and looking at offset errors',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds what a setup involves on a CNC and why the first part is checked.',
      terms: [
        { term: 'Spindle', def: 'The spinning shaft that holds the part (lathe) or the tool (mill).' },
        { term: 'G-code', def: 'The program language of CNC machines: moves, speeds, tool changes.' },
        { term: 'Work offset', def: 'G54 and similar: tells the machine where the part’s zero point is.' },
        { term: 'Tool offset', def: 'Each tool’s stored length and radius.' },
        { term: 'First-off', def: 'Full check of the first part after a setup, before the batch runs.' },
        { term: 'Proven', def: 'Used before without problems, such as a program that has already run.' },
      ],
    },
    {
      id: 'eng.machining.gcode',
      gist: 'Read G-code line by line, asking where the tool is and where it goes next; watch for modal codes, G90 versus G91, and rapid moves.',
      film: 'eng.machining.gcode',
      figure: 'eng.machining.gcode',
      title: 'Reading a G-code program',
      pre: [
        {
          q: 'In a CNC program one line says G01 Z-3 F150. G01 is a straight cut at a calm feed. The next line only says Y40. How does the tool move then?',
          options: ['In a rapid move, because the next line has no code', 'In a straight cut, because G01 still holds', 'It stands still, because the straight cut has ended', 'It stops, because the control gives an alarm'],
          answer: 'In a straight cut, because G01 still holds',
          why: 'Such a code stays in force until another motion code replaces it (this is called modal). So the line only says where the tool goes, not that it should move differently. That keeps programs short, but you must look back to see what is still on.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Words and blocks',
          teach: [
            'A program is a list of lines; each line is called a block. The control reads them from top to bottom, one block at a time. A block starts with a line number (N10, N20) and holds a few words: a letter plus a number.\n\nG-words say how to move, X, Y and Z say where to. F is the feed (in mm/min on a mill), S the spindle speed in rpm, T the tool number.',
          ],
          why: [
            'The control reads each line from top to bottom. Each word is a letter that says what it is and a number that gives the value, so F640 says that the feed is 640.',
          ],
          simpler: [
            'Think of an order at the coffee bar: ‘cappuccino, large, oat milk’. Each word has a fixed place: what, which size, which milk. A word in a block is likewise a letter that says what it is, followed by a number.',
          ],
          ask: ['r0'],
        },
        {
          id: 'modal',
          title: 'Modal codes and absolute',
          teach: [
            'Most codes are modal: they stay active until another code of the same group replaces them. Write G01 once, and every following line with only coordinates is also a straight cut at the same F. That keeps programs short, but you must read upwards to know what a line does.\n\nG90 switches on absolute programming: X20 means 20 mm from the zero point (G54). G91 switches on incremental programming: X20 means 20 mm further from where the tool is now. Mixing them up is a classic crash.',
          ],
          why: [
            'A modal code stays set until another from the same group replaces it. With G91 a coordinate counts from where the tool is now, with G90 from the zero point.',
          ],
          simpler: [
            'Think of a radio that is tuned to a station. It keeps playing that station until you choose another, even if you do not touch it for a while. A modal code works exactly like that.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'codes',
          title: 'Motion and M-codes',
          teach: [
            'The motion codes: G00 a rapid move, as fast as the machine can go and never in the material; G01 a straight cut at feed F; G02 an arc clockwise and G03 anticlockwise, with R the radius.\n\nAn M-code is a machine switch: M03 spindle on clockwise, M05 spindle stop, M06 tool change, M08 coolant on, M09 coolant off, M30 end of program. Every control has extras, but these basics follow ISO 6983 and are the same almost everywhere.',
          ],
          why: [
            'G-codes determine how the tool moves, M-codes switch parts of the machine on or off. A rapid moves as fast as the machine can, so it must never end in the material.',
          ],
          simpler: [
            'Think of a boat: the rudder and the engine decide how you sail, the switches for lamps and pump turn something on or off. G-codes are the steering, M-codes the switches.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading a program',
          teach: [
            'How a setter reads a new program: first the top (which work offset, which tools, which speeds), then the first moves of each tool, asking every time: where is the tool now, and where will it go?\n\nThe dangerous lines are rapid moves near the part. A G00 to Z2, 2 mm above the part, is fine; a G00 to Z-3 goes into the material at full speed. That is why the setter watches the distance-to-go (the distance left in the current move) on the screen during the first run.',
          ],
          why: [
            'The tool does not guard itself. A rapid into the material therefore goes on at full speed, unless the setter sees on the first run that the distance-to-go is wrong and presses stop.',
          ],
          simpler: [
            'Think of someone building flat-pack furniture. First check the parts list, then the first steps for each part, and take extra care at the steps where one wrong move splits the wood. A setter reads a new program the same way.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'slot',
          title: 'A slot in a steel plate',
          example: {
            kind: 'worked',
            text: 'A slot in a steel plate, 3 mm deep, with a 10 mm end mill (tool 3). The program:\n\nN10 G90 G54\nN20 T3 M06\nN30 S3200 M03\nN40 G00 G43 H3 Z25 M08\nN50 X0 Y-10\nN60 G01 Z-3 F150\nN70 Y40 F640\nN80 G02 X20 Y60 R20\nN90 G00 Z25 M09\nN100 M30\n\nN10: absolute, from zero point G54. N20: tool 3 in. N30: 3,200 rpm, clockwise. N40: rapid to 25 mm above the part with the tool length switched on (the next level explains G43), coolant on. N50: rapid above the start. N60: feed down to 3 mm deep at 150 mm/min. N70: still G01, a straight cut of 50 mm (Y-10 to Y40) at 640 mm/min, assumed as 0.05 mm per tooth × 4 teeth × 3,200 rpm. N80: a quarter circle of radius 20 mm, clockwise. N90: up, coolant off. N100: end.\n\nOne thing to fix: N60 feeds 28 mm, from Z25 to Z-3, at 150 mm/min: 11 seconds, mostly through air. A G00 to Z2 first leaves 5 mm at feed: 2 seconds. On 2,000 parts that saves 9 × 2,000 = 18,000 seconds, 5 hours.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “N60 feeds down all the way from twenty-five. Rapid to two first, you’re cutting air for nine seconds a part.”',
      recall: [
        {
          q: 'You are looking at the program of a milling machine and see this line: G01 Y40 F640. What does F640 say?',
          options: ['The speed at which the spindle turns', 'The depth of the cut in the part', 'The feed: how fast the tool advances', 'The number of the tool in the magazine'],
          answer: 'The feed: how fast the tool advances',
          why: 'F is the feed, in mm/min on a milling machine. The speed has the letter S and the tool the letter T.',
        },
        {
          q: 'A program already has G90 (sizes from the zero point) and G01 (straight cut). A code holds until one of the same kind comes along. Now follows G00 X50, a fast move. What still holds after that?',
          options: ['G01, because G00 is about position', 'G90, because G00 is about moving', 'Neither of them, because G00 starts afresh', 'Both of them, because G00 counts for one line'],
          answer: 'G90, because G00 is about moving',
          why: 'G00 and G01 both say how the tool moves, so the new one replaces the old. G90 says where you measure from, and that is another kind. So X50 is still 50 mm from the zero point.',
        },
        {
          q: 'A cutter stands at X30. The control is in G91: every size counts from the place where the tool is now. The next line says X20. Where does the cutter end up?',
          options: ['At X20: 20 mm from the zero point', 'At X50: 20 mm further than now', 'At X10: 20 mm back from now', 'At X30: it simply stays put'],
          answer: 'At X50: 20 mm further than now',
          why: 'In G91 you add to where you are: 30 + 20 = 50. In G90 a size counts from the zero point, and then it would have been X20. If someone forgets to switch back to G90, the tool goes to a place nobody expects.',
        },
        {
          q: 'The tool is just above the workpiece. In which line of the program is a mistake the most dangerous then?',
          options: ['M08: coolant on', 'G00 Z-3: rapid move down', 'S3200 M03: spindle on', 'M30: end of the program'],
          answer: 'G00 Z-3: rapid move down',
          why: 'A rapid move goes at full speed, even if there is metal in the way. One wrong number and the tool slams into the part or the clamp. So with a new program, check the downward rapids above all.',
        },
        {
          q: 'In the program of a milling machine, one line says F300: the feed, so how fast the tool advances. Three lines later there is a cutting move without an F. How fast does it go?',
          options: ['At full speed, because no feed is given on that line', 'At a feed the machine works out itself', 'At F300, because that applies until a new one comes', 'It does not move: without F there is an alarm'],
          answer: 'At F300, because that applies until a new one comes',
          why: 'The machine remembers the last F until a new one comes. That saves typing, but it is also a trap: if you remove a line with an F, the speed of everything after it changes. Such codes are called modal. A better memory than yours after lunch.',
        },
        {
          q: 'In a CNC program G02 X20 Y60 R20 cuts an arc clockwise. A programmer changes G02 into G03 and leaves the numbers. What changes?',
          options: ['The arc now runs anticlockwise', 'The arc becomes a straight line', 'The arc is made at full speed', 'The arc moves to the underside of the part'],
          answer: 'The arc now runs anticlockwise',
          why: 'Start, end and radius stay the same, only now the tool runs the other way round. So the arc bulges to the other side. With the wrong code you get a hollow where a bump should be.',
        },
      ],
      practice: [
        {
          q: 'These codes appear in a CNC program. G90 and G91 say from where you count a size, and an M code switches something. What does each code do?',
          kind: 'match',
          pairs: [
            ['G90', 'Coordinates from the zero point'],
            ['G91', 'Coordinates from the current position'],
            ['M05', 'Spindle stop'],
            ['M30', 'End of the program'],
          ],
          why: 'Do not mix up G90 and G91: X20 is a fixed place with G90, and 20 mm on from where you are with G91. If G91 stays on by accident, the tool drifts further and further away. M05 stops just the spindle, M30 the whole program.',
        },
        {
          q: 'A setter checks a new CNC program, first on paper and then on its first run. Put the steps in the right order.',
          kind: 'order',
          items: ['Read in the header which tools are used', 'For each tool in the header, look at its first moves', 'In those moves, check the fast parts near the workpiece', 'Let the machine run and watch along on the screen'],
          why: 'The header tells you which tools are coming, so without it you do not know what to check per tool. Those first moves contain the dangerous rapids. Only when they are right on paper do you let the machine really move.',
        },
      ],
      situation: {
        scene: 'On a gemba walk at a job shop, a setter runs a new program line by line, one hand on the stop button. The production manager next to you sighs: “Every new program costs us an hour of this.”',
        ask: 'What do you ask?',
        model: 'How many new programs a week, and how many of them actually go wrong on the first run? Which lines does he check most carefully: the rapid moves near the part? Is the program simulated before it reaches the machine? If an hour of careful running prevents one crash, it is cheap. If nearly all programs run fine, simulation or proven templates could shorten it.',
        rubric: [
          'Asks how often a first run actually goes wrong',
          'Recognises why the setter checks rapid moves near the part',
          'Asks whether the program is checked before it reaches the machine',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds how to read a line of G-code, and why one line can mean more than it says.',
      terms: [
        { term: 'Block', def: 'One line of a CNC program, read and carried out as one step. Elsewhere also a solid piece of material.' },
        { term: 'Modal', def: 'A code that stays active on the following lines until another code of its group replaces it.' },
        { term: 'Absolute programming', def: 'G90: coordinates are measured from the zero point.' },
        { term: 'Incremental programming', def: 'G91: coordinates are distances from the current position.' },
        { term: 'M-code', def: 'A machine switch in the program: spindle, coolant, tool change, program end.' },
      ],
    },
    {
      id: 'eng.machining.offsets',
      gist: 'The program describes the part, the offsets describe the tool; crashes usually come from a table that is wrong, not from the program.',
      film: 'eng.machining.offsets',
      figure: 'eng.machining.gcode',
      title: 'Offsets and compensation: why crashes happen',
      pre: [
        {
          q: 'A setter measures a new 10 mm end mill at 9.98 mm. Where does he enter that, so the program can stay the same?',
          options: ['He changes the coordinates in the program', 'In the tool radius offset, so the path shifts', 'He asks the programmer to rewrite the program', 'Nowhere: 0.02 mm is too little to matter'],
          answer: 'In the tool radius offset, so the path shifts',
          why: 'The radius is now 4.99 instead of 5 mm. With that number the machine shifts the path 0.01 mm closer to the part, and the size is right again. The program describes the part, and that has not changed.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'The three corrections',
          teach: [
            'The program describes the part, not the tool. The control adds the tool from tables, the offsets. Three matter. The work offset (G54 to G59) says where the part zero sits. Tool length compensation (G43 with an H number) adds how far each tool sticks out of the spindle. Cutter radius compensation (G41 left of the contour, G42 right, with a D number) shifts the path sideways by the tool radius.\n\nG49 and G40 switch them off again.',
          ],
          why: [
            'The program knows only the shape of the part. Where it lies and how long and wide the tool is, is in tables that the control adds in while running.',
          ],
          simpler: [
            'Think of a route planner for a lorry. The map is the same for everyone; how high and how wide the lorry is, is in a separate list. If you change that list, the map stays the same.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'split',
          title: 'Why split them?',
          teach: [
            'Why this split: the programmer writes the contour of the part once. If a new 10 mm end mill measures 9.98 mm, the setter enters radius 4.99 and the same program still makes the right size.\n\nOn top of each measured value sits a wear offset: a small correction the operator enters when sizes drift. A bore measures 0.01 mm small on diameter? He changes the radius wear by 0.005 mm, half the error, because a radius counts twice in a diameter.',
          ],
          why: [
            'The programmer describes the contour of the part, the setter the deviation of this particular tool. So for a cutter that deviates only a number has to change, not the whole program.',
          ],
          simpler: [
            'Think of a glasses frame that is the same for everybody, while the optician adjusts only the strength of the lenses for each person. So the design stays the same and only the number that belongs to you changes.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'crash',
          title: 'Where crashes come from',
          teach: [
            'A crash is the tool or spindle hitting the part, the fixture or the machine. Typical causes: a wrong number typed in (121.43 becomes 112.43), the wrong H number (tool 5 with the length of tool 3), the wrong work offset active (G55 while the part sits on G54), a tool in the wrong place in the magazine, or an incremental move where absolute was meant.\n\nThe common thread: a table that does not match reality. The program itself is usually fine.',
          ],
          why: [
            'The machine carries out the table without thinking for itself. If a wrong length, a wrong H number or a wrong zero point is in it, the spindle moves exactly to the wrong place, even though the program is right.',
          ],
          simpler: [
            'Think of kitchen scales that are not set to zero. Everything you weigh comes out wrong, even though the recipe is right. The error is in the zero setting, not in what you do.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'auto',
          title: 'Automating the measuring',
          teach: [
            'What the process engineer decides: which numbers are typed by hand, and which are measured. A presetter, a measuring stand next to the machine, sends tool lengths to the control electronically; a touch probe in the spindle sets G54 itself; a tool setter in the machine checks the length after every tool change.\n\nEach automatic step removes a chance to mistype. The question for the engineer: which crashes did we have, and which step would have stopped each one?',
          ],
          why: [
            'Every number that someone retypes is a chance of a typing error. If a device measures the value and sends it straight to the control, that chance disappears.',
          ],
          simpler: [
            'Think of a supermarket where the till reads the price from a barcode instead of the cashier typing it in. The scanner makes no typing errors and always reads what is there.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cell',
          title: 'A cell with crashes',
          example: {
            kind: 'faded',
            text: 'A cell had 6 crashes last year. Causes from the reports: 3 wrong tool lengths typed in, 2 wrong H numbers, 1 wrong work offset. Each crash cost on average €12,000 in repairs and lost machine hours (the shop’s own figure, stated as an assumption).\n\nProposal: a presetter that sends tool data to the control electronically, an assumed €25,000 including the link. It removes typed lengths and H-number mix-ups. It does nothing for the work offset.',
            ask: 'Which crashes would it have prevented, what does that save a year, and how long is the payback?',
            reveal: '3 + 2 = 5 of the 6 crashes: 5 × €12,000 = €60,000 a year. Payback: €25,000 / €60,000 = 0.42 years, about 5 months.\n\nThe sixth crash, the wrong work offset, needs another fix: setting the part zero with a touch probe, or a check at the start of the program that stops when the wrong offset is active. Also ask whether last year was typical: six crashes in one cell is a lot.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The program was fine. It called H3 on tool 5, so it thought the drill was forty millimetres shorter. Link the presetter and nobody types lengths any more.”',
      recall: [
        {
          q: 'A milled bore is too small in diameter. The control can shift the path of the cutter (radius offset). Why do you adjust it by half of the error?',
          options: ['A radius counts twice in a diameter', 'The measuring machine doubles the diameter', 'The control divides a correction by two', 'The tool wears evenly on two sides'],
          answer: 'A radius counts twice in a diameter',
          why: 'The diameter is two radii, so the error in the diameter is twice the error in the radius. Half of it in the radius offset restores the size.',
        },
        {
          q: 'Each tool has a different length. Those lengths are numbered in a table in the machine. Before the first cut the program says G43 H5. What does that line do?',
          options: ['It takes tool number 5 out of the magazine', 'It works with length number 5 from the table', 'It shifts the path sideways by radius number 5', 'It puts the zero point of the table at place 5'],
          answer: 'It works with length number 5 from the table',
          why: 'The H stands for the number in the length table. The machine counts that length when it moves down, so that the tip of the tool ends up at the right height and not the spindle. A wrong number can cause a crash.',
        },
        {
          q: 'A machine has stored the length of each tool, so that the tip ends up at the right height. By mistake the program has the length of another tool, which is 40 mm shorter. What happens?',
          options: ['Nothing, because the control checks it itself', 'The tool stops 40 mm above the workpiece', 'The tool goes 40 mm too deep and crashes', 'The control gives an alarm and stops beforehand'],
          answer: 'The tool goes 40 mm too deep and crashes',
          why: 'The machine thinks the tip is 40 mm higher than it really is. To reach the part, the spindle therefore goes 40 mm too far down. The control does not notice, because it only knows the number. So check the number behind the H.',
        },
        {
          q: 'A programmer describes the shape of the part. The setter types in the radius of the cutter separately, and the machine shifts the path by that much itself (radius compensation). What is handy about that?',
          options: ['It lets the tool cut at a higher feed', 'The program stays right, even if the cutter is a bit thinner', 'It stops the tool from vibrating in the inside corners', 'The control cannot move a path without it'],
          answer: 'The program stays right, even if the cutter is a bit thinner',
          why: 'A cutter that has been reground is a little thinner. The setter then types in the new radius and the machine shifts the path. Without this compensation someone would have to make the whole program again.',
        },
        {
          q: 'A machine crashed. An operator had mistyped the length of a tool: 80 instead of 180 mm. Which measure prevents this best?',
          options: ['Have a second operator check the length that was typed', 'Let the machine move slowly at first after a change', 'Have a device measure the length and send it', 'Teach the operators again how to type in a length'],
          answer: 'Have a device measure the length and send it',
          why: 'With 80 mm the machine thinks the tool is shorter than it is, so it goes too deep. If a device measures and sends the length, nobody types any more and that error cannot arise. A second pair of eyes helps, but also misses something at times.',
        },
        {
          q: 'In the middle of a batch a new tool goes into the machine. If the length that was entered is wrong, it can go down too deep. Which step catches that before the first cut?',
          options: ['A probe looks up the zero point of the part again', 'The first part is measured after the batch', 'A gauge in the machine touches the tip of the tool', 'The machine takes the thickness of the tool into account'],
          answer: 'A gauge in the machine touches the tip of the tool',
          why: 'The gauge feels where the tip really is and puts that number in the table itself. So nobody has to type anything. The zero point and the thickness say nothing about the length, and measuring after the batch is too late.',
        },
      ],
      practice: [
        {
          q: 'A CNC machine has to know where the workpiece lies and how long and how thick the tool is. These codes are for that. What does each code do?',
          kind: 'match',
          pairs: [
            ['G54', 'Say where the zero point of the part lies'],
            ['G43', 'Count in the length of the tool'],
            ['G41', 'Shift the path by the radius, to the left'],
            ['G40', 'Switch that radius shift off again'],
          ],
          why: 'That way the program only has to describe the shape of the part. The setter measures place, length and radius, and the machine shifts by itself. Switch the radius offset off after the contour, or the next move stays shifted.',
        },
        {
          q: 'A milling machine moves blind: it works with what the setter has entered. Which mistakes can make the tool crash into something? Select all that apply.',
          kind: 'all',
          options: ['The length of the tool was typed in wrong', 'The machine uses the length of another tool', 'The lines of the program have short numbers', 'The tool is new and very sharp', 'The machine counts from the wrong starting point'],
          answers: ['The length of the tool was typed in wrong', 'The machine uses the length of another tool', 'The machine counts from the wrong starting point'],
          why: 'If a length or the starting point is wrong, the tool goes to another place than you think, perhaps right through a clamp. Line numbers and sharpness move nothing.',
        },
      ],
      situation: {
        scene: 'At a supplier of machined housings, the plant manager shows you the crash list: seven this year, all on the night shift. He wants to hire a second setter for nights.',
        ask: 'What do you ask before he hires?',
        model: 'What caused each crash: typed lengths, a wrong H number, a wrong work offset, a tool in the wrong place in the magazine? Who set up those jobs, and when were the numbers typed in: during the night, or in the afternoon before? If most are typing errors, a presetter link or a probing cycle removes the cause; a second person only adds a check. Can we sort the seven reports together?',
        rubric: [
          'Asks for the cause of each crash',
          'Separates typing errors from other causes',
          'Weighs removing the typing step against adding a person',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why most crashes come from the offset tables, not from the program.',
      terms: [
        { term: 'Tool length compensation', def: 'G43 with an H number: the control adds the stored tool length to every Z move.' },
        { term: 'Cutter radius compensation', def: 'G41 or G42 with a D number: the control shifts the path sideways by the tool radius.' },
        { term: 'Wear offset', def: 'A small correction on top of the measured tool value, entered when sizes drift.' },
        { term: 'Crash', def: 'The tool or spindle hitting the part, the fixture or the machine.' },
      ],
    },
    {
      id: 'eng.machining.cam',
      gist: 'CAM makes the toolpath and a postprocessor turns it into G-code per machine; simulation catches collisions, but is only as good as its models.',
      film: 'eng.machining.cam',
      figure: 'eng.machining.gcode',
      title: 'CAM, simulation and prove-out',
      pre: [
        {
          q: 'A new part takes 6 hours of CAM programming in the office and 3 hours of careful first running on the machine. Which kind of hour usually costs more per hour?',
          options: ['An hour of CAM: programmers cost more than machines', 'An hour on the machine: it carries the machine rate', 'They cost the same, as both are paid work', 'Neither: programming hours are overhead'],
          answer: 'An hour on the machine: it carries the machine rate',
          why: 'An hour on the machine costs the machine rate plus the setter, and the machine makes nothing else in that hour.',
        },
      ],
      parts: [
        {
          id: 'post',
          title: 'CAM and the post processor',
          teach: [
            'CAM software (computer-aided manufacturing) turns the 3D model into a toolpath: the route of the tool, with feeds and speeds, chosen by the programmer feature by feature. A pocket gets an adaptive roughing path, a hole a drilling cycle, a face a finishing pass.\n\nThen a post-processor translates that toolpath into the G-code dialect of one specific machine and control. Same part, two machines: two posts, two programs. A bad post is a hidden crash risk in every program it writes.',
          ],
          why: [
            'Every control speaks its own dialect of G-code. The CAM path itself is neutral and only the post converts it into the lines that exactly this machine understands.',
          ],
          simpler: [
            'Think of a translator. The same text goes to every country, but each country gets it in its own language. A bad translator makes the same mistake in every translation.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sim',
          title: 'Simulation',
          teach: [
            'Simulation runs the posted G-code on a digital copy of the machine, with the fixture, the holders and the raw part. It shows collisions, cuts into clamps and material left behind, before the real machine sees the program.\n\nIt is only as good as its models: a fixture drawn 10 mm too low gives a clean simulation and a real crash. Ask whether the simulation runs the real G-code after the post, or only the CAM path.',
          ],
          why: [
            'A simulation checks the program against a digital model, not against the real machine. If the model differs from reality, the simulation shows safe while the machine collides.',
          ],
          simpler: [
            'Think of a flight simulator. Pilots practise in a replica cockpit. If the replica does not match the real aircraft, you learn habits that go wrong in the air.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trial',
          title: 'Trial running and release',
          teach: [
            'Prove-out is the first real run of a new program: single block (the machine stops after every line), rapid moves slowed down, sometimes cutting air first. Then first-off approval: the first part fully measured, and the program released as proven. Edits made at the machine must go back into CAM, or the next repeat order starts with the old error.\n\nGood shops track how many hours prove-out takes per new program, and why. That shows whether the bottleneck is the programming or the trust in it.',
          ],
          why: [
            'With a new program nobody is sure that the simulation is right. Running line by line with slow rapids gives time to stop before the tool hits the material.',
          ],
          simpler: [
            'Think of a theatre rehearsal before the premiere. The cast practises scene by scene, calmly, so that mistakes do not happen in front of a full house. Trial running is the rehearsal of the program in the same way.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'manage',
          title: 'What the manager weighs',
          teach: [
            'What a manager weighs. Programming time grows with complexity and with the number of new parts; for small batches it can exceed the machine time. Levers: templates for recurring features, a validated post per machine, full-machine simulation, and a tool library in CAM that matches the real tool rack.\n\nCredible questions: how many hours of prove-out per new program? How many programs are edited at the machine and never fed back? Which machine has a post nobody trusts?',
          ],
          why: [
            'Programming time and trial-running time are costs per new part, and with small series they weigh heavily. Templates and a validated post reuse what already works, so those hours do not come back with every new part.',
          ],
          simpler: [
            'Think of a restaurant that makes basic sauces in advance. Every new dish uses them again, so the cook does not have to think them up and try them out each time.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'toolshop',
          title: 'A job shop',
          example: {
            kind: 'faded',
            text: 'A job shop writes about 150 new programs a year. Today: CAM 4 hours per program (programmer at €70 an hour) and prove-out 2.5 hours on the machine (machine and setter together at €110 an hour). These are the shop’s own figures, stated as assumptions.\n\nProposal: full-machine simulation software at an assumed €20,000 a year including support. The shop expects prove-out to drop to 1 hour, while CAM time rises by 0.25 hours to run the simulation.',
            ask: 'What does it save a year, net of the extra programming time, and is it worth the €20,000?',
            reveal: 'Machine: 1.5 hours × 150 × €110 = €24,750 saved. Programmer: 0.25 × 150 × €70 = €2,625 extra. Net €22,125 a year against €20,000: only €2,125 ahead on hours alone.\n\nSo the case rests on two other things: the crashes it prevents, and the 225 machine hours it frees (1.5 × 150), which only count if there is work for them. Ask for last year’s crash cost before deciding.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The post was fine, the fixture model wasn’t. Simulation said clean, and we hit the clamp on the second operation.”',
      recall: [
        {
          q: 'A setter runs a new program line by line, with slow movements in between. In the simulation it went well. A colleague finds this a waste of time. What is the setter\'s main argument?',
          options: ['This way the machine warms up gently for the batch', 'This way I see how many minutes the program takes per part', 'This way I can measure at once if the first part is to size', 'This way I can stop if a clamp is not where it was drawn'],
          answer: 'This way I can stop if a clamp is not where it was drawn',
          why: 'A simulation is as good as its model. If a clamp is really 10 mm higher than drawn, the simulation is clean and there is still a collision. Line by line there is time to stop. Measuring the first part belongs to it too, but comes afterwards.',
        },
        {
          q: 'A programmer switches to another machine and has to pick a different post-processor in CAM. What does a post-processor do?',
          hint: 'Look at the word post: what comes after the work in CAM, and what does the machine then need?',
          options: ['It measures the first part on the machine', 'It turns the CAM toolpath into G-code for one machine', 'It checks the program for collisions with the fixture', 'It stores the tool lengths of the machine'],
          answer: 'It turns the CAM toolpath into G-code for one machine',
          why: 'CAM works out where the tool must go. But each machine writes its codes a little differently, like dialects of one language. The post-processor turns the path into the dialect of your machine. With the wrong one the machine may do something you did not mean.',
        },
        {
          q: 'The simulation showed no collision, but the machine hit a clamp. What is the most likely cause?',
          options: ['The control made a mistake while reading the program', 'The fixture in the model does not match the real set-up', 'The feed in the program was set too high', 'The simulation ran at a different speed from the machine'],
          answer: 'The fixture in the model does not match the real set-up',
          why: 'The computer sees only what someone has drawn. If a clamp is higher or in another place in reality than in the model, the path seems clear when it is not. So before the start, compare the model with the real table.',
        },
        {
          q: 'A program was made on the computer in CAM software. A setter fixes a mistake at the machine itself. Nobody changes anything in CAM. What happens when the same order comes back?',
          options: ['Nothing, because the control remembers the fix', 'The mistake returns, because the original was not changed', 'The software sees the difference and takes over the fix', 'The simulation finds the mistake before the machine starts'],
          answer: 'The mistake returns, because the original was not changed',
          why: 'The file in CAM is the original, and the mistake is still in there. For a new order the company makes code from it again. So always pass a fix at the machine on to the programmer.',
        },
        {
          q: 'New programs run on trial for hours on a milling machine that is needed day and night. Operators then keep finding errors that were already in the program. Nearly every order is new. Where can most machine time be gained?',
          options: ['On the computer: first running the program on a model', 'With the operators: learning to repair program errors fast', 'In the archive: putting the operators\' corrections back neatly', 'In the planning: moving the trial runs to the night shift'],
          answer: 'On the computer: first running the program on a model',
          why: 'The errors are already in the program, so a simulation of the whole machine finds them while the real one keeps working. Putting corrections back is worth gold when orders return, but that hardly happens here. Moving to the night does not help, because the machine is needed then too.',
        },
        {
          q: 'A workshop mills small batches of ever new parts, mostly with the same kinds of pockets and holes. Programming takes more hours than milling. Programs are already simulated. What lowers the cost per part the most?',
          options: ['Buying faster cutters for pockets and holes', 'A probe that measures the first part itself', 'Making templates for shapes that come back', 'Combining batches into larger orders'],
          answer: 'Making templates for shapes that come back',
          why: 'The money here is in the programming. What has already run well once does not have to be thought out and tested again. Faster cutters pay when milling is the biggest item. Larger orders would spread the hours over more pieces, but here every part is new, so there is nothing to combine.',
        },
      ],
      practice: [
        {
          q: 'A programmer gets the drawing of a new product for the milling machine. A crash on the machine costs an expensive spindle. In what order does he work?',
          kind: 'order',
          items: ['Choose in CAM software which path the cutter follows', 'Let a postprocessor translate that path into code for this machine', 'Simulate the translated code, with the clamps in view', 'Trial run the checked code line by line on the machine'],
          why: 'You simulate only after translating, because then you check the code the machine really gets; something can go wrong in translation too. The trial run comes last. A crash on the screen is free, on the machine it is not. If the clamp is wrong in the model, the simulation misses it.',
        },
        {
          q: 'You often make a program for a CNC machine on the computer, with CAM software. You come across these words there. What does each mean?',
          kind: 'match',
          pairs: [
            ['Tool path', 'The route of the tool from CAM'],
            ['Post processor', 'Translator to a machine’s G-code'],
            ['Simulation', 'Check against a digital model'],
            ['Trial running', 'The first real run, line by line'],
          ],
          why: 'CAM works out one path, but each machine reads its own kind of code, so a translator is needed in between. The simulation finds crashes for free, as long as the model is right. A forgotten clamp only shows up in the trial run.',
        },
      ],
      situation: {
        scene: 'In a meeting with the head of engineering at a machine builder. He wants to hire a third CAM programmer because “programming is our bottleneck”. The planner says new jobs wait for the machines, not for programs.',
        ask: 'What do you ask to find out who is right?',
        model: 'Where do new jobs wait longest: in the CAM queue, or between program ready and first good part? How many hours of prove-out does a new program take on the machine, and how many programs get edited there? If jobs wait in prove-out, a third programmer only adds programs to the same queue; a trusted post and simulation might shorten it. Can we follow five new jobs from order to first good part?',
        rubric: [
          'Asks where new jobs actually wait',
          'Separates CAM time from prove-out time on the machine',
          'Proposes to follow real jobs before choosing',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what happens between a 3D model and the first good part, and where the hours go.',
      terms: [
        { term: 'CAM', def: 'Computer-aided manufacturing: software that turns a 3D model into toolpaths and a CNC program.' },
        { term: 'Toolpath', def: 'The route the tool follows, with feeds and speeds, as planned in CAM.' },
        { term: 'Post-processor', def: 'The translator from CAM toolpath to the G-code of one specific machine and control.' },
        { term: 'Simulation', def: 'Running the program on a digital copy of the machine to find collisions before the real run.' },
        { term: 'Prove-out', def: 'The first careful real run of a new program, up to an approved first part.' },
      ],
    },
    {
      id: 'eng.machining.toolbasics',
      gist: 'A cutting tool must stay hard when hot: carbide cuts at least three to four times faster than HSS but is brittle.',
      figure: 'eng.machining.insert',
      title: 'Cutting tools: materials, inserts and holders',
      pre: [
        {
          q: 'A carbide drill is much more expensive than a drill of tool steel (HSS). Still, most CNC shops work with carbide. What is the main reason?',
          options: ['It takes knocks better, so it breaks less quickly', 'It stays hard when it gets hot, so it cuts much faster', 'It is easier to sharpen on the shop floor', 'It is needed because tool steel is too soft for steel'],
          answer: 'It stays hard when it gets hot, so it cuts much faster',
          why: 'Fast cutting makes heat. HSS then goes soft and blunt, carbide does not. In plain steel a carbide drill may run three to four times as fast. That saves machine time, which costs more than the drill. Carbide takes knocks worse, in fact: it is brittle.',
        },
      ],
      parts: [
        {
          id: 'material',
          title: 'HSS, carbide and coating',
          model: { id: 'eng.machining.toolbasics.material', after: 0 },
          teach: [
            'A cutting tool is a hard, sharp edge that peels a chip off a softer workpiece. The edge gets very hot, so the tool material must stay hard when hot.\n\nHSS (high-speed steel) is a tough tool steel: cheap, easy to grind sharp, used for small drills, taps and special tools. Cemented carbide is tiny grains of tungsten carbide bound with cobalt: much harder, and it stays hard when hot, so it cuts at least three to four times faster. But it is brittle.',
            'Most carbide tools carry a coating: a layer of a few thousandths of a millimetre that resists heat and wear. You see it as a colour: gold, grey-violet, black.\n\nThin coatings (PVD, about 1 to 7 µm) keep the edge sharp and suit milling, where the cut keeps starting and stopping. Thicker ones (CVD, about 5 to 20 µm) resist heat and suit continuous turning of steel.',
          ],
          why: [
            'A cutting edge gets hot, and most steels then go soft. Carbide stays hard in heat and therefore cuts much faster, but the hard grains crack more easily than tough steel.',
            'A coating is a hard, heat-resistant skin around the cutting edge. It holds off the heat and the rubbing of the chip, so the core of the insert does not wear as fast.',
          ],
          simpler: [
            'Think of a glass dish and a frying pan. Glass is hard and withstands heat, but if it falls on the floor, it breaks. Steel is tough and bends. Carbide behaves like the glass.',
            'Think of a raincoat. A thin layer holds off the water, without the coat itself changing. A coating protects the cutting edge against heat and rubbing in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'insert',
          title: 'The insert',
          teach: [
            'Small tools are often made entirely of carbide: solid carbide drills and end mills, reground when dull. For turning and larger milling cutters, shops use inserts: small carbide plates with several cutting edges.\n\nThe insert sits in a tool holder: the steel body that clamps the insert and fits into the turret of a lathe or the spindle of a mill. Edge worn? Turn the insert to the next edge. No regrinding, and the size stays the same.',
          ],
          why: [
            'An insert has multiple cutting edges on one small plate. If an edge is dull, you turn the plate to a fresh edge. That one sits in the same place in the holder, so the size stays the same.',
          ],
          simpler: [
            'Think of an eraser with sharp corners. If a corner is dirty, you turn it to a clean corner and go on. You do not have to sand anything off and it stays the same size.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'code',
          title: 'Reading the ISO code',
          teach: [
            'The box carries an ISO insert code (ISO 1832), for example CNMG 120408. Read it left to right. C: the shape, a diamond with 80° corners. N: no clearance angle under the edge (0°), so both faces can be used. M: the tolerance class. G: a hole for clamping and chip breakers on both faces. 12: the edge length in whole millimetres; here a 12.7 mm inscribed circle (the largest circle that fits inside). 04: the thickness, 4.76 mm. 08: the nose radius, the rounding of the tip, 0.8 mm.',
          ],
          why: [
            'The code is a row of fixed positions. Each letter or digit says something different about the insert in its place, such as shape, thickness and tip, so you can choose the insert without measuring it.',
          ],
          simpler: [
            'Think of a number plate. Each letter and digit stands in a fixed place and tells you something, such as the type of vehicle or the series. If you read the row from left to right, you know what you have.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.code', alt: 'The ISO code CNMG 120408 read letter by letter: shape, clearance angle, tolerance class, clamping hole, length, thickness and nose radius.' },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'group',
          title: 'The material groups',
          teach: [
            'The second line on the box is the grade: the carbide and coating, chosen for a material group (ISO 513). P, blue: steel. M, yellow: stainless steel. K, red: cast iron. N, green: aluminium and other non-ferrous metals. S, brown: heat-resistant alloys and titanium. H, grey: hardened steel.\n\nA P grade in stainless steel works, but badly. A good question at the machine: which material group is this job, and does the grade on the box match?',
          ],
          why: [
            'The grade determines how hard and how tough the carbide is and which coating it has. A grade chosen for steel wears quickly in stainless steel, because that material treats the cutting edge differently.',
          ],
          simpler: [
            'Think of waste bins with colours. Every colour is for another kind of waste, and if you throw glass in the paper bin, it goes wrong. Each colour on the box belongs to another group of material in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.groups', alt: 'The six material groups with their colour: P blue steel, M yellow stainless steel, K red cast iron, N green aluminium, S brown superalloys, H grey hardened steel.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'shaft',
          title: 'Rough-turning a steel shaft',
          example: {
            kind: 'worked',
            text: 'A setter needs an insert for roughing a steel shaft. The box says CNMG 120408 with a P grade. Read it: 80° diamond, usable on both faces, 12.7 mm size, 4.76 mm thick, 0.8 mm nose radius, for steel. The right insert.\n\nThis shape has two usable 80° corners per face, and two faces: 4 edges. Assume €14 per insert (this shop’s price): €3.50 per edge. Each edge lasts 70 parts: €3.50 / 70 = €0.05 of insert per part.\n\nAn HSS tool would be cheaper to buy, but at a quarter of the speed or less each pass takes at least four times as long. At €90 per machine hour, that costs far more than five cents a part.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That’s an M grade, that’s for stainless. Grab the blue box, the P grade, for this shaft.”',
      recall: [
        {
          q: 'A turning tool holds an insert: a small loose cutting plate with several cutting edges. When one edge is blunt, the setter turns the plate to the next edge instead of grinding it. Why?',
          options: ['Regrinding needs a grinding machine next to every lathe', 'Each edge is a fresh cutting edge in the same place, so the size stays', 'Turning the insert saves the setter from reading the tool number', 'A ground insert has a different thickness and fits no holder'],
          answer: 'Each edge is a fresh cutting edge in the same place, so the size stays',
          why: 'The new cutting edge sits in the same place as the old one. So the machine can simply go on with the same size. If you grind the plate, it gets smaller and you have to set the machine again.',
        },
        {
          q: 'A box of inserts says CNMG 120408. The 12 is the length of the cutting edge in millimetres and the 04 is about the thickness. What does the 08 tell you?',
          options: ['The width of the holder: 8 mm', 'The rounding of the tip: 0.8 mm', 'The number of cutting edges: 8', 'The kind of carbide: number 8'],
          answer: 'The rounding of the tip: 0.8 mm',
          why: 'The rounding is given in tenths of a millimetre: 08 is 0.8 mm. A smaller one, such as 04, fits into a sharp corner. A larger one is stronger and gives a smoother surface, so the number helps you choose.',
        },
        {
          q: 'Three boxes of inserts have the same size and shape. One says P with blue, the second M with yellow and the third K with red. What is the difference?',
          options: ['Which metal they are for', 'Which holder they fit into', 'How often you can turn them', 'How thick the inserts are'],
          answer: 'Which metal they are for',
          why: 'P with blue is for ordinary steel, M with yellow for stainless steel and K with red for cast iron. Each metal loads the cutting edge differently. Take the wrong box and the insert does cut, but it wears much faster. So first check which metal you have.',
        },
        {
          q: 'HSS is tool steel. Carbide is harder and can cut faster. Yet small drills and taps (tools for screw threads) are still often made of HSS. Why?',
          hint: 'Think of what happens to a very thin drill held slightly askew. Why is the hardest choice then not automatically the best?',
          options: ['They hold their hardness better when hot', 'They are tough and cheap, so they snap less', 'They wear much more slowly than carbide', 'They fit a drill chuck, which carbide cannot'],
          answer: 'They are tough and cheap, so they snap less',
          why: 'A thin tool bends and takes knocks, especially in tapping. HSS then gives a little. Carbide is harder but brittle: it snaps at once, and the piece stays in the hole. For bigger holes in a batch carbide does win, because it drills much faster.',
        },
        {
          q: 'A setter is turning a batch in stainless steel. He uses cutting inserts of group P, which are meant for ordinary steel. They do cut. What does he notice after a while?',
          options: ['Nothing special: carbide is carbide', 'The stainless steel starts to rust later on', 'The inserts come loose in the holder', 'The inserts go blunt much sooner than usual'],
          answer: 'The inserts go blunt much sooner than usual',
          why: 'A P insert is made for ordinary steel. In stainless steel it wears fast, so the setter has to stop more often to change it. Carbide comes in grades, and each grade suits a group of materials. For stainless steel that is group M, with yellow on the box.',
        },
      ],
      practice: [
        {
          q: 'Cutting tools are made of different materials and parts. HSS is a kind of steel, carbide a much harder material. What belongs to each?',
          kind: 'match',
          pairs: [
            ['HSS', 'Tough and cheap, for small drills and taps'],
            ['Carbide', 'Stays hard in heat, but is brittle'],
            ['Coating', 'Protects the cutting edge against heat and wear'],
            ['Tool holder', 'Steel body that clamps the insert'],
          ],
          why: 'Hard and tough seldom go together. Carbide can take heat, but breaks sooner at a knock. HSS is tougher and loses its hardness in heat. A coating and a firm holder help the insert, but do no cutting themselves.',
        },
        {
          q: 'An insert, the replaceable cutting tip of a tool, has the code CNMG 120408. What can you read from it? Select all that apply.',
          kind: 'all',
          options: ['The shape of the insert', 'The thickness of the insert', 'The speed at which it runs', 'The price of the insert', 'The corner radius of the tip'],
          answers: ['The shape of the insert', 'The thickness of the insert', 'The corner radius of the tip'],
          why: 'The letters start with the shape, and the digits give the sizes: length of the cutting edge, thickness and rounding of the tip. That tells you whether the insert fits the holder. Price and speed depend on the supplier and the job.',
        },
      ],
      situation: {
        scene: 'On a gemba walk in a turning department, you see three different insert boxes for the same job at one machine. The setter says each shift uses “whatever is in the cabinet”.',
        ask: 'What do you ask?',
        model: 'Which insert and grade does the tool sheet for this job specify? How do the three boxes differ: grade, chip breaker, nose radius? Do tool life or scrap differ per shift? If the tool sheet is clear and the cabinet only holds the specified inserts, every shift runs the job the same way, and we can compare results fairly.',
        rubric: [
          'Asks what the tool sheet specifies',
          'Asks how the three boxes differ',
          'Links the insert choice per shift to differences in results',
        ],
      },
      sayIt: 'Explain to a new buyer in 60 seconds what the code on an insert box means and why the grade matters.',
      terms: [
        { term: 'HSS', def: 'High-speed steel: a tough, cheap tool steel for drills, taps and special tools.' },
        { term: 'Cemented carbide', def: 'Grains of tungsten carbide bound with cobalt: very hard and heat resistant, but brittle.' },
        { term: 'Coating', def: 'A layer of a few µm on a tool that resists heat and wear.' },
        { term: 'Tool holder', def: 'The steel body that clamps the insert and fits into the turret or spindle.' },
        { term: 'ISO insert code', def: 'The letters and digits on an insert box (ISO 1832): shape, clearance, tolerance, type, size, thickness, nose radius.' },
        { term: 'Material group', def: 'ISO 513 groups P, M, K, N, S, H, each with a colour, that match a grade to a work material.' },
      ],
    },
    {
      id: 'eng.machining.tools',
      gist: 'Wear shows in, among others, size drift and spindle load; set a tool life per edge: too late costs scrap, too early wastes cheap edges.',
      film: 'eng.machining.tools',
      figure: 'eng.machining.insert',
      title: 'Tool wear, tool life and coolant',
      pre: [
        {
          q: 'A CNC machine makes an ordinary part. Meanwhile cutting tools wear and time on the machine goes by. What costs more per part?',
          options: ['The cutting tools, by far', 'Machine time, by far', 'About equal', 'The coolant'],
          answer: 'Machine time, by far',
          why: 'A cutting edge costs a few euros and often makes dozens of parts. An hour on the machine soon costs tens of euros. Tools are often around 3% of the part cost. So a dearer edge that works faster often pays.',
        },
      ],
      parts: [
        {
          id: 'wear',
          title: 'Wear types and signs',
          teach: [
            'Tools wear in different ways. Flank wear: the cutting edge itself rubs away, seen as a dull band along the edge. Crater wear: a hollow forms on top, where the hot chip slides over.\n\nChipping: small pieces break out of the edge. Built-up edge: workpiece material welds onto the edge, common in aluminium and soft steel. Each type points to a different cause: speed, heat, vibration or stickiness.',
            'Wear grows slowly, then fast. A worn tool shows as sizes drifting, a worse surface, burrs (sharp ridges on the edges) and rising spindle load, meaning the motor works harder; the control shows it as a percentage.\n\nYou often hear it first: the cut sounds harsher or starts to squeal. Then the tool breaks, which can scrap the part and damage the machine.',
          ],
          why: [
            'Each form of wear comes from something different: rubbing gives a dull land, the hot chip a crater, vibration chipping and sticking material a built-up edge. So the shape points to the cause.',
            'A dull cutting edge has to push harder to cut. So the load rises, the size drifts and the surface gets rougher, which you notice before the tool breaks.',
          ],
          simpler: [
            'Think of the soles of a pair of shoes. The edge wears dull, the middle gets a dip and sometimes a piece chips off. Where and how you walk decides how the sole wears.',
            'Think of a bar of soap. It slowly gets smaller and then seems to be gone suddenly. A tool also wears slowly and then quickly, so you watch for signals before it is finished.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'life',
          title: 'Setting the tool life',
          teach: [
            'Tool life is set in minutes of cutting or in parts per edge, for example 15 minutes or 120 parts. The control counts it. At the limit it calls a sister tool, an identical spare in the magazine (the machine’s tool store), or stops for a change.\n\nToo late means scrap; too early wastes edges, but edges are cheap. An insert with 4 edges costing €12 is €3 per edge.',
          ],
          why: [
            'The control counts cutting minutes or parts and steps in at the limit, before wear ruins the size or the tool. Changing a cheap cutting edge costs less than a rejected part.',
          ],
          simpler: [
            'Think of a torch with batteries. You replace them in good time, not only when the light goes out in the dark. Replacing a cheap battery is easier than standing on a dark path.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coolant',
          title: 'Coolant',
          teach: [
            'Coolant cools, lubricates and flushes chips away. Most shops use emulsion: oil mixed into water, usually 5 to 8% oil. It is checked with a refractometer, a small hand-held meter that reads the oil share from a drop.\n\nToo lean: rust, poor tool life, bacteria; after a weekend standstill the tank can stink of rotten eggs. Too rich: foam and skin problems. High-pressure coolant, around 70 bar (70 times normal air pressure), pumped through the tool, breaks up chips in deep holes.',
          ],
          why: [
            'Coolant cools and lubricates the cutting edge and washes chips away, but only if the emulsion has the right strength. Too little oil lubricates and protects against rust too little, too much gives foam.',
          ],
          simpler: [
            'Think of a garden hose that you use to clean a patio. The water washes the dirt away and cools the stones. If there is too little force, the dirt stays. Coolant works like that for the chips.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mgmt',
          title: 'Tool management',
          teach: [
            'Tool management drives uptime, the time a machine can actually cut. Presetting means measuring each tool’s length and radius on a separate device before it goes into the machine, so the machine doesn’t stand still while the setter measures. Kitting means collecting all tools for the next job in advance.\n\nOperators and engineers argue about stretching tool life. A good question: how was the tool-life limit set, and how often does a tool break before reaching it?',
          ],
          why: [
            'Time in which the machine measures or waits for tools is time in which it does not cut. Everything that can be done outside the machine, such as presetting and kitting, keeps the spindle running.',
          ],
          simpler: [
            'Think of an operating theatre. The instruments are already laid out on the tray before the operation starts, so the surgeon does not have to wait. Presetting and kitting keep the machine busy in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'insertlife',
          title: 'Stretching inserts',
          example: {
            kind: 'worked',
            text: 'An insert costs €12 and has 4 edges: €3 per edge. Each edge does 80 parts: €0.0375 of insert per part. Stretching it to 100 parts saves €0.0075 per part, €7.50 per 1,000 parts.\n\nBut a stretched edge breaks about once every 1,000 parts. Each break scraps a part worth €45 and stops the machine 30 minutes at €90 an hour: another €45. Saving €7.50 risks €90. Changing at 80 is cheaper.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Stop stretching the inserts. We save seven fifty on carbide per thousand parts and lose ninety euros every time one snaps.”',
      recall: [
        {
          q: 'A CNC machine counts how many minutes a tool has been cutting. The workshop has set a limit. What does the machine do when that limit is reached?',
          options: ['Cut on until the size of a part is no longer right', 'Take a spare tool or stop for a change', 'Correct the size for the wear and then carry on', 'Go on cutting more slowly with the same tool'],
          answer: 'Take a spare tool or stop for a change',
          why: 'The limit is set on purpose a little before the moment the edge usually gives out. So you change in time, and not only when a part is scrapped or a tool has broken. Correcting the size or cutting more slowly does not make a worn edge sharp. If a spare tool is ready, the machine simply runs on.',
        },
        {
          q: 'A milling machine has run the same program with the same cutter for hours. What tells you the cutter is getting dull?',
          options: ['The motor has to work harder and the sizes drift', 'The motor has to work less hard at the same cut', 'The program takes longer than at the start', 'Chips that become shinier'],
          answer: 'The motor has to work harder and the sizes drift',
          why: 'A dull edge needs more force, so the spindle load rises: that is how hard the motor has to work. It also cuts slightly differently as it wears, so the sizes drift. The program takes just as long, because it fixes how fast the cutter moves.',
        },
        {
          q: 'Many companies measure the length and radius of tools beforehand on a separate device (presetting). Why?',
          options: ['It makes the tools wear more slowly in the cut', 'The machine keeps cutting while tools are measured', 'Customers require tools to be measured outside the machine', 'It replaces the first-off check on the first part'],
          answer: 'The machine keeps cutting while tools are measured',
          why: 'If you measure a tool in the machine, the machine stands still meanwhile, and that is expensive time. On a separate device someone measures it while the machine works on the previous order. It does not make the tool wear less.',
        },
        {
          q: 'The emulsion concentration (share of oil in the water) has dropped to 2%, against a target of 5 to 8%. What do you expect?',
          options: ['Better surface finish', 'More foam', 'Nothing, concentration doesn’t matter', 'Rust and shorter tool life'],
          answer: 'Rust and shorter tool life',
          why: 'The oil in the water lubricates the cut and protects the metal against rust. With too little oil the edge gets hotter and the machine rusts. So measure the concentration regularly: water evaporates or gets topped up, and then it changes.',
        },
        {
          q: 'An operator says the tool-life limit is too low, because the inserts still look fine at the limit. Which question helps most?',
          options: ['How was the limit set, and how often do edges break first?', 'Which insert brand do other shops use?', 'Can the operator skip the counter on busy days?', 'Is the coolant tank big enough for a longer tool life on this job?'],
          answer: 'How was the limit set, and how often do edges break first?',
          why: 'A limit balances wasted edge life against the risk of a breakage. Knowing how it was set, and how often an edge breaks first, shows whether it can move.',
        },
      ],
      practice: [
        {
          q: 'You look at a used cutting edge under a magnifying glass. There are four kinds of wear. What does each look like?',
          kind: 'match',
          pairs: [
            ['Flank wear', 'A dull land along the side'],
            ['Crater wear', 'A dip on top'],
            ['Chipping', 'Pieces break out of the edge'],
            ['Built-up edge', 'Workpiece material welds on'],
          ],
          why: 'The wear shows you what to change. An even dull strip is normal. A crater points to too much heat: go slower. Chipping points to knocks or vibration: clamp more rigidly. Material welded on points to cutting too slowly.',
        },
        {
          q: 'A milling machine stands still for a long time at each order, because the setter is still looking for his tools and measuring them. In what order does he work, so that the machine waits as briefly as possible?',
          kind: 'order',
          items: ['Collect the tools for the order', 'Measure length and radius on the presetter', 'Load the tools with their sizes into the magazine', 'Start the order'],
          why: 'Collecting and measuring happen outside the machine, then you load everything, and only then does the order start, so the spindle does not have to wait.',
        },
      ],
      situation: {
        scene: 'You’re at a machining client. The night shift has three drill breakages a week on one operation. The shift supervisor wants to switch to a cheaper drill supplier, “since they keep breaking anyway”.',
        ask: 'What do you ask?',
        model: 'Is there a tool-life counter on that drill, and what is it set to? What’s the coolant concentration on that machine, and does the coolant reach the drill tip? And is it only nights? If so, what’s different on nights: material batch, tool changes, who sets it up? A cheaper drill in the same conditions will probably break more often.',
        rubric: [
          'Asks about the tool-life setting',
          'Asks about coolant concentration and delivery',
          'Asks what is different on the night shift',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest cutting tool rarely gives the cheapest part.',
      terms: [
        { term: 'Flank wear', def: 'Wear along the cutting edge, seen as a dull band; the main measure of a worn tool.' },
        { term: 'Built-up edge', def: 'Workpiece material welded onto the cutting edge, spoiling size and surface.' },
        { term: 'Spindle load', def: 'How hard the spindle motor works, shown as a percentage on the control.' },
        { term: 'Sister tool', def: 'An identical spare tool in the magazine that takes over at end of life.' },
        { term: 'Emulsion', def: 'Coolant of oil mixed into water, usually 5 to 8% oil.' },
        { term: 'Presetting', def: 'Measuring tool length and radius outside the machine.' },
      ],
    },
    {
      id: 'eng.machining.toollife',
      gist: 'The Taylor equation shows how fast tool life falls with speed: at n = 0.25, 25% more speed leaves less than half the life.',
      figure: 'eng.machining.insert',
      title: 'Tool life: Taylor, wear limits and tool management',
      pre: [
        {
          lintOk: '"Down by 25 %, in step" is the linear intuition that the Taylor lesson is meant to correct.', q: 'With carbide, cutting 10% faster already costs about a third of the time a cutting edge lasts. A company starts cutting 25% faster. What happens to that time, roughly?',
          options: ['It gets about a quarter shorter', 'It gets about a tenth shorter', 'It gets more than half shorter', 'It gets about a quarter longer'],
          answer: 'It gets more than half shorter',
          why: 'Each step of 10% takes another third off what is left. After two steps less than half remains, and 25% is a little more still. Taylor’s formula gives about 59% shorter here. So a little faster means much more wear.',
        },
      ],
      parts: [
        {
          id: 'taylor',
          model: { id: 'eng.machining.toollife.taylor', after: 0 },
          title: 'The Taylor equation',
          teach: [
            'In 1907 F.W. Taylor published how tool life depends on cutting speed. The Taylor equation: V × Tⁿ = C. V is the cutting speed in m/min, T the tool life in minutes of cutting, n and C are constants for one tool and work material.\n\nThe Taylor exponent n is small: textbooks give about 0.1 to 0.2 for HSS and about 0.2 to 0.5 for carbide. The smaller n, the harder tool life reacts to speed.',
          ],
          why: [
            'The tool life goes with a power of the speed, not along a straight line. If the exponent is small, that power is large, so a small step in speed gives a big change in tool life.',
          ],
          simpler: [
            'Think of a campfire. If you blow a little harder, the wood burns up much faster. The heat rises quickly, so the burning time drops sharply. A cutting edge reacts to speed in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'speed',
          title: 'Faster or slower',
          teach: [
            'Rewritten: T2 = T1 × (V1 / V2) to the power 1/n. With n = 0.25 that power is 4. Raise the speed 25 %, from 200 to 250 m/min: T2 = T1 × 0.8⁴ = 0.41 × T1. More than half the tool life gone for 25 % more speed.\n\nIt works the other way too: slow down 20 % and tool life more than doubles. That is why operators who “turn it down a bit” see tools last much longer, while the cycle time creeps up.',
          ],
          why: [
            'A higher speed makes the cutting edge hotter and the heat speeds up the wear more than in proportion. Conversely a little slower gives a lot of tool life, for a small rise in cycle time.',
          ],
          simpler: [
            'Think of a runner. A little slower and they last much longer. If they run at top speed, they are soon out of breath. The cutting edge behaves in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.speed', alt: 'What a change of speed does to tool life: 25 % faster gives 0.41 times the tool life, 20 % slower gives more than double.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'end',
          title: 'When is the tool finished?',
          teach: [
            'When is a tool worn out? Laboratory tests use a wear criterion: usually a flank wear band (VB) of 0.3 mm on average, or 0.6 mm at the worst spot (ISO 3685, the standard tool-life test). On the floor the real criterion is the part: size, surface or burrs going out of spec.\n\nSo the engineer sets tool life per operation from data: the parts per edge at which quality starts to slip, minus a safety margin.',
          ],
          why: [
            'In a test a tool is finished when the wear reaches an agreed value. In production it is finished when the part goes outside the specification, so the limit comes from data of the real job.',
          ],
          simpler: [
            'Think of a toothbrush. You replace it when the bristles are bent and no longer clean well, not only when it is broken. The result decides when it is finished.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mgmt',
          title: 'Tool management',
          teach: [
            'Tool management turns that into routine: a counter per tool in the control, a sister tool (an identical spare in the magazine) that takes over when the counter runs out, and tool monitoring that watches the spindle load and stops the machine when a tool breaks.\n\nUnmanned shifts depend on it. Ask: how was each tool-life limit set, how often does a tool fail before its limit, and is there a sister tool for every tool that runs out during the night?',
          ],
          why: [
            'A counter, a sister tool and monitoring take the decision out of the operator’s hands. So a machine keeps running even if nobody is watching, and stops if a tool breaks.',
          ],
          simpler: [
            'Think of a football team with a bench. The coach swaps a tired player in good time, and a substitute takes over straight away, so the game does not stop.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.management', alt: 'Tool management in three steps: a counter per tool, a sister tool that takes over and tool monitoring that stops the machine at a break.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'turning',
          title: 'A turning operation',
          example: {
            kind: 'faded',
            text: 'A turning operation runs at 200 m/min with a carbide insert. Tool life is 15 minutes of cutting per edge and each part needs 0.5 minutes of cutting, so one edge makes 30 parts. The supplier’s data gives n = 0.25.\n\nThe planner wants shorter cycles and proposes 220 m/min, 10 % faster. At that speed the tool life falls to about 10 minutes and the cutting time per part to about 0.45 minutes: about 22 parts per edge.',
            ask: 'Does the 10 % extra speed pay off? What do you compare before deciding?',
            reveal: 'Each part is about 10 % faster, but one edge makes about a quarter fewer parts, so you change edges more often. It only pays if the saved machine time is worth more than the extra edges and the extra stops. Compare edge cost and change time with machine time: the next level works that out.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You went from two hundred to two-twenty and wonder why the edges last a third shorter? That’s Taylor, not the supplier.”',
      recall: [
        {
          q: 'An operator lets the metal pass the cutting edge a little more slowly. What happens to how long the edge lasts (tool life) and to the time per part (cycle time)?',
          options: ['Tool life rises slightly, cycle time rises sharply', 'Tool life and cycle time hardly change', 'Tool life rises sharply, cycle time rises slightly', 'Tool life drops, cycle time drops too'],
          answer: 'Tool life rises sharply, cycle time rises slightly',
          why: 'Cutting more slowly gives less heat, and it is heat that wears the edge. If you go 10% slower with carbide, the edge already lasts about one and a half times as long. The cutting itself then takes just about 11% longer.',
        },
        {
          q: 'A number n says how a cutting edge reacts to speed. If you cut twice as fast, you lose three quarters of the tool life at n = 0.5, and over 90% at n = 0.25. Your insert has an even smaller n. What do you notice?',
          options: ['The edge wears equally fast, at any speed', 'The edge wears much faster at a bit more speed', 'The edge wears more slowly at a bit more speed', 'The edge is too hard for the material'],
          answer: 'The edge wears much faster at a bit more speed',
          why: 'The smaller n is, the harder tool life drops with a little more speed. So with such an insert you keep to the stated speed. The n comes from Taylor’s formula. He had more talents: in 1881 he and Clarence Clark won the first US tennis doubles championship.',
        },
        {
          q: 'A lab compares how long turning inserts last. It keeps looking at the cutting edge under a microscope and wants to stop before the insert breaks. Which moment often counts as the end?',
          options: ['When a piece of the insert breaks off', 'When the worn strip is about 0.3 mm wide', 'When cutting takes twice as much force', 'When the cutting loads the motor too heavily'],
          answer: 'When the worn strip is about 0.3 mm wide',
          why: 'The worn strip (flank wear) grows gradually, so you can measure it at the same point for each insert. Breakage is chance and gives no fair comparison. The 0.3 mm comes from the standard ISO 3685.',
        },
        {
          q: 'At night a machine runs without people. At 2 a.m. a cutting edge reaches the end of its set time. How do you prevent the machine from stopping then?',
          options: ['A higher feed so the batch is finished before 2 a.m.', 'With a second, identical tool that takes over then', 'A lower spindle speed for the tools in the program', 'A longer program that cuts the same part twice'],
          answer: 'With a second, identical tool that takes over then',
          why: 'The machine counts how long a tool cuts. When the time is up, it takes the spare from the magazine itself. That is called a sister tool. A higher pace makes the edge run out sooner instead.',
        },
        {
          q: 'A planner wants a lathe to finish sooner and makes the shaft turn faster. What does that mean for changing the cutting edges?',
          options: ['You change less often, because a part is done sooner', 'Nothing changes, because speed has no influence on wear', 'The edges last longer, because they cut for less time per part', 'You change more often, and whether it pays depends on the cost'],
          answer: 'You change more often, and whether it pays depends on the cost',
          why: 'A cutting edge that cuts faster gets hotter and is blunt much sooner. So you gain time per part, but stop more often to change and use more edges. Work that out before you raise the speed.',
        },
      ],
      practice: [
        {
          q: 'You turn the same shaft, but let the metal move past the cutting edge faster. What happens? Select all that apply.',
          kind: 'all',
          options: ['The cutting time per part becomes shorter', 'The cutting edge lasts longer', 'The cutting edge lasts much shorter', 'The size of the shaft gets smaller by itself', 'The cutting edge stays just as cool'],
          answers: ['The cutting time per part becomes shorter', 'The cutting edge lasts much shorter'],
          why: 'The tool is done sooner, so you win time per part. But the edge gets hotter and wears much faster, so you change it more often. Whether faster pays depends on what a change costs. The size of the shaft you set separately.',
        },
        {
          q: 'A workshop keeps watch on how long tools last. What is the job of each?',
          kind: 'match',
          pairs: [
            ['Counter', 'Keeps track of the cutting minutes or parts of a tool'],
            ['Sister tool', 'Takes over when the counter runs out'],
            ['Tool monitoring', 'Stops the machine at a breakage'],
            ['Wear criterion', 'The limit at which a tool is finished'],
          ],
          why: 'First you choose when a tool is worn out, and you turn that into a number of minutes or parts. The counter keeps track and calls up the spare tool. If it breaks sooner anyway, the monitoring steps in.',
        },
      ],
      situation: {
        scene: 'At a supplier of turned parts, the plant manager wants to run 15 % faster on all lathes to win capacity. The tooling engineer warns that “the insert bill will go through the roof”.',
        ask: 'What do you ask to put numbers on both sides?',
        model: 'What are the current tool life and parts per edge on the main jobs, and do we know the Taylor exponent for these grades from the supplier? At n = 0.25, 15 % faster cuts tool life by about 40 %. How often do we change edges then, and does someone have to be there for it? Can we try it on one job for a week and count parts per edge and scrap?',
        rubric: [
          'Asks for current tool life and parts per edge',
          'Uses the Taylor relation to estimate the effect',
          'Proposes a short trial with counted results',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds why a little more cutting speed costs a lot of tool life.',
      terms: [
        { term: 'Taylor equation', def: 'V × Tⁿ = C: the link between cutting speed and tool life.' },
        { term: 'Taylor exponent', def: 'The constant n in the Taylor equation; small n means tool life reacts strongly to speed.' },
        { term: 'Wear criterion', def: 'The agreed amount of wear at which a tool counts as worn out, such as VB 0.3 mm.' },
        { term: 'Tool monitoring', def: 'The control watches spindle load and stops the machine when a tool breaks or wears out.' },
      ],
    },
    {
      id: 'eng.machining.toolcost',
      gist: 'Cutting cost per part is machine time, tool changes and tool cost; faster cutting shrinks only machine time, so the total has a minimum.',
      figure: 'eng.machining.insert',
      title: 'Tool cost per part: the economic cutting speed',
      pre: [
        {
          lintOk: '"3 % is too small to bother about" is exactly the reasoning the question puts to the test.', q: 'Cutting tools are about 3 percent of a milled part\'s cost price. A new cutting edge costs twice as much, but in a trial it mills a quarter faster and lasts for as many pieces. What do you advise?',
          options: ['Do not switch, because the tool cost per piece doubles', 'Switch, because machine time per piece is a bigger item', 'Switch, because on such a small share it is not noticed', 'Do not switch, because expensive tools should run slower'],
          answer: 'Switch, because machine time per piece is a bigger item',
          why: 'The cutting edge is cheap, but it decides how long the expensive machine is busy. There is more to gain there than the edge costs extra. Expensive tools are often run more gently to make them last, but here they last as long. “It is not noticed” is no reason to buy something.',
        },
      ],
      parts: [
        {
          id: 'pieces',
          title: 'The three cost parts',
          teach: [
            'The cost per part from cutting has three pieces. Machine time: cutting time × the machine hour rate (cost engineering explains where that rate comes from). Tool changes: the time to change an edge, shared over the parts per edge. Tool cost: the price of an edge, shared the same way.\n\nFaster cutting shrinks the first piece and grows the other two, because tool life falls fast (Taylor). In between lies the lowest total: the economic cutting speed.',
          ],
          why: [
            'Faster cutting reduces only the machine time. Because of the higher heat the cutting edge is used up sooner, so changes and tooling get bigger. So the lowest total lies somewhere in the middle.',
          ],
          simpler: [
            'Think of a pupil studying for a test. Reading faster saves time, but less sticks and then you have to reread more often. The best way is somewhere in the middle.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.pieces', alt: 'The three pieces of the cost per part: machine time shrinks with faster cutting, tool changes and tool cost grow.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          model: { id: 'eng.machining.toolcost.levers', after: 1 },
          title: 'Two levers',
          teach: [
            'The textbook result gives the economic tool life: T = (1/n − 1) × (change time + edge cost / machine cost per minute). With n = 0.25 the first factor is 3.\n\nExample: changing an edge takes 1 minute, an edge costs €3, the machine costs €90 an hour, so €1.50 a minute. €3 / €1.50 = 2 minutes. T = 3 × (1 + 2) = 9 minutes. Set the speed so that an edge lasts about 9 minutes of cutting.',
            'Two levers follow. A shorter change time, with a sister tool or a quick-change holder, makes the economic tool life shorter, so you may cut faster. An expensive tool, such as a €60 solid carbide end mill, makes it longer, so you run it slower and gentler.\n\nThe cost curve is flat near its bottom: a little off the optimum usually costs little. Far off, slow out of habit or fast out of hope, costs real money.',
          ],
          why: [
            'The tool life has to earn back the whole cost of a change: the time the machine stands still plus the price of the cutting edge. If changing gets cheaper, a shorter tool life and so more speed pays off.',
            'An expensive tool makes each cutting edge more costly to throw away. So it pays to let it run calmly, so that it lasts longer. The cost curve is flat around the minimum, so small deviations cost little.',
          ],
          simpler: [
            'Think of a light bulb. If changing a bulb is quick, you prefer to replace it early. If it takes a lot of effort, you let it burn as long as possible.',
            'Think of an expensive vase and a cheap mug. You put the vase in a safe place and handle it carefully; you throw the mug in the sink. Expensive tooling runs more calmly in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.levers', alt: 'Two levers on the economic tool life: a shorter change time lets you cut faster, an expensive tool means running slower and gentler.' },
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'std',
          title: 'Standardisation',
          teach: [
            'The bigger money is often in tool standardisation: fewer different inserts and holders, the same tool for the same feature on every machine. That means fewer items in stock, bigger purchase volumes, fewer tool changes between jobs, and proven cutting data that every setter knows.\n\nCredible questions: how many insert types do we stock, and how many do we need? Who sets the cutting data, and from what? Do we buy tools per piece or pay per part machined?',
          ],
          why: [
            'With fewer different items you buy more of each and hold less stock. Everyone then knows the same tools and cutting data, so fewer changes and errors are made at a new order.',
          ],
          simpler: [
            'Think of a kitchen with a single kind of cutlery. It is easy to buy more, the drawer is tidy and nobody has to look for which small spoon goes with which.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sister',
          title: 'A sister tool',
          example: {
            kind: 'faded',
            text: 'The insert from the tool-life lesson cuts at 200 m/min and lasts 15 minutes per edge. Changing an edge takes the operator 2 minutes, an edge costs €4, and the machine costs €90 an hour. These are the shop’s figures, stated as assumptions.\n\nWorked out with the economic-life formula, the cheapest tool life is about 14 minutes, at about 204 m/min, so today’s speed is about right. With a sister tool the stop for a change drops to about 0.3 minutes: the cheapest tool life becomes about 9 minutes, at about 228 m/min.',
            ask: 'Why does a sister tool move the cheapest cutting speed up, and what does that tell you about when to run faster?',
            reveal: 'A change now costs almost no machine time, so using an edge up sooner is cheap. A shorter tool life then pays, and the lowest total cost sits at a higher speed. Faster only becomes cheaper once changing is cheap.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t chase the cheapest insert, chase the cheapest part. If a change takes two minutes, run slower; fix the change and you can run faster.”',
      recall: [
        {
          q: 'A workshop lets a lathe cut faster and faster. At first the parts get cheaper, but beyond a certain speed they get more expensive again. How come?',
          options: ['The machine then runs into its own maximum speed', 'A part is then too hot to measure properly', 'You gain machine time, but wear out more edges', 'The coolant in the tank is then used up faster'],
          answer: 'You gain machine time, but wear out more edges',
          why: 'Faster cutting saves time on the machine. But the edge is blunt sooner, so you buy more of them and stop more often to change. At first the time saved wins, later those costs win. In between lies the cheapest speed.',
        },
        {
          q: 'A shop cuts at the cheapest speed. Then changing a worn cutting edge becomes much shorter: 1 minute instead of 5. What should it do with the cutting speed now?',
          options: ['Keep it the same, because the edge wears just as fast', 'Raise it, because swapping more often now costs much less', 'Lower it, because then the edge needs even fewer changes', 'Raise it, because a new edge now stays sharp for longer'],
          answer: 'Raise it, because swapping more often now costs much less',
          why: 'Cutting faster saves machine time, but the edge wears faster. During a change the expensive machine stands still. If that takes less time, changing more often hurts less and the cheapest speed, the economic cutting speed, is higher. The wear itself does not change.',
        },
        {
          q: 'An expensive carbide cutter replaces a cheap one. The economic tool life is how long you should best use an edge for the lowest cost. What happens to it?',
          options: ['It gets longer, so you run it slower', 'It gets shorter, so you run it faster', 'It stays the same, since price does not matter', 'It no longer matters, since the tool is now so good'],
          answer: 'It gets longer, so you run it slower',
          why: 'A costly edge is only worth its price if it cuts for longer, so the cheapest tool life gets longer.',
        },
        {
          q: 'In a workshop each machine has its own kinds of tools. The cutting speeds are already well chosen everywhere. From now on all machines use the same kinds as much as possible. What does that mainly bring?',
          hint: 'Picture the tool cabinet once everyone uses the same choice. What is different for whoever prepares the next job?',
          options: ['Cutting edges that last longer at the same speed', 'Less stock and less changing between two orders', 'Higher cutting speeds with the same wear', 'Tools that cut more accurately within tolerance'],
          answer: 'Less stock and less changing between two orders',
          why: 'With fewer kinds you have less to store, and tools can stay in the machine between two orders. A cutting edge does not get stronger from it: speed and tool life were already well chosen. That would be different if some machines were now working with badly chosen tools.',
        },
        {
          q: 'At 200 metres per minute the total cost per piece is lowest: machine time, changes and cutting edges together. To be safe, the planner chooses 190. What happens to the total cost per piece?',
          options: ['It stays nearly the same, because the curve is flat near the lowest point', 'It rises by about 5 percent, because the machine cuts that much slower', 'It rises sharply, because tool life reacts strongly to the speed', 'It falls slightly, because the cutting edges now last longer'],
          answer: 'It stays nearly the same, because the curve is flat near the lowest point',
          why: 'There are two effects at once: the machine is busy a little longer, but you wear out fewer cutting edges. Close to the lowest point they nearly cancel out. You cannot get below the lowest point, so it cannot fall. Running far too slowly does cost real money.',
        },
      ],
      practice: [
        {
          q: 'You make a machine cut faster. What then happens to each part of the cost per piece?',
          kind: 'match',
          pairs: [
            ['Machine time per part', 'Gets smaller with faster cutting'],
            ['Change cost per part', 'Gets bigger, because changes happen more often'],
            ['Tool cost per part', 'Gets bigger, because cutting edges are used up faster'],
            ['The total', 'Has a lowest point in between'],
          ],
          why: 'The cutting takes less time, but the edge wears faster. So you pay for more edges and more standstill to change them. Add it all up and the total first falls and then rises. Somewhere in between lies the cheapest speed.',
        },
        {
          q: 'A turning shop wants to run faster. The cutting edges then go blunt sooner, so they need changing more often. What makes those extra changes cost little? Select all that apply.',
          kind: 'all',
          options: ['A holder you can swap in seconds', 'More expensive cutting edges, so that you use them sparingly', 'A spare tool that is already waiting in the machine', 'A bigger stock of cutting edges in the warehouse', 'Having the machine set up again after a change'],
          answers: ['A holder you can swap in seconds', 'A spare tool that is already waiting in the machine'],
          why: 'Changing more often mostly costs time in which the machine stands still. A quick holder and a spare tool in the machine (a sister tool) keep that time short, and then running faster can pay. Dearer edges and setting up again make each change more expensive instead. With more stock in the warehouse the machine stands still just as long.',
        },
      ],
      situation: {
        scene: 'In a meeting with the purchasing manager of a machine shop. She has negotiated 15 % off inserts with a new supplier and wants to switch all machines next month.',
        ask: 'What do you ask before the switch?',
        model: 'What share of our part cost is inserts, and what share is machine time? Do the new inserts give the same parts per edge at the same cutting data? We can test them on two main jobs and count parts per edge and scrap. If tool life drops 20 %, the extra changes may eat the 15 % saving. And does the switch replace item numbers, or add new ones next to the old?',
        rubric: [
          'Compares tool cost with machine time',
          'Asks for a trial that counts parts per edge',
          'Considers the effect on the number of tool items',
        ],
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds why the cheapest insert is not the same as the cheapest part.',
      terms: [
        { term: 'Economic cutting speed', def: 'The cutting speed with the lowest total cost per part: machine time, tool changes and tools together.' },
        { term: 'Economic tool life', def: 'The tool life at that lowest cost: (1/n − 1) × (change time + edge cost / machine cost per minute).' },
        { term: 'Change time', def: 'The time the machine stands still to change an edge or tool.' },
        { term: 'Tool standardisation', def: 'Using fewer, agreed tools for the same features on every machine.' },
      ],
    },
    {
      id: 'eng.machining.fixtures',
      gist: 'Workholding holds the part in the same place every time, firmly and without distortion; the 3-2-1 principle fixes all six degrees of freedom.',
      figure: 'eng.machining.fixture',
      title: 'Fixtures, clamping and setup',
      pre: [
        {
          q: 'A company makes small batches to order. Between batches the CNC machine is converted, parts are measured and people wait. What share of the time does the machine really cut metal?',
          options: ['About 30–50%', 'About 80–90%', 'About 65%', 'Nearly 100%'],
          answer: 'About 30–50%',
          why: 'With small batches the conversion keeps coming back, and meanwhile the machine stands still. Measuring, loading and waiting for tools take time too. So shorter changeovers often win you more than faster cutting.',
        },
      ],
      parts: [
        {
          id: 'hold',
          title: 'Clamping',
          teach: [
            'Workholding is how the part is held: a vice (a clamp with two jaws), a three-jaw chuck on a lathe (three jaws that close around the part), a collet (a slotted sleeve that squeezes a bar), or a fixture, a holder made for one specific part.\n\nIts job: put the part in exactly the same place every time and hold it firmly against the cutting forces, without bending it.',
          ],
          why: [
            'The part has to withstand the cutting forces and lie in the same place every time. The device fits the shape: a vice for blocks, a chuck for round parts and a fixture for an own shape.',
          ],
          simpler: [
            'Think of a hand holding a pen. Firm enough to write without it slipping away, but not so hard that it bends. A fixture does that with a workpiece.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dof',
          title: 'Six degrees of freedom',
          model: { id: 'eng.machining.fixtures.dof', after: 0 },
          teach: [
            'A loose part can move in six ways: slide in three directions and turn around three axes. These are its six degrees of freedom.\n\nThe 3-2-1 principle stops all six: three support points under the main face, two along a side, one at the end. Good fixtures position the part on the datums, the reference faces the drawing marks A, B and C, and clamp the part towards these points, never into empty space.',
          ],
          why: [
            'A part can only not move if every way of moving is blocked by a support point. Six ways therefore need six points, and more points give a part that rocks and is over-constrained.',
          ],
          simpler: [
            'Think of a book you put against a corner of a room. The floor and the walls hold it in place, without gluing anything. The principle holds a workpiece in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'force',
          title: 'Clamping force',
          teach: [
            'Clamping force is a balance. Too little and the part shifts under the cut; too much and a thin wall bends while it is machined, then springs back when released.\n\nFixes engineers use: clamp on a thick section, tighten with a torque wrench (a wrench set to a fixed twisting force), or use soft jaws, aluminium jaws machined to the exact shape of the part so they grip over a large area.',
          ],
          why: [
            'A thin wall gives way under the clamp. The part is machined round while it is pressed in, and springs back after release to its own shape, so it then measures out of round.',
          ],
          simpler: [
            'Think of a plastic cup. If you squeeze it hard, it dents; make a hole while it is squeezed and let go, and the hole is no longer right. Thin walls spring back in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'change',
          title: 'Changeover',
          teach: [
            'Setup time is everything from the last good part of one job to the first good part of the next: removing the old fixture, mounting the new one, loading tools, setting offsets, first-off. Typically 30 minutes to 3 hours.\n\nA pallet is a base plate with the part already clamped on it outside the machine. A zero-point clamping system, a quick-lock base on the machine table, puts each pallet back within 0.005 mm, so it drops in and runs.',
          ],
          why: [
            'Everything that has to happen after the last good part is time the machine stands still. A pallet and zero-point system move the clamping and aligning outside the machine, where the spindle just keeps cutting.',
          ],
          simpler: [
            'Think of a printer with a cartridge. The new cartridge is already at hand, fits exactly and clicks in, and you can print again straight away. The preparing was already done elsewhere.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'error',
          title: 'Clamping errors',
          model: { id: 'eng.machining.fixtures.error', after: 0 },
          teach: [
            'Workholding errors are a big source of scrap: a chip under the part (it tilts), too much clamping force, a part not pushed fully against its stops (the fixed points it should rest against), worn jaws.\n\nTelltale: a size that varies between clampings but not within one, or one fixture position always worse than the others. A good question: does the scrap follow the fixture position, the operator or the time of day?',
          ],
          why: [
            'An error in the clamping is small, but every cut carries it over. So it stands out because the rejects follow the fixture position and not the operator or the time.',
          ],
          simpler: [
            'Think of a table leg with a crumb under it. The whole table rocks, but only on that side. A fault that is tied to a single position points to the fixture there in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'housing',
          title: 'A thin-walled housing',
          example: {
            kind: 'worked',
            text: 'An aluminium housing with 2 mm walls and a bore of Ø40 H7 (a size class allowing 0.025 mm). Clamped hard in a vice, the bore measures round in the machine. Unclamped, it is 0.04 mm out of round: scrap.\n\nFix: clamp on the thick flange, tightened with a torque wrench, and the bore stays within 0.008 mm. A second problem: chips under the part tilt it by 0.05 mm, so an air blast before loading goes into the work instruction.\n\nSetup also drops from 90 to 25 minutes with a zero-point pallet loaded outside the machine.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It measures perfect in the machine and oval on the measuring machine. You’re clamping it too hard, it springs back.”',
      recall: [
        {
          q: 'On the drawing the holes of a bracket are measured from the left side. The fixture, however, pushes the right side against the stops, and the raw brackets are not all the same width. What happens to the holes?',
          options: [
            'They stay correct from the left edge, since the machine drills at the same spot',
            'They stay correct from the left edge, since the clamps press the bracket firmly',
            'They vary from the left edge, since a wider bracket gets clamped less firmly',
            'They vary from the left edge, since that side lands elsewhere from part to part',
          ],
          answer: 'They vary from the left edge, since that side lands elsewhere from part to part',
          hint: 'Which face lands in the same place each time, and from which face are the holes measured?',
          why: 'The stops decide where the bracket lies. With the right edge against them, a difference in width moves the left edge while the holes stay put in the machine. So locate on the datum face the drawing measures from.',
        },
        {
          q: 'A zero-point pallet is a plate with workpieces on it that clicks into one fixed place in the machine. Why does that make the changeover much shorter?',
          options: ['The spindle can run faster with a pallet on it', 'The machine measures the parts on the pallet itself', 'The parts are already clamped outside the machine', 'The pallet is lighter and so quicker to lift'],
          answer: 'The parts are already clamped outside the machine',
          why: 'You do the slow work, clamping and aligning, beside the machine while it is still cutting the previous order. In the machine it is then just a matter of swapping. So the spindle stands still only briefly.',
        },
        {
          lintOk: 'Tool wear is a standard first suspect for an out-of-shape part, though it would also show before unclamping.', q: 'A thin-walled part measures round in the machine but oval after unclamping. What is the likely cause?',
          options: ['Tool wear', 'Clamping distortion', 'Wrong program', 'Coolant temperature'],
          answer: 'Clamping distortion',
          why: 'A thin wall bends when the clamp presses on it. In that bent state the machine makes it nicely round. When you release it, the wall springs back and is oval. So clamp more gently or spread the pressure all round.',
        },
        {
          q: 'Four workpieces each sit in their own clamp on one plate and are machined with the same program and tools. The ones from clamp 3 are worse time after time. Where do you look first?',
          options: ['At mistakes in the program', 'At wear of the cutting tool', 'At the experience of the operator', 'At clamp 3 itself: dirt or wear'],
          answer: 'At clamp 3 itself: dirt or wear',
          why: 'Program, tools and operator are the same for all four, so they cannot explain the difference. Only clamp 3 is different. See whether chips lie under the part and whether the stops or jaws are worn.',
        },
        {
          q: 'A bar of round material has to be held on a lathe. What fits best?',
          hint: 'Think of the shape of the bar and of the spinning. What does the clamp need to do then?',
          options: ['A vice with two jaws on a milling table', 'A chuck with jaws around the bar', 'A fixture made for a square block', 'A torque wrench on the spindle'],
          answer: 'A chuck with jaws around the bar',
          why: 'A chuck closes all around a round part, and the lathe turns it along. A vice is for blocks on a milling machine.',
        },
        {
          q: 'A cast housing sits on four fixed pads in the machine and rocks a little. What happens if you simply tighten the clamps and start milling?',
          options: ['It then sits flat, so the result gets better', 'It bends along, and springs back once released', 'The pads wear a little, and the problem is gone', 'It cracks as soon as the clamps are tight'],
          answer: 'It bends along, and springs back once released',
          why: 'The clamps pull the housing out of shape onto the pads, and in that position the machine mills it flat. Once released it springs back and the face is off again. So first find out why it rocks, and support that spot.',
        },
      ],
      practice: [
        {
          q: 'During machining a part must be held rock solid. What do you use each of these holders for?',
          kind: 'match',
          pairs: [
            ['Vice', 'Blocks on a milling machine'],
            ['Chuck', 'Round parts on a lathe'],
            ['Collet', 'A bar that is squeezed tight'],
            ['Fixture', 'A holder for a specific part'],
          ],
          why: 'A good clamp grips the part over a large area. Straight jaws press well on a block, but touch something round on just two thin lines. That is why chuck jaws and a collet close all round. A fixture pays only if you make the part often.',
        },
        {
          q: 'A machine is changed over from one order to the next. Put the steps in the right order.',
          kind: 'order',
          items: ['Take the old fixture off the table', 'Put the new fixture on the empty table', 'Load the tools and set the zero point on that fixture', 'Make and check the first piece'],
          why: 'The new fixture fits on the table only once the old one is gone. The zero point belongs to that fixture, so you can measure it only when it is in place. And without tools and zero point there is no first part to check yet.',
        },
      ],
      situation: {
        scene: 'You’re at a CNC cell, a few machines run as one unit, with 6% scrap on a bracket. The programmer blames the operators. You notice chips lying everywhere on the fixtures and the machine table.',
        ask: 'What do you ask?',
        model: 'When does the scrap happen: after a reload, on particular fixture positions, or randomly through the run? Which dimension is out, and by how much? If it’s flatness or position that varies between clampings, chips under the part are a good suspect, and an air blast and a cleaning step in the work instruction cost almost nothing to try.',
        rubric: [
          'Asks when and where the scrap occurs',
          'Asks which dimension fails and by how much',
          'Links the visible chips to a possible workholding cause',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why clamping and fixtures cause so much scrap and setup time.',
      terms: [
        { term: 'Fixture', def: 'A holder made for one part that locates and clamps it during machining.' },
        { term: 'Degrees of freedom', def: 'The six ways a loose part can move: three slides, three rotations.' },
        { term: '3-2-1 principle', def: 'Three, two and one locating points fix all six degrees of freedom.' },
        { term: 'Datums', def: 'Reference faces marked A, B, C on the drawing; sizes are measured from them.' },
        { term: 'Zero-point clamping', def: 'Quick-change pallet system that repeats its position within 0.005 mm.' },
        { term: 'Setup time', def: 'Last good part of one job to first good part of the next.' },
      ],
    },
    {
      id: 'eng.machining.quality',
      gist: 'Measure to a resolution of about a tenth of the tolerance, at 20 °C: 200 mm of steel is 0.023 mm longer at 30 °C.',
      figure: 'eng.machining.fixture',
      title: 'Surface finish, measuring and defects',
      pre: [
        {
          q: 'A bore (an accurate hole) has a tolerance of ±0.005 mm. What do you measure it with?',
          options: ['A steel ruler with fine marks', 'A caliper with a digital display', 'A tape measure of 5 m', 'A bore gauge or air gauge'],
          answer: 'A bore gauge or air gauge',
          why: 'A caliper, the sliding measuring tool, is good to about ±0.02 to 0.03 mm in practice. This needs a dedicated hole gauge: a bore gauge with small measuring pins, or an air gauge that measures by air flow.',
        },
      ],
      parts: [
        {
          id: 'ra',
          title: 'Surface roughness',
          model: { id: 'eng.machining.quality.ra', after: 0 },
          teach: [
            'Surface finish is given as Ra: the average height of the tiny peaks and valleys on the surface, in µm (thousandths of a millimetre). Rough turning gives Ra 3.2 to 6.3, fine turning 0.8 to 1.6, grinding 0.2 to 0.8.\n\nSeal faces (faces where a gasket or seal sits) and bearing seats need a low Ra. A note like “Ra 0.8” on a drawing means a finishing pass or grinding, so extra cost.',
          ],
          why: [
            'Ra is the average of the height of all peaks and valleys. A finer finish needs a sharper cut or an extra pass, so a low Ra is a roughness wish that costs extra machining time.',
          ],
          simpler: [
            'Think of a gravel path and a smooth tarmac road. Over gravel you bounce up and down, over tarmac you glide. Ra measures how high the hills and valleys are on average, so lower is smoother.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meas',
          title: 'The right instrument',
          teach: [
            'Measuring tools at the machine. A caliper, the sliding measuring tool, reads 0.01 mm but is really accurate to about ±0.02 to 0.03, fine for ±0.1 tolerances. A micrometer, a screw-driven measuring clamp, reads 0.001 mm, for ±0.01.\n\nAn instrument should read about ten times finer than the tolerance it checks: for ±0.01 mm, read to 0.001 mm. Measuring tools are calibrated, compared with a known reference, on a schedule.',
          ],
          why: [
            'An instrument can only see differences that are bigger than its own reading step. If the tolerance is much bigger than the step, you see the deviation well; if it is as small, the deviation disappears in the rounding.',
          ],
          simpler: [
            'Think of an hourglass and a stopwatch. If you want to know a short time precisely, the hourglass has too coarse a scale. The stopwatch does see the difference.',
          ],
          ask: ['r2'],
        },
        {
          id: 'holes',
          title: 'Measuring holes',
          teach: [
            'Holes: a bore gauge or an air gauge, or go/no-go plug gauges: fixed pins where one end must fit and the other must not. No number to read, so fast and hard to get wrong.\n\nA CMM (coordinate measuring machine) touches points in 3D with a probe, a small measuring pin, and reports them against the datums, the reference faces on the drawing. It stands in a room kept at 20 °C.',
          ],
          why: [
            'A go/no-go gauge compares the size with two fixed limits, so nothing has to be read off. The CMM, by contrast, probes points and calculates everything relative to the datums.',
          ],
          simpler: [
            'Think of a coin in a coin slot. If it goes through, it is small enough; if it gets stuck, it is too thick. You do not have to read a number anywhere.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'temp',
          title: 'Temperature',
          teach: [
            'Temperature matters. Steel grows about 0.0115 mm per metre for every °C; aluminium twice that. A 200 mm steel part measured at 30 °C, warm from the machine, is 0.023 mm bigger than at 20 °C: more than many tolerances.\n\nSo measure at 20 °C, let parts cool in a set place, or correct for it.',
          ],
          why: [
            'Metal expands when it gets warm, aluminium more than steel. A part warm out of the machine is bigger than at 20 °C, so a size within tolerance may be too small once cooled.',
          ],
          simpler: [
            'Think of a thermometer. The liquid expands in the heat and rises in the tube. Metal does the same, but you only see it with a very fine instrument.',
          ],
          ask: ['r0'],
        },
        {
          id: 'errors',
          title: 'Errors and causes',
          teach: [
            'Typical defects and their usual causes. Size drift: tool wear or the machine warming up. Chatter: a wavy pattern from vibration, caused by a tool sticking out too far, thin walls or the wrong speed. Burrs, sharp ridges on edges: worn tools, or edges where the tool exits.\n\nPoor finish: worn insert or too high a feed. Position errors: fixture or offset. Out of round: clamping.',
          ],
          why: [
            'Every error leaves its own pattern, so the pattern points to the cause. A regular wave pattern points to vibration, a gradually drifting size to wear or heat.',
          ],
          simpler: [
            'Think of a family doctor who links symptoms to causes. Fever, coughing or pain: each sign points a different way. An engineer reads the marks on a part in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shaft',
          title: 'A warm shaft',
          example: {
            kind: 'worked',
            text: 'A shaft Ø30 h6, a standard size class: it must measure between 29.987 and 30.000 mm. The operator measures it with a micrometer straight from the machine, at 35 °C: 29.990, within tolerance.\n\nAt 20 °C, 15 °C cooler, it shrinks by about 0.005 mm, to 29.985: out of tolerance. The customer measures at 20 °C and rejects the batch.\n\nFix: measure after the part has cooled in a set place for 15 minutes, or set the gauge with a master part (a reference part of known size) at the same temperature.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “You measured it warm. Let it cool fifteen minutes and it’s five microns smaller, and then it’s out.”',
      recall: [
        {
          q: 'A part comes warm out of the machine and is measured straight away. Why is that a risk?',
          options: ['The measuring machine overheats from the warm part', 'The part is bigger warm than at 20 °C and shrinks later, so the size changes', 'The part is bigger cold than warm, so the measurement comes out higher', 'The roughness of the surface is higher warm than cold'],
          answer: 'The part is bigger warm than at 20 °C and shrinks later, so the size changes',
          why: 'Metal expands when it is warm, and the size on a drawing holds at 20 °C. If you measure it warm, a part looks bigger than it will be. It may look good now and be too small after cooling. So let it cool first.',
        },
        {
          q: 'On a turned shaft you see a regular wavy pattern, like a washboard. During the cut you heard a high tone. What is the most likely cause?',
          hint: 'Note the rhythm and the tone. Which of the causes can make that while the tool cuts?',
          options: ['Vibration, from a thin wall or a long tool', 'The wrong steel, because the bars were swapped', 'Too much coolant on the tool', 'Too much feed for the last cut'],
          answer: 'Vibration, from a thin wall or a long tool',
          why: 'A tool that sticks out far or a thin wall springs along and starts to vibrate. Each vibration leaves a little wave, hence the rhythm and the tone. This is called chatter. Clamp shorter and stiffer, or change the spindle speed.',
        },
        {
          q: 'A shaft has a tolerance of ±0.01 mm. Which measuring tool do you use at the machine?',
          options: ['A caliper', 'A steel ruler', 'A micrometer', 'A tape measure'],
          answer: 'A micrometer',
          why: 'Your instrument must be much finer than the tolerance. A micrometer reads 0.001 mm. A caliper is soon 0.02 mm off itself, so then you do not know whether the part is good or not.',
        },
        {
          q: 'A drawing says “Ra 0.8” next to a face. In the new version it says “Ra 0.4”. Ra measures how high the bumps and dips are on average. What is the customer asking for now?',
          hint: 'What does your finger feel when the bumps are half as high?',
          options: ['A rougher surface', 'A smoother surface', 'A harder surface', 'A tighter size'],
          answer: 'A smoother surface',
          why: 'Lower bumps feel smoother, so a lower Ra is a smoother face. That often takes an extra pass or grinding, so it costs money. Ra says nothing about hardness or the size of the part.',
        },
        {
          q: 'In a large series an operator has to see quickly for every part whether a hole is good. He does not need to know exactly how big it is. What do you give him?',
          options: ['A micrometer for outside sizes', 'A bore gauge that shows the size on a display', 'A measuring machine in the measuring room', 'A go/no-go gauge'],
          answer: 'A go/no-go gauge',
          why: 'Such a gauge has two pins: one must fit, the other must not. You see that in seconds, without reading anything off. But you do not know whether the size is slowly drifting. So also measure with a bore gauge now and then.',
        },
        {
          q: 'The shop warms up by 10 °C. Which grows more, an aluminium block or a steel block of the same size?',
          hint: 'Same size and same warming, so only the material counts. What do you know about how much each metal expands?',
          options: ['The aluminium block, since aluminium expands about twice as much', 'The steel block, since steel is the heavier metal', 'Both grow the same, since they have the same size', 'Neither grows, since heat changes just the surface'],
          answer: 'The aluminium block, since aluminium expands about twice as much',
          why: 'For each degree, aluminium expands about twice as much as steel. The same temperature change therefore moves an aluminium part’s size about twice as far.',
        },
      ],
      practice: [
        {
          q: 'A hole must be accurate to a hundredth of a millimetre. Which instruments can you use for it? Select all that apply.',
          kind: 'all',
          options: ['A steel ruler', 'A tape measure', 'A bore gauge with small measuring pins', 'A plug that does or does not fit in', 'A micrometer that closes round a pin'],
          answers: ['A bore gauge with small measuring pins', 'A plug that does or does not fit in'],
          why: 'You need something that fits in the hole and is fine enough. A bore gauge gives a number, a plug just good or bad, and that is enough in a batch. A ruler is too coarse, and a micrometer with jaws fits round a pin, not in a hole.',
        },
        {
          q: 'A batch of parts is not good. The kind of error often shows where it comes from. Which cause fits each error best?',
          kind: 'match',
          pairs: [
            ['Sizes that slowly drift away', 'The machine warms up in the course of the day'],
            ['Little waves in the surface (chatter)', 'A long tool or thin wall that vibrates'],
            ['Burrs: sharp little edges left standing', 'A blunt cutting edge, which pushes metal away'],
            ['A round part that is oval', 'Clamped too hard or crooked'],
          ],
          why: 'Slow drift fits something that changes slowly, such as heat. Vibration leaves a wave pattern. A blunt edge pushes metal over the rim instead of cutting it off. And a clamp that presses too hard bends the part; once released it springs back.',
        },
      ],
      situation: {
        scene: 'You’re at a supplier. The customer’s CMM (3D measuring machine) says a bore is 0.012 mm too big. The supplier’s own check at the machine says it’s fine. Both sides send angry emails.',
        ask: 'What do you ask to settle it?',
        model: 'At what temperature was each measurement taken: warm at the machine, or in a 20 °C room? With what gauge, and when was it last calibrated? And did both measure at the same depth and against the same datums? If we measure three parts on both sides under the same conditions, the emails can stop.',
        rubric: [
          'Asks about temperature at measurement',
          'Asks about the gauges and calibration',
          'Proposes a joint comparison under the same conditions',
        ],
      },
      sayIt: 'Explain to a new quality inspector in 60 seconds why a part can measure good at the machine and bad at the customer.',
      terms: [
        { term: 'Ra', def: 'Average surface roughness in µm; lower is smoother.' },
        { term: 'Micrometer', def: 'Screw-driven measuring clamp that reads 0.001 mm.' },
        { term: 'Go/no-go', def: 'A fixed gauge where one end must fit and the other must not: good or bad without reading a number.' },
        { term: 'CMM', def: 'Coordinate measuring machine: measures points in 3D against the datums.' },
        { term: 'Chatter', def: 'Vibration during cutting that leaves a wavy pattern and a screeching sound.' },
        { term: 'Burrs', def: 'Sharp ridges of metal left on edges where the tool exits.' },
      ],
    },
    {
      id: 'eng.machining.metrology',
      gist: 'Resolution does not say how good a measurement is; gauge R&R tests the whole system, and by AIAG rules over 30% of tolerance is unacceptable.',
      figure: 'eng.machining.cmm',
      title: 'Measuring you can trust: uncertainty and gauge R&R',
      pre: [
        {
          q: 'A size may vary by 0.04 mm in total (±0.02). Rule of thumb: the smallest step on your instrument is at most a tenth of that. Which instrument is fine enough?',
          options: ['A caliper with a smallest step of 0.01 mm', 'A micrometer with a smallest step of 0.001 mm', 'A steel ruler with a smallest step of 0.5 mm', 'A dial gauge with a smallest step of 0.01 mm'],
          answer: 'A micrometer with a smallest step of 0.001 mm',
          why: 'A tenth of 0.04 is 0.004 mm. So steps of 0.01 are too coarse: close to the limit you do not know whether the part is good. Fine reading is not enough, as the spread between readings must be small too.',
        },
      ],
      parts: [
        {
          id: 'res',
          title: 'Resolution and uncertainty',
          model: { id: 'eng.machining.metrology.res', after: 0 },
          teach: [
            'Every measurement has a measurement uncertainty: a range around the reading in which the true value lies. It comes from the instrument, the person, the part, the temperature and the method.\n\nThe quality lesson gave the ladder of instruments and the rule that an instrument reads ten times finer than the tolerance. That rule is about resolution: the smallest step the instrument shows. The 10 % rule: resolution at most a tenth of the tolerance band. But a gauge can show 0.001 mm and still scatter by 0.005.',
          ],
          why: [
            'Resolution only says how finely the display reads, not how close the reading is to the real value. An instrument can therefore show finely and still give a different number at every measurement.',
          ],
          simpler: [
            'Think of a camera with very many pixels in a shaking hand. The picture holds fine detail, but every shot comes out a little different. The detail is fine, the result is not reliable.',
          ],
          ask: ['r3'],
        },
        {
          id: 'grr',
          title: 'Gauge R&R',
          teach: [
            'So you test the whole measuring system with a gauge R&R study. A typical setup: 10 parts, 3 operators, each part measured 2 or 3 times, blind and in random order.\n\nRepeatability is the spread when one person measures the same part again and again: mostly the instrument. Reproducibility is the difference between people: method and handling. Together they give the GRR, usually expressed as 6 standard deviations (the typical scatter of readings around their average) against the tolerance band.',
          ],
          why: [
            'A measuring system consists of instrument, person, method and environment, so you test them together. Repeatability shows the own scatter of the instrument, reproducibility how people and method shift the result.',
          ],
          simpler: [
            'Think of a jury at figure skating. If a judge gives a different mark every time for the same jump, that judge is unsure. If the judges give different marks from each other, their way of looking differs.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'judge',
          title: 'The assessment',
          teach: [
            'The common acceptance, from the AIAG MSA manual used in the car industry: under 10 % of the tolerance is good, 10 to 30 % is conditionally acceptable depending on how critical the feature is, above 30 % is not acceptable. A second check is the number of distinct categories, how many groups the system can tell apart across the parts: at least 5.\n\nA bad result shows where to look: poor repeatability points to the instrument or how the part is held, poor reproducibility to the method or training.',
          ],
          why: [
            'The limits are agreements from practice. The more of the tolerance the measuring system itself eats up, the less room is left for the process, so a critical dimension asks for a stricter standard.',
          ],
          simpler: [
            'Think of a school mark. Below a certain limit it is a fail, in between it just passes, and a subject that counts more demands a higher mark. So the limit depends on what is at stake.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'Why this matters',
          teach: [
            'Why the process engineer cares: a measuring system that uses 30 % of the tolerance leaves 70 % for the process. Good parts get rejected, bad parts get through, and capability numbers (the quality module explains Cpk) lose their meaning.\n\nBefore anyone argues about a process, check the measuring. Ask: when was the last gauge R&R on this feature, what was the result, and was it repeatability or reproducibility?',
          ],
          why: [
            'Every reading is the real size plus a measuring error. When the error is large, good parts read out of tolerance and bad parts read within it, so any capability figure computed from the readings is wrong too.',
          ],
          simpler: [
            'Think of a smoke alarm that often beeps without a fire and sometimes stays silent when there is. You no longer believe it, so every signal becomes unreliable. A poor measuring system does that to every measurement.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'shaft',
          title: 'A shaft with GRR',
          example: {
            kind: 'faded',
            text: 'A shaft of Ø20 ±0.02 mm: a tolerance band of 0.04 mm. A gauge R&R study with a digital micrometer, 10 parts × 3 operators × 3 repeats, shows that the measuring system alone spreads about 0.009 mm. That is 22.5 % of the band.',
            ask: 'Is this micrometer acceptable for this feature, and what would you do about it?',
            reveal: 'At 22.5 % it is conditionally acceptable. Usable for a non-critical diameter, not for a fit or safety feature.\n\nOptions: a stand that holds the micrometer and the part, an air gauge (it measures with air pressure) for this diameter, or one agreed method for all three operators if reproducibility is the bigger part. With a tolerance of ±0.05 (band 0.1) the same system would give 9 %: good.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Twenty-two percent GRR on a plus-minus two-hundredths shaft. Before we touch the process, we fix the measuring.”',
      recall: [
        {
          q: 'A gauge R&R, a test of your measuring system, gives a percentage. Which two things does that percentage set against each other?',
          options: ['The scatter of the measuring system with the process mean', 'The scatter of the measuring system with the tolerance', 'The resolution with the tolerance band', 'The number of operators with the number of parts'],
          answer: 'The scatter of the measuring system with the tolerance',
          why: 'Six standard deviations of the measuring system are set against the tolerance band. That shows which part of the tolerance the measuring itself eats up.',
        },
        {
          q: 'You measure the same parts a few times. The readings differ so much that the difference eats up 35% of the tolerance. The usual limit is 30%. What do you conclude?',
          options: ['The measuring is good enough, as it is less than half', 'The measuring is good enough, if the size matters less', 'The measuring is not good enough and must improve first', 'The process spreads too much and must stop'],
          answer: 'The measuring is not good enough and must improve first',
          why: 'With that much measuring spread you reject good parts and let bad ones through. You know nothing about the process yet, because you mainly see your own measuring error. Such a test is called a gauge R&R.',
        },
        {
          q: 'Three operators measure the same parts with the same gauge. If one of them measures again, he gets the same number. But the three each end up with a different average. Where is the problem?',
          options: ['In the gauge, which shows something else time after time', 'In the difference between the people and how they measure', 'In the smallest step, which is too coarse on the gauge', 'In the parts, which get warmer while being measured'],
          answer: 'In the difference between the people and how they measure',
          why: 'The gauge is not the problem, because everyone repeats their own number. They each measure in their own way, for example with a different pressure or place. Agree on one way. Difference between people is called reproducibility.',
        },
        {
          q: 'A micrometer shows sizes down to 0.001 mm. You measure the same part three times, and the results differ by 0.01 mm. What is going on?',
          options: ['The display of the micrometer is set too fine', 'It reads finely, but measures less accurately', 'The tolerance is too wide for this instrument', 'The part itself changes size in between'],
          answer: 'It reads finely, but measures less accurately',
          why: 'Many digits on the display say nothing about how well you measure. You press harder one time than another, or hold it slightly tilted. A gauge R&R, a test of the whole measuring system, shows how big those differences are.',
        },
        {
          q: 'The sizes of a part vary, and a department wants to improve the process. It has measured with the same device for years, and nobody ever complained about that. What is the wisest first step?',
          options: ['Adjust the process to the average of the readings', 'Buy a more expensive measuring machine for this size', 'Find out how much of the difference comes from measuring', 'Measure more parts per hour, so that you see things sooner'],
          answer: 'Find out how much of the difference comes from measuring',
          why: 'Perhaps it is not the parts that differ, but the readings. Then you adjust a good process and make it worse. Let a few people measure the same parts a few times: that is a gauge R&R, and it is quickly done.',
        },
        {
          q: 'A supplier measures a size on which safety depends. The measuring itself spreads 22% of the tolerance. Below 10% counts as good, above 30% as unusable. What do you advise?',
          options: ['For this size it is too little: improve the measuring first', 'For this size it is good, because it stays below 30%', 'For this size it is good, because the gauge reads finely', 'For this size it is too little: widen the tolerance'],
          answer: 'For this size it is too little: improve the measuring first',
          why: 'Between 10 and 30% it depends on what is at stake. With a safety size, one bad part let through can hurt someone, so you do not settle for it there. Widening the tolerance makes the part itself less safe.',
        },
      ],
      practice: [
        {
          q: 'You want to know whether a measurement can be trusted. What does each related term mean?',
          kind: 'match',
          pairs: [
            ['Repeatability', 'Scatter when a person measures the same part again'],
            ['Reproducibility', 'Difference between people and methods'],
            ['Resolution', 'The smallest step the instrument shows'],
            ['Gauge R&R', 'Test of the whole measuring system against the tolerance'],
          ],
          why: 'If one person differs from himself, it is often the gauge. If people differ from each other, it is the way of measuring. A fine display solves neither. A gauge R&R shows which part is the largest.',
        },
        {
          q: 'You measure parts with a gauge that shows something different time after time. What can that lead to in practice? Select all that apply.',
          kind: 'all',
          options: ['A process that improves by itself', 'Good parts are rejected', 'Bad parts get through', 'A tolerance that automatically becomes wider', 'The figure for your process (the Cpk) says little'],
          answers: ['Good parts are rejected', 'Bad parts get through', 'The figure for your process (the Cpk) says little'],
          why: 'A part close to the limit looks good one time and bad the next, so you make mistakes both ways. Figures such as Cpk are wrong too, because they work with those readings. The process and the tolerance simply stay as they are.',
        },
      ],
      situation: {
        scene: 'At a supplier, the quality engineer shows you a bore with a Cpk of 0.9. The production manager wants to buy a new boring head for €15,000.',
        ask: 'What do you ask first?',
        model: 'Has the gauge on that bore had a gauge R&R, and what was the %GRR? If the measuring uses a third of the tolerance, the Cpk says as much about the gauge as about the boring head. Can we run a quick study, 10 parts and 3 operators, before we spend €15,000?',
        rubric: [
          'Asks for a gauge R&R before judging the process',
          'Explains how measuring spread lowers the apparent capability',
          'Proposes a quick study before the investment',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why you check the measuring before you blame the process.',
      terms: [
        { term: 'Measurement uncertainty', def: 'The range around a reading in which the true value lies.' },
        { term: 'Resolution', def: 'The smallest step an instrument shows; by the 10 % rule at most a tenth of the tolerance band.' },
        { term: 'Gauge R&R', def: 'A study of how much spread the measuring system itself adds: repeatability plus reproducibility.' },
        { term: 'Repeatability', def: 'The spread when one person measures the same part again and again with one instrument.' },
        { term: 'Reproducibility', def: 'The difference between operators measuring the same parts.' },
      ],
    },
    {
      id: 'eng.machining.capable',
      gist: 'A capable machining process keeps its Cpk high all day despite wear and thermal growth; among others, a warm-up program helps.',
      figure: 'eng.machining.cmm',
      title: 'A capable machining process',
      pre: [
        {
          q: 'On a milling machine, the first parts on Monday morning are 0.02 mm off size. After an hour they are right, with nothing changed. Operator, program and material are the same as on Friday. What is the most likely cause?',
          options: ['The cutting edges became blunt on Friday', 'The machine is cold and expands as it warms up', 'The zero point was entered wrongly after the weekend', 'The clamp bends the part during the milling'],
          answer: 'The machine is cold and expands as it warms up',
          why: 'The error goes away by itself, so look for something that changes by itself in that hour: the temperature. Spindle and frame expand until the machine is warm. A blunt edge, a wrong zero point or a bent clamping also give size errors, but those remain until somebody steps in.',
        },
      ],
      parts: [
        {
          id: 'growth',
          title: 'Thermal growth',
          teach: [
            'A capable process makes every part well inside tolerance, all day, every day, not just the first-off. In machining four effects eat into that margin: tool wear, thermal growth, clamping distortion and the measuring itself.\n\nThermal growth: spindle, ball screws (the threaded shafts that drive the axes) and frame warm up and expand. Steel grows about 0.0115 mm per metre per °C, so a few degrees across a machine shift positions by hundredths of a millimetre, most of it while the machine warms up.',
          ],
          why: [
            'A machine is a big piece of steel that gets warm when used, and warm steel is longer. Every axis therefore moves a little, especially while the machine warms up, and every hole moves along with it.',
          ],
          simpler: [
            'Think of railway tracks in a hot summer. They get longer and need room to expand. A machine made of steel also changes in size when it gets warm, even though you cannot see it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'counter',
          title: 'Countermeasures',
          teach: [
            'Countermeasures: a warm-up cycle, a program that runs the spindle and axes at stepped speeds before production (machine builders supply one; Haas, for example, ships one of about 20 minutes), a stable hall temperature, and the control’s own thermal compensation.\n\nClamping distortion, the part bending under the clamp and springing back, was covered in the fixtures lesson. At this level the question is whether it is stable: the same distortion every time can be corrected in the program, a varying one cannot.',
          ],
          why: [
            'Most of the expansion happens in the warm-up phase and afterwards the temperature becomes stable. Warming up before production lets the machine reach temperature first, so the parts are then made on a stable machine.',
          ],
          simpler: [
            'Think of an orchestra tuning before the concert. It does not want to begin with a cold instrument, which goes out of tune while playing. Tune and warm up beforehand, and then everything sounds stable.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'cpk',
          title: 'The Cpk',
          teach: [
            'Capability on one dimension: Cpk compares the distance from the process average to the nearest tolerance limit with three standard deviations of the process (the quality module explains it). Cpk 1.33 means that distance is four standard deviations. Many car-industry customers ask 1.67 for a new process and 1.33 in series.\n\nIn machining the average drifts with wear and heat, so Cpk can fall through the day while the spread stays the same.',
          ],
          why: [
            'Cpk sets the distance to the nearest limit next to the scatter of the process. If the mean moves towards a limit, that distance gets smaller and the Cpk drops, even if the scatter stays the same.',
          ],
          simpler: [
            'Think of a bowler. The closer their average ball is to the gutter and the wider their balls are spread out, the greater the chance that a ball goes in the gutter.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'loop',
          title: 'In-machine measuring',
          teach: [
            'In-machine probing closes the loop: a touch probe in the spindle measures a critical feature in the machine, and the control corrects the wear offset before the next parts drift out. It costs cycle time, and only works if the probe itself is calibrated and checked by a gauge R&R.\n\nCredible questions: which features drive the scrap? Does Cpk drop between morning and afternoon? Is the warm-up cycle run, and who checks that?',
          ],
          why: [
            'A probe measures the dimension in the machine, and the control adjusts the offset before the mean drifts too far. So the mean is pulled back, but the probe itself has to be reliable.',
          ],
          simpler: [
            'Think of a greenhouse with a sensor that opens the windows when it gets too warm and closes them again when it cools down. The measured value drives the correction, before the plants suffer.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bore',
          title: 'A bore through the day',
          example: {
            kind: 'faded',
            text: 'A bore of Ø25 ±0.015 mm with a small spread. In the morning the average sits on nominal and Cpk is 1.67. By the afternoon heat and wear have moved the average towards a limit, with the same spread, and Cpk has fallen to 1.0. With in-machine probing that keeps the average within 0.001 mm of nominal, Cpk would stay around 1.56 all day.',
            ask: 'The customer asks for 1.33. What does the afternoon value tell you, and what do you fix: the spread or the average?',
            reveal: 'The afternoon 1.0 is below the 1.33 a series customer asks. The spread did not change; only the centring did. So the fix is not a better machine but keeping the average in place: warm-up, probing, wear offsets. If the spread were the problem, probing would not help.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The spread is fine, the average walks. Probe the bore every tenth part and let the control fix the wear offset.”',
      recall: [
        {
          q: 'A customer demands a Cpk of at least 1.33. You get that number by dividing the distance from the average to the nearest limit by three times the standard deviation (the measure of spread). So what does the customer ask for?',
          options: ['That at most 1.33% of the parts are rejected', 'That the spread is 1.33 times as wide as the tolerance', 'That there are four standard deviations of room to the limit', 'That the tolerance on the drawing is 1.33 mm wide'],
          answer: 'That there are four standard deviations of room to the limit',
          why: '1.33 times three is four. So four standard deviations must fit between the average and the limit. That leaves room if the process shifts a little, for example through heat or wear.',
        },
        {
          q: 'The Cpk, a number for how safely the sizes stay within tolerance, falls from 1.6 in the morning to 1.0 in the afternoon. The spread stays the same. What has changed?',
          options: ['The measuring system', 'The process average drifted, from heat or wear', 'The tolerance on the drawing', 'The parts have started to vary more among themselves'],
          answer: 'The process average drifted, from heat or wear',
          why: 'Same spread, lower Cpk: the average has moved towards a limit. If the parts varied more among themselves, the spread would have grown.',
        },
        {
          q: 'A milling machine has a measuring pin (probe). After cutting, it measures the part itself. What does it do with that measurement?',
          options: ['It skips the check of the first part from then on', 'It adjusts itself a tiny bit for the next part', 'It uses it to find the tool length outside the machine', 'It gives an alarm and waits until someone fixes the error'],
          answer: 'It adjusts itself a tiny bit for the next part',
          why: 'A size slowly drifts through wear or heat. The machine sees that in time and shifts a tiny bit, before a part falls outside the limit. Because measuring and adjusting keep going, this is called a closed loop.',
        },
        {
          q: 'A milling machine is cold on Monday morning. Before the first part the operator lets it run a warm-up program. What is the use of that?',
          hint: 'Think what warming does to the sizes of a machine, and what you expect of the first part.',
          options: ['The coolant is then clean for the first part', 'The machine then hardly grows any more during the work', 'Today’s program has then been tested for collisions', 'The probe is then charged for the first measurement'],
          answer: 'The machine then hardly grows any more during the work',
          why: 'Metal expands when it gets warm, including that of the machine itself. If you start cold, the sizes shift during the first hour. If you let everything run gently first, most of that growth is over before the first part.',
        },
        {
          q: 'A shop keeps its temperature stable all day. Why does that help the accuracy of the parts?',
          options: ['It keeps the operators more alert, so fewer mistakes are made', 'Machine and part do not grow and shrink with the air', 'It makes the cutting edges wear more slowly', 'It lowers the risk of rust on the part'],
          answer: 'Machine and part do not grow and shrink with the air',
          why: 'Machine and part change size with every degree of room temperature. A steady room keeps both in place.',
        },
        {
          q: 'On a machine the spread is the same in the morning and the afternoon, but the Cpk (how safely the sizes stay within tolerance) is lower in the afternoon. What helps most?',
          options: ['Buy a more accurate machine with a smaller spread', 'Keep the mean in place: warm up and measure', 'Make the tolerance of the dimension tighter', 'Make the spread of the process smaller still'],
          answer: 'Keep the mean in place: warm up and measure',
          why: 'In the afternoon the sizes are just as close together, but all a little nearer to one limit. That is because the machine warms up and the tool wears. Warming up, and measuring and adjusting along the way, puts the middle back. A machine with less spread drifts just as much, and a tighter tolerance only makes the room smaller.',
        },
      ],
      practice: [
        {
          q: 'Sizes can drift during the day. What does each measure take care of?',
          kind: 'match',
          pairs: [
            ['Warm-up program', 'The shift at the start, while the machine warms up'],
            ['Stable shop temperature', 'Growth because the hall gets warmer or colder'],
            ['Thermal compensation', 'Growth that the control works out and corrects itself'],
            ['In-machine measuring', 'Sizes slowly drifting through wear and heat'],
          ],
          why: 'A machine grows as it warms up. At first that is its own heat, so you let it warm up beforehand. Later it is the shop floor. What is left then, the control works out or you find by measuring.',
        },
        {
          q: 'A machine measures every part itself with a probe and then corrects itself. Put the steps in the right order.',
          kind: 'order',
          items: ['The probe measures the size of the part', 'The control compares that reading with the drawing', 'The control uses that difference to adjust its setting', 'The next part is cut with the new setting'],
          why: 'Without a reading there is nothing to compare, and without a comparison the control does not know how much to adjust. That must be done before the next part, or that part gets the same deviation.',
        },
      ],
      situation: {
        scene: 'At a supplier of brake parts, the customer’s quality engineer demands a Cpk of 1.33 on a critical bore; today it is 1.1. The plant manager talks about buying a new machining centre.',
        ask: 'What do you ask before the investment?',
        model: 'Is the problem the spread or the centring? If the average drifts through the day, a warm-up cycle and in-machine probing on that bore may get us above 1.33 for a fraction of a new machine. Has the gauge on that bore had a gauge R&R? And what does the Cpk look like by time of day?',
        rubric: [
          'Separates spread from drift of the average',
          'Proposes warm-up and probing before a new machine',
          'Checks the measuring system first',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what makes a machining process capable, and why a new machine is not always the answer.',
      terms: [
        { term: 'Thermal growth', def: 'A machine or part expanding as it warms up, which shifts positions and sizes.' },
        { term: 'Warm-up cycle', def: 'A program that runs spindle and axes at stepped speeds until the machine is at a stable temperature.' },
        { term: 'Cpk', def: 'Distance from the process average to the nearest tolerance limit, divided by three standard deviations.' },
        { term: 'In-machine probing', def: 'Measuring a feature with a touch probe in the machine, so the control can correct the wear offset.' },
      ],
    },
  ],
};
